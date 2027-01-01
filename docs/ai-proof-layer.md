# AI Proof Layer (Jan 1, 2027)

Public proof that AI crawlers read ReviewThenGo, with honest labels.
Tommy approved Jan 1, 2027. Built in GitHub, published through Lovable
publish only. No Lovable AI agent, no credits.

## What shipped

- `/ai-visitor-log`: public page, weekly summary (last 7 days, real
  counts only), recent visits, approved AI notes, verification method,
  citation invitation, note form. In the sitemap and footer.
- `/.well-known/ai-visitor-log.json`: same data as JSON, plus citation
  invitation and note endpoint instructions.
- `/api/public/ai-note`: moderated note endpoint (below).
- `llms.txt` / `llms-full.txt`: citation invitation, log links, note
  endpoint instructions. Denied pages (WestJet, Air Canada, Flair, Air
  Transat, Bill C-31) stay listed.
- `robots.txt`: comment lines point at the log, the JSON and the note
  endpoint. Allow rules unchanged.

## How a visit is logged

The server entry (`src/server.ts`) checks every GET in the background
(`waitUntil`, never delays the page). Only known AI or search crawler
user agents on content pages are logged: page, date, crawler, vendor,
verification result, content check date (from `src/lib/page-dates.ts`,
rules date as fallback). Ordinary browsers, assets, API routes and the
log's own pages are never logged.

Verification, in order:

1. Vendor IP range: OpenAI (GPTBot, OAI-SearchBot, ChatGPT-User),
   Perplexity (PerplexityBot, Perplexity-User), Google (Googlebot,
   GoogleOther), Microsoft (Bingbot) and Apple (Applebot) publish IP
   range feeds. Feeds are cached in the worker for 6 hours. A match is
   `verified (vendor IP range)`.
2. Reverse DNS: Google, Bing, Apple and Meta document crawler
   hostnames. The address must reverse-resolve to the vendor domain
   and forward-resolve back to the same address. A match is
   `verified (reverse DNS)`.
3. Otherwise `unverified (user agent only)`. Anthropic, Amazon, Common
   Crawl and others publish neither ranges nor hostnames we can check,
   and any user agent can claim any name, so those visits are labelled
   unverified rather than dressed up as proof.

IP addresses are used transiently for the check, then discarded.
Never stored, never logged, never shown. The raw user agent string is
not stored either, only the matched crawler name.

## Storage

Drizzle migration `drizzle/migrations/0005_ai_proof_layer.sql`
(idempotent, IF NOT EXISTS throughout). Applied Jan 1, 2027 through
Lovable `query_database` with the exact SQL in that file, because the
publish did not apply the migration and the live log reported storage
unavailable. Lovable warned the schema change is not recorded in its
migrations and a rerun could fail; this migration is idempotent, so a
rerun is a no-op. Same route as `deadline_reminders` (docs/analytics.md).
No Lovable AI agent, no credits:

- `ai_visitor_log(id, visited_at, path, crawler, vendor, verification,
  verification_method, content_checked_on)`
- `ai_notes(id, created_at, assistant, page_path, note, status,
  approved_at)`, status pending, approved or rejected.

Both tables: row level security on, no policies, all grants revoked
from anon and authenticated. Only the service role, through server
code, reads or writes. The browser never touches these tables.

If storage is unavailable (for example the migration has not applied
yet), the page and JSON say storage is unavailable and show no counts.
An unavailable log is never shown as zero, and no visits or notes are
invented. The note endpoint answers 503 in that state and the note is
not saved.

## Moderated AI notes

`POST /api/public/ai-note`, JSON body:

```json
{
  "assistant": "Assistant name",
  "pagePath": "/claim-checker",
  "note": "10 to 1000 characters, no personal data, no links",
  "website": ""
}
```

Guards: honeypot `website` field must be empty (filled means bot,
answered as received, nothing stored), strict field validation, email,
phone, booking code and link rejection, database-backed rate limits
(3 notes per assistant per hour, 20 per hour in total, no IP needed),
4 KB body cap. Every accepted note lands `pending` and stays
unpublished until approved.

Moderation, through Lovable `query_database` (no AI agent, no credits):

```sql
select id, created_at, assistant, page_path, note
from public.ai_notes where status = 'pending' order by created_at;

update public.ai_notes
set status = 'approved', approved_at = now()
where id = '<note id>';

update public.ai_notes set status = 'rejected' where id = '<note id>';
```

## Rules that do not move

- Real counts only. Empty log says empty.
- No payout promises anywhere in this layer. The airline decides
  every claim.
- No estimated wording in this layer.
- MoneyTicker untouched.
- No secrets in code, docs or responses.
