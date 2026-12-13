# JOFA AI PRO — Starter package

A mobile-first React + TypeScript PWA starter for JOFA AI PRO. It includes a branded customer interface, sign-in/sign-up UI, navigation for signals/history/membership/support, an admin entry point, and a Supabase schema with row-level security policies.

## Important status

This ZIP is a **starter application**, not a finished live trading product. The market scanner, live price feed, signal evaluation, verified payments, push notifications, AI support provider and production admin operations still need integration and testing. Demo signal cards are examples only and must not be traded.

## Quick start

1. Extract the ZIP.
2. Install Node.js on a computer, or use a browser-based development environment that supports Node projects.
3. Copy `.env.example` to `.env` and add your Supabase project URL and anon key.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Install dependencies with `npm install`.
6. Start with `npm run dev`; build with `npm run build`.

See `SETUP.md` for phone-friendly setup notes.

## Safety

- Never put Supabase `service_role` keys, payment secrets, or market-data secrets in frontend files.
- Never trade the sample cards.
- No signal can guarantee a win. The five-minute maximum holding period needs broker/price-feed-aware server-side enforcement before live use.
- Only promote an account to admin from the Supabase SQL Editor after verifying the account email.
