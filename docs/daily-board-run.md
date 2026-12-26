# Daily board run runbook

Goal: one verified delayed/cancelled sample per day, archived free, with
honest limits. This is a floor sample, not a census. Full design and
evidence: ReviewThenGo Daily Mechanism Dec 18 2026 report.

## Rules that do not bend

- Verified rows only. Cancelled means cancelled flag AND Cancelled
  status agree in FlightAware scheduled-departures residue view, or an
  airline/airport source confirms. Absence is never a cancellation.
- Delayed means arrival delay 45 minutes or more (store threshold).
  Departure delay is a different field; do not mix them in one column.
- Region is departure airport region. Region values: Europe, UK,
  Canada, US (not USA). One flight, one row; dedupe codeshares by
  operating carrier + flight number + local departure date + origin.
- On HTTP 429 from FlightAware: stop that provider for the run,
  checkpoint what is covered, report partial coverage. No retry loop,
  no parallel agents hammering the same shared quota. Then immediately
  swarm parallel OTHER sources (next section); a thin FlightAware
  night is not a reason to publish a near-empty board.
- No paid API, no new accounts, no spending without Tommy's yes.
- Public republication licence for managed FlightAware data is not
  established. Keep source on every row in the CSV; do not claim a
  census, and do not remove the confirm-with-airline wording.

## Airports (54 launch, from public/data/board/index.json)

- Europe 15: CDG AMS MAD FRA BCN FCO MUC LIS DUB PMI ORY ATH VIE ZRH CPH
- UK 12: LHR LGW MAN STN LTN EDI BHX BRS GLA BFS LPL NCL
- Canada 12: YYZ YVR YUL YYC YEG YOW YWG YHZ YLW YYJ YQB YTZ
- US 15: ATL DFW DEN ORD LAX JFK CLT LAS MCO MIA SEA PHX SFO EWR IAH
- Disruption watchlist (only when aggregate counts spike, Dec 18
  evidence: FLL 33 cancellations, BOS/MSP/DTW verified rows):
  FLL BOS MSP DTW LGA. Rows from watchlist airports are bonus
  coverage; the picker does not list them until promoted.
- Each launch airport also has a page under /flights/ (for example
  /flights/toronto-pearson-yyz, /flights/london-heathrow-lhr), plus the
  /flights index. They read the same bundled latest day and
  public/data/board/ files as the homepage board, filtered to that
  departure airport, and the sitemap picks them up from index.json at
  build time. No per-airport step in the daily run: archive the day,
  commit, publish, and the airport pages move with the board. Promoting
  a watchlist airport to launch in index.json creates its page and
  sitemap entry automatically.

## Timing (America/Toronto)

One evening run cannot see a full local day everywhere: Europe ends
about 6 p.m. EST, UK about 7 p.m. EST, US West Coast about 3 a.m. EST.

- Pass A, about 8:40 p.m. EST: Europe + UK final residue sweep;
  Canada + US cancelled residue sweep so far; FAA NAS snapshot;
  FlightAware aggregate cross-check. Also refresh the news ticker for
  tonight and tomorrow morning (see `docs/news-ticker.md`).
- Pass B, next morning about 7:10 a.m. EST: Canada + US final residue
  sweep for yesterday, merge, archive yesterday as the completed day,
  refresh the news ticker for today, commit and push. Europe/UK rows
  from Pass A carry over unchanged.
- Delayed flights that already departed drop out of residue, so the
  delayed list is always a floor. Capture delayed rows in Pass A
  while evening arrivals are still visible; do not expect Pass B to
  recover yesterday's departed delays.

## Per-airport call budget (quota discipline)

Sequential, one runner, regions staggered. Never parallel swarm on
the shared FlightAware quota (Dec 18: UK hit 429 after 4 calls in a
shared swarm; US after 3 airports).

1. One scheduled-departures residue call per airport (54 calls max).
   This is where cancellations live; departures view hides them.
2. Delayed rows only from records already returned, plus at most one
   arrivals/departures page for the largest hubs if quota is healthy.
   No deep paging: 15 records per view, 40 to 50 pages per hub is a
   census attempt the free quota cannot carry.
3. One aggregate cross-check per region (FlightAware disruptions /
   live cancellations counts; FAA NAS for US). Aggregates are a
   coverage gauge, never flight rows, and airport aggregates double
   count a flight at both ends.
4. Checkpoint after each region: covered airports, 429s, rows found.
   A region that 429s is reported uncovered, not zero.

## Other-sources swarm on 429 or thin coverage (added Dec 22, 2026)

