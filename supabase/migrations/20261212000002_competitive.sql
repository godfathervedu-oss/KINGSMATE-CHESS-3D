-- 0002 competitive: ratings (Glicko-2), seven ranks, stats, XP/levels, achievements, cosmetics, token wallet.
-- Competitive rating and XP are completely separate. Every number here is written only by SECURITY DEFINER code.

-- ---------------------------------------------------------------- ranks
create table if not exists public.rank_tiers(tier int primary key, name text not null, floor int not null);
insert into public.rank_tiers(tier,name,floor) values
 (0,'Pawn',0),(1,'Knight',1000),(2,'Bishop',1200),(3,'Rook',1400),(4,'Queen',1600),(5,'King',1800),(6,'Grandmaster',2000)
on conflict (tier) do nothing;
alter table public.rank_tiers enable row level security;
create policy rank_tiers_read on public.rank_tiers for select to authenticated using (true);
grant select on public.rank_tiers to authenticated;

-- stored_tier gives the demotion shield: you only drop a tier once you are 25 points below its floor.
create or replace function km_private.rank_calc(p_rating float8, p_stored int default null)
returns int language plpgsql stable security definer set search_path = '' as $$
declare t int; f int;
begin
  select tier into t from public.rank_tiers where floor <= p_rating order by tier desc limit 1;
  t := coalesce(t,0);
  if p_stored is not null and p_stored > t then
    select floor into f from public.rank_tiers where tier = p_stored;
    if p_rating >= f - 25 then t := p_stored; end if;
  end if;
  return t;
end $$;

