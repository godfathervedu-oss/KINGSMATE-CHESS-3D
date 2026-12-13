import test, { before, after } from "node:test"; import assert from "node:assert/strict";
import { reset, sql, sleep, rpc, pool } from "./helpers.mjs"; import { client, waitFor, hub } from "./e2e_harness.mjs";
before(async () => { await reset(); hub.last = Number((await sql("select coalesce(max(id),0) m from realtime.messages"))[0].m); });
const pump = setInterval(() => hub.pump().catch(() => {}), 40); after(async () => { clearInterval(pump); await pool.end(); });
const FOOL = [["f2", "f3"], ["e7", "e5"], ["g2", "g4"], ["d8", "h4"]];
async function pair(mode = "quick", mins = 5, opts = {}) {
  const a = await client("A", opts.a), b = await client("B", opts.b);
  await a.boot(); await b.boot();
  if (mode === "ranked") for (const c of [a, b]) { await sql("update auth.users set is_anonymous=false, email=$2 where id=$1", [c.uid, c.uid + "@t.test"]); await c.O.accounts.syncKind(); }
  await a.O.mm.search(mode, mins); await b.O.mm.search(mode, mins);
  await waitFor(() => a.O.match.cur && b.O.match.cur && a.engine.inGame && b.engine.inGame, 6000);
  const w = a.engine.me === "w" ? a : b, bl = w === a ? b : a; return { a, b, w, bl };
}
const both = (p, fn) => Promise.all([fn(p.a), fn(p.b)]);

