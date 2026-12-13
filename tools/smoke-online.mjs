#!/usr/bin/env node
/* Live smoke test against the hosted Supabase project using the PUBLIC publishable key only (as a browser would).
   Creates two throw-away guest accounts, pairs them through the server-side Quick Match queue, makes a legal move, checks that illegal /
   out-of-turn moves are rejected by submit-move, opens private Realtime channels (and checks another player's channel is refused),
   resigns (a match with < 4 half-moves is cancelled: no rating, no stats) and deletes both test accounts through delete-account. */
import fs from "node:fs";
const cfg = fs.readFileSync(new URL("../src/config/config.js", import.meta.url), "utf8");
const URL_ = process.env.SUPABASE_URL || cfg.match(/supabaseUrl:\s*"([^"]+)"/)[1], KEY = process.env.SUPABASE_PUBLISHABLE_KEY || cfg.match(/supabasePublishableKey:\s*"([^"]+)"/)[1];
let failed = 0; const ok = (c, m, extra = "") => { if (!c) failed++; console.log((c ? "✓ " : "✗ ") + m + (extra && !c ? "  → " + extra : "")); return c; };
const j = async (r) => { const t = await r.text(); try { return JSON.parse(t); } catch { return t; } };
const guest = async () => { const r = await fetch(`${URL_}/auth/v1/signup`, { method: "POST", headers: { apikey: KEY, "content-type": "application/json" }, body: "{}" }); const b = await j(r); return { status: r.status, body: b, token: b.access_token, id: b.user && b.user.id }; };
const rpc = async (u, name, args = {}) => { const r = await fetch(`${URL_}/rest/v1/rpc/${name}`, { method: "POST", headers: { apikey: KEY, authorization: `Bearer ${u.token}`, "content-type": "application/json" }, body: JSON.stringify(args) }); return { status: r.status, body: await j(r) }; };
const fn = async (u, name, body) => { const r = await fetch(`${URL_}/functions/v1/${name}`, { method: "POST", headers: { apikey: KEY, ...(u ? { authorization: `Bearer ${u.token}` } : {}), "content-type": "application/json" }, body: JSON.stringify(body) }); return { status: r.status, body: await j(r) }; };
const code = (r) => (r.body && (r.body.code || (r.body.message && String(r.body.message).match(/KM_[A-Z_]+/)?.[0]))) || "";
const channel = (u, topic) => new Promise((res) => { const ws = new WebSocket(`${URL_.replace("https", "wss")}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`); const done = (v) => { try { ws.close(); } catch {} res(v); }; const t = setTimeout(() => done({ status: "timeout" }), 12000);
  ws.onopen = () => ws.send(JSON.stringify({ topic: "realtime:" + topic, event: "phx_join", payload: { config: { private: true, broadcast: { self: false } }, access_token: u.token }, ref: "1", join_ref: "1" }));
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.event === "phx_reply" && d.ref === "1") { clearTimeout(t); done({ status: d.payload.status, resp: JSON.stringify(d.payload.response).slice(0, 160) }); } };
  ws.onerror = () => { clearTimeout(t); done({ status: "ws-error" }); }; });

const A = await guest(), B = await guest();
if (!ok(A.token && B.token && A.id !== B.id, "two distinct anonymous guest sessions created", JSON.stringify(A.body).slice(0, 200) + JSON.stringify(B.body).slice(0, 200))) process.exit(1);
for (const u of [A, B]) { const r = await rpc(u, "ensure_profile"); ok(r.status === 200, "ensure_profile → profile created", JSON.stringify(r.body).slice(0, 200)); }
const unauth = await fn(null, "submit-move", {}); ok([401, 403].includes(unauth.status), `submit-move rejects calls without a player JWT (HTTP ${unauth.status})`);
const rtA = await channel(A, "user:" + A.id); ok(rtA.status === "ok", "Realtime: own private channel user:<id> joins", JSON.stringify(rtA));
const rtX = await channel(A, "user:" + B.id); ok(rtX.status !== "ok", "Realtime: another player's private channel is refused", JSON.stringify(rtX));
const q1 = await rpc(A, "queue_join", { p_mode: "quick", p_minutes: 5, p_client_version: "20.0.0" }); ok(q1.status === 200 && q1.body.status === "searching", "player A joins Quick Match queue → searching", JSON.stringify(q1.body));
const q1b = await rpc(A, "queue_join", { p_mode: "quick", p_minutes: 5, p_client_version: "20.0.0" }); ok(q1b.status === 200 && q1b.body.status === "searching", "duplicate queue entry by A does not create a second entry/match", JSON.stringify(q1b.body));
const q2 = await rpc(B, "queue_join", { p_mode: "quick", p_minutes: 5, p_client_version: "20.0.0" }); const mid = q2.body && q2.body.match_id; ok(q2.status === 200 && q2.body.status === "matched" && mid, "player B joins → server pairs A and B", JSON.stringify(q2.body));
const p1 = await rpc(A, "queue_poll"); ok(p1.body && p1.body.status === "matched" && p1.body.match_id === mid, "player A's poll returns the same match id", JSON.stringify(p1.body));
const gm = await rpc(A, "get_match", { p_match: mid }); ok(gm.status === 200, "get_match readable by participant", JSON.stringify(gm.body).slice(0, 200));
const mv = (u, ply, from, to) => fn(u, "submit-move", { match_id: mid, expected_ply: ply, from, to, promotion: null });
let w = A, b = B; let m1 = await mv(A, 0, "e2", "e4"); if (!m1.body.ok && /NOT_YOUR_TURN|TURN/.test(code(m1))) { w = B; b = A; m1 = await mv(B, 0, "e2", "e4"); }
ok(m1.status === 200 && m1.body.ok, "white's legal move e2-e4 accepted by submit-move", JSON.stringify(m1.body).slice(0, 200));
const out = await mv(w, 1, "e7", "e5"); ok(!out.body.ok, "same player moving out of turn is rejected", JSON.stringify(out.body).slice(0, 160));
const ill = await mv(b, 1, "e7", "e4"); ok(!ill.body.ok, "illegal move (e7-e4) is rejected", JSON.stringify(ill.body).slice(0, 160));
const stale = await mv(b, 0, "e7", "e5"); ok(!stale.body.ok, "stale ply is rejected", JSON.stringify(stale.body).slice(0, 160));
const m2 = await mv(b, 1, "e7", "e5"); ok(m2.status === 200 && m2.body.ok, "black's legal reply e7-e5 accepted", JSON.stringify(m2.body).slice(0, 200));
const rs = await rpc(w, "resign_match", { p_match: mid }); ok(rs.status === 200, "resign finishes the match (2 half-moves → cancelled, no rating/stats)", JSON.stringify(rs.body).slice(0, 200));
const st = await rpc(b, "get_match", { p_match: mid }); console.log("  final match state:", JSON.stringify(st.body).slice(0, 220));
for (const f of ["svc_sweep", "finalize_match"]) { const r = await rpc(A, f, f === "svc_sweep" ? {} : { p_match: mid, p_result: "1-0", p_reason: "x" }); ok(r.status >= 400, `player cannot call server-only ${f} (HTTP ${r.status})`); }
for (const u of [A, B]) { const d = await fn(u, "delete-account", { confirm: "DELETE" }); ok(d.status === 200, "delete-account removes the test guest", JSON.stringify(d.body).slice(0, 200)); }
console.log(failed ? `\n${failed} smoke check(s) FAILED` : "\nsmoke test passed"); process.exit(failed ? 1 : 0);
