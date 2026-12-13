#!/usr/bin/env node
/* Verifies the live GitHub Pages site: entry page, every referenced script/style, version.json, service worker. Usage: node tools/verify-deploy.mjs <site-url> */
const base = process.argv[2]; if (!base) { console.error("site url required"); process.exit(2); } let failed = 0;
const ok = (c, m) => { if (!c) failed++; console.log((c ? "✓ " : "✗ ") + m); };
const get = async (u) => { const r = await fetch(new URL(u, base), { cache: "no-store" }); return { r, buf: Buffer.from(await r.arrayBuffer()) }; };
const idx = await get("index.html"); const html = idx.buf.toString("utf8"); ok(idx.r.status === 200 && /King/i.test(html), `index.html served (${idx.r.status}, ${(idx.buf.length / 1024).toFixed(0)} KB)`);
const ver = html.match(/name="km-version" content="([^"]+)"/)?.[1], build = html.match(/name="km-build" content="([^"]+)"/)?.[1]; ok(/^20\./.test(ver || "") && build && build !== "__BUILD__", `page is v${ver} build ${build} (not v19, no placeholders)`);
const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1]).filter((u) => !/^(data:|https?:|\/\/)/.test(u));
for (const u of refs) { const { r, buf } = await get(u); ok(r.status === 200 && buf.length > 0, `${u} → ${r.status} (${(buf.length / 1024).toFixed(0)} KB)`); }
const vj = await get("version.json"); const v = JSON.parse(vj.buf.toString("utf8")); ok(v.build === build, `version.json build matches index.html (${v.build})`);
const sw = await get("sw.js"); ok(sw.r.status === 200 && sw.buf.toString().includes(build), "sw.js served and carries the same build id");
const cfg = refs.find((u) => /config\//.test(u)); const ctext = (await get(cfg)).buf.toString("utf8"); ok(/supabaseUrl:\s*"https:\/\/[a-z0-9]+\.supabase\.co"/.test(ctext) && /sb_publishable_/.test(ctext) && !/sb_secret_|service_role/.test(ctext), "public config has Supabase URL + publishable key and no secret key");
console.log(failed ? `\n${failed} check(s) FAILED` : "\nlive site verified"); process.exit(failed ? 1 : 0);
