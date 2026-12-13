# Architecture

## Layers
```
Browser (static files)                       Supabase
┌───────────────────────────────┐            ┌──────────────────────────────────────────────┐
│ 3D engine bundle  ◄─ bridge ─►│ match.js   │ Auth (anonymous → permanent)                 │
│ KM shell (LAN, identity, UI)  │  ───────►  │ PostgREST RPC  → SECURITY DEFINER SQL         │
│ online hub UI / modules       │  submit-move│ Edge Function submit-move (chess.js rules)   │
│ ads manager, updater, SW      │  ◄───────  │ Realtime: private channels (RLS-authorised)  │
└───────────────────────────────┘ broadcast  │ pg_cron sweeper every 30 s                   │
                                             └──────────────────────────────────────────────┘
```
LAN and Online are **separate providers** behind the same KM shell. LAN never touches Supabase; online never touches the LAN hub.
Offline/AI/local games are never reported to the server, so they can never be mistaken for verified online results.

## The authoritative move path
1. The 3D engine plays the move locally (instant feedback) and sends `{t:"m",n,f,to,p,k}` into the *adapter* created by `js/online/match.js`.
2. The adapter calls the Edge Function `submit-move` with `{match_id, expected_ply, from, to, promotion}` and the player's JWT.
3. The function authenticates the JWT, rate-limits, loads the stored SAN history, replays it with chess.js, checks it is that player's turn and the move is legal, derives the outcome (mate/stalemate/insufficient/threefold/50-move) and calls the SQL function `svc_apply_move`.
4. `svc_apply_move` (callable only by the service role) locks the match row, re-checks status/turn/ply, computes the clock from **server time** (`clock_timestamp() - last_move_at`), refuses a move made after the flag fell, stores the move + FEN, and publishes `move` (and `ended`) to the private channel `match:<id>` with `realtime.send`.
5. The opponent's adapter feeds the broadcast move to *their* engine. Every move carries the authoritative clocks, so engines are re-synchronised each ply.
6. If the server and a client ever disagree (rejection, gap in ply numbers, reconnect, tab wake-up) the controller fetches `get_match` and re-sends the engine a `start` message with the server's PGN and clocks: **the server state always wins.**

Everything that does not need chess rules (resign, draw, timeout claim, abandon claim, heartbeat, rematch…) is plain SQL called with the player's JWT; identity always comes from `auth.uid()`, never from a parameter.

### Engine bridge
The only change to the original engine bundle is four additions to `window.__KMBridge` (`end`, `snap`, `notice`, `menu`) — see `tools/verify-split.py`, which proves every other byte of the original blocks is identical. The engine's LAN protocol is reused unchanged for online play.

## Clocks, timeouts, disconnects (no game server needed)
Chess is turn-based, so nothing has to *run* between moves: the clock is a timestamp + remaining milliseconds, evaluated on demand.
- A client whose engine flags calls `claim_timeout`; the **server** decides (`KM_NOT_EXPIRED` → the client resyncs).
- Both clients send `match_heartbeat` every 5 s. If an opponent is silent for > 30 s the other client calls `claim_abandon` (server re-checks). During the window the match is preserved and a reconnecting player gets the full position and live clocks (`get_match` / `active_match`).
- `svc_sweep()` (pg_cron, every 30 s) finishes timeouts/forfeits nobody claimed, aborts matches nobody started (60 s), expires invitations/rooms/rematches and prunes bookkeeping.
- Games that end by resign/timeout/abandon before ply 4, or abort, record **no result, rating or XP**.
**When you would need a dedicated server:** sub-second timeout precision, in-game chat, tournaments with hundreds of simultaneous boards, or if pg_cron is unavailable on your plan. The SQL API is already the single place that mutates a match, so a Node/Go service could replace the sweeper/validator without changing the client.

## Matchmaking
`queue_join` upserts the caller into `queue_entries`; `try_match` runs under a per-queue advisory lock, skips blocked/stale entries and pairs by closest rating. Ranked window = ±100 widening by 25 every 5 s of the longer wait (max ±800). The client polls `queue_poll` every 3 s (which also retries pairing) *and* listens for `match_found` on its private channel. Primary key on `active_players` makes "two matches at once" impossible even under races.

## Ratings, ranks, XP
- **Glicko-2** (Glickman 2013), one game per rating period, start 1000 / RD 350 / σ 0.06 / τ 0.5, RD grows with inactivity. Chosen over Elo because new/returning players converge quickly (large RD → big early swings, small later) and the rating carries its own uncertainty, which drives placement and the leaderboard gate. The PL/pgSQL is tested against the worked example in the paper and against an independent JS implementation.
- **Seven ranks:** Pawn (<1000), Knight 1000, Bishop 1200, Rook 1400, Queen 1600, King 1800, Grandmaster 2000+; three divisions (III→I) in each tier below Grandmaster. 10 placement matches before a rank is shown. Promotion is immediate; demotion needs 25 points below the tier floor (shield).
- Only `mode = ranked` matches change rating, only via `finalize_match`, only once (`rating_history` unique per player+match), and only for the first 3 games per opponent pair per 24 h.
- **XP is separate**: 20 (+10 ranked) per completed match, +20 win/+10 draw, +10 for delivering checkmate, scaled 100 %/50 %/25 %/0 % for repeat opponents the same day, 600/day cap on match XP, nothing for games shorter than 8 plies, independent of game length. Level n needs 50·n·(n−1) XP (cap 100). Level-ups pay tokens; achievements, daily rewards and challenges are server-side and idempotent.

## Spectators
Public matches (`quick`, `ranked`) are watchable by any signed-in player through `list_live_matches` / `spectate_match` and read-only Realtime access. Private/friend matches are never listed or readable (RLS + Realtime policy). Spectators cannot submit moves, resign, or use Presence.

## Updates
See RELEASING.md. Short version: every file is content-hashed, `index.html` is the only unhashed entry, `version.json` + a waiting service worker announce releases, and the update is applied only outside matches. The database is never rebuilt: migrations are additive, and the server enforces a minimum client version (`client.min_supported`).

## Why one large game bundle remains
`game.js` contains three.js, the chess library, the rules glue and the game, minified together without a source map. It cannot be safely split into renderer / chess / state files without the original sources. It is isolated behind the bridge, everything new lives in separate modules, and if you have the original source project the bridge contract (`attach/legacy/inMatch/me/onEnd/end/snap/notice/menu`) is all a refactor has to preserve.
