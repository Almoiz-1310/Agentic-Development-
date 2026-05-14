-- Mobile Magic (HEA-7) — schema, RLS, storage, seed
-- Run in Supabase SQL Editor or via Supabase CLI / MCP apply_migration

create extension if not exists "pgcrypto";

-- Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories (id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  specs jsonb not null default '{}',
  price_cents int not null check (price_cents >= 0),
  compare_at_price_cents int,
  discount_percent int not null default 0 check (discount_percent >= 0 and discount_percent <= 100),
  rating numeric(2,1) not null default 4.5 check (rating >= 0 and rating <= 5),
  review_count int not null default 0 check (review_count >= 0),
  stock int not null default 0,
  brand text,
  offer_label text,
  is_featured boolean not null default false,
  is_trending boolean not null default false,
  is_best_seller boolean not null default false,
  primary_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_id_idx on public.products (category_id);
create index if not exists products_slug_idx on public.products (slug);
create index if not exists products_flags_idx on public.products (is_featured, is_trending, is_best_seller);

-- Gallery
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null,
  sort_order int not null default 0,
  is_primary boolean not null default false
);

create index if not exists product_images_product_id_idx on public.product_images (product_id);

-- Anonymous session carts (mutations only via service role / server)
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  product_id uuid not null references public.products (id) on delete cascade,
  quantity int not null check (quantity > 0),
  unique (session_id, product_id)
);

create index if not exists cart_items_session_id_idx on public.cart_items (session_id);

create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  product_id uuid not null references public.products (id) on delete cascade,
  unique (session_id, product_id)
);

create index if not exists wishlist_items_session_id_idx on public.wishlist_items (session_id);

create table if not exists public.recently_viewed (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  product_id uuid not null references public.products (id) on delete cascade,
  viewed_at timestamptz not null default now()
);

create index if not exists recently_viewed_session_idx on public.recently_viewed (session_id, viewed_at desc);

-- RLS
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.recently_viewed enable row level security;

drop policy if exists "categories_select_public" on public.categories;
create policy "categories_select_public" on public.categories for select using (true);

drop policy if exists "products_select_public" on public.products;
create policy "products_select_public" on public.products for select using (true);

drop policy if exists "product_images_select_public" on public.product_images;
create policy "product_images_select_public" on public.product_images for select using (true);

drop policy if exists "cart_items_service_all" on public.cart_items;
create policy "cart_items_service_all" on public.cart_items for all using (false) with check (false);

drop policy if exists "wishlist_items_service_all" on public.wishlist_items;
create policy "wishlist_items_service_all" on public.wishlist_items for all using (false) with check (false);

drop policy if exists "recently_viewed_service_all" on public.recently_viewed;
create policy "recently_viewed_service_all" on public.recently_viewed for all using (false) with check (false);

-- Storage bucket for admin uploads
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "product_images_service_write" on storage.objects;
create policy "product_images_service_write" on storage.objects
  for insert with check (bucket_id = 'product-images');

drop policy if exists "product_images_service_update" on storage.objects;
create policy "product_images_service_update" on storage.objects
  for update using (bucket_id = 'product-images');

drop policy if exists "product_images_service_delete" on storage.objects;
create policy "product_images_service_delete" on storage.objects
  for delete using (bucket_id = 'product-images');

