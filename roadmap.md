# Roadmap

## Claim Pack payments (docs/stripe-setup.md)
- [x] Lovable Payments enabled in test mode; products Claim Pack USD 29 and Premium USD 99 created
- [x] Embedded checkout, payment notification handler, order tables, private pack storage, download function
- [x] Test run: 4242 purchase downloads real pack, decline, refund revokes, duplicate notification
- [x] Configure Lovable purchase/download and refund email templates and replace Claim Pack Resend sends
- [x] notify.reviewthengo.com Active; fresh test purchase email sent and owner confirmed receipt in Outlook Junk
- [ ] Buyer checks the emailed download link and marks the message Not junk; waits on owner
- [x] Fresh 4242 purchase marked paid and success page offered download without event replay
- [x] Owner approved USD 29 Claim Pack launch only; Premium stays Coming Soon
- [x] Owner approved the 14-day error/delivery refund policy
- [x] Owner approved live USD 29 sales; live switch enabled, test switch disabled, production buying visibility on
- [ ] Publish and check the public buying page
- [ ] One real USD 29 purchase, download and refund, waits on owner using their own card
- [ ] Refund email receipt, waits on that refund
- [x] Stripe go-live completed; live endpoint subscribed to refund and dispute events
- [ ] After publish: delete unused create-checkout-session and stripe-webhook edge functions
