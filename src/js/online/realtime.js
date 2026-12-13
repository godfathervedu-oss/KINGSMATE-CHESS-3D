/* One private Realtime channel per player (`user:<id>`): friend requests, invitations, match-found, rematch, level-ups, achievements.
   The server publishes these (realtime.send from SQL); RLS on realtime.messages guarantees nobody can read another user's topic. */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const EVENTS = ["match_found", "friend_request", "friend_accepted", "friend_removed", "invitation", "invitation_accepted", "invitation_declined", "invitation_cancelled",
    "room_update", "room_closed", "rematch_offer", "level_up", "achievement"];
  let sub = null, uid = null, retry = 0, timer = null, lb = null;
  const RT = O.rt = {
    connected: false,
    async start(userId) {
      if (sub && uid === userId) return; RT.stop(); uid = userId;
      const h = {}; EVENTS.forEach((ev) => { h[ev] = (p) => O.emit("rt:" + ev, p); });
      try {
        sub = await O.subscribe("user:" + userId, h, { onStatus: (s) => { RT.connected = s === "SUBSCRIBED"; O.emit("rt:status", s); if ((s === "CHANNEL_ERROR" || s === "TIMED_OUT" || s === "CLOSED") && uid) RT.later(); else if (s === "SUBSCRIBED") retry = 0; } });
        lb = await O.subscribe("leaderboard", { changed: () => O.emit("rt:leaderboard") }, {});
      } catch (e) { RT.later(); }
    },
    later() { clearTimeout(timer); const d = Math.min(30000, 1000 * 2 ** retry++); timer = setTimeout(() => { const u = uid; sub && sub.unsubscribe(); sub = null; if (u) { uid = null; RT.start(u); } }, d); },
    stop() { clearTimeout(timer); if (sub) sub.unsubscribe(); if (lb) lb.unsubscribe(); sub = lb = null; uid = null; RT.connected = false; }
  };
  O.on("me", (me) => { if (me && me.profile) RT.start(me.profile.id); else RT.stop(); });
})();
