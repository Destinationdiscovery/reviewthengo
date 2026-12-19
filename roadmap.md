# Roadmap

## Claim Pack payments (docs/stripe-setup.md)
- [x] Lovable Payments enabled in test mode; products Claim Pack USD 29 and Premium USD 99 created
- [x] Embedded checkout, payment notification handler, order tables, private pack storage, download function
- [x] Test run: 4242 purchase downloads real pack, decline, refund revokes, duplicate notification
- [ ] Waiting on Tommy: verify reviewthengo.com as a sending domain so order emails deliver (Resend refuses with 403)
- [ ] Confirm real notification delivery to the preview endpoint with one more test purchase after this change is saved
- [ ] Buying stays closed (VITE_CHECKOUT_ENABLED and CHECKOUT_ENABLED off) and coming-soon wording stays until Tommy confirms
- [ ] Live payments only after Tommy confirms; then add refund and dispute events to the live endpoint
- [ ] After publish: delete unused create-checkout-session and stripe-webhook edge functions
