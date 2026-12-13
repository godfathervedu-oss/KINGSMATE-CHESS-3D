-- 0005 rewards & advertising configuration. Rewards are COSMETIC ONLY: tokens buy profile frames, badges and titles.
-- Nothing here can influence ratings, matchmaking or any competitive outcome.
create table if not exists public.ad_config(
  id int primary key default 1 check (id = 1),
  mode text not null default 'off' check (mode in ('off','test','production')),
  provider text not null default 'test' check (provider in ('test','gpt','adsense_h5')),
  allow_test_rewards boolean not null default false,
  banner_enabled boolean not null default false,
  interstitial_enabled boolean not null default false,
  rewarded_enabled boolean not null default false,
  first_match_free boolean not null default true,
  interstitial_cooldown_sec int not null default 240 check (interstitial_cooldown_sec >= 60),
  interstitial_max_per_session int not null default 3 check (interstitial_max_per_session between 0 and 20),
  min_matches_between int not null default 2 check (min_matches_between >= 1),
  rewarded_tokens int not null default 25 check (rewarded_tokens between 1 and 200),
  rewarded_daily_cap int not null default 5 check (rewarded_daily_cap between 0 and 30),
  rewarded_cooldown_sec int not null default 300 check (rewarded_cooldown_sec >= 30),
  rewarded_min_watch_sec int not null default 15 check (rewarded_min_watch_sec >= 3),
  updated_at timestamptz not null default now());
insert into public.ad_config(id) values (1) on conflict do nothing;
alter table public.ad_config enable row level security;
create policy ad_config_read on public.ad_config for select to authenticated using (true);
grant select on public.ad_config to authenticated;

create table if not exists public.ad_reward_sessions(
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
  placement text not null check (char_length(placement) <= 40), mode_at_start text not null,
  status text not null default 'started' check (status in ('started','claimed','expired','rejected')),
  tokens int not null default 0, started_at timestamptz not null default now(), claimed_at timestamptz);
create index if not exists ad_sessions_user on public.ad_reward_sessions (user_id, started_at desc);
alter table public.ad_reward_sessions enable row level security;
create policy ad_sessions_own on public.ad_reward_sessions for select to authenticated using (user_id = (select auth.uid()));
grant select on public.ad_reward_sessions to authenticated;

create or replace function public.get_ad_config() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare c public.ad_config; me uuid := km_private.me();
begin
  select * into c from public.ad_config where id = 1;
  return to_jsonb(c) - 'id' - 'updated_at' || jsonb_build_object('server_now',now());
end $$;

create or replace function public.ad_reward_start(p_placement text default 'rewarded_menu') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); c public.ad_config; n int; lastc timestamptz; s public.ad_reward_sessions;
begin
  perform km_private.rl(me,'ad_start',10,3600);
  select * into c from public.ad_config where id = 1;
  if c.mode = 'off' or not c.rewarded_enabled then raise exception 'KM_AD_DISABLED'; end if;
  if exists(select 1 from public.active_players where user_id = me) then raise exception 'KM_AD_NOT_DURING_MATCH'; end if;
  select count(*) into n from public.ad_reward_sessions where user_id = me and status = 'claimed' and claimed_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc';
  if n >= c.rewarded_daily_cap then raise exception 'KM_AD_DAILY_CAP'; end if;
  select max(claimed_at) into lastc from public.ad_reward_sessions where user_id = me and status = 'claimed';
  if lastc is not null and lastc > now() - make_interval(secs => c.rewarded_cooldown_sec) then raise exception 'KM_AD_COOLDOWN'; end if;
  update public.ad_reward_sessions set status = 'expired' where user_id = me and status = 'started' and started_at < now() - interval '30 minutes';
  select * into s from public.ad_reward_sessions where user_id = me and status = 'started' and started_at > now() - interval '30 minutes' order by started_at desc limit 1;
  if s.id is null then
    insert into public.ad_reward_sessions(user_id,placement,mode_at_start) values (me,left(p_placement,40),c.mode) returning * into s;
  end if;
  return jsonb_build_object('session',s.id,'tokens',c.rewarded_tokens,'min_watch_s',c.rewarded_min_watch_sec,'mode',c.mode);
end $$;

