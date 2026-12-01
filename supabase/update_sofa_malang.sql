-- Update tenant profiles & sofa products to match @sofa.malang & @gordenmalangofficial
-- Run this in Supabase SQL Editor

alter table public.products
  add column if not exists glb_url text,
  add column if not exists depth_cm integer;

-- 1. Update tenant info & slugs
update public.tenants
set
  slug = 'sofa-malang',
  name = 'Sofa Malang (CV. Dekorasi Creative Interior)',
  tagline = 'Pabrik Spesialis Sofa Minimalis • Part of @gordenmalangofficial',
  whatsapp_number = '6281332332425',
  address = 'Jl. Pelabuhan Ketapang II, Bakalankrajan, Malang'
where slug in ('sofa-jaya', 'sofa-malang');

update public.tenants
set
  slug = 'gorden-malang',
  name = 'Gorden Malang Official',
  tagline = 'Gorden Blackout, Vitrase & Blinds Custom • Part of @sofa.malang',
  whatsapp_number = '6281332332425',
  address = 'Jl. Pelabuhan Ketapang II, Bakalankrajan, Malang'
where slug in ('gorden-indah', 'gorden-malang');

-- 2. Replace old demo sofa products with real @sofa.malang models
delete from public.products
where tenant_id = (select id from public.tenants where slug = 'sofa-malang' limit 1);

with sofa_tenant as (
  select id from public.tenants where slug = 'sofa-malang' limit 1
)
insert into public.products (
  tenant_id, name, category, description, unit_label,
  price_per_unit, min_unit, max_unit, default_unit, depth_cm, preview_shape, glb_url, variants
)
values
(
  (select id from sofa_tenant),
  'Nindi Luxe',
  'Sofa Minimalis',
  'Model minimalis modern dengan alas kayu solid, dudukan tebal, dan ukuran panjang fleksibel.',
  'cm',
  19500, 150, 260, 180, 80, 'sofa-3',
  'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb',
  '[
    {"id":"nl-linen-cream","name":"Warm Cream","material":"Linen Woven","hex":"#DDD6C7","price_delta_per_unit":0},
    {"id":"nl-velvet-navy","name":"Midnight Navy","material":"Beludru Halus","hex":"#1E3A5F","price_delta_per_unit":1500},
    {"id":"nl-velvet-charcoal","name":"Charcoal Grey","material":"Beludru Halus","hex":"#4B5563","price_delta_per_unit":1500},
    {"id":"nl-oscar-espresso","name":"Espresso","material":"Kulit Sintetis Oscar","hex":"#4B3832","price_delta_per_unit":2000}
  ]'::jsonb
),
(
  (select id from sofa_tenant),
  'Sofa Kelly',
  'Sofa Keluarga + Puff',
  'Sandaran bantal kancing empuk dengan opsi puff/ottoman depan, cocok untuk ruang keluarga.',
  'cm',
  21500, 180, 300, 210, 85, 'sofa-l',
  'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb',
  '[
    {"id":"kl-taupe","name":"Warm Taupe","material":"Beludru Halus","hex":"#9A9185","price_delta_per_unit":0},
    {"id":"kl-sage","name":"Sage Olive","material":"Linen Woven","hex":"#7D8B74","price_delta_per_unit":1000},
    {"id":"kl-navy","name":"Royal Navy","material":"Beludru Halus","hex":"#1E3A5F","price_delta_per_unit":1500},
    {"id":"kl-terracotta","name":"Terracotta","material":"Suede Lembut","hex":"#A8543B","price_delta_per_unit":2000}
  ]'::jsonb
),
(
  (select id from sofa_tenant),
  'Retro Clasik',
  'Sofa Kulit & Piping',
  'Finishing jahitan piping rapi berkarakter klasik dengan rangka kayu kokoh dan dudukan tebal.',
  'cm',
  22500, 160, 260, 190, 85, 'sofa-3',
  'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/SheenWoodLeatherSofa/glTF-Binary/SheenWoodLeatherSofa.glb',
  '[
    {"id":"rc-oscar-sage","name":"Slate Olive","material":"Kulit Sintetis Oscar","hex":"#6B7068","price_delta_per_unit":0},
    {"id":"rc-oscar-black","name":"Jet Charcoal","material":"Kulit Sintetis Oscar","hex":"#292524","price_delta_per_unit":0},
    {"id":"rc-oscar-cognac","name":"Cognac Brown","material":"Kulit Sintetis Oscar","hex":"#7C4A2D","price_delta_per_unit":1500},
    {"id":"rc-linen-sand","name":"Sandstone","material":"Linen Premium","hex":"#D6CFC2","price_delta_per_unit":1000}
  ]'::jsonb
),
(
  (select id from sofa_tenant),
  'Sofa Bed Multifungsi',
  'Ruang Terbatas',
  'Solusi ruang terbatas, mudah dilipat dan direbahkan menjadi tempat tidur tamu.',
  'cm',
  17500, 150, 220, 180, 90, 'sofa-3',
  'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb',
  '[
    {"id":"sb-ice-blue","name":"Powder Blue","material":"Linen Halus","hex":"#A5B8C4","price_delta_per_unit":0},
    {"id":"sb-cream","name":"Soft Cream","material":"Linen Halus","hex":"#E5DFD3","price_delta_per_unit":0},
    {"id":"sb-grey","name":"Ash Grey","material":"Kanvas Halus","hex":"#6B7280","price_delta_per_unit":1000}
  ]'::jsonb
);
