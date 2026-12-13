-- 0006 account/profile API, presence, leaderboards, aggregated client state.
create or replace function km_private.init_player(p_uid uuid, p_name text, p_legacy text) returns public.profiles
language plpgsql security definer set search_path = '' as $$
declare v_name text := null; v_try int := 0; p public.profiles; v_code text; v_kind text;
begin
  if p_name is not null and km_private.username_problem(p_name) is null
     and not exists(select 1 from public.profiles where username_key = km_private.username_key(p_name)) then v_name := p_name; end if;
  while v_name is null loop
    v_try := v_try + 1;
    v_name := case when v_try <= 30 then 'Knight_' || lpad(floor(random()*10000)::int::text,4,'0') else 'Player_' || substr(md5(random()::text),1,6) end;
    if exists(select 1 from public.profiles where username_key = km_private.username_key(v_name)) then v_name := null; end if;
  end loop;
  select case when coalesce(u.is_anonymous,false) then 'guest' else 'linked' end into v_kind from auth.users u where u.id = p_uid;
  loop
    v_code := 'KM-' || upper(substr(md5(random()::text || clock_timestamp()::text),1,8));
    begin
      insert into public.profiles(id,player_code,username,username_key,account_kind,legacy_local_id,avatar_hue,equipped_frame,equipped_badge,equipped_title)
        values (p_uid,v_code,v_name,km_private.username_key(v_name),coalesce(v_kind,'guest'),left(p_legacy,64),floor(random()*360)::int,'frame_bronze','badge_pawn','title_rookie')
        returning * into p;
      exit;
    exception when unique_violation then
      select * into p from public.profiles where id = p_uid; if p.id is not null then return p; end if;
    end;
  end loop;
  insert into public.ratings(user_id) values (p_uid) on conflict do nothing;
  insert into public.player_stats(user_id) values (p_uid) on conflict do nothing;
  insert into public.player_xp(user_id) values (p_uid) on conflict do nothing;
  insert into public.reward_wallets(user_id) values (p_uid) on conflict do nothing;
  insert into public.player_cosmetics(user_id,cosmetic_id,source) select p_uid, id, 'default' from public.cosmetics where price_tokens = 0 and unlock_level = 1 on conflict do nothing;
  return p;
end $$;

create or replace function public.ensure_profile(p_username text default null, p_legacy_local_id text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); p public.profiles;
begin
  if u is null then raise exception 'KM_AUTH'; end if;
  select * into p from public.profiles where id = u;
  if p.id is null then p := km_private.init_player(u,p_username,p_legacy_local_id);
  else update public.profiles set last_active_at = now(), last_seen_at = now(), legacy_local_id = coalesce(legacy_local_id,left(p_legacy_local_id,64)) where id = u; end if;
  if p.status <> 'active' then raise exception 'KM_NO_PROFILE_OR_SUSPENDED'; end if;
  return public.get_my_state();
end $$;

create or replace function public.username_available(p_name text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); prob text := km_private.username_problem(p_name);
begin
  perform km_private.rl(me,'name_check',30,60);
  if prob is not null then return jsonb_build_object('available',false,'code',prob); end if;
  if exists(select 1 from public.profiles where username_key = km_private.username_key(p_name) and id <> me) then
    return jsonb_build_object('available',false,'code','KM_USERNAME_TAKEN'); end if;
  return jsonb_build_object('available',true);
end $$;

create or replace function public.claim_username(p_name text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); prob text := km_private.username_problem(p_name); p public.profiles;
begin
  perform km_private.rl(me,'name_claim',6,3600);
  if prob is not null then raise exception '%', prob; end if;
  select * into p from public.profiles where id = me;
  if p.username = p_name then return jsonb_build_object('username',p.username); end if;
  if p.username_changed_at is not null and p.username_changed_at > now() - interval '7 days' and lower(p.username) <> lower(p_name) then raise exception 'KM_USERNAME_COOLDOWN'; end if;
  begin
    update public.profiles set username = p_name, username_key = km_private.username_key(p_name), username_changed_at = now() where id = me;
  exception when unique_violation then raise exception 'KM_USERNAME_TAKEN'; end;
  return jsonb_build_object('username',p_name);
end $$;

