# JCAC Mysuru · The Art of Heritage

Local implementation and staging guide. The live JCAC domain has not been changed.

## Run

Use Node 24 and npm. Run `npm ci` followed by `npm run dev`. Open the address printed by Vite. The public app uses the official-site snapshot in development without credentials. The footer identifies preview mode. Forms validate locally without saving. WhatsApp, map and ticket links lead to real external destinations.

Run `npm run lint`, `npm test`, `npm run dbtest` and `npm run build`. With Chrome installed and the dev server on port 5173, run `npm run e2e` and `node check.mjs`. The latter writes 1440.png and 390.png and reports home page widths. Run `npm run preview` after building. To build the offline snapshot explicitly, set VITE_PREVIEW=true before the build. Production without Supabase or that opt-in shows a configuration error.

## Supabase staging

1. Create an isolated staging project. Disable public signups in Auth. Use the SQL editor to execute supabase/migrations/20261215000000_core.sql once, then supabase/seed.sql. Alternatively run `npx supabase login`, `npx supabase link --project-ref PROJECT_REF` and `npx supabase db push --include-seed` with an initialized CLI project. Use only a fresh staging project. The migration creates the public media bucket with an 8 MB image limit and admin write policy. Keep personal data out of media.
2. Create a user in Authentication and provision that UUID in the SQL editor with `insert into public.profiles(id,admin) values ('USER_UUID',true);`. Sign in at /admin. Revoke access by setting admin to false. Only grant accounts to trusted editors.
3. Copy .env.example to .env.local. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to the project URL and public anon key. Set VITE_SITE_URL to the preview origin, VITE_PREVIEW=false and optionally VITE_GOOGLE_MAPS_EMBED_URL to the approved embed. Never supply a service role key to Vite.
4. Set SITE_ORIGIN to that exact origin without trailing slash and RATE_SALT to a random private string in Edge Function secrets. SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are backend runtime variables provided by Supabase. Deploy using `npx supabase functions deploy submit --no-verify-jwt`. This guest endpoint validates input and uses the restricted receive RPC. Confirm the proxy forwards reliable client addresses and test limits before launch. The database limits successful requests to six per ten minutes per bucket. Add gateway abuse controls for failed requests.
5. Test guest and admin access, duplicate submissions, concurrent bookings, full events, image upload and CSV export in staging. PGlite tests use stub Auth and Storage schemas. They cannot verify the hosted services. Review consent, retention, backups and media permissions with the owner.

## Editorial workflow

Content, submissions, audit history and media are in /admin. Choose a type and stable lowercase slug. Upload images from the editor, then save and publish. Position controls order within lists. Archiving means clearing Published. Gallery categories group images. Course body contains faculty, times, age and fee text. Event times need an explicit offset such as +05:30. With no end time the listing leaves Upcoming at the start. Booking accepts a verified HTTPS URL, contact, closed or internal. Internal events require positive capacity. Announcements link to events. Use settings body with slug homepage for hero description, email and phone for footer details or seo-home and seo-academy for page descriptions. Other contact placements are in source. Journal appears after publishing a journal record. Supply owner-approved page records with slugs privacy-policy and terms-and-conditions to enable their footer links. Keep at least one published slide.

Data uses a shared content table and a private submissions table instead of separate tables per module. Referential links use subject UUIDs. Profiles, rate limits and audit history are separate. Filter submission types and export one page at a time. Editing content does not update the seed snapshot. generate.mjs regenerates both seed files from curated entries. images.mjs derives small WebP variants and a mobile AVIF from local originals.

## Deployment

Use `npx vercel login`, `npx vercel link` and `npx vercel` for a new preview project. Configure Vite environment variables separately for Preview and Production. Update the function origin for the active staging domain. For a stable preview use a staging alias. Rebuild after changing Vite settings. Verify deep links, SEO and all private workflows. Run `npx lighthouse PREVIEW_URL --chrome-flags="--headless"`. Only after release approval use `npx vercel --prod`. Add the chosen domain in Vercel Settings and review required DNS records with the domain owner. Do not change production DNS without explicit approval.

## Outstanding release work

No hosted deployment, provider verification or external submissions were made. The editor combines related modules. Independent faculty records, biography pages, section drag ordering, dedicated album management, a statistics overview, workshop-specific capacity registration, full event credits, and exhaustive journey tests remain incomplete. Search is a full-page route. Some detail layouts are shared. Metadata is client-rendered and the sitemap is static. Add prerendering and refresh sitemap URLs before release. Unknown SPA paths render a visual 404 with a successful HTTP response. Verify keyboard and screen reader behaviour, photo rights and source changes. See CONTENT_INVENTORY.md and DESIGN_SYSTEM.md.
The original demo is at /. The second concept uses /demo-2/ and its own nested routes. Both share content. Run node comparison.mjs to package the existing desktop and mobile screenshots into the standalone JCAC-designs.html viewer.

# JCAC2
