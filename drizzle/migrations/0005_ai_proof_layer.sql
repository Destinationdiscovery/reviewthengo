-- AI Proof Layer (Jan 1, 2027): public AI visitor log and moderated
-- AI notes. Private tables: row level security on, no policies, no
-- anon or authenticated grants. Only the service role (server entry,
-- server functions and server routes) reads or writes. The public
-- page and JSON read through the server, never from the browser.
--
-- No IP addresses and no raw user agents are stored anywhere in these
-- tables. Verification checks the request address against the
-- vendor's published ranges or reverse DNS, then discards it.
--
-- Idempotent on purpose (IF NOT EXISTS throughout), so a rerun is a
-- no-op instead of a failed migration.

create table if not exists public.ai_visitor_log (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamptz not null default now(),
  path text not null check (char_length(path) <= 200),
  crawler text not null check (char_length(crawler) <= 80),
  vendor text not null check (char_length(vendor) <= 80),
  verification text not null check (verification in ('verified', 'unverified')),
  verification_method text not null
    check (verification_method in ('vendor IP range', 'reverse DNS', 'user agent only')),
  content_checked_on date not null
);

create index if not exists ai_visitor_log_visited_at_idx
  on public.ai_visitor_log (visited_at desc);
create index if not exists ai_visitor_log_crawler_visited_idx
  on public.ai_visitor_log (crawler, visited_at desc);

create table if not exists public.ai_notes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  assistant text not null check (char_length(assistant) between 2 and 80),
  page_path text not null check (char_length(page_path) <= 200),
  note text not null check (char_length(note) between 10 and 1000),
  -- Moderation: every note lands pending and stays unpublished until
  -- a human sets approved. Rejected notes are never shown.
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  approved_at timestamptz
);

create index if not exists ai_notes_status_created_idx
  on public.ai_notes (status, created_at desc);
create index if not exists ai_notes_assistant_created_idx
  on public.ai_notes (assistant, created_at desc);

alter table public.ai_visitor_log enable row level security;
alter table public.ai_notes enable row level security;

revoke all on public.ai_visitor_log from anon, authenticated;
revoke all on public.ai_notes from anon, authenticated;
