-- 0007 realtime authorization, server-side sweeper (timeouts / forfeits / cleanup), account deletion, final hardening.

-- ---------------------------------------------------------------- Realtime Authorization (private channels)
-- Topics:  user:<uid>      notifications for that user only (match found, invitations, friend events, level-ups)
--          match:<id>      moves/results for the two players (+ spectators of public matches, broadcast only)
--          leaderboard     "something changed" pings for any signed-in player
-- Clients may NEVER broadcast: the only INSERT policy is for Presence on a match channel the user plays in.
-- Server code publishes with realtime.send(), which is not subject to these policies.
create or replace function km_private.topic_match(p_topic text) returns uuid
language sql immutable set search_path = '' as $$
  select case when p_topic ~ '^match:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then substr(p_topic,7)::uuid end $$;
grant execute on function km_private.topic_match(text) to authenticated;

drop policy if exists km_rt_user_read on realtime.messages;
drop policy if exists km_rt_leaderboard_read on realtime.messages;
drop policy if exists km_rt_match_read on realtime.messages;
drop policy if exists km_rt_match_presence_write on realtime.messages;
create policy km_rt_user_read on realtime.messages for select to authenticated
  using (realtime.messages.extension = 'broadcast' and (select realtime.topic()) = 'user:' || (select auth.uid())::text);
create policy km_rt_leaderboard_read on realtime.messages for select to authenticated
  using (realtime.messages.extension = 'broadcast' and (select realtime.topic()) = 'leaderboard');
create policy km_rt_match_read on realtime.messages for select to authenticated
  using (km_private.topic_match((select realtime.topic())) is not null
         and km_private.can_watch(km_private.topic_match((select realtime.topic())), (select auth.uid()))
         and (realtime.messages.extension = 'broadcast'
              or (realtime.messages.extension = 'presence' and km_private.is_player(km_private.topic_match((select realtime.topic())), (select auth.uid())))));
create policy km_rt_match_presence_write on realtime.messages for insert to authenticated
  with check (realtime.messages.extension = 'presence' and km_private.topic_match((select realtime.topic())) is not null
              and km_private.is_player(km_private.topic_match((select realtime.topic())), (select auth.uid())));

-- ---------------------------------------------------------------- sweeper (runs every 30 s via pg_cron; safe to run from anywhere, idempotent)
alter table public.rate_limits add column if not exists created_at timestamptz not null default now();
alter table public.profiles drop constraint if exists profiles_status_check;
alter table public.profiles add constraint profiles_status_check check (status in ('active','suspended','banned','deleted'));

create or replace function public.svc_sweep() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  ids uuid[]; v_id uuid; m public.matches; win int := coalesce((km_private.cfg('rejoin')->>'window_seconds')::int,30);
  fm int := coalesce((km_private.cfg('rejoin')->>'first_move_abort_seconds')::int,60);
  rem bigint; t_out int := 0; ab int := 0; ac int := 0; w_gone boolean; b_gone boolean;
begin
  select array_agg(id) into ids from public.matches where status = 'active';
  foreach v_id in array coalesce(ids,'{}') loop
    select * into m from public.matches where id = v_id and status = 'active' for update skip locked;
    if m.id is null then continue; end if;
    rem := (case when m.turn = 'w' then m.white_ms else m.black_ms end) - greatest(0, floor(extract(epoch from (clock_timestamp() - m.last_move_at))*1000)::bigint);
    w_gone := m.white_seen_at < now() - make_interval(secs => win); b_gone := m.black_seen_at < now() - make_interval(secs => win);
    if m.ply < 2 and m.last_move_at < now() - make_interval(secs => fm) then
      perform km_private.finalize_match(m.id, null, 'aborted'); ac := ac + 1;
    elsif rem <= 0 then
      perform km_private.finalize_match(m.id, case when m.turn = 'w' then '0-1' else '1-0' end, 'timeout'); t_out := t_out + 1;
    elsif w_gone and not b_gone then perform km_private.finalize_match(m.id,'0-1','abandon'); ab := ab + 1;
    elsif b_gone and not w_gone then perform km_private.finalize_match(m.id,'1-0','abandon'); ab := ab + 1;
    end if;
  end loop;
  delete from public.queue_entries where last_poll_at < now() - interval '60 seconds';
  update public.invitations set status = 'expired' where status = 'pending' and expires_at <= now();
  update public.rooms set status = 'closed' where status = 'open' and (expires_at <= now() or (guest_id is null and created_at < now() - interval '30 minutes'));
  update public.rematch_offers set status = 'expired' where status = 'pending' and created_at < now() - interval '2 minutes';
  update public.ad_reward_sessions set status = 'expired' where status = 'started' and started_at < now() - interval '30 minutes';
  delete from public.rate_limits where created_at < now() - interval '3 hours';
  delete from realtime.messages where inserted_at < now() - interval '1 day' and false;   -- Supabase prunes realtime.messages itself
  return jsonb_build_object('timeouts',t_out,'abandons',ab,'aborted',ac);
