# STATUS — what is done, what was tested, what you must do

Legend: ✅ implemented and covered by automated tests here · 🟡 implemented, only verifiable in your real environment · ⛔ needs something from you.

## Implemented
| Area | State | Evidence / note |
|---|---|---|
| Modular repo, GitHub-Pages-safe build, hashed assets, version manifest, service worker | ✅ | `tests/frontend_units` build test; split proven byte-identical (`tools/verify-split.py`: 14/16 blocks identical, 2 patched as documented) |
| Original game/assets/offline play/AI/local/LAN | ✅ code preserved | engine bundle untouched except `__KMBridge` +4 hooks; LAN provider untouched. **I could not run the 3D game here (no GPU/browser) — see "not tested".** |
| Database (32 tables, RLS on every one, 63 API functions, 35 policies, versioned migrations) | ✅ | applied to PostgreSQL 16 in tests; privilege-denial tests |
| Guest accounts, permanent id, usernames (impersonation-safe), profiles, linking | ✅ DB + client logic / 🟡 real e-mail/Google flows | linking preserves user id (tested); e-mail delivery, Google OAuth need your Supabase config |
| Friends, requests, blocking, reports, search by name/ID, presence | ✅ | SQL tests + client e2e |
| Server-authoritative moves (chess.js in Edge Function + SQL clocks) | ✅ | two simulated clients, illegal/stale/tampered moves, castling/e.p./promotion/mate/stalemate/repetition |
| Quick match, ranked match (widening window), private rooms, friend invites, rematch | ✅ | SQL + e2e |
| 30 s reconnection, heartbeat, forfeit, timeouts, sweeper, resume after reload | ✅ | SQL + e2e (reload resumes same match) |
| Glicko-2, seven ranks, placements, demotion shield, rating history | ✅ | paper example + 300 random cases vs reference |
| XP, levels, achievements, daily reward, challenges, cosmetics, tokens | ✅ | SQL tests |
| Leaderboards (7 categories, pagination, live ping + polling) | ✅ | SQL + UI |
| Match history & statistics | ✅ | SQL + UI |
| Spectating public matches (read-only 2D viewer) | ✅ | SQL/RLS tests; viewer unit-tested for FEN rendering only |
| Ads: manager, providers, scheduler, rewarded flow, remote config | ✅ test mode / 🟡 real providers | production code paths for GPT/AdSense written from docs but **never run against Google** |
| Update system | ✅ logic / 🟡 real service-worker behaviour in browsers | updater logic tested in jsdom; SW generated + syntax-checked |
| CI, Pages deploy, manual Supabase deploy workflows | ✅ files / 🟡 never executed | need your repository |

## Not tested (be aware)
- The full game in a real browser or on a phone/TV: WebGL, touch controls, graphics presets, camera modes, audio, performance. The e2e tests use a stand-in engine that speaks the engine's message protocol.
- Anything against a **hosted** Supabase project: real Auth e-mails, Google OAuth, hosted Realtime delivery/latency, Edge Function cold starts, pg_cron, CAPTCHA, your rate limits. (Locally: real PostgreSQL + the real SQL + the real Edge handler; the Supabase client library, PostgREST and Realtime *services* were simulated.)
- Two **physical** devices on two networks.
- Google ads (no account exists), Safari/iOS service-worker behaviour, accessibility, localisation.
- Load/concurrency beyond a handful of simultaneous matches.

## What needs your credentials / accounts
| Needs | For |
|---|---|
| Supabase project + publishable key (docs/SETUP.md §1–4) | everything online |
| Google OAuth client (optional) | "Link/Sign in with Google" |
| GitHub repository (you create/push) | Pages, CI |
| Approved AdSense (H5 Games Ads) and/or Ad Manager account + `ads.txt`, consent/CMP | real ads |
| Hosting beyond GitHub Pages | not required — no dedicated game server is needed for this design (see ARCHITECTURE.md for when you would) |

## Before public deployment
Do the checklist in SETUP.md §6; run the two-device and disconnect tests on real devices; decide moderation duty; add privacy policy/contact.

## Known gaps / deliberate scope notes
- Cosmetics shipped: profile frames, badges, titles. Board/piece themes were *not* turned into purchasable unlocks, because gating the game's existing themes would remove existing functionality; the catalogue is data-driven for when you add new themed assets.
- Time controls are base time without increment (matches the engine's clock model): 1, 3, 5, 10, 15, 30 minutes.
- Imported LAN friends are not migrated to online friends (LAN identities are unverified local ids); the local name is used as the first-choice online username and the local id is stored as `legacy_local_id`.
- No in-game chat. Moderation is manual (SQL).
- The original `kingsmate-hub.js` (LAN relay) is not part of the file you gave me and is untouched/unbundled.

## Deployment status — 14 Dec 2026
- Verified live: 7 migrations, 32 tables with RLS, pg_cron `km-sweep`, both Edge Functions, private-only Realtime, auth URLs, two-guest Quick Match smoke test, live page load without JS errors.
- Not verified: two physical devices, touch/graphics/audio, e-mail linking and recovery, ranked on the live backend.
- Missing: Quick Match has no "play computer / keep searching / cancel" prompt when no opponent is found.
