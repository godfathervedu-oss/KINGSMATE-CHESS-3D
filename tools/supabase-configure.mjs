#!/usr/bin/env node
/* Configure + verify the hosted Supabase project through the Management API (runs on GitHub Actions; needs SUPABASE_ACCESS_TOKEN + SUPABASE_PROJECT_ID).
   It never prints tokens and never touches CAPTCHA settings (the front-end sends no CAPTCHA token yet, so enabling it would break guest sign-in).
   Usage: node tools/supabase-configure.mjs <site-url> [--apply]    (without --apply it only reports) */
const [siteUrl, ...flags] = process.argv.slice(2); const APPLY = flags.includes("--apply");
const ref = process.env.SUPABASE_PROJECT_ID, tok = process.env.SUPABASE_ACCESS_TOKEN;
if (!ref || !tok || !siteUrl) { console.error("need SUPABASE_PROJECT_ID, SUPABASE_ACCESS_TOKEN and a site url"); process.exit(2); }
const base = `https://api.supabase.com/v1/projects/${ref}`;
const call = async (method, path, body) => { const r = await fetch(base + path, { method, headers: { authorization: `Bearer ${tok}`, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined }); const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; } return { ok: r.ok, status: r.status, body: j }; };
const sql = async (query) => { const r = await call("POST", "/database/query", { query }); if (!r.ok) throw new Error(`SQL failed (${r.status}): ${JSON.stringify(r.body).slice(0, 300)}`); return r.body; };
let failed = 0; const bad = (m) => { failed++; console.log("✗ " + m); }, good = (m) => console.log("✓ " + m), note = (m) => console.log("• " + m);

/* 1. Auth */
const a = await call("GET", "/config/auth");
if (!a.ok) bad(`cannot read auth config (${a.status})`); else {
  const c = a.body; const want = { external_anonymous_users_enabled: true, security_manual_linking_enabled: true, external_email_enabled: true, mailer_autoconfirm: false, disable_signup: false };
  for (const [k, v] of Object.entries(want)) (c[k] === v ? good : bad)(`auth.${k} = ${c[k]} (expected ${v})`);
  note(`auth.security_captcha_enabled = ${c.security_captcha_enabled} (left unchanged on purpose)`);
  const origin = new URL(siteUrl).origin, list = new Set(String(c.uri_allow_list || "").split(",").map((s) => s.trim()).filter(Boolean));
  [siteUrl, siteUrl.replace(/\/$/, ""), siteUrl.replace(/\/$/, "") + "/**", "http://localhost:8080/", "http://localhost:8080/**"].forEach((u) => list.add(u));
  const patch = { site_url: siteUrl, uri_allow_list: [...list].join(",") };
  if (c.site_url === patch.site_url && c.uri_allow_list === patch.uri_allow_list) good("auth site_url + redirect URLs already set");
  else if (!APPLY) note("auth site_url/redirects would be updated (dry run)");
  else { const p = await call("PATCH", "/config/auth", patch); (p.ok ? good : bad)(`auth site_url + redirect URLs set (${p.status})`); }
}
/* 2. Realtime: the client only uses private channels (client.js: config.private = true) -> safe to refuse public ones */
const rt = await call("GET", "/config/realtime");
if (!rt.ok) bad(`cannot read realtime config (${rt.status})`); else {
  note(`realtime.private_only = ${rt.body.private_only}`);
  if (rt.body.private_only === true) good("realtime public access already OFF (private_only)");
  else if (!APPLY) note("realtime private_only would be switched on (dry run)");
  else { const p = await call("PATCH", "/config/realtime", { private_only: true }); (p.ok ? good : bad)(`realtime private_only=true (${p.status}${p.ok ? "" : " " + JSON.stringify(p.body).slice(0, 160)})`); }
}
/* 3. Database state */
try {
  const [r] = await sql(`select
    (select count(*) from information_schema.tables where table_schema='public' and table_type='BASE TABLE') as tables,
    (select count(*) from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' and not c.relrowsecurity) as tables_without_rls,
    (select count(*) from pg_policies where schemaname in ('public','realtime')) as policies,
    (select count(*) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public') as public_functions,
    (select count(*) from public.app_config) as app_config_rows, (select count(*) from public.ad_config) as ad_config_rows,
    (select count(*) from supabase_migrations.schema_migrations) as migrations_applied,
    exists(select 1 from pg_extension where extname='pg_cron') as pg_cron`);
  console.log("  db:", JSON.stringify(r));
  (r.tables >= 30 ? good : bad)(`tables in public: ${r.tables} (docs: 32)`); (r.tables_without_rls == 0 ? good : bad)(`tables without RLS: ${r.tables_without_rls}`);
  (r.app_config_rows == 4 ? good : bad)(`app_config rows: ${r.app_config_rows} (expected 4)`); (r.ad_config_rows == 1 ? good : bad)(`ad_config rows: ${r.ad_config_rows} (expected 1)`);
  (r.migrations_applied >= 7 ? good : bad)(`migrations recorded: ${r.migrations_applied}`);
  if (!r.pg_cron && APPLY) { try { await sql("create extension if not exists pg_cron"); good("pg_cron extension enabled"); } catch (e) { bad("could not enable pg_cron: " + e.message); } }
  let jobs = []; try { jobs = await sql("select jobname, schedule, command, active from cron.job"); } catch (e) { note("cron.job not readable: " + e.message.slice(0, 120)); }
  let sweep = jobs.find((j) => j.jobname === "km-sweep");
  if (!sweep && APPLY) { try { await sql("select cron.schedule('km-sweep','30 seconds','select public.svc_sweep()')"); jobs = await sql("select jobname, schedule, command, active from cron.job"); sweep = jobs.find((j) => j.jobname === "km-sweep"); } catch (e) { bad("could not schedule km-sweep: " + e.message.slice(0, 200)); } }
  (sweep && sweep.active ? good : bad)(`pg_cron job km-sweep: ${sweep ? `${sweep.schedule} → ${sweep.command}` : "missing"}`);
  const grants = await sql(`select has_function_privilege('anon','public.queue_join(text,integer,text)','execute') as anon_queue, has_function_privilege('authenticated','public.queue_join(text,integer,text)','execute') as auth_queue, has_function_privilege('authenticated','public.svc_sweep()','execute') as auth_sweep, has_function_privilege('authenticated','public.finalize_match(uuid,text,text)','execute') as auth_finalize`).catch(() => [{}]);
  console.log("  privileges:", JSON.stringify(grants[0]));
} catch (e) { bad("database check failed: " + e.message); }
console.log(failed ? `\n${failed} check(s) FAILED` : "\nall checks passed"); process.exit(failed ? 1 : 0);
