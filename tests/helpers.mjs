// Test harness: talks to a throw-away local PostgreSQL that has the REAL migrations applied (see tests/run-sql.sh).
import pg from "pg";
import { randomUUID } from "node:crypto";
export const pool = new pg.Pool({ host: process.env.KM_PG_HOST || "127.0.0.1", port: +(process.env.KM_PG_PORT || 5432), user: process.env.KM_PG_USER || "postgres", password: process.env.KM_PG_PASSWORD || "postgres", database: process.env.KM_TEST_DB || "km_test", max: 4 });

/** run fn inside one transaction with the given Postgres role and JWT subject, like PostgREST does */
export async function tx(role, uid, fn) {
  const c = await pool.connect();
  try {
    await c.query("begin");
    await c.query(`set local role ${role}`);
    if (uid) await c.query("select set_config('request.jwt.claim.sub',$1,true), set_config('request.jwt.claim.role',$2,true)", [uid, role]);
    const r = await fn(c);
    await c.query("commit");
    return r;
  } catch (e) { try { await c.query("rollback"); } catch {} throw e; } finally { c.release(); }
}
const ph = (a) => a.map((_, i) => "$" + (i + 1)).join(",");
export const rpc = (uid, name, ...args) => tx("authenticated", uid, (c) => c.query(`select public.${name}(${ph(args)}) as r`, args).then((r) => r.rows[0].r));
export const svc = (name, ...args) => tx("service_role", null, (c) => c.query(`select public.${name}(${ph(args)}) as r`, args).then((r) => r.rows[0].r));
export const sql = (q, args = []) => pool.query(q, args).then((r) => r.rows);          // superuser, for setup / time travel / assertions
export const code = async (p) => { try { await p; return null; } catch (e) { const m = String(e.message).match(/KM_[A-Z_]+/); return m ? m[0] : e.message; } };

export async function reset() {
  await sql("truncate public.profiles, auth.users, realtime.messages restart identity cascade");
  await sql("update public.ad_config set mode='off', provider='test', allow_test_rewards=false, rewarded_enabled=false, interstitial_enabled=false, banner_enabled=false where id=1");
}
/** create an auth user + profile; linked=true simulates a permanent (non-anonymous) account */
export async function mkUser(name, { linked = false } = {}) {
  const id = randomUUID();
  await sql("insert into auth.users(id,email,is_anonymous) values ($1,$2,$3)", [id, linked ? name + "@example.test" : null, !linked]);
  await rpc(id, "ensure_profile", name, null);
  return id;
}
export const bump = (uid, n) => sql("update public.ratings set rating=$2 where user_id=$1", [uid, n]);
export const place = (uid) => sql("update public.ratings set games_rated=10 where user_id=$1", [uid]);

// ---- chess helpers: drive the real Edge Function handler against the real database
globalThis.Deno ??= { env: { get: () => undefined } };
const { handle } = await import("../supabase/functions/submit-move/handler.ts");
const deps = {
  getUserId: async (t) => t,                                        // the test "JWT" is simply the user id
  loadMatch: async (id) => (await sql("select id,white_id,black_id,status,ply,turn from public.matches where id=$1", [id]))[0] ?? null,
  loadHistory: async (id) => (await sql("select san from public.match_moves where match_id=$1 order by ply", [id])).map((r) => r.san),
  rateLimit: async (u, a, m, w) => { await svc("svc_rate_limit", u, a, m, w); },
  applyMove: async (a) => svc("svc_apply_move", a.user, a.match, a.expectedPly, a.san, a.from, a.to, a.promo, a.fen, a.outcome),
};
export async function move(uid, matchId, from, to, promotion = null, expectedPly = null) {
  if (expectedPly === null) expectedPly = (await sql("select ply from public.matches where id=$1", [matchId]))[0].ply;
  const res = await handle(new Request("http://x/submit-move", { method: "POST", headers: { authorization: "Bearer " + uid, "content-type": "application/json" },
    body: JSON.stringify({ match_id: matchId, from, to, promotion, expected_ply: expectedPly }) }), deps);
  return { status: res.status, ...(await res.json()) };
}
/** play a list of "e2e4" style moves, alternating from white */
export async function play(white, black, matchId, list) {
  let out;
  for (let i = 0; i < list.length; i++) {
    const m = list[i]; out = await move(i % 2 === 0 ? white : black, matchId, m.slice(0, 2), m.slice(2, 4), m[4] ?? null);
    if (out.ok !== true) throw new Error(`move ${i + 1} ${m} rejected: ${JSON.stringify(out)}`);
  }
  return out;
}
/** start an unrated friendly match through the real room flow */
export async function startRoom(host, guest, minutes = 10) {
  const r = await rpc(host, "create_room", minutes, "w");
  await rpc(guest, "join_room", r.code);
  await rpc(host, "room_set_ready", r.id, true); await rpc(guest, "room_set_ready", r.id, true);
  return (await rpc(host, "room_start", r.id)).match_id;
}
export const state = (uid, id) => rpc(uid, "get_match", id);

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** invoke an Edge Function handler the way the platform would (the test "JWT" is the user id) */
export async function handleFn(name, opts, uid) {
  if (name !== "submit-move") return { status: 404, body: { ok: false, code: "KM_NOT_FOUND" } };
  const res = await handle(new Request("http://x/submit-move", { method: "POST", headers: { authorization: "Bearer " + uid, "content-type": "application/json" }, body: opts.body }), deps);
  return { status: res.status, body: await res.json() };
}
