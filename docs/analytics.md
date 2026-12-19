# ReviewThenGo analytics

GA4 measurement ID: G-SX0173GTZS, loaded in the root route on every page.
Page titles come from each route's pageHead title, so GA4 Pages reports show
the proper heading text per page.

Events (no personal data, no checker inputs):
- checker_start {country}: first country pick in the checker
- checker_result_shown: result displayed after Check
- board_search_click {result_kind, region}: search result opened
- board_filter {filter}: board range/status filter used
- claim_cta_click {source, destination}: Claim Pack / free guide CTA clicks
- waitlist_click {source}

Mark checker_result_shown and claim_cta_click as key events in GA4 Admin.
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
