-- 0004 matches: authoritative online match state, matchmaking, private rooms, invitations, clocks, results, rematch, spectating.
-- Chess legality is checked by the `submit-move` Edge Function (chess.js) which is the ONLY caller of svc_apply_move().
-- Everything that does not need chess rules (resign, draw, timeout, abandon, heartbeat) is plain SQL called with the player's JWT.
create table if not exists public.matches(
  id uuid primary key default gen_random_uuid(),
  mode text not null check (mode in ('quick','ranked','private','friend')),
  rated boolean not null default false,
  white_id uuid not null references public.profiles(id), black_id uuid not null references public.profiles(id),
  minutes int not null check (minutes in (1,3,5,10,15,30)),
  status text not null default 'active' check (status in ('active','finished','aborted')),
  result text check (result in ('1-0','0-1','1/2-1/2')),
  termination text check (termination in ('checkmate','resign','timeout','stalemate','insufficient','repetition','fifty','agreement','abandon','aborted')),
  fen text not null default 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  ply int not null default 0, turn char(1) not null default 'w' check (turn in ('w','b')),
  white_ms bigint not null, black_ms bigint not null,
  started_at timestamptz not null, last_move_at timestamptz not null, ended_at timestamptz,
  white_seen_at timestamptz not null, black_seen_at timestamptz not null,
  draw_offer_by char(1) check (draw_offer_by in ('w','b')),
  allow_spectators boolean not null default false,
  room_id uuid, rematch_of uuid references public.matches(id),
  rating_applied boolean not null default false, rating_note text,
  white_rating_before float8, black_rating_before float8, white_rating_delta float8, black_rating_delta float8,
  white_xp int not null default 0, black_xp int not null default 0,
  created_at timestamptz not null default now(),
  check (white_id <> black_id));                                    -- no self-matches, enforced by the database
create index if not exists matches_white on public.matches (white_id, ended_at desc);
create index if not exists matches_black on public.matches (black_id, ended_at desc);
create index if not exists matches_active on public.matches (status) where status = 'active';
create index if not exists matches_pair on public.matches (least(white_id,black_id), greatest(white_id,black_id), ended_at);

create table if not exists public.match_moves(
  match_id uuid not null references public.matches(id) on delete cascade, ply int not null,
  san text not null, from_sq text not null, to_sq text not null, promo text, fen_after text not null,
  white_ms bigint not null, black_ms bigint not null, played_at timestamptz not null default now(),
  primary key (match_id, ply));                                     -- one move per ply: duplicate submissions cannot both land

create table if not exists public.active_players(                  -- a player can be in at most one active match (primary key)
  user_id uuid primary key references public.profiles(id) on delete cascade,
  match_id uuid not null references public.matches(id) on delete cascade);

create table if not exists public.queue_entries(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  mode text not null check (mode in ('quick','ranked')), minutes int not null, rating float8 not null,
  joined_at timestamptz not null default now(), last_poll_at timestamptz not null default now());
create index if not exists queue_lookup on public.queue_entries (mode, minutes, joined_at);

create table if not exists public.rooms(
  id uuid primary key default gen_random_uuid(), code text not null unique,
  host_id uuid not null references public.profiles(id) on delete cascade, guest_id uuid references public.profiles(id) on delete set null,
  minutes int not null check (minutes in (1,3,5,10,15,30)), host_color text not null default 'r' check (host_color in ('w','b','r')),
  host_ready boolean not null default false, guest_ready boolean not null default false,
  status text not null default 'open' check (status in ('open','closed','started')),
  match_id uuid references public.matches(id) on delete set null,
  expires_at timestamptz not null default now() + interval '30 minutes', created_at timestamptz not null default now());
create index if not exists rooms_host on public.rooms (host_id) where status = 'open';
create index if not exists rooms_guest on public.rooms (guest_id) where status = 'open';

create table if not exists public.invitations(
  id uuid primary key default gen_random_uuid(), room_id uuid not null references public.rooms(id) on delete cascade,
  from_id uuid not null references public.profiles(id) on delete cascade, to_id uuid not null references public.profiles(id) on delete cascade,
  minutes int not null, status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled','expired')),
  expires_at timestamptz not null default now() + interval '2 minutes', created_at timestamptz not null default now(), check (from_id <> to_id));
create unique index if not exists invitations_one_pending on public.invitations (from_id, to_id) where status = 'pending';
create index if not exists invitations_to on public.invitations (to_id) where status = 'pending';

create table if not exists public.rematch_offers(
  match_id uuid not null references public.matches(id) on delete cascade, from_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','expired')),
  new_match_id uuid references public.matches(id), created_at timestamptz not null default now(), primary key (match_id, from_id));

alter table public.matches enable row level security;
alter table public.match_moves enable row level security;
alter table public.active_players enable row level security;
alter table public.queue_entries enable row level security;
alter table public.rooms enable row level security;
alter table public.invitations enable row level security;
alter table public.rematch_offers enable row level security;

-- may this user watch this match? participants always; everyone else only when the match allows spectators (never private/friend)
create or replace function km_private.can_watch(p_match uuid, p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.matches m where m.id = p_match
    and (m.white_id = p_user or m.black_id = p_user or (m.allow_spectators and m.status = 'active'))) $$;
create or replace function km_private.is_player(p_match uuid, p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.matches m where m.id = p_match and (m.white_id = p_user or m.black_id = p_user)) $$;
grant execute on function km_private.can_watch(uuid,uuid), km_private.is_player(uuid,uuid) to authenticated;

create policy matches_read on public.matches for select to authenticated
  using (white_id = (select auth.uid()) or black_id = (select auth.uid()) or (allow_spectators and status = 'active'));
