# Roadmap

## Claim Pack payments (docs/stripe-setup.md)
- [x] Backend resumed; pack generation wired to paid orders; flight details form (hidden while checkout is off)
- [ ] Apply order tables migration, create private claim-packs bucket, deploy the 3 functions
- [ ] Waiting on Tommy: Stripe test products (USD 29 / USD 99), Stripe Tax origin address, webhook endpoint, then secrets
- [ ] Test mode run: 4242 purchase downloads real pack, decline, resend event, refund revokes; report results
- [ ] Keep CHECKOUT_ENABLED / VITE_CHECKOUT_ENABLED off and coming-soon wording until tests pass
- [ ] Live keys only after Tommy confirms
