/* King's Mate service worker (generated per build by tools/build.mjs; the build id and file lists below are filled in at build time).
   - index.html: from this build's cache, so it opens offline or on a bad network; new releases arrive as a new worker
   - hashed assets (name.<hash>.js/css, or root files with ?v=<hash>): cache-first. A build's files are never mixed with another build's index.html.
   - a new worker WAITS; it only takes over after the page asks (js/updates/updater.js) — never in the middle of a match.
   - Supabase / Google / realtime traffic is never intercepted. */
const BUILD = "__BUILD__";
const PRECACHE = __PRECACHE__;
const CORE = "km-core-" + BUILD, ASSETS = "km-assets";
self.addEventListener("install", (e) => { e.waitUntil((async () => {
  const page = await fetch("index.html", { cache: "reload" });
  if (!page.ok || !(await page.clone().text()).includes('content="' + BUILD + '"')) throw new Error("server not on this build yet");
  const c = await caches.open(CORE); await c.put("index.html", page.clone()); await c.put("./", page);
  await c.addAll(PRECACHE.filter((u) => u !== "./" && u !== "index.html"));
  const a = await caches.open(ASSETS); for (const u of __ASSETS__) if (!(await a.match(u))) await a.add(u);   // big packs, one by one, so a retry resumes
  await self.skipWaiting();   // a broken saved build must be replaceable without any tap; open pages are not reloaded
})()); });
self.addEventListener("message", (e) => { if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("km-core-") && k !== CORE) await caches.delete(k);
  const keep = new Set(PRECACHE.concat(__ASSETS__).map((u) => new URL(u, self.registration.scope).href)), a = await caches.open(ASSETS);
  for (const r of await a.keys()) if (!keep.has(r.url)) await a.delete(r);                   // drop assets no current file refers to
  await self.clients.claim(); })()); });
const HASHED = /\.[0-9a-f]{8}\.(?:js|css)$/;
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return; const u = new URL(r.url); if (u.origin !== self.location.origin) return;
  if (u.pathname.endsWith("/version.json")) return;                                          // always live
  if (r.mode === "navigate" && (u.pathname.endsWith("/") || u.pathname.endsWith("/index.html"))) {
    e.respondWith(caches.open(CORE).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  if (HASHED.test(u.pathname) || __ASSETS__.some((a) => (u.pathname + u.search).endsWith(a))) {
    e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(ASSETS).then((c) => c.put(r, cp)); } return res; }))); }
});
