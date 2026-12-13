-- King's Mate v20 Online — 0001 core: schemas, privilege defaults, profiles, config, rate limiting.
-- All migrations are additive/idempotent where practical so releases never require rebuilding the database.
create schema if not exists km_private;
revoke all on schema km_private from public;
grant usage on schema km_private to authenticated, service_role;

-- Nothing is callable/readable by default: every grant below is explicit.
-- (PostgreSQL grants EXECUTE to PUBLIC by default, and Supabase grants table/function privileges to anon+authenticated by default.
--  km_private.lockdown(), defined in migration 0007 and re-run at the end of every migration, removes all of that explicitly.)

-- ---------------------------------------------------------------- config
create table if not exists public.app_config(
  key text primary key,
  value jsonb not null,
  is_public boolean not null default false,
  updated_at timestamptz not null default now());
alter table public.app_config enable row level security;
create policy app_config_public_read on public.app_config for select to authenticated using (is_public);
grant select on public.app_config to authenticated;

insert into public.app_config(key,value,is_public) values
 ('client',        '{"current":"20.0.0","min_supported":"20.0.0","notes":"King''s Mate v20 Online"}', true),
 ('ranked',        '{"requires_linked_account":true,"placement_games":10,"repeat_opponent_limit_24h":3,"min_plies_for_result":4}', true),
 ('rejoin',        '{"window_seconds":30,"first_move_abort_seconds":60}', true),
 ('limits',        '{"friend_requests_per_hour":20,"searches_per_minute":20,"max_friends":200,"max_pending_out":30}', false)
on conflict (key) do nothing;

create table if not exists public.app_versions(
  version text primary key,
  released_at timestamptz not null default now(),
  min_supported boolean not null default true,
  notes text not null default '');
alter table public.app_versions enable row level security;
create policy app_versions_read on public.app_versions for select to authenticated using (true);
grant select on public.app_versions to authenticated;
insert into public.app_versions(version,notes) values ('20.0.0','First online release') on conflict do nothing;

-- ---------------------------------------------------------------- rate limits (server side, per user/action)
create table if not exists public.rate_limits(
  user_id uuid not null, action text not null, bucket bigint not null, n int not null default 0,
  primary key (user_id, action, bucket));
alter table public.rate_limits enable row level security;   -- no policies: unreachable from the API

create or replace function km_private.rl(p_user uuid, p_action text, p_max int, p_window_sec int)
returns void language plpgsql security definer set search_path = '' as $$
declare v_n int;
begin
  insert into public.rate_limits(user_id,action,bucket,n)
    values (p_user,p_action,floor(extract(epoch from now())/p_window_sec)::bigint,1)
    on conflict (user_id,action,bucket) do update set n = public.rate_limits.n + 1
    returning n into v_n;
  if v_n > p_max then raise exception 'KM_RATE_LIMITED'; end if;
end $$;

-- ---------------------------------------------------------------- usernames
create or replace function km_private.username_key(p_name text) returns text
language sql immutable set search_path = '' as $$
  select regexp_replace(translate(lower(p_name),'01i357$@','ollestsa'),'[_#-]','','g')
$$;

create or replace function km_private.username_problem(p_name text) returns text
language plpgsql immutable set search_path = '' as $$
declare k text;
begin
  if p_name is null or p_name !~ '^[A-Za-z0-9_#@-]{3,14}$' then return 'KM_USERNAME_FORMAT'; end if;
  k := km_private.username_key(p_name);
  if length(k) < 3 then return 'KM_USERNAME_FORMAT'; end if;
  if k ~ '(admin|moderator|support|kingsmate|kingmate|staff|official|system|anthropic|claude|server)'
     or regexp_replace(translate(lower(p_name),'01357$@','oiestsa'),'[_#-]','','g') ~ '(admin|moderator|support|kingsmate|kingmate|staff|official|system|anthropic|claude|server)'
     or lower(regexp_replace(p_name,'[_#-]','','g')) ~ '(admin|moderator|support|kingsmate|kingmate|staff|official|system|anthropic|claude|server)'
  then return 'KM_USERNAME_RESERVED'; end if;
  return null;
end $$;

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  player_code text not null unique,
  username text not null,
  username_key text not null unique,
  display_name text,
  avatar_icon text not null default 'pawn' check (avatar_icon in ('pawn','knight','bishop','rook','queen','king')),
  avatar_hue int not null default 40 check (avatar_hue between 0 and 359),
  bio text check (char_length(bio) <= 140),
  account_kind text not null default 'guest' check (account_kind in ('guest','linked')),
  status text not null default 'active' check (status in ('active','suspended','banned')),
  legacy_local_id text,
  preferences jsonb not null default '{}',
  equipped_frame text, equipped_badge text, equipped_title text,
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  username_changed_at timestamptz
);
create unique index if not exists profiles_username_lower on public.profiles (lower(username));
create index if not exists profiles_last_seen on public.profiles (last_seen_at desc);
alter table public.profiles enable row level security;
create policy profiles_self_read on public.profiles for select to authenticated using (id = (select auth.uid()));
grant select on public.profiles to authenticated;     -- own row only (policy); public data goes through get_profile()/views

create or replace function km_private.is_active(p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles where id = p_user and status = 'active') $$;

create or replace function km_private.cfg(p_key text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select value from public.app_config where key = p_key $$;