-- Google's web rewarded ads have no server-side verification (it is an app-only feature), so the server enforces what it CAN:
-- a server-issued single-use session, a minimum elapsed time, a daily cap, a cooldown, and cosmetic-only value.
create or replace function public.ad_reward_claim(p_session uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); s public.ad_reward_sessions; c public.ad_config; tok int; ok boolean; bal bigint;
begin
  perform km_private.rl(me,'ad_claim',20,3600);
  select * into s from public.ad_reward_sessions where id = p_session and user_id = me for update;
  if s.id is null or s.status <> 'started' then raise exception 'KM_AD_SESSION_INVALID'; end if;
  select * into c from public.ad_config where id = 1;
  if s.started_at < now() - interval '30 minutes' then update public.ad_reward_sessions set status = 'expired' where id = s.id; raise exception 'KM_AD_SESSION_INVALID'; end if;
  if now() - s.started_at < make_interval(secs => c.rewarded_min_watch_sec) then
    update public.ad_reward_sessions set status = 'rejected' where id = s.id;
    return jsonb_build_object('ok',false,'code','KM_AD_TOO_EARLY');
  end if;
  tok := case when s.mode_at_start = 'test' and not c.allow_test_rewards then 0 else c.rewarded_tokens end;   -- test ads never mint real tokens in production
  update public.ad_reward_sessions set status = 'claimed', claimed_at = now(), tokens = tok where id = s.id;
  if tok > 0 then ok := km_private.grant_tokens(me, tok, 'rewarded_ad', 'ad:' || s.id); end if;
  select tokens into bal from public.reward_wallets where user_id = me;
  return jsonb_build_object('ok',true,'tokens',tok,'balance',bal,'test_mode',s.mode_at_start = 'test');
end $$;

-- ---------------------------------------------------------------- wallet, daily reward, daily challenges, cosmetics
create or replace function km_private.spend_tokens(p_user uuid, p_amount int, p_reason text, p_ref text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare bal bigint;
begin
  if p_amount <= 0 then return (select tokens from public.reward_wallets where user_id = p_user); end if;
  update public.reward_wallets set tokens = tokens - p_amount, updated_at = now() where user_id = p_user and tokens >= p_amount returning tokens into bal;
  if bal is null then raise exception 'KM_NOT_ENOUGH_TOKENS'; end if;
  insert into public.reward_transactions(user_id,delta,reason,ref,balance_after) values (p_user,-p_amount,p_reason,p_ref,bal);
  return bal;
end $$;

create or replace function public.claim_daily_reward() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); d date := (now() at time zone 'utc')::date; st int; tok int;
begin
  if exists(select 1 from public.daily_rewards where user_id = me and day = d) then raise exception 'KM_ALREADY_CLAIMED'; end if;
  select streak + 1 into st from public.daily_rewards where user_id = me and day = d - 1;
  st := coalesce(st,1); tok := least(50, 10 + 5*(st-1));
  insert into public.daily_rewards(user_id,day,streak,tokens) values (me,d,st,tok);
  perform km_private.grant_tokens(me,tok,'daily','daily:' || d);
  return jsonb_build_object('streak',st,'tokens',tok,'balance',(select tokens from public.reward_wallets where user_id = me));
end $$;

create or replace function km_private.challenge_progress(p_user uuid, p_stat text) returns int
language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.matches m
  where m.status = 'finished' and (m.white_id = p_user or m.black_id = p_user)
    and m.ended_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'
    and case p_stat when 'played' then true
        when 'ranked_played' then m.rated
        when 'won' then (m.result = '1-0' and m.white_id = p_user) or (m.result = '0-1' and m.black_id = p_user)
        when 'checkmates' then m.termination = 'checkmate' and ((m.result = '1-0' and m.white_id = p_user) or (m.result = '0-1' and m.black_id = p_user))
        else false end $$;

create or replace function public.daily_state() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); d date := (now() at time zone 'utc')::date;
begin
  return jsonb_build_object(
    'day',d,
    'reward_claimed',exists(select 1 from public.daily_rewards where user_id = me and day = d),
    'streak',coalesce((select streak from public.daily_rewards where user_id = me and day in (d, d-1) order by day desc limit 1),0),
    'next_tokens',least(50,10 + 5*coalesce((select streak from public.daily_rewards where user_id = me and day = d-1),0)),
    'challenges',coalesce((select jsonb_agg(jsonb_build_object('id',c.id,'title',c.title,'target',c.target,'xp',c.reward_xp,'tokens',c.reward_tokens,
        'progress',least(c.target,km_private.challenge_progress(me,c.stat)),
        'claimed',exists(select 1 from public.daily_challenge_claims k where k.user_id = me and k.day = d and k.challenge_id = c.id)))
      from (select * from public.daily_challenges order by md5(id || d::text) limit 3) c),'[]'));
end $$;