create policy match_moves_read on public.match_moves for select to authenticated using (km_private.can_watch(match_id,(select auth.uid())));
create policy active_players_own on public.active_players for select to authenticated using (user_id = (select auth.uid()));
create policy queue_own on public.queue_entries for select to authenticated using (user_id = (select auth.uid()));
create policy rooms_own on public.rooms for select to authenticated using (host_id = (select auth.uid()) or guest_id = (select auth.uid()));
create policy invitations_own on public.invitations for select to authenticated using (from_id = (select auth.uid()) or to_id = (select auth.uid()));
create policy rematch_own on public.rematch_offers for select to authenticated
  using (km_private.is_player(match_id,(select auth.uid())));
grant select on public.matches, public.match_moves, public.active_players, public.queue_entries, public.rooms, public.invitations, public.rematch_offers to authenticated;

-- ---------------------------------------------------------------- match creation / state
create or replace function km_private.create_match(p_white uuid, p_black uuid, p_minutes int, p_mode text, p_rated boolean, p_room uuid, p_rematch_of uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid := gen_random_uuid(); v_start timestamptz := now() + interval '4 seconds';
begin
  insert into public.matches(id,mode,rated,white_id,black_id,minutes,white_ms,black_ms,started_at,last_move_at,white_seen_at,black_seen_at,allow_spectators,room_id,rematch_of)
    values (v_id,p_mode,p_rated,p_white,p_black,p_minutes,p_minutes*60000,p_minutes*60000,v_start,v_start,now()+interval '10 seconds',now()+interval '10 seconds',
            p_mode in ('quick','ranked'),p_room,p_rematch_of);
  insert into public.active_players(user_id,match_id) values (p_white,v_id),(p_black,v_id);    -- unique violation = somebody is busy
  perform km_private.notify(p_white,'match_found',jsonb_build_object('match_id',v_id,'color','w'));
  perform km_private.notify(p_black,'match_found',jsonb_build_object('match_id',v_id,'color','b'));
  return v_id;
end $$;

create or replace function km_private.match_state(p_match uuid, p_viewer uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare m public.matches; el bigint; wm bigint; bm bigint; mv jsonb; pgn text; you text;
begin
  select * into m from public.matches where id = p_match;
  if m.id is null then return null; end if;
  you := case when m.white_id = p_viewer then 'w' when m.black_id = p_viewer then 'b' else 's' end;
  if you = 's' and not (m.allow_spectators and m.status = 'active') then return null; end if;
  el := case when m.status = 'active' then greatest(0, floor(extract(epoch from (clock_timestamp() - m.last_move_at))*1000)::bigint) else 0 end;
  wm := m.white_ms - case when m.turn = 'w' then el else 0 end; bm := m.black_ms - case when m.turn = 'b' then el else 0 end;
  select coalesce(jsonb_agg(jsonb_build_object('ply',ply,'san',san,'from',from_sq,'to',to_sq,'promo',promo) order by ply),'[]'),
         coalesce(string_agg(case when ply % 2 = 1 then ((ply+1)/2)::text || '. ' else '' end || san, ' ' order by ply),'')
    into mv, pgn from public.match_moves where match_id = m.id;
  return jsonb_build_object('id',m.id,'mode',m.mode,'rated',m.rated,'minutes',m.minutes,'status',m.status,'result',m.result,'termination',m.termination,
    'fen',m.fen,'ply',m.ply,'turn',m.turn,'w_ms',greatest(0,wm),'b_ms',greatest(0,bm),
    'server_ms',floor(extract(epoch from clock_timestamp())*1000)::bigint,
    'starts_in_ms',greatest(0,floor(extract(epoch from (m.started_at - clock_timestamp()))*1000)::bigint),
    'you',you,'white',km_private.mini(m.white_id),'black',km_private.mini(m.black_id),'moves',mv,'pgn',pgn,
    'draw_offer_by',m.draw_offer_by,'allow_spectators',m.allow_spectators,'rating_applied',m.rating_applied,'rating_note',m.rating_note,
    'w_delta',m.white_rating_delta,'b_delta',m.black_rating_delta,'w_xp',m.white_xp,'b_xp',m.black_xp,
    'w_rating',case when m.rating_applied then round((m.white_rating_before + m.white_rating_delta)::numeric)::int end,
    'b_rating',case when m.rating_applied then round((m.black_rating_before + m.black_rating_delta)::numeric)::int end,
    'ended_at',m.ended_at);
end $$;

-- ---------------------------------------------------------------- finishing a match (single place for results, ratings, XP, stats)
create or replace function km_private.finalize_match(p_match uuid, p_result text, p_term text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  m public.matches; rc jsonb := km_private.cfg('ranked'); minp int := coalesce((rc->>'min_plies_for_result')::int,4);
  lim int := coalesce((rc->>'repeat_opponent_limit_24h')::int,3);
  prev24 int; prevd int; rated_ok boolean := false; note text;
  rw public.ratings; rb public.ratings; rdw float8; rdb float8; wk float8; sw float8; sb float8;
  nw record; nb record; xpf numeric; base int; wxp int := 0; bxp int := 0;
  w_won boolean; b_won boolean; drew boolean; mate boolean; wmoves int; bmoves int; payload jsonb; tiernew int;
begin
  select * into m from public.matches where id = p_match for update;
  if m.id is null or m.status <> 'active' then return km_private.match_state(p_match, m.white_id); end if;
  if p_term in ('resign','timeout','abandon') and m.ply < minp then p_term := 'aborted'; p_result := null; end if;
  delete from public.active_players where match_id = m.id;
  delete from public.queue_entries where user_id in (m.white_id,m.black_id);
  if p_term = 'aborted' then
    update public.matches set status='aborted', termination='aborted', result=null, ended_at=now(), draw_offer_by=null where id = m.id;
    perform realtime.send(jsonb_build_object('status','aborted','termination','aborted'),'ended','match:'||m.id,true);
    return km_private.match_state(m.id, m.white_id);
  end if;
  w_won := p_result = '1-0'; b_won := p_result = '0-1'; drew := p_result = '1/2-1/2'; mate := p_term = 'checkmate';
  wmoves := (m.ply+1)/2; bmoves := m.ply/2;
  select count(*) into prev24 from public.matches x where x.id <> m.id and x.status = 'finished' and x.ended_at > now() - interval '24 hours'
     and least(x.white_id,x.black_id) = least(m.white_id,m.black_id) and greatest(x.white_id,x.black_id) = greatest(m.white_id,m.black_id);
  select count(*) into prevd from public.matches x where x.id <> m.id and x.status = 'finished' and x.ended_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'
     and least(x.white_id,x.black_id) = least(m.white_id,m.black_id) and greatest(x.white_id,x.black_id) = greatest(m.white_id,m.black_id);
  update public.matches set status='finished', result=p_result, termination=p_term, ended_at=now(), draw_offer_by=null where id = m.id;

  -- ---- rating (ranked mode only, and only for the first `lim` games between the same two players in 24h)
  if m.rated then
    if prev24 >= lim then note := 'repeat_opponent'; else rated_ok := true; end if;
  end if;
  if rated_ok then
    select * into rw from public.ratings where user_id = least(m.white_id,m.black_id) for update;      -- lock in id order
    select * into rb from public.ratings where user_id = greatest(m.white_id,m.black_id) for update;
    if rw.user_id <> m.white_id then declare t public.ratings := rw; begin rw := rb; rb := t; end; end if;
    wk := 0;
    rdw := least(350, 173.7178*sqrt((rw.rd/173.7178)^2 + floor(extract(epoch from (now() - coalesce(rw.last_game_at,now())))/604800)::float8 * rw.vol^2));
    rdb := least(350, 173.7178*sqrt((rb.rd/173.7178)^2 + floor(extract(epoch from (now() - coalesce(rb.last_game_at,now())))/604800)::float8 * rb.vol^2));
    sw := case when w_won then 1 when drew then 0.5 else 0 end; sb := 1 - sw;
    select * into nw from km_private.glicko2(rw.rating, rdw, rw.vol, rb.rating, rdb, sw);
    select * into nb from km_private.glicko2(rb.rating, rdb, rb.vol, rw.rating, rdw, sb);
    tiernew := km_private.rank_calc(nw.r2, rw.rank_tier);
    update public.ratings set rating=nw.r2, rd=nw.rd2, vol=nw.vol2, games_rated=games_rated+1, peak_rating=greatest(peak_rating,nw.r2),
      rank_tier=tiernew, last_game_at=now(), updated_at=now() where user_id = m.white_id;
    tiernew := km_private.rank_calc(nb.r2, rb.rank_tier);
    update public.ratings set rating=nb.r2, rd=nb.rd2, vol=nb.vol2, games_rated=games_rated+1, peak_rating=greatest(peak_rating,nb.r2),
      rank_tier=tiernew, last_game_at=now(), updated_at=now() where user_id = m.black_id;
    insert into public.rating_history(user_id,match_id,rating_before,rating_after,rd_after,tier_after) values
      (m.white_id,m.id,rw.rating,nw.r2,nw.rd2,(select rank_tier from public.ratings where user_id=m.white_id)),
      (m.black_id,m.id,rb.rating,nb.r2,nb.rd2,(select rank_tier from public.ratings where user_id=m.black_id));
    update public.matches set rating_applied=true, white_rating_before=rw.rating, black_rating_before=rb.rating,
      white_rating_delta=nw.r2-rw.rating, black_rating_delta=nb.r2-rb.rating where id = m.id;
  elsif note is not null then
    update public.matches set rating_note = note where id = m.id;
  end if;

  -- ---- stats
  update public.player_stats set matches=matches+1, wins=wins+w_won::int, losses=losses+b_won::int, draws=draws+drew::int,
     checkmates=checkmates+(mate and w_won)::int, moves=moves+wmoves,
     ranked_matches=ranked_matches+m.rated::int, ranked_wins=ranked_wins+(m.rated and w_won)::int, ranked_losses=ranked_losses+(m.rated and b_won)::int, ranked_draws=ranked_draws+(m.rated and drew)::int,
     casual_matches=casual_matches+(not m.rated)::int, casual_wins=casual_wins+(not m.rated and w_won)::int, casual_losses=casual_losses+(not m.rated and b_won)::int, casual_draws=casual_draws+(not m.rated and drew)::int,
     win_streak=case when w_won then win_streak+1 else 0 end, best_win_streak=greatest(best_win_streak, case when w_won then win_streak+1 else 0 end), updated_at=now()
   where user_id = m.white_id;
  update public.player_stats set matches=matches+1, wins=wins+b_won::int, losses=losses+w_won::int, draws=draws+drew::int,
     checkmates=checkmates+(mate and b_won)::int, moves=moves+bmoves,
     ranked_matches=ranked_matches+m.rated::int, ranked_wins=ranked_wins+(m.rated and b_won)::int, ranked_losses=ranked_losses+(m.rated and w_won)::int, ranked_draws=ranked_draws+(m.rated and drew)::int,
     casual_matches=casual_matches+(not m.rated)::int, casual_wins=casual_wins+(not m.rated and b_won)::int, casual_losses=casual_losses+(not m.rated and w_won)::int, casual_draws=casual_draws+(not m.rated and drew)::int,
     win_streak=case when b_won then win_streak+1 else 0 end, best_win_streak=greatest(best_win_streak, case when b_won then win_streak+1 else 0 end), updated_at=now()
   where user_id = m.black_id;

  -- ---- XP: independent of rating, independent of game length; diminishing for repeated opponents, nothing for very short games
  xpf := case prevd when 0 then 1 when 1 then 0.5 when 2 then 0.25 else 0 end;
  if m.ply >= 8 then
    base := 20 + (case when m.rated then 10 else 0 end);
    wxp := floor((base + case when w_won then 20 when drew then 10 else 0 end + case when mate and w_won then 10 else 0 end) * xpf)::int;
    bxp := floor((base + case when b_won then 20 when drew then 10 else 0 end + case when mate and b_won then 10 else 0 end) * xpf)::int;
    wxp := km_private.grant_xp(m.white_id, wxp, 'match', m.id, 'm');
    bxp := km_private.grant_xp(m.black_id, bxp, 'match', m.id, 'm');
    update public.matches set white_xp = wxp, black_xp = bxp where id = m.id;
  end if;
  perform km_private.check_achievements(m.white_id);
  perform km_private.check_achievements(m.black_id);

  payload := jsonb_build_object('status','finished','result',p_result,'termination',p_term);
  perform realtime.send(payload,'ended','match:'||m.id,true);
  if rated_ok then perform realtime.send('{}'::jsonb,'changed','leaderboard',true); end if;
  return km_private.match_state(m.id, m.white_id);
end $$;

-- ---------------------------------------------------------------- service-role only: accept a move that Edge Function already validated
create or replace function public.svc_apply_move(p_user uuid, p_match uuid, p_expected_ply int, p_san text, p_from text, p_to text,
                                                 p_promo text, p_fen text, p_outcome text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m public.matches; el bigint; rem bigint; nw bigint; nb bigint; res text; term text;
begin
  select * into m from public.matches where id = p_match for update;
  if m.id is null then raise exception 'KM_NOT_FOUND'; end if;
  if not km_private.is_active(p_user) then raise exception 'KM_NO_PROFILE_OR_SUSPENDED'; end if;
  if m.status <> 'active' then raise exception 'KM_MATCH_OVER'; end if;
  if (m.turn = 'w' and m.white_id <> p_user) or (m.turn = 'b' and m.black_id <> p_user) then raise exception 'KM_NOT_YOUR_TURN'; end if;
  if m.ply <> p_expected_ply then raise exception 'KM_STALE'; end if;
  el := greatest(0, floor(extract(epoch from (clock_timestamp() - m.last_move_at))*1000)::bigint);   -- SERVER clock only
  rem := (case when m.turn = 'w' then m.white_ms else m.black_ms end) - el;
  if rem <= 0 then
    perform km_private.finalize_match(m.id, case when m.turn = 'w' then '0-1' else '1-0' end, 'timeout');
    return jsonb_build_object('ok',false,'code','KM_TIMEOUT','over',true);
  end if;
  nw := case when m.turn = 'w' then rem else m.white_ms end; nb := case when m.turn = 'b' then rem else m.black_ms end;
  insert into public.match_moves(match_id,ply,san,from_sq,to_sq,promo,fen_after,white_ms,black_ms) values (m.id,m.ply+1,p_san,p_from,p_to,p_promo,p_fen,nw,nb);
  update public.matches set fen = p_fen, ply = m.ply+1, turn = case when m.turn = 'w' then 'b' else 'w' end, white_ms = nw, black_ms = nb,
      last_move_at = clock_timestamp(), draw_offer_by = null,
      white_seen_at = case when m.turn = 'w' then now() else white_seen_at end, black_seen_at = case when m.turn = 'b' then now() else black_seen_at end
    where id = m.id;
  perform realtime.send(jsonb_build_object('ply',m.ply+1,'san',p_san,'from',p_from,'to',p_to,'promo',p_promo,'fen',p_fen,'w_ms',nw,'b_ms',nb,
          'by',m.turn,'server_ms',floor(extract(epoch from clock_timestamp())*1000)::bigint),'move','match:'||m.id,true);
  if p_outcome is not null then
    if p_outcome = 'checkmate' then res := case when m.turn = 'w' then '1-0' else '0-1' end; term := 'checkmate';
    else res := '1/2-1/2'; term := p_outcome; end if;
    perform km_private.finalize_match(m.id, res, term);
    return jsonb_build_object('ok',true,'ply',m.ply+1,'w_ms',nw,'b_ms',nb,'over',true,'result',res,'termination',term);
  end if;
  return jsonb_build_object('ok',true,'ply',m.ply+1,'w_ms',nw,'b_ms',nb,'over',false);
end $$;

-- ---------------------------------------------------------------- player actions (JWT)
create or replace function public.get_match(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); s jsonb;
begin
  s := km_private.match_state(p_match, me);
  if s is null then raise exception 'KM_NOT_FOUND'; end if;
  return s;
end $$;

create or replace function public.active_match() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); mid uuid;
begin
  select match_id into mid from public.active_players where user_id = me;
  return case when mid is null then null else km_private.match_state(mid, me) end;
end $$;

create or replace function public.match_heartbeat(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; opp timestamptz;
begin
  perform km_private.rl(me,'heartbeat',40,60);
  select * into m from public.matches where id = p_match;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status = 'active' then
    update public.matches set white_seen_at = case when white_id = me then now() else white_seen_at end,
                              black_seen_at = case when black_id = me then now() else black_seen_at end where id = m.id;
  end if;
  update public.profiles set last_seen_at = now() where id = me;
  opp := case when m.white_id = me then m.black_seen_at else m.white_seen_at end;
  return jsonb_build_object('status',m.status,'ply',m.ply,'opp_seen_ms_ago',greatest(0,floor(extract(epoch from (now()-opp))*1000)::bigint),
                            'server_ms',floor(extract(epoch from clock_timestamp())*1000)::bigint);
end $$;

create or replace function public.resign_match(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches;
begin
  select * into m from public.matches where id = p_match for update;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status <> 'active' then return km_private.match_state(m.id, me); end if;
  return km_private.finalize_match(m.id, case when m.white_id = me then '0-1' else '1-0' end, 'resign');
end $$;

create or replace function public.draw_offer(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; c text;
begin
  perform km_private.rl(me,'draw_offer',10,300);
  select * into m from public.matches where id = p_match for update;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status <> 'active' then raise exception 'KM_MATCH_OVER'; end if;
  c := case when m.white_id = me then 'w' else 'b' end;
  if m.draw_offer_by is not null and m.draw_offer_by <> c then return public.draw_respond(p_match, true); end if;   -- crossed offers = agreement
  update public.matches set draw_offer_by = c where id = m.id;
  perform realtime.send(jsonb_build_object('by',c),'draw_offer','match:'||m.id,true);
  return jsonb_build_object('status','offered');
end $$;

create or replace function public.draw_respond(p_match uuid, p_accept boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; c text;
begin
  select * into m from public.matches where id = p_match for update;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status <> 'active' then raise exception 'KM_MATCH_OVER'; end if;
  c := case when m.white_id = me then 'w' else 'b' end;
  if m.draw_offer_by is null or m.draw_offer_by = c then raise exception 'KM_NO_OFFER'; end if;
  if p_accept then return km_private.finalize_match(m.id,'1/2-1/2','agreement'); end if;
  update public.matches set draw_offer_by = null where id = m.id;
  perform realtime.send('{}'::jsonb,'draw_declined','match:'||m.id,true);
  return jsonb_build_object('status','declined');
end $$;

-- any participant may ask the server to check the side-to-move's clock; the SERVER decides
create or replace function public.claim_timeout(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; el bigint; rem bigint;
begin
  perform km_private.rl(me,'claim',30,60);
  select * into m from public.matches where id = p_match for update;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status <> 'active' then return jsonb_build_object('ok',false,'code','KM_MATCH_OVER','state',km_private.match_state(m.id,me)); end if;
  el := greatest(0, floor(extract(epoch from (clock_timestamp() - m.last_move_at))*1000)::bigint);
  rem := (case when m.turn = 'w' then m.white_ms else m.black_ms end) - el;
  if rem > 0 then return jsonb_build_object('ok',false,'code','KM_NOT_EXPIRED','remaining_ms',rem,'state',km_private.match_state(m.id,me)); end if;
  return jsonb_build_object('ok',true,'state',km_private.finalize_match(m.id, case when m.turn = 'w' then '0-1' else '1-0' end,'timeout'));
end $$;

-- the opponent may claim a forfeit once the other side has been silent for longer than the reconnection window
create or replace function public.claim_abandon(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; win int := coalesce((km_private.cfg('rejoin')->>'window_seconds')::int,30); opp timestamptz;
begin
  perform km_private.rl(me,'claim',30,60);
  select * into m from public.matches where id = p_match for update;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status <> 'active' then return jsonb_build_object('ok',false,'code','KM_MATCH_OVER','state',km_private.match_state(m.id,me)); end if;
  opp := case when m.white_id = me then m.black_seen_at else m.white_seen_at end;
  if opp > now() - make_interval(secs => win) then
    return jsonb_build_object('ok',false,'code','KM_STILL_CONNECTED','retry_in_ms',greatest(0,floor(extract(epoch from (opp + make_interval(secs => win) - now()))*1000)::bigint));
  end if;
  return jsonb_build_object('ok',true,'state',km_private.finalize_match(m.id, case when m.white_id = me then '1-0' else '0-1' end,'abandon'));
end $$;

-- ---------------------------------------------------------------- matchmaking
create or replace function km_private.vless(a text, b text) returns boolean
language sql immutable set search_path = '' as $$
  select case when a ~ '^[0-9]+(\.[0-9]+){0,3}$' and b ~ '^[0-9]+(\.[0-9]+){0,3}$' then string_to_array(a,'.')::int[] < string_to_array(b,'.')::int[] else false end $$;

create or replace function km_private.try_match(p_user uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare q public.queue_entries; c public.queue_entries; w uuid; b uuid; mid uuid; wait float8;
begin
  select * into q from public.queue_entries where user_id = p_user;
  if q.user_id is null then return null; end if;
  perform pg_advisory_xact_lock(hashtext('kmq:' || q.mode || ':' || q.minutes));
  select * into q from public.queue_entries where user_id = p_user;
  if q.user_id is null then return null; end if;
  select x.* into c from public.queue_entries x
   where x.user_id <> p_user and x.mode = q.mode and x.minutes = q.minutes and x.last_poll_at > now() - interval '25 seconds'
     and not km_private.blocked_between(x.user_id, p_user)
     and (q.mode = 'quick' or abs(x.rating - q.rating) <=
          least(800, 100 + 25 * floor(greatest(extract(epoch from (now() - x.joined_at)), extract(epoch from (now() - q.joined_at))) / 5)))
   order by abs(x.rating - q.rating), x.joined_at limit 1;
  if c.user_id is null then return null; end if;
  if random() < 0.5 then w := p_user; b := c.user_id; else w := c.user_id; b := p_user; end if;
  delete from public.queue_entries where user_id in (p_user, c.user_id);
  begin
    mid := km_private.create_match(w, b, q.minutes, q.mode, q.mode = 'ranked', null, null);
  exception when unique_violation then return null; end;     -- one of them got into a match elsewhere; entries are already removed
  return mid;
end $$;

create or replace function public.queue_join(p_mode text, p_minutes int, p_client_version text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); mid uuid; rating float8; kind text;
begin
  perform km_private.rl(me,'queue',15,60);
  if p_mode not in ('quick','ranked') or p_minutes not in (1,3,5,10,15,30) then raise exception 'KM_BAD_REQUEST'; end if;
  if p_client_version is not null and km_private.vless(p_client_version, km_private.cfg('client')->>'min_supported') then raise exception 'KM_CLIENT_OUTDATED'; end if;
  if exists(select 1 from public.active_players where user_id = me) then raise exception 'KM_ALREADY_IN_MATCH'; end if;
  select account_kind into kind from public.profiles where id = me;
  if p_mode = 'ranked' and kind = 'guest' and coalesce((km_private.cfg('ranked')->>'requires_linked_account')::boolean,true) then raise exception 'KM_RANKED_REQUIRES_ACCOUNT'; end if;
  select r.rating into rating from public.ratings r where r.user_id = me;
  insert into public.queue_entries(user_id,mode,minutes,rating) values (me,p_mode,p_minutes,coalesce(rating,1000))
    on conflict (user_id) do update set mode = excluded.mode, minutes = excluded.minutes, rating = excluded.rating, joined_at = now(), last_poll_at = now();
  mid := km_private.try_match(me);
  return case when mid is null then jsonb_build_object('status','searching') else jsonb_build_object('status','matched','match_id',mid) end;
end $$;

create or replace function public.queue_poll() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); mid uuid; q public.queue_entries;
begin
  perform km_private.rl(me,'queue_poll',40,60);
  update public.queue_entries set last_poll_at = now() where user_id = me returning * into q;
  if q.user_id is null then
    select match_id into mid from public.active_players where user_id = me;
    return case when mid is null then jsonb_build_object('status','idle') else jsonb_build_object('status','matched','match_id',mid) end;
  end if;
  mid := km_private.try_match(me);
  return case when mid is null then jsonb_build_object('status','searching','waited_s',floor(extract(epoch from (now() - q.joined_at)))::int,
                                                       'queued',(select count(*) from public.queue_entries where mode = q.mode and minutes = q.minutes))
              else jsonb_build_object('status','matched','match_id',mid) end;
end $$;

create or replace function public.queue_leave() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); mid uuid;
begin
  delete from public.queue_entries where user_id = me;
  select match_id into mid from public.active_players where user_id = me;
  return case when mid is null then jsonb_build_object('status','idle') else jsonb_build_object('status','matched','match_id',mid) end;
end $$;

-- ---------------------------------------------------------------- private rooms
create or replace function km_private.room_json(p_room uuid, p_viewer uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id',r.id,'code',r.code,'minutes',r.minutes,'status',r.status,'host_color',r.host_color,'host_ready',r.host_ready,'guest_ready',r.guest_ready,
    'host',km_private.mini(r.host_id),'guest',case when r.guest_id is null then null else km_private.mini(r.guest_id) end,
    'match_id',r.match_id,'expires_at',r.expires_at,'you',case when r.host_id = p_viewer then 'host' when r.guest_id = p_viewer then 'guest' else null end)
  from public.rooms r where r.id = p_room $$;

create or replace function km_private.room_push(p_room uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare r public.rooms;
begin
  select * into r from public.rooms where id = p_room;
  if r.id is null then return; end if;
  perform km_private.notify(r.host_id,'room_update',km_private.room_json(r.id,r.host_id));
  if r.guest_id is not null then perform km_private.notify(r.guest_id,'room_update',km_private.room_json(r.id,r.guest_id)); end if;
end $$;

create or replace function km_private.new_room(p_host uuid, p_minutes int, p_color text, p_ready boolean) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_code text; i int := 0;
begin
  if p_minutes not in (1,3,5,10,15,30) or p_color not in ('w','b','r') then raise exception 'KM_BAD_REQUEST'; end if;
  if exists(select 1 from public.active_players where user_id = p_host) then raise exception 'KM_ALREADY_IN_MATCH'; end if;
  update public.rooms set status = 'closed' where host_id = p_host and status = 'open';
  loop
    v_code := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
    begin
      insert into public.rooms(code,host_id,minutes,host_color,host_ready) values (v_code,p_host,p_minutes,p_color,p_ready) returning id into v_id;
      exit;
    exception when unique_violation then i := i + 1; if i > 8 then raise exception 'KM_TRY_AGAIN'; end if; end;
  end loop;
  return v_id;
end $$;

create or replace function public.create_room(p_minutes int, p_color text default 'r') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); v uuid;
begin
  perform km_private.rl(me,'room',10,300);
  v := km_private.new_room(me,p_minutes,p_color,false);
  return km_private.room_json(v,me);
end $$;

create or replace function public.join_room(p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); r public.rooms;
begin
  perform km_private.rl(me,'join_room',15,300);
  select * into r from public.rooms where code = upper(trim(p_code)) and status = 'open' and expires_at > now() for update;
  if r.id is null or km_private.blocked_between(me,r.host_id) then raise exception 'KM_ROOM_NOT_FOUND'; end if;
  if r.host_id = me then return km_private.room_json(r.id,me); end if;
  if r.guest_id is not null and r.guest_id <> me then raise exception 'KM_ROOM_FULL'; end if;
  if exists(select 1 from public.active_players where user_id = me) then raise exception 'KM_ALREADY_IN_MATCH'; end if;
  update public.rooms set guest_id = me, guest_ready = false where id = r.id;
  perform km_private.room_push(r.id);
  return km_private.room_json(r.id,me);
end $$;

create or replace function public.get_room(p_room uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); r public.rooms;
begin
  select * into r from public.rooms where id = p_room;
  if r.id is null or (r.host_id <> me and r.guest_id is distinct from me) then raise exception 'KM_ROOM_NOT_FOUND'; end if;
  return km_private.room_json(r.id,me);
end $$;

create or replace function public.room_set_ready(p_room uuid, p_ready boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); r public.rooms;
begin
  select * into r from public.rooms where id = p_room and status = 'open' for update;
  if r.id is null or (r.host_id <> me and r.guest_id is distinct from me) then raise exception 'KM_ROOM_NOT_FOUND'; end if;
  if r.host_id = me then update public.rooms set host_ready = p_ready where id = r.id; else update public.rooms set guest_ready = p_ready where id = r.id; end if;
  perform km_private.room_push(r.id);
  return km_private.room_json(r.id,me);
end $$;

create or replace function public.room_set_options(p_room uuid, p_minutes int, p_color text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  if p_minutes not in (1,3,5,10,15,30) or p_color not in ('w','b','r') then raise exception 'KM_BAD_REQUEST'; end if;
  update public.rooms set minutes = p_minutes, host_color = p_color, guest_ready = false where id = p_room and host_id = me and status = 'open';
  if not found then raise exception 'KM_ROOM_NOT_FOUND'; end if;
  perform km_private.room_push(p_room);
  return km_private.room_json(p_room,me);
end $$;

create or replace function public.room_start(p_room uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); r public.rooms; w uuid; b uuid; mid uuid;
begin
  select * into r from public.rooms where id = p_room and status = 'open' for update;
  if r.id is null or r.host_id <> me then raise exception 'KM_ROOM_NOT_FOUND'; end if;
  if r.guest_id is null then raise exception 'KM_WAITING_FOR_GUEST'; end if;
  if not (r.host_ready and r.guest_ready) then raise exception 'KM_NOT_READY'; end if;
  if r.host_color = 'w' or (r.host_color = 'r' and random() < 0.5) then w := r.host_id; b := r.guest_id; else w := r.guest_id; b := r.host_id; end if;
  begin
    mid := km_private.create_match(w,b,r.minutes, case when exists(select 1 from public.invitations where room_id = r.id and status = 'accepted') then 'friend' else 'private' end, false, r.id, null);
  exception when unique_violation then raise exception 'KM_PLAYER_BUSY'; end;
  update public.rooms set status = 'started', match_id = mid where id = r.id;
  return jsonb_build_object('match_id',mid);
end $$;

create or replace function public.room_leave(p_room uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); r public.rooms;
begin
  select * into r from public.rooms where id = p_room for update;
  if r.id is null or (r.host_id <> me and r.guest_id is distinct from me) then raise exception 'KM_ROOM_NOT_FOUND'; end if;
  if r.status <> 'open' then return jsonb_build_object('status',r.status); end if;
  if r.host_id = me then
    update public.rooms set status = 'closed' where id = r.id;
    update public.invitations set status = 'cancelled' where room_id = r.id and status = 'pending';
    if r.guest_id is not null then perform km_private.notify(r.guest_id,'room_closed',jsonb_build_object('room',r.id)); end if;
  else
    update public.rooms set guest_id = null, guest_ready = false where id = r.id;
    perform km_private.room_push(r.id);
  end if;
  return jsonb_build_object('status','left');
end $$;

-- ---------------------------------------------------------------- friend invitations (Play interface, never the Social tab)
create or replace function public.invite_friend(p_friend uuid, p_minutes int default 10) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); room uuid; inv uuid; pres text;
begin
  perform km_private.rl(me,'invite',12,60);
  if not km_private.are_friends(me,p_friend) or km_private.blocked_between(me,p_friend) then raise exception 'KM_NOT_FRIENDS'; end if;
  pres := km_private.presence(p_friend);
  if pres = 'offline' then raise exception 'KM_FRIEND_OFFLINE'; end if;
  if pres = 'in_match' then raise exception 'KM_FRIEND_BUSY'; end if;
  update public.invitations set status = 'cancelled' where from_id = me and to_id = p_friend and status = 'pending';
  room := km_private.new_room(me,p_minutes,'r',true);
  insert into public.invitations(room_id,from_id,to_id,minutes) values (room,me,p_friend,p_minutes) returning id into inv;
  perform km_private.notify(p_friend,'invitation',jsonb_build_object('id',inv,'from',km_private.mini(me),'minutes',p_minutes,'expires_in_s',120));
  return jsonb_build_object('invitation',inv,'room',km_private.room_json(room,me));
end $$;

create or replace function public.invitations_list() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  return jsonb_build_object(
   'incoming',coalesce((select jsonb_agg(jsonb_build_object('id',id,'from',km_private.mini(from_id),'minutes',minutes,'expires_in_s',greatest(0,floor(extract(epoch from (expires_at-now())))::int)) order by created_at)
                        from public.invitations where to_id = me and status = 'pending' and expires_at > now()),'[]'),
   'outgoing',coalesce((select jsonb_agg(jsonb_build_object('id',id,'to',km_private.mini(to_id),'minutes',minutes,'room',room_id,'expires_in_s',greatest(0,floor(extract(epoch from (expires_at-now())))::int)) order by created_at)
                        from public.invitations where from_id = me and status = 'pending' and expires_at > now()),'[]'));
end $$;

create or replace function public.respond_invitation(p_id uuid, p_accept boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); i public.invitations; r public.rooms;
begin
  select * into i from public.invitations where id = p_id for update;
  if i.id is null or i.to_id <> me or i.status <> 'pending' then raise exception 'KM_NOT_FOUND'; end if;
  if i.expires_at <= now() then update public.invitations set status = 'expired' where id = i.id; raise exception 'KM_INVITATION_EXPIRED'; end if;
  if not p_accept then
    update public.invitations set status = 'declined' where id = i.id;
    update public.rooms set status = 'closed' where id = i.room_id and status = 'open';
    perform km_private.notify(i.from_id,'invitation_declined',jsonb_build_object('id',i.id,'by',km_private.mini(me)));
    return jsonb_build_object('status','declined');
  end if;
  if exists(select 1 from public.active_players where user_id = me) then raise exception 'KM_ALREADY_IN_MATCH'; end if;
  select * into r from public.rooms where id = i.room_id and status = 'open' for update;
  if r.id is null then update public.invitations set status = 'cancelled' where id = i.id; raise exception 'KM_ROOM_NOT_FOUND'; end if;
  update public.rooms set guest_id = me, guest_ready = true where id = r.id;
  update public.invitations set status = 'accepted' where id = i.id;
  perform km_private.notify(i.from_id,'invitation_accepted',jsonb_build_object('id',i.id,'by',km_private.mini(me),'room',r.id));
  perform km_private.room_push(r.id);
  return jsonb_build_object('status','accepted','room',km_private.room_json(r.id,me));
end $$;

create or replace function public.cancel_invitation(p_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); i public.invitations;
begin
  update public.invitations set status = 'cancelled' where id = p_id and from_id = me and status = 'pending' returning * into i;
  if i.id is null then raise exception 'KM_NOT_FOUND'; end if;
  update public.rooms set status = 'closed' where id = i.room_id and status = 'open' and guest_id is null;
  perform km_private.notify(i.to_id,'invitation_cancelled',jsonb_build_object('id',i.id));
  return jsonb_build_object('status','cancelled');
end $$;

-- ---------------------------------------------------------------- rematch
create or replace function public.rematch_request(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; opp uuid; other public.rematch_offers; mid uuid;
begin
  perform km_private.rl(me,'rematch',10,300);
  select * into m from public.matches where id = p_match;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  if m.status <> 'finished' then raise exception 'KM_MATCH_NOT_FINISHED'; end if;
  if m.ended_at < now() - interval '10 minutes' then raise exception 'KM_REMATCH_EXPIRED'; end if;
  opp := case when m.white_id = me then m.black_id else m.white_id end;
  select * into other from public.rematch_offers where match_id = m.id and from_id = opp and status = 'pending';
  if other.match_id is not null then return public.rematch_respond(p_match, true); end if;
  insert into public.rematch_offers(match_id,from_id) values (m.id,me)
    on conflict (match_id,from_id) do update set status = 'pending', created_at = now();
  perform km_private.notify(opp,'rematch_offer',jsonb_build_object('match_id',m.id,'from',km_private.mini(me)));
  perform realtime.send(jsonb_build_object('from',me),'rematch_offer','match:'||m.id,true);
  return jsonb_build_object('status','offered');
end $$;

create or replace function public.rematch_respond(p_match uuid, p_accept boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); m public.matches; o public.rematch_offers; opp uuid; mid uuid;
begin
  select * into m from public.matches where id = p_match;
  if m.id is null or (m.white_id <> me and m.black_id <> me) then raise exception 'KM_NOT_FOUND'; end if;
  opp := case when m.white_id = me then m.black_id else m.white_id end;
  select * into o from public.rematch_offers where match_id = m.id and from_id = opp and status = 'pending' and created_at > now() - interval '2 minutes' for update;
  if o.match_id is null then raise exception 'KM_NO_OFFER'; end if;
  if not p_accept then
    update public.rematch_offers set status = 'declined' where match_id = m.id and from_id = opp;
    perform realtime.send(jsonb_build_object('by',me),'rematch_declined','match:'||m.id,true);
    return jsonb_build_object('status','declined');
  end if;
  begin
    mid := km_private.create_match(m.black_id, m.white_id, m.minutes, m.mode, m.rated, null, m.id);     -- colours swap
  exception when unique_violation then raise exception 'KM_PLAYER_BUSY'; end;
  update public.rematch_offers set status = 'accepted', new_match_id = mid where match_id = m.id and from_id = opp;
  perform realtime.send(jsonb_build_object('new_match_id',mid),'rematch_accepted','match:'||m.id,true);
  return jsonb_build_object('status','accepted','match_id',mid);
end $$;

-- ---------------------------------------------------------------- spectating / history
create or replace function public.list_live_matches(p_limit int default 20) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id',id,'mode',mode,'minutes',minutes,'ply',ply,'white',km_private.mini(white_id),'black',km_private.mini(black_id)) order by ply desc)
    from (select * from public.matches where status = 'active' and allow_spectators and white_id <> me and black_id <> me and ply >= 2
          order by created_at desc limit least(greatest(p_limit,1),50)) s),'[]');
end $$;

create or replace function public.spectate_match(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); s jsonb;
begin
  perform km_private.rl(me,'spectate',30,60);
  s := km_private.match_state(p_match, me);
  if s is null then raise exception 'KM_NOT_FOUND'; end if;
  return s;
end $$;

create or replace function public.match_history(p_limit int default 20, p_offset int default 0) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  return coalesce((select jsonb_agg(row order by ended desc) from (
    select m.ended_at as ended, jsonb_build_object('id',m.id,'at',m.ended_at,'status',m.status,'mode',m.mode,'rated',m.rated,'minutes',m.minutes,
      'color',case when m.white_id = me then 'w' else 'b' end,
      'result',case when m.status = 'aborted' then 'aborted' when m.result = '1/2-1/2' then 'draw'
                    when (m.result = '1-0' and m.white_id = me) or (m.result = '0-1' and m.black_id = me) then 'win' else 'loss' end,
      'termination',m.termination,'plies',m.ply,'duration_s',greatest(0,floor(extract(epoch from (m.ended_at - m.started_at)))::int),
      'opponent',km_private.mini(case when m.white_id = me then m.black_id else m.white_id end),
      'rating_delta',case when m.rating_applied then round((case when m.white_id = me then m.white_rating_delta else m.black_rating_delta end)::numeric,1) end,
      'xp',case when m.white_id = me then m.white_xp else m.black_xp end) as row
    from public.matches m where (m.white_id = me or m.black_id = me) and m.status in ('finished','aborted')
    order by m.ended_at desc limit least(greatest(p_limit,1),100) offset greatest(p_offset,0)) s),'[]');
end $$;

do $$ declare f text; begin
  foreach f in array array['get_match(uuid)','active_match()','match_heartbeat(uuid)','resign_match(uuid)','draw_offer(uuid)','draw_respond(uuid,boolean)',
    'claim_timeout(uuid)','claim_abandon(uuid)','queue_join(text,int,text)','queue_poll()','queue_leave()','create_room(int,text)','join_room(text)',
    'get_room(uuid)','room_set_ready(uuid,boolean)','room_set_options(uuid,int,text)','room_start(uuid)','room_leave(uuid)','invite_friend(uuid,int)',
    'invitations_list()','respond_invitation(uuid,boolean)','cancel_invitation(uuid)','rematch_request(uuid)','rematch_respond(uuid,boolean)',
    'list_live_matches(int)','spectate_match(uuid)','match_history(int,int)'] loop
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
revoke execute on function public.svc_apply_move(uuid,uuid,int,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.svc_apply_move(uuid,uuid,int,text,text,text,text,text,text) to service_role;
