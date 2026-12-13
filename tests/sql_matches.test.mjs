import test, { before } from "node:test"; import assert from "node:assert/strict";
import { reset, mkUser, rpc, svc, sql, tx, code, move, play, startRoom, state, bump, place } from "./helpers.mjs";
before(reset);
const FOOL = ["f2f3", "e7e5", "g2g4", "d8h4"];                                  // 1.f3 e5 2.g4 Qh4#
const LONG = ["e2e4","e7e5","g1f3","b8c6","f1c4","g8f6","d2d3","f8c5","c2c3","d7d6"];   // 10 plies: counts for XP

test("full online game: server validates every move, detects checkmate, finalizes stats, records history", async () => {
  const w = await mkUser("Gm_W"), b = await mkUser("Gm_B"); const id = await startRoom(w, b, 5);
  const s0 = await state(w, id); assert.equal(s0.status, "active"); assert.equal(s0.you, "w"); assert.equal(s0.w_ms, 300000); assert.equal(s0.ply, 0);
  assert.equal((await move(b, id, "e7", "e5")).code, "KM_NOT_YOUR_TURN");
  assert.equal((await move(w, id, "e2", "e5")).code, "KM_ILLEGAL_MOVE");
  assert.equal((await move(w, id, "e2", "e4", null, 3)).code, "KM_STALE");
  const stranger = await mkUser("Gm_X"); assert.equal((await move(stranger, id, "e2", "e4")).code, "KM_NOT_FOUND");
  const r = await play(w, b, id, FOOL);
  assert.equal(r.over, true); assert.equal(r.result, "0-1"); assert.equal(r.termination, "checkmate");
  const s = await state(w, id); assert.equal(s.status, "finished"); assert.equal(s.result, "0-1"); assert.equal(s.pgn, "1. f3 e5 2. g4 Qh4#");
  assert.equal((await move(w, id, "a2", "a3")).code, "KM_MATCH_OVER");
  const sw = await rpc(w, "get_my_state"), sb = await rpc(b, "get_my_state");
  assert.equal(sw.stats.losses, 1); assert.equal(sb.stats.wins, 1); assert.equal(sb.stats.checkmates, 1); assert.equal(sw.stats.checkmates, 0);
  assert.equal(sb.stats.casual_wins, 1); assert.equal(sb.stats.ranked_matches, 0); assert.equal(sw.active_match, null);
  const h = await rpc(b, "match_history", 10, 0); assert.equal(h[0].result, "win"); assert.equal(h[0].opponent.username, "Gm_W"); assert.equal(h[0].rated, false);
  assert.equal((await rpc(w, "match_history", 10, 0))[0].result, "loss");
  const mx = (await sql("select white_xp,black_xp from public.matches where id=$1", [id]))[0]; assert.equal(mx.white_xp + mx.black_xp, 0, "4-ply game earns no match XP (anti-farming)");
  const ev = (await sql("select event from realtime.messages where topic=$1 order by id", ["match:" + id])).map((e) => e.event);
  assert.deepEqual(ev, ["move", "move", "move", "move", "ended"], "server broadcast every accepted move then the result");
});
test("XP: separate from rating, awarded server-side, level-up pays tokens, achievements unlock, daily XP cap", async () => {
  const w = await mkUser("Xp_W"), b = await mkUser("Xp_B"); const id = await startRoom(w, b);
  await play(w, b, id, LONG); await rpc(b, "resign_match", id);
  const sw = await rpc(w, "get_my_state");
  assert.equal(sw.xp.xp > 0, true, "winner got XP: " + sw.xp.xp); assert.equal(sw.rating, 1000, "casual match never touches rating");
  assert.equal((await sql("select count(*)::int n from public.player_achievements where user_id=$1", [w]))[0].n >= 2, true, "first_match + first_win");
  assert.ok(sw.wallet.tokens > 0, "achievement tokens");
  const w2 = await sql("select white_xp,black_xp from public.matches where id=$1", [id]); assert.equal(w2[0].white_xp + w2[0].black_xp > 0, true);
  // repeat-opponent diminishing returns: 4th match against the same opponent today gives 0 XP
  const gains = [];
  for (let i = 0; i < 4; i++) { const m = await startRoom(w, b); await play(w, b, m, LONG); const x0 = (await rpc(w, "get_my_state")).xp.xp; await rpc(b, "resign_match", m); gains.push((await rpc(w, "get_my_state")).xp.xp - x0); }
  assert.ok(gains[0] <= gains[0] && gains[2] === 0 && gains[3] === 0, "diminishing then zero: " + gains);
});
test("draw offers: decline, crossed offers and acceptance; resignation; aborted games count for nothing", async () => {
  const w = await mkUser("Dr_W"), b = await mkUser("Dr_B"); let id = await startRoom(w, b);
  await play(w, b, id, LONG.slice(0, 6));
  await rpc(w, "draw_offer", id); assert.equal(await code(rpc(w, "draw_respond", id, true)), "KM_NO_OFFER", "cannot accept own offer");
  assert.equal((await rpc(b, "draw_respond", id, false)).status, "declined"); assert.equal((await state(w, id)).draw_offer_by, null);
  await rpc(w, "draw_offer", id); const r = await rpc(b, "draw_respond", id, true);
  assert.equal(r.result, "1/2-1/2"); assert.equal(r.termination, "agreement");
  assert.equal((await rpc(w, "get_my_state")).stats.draws, 1);
  id = await startRoom(w, b); await rpc(w, "resign_match", id);              // resign at ply 0 = abort, no result recorded
  assert.equal((await state(b, id)).status, "aborted"); assert.equal((await rpc(b, "get_my_state")).stats.matches, 1);
  assert.equal((await rpc(b, "match_history", 5, 0))[0].result, "aborted");
});
test("clocks are server-authoritative: timeout claims, no false claims, mover's own late move refused", async () => {
  const w = await mkUser("Ck_W"), b = await mkUser("Ck_B"); const id = await startRoom(w, b, 1);
  await play(w, b, id, ["e2e4", "e7e5", "g1f3", "b8c6"]);
  const live = await state(w, id); assert.ok(live.w_ms <= 60000 && live.w_ms > 0 && live.server_ms > 0);
  const nc = await rpc(b, "claim_timeout", id); assert.equal(nc.ok, false); assert.equal(nc.code, "KM_NOT_EXPIRED");
  await sql("update public.matches set last_move_at = now() - interval '2 minutes' where id=$1", [id]);   // white (to move) is over time
  const late = await move(w, id, "f1", "c4"); assert.equal(late.code, "KM_TIMEOUT"); assert.equal(late.over, true);
  const s = await state(b, id); assert.equal(s.status, "finished"); assert.equal(s.termination, "timeout"); assert.equal(s.result, "0-1");
  const id2 = await startRoom(w, b, 1); await play(w, b, id2, ["e2e4", "e7e5", "g1f3", "b8c6"]);
  await sql("update public.matches set last_move_at = now() - interval '2 minutes' where id=$1", [id2]);
  const c = await rpc(b, "claim_timeout", id2); assert.equal(c.ok, true); assert.equal(c.state.result, "0-1");
});
test("disconnect + 30 s reconnection window: heartbeat keeps the match, silence forfeits, sweeper agrees", async () => {
  const w = await mkUser("Rc_W"), b = await mkUser("Rc_B"); let id = await startRoom(w, b, 10);
  await play(w, b, id, LONG.slice(0, 6));
  const hb = await rpc(w, "match_heartbeat", id); assert.equal(hb.status, "active");
  assert.equal((await rpc(w, "claim_abandon", id)).code, "KM_STILL_CONNECTED");
  await sql("update public.matches set black_seen_at = now() - interval '20 seconds' where id=$1", [id]);
  assert.equal((await rpc(w, "claim_abandon", id)).code, "KM_STILL_CONNECTED", "inside the 30 s window the match is preserved");
  await rpc(b, "match_heartbeat", id);                                    // black reconnects: state restored
  const restored = await rpc(b, "get_match", id); assert.equal(restored.ply, 6); assert.equal(restored.you, "b"); assert.equal(restored.moves.length, 6);
  assert.equal((await rpc(b, "active_match")).id, id, "rejoin after app restart");
  await sql("update public.matches set black_seen_at = now() - interval '40 seconds' where id=$1", [id]);
  const f = await rpc(w, "claim_abandon", id); assert.equal(f.ok, true); assert.equal(f.state.termination, "abandon"); assert.equal(f.state.result, "1-0");
  id = await startRoom(w, b, 10); await play(w, b, id, LONG.slice(0, 6));
  await sql("update public.matches set white_seen_at = now() - interval '40 seconds' where id=$1", [id]);
  const sw = await svc("svc_sweep"); assert.equal(sw.abandons, 1); assert.equal((await state(b, id)).result, "0-1");
  id = await startRoom(w, b, 10);                                       // never moved → aborted, nobody penalised
  await sql("update public.matches set last_move_at = now() - interval '2 minutes' where id=$1", [id]);
  assert.equal((await svc("svc_sweep")).aborted, 1); assert.equal((await state(w, id)).status, "aborted");
});
test("a player can only be in one match; queue + rooms respect that", async () => {
  const w = await mkUser("One_W"), b = await mkUser("One_B"), c = await mkUser("One_C"); await startRoom(w, b);
  assert.equal(await code(rpc(w, "queue_join", "quick", 5, "20.0.0")), "KM_ALREADY_IN_MATCH");
  assert.equal(await code(rpc(w, "create_room", 5, "w")), "KM_ALREADY_IN_MATCH");
  const room = await rpc(c, "create_room", 5, "w"); assert.equal(await code(rpc(b, "join_room", room.code)), "KM_ALREADY_IN_MATCH");
});
test("quick matchmaking pairs two real players, assigns colours, cancel works, no self/duplicate matches", async () => {
  const a = await mkUser("Qm_A"), b = await mkUser("Qm_B"), c = await mkUser("Qm_C");
  assert.equal((await rpc(a, "queue_join", "quick", 5, "20.0.0")).status, "searching");
  assert.equal((await rpc(a, "queue_join", "quick", 5, "20.0.0")).status, "searching", "re-joining does not duplicate the entry");
  assert.equal((await sql("select count(*)::int n from public.queue_entries"))[0].n, 1);
  assert.equal((await rpc(a, "queue_poll")).status, "searching");
  await rpc(c, "queue_join", "quick", 10, "20.0.0"); assert.equal((await rpc(a, "queue_poll")).status, "searching", "different time control is not compatible");
  await rpc(c, "queue_leave"); assert.equal((await rpc(c, "queue_poll")).status, "idle");
  const j = await rpc(b, "queue_join", "quick", 5, "20.0.0"); assert.equal(j.status, "matched");
  const pa = await rpc(a, "queue_poll"); assert.equal(pa.status, "matched"); assert.equal(pa.match_id, j.match_id);
  const s = await state(a, j.match_id); assert.notEqual(s.white.id, s.black.id); assert.equal(s.mode, "quick"); assert.equal(s.rated, false);
  const ev = await sql("select event from realtime.messages where topic = any($1)", [["user:" + a, "user:" + b]]); assert.equal(ev.filter((e) => e.event === "match_found").length, 2);
  assert.equal(await code(rpc(a, "queue_join", "quick", 5, "20.0.0")), "KM_ALREADY_IN_MATCH");
  assert.equal(await code(rpc(c, "queue_join", "quick", 7, "20.0.0")), "KM_BAD_REQUEST");
  assert.equal(await code(rpc(c, "queue_join", "quick", 5, "19.9.0")), "KM_CLIENT_OUTDATED", "old clients are refused by the server");
});
test("blocked players are never matched; stale (disconnected) queue entries are ignored and swept", async () => {
  const a = await mkUser("Bm_A"), b = await mkUser("Bm_B"); await rpc(a, "block_player", "Bm_B");
  await rpc(a, "queue_join", "quick", 3, "20.0.0"); assert.equal((await rpc(b, "queue_join", "quick", 3, "20.0.0")).status, "searching");
  await rpc(a, "queue_leave"); await rpc(b, "queue_leave"); await rpc(a, "unblock_player", b);
  await rpc(a, "queue_join", "quick", 3, "20.0.0"); await sql("update public.queue_entries set last_poll_at = now() - interval '40 seconds' where user_id=$1", [a]);
  assert.equal((await rpc(b, "queue_join", "quick", 3, "20.0.0")).status, "searching", "a disconnected searcher is skipped");
  await sql("update public.queue_entries set last_poll_at = now() - interval '90 seconds' where user_id=$1", [a]); await svc("svc_sweep");
  assert.equal((await sql("select count(*)::int n from public.queue_entries where user_id=$1", [a]))[0].n, 0);
});
test("ranked: needs a linked account; rating window widens with waiting time; ratings change only for verified ranked games", async () => {
  const g = await mkUser("Rk_Guest");
  assert.equal(await code(rpc(g, "queue_join", "ranked", 5, "20.0.0")), "KM_RANKED_REQUIRES_ACCOUNT");
  const a = await mkUser("Rk_A", { linked: true }), b = await mkUser("Rk_B", { linked: true }); await bump(a, 1000); await bump(b, 1500);
  assert.equal((await rpc(a, "queue_join", "ranked", 5, "20.0.0")).status, "searching");
  assert.equal((await rpc(b, "queue_join", "ranked", 5, "20.0.0")).status, "searching", "500 points apart: not yet compatible");
  await sql("update public.queue_entries set joined_at = now() - interval '100 seconds'"); await rpc(a, "queue_poll"); await rpc(b, "queue_poll");
  const pa = await rpc(a, "queue_poll"); assert.equal(pa.status, "matched", "window has widened after ~100 s");
  const id = pa.match_id; const s = await state(a, id); assert.equal(s.rated, true); assert.equal(s.mode, "ranked");
  const w = s.white.id, bl = s.black.id; await play(w, bl, id, LONG);
  const before = await sql("select user_id, rating, games_rated from public.ratings where user_id = any($1)", [[a, b]]);
  const out = await rpc(bl, "resign_match", id); assert.equal(out.rating_applied, true); assert.equal(out.result, "1-0", "black resigned");
  const rows = Object.fromEntries((await sql("select user_id, rating, rd, games_rated from public.ratings where user_id = any($1)", [[a, b]])).map((r) => [r.user_id, r]));
  const win = rows[w], lose = rows[bl]; assert.ok(win.rating > before.find((x) => x.user_id === w).rating); assert.ok(lose.rating < before.find((x) => x.user_id === bl).rating);
  assert.equal(win.games_rated, 1); assert.ok(win.rd < 350, "uncertainty shrinks");
  assert.equal((await sql("select count(*)::int n from public.rating_history where match_id=$1", [id]))[0].n, 2);
  // duplicate result application is impossible: finalizing again is a no-op
  const again = await sql("select km_private.finalize_match($1,'1-0','resign') r", [id]); assert.equal(again[0].r.status, "finished");
  assert.equal((await sql("select count(*)::int n from public.rating_history where match_id=$1", [id]))[0].n, 2);
  assert.equal((await rpc(w, "get_my_state")).stats.ranked_wins, 1);
  const lb = await sql("select count(*)::int n from public.rating_history"); assert.equal(lb[0].n >= 2, true);
});
test("rating farming: 4th ranked game vs the same opponent within 24 h is recorded but changes no rating/XP", async () => {
  const a = await mkUser("Fm_A", { linked: true }), b = await mkUser("Fm_B", { linked: true });
  const notes = [];
  for (let i = 0; i < 4; i++) {
    await rpc(a, "queue_join", "ranked", 5, "20.0.0"); let j = await rpc(b, "queue_join", "ranked", 5, "20.0.0");
    if (j.status !== "matched") { await sql("update public.queue_entries set joined_at = now() - interval '100 seconds'"); j = await rpc(a, "queue_poll"); }
    const s = await state(a, j.match_id);
    await play(s.white.id, s.black.id, j.match_id, LONG); const r = await rpc(a, "resign_match", j.match_id); notes.push(r.rating_note ?? (r.rating_applied ? "applied" : "none"));
  }
  assert.deepEqual(notes, ["applied", "applied", "applied", "repeat_opponent"]);
});
test("private rooms: code join, ready flags, options, never rated; friend invitations: offline/busy/accept/decline/expire", async () => {
  const h = await mkUser("Rm_H"), g = await mkUser("Rm_G"), x = await mkUser("Rm_X");
  const r = await rpc(h, "create_room", 10, "b"); assert.match(r.code, /^[0-9A-F]{6}$/);
  assert.equal(await code(rpc(x, "join_room", "ZZZZZZ")), "KM_ROOM_NOT_FOUND");
  assert.equal(await code(rpc(h, "room_start", r.id)), "KM_WAITING_FOR_GUEST");
  assert.equal((await rpc(g, "join_room", r.code.toLowerCase())).guest.username, "Rm_G");
  assert.equal(await code(rpc(x, "join_room", r.code)), "KM_ROOM_FULL");
  assert.equal(await code(rpc(h, "room_start", r.id)), "KM_NOT_READY");
  await rpc(h, "room_set_options", r.id, 15, "b"); await rpc(h, "room_set_ready", r.id, true); assert.equal(await code(rpc(h, "room_start", r.id)), "KM_NOT_READY", "options change resets guest ready");
  await rpc(g, "room_set_ready", r.id, true); assert.equal(await code(rpc(g, "room_start", r.id)), "KM_ROOM_NOT_FOUND", "only the host starts");
  const m = await rpc(h, "room_start", r.id); const s = await state(h, m.match_id);
  assert.equal(s.black.id, h); assert.equal(s.minutes, 15); assert.equal(s.rated, false); assert.equal(s.mode, "private"); assert.equal(s.allow_spectators, false);
  // friend invitations live in the Play interface
  const f1 = await mkUser("Iv_A"), f2 = await mkUser("Iv_B"), f3 = await mkUser("Iv_C");
  await rpc(f1, "send_friend_request", "Iv_B"); await rpc(f2, "respond_friend_request", (await rpc(f2, "friend_requests_list")).incoming[0].id, true);
  assert.equal(await code(rpc(f1, "invite_friend", f3, 5)), "KM_NOT_FRIENDS");
  await sql("update public.profiles set last_seen_at = now() - interval '5 minutes' where id=$1", [f2]);
  assert.equal(await code(rpc(f1, "invite_friend", f2, 5)), "KM_FRIEND_OFFLINE");
  await rpc(f2, "touch_presence"); const inv = await rpc(f1, "invite_friend", f2, 5);
  assert.equal((await rpc(f2, "invitations_list")).incoming.length, 1);
  assert.ok((await sql("select event from realtime.messages where topic=$1", ["user:" + f2])).some((e) => e.event === "invitation"));
  const acc = await rpc(f2, "respond_invitation", (await rpc(f2, "invitations_list")).incoming[0].id, true);
  assert.equal(acc.room.host_ready && acc.room.guest_ready, true);
  const fm = await rpc(f1, "room_start", inv.room.id); assert.equal((await state(f1, fm.match_id)).mode, "friend");
  assert.equal(await code(rpc(f3, "invite_friend", f1, 5)), "KM_NOT_FRIENDS");
  // decline, cancel, expiry
  const d1 = await mkUser("Iv_D"), d2 = await mkUser("Iv_E"); await rpc(d1, "send_friend_request", "Iv_E"); await rpc(d2, "respond_friend_request", (await rpc(d2, "friend_requests_list")).incoming[0].id, true);
  let iv = await rpc(d1, "invite_friend", d2, 5); await rpc(d2, "respond_invitation", iv.invitation, false); assert.equal((await rpc(d1, "invitations_list")).outgoing.length, 0);
  iv = await rpc(d1, "invite_friend", d2, 5); await rpc(d1, "cancel_invitation", iv.invitation); assert.equal((await rpc(d2, "invitations_list")).incoming.length, 0);
  iv = await rpc(d1, "invite_friend", d2, 5); await sql("update public.invitations set expires_at = now() - interval '1 second' where id=$1", [iv.invitation]);
  assert.equal(await code(rpc(d2, "respond_invitation", iv.invitation, true)), "KM_INVITATION_EXPIRED");
  await sql("update public.profiles set last_seen_at = now() where id = any($1)", [[d1, d2]]);
  await startRoom(d1, d2); assert.equal(await code(rpc(f1, "send_friend_request", "Iv_D")), null);
  await rpc(f1, "send_friend_request", "Iv_E").catch(() => {}); await sql("update public.profiles set last_seen_at=now() where id=$1", [d2]);
});
test("rematch: either player asks, the other accepts, colours swap, new match record", async () => {
  const a = await mkUser("Rt_A"), b = await mkUser("Rt_B"); const id = await startRoom(a, b); await play(a, b, id, LONG.slice(0, 6));
  assert.equal(await code(rpc(a, "rematch_request", id)), "KM_MATCH_NOT_FINISHED");
  await rpc(b, "resign_match", id); const first = await state(a, id);
  assert.equal((await rpc(a, "rematch_request", id)).status, "offered"); assert.equal(await code(rpc(a, "rematch_respond", id, true)), "KM_NO_OFFER");
  const acc = await rpc(b, "rematch_respond", id, true); const n = await state(a, acc.match_id);
  assert.equal(n.white.id, first.black.id); assert.equal(n.black.id, first.white.id); assert.notEqual(acc.match_id, id);
});
test("spectators: public games only, read-only; private/friend games stay private; Realtime RLS enforces the same", async () => {
  const a = await mkUser("Sp_A"), b = await mkUser("Sp_B"), s = await mkUser("Sp_S");
  await rpc(a, "queue_join", "quick", 5, "20.0.0"); const j = await rpc(b, "queue_join", "quick", 5, "20.0.0"); const st = await state(a, j.match_id);
  await play(st.white.id, st.black.id, j.match_id, LONG.slice(0, 4));
  const live = await rpc(s, "list_live_matches", 10); assert.equal(live.length, 1); assert.equal(live[0].id, j.match_id);
  const w = await rpc(s, "spectate_match", j.match_id); assert.equal(w.you, "s"); assert.equal(w.moves.length, 4);
  assert.equal(await code(move(s, j.match_id, "e2", "e4")), null); assert.equal((await move(s, j.match_id, "a2", "a3")).code, "KM_NOT_FOUND", "spectators cannot submit moves");
  assert.equal(await code(rpc(s, "resign_match", j.match_id)), "KM_NOT_FOUND");
  await rpc(a, "resign_match", j.match_id); assert.equal((await rpc(s, "list_live_matches", 10)).length, 0, "finished games are no longer listed");
  const p2 = await startRoom(a, b); assert.equal(await code(rpc(s, "spectate_match", p2)), "KM_NOT_FOUND"); assert.equal((await rpc(s, "list_live_matches", 10)).length, 0);
  // Realtime Authorization policies, evaluated the way the Realtime service does (role + realtime.topic())
  await sql("insert into realtime.messages(topic,extension,event,payload) values ($1,'broadcast','probe','{}'),($2,'broadcast','probe','{}'),($3,'broadcast','probe','{}')", ["match:" + p2, "user:" + a, "leaderboard"]);
  const see = async (uid, topic, ext = "broadcast") => (await tx("authenticated", uid, async (c) => { await c.query("select set_config('realtime.topic',$1,true)", [topic]); return c.query("select count(*)::int n from realtime.messages where topic=$1 and extension=$2 and event='probe'", [topic, ext]); })).rows[0].n;
  assert.equal(await see(a, "match:" + p2), 1, "player sees own match topic"); assert.equal(await see(s, "match:" + p2), 0, "outsider does not see private match");
  assert.equal(await see(a, "user:" + a), 1); assert.equal(await see(b, "user:" + a), 0, "no eavesdropping on another user's notifications");
  assert.equal(await see(s, "leaderboard"), 1);
  const ins = (uid, topic, ext) => code(tx("authenticated", uid, async (c) => { await c.query("select set_config('realtime.topic',$1,true)", [topic]); await c.query("insert into realtime.messages(topic,extension,event,payload) values ($1,$2,'move','{}')", [topic, ext]); }));
  assert.match(await ins(a, "match:" + p2, "broadcast"), /row-level security/, "clients cannot broadcast fake moves");
  assert.match(await ins(s, "match:" + p2, "presence"), /row-level security/);
  assert.equal(await ins(a, "match:" + p2, "presence"), null, "players may use Presence on their own match");
});
