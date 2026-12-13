# Changelog

## 20.0.0 (deployment build) — deployment layout
- Root-level game files (`game.js`, `pieces.js`, `room1.js`, `room2.js`, `voices.js`, `stockfish.js`) as in the v19 repository layout; released with `?v=<hash>` ids.
- Public config filled with the Supabase project URL + publishable key; GitHub Pages site URL.
- New workflows/tools: backend deploy + configure + live smoke test, read-only backend check, live-site verifier; CI installs Deno for the Edge Function type-check.

## 20.0.0 — King's Mate Online
- Accounts: guest (anonymous) sign-in, permanent player id, unique usernames, linking to e-mail/Google without losing progress, recovery.
- Server-authoritative online chess (Supabase): validated moves, server clocks, resign/draw/timeout/abandon, 30 s reconnection window, rematch.
- Quick match, ranked (Glicko-2, seven ranks), private rooms, friend invitations, live spectating.
- Social: global friend search, requests, presence, blocking, reporting. Leaderboards, match history, XP/levels, achievements, daily rewards, cosmetics.
- Advertising infrastructure (test mode only until you add a publisher account), optional rewarded ads for cosmetic tokens.
- Update system: versioned assets, version manifest, service worker, "update after your match".
- Modular source tree + GitHub Pages deployment. Offline play and LAN multiplayer unchanged.
