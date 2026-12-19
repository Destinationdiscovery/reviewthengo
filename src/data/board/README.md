# Flight board archive

One JSON file per day: `public/data/board/YYYY-MM-DD.json`, listed in
`public/data/board/index.json` (dates plus the 54 launch airports).
Day one is Dec 18, 2026: 416 verified delayed or cancelled flights
(Europe 156 delayed / 18 cancelled, UK 55 / 36, Canada 8 / 7, USA 89 / 47),
Canada/USA merged Dec 18, 2026 evening from the verified Canada/US dataset
(123 of 124 rows; UA4195 DEN to DEN placeholder record excluded), plus
Europe/UK resweep new verified rows (Europe 1 cancelled, UK 2 cancelled /
6 delayed 3h+; unconfirmed and incomplete rows excluded),
tracked daily from verified flight records. Public wording is
"Delayed and cancelled flights tracked daily", with no sample language.

## Tomorrow's update, no paid API

1. Pull the day's delayed (45 minutes or more, display longest first) and
   cancelled passenger flights for the 54 launch departure airports from
   FlightAware (managed access, respect rate limits), confirming
   cancellations in scheduled departures, not departures alone.
2. Save rows as CSV with columns
   `region,flight,origin,destination,date,delay_minutes_or_cancelled,source`
   (region Europe, UK, Canada, or US; cancelled written as `cancelled`).
3. Run `python3 scripts/archive-board-day.py <csv> YYYY-MM-DD`.
   It writes the day JSON, updates stats, and adds the date to index.json.
4. Commit and publish only after approval. No paid API until board views
   prove checker completions.

Search back grows one archived day at a time toward compensation
deadlines: Canada 1 year, UK up to 6 years, Europe national limits,
USA refund rules.
