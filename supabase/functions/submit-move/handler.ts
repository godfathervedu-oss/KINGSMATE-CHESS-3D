// submit-move: the ONLY path by which a move can enter a match.
//   1. authenticate the caller (JWT)   2. rate-limit   3. load the authoritative history from the database
//   4. validate the move with chess rules   5. hand the validated move to svc_apply_move(), which re-checks turn/ply/clock
//      under a row lock using the SERVER clock and broadcasts the accepted move to both players.
// Nothing the browser sends (user id, clocks, results) is trusted.
import { validateMove } from "../_shared/chess_validate.ts";
import { corsFor, json } from "../_shared/cors.ts";

export interface MatchRow { id: string; white_id: string; black_id: string; status: string; ply: number; turn: string }
export interface Deps {
  getUserId(token: string): Promise<string | null>;
  loadMatch(id: string): Promise<MatchRow | null>;
  loadHistory(id: string): Promise<string[]>;
  rateLimit(user: string, action: string, max: number, windowSec: number): Promise<void>;
  applyMove(a: { user: string; match: string; expectedPly: number; san: string; from: string; to: string; promo: string | null; fen: string; outcome: string | null }): Promise<Record<string, unknown>>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const codeOf = (e: unknown): string => { const m = String((e as { message?: string })?.message ?? e); const k = m.match(/KM_[A-Z_]+/); return k ? k[0] : "KM_SERVER_ERROR"; };
const statusFor = (c: string) => c === "KM_RATE_LIMITED" ? 429 : c === "KM_STALE" || c === "KM_MATCH_OVER" || c === "KM_TIMEOUT" ? 409 : c === "KM_SERVER_ERROR" ? 500 : 400;

export async function handle(req: Request, deps: Deps): Promise<Response> {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsFor(req) });
  if (req.method !== "POST") return json(req, { ok: false, code: "KM_BAD_REQUEST" }, 405);
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const user = token ? await deps.getUserId(token) : null;
  if (!user) return json(req, { ok: false, code: "KM_AUTH" }, 401);
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json(req, { ok: false, code: "KM_BAD_REQUEST" }, 400); }
  const matchId = String(body.match_id ?? ""); const expectedPly = Number(body.expected_ply);
  if (!UUID.test(matchId) || !Number.isInteger(expectedPly) || expectedPly < 0 || expectedPly > 1000) return json(req, { ok: false, code: "KM_BAD_REQUEST" }, 400);
  try {
    await deps.rateLimit(user, "move", 30, 10);
    const m = await deps.loadMatch(matchId);
    if (!m || (m.white_id !== user && m.black_id !== user)) return json(req, { ok: false, code: "KM_NOT_FOUND" }, 404);
    if (m.status !== "active") return json(req, { ok: false, code: "KM_MATCH_OVER" }, 409);
    const history = await deps.loadHistory(matchId);
    const v = validateMove(history, expectedPly, m.white_id === user ? "w" : "b",
      { from: String(body.from ?? ""), to: String(body.to ?? ""), promotion: body.promotion == null ? null : String(body.promotion) });
    if (!v.ok) return json(req, { ok: false, code: v.code }, statusFor(v.code));
    const r = await deps.applyMove({ user, match: matchId, expectedPly, san: v.san, from: v.from, to: v.to, promo: v.promo, fen: v.fen, outcome: v.outcome });
    return json(req, r, r.ok === false ? 409 : 200);
  } catch (e) {
    const c = codeOf(e);
    return json(req, { ok: false, code: c }, statusFor(c));
  }
}
