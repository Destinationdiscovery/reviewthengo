# News ticker

Homepage, `/flights`, and `/flight-status` read `public/data/news-ticker.json` with no-store caching.

Rules:
- Every item needs headline, plain text, source name, source URL, `observedAt`, and `expiresAt`.
- Verify from FAA, airport, airline, FlightAware, or a dated report naming its source. Never carry a count forward as current.
- Set expiry no later than the next planned refresh, and always before the claim would mislead. Expired and future items are hidden automatically.
- Keep no payout promise. Ticker reports disruption; checker explains possible rights.
- Update `updatedAt`, build, push, publish through Lovable, then verify live JSON and pages.
