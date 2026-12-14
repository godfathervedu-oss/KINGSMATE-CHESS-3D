/* KMOnline.match — connects the existing 3D engine (via window.__KMBridge) to a SERVER-AUTHORITATIVE online match.
   The engine keeps doing rendering, input, animation and local legality; the server independently validates every move.
   This controller translates between the engine's message protocol ({t:"start"|"m"|"resign"|"draw"|"dok"|"new"}) and the
   server API, resyncs from server state whenever the two disagree, and owns the heartbeat / reconnection / result flow. */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const KM = () => window.KM, B = () => window.__KMBridge, now = () => Date.now();
  const HB_MS = 5000, WINDOW_S = 30;
  const M = O.match = { cur: null };
  const log = (...a) => { if (O.cfg.debug) console.log("[match]", ...a); };

  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = (id, css, html) => { let e = document.getElementById(id); if (!e) { e = document.createElement("div"); e.id = id; e.style.cssText = css; document.body.appendChild(e); } if (html !== undefined) e.innerHTML = html; return e; };
  const banner = (txt) => { const e = el("km-net", "position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);z-index:100000;padding:8px 16px;border-radius:999px;background:rgba(20,12,4,.92);border:1px solid #c9a24a;color:#f3d98a;font:600 14px system-ui,sans-serif;pointer-events:none;box-shadow:0 4px 18px #000a;display:none"); e.style.display = txt ? "block" : "none"; if (txt) e.textContent = txt; };

  /* ------------------------------------------------------------------ engine <-> server translation (pure, unit-tested) */
  const T = M._t = {
    startMsg: (s) => ({ t: "start", c: s.you, mins: s.minutes, pgn: s.pgn || "", clk: { w: s.w_ms, b: s.b_ms } }),
    toServerMove: (m, id) => ({ match_id: id, expected_ply: m.n - 1, from: m.f, to: m.to, promotion: m.p || null }),
    fromServerMove: (ev) => ({ t: "m", n: ev.ply, f: ev.from, to: ev.to, p: ev.promo || undefined, k: { w: ev.w_ms, b: ev.b_ms } }),
    winnerOf: (r) => (r === "1-0" ? "w" : r === "0-1" ? "b" : null)
  };

  /* ------------------------------------------------------------------ lifecycle */
  M.start = async (matchId, opts = {}) => {
    if (M.cur && M.cur.id === matchId) return M.rejoin();
    if (M.cur) M.teardown();
    const c = M.cur = { id: matchId, state: null, you: null, ply: 0, buf: [], ready: false, sub: null, hb: null, over: false, attached: false, oppGone: null, drawAccepted: false,
      offline: false, claiming: false, rematch: { sent: false, got: false }, finals: 0 };
    try {
      c.sub = await O.subscribe("match:" + matchId, {
        move: (p) => M.onMove(p), ended: (p) => M.onEnded(p), draw_offer: (p) => M.onDrawOffer(p), draw_declined: () => M.onDrawDeclined(),
        rematch_offer: (p) => { if (p && p.from !== O.accounts.me.profile.id) M.onRematchOffer(); }, rematch_declined: () => { c.rematch.sent = false; O.emit("match:rematch", "declined"); },
        rematch_accepted: (p) => { if (p && p.new_match_id) M.onRematchAccepted(p.new_match_id); }
      }, { presence: { key: O.accounts.me.profile.id, track: { at: now() }, onSync: (st) => M.onPresence(st) }, onStatus: (s) => M.onChannelStatus(s) });
      const st = await O.rpc("get_match", { p_match: matchId });
      c.state = st; c.you = st.you; c.ply = st.ply; O.noteServerTime(st.server_ms);
      if (st.status !== "active") { M.finish(st); return c; }
      M.attach(st); c.ready = true;
      c.buf.sort((a, b) => a.ply - b.ply).forEach((ev) => M.onMove(ev)); c.buf = [];
      M.heartbeat(); c.hb = setInterval(M.heartbeat, HB_MS);
      O.emit("match:start", st);
      return c;
    } catch (e) { M.teardown(); throw O.parse(e); }
  };

  M.attach = (st) => {
    const br = B(), c = M.cur; if (!br) { O.emit("note", "Engine bridge missing — cannot start the match"); return; }
    if (KM() && KM().UI) KM().UI.hide();
    const a = { readyState: "open", onopen: null, onmessage: null, onclose: null, send: (d) => M.onEngineSend(d), close: () => M.onViewClosed() };
    c.adapter = a; c.attached = true;
    if (!br.__kmOnlineWrapped) { const prev = br.onEnd; br.onEnd = (m, w, r) => { try { prev && prev(m, w, r); } catch (e) { /* LAN hook */ } M.onEngineEnd(m, w, r); }; br.__kmOnlineWrapped = true; }
    br.attach(a, false, st.minutes);                       // "guest" side: waits for our {t:"start"}; the server decides colours
    a.onopen && a.onopen();
    M.feed(T.startMsg(st));
  };
  M.feed = (m) => { const a = M.cur && M.cur.adapter; if (a && a.onmessage) a.onmessage({ data: JSON.stringify(m) }); };

  M.rejoin = async () => {
    const c = M.cur; if (!c) return;
    const st = await O.rpc("get_match", { p_match: c.id }); c.state = st; c.ply = st.ply; O.noteServerTime(st.server_ms);
    if (st.status !== "active") return M.finish(st);
    M.attach(st);
  };
  M.resync = async (why) => {
    const c = M.cur; if (!c || c.over) return;
    banner("Resyncing…"); log("resync", why);
    try { const st = await O.rpc("get_match", { p_match: c.id }); c.state = st; c.ply = st.ply; O.noteServerTime(st.server_ms); banner(null);
      if (st.status !== "active") return M.finish(st);
      if (c.attached && B()) M.feed(T.startMsg(st)); } catch (e) { banner("Connection problem — retrying…"); setTimeout(() => M.resync(why), 2000); }
  };

  /* ------------------------------------------------------------------ engine -> server */
  M.onEngineSend = (d) => {
    const c = M.cur; if (!c || c.over) return; let m; try { m = JSON.parse(d); } catch (e) { return; }
    if (m.t === "m") return M.submit(m);
    if (m.t === "resign") return void O.rpc("resign_match", { p_match: c.id }).catch((e) => O.emit("note", O.friendly(e)));
    if (m.t === "draw") return void O.rpc("draw_offer", { p_match: c.id }).then(() => O.emit("note", "Draw offered")).catch((e) => O.emit("note", O.friendly(e)));
    if (m.t === "dok") { c.drawAccepted = true; return void O.rpc("draw_respond", { p_match: c.id, p_accept: true }).catch(() => M.resync("dok")); }
    if (m.t === "new") return void M.requestRematch();
    if (m.t === "nok") return;
  };

  M.submit = async (m, attempt = 0) => {
    const c = M.cur; c.ply = Math.max(c.ply, m.n);          // optimistic: the engine already played it
    let r;
    try { r = await O.fn("submit-move", T.toServerMove(m, c.id)); }
    catch (e) { if (attempt < 3) return setTimeout(() => M.submit(m, attempt + 1), 600 * (attempt + 1)); M.setOffline(true); return M.recover(); }
    if (r.ok === true) { M.setOffline(false); if (r.w_ms != null) O.emit("match:clock", r); return; }
    if (r.code === "KM_TIMEOUT" || r.code === "KM_MATCH_OVER") return M.resync(r.code);
    if (r.code === "KM_AUTH") { O.emit("note", "Session expired — please sign in again"); return; }
    O.emit("note", O.parse({ message: r.code }).message);
    c.ply = c.state ? c.state.ply : c.ply; return M.resync(r.code);       // rejected → the SERVER state wins
  };

  /* ------------------------------------------------------------------ server -> engine */
  M.onMove = (ev) => {
    const c = M.cur; if (!c || c.over) return;
    if (!c.ready) return void c.buf.push(ev);
    if (ev.by === c.you || ev.ply <= c.ply) return;                       // our own echo / duplicate
    if (ev.ply > c.ply + 1) return void M.resync("gap");                  // missed an event
    c.ply = ev.ply; O.noteServerTime(ev.server_ms); M.feed(T.fromServerMove(ev));
    c.oppGone = null; banner(null);
  };
  M.onDrawOffer = (p) => {
    const c = M.cur; if (!c || c.over || p.by === c.you) return;
    c.drawAccepted = false; M.feed({ t: "draw" });                        // engine shows its confirm() synchronously
    if (!c.drawAccepted) O.rpc("draw_respond", { p_match: c.id, p_accept: false }).catch(() => {});
  };
  M.onDrawDeclined = () => O.emit("note", "Draw declined");
  M.onEnded = async () => { const c = M.cur; if (!c || c.over) return; try { const st = await O.rpc("get_match", { p_match: c.id }); M.finish(st); } catch (e) { setTimeout(() => M.onEnded(), 1500); } };

  M.finish = (st) => {
    const c = M.cur; if (!c || c.over) return; c.over = true; c.overAt = Date.now(); c.state = st; clearInterval(c.hb); banner(null);
    const br = B(); const snap = br && br.snap ? br.snap() : null;
    const force = () => { const now = br && br.snap ? br.snap() : null; if (M.cur !== c || !now || !now.inGame || now.over || !c.attached) return;                          // force the engine to show the authoritative result
      const w = T.winnerOf(st.result), me = c.you, nm = (x) => (x === "w" ? "White" : "Black");
      if (st.status === "aborted") br.end("Game aborted", null, "draw");
      else if (st.termination === "timeout") br.end(nm(w) + " wins on time", w, "draw");
      else if (st.termination === "resign") { if (w === me) M.feed({ t: "resign" }); else br.end(nm(w) + " wins — opponent resigned", w, "res"); }
      else if (st.termination === "agreement") M.feed({ t: "dok" });
      else if (st.termination === "abandon") br.end(nm(w) + " wins — opponent disconnected", w, "res");
      else if (w) br.end(nm(w) + " wins", w, "res"); else br.end("Draw", null, "draw");
    }
    // mate/stalemate: let the board play the last move and its scene first; force it only if that never happens
    if (st.termination === "checkmate" || st.termination === "stalemate") setTimeout(force, 6000); else force();
    O.emit("match:end", st);
    setTimeout(() => M.showResult(st), 900);
    O.accounts.reload().catch(() => {});
  };

  M.onEngineEnd = (msg, win, reason) => {
    const c = M.cur; if (!c || c.over) return;
    if (win != null && reason === "draw") {                                // the engine's own clock flagged someone → ask the server
      c.claiming = true; O.rpc("claim_timeout", { p_match: c.id }).then((r) => { c.claiming = false; if (r.ok) M.finish(r.state); else if (r.code === "KM_NOT_EXPIRED") { O.emit("note", "Server clock still running — resyncing"); M.resync("clock"); } else if (r.state) M.finish(r.state); })
        .catch(() => { c.claiming = false; setTimeout(() => M.onEnded(), 1500); });
    } else setTimeout(() => { if (M.cur && !M.cur.over) M.onEnded(); }, 1200);   // mate/stalemate/draw: fetch the authoritative record
  };

  /* ------------------------------------------------------------------ presence, heartbeat, reconnection window */
  M.heartbeat = async () => {
    const c = M.cur; if (!c || c.over) return;
    try {
      const r = await O.rpc("match_heartbeat", { p_match: c.id }); M.setOffline(false); O.noteServerTime(r.server_ms);
      if (r.status !== "active") return M.onEnded();
      if (r.ply > c.ply) M.catchUp();                               // Realtime fallback: the server is ahead of us
      const gone = r.opp_seen_ms_ago;
      if (gone > 8000) { c.oppGone = c.oppGone || now() - gone; const left = Math.max(0, WINDOW_S - Math.floor((now() - c.oppGone) / 1000)); banner(left > 0 ? "Opponent disconnected — they have " + left + "s to return" : "Opponent did not return — claiming the win…");
        if (left <= 0 && !c.claiming) { c.claiming = true; try { const x = await O.rpc("claim_abandon", { p_match: c.id }); if (x.ok) M.finish(x.state); else if (x.state) M.finish(x.state); } catch (e) { /* retry on next beat */ } c.claiming = false; } }
      else { c.oppGone = null; banner(null); }
    } catch (e) { M.setOffline(true); }
  };
  M.catchUp = async () => {
    const c = M.cur; if (!c || c.over || c.catching) return; c.catching = true;
    try { const st = await O.rpc("get_match", { p_match: c.id }); O.noteServerTime(st.server_ms);
      if (st.status !== "active") return M.finish(st);
      st.moves.filter((m) => m.ply > c.ply).forEach((m, i, a) => { c.ply = m.ply; M.feed({ t: "m", n: m.ply, f: m.from, to: m.to, p: m.promo || undefined, k: i === a.length - 1 ? { w: st.w_ms, b: st.b_ms } : undefined }); });
    } catch (e) { /* next heartbeat retries */ } finally { c.catching = false; }
  };
  M.setOffline = (v) => { const c = M.cur; if (!c) return; if (v && !c.offline) { c.offline = true; c.offAt = now(); banner("Connection lost — reconnecting…"); } else if (!v && c.offline) { c.offline = false; banner(null); M.resync("reconnected"); } };
  M.recover = () => { const c = M.cur; if (!c || c.over) return; setTimeout(async () => { try { await O.rpc("match_heartbeat", { p_match: c.id }); M.setOffline(false); } catch (e) { M.recover(); } }, 2500); };
  M.onPresence = (st) => { O.emit("match:presence", st); };
  M.onChannelStatus = (s) => { const c = M.cur; if (!c || c.over) return; if (s === "SUBSCRIBED" && c.ready) M.resync("channel"); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && M.cur && !M.cur.over) { M.heartbeat(); M.resync("visible"); } });
  window.addEventListener("online", () => { if (M.cur && !M.cur.over) M.heartbeat(); });

  /* ------------------------------------------------------------------ leaving the board / teardown / rematch */
  M.onViewClosed = () => { const c = M.cur; if (!c) return; c.attached = false; if (!c.over) O.emit("note", "You left the board — the match is still running. Rejoin from Play."); O.emit("match:view", false); };
  M.teardown = () => { const c = M.cur; if (!c) return; clearInterval(c.hb); try { c.sub && c.sub.unsubscribe(); } catch (e) { /* closed */ } banner(null); M.cur = null; el("km-res", "", "").style.display = "none"; };
  M.leave = () => M.teardown();

  M.requestRematch = async () => { const c = M.cur; if (!c) return; try { const r = await O.rpc("rematch_request", { p_match: c.id }); if (r.status === "accepted") return M.onRematchAccepted(r.match_id); c.rematch.sent = true; O.emit("match:rematch", "sent"); } catch (e) { O.emit("note", O.friendly(e)); } };
  M.onRematchOffer = () => { const c = M.cur; if (!c) return; c.rematch.got = true; O.emit("match:rematch", "offer"); M.showResult(c.state); };
  M.respondRematch = async (ok) => { const c = M.cur; if (!c) return; try { const r = await O.rpc("rematch_respond", { p_match: c.id, p_accept: ok }); if (r.status === "accepted") M.onRematchAccepted(r.match_id); else { c.rematch.got = false; M.showResult(c.state); } } catch (e) { O.emit("note", O.friendly(e)); } };
  M.onRematchAccepted = (id) => { M.teardown(); M.start(id).catch((e) => O.emit("note", O.friendly(e))); };

  /* ------------------------------------------------------------------ result card (rating, XP, rematch) */
  M.showResult = (st) => {
    const c = M.cur; if (!c || !st) return;
    if (!c.sceneDone) {                                                     // never cover the checkmate cutscene
      const br = B(), now = br && br.snap ? br.snap() : null, waited = Date.now() - (c.overAt || 0);
      if ((now && now.inGame && !now.over && c.attached && waited < 8000) || (window.__kmCine && waited < 60000)) {
        clearTimeout(c.resT); c.resT = setTimeout(() => { if (M.cur === c) M.showResult(c.state); }, 250); return; }
      c.sceneDone = true;
    }
    const me = c.you, won = T.winnerOf(st.result) === me, draw = st.result === "1/2-1/2", aborted = st.status === "aborted";
    const title = aborted ? "MATCH ABORTED" : draw ? "DRAW" : won ? "VICTORY" : "DEFEAT";
    const why = { checkmate: "Checkmate", resign: "Resignation", timeout: "On time", stalemate: "Stalemate", insufficient: "Insufficient material", repetition: "Threefold repetition", fifty: "Fifty-move rule", agreement: "Draw agreed", abandon: "Opponent disconnected", aborted: "No result recorded" }[st.termination] || "";
    const delta = me === "w" ? st.w_delta : st.b_delta, xp = me === "w" ? st.w_xp : st.b_xp, newR = me === "w" ? st.w_rating : st.b_rating;
    const note = st.rating_note === "repeat_opponent" ? "Rating unchanged: too many recent games against the same opponent." : (st.mode === "ranked" || st.rated) ? "" : "Casual match — rating unchanged.";
    const opp = me === "w" ? st.black : st.white;
    const rank = O.accounts.me && O.accounts.me.rank;
    const rm = c.rematch; const canRematch = !aborted && (st.status === "finished");
    const btn = (id, t, cls) => '<button data-r="' + id + '" class="kbt ' + (cls || "") + '">' + t + "</button>";
    const e = el("km-res", "position:fixed;inset:0;z-index:100002;display:flex;align-items:center;justify-content:center;background:rgba(5,3,1,.72);backdrop-filter:blur(3px);font-family:system-ui,sans-serif", "");
    e.style.display = "flex";
    e.innerHTML = '<div class="kres"><div class="kres-t ' + (aborted ? "" : draw ? "d" : won ? "w" : "l") + '">' + title + '</div><div class="kres-s">' + why + (opp ? " · vs " + esc(opp.username) : "") + "</div>" +
      (delta != null ? '<div class="kres-r"><b>' + (delta >= 0 ? "+" : "") + Math.round(delta) + '</b> rating' + (newR ? " → " + newR : "") + "</div>" : "") +
      (xp ? '<div class="kres-x">+' + xp + " XP</div>" : "") + (note ? '<div class="kres-n">' + note + "</div>" : "") +
      '<div class="kres-b">' + (canRematch ? (rm.got ? btn("rm-yes", "Accept rematch", "kpri") + btn("rm-no", "Decline") : rm.sent ? '<button class="kbt" disabled>Rematch offered…</button>' : btn("rm", "Rematch", "kpri")) : "") + btn("menu", "Back to menu") + "</div></div>";
    e.onclick = (ev) => { const b = ev.target.closest("button[data-r]"); if (!b) return; const k = b.dataset.r;
      if (k === "rm") M.requestRematch().then(() => M.showResult(M.cur && M.cur.state)); else if (k === "rm-yes") M.respondRematch(true); else if (k === "rm-no") M.respondRematch(false);
      else if (k === "menu") M.backToMenu(); };
  };
  M.backToMenu = async () => {
    const c = M.cur; el("km-res", "", "").style.display = "none";
    try { if (O.ads) await O.ads.maybeInterstitial("between_matches"); } catch (e) { /* ads never block navigation */ }
    if (O.updater && O.updater.leaveResult()) return;                      // a pending update is applied here, never mid-match
    M.teardown(); const br = B(); if (br && br.menu) br.menu(); if (KM()) KM().open("online", "play");
  };
  O.on("match:rematch", () => { if (M.cur && M.cur.over) M.showResult(M.cur.state); });
})();
