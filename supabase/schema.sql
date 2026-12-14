
-- JOFA AI PRO database setup
create extension if not exists pgcrypto;

-- Customer profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'customer'
    check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- Trading signals
create table if not exists public.signals (
  id uuid primary key default gen_random_uuid(),
  pair text not null,
  direction text not null
    check (direction in ('BUY', 'SELL')),
  signal_type text not null default 'EARLY',
  entry_price numeric,
  stop_loss numeric,
  take_profit numeric,
  status text not null default 'PENDING',
  outcome text check (
    outcome in (
      'WIN',
      'LOSS',
      'TIME_EXPIRED',
      'CANCELLED',
      'UNRESOLVED'
    )
  ),
  rationale text,
  published_at timestamptz not null default now(),
  expires_at timestamptz
);

-- Customer memberships
create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references auth.users(id) on delete cascade,
  plan_name text not null,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Enable row-level security
alter table public.profiles enable row level security;
alter table public.signals enable row level security;
alter table public.memberships enable row level security;

-- Customers can read their own profiles
create policy "Users can read own profile"
on public.profiles
for select to authenticated
using (auth.uid() = id);

-- Authenticated users can read published signal records
create policy "Users can read published signals"
on public.signals
for select to authenticated
using (true);

-- Customers can read their own memberships
create policy "Users can read own memberships"
on public.memberships
for select to authenticated
using (auth.uid() = user_id);

-- Admin operations must be enforced by a trusted server.
-- Never expose a Supabase service-role key in the app.
