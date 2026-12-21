# ReviewThenGo analytics

GA4 measurement ID: G-2RYDPCSKCL, loaded as static tags in the root
shell head on every page (not route head scripts, which TanStack manages
per route and can unload/reorder; that left realtime empty Dec 19, 2026).
Config uses send_page_view: true, so the gtag config hit sends the
initial pageview immediately with no dependence on React hydration
(the manual initial pageview left GA4 Realtime at zero Dec 19, 2026).
trackPageView in src/lib/site.ts sends SPA navigations only, skipping
the initial URL so it is never double-counted. Page titles come from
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
- board_search_click {result_kind, region}: search result opened
- board_filter {filter}: board range/status filter used
- claim_cta_click {source, destination}: Claim Pack / free guide CTA clicks
- waitlist_click {source}

Funnel in GA4 Explore: checker_view, checker_start, checker_step2,
checker_result_shown, then claim_cta_click. Custom parameters (country,
entry, issue, eligible, flag, source, destination, result, age_bucket)
need custom dimensions registered in GA4 Admin before they appear in
standard reports; they show in Realtime/DebugView immediately. In
particular, flight_lookup result and age_bucket need GA4 custom
dimensions registered for standard reports. Mark checker_result_shown and
claim_cta_click as key events in GA4 Admin.
Outbound clicks, scrolls, and file downloads are GA4 enhanced measurement;
confirm they are on in GA4 Admin > Data streams. Purchase/Buy tracking is
Lovable checkout territory, not set here.

Social UTM template (GA4 reads these automatically, no code needed):
https://www.reviewthengo.com/flight-status?utm_source=facebook&utm_medium=social&utm_campaign=daily-board
Swap utm_source for instagram, tiktok, youtube, x. Keep campaign names
lowercase with hyphens, one campaign per posting series.

Search Console: no verification meta tag in code. Verify the domain
property in Search Console (DNS or GA4 method), then submit
https://www.reviewthengo.com/sitemap.xml (75 URLs, insurance excluded).
robots.txt allows all crawlers and points at the sitemap.