test("boot: guest session, profile and state load through the real client modules", async () => {
  const c = await client("solo"); const me = await c.boot();
  assert.ok(me.profile.id && /^KM-/.test(me.profile.code)); assert.equal(me.profile.kind, "guest"); assert.equal(c.O.status, "ready");
  assert.equal(c.O.accounts.isGuest(), true); assert.equal(c.KM.providers.online.state, "connected");
  assert.equal(c.O.parse({ message: "KM_RATE_LIMITED" }).code, "KM_RATE_LIMITED"); assert.match(c.O.friendly({ message: "Failed to fetch" }), /No connection/);
  c.close();
});
test("two clients: quick match → colours → moves sync through the server → checkmate → results for both", async () => {
  const p = await pair("quick");
  assert.notEqual(p.a.engine.me, p.b.engine.me); assert.equal(p.a.engine.chess.history().length, 0);
  assert.ok(!p.a.win.document.getElementById("km-res") || p.a.win.document.getElementById("km-res").style.display === "none");
  const seq = p.w === p.a ? FOOL : FOOL; // white plays f3,g4 ; black plays e5,Qh4 — but colours are random, so the "loser" (white) is whoever has white
  for (let i = 0; i < 4; i++) { const mover = i % 2 === 0 ? p.w : p.bl, other = mover === p.w ? p.bl : p.w; mover.engine.play(...seq[i]); await waitFor(() => other.engine.chess.history().length === i + 1, 4000); }
  await waitFor(() => p.a.O.match.cur && p.a.O.match.cur.over && p.b.O.match.cur.over, 5000);
  const sa = p.a.O.match.cur.state; assert.equal(sa.status, "finished"); assert.equal(sa.termination, "checkmate"); assert.equal(sa.result, "0-1");
  await waitFor(() => p.a.win.document.getElementById("km-res") && p.b.win.document.getElementById("km-res") && /VICTORY|DEFEAT/.test(p.a.win.document.getElementById("km-res").textContent), 4000);
  assert.match(p.bl.win.document.getElementById("km-res").textContent, /VICTORY/); assert.match(p.w.win.document.getElementById("km-res").textContent, /DEFEAT/);
  assert.equal(p.bl.O.accounts.me.stats.wins, 1, "profile reloaded from the server"); assert.equal(p.bl.O.accounts.me.stats.checkmates, 1);
  assert.equal(p.a.engine.chess.fen(), p.b.engine.chess.fen(), "both boards identical");
  p.a.close(); p.b.close();
});
test("a tampered client cannot cheat: illegal move is rejected and the board is re-synchronised from the server", async () => {
  const p = await pair("quick"); p.w.engine.play("e2", "e4"); await waitFor(() => p.bl.engine.chess.history().length === 1);
  const before = p.bl.engine.starts; p.bl.engine.cheat("e7", "e3");                                  // tampered black: pawn jumps three squares
  await waitFor(() => p.bl.engine.starts > before, 4000);                                           // server said no → client re-fed the authoritative state
  assert.equal(p.bl.engine.chess.history().length, 1); assert.equal(p.bl.engine.chess.fen(), p.w.engine.chess.fen());
  assert.equal((await sql("select ply from public.matches where id=$1", [p.a.O.match.cur.id]))[0].ply, 1, "server never accepted it");
  p.bl.engine.cheat("e2", "e4", 2);                                                                  // black trying to move white's pawn
  await sleep(300); assert.equal((await sql("select ply from public.matches where id=$1", [p.a.O.match.cur.id]))[0].ply, 1);
  p.a.close(); p.b.close();
});
test("resignation is synchronised; rematch swaps colours and starts a new server match on both clients", async () => {
  const p = await pair("quick"); const id = p.a.O.match.cur.id;
  for (let i = 0; i < 6; i++) { const m = i % 2 === 0 ? p.w : p.bl; const moves = ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6"][i]; m.engine.play(moves.slice(0, 2), moves.slice(2)); await waitFor(() => (i % 2 === 0 ? p.bl : p.w).engine.chess.history().length === i + 1); }
  p.bl.engine.resign(); await waitFor(() => p.w.O.match.cur.over && p.bl.O.match.cur.over, 4000);
  assert.equal(p.w.O.match.cur.state.result, "1-0"); assert.ok(p.w.engine.ends.some((e) => /resigned/.test(e[0])), "winner's engine shows the resignation");
  await waitFor(() => p.w.win.document.getElementById("km-res"));
  await p.bl.O.match.requestRematch(); await waitFor(() => p.w.O.match.cur && p.w.O.match.cur.rematch.got, 4000);
  await p.w.O.match.respondRematch(true);
  await waitFor(() => p.w.O.match.cur && p.w.O.match.cur.id !== id && p.bl.O.match.cur && p.bl.O.match.cur.id === p.w.O.match.cur.id && p.w.engine.inGame && p.bl.engine.inGame && !p.w.engine.over && !p.bl.engine.over, 6000);
  assert.equal(p.w.engine.me, "b"); assert.equal(p.bl.engine.me, "w", "colours swapped"); assert.equal(p.w.engine.chess.history().length, 0);
  p.a.close(); p.b.close();
});
test("reconnection: a player who reloads the page resumes the same match with the full position and the opponent keeps playing", async () => {
  const p = await pair("quick"); const id = p.a.O.match.cur.id; p.w.engine.play("e2", "e4"); await waitFor(() => p.bl.engine.chess.history().length === 1);
  p.bl.engine.play("c7", "c5"); await waitFor(() => p.w.engine.chess.history().length === 2);
  const uid = p.bl.uid; p.bl.close();                                                                // page reload / app killed
  const re = await client("B-again", { uid }); await re.boot();                                      // session restored → ensure_profile → active match found
  await waitFor(() => re.O.match.cur && re.engine.inGame, 5000);
  assert.equal(re.O.match.cur.id, id); assert.equal(re.engine.chess.history().length, 2); assert.equal(re.engine.me, p.bl.engine.me);
  p.w.engine.play("g1", "f3"); await waitFor(() => re.engine.chess.history().length === 3, 4000);
  re.engine.play("d7", "d6"); await waitFor(() => p.w.engine.chess.history().length === 4, 4000);
  re.close(); p.a.close(); p.b.close();
});
test("disconnect: opponent silent > 30 s → forfeit is claimed automatically; countdown banner is shown", async () => {
  const p = await pair("quick"); const id = p.a.O.match.cur.id;
  for (let i = 0; i < 4; i++) { const m = i % 2 === 0 ? p.w : p.bl; const mv = ["e2e4", "e7e5", "g1f3", "b8c6"][i]; m.engine.play(mv.slice(0, 2), mv.slice(2)); await waitFor(() => (i % 2 === 0 ? p.bl : p.w).engine.chess.history().length === i + 1); }
  clearInterval(p.bl.O.match.cur.hb);                                                               // blue-screen: loser stops heart-beating
  const col = p.bl.engine.me === "w" ? "white" : "black"; await sql(`update public.matches set ${col}_seen_at = now() - interval '12 seconds' where id=$1`, [id]);
  await p.w.O.match.heartbeat(); assert.match(p.w.win.document.getElementById("km-net").textContent, /Opponent disconnected/);
  await sql(`update public.matches set ${col}_seen_at = now() - interval '40 seconds' where id=$1`, [id]); p.w.O.match.cur.oppGone = Date.now() - 31000;
  await p.w.O.match.heartbeat(); await waitFor(() => p.w.O.match.cur.over, 4000);
  assert.equal(p.w.O.match.cur.state.termination, "abandon"); assert.equal(p.w.O.match.cur.state.result, p.w.engine.me === "w" ? "1-0" : "0-1");
  p.a.close(); p.b.close();
});
test("clock: a false local flag is corrected by resync; a real timeout is verified and recorded by the server", async () => {
  const p = await pair("quick", 1); const id = p.a.O.match.cur.id;
  for (let i = 0; i < 4; i++) { const m = i % 2 === 0 ? p.w : p.bl; const mv = ["e2e4", "e7e5", "g1f3", "b8c6"][i]; m.engine.play(mv.slice(0, 2), mv.slice(2)); await waitFor(() => (i % 2 === 0 ? p.bl : p.w).engine.chess.history().length === i + 1); }
  const before = p.w.engine.starts; p.w.engine.finish("Black wins on time", "b", "draw");               // white's client flags itself early; server clock still has time
  await waitFor(() => p.w.engine.starts > before, 4000); assert.equal((await sql("select status from public.matches where id=$1", [id]))[0].status, "active");
  await sql("update public.matches set last_move_at = now() - interval '2 minutes' where id=$1", [id]);   // now white really is out of time
  p.bl.engine.finish("Black wins on time", "b", "draw"); await waitFor(() => p.bl.O.match.cur.over, 4000);
  assert.equal(p.bl.O.match.cur.state.termination, "timeout"); assert.equal(p.bl.O.match.cur.state.result, "0-1");
  p.a.close(); p.b.close();
});
test("ranked: two linked accounts, rating changes on the server and shows in the result card; guests are refused", async () => {
  const g = await client("guest"); await g.boot(); let e; try { await g.O.mm.search("ranked", 5); } catch (x) { e = x; } assert.equal(e.code, "KM_RANKED_REQUIRES_ACCOUNT"); g.close();
  const p = await pair("ranked");
  for (let i = 0; i < 6; i++) { const m = i % 2 === 0 ? p.w : p.bl; const mv = ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6"][i]; m.engine.play(mv.slice(0, 2), mv.slice(2)); await waitFor(() => (i % 2 === 0 ? p.bl : p.w).engine.chess.history().length === i + 1); }
  p.bl.engine.resign(); await waitFor(() => p.w.win.document.getElementById("km-res") && /rating/.test(p.w.win.document.getElementById("km-res").textContent), 5000);
  const txt = p.w.win.document.getElementById("km-res").textContent; assert.match(txt, /VICTORY/); assert.match(txt, /\+\d+ rating/);
  await waitFor(() => p.bl.win.document.getElementById("km-res") && /rating/.test(p.bl.win.document.getElementById("km-res").textContent), 4000); assert.match(p.bl.win.document.getElementById("km-res").textContent, /-\d+ rating/);
  p.a.close(); p.b.close();
});
test("social through the client modules: search, request, accept, presence, remove; invites live in the Play area", async () => {
  const a = await client("A"), b = await client("B"); await a.boot(); await b.boot();
  await a.O.accounts.claimName("Alicia"); await b.O.accounts.claimName("Bobby");
  const hits = await a.O.social.search("bob"); assert.equal(hits[0].username, "Bobby");
  await a.O.social.add(hits[0].id); await waitFor(() => b.O.social.incoming.length === 1, 3000);
  assert.ok(b.notes.some((n) => /Alicia sent you a friend request/.test(n)), "realtime notification toast");
  await b.O.social.respond(b.O.social.incoming[0].id, true); await waitFor(() => a.O.social.friends.length === 1, 3000);
  assert.equal(a.O.social.friends[0].presence, "online");
  await a.O.mm.invite(a.O.social.friends[0].id, 5); await waitFor(() => b.O.mm.invites.incoming.length === 1, 3000); assert.ok(b.notes.some((n) => /invited you to play/.test(n)));
  await b.O.mm.respond(b.O.mm.invites.incoming[0].id, true); await waitFor(() => a.O.mm.room && a.O.mm.room.guest_ready, 3000);
  await a.O.mm.setReady(true); await a.O.mm.startRoom(); await waitFor(() => a.O.match.cur && b.O.match.cur && a.engine.inGame && b.engine.inGame, 6000);
  assert.equal(a.O.match.cur.state.mode, "friend"); assert.equal(a.O.match.cur.state.rated, false);
  a.close(); b.close();
});
test("UI: every online pane renders for a signed-in guest and the gates work", async () => {
  const c = await client("ui"); await c.boot(); const KM = c.KM, doc = c.win.document;
  KM.open("online", "play"); await waitFor(() => doc.getElementById("km") && /QUICK MATCH/.test(doc.getElementById("km").textContent), 3000);
  assert.match(doc.getElementById("km").textContent, /RANKED/); assert.match(doc.getElementById("km").textContent, /PRIVATE ROOM/); assert.match(doc.getElementById("km").textContent, /LAN MULTIPLAYER/);
  for (const t of ["friends", "add", "req", "rank", "rewards", "profile"]) { KM.UI.tab = t; KM.UI.render(); await sleep(60); const txt = doc.getElementById("km").textContent; assert.ok(txt.length > 80, t + " rendered"); }
  assert.match(doc.getElementById("km").textContent, /GUEST/); KM.UI.tab = "add"; KM.UI.render(); assert.match(doc.getElementById("km").textContent, /KM-[0-9A-F]{8}/);
  const tabs = [...doc.querySelectorAll("#km .ktb")].map((x) => x.textContent); assert.ok(tabs.some((x) => /RANKING/.test(x)) && tabs.some((x) => /REWARDS/.test(x)));
  KM.UI.mode = "lan"; KM.UI.tab = "play"; KM.UI.render(); assert.match(doc.getElementById("km").textContent, /Match clock|LAN/i, "LAN UI still renders unchanged");
  c.close();
});
test("unconfigured build: online hub explains itself and offers LAN instead of faking anything", async () => {
  const c = await client("cfg"); c.win.KM_CONFIG.supabaseUrl = ""; c.O.configured = false; c.O.status = "unconfigured"; c.KM.open("online", "play"); await sleep(50);
  assert.match(c.win.document.getElementById("km").textContent, /NOT SET UP/); assert.equal(c.KM.providers.online.connected, false); c.close();
});
