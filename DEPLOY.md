# Putting myvedaverse.in live

The code is already set up for the domain:

- `myvedaverse.in` is the one address. `www.myvedaverse.in` redirects to it (a permanent redirect, keeping the path).
- `robots.txt`, `sitemap.xml` and the share card are generated from `NEXT_PUBLIC_SITE_URL`. The share card is the image people see when the link is pasted into WhatsApp, X or LinkedIn.
- Security headers are set, and HSTS is on in production.

What's left is choosing a host, adding the DNS records and filling in the settings. This guide uses **Vercel** for the site and **Supabase** for the database and sign-in, because both have free tiers that cover a launch. Any host that runs Node 20+ works, since the app is a standard `next build` / `next start`.

## 1. Database and sign-in: Supabase

1. Create a project at [supabase.com](https://supabase.com). Pick **South Asia (Mumbai)** as the region, and save the database password.
2. **Connection string.** Go to **Connect**, choose **Session pooler**, and copy the string exactly as Supabase shows it. Don't use the direct connection, which is IPv6-only, or the transaction pooler. Replace `[YOUR-PASSWORD]`, brackets included, with the database password, and add `?sslmode=no-verify` to the end:
   ```
   postgresql://postgres.<project-ref>:<password>@aws-<N>-<region>.pooler.supabase.com:5432/postgres?sslmode=no-verify
   ```
   Take the server name (`aws-0-…` or `aws-1-…`) from Supabase rather than typing it. A pooler on the wrong cluster rejects the login with `password authentication failed` even when the password is right.
   `no-verify` keeps the connection encrypted but doesn't check who signed the server's certificate. Supabase signs its certificates with its own authority, which Node.js doesn't trust, so `require` fails with "self-signed certificate". The database driver now treats `require` as full verification.
   If the password contains `@`, `:`, `/`, `#` or `%`, percent-encode those characters (`@` becomes `%40`). Otherwise the address breaks at that character.
3. **Tables.** Nothing to do by hand: every Vercel **production** deploy runs `npm run vercel-build` (through `scripts/prepare-db.ts`), which:
   - applies any pending migrations;
   - loads the topic list that onboarding asks members to pick from;

   Preview deploys, which Vercel builds for each pull request, leave the database alone, so an unmerged change never touches the live data.

   Supabase exposes every table in the `public` schema through its Data API, using the anon key that ships to every browser. The site doesn't use that API; it connects to Postgres directly as the tables' owner. So every model in `src/prisma/contract.prisma` carries `@@rls`: row-level security is on with no policies, which closes the API without changing anything the site does. Because it's part of the contract, migrations create new tables with it, and `db verify` checks it. Give every new model `@@rls` too.

   To do the same from your own computer, put the connection string in `.env` as `DATABASE_URL` and run `npm run db:migrate`, then `npm run db:seed:topics`. Don't run `npm run db:seed` against the live database: it loads the sample people and posts, and it refuses to run once real members have signed up.
4. **Keys.** Under **Project Settings → API**, copy the project URL and the anon (or publishable) key.
5. **Sign-in addresses.** Under **Authentication → URL Configuration**:
   - Site URL: `https://myvedaverse.in`
   - Redirect URLs: `https://myvedaverse.in/auth/callback` and `http://localhost:3000/auth/callback`
6. **Email.** Supabase's built-in email is for testing only: it sends only to your own team's addresses, a few per hour. Before real members can sign in, set up **Authentication → Emails → SMTP settings** with a mail service. [Resend](https://resend.com) has a free tier. That service will ask you to add a few DNS records (SPF/DKIM) on `myvedaverse.in` so the sign-in emails don't land in spam. Use a sender such as `hello@myvedaverse.in`.

## 2. The site: Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub, click **Add New → Project** and import `obvioshek/Myveda`. It detects Next.js; keep the default build settings.
2. Under **Environment Variables** (Production), add:

   | Name | Value |
   | --- | --- |
   | `DATABASE_URL` | the Session pooler string from step 1.2 |
   | `NEXT_PUBLIC_SUPABASE_URL` | the project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon or publishable key |
   | `NEXT_PUBLIC_SITE_URL` | `https://myvedaverse.in` |
   | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | the SMTP settings of a real mailbox (step 4; a forwarding-only address can't send) |
   | `CRON_SECRET` | any long random string, for example from `openssl rand -hex 32` |
   | `MARKETING_DIGEST_TO` | optional: the address that gets each Sunday's post drafts (section 8) |

   The email settings send the weekly email, its confirmations and problem reports; without them the site still works but sends nothing. `CRON_SECRET` lets the daily cron in `vercel.json` call `/api/weekly`, which sends the weekly email. A second daily cron, `/api/keepalive`, runs one small query so a free Supabase project is never paused for inactivity; it works without the secret and is locked to Vercel once the secret is set. Vercel passes it along on its own. Don't set `DEMO_LOGIN`. On a live site it would let anyone act as any member.
3. Deploy. Every push to `master` then deploys automatically, and each production deploy brings the database up to date first (see step 1.3). If the database can't be reached, the deploy fails and the previous version stays live.
4. Pages run in **Mumbai (bom1)**, next to the database, because `vercel.json` sets the region. A page makes many small queries, so running it on another continent makes every page slow. If the database is elsewhere, change the region there to match.

The free Hobby plan is for non-commercial use. Move to Pro once the site earns money.

## 3. Connect the domain

1. In Vercel, open **Settings → Domains** and add `myvedaverse.in`. When it offers to redirect `www.myvedaverse.in`, accept (the app redirects www as well).
2. Vercel then shows the DNS records to create. Add them wherever `myvedaverse.in` is registered (GoDaddy, Hostinger, BigRock and so on), under DNS / Manage DNS:

   | Type | Name / Host | Value |
   | --- | --- | --- |
   | A | `@` | the IP Vercel shows (at the time of writing `216.198.79.1`; the older `76.76.21.21` still works) |
   | CNAME | `www` | the target Vercel shows (for example `cname.vercel-dns.com`) |

   Use the exact values on your Vercel Domains page, because Vercel changes them from time to time.
   - Delete any existing A record on `@`, and any record on `www`, left over from a parking page.
   - Leave **MX** and **TXT** records alone. Those carry email.
3. DNS usually updates within an hour; it can take up to 48. Vercel issues the HTTPS certificate on its own once the records resolve, and the Domains page turns green.

## 4. Email to admin@myvedaverse.in

The site lists `admin@myvedaverse.in` as its contact address. If no mailbox exists yet, messages to it bounce. Two options:

- Forward it to your Gmail, using your registrar's free email forwarding or [ImprovMX](https://improvmx.com).
- Get a real mailbox, for example on Zoho Mail's free plan.

Either way, you add the MX records they give you. These don't clash with the Vercel records.

## 5. Check it

- `https://myvedaverse.in` loads with a padlock, and `https://www.myvedaverse.in` lands on it.
- `https://myvedaverse.in/robots.txt` and `/sitemap.xml` load.
- Pasting the link into WhatsApp shows the share card.
- Signing in at `/signin` sends an email, and the link opens `/welcome`.
- Optionally, add the site to [Google Search Console](https://search.google.com/search-console) using a DNS TXT record, and submit `https://myvedaverse.in/sitemap.xml`.

## 6. Getting found on Google

A new site isn't in Google's index until Google has found it, and that doesn't happen on its own for days or weeks. Tell Google directly:

1. Open [Google Search Console](https://search.google.com/search-console) and add a **Domain** property for `myvedaverse.in`. Verify it with the DNS TXT record Google shows, added at your registrar next to the records from section 3. If you can't edit DNS, add a **URL prefix** property for `https://myvedaverse.in` instead and verify it with the HTML tag: copy the `content` value into a `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` environment variable on Vercel, redeploy, then press Verify.
2. Under **Sitemaps**, submit `https://myvedaverse.in/sitemap.xml`.
3. Under **URL inspection**, paste `https://myvedaverse.in/`, then **Request indexing**.
4. Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (you can import the site from Search Console). Its tag goes in `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
5. Check progress with a search for `site:myvedaverse.in`. Expect it to appear within a few days, and to rank for the name "Veda Verse" before it ranks for anything broader.
6. **IndexNow (Bing and others).** After each production deploy, the `IndexNow` GitHub workflow sends the pages whose sitemap date changed in the last two days to Bing, Yandex, Naver, Seznam and Yep, so they visit them straight away. Bing's index also feeds other engines, DuckDuckGo among them. Google doesn't take part; the sitemap from step 2 covers it. The first time, run the workflow by hand from the repository's **Actions** tab with scope **all**, or run `node scripts/indexnow.mjs --all` locally. The key is `public/<key>.txt`; it is public by design, and if you ever replace it, the file's name and contents must stay the same 32 characters. Raising `CONTENT_UPDATED` in `content/learn` is what marks the chapters as changed.
7. **Profiles on other sites.** Once the LinkedIn page, YouTube channel and Instagram account exist, add their full addresses to `SOCIAL_PROFILES` in `content/landing.ts`. The home page then lists them in its structured data (`sameAs`), which tells search engines and AI tools that they and the site are one organisation, not one of the other businesses with a similar name.

Things that help once it's indexed: links from other sites (a profile page, a post, a college or community page that links to `https://myvedaverse.in`), and new pages for specific concepts, since each is something people can search for.

What the site already does for search, so you don't have to: a fast static home page and static chapter pages (each with its own title, description, canonical and article data), a title and description sized for results, a canonical address, a sitemap and `robots.txt`, structured data naming the site, a branded favicon, and a share image. The product behind sign-in is kept out of the index on purpose.

## 7. Counting visitors

Visitor counts are off until you choose a provider (see `lib/analytics.ts`). Both options count visits without cookies and keep no name, email or network address with the counts, and the privacy notice describes whichever one is on.

- **Umami (recommended).** Free on Umami Cloud's Hobby plan, and it reports the `utm_` tags on shared links, so you can see which post or platform sent each reader. Create an account at [umami.is](https://umami.is), add the website `myvedaverse.in`, copy its website ID, and set `NEXT_PUBLIC_ANALYTICS=umami` and `NEXT_PUBLIC_UMAMI_WEBSITE_ID=<the ID>` on Vercel. If the site's **Tracking code** in Umami shows a script address other than `https://cloud.umami.is/script.js`, also set `NEXT_PUBLIC_UMAMI_SCRIPT_URL` to it. Redeploy.
- **Vercel Web Analytics.** No new account: open the project on Vercel, choose **Analytics**, then **Enable**, and set `NEXT_PUBLIC_ANALYTICS=vercel`. Redeploy. On the free Hobby plan it shows referring sites but not `utm_` tags.

Only the public pages are counted; the product behind sign-in isn't. To switch providers later, change the variables and redeploy.

## 8. Weekly post drafts

Every Sunday at 08:00 IST the site drafts the coming week's social posts from its own "One idea a week" and checks them (see `MARKETING.md`). Two things carry them to you, and neither posts anything:

- **Email.** Set `MARKETING_DIGEST_TO` on Vercel to your own address and redeploy. The Sunday cron `/api/marketing-digest` then emails you the drafts, using the email settings and `CRON_SECRET` from section 2.
- **GitHub.** The **Marketing weekly** workflow puts the same drafts in its run summary and as a download, and checks every page in the sitemap. If a draft or a page has a problem, the run fails and GitHub emails you.

## Using a different host

Anything that runs Node works, including Railway, Render, Fly.io or a VPS with `npm ci && npm run build && npm start` behind nginx. Set the same four variables, point the A/CNAME records at that host, and get HTTPS from the host or from Let's Encrypt. Static-only hosting, such as shared cPanel hosting without Node, can't run it, because sign-in and the product need a server.
