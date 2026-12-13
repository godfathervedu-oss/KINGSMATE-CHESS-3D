# Setup — from zero to a live site

Nothing below is done for you: the project ships without credentials and is never pushed or deployed automatically.

## 1. Create the Supabase project
1. https://supabase.com → New project (pick a region near your players). Save the database password.
2. **Authentication → Sign In / Providers**
   - *Allow anonymous sign-ins*: **ON** (guest accounts).
   - *Email*: ON, *Confirm email*: ON (a linked e-mail only becomes permanent after confirmation).
   - *Allow manual linking*: **ON** (needed for `linkIdentity` / upgrading a guest).
   - Google (optional): add your OAuth client id/secret; then set `auth.google: true` in `config.js`.
3. **Authentication → URL Configuration**: Site URL = your published URL (e.g. `https://YOU.github.io/kings-mate/`); add the same URL (and `http://localhost:8080/` for testing) to *Redirect URLs*.
4. **Authentication → Attack Protection**: enable CAPTCHA (Turnstile/hCaptcha). Anonymous sign-ins are otherwise cheap to abuse (see SECURITY.md).
5. **Realtime → Settings**: make sure *Allow public access* is **OFF** so only authorised private channels work (the game uses private channels only).
6. **Database → Extensions**: enable `pg_cron` (the migration tries; if it could not, run the one `cron.schedule` line printed in its notice).

## 2. Create the database
Install the CLI (`npm i -g supabase` or see supabase.com/docs/guides/cli), then:
```bash
supabase login
supabase link --project-ref <ref>
supabase db push            # applies supabase/migrations/* in order
```
(No CLI? paste each file of `supabase/migrations/` into the SQL editor, in file-name order.)
Verify: `select * from public.app_config;` returns 4 rows and `select * from public.ad_config;` returns 1.

## 3. Deploy the Edge Functions
```bash
supabase functions deploy submit-move
supabase functions deploy delete-account
supabase secrets set ALLOWED_ORIGINS=https://YOU.github.io      # optional but recommended
```
`submit-move` is the only way a chess move can enter a match. Both functions require a valid player JWT.

## 4. Configure the front-end
```bash
cp src/config/config.example.js src/config/config.js
```
Fill `supabaseUrl` and `supabasePublishableKey` (Project Settings → API Keys → *publishable* key; the legacy `anon` key also works).
**Never** put a secret / service-role key here. `config.js` is public by design.

## 5. Publish on GitHub Pages
1. Create the repo yourself and push (nothing here pushes for you).
2. Settings → Pages → Source: **GitHub Actions**. The `Deploy to GitHub Pages` workflow builds `dist/` and publishes it.
3. Optional CI/CD for the backend: add repository secrets `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_ID`, `SUPABASE_DB_PASSWORD`, then run **Deploy Supabase backend** manually when you ship migrations.
The site works from any sub-path (`/kings-mate/`) because every URL is relative.

## 6. Before you announce it (checklist)
- [ ] CAPTCHA enabled; e-mail confirmation on; redirect URLs set
- [ ] `select * from public.app_config where key='client'` shows the version you shipped
- [ ] Two real browsers on two networks: guest → quick match → play to checkmate; ranked after linking an e-mail
- [ ] Disconnect test: close one tab mid-game, return within 30 s (match resumes) and after 40 s (forfeit)
- [ ] Privacy policy and (if you enable ads) ads.txt + consent setup — see MONETIZATION.md
- [ ] Decide who reviews `public.reports` (see SECURITY.md → moderation)

## Admin cheat-sheet (SQL editor, runs as the project owner)
```sql
-- require everybody to update (blocks online play for older clients)
update public.app_config set value = jsonb_set(value,'{min_supported}','"20.1.0"') where key='client';
-- announce the newest version
update public.app_config set value = jsonb_set(value,'{current}','"20.1.0"') where key='client';
-- turn ads on in TEST mode / off
update public.ad_config set mode='test', interstitial_enabled=true, rewarded_enabled=true where id=1;
update public.ad_config set mode='off' where id=1;
-- suspend / ban a player (they can no longer use the API; leaderboards hide them)
update public.profiles set status='banned' where username='SomeName';
-- review reports
select r.*, p.username as target from public.reports r join public.profiles p on p.id=r.target_id where r.status='open' order by r.created_at;
```

## No Node.js on your machine?
The released site zip (`dist/`) is plain static files. Open `config/config.<hash>.js` inside it with a text editor, fill `supabaseUrl` and `supabasePublishableKey`, and upload the folder to any static host. (Using the GitHub workflow instead? Edit `src/config/config.js` and push.)
