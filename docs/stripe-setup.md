# ReviewThenGo Claim Pack payments

Claim Pack USD 29 one-time. Premium is coming soon and cannot be sold: pricing shows coming soon, checkout server rejects premium tier, sold through
Lovable Payments (Stripe, managed by Lovable). There are no payment keys,
price IDs or webhook secrets to copy anywhere: Lovable provisions them.
Nothing is for sale until both enable flags are turned on deliberately.

## How it works

1. Buyer fills in the flight details on /claim-pack and clicks Buy. The
   browser calls the `createClaimPackCheckout` server function
   (`src/lib/payments.functions.ts`). It refuses unless checkout is enabled,
   the pack can be generated from the answers, and the checker shows the
   flight as possibly eligible. Pack answers stay in our database; the
   payment provider gets the tier, order ID and a hash of the answers.
2. The payment form opens on the page (embedded checkout). Card details
   never touch this site.
3. Payment notifications arrive at `/api/public/payments/webhook`
   (`src/routes/api/public/payments/webhook.ts`). The signature is verified,
   handling is idempotent on the event ID (`stripe_events`), the order is
   marked paid, the pack zip (PDF and DOCX) is generated into the private
   `claim-packs` bucket, a download token is created (hash only, 7 days,
   max 5 downloads) and the link is emailed through Lovable Emails. Logic:
   `src/lib/claim-pack-orders.server.ts`.
4. The success page (`/checkout-success`) polls for the paid order and
   shows a download button. The emailed link (`/pack-download`) is the
   durable copy. The `download-pack` edge function checks expiry, count and
   revocation, then returns a 10 minute signed URL.
5. A refund or chargeback revokes every download token on the order and
   emails the buyer on refund. A later or repeated payment notification
   never reopens a refunded order.

Events used: `checkout.session.completed`,
`checkout.session.async_payment_succeeded`, `checkout.session.expired`,
`charge.refunded`, `charge.dispute.created`. Both test and live endpoints
are subscribed to these events. Stripe go-live completed on 19 Dec 2026.

## Products

| Product ID | Price ID | Amount |
|---|---|---|
| `claim_pack` | `claim_pack_onetime` | USD 29.00 one time |
| `claim_pack_premium` | `claim_pack_premium_onetime` | USD 99.00 one time |

Tax code on both: `txcd_10503000` (digital documents, downloadable, non
subscription, permanent rights). Checkout checks the price is exactly the
spec amount and active before starting, so a changed price fails closed.

## Tax

Checkout sessions use full compliance handling
(`managed_payments: { enabled: true }`): tax is calculated, collected, filed
and remitted for the seller for buyers in about 80 countries, with fraud,
dispute and transaction support handled too. Cost: +3.5% per transaction on
top of standard fees. Buyers see `LINK.COM*` plus the business name on their
statement. To switch to calculate-and-collect only (+0.5%, seller files),
replace that parameter with `automatic_tax: { enabled: true }`.

## Tommy settings in Lovable / Stripe (currency and seller name)

Session creation in `src/lib/claim-pack-orders.server.ts` now sets
NO `adaptive_pricing` parameter: Stripe Managed Payments rejects
that field outright and session creation fails (verified Dec 19,
2026 live retest: "Checkout could not start"). Managed Payments
forces adaptive pricing on; the price is USD 29 and checkout copy
tells buyers to choose US$29.00. Dashboard setting below is the
only way to change presentment currency. The embedded payment
form, including the Pay button and the amount and currency it shows, is
rendered and controlled by Stripe. Nothing in this repo can change the
Pay button amount, the currency offered, or the seller name shown.

Tommy, in the Lovable Payments / Stripe dashboard for the live account:

1. Adaptive Pricing / local currency: turn OFF Adaptive Pricing (local
   currency presentation) if the setting is available, so buyers are
   charged the USD 29 price as USD. If it cannot be turned off, set the
   default / presentment currency to USD if that option is offered.
   Reason: local currency presentation has been observed adding about a
   4% conversion fee on top of USD 29, plus tax. The site now warns
   buyers about this and tells them to choose USD if offered, but only
   this setting stops it.
2. Merchant display name: the payment form currently shows the seller as
   "Life Hacks". Change the merchant / business display name to
   "ReviewThenGo" if the Lovable/Stripe settings allow it. Until then the
   site, checkout and terms state that Life Hacks is the seller for
   ReviewThenGo, so buyers are not surprised.