create or replace function public.update_profile(p_icon text default null, p_hue int default null, p_bio text default null, p_display_name text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  perform km_private.rl(me,'profile_edit',30,300);
  if p_icon is not null and p_icon not in ('pawn','knight','bishop','rook','queen','king') then raise exception 'KM_BAD_REQUEST'; end if;
  if p_hue is not null and (p_hue < 0 or p_hue > 359) then raise exception 'KM_BAD_REQUEST'; end if;
  update public.profiles set avatar_icon = coalesce(p_icon,avatar_icon), avatar_hue = coalesce(p_hue,avatar_hue),
    bio = case when p_bio is null then bio else nullif(left(trim(p_bio),140),'') end,
    display_name = case when p_display_name is null then display_name else nullif(left(trim(p_display_name),30),'') end where id = me;
  return km_private.mini(me);
end $$;

create or replace function public.save_preferences(p_prefs jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  if p_prefs is null or jsonb_typeof(p_prefs) <> 'object' or length(p_prefs::text) > 4000 then raise exception 'KM_BAD_REQUEST'; end if;
  perform km_private.rl(me,'prefs',30,300);
  update public.profiles set preferences = p_prefs where id = me;
  return p_prefs;
end $$;

create or replace function public.sync_account_state() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); anon boolean; em text;
begin
  select coalesce(is_anonymous,false), email into anon, em from auth.users where id = me;
  update public.profiles set account_kind = case when anon then 'guest' else 'linked' end where id = me;
  return jsonb_build_object('account_kind',case when anon then 'guest' else 'linked' end,'email',case when anon then null else em end);
end $$;

create or replace function public.touch_presence() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me();
begin
  update public.profiles set last_seen_at = now(), last_active_at = now() where id = me;
  return jsonb_build_object('server_ms',floor(extract(epoch from clock_timestamp())*1000)::bigint);
end $$;

create or replace function public.client_status(p_version text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare c jsonb := km_private.cfg('client');
begin
  return c || jsonb_build_object('update_required',p_version is not null and km_private.vless(p_version, c->>'min_supported'),
                                 'update_available',p_version is not null and km_private.vless(p_version, c->>'current'));
end $$;

create or replace function public.get_my_state() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); p public.profiles; r public.ratings; x public.player_xp; s public.player_stats; w public.reward_wallets; mid uuid;
begin
  select * into p from public.profiles where id = me;
  select * into r from public.ratings where user_id = me;
  select * into x from public.player_xp where user_id = me;
  select * into s from public.player_stats where user_id = me;
  select * into w from public.reward_wallets where user_id = me;
  select match_id into mid from public.active_players where user_id = me;
  return jsonb_build_object(
    'profile',jsonb_build_object('id',p.id,'code',p.player_code,'username',p.username,'display_name',p.display_name,'icon',p.avatar_icon,'hue',p.avatar_hue,'bio',p.bio,
        'kind',p.account_kind,'frame',p.equipped_frame,'badge',p.equipped_badge,'title',p.equipped_title,'created_at',p.created_at,'preferences',p.preferences),
    'rank',km_private.rank_info(r.rating,r.games_rated,r.rank_tier),'rating',round(r.rating)::int,'rd',round(r.rd)::int,'games_rated',r.games_rated,'peak_rating',round(r.peak_rating)::int,
    'xp',jsonb_build_object('xp',x.xp,'level',x.level,'floor',km_private.xp_to_reach(x.level),'next',km_private.xp_to_reach(least(100,x.level+1)),'max',x.level >= 100),
    'wallet',jsonb_build_object('tokens',w.tokens,'lifetime',w.lifetime_earned),
    'stats',to_jsonb(s) - 'user_id' - 'updated_at',
    'active_match',mid,
    'pending',jsonb_build_object(
       'friend_requests',(select count(*) from public.friend_requests where to_id = me and status = 'pending'),
       'invitations',(select count(*) from public.invitations where to_id = me and status = 'pending' and expires_at > now()),
       'achievements_unseen',(select count(*) from public.player_achievements where user_id = me and not seen)),
    'client',km_private.cfg('client'),'ranked_cfg',km_private.cfg('ranked'),'rejoin_cfg',km_private.cfg('rejoin'),
    'server_ms',floor(extract(epoch from clock_timestamp())*1000)::bigint);
end $$;

create or replace function public.leaderboard(p_category text, p_limit int default 25, p_offset int default 0) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := km_private.me(); src text; lim int := least(greatest(p_limit,1),100); off int := greatest(p_offset,0); rows jsonb; mine bigint; mypos bigint; place int := coalesce((km_private.cfg('ranked')->>'placement_games')::int,10);
begin
  perform km_private.rl(me,'leaderboard',60,60);
  src := case p_category
    when 'rating' then format('select r.user_id, round(r.rating)::bigint v from public.ratings r join public.profiles p on p.id = r.user_id where r.games_rated >= %s and p.status = ''active''', place)
    when 'wins' then 'select s.user_id, s.wins::bigint v from public.player_stats s join public.profiles p on p.id = s.user_id where s.wins > 0 and p.status = ''active'''
    when 'ranked_wins' then 'select s.user_id, s.ranked_wins::bigint v from public.player_stats s join public.profiles p on p.id = s.user_id where s.ranked_wins > 0 and p.status = ''active'''
    when 'checkmates' then 'select s.user_id, s.checkmates::bigint v from public.player_stats s join public.profiles p on p.id = s.user_id where s.checkmates > 0 and p.status = ''active'''
    when 'matches' then 'select s.user_id, s.matches::bigint v from public.player_stats s join public.profiles p on p.id = s.user_id where s.matches > 0 and p.status = ''active'''
    when 'moves' then 'select s.user_id, s.moves::bigint v from public.player_stats s join public.profiles p on p.id = s.user_id where s.moves > 0 and p.status = ''active'''
    when 'xp' then 'select x.user_id, x.xp v from public.player_xp x join public.profiles p on p.id = x.user_id where x.xp > 0 and p.status = ''active'''
    else null end;
  if src is null then raise exception 'KM_BAD_REQUEST'; end if;
  execute format('select coalesce(jsonb_agg(km_private.mini(t.user_id) || jsonb_build_object(''pos'',t.pos,''value'',t.v,''me'',t.user_id = %L) order by t.pos),''[]'')
      from (select user_id, v, %s + row_number() over (order by v desc, user_id) as pos
            from (select * from (%s) q order by v desc, user_id limit %s offset %s) page) t', me, off, src, lim, off) into rows;
  execute format('select (select v from (%s) q where q.user_id = %L)', src, me) into mine;
  if mine is not null then execute format('select count(*) + 1 from (%s) q where q.v > %s', src, mine) into mypos; end if;
  return jsonb_build_object('category',p_category,'rows',rows,'me',case when mine is null then null else jsonb_build_object('pos',mypos,'value',mine) end);
end $$;

do $$ declare f text; begin
  foreach f in array array['ensure_profile(text,text)','username_available(text)','claim_username(text)','update_profile(text,int,text,text)',
    'save_preferences(jsonb)','sync_account_state()','touch_presence()','client_status(text)','get_my_state()','leaderboard(text,int,int)'] loop
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
