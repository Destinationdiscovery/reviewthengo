# News ticker

Homepage, `/flights`, and `/flight-status` read `public/data/news-ticker.json` with no-store caching.

## Daily refresh, aligned with board sweeps

Tommy approved daily ticker updates Dec 25, 2026. The ticker refreshes inside the existing board sweep jobs, in the same commit and Lovable deploy as the board. No separate ticker job.

- Morning Pass B, daily 7:10 a.m. America/Toronto (`reviewthengo-board-sweep-morning`): refresh the ticker for today while completing yesterday's board.
- Evening Pass A, daily 8:40 p.m. America/Toronto (`reviewthengo-board-sweep-evening`): refresh the ticker for tonight and tomorrow morning while archiving today's board so far.
- Fallback checks at 8:00 a.m. and 9:00 p.m. verify the live ticker JSON matches the repo and shows no expired item. They do not deploy.

## Rules

- Every item needs `id`, headline, plain text, source name, source URL, `observedAt`, and `expiresAt`. Maximum five items.
- Verify from FAA NAS, an airport, an airline advisory/status page, FlightAware aggregate data already gathered in the sweep, or a dated report naming its source. Never carry a count, ground stop, delay program, waiver, or weather claim forward as current without re-verifying it in that run.
- Do not make extra FlightAware calls just for the ticker, and never use FlightAware after an HTTP 429 stopped that provider for the run. Use FAA, airport, and airline sources instead.
- `observedAt` is when the source observed or issued the fact, not when the job ran. Counts and live status must have been observed within the previous three hours. An airline or airport advisory issued earlier may run only while its stated effective window is current.
- `expiresAt` is the earliest of: the source or advisory end, six hours after `observedAt` for counts and live status, and the next scheduled sweep (8:40 p.m. after the morning run, 7:10 a.m. next day after the evening run). Always expire before the claim could mislead. Expired and future items are hidden automatically.
- If nothing current is verified, publish `items: []` with a fresh `updatedAt`. An empty ticker is correct; stale news is not. Never invent a quiet-day claim from missing coverage: uncovered is not zero, and no verified disruption item does not prove no disruption.
- Keep no payout promise. Ticker reports disruption; checker explains possible rights.
- Validate the JSON before commit: parseable, required fields present, HTTPS source URLs, unique ids, `observedAt` not in the future, `expiresAt` after the run time and within the limits above.
- Update `updatedAt`, build or run the NewsTicker test, commit the ticker with the board files only, push, publish through Lovable, then verify live JSON `updatedAt`, item count, and expiries, plus the board date and counts.
- If the board sweep is blocked but the ticker refresh succeeds, commit and publish the ticker-only change so no stale item stays live, and report the board block separately. If the ticker refresh fails, expired items still hide automatically; report the failure plainly instead of extending expiries.
