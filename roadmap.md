# Roadmap

## Claim Pack payments (docs/stripe-setup.md)
- [x] Lovable Payments enabled in test mode; products Claim Pack USD 29 and Premium USD 99 created
- [x] Embedded checkout, payment notification handler, order tables, private pack storage, download function
- [x] Test run: 4242 purchase downloads real pack, decline, refund revokes, duplicate notification
- [x] Configure Lovable purchase/download and refund email templates and replace Claim Pack Resend sends
- [ ] Verify notify.reviewthengo.com DNS, then test purchase email delivery and its download link
- [ ] Confirm real notification delivery to the preview endpoint with one more test purchase after this change is saved
- [x] Owner approved USD 29 Claim Pack launch only; Premium stays Coming Soon
- [x] Owner approved the 14-day error/delivery refund policy
- [ ] Enable public USD 29 sales after purchase email verification and end-to-end notification test; preview checkout can be tested now
- [x] Stripe go-live completed; live endpoint subscribed to refund and dispute events
- [ ] After publish: delete unused create-checkout-session and stripe-webhook edge functions
