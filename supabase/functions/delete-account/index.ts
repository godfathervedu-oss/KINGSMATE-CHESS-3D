// delete-account: lets a signed-in player erase their account. Personal data is removed/anonymised; finished matches stay
// (anonymised) so opponents' histories and ratings remain consistent. The auth user is soft-deleted by Supabase Auth.
import { createClient } from "@supabase/supabase-js";
import { corsFor, json } from "../_shared/cors.ts";

const url = Deno.env.get("SUPABASE_URL")!;
const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default;
const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsFor(req) });
  if (req.method !== "POST") return json(req, { ok: false, code: "KM_BAD_REQUEST" }, 405);
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return json(req, { ok: false, code: "KM_AUTH" }, 401);
  let body: { confirm?: string } = {};
  try { body = await req.json(); } catch { /* empty */ }
  if (body.confirm !== "DELETE") return json(req, { ok: false, code: "KM_CONFIRM_REQUIRED" }, 400);
  const r = await admin.rpc("svc_anonymize_account", { p_user: data.user.id });
  if (r.error) return json(req, { ok: false, code: /KM_IN_MATCH/.test(r.error.message) ? "KM_IN_MATCH" : "KM_SERVER_ERROR" }, 409);
  const d = await admin.auth.admin.deleteUser(data.user.id, true);
  if (d.error) return json(req, { ok: false, code: "KM_SERVER_ERROR" }, 500);
  return json(req, { ok: true });
});
