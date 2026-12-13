/* KMOnline core: Supabase client bootstrap, RPC/Edge-Function wrappers, error mapping, Realtime helpers.
   Loaded after the vendored supabase.umd.js. Nothing here is a fake backend: with no configuration it reports "unconfigured". */
(() => {
  "use strict";
  const cfg = window.KM_CONFIG || {};
  const mk = () => { const m = {}; return { on(e, f) { (m[e] = m[e] || []).push(f); return () => this.off(e, f); }, off(e, f) { m[e] = (m[e] || []).filter((x) => x !== f); },
    emit(e, ...a) { (m[e] || []).slice().forEach((f) => { try { f(...a); } catch (x) { console.error("[KMOnline]", e, x); } }); } }; };
  const E = mk();
  const MSG = {
    KM_AUTH: "You are signed out. Please sign in again.", KM_NO_PROFILE_OR_SUSPENDED: "This account is not active.",
    KM_RATE_LIMITED: "Slow down a little — too many requests.", KM_NETWORK: "No connection to the server.", KM_SERVER_ERROR: "The server had a problem. Try again.",
    KM_NOT_FOUND: "Not found.", KM_SELF: "That is you.", KM_ALREADY_FRIENDS: "You are already friends.", KM_REQUEST_EXISTS: "A request is already pending.",
    KM_FRIEND_LIMIT: "Friend list is full.", KM_TOO_MANY_PENDING: "Too many pending requests.", KM_USERNAME_FORMAT: "3–14 characters: A–Z a–z 0–9 _ # @ -",
    KM_USERNAME_TAKEN: "That name is taken (or looks too much like another name).", KM_USERNAME_RESERVED: "That name is reserved.", KM_USERNAME_COOLDOWN: "You can change your name once every 7 days.",
    KM_ALREADY_IN_MATCH: "You are already in a match.", KM_RANKED_REQUIRES_ACCOUNT: "Ranked play needs a permanent account. Link an e-mail or Google account first — your progress is kept.",
    KM_CLIENT_OUTDATED: "This version is too old for online play. Please update.", KM_BAD_REQUEST: "Invalid request.", KM_ROOM_NOT_FOUND: "No open room with that code.",
    KM_ROOM_FULL: "That room is full.", KM_WAITING_FOR_GUEST: "Waiting for your opponent to join.", KM_NOT_READY: "Both players must be ready.", KM_PLAYER_BUSY: "A player is busy in another match.",
    KM_NOT_FRIENDS: "You can only invite friends.", KM_FRIEND_OFFLINE: "Your friend is offline.", KM_FRIEND_BUSY: "Your friend is in a match.", KM_INVITATION_EXPIRED: "The invitation expired.",
    KM_MATCH_OVER: "The match is over.", KM_NOT_YOUR_TURN: "Not your turn.", KM_ILLEGAL_MOVE: "Illegal move.", KM_STALE: "Out of sync — resyncing.", KM_TIMEOUT: "Time is up.",
    KM_NO_OFFER: "There is no offer to answer.", KM_REMATCH_EXPIRED: "The rematch window has closed.", KM_MATCH_NOT_FINISHED: "The match is not finished.",
    KM_AD_DISABLED: "Rewards are not available right now.", KM_AD_DAILY_CAP: "Daily reward limit reached.", KM_AD_COOLDOWN: "Please wait a little before the next reward.",
    KM_AD_NOT_DURING_MATCH: "Rewards are not available during a match.", KM_AD_SESSION_INVALID: "That reward is no longer valid.", KM_ALREADY_CLAIMED: "Already claimed today.",
    KM_NOT_ENOUGH_TOKENS: "Not enough tokens.", KM_LEVEL_TOO_LOW: "Reach a higher level to unlock this.", KM_ALREADY_OWNED: "You already own this.", KM_NOT_OWNED: "You do not own this.",
    KM_CHALLENGE_INCOMPLETE: "Challenge not completed yet.", KM_IN_MATCH: "Finish your match first."
  };
  class KMError extends Error { constructor(code, msg) { super(msg || MSG[code] || code); this.code = code; } }
  const parse = (e) => {
    if (e instanceof KMError) return e;
    const m = String((e && (e.message || e.error_description || e.msg)) || e || "");
    const k = m.match(/KM_[A-Z_]+/); if (k) return new KMError(k[0]);
    if (/failed to fetch|networkerror|network request failed|load failed/i.test(m)) return new KMError("KM_NETWORK");
    return new KMError("KM_SERVER_ERROR", m || undefined);
  };
  const configured = !!(cfg.supabaseUrl && cfg.supabasePublishableKey);
  const O = { cfg, configured, KMError, parse, MSG, on: E.on, off: E.off, emit: E.emit, sb: null, status: configured ? "idle" : "unconfigured", error: null,
    version: (document.querySelector('meta[name="km-version"]') || {}).content || "20.0.0" };

  O.init = function () {
    if (!configured || O.sb) return !!O.sb;
    if (!window.supabase || !window.supabase.createClient) { O.status = "error"; O.error = "Supabase client library missing"; return false; }
    O.sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "km.auth" },
      realtime: { params: { eventsPerSecond: 10 } } });
    return true;
  };
  O.setStatus = (s, err) => { O.status = s; O.error = err || null; E.emit("status", s, err); };

  /** Postgres function call through PostgREST. Always authenticated as the current player. */
  O.rpc = async (name, args) => {
    if (!O.sb) throw new KMError("KM_NETWORK", "Online is not configured");
    let r; try { r = await O.sb.rpc(name, args || {}); } catch (e) { throw parse(e); }
    if (r.error) throw parse(r.error);
    return r.data;
  };

  /** Edge Function call (used for server-side chess validation). Returns the JSON body even for 4xx so callers can read `code`. */
  O.fn = async (name, body) => {
    const { data } = await O.sb.auth.getSession(); const tok = data && data.session && data.session.access_token;
    if (!tok) throw new KMError("KM_AUTH");
    let res; try { res = await fetch(cfg.supabaseUrl.replace(/\/$/, "") + "/functions/v1/" + name, { method: "POST", headers: { "Content-Type": "application/json", apikey: cfg.supabasePublishableKey, Authorization: "Bearer " + tok }, body: JSON.stringify(body || {}) }); }
    catch (e) { throw new KMError("KM_NETWORK"); }
    let j = null; try { j = await res.json(); } catch (e) { /* non-json */ }
    if (!j) throw new KMError(res.status === 401 ? "KM_AUTH" : "KM_SERVER_ERROR");
    return j;
  };

  /** Subscribe to a PRIVATE Realtime channel. handlers: {event: fn(payload)}. opts.presence = {key, onSync(state)} */
  O.subscribe = async (topic, handlers, opts = {}) => {
    const sb = O.sb; if (!sb) throw new KMError("KM_NETWORK");
    try { await sb.realtime.setAuth(); } catch (e) { /* older clients set auth automatically */ }
    const ch = sb.channel(topic, { config: { private: true, broadcast: { self: false }, presence: opts.presence ? { key: opts.presence.key } : undefined } });
    Object.keys(handlers || {}).forEach((ev) => ch.on("broadcast", { event: ev }, (m) => handlers[ev](m && m.payload !== undefined ? m.payload : m)));
    if (opts.presence) ch.on("presence", { event: "sync" }, () => opts.presence.onSync && opts.presence.onSync(ch.presenceState()));
    await new Promise((res) => {
      let done = false; const fin = (s) => { if (!done) { done = true; res(s); } };
      ch.subscribe((status, err) => {
        if (opts.onStatus) opts.onStatus(status, err);
        if (status === "SUBSCRIBED") { if (opts.presence && opts.presence.track) ch.track(opts.presence.track); fin(status); }
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") fin(status);
      });
      setTimeout(() => fin("TIMEOUT"), 8000);
    });
    return { channel: ch, unsubscribe: () => { try { sb.removeChannel(ch); } catch (e) { /* closed */ } } };
  };

  O.serverOffset = 0;                           // serverNow - clientNow, refined by every authoritative response
  O.noteServerTime = (ms) => { if (ms) O.serverOffset = ms - Date.now(); };
  O.serverNow = () => Date.now() + O.serverOffset;
  O.friendly = (e) => parse(e).message;
  window.KMOnline = O;
})();
