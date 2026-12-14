/* KMOnline.updater — version manifest polling, service-worker lifecycle, "update available" prompt, safe apply.
   Rules: never reload during an active match; after the match ends the update is applied when the player leaves the result screen.
   Stale-mix protection: index.html and every asset URL carry the same build id; the service worker serves a build's files only
   from that build's cache, and a new build waits (not skipWaiting) until we explicitly apply it. */
(() => {
  "use strict";
  const O = window.KMOnline || (window.KMOnline = { cfg: window.KM_CONFIG || {}, on() {}, emit() {} });
  const U = O.updater = { current: (document.querySelector('meta[name="km-build"]') || {}).content || "dev", available: null, reg: null, waiting: null };
  const inMatch = () => !!(O.match && O.match.cur && !O.match.cur.over);
  const note = (t) => { try { O.emit && O.emit("note", t); } catch (e) { /* ignore */ } };

  U.check = async () => {
    try {
      const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" }); if (!r.ok) return null;
      const m = await r.json(); U.manifest = m;
      if (m.build && U.current !== "dev" && m.build !== U.current) { U.available = m; if (U.reg) U.reg.update().catch(() => {}); U.announce(); }
      return m;
    } catch (e) { return null; }
  };
  U.announce = () => {
    if (!U.available) return; O.emit("update", U.available);
    if (U.banner) return; const b = U.banner = document.createElement("div");
    b.style.cssText = "position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);z-index:100003;background:#1b1409;border:1px solid #c9a24a;color:#f3d98a;border-radius:12px;padding:10px 14px;font:600 14px system-ui,sans-serif;display:flex;gap:12px;align-items:center;box-shadow:0 6px 24px #000a;max-width:92vw";
    b.innerHTML = '<span>New version ' + (U.available.version || "") + ' available</span><button style="padding:7px 12px;border-radius:8px;border:1px solid #c9a24a;background:#2a1f0e;color:#f3d98a;font:600 13px system-ui">Update</button><button aria-label="Later" style="background:none;border:0;color:#a89060;font-size:18px">×</button>';
    const [ , go, later] = b.children; go.onclick = () => U.apply(); later.onclick = () => { b.remove(); U.banner = null; setTimeout(U.announce, 10 * 60 * 1000); };
    document.body.appendChild(b); U.syncBanner();
  };
  U.syncBanner = () => { if (!U.banner) return; const btn = U.banner.children[1]; btn.disabled = inMatch(); btn.textContent = inMatch() ? "After your match" : "Update"; };
  U.apply = () => {
    if (inMatch()) { note("The update will be applied after your match"); U.pending = true; return false; }
    const w = U.waiting || (U.reg && U.reg.waiting);
    if (w) { navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true }); w.postMessage({ type: "SKIP_WAITING" }); setTimeout(() => location.reload(), 4000); }
    else if (U.reg && navigator.serviceWorker.controller) { note("Downloading the update. Tap Update again in a minute."); U.reg.update().catch(() => {}); return false; }
    else location.reload();
    return true;
  };
  O.on && O.on("match:end", () => { U.syncBanner(); });
  U.leaveResult = () => { if (U.pending || U.available) { U.pending = false; if (!inMatch()) return U.apply(); } return false; };

  U.register = async () => {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol) || U.current === "dev") return;
    try {
      U.reg = await navigator.serviceWorker.register("sw.js", { scope: "./" }); U.reg.update().catch(() => {});
      const track = (w) => { if (!w) return; w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) { U.waiting = w; U.available = U.available || { version: "new" }; U.announce(); } }); };
      if (U.reg.waiting && navigator.serviceWorker.controller) { U.waiting = U.reg.waiting; U.available = U.available || { version: "new" }; U.announce(); }
      U.reg.addEventListener("updatefound", () => track(U.reg.installing));
    } catch (e) { console.warn("service worker unavailable", e); }
  };
  U.start = () => { U.register(); U.check(); const mins = ((O.cfg && O.cfg.updates) || {}).pollMinutes || 5; setInterval(() => { if (!document.hidden) U.check(); U.syncBanner(); }, mins * 60 * 1000); document.addEventListener("visibilitychange", () => { if (!document.hidden) U.check(); }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", U.start); else U.start();
})();
