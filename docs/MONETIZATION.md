# Monetization (advertising) — what is built, what you must supply

## Which Google product?
"Google Ads" is for *buying* advertising. Earning money from ads shown in your game needs a **publisher** product:
| Product | What it is | Fit for King's Mate |
|---|---|---|
| **Google Ad Manager + Google Publisher Tag (GPT)** | Ad server; supports *rewarded* web ad slots (`defineOutOfPageSlot(..., REWARDED)`, events `rewardedSlotReady / rewardedSlotGranted / rewardedSlotClosed`) and normal banner slots | Good for rewarded + banner. Needs an Ad Manager account, a rewarded ad unit and demand set up; rewarded web ads need mobile-optimised pages. |
| **AdSense for Games — H5 Games Ads (Ad Placement API: `adBreak` / `adConfig`)** | Approval-based programme for HTML5 games: interstitials (`next`, `browse`…) and rewarded (`reward`), test mode via `data-adbreak-test="on"` | Best match for interstitials between matches and rewarded. Needs an AdSense account **and** approval for the H5 Games Ads programme. |
Both are implemented as providers behind one interface. Choose with `update public.ad_config set provider='gpt'|'adsense_h5'`.
I read Google's current documentation while building this; **re-check it when you activate** (APIs, programme requirements and policies change). Google states that server-side reward verification is not available for web rewarded ads — see SECURITY.md.

## What the code does (src/js/monetization/ads.js + SQL)
- `public.ad_config` (one row, remotely changeable, no release needed): `mode` (`off`/`test`/`production`), `provider`, per-format enable flags, `first_match_free`, `interstitial_cooldown_sec`, `interstitial_max_per_session`, `min_matches_between`, reward size/daily cap/cooldown/minimum watch time, `allow_test_rewards`.
- **Placements:** an optional banner on the Play tab; an interstitial only when the player *leaves the result screen* (never earlier); a rewarded opt-in in the Rewards tab.
- **Never** during a match, matchmaking search, match loading, reconnection, or the checkmate/result presentation (`ads.block()` + checks of `match.cur` and `mm.phase`), and never in a hidden tab. Nothing after the first match, never after every match (cooldown + minimum matches + per-session cap, all server-configurable). Losing an AI game triggers nothing; no ad is ever required to play, retry or keep progress.
- **Rewarded:** the player sees the reward and chooses. Flow: `ad_reward_start` (server session) → provider shows the ad → provider "granted" event → `ad_reward_claim` (server checks session, minimum time, cooldown, daily cap, single use) → cosmetic tokens. Tokens only buy frames/badges/titles. No cash, no crypto, no transferable value, no ranked advantage, no loot boxes.
- If no ad is available (blocked script, no fill, provider error) the UI says so and nothing else changes.
- **Test mode:** a clearly-labelled "TEST AD · NOT A REAL ADVERTISEMENT" overlay (never uses real networks). It mints tokens only if `allow_test_rewards = true` (keep `false` in production). **Production mode never falls back to fake ads**: with no publisher IDs it shows nothing.

## Activation checklist (needs the adult account holder)
1. Create/approve the account (AdSense + H5 Games Ads approval, and/or Ad Manager with a rewarded ad unit).
2. Put the *public* identifiers in `src/config/config.js` (`ads.adsense.client = "ca-pub-…"` or `ads.gpt.rewardedAdUnitPath = "/NETWORK/unit"`). Do **not** invent IDs; leave them empty until issued.
3. Publish `ads.txt` at the site root as your ad product instructs.
4. Privacy policy + consent: if players in the EEA/UK/Switzerland can reach the game you need a Google-certified CMP; if children may play, configure child-directed treatment / restrict personalised ads as the programme requires. Not implemented here — it is a legal/account decision.
5. Test with `mode='test'`, then `mode='production'` with a small daily cap; watch for invalid-traffic warnings.
6. Fill your ad-policy review: no incentivising clicks, no ads that overlay controls, label rewarded ads clearly (the opt-in sheet does).
Nothing in this repository claims live ads are running.
