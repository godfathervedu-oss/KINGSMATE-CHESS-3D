/* KMOnline.social — server-backed friends (synchronised across devices). Social = friendships only; invitations live in the Play UI. */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const S = O.social = { friends: [], incoming: [], outgoing: [], blocked: [], loaded: false };
  const refresh = async () => {
    try { const [f, r] = await Promise.all([O.rpc("friends_list"), O.rpc("friend_requests_list")]); S.friends = f; S.incoming = r.incoming; S.outgoing = r.outgoing; S.loaded = true; O.emit("social"); } catch (e) { /* offline */ }
  };
  S.refresh = refresh;
  S.search = (q) => O.rpc("search_players", { p_query: q });
  S.profile = (ref) => O.rpc("get_profile", { p_player: ref });
  S.add = async (ref) => { const r = await O.rpc("send_friend_request", { p_target: ref }); await refresh(); return r; };
  S.respond = async (id, ok) => { const r = await O.rpc("respond_friend_request", { p_id: id, p_accept: ok }); await refresh(); return r; };
  S.cancel = async (id) => { await O.rpc("cancel_friend_request", { p_id: id }); await refresh(); };
  S.remove = async (id) => { await O.rpc("remove_friend", { p_friend: id }); await refresh(); };
  S.block = async (ref) => { await O.rpc("block_player", { p_target: ref }); await refresh(); await S.loadBlocked(); };
  S.unblock = async (id) => { await O.rpc("unblock_player", { p_target: id }); await S.loadBlocked(); };
  S.loadBlocked = async () => { S.blocked = await O.rpc("blocked_list"); O.emit("social"); };
  S.report = (ref, reason, details, match) => O.rpc("report_player", { p_target: ref, p_reason: reason, p_details: details || null, p_match: match || null });
  O.on("rt:friend_request", (p) => { O.emit("note", p.from.username + " sent you a friend request"); refresh(); });
  O.on("rt:friend_accepted", (p) => { O.emit("note", p.by.username + " accepted your friend request"); refresh(); });
  O.on("rt:friend_removed", () => refresh());
  O.on("me", (me) => { if (me) refresh(); else { S.friends = []; S.incoming = []; S.outgoing = []; S.loaded = false; } });
  setInterval(() => { if (!document.hidden && O.accounts && O.accounts.signedIn() && !O.match.cur) refresh(); }, 30000);     // presence refresh
})();
