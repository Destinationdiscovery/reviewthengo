# ReviewThenGo analytics

GA4 measurement ID: G-2RYDPCSKCL, loaded as static tags in the root
shell head on every page (not route head scripts, which TanStack manages
per route and can unload/reorder; that left realtime empty Dec 19, 2026).
Config uses send_page_view: true, so the gtag config hit sends the
initial pageview immediately with no dependence on React hydration
(the manual initial pageview left GA4 Realtime at zero Dec 19, 2026).
trackPageView in src/lib/site.ts sends SPA navigations only, skipping
the initial URL and exact repeats so a page is never double-counted; a
query-string change counts as a new pageview. Unit tests cover initial
skip, SPA change, exact repeat skip and query change
(src/lib/site.test.ts). Page titles come from
each route's pageHead title, so GA4 Pages reports show the proper heading
text per page.

Realtime check after Publish: open https://www.reviewthengo.com/?ga_debug=1
on a phone and desktop, then GA4 Realtime (and Admin > DebugView) should
show the devices within a minute. If still empty, check GA4 Admin for the
reviewthengo.com property (not Trip Reviews): data stream measurement ID
G-2RYDPCSKCL and no active internal-traffic/data filter excluding you.
In enhanced measurement settings, turn OFF "Page changes based on browser
history events" (pageviews are sent manually; leaving it on double-counts
SPA navigations), keep scrolls/outbound clicks/file downloads on.

Events (no personal data, no typed checker details such as date, flight,
route, price or passengers; broad fixed categories only):
- checker_view {entry, country, prefilled}: checker entered the viewport
  (entry = direct, preloaded_country or board; country = none if unpicked)
- checker_start {country, entry}: first interaction, once per mount
  (country pick, any Step 2 answer, or Check). Board/shared/country-link
  arrivals count here too; previously start only fired on a first country
  pick, so preloaded arrivals never counted.
- checker_step2 {country, entry}: Step 2 reached, once per mount

Funnel order and once rules (Dec 28, 2026 cleanup): a central guard
(createCheckerFunnel in src/lib/site.ts) fires checker_view, then
checker_start, then checker_step2, in that order, each at most once per
checker mount. Preloaded-country, board and shared-link arrivals land on
Step 2, so view, start and step2 all fire when the checker enters the
viewport. Direct arrival fires view only until the first country pick or
Step 2 answer, then start and step2. Pressing Check fires any missing
stage before a validation error or result, so step2 can never appear
without start. checker_result_shown repeats only when the visitor
changes answers and checks again; re-checking unchanged answers does
not re-fire it.
- checker_validation_error {country, entry, first_error}: Check pressed
  with a required answer missing
- checker_result_shown {country, issue, eligible, flag, entry}: result
  displayed after Check (eligible = yes/no/unclear; flag = cancelled,
  bumped, under3h, delay_unsure or 3h_plus). Re-running after changing
  answers fires again, so results can exceed starts for one visitor.
- flight_lookup {result, age_bucket}: Find my flight lookup completed
  with a flight number and date entered (result = found, not_found or
  error; age_bucket = before_archive when the typed date is before the
  archive index first date, archive_range otherwise, or unknown on error
  when the archive index is unavailable). Never sends the flight number,
  exact date, route or airline. before_archive counts demand for flights
  older than the archive.
- homepage_cta_click {destination, placement}: every primary homepage
  CTA (hero checker and flight-status, Christmas hint, share links,
  news ticker, board rows and board CTA, lower checker, free guide,
  deadline, cancelled, delayed and Christmas cards). Destination and
  placement are fixed values from code. The home ClaimPackCTA pair does
  not fire homepage_cta_click; it fires claim_cta_click (and
  claim_pack_click for the pack) so it is never double-counted.
- board_search_click {result_kind, region}: search result opened, once
  per mouse or keyboard (Enter) selection; a double click on the same
  result does not double-count. Region is the broad search region
  filter, never the typed query, flight, airport or date.
- board_filter {filter, state}: board status, range, region, airport,
  date and search region/date filters, fired only when the filter state
  actually changes (re-clicking the active filter sends nothing). A
  chosen date or airport is reported only as state selected/cleared,
  never the date or airport itself.
- claim_cta_click {source, destination}: every primary Claim Pack and
  free guide CTA, through the central trackClaimCta helper: header,
  footer, checker result, checker tables, guide, claim pack page
  (including pricing tiers and build-pack anchors), board/content CTA
  cards and content-page guide buttons. Destination is claim-pack,
  free-guide or model-letter; source is a fixed broad placement.
  Inline editorial links in body copy are deliberately not CTAs.
- claim_pack_click {source}: fired in addition to claim_cta_click for
  every primary Claim Pack link above.
- waitlist_click {source}

No event ever carries personal data or typed values: no flight number,
date, route, airport, price, passenger count or search text. Tests
assert this for direct, preloaded, board and shared arrivals,
validation errors, result re-runs and board/search payloads.

