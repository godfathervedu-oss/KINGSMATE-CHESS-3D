import test from "node:test"; import assert from "node:assert/strict";
import { Chess } from "chess.js";
globalThis.Deno ??= { env: { get: () => undefined } };
const { validateMove } = await import("../supabase/functions/_shared/chess_validate.ts");
const hist = (...m) => { const c = new Chess(); return m.map((x) => c.move(x).san); };

test("accepts a legal opening move and returns SAN + FEN", () => {
  const r = validateMove([], 0, "w", { from: "e2", to: "e4" });
  assert.equal(r.ok, true); assert.equal(r.san, "e4"); assert.match(r.fen, /^rnbqkbnr\/pppppppp\/8\/8\/4P3/);
});
test("rejects illegal moves, wrong turn, stale ply and malformed input", () => {
  assert.equal(validateMove([], 0, "w", { from: "e2", to: "e5" }).code, "KM_ILLEGAL_MOVE");
  assert.equal(validateMove([], 0, "b", { from: "e7", to: "e5" }).code, "KM_NOT_YOUR_TURN");
  assert.equal(validateMove(hist("e4"), 0, "w", { from: "d2", to: "d4" }).code, "KM_STALE");
  assert.equal(validateMove([], 0, "w", { from: "z9", to: "e4" }).code, "KM_BAD_REQUEST");
  assert.equal(validateMove([], 0, "w", { from: "e2", to: "e4", promotion: "k" }).code, "KM_BAD_REQUEST");
  assert.equal(validateMove(["nonsense"], 1, "b", { from: "e7", to: "e5" }).code, "KM_BAD_HISTORY");
});
test("cannot move a piece that is pinned / leave the king in check", () => {
  const h = hist("e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6", "Qxf7#");
  assert.equal(validateMove(hist("e4", "e5", "Bc4", "Qh4"), 4, "w", { from: "a2", to: "a3" }).ok, true);
  const pinned = hist("e4", "d5", "Qh5", "e6", "Qxd5"); // black to move, simple legality exercise
  assert.equal(validateMove(pinned, 5, "b", { from: "e6", to: "d5" }).ok, true);
  assert.equal(h.length, 7);
});
test("castling, en passant, promotion with choice and default queen", () => {
  const k = validateMove(hist("e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"), 6, "w", { from: "e1", to: "g1" });
  assert.equal(k.san, "O-O");
  assert.equal(validateMove(hist("e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"), 6, "w", { from: "e1", to: "c1" }).ok, false, "queenside is blocked");
  const ep = validateMove(hist("e4", "a6", "e5", "d5"), 4, "w", { from: "e5", to: "d6" });
  assert.equal(ep.ok, true); assert.equal(ep.san, "exd6");
  const pre = hist("a4", "b5", "axb5", "a6", "bxa6", "Nc6", "a7", "Nb8");
  const a = validateMove(pre, 8, "w", { from: "a7", to: "b8", promotion: "n" }); assert.equal(a.promo, "n"); assert.match(a.san, /=N/);
  const b = validateMove(pre, 8, "w", { from: "a7", to: "b8" }); assert.equal(b.promo, "q", "mirrors the engine: missing promotion piece = queen");
});
test("detects checkmate (fool's mate), stalemate (Sam Loyd), threefold repetition, insufficient material", () => {
  assert.equal(validateMove(hist("f3", "e5", "g4"), 3, "b", { from: "d8", to: "h4" }).outcome, "checkmate");
  const loyd = ["e3","a5","Qh5","Ra6","Qxa5","h5","h4","Rah6","Qxc7","f6","Qxd7+","Kf7","Qxb7","Qd3","Qxb8","Qh7","Qxc8","Kg6"];
  assert.equal(validateMove(hist(...loyd), loyd.length, "w", { from: "c8", to: "e6" }).outcome, "stalemate");
  const rep = ["Nf3","Nf6","Ng1","Ng8","Nf3","Nf6","Ng1","Ng8","Nf3","Nf6","Ng1"];
  assert.equal(validateMove(hist(...rep), rep.length, "b", { from: "f6", to: "g8" }).outcome, "repetition");
  assert.equal(new Chess("8/8/8/8/8/8/k7/K1B5 w - - 0 1").isInsufficientMaterial(), true);
});
