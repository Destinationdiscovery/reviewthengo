# ReviewThenGo Stripe checkout setup

Claim Pack USD 29, Claim Pack Premium USD 99, Stripe Checkout plus Supabase
edge functions. The code is built key-ready and disabled. Nothing is for
sale, no checkout is reachable, and no payment can be taken until every
step below is done and both enable flags are turned on deliberately.

How it works once live:

1. Buyer clicks Buy on /claim-pack. The browser asks the
   `create-checkout-session` edge function for a Stripe Checkout URL and
   redirects. Pack answers go to our edge function only; Stripe metadata
   carries the tier, order ID, and a hash of the answers.
2. Stripe hosts the payment page. Card details never touch this site.
3. `stripe-webhook` verifies the Stripe signature, is idempotent on the
   event ID, marks the order paid, creates a download token (only its hash
   is stored, 7 days, max 5 downloads), and emails the download link
   through Resend.
4. The success page (`/checkout-success`) polls for the paid order and
   shows a download button. The emailed link (`/pack-download`) is the
   durable copy. `download-pack` checks expiry, count, and revocation,
   then returns a 10 minute signed URL for the private pack file.
5. A refund or chargeback revokes every download token on the order and
   emails the buyer on refund.

## Step 1: Stripe account (Tommy only)

1. Create the Stripe account at stripe.com in the business name that will
   receive payouts. Complete identity verification and add the bank
   account for payouts. Nobody else can do this step.
2. In Stripe settings, set the public business name, support email
   (support@reviewthengo.com), statement descriptor, and receipt settings.
   Turn on email receipts if wanted; our download email is separate.
3. Stay in test mode (the toggle in the Stripe dashboard) for steps 2 to 7.
   Test mode has its own products, prices, keys, and webhook secret. Live
   mode repeats the same setup with live values in step 8.

## Step 2: Products and prices, test mode first

In Stripe dashboard, Product catalogue, create two products:

| Product | Price | Type |
|---|---|---|
| Claim Pack | USD 29.00 | One time |
| Claim Pack Premium | USD 99.00 | One time |

- Currency USD for both. No recurring price, no trial.
- Set each product's tax code to a digital goods / electronically supplied
  services code (Stripe Tax product tax code, for example "Digital goods"
  or the closest software/services code your accountant confirms). This
  decides how Stripe Tax treats the sale.
- After creating each price, copy its price ID (starts with `price_`).
  Price IDs are not secret, but they still go in Supabase secrets, not in
  the repo, so test and live can differ without a code change.
- The edge function checks the price behind each ID is exactly USD 29.00 /
  USD 99.00 and active before creating a session, so a wrong ID fails
  closed instead of selling at the wrong amount.

Optional, in Stripe settings: enable Adaptive Pricing if local currency
display at checkout (EUR, GBP, CAD) is wanted, and enable Apple Pay /
Google Pay under payment methods. Adaptive Pricing also needs the
`STRIPE_ADAPTIVE_PRICING_ENABLED` secret set to `true`.

## Step 3: Stripe Tax, registrations, filing responsibility

Stripe Tax calculates tax; it does not register or file for you. With
Stripe direct, Tommy is the merchant. Before live sales:

1. Talk to an accountant about where registration is required for digital
   goods sold to consumers: EU VAT (OSS scheme), UK VAT, Canada GST/HST
   (and Quebec QST), and US state sales tax nexus. This is the known
   trade-off of Stripe direct versus a merchant of record.
2. In Stripe dashboard, Tax settings: set the origin address, default tax
   code, and add each registration (country/state, registration number,
   start date) once it exists. Stripe Tax only collects where a
   registration is active.
3. Decide filing: Stripe Tax reporting plus accountant filing, or a
   Stripe filing partner. Set a calendar reminder for each filing period.
4. Only then set the `STRIPE_AUTOMATIC_TAX_ENABLED` secret to `true`.
   With it on, checkout collects the billing address and shows tax before
   payment. With it off, no tax is calculated or shown.

## Step 4: Supabase migration and edge functions

1. Apply the migration `supabase/migrations/20261218220000_claim_pack_orders.sql`
   to the Supabase project (Lovable/Supabase migration flow, or
   `supabase db push`). It creates `orders`, `download_tokens`,
   `stripe_events` (all private, RLS on, no public policies) and the
   private `claim-packs` storage bucket.
2. Deploy the three edge functions: `create-checkout-session`,
   `stripe-webhook`, `download-pack` (Lovable deploy, or
   `supabase functions deploy <name>`). `supabase/config.toml` already sets
   `verify_jwt = false` for all three: the webhook authenticates by Stripe
   signature, checkout creation is gated by the `CHECKOUT_ENABLED` secret,
   downloads authenticate by token.

## Step 5: Secrets

Set these in Supabase, Edge Functions, Secrets. Names only here; values
never go in chat, the repo, or any `VITE_` variable.

| Secret | Value |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe secret key for the current mode (test first) |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook endpoint from step 6 |
| `STRIPE_PRICE_CLAIM_PACK` | Price ID of the USD 29 Claim Pack price |
| `STRIPE_PRICE_PREMIUM` | Price ID of the USD 99 Premium price |
| `CHECKOUT_ENABLED` | `false` until go-live, then `true` |
| `STRIPE_AUTOMATIC_TAX_ENABLED` | `true` only after step 3 registrations exist |
| `STRIPE_ADAPTIVE_PRICING_ENABLED` | `true` only if Adaptive Pricing is on in Stripe |
| `SITE_URL` | `https://reviewthengo.com` (success, cancel, download links) |
| `RESEND_API_KEY` | Already used by send-email; confirm it is set |
| `EMAIL_FROM` | Sender for order email, for example support@reviewthengo.com |

