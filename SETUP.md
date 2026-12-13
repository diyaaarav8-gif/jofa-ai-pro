# JOFA AI PRO setup guide

## What is included

- `src/` — React application and black/gold styling.
- `supabase/schema.sql` — starting database schema, auth profile trigger and RLS policies.
- `.env.example` — required public frontend configuration.
- PWA manifest setup in `vite.config.ts`.

## Set up Supabase

1. Create a Supabase project.
2. Open Project Settings → API and copy the Project URL and anon/public key.
3. Create a `.env` file in the project root using `.env.example` as the template:
   - `VITE_SUPABASE_URL=...`
   - `VITE_SUPABASE_ANON_KEY=...`
4. Open SQL Editor in Supabase and run all of `supabase/schema.sql`.
5. Register your own user through the app.
6. In SQL Editor, make that verified account an administrator by running:
   `update public.profiles set role = 'admin' where email = 'YOUR-LOGIN-EMAIL';`
   Replace the email. Do not make customer accounts admins.

## Phone-only workflow

Editing a full React project entirely on Android is possible but can be awkward. Use a browser-based coding workspace that supports importing a ZIP and running Node/Vite, or GitHub's web editor to upload the extracted files. GitHub itself stores code; it does not run the app. To deploy, connect the repository to a static hosting provider that supports Vite builds.

Build command: `npm run build`
Output folder: `dist`

## Before live trading

Do not enable live signals until all of these are done:
- Choose a licensed/reliable market data source and verify its pair coverage, timestamp freshness, bid/ask spreads and usage rights.
- Implement a server-side scanner and scheduler; do not run private market-data credentials in the browser.
- Implement signal qualification, early-entry/confirmation logic, and auditable outcome evaluation using sufficiently granular price data.
- Enforce a maximum five-minute holding period from actual entry/fill on the server/broker side. A browser countdown alone is not enforcement.
- If TP and SL may both have been reached within the same candle and tick sequence is unavailable, mark the outcome unresolved rather than guessing.
- Test across historical and forward data. Never claim guaranteed accuracy or profitability.

## Still to integrate

1. Market data adapter and 30-pair scanner worker.
2. Server-side signal publisher and permanent result/event logging.
3. Payment provider with server-side webhook verification and membership expiry.
4. Push notifications and notification history.
5. AI support provider, ticket creation and admin escalation.
6. Admin management screens and audited admin actions.
7. Production security review, backups, monitoring and PWA icon artwork.

## Logo

The supplied logo artwork is not included in this source archive because the app uses a lightweight generated icon placeholder. Replace `public/favicon.svg` and add square `public/icon-192.png` and `public/icon-512.png` files derived from your approved JOFA logo artwork. Keep a readable square crop for the launcher icon.