Funnel in GA4 Explore: checker_view, checker_start, checker_step2,
checker_result_shown, then claim_cta_click. Custom parameters (country,
entry, issue, eligible, flag, source, destination, result, age_bucket,
prefilled, placement, filter, state, result_kind, region, first_error)
need custom dimensions registered in GA4 Admin before they appear in
standard reports; they show in Realtime/DebugView immediately. In
particular, flight_lookup result and age_bucket need GA4 custom
dimensions registered for standard reports. Mark checker_result_shown,
claim_cta_click and claim_pack_click as key events in GA4 Admin.
Purchase remains Lovable checkout territory.

GA4 admin checks still to verify read-only (property 523731925): the
custom dimensions above, the three key events, enhanced measurement
(page views on, "Page changes based on browser history events" OFF,
scrolls, outbound clicks and file downloads on, form interactions
reviewed for duplicate or personal-data risk), internal/developer
traffic filter status, and referral exclusion or cross-domain settings
only if the checkout domain requires them. Do not change GA4 admin
settings without explicit approval naming the setting.

Reporting segments (raw GA4 and Lovable counts include heavy automated
Direct/desktop traffic; neither is clean demand):
- Real traffic proxy: engaged sessions, or session source/medium not
  Direct, or a UTM campaign present, excluding ga_debug and test
  campaigns.
- Bot/test suspect: Direct, desktop, 0 to 2 second engagement, one
  page, no checker start, no scroll or outbound click.
- Internal/test: ga_debug=1 or utm_campaign=tracking-test-dec28.
- Funnel quality: checker starts and results per 100 real visits,
  result rate per start, Claim Pack clicks per 100 results. That is the
  weekly scorecard; judge demand on it, not raw users.

Labelled test procedure after Publish: one session only, open
https://www.reviewthengo.com/?utm_source=test&utm_medium=internal&utm_campaign=tracking-test-dec28&ga_debug=1
complete one checker funnel and click one Claim Pack link without
purchasing, confirm in GA4 DebugView the order checker_view,
checker_start, checker_step2, checker_result_shown, claim_cta_click,
claim_pack_click, then exclude the test campaign from reports.
Outbound clicks, scrolls, and file downloads are GA4 enhanced measurement;
confirm they are on in GA4 Admin > Data streams. Purchase/Buy tracking is
Lovable checkout territory, not set here.

Social UTM template (GA4 reads these automatically, no code needed):
https://www.reviewthengo.com/flight-status?utm_source=facebook&utm_medium=social&utm_campaign=daily-board
Swap utm_source for instagram, tiktok, youtube, x. Keep campaign names
lowercase with hyphens, one campaign per posting series.

Search Console: no verification meta tag in code. Verify the domain
property in Search Console (DNS or GA4 method), then submit
https://www.reviewthengo.com/sitemap.xml (89 URLs on Jan 1, 2027, insurance excluded).
robots.txt allows all crawlers and points at the sitemap.

Dec 31, 2026 GA4 and email backend update:
- Live tag verified in code and custom domain HTML: G-2RYDPCSKCL only.
- Internal guard: ?rtg_internal=1 sets localStorage rtg_internal=1; root
  config then send_page_view false and traffic_type internal, and
  trackSiteEvent/trackPageView suppress events. GA4 Admin internal traffic
  filter still needs Admin confirmation; code guard is not Admin proof.
- Events: checker_start, checker_result, deadline_capture_click,
  deadline_capture_submit, denial_pack_click, purchase (checkout success,
  item/currency/value only, no transaction id or email).
- Mark key events in GA4 Admin: checker_result, deadline_capture_submit,
  denial_pack_click, purchase. Custom dimensions safe: country, entry,
  source, destination, method, duplicate, item. No PII dimensions.
- Deadline email backend: private deadline_reminders table, RLS on, no
  anon/authenticated access, service role server function only. Consent
  version 2026-12-31-v1, retention claim-by plus 90 days, delete token hash,
  honeypot, per-email hourly cap, duplicate generic success. No email
  sending enabled; reminder job design only until Tommy approves provider.
- Schema note Dec 31, 2026: deadline_reminders table was applied through
  Lovable query_database. Lovable warned this project records schema in
  Drizzle migrations and a repo migration file would be rerun and fail, so
  no migration file is kept for this table. If a later Lovable migration
  fails because deadline_reminders already exists, contact Lovable support.
- Live verification Dec 31, 2026: deadline_reminders RLS true, policies 0,
  anon/authenticated grants none, indexes pkey, active_unique,
  email_hash_created, due. Applied DDL reference, not a migration:
  table deadline_reminders(id uuid pk, email text, email_hash text,
  consent_at timestamptz, consent_version text, consent_text text,
  country ca/eu/uk/us, flight_date date, claim_sent_date date,
  claim_by_date date, airline_reply_by_date date, utm_source/medium/
  campaign/content text, status active/stopped/deleted,
  delete_token_hash text, retention_until timestamptz,
  reminder_due_at timestamptz, deleted_at timestamptz,
  created_at/updated_at timestamptz); unique active
  (email_hash,country,flight_date); RLS on; revoke anon, authenticated.
  Server recomputes dates, UK/US backend save blocked, opportunistic purge
  hard-deletes expired/deleted rows on submit, delete hard-deletes row.
