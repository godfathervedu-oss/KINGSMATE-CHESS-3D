/* King's Mate — runtime configuration (copy to config/config.js and fill in).
   EVERYTHING in this file is public: it ships to every player's browser. Only the *publishable* key belongs here.
   Never put a Supabase secret / service_role key, AdSense/Ad Manager credentials or any password in this file. */
window.KM_CONFIG = {
  /* Supabase project URL and PUBLISHABLE (anon) key — Dashboard > Project Settings > API. Leave "" to run offline/LAN only. */
  supabaseUrl: "https://gmtszoifzjpfglfchhzq.supabase.co",
  supabasePublishableKey: "sb_publishable_jKIrGfDmje3RdiwyL0P-ew__VdFgQ4a",
  /* sign-in options you have enabled in Supabase Auth (the UI only offers what is true here) */
  auth: { google: false, emailPassword: true, emailOtp: true },
  /* Where players are sent after e-mail confirmation / OAuth. Empty = the page they are on. */
  siteUrl: "https://godfathervedu-oss.github.io/KINGSMATE-CHESS-3D/",
  /* Advertising. The authoritative mode/limits are server-side (public.ad_config); this file only supplies the IDs your own
     publisher account issues. Leave everything empty until you have an approved account — nothing is invented here. */
  ads: {
    gpt:   { rewardedAdUnitPath: "", bannerAdUnitPath: "", bannerSize: [320, 50] },  // Google Ad Manager (Google Publisher Tag)
    adsense: { client: "" }                                                         // "ca-pub-XXXXXXXXXXXXXXXX" for H5 Games Ads
  },
  /* Update checks */
  updates: { pollMinutes: 5 }
};
