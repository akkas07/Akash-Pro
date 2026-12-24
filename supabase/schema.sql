-- ============================================================================
-- AKASH PRO 2027 — PRODUCTION MULTI-TENANT E-COMMERCE & SAAS DATABASE SCHEMA
-- Compatible with Supabase (PostgreSQL 15+)
-- Run this entire file once inside Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. TENANTS (Multi-Shop SaaS Stores)
create table if not exists public.tenants (
  id text primary key,
  slug text unique not null,
  domain text unique,
  niche text not null default 'gadgets' check (niche in ('gadgets', 'books', 'fashion', 'general')),
  name_bn text not null,
  name_en text not null,
  owner_name text,
  owner_email text,
  owner_phone text,
  plan_id text not null default 'basic',
  plan_price integer not null default 1499,
  max_products integer not null default 50,
  theme_preset_id text not null default 'coral',
  theme_config jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. PRODUCTS (Per-Tenant Catalogs)
create table if not exists public.products (
  id text not null,
  tenant_id text not null references public.tenants(id) on delete cascade,
  category text not null,
  name_bn text not null,
  name_en text not null,
  price integer not null,
  original_price integer,
  stock integer not null default 0,
  rating numeric(2,1) default 4.8,
  review_count integer default 0,
  image_url text,
  badge jsonb,
  metadata jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (tenant_id, id)
);

-- 3. CUSTOMERS (Accounts & Reward Points)
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  tenant_id text not null references public.tenants(id) on delete cascade,
  name text not null,
  phone text not null,
  email text,
  address text,
  city text default 'dhaka',
  points integer not null default 100,
  total_spent integer not null default 0,
  reward_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (tenant_id, phone)
);

-- 4. ORDERS (Real Customer Orders + Payment + Courier Tracking)
create table if not exists public.orders (
  id text primary key,
  tenant_id text not null references public.tenants(id) on delete cascade,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  customer_address text not null,
  customer_city text not null default 'dhaka',
  items jsonb not null default '[]'::jsonb,
  subtotal integer not null,
  discount integer not null default 0,
  reward_discount integer not null default 0,
  shipping integer not null default 80,
  total integer not null,
  payment_method text not null default 'cod',
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid', 'refunded', 'failed')),
  trx_id text,
  status_index integer not null default 0,
  courier_name text,
  courier_consignment_id text,
  courier_tracking_code text,
  promo_code text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. PROMO CODES
create table if not exists public.promo_codes (
  code text not null,
  tenant_id text not null references public.tenants(id) on delete cascade,
  discount_type text not null check (discount_type in ('percent', 'fixed', 'free_shipping')),
  discount_value integer not null default 0,
  min_order integer not null default 0,
  is_active boolean not null default true,
  expires_at timestamptz,
  primary key (tenant_id, code)
);

-- 6. NEWSLETTER SUBSCRIBERS
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  tenant_id text not null references public.tenants(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now(),
  unique (tenant_id, email)
);

-- Indexes for fast queries
create index if not exists idx_orders_tenant_created on public.orders(tenant_id, created_at desc);
create index if not exists idx_orders_phone on public.orders(customer_phone);
create index if not exists idx_products_tenant_cat on public.products(tenant_id, category);

-- Row Level Security (RLS)
alter table public.tenants enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.customers enable row level security;
alter table public.promo_codes enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public storefront read policies
create policy "Public read active tenants" on public.tenants for select using (is_active = true);
create policy "Public read active products" on public.products for select using (is_active = true);
create policy "Public read active promos" on public.promo_codes for select using (is_active = true);

-- Public checkout insert policies (for guest + logged-in buyers)
create policy "Public create orders" on public.orders for insert with check (true);
create policy "Public track order by id" on public.orders for select using (true);
create policy "Public newsletter signup" on public.newsletter_subscribers for insert with check (true);

-- Seed default 3 stores
insert into public.tenants (id, slug, domain, niche, name_bn, name_en, owner_name, owner_email, owner_phone, plan_id, plan_price, max_products, theme_preset_id)
values
  ('tenant-main', 'akash-gadget-house', 'akash-gadget-house.akashcloud.shop', 'gadgets', 'আকাশ গ্যাজেট হাউস', 'Akash Gadget House', 'আকাশ (Main Admin)', 'admin@akashgadgethouse.com', '+880 1700-202700', 'enterprise', 9999, 99999, 'coral'),
  ('tenant-book-shop', 'book-shop', 'book-shop.akashcloud.shop', 'books', 'আকাশ বুক শপ', 'Akash Book Shop', 'আকাশ বুক হাউস', 'books@akashbookshop.com', '+880 1711-505050', 'premium', 5999, 500, 'coral'),
  ('tenant-fashion-house', 'fashion-house', 'fashion-house.akashcloud.shop', 'fashion', 'আকাশ ফ্যাশন হাউস', 'Akash Fashion House', 'আকাশ ফ্যাশন স্টুডিও', 'care@akashfashionhouse.com', '+880 1819-606060', 'premium', 5999, 500, 'rose')
on conflict (id) do nothing;
