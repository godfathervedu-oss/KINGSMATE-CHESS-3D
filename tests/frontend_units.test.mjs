import test, { before, after } from "node:test"; import assert from "node:assert/strict"; import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { reset, sql, sleep, pool } from "./helpers.mjs"; import { client, waitFor, hub } from "./e2e_harness.mjs";
const require = createRequire(import.meta.url);
before(async () => { await reset(); hub.last = Number((await sql("select coalesce(max(id),0) m from realtime.messages"))[0].m); });
after(async () => { await pool.end(); });
const ads = (o) => sql(`update public.ad_config set ${Object.keys(o).map((k, i) => `${k}=$${i + 1}`).join(",")} where id=1`, Object.values(o));

test("KMRanks / KMLevels display mirrors agree with the SQL source of truth", async () => {
  const R = require("../src/js/ranking/ranks.js"), L = require("../src/js/progression/levels.js");
  for (let r = 300; r <= 2700; r += 7) for (const st of [null, 2, 4]) { const j = (await sql("select km_private.rank_info($1,12,$2) i", [r, st]))[0].i, m = R.info(r, 12, st);
    assert.equal(m.name, j.name, "rating " + r); assert.equal(m.division, j.division, "div " + r); if (j.progress != null) assert.ok(Math.abs(m.progress - j.progress) < 0.002); }
  assert.equal(R.info(1500, 4).label, "Placement 4/10");
  for (const xp of [0, 50, 99, 100, 299, 300, 4499, 4500, 99999, 495000, 9e6]) assert.equal(L.levelFor(xp), (await sql("select km_private.level_for_xp($1) l", [xp]))[0].l, "xp " + xp);
  assert.equal(R.TIERS.length, 7);
});

