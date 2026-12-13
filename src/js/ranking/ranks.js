/* Display helpers for the seven chess ranks. The SERVER computes rank/division/progress (public.rank_info); this file only
   renders what the server returns and mirrors the thresholds for offline previews / tests (tests/ranks.parity.test.mjs). */
(() => {
  "use strict";
  const TIERS = [["Pawn", 0, "#b98a5a"], ["Knight", 1000, "#7fb3d5"], ["Bishop", 1200, "#b39ddb"], ["Rook", 1400, "#80cbc4"], ["Queen", 1600, "#f48fb1"], ["King", 1800, "#ffd54f"], ["Grandmaster", 2000, "#ff7043"]];
  const GLYPH = { Pawn: "♟", Knight: "♞", Bishop: "♝", Rook: "♜", Queen: "♛", King: "♚", Grandmaster: "♚" };
  const R = {
    TIERS, GLYPH, PLACEMENT: 10, START: 1000,
    color: (name) => (TIERS.find((t) => t[0] === name) || [0, 0, "#9aa4b2"])[2],
    /** mirror of public.rank_info() */
    info(rating, games, storedTier) {
      if (games < R.PLACEMENT) return { tier: null, name: "Unranked", division: null, label: "Placement " + games + "/" + R.PLACEMENT, provisional: true, rating: Math.round(rating) };
      let t = 0; TIERS.forEach((x, i) => { if (rating >= x[1]) t = i; });
      if (storedTier != null && storedTier > t && rating >= TIERS[storedTier][1] - 25) t = storedTier;
      const lo = t === 0 ? 700 : TIERS[t][1], nx = TIERS[t + 1] && TIERS[t + 1][1];
      if (nx == null) return { tier: t, name: TIERS[t][0], division: 0, label: TIERS[t][0], provisional: false, rating: Math.round(rating), progress: null };
      const w = (nx - lo) / 3, d = 3 - Math.min(2, Math.max(0, Math.floor((rating - lo) / w)));
      return { tier: t, name: TIERS[t][0], division: d, label: TIERS[t][0] + " " + "I".repeat(d), provisional: false, rating: Math.round(rating), progress: Math.min(1, Math.max(0, (rating - lo - (3 - d) * w) / w)) };
    },
    /** small shield badge as an HTML string */
    badge(rank, size = 34) {
      const n = (rank && rank.name) || "Unranked", c = n === "Unranked" ? "#6b7380" : R.color(n), g = n === "Unranked" ? "?" : GLYPH[n];
      return '<span class="kr-badge" title="' + (rank ? rank.label : "") + '" style="--c:' + c + ';width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * .56) + 'px">' + g + "</span>";
    }
  };
  (typeof window !== "undefined" ? window : globalThis).KMRanks = R; if (typeof module !== "undefined") module.exports = R;
})();
