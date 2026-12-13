-- TEST-ONLY shim: recreates the bits of a Supabase project that the migrations rely on, so they can be
-- executed on a plain PostgreSQL server. NEVER applied to a real Supabase project.
create schema if not exists extensions;
do $$ begin
  if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists (select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;
grant usage on schema public to anon, authenticated, service_role;
create schema if not exists auth;
create table if not exists auth.users(
  id uuid primary key default gen_random_uuid(), email text, is_anonymous boolean not null default false,
  created_at timestamptz default now(), raw_user_meta_data jsonb default '{}');
create or replace function auth.uid() returns uuid language sql stable as
$$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
create or replace function auth.role() returns text language sql stable as
$$ select coalesce(nullif(current_setting('request.jwt.claim.role', true),''),'anon') $$;
grant usage on schema auth to anon, authenticated, service_role;
create schema if not exists realtime;
create table if not exists realtime.messages(
  id bigserial primary key, topic text not null, extension text not null default 'broadcast',
  event text, payload jsonb, private boolean default true, inserted_at timestamptz default now());
alter table realtime.messages enable row level security;
create or replace function realtime.topic() returns text language sql stable as
$$ select nullif(current_setting('realtime.topic', true),'') $$;
create or replace function realtime.send(payload jsonb, event text, topic text, private boolean default true)
returns void language sql as $$ insert into realtime.messages(topic,extension,event,payload,private) values(topic,'broadcast',event,payload,private) $$;
grant usage on schema realtime to authenticated, service_role;
grant select, insert on realtime.messages to authenticated;
create schema if not exists cron;
create or replace function cron.schedule(a text,b text,c text) returns bigint language sql as $$ select 1::bigint $$;

-- Supabase gives anon/authenticated broad default privileges on new public objects; replicate that so the tests prove our lockdown works.
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
grant usage, select on all sequences in schema realtime to authenticated;
