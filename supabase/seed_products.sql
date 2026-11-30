-- Seed initial products & sample orders for sofa-jaya and gorden-indah
-- Safe to run in Supabase SQL Editor

with sofa_tenant as (
  select id from public.tenants where slug = 'sofa-jaya' limit 1
),
gorden_tenant as (
  select id from public.tenants where slug = 'gorden-indah' limit 1
)
insert into public.products (
  tenant_id, name, category, description, unit_label,
  price_per_unit, min_unit, max_unit, default_unit, preview_shape, variants
)
select
  sofa_tenant.id,
  'Sofa Minimalis 3 Seater',
  'Sofa Ruang Tamu',
  'Rangka kayu solid oven, busa high-density anti kempes, ukuran panjang bisa disesuaikan ruang tamu.',
  'meter',
  1650000,
  1.5,
  4.0,
  2.2,
  'sofa-3',
  '[
    {"id":"v-linen-sand","name":"Sandstone","material":"Linen Premium","hex":"#D6CFC2","price_delta_per_unit":0},
    {"id":"v-velvet-sage","name":"Sage Olive","material":"Beludru Halus","hex":"#7D8B74","price_delta_per_unit":150000},
    {"id":"v-oscar-espresso","name":"Espresso","material":"Kulit Sintetis Oscar","hex":"#4B3832","price_delta_per_unit":200000},
    {"id":"v-canvas-slate","name":"Slate Charcoal","material":"Kanvas Waterproof","hex":"#334155","price_delta_per_unit":250000}
  ]'::jsonb
from sofa_tenant
where not exists (
  select 1 from public.products p where p.tenant_id = sofa_tenant.id and p.name = 'Sofa Minimalis 3 Seater'
);

with sofa_tenant as (
  select id from public.tenants where slug = 'sofa-jaya' limit 1
)
insert into public.products (
  tenant_id, name, category, description, unit_label,
  price_per_unit, min_unit, max_unit, default_unit, preview_shape, variants
)
select
  sofa_tenant.id,
  'Sofa L-Shape Sudut Custom',
  'Sofa Keluarga',
  'Desain sudut L fleksibel (kiri/kanan), cocok untuk ruang keluarga modern dengan pilihan kain anti cakar.',
  'meter',
  1850000,
  2.0,
  5.5,
  3.0,
  'sofa-l',
  '[
    {"id":"v-linen-ivory","name":"Warm Ivory","material":"Linen Premium","hex":"#E8E2D5","price_delta_per_unit":0},
    {"id":"v-velvet-navy","name":"Midnight Navy","material":"Beludru Halus","hex":"#1E3A5F","price_delta_per_unit":150000},
    {"id":"v-terracotta","name":"Terracotta","material":"Suede Lembut","hex":"#B4533C","price_delta_per_unit":220000},
    {"id":"v-taupe","name":"Warm Taupe","material":"Kanvas Waterproof","hex":"#8B8178","price_delta_per_unit":250000}
  ]'::jsonb
from sofa_tenant
where not exists (
  select 1 from public.products p where p.tenant_id = sofa_tenant.id and p.name = 'Sofa L-Shape Sudut Custom'
);

with gorden_tenant as (
  select id from public.tenants where slug = 'gorden-indah' limit 1
)
insert into public.products (
  tenant_id, name, category, description, unit_label,
  price_per_unit, min_unit, max_unit, default_unit, preview_shape, variants
)
select
  gorden_tenant.id,
  'Gorden Blackout 95% Custom',
  'Gorden Jendela',
  'Menahan panas matahari dan menjaga privasi total. Harga sudah termasuk jahit rapi dan uap lipatan.',
  'meter',
  285000,
  1.0,
  8.0,
  2.5,
  'gorden-blackout',
  '[
    {"id":"g-cream","name":"Cream Pearl","material":"Blackout Doff","hex":"#E7E0D3","price_delta_per_unit":0},
    {"id":"g-grey","name":"Stone Grey","material":"Blackout Textured","hex":"#6B7280","price_delta_per_unit":25000},
    {"id":"g-mocha","name":"Mocha Latte","material":"Blackout Linen Look","hex":"#8C735B","price_delta_per_unit":40000},
    {"id":"g-emerald","name":"Deep Forest","material":"Blackout Velvet","hex":"#274E46","price_delta_per_unit":55000}
  ]'::jsonb
from gorden_tenant
where not exists (
  select 1 from public.products p where p.tenant_id = gorden_tenant.id and p.name = 'Gorden Blackout 95% Custom'
);

with gorden_tenant as (
  select id from public.tenants where slug = 'gorden-indah' limit 1
)
insert into public.products (
  tenant_id, name, category, description, unit_label,
  price_per_unit, min_unit, max_unit, default_unit, preview_shape, variants
)
select
  gorden_tenant.id,
  'Vitrase Tipis + Rel Minimalis',
  'Gorden Siang',
  'Cahaya alami tetap masuk dengan lembut sambil menjaga privasi dari luar rumah.',
  'meter',
  165000,
  1.0,
  8.0,
  2.5,
  'gorden-vitrase',
  '[
    {"id":"gv-white","name":"Pure White","material":"Voile Polos","hex":"#F8FAFC","price_delta_per_unit":0},
    {"id":"gv-ivory","name":"Soft Ivory","material":"Voile Serat Linen","hex":"#F3EFE6","price_delta_per_unit":20000},
    {"id":"gv-silver","name":"Silver Mist","material":"Voile Sheer","hex":"#CBD5E1","price_delta_per_unit":25000}
  ]'::jsonb
from gorden_tenant
where not exists (
  select 1 from public.products p where p.tenant_id = gorden_tenant.id and p.name = 'Vitrase Tipis + Rel Minimalis'
);
