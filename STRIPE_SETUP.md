# Connecting Stripe to ReviewThenGo

Status: code is ready, Stripe is NOT connected. No keys, no live links, no
test payments have been made. Follow these steps to turn checkout on.

## How it works

The site uses Stripe Payment Links. The buyer clicks Buy, is sent to a
Stripe-hosted page, pays there, and Stripe handles the card. No secret key
is stored in this repo and none is needed. Each product has one Payment
Link URL, set as an environment variable. If a link is missing, that
product stays in preview mode and the buy button takes no payment.

Code: `src/lib/stripe.ts`. Wired into `src/routes/claim-pack.tsx`. The
disclaimer checkbox gates the buy button, so a buyer cannot reach Stripe
without ticking the acknowledgement first.

## What Tommy needs to do

1. Sign in to Stripe (stripe.com) and create two products:
   - Claim Pack, $29 CAD, one time. Launch price $19 for the first 100
     buyers: create the Payment Link at $19 now, then change the price to
     $29 in Stripe after the first 100 sales.
   - Money Guide, $9 CAD, one time.
2. For each product, create a Payment Link in the Stripe Dashboard
   (Payments, then Payment Links, then Create). Copy the link URL. It
   looks like `https://buy.stripe.com/xxxx`.
3. Add the two URLs as environment variables where the site is hosted:
   - `VITE_STRIPE_PACK_PAYMENT_LINK` = the Claim Pack link URL
   - `VITE_STRIPE_GUIDE_PAYMENT_LINK` = the Money Guide link URL
4. Redeploy the site. Vite bakes these variables in at build time, so a
   redeploy is required after adding them.
5. Test first with Stripe test mode: create test Payment Links, pay with
   the test card 4242 4242 4242 4242, and confirm the redirect works.
   Switch the two variables to the live links only when ready to sell.

## Two things still to decide before first sale

- Pack delivery after payment. Right now there is no automatic delivery:
  after Stripe takes the money, the buyer still needs to receive the pack
  PDF. Options are a download link on Stripe's success page, or a
  Supabase edge function that emails the pack on payment. Pick one before
  the first sale.
- The $9 Guide credit toward the pack (pack is $20, not $29, within 30
  days of buying the guide). With Payment Links this needs a Stripe
  coupon code for guide buyers, or it is handled manually. Pick one
  before the first sale.

## What is NOT needed

- No Stripe secret key, no publishable key, and no Stripe SDK in the
  browser. Payment Links are public URLs.
- No code change is needed to go live. Only the two environment variables
  and a redeploy.
