/* Online hub UI (part 2): RANKING, REWARDS, PROFILE panes and every dialog (sign-in/link, matchmaking, rooms, player cards, ads opt-in). */
(() => {
  "use strict";
  const O = window.KMOnline, KM = window.KM; if (!O || !KM || !KM.ext || !O.ui) return;
  const { h, ico, store } = KM.x, Bus = KM.Bus, UIs = KM.UI, U = O.ui, safe = U.safe, rerender = U.rerender;
  const me = () => O.accounts.me;
  const dbl = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const CATS = [["rating", "Rating"], ["wins", "Wins"], ["ranked_wins", "Ranked wins"], ["checkmates", "Checkmates"], ["matches", "Matches"], ["moves", "Moves"], ["xp", "XP"]];
  const PAGE = 25;

  /* ------------------------------------------------------------------ RANKING / LEADERBOARD */
  U.loadLB = async (quiet) => {
    const L = U.lb; if (L.busy) return; L.busy = true; if (!quiet) rerender();
    try { const r = await O.rpc("leaderboard", { p_category: L.cat, p_limit: PAGE, p_offset: L.page * PAGE }); L.rows = r.rows; L.me = r.me; } catch (e) { if (!quiet) U.err(e); }
    L.busy = false; rerender();
  };
  O.on("rt:leaderboard", dbl(() => { if (UIs.open && UIs.tab === "rank") U.loadLB(true); }, 4000));      // live updates without restarting
  setInterval(() => { if (UIs.open && UIs.mode === "online" && UIs.tab === "rank" && !document.hidden) U.loadLB(true); }, 30000);
  U.panes.rank = (ui) => {
    const L = U.lb, o = [], m = me();
    if (!L.rows && !L.busy) U.loadLB();
    o.push(h("div", { class: "chips" }, CATS.map(([k, t]) => ui.btn(t, { a: { class: "kbt" + (L.cat === k ? " kon" : "") }, f: () => { L.cat = k; L.page = 0; L.rows = null; U.loadLB(); } }))));
    if (L.cat === "rating") o.push(h("p", { class: "note", style: "text-align:center" }, "Only players who finished their " + window.KMRanks.PLACEMENT + " placement matches appear. Ratings change only in verified ranked online matches."));
    if (L.me) o.push(h("div", { class: "kcard", style: "border-left-color:#4ade80" }, h("h4", {}, "YOUR POSITION: #" + L.me.pos), h("p", {}, CATS.find((c) => c[0] === L.cat)[1] + ": " + L.me.value)));
    if (L.busy && !L.rows) o.push(h("div", { class: "em" }, h("div", { class: "sp2" })));
    else if (L.rows && !L.rows.length) o.push(ui.empty("globe", "NOBODY HERE YET", "Play online matches to appear on this board."));
    (L.rows || []).forEach((r) => o.push(U.prow(ui, r, { me: r.me, lead: h("div", { class: "lbpos" }, "#" + r.pos), val: h("div", { class: "lbval" }, String(r.value)), acts: ui.btn("View", { f: () => U.open("player", { id: r.id }) }) })));
    o.push(h("div", { class: "krow", style: "justify-content:center;margin-top:10px" }, ui.btn("◀ Prev", { d: L.page === 0 || L.busy, f: () => { L.page--; L.rows = null; U.loadLB(); } }), h("span", { class: "note" }, "Page " + (L.page + 1)), ui.btn("Next ▶", { d: !L.rows || L.rows.length < PAGE || L.busy, f: () => { L.page++; L.rows = null; U.loadLB(); } }), ui.btn("Refresh", { f: () => U.loadLB() })));
    return o;
  };

  /* ------------------------------------------------------------------ REWARDS (cosmetic only) */
  U.loadRewards = async () => {
    if (U.rwBusy) return; U.rwBusy = true;
    try { [U.daily, U.cos, U.ach] = await Promise.all([O.rpc("daily_state"), O.rpc("list_cosmetics"), O.rpc("my_achievements")]); await O.accounts.reload(); } catch (e) { U.err(e); }
    U.rwBusy = false; rerender();
  };
  U.panes.rewards = (ui) => {
    const o = [], m = me(); if (!U.daily && !U.rwBusy) U.loadRewards();
    const d = U.daily; o.push(h("div", { class: "kcard" }, h("h4", {}, "TOKENS"), h("div", { class: "tok", style: "font-size:24px" }, String(m.wallet.tokens)), h("p", {}, "Cosmetic tokens buy profile frames, badges and titles. They never affect ranked play or matchmaking.")));
    if (d) {
      o.push(ui.sh("Daily reward"), h("div", { class: "kcard" }, h("p", {}, d.reward_claimed ? "Claimed today · streak " + d.streak + " day(s). Come back tomorrow." : "Day " + (d.streak + 1) + " of your streak: +" + d.next_tokens + " tokens"),
        ui.btn(d.reward_claimed ? "Claimed" : "Claim reward", { a: { class: "kbt kpri" }, d: d.reward_claimed, f: safe(async () => { const r = await O.rpc("claim_daily_reward"); Bus.emit("note", "+" + r.tokens + " tokens (streak " + r.streak + ")"); await U.loadRewards(); }) })));
      o.push(ui.sh("Today's challenges"));
      d.challenges.forEach((c) => o.push(h("div", { class: "rw" }, h("div", { class: "n" }, h("b", {}, h("span", {}, c.title)), h("div", { class: "bar", style: "margin-top:6px" }, h("i", { style: "width:" + Math.round(100 * c.progress / c.target) + "%" })), h("div", { class: "st" }, c.progress + "/" + c.target + " · +" + c.xp + " XP · +" + c.tokens + " tokens")),
        ui.btn(c.claimed ? "Done" : c.progress >= c.target ? "Claim" : "…", { a: { class: "kbt" + (c.progress >= c.target && !c.claimed ? " kpri" : "") }, d: c.claimed || c.progress < c.target, f: safe(async () => { await O.rpc("claim_challenge", { p_id: c.id }); await U.loadRewards(); }) }))));
    }
    const ads = O.ads, av = ads && ads.rewardedAvailable();
    o.push(ui.sh("Optional bonus"), h("div", { class: "kcard" }, h("h4", {}, "WATCH AN AD FOR TOKENS"), h("p", {}, av ? "Totally optional. Watch a short ad and get +" + ads.cfg.rewarded_tokens + " cosmetic tokens (up to " + ads.cfg.rewarded_daily_cap + " per day). Declining costs you nothing." : "Not available right now — keep playing, nothing is lost."),
      ui.btn("Watch ad", { a: { class: "kbt kpri" }, d: !av, f: () => U.open("adoffer") })));
    if (U.cos) {
      o.push(ui.sh("Cosmetics shop"));
      ["frame", "badge", "title"].forEach((kind) => {
        o.push(h("p", { class: "note", style: "margin:10px auto 2px;text-transform:uppercase;letter-spacing:.14em" }, kind + "s"));
        U.cos.items.filter((i) => i.kind === kind).forEach((it) => {
          const eq = U.cos.equipped[kind] === it.id, lock = !it.owned && U.cos.level < it.unlock_level;
          o.push(h("div", { class: "cos" + (eq ? " eq" : "") }, h("div", { class: "sw", style: "--c:" + (it.style.color || "#7a6a40") }), h("div", { class: "n", style: "flex:1;min-width:0" }, h("b", {}, it.name), h("div", { class: "note" }, lock ? "Unlocks at level " + it.unlock_level : it.rarity + (it.description ? " · " + it.description : ""))),
            it.owned ? ui.btn(eq ? "Equipped" : "Equip", { a: { class: "kbt" + (eq ? "" : " kpri") }, d: eq, f: safe(async () => { await O.rpc("equip_cosmetic", { p_kind: kind, p_id: it.id }); await U.loadRewards(); }) })
              : ui.btn(it.price ? it.price + " tokens" : "Free", { d: lock || m.wallet.tokens < it.price, f: safe(async () => { await O.rpc("buy_cosmetic", { p_id: it.id }); Bus.emit("note", it.name + " unlocked"); await U.loadRewards(); }) })));
        });
      });
    }
    if (U.ach) { o.push(ui.sh("Achievements", U.ach.filter((a) => a.unlocked_at).length + "/" + U.ach.length)); U.ach.forEach((a) => o.push(h("div", { class: "rw" + (a.unlocked_at ? " hot" : "") }, h("div", { class: "n" }, h("b", {}, h("span", {}, a.name), a.unlocked_at ? h("span", { class: "ktag" }, "UNLOCKED") : null), h("div", { class: "st" }, a.description + " · +" + a.xp + " XP · +" + a.tokens + " tokens")), h("div", { class: "note" }, a.progress + "/" + a.threshold)))); }
    return o;
  };

  /* ------------------------------------------------------------------ PROFILE */
  U.loadHistory = async (more) => {
    const H = U.hist; if (H.busy) return; H.busy = true; if (!more) { H.rows = []; H.more = true; } rerender();
    try { const r = await O.rpc("match_history", { p_limit: 10, p_offset: H.rows.length }); H.rows = H.rows.concat(r); H.more = r.length === 10; } catch (e) { U.err(e); }
    H.busy = false; rerender();
  };
  U.statGrid = (s, extra) => h("div", { class: "stat" }, [["Matches", s.matches], ["Wins", s.wins], ["Losses", s.losses], ["Draws", s.draws], ["Checkmates", s.checkmates], ["Moves", s.moves], ["Win %", extra.win_pct + "%"], ["Best streak", s.best_win_streak],
    ["Ranked", s.ranked_matches + " (" + s.ranked_wins + "W)"], ["Casual", s.casual_matches + " (" + s.casual_wins + "W)"]].map(([k, v]) => h("div", {}, h("b", {}, String(v)), h("small", {}, k))));
  U.panes.profile = (ui) => {
    const m = me(), p = m.profile, o = [], x = m.xp, pr = window.KMLevels.progress(x.xp);
    if (!U.hist.rows.length && U.hist.more && !U.hist.busy) U.loadHistory();
    o.push(h("div", { class: "kcard" }, h("div", { class: "krow", style: "gap:14px" }, U.avatar(Object.assign({}, p, { level: x.level }), true), h("div", { style: "flex:1;min-width:0" }, h("h4", {}, p.username, p.kind === "guest" ? h("span", { class: "ktag" }, "GUEST") : null), h("p", {}, p.title && U.TITLES[p.title] ? U.TITLES[p.title] + " · " : "", "Player ID " + p.code), p.bio ? h("p", {}, p.bio) : null)), h("div", { class: "krow" }, ui.btn("Edit profile", { f: () => U.open("profile-edit") }), ui.btn("Copy ID", { f: () => U.copy(p.code) }))));
    o.push(h("div", { class: "kcard" }, h("h4", {}, U.rankBadge(m.rank, 26), m.rank.label), h("p", {}, m.rank.provisional ? "Finish " + (m.rank.placement_total - m.rank.placement_done) + " more ranked matches to get your rank." : "Rating " + m.rating + " · peak " + m.peak_rating + (m.rank.next ? " · next: " + m.rank.next : "")),
      m.rank.progress != null ? h("div", { class: "bar" }, h("i", { style: "width:" + Math.round(m.rank.progress * 100) + "%" })) : null));
    o.push(h("div", { class: "kcard" }, h("h4", {}, "LEVEL " + x.level), h("div", { class: "bar" }, h("i", { style: "width:" + Math.round(pr.pct * 100) + "%" })), h("p", {}, x.max ? "Max level" : pr.into + " / " + pr.need + " XP to level " + (x.level + 1))));
    const st = m.stats; o.push(ui.sh("Statistics"), U.statGrid(st, { win_pct: st.matches ? Math.round(1000 * st.wins / st.matches) / 10 : 0 }));
    o.push(ui.sh("Match history"));
    const H = U.hist; if (!H.rows.length && !H.busy) o.push(h("p", { class: "note", style: "text-align:center" }, "No online matches yet."));
    H.rows.forEach((r) => o.push(h("div", { class: "rw" }, h("div", { class: "lbpos", style: "color:" + ({ win: "#7ee787", loss: "#ff8a80", draw: "#f3d98a", aborted: "#9d8a5c" }[r.result]) }, { win: "W", loss: "L", draw: "D", aborted: "–" }[r.result]),
      U.avatar(r.opponent), h("div", { class: "n" }, h("b", {}, h("span", {}, "vs " + r.opponent.username), h("span", { class: "ktag" }, r.rated ? "RANKED" : r.mode === "quick" ? "QUICK" : r.mode.toUpperCase())), h("div", { class: "st" }, new Date(r.at).toLocaleDateString() + " · " + r.minutes + " min · " + U.fmtDur(r.duration_s) + " · " + (r.termination || ""))),
      h("div", { class: "note", style: "text-align:right" }, r.rating_delta != null ? (r.rating_delta >= 0 ? "+" : "") + r.rating_delta + " rating" : "", h("br"), r.xp ? "+" + r.xp + " XP" : ""))));
    if (H.more && H.rows.length) o.push(ui.btn(H.busy ? "Loading…" : "Load more", { d: H.busy, f: () => U.loadHistory(true) }));
    o.push(ui.sh("Account"));
    o.push(h("div", { class: "kcard" }, h("h4", {}, p.kind === "guest" ? "GUEST ACCOUNT" : "PERMANENT ACCOUNT"),
      h("p", {}, p.kind === "guest" ? "Your progress lives on this device only until you link an account. Linking keeps every match, rating and reward." : "Signed in" + (O.accounts.user && O.accounts.user.email ? " as " + O.accounts.user.email : "") + ". Your progress follows you to any device."),
      h("div", { class: "krow" }, p.kind === "guest" ? ui.btn("Link account", { a: { class: "kbt kpri" }, f: () => U.open("auth", { mode: "link" }) }) : null, p.kind === "guest" ? ui.btn("I already have an account", { f: () => U.open("auth", { mode: "signin" }) }) : null,
        ui.btn("Sign out", { f: () => U.open("signout") }), ui.btn("Delete account", { a: { class: "kbt dng" }, f: () => U.open("delete") }))));
    return o;
  };

  /* ------------------------------------------------------------------ DIALOGS */
  const field = (a) => h("input", Object.assign({ autocapitalize: "off", spellcheck: "false" }, a));
  U.sheet = (m, ui, { close, box }) => {
    const A = U.auth, B = (t, o) => ui.btn(t, o);
    switch (m.x) {
      case "search": { const mm = O.mm, ranked = mm.mode === "ranked";
        if (mm.phase === "found") return box(h("div", { style: "text-align:center" }, h("div", { class: "sp2", style: "margin:0 auto" }), h("h3", {}, "OPPONENT FOUND"), h("p", {}, "Loading the match…")));
        if (mm.phase !== "searching") return null;
        const t = Math.max(0, Math.floor((Date.now() - mm.since) / 1000));
        return box(h("div", { style: "text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center" }, h("div", { class: "sp2" }), h("h3", {}, ranked ? "SEARCHING · RANKED" : "SEARCHING · QUICK MATCH"), h("p", {}, mm.minutes + " min · " + U.fmtDur(t)),
          h("p", { class: "note" }, (O.rt.connected ? "Connected" : "Connecting…") + (mm.queued ? " · " + mm.queued + " searching in this queue" : "") + (ranked && t > 10 ? " · widening rating range" : "")), B("Cancel search", { a: { class: "kbt dng" }, f: safe(() => O.mm.cancel()) }))); }
      case "joincode": { const i = field({ placeholder: "ROOM CODE", maxlength: 6, style: "text-transform:uppercase;text-align:center;letter-spacing:.3em" }), e = h("div", { class: "err" });
        const go = async () => { try { await O.mm.joinRoom(i.value); close(); } catch (x) { e.textContent = O.friendly(x); } }; i.addEventListener("keydown", (k) => { if (k.key === "Enter") go(); });
        return box(h("h3", {}, "JOIN A PRIVATE ROOM"), i, e, h("div", { class: "krow" }, B("Join", { a: { class: "kbt kpri" }, f: go }), B("Cancel", { f: close }))); }
      case "room": { const R = O.mm.room; if (!R) return null; const host = R.you === "host", mine = host ? R.host_ready : R.guest_ready, both = R.host_ready && R.guest_ready;
        return box(h("h3", {}, "PRIVATE ROOM"), h("div", { class: "code" }, R.code), h("div", { class: "krow" }, B("Copy link", { f: () => U.copy(U.link(R.code)) }), B("Share", { f: () => U.share("King's Mate", "Play me on King's Mate — room " + R.code, U.link(R.code)) })),
          U.prow(ui, R.host, { st: h("div", { class: "st" }, "Host · " + (R.host_ready ? "Ready" : "Not ready")) }), R.guest ? U.prow(ui, R.guest, { st: h("div", { class: "st" }, "Guest · " + (R.guest_ready ? "Ready" : "Not ready")) }) : h("p", { class: "note", style: "text-align:center" }, "Waiting for an opponent to join with the code…"),
          host ? h("div", { class: "chips" }, U.MINS.map((x) => B(x + "m", { a: { class: "kbt" + (R.minutes === x ? " kon" : "") }, f: safe(() => O.mm.setOptions(x, R.host_color)) }))) : h("p", { class: "note" }, R.minutes + " min"),
          host ? h("div", { class: "chips" }, [["r", "Random colour"], ["w", "I play White"], ["b", "I play Black"]].map(([c, t]) => B(t, { a: { class: "kbt" + (R.host_color === c ? " kon" : "") }, f: safe(() => O.mm.setOptions(R.minutes, c)) }))) : null,
          h("div", { class: "krow" }, B(mine ? "Not ready" : "I'm ready", { a: { class: "kbt kpri" }, f: safe(() => O.mm.setReady(!mine)) }), host ? B("Start match", { a: { class: "kbt kpri" }, d: !both, f: safe(() => O.mm.startRoom()) }) : null, B("Leave", { a: { class: "kbt dng" }, f: safe(() => O.mm.leaveRoom().then(close)) })), h("p", { class: "note" }, "Private rooms never change ratings.")); }
      case "player": { const id = m.id, c = U.profileCache[id];
        if (!c) { O.social.profile(id).then((p) => { U.profileCache[id] = p; UIs.render(); }).catch((e) => { U.err(e); close(); }); return box(h("div", { class: "em" }, h("div", { class: "sp2" }))); }
        const p = c, s = p.stats; setTimeout(() => delete U.profileCache[id], 20000);
        const rel = p.relation;
        return box(h("div", { class: "krow", style: "gap:12px" }, U.avatar(p, true), h("div", {}, h("h3", { style: "margin:0" }, p.username), h("p", { class: "note" }, p.code + " · " + (p.title && U.TITLES[p.title] || "Player")))),
          h("div", { class: "krow" }, U.rankBadge(p.rank, 28), h("b", {}, p.rank.label), h("span", { class: "note" }, "Level " + p.level + (p.rating ? " · rating " + p.rating : ""))), p.bio ? h("p", {}, p.bio) : null, U.statGrid(s, { win_pct: p.win_pct }),
          h("div", { class: "krow" }, rel === "none" ? B("Add friend", { a: { class: "kbt kpri" }, f: safe(async () => { await O.social.add(p.id); Bus.emit("note", "Request sent"); close(); }) }) : rel === "pending_in" ? B("Accept request", { a: { class: "kbt kpri" }, f: safe(async () => { const r = (await O.rpc("friend_requests_list")).incoming.find((x) => x.from.id === p.id); if (r) await O.social.respond(r.id, true); close(); }) }) : null,
            rel !== "self" ? B("Block", { a: { class: "kbt dng" }, f: () => U.open("block", { p }) }) : null, rel !== "self" ? B("Report", { f: () => U.open("report", { p }) }) : null, B("Close", { f: close }))); }
      case "remove": return box(h("h3", {}, "REMOVE FRIEND?"), h("p", {}, m.p.username + " will be removed from your friends on all your devices."), h("div", { class: "krow" }, B("Remove", { a: { class: "kbt dng" }, f: safe(async () => { await O.social.remove(m.p.id); close(); }) }), B("Cancel", { f: close })));
      case "block": return box(h("h3", {}, "BLOCK " + m.p.username.toUpperCase() + "?"), h("p", {}, "They won't be able to find you, message you, send requests or be matched with you."), h("div", { class: "krow" }, B("Block", { a: { class: "kbt dng" }, f: safe(async () => { await O.social.block(m.p.id); close(); }) }), B("Cancel", { f: close })));
      case "report": { const sel = h("select", {}, [["cheating", "Cheating"], ["abuse", "Abusive behaviour"], ["spam", "Spam"], ["inappropriate_name", "Inappropriate name"], ["other", "Other"]].map(([v, t]) => h("option", { value: v }, t))), ta = h("textarea", { maxlength: 500, placeholder: "Details (optional)" });
        return box(h("h3", {}, "REPORT " + m.p.username.toUpperCase()), sel, ta, h("div", { class: "krow" }, B("Send report", { a: { class: "kbt kpri" }, f: safe(async () => { await O.social.report(m.p.id, sel.value, ta.value); Bus.emit("note", "Report sent. Thank you."); close(); }) }), B("Cancel", { f: close }))); }
      case "profile-edit": { const p = me().profile, inp = field({ value: p.username, maxlength: 14 }), bio = h("textarea", { maxlength: 140, placeholder: "About you (optional)" }, p.bio || ""), e = h("div", { class: "err" }); let icon = p.icon, hue = p.hue;
        const hueIn = h("input", { type: "range", min: 0, max: 359, value: hue, style: "padding:0" });
        const prev = h("div", {}, U.avatar(Object.assign({}, p), true)); const upd = () => { prev.replaceChildren(U.avatar(Object.assign({}, p, { icon, hue }), true)); };
        hueIn.oninput = () => { hue = +hueIn.value; upd(); };
        const icons = h("div", { class: "chips" }, Object.keys(U.GLYPH).map((k) => B(U.GLYPH[k] + " " + k, { a: { class: "kbt" }, f: () => { icon = k; upd(); } })));
        return box(h("h3", {}, "EDIT PROFILE"), h("div", { class: "krow" }, prev, h("div", { style: "flex:1" }, h("p", { class: "note" }, "Avatar colour"), hueIn)), icons, h("p", { class: "note" }, "Username (3–14 characters: A–Z a–z 0–9 _ # @ -)"), inp, bio, e,
          h("div", { class: "krow" }, B("Save", { a: { class: "kbt kpri" }, f: async () => { try { if (inp.value !== p.username) await O.accounts.claimName(inp.value.trim()); await O.accounts.updateProfile({ icon, hue, bio: bio.value }); close(); } catch (x) { e.textContent = O.friendly(x); } } }), B("Cancel", { f: close }))); }
      case "adoffer": { const ads = O.ads; const busy = U.adBusy;
        return box(h("h3", {}, "OPTIONAL REWARD"), h("p", {}, ads && ads.cfg ? "Watch a short ad to earn " + ads.cfg.rewarded_tokens + " cosmetic tokens. Tokens only unlock profile frames, badges and titles — they never help in a match." : ""), U.adMsg ? h("p", { style: "color:#f3d98a" }, U.adMsg) : null,
          h("div", { class: "krow" }, B(busy ? "Loading ad…" : "Watch ad", { a: { class: "kbt kpri" }, d: busy, f: async () => { U.adBusy = true; U.adMsg = ""; UIs.render(); try { const r = await ads.watchRewarded(); U.adMsg = { granted: r.tokens ? "+" + r.tokens + " tokens!" : (r.test ? "Test ad finished (no tokens in test mode)." : "Done."), dismissed: "Ad closed early — no reward.", unavailable: "No ad is available right now. You can keep playing.", rejected: "The reward could not be verified." }[r.status]; if (r.status === "granted") U.loadRewards(); } catch (x) { U.adMsg = O.friendly(x); } U.adBusy = false; UIs.render(); } }), B("No thanks", { f: () => { U.adMsg = ""; close(); } }))); }
      case "auth": return U.authSheet(m, ui, close, box);
      case "signout": { const g = me().profile.kind === "guest"; return box(h("h3", {}, "SIGN OUT?"), h("p", {}, g ? "You are a GUEST. Signing out will lose this account's progress forever. Link an e-mail or Google account first to keep it." : "You can sign back in on any device."), h("div", { class: "krow" }, g ? B("Link account first", { a: { class: "kbt kpri" }, f: () => U.open("auth", { mode: "link" }) }) : null, B("Sign out", { a: { class: "kbt dng" }, f: safe(async () => { await O.accounts.signOut(); O.accounts.signedOutByUser = true; close(); }) }), B("Cancel", { f: close }))); }
      case "delete": { const i = field({ placeholder: "Type DELETE" }); return box(h("h3", {}, "DELETE ACCOUNT"), h("p", {}, "This erases your profile, friends and rewards and cannot be undone. Finished matches stay (anonymised) so opponents' histories remain correct."), i, h("div", { class: "krow" }, B("Delete forever", { a: { class: "kbt dng" }, f: safe(async () => { if (i.value !== "DELETE") return Bus.emit("note", "Type DELETE to confirm"); await O.accounts.deleteAccount(); O.accounts.signedOutByUser = true; close(); }) }), B("Cancel", { f: close }))); }
      default: return null;
    }
  };

  /* sign-in / link / recovery dialog */
  U.authSheet = (m, ui, close, box) => {
    const A = U.auth, B = (t, o) => ui.btn(t, o), a = O.accounts, mode = m.mode || A.mode || (a.isGuest() ? "link" : "signin"), g = O.cfg.auth && O.cfg.auth.google, pw = !O.cfg.auth || O.cfg.auth.emailPassword !== false, otp = !O.cfg.auth || O.cfg.auth.emailOtp !== false;
    const email = field({ type: "email", placeholder: "E-mail", value: A.email, autocomplete: "email", inputmode: "email" }), pass = field({ type: "password", placeholder: "Password (min 8)", autocomplete: mode === "link" ? "new-password" : "current-password" }), code = field({ placeholder: "6-digit code", inputmode: "numeric", maxlength: 8 });
    const run = (fn) => async () => { A.err = ""; A.msg = ""; A.email = email.value.trim(); try { await fn(); } catch (x) { A.err = O.friendly(x); } UIs.render(); };
    const head = h("div", { class: "krow" }, B("Link account", { a: { class: "kbt" + (mode === "link" ? " kon" : "") }, f: () => { A.step = "menu"; U.open("auth", { mode: "link" }); } }), B("Sign in", { a: { class: "kbt" + (mode === "signin" ? " kon" : "") }, f: () => { A.step = "menu"; U.open("auth", { mode: "signin" }); } }));
    const tail = h("div", {}, h("div", { class: "err" }, A.err), A.msg ? h("p", { style: "color:#9be7a8" }, A.msg) : null);
    if (a.recovery) { return box(h("h3", {}, "SET A NEW PASSWORD"), pass, tail, B("Save password", { a: { class: "kbt kpri" }, f: run(async () => { await a.finishRecovery(pass.value); A.msg = "Password updated"; close(); }) })); }
    if (A.step === "setpw") return box(h("h3", {}, "E-MAIL CONFIRMED"), h("p", {}, "Optionally set a password so you can also sign in without a code. You can skip this."), pass, tail, h("div", { class: "krow" }, B("Save password", { a: { class: "kbt kpri" }, f: run(async () => { await a.setPassword(pass.value); A.step = "menu"; close(); }) }), B("Skip", { f: () => { A.step = "menu"; close(); } })));
    if (mode === "link") {
      if (A.step === "sent") return box(h("h3", {}, "CHECK YOUR INBOX"), h("p", {}, "We sent a confirmation link to " + A.email + ". Open it on this device. Your progress stays on this account."), tail, B("Done", { f: close }));
      return box(h("h3", {}, "KEEP YOUR PROGRESS"), head, h("p", {}, "Link an e-mail" + (g ? " or Google account" : "") + " to your guest account. Nothing is lost: same matches, rating, friends and rewards — and you can play on any device."), email, tail,
        h("div", { class: "krow" }, B("Send confirmation link", { a: { class: "kbt kpri" }, f: run(async () => { await a.linkEmail(A.email); A.step = "sent"; }) }), g ? B("Google", { f: run(() => a.linkGoogle()) }) : null, B("Later", { f: close })));
    }
    if (A.step === "code") return box(h("h3", {}, "ENTER YOUR CODE"), h("p", {}, "We e-mailed a code to " + A.email + "."), code, tail, h("div", { class: "krow" }, B("Sign in", { a: { class: "kbt kpri" }, f: run(async () => { await a.verifyCode(A.email, code.value); close(); }) }), B("Back", { f: () => { A.step = "menu"; UIs.render(); } })));
    return box(h("h3", {}, "SIGN IN"), head, h("p", {}, a.isGuest() ? "Signing in switches to your existing account. The current guest account is not merged." : "Sign in to your account on this device."), email, pw ? pass : null, tail,
      h("div", { class: "krow" }, pw ? B("Sign in", { a: { class: "kbt kpri" }, f: run(async () => { await a.signInPassword(A.email, pass.value); a.startPresence(); close(); }) }) : null, otp ? B("E-mail me a code", { f: run(async () => { await a.sendCode(A.email); A.step = "code"; }) }) : null, g ? B("Google", { f: run(() => a.signInGoogle()) }) : null),
      pw ? B("Forgot password?", { f: run(async () => { await a.resetPassword(A.email); A.msg = "Reset link sent if the account exists."; }) }) : null, B("Cancel", { f: close }));
  };
  O.on("recovery", () => { KM.open("online", "profile"); U.open("auth"); });
  O.on("me", (m) => { if (m && U.auth.step === "sent" && m.profile.kind === "linked") { U.auth.step = "setpw"; if (UIs.open) U.open("auth"); } });

  /* ------------------------------------------------------------------ matchmaking / room dialogs open themselves; floating chip when the hub is closed */
  const chip = () => { let c = document.getElementById("km-chip"); if (!c) { c = h("div", { id: "km-chip", style: "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:100003;background:#1b1409;border:1px solid #c9a24a;color:#f3d98a;border-radius:999px;padding:8px 14px;font:700 13px system-ui;display:none;gap:10px;align-items:center" }); document.body.appendChild(c); } return c; };
  const sync = () => {
    const mm = O.mm, c = chip(), act = mm.phase === "searching" || mm.phase === "found";
    if (act && UIs.open && UIs.mode === "online" && !(UIs.modal && UIs.modal.x === "search")) U.open("search");
    if (!act && UIs.modal && UIs.modal.x === "search") { UIs.modal = null; UIs.render(); }
    if (mm.phase === "room" && mm.room && UIs.open && UIs.mode === "online" && !(UIs.modal && UIs.modal.x === "room")) U.open("room");
    if ((mm.phase !== "room" || !mm.room) && UIs.modal && UIs.modal.x === "room") { UIs.modal = null; UIs.render(); }
    c.style.display = act && !UIs.open ? "flex" : "none";
    if (act && !UIs.open) { c.textContent = ""; c.append(mm.phase === "found" ? "Opponent found…" : "Searching… " + U.fmtDur(Math.floor((Date.now() - mm.since) / 1000)), h("button", { style: "padding:4px 10px;border-radius:8px;border:1px solid #c9a24a;background:#2a1f0e;color:#f3d98a", onclick: () => O.mm.cancel() }, "Cancel")); }
  };
  O.on("mm", sync); setInterval(() => { if (O.mm.phase === "searching") { sync(); if (UIs.open) rerender(); } }, 1000);

  /* join links:  #room=ABC123  */
  O.joinFromHash = () => { const m = /^#room=([0-9A-Fa-f]{6})$/.exec(location.hash || ""); if (!m) return; try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ } KM.open("online", "play");
    O.accounts.boot().then(() => O.mm.joinRoom(m[1].toUpperCase())).then(() => U.open("room")).catch((e) => Bus.emit("note", O.friendly(e))); };
})();
