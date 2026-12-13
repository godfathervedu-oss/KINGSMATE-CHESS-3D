import test, { before } from "node:test"; import assert from "node:assert/strict";
import { reset, mkUser, rpc, sql, tx, code, svc } from "./helpers.mjs";
before(reset);

test("anonymous (not signed-in) callers cannot use any API or read any table", async () => {
  assert.match(await code(tx("anon", null, (c) => c.query("select public.get_my_state()"))), /permission denied/);
  assert.match(await code(tx("anon", null, (c) => c.query("select * from public.profiles"))), /permission denied/);
  assert.match(await code(tx("anon", null, (c) => c.query("select * from public.matches"))), /permission denied/);
  assert.match(await code(tx("anon", null, (c) => c.query("select public.svc_apply_move(null,null,0,'','','','','',null)"))), /permission denied/);
});
test("signed-in players cannot write tables directly or call service-only functions", async () => {
  const a = await mkUser("Alice01");
  assert.match(await code(tx("authenticated", a, (c) => c.query("update public.ratings set rating=3000 where user_id=$1", [a]))), /permission denied/);
  assert.match(await code(tx("authenticated", a, (c) => c.query("insert into public.matches(mode,white_id,black_id,minutes,white_ms,black_ms,started_at,last_move_at,white_seen_at,black_seen_at) values ('quick',$1,$1,5,1,1,now(),now(),now(),now())", [a]))), /permission denied/);
  assert.match(await code(tx("authenticated", a, (c) => c.query("update public.profiles set status='active', username='Hacked' where id=$1", [a]))), /permission denied/);
  assert.match(await code(tx("authenticated", a, (c) => c.query("select public.svc_sweep()"))), /permission denied/);
  assert.match(await code(tx("authenticated", a, (c) => c.query("select public.svc_apply_move($1,$1,0,'e4','e2','e4',null,'x',null)", [a]))), /permission denied/);
  assert.match(await code(tx("authenticated", a, (c) => c.query("select km_private.finalize_match($1,'1-0','resign')", [a]))), /permission denied/);
  assert.match(await code(tx("authenticated", a, (c) => c.query("select * from public.rate_limits"))), /permission denied/);
});
test("RLS: a player sees only their own private rows; other players' wallets/ratings are invisible", async () => {
  const a = await mkUser("Rls_A"), b = await mkUser("Rls_B");
  const mine = await tx("authenticated", a, (c) => c.query("select count(*)::int n from public.profiles"));
  assert.equal(mine.rows[0].n, 1);
  for (const t of ["ratings", "player_stats", "player_xp", "reward_wallets", "reward_transactions", "xp_events"]) {
    const r = await tx("authenticated", a, (c) => c.query(`select count(*)::int n from public.${t} where user_id = $1`, [b]));
    assert.equal(r.rows[0].n, 0, t);
  }
});
test("profiles: guest creation, permanent player id, unique usernames, impersonation + reserved-name protection", async () => {
  const a = await mkUser("Magnus_1");
  const st = await rpc(a, "get_my_state");
  assert.equal(st.profile.username, "Magnus_1"); assert.match(st.profile.code, /^KM-[0-9A-F]{8}$/); assert.equal(st.profile.kind, "guest");
  assert.equal(st.rank.name, "Unranked"); assert.equal(st.xp.level, 1); assert.equal(st.wallet.tokens, 0);
  assert.equal(await rpc(a, "ensure_profile", "Other", null).then((r) => r.profile.code), st.profile.code, "idempotent, id never changes");
  const b = await mkUser("Magnu5_1");                                     // look-alike of Magnus_1 → server falls back to an auto name
  const sb = await rpc(b, "get_my_state"); assert.match(sb.profile.username, /^Knight_\d{4}$|^Player_/);
  assert.deepEqual(await rpc(b, "username_available", "magnus_1"), { available: false, code: "KM_USERNAME_TAKEN" });
  assert.equal(await code(rpc(b, "claim_username", "Magnu5_1")), "KM_USERNAME_TAKEN");
  assert.equal(await code(rpc(b, "claim_username", "MAGNUS-1")), "KM_USERNAME_TAKEN");
  assert.equal(await code(rpc(b, "claim_username", "Admin01")), "KM_USERNAME_RESERVED");
  assert.equal(await code(rpc(b, "claim_username", "ab")), "KM_USERNAME_FORMAT");
  assert.equal(await code(rpc(b, "claim_username", "bad name!")), "KM_USERNAME_FORMAT");
  assert.equal((await rpc(b, "claim_username", "Bishop_B")).username, "Bishop_B");
  assert.equal(await code(rpc(b, "claim_username", "Bishop_C")), "KM_USERNAME_COOLDOWN");
  const c = await mkUser("Cdup", {}); assert.ok(c);
});
test("account linking keeps all progress: guest → linked changes only account_kind", async () => {
  const g = await mkUser("GuestLink");
  await sql("update public.player_xp set xp=500, level=3 where user_id=$1", [g]);
  const before = await rpc(g, "get_my_state");
  await sql("update auth.users set is_anonymous=false, email='g@example.test' where id=$1", [g]);   // what supabase.auth.updateUser({email}) + verification does
  const sync = await rpc(g, "sync_account_state"); assert.equal(sync.account_kind, "linked");
  const after = await rpc(g, "get_my_state");
  assert.equal(after.profile.id, before.profile.id); assert.equal(after.profile.code, before.profile.code);
  assert.equal(after.xp.xp, 500); assert.equal(after.profile.kind, "linked");
});
test("legacy local identity is kept for migration (first value wins)", async () => {
  const a = await mkUser("Legacy1");
  await rpc(a, "ensure_profile", null, "km-local-123"); await rpc(a, "ensure_profile", null, "km-local-999");
  assert.equal((await sql("select legacy_local_id from public.profiles where id=$1", [a]))[0].legacy_local_id, "km-local-123");
});
test("friends: search, request, duplicate/self/unknown handling, accept, presence, remove", async () => {
  const a = await mkUser("Fr_Alice"), b = await mkUser("Fr_Bob"), c = await mkUser("Fr_Carol");
  const found = await rpc(a, "search_players", "fr_b"); assert.equal(found.length, 1); assert.equal(found[0].username, "Fr_Bob"); assert.equal(found[0].relation, "none");
  const code_b = (await rpc(b, "get_my_state")).profile.code;
  assert.equal((await rpc(a, "search_players", code_b))[0].username, "Fr_Bob", "search by player id");
  assert.deepEqual(await rpc(a, "search_players", "x"), [], "too short");
  assert.equal(await code(rpc(a, "send_friend_request", "NoSuchPlayer")), "KM_NOT_FOUND");
  assert.equal(await code(rpc(a, "send_friend_request", "Fr_Alice")), "KM_SELF");
  assert.equal((await rpc(a, "send_friend_request", "Fr_Bob")).status, "sent");
  assert.equal(await code(rpc(a, "send_friend_request", "Fr_Bob")), "KM_REQUEST_EXISTS");
  assert.equal(await code(rpc(b, "send_friend_request", code_b)), "KM_SELF");
  const reqs = await rpc(b, "friend_requests_list"); assert.equal(reqs.incoming.length, 1); assert.equal((await rpc(a, "friend_requests_list")).outgoing.length, 1);
  assert.equal(await code(rpc(c, "respond_friend_request", reqs.incoming[0].id, true)), "KM_NOT_FOUND", "only the addressee may answer");
  await rpc(b, "respond_friend_request", reqs.incoming[0].id, true);
  assert.equal((await rpc(a, "friends_list")).length, 1); assert.equal((await rpc(b, "friends_list"))[0].username, "Fr_Alice");
  assert.equal(await code(rpc(a, "send_friend_request", "Fr_Bob")), "KM_ALREADY_FRIENDS");
  const ev = await sql("select event from realtime.messages where topic=$1", ["user:" + a]); assert.ok(ev.some((e) => e.event === "friend_accepted"));
  assert.equal((await rpc(a, "friends_list"))[0].presence, "online");
  await sql("update public.profiles set last_seen_at = now() - interval '10 minutes' where id=$1", [b]);
  assert.equal((await rpc(a, "friends_list"))[0].presence, "offline");
  await rpc(a, "remove_friend", b); assert.equal((await rpc(a, "friends_list")).length, 0); assert.equal((await rpc(b, "friends_list")).length, 0);
});
test("friends: reject, cancel, crossed requests auto-accept, rate limit, blocking hides players", async () => {
  const a = await mkUser("Fx_A"), b = await mkUser("Fx_B"), c = await mkUser("Fx_C");
  await rpc(a, "send_friend_request", "Fx_B"); const rid = (await rpc(b, "friend_requests_list")).incoming[0].id;
  await rpc(b, "respond_friend_request", rid, false); assert.equal((await rpc(a, "friends_list")).length, 0);
  await rpc(a, "send_friend_request", "Fx_B"); const out = (await rpc(a, "friend_requests_list")).outgoing[0].id;
  await rpc(a, "cancel_friend_request", out); assert.equal((await rpc(b, "friend_requests_list")).incoming.length, 0);
  await rpc(b, "send_friend_request", "Fx_A"); assert.equal((await rpc(a, "send_friend_request", "Fx_B")).status, "friends", "crossed request becomes friendship");
  await rpc(c, "block_player", "Fx_A");
  assert.equal(await code(rpc(a, "send_friend_request", "Fx_C")), "KM_NOT_FOUND", "blocked: target looks nonexistent");
  assert.deepEqual(await rpc(a, "search_players", "Fx_C"), []);
  assert.equal((await rpc(c, "blocked_list")).length, 1); await rpc(c, "unblock_player", a);
  await sql("update public.app_config set value = jsonb_set(value,'{friend_requests_per_hour}','2') where key='limits'");
  const x = await mkUser("Fx_X"), ys = [await mkUser("Fx_Y1"), await mkUser("Fx_Y2"), await mkUser("Fx_Y3")];
  await rpc(x, "send_friend_request", "Fx_Y1"); await rpc(x, "send_friend_request", "Fx_Y2");
  assert.equal(await code(rpc(x, "send_friend_request", "Fx_Y3")), "KM_RATE_LIMITED");
  await sql("update public.app_config set value = jsonb_set(value,'{friend_requests_per_hour}','20') where key='limits'");
});
test("public profile exposes stats but never private data; reports are stored", async () => {
  const a = await mkUser("Pf_A"), b = await mkUser("Pf_B");
  const p = await rpc(a, "get_profile", "Pf_B");
  assert.equal(p.username, "Pf_B"); assert.ok("stats" in p); assert.ok(!("preferences" in p)); assert.ok(!("wallet" in p)); assert.equal(p.rating, null, "provisional rating hidden");
  assert.equal(await code(rpc(a, "get_profile", "Nobody")), "KM_NOT_FOUND");
  assert.equal((await rpc(a, "report_player", "Pf_B", "spam", "x")).status, "reported");
  assert.equal(await code(rpc(a, "report_player", "Pf_B", "not-a-reason")), "new row for relation \"reports\" violates check constraint \"reports_reason_check\"");
});
