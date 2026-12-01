-- Multi-tenant schema for Custom Sofa & Interior/Gorden Platform
-- Run this in Supabase SQL Editor

create extension if not exists "pgcrypto";

-- 1. Tenants (Toko / Workshop)
create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text not null default '',
  business_type text not null check (business_type in ('sofa', 'gorden', 'interior')),
  whatsapp_number text not null,
  address text not null default '',
  created_at timestamptz not null default now()
);

-- 2. Products (Model Sofa / Gorden & Harga per Meter)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null,
  category text not null,
  description text not null default '',
  unit_label text not null default 'meter',
  price_per_unit integer not null,
  min_unit numeric(5,1) not null default 1.0,
  max_unit numeric(5,1) not null default 10.0,
  default_unit numeric(5,1) not null default 2.0,
  preview_shape text not null default 'sofa-3',
  variants jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Orders (Invoice & Status Pembayaran)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  invoice_code text unique not null,
  customer_name text not null,
  customer_phone text not null default '',
  item_summary text not null,
  total_amount integer not null,
  dp_amount integer not null default 0,
  payment_status text not null default 'dp' check (payment_status in ('unpaid', 'dp', 'paid')),
  current_stage text not null default 'Survey & Pengukuran',
  estimated_done date,
  created_at timestamptz not null default now()
);

-- 4. Order Logs (Timeline Progres Workshop)
create table if not exists public.order_logs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  stage text not null,
  note text not null default '',
  photo_url text,
  created_at timestamptz not null default now()
);

-- 5. Leads (Opsional: catat simulasi harga sebelum ke WA)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  product_name text not null,
  selected_variant text not null,
  dimension_label text not null,
  estimated_price integer not null,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_products_tenant on public.products(tenant_id);
create index if not exists idx_orders_tenant on public.orders(tenant_id);
create index if not exists idx_orders_invoice on public.orders(invoice_code);
create index if not exists idx_order_logs_order on public.order_logs(order_id);

-- Row Level Security
alter table public.tenants enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_logs enable row level security;
alter table public.leads enable row level security;

-- Public read access for storefront & invoice tracking
create policy "Public read tenants" on public.tenants for select using (true);
create policy "Public read products" on public.products for select using (is_active = true);
create policy "Public read orders" on public.orders for select using (true);
create policy "Public read order_logs" on public.order_logs for select using (true);
create policy "Public insert leads" on public.leads for insert with check (true);

-- Authenticated admin policies (adjust per-tenant ownership when adding multi-user auth)
create policy "Auth manage products" on public.products for all to authenticated using (true) with check (true);
create policy "Auth manage orders" on public.orders for all to authenticated using (true) with check (true);
create policy "Auth manage order_logs" on public.order_logs for all to authenticated using (true) with check (true);

-- Role Grants for Supabase PostgREST
grant usage on schema public to anon, authenticated, service_role;
grant select on public.tenants, public.products, public.orders, public.order_logs to anon, authenticated;
grant insert on public.leads to anon, authenticated;
grant all on public.products, public.orders, public.order_logs to authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;

-- Seed Demo Data (Sofa & Gorden)
insert into public.tenants (slug, name, tagline, business_type, whatsapp_number, address)
values
  ('sofa-jaya', 'Sofa Jaya Workshop', 'Custom Sofa & Service Ulang Berkualitas', 'sofa', '6281234567890', 'Jl. Workshop Raya No. 12'),
  ('gorden-indah', 'Indah Interior & Gorden', 'Gorden Blackout, Vitrase & Blinds Custom', 'gorden', '6281298765432', 'Jl. Interior Blok B No. 5')
on conflict (slug) do nothing;
