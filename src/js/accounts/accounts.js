/* KMOnline.accounts — guest accounts, permanent accounts, linking, recovery, session persistence, local-identity migration.
   Guests are real Supabase anonymous users: they play immediately and can later be linked WITHOUT losing progress
   (the user id never changes; linking only attaches an e-mail / Google identity to it). */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const A = { me: null, booting: null, user: null, recovery: false };
  O.accounts = A;
  const legacy = () => { try { const p = (window.KM && window.KM.Identity && window.KM.Identity.get()) || {}; return { id: p.id || null, name: p.name || null }; } catch (e) { return {}; } };
  const redirect = () => (O.cfg.siteUrl || (location.origin + location.pathname));

  A.isGuest = () => !!(A.me && A.me.profile && A.me.profile.kind === "guest");
  A.signedIn = () => !!(A.me && A.me.profile);

  /** Start (or resume) a session: stored session → else silent guest sign-in → ensure profile → load state. */
  A.boot = () => A.booting || (A.booting = (async () => {
    if (!O.configured) { O.setStatus("unconfigured"); return null; }
    if (!O.init()) return null;
    O.setStatus("connecting");
    try {
      const sb = O.sb;
      sb.auth.onAuthStateChange((ev, sess) => {
        A.user = sess ? sess.user : null;
        if (ev === "PASSWORD_RECOVERY") { A.recovery = true; O.emit("recovery"); }
        if (ev === "SIGNED_OUT") { A.me = null; O.emit("me", null); }
        if (ev === "USER_UPDATED" || ev === "SIGNED_IN") setTimeout(() => A.syncKind().catch(() => {}), 0);   // never await inside the callback
      });
      let { data, error: lost } = await sb.auth.getSession();
      if (!data.session && lost) throw lost;   // weak network: keep the saved login, try again later
      if (!data.session) { const r = await sb.auth.signInAnonymously(); if (r.error) throw r.error; data = r.data; }
      A.user = data.session ? data.session.user : (data.user || null);
      await A.refresh();
      O.setStatus("ready");
      return A.me;
    } catch (e) { A.booting = null; const pe = O.parse(e); O.setStatus("error", pe.message); throw pe; }
  })());

  A.refresh = async () => {
    const l = legacy();
    const st = await O.rpc("ensure_profile", { p_username: l.name || null, p_legacy_local_id: l.id || null });
    O.noteServerTime(st.server_ms); A.me = st; O.emit("me", st); return st;
  };
  A.reload = async () => { const st = await O.rpc("get_my_state"); O.noteServerTime(st.server_ms); A.me = st; O.emit("me", st); return st; };
  A.syncKind = async () => { const r = await O.rpc("sync_account_state"); if (A.me) { A.me.profile.kind = r.account_kind; O.emit("me", A.me); } return r; };

  // ---- username
  A.checkName = (n) => O.rpc("username_available", { p_name: n });
  A.claimName = async (n) => { const r = await O.rpc("claim_username", { p_name: n }); await A.reload(); return r; };
  A.updateProfile = async (o) => { await O.rpc("update_profile", { p_icon: o.icon ?? null, p_hue: o.hue ?? null, p_bio: o.bio ?? null, p_display_name: o.display ?? null }); return A.reload(); };

  // ---- linking a guest to a permanent identity (progress is kept: same user id)
  A.linkEmail = async (email) => { const r = await O.sb.auth.updateUser({ email }, { emailRedirectTo: redirect() }); if (r.error) throw O.parse(r.error); return { pending: true }; };
  A.setPassword = async (password) => { const r = await O.sb.auth.updateUser({ password }); if (r.error) throw O.parse(r.error); return true; };
  A.linkGoogle = async () => { const r = await O.sb.auth.linkIdentity({ provider: "google", options: { redirectTo: redirect() } }); if (r.error) throw O.parse(r.error); return r.data; };

  // ---- returning players / other devices / recovery
  A.signInPassword = async (email, password) => {
    const r = await O.sb.auth.signInWithPassword({ email, password }); if (r.error) throw O.parse(r.error);
    A.booting = null; await A.refresh(); return A.me; };
  A.sendCode = async (email) => { const r = await O.sb.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: redirect() } }); if (r.error) throw O.parse(r.error); return true; };
  A.verifyCode = async (email, token) => { const r = await O.sb.auth.verifyOtp({ email, token: String(token).trim(), type: "email" }); if (r.error) throw O.parse(r.error); await A.refresh(); return A.me; };
  A.signInGoogle = async () => { const r = await O.sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: redirect() } }); if (r.error) throw O.parse(r.error); return r.data; };
  A.resetPassword = async (email) => { const r = await O.sb.auth.resetPasswordForEmail(email, { redirectTo: redirect() }); if (r.error) throw O.parse(r.error); return true; };
  A.finishRecovery = async (password) => { await A.setPassword(password); A.recovery = false; return true; };

  A.signOut = async () => { await O.sb.auth.signOut(); A.me = null; A.booting = null; O.emit("me", null); };
  A.continueAsGuest = async () => { A.booting = null; return A.boot(); };
  A.deleteAccount = async () => {
    const r = await O.fn("delete-account", { confirm: "DELETE" });
    if (!r.ok) throw new O.KMError(r.code || "KM_SERVER_ERROR");
    try { await O.sb.auth.signOut(); } catch (e) { /* already gone */ }
    A.me = null; A.booting = null; O.emit("me", null); return true;
  };

  // ---- presence heartbeat (friends see you online); paused when the tab is hidden
  let hb = null;
  A.startPresence = () => { clearInterval(hb); const go = () => { if (!document.hidden && A.signedIn()) O.rpc("touch_presence").catch(() => {}); }; go(); hb = setInterval(go, 45000); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && A.signedIn()) O.rpc("touch_presence").catch(() => {}); });
})();