FlightAware stays sequential single-runner, always. Parallel swarm is
for non-FlightAware sources only. Trigger: FlightAware 429, or a pass
ends with whole regions uncovered / only a handful of rows (Dec 22,
2026 Pass A: 3 rows, 6 of 54 airports, Canada/US uncovered; the swarm
that night took the board to 69 verified rows).

1. Fan out parallel agents by region/source, uncovered regions first:
   Canada East, Canada West, US East/Central, US West, Europe
   remaining, UK remaining. Each agent gets its airport list, the
   hard rules, and returns CSV-ready verified rows plus sources
   checked, worked/blocked, covered vs uncovered, aggregate signals.
2. Source hierarchy: official airport departure/arrivals boards and
   airline status pages first; FAA NAS (US) and Eurocontrol/national
   ANSP or airport disruption news for aggregate signals; then
   reputable aggregators with dated flight-level pages (Airportia,
   ProFlightSearch, Flightera, FlightStats, dated board mirrors).
   Aggregates are a coverage gauge, never flight rows. Note: some
   airport boards are fed by FlightAware; do not use those as
   independent verification on a 429 night.
3. Verification standard, same as FlightAware rows: cancelled only
   when an airline/airport/official source confirms, or two
   independent reliable sources agree on operating flight + local
   departure date + origin + destination + cancelled. Delayed only
   arrival delay 45+ minutes (landed-late statement or scheduled vs
   actual/estimated arrival); departure delay alone never qualifies.
   Estimated arrival delays for en-route flights are allowed, marked
   estimate in the source field. Absence is never a cancellation.
   Dedupe codeshares to the operating carrier.
4. Merge swarm rows with the FlightAware checkpoint, dedupe by
   flight + origin + date, validate, archive once, commit and push
   board files only, then Lovable triad publish (diff check first,
   deploy, live-verify counts/date). Save coverage notes with
   covered/partial/uncovered per airport; uncovered is never zero,
   and a no-row airport is "none verified", not proven zero.
5. Timing note: Europe/UK boards roll to the next local day by the
   evening EST run, so dated archives and flight-level pages carry
   the evidence; Canada/US evening boards are still live. Pass B
   next morning still completes the day; swarm rows carry over.

## Archive steps

1. Merge Pass A + Pass B rows into one CSV:
   `region,flight,origin,destination,date,delay_minutes_or_cancelled,source`
2. `python3 scripts/validate-board-csv.py <csv> YYYY-MM-DD`
   Fix every ERROR. Read WARNs: non-launch origins will not surface
   in the departure picker (96 of 284 day-one rows).
3. `python3 scripts/archive-board-day.py <csv> YYYY-MM-DD`
   Writes public/data/board/YYYY-MM-DD.json, updates index.json,
   refreshes src/data/board/latest.json + latest-index.json.
   Known script limits: rerunning a date overwrites it (merge first,
   archive once), and archiving an older date regresses latest.json
   (only archive in date order, or restore latest after a backfill).
4. Sanity check counts by region against aggregate cross-check.
   Verified rows well below aggregate is expected; verified above
   aggregate means dedupe or date errors.
5. Refresh `public/data/news-ticker.json` in the same run, following
   `docs/news-ticker.md`: verified current items only, hard expiry at
   or before the next sweep, empty items list when nothing current is
   verified. Never extend an old item to fill the ticker.
6. Commit board files plus the ticker JSON only, and push. Then
   publish through the Lovable triad (diff check, deploy, live-verify
   board date/counts and ticker `updatedAt`/items/expiries). If the
   board is blocked but the ticker refreshed, publish the ticker-only
   change and report the board block separately.
7. Report: date, rows by region, cancelled by region, airports
   covered vs 429/uncovered, aggregate comparison, ticker item count
   and latest expiry, publish state. Never report an uncovered
   airport or region as zero.

## Failure modes

- 429 mid-region: stop, checkpoint, next pass resumes uncovered
  airports first. Partial day still archives with coverage stated.
- Zero cancelled in a region: treat as coverage artifact until
  residue sweep proves otherwise (Dec 18 Canada/US zero became
  7 + 48 verified on resweep).
- Placeholder records (origin == destination, e.g. DEN to DEN):
  exclude; validator flags them.
- Estimated arrival delays for flights still en route can move;
  exact minutes are as-of pull time.
- Missed day: archive cannot be backfilled free for cancellations
  by airport. A missed day is a permanent gap; say so, do not
  reconstruct it from aggregates.
