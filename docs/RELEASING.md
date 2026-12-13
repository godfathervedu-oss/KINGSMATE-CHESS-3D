# Releasing updates (front-end and database are independent)

## Front-end release
1. Change files under `src/` (HTML pages, JS modules, CSS, models/packs, UI, settings…). New scripts/styles: add the tag to `src/index.html` in load order; new models/assets: add files and reference them from your code.
2. Bump `version` in `package.json`, add a section to `CHANGELOG.md` (first section becomes the update notes).
3. `git push` → the Pages workflow runs `node tools/build.mjs`:
   - every script/style gets a content hash in its file name (`css/main.<hash>.css`; the six root game files `game.js`, `pieces.js`, `room1.js`, `room2.js`, `voices.js`, `stockfish.js` keep their names and get `?v=<hash>`), so a browser can never mix files from two releases;
   - `version.json` (version, build id, per-file hashes) and a fresh `sw.js` are generated;
   - unchanged files keep their name, so players don't re-download the 35 MB packs.
4. Players who have the game open: `updater.js` polls `version.json` (5 min, and when the tab becomes visible). A *waiting* service worker + "New version available — Update" banner appear. During a match the button reads **After your match**; the update is applied when the player leaves the result screen. Players who reload normally always get the newest `index.html` (network-first) with matching hashed assets.

## Database release
- Add a new file `supabase/migrations/<timestamp>_<name>.sql`; never edit an applied one. Keep migrations **additive and backward compatible** (add columns with defaults, add functions, keep old function signatures until no client uses them). Finish with `select km_private.lockdown();`.
- Apply: `supabase db push` (or the manual *Deploy Supabase backend* workflow).
- Order for a breaking change: (1) ship backward-compatible DB, (2) ship the new front-end, (3) raise `client.min_supported` once most players updated. The server then answers old clients with `KM_CLIENT_OUTDATED` (shown as "please update").
- Rules for server logic changes: rating/XP formulas live in SQL (`finalize_match`, `km_private.glicko2`, `grant_xp`) — change them with a migration plus tests (`tests/sql_*.test.mjs`).

## Adding things later
| You want to add | Where |
|---|---|
| a new page / screen | new HTML or a module that registers into `KM.ext.online` (see `ui-core.js`) |
| new JS module | file in `src/js/<area>/` + script tag |
| new piece models / environments | add to the original asset packs flow, or new files + loader code; keep `verify-split.py` green for untouched originals |
| game modes | server: add a `mode` value (migration) + client launcher; engine hooks via `__KMBridge` |
| cosmetics / achievements / challenges | **data only**: `insert into public.cosmetics / achievements / daily_challenges …` — no release needed (frame colours are read from `style`) |
| new ad rules | `update public.ad_config …` — no release |

## Rollback
Pages: re-run an older workflow run / revert the commit (hashed files make the old site self-consistent). Database: write a forward migration (do not edit history).