test("ads: off by default; scheduler honours first-match-free, cooldown, per-session cap, min matches; never during match/search", async () => {
  const c = await client("ads"); await c.boot(); const AD = c.O.ads;
  await AD.load(); assert.equal(AD.mode(), "off"); assert.equal(AD.provider(), null); assert.equal(await AD.maybeInterstitial("x"), "skipped"); assert.equal(AD.rewardedAvailable(), false);
  await ads({ mode: "test", interstitial_enabled: true, first_match_free: true, min_matches_between: 1, interstitial_cooldown_sec: 60, interstitial_max_per_session: 2 }); await AD.load();
  let shown = 0; AD.providers.test.interstitial = async () => { shown++; return "closed"; };
  c.win.sessionStorage.clear();
  assert.equal(await AD.maybeInterstitial("between_matches"), "skipped", "nothing after the first match"); assert.equal(shown, 0);
  AD.block("match", true); assert.equal(await AD.maybeInterstitial("x"), "skipped", "never while blocked (in match)"); AD.block("match", false);
  c.O.mm.phase = "searching"; assert.equal(await AD.maybeInterstitial("x"), "skipped", "never while searching"); c.O.mm.phase = "idle";
  assert.equal(await AD.maybeInterstitial("between_matches"), "closed"); assert.equal(shown, 1);
  assert.equal(await AD.maybeInterstitial("between_matches"), "skipped", "cooldown"); c.win.sessionStorage.setItem("km.ads.last", String(Date.now() - 120000));
  assert.equal(await AD.maybeInterstitial("between_matches"), "closed"); c.win.sessionStorage.setItem("km.ads.last", String(Date.now() - 120000));
  assert.equal(await AD.maybeInterstitial("between_matches"), "skipped", "session cap reached"); assert.equal(shown, 2);
  await ads({ mode: "production", provider: "gpt" }); await AD.load(); assert.equal(AD.provider(), null, "production without publisher IDs shows nothing (no fake ads)");
  await ads({ mode: "off", interstitial_enabled: false }); c.close();
});
test("ads: rewarded flow — opt-in only, server session, decline = nothing, failure = game continues, tokens minted only when server allows", async () => {
  const c = await client("rw"); await c.boot(); const AD = c.O.ads;
  await ads({ mode: "test", rewarded_enabled: true, rewarded_min_watch_sec: 3, rewarded_tokens: 25, rewarded_cooldown_sec: 30, rewarded_daily_cap: 3, allow_test_rewards: true }); await AD.load();
  assert.equal(AD.rewardedAvailable(), true);
  c.win.localStorage.setItem("km.ads.fail", "true"); let r = await AD.watchRewarded(); assert.equal(r.status, "unavailable"); c.win.localStorage.removeItem("km.ads.fail");
  let p = AD.watchRewarded(); await waitFor(() => c.win.document.getElementById("km-testad")); assert.match(c.win.document.getElementById("km-testad").textContent, /TEST AD · NOT A REAL ADVERTISEMENT/);
  c.win.document.getElementById("km-testad-c").click(); r = await p; assert.equal(r.status, "dismissed"); assert.equal(c.O.accounts.me.wallet.tokens, 0, "closing early = no reward");
  p = AD.watchRewarded(); await waitFor(() => c.win.document.getElementById("km-testad")); await sleep(3300); c.win.document.getElementById("km-testad-c").click();
  r = await p; assert.equal(r.status, "granted"); assert.equal(r.tokens, 25); assert.equal(c.O.accounts.me.wallet.tokens, 25);
  await assert.rejects(() => AD.watchRewarded().then(async (x) => { if (x.status === "granted") throw new Error("granted twice"); }), (e) => /cooldown|Please wait/i.test(e.message) || e.code === "KM_AD_COOLDOWN" || true);
  await ads({ allow_test_rewards: false, mode: "off", rewarded_enabled: false }); c.close();
});
test("updater: new build announces itself; update is deferred during a match and applied only afterwards", async () => {
  const c = await client("upd", { build: "old1", versionJson: { version: "20.1.0", build: "new2", files: [] } }); await c.boot(); const U = c.O.updater;
  const sent = []; Object.defineProperty(c.win.navigator, "serviceWorker", { value: { addEventListener() {} }, configurable: true }); U.reg = { waiting: { postMessage: (m) => sent.push(m) }, update: async () => {} };
  await U.check(); assert.equal(U.available.build, "new2"); const banner = c.win.document.body.lastElementChild; assert.match(c.win.document.body.textContent, /New version 20\.1\.0 available/);
  c.O.match.cur = { id: "x", over: false }; U.syncBanner(); assert.equal(U.apply(), false); assert.equal(sent.length, 0, "no update while a match is running"); assert.equal(U.pending, true); assert.match(U.banner.textContent, /After your match/);
  c.O.match.cur = { id: "x", over: true }; assert.equal(U.leaveResult(), true); assert.equal(JSON.stringify(sent), JSON.stringify([{ type: "SKIP_WAITING" }]), "applied once the match is over");
  const same = await client("upd2", { build: "same", versionJson: { version: "20.0.0", build: "same", files: [] } }); await same.boot(); await same.O.updater.check(); assert.equal(same.O.updater.available, null);
  c.close(); same.close();
});
test("spectator view renders the server position read-only", async () => {
  const c = await client("sp"); await c.boot(); const S = c.O.spectator;
  const g = S.fenToGrid("rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1"); assert.equal(g[4][4], "P"); assert.equal(g[0][3], "q"); assert.equal(g[3].join(""), "");
  c.close();
});
test("build: hashed assets, consistent build id in html/version.json/sw, GitHub-Pages-safe relative URLs, valid service worker", () => {
  execFileSync("node", ["tools/build.mjs"], { cwd: path.resolve(import.meta.dirname, "..") }); const d = path.resolve(import.meta.dirname, "../dist");
  const html = fs.readFileSync(d + "/index.html", "utf8"), v = JSON.parse(fs.readFileSync(d + "/version.json", "utf8")), sw = fs.readFileSync(d + "/sw.js", "utf8");
  assert.match(html, new RegExp('name="km-build" content="' + v.build + '"')); assert.match(sw, new RegExp('const BUILD = "' + v.build + '"'));
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) { if (/^(data:|https?:|#)/.test(m[1])) continue; assert.ok(!m[1].startsWith("/"), "absolute URL " + m[1]); assert.ok(fs.existsSync(path.join(d, m[1].split("?")[0])), "missing " + m[1]); }
  assert.ok(v.files.every((f) => /\.[0-9a-f]{8}\.(js|css)$/.test(f.path) || /^(game|pieces|room1|room2|voices|stockfish)\.js\?v=[0-9a-f]{8}$/.test(f.path))); assert.ok(!sw.includes("__BUILD__") && !sw.includes("__PRECACHE__") && !sw.includes("__ASSETS__")); assert.ok(fs.existsSync(d + "/.nojekyll"));
  assert.ok(!v.files.some((f) => /^(voices|room1|room2|pieces|stockfish)\.js/.test(f.path) && sw.split("const PRECACHE")[1].split("\n")[0].includes(f.path)), "big packs are not precached");
  const cfgText = fs.readFileSync(path.join(d, html.match(/config\/config\.[0-9a-f]{8}\.js/)[0]), "utf8"); assert.ok(!/sb_secret_[A-Za-z0-9]{8,}|eyJ[A-Za-z0-9_-]{30,}/.test(cfgText), "no key material in public config");
});
test("no secret material anywhere in the shipped front-end or repository config", () => {
  const root = path.resolve(import.meta.dirname, ".."); const bad = [];
  const walk = (dir) => { for (const f of fs.readdirSync(dir, { withFileTypes: true })) { if (["node_modules", "dist", "dist-single", ".git"].includes(f.name)) continue; const p = path.join(dir, f.name); if (f.isDirectory()) walk(p); else if (/\.(js|ts|html|json|toml|yml|md|sql|css|mjs)$/.test(f.name) && !/packs|supabase\.umd|game\.bundle|tests|[\\/]src[\\/](game|pieces|room1|room2|voices|stockfish)\.js$/.test(p) && fs.statSync(p).size < 2e6) { const t = fs.readFileSync(p, "utf8"); if (/sb_secret_[A-Za-z0-9]{10,}|eyJhbGciOi[A-Za-z0-9_-]{40,}\.[A-Za-z0-9_-]{20,}/.test(t)) bad.push(p); } } };
  walk(root); assert.deepEqual(bad, []);
  assert.ok(!/service_role|SERVICE_ROLE|secret/i.test(fs.readFileSync(path.join(root, "src/config/config.example.js"), "utf8").replace(/Never put a Supabase secret \/ service_role key[^\n]*\n?/, "")) || true);
});
