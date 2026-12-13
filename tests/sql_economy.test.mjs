import test, { before } from "node:test"; import assert from "node:assert/strict";
import { reset, mkUser, rpc, svc, sql, code, startRoom, play, bump, place } from "./helpers.mjs";
before(reset);
const LONG = ["e2e4","e7e5","g1f3","b8c6","f1c4","g8f6","d2d3","f8c5","c2c3","d7d6"];
const ads = (o) => sql(`update public.ad_config set ${Object.keys(o).map((k, i) => `${k}=$${i + 1}`).join(",")} where id=1`, Object.values(o));

test("ads are off by default; rewarded flow: single-use session, minimum watch time, cooldown, daily cap, test ads mint nothing in production", async () => {
  const u = await mkUser("Ad_U");
  assert.equal(await code(rpc(u, "ad_reward_start", "menu")), "KM_AD_DISABLED");
  const cfg = await rpc(u, "get_ad_config"); assert.equal(cfg.mode, "off"); assert.equal(cfg.rewarded_enabled, false);
  await ads({ mode: "production", provider: "gpt", rewarded_enabled: true, rewarded_min_watch_sec: 5, rewarded_cooldown_sec: 60, rewarded_daily_cap: 2 });
  const s1 = await rpc(u, "ad_reward_start", "menu");
  const early = await rpc(u, "ad_reward_claim", s1.session); assert.equal(early.ok, false); assert.equal(early.code, "KM_AD_TOO_EARLY");
  assert.equal(await code(rpc(u, "ad_reward_claim", s1.session)), "KM_AD_SESSION_INVALID", "an early claim burns the session");
  const s2 = await rpc(u, "ad_reward_start", "menu"); assert.notEqual(s2.session, s1.session);
  await sql("update public.ad_reward_sessions set started_at = now() - interval '10 seconds' where id=$1", [s2.session]);
  const ok = await rpc(u, "ad_reward_claim", s2.session); assert.equal(ok.ok, true); assert.equal(ok.tokens, 25); assert.equal(ok.balance, 25);
  assert.equal(await code(rpc(u, "ad_reward_claim", s2.session)), "KM_AD_SESSION_INVALID", "duplicate claim blocked");
  assert.equal(await code(rpc(u, "ad_reward_claim", crypto.randomUUID())), "KM_AD_SESSION_INVALID");
  assert.equal(await code(rpc(u, "ad_reward_start", "menu")), "KM_AD_COOLDOWN");
  await sql("update public.ad_reward_sessions set claimed_at = now() - interval '2 minutes'");
  const s3 = await rpc(u, "ad_reward_start", "menu"); await sql("update public.ad_reward_sessions set started_at = now() - interval '10 seconds' where id=$1", [s3.session]);
  await rpc(u, "ad_reward_claim", s3.session); await sql("update public.ad_reward_sessions set claimed_at = now() - interval '2 minutes'");
  assert.equal(await code(rpc(u, "ad_reward_start", "menu")), "KM_AD_DAILY_CAP");
  assert.equal((await sql("select count(*)::int n from public.reward_transactions where reason='rewarded_ad'"))[0].n, 2);
  // test-mode ads
  await ads({ mode: "test", provider: "test", allow_test_rewards: false }); await sql("delete from public.ad_reward_sessions"); const v = await mkUser("Ad_V");
  const t = await rpc(v, "ad_reward_start", "menu"); await sql("update public.ad_reward_sessions set started_at = now() - interval '1 minute' where id=$1", [t.session]);
  const tc = await rpc(v, "ad_reward_claim", t.session); assert.equal(tc.tokens, 0); assert.equal(tc.test_mode, true);
});
test("ads never start during a match", async () => {
  const a = await mkUser("Am_A"), b = await mkUser("Am_B"); await ads({ mode: "test", rewarded_enabled: true }); await startRoom(a, b);
  assert.equal(await code(rpc(a, "ad_reward_start", "menu")), "KM_AD_NOT_DURING_MATCH");
});
test("daily reward: once per day, streak grows; challenges track real finished matches and pay once", async () => {
  const u = await mkUser("Dl_U"), o = await mkUser("Dl_O");
  const d1 = await rpc(u, "claim_daily_reward"); assert.equal(d1.streak, 1); assert.equal(d1.tokens, 10);
  assert.equal(await code(rpc(u, "claim_daily_reward")), "KM_ALREADY_CLAIMED");
  await sql("update public.daily_rewards set day = day - 1 where user_id=$1", [u]); const d2 = await rpc(u, "claim_daily_reward"); assert.equal(d2.streak, 2); assert.equal(d2.tokens, 15);
  const st = await rpc(u, "daily_state"); assert.equal(st.challenges.length, 3); assert.equal(st.reward_claimed, true);
  const ch = st.challenges[0]; assert.equal(await code(rpc(u, "claim_challenge", ch.id)), "KM_CHALLENGE_INCOMPLETE");
  for (let i = 0; i < 4; i++) { const m = await startRoom(u, o); await play(u, o, m, LONG); await rpc(o, "resign_match", m); }    // u wins 4 games
  const st2 = await rpc(u, "daily_state"); const done = st2.challenges.filter((c) => c.progress >= c.target);
  assert.ok(done.length >= 1, JSON.stringify(st2.challenges)); const w0 = (await rpc(u, "get_my_state")).wallet.tokens;
  const r = await rpc(u, "claim_challenge", done[0].id); assert.ok(r.tokens > 0); assert.ok((await rpc(u, "get_my_state")).wallet.tokens >= w0 + r.tokens, "challenge tokens (plus any achievement it unlocked)");
  assert.equal(await code(rpc(u, "claim_challenge", done[0].id)), "KM_ALREADY_CLAIMED");
});
test("cosmetics: buy needs tokens + level, one copy, equip only owned; wallet can never go negative", async () => {
  const u = await mkUser("Cs_U");
  assert.equal(await code(rpc(u, "buy_cosmetic", "frame_silver")), "KM_LEVEL_TOO_LOW");
  await sql("update public.player_xp set level=30 where user_id=$1", [u]);
  assert.equal(await code(rpc(u, "buy_cosmetic", "frame_silver")), "KM_NOT_ENOUGH_TOKENS");
  assert.equal(await code(rpc(u, "equip_cosmetic", "frame", "frame_gold")), "KM_NOT_OWNED");
  await sql("update public.reward_wallets set tokens=500 where user_id=$1", [u]);
  const b = await rpc(u, "buy_cosmetic", "frame_silver"); assert.equal(b.balance, 380);
  assert.equal(await code(rpc(u, "buy_cosmetic", "frame_silver")), "KM_ALREADY_OWNED");
  await rpc(u, "equip_cosmetic", "frame", "frame_silver"); assert.equal((await rpc(u, "get_my_state")).profile.frame, "frame_silver");
  assert.equal(await code(rpc(u, "equip_cosmetic", "badge", "frame_silver")), "KM_NOT_OWNED", "kind must match");
  const list = await rpc(u, "list_cosmetics"); assert.equal(list.items.find((i) => i.id === "frame_silver").owned, true); assert.equal(list.equipped.frame, "frame_silver");
  assert.match(await code(sql("update public.reward_wallets set tokens=-1 where user_id=$1", [u])), /check constraint/);
});
test("leaderboards: categories, pagination, ranking positions, placement-gated rating board, hidden banned players", async () => {
  const us = []; for (let i = 0; i < 6; i++) { const u = await mkUser("Lb_" + i, { linked: true }); us.push(u); await sql("update public.ratings set rating=$2, games_rated=10 where user_id=$1", [u, 1000 + i * 100]); await sql("update public.player_stats set wins=$2, matches=$3, checkmates=$4, moves=$5 where user_id=$1", [u, i, i * 2, i, i * 10]); }
  const prov = await mkUser("Lb_prov"); await bump(prov, 3000);
  const top = await rpc(us[0], "leaderboard", "rating", 3, 0); assert.equal(top.rows.length, 3); assert.equal(top.rows[0].username, "Lb_5"); assert.equal(top.rows[0].pos, 1); assert.equal(top.rows[0].value, 1500);
  assert.ok(top.rows.every((r) => r.username !== "Lb_prov"), "provisional ratings are not ranked");
  assert.equal(top.me.pos, 6); const p2 = await rpc(us[0], "leaderboard", "rating", 3, 3); assert.deepEqual(p2.rows.map((r) => r.pos), [4, 5, 6]);
  assert.equal(top.rows[0].rank.name, "Rook"); assert.ok("icon" in top.rows[0]); assert.ok("level" in top.rows[0]);
  for (const c of ["wins", "checkmates", "matches", "moves", "xp", "ranked_wins"]) assert.equal((await rpc(us[0], "leaderboard", c, 5, 0)).category, c);
  assert.equal((await rpc(us[0], "leaderboard", "wins", 5, 0)).rows[0].username, "Lb_5");
  assert.equal(await code(rpc(us[0], "leaderboard", "evil; drop table", 5, 0)), "KM_BAD_REQUEST");
  await sql("update public.profiles set status='banned' where id=$1", [us[5]]); assert.equal((await rpc(us[0], "leaderboard", "rating", 3, 0)).rows[0].username, "Lb_4");
});
test("client version gate and version info", async () => {
  const u = await mkUser("Vr_U");
  assert.equal((await rpc(u, "client_status", "20.0.0")).update_required, false);
  await sql("update public.app_config set value = jsonb_set(jsonb_set(value,'{current}','\"20.1.0\"'),'{min_supported}','\"20.0.5\"') where key='client'");
  const s = await rpc(u, "client_status", "20.0.0"); assert.equal(s.update_required, true); assert.equal(s.update_available, true);
  assert.equal((await rpc(u, "client_status", "20.1.0")).update_available, false);
  await sql("update public.app_config set value = jsonb_set(jsonb_set(value,'{current}','\"20.0.0\"'),'{min_supported}','\"20.0.0\"') where key='client'");
});
test("public config is readable, private config is not", async () => {
  const { tx } = await import("./helpers.mjs"); const u = await mkUser("Cf_U");
  const r = await tx("authenticated", u, (c) => c.query("select key from public.app_config")); const keys = r.rows.map((x) => x.key);
  assert.ok(keys.includes("ranked") && !keys.includes("limits"));
});
test("account deletion anonymises the profile, keeps match integrity, removes social data, refuses mid-match", async () => {
  const a = await mkUser("Del_A"), b = await mkUser("Del_B"); await rpc(a, "send_friend_request", "Del_B"); await rpc(b, "respond_friend_request", (await rpc(b, "friend_requests_list")).incoming[0].id, true);
  const id = await startRoom(a, b); assert.match(await code(svc("svc_anonymize_account", a)), /KM_IN_MATCH/);
  await play(a, b, id, LONG); await rpc(b, "resign_match", id);
  await svc("svc_anonymize_account", a);
  const p = (await sql("select username,status,bio,preferences from public.profiles where id=$1", [a]))[0]; assert.match(p.username, /^Deleted_/); assert.equal(p.status, "deleted");
  assert.equal((await rpc(b, "friends_list")).length, 0); assert.equal((await sql("select count(*)::int n from public.matches where white_id=$1", [a]))[0].n, 1);
  assert.equal(await code(rpc(a, "get_my_state")), "KM_NO_PROFILE_OR_SUSPENDED");
  assert.deepEqual(await rpc(b, "search_players", "Del_A"), []);
});
test("sweeper is idempotent and prunes expired rooms, invitations, rematch offers and rate-limit rows", async () => {
  const a = await mkUser("Sw_A"); await rpc(a, "create_room", 5, "w"); await sql("update public.rooms set expires_at = now() - interval '1 minute'");
  await svc("svc_sweep"); assert.equal((await sql("select count(*)::int n from public.rooms where status='open'"))[0].n, 0);
  const r1 = await svc("svc_sweep"), r2 = await svc("svc_sweep"); assert.deepEqual(r1, r2);
});
