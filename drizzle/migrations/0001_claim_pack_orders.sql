-- Claim Pack Stripe checkout: orders, download tokens, webhook idempotency.
-- Same as supabase/migrations/20261218220000_claim_pack_orders.sql, minus the
-- storage bucket row, which is created with the storage tool instead.

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  tier text not null check (tier in ('claim-pack', 'claim-pack-premium')),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'expired', 'refunded', 'disputed')),
  email text,
  pack_inputs jsonb not null default '{}'::jsonb,
  pack_inputs_hash text not null,
  pack_inputs_purge_after timestamptz not null default (now() + interval '90 days'),
  pack_storage_path text,
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text unique,
  stripe_customer_id text,
  amount_total_cents integer check (amount_total_cents is null or amount_total_cents >= 0),
  amount_tax_cents integer check (amount_tax_cents is null or amount_tax_cents >= 0),
  currency text,
  paid_at timestamptz,
  refunded_at timestamptz,
  fulfilment_email_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_status_created_at_idx on public.orders (status, created_at desc);
create index orders_email_idx on public.orders (email);

create table public.download_tokens (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  token_hash text not null unique,
  source text not null default 'email'
    check (source in ('email', 'success', 'manual')),
  expires_at timestamptz not null,
  max_downloads integer not null default 5 check (max_downloads > 0),
  download_count integer not null default 0
    check (download_count >= 0 and download_count <= max_downloads),
  revoked_at timestamptz,
  revoked_reason text,
  last_download_at timestamptz,
  last_download_ip_hash text,
  created_at timestamptz not null default now()
);

create index download_tokens_order_id_idx on public.download_tokens (order_id);

create table public.stripe_events (
  event_id text primary key,
  event_type text not null,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.download_tokens enable row level security;
alter table public.stripe_events enable row level security;

revoke all on public.orders from anon, authenticated;
revoke all on public.download_tokens from anon, authenticated;
revoke all on public.stripe_events from anon, authenticated;