end $$;
revoke execute on function public.svc_sweep() from public, anon, authenticated;
grant execute on function public.svc_sweep() to service_role;

do $$ begin
  begin create extension if not exists pg_cron; exception when others then raise notice 'pg_cron not available here: enable it in Dashboard > Database > Extensions, then run: select cron.schedule(''km-sweep'',''30 seconds'',''select public.svc_sweep()'');'; end;
  if exists(select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('km-sweep','30 seconds','select public.svc_sweep()');
  end if;
end $$;

-- ---------------------------------------------------------------- account deletion (called by the delete-account Edge Function)
create or replace function public.svc_anonymize_account(p_user uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare n text := 'Deleted_' || substr(md5(p_user::text),1,6);
begin
  if exists(select 1 from public.active_players where user_id = p_user) then raise exception 'KM_IN_MATCH'; end if;
  update public.profiles set username = n, username_key = km_private.username_key(n) || substr(md5(p_user::text),7,6), display_name = null, bio = null,
     legacy_local_id = null, preferences = '{}', status = 'deleted', equipped_frame = null, equipped_badge = null, equipped_title = null where id = p_user;
  delete from public.friendships where user_a = p_user or user_b = p_user;
  delete from public.friend_requests where from_id = p_user or to_id = p_user;
  delete from public.blocks where blocker_id = p_user or blocked_id = p_user;
  delete from public.queue_entries where user_id = p_user;
  delete from public.invitations where from_id = p_user or to_id = p_user;
  delete from public.rooms where host_id = p_user or guest_id = p_user;
  delete from public.reports where reporter_id = p_user;
  return jsonb_build_object('ok',true);
end $$;
revoke execute on function public.svc_anonymize_account(uuid) from public, anon, authenticated;
grant execute on function public.svc_anonymize_account(uuid) to service_role;

-- service-role helper for Edge Functions (rate limiting before heavy work)
create or replace function public.svc_rate_limit(p_user uuid, p_action text, p_max int, p_window int) returns void
language sql security definer set search_path = '' as $$ select km_private.rl(p_user,p_action,p_max,p_window) $$;
revoke execute on function public.svc_rate_limit(uuid,text,int,int) from public, anon, authenticated;
grant execute on function public.svc_rate_limit(uuid,text,int,int) to service_role;

-- ---------------------------------------------------------------- final hardening: nothing is public by accident
-- RE-RUN `select km_private.lockdown();` at the end of EVERY future migration that adds tables or functions.
create or replace function km_private.lockdown() returns void language plpgsql set search_path = '' as $$
begin
  -- players read through RLS-protected SELECT only; every write goes through SECURITY DEFINER functions
  revoke all on all tables in schema public from anon;
  revoke insert, update, delete, truncate, references, trigger on all tables in schema public from authenticated;
  revoke all on all sequences in schema public from anon, authenticated;
  revoke all on public.rate_limits from anon, authenticated;     -- internal bookkeeping, not even readable
  -- functions: nobody by default ...
  revoke execute on all functions in schema public from public, anon;
  revoke execute on all functions in schema km_private from public, anon, authenticated;
  -- ... except the helpers that RLS policies call (they only return booleans/uuids)
  grant execute on function km_private.can_watch(uuid,uuid), km_private.is_player(uuid,uuid), km_private.topic_match(text) to authenticated;
  -- the service role (Edge Functions, cron) keeps full access
  grant execute on all functions in schema km_private to service_role;
  grant select on all tables in schema public to service_role;
end $$;
select km_private.lockdown();
alter default privileges in schema public revoke insert, update, delete, truncate on tables from authenticated;
alter default privileges in schema public revoke all on tables from anon;
alter default privileges in schema public revoke execute on functions from anon;
