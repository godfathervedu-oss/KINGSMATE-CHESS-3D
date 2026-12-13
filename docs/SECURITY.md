# Security

## Principles
1. **The browser is untrusted.** The server derives user id from the JWT, clocks from its own time, legality from chess rules, results/ratings/XP/rewards from its own state.
2. **Default deny.** RLS is enabled on every table; `anon` has no privileges at all; `authenticated` has `SELECT` through RLS only (no insert/update/delete anywhere); every write happens inside `SECURITY DEFINER` functions with `search_path = ''`; internal functions live in `km_private` (not exposed by the API) and are not executable by players. `km_private.lockdown()` re-applies this — **run it at the end of every future migration.** The test suite proves these denials.
3. **No secrets in the front-end.** Only the publishable key and public ad-unit identifiers are in `config.js`. The service-role/secret key exists only inside Supabase Edge Function runtime. A test scans the repository and build output for key material.

## What is enforced where
| Concern | Control |
|---|---|
| Fake moves / illegal moves | `submit-move` replays history with chess.js; SQL re-checks turn, ply, status under a row lock; `match_moves` PK (match, ply) |
| Wrong player moves / spectators / outsiders | participant + turn check in SQL; Realtime has **no client INSERT policy except Presence on own match** |
| Client clocks | all clock math uses `clock_timestamp()`; engine clocks are display only and corrected on every move |
| Fake results, ratings, XP | only `finalize_match` writes them, idempotent, no client-callable path |
| Duplicate results | `rating_history` unique(user, match); `finalize_match` no-ops unless status is `active` |
| Self matches / double matches | `check (white_id <> black_id)`; `active_players` primary key |
| Rating farming | ≤3 rated games per pair per 24 h; XP decays to 0 for repeats; no XP < 8 plies; ranked needs a linked account (configurable) |
| Reward duplication | `reward_transactions` unique(user, reason, ref); wallet `check (tokens >= 0)`; claim functions lock the session/row |
| Rewarded-ad abuse | server-issued single-use session, minimum watch time, cooldown, daily cap, cosmetic-only value, test-mode ads mint nothing in production |
| Username impersonation | case-insensitive + look-alike skeleton unique index (`0→o, 1/i→l, 3→e, 5→s, 7→t, $→s, @→a`, separators removed), reserved-word filter |
| Enumeration / spam | per-user rate limits (`rate_limits`) on search, requests, queue, invites, rooms, rematch, reports, claims; request caps; blocked users look "not found" |
| Private data | players read only their own wallet, ratings detail, history, rooms, invitations; public profile data via `get_profile` only |
| Private rooms/matches | not listed, not spectatable, Realtime `match:*` read policy checks participant/spectator rights |
| Old clients | `queue_join` refuses versions below `client.min_supported` |
| Account deletion | `delete-account` anonymises profile + removes social data; matches stay (anonymised) |
| XSS | UI builds DOM with text nodes; the few `innerHTML` strings contain only escaped/fixed values; usernames are restricted to `[A-Za-z0-9_#@-]` by the database |

## Known limitations (honest list)
- **Guest abuse.** Anonymous sign-in is cheap. Enable CAPTCHA, and keep `requires_linked_account` for ranked. A determined person can still create many e-mail accounts; there is no device/IP reputation system.
- **Web rewarded ads cannot be cryptographically verified.** Google's server-side verification is an app feature, not available for web. A scripted client can claim a reward without watching an ad; the damage is capped (daily cap, cooldown, minimum time, cosmetic-only tokens).
- **Collusion / win-trading and engine assistance** are only mitigated by the farming limits; there is no engine-analysis cheat detection.
- **Timeout precision**: timeouts are decided exactly by the server clock *when evaluated*; a game nobody claims is closed by the sweeper within ≈30 s (pg_cron interval).
- **Background tabs / mobile sleep**: a browser that suspends the page stops heartbeats; after 30 s the opponent may claim a forfeit. This is by design but can surprise players on phones.
- **Realtime is best-effort**; a 5 s heartbeat catch-up and ply-gap detection recover missed messages.
- **Moderation is manual.** Reports are stored in `public.reports`; there is no moderator UI or auto-action. Banning = set `profiles.status`.
- **No chat** (intentionally: no abuse channel).
- E-mail templates, SMTP limits, OAuth consent screens and Auth rate limits are configured in your Supabase project, not in this repo.
- Supabase hosting limits (connections, Realtime messages/second, Edge invocations) apply to your plan.

## Reporting
Add a contact address / security.txt to the site before launch.