create or replace function km_private.rank_info(p_rating float8, p_games int, p_stored int default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  place int := coalesce((km_private.cfg('ranked')->>'placement_games')::int,10);
  t int := km_private.rank_calc(p_rating,p_stored);
  nm text; lo int; nx int; w float8; d int; nxname text; prog float8;
begin
  if p_games < place then
    return jsonb_build_object('tier',null,'name','Unranked','division',null,'label','Placement '||p_games||'/'||place,
      'provisional',true,'placement_done',p_games,'placement_total',place,'rating',round(p_rating)::int);
  end if;
  select name, case when tier=0 then 700 else floor end into nm, lo from public.rank_tiers where tier = t;
  select floor, name into nx, nxname from public.rank_tiers where tier = t+1;
  if nx is null then
    return jsonb_build_object('tier',t,'name',nm,'division',0,'label',nm,'provisional',false,'rating',round(p_rating)::int,'progress',null,'next',null);
  end if;
  w := (nx - lo) / 3.0;
  d := 3 - least(2, greatest(0, floor((p_rating - lo)/w)::int));
  prog := least(1, greatest(0, (p_rating - lo - (3-d)*w)/w));
  return jsonb_build_object('tier',t,'name',nm,'division',d,'label',nm||' '||repeat('I',d),'provisional',false,
    'rating',round(p_rating)::int,'progress',round(prog::numeric,3),'next',case when d=1 then nxname else nm||' '||repeat('I',d-1) end,'next_floor',nx);
end $$;

-- ---------------------------------------------------------------- Glicko-2 (Glickman 2013), one game per rating period
create or replace function km_private._glk_f(x float8, delta float8, phi float8, v float8, a float8, tau float8)
returns float8 language sql immutable set search_path = '' as $$
  select exp(x)*(delta^2-phi^2-v-exp(x))/(2*(phi^2+v+exp(x))^2) - (x-a)/tau^2 $$;

create or replace function km_private.glicko2(r float8, rd float8, vol float8, ro float8, rdo float8, s float8, tau float8 default 0.5)
returns table(r2 float8, rd2 float8, vol2 float8) language plpgsql immutable set search_path = '' as $$
declare
  q constant float8 := 173.7178;
  mu float8 := (r-1500)/q; phi float8 := rd/q; muj float8 := (ro-1500)/q; phij float8 := rdo/q;
  g float8; e float8; v float8; delta float8; a float8; aa float8; bb float8; fa float8; fb float8; c float8; fc float8; k int := 1;
  phis float8; phin float8; mun float8; voln float8; n int := 0;
begin
  g := 1/sqrt(1+3*phij^2/pi()^2);
  e := 1/(1+exp(-g*(mu-muj)));
  v := 1/(g^2*e*(1-e));
  delta := v*g*(s-e);
  a := ln(vol^2); aa := a;
  if delta^2 > phi^2+v then bb := ln(delta^2-phi^2-v);
  else
    while km_private._glk_f(a-k*tau,delta,phi,v,a,tau) < 0 loop k := k+1; end loop;
    bb := a-k*tau;
  end if;
  fa := km_private._glk_f(aa,delta,phi,v,a,tau); fb := km_private._glk_f(bb,delta,phi,v,a,tau);
  while abs(bb-aa) > 0.000001 and n < 100 loop
    c := aa+(aa-bb)*fa/(fb-fa); fc := km_private._glk_f(c,delta,phi,v,a,tau);
    if fc*fb <= 0 then aa := bb; fa := fb; else fa := fa/2; end if;
    bb := c; fb := fc; n := n+1;
  end loop;
  voln := exp(aa/2);
  phis := sqrt(phi^2+voln^2);
  phin := 1/sqrt(1/phis^2+1/v);
  mun := mu + phin^2*g*(s-e);
  return query select q*mun+1500, q*phin, voln;
end $$;

-- ---------------------------------------------------------------- tables
create table if not exists public.ratings(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  rating float8 not null default 1000, rd float8 not null default 350, vol float8 not null default 0.06,
  games_rated int not null default 0, rank_tier int, peak_rating float8 not null default 1000,
  last_game_at timestamptz, updated_at timestamptz not null default now());
create index if not exists ratings_leader on public.ratings (rating desc) where games_rated >= 10;

create table if not exists public.rating_history(
  id bigserial primary key, user_id uuid not null references public.profiles(id) on delete cascade,
  match_id uuid not null, rating_before float8 not null, rating_after float8 not null, rd_after float8 not null,
  tier_after int, created_at timestamptz not null default now(),
  unique (user_id, match_id));                                  -- a result can only ever be applied once
create index if not exists rating_history_user on public.rating_history (user_id, created_at desc);

create table if not exists public.player_stats(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  matches int not null default 0, wins int not null default 0, losses int not null default 0, draws int not null default 0,
  checkmates int not null default 0, moves int not null default 0,
  ranked_matches int not null default 0, ranked_wins int not null default 0, ranked_losses int not null default 0, ranked_draws int not null default 0,
  casual_matches int not null default 0, casual_wins int not null default 0, casual_losses int not null default 0, casual_draws int not null default 0,
  win_streak int not null default 0, best_win_streak int not null default 0, updated_at timestamptz not null default now());
create index if not exists stats_wins on public.player_stats (wins desc);
create index if not exists stats_mates on public.player_stats (checkmates desc);
create index if not exists stats_matches on public.player_stats (matches desc);
create index if not exists stats_moves on public.player_stats (moves desc);

create table if not exists public.player_xp(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  xp bigint not null default 0, level int not null default 1, xp_day date, xp_today int not null default 0,
  updated_at timestamptz not null default now());
create index if not exists xp_leader on public.player_xp (xp desc);

create table if not exists public.xp_events(
  id bigserial primary key, user_id uuid not null references public.profiles(id) on delete cascade,
  match_id uuid, source text not null, amount int not null, detail jsonb, created_at timestamptz not null default now());
create unique index if not exists xp_events_once on public.xp_events (user_id, source, coalesce(match_id,'00000000-0000-0000-0000-000000000000'::uuid), (detail->>'k'));
create index if not exists xp_events_user on public.xp_events (user_id, created_at desc);

create table if not exists public.achievements(
  id text primary key, name text not null, description text not null, stat_key text not null,
  threshold int not null, reward_xp int not null default 0, reward_tokens int not null default 0, icon text not null default 'star', sort int not null default 0);
create table if not exists public.player_achievements(
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null references public.achievements(id), unlocked_at timestamptz not null default now(),
  seen boolean not null default false, primary key (user_id, achievement_id));

create table if not exists public.cosmetics(
  id text primary key, kind text not null check (kind in ('frame','badge','title')), name text not null,
  description text not null default '', price_tokens int not null default 0 check (price_tokens >= 0),
  unlock_level int not null default 1, rarity text not null default 'common', style jsonb not null default '{}',
  active boolean not null default true, sort int not null default 0);
create table if not exists public.player_cosmetics(
  user_id uuid not null references public.profiles(id) on delete cascade,
  cosmetic_id text not null references public.cosmetics(id), acquired_at timestamptz not null default now(), source text not null default 'shop',
  primary key (user_id, cosmetic_id));

create table if not exists public.reward_wallets(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  tokens bigint not null default 0 check (tokens >= 0), lifetime_earned bigint not null default 0, updated_at timestamptz not null default now());
create table if not exists public.reward_transactions(
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
  delta int not null, reason text not null, ref text not null, balance_after bigint not null, created_at timestamptz not null default now(),
  unique (user_id, reason, ref));                               -- duplicate-claim prevention for every reward source
create index if not exists reward_tx_user on public.reward_transactions (user_id, created_at desc);

create table if not exists public.daily_rewards(
  user_id uuid not null references public.profiles(id) on delete cascade, day date not null, streak int not null, tokens int not null,
  primary key (user_id, day));
create table if not exists public.daily_challenges(
  id text primary key, title text not null, stat text not null check (stat in ('played','won','checkmates','ranked_played')),
  target int not null, reward_xp int not null, reward_tokens int not null);
create table if not exists public.daily_challenge_claims(
  user_id uuid not null references public.profiles(id) on delete cascade, day date not null, challenge_id text not null references public.daily_challenges(id),
  primary key (user_id, day, challenge_id));

-- RLS: players read only their own competitive rows; catalogues are public to signed-in players. Writes: none (functions only).
do $$ declare t text; begin
  foreach t in array array['ratings','rating_history','player_stats','player_xp','xp_events','achievements','player_achievements','cosmetics','player_cosmetics',
    'reward_wallets','reward_transactions','daily_rewards','daily_challenges','daily_challenge_claims'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;
create policy ratings_own on public.ratings for select to authenticated using (user_id = (select auth.uid()));
create policy rating_history_own on public.rating_history for select to authenticated using (user_id = (select auth.uid()));
create policy stats_own on public.player_stats for select to authenticated using (user_id = (select auth.uid()));
create policy xp_own on public.player_xp for select to authenticated using (user_id = (select auth.uid()));
create policy xp_events_own on public.xp_events for select to authenticated using (user_id = (select auth.uid()));
create policy achievements_read on public.achievements for select to authenticated using (true);
create policy player_ach_own on public.player_achievements for select to authenticated using (user_id = (select auth.uid()));
create policy cosmetics_read on public.cosmetics for select to authenticated using (active);
create policy player_cos_own on public.player_cosmetics for select to authenticated using (user_id = (select auth.uid()));
create policy wallets_own on public.reward_wallets for select to authenticated using (user_id = (select auth.uid()));
create policy reward_tx_own on public.reward_transactions for select to authenticated using (user_id = (select auth.uid()));
create policy daily_rewards_own on public.daily_rewards for select to authenticated using (user_id = (select auth.uid()));
create policy daily_ch_read on public.daily_challenges for select to authenticated using (true);
create policy daily_claims_own on public.daily_challenge_claims for select to authenticated using (user_id = (select auth.uid()));
grant select on public.ratings, public.rating_history, public.player_stats, public.player_xp, public.xp_events, public.achievements,
  public.player_achievements, public.cosmetics, public.player_cosmetics, public.reward_wallets, public.reward_transactions,
  public.daily_rewards, public.daily_challenges, public.daily_challenge_claims to authenticated;

-- ---------------------------------------------------------------- seed catalogues
insert into public.achievements(id,name,description,stat_key,threshold,reward_xp,reward_tokens,icon,sort) values
 ('first_match','First Steps','Finish your first online match','matches',1,50,10,'pawn',1),
 ('ten_matches','Regular','Finish 10 online matches','matches',10,100,20,'pawn',2),
 ('fifty_matches','Veteran','Finish 50 online matches','matches',50,300,50,'knight',3),
 ('first_win','Victory','Win an online match','wins',1,50,10,'trophy',4),
 ('ten_wins','Contender','Win 10 online matches','wins',10,150,30,'trophy',5),
 ('fifty_wins','Champion','Win 50 online matches','wins',50,400,80,'trophy',6),
 ('first_mate','Checkmate!','Deliver your first checkmate','checkmates',1,50,10,'king',7),
 ('ten_mates','Closer','Deliver 10 checkmates','checkmates',10,150,30,'king',8),
 ('ranked_debut','Into the Arena','Finish a ranked match','ranked_matches',1,75,15,'bishop',9),
 ('ranked_5wins','Ladder Climber','Win 5 ranked matches','ranked_wins',5,200,40,'bishop',10),
 ('streak_3','On a Roll','Win 3 matches in a row','best_win_streak',3,100,20,'flame',11),
 ('streak_7','Unstoppable','Win 7 matches in a row','best_win_streak',7,300,60,'flame',12),
 ('level_5','Rising Star','Reach level 5','level',5,0,25,'star',13),
 ('level_10','Seasoned','Reach level 10','level',10,0,50,'star',14),
 ('hundred_moves','Mover','Play 100 moves online','moves',100,75,15,'rook',15),
 ('thousand_moves','Marathon','Play 1,000 moves online','moves',1000,250,50,'rook',16)
on conflict (id) do nothing;

insert into public.cosmetics(id,kind,name,description,price_tokens,unlock_level,rarity,style,sort) values
 ('frame_bronze','frame','Bronze Frame','Where every journey starts',0,1,'common','{"color":"#b0793a"}',1),
 ('frame_silver','frame','Silver Frame','',120,3,'common','{"color":"#c9d2dc"}',2),
 ('frame_gold','frame','Gold Frame','',300,6,'rare','{"color":"#f3d98a"}',3),
 ('frame_ruby','frame','Ruby Frame','',650,10,'rare','{"color":"#e0405a"}',4),
 ('frame_sapphire','frame','Sapphire Frame','',650,10,'rare','{"color":"#4a8dff"}',5),
 ('frame_royal','frame','Royal Frame','',1500,20,'epic','{"color":"#b07cff","glow":true}',6),
 ('badge_pawn','badge','Pawn Badge','',0,1,'common','{"icon":"pawn"}',1),
 ('badge_knight','badge','Knight Badge','',100,2,'common','{"icon":"knight"}',2),
 ('badge_bishop','badge','Bishop Badge','',100,2,'common','{"icon":"bishop"}',3),
 ('badge_rook','badge','Rook Badge','',150,4,'common','{"icon":"rook"}',4),
 ('badge_queen','badge','Queen Badge','',400,8,'rare','{"icon":"queen"}',5),
 ('badge_king','badge','King Badge','',800,15,'epic','{"icon":"king"}',6),
 ('title_rookie','title','Rookie','Everybody starts somewhere',0,1,'common','{}',1),
 ('title_tactician','title','Tactician','',200,4,'common','{}',2),
 ('title_strategist','title','Strategist','',350,8,'rare','{}',3),
 ('title_endgame','title','Endgame Specialist','',500,12,'rare','{}',4),
 ('title_royal','title','Royal Court','',1000,20,'epic','{}',5)
on conflict (id) do nothing;

insert into public.daily_challenges(id,title,stat,target,reward_xp,reward_tokens) values
 ('play_2','Play 2 online matches','played',2,40,10),
 ('play_4','Play 4 online matches','played',4,80,15),
 ('win_1','Win an online match','won',1,50,10),
 ('win_2','Win 2 online matches','won',2,90,20),
 ('mate_1','Deliver a checkmate','checkmates',1,60,15),
 ('ranked_1','Play a ranked match','ranked_played',1,60,15)
on conflict (id) do nothing;

-- ---------------------------------------------------------------- levels / xp / tokens
create or replace function km_private.level_for_xp(p_xp bigint) returns int
language sql immutable set search_path = '' as $$
  select least(100, greatest(1, floor((1 + sqrt(1 + p_xp/12.5)) / 2)::int)) $$;
create or replace function km_private.xp_to_reach(p_level int) returns bigint
language sql immutable set search_path = '' as $$ select (50::bigint * p_level * (p_level-1)) $$;

create or replace function km_private.grant_tokens(p_user uuid, p_amount int, p_reason text, p_ref text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_bal bigint;
begin
  if p_amount <= 0 then return false; end if;
  begin
    insert into public.reward_transactions(user_id,delta,reason,ref,balance_after)
      values (p_user,p_amount,p_reason,p_ref,0);
  exception when unique_violation then return false; end;
  update public.reward_wallets set tokens = tokens + p_amount, lifetime_earned = lifetime_earned + p_amount, updated_at = now()
    where user_id = p_user returning tokens into v_bal;
  update public.reward_transactions set balance_after = v_bal where user_id = p_user and reason = p_reason and ref = p_ref;
  return true;
end $$;

-- returns the XP actually granted (daily cap applies to match XP only)
create or replace function km_private.grant_xp(p_user uuid, p_amount int, p_source text, p_match uuid default null, p_key text default '', p_capped boolean default true)
returns int language plpgsql security definer set search_path = '' as $$
declare v_cap int := 600; v_today int; v_amt int := p_amount; v_old int; v_new int; v_xp bigint; l int;
begin
  if v_amt <= 0 then return 0; end if;
  select xp_today into v_today from public.player_xp where user_id = p_user and xp_day = (now() at time zone 'utc')::date;
  v_today := coalesce(v_today,0);
  if p_capped then v_amt := least(v_amt, greatest(0, v_cap - v_today)); end if;
  if v_amt <= 0 then return 0; end if;
  begin
    insert into public.xp_events(user_id,match_id,source,amount,detail) values (p_user,p_match,p_source,v_amt,jsonb_build_object('k',p_key));
  exception when unique_violation then return 0; end;
  select level into v_old from public.player_xp where user_id = p_user;
  update public.player_xp set xp = xp + v_amt,
      xp_today = case when xp_day = (now() at time zone 'utc')::date then xp_today + (case when p_capped then v_amt else 0 end) else (case when p_capped then v_amt else 0 end) end,
      xp_day = (now() at time zone 'utc')::date, updated_at = now()
    where user_id = p_user returning xp into v_xp;
  v_new := km_private.level_for_xp(v_xp);
  if v_new > v_old then
    update public.player_xp set level = v_new where user_id = p_user;
    for l in v_old+1 .. v_new loop perform km_private.grant_tokens(p_user, l*5, 'level_up', 'lvl:'||l); end loop;
    perform realtime.send(jsonb_build_object('level',v_new), 'level_up', 'user:'||p_user, true);
  end if;
  return v_amt;
end $$;

create or replace function km_private.stat_value(p_user uuid, p_key text) returns bigint
language sql stable security definer set search_path = '' as $$
  select case p_key
    when 'matches' then s.matches when 'wins' then s.wins when 'checkmates' then s.checkmates when 'moves' then s.moves
    when 'ranked_matches' then s.ranked_matches when 'ranked_wins' then s.ranked_wins when 'best_win_streak' then s.best_win_streak
    when 'level' then (select level from public.player_xp where user_id = p_user) else 0 end
  from public.player_stats s where s.user_id = p_user $$;

create or replace function km_private.check_achievements(p_user uuid) returns int
language plpgsql security definer set search_path = '' as $$
declare a record; n int := 0;
begin
  for a in select * from public.achievements x
           where not exists (select 1 from public.player_achievements pa where pa.user_id = p_user and pa.achievement_id = x.id)
           order by sort loop
    if coalesce(km_private.stat_value(p_user, a.stat_key),0) >= a.threshold then
      insert into public.player_achievements(user_id,achievement_id) values (p_user,a.id) on conflict do nothing;
      if found then
        n := n + 1;
        perform km_private.grant_xp(p_user, a.reward_xp, 'achievement', null, a.id, false);
        perform km_private.grant_tokens(p_user, a.reward_tokens, 'achievement', 'ach:'||a.id);
        perform realtime.send(jsonb_build_object('id',a.id,'name',a.name), 'achievement', 'user:'||p_user, true);
      end if;
    end if;
  end loop;
  return n;
end $$;
