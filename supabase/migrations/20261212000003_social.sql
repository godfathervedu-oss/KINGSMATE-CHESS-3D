-- 0003 social: friends, requests, blocks, reports, player search & public profiles.
-- The Social area only manages friendships. Match invitations live in the matches migration (Play / Multiplayer UI).
create table if not exists public.friendships(
  user_a uuid not null references public.profiles(id) on delete cascade,
  user_b uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_a, user_b), check (user_a < user_b));
create index if not exists friendships_b on public.friendships (user_b);

create table if not exists public.friend_requests(
  id uuid primary key default gen_random_uuid(),
  from_id uuid not null references public.profiles(id) on delete cascade,
  to_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled')),
  created_at timestamptz not null default now(), responded_at timestamptz, check (from_id <> to_id));
-- one open request per pair, in either direction: no duplicates, no crossed requests
create unique index if not exists friend_requests_open_pair on public.friend_requests
  (least(from_id,to_id), greatest(from_id,to_id)) where status = 'pending';
create index if not exists friend_requests_to on public.friend_requests (to_id) where status = 'pending';
create index if not exists friend_requests_from on public.friend_requests (from_id) where status = 'pending';

create table if not exists public.blocks(
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (blocker_id, blocked_id), check (blocker_id <> blocked_id));
create index if not exists blocks_blocked on public.blocks (blocked_id);

create table if not exists public.reports(
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_id uuid not null references public.profiles(id) on delete cascade,
  match_id uuid, reason text not null check (reason in ('cheating','abuse','spam','inappropriate_name','other')),
  details text check (char_length(details) <= 500), status text not null default 'open' check (status in ('open','reviewed','dismissed')),
  created_at timestamptz not null default now());

alter table public.friendships enable row level security;
alter table public.friend_requests enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;
create policy friendships_own on public.friendships for select to authenticated
  using (user_a = (select auth.uid()) or user_b = (select auth.uid()));
create policy friend_requests_own on public.friend_requests for select to authenticated
  using (from_id = (select auth.uid()) or to_id = (select auth.uid()));
create policy blocks_own on public.blocks for select to authenticated using (blocker_id = (select auth.uid()));
create policy reports_own on public.reports for select to authenticated using (reporter_id = (select auth.uid()));
grant select on public.friendships, public.friend_requests, public.blocks, public.reports to authenticated;

-- ---------------------------------------------------------------- helpers
create or replace function km_private.me() returns uuid language plpgsql stable set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'KM_AUTH'; end if;
  if not km_private.is_active(u) then raise exception 'KM_NO_PROFILE_OR_SUSPENDED'; end if;
  return u;
end $$;

create or replace function km_private.blocked_between(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.blocks where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a)) $$;

create or replace function km_private.are_friends(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.friendships where user_a = least(a,b) and user_b = greatest(a,b)) $$;

create or replace function km_private.presence(p_user uuid) returns text
language plpgsql stable security definer set search_path = '' as $$
begin
  if exists(select 1 from public.active_players where user_id = p_user) then return 'in_match'; end if;
  if exists(select 1 from public.profiles where id = p_user and last_seen_at > now() - interval '90 seconds') then return 'online'; end if;
  return 'offline';
end $$;

create or replace function km_private.mini(p_user uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id',p.id,'code',p.player_code,'username',p.username,'icon',p.avatar_icon,'hue',p.avatar_hue,
    'level',coalesce(x.level,1),'rank',km_private.rank_info(r.rating,r.games_rated,r.rank_tier),
    'frame',p.equipped_frame,'badge',p.equipped_badge,'title',p.equipped_title)
  from public.profiles p
  left join public.ratings r on r.user_id = p.id left join public.player_xp x on x.user_id = p.id
  where p.id = p_user $$;

create or replace function km_private.resolve_player(p_ref text) returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare v uuid;
begin
  if p_ref is null or length(p_ref) > 40 then return null; end if;
  if p_ref ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    select id into v from public.profiles where id = p_ref::uuid and status <> 'banned';
  elsif upper(p_ref) like 'KM-%' then
    select id into v from public.profiles where player_code = upper(p_ref) and status <> 'banned';
  else
    select id into v from public.profiles where lower(username) = lower(p_ref) and status <> 'banned';
  end if;
  return v;
end $$;

create or replace function km_private.notify(p_user uuid, p_event text, p_payload jsonb default '{}')
returns void language sql security definer set search_path = '' as $$
  select realtime.send(p_payload, p_event, 'user:' || p_user, true) $$;

