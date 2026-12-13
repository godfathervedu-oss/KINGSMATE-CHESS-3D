/* Replaces the placeholder OnlineProvider of the offline build with the real implementation of its contract
   (authenticate, claimUsername, searchUsername, presence, invite, matchmake, resumeSession, submitMove) on top of Supabase.
   LAN is untouched. If no backend is configured the provider keeps reporting "unconfigured" — it never pretends to work. */
(() => {
  "use strict";
  const O = window.KMOnline, KM = window.KM; if (!O || !KM) return;
  const listeners = {};
  const emit = (e, ...a) => (listeners[e] || []).forEach((f) => { try { f(...a); } catch (x) { console.error(x); } });
  const P = {
    id: "online", label: "Online", scope: "online",
    on(e, f) { (listeners[e] = listeners[e] || []).push(f); },
    get state() { return { ready: "connected", connecting: "connecting", idle: "connecting", error: "error", unconfigured: "unconfigured" }[O.status] || "offline"; },
    get reason() { return O.status === "unconfigured" ? "This build has no online server configured." : O.error || ""; },
    get connected() { return O.status === "ready"; },
    peers: () => [], peer: () => null, setBusy() { /* busy state is derived server-side from the active match */ }, send: () => false,
    connect() { return O.accounts.boot(); }, retry() { O.accounts.booting = null; return O.accounts.boot(); }, reconnect() { /* username changes go through claim_username */ }, disconnect() { O.rt.stop(); },
    authenticate: () => O.accounts.boot(), claimUsername: (n) => O.accounts.claimName(n), searchUsername: (q) => O.social.search(q),
    presence: () => O.rpc("friends_list"), invite: (id, mins) => O.mm.invite(id, mins), matchmake: (mode, mins) => O.mm.search(mode, mins),
    resumeSession: () => O.mm.resume(), submitMove: (b) => O.fn("submit-move", b)
  };
  KM.providers.online = P; O.provider = P;
  O.on("status", () => { emit("state", P.state, P.reason); KM.Bus.emit("ui"); });

  const boot = () => {
    O.updater && (O.updater.current = O.updater.current);
    if (!O.configured) return;
    O.joinFromHash && /^#room=/.test(location.hash || "") ? O.joinFromHash() : null;
    let has = false; try { has = !!localStorage.getItem("km.auth"); } catch (e) { /* storage blocked */ }
    if (has) O.accounts.boot().then(() => O.accounts.startPresence()).catch(() => {});       // returning player: restore session, receive invites, resume match
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
