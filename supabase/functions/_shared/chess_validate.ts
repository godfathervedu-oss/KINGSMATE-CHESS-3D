// Server-side chess rules. Pure function: no I/O, so it is unit-tested without a database.
// chess.js 1.x is the same rules library family the game engine uses, so legality and draw detection agree.
import { Chess } from "chess.js";

export type Outcome = null | "checkmate" | "stalemate" | "insufficient" | "repetition" | "fifty";
export interface MoveRequest { from: string; to: string; promotion?: string | null }
export interface Validated { ok: true; san: string; from: string; to: string; promo: string | null; fen: string; outcome: Outcome; ply: number }
export interface Rejected { ok: false; code: "KM_STALE" | "KM_NOT_YOUR_TURN" | "KM_ILLEGAL_MOVE" | "KM_BAD_HISTORY" | "KM_BAD_REQUEST" }

const SQ = /^[a-h][1-8]$/;

/** Replays the authoritative SAN history, then tries the requested move for `color` ('w'|'b'). */
export function validateMove(history: string[], expectedPly: number, color: "w" | "b", req: MoveRequest): Validated | Rejected {
  if (!SQ.test(req.from) || !SQ.test(req.to)) return { ok: false, code: "KM_BAD_REQUEST" };
  if (req.promotion != null && !/^[qrbn]$/.test(req.promotion)) return { ok: false, code: "KM_BAD_REQUEST" };
  if (history.length !== expectedPly) return { ok: false, code: "KM_STALE" };
  const chess = new Chess();
  try { for (const san of history) chess.move(san); } catch { return { ok: false, code: "KM_BAD_HISTORY" }; }
  if (chess.turn() !== color) return { ok: false, code: "KM_NOT_YOUR_TURN" };
  let mv;
  try { mv = chess.move({ from: req.from, to: req.to, promotion: req.promotion || "q" }); } catch { return { ok: false, code: "KM_ILLEGAL_MOVE" }; }
  let outcome: Outcome = null;
  if (chess.isCheckmate()) outcome = "checkmate";
  else if (chess.isStalemate()) outcome = "stalemate";
  else if (chess.isInsufficientMaterial()) outcome = "insufficient";
  else if (chess.isThreefoldRepetition()) outcome = "repetition";
  else if (chess.isDraw()) outcome = "fifty";
  return { ok: true, san: mv.san, from: mv.from, to: mv.to, promo: mv.promotion ?? null, fen: chess.fen(), outcome, ply: expectedPly + 1 };
}