create or replace function km_private.relation(p_me uuid, p_other uuid) returns text
language sql stable security definer set search_path = '' as $$
  select case
    when p_me = p_other then 'self'
    when exists(select 1 from public.blocks where blocker_id = p_me and blocked_id = p_other) then 'blocked'
    when km_private.are_friends(p_me,p_other) then 'friend'
    when exists(select 1 from public.friend_requests where from_id = p_me and to_id = p_other and status='pending') then 'pending_out'
    when exists(select 1 from public.friend_requests where from_id = p_other and to_id = p_me and status='pending') then 'pending_in'
    else 'none' end $$;

-- ---------------------------------------------------------------- public API
create or replace function public.search_players(p_query text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); q text := trim(coalesce(p_query,'')); out jsonb;
begin
  if char_length(q) < 2 then return '[]'::jsonb; end if;
  perform km_private.rl(me,'search',20,60);
  q := replace(replace(replace(q,'\','\\'),'%','\%'),'_','\_');
  select coalesce(jsonb_agg(km_private.mini(id) || jsonb_build_object('relation',km_private.relation(me,id),'presence',km_private.presence(id))),'[]')
    into out from (
      select p.id from public.profiles p
      where p.id <> me and p.status = 'active' and not km_private.blocked_between(me,p.id)
        and (lower(p.username) like lower(q) || '%' or p.player_code = upper(trim(p_query)))
      order by (lower(p.username) = lower(trim(p_query))) desc, p.username limit 10) s;
  return out;
end $$;

create or replace function public.get_profile(p_player text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); t uuid := km_private.resolve_player(p_player); s public.player_stats; r public.ratings; x public.player_xp;
begin
  if t is null or (t <> me and km_private.blocked_between(me,t)) then raise exception 'KM_NOT_FOUND'; end if;
  select * into s from public.player_stats where user_id = t;
  select * into r from public.ratings where user_id = t;
  select * into x from public.player_xp where user_id = t;
  return km_private.mini(t) || jsonb_build_object(
    'relation',km_private.relation(me,t),'presence',km_private.presence(t),
    'member_since',(select created_at from public.profiles where id = t),
    'bio',(select bio from public.profiles where id = t),
    'xp',x.xp,'level_floor',km_private.xp_to_reach(x.level),'level_next',km_private.xp_to_reach(least(100,x.level+1)),
    'rating',case when r.games_rated >= coalesce((km_private.cfg('ranked')->>'placement_games')::int,10) then round(r.rating)::int else null end,
    'peak_rating',case when r.games_rated >= coalesce((km_private.cfg('ranked')->>'placement_games')::int,10) then round(r.peak_rating)::int else null end,
    'achievements',(select count(*) from public.player_achievements where user_id = t),
    'stats',to_jsonb(s) - 'user_id' - 'updated_at',
    'win_pct',case when s.matches > 0 then round(100.0*s.wins/s.matches,1) else 0 end);
end $$;

create or replace function public.friends_list() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  return coalesce((select jsonb_agg(km_private.mini(f.fid) || jsonb_build_object('presence',km_private.presence(f.fid),'since',f.created_at)
                   order by f.created_at desc)
    from (select case when user_a = me then user_b else user_a end as fid, created_at
          from public.friendships where user_a = me or user_b = me) f),'[]');
end $$;

create or replace function public.friend_requests_list() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  return jsonb_build_object(
    'incoming',coalesce((select jsonb_agg(jsonb_build_object('id',id,'at',created_at,'from',km_private.mini(from_id)) order by created_at desc)
                         from public.friend_requests where to_id = me and status = 'pending'),'[]'),
    'outgoing',coalesce((select jsonb_agg(jsonb_build_object('id',id,'at',created_at,'to',km_private.mini(to_id)) order by created_at desc)
                         from public.friend_requests where from_id = me and status = 'pending'),'[]'));
end $$;

create or replace function public.send_friend_request(p_target text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); t uuid := km_private.resolve_player(p_target); lim jsonb := km_private.cfg('limits'); rid uuid; rev uuid;
begin
  perform km_private.rl(me,'friend_req',(lim->>'friend_requests_per_hour')::int,3600);
  if t is null or not km_private.is_active(t) then raise exception 'KM_NOT_FOUND'; end if;
  if t = me then raise exception 'KM_SELF'; end if;
  if km_private.blocked_between(me,t) then raise exception 'KM_NOT_FOUND'; end if;     -- do not reveal blocks
  if km_private.are_friends(me,t) then raise exception 'KM_ALREADY_FRIENDS'; end if;
  if (select count(*) from public.friendships where user_a = me or user_b = me) >= (lim->>'max_friends')::int then raise exception 'KM_FRIEND_LIMIT'; end if;
  select id into rev from public.friend_requests where from_id = t and to_id = me and status = 'pending';
  if rev is not null then                                   -- they already asked us: accept instead of crossing requests
    perform public.respond_friend_request(rev, true);
    return jsonb_build_object('status','friends');
  end if;
  if (select count(*) from public.friend_requests where from_id = me and status = 'pending') >= (lim->>'max_pending_out')::int then raise exception 'KM_TOO_MANY_PENDING'; end if;
  begin
    insert into public.friend_requests(from_id,to_id) values (me,t) returning id into rid;
  exception when unique_violation then raise exception 'KM_REQUEST_EXISTS'; end;
  perform km_private.notify(t,'friend_request',jsonb_build_object('id',rid,'from',km_private.mini(me)));
  return jsonb_build_object('status','sent','id',rid);
end $$;

create or replace function public.respond_friend_request(p_id uuid, p_accept boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); fr public.friend_requests;
begin
  select * into fr from public.friend_requests where id = p_id for update;
  if fr.id is null or fr.to_id <> me or fr.status <> 'pending' then raise exception 'KM_NOT_FOUND'; end if;
  if p_accept then
    if km_private.blocked_between(me,fr.from_id) then raise exception 'KM_NOT_FOUND'; end if;
    update public.friend_requests set status = 'accepted', responded_at = now() where id = p_id;
    insert into public.friendships(user_a,user_b) values (least(me,fr.from_id),greatest(me,fr.from_id)) on conflict do nothing;
    perform km_private.notify(fr.from_id,'friend_accepted',jsonb_build_object('by',km_private.mini(me)));
  else
    update public.friend_requests set status = 'declined', responded_at = now() where id = p_id;
  end if;
  return jsonb_build_object('status',case when p_accept then 'accepted' else 'declined' end);
end $$;

create or replace function public.cancel_friend_request(p_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  update public.friend_requests set status = 'cancelled', responded_at = now() where id = p_id and from_id = me and status = 'pending';
  if not found then raise exception 'KM_NOT_FOUND'; end if;
  return jsonb_build_object('status','cancelled');
end $$;

create or replace function public.remove_friend(p_friend uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  delete from public.friendships where user_a = least(me,p_friend) and user_b = greatest(me,p_friend);
  if not found then raise exception 'KM_NOT_FOUND'; end if;
  perform km_private.notify(p_friend,'friend_removed',jsonb_build_object('by',me));
  return jsonb_build_object('status','removed');
end $$;

create or replace function public.block_player(p_target text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); t uuid := km_private.resolve_player(p_target);
begin
  perform km_private.rl(me,'block',30,3600);
  if t is null or t = me then raise exception 'KM_NOT_FOUND'; end if;
  insert into public.blocks(blocker_id,blocked_id) values (me,t) on conflict do nothing;
  delete from public.friendships where user_a = least(me,t) and user_b = greatest(me,t);
  update public.friend_requests set status = 'cancelled', responded_at = now()
    where status = 'pending' and ((from_id = me and to_id = t) or (from_id = t and to_id = me));
  return jsonb_build_object('status','blocked');
end $$;

create or replace function public.unblock_player(p_target uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  delete from public.blocks where blocker_id = me and blocked_id = p_target;
  return jsonb_build_object('status','unblocked');
end $$;

create or replace function public.blocked_list() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  return coalesce((select jsonb_agg(km_private.mini(blocked_id) order by created_at desc) from public.blocks where blocker_id = me),'[]');
end $$;

create or replace function public.report_player(p_target text, p_reason text, p_details text default null, p_match uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); t uuid := km_private.resolve_player(p_target);
begin
  perform km_private.rl(me,'report',10,3600);
  if t is null or t = me then raise exception 'KM_NOT_FOUND'; end if;
  insert into public.reports(reporter_id,target_id,match_id,reason,details) values (me,t,p_match,p_reason,left(p_details,500));
  return jsonb_build_object('status','reported');
end $$;

do $$ declare f text; begin
  foreach f in array array['search_players(text)','get_profile(text)','friends_list()','friend_requests_list()','send_friend_request(text)',
    'respond_friend_request(uuid,boolean)','cancel_friend_request(uuid)','remove_friend(uuid)','block_player(text)','unblock_player(uuid)',
    'blocked_list()','report_player(text,text,text,uuid)'] loop
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
-- helper functions used inside policies / RLS must be callable by signed-in users
grant execute on function km_private.are_friends(uuid,uuid), km_private.blocked_between(uuid,uuid) to authenticated;