3. After changing either setting, run one live checkout up to (not
   through) the Pay button and confirm: currency shown is USD, total is
   USD 29 plus any tax only (no conversion fee), and the seller name
   shown matches the site copy. If the name becomes ReviewThenGo, tell
   Jude so the Life Hacks copy can be removed from PricingTiers and
   /terms-of-sale.

## Flags and secrets

| Name | Where | Meaning |
|---|---|---|
| `CLAIM_PACK_SALES_OPEN` | source constant in src/lib/stripe.ts | Owner-approved launch switch; shows buying only with a configured payments token |
| `CHECKOUT_ENABLED` | secret | `true` allows LIVE checkouts only (production origin); never opens sandbox |
| `CHECKOUT_TEST_ENABLED` | secret | `true` allows sandbox checkouts only (preview/localhost origin). Set `false` before live flip |
| `SITE_URL` | secret | base of the emailed download link |
| `LOVABLE_API_KEY` | platform-managed secret | Lovable purchase/download and refund emails |

`VITE_PAYMENTS_CLIENT_TOKEN` (in `.env.development`, test) is written by
Lovable. Without a token for the build, buying stays closed.

## Test run, 19 Dec 2026 (test mode)

- Card 4242 4242 4242 4242: USD 29 paid, order marked paid, pack generated,
  zip downloaded from the success page; PDF and DOCX open and carry the
  buyer's name and flight.
- Card 4000 0000 0000 0002: declined in the form, no paid order.
- Refund: order marked refunded, all links revoked, download answers
  `revoked`. Repeated refund notification acknowledged as duplicate. Payment
  notification replayed after the refund did not reopen the order.
- Wrong signature: refused (400).
- Notifications were replayed to the handler with real test events and a
  valid signature, because the preview endpoint only gets new code after the
  change is saved. Real delivery to the endpoint is still to be confirmed.
- Historical order email failure: Resend rejected the original sender.
  This was replaced with Lovable Emails. On 19 Dec at 17:40 UTC a fresh
  4242 purchase completed, the order was marked paid, the success page
  offered its pack download, and a managed sent event was recorded.
  Tommy confirmed receipt in Outlook Junk. The email link still needs
  a buyer-side click check; refund email receipt has not been checked.

## Go-live checklist

Owner approved launching only the USD 29 Claim Pack on 19 Dec 2026.
Premium stays Coming Soon and is rejected by the client and server.
The owner approved the refund policy in /terms-of-sale: 14 days for failed
generation/download or our material errors, not airline refusals or change
of mind after successful download; non-waivable consumer rights remain.
Tommy confirmed opening real sales. Production checkout visibility uses the owner-approved source launch switch;
live checkout is on and sandbox checkout is off. Arbitrary VITE_* variables
were absent from the published bundle, so they are not used for this decision.
Lovable Emails is configured for notify.reviewthengo.com, with DNS Active. Claim Pack purchase/download and refund sends now use the
registered React Email templates and the managed email helper. No local
email queue, email cron or generic send endpoint is needed. Other legacy
email functions still use Resend; do not delete its key until those uses
are separately replaced. Outlook receipt was confirmed in Junk, not Inbox.

- [x] Sending domain Active and fresh test purchase email received in Outlook Junk.
- [ ] Buyer confirms the email download link works, and refund email receipt.
- [x] Fresh test payment produced a paid order and sent email without replaying events.
- [x] Terms of sale and refund policy approved by Tommy, linked from /claim-pack.
- [x] Configure Lovable purchase/download and refund templates, authenticated preview route and per-order sends.
- [x] Purchase email delivery verified after domain verification; owner approved launch.
- [x] Tommy claims the payments account and finishes go-live in the
      Payments tab; add `charge.refunded` and `charge.dispute.created` to
      the live notification endpoint.
- [x] With Tommy's confirmation: set `CHECKOUT_TEST_ENABLED=false`,
      `CHECKOUT_ENABLED=true`, owner-approved source launch switch on, publish. Live flag no longer opens sandbox (Dec 19 fix:
      separate gates + origin/environment binding, Premium fulfilment
      rejected in webhook).
- [ ] One real USD 29 purchase, download, refund.
- [ ] After publishing, delete the unused `create-checkout-session` and
      `stripe-webhook` edge functions that are still deployed (they refuse
      every request).

The `download-pack` edge function uses
`supabase/functions/_shared/claimPackBundle.js`, a generated copy of
`src/lib/claim-pack`. After changing the generator or `src/lib/checker.ts`,
run `bun run build:pack-bundle` and redeploy `download-pack`.
