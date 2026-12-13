#!/usr/bin/env node
/* Tiny static server for local testing:  node tools/serve.mjs [dir=dist] [port=8080]   (service workers need http://localhost or https) */
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const dir = path.resolve(process.argv[2] || "dist"), port = +(process.argv[3] || 8080);
const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml" };
http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(dir, p); if (!f.startsWith(dir) || !fs.existsSync(f)) { r.writeHead(404); return r.end("not found"); }
  r.writeHead(200, { "Content-Type": T[path.extname(f)] || "application/octet-stream", "Cache-Control": f.endsWith("version.json") || f.endsWith("index.html") || f.endsWith("sw.js") ? "no-cache" : "public, max-age=31536000, immutable" }); fs.createReadStream(f).pipe(r); }).listen(port, () => console.log("serving", dir, "on http://localhost:" + port));