create or replace function public.claim_challenge(p_id text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); d date := (now() at time zone 'utc')::date; c public.daily_challenges; xp int;
begin
  select * into c from (select * from public.daily_challenges order by md5(id || d::text) limit 3) t where t.id = p_id;
  if c.id is null then raise exception 'KM_NOT_FOUND'; end if;
  if km_private.challenge_progress(me,c.stat) < c.target then raise exception 'KM_CHALLENGE_INCOMPLETE'; end if;
  begin insert into public.daily_challenge_claims(user_id,day,challenge_id) values (me,d,c.id);
  exception when unique_violation then raise exception 'KM_ALREADY_CLAIMED'; end;
  xp := km_private.grant_xp(me,c.reward_xp,'challenge',null,c.id || ':' || d,false);
  perform km_private.grant_tokens(me,c.reward_tokens,'challenge','ch:' || d || ':' || c.id);
  perform km_private.check_achievements(me);
  return jsonb_build_object('xp',xp,'tokens',c.reward_tokens);
end $$;

create or replace function public.list_cosmetics() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); lv int; eq record;
begin
  select level into lv from public.player_xp where user_id = me;
  select equipped_frame f, equipped_badge b, equipped_title t into eq from public.profiles where id = me;
  return jsonb_build_object('level',lv,'tokens',(select tokens from public.reward_wallets where user_id = me),
    'equipped',jsonb_build_object('frame',eq.f,'badge',eq.b,'title',eq.t),
    'items',coalesce((select jsonb_agg(jsonb_build_object('id',c.id,'kind',c.kind,'name',c.name,'description',c.description,'price',c.price_tokens,
        'unlock_level',c.unlock_level,'rarity',c.rarity,'style',c.style,
        'owned',exists(select 1 from public.player_cosmetics o where o.user_id = me and o.cosmetic_id = c.id)) order by c.kind, c.sort)
      from public.cosmetics c where c.active),'[]'));
end $$;

create or replace function public.buy_cosmetic(p_id text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); c public.cosmetics; lv int; bal bigint;
begin
  perform km_private.rl(me,'buy',30,300);
  select * into c from public.cosmetics where id = p_id and active;
  if c.id is null then raise exception 'KM_NOT_FOUND'; end if;
  select level into lv from public.player_xp where user_id = me;
  if lv < c.unlock_level then raise exception 'KM_LEVEL_TOO_LOW'; end if;
  if exists(select 1 from public.player_cosmetics where user_id = me and cosmetic_id = c.id) then raise exception 'KM_ALREADY_OWNED'; end if;
  bal := km_private.spend_tokens(me,c.price_tokens,'purchase','cos:' || c.id);
  insert into public.player_cosmetics(user_id,cosmetic_id,source) values (me,c.id,'shop');
  return jsonb_build_object('balance',bal,'id',c.id);
end $$;

create or replace function public.equip_cosmetic(p_kind text, p_id text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  if p_kind not in ('frame','badge','title') then raise exception 'KM_BAD_REQUEST'; end if;
  if p_id is not null and not exists(select 1 from public.player_cosmetics o join public.cosmetics c on c.id = o.cosmetic_id
                                     where o.user_id = me and o.cosmetic_id = p_id and c.kind = p_kind) then raise exception 'KM_NOT_OWNED'; end if;
  update public.profiles set equipped_frame = case when p_kind = 'frame' then p_id else equipped_frame end,
                             equipped_badge = case when p_kind = 'badge' then p_id else equipped_badge end,
                             equipped_title = case when p_kind = 'title' then p_id else equipped_title end where id = me;
  return jsonb_build_object('kind',p_kind,'id',p_id);
end $$;

create or replace function public.my_achievements() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  update public.player_achievements set seen = true where user_id = me and not seen;
  return coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'name',a.name,'description',a.description,'icon',a.icon,'threshold',a.threshold,
      'xp',a.reward_xp,'tokens',a.reward_tokens,'progress',least(a.threshold,coalesce(km_private.stat_value(me,a.stat_key),0)),
      'unlocked_at',(select unlocked_at from public.player_achievements p where p.user_id = me and p.achievement_id = a.id)) order by a.sort)
    from public.achievements a),'[]');
end $$;

do $$ declare f text; begin
  foreach f in array array['get_ad_config()','ad_reward_start(text)','ad_reward_claim(uuid)','claim_daily_reward()','daily_state()','claim_challenge(text)',
    'list_cosmetics()','buy_cosmetic(text)','equip_cosmetic(text,text)','my_achievements()'] loop
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