-- Seed categories
insert into public.categories (name, slug, description, image_url, display_order) values
  ('Mobiles', 'mobiles', 'Feature phones and mobiles', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80', 1),
  ('Smartphones', 'smartphones', 'Latest Android and iOS devices', 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80', 2),
  ('Refrigerators', 'refrigerators', 'Frost-free and side-by-side', 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=80', 3),
  ('Washing Machines', 'washing-machines', 'Fully automatic front & top load', 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&q=80', 4),
  ('Air Conditioners', 'air-conditioners', 'Split and window ACs', 'https://images.unsplash.com/photo-1585338443951-0c8a7c36adb6?w=800&q=80', 5),
  ('Coolers', 'coolers', 'Desert and personal coolers', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 6),
  ('Induction Cooktops', 'induction-cooktops', 'Fast, efficient cooking', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80', 7),
  ('Televisions', 'televisions', '4K UHD and smart TVs', 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80', 8),
  ('Laptops', 'laptops', 'Work and gaming laptops', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80', 9),
  ('Smart Watches', 'smart-watches', 'Fitness and lifestyle', 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80', 10),
  ('Accessories', 'accessories', 'Cases, chargers, audio', 'https://images.unsplash.com/photo-1583394838336-acd977736f71?w=800&q=80', 11),
  ('Speakers', 'speakers', 'Portable and home audio', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80', 12),
  ('Kitchen Appliances', 'kitchen-appliances', 'Mixers, microwaves, and more', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80', 13),
  ('Home Appliances', 'home-appliances', 'Vacuums, irons, purifiers', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', 14)
on conflict (slug) do nothing;

-- Seed products (uses category slugs)
with cat as (
  select id, slug from public.categories
)
insert into public.products (
  category_id, name, slug, description, specs, price_cents, compare_at_price_cents, discount_percent,
  rating, review_count, stock, brand, offer_label, is_featured, is_trending, is_best_seller, primary_image_url
)
select c.id,
  v.name, v.slug, v.description, v.specs::jsonb, v.price_cents, v.compare_at_price_cents, v.discount_percent,
  v.rating, v.review_count, v.stock, v.brand, v.offer_label, v.is_featured, v.is_trending, v.is_best_seller, v.primary_image_url
from (values
  ('smartphones', 'Galaxy Pulse Pro', 'galaxy-pulse-pro', '6.7" AMOLED, 256GB, 50MP triple camera', '{"display":"6.7\" AMOLED","storage":"256GB","battery":"5000mAh","os":"Android 15"}', 7299900, 7999900, 9, 4.7, 12840, 120, 'Nexora', 'Bank Offer', true, true, true, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'),
  ('smartphones', 'Pixel Horizon 9', 'pixel-horizon-9', 'Tensor G4, AI photography, seven years of updates', '{"display":"6.3\" OLED","storage":"128GB","camera":"50MP"}', 6499900, null, 0, 4.6, 8420, 85, 'Skyline', null, true, true, false, 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80'),
  ('smartphones', 'Edge Neo Lite', 'edge-neo-lite', '5G-ready, 120Hz display, fast charging', '{"display":"6.5\" LCD","storage":"128GB","refresh":"120Hz"}', 1899900, 2199900, 14, 4.3, 5620, 200, 'Volta', 'Festive Deal', false, true, true, 'https://images.unsplash.com/photo-1565849904461-04a58ad457e8?w=800&q=80'),
  ('refrigerators', 'FrostGuard 450L', 'frostguard-450l', 'Convertible freezer, inverter compressor', '{"capacity":"450L","energy":"3 Star","type":"Double Door"}', 4599900, 5299900, 13, 4.5, 3210, 40, 'CoolWorks', null, true, false, true, 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=80'),
  ('refrigerators', 'Arctic Slim 320', 'arctic-slim-320', 'Space-saving design for urban kitchens', '{"capacity":"320L","energy":"2 Star","type":"Single Door"}', 2799900, null, 0, 4.2, 1890, 55, 'CoolWorks', null, false, true, false, 'https://images.unsplash.com/photo-1584568694244-14fbdf83e206?w=800&q=80'),
  ('washing-machines', 'AquaSpin 8kg', 'aquaspin-8kg', 'Inverter motor, steam wash, Wi-Fi diagnostics', '{"capacity":"8kg","rpm":"1400","type":"Front Load"}', 3899900, 4499900, 13, 4.6, 4520, 33, 'WashPro', 'Exchange Bonus', true, true, false, 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&q=80'),
  ('washing-machines', 'TurboClean 6.5 Top', 'turboclean-65-top', 'Deep clean cycles, toughened glass lid', '{"capacity":"6.5kg","rpm":"700","type":"Top Load"}', 2199900, null, 0, 4.4, 2980, 60, 'WashPro', null, false, false, true, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'),
  ('air-conditioners', 'BreezeMax 1.5T Split', 'breezemax-15t-split', 'Copper coils, PM2.5 filter, quiet mode', '{"tonnage":"1.5T","type":"Split","energy":"5 Star"}', 4299900, 4999900, 14, 4.5, 5120, 28, 'ClimateX', 'No Cost EMI', true, true, true, 'https://images.unsplash.com/photo-1585338443951-0c8a7c36adb6?w=800&q=80'),
  ('air-conditioners', 'ChillMate Window 1T', 'chillmate-window-1t', 'Easy install, powerful cooling', '{"tonnage":"1T","type":"Window","energy":"3 Star"}', 2699900, null, 0, 4.1, 980, 45, 'ClimateX', null, false, false, false, 'https://images.unsplash.com/photo-1631549916766-748a1782321d?w=800&q=80'),
  ('coolers', 'DesertStorm 75L', 'desertstorm-75l', 'Honeycomb pads, ice chamber, low noise', '{"capacity":"75L","type":"Desert"}', 1299900, 1499900, 13, 4.3, 1420, 70, 'AirFlow', null, false, true, false, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'),
  ('induction-cooktops', 'QuickHeat 2000W', 'quickheat-2000w', '10 power levels, pan detection, child lock', '{"power":"2000W","zones":"1"}', 499900, 599900, 17, 4.4, 2100, 150, 'ChefLine', 'Combo Offer', false, true, true, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80'),
  ('televisions', 'VisionQ 55" 4K QLED', 'visionq-55-4k-qled', 'Quantum dot, Dolby Vision, 120Hz gaming mode', '{"size":"55\"","resolution":"4K","hdr":"Dolby Vision"}', 6299900, 7499900, 16, 4.7, 8900, 22, 'Luma', 'Big Screen Days', true, true, true, 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80'),
  ('televisions', 'StreamBar 43" Smart', 'streambar-43-smart', 'Built-in soundbar, voice remote', '{"size":"43\"","resolution":"4K"}', 3299900, null, 0, 4.5, 3600, 40, 'Luma', null, true, false, false, 'https://images.unsplash.com/photo-1461158534269-385bceb1c41e?w=800&q=80'),
  ('laptops', 'CarbonBook Air 14', 'carbonbook-air-14', '1.1kg ultrabook, 18hr battery, OLED display', '{"cpu":"Ultra 7","ram":"16GB","ssd":"512GB"}', 9499900, 10499900, 10, 4.8, 6200, 18, 'Vertex', 'Student Offer', true, true, false, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80'),
  ('laptops', 'GameForge RTX 16"', 'gameforge-rtx-16', 'RTX 4070, 165Hz display, vapor chamber cooling', '{"cpu":"Ryzen 9","ram":"32GB","gpu":"RTX 4070"}', 14999900, null, 0, 4.6, 4100, 12, 'Vertex', null, false, true, true, 'https://images.unsplash.com/photo-1603302576839-375e38443b05?w=800&q=80'),
  ('smart-watches', 'PulseBand Active', 'pulseband-active', 'AMOLED, SpO2, GPS, 10-day battery', '{"display":"1.4\" AMOLED","gps":"Dual-band"}', 1299900, 1599900, 19, 4.5, 9800, 90, 'WearIQ', null, true, true, false, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80'),
  ('accessories', 'SonicPods Pro ANC', 'sonicpods-pro-anc', 'Hybrid ANC, spatial audio, 30h case', '{"anc":"Hybrid","codec":"LC3"}', 999900, 1299900, 23, 4.6, 15400, 200, 'AudioLab', 'Flash Sale', false, true, true, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80'),
  ('speakers', 'ThunderCube 360', 'thundercube-360', 'Room-filling bass, IPX7, party lights', '{"power":"40W","battery":"12h"}', 799900, null, 0, 4.4, 3200, 75, 'AudioLab', null, false, false, true, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'),
  ('kitchen-appliances', 'BlendMax Pro 1200W', 'blendmax-pro-1200w', 'Glass jar, pulse mode, overload protection', '{"power":"1200W","jar":"1.5L"}', 549900, 649900, 15, 4.3, 2100, 65, 'ChefLine', null, false, true, false, 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&q=80'),
  ('home-appliances', 'PureAir HEPA Tower', 'pureair-hepa-tower', 'CADR 400, sleep mode, filter alerts', '{"coverage":"450 sq ft","filters":"HEPA H13"}', 1899900, 2299900, 17, 4.5, 1800, 42, 'HomeEase', null, true, false, false, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80'),
  ('mobiles', 'ClassicTalk T9', 'classictalk-t9', 'Big keys, loudspeaker, week-long standby', '{"network":"4G","battery":"3000mAh"}', 349900, null, 0, 4.1, 5600, 300, 'Nexora', null, false, false, true, 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=800&q=80')
) as v(cat_slug, name, slug, description, specs, price_cents, compare_at_price_cents, discount_percent, rating, review_count, stock, brand, offer_label, is_featured, is_trending, is_best_seller, primary_image_url)
join cat c on c.slug = v.cat_slug
on conflict (slug) do nothing;

-- Secondary images for hero products
insert into public.product_images (product_id, url, sort_order, is_primary)
select p.id, img.url, img.sort_order, img.is_primary
from public.products p
join (values
  ('galaxy-pulse-pro', 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80', 1, false),
  ('galaxy-pulse-pro', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80', 2, false),
  ('visionq-55-4k-qled', 'https://images.unsplash.com/photo-1593784991091-a2051d529336?w=800&q=80', 1, false),
  ('carbonbook-air-14', 'https://images.unsplash.com/photo-1525547719571-a2d4ac8944e2?w=800&q=80', 1, false)
) as img(slug, url, sort_order, is_primary) on p.slug = img.slug
where not exists (
  select 1 from public.product_images pi where pi.product_id = p.id and pi.url = img.url
);
