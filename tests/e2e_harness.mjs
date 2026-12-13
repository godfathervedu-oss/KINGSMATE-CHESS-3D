/* End-to-end harness: runs the REAL front-end modules (js/online/*, accounts, matchmaking, social, ads, updater, UI) inside jsdom,
   against the REAL SQL migrations on PostgreSQL and the REAL submit-move Edge Function handler.
   Replaced by test doubles (and therefore NOT proven by these tests): the supabase-js library itself, the hosted Realtime/Auth/PostgREST
   services (simulated here: auth = rows in auth.users, PostgREST = direct RPC with the player's role, Realtime = a pump that delivers
   realtime.messages rows to subscribers only if the Realtime RLS policy lets that player SELECT them), the 3D engine (FakeEngine below),
   and a browser (jsdom has no WebGL). */
import { JSDOM } from "jsdom"; import fs from "node:fs"; import path from "node:path"; import { randomUUID, webcrypto } from "node:crypto";
import { Chess } from "chess.js";
import { pool, tx, sql, sleep, handleFn } from "./helpers.mjs";
const SRC = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../src");
const ORDER = ["js/lan/km-multiplayer.js", "js/online/client.js", "js/accounts/accounts.js", "js/ranking/ranks.js", "js/progression/levels.js", "js/online/realtime.js", "js/online/match.js", "js/matchmaking/matchmaking.js", "js/social/social.js", "js/monetization/ads.js", "js/updates/updater.js", "js/online/ui-core.js", "js/online/ui-more.js", "js/online/provider.js", "js/online/spectator.js"];

export const hub = { clients: new Set(), last: 0, async pump() {
  const rows = (await sql("select id,topic,extension,event,payload from realtime.messages where id > $1 order by id", [hub.last]));
  for (const m of rows) { hub.last = m.id;
    for (const c of hub.clients) for (const ch of c.channels) {
      if (ch.topic !== m.topic || !ch.handlers[m.event] || !c.uid) continue;
      const ok = await tx("authenticated", c.uid, async (cl) => { await cl.query("select set_config('realtime.topic',$1,true)", [m.topic]); return (await cl.query("select 1 from realtime.messages where id=$1", [m.id])).rowCount; });
      if (ok) ch.handlers[m.event].forEach((f) => f({ payload: m.payload, event: m.event }));
    } } } };

function fakeSupabase(c) {
  const session = () => (c.uid ? { access_token: c.uid, user: { id: c.uid } } : null);
  return { auth: {
    getSession: async () => ({ data: { session: session() } }),
    signInAnonymously: async () => { const id = randomUUID(); await sql("insert into auth.users(id,is_anonymous) values ($1,true)", [id]); c.uid = id; return { data: { session: session(), user: { id } }, error: null }; },
    onAuthStateChange: () => ({ data: { subscription: {} } }),
    signOut: async () => { c.uid = null; return { error: null }; },
    updateUser: async (o) => { if (o.email) await sql("update auth.users set email=$2 where id=$1", [c.uid, o.email]); return { data: {}, error: null }; },
    signInWithPassword: async () => ({ data: {}, error: { message: "Invalid login credentials" } }) },
    rpc: async (name, args = {}) => { const k = Object.keys(args);
      try { const r = await tx("authenticated", c.uid, (cl) => cl.query(`select public.${name}(${k.map((x, i) => `${x} => $${i + 1}`).join(",")}) as r`, k.map((x) => args[x]))); hub.pump(); return { data: r.rows[0].r, error: null }; }
      catch (e) { return { data: null, error: { message: e.message } }; } },
    realtime: { setAuth: async () => {} },
    channel(topic) { const ch = { topic, handlers: {}, on(type, f, cb) { if (type === "broadcast") (ch.handlers[f.event] = ch.handlers[f.event] || []).push(cb); return ch; }, subscribe(cb) { c.channels.add(ch); setTimeout(() => cb("SUBSCRIBED"), 0); return ch; }, track() {}, presenceState: () => ({}) }; return ch; },
    removeChannel(ch) { c.channels.delete(ch); } };
}

