/* Online hub UI (part 1): registration into the existing KM shell, helpers, PLAY / FRIENDS / ADD / REQUESTS panes. */
(() => {
  "use strict";
  const O = window.KMOnline, KM = window.KM; if (!O || !KM || !KM.ext) return;
  const { h, ico, store } = KM.x, Bus = KM.Bus, UIs = KM.UI;
  const U = O.ui = { mins: store.get("onmins", 10), MINS: [1, 3, 5, 10, 15, 30], lb: { cat: "rating", page: 0, rows: null, me: null, busy: false }, hist: { rows: [], more: true, busy: false },
    cos: null, daily: null, ach: null, profileCache: {}, search: { q: "", rows: null, busy: false, err: "" }, auth: { step: "menu", email: "", msg: "", err: "", busy: false } };
  const GLYPH = { pawn: "♟", knight: "♞", bishop: "♝", rook: "♜", queen: "♛", king: "♚" };
  const FRAME_COLOR = { frame_bronze: "#b0793a", frame_silver: "#c9d2dc", frame_gold: "#f3d98a", frame_ruby: "#e0405a", frame_sapphire: "#4a8dff", frame_royal: "#b07cff" };
  const TITLES = { title_rookie: "Rookie", title_tactician: "Tactician", title_strategist: "Strategist", title_endgame: "Endgame Specialist", title_royal: "Royal Court" };
  U.GLYPH = GLYPH; U.TITLES = TITLES;
  const rerender = () => Bus.emit("ui");
  U.rerender = rerender;
  const err = (e) => Bus.emit("note", O.friendly(e));
  U.err = err;
  const safe = (fn) => async (...a) => { try { return await fn(...a); } catch (e) { err(e); if (e && e.code === "KM_RANKED_REQUIRES_ACCOUNT") U.open("auth"); } finally { rerender(); } };
  U.safe = safe;
  U.open = (x, extra) => { UIs.modal = Object.assign({ k: "ext", x }, extra || {}); UIs.render(); };
  U.close = () => { UIs.modal = null; UIs.render(); };
  U.setMins = (m) => { U.mins = m; store.set("onmins", m); rerender(); };
  const me = () => (O.accounts && O.accounts.me) || null;
  const ready = () => O.status === "ready" && !!me();
  U.ready = ready;

  /* ------------------------------------------------------------------ shared widgets */
  U.avatar = (p, big) => {
    const fr = p.frame && FRAME_COLOR[p.frame] || (p.frame ? "#b0793a" : null);
    return h("div", { class: "kav" + (big ? " lg" : "") + (fr ? " fr" : "") + (p.frame === "frame_royal" ? " glow" : ""), style: "--h:" + (p.hue || 40) + (fr ? ";--fr:" + fr : "") }, GLYPH[p.icon] || "♟");
  };
  U.rankBadge = (rank, size) => { const s = document.createElement("span"); s.innerHTML = window.KMRanks.badge(rank, size || 30); return s.firstChild; };
  U.sub = (p) => ["Lv " + (p.level || 1), p.rank ? p.rank.label : "", p.title && TITLES[p.title] || ""].filter(Boolean).join(" · ");
  U.presence = (pr) => ({ online: ["online"], in_match: ["busy"], offline: ["offline"] }[pr] || ["unknown"])[0];
  U.prow = (ui, p, o = {}) => h("div", { class: "rw" + (o.hot ? " hot" : "") + (o.me ? " me" : "") }, o.lead || null, U.avatar(p),
    h("div", { class: "n" }, h("b", {}, h("span", {}, p.username), o.tag ? h("span", { class: "ktag" }, o.tag) : null), o.st || h("div", { class: "st" }, U.sub(p))), U.rankBadge(p.rank, 28), o.val || null, o.acts || null);
  U.copy = async (t) => { try { await navigator.clipboard.writeText(t); Bus.emit("note", "Copied"); } catch (e) { Bus.emit("note", t); } };
  U.fmtDur = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  U.link = (code) => (O.cfg.siteUrl || location.origin + location.pathname) + "#room=" + code;
  U.share = async (title, text, url) => { if (navigator.share) { try { await navigator.share({ title, text, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } } U.copy(url); };

  /* ------------------------------------------------------------------ registration */
  const TABS = [["play", "PLAY", "play"], ["friends", "FRIENDS", "friends"], ["add", "ADD FRIENDS", "add"], ["req", "REQUESTS", "req"], ["rank", "RANKING", "globe"], ["rewards", "REWARDS", "link"], ["profile", "PROFILE", "edit"]];
  KM.ext.online = {
    meta: () => ({ t: "MULTIPLAYER", i: "globe", s: "Online" }),
    tabs() { const s = O.social, nIn = ready() ? (O.mm.invites.incoming.length) : 0, nReq = ready() ? s.incoming.length : 0, ach = me() && me().pending ? me().pending.achievements_unseen : 0;
      return TABS.map(([k, t, i]) => [k, t, i, k === "play" ? nIn : k === "req" ? nReq : k === "profile" ? ach : 0]); },
    pill() { const s = O.status, m = { ready: ["kon", "Online"], connecting: ["busy", "Connecting"], idle: ["busy", "Connecting"], error: ["off", "Error"], unconfigured: ["off", "Not set up"] }[s] || ["off", s]; return { dot: m[0], label: O.rt && O.rt.connected && s === "ready" ? "Online · live" : m[1] }; },
    me() { const m = me(); return m ? { id: m.profile.id, name: m.profile.username, label: m.profile.kind === "guest" ? "GUEST · TAP TO EDIT" : "MY PROFILE", hue: m.profile.hue } : { id: "x", name: "Player", label: "SIGN IN" }; },
    onShow() { O.accounts.boot().then(() => { O.accounts.startPresence(); O.mm.refreshInvites(); }).catch(() => {}); },
    pane(tab, ui) { const g = U.gate(ui); if (g) return g; return (U.panes[tab] || U.panes.play)(ui); },
    sheet(m, ui, k) { return U.sheet(m, ui, k); }
  };

  /* shown instead of a pane while the backend is not usable */
  U.gate = (ui) => {
    if (!O.configured) return [ui.empty("globe", "ONLINE IS NOT SET UP IN THIS BUILD", "This copy of King's Mate has no server configured, so there is no account, global friend search or online matchmaking. LAN play on the same Wi‑Fi still works.", ui.btn("Open LAN multiplayer", { a: { class: "kbt kpri" }, f: () => KM.open("lan", "play") })),
      h("p", { class: "note", style: "text-align:center" }, "Site owner: copy config/config.example.js to config/config.js and add your Supabase URL and publishable key (see docs/SETUP.md).")];
    if (O.status === "error") return [ui.empty("globe", "CAN'T REACH THE SERVER", O.error || "Check your connection.", ui.btn("Try again", { a: { class: "kbt kpri" }, f: () => { O.accounts.booting = null; O.setStatus("idle"); KM.ext.online.onShow(); rerender(); } }))];
    if (O.accounts.signedOutByUser) return [ui.empty("friends", "YOU ARE SIGNED OUT", "Continue as a new guest, or sign in to an existing account.", h("div", { class: "krow", style: "justify-content:center" }, ui.btn("Play as guest", { a: { class: "kbt kpri" }, f: safe(async () => { O.accounts.signedOutByUser = false; await O.accounts.continueAsGuest(); O.accounts.startPresence(); }) }), ui.btn("Sign in", { f: () => U.open("auth", { mode: "signin" }) })))];
    if (!ready()) return [h("div", { class: "em" }, h("div", { class: "sp2" }), h("h3", {}, "CONNECTING…"))];
    return null;
  };

  U.panes = {};
  /* ------------------------------------------------------------------ PLAY */
  U.panes.play = (ui) => {
    const o = [], m = me(), mm = O.mm, st = m.stats || {};
    if (O.match.cur && !O.match.cur.over && !O.match.cur.attached) o.push(h("div", { class: "kcard", style: "border-left-color:#4ade80" }, h("h4", {}, "MATCH IN PROGRESS"), h("p", {}, "Your clock is running. Return to the board."), ui.btn("Rejoin match", { a: { class: "kbt kpri" }, f: safe(() => O.match.rejoin().then(() => UIs.hide())) })));
    else if (m.active_match && !O.match.cur) o.push(h("div", { class: "kcard", style: "border-left-color:#4ade80" }, h("h4", {}, "UNFINISHED MATCH"), ui.btn("Rejoin match", { a: { class: "kbt kpri" }, f: safe(() => O.mm.resume()) })));
    mm.invites.incoming.forEach((v) => o.push(h("div", { class: "rw hot" }, U.avatar(v.from), h("div", { class: "n" }, h("b", {}, h("span", {}, v.from.username), h("span", { class: "ktag" }, "INVITE")), h("div", { class: "st" }, "Wants to play · " + v.minutes + " min · " + Math.max(0, v.expires_in_s - Math.floor((Date.now() - v.at) / 1000)) + "s")),
      ui.btn("Accept", { a: { class: "kbt kpri" }, f: safe(() => mm.respond(v.id, true)) }), ui.btn("Decline", { f: safe(() => mm.respond(v.id, false)) }))));
    o.push(ui.sh("Match clock"), h("div", { class: "chips" }, U.MINS.map((x) => ui.btn(x + " min", { a: { class: "kbt" + (U.mins === x ? " kon" : "") }, f: () => U.setMins(x) }))));
    const rk = m.rank;
    o.push(ui.sh("Play online"), h("div", { class: "kgrid" },
      h("div", { class: "kcard" }, h("h4", {}, ico("play", 18), "QUICK MATCH"), h("p", {}, "Find a random opponent. Casual — no rating change."), ui.btn("Find opponent", { a: { class: "kbt kpri" }, f: safe(() => mm.search("quick", U.mins)) })),
      h("div", { class: "kcard" }, h("h4", {}, U.rankBadge(rk, 22), "RANKED"), h("p", {}, m.profile.kind === "guest" ? "Needs a permanent account (your guest progress is kept)." : (rk.provisional ? rk.label + " · " : "") + rk.label + " · rating " + m.rating),
        ui.btn(m.profile.kind === "guest" ? "Link account" : "Play ranked", { a: { class: "kbt kpri" }, f: m.profile.kind === "guest" ? () => U.open("auth", { mode: "link" }) : safe(() => mm.search("ranked", U.mins)) })),
      h("div", { class: "kcard" }, h("h4", {}, ico("link", 18), "PRIVATE ROOM"), h("p", {}, "Play a friend with a room code or link. Never rated."), h("div", { class: "krow" }, ui.btn("Create", { a: { class: "kbt kpri" }, f: safe(() => mm.createRoom(U.mins, "r")) }), ui.btn("Join code", { f: () => U.open("joincode") }))),
      h("div", { class: "kcard" }, h("h4", {}, ico("lan", 18), "LAN MULTIPLAYER"), h("p", {}, "Same Wi‑Fi, no internet needed."), ui.btn("Open LAN", { f: () => KM.open("lan", "play") }))));
    const fr = O.social.friends;
    o.push(ui.sh("Invite a friend", fr.length));
    if (!fr.length) o.push(h("p", { class: "note", style: "text-align:center" }, "Add friends in the ADD FRIENDS tab, then invite them here."));
    fr.slice().sort((a, b) => ({ online: 0, in_match: 1, offline: 2 }[a.presence] - { online: 0, in_match: 1, offline: 2 }[b.presence])).forEach((f) => {
      const can = f.presence === "online";
      o.push(U.prow(ui, f, { st: ui.st(U.presence(f.presence)), acts: ui.btn(can ? "Invite" : f.presence === "in_match" ? "In a match" : "Offline", { a: { class: "kbt" + (can ? " kpri" : "") }, d: !can, f: safe(() => mm.invite(f.id, U.mins)) }) })); });
    const out = mm.invites.outgoing;
    if (out.length) o.push(ui.sh("Waiting for"), ...out.map((v) => U.prow(ui, v.to, { st: h("div", { class: "st" }, "Invitation sent · " + v.minutes + " min"), acts: ui.btn("Cancel", { f: safe(() => mm.cancelInvite(v.id)) }) })));
    o.push(ui.sh("Watch live games"), ui.btn("Refresh", { f: safe(() => mm.refreshLive()) }));
    if (!mm.live.length) o.push(h("p", { class: "note", style: "text-align:center" }, "No public games are being played right now."));
    mm.live.forEach((g) => o.push(h("div", { class: "rw" }, U.avatar(g.white), h("div", { class: "n" }, h("b", {}, h("span", {}, g.white.username + " vs " + g.black.username)), h("div", { class: "st" }, (g.mode === "ranked" ? "Ranked" : "Casual") + " · " + g.minutes + " min · move " + Math.ceil(g.ply / 2))), ui.btn("Watch", { f: safe(() => O.spectator.open(g.id)) }))));
    if (O.ads) { const box = h("div", { style: "margin:14px auto;max-width:728px;min-height:0" }); o.push(box); setTimeout(() => O.ads.banner(box), 0); }
    if (!mm.live.length && !U._liveAsked) { U._liveAsked = true; mm.refreshLive(); }
    return o;
  };

  /* ------------------------------------------------------------------ FRIENDS (friendship management only) */
  U.panes.friends = (ui) => {
    const o = [], S = O.social, fr = S.friends.slice().sort((a, b) => ({ online: 0, in_match: 1, offline: 2 }[a.presence] - { online: 0, in_match: 1, offline: 2 }[b.presence]) || a.username.localeCompare(b.username));
    const q = (U.friendQ || "").toLowerCase();
    o.push(h("div", { class: "krow", style: "margin-top:6px" }, h("input", { placeholder: "Search your friends", value: U.friendQ || "", "data-f": "fq", autocapitalize: "off", oninput: (e) => { U.friendQ = e.target.value; } }), ui.btn("Search", { f: rerender })));
    const list = fr.filter((f) => !q || f.username.toLowerCase().includes(q));
    o.push(ui.sh("Friends", list.length));
    if (!list.length) o.push(ui.empty("friends", fr.length ? "NO MATCHES" : "NO FRIENDS YET", fr.length ? "" : "Use ADD FRIENDS to search by username or player ID."));
    list.forEach((f) => o.push(U.prow(ui, f, { st: ui.st(U.presence(f.presence)), acts: h("div", { class: "krow" }, ui.btn("Profile", { f: () => U.open("player", { id: f.id }) }), ui.btn("Remove", { a: { class: "kbt dng" }, f: () => U.open("remove", { p: f }) })) })));
    return o;
  };

  /* ------------------------------------------------------------------ ADD FRIENDS */
  U.panes.add = (ui) => {
    const o = [], m = me(), s = U.search;
    o.push(h("div", { class: "kcard" }, h("h4", {}, "YOUR PLAYER ID"), h("div", { class: "code", style: "font-size:20px;letter-spacing:.12em" }, m.profile.code), h("p", {}, "Friends can find you by username (" + m.profile.username + ") or this ID."), h("div", { class: "krow" }, ui.btn("Copy ID", { f: () => U.copy(m.profile.code) }), ui.btn("Share", { f: () => U.share("King's Mate", "Add me on King's Mate — player ID " + m.profile.code, location.origin + location.pathname) }))));
    const inp = h("input", { placeholder: "Username or player ID (KM-…)", value: s.q, "data-f": "sq", maxlength: 24, autocapitalize: "off", spellcheck: "false" });
    const go = safe(async () => { s.q = inp.value.trim(); if (s.q.length < 2) { s.err = "Type at least 2 characters"; return; } s.err = ""; s.busy = true; rerender(); s.rows = await O.social.search(s.q); s.busy = false; });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    o.push(ui.sh("Search players worldwide"), h("div", { class: "krow" }, inp, ui.btn("Search", { a: { class: "kbt kpri" }, f: go })), h("div", { class: "err" }, s.err));
    if (s.busy) o.push(h("div", { class: "em" }, h("div", { class: "sp2" })));
    else if (s.rows && !s.rows.length) o.push(ui.empty("search", "NO PLAYER FOUND", "Check the spelling, or ask your friend for their player ID."));
    (s.rows || []).forEach((p) => {
      const rel = p.relation;
      const act = rel === "friend" ? h("span", { class: "ktag" }, "FRIENDS") : rel === "pending_out" ? h("span", { class: "ktag" }, "REQUESTED") : rel === "pending_in" ? ui.btn("Accept", { a: { class: "kbt kpri" }, f: safe(async () => { const r = (await O.rpc("friend_requests_list")).incoming.find((x) => x.from.id === p.id); if (r) await O.social.respond(r.id, true); s.rows = await O.social.search(s.q); }) })
        : ui.btn("Add", { a: { class: "kbt kpri" }, f: safe(async () => { await O.social.add(p.id); Bus.emit("note", "Request sent to " + p.username); s.rows = await O.social.search(s.q); }) });
      o.push(U.prow(ui, p, { st: ui.st(U.presence(p.presence)), acts: h("div", { class: "krow" }, ui.btn("Profile", { f: () => U.open("player", { id: p.id }) }), act) }));
    });
    return o;
  };

  /* ------------------------------------------------------------------ REQUESTS */
  U.panes.req = (ui) => {
    const o = [], S = O.social;
    o.push(ui.sh("Incoming", S.incoming.length)); if (!S.incoming.length) o.push(h("p", { class: "note", style: "text-align:center" }, "No incoming requests."));
    S.incoming.forEach((r) => o.push(U.prow(ui, r.from, { hot: 1, tag: "REQUEST", acts: h("div", { class: "krow" }, ui.btn("Accept", { a: { class: "kbt kpri" }, f: safe(() => S.respond(r.id, true)) }), ui.btn("Reject", { f: safe(() => S.respond(r.id, false)) })) })));
    o.push(ui.sh("Sent", S.outgoing.length)); if (!S.outgoing.length) o.push(h("p", { class: "note", style: "text-align:center" }, "No pending requests."));
    S.outgoing.forEach((r) => o.push(U.prow(ui, r.to, { acts: ui.btn("Cancel", { f: safe(() => S.cancel(r.id)) }) })));
    o.push(ui.sh("Blocked players", S.blocked.length), ui.btn("Show blocked", { f: safe(() => S.loadBlocked()) }));
    S.blocked.forEach((p) => o.push(U.prow(ui, p, { acts: ui.btn("Unblock", { f: safe(() => S.unblock(p.id)) }) })));
    return o;
  };

  /* ------------------------------------------------------------------ re-render triggers + toasts bridge */
  ["mm", "social", "me", "status", "ads", "rt:status"].forEach((e) => O.on(e, rerender));
  O.on("note", (t) => Bus.emit("note", t));
  setInterval(() => { if (UIs.open && UIs.mode === "online" && UIs.tab === "play" && O.mm.invites.incoming.length) rerender(); }, 1000);
})();
