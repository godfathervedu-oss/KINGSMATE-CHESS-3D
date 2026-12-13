import { createClient } from "@supabase/supabase-js";
import { handle, type Deps } from "./handler.ts";

const url = Deno.env.get("SUPABASE_URL")!;
// Supabase injects either the legacy service-role key or the new secret-key map depending on project age.
const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default;
const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });

const deps: Deps = {
  async getUserId(token) { const { data, error } = await admin.auth.getUser(token); return error || !data.user ? null : data.user.id; },
  async loadMatch(id) { const { data } = await admin.from("matches").select("id,white_id,black_id,status,ply,turn").eq("id", id).maybeSingle(); return data; },
  async loadHistory(id) { const { data, error } = await admin.from("match_moves").select("san").eq("match_id", id).order("ply"); if (error) throw error; return (data ?? []).map((r) => r.san as string); },
  async rateLimit(user, action, max, windowSec) { const { error } = await admin.rpc("svc_rate_limit", { p_user: user, p_action: action, p_max: max, p_window: windowSec }); if (error) throw error; },
  async applyMove(a) {
    const { data, error } = await admin.rpc("svc_apply_move", { p_user: a.user, p_match: a.match, p_expected_ply: a.expectedPly, p_san: a.san, p_from: a.from, p_to: a.to, p_promo: a.promo, p_fen: a.fen, p_outcome: a.outcome });
    if (error) throw error; return data as Record<string, unknown>;
  },
};
Deno.serve((req) => handle(req, deps));