/** one player's browser: a jsdom window with all front-end modules + a fake 3D engine */
export async function client(label, { uid = null, linked = false, build = "testbuild", versionJson = null } = {}) {
  const dom = new JSDOM(`<!doctype html><html><head><meta name="km-version" content="20.0.0"><meta name="km-build" content="${build}"></head><body></body></html>`, { url: "http://localhost/", runScripts: "outside-only", pretendToBeVisual: true });
  const win = dom.window; const c = { label, win, uid, channels: new Set(), notes: [], dom };
  win.fetch = async (url, opts = {}) => {
    if (/version\.json/.test(url)) return { ok: !!versionJson, json: async () => versionJson };
    if (/\/functions\/v1\//.test(url)) { const fn = url.split("/functions/v1/")[1]; const r = await handleFn(fn, opts, c.uid); hub.pump(); return { status: r.status, json: async () => r.body }; }
    return { ok: false, json: async () => ({}) };
  };
  win.KM_CONFIG = { supabaseUrl: "http://fake.local", supabasePublishableKey: "pk_test", siteUrl: "http://localhost/", auth: { google: false } };
  win.supabase = { createClient: () => (c.sb = fakeSupabase(c)) };
  win.TextEncoder = TextEncoder; win.TextDecoder = TextDecoder; if (!win.crypto || !win.crypto.randomUUID) Object.defineProperty(win, "crypto", { value: webcrypto, configurable: true });
  win.WebSocket = class { constructor() { this.readyState = 3; setTimeout(() => this.onerror && this.onerror(new Error("no ws in tests")), 0); } close() {} send() {} };
  win.matchMedia = win.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  win.alert = () => {}; win.confirm = () => true; win.HTMLElement.prototype.scrollIntoView = () => {};
  for (const f of ORDER) { try { win.eval(fs.readFileSync(path.join(SRC, f), "utf8") + "\n//# sourceURL=" + f); } catch (e) { throw new Error(f + ": " + e.message); } }
  c.O = win.KMOnline; c.KM = win.KM; c.O.on("note", (t) => c.notes.push(t)); c.KM.Bus.on("note", (t) => c.notes.push(t));
  c.engine = new FakeEngine(win); hub.clients.add(c);
  c.boot = async () => { await c.O.accounts.boot(); c.uid = c.uid || c.O.accounts.me.profile.id; return c.O.accounts.me; };
  c.close = () => { hub.clients.delete(c); try { c.O.match.teardown(); c.O.mm.reset(); c.O.rt.stop(); c.O.spectator.close(); } catch (e) { /* ignore */ } setTimeout(() => { try { win.close(); } catch (e) { /* ignore */ } }, 1500); };
  return c;
}

/** Minimal stand-in for the real engine behind window.__KMBridge: same message protocol ({t:"start"|"m"|"resign"|"draw"|"dok"|"new"}). */
export class FakeEngine {
  constructor(win) { this.win = win; this.chess = new Chess(); this.over = false; this.inGame = false; this.sent = []; this.ends = []; this.me = null; this.clk = { w: 0, b: 0 };
    const E = this;
    win.__KMBridge = { onEnd: null, attach(a, host, mins) { E.adapter = a; E.mins = mins; a.onmessage = (ev) => E.recv(JSON.parse(ev.data)); }, legacy() {}, inMatch: () => E.inGame && !E.over, me: () => E.me,
      end(msg, w, r) { E.finish(msg, w, r); }, snap: () => ({ pgn: E.chess.pgn(), clk: E.clk, turn: E.chess.turn(), over: E.over, me: E.me, mins: E.mins, inGame: E.inGame }), notice() {}, menu() { E.inGame = false; E.menuShown = true; } }; }
  recv(m) {
    if (m.t === "start") { this.chess = new Chess(); if (m.pgn) this.chess.loadPgn(m.pgn); this.me = m.c; this.clk = m.clk || this.clk; this.over = false; this.inGame = true; this.starts = (this.starts || 0) + 1; }
    else if (m.t === "m") { if (!this.over && m.n === this.chess.history().length + 1 && this.chess.turn() !== this.me) { try { this.chess.move({ from: m.f, to: m.to, promotion: m.p || "q" }); this.clk = m.k || this.clk; this.afterMove(); } catch (e) { this.bad = (this.bad || 0) + 1; } } }
    else if (m.t === "resign") this.finish("opponent resigned", this.me, "res");
    else if (m.t === "draw") { this.drawOffered = true; if (this.autoAcceptDraw) { this.adapter.send(JSON.stringify({ t: "dok" })); this.finish("Draw agreed", null, "draw"); } }
    else if (m.t === "dok") this.finish("Draw agreed", null, "draw");
  }
  afterMove() { const c = this.chess; if (c.isCheckmate()) this.finish("checkmate", c.turn() === "w" ? "b" : "w", "mate"); else if (c.isDraw()) this.finish("draw", null, "draw"); }
  finish(msg, win, reason) { if (this.over) return; this.over = true; this.ends.push([msg, win, reason]); this.win.__KMBridge.onEnd && this.win.__KMBridge.onEnd(msg, win, reason); }
  /** the human moves a piece (engine validates locally, then tells the "network") */
  play(from, to, promo) { const c = this.chess; if (this.over || c.turn() !== this.me) throw new Error("not my turn in engine"); const mv = c.move({ from, to, promotion: promo || "q" });
    this.adapter.send(JSON.stringify({ t: "m", n: c.history().length, f: from, to, p: mv.promotion, k: this.clk })); this.afterMove(); }
  /** bypass local legality (a tampered client): send anything */
  cheat(from, to, n) { this.adapter.send(JSON.stringify({ t: "m", n: n ?? this.chess.history().length + 1, f: from, to, k: this.clk })); }
  resign() { this.adapter.send(JSON.stringify({ t: "resign" })); this.finish("you resigned", this.me === "w" ? "b" : "w", "res"); }
  pgn() { return this.chess.pgn(); }
}
export const waitFor = async (fn, ms = 4000, step = 25) => { const t = Date.now(); for (;;) { const v = await fn(); if (v) return v; if (Date.now() - t > ms) throw new Error("waitFor timed out: " + fn.toString().slice(0, 120)); await sleep(step); } };
