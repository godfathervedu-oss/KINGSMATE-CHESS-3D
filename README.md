# King's Mate — v20 Online

3D chess (Three.js) with offline play, AI opponents, LAN multiplayer — and now accounts, global friends, matchmaking, ranked play,
private rooms, leaderboards, progression and an automatic update system, backed by **Supabase** and hosted as a static site (**GitHub Pages**).

```
src/                 the website (what players download) — the deployed site root has the same layout
  index.html           page shell; scripts/styles are listed in load order
  game.js              the original engine/renderer bundle (three.js + chess lib + game; unchanged except a documented bridge patch)
  pieces.js room1.js room2.js   original piece models / room models (base64 packs)
  voices.js            original voice clips
  stockfish.js         Stockfish engine + original audio/asset pack
  js/core/             menus, performance, skin, engine bridge (original)
  js/lan/              KM multiplayer shell (identity, LAN provider, UI) — original, plus extension hooks for the online hub
  js/online/           Supabase client, realtime, match controller (engine<->server), online UI, provider, spectator
  js/accounts/         guest/permanent accounts, linking, recovery
  js/social/           friends, requests, blocking, reports
  js/matchmaking/      queue, private rooms, invitations
  js/ranking/ progression/   rank + level display helpers (server is authoritative)
  js/monetization/     ad manager, providers (test / Google Publisher Tag / AdSense H5), scheduler, rewarded flow
  js/updates/          version polling + service-worker update flow
  config/              config.example.js (copy to config.js)
supabase/
  migrations/          the complete database (tables, RLS, functions, realtime policies, cron) — additive, versioned
  functions/           Edge Functions: submit-move (server-side chess validation), delete-account
  tests/               test-only Supabase shim (never applied to a real project)
tests/               58 automated tests (SQL, rules, Glicko-2 vs the paper, end-to-end with two clients, ads, updater, build)
tools/               build.mjs (version ids + manifest + service worker), serve.mjs, verify-split.py, supabase-configure.mjs, smoke-online.mjs, verify-deploy.mjs
docs/                SETUP, ARCHITECTURE, SECURITY, MONETIZATION, RELEASING, STATUS, TEST_REPORT
.github/workflows/   CI, Pages deploy, manual Supabase deploy (migrations + functions + settings + live smoke test), read-only backend check
.nojekyll is generated into the deployed site by the build
```

## Quick start
```bash
npm ci                         # dev tools only; the game itself has no runtime dependencies
cp src/config/config.example.js src/config/config.js     # add your Supabase URL + publishable key (see docs/SETUP.md)
npm run build                  # -> dist/   (static site)
node tools/serve.mjs dist 8080 # http://localhost:8080
npm test                       # needs a local PostgreSQL, see docs/TESTING in TEST_REPORT.md
```
Read **docs/STATUS.md** first: it lists exactly what is done, what was tested, and what still needs *your* accounts and credentials.

## Live site
https://godfathervedu-oss.github.io/KINGSMATE-CHESS-3D/ — deployed by the *Deploy to GitHub Pages* workflow on every push to `main`.
Root game files are served under their plain names with a `?v=<hash>` release id (e.g. `game.js?v=a7bb096f`); the other scripts/styles carry the hash in the file name.

*(Original repository description: "An immersive 3D chess game featuring cinematic visuals, customizable gameplay, and cross-platform ambitions.")*
