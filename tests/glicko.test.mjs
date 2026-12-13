import test from "node:test"; import assert from "node:assert/strict";
import { glicko2 } from "./glicko_ref.mjs";
import { sql } from "./helpers.mjs";

test("reference implementation reproduces the worked example in Glickman's Glicko-2 paper", () => {
  const o = glicko2(1500, 200, 0.06, [[1400, 30, 1], [1550, 100, 0], [1700, 300, 0]]);
  assert.ok(Math.abs(o.r - 1464.06) < 0.01, "rating " + o.r);
  assert.ok(Math.abs(o.rd - 151.52) < 0.01, "rd " + o.rd);
  assert.ok(Math.abs(o.vol - 0.05999) < 0.00001, "vol " + o.vol);
});

test("PL/pgSQL glicko2() matches the reference for 300 random single games", async () => {
  let worst = 0;
  for (let i = 0; i < 300; i++) {
    const r = 600 + Math.random() * 1800, rd = 30 + Math.random() * 320, vol = 0.03 + Math.random() * 0.06;
    const ro = 600 + Math.random() * 1800, rdo = 30 + Math.random() * 320, s = [0, 0.5, 1][i % 3];
    const ref = glicko2(r, rd, vol, [[ro, rdo, s]]);
    const [row] = await sql("select * from km_private.glicko2($1,$2,$3,$4,$5,$6)", [r, rd, vol, ro, rdo, s]);
    worst = Math.max(worst, Math.abs(row.r2 - ref.r), Math.abs(row.rd2 - ref.rd), Math.abs(row.vol2 - ref.vol) * 1000);
  }
  assert.ok(worst < 1e-3, "worst deviation " + worst);
});

test("rank thresholds: seven ranks, divisions, placement and demotion shield", async () => {
  const q = async (r, g, st = null) => (await sql("select km_private.rank_info($1,$2,$3) as i", [r, g, st]))[0].i;
  assert.equal((await q(1000, 3)).name, "Unranked");
  assert.equal((await q(1000, 3)).label, "Placement 3/10");
  const names = []; for (const r of [500, 1000, 1200, 1400, 1600, 1800, 2000, 2600]) names.push((await q(r, 10)).name);
  assert.deepEqual(names, ["Pawn", "Knight", "Bishop", "Rook", "Queen", "King", "Grandmaster", "Grandmaster"]);
  assert.equal((await q(1000, 10)).label, "Knight III"); assert.equal((await q(1070, 10)).label, "Knight II"); assert.equal((await q(1150, 10)).label, "Knight I");
  assert.equal((await q(2300, 10)).division, 0);
  assert.equal((await q(1190, 10, 2)).name, "Bishop", "shielded: only 10 below Bishop floor");
  assert.equal((await q(1170, 10, 2)).name, "Knight", "demoted: more than 25 below the floor");
  assert.equal((await q(1260, 10, 1)).name, "Bishop", "promotion is immediate");
});

test("levels: XP curve matches the documented formula", async () => {
  for (const [xp, lv] of [[0, 1], [99, 1], [100, 2], [299, 2], [300, 3], [4500, 10], [122500, 50], [9999999, 100]]) {
    assert.equal((await sql("select km_private.level_for_xp($1) l", [xp]))[0].l, lv, "xp " + xp);
  }
  assert.equal((await sql("select km_private.xp_to_reach(10) x"))[0].x, "4500");
});
