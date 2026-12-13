/* KMOnline.mm — quick/ranked matchmaking queue, private rooms (lobby), friend invitations, live-game list.
   No fake players, no fake counts: every number shown comes from the server. */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const MM = O.mm = { phase: "idle", mode: null, minutes: 10, since: 0, waited: 0, queued: 0, room: null, invites: { incoming: [], outgoing: [] }, live: [], error: null };
  let poll = null;
  const emit = () => O.emit("mm");
  const set = (o) => { Object.assign(MM, o); emit(); };

  MM.search = async (mode, minutes) => {
    if (MM.phase !== "idle") return; MM.error = null;
    try {
      set({ phase: "searching", mode, minutes, since: Date.now(), waited: 0, queued: 0 }); if (O.ads) O.ads.block("searching", true);
      const r = await O.rpc("queue_join", { p_mode: mode, p_minutes: minutes, p_client_version: O.version });
      if (r.status === "matched") return MM.found(r.match_id);
      clearInterval(poll); poll = setInterval(MM.tick, 3000);
    } catch (e) { MM.reset(); throw e; }
  };
  MM.tick = async () => {
    if (MM.phase !== "searching") return clearInterval(poll);
    try { const r = await O.rpc("queue_poll"); if (r.status === "matched") MM.found(r.match_id); else if (r.status === "idle") MM.reset(); else set({ waited: r.waited_s || 0, queued: r.queued || 0 }); }
    catch (e) { if (e.code && e.code !== "KM_NETWORK") { MM.reset(); O.emit("note", O.friendly(e)); } }
  };
  MM.cancel = async () => { const was = MM.phase; clearInterval(poll); if (was === "searching") { try { const r = await O.rpc("queue_leave"); if (r.status === "matched") return MM.found(r.match_id); } catch (e) { /* server drops stale entries */ } } MM.reset(); };
  MM.found = (id) => { if (MM.phase === "found") return; clearInterval(poll); set({ phase: "found" }); setTimeout(() => { MM.reset(); O.match.start(id).catch((e) => O.emit("note", O.friendly(e))); }, 1100); };
  MM.reset = () => { clearInterval(poll); if (O.ads) O.ads.block("searching", false); set({ phase: "idle", mode: null }); };
  O.on("rt:match_found", (p) => { if (p && p.match_id && (MM.phase === "searching" || MM.phase === "idle" || MM.phase === "room")) { if (MM.phase === "room") MM.room = null; MM.found(p.match_id); } });

  /* ---- private rooms */
  MM.createRoom = async (minutes, color) => { const r = await O.rpc("create_room", { p_minutes: minutes, p_color: color || "r" }); set({ room: r, phase: "room" }); return r; };
  MM.joinRoom = async (code) => { const r = await O.rpc("join_room", { p_code: code }); set({ room: r, phase: "room" }); return r; };
  MM.setReady = async (v) => { const r = await O.rpc("room_set_ready", { p_room: MM.room.id, p_ready: v }); set({ room: r }); };
  MM.setOptions = async (minutes, color) => { const r = await O.rpc("room_set_options", { p_room: MM.room.id, p_minutes: minutes, p_color: color }); set({ room: r }); };
  MM.startRoom = async () => { const r = await O.rpc("room_start", { p_room: MM.room.id }); return r; };
  MM.leaveRoom = async () => { const id = MM.room && MM.room.id; set({ room: null, phase: "idle" }); if (id) try { await O.rpc("room_leave", { p_room: id }); } catch (e) { /* already closed */ } };
  O.on("rt:room_update", (r) => { if (r && (MM.room || MM.phase === "idle" || MM.phase === "room")) set({ room: r, phase: "room" }); });
  O.on("rt:room_closed", () => { if (MM.room) { set({ room: null, phase: "idle" }); O.emit("note", "The room was closed"); } });

  /* ---- friend invitations (Play interface) */
  MM.refreshInvites = async () => { try { const r = await O.rpc("invitations_list"); const at = Date.now(); r.incoming.forEach((i) => (i.at = at)); r.outgoing.forEach((i) => (i.at = at)); set({ invites: r }); } catch (e) { /* offline */ } };
  MM.invite = async (friendId, minutes) => { const r = await O.rpc("invite_friend", { p_friend: friendId, p_minutes: minutes }); set({ room: r.room, phase: "room" }); MM.refreshInvites(); return r; };
  MM.respond = async (id, ok) => { const r = await O.rpc("respond_invitation", { p_id: id, p_accept: ok }); await MM.refreshInvites(); if (ok && r.room) set({ room: r.room, phase: "room" }); return r; };
  MM.cancelInvite = async (id) => { await O.rpc("cancel_invitation", { p_id: id }); MM.refreshInvites(); if (MM.room && MM.room.you === "host") MM.leaveRoom(); };
  O.on("rt:invitation", (p) => { O.emit("note", p.from.username + " invited you to play · " + p.minutes + " min"); MM.refreshInvites(); });
  O.on("rt:invitation_accepted", (p) => { O.emit("note", p.by.username + " accepted your invitation"); MM.refreshInvites(); });
  O.on("rt:invitation_declined", (p) => { O.emit("note", p.by.username + " declined"); if (MM.room && MM.room.you === "host") set({ room: null, phase: "idle" }); MM.refreshInvites(); });
  O.on("rt:invitation_cancelled", () => MM.refreshInvites());

  /* ---- live games (spectating) */
  MM.refreshLive = async () => { try { set({ live: await O.rpc("list_live_matches", { p_limit: 20 }) }); } catch (e) { /* ignore */ } };

  /* ---- resume an unfinished match after reload / reconnect */
  MM.resume = async () => { const st = await O.rpc("active_match"); if (st && st.id) { O.emit("note", "Rejoining your match…"); return O.match.start(st.id); } return null; };
  O.on("me", (me) => { if (me && me.active_match && !O.match.cur) O.match.start(me.active_match).catch(() => {}); });
})();
