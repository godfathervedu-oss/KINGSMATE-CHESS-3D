/* KMOnline.ads — advertisement manager, provider interface, scheduler, rewarded-ad flow.
   Independent of the chess engine and of multiplayer networking: other modules only call block()/maybeInterstitial()/rewarded().

   Modes (server-side, table public.ad_config, changeable without a release):
     off         nothing is ever shown
     test        a clearly-labelled TEST overlay; mints no tokens unless the server allows it
     production  real providers; each needs YOUR approved publisher account IDs in config/config.js (nothing is invented here)
   Providers: "gpt" (Google Publisher Tag / Ad Manager: rewarded + banner) and "adsense_h5" (AdSense H5 Games Ads: interstitial + rewarded).
   Rules that can never be configured away: no ad during a match, matchmaking, match loading, reconnection or the result presentation;
   an unavailable ad never blocks the game; rewards are cosmetic only. */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const AD = O.ads = { cfg: null, blocked: new Set(), providers: {} };
  const SS = { get: (k, d) => { try { return JSON.parse(sessionStorage.getItem("km.ads." + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { sessionStorage.setItem("km.ads." + k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
  const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem("km.ads." + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem("km.ads." + k, JSON.stringify(v)); } catch (e) { /* ignore */ } } };

  AD.load = async () => { try { AD.cfg = await O.rpc("get_ad_config"); O.emit("ads"); } catch (e) { AD.cfg = null; } return AD.cfg; };
  AD.block = (reason, on) => { on ? AD.blocked.add(reason) : AD.blocked.delete(reason); };
  AD.isBlocked = () => AD.blocked.size > 0 || document.visibilityState === "hidden" || !!(O.match && O.match.cur && !O.match.cur.over) || (O.mm && O.mm.phase !== "idle");
  AD.mode = () => (AD.cfg ? AD.cfg.mode : "off");

  /* ------------------------------------------------------------------ providers */
  const loadScript = (src, attrs) => new Promise((res, rej) => { const s = document.createElement("script"); s.async = true; s.src = src; Object.keys(attrs || {}).forEach((k) => s.setAttribute(k, attrs[k])); s.onload = res; s.onerror = () => rej(new Error("ad script blocked")); document.head.appendChild(s); });
  const timeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r("timeout"), ms))]);

  /* TEST provider: an honest placeholder. It is NOT an advertisement and is never used in production mode. */
  AD.providers.test = {
    id: "test", available: () => !LS.get("fail", false),
    show(kind, secs) {
      return new Promise((resolve) => {
        if (LS.get("fail", false)) return resolve("unavailable");
        const o = document.createElement("div"); o.id = "km-testad"; o.setAttribute("role", "dialog");
        o.style.cssText = "position:fixed;inset:0;z-index:100010;background:rgba(0,0,0,.86);display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;color:#fff";
        let left = secs, done = false;
        o.innerHTML = '<div style="background:#1b1409;border:2px dashed #c9a24a;border-radius:14px;padding:22px 26px;max-width:340px;text-align:center"><div style="font:700 12px system-ui;letter-spacing:.14em;color:#f3d98a">TEST AD · NOT A REAL ADVERTISEMENT</div><div style="margin:14px 0;font-size:15px;opacity:.85">' + (kind === "rewarded" ? "Rewarded ad placeholder" : "Interstitial placeholder") + '</div><div id="km-testad-t" style="font:700 28px system-ui"></div><div style="margin-top:14px;display:flex;gap:10px;justify-content:center"><button id="km-testad-c" style="padding:9px 16px;border-radius:8px;border:1px solid #c9a24a;background:#2a1f0e;color:#f3d98a;font:600 14px system-ui"></button></div></div>';
        document.body.appendChild(o); const t = o.querySelector("#km-testad-t"), c = o.querySelector("#km-testad-c");
        const end = (r) => { if (done) return; done = true; clearInterval(iv); o.remove(); resolve(r); };
        const paint = () => { t.textContent = left > 0 ? left + "s" : "Done"; c.textContent = left > 0 ? (kind === "rewarded" ? "Close (no reward)" : "Skip in " + left + "s") : (kind === "rewarded" ? "Claim reward" : "Continue"); c.disabled = kind !== "rewarded" && left > 0; };
        const iv = setInterval(() => { left--; paint(); }, 1000); paint();
        c.onclick = () => end(kind === "rewarded" ? (left <= 0 ? "granted" : "dismissed") : "closed");
      });
    },
    interstitial() { return this.show("interstitial", 5); },
    rewarded(minWatch) { return this.show("rewarded", Math.max(3, minWatch || 5)); },
    banner(box) { box.innerHTML = '<div style="border:1px dashed #c9a24a;border-radius:8px;padding:10px;text-align:center;font:600 12px system-ui;color:#f3d98a;opacity:.85">TEST BANNER · not a real advertisement</div>'; return Promise.resolve("shown"); }
  };

  /* Google Publisher Tag — rewarded + banner. Web rewarded ads have no server-side verification (Google: app-only feature). */
  AD.providers.gpt = {
    id: "gpt", ready: null,
    conf: () => (O.cfg.ads && O.cfg.ads.gpt) || {},
    available() { return !!(this.conf().rewardedAdUnitPath || this.conf().bannerAdUnitPath); },
    boot() { if (this.ready) return this.ready; window.googletag = window.googletag || { cmd: [] }; return (this.ready = loadScript("https://securepubads.g.doubleclick.net/tag/js/gpt.js").then(() => true)); },
    async interstitial() { return "unavailable"; },
    async rewarded() {
      const path = this.conf().rewardedAdUnitPath; if (!path) return "unavailable";
      try { await this.boot(); } catch (e) { return "unavailable"; }
      return timeout(new Promise((resolve) => {
        googletag.cmd.push(() => {
          let granted = false, slot = null; const gt = googletag, ps = gt.pubads();
          const fin = (r) => { try { ps.removeEventListener("rewardedSlotReady", onReady); ps.removeEventListener("rewardedSlotGranted", onGrant); ps.removeEventListener("rewardedSlotClosed", onClose); if (slot) gt.destroySlots([slot]); } catch (e) { /* ignore */ } resolve(r); };
          const onReady = (ev) => { try { ev.makeRewardedVisible(); } catch (e) { fin("unavailable"); } };
          const onGrant = () => { granted = true; };
          const onClose = () => fin(granted ? "granted" : "dismissed");
          slot = gt.defineOutOfPageSlot(path, gt.enums.OutOfPageFormat.REWARDED);
          if (!slot) return fin("unavailable");
          slot.addService(ps); ps.addEventListener("rewardedSlotReady", onReady); ps.addEventListener("rewardedSlotGranted", onGrant); ps.addEventListener("rewardedSlotClosed", onClose);
          gt.enableServices(); gt.display(slot);
        });
      }), 12000).then((r) => (r === "timeout" ? "unavailable" : r));
    },
    async banner(box) {
      const c = this.conf(); if (!c.bannerAdUnitPath) return "unavailable"; try { await this.boot(); } catch (e) { return "unavailable"; }
      box.id = box.id || "km-banner"; googletag.cmd.push(() => { const s = googletag.defineSlot(c.bannerAdUnitPath, c.bannerSize || [320, 50], box.id); if (!s) return; s.addService(googletag.pubads()); googletag.enableServices(); googletag.display(box.id); }); return "shown";
    }
  };

  /* AdSense H5 Games Ads (Ad Placement API: adBreak/adConfig) — interstitial ("next") + rewarded ("reward"). */
  AD.providers.adsense_h5 = {
    id: "adsense_h5", ready: null,
    conf: () => (O.cfg.ads && O.cfg.ads.adsense) || {},
    available() { return !!this.conf().client; },
    boot() {
      if (this.ready) return this.ready; const client = this.conf().client; window.adsbygoogle = window.adsbygoogle || [];
      window.adBreak = window.adConfig = function (o) { window.adsbygoogle.push(o); };
      this.ready = loadScript("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(client), { "data-ad-frequency-hint": "30s", crossorigin: "anonymous" }).then(() => { window.adConfig({ preloadAdBreaks: "on", sound: "on" }); return true; }); return this.ready; },
    async interstitial() {
      if (!this.available()) return "unavailable"; try { await this.boot(); } catch (e) { return "unavailable"; }
      return timeout(new Promise((resolve) => window.adBreak({ type: "next", name: "between_matches", adBreakDone: (i) => resolve(i && i.breakStatus === "viewed" ? "closed" : "unavailable") })), 8000).then((r) => (r === "timeout" ? "unavailable" : r)); },
    async rewarded() {
      if (!this.available()) return "unavailable"; try { await this.boot(); } catch (e) { return "unavailable"; }
      return timeout(new Promise((resolve) => { let granted = false;
        window.adBreak({ type: "reward", name: "cosmetic_tokens", beforeReward: (show) => show(), adViewed: () => { granted = true; }, adDismissed: () => resolve("dismissed"),
          adBreakDone: (i) => resolve(granted ? "granted" : i && i.breakStatus === "dismissed" ? "dismissed" : "unavailable") }); }), 15000).then((r) => (r === "timeout" ? "unavailable" : r)); },
    async banner() { return "unavailable"; }
  };

  AD.provider = () => {
    const m = AD.mode(); if (m === "off" || !AD.cfg) return null;
    if (m === "test") return AD.providers.test;
    const p = AD.providers[AD.cfg.provider]; return p && p.id !== "test" && p.available() ? p : null;        // production never falls back to fake ads
  };

  /* ------------------------------------------------------------------ scheduler (interstitials between completed matches) */
  AD.noteMatchEnd = () => { SS.set("matches", SS.get("matches", 0) + 1); SS.set("since", SS.get("since", 0) + 1); };
  AD.canInterstitial = () => {
    const c = AD.cfg, p = AD.provider(); if (!c || !p || !c.interstitial_enabled || AD.isBlocked()) return false;
    const total = SS.get("matches", 0); if (c.first_match_free && total < 2) return false;           // nothing after the very first match
    if (SS.get("since", 0) < c.min_matches_between) return false;
    if (SS.get("shown", 0) >= c.interstitial_max_per_session) return false;
    if (Date.now() - SS.get("last", 0) < c.interstitial_cooldown_sec * 1000) return false;
    return true;
  };
  /** Called only when the player leaves the result screen. Resolves when the ad is gone (or immediately if skipped). */
  AD.maybeInterstitial = async (placement) => {
    AD.noteMatchEnd(); if (!AD.canInterstitial()) return "skipped";
    const p = AD.provider(); let r = "unavailable"; try { r = await p.interstitial(placement); } catch (e) { r = "unavailable"; }
    if (r !== "unavailable") { SS.set("shown", SS.get("shown", 0) + 1); SS.set("last", Date.now()); SS.set("since", 0); }
    return r;
  };

  /* ------------------------------------------------------------------ rewarded (explicit opt-in only; never after a loss, never forced) */
  AD.rewardedAvailable = () => { const c = AD.cfg; return !!(c && c.mode !== "off" && c.rewarded_enabled && AD.provider() && !AD.isBlocked()); };
  AD.watchRewarded = async () => {
    if (!AD.rewardedAvailable()) throw new O.KMError("KM_AD_DISABLED");
    const s = await O.rpc("ad_reward_start", { p_placement: "rewarded_menu" });            // server-issued single-use session
    const p = AD.provider(); const res = await p.rewarded(s.min_watch_s);
    if (res === "unavailable") return { status: "unavailable" };
    if (res !== "granted") return { status: "dismissed" };
    const c = await O.rpc("ad_reward_claim", { p_session: s.session });                    // server enforces time/caps/duplicates
    if (!c.ok) return { status: "rejected", code: c.code };
    await O.accounts.reload().catch(() => {});
    return { status: "granted", tokens: c.tokens, balance: c.balance, test: c.test_mode };
  };
  AD.banner = async (box) => { const p = AD.provider(); if (!AD.cfg || !AD.cfg.banner_enabled || !p || AD.isBlocked()) return "off"; try { return await p.banner(box); } catch (e) { return "unavailable"; } };

  O.on("me", (me) => { if (me) AD.load(); });
  O.on("match:start", () => AD.block("match", true));
  O.on("match:end", () => AD.block("match", false));
})();
