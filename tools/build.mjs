#!/usr/bin/env node
/* King's Mate build: src/ -> dist/  (static site for GitHub Pages / any static host)
   - content-hashes every script/stylesheet (name.<8 hex>.ext) so browsers can never mix files of different releases
   - injects the build id + version, writes version.json (update manifest) and the service worker with its precache list
   - works from any sub-path (all URLs are relative), e.g. https://user.github.io/kings-mate/
   --single : additionally writes dist-single/kings-mate_v<version>_online_single.html (everything inlined, no service worker) */
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."), src = path.join(root, "src"), dist = path.join(root, "dist");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")); const VERSION = pkg.version;
const single = process.argv.includes("--single");
const hash = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
rm(dist); fs.mkdirSync(dist, { recursive: true });

let html = fs.readFileSync(path.join(src, "index.html"), "utf8");
if (!fs.existsSync(path.join(src, "config/config.js"))) fs.copyFileSync(path.join(src, "config/config.example.js"), path.join(src, "config/config.js"));
const refs = [...html.matchAll(/<(script)\s+src="([^"]+)"><\/script>|<link rel="stylesheet" href="([^"]+)">/g)].map((m) => ({ tag: m[0], url: m[2] || m[3] })).filter((r) => !/^(https?:)?\/\//.test(r.url));
const files = [], map = {};
for (const r of refs) {
  const buf = fs.readFileSync(path.join(src, r.url)); const h = hash(buf).slice(0, 8); const ext = path.extname(r.url);
  const flat = !r.url.includes("/") && ext === ".js";                          // root-level game files (game.js, pieces.js, room1.js, room2.js, voices.js, stockfish.js) keep their plain names;
  const out = flat ? r.url : r.url.slice(0, -ext.length) + "." + h + ext;        // their release id is a ?v=<hash> query instead, so a browser still can never mix two releases
  const url = flat ? out + "?v=" + h : out; fs.mkdirSync(path.dirname(path.join(dist, out)), { recursive: true }); fs.writeFileSync(path.join(dist, out), buf);
  map[r.url] = url; files.push({ path: url, size: buf.length, hash: h });
}
const buildId = hash(Buffer.from(files.map((f) => f.hash).join(""))).slice(0, 10);
for (const [from, to] of Object.entries(map)) html = html.replace(`"${from}"`, `"${to}"`);
html = html.replace("__VERSION__", VERSION).replace("__BUILD__", buildId);
fs.writeFileSync(path.join(dist, "index.html"), html);

const SMALL = 700 * 1024;                                                       // big model/audio packs are cached on demand, not precached
const precache = ["./", "index.html", ...files.filter((f) => f.size <= SMALL).map((f) => f.path)];
const assets = files.map((f) => f.path);
const sw = fs.readFileSync(path.join(src, "sw.js"), "utf8").replaceAll("__BUILD__", buildId).replace("__PRECACHE__", JSON.stringify(precache)).replaceAll("__ASSETS__", JSON.stringify(assets));
fs.writeFileSync(path.join(dist, "sw.js"), sw);
let notes = ""; try { notes = (fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8").split(/^## /m)[1] || "").split("\n").slice(1).join("\n").trim().slice(0, 600); } catch (e) { /* optional */ }
const manifest = { version: VERSION, build: buildId, released_at: new Date().toISOString(), notes, files: files.map(({ path: p, size, hash: h }) => ({ path: p, size, hash: h })) };
fs.writeFileSync(path.join(dist, "version.json"), JSON.stringify(manifest, null, 1));
fs.writeFileSync(path.join(dist, ".nojekyll"), "");
console.log(`built ${VERSION} (${buildId}) · ${files.length} files · ${(files.reduce((a, f) => a + f.size, 0) / 1048576).toFixed(1)} MB`);

if (single) {
  let one = fs.readFileSync(path.join(src, "index.html"), "utf8").replace("__VERSION__", VERSION).replace("__BUILD__", "dev");
  for (const r of refs) one = one.replace(r.tag, r.tag.startsWith("<script") ? () => "<script>" + fs.readFileSync(path.join(src, r.url), "utf8").replaceAll("</script", "<\\/script") + "</script>" : () => "<style>" + fs.readFileSync(path.join(src, r.url), "utf8") + "</style>");
  const d = path.join(root, "dist-single"); rm(d); fs.mkdirSync(d); const out = path.join(d, `kings-mate_v${VERSION}_online_single.html`); fs.writeFileSync(out, one); console.log("single file:", out, (one.length / 1048576).toFixed(1) + " MB");
}
fs.copyFileSync(path.join(src, "check.html"), path.join(dist, "check.html"));
fs.copyFileSync(path.join(src, "classic.html"), path.join(dist, "classic.html"));
// one.html: the current game as ONE file (no separate .js/.css, no service worker)
{ const rd = (u) => fs.readFileSync(path.join(dist, u.split("?")[0]), "utf8");
  let one = fs.readFileSync(path.join(dist, "index.html"), "utf8")
    .replace(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g, (m, u) => "<style>" + rd(u).replace(/url\((["']?)\.\.\//g, "url($1") + "</style>")
    .replace(/<script([^>]*?)\ssrc="([^"]+)"([^>]*)><\/script>/g, (m, a, u, b) => "<script" + a + b + ">" + rd(u).replace(/<\/script/gi, "<\\/script") + "</script>")
    .replace("<head>", () => '<head><script>if(navigator.serviceWorker)navigator.serviceWorker.register=()=>Promise.reject(new Error("off"))</script>');
  fs.writeFileSync(path.join(dist, "one.html"), one); }
