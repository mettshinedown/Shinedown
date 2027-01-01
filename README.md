# Shinedown VIP Experience

An independently operated VIP experience information and customer-services website.

## Current project configuration

- Featured experience: Brent Smith & Beth Hedges Super Fan Visit
- Venue: Bridgestone Arena, 501 Broadway, Nashville, TN 37203, United States
- Event date/time: intentionally unconfigured until formally released
- Package amount: USD 3,000
-Outstanding aamount: USD 1,700
- Owner-reported payment configuration: USD 1,300 paid; USD 1,700 remaining

## Important implementation status

This archive updates the existing Next.js frontend and central experience configuration. It does **not** yet implement production authentication, Supabase persistence, administrator authorization, or payment-provider verification. The customer-specific payment amounts are kept out of public pages. Do not expose them to a customer until a verified transaction is linked to that customer's authenticated account.

The owner has stated that the USD 1,300 payment is genuine and verified. This code archive does not independently verify that transaction and intentionally does not fabricate a transaction reference, timestamp, receipt, or provider confirmation.

## Run locally

```bash
npm install
npm run dev
```

## Before production

1. Connect Supabase Auth and server-side session handling.
2. Add PostgreSQL tables and Row Level Security for profiles, experiences/events, bookings, payment records, notifications and administrator activity.
3. Import the actual payment through a secure admin workflow with its provider reference and verification evidence; do not hardcode it into a public page.
4. Implement administrator role checks on the server, not only in the UI.
5. Complete legal policies with the actual operator details and have them reviewed.
6. Add authorized, licensed photography and confirm the scope of event/artist/venue permissions.
7. Run tests, type checks and a production build after environment configuration.

## Environment variables

No secrets or provider credentials are included in this archive. Add them only through a secure local environment file or the hosting provider's environment settings.
