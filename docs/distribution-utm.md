# Daily distribution links

Use UTM on every external link: every post, profile, QR code, partner
link, backlink outreach, email and share link gets utm_source,
utm_medium and utm_campaign. Sources: facebook/instagram/tiktok/
youtube/x/whatsapp, medium social (email, qr, partner or referral where
that is the real medium). Campaign names lowercase with hyphens, one
campaign per posting series: daily-board, daily-check,
disruption-alert, airport-card, claim-deadline, partner-resource.
Never put a flight, date, passenger or any personal data in UTM
values.

- Board: https://www.reviewthengo.com/flight-status?utm_source=facebook&utm_medium=social&utm_campaign=daily-board
- Checker: https://www.reviewthengo.com/claim-checker?utm_source=tiktok&utm_medium=social&utm_campaign=daily-check

GA4 key events to mark: checker_result_shown, claim_cta_click,
claim_pack_click. Judge checker starts and results per 100 real visits
(engaged, non-Direct or UTM-tagged sessions, excluding ga_debug and
test campaigns), result rate per start, and Claim Pack clicks per 100
results. Raw Direct/desktop volume is mostly automated traffic, not
demand; see docs/analytics.md for the reporting segments and the
labelled tracking-test procedure.
