# AGENTS.md

- Claim Pack purchase and refund emails use the server-only Lovable template helper in `src/lib/email-templates/send-email.ts`, with registered React Email templates and event-derived idempotency keys. Why: this project uses managed email sending, not a local queue or Resend for Claim Packs.

- Claim Pack payments use Lovable Payments: checkout is a server function (`src/lib/payments.functions.ts`), payment notifications land on `src/routes/api/public/payments/webhook.ts`, and order logic lives in `src/lib/claim-pack-orders.server.ts`. All provider calls go through `createStripeClient` in `src/lib/stripe.server.ts`. Why: the managed keys are gateway identifiers and the notification URL is fixed by the platform.
- Pack downloads stay on the `download-pack` Supabase edge function. Why: it was built, deployed and tested there, and it only needs the database and storage.
- Pure checkout rules (tiers, token rules, notification plan) live once in `supabase/functions/_shared/checkout.ts` and are imported by both the app server code and the edge function. Why: one tested source for both runtimes.
- `supabase/functions/_shared/claimPackBundle.js` is generated from `src/lib/claim-pack/edge.ts` with `bun run build:pack-bundle`; never edit it by hand, rebuild and redeploy `download-pack` after generator changes. Why: edge functions cannot import app source, and one generator must serve both.