Already present for other functions and reused: `SUPABASE_URL`,
`SUPABASE_SERVICE_ROLE_KEY`.

In Lovable, project environment variables (frontend, build time):

| Variable | Value |
|---|---|
| `VITE_CHECKOUT_ENABLED` | unset or `false` until go-live, then `true` |

That is the only frontend flag. There is no Stripe publishable key in the
frontend because Checkout is hosted by Stripe; the browser only follows
the redirect URL. Never add a secret key as a `VITE_` variable: anything
`VITE_` is shipped to every visitor.

## Step 6: Webhook endpoint

In Stripe dashboard, Developers, Webhooks, add an endpoint (test mode
first):

- URL: `https://<supabase-project-ref>.supabase.co/functions/v1/stripe-webhook`
  (the project ref is in the Supabase project settings; it is the same host
  the other edge functions use).
- Events to send, exactly these four:
  - `checkout.session.completed`
  - `checkout.session.expired`
  - `charge.refunded`
  - `charge.dispute.created`
- Copy the endpoint signing secret into the `STRIPE_WEBHOOK_SECRET`
  Supabase secret. Test and live endpoints have different secrets.

## Step 7: Test card flow, end to end in test mode

Set `CHECKOUT_ENABLED=true` in Supabase secrets and
`VITE_CHECKOUT_ENABLED=true` in a preview build only. Then:

1. Open /claim-pack, click Buy the Claim Pack. Stripe Checkout shows
   USD 29.00 (plus tax if Stripe Tax is on and a registration covers the
   test address).
2. Pay with test card `4242 4242 4242 4242`, any future expiry, any CVC,
   any postal code. Success page shows the download button; the order
   email arrives with the download link.
3. Download from both links. Confirm the pack file opens, the count goes
   down, and the 6th download on one link is refused.
4. Repeat for Premium at USD 99.00.
5. Cancel a checkout: back on /claim-pack, no order paid, no email.
6. Declined test card `4000 0000 0000 0002`: no download, no paid order.
7. In Stripe, resend the `checkout.session.completed` webhook event:
   still one order, one email (idempotency).
8. Refund the test payment in Stripe: download links stop working, refund
   email arrives.
9. Check the `orders` row: tier, email, amount, tax, payment intent ID.
   Check `download_tokens`: hash only, no readable token.
10. Mobile check on a phone, including Apple Pay / Google Pay if enabled.

Pack file note: after payment the webhook generates the buyer's pack from
the answers stored on the order and saves one zip (complete pack as PDF and
DOCX, plus each document in both formats) to the private `claim-packs`
bucket, then sets `orders.pack_storage_path`. If that fails, `download-pack`
retries generation; until the file exists a download answers
`pack_not_ready` and does not burn a download. Checkout refuses to start
(`pack_details_invalid` / `pack_not_eligible`) unless the pack can be
generated from the buyer's answers, so nobody pays for a pack that cannot
be written.

The edge functions use `supabase/functions/_shared/claimPackBundle.js`, a
generated copy of `src/lib/claim-pack`. After changing the generator or
`src/lib/checker.ts`, run `bun run build:pack-bundle` and redeploy the three
functions. `claim-pack-bundle.test.ts` fails when the bundle is stale.

Bucket note: on Lovable Cloud the `claim-packs` bucket is created with the
storage tool, not by the migration, so the applied migration is the same
SQL without the bucket row.

## Step 8: Go-live checklist

- [ ] Accountant confirms tax registrations and filing (step 3).
- [ ] Terms of sale and refund policy pages live and linked at checkout
      (30 day refund wording from the Dec 18 spec, no payout guarantee).
- [ ] Live mode products/prices created (USD 29 / USD 99), live price IDs
      in `STRIPE_PRICE_CLAIM_PACK` / `STRIPE_PRICE_PREMIUM`.
- [ ] Live `STRIPE_SECRET_KEY` in Supabase secrets.
- [ ] Live webhook endpoint created with the four events, live signing
      secret in `STRIPE_WEBHOOK_SECRET`.
- [ ] `STRIPE_AUTOMATIC_TAX_ENABLED` matches the registrations in place.
- [ ] Pack generation proven: test purchase downloads PDF and DOCX.
- [ ] Set `CHECKOUT_ENABLED=true` (Supabase) and
      `VITE_CHECKOUT_ENABLED=true` (Lovable), then publish.
- [ ] Tommy makes one real USD 29 purchase, downloads, refunds it, and
      confirms the refund email, revoked link, payout, and tax report.
- [ ] Only then announce. To stop sales fast, set either enable flag back
      to `false`: frontend flag removes buy buttons on next publish, the
      Supabase secret stops new sessions immediately.

## Publish click

Code changes reach the live site only when Tommy clicks Publish in
Lovable. Setting `VITE_CHECKOUT_ENABLED=true` also needs a publish to take
effect, because it is baked in at build time. Supabase secrets and edge
functions take effect on deploy, with no publish needed.
