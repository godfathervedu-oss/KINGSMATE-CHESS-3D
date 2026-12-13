/* XP / level display math — mirror of SQL km_private.level_for_xp / xp_to_reach (server is authoritative). */
(() => {
  "use strict";
  const L = {
    MAX: 100,
    toReach: (lv) => 50 * lv * (lv - 1),
    levelFor: (xp) => Math.min(100, Math.max(1, Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2))),
    progress(xp) { const lv = L.levelFor(xp), a = L.toReach(lv), b = L.toReach(Math.min(100, lv + 1)); return { level: lv, into: xp - a, need: Math.max(1, b - a), pct: lv >= 100 ? 1 : Math.min(1, (xp - a) / Math.max(1, b - a)) }; }
  };
  (typeof window !== "undefined" ? window : globalThis).KMLevels = L; if (typeof module !== "undefined") module.exports = L;
})();
