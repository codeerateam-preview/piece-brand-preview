-- PIECE — store schema (Postgres / Supabase)
-- Stage 1: data model for catalog, attributes, orders, admin settings.
-- Nothing here touches the live preview; it runs in the new project only.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- people
create table if not exists profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  phone       text,
  role        text not null default 'customer' check (role in ('customer','admin')),
  created_at  timestamptz not null default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin');
$$;

-- auto-create a profile on signup
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

create table if not exists addresses (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid not null references profiles on delete cascade,
  label       text,
  line1       text not null,
  line2       text,
  city        text not null,
  governorate text not null,
  phone       text not null,
  is_default  boolean not null default false,
  created_at  timestamptz not null default now()
);


-- ---------------------------------------------------------------- role guard
-- A customer may edit their own name and phone, never their role.
-- RLS alone cannot restrict columns, so a trigger enforces it.
create or replace function protect_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if new.role = 'admin' and not is_admin() then
      new.role := 'customer';
    end if;
    return new;
  end if;
  if new.role is distinct from old.role and not is_admin() then
    raise exception 'changing a profile role is not allowed' using errcode = '42501';
  end if;
  return new;
end $$;

drop trigger if exists profiles_protect_role on profiles;
create trigger profiles_protect_role before insert or update on profiles
  for each row execute function protect_profile_role();

-- ---------------------------------------------------------------- catalog
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  parent_id   uuid references categories on delete cascade,
  slug        text not null unique,
  name_en     text not null,
  name_ar     text not null,
  description_en text,
  description_ar text,
  image_url   text,
  sort        int  not null default 0,
  is_active   boolean not null default true,
  in_nav      boolean not null default true,
  seo_title   text,
  seo_description text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists attributes (
  id        uuid primary key default gen_random_uuid(),
  key       text not null unique,          -- yarn, color, dimensions ...
  label_en  text not null,
  label_ar  text not null,
  type      text not null default 'text' check (type in ('text','number','select','color')),
  unit      text,
  sort      int not null default 0
);

-- which attributes a category uses, and whether each one shows as a filter
create table if not exists category_attributes (
  category_id  uuid not null references categories on delete cascade,
  attribute_id uuid not null references attributes on delete cascade,
  is_filter    boolean not null default false,
  is_required  boolean not null default false,
  sort         int not null default 0,
  primary key (category_id, attribute_id)
);

create table if not exists products (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name_en       text not null,
  name_ar       text not null,
  description_en text,
  description_ar text,
  category_id   uuid references categories on delete set null,
  price         numeric(10,2) not null default 0,
  compare_at_price numeric(10,2),          -- discounted-from price
  currency      text not null default 'EGP',
  status        text not null default 'draft' check (status in ('draft','published','hidden')),
  is_featured   boolean not null default false,
  stock_mode    text not null default 'stock' check (stock_mode in ('stock','made_to_order')),
  stock_qty     int,
  low_stock_at  int default 2,
  made_in_days  int,                        -- made-to-order lead time
  tags          text[] not null default '{}',
  sort          int not null default 0,
  seo_title     text,
  seo_description text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists products_category_idx on products (category_id, status);
create index if not exists products_featured_idx on products (is_featured) where status = 'published';

create table if not exists product_media (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references products on delete cascade,
  kind       text not null default 'image' check (kind in ('image','video')),
  url        text not null,
  poster_url text,                          -- for videos
  alt_en     text,
  alt_ar     text,
  sort       int not null default 0
);
create index if not exists product_media_product_idx on product_media (product_id, sort);

create table if not exists product_attributes (
  product_id   uuid not null references products on delete cascade,
  attribute_id uuid not null references attributes on delete cascade,
  value_text   text,
  value_number numeric,
  value_color  text,
  primary key (product_id, attribute_id)
);
create index if not exists product_attributes_attr_idx on product_attributes (attribute_id);

create table if not exists variants (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references products on delete cascade,
  sku        text,
  name_en    text,
  name_ar    text,
  options    jsonb not null default '{}',   -- {"color":"beige","size":"M"}
  price      numeric(10,2),                 -- null = inherit product price
  stock_qty  int,
  is_active  boolean not null default true,
  sort       int not null default 0
);

-- ---------------------------------------------------------------- selling
create table if not exists discounts (
  id          uuid primary key default gen_random_uuid(),
  code        text not null unique,
  kind        text not null check (kind in ('percent','fixed')),
  value       numeric(10,2) not null,
  min_subtotal numeric(10,2) default 0,
  starts_at   timestamptz,
  ends_at     timestamptz,
  usage_limit int,
  used_count  int not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists orders (
  id            uuid primary key default gen_random_uuid(),
  order_number  text not null unique,
  profile_id    uuid references profiles on delete set null,
  customer_name text not null,
  phone         text not null,
  email         text,
  address_line1 text not null,
  address_line2 text,
  city          text not null,
  governorate   text not null,
  notes         text,
  subtotal      numeric(10,2) not null default 0,
  discount_code text,
  discount_total numeric(10,2) not null default 0,
  shipping_fee  numeric(10,2) not null default 0,
  total         numeric(10,2) not null default 0,
  currency      text not null default 'EGP',
  status        text not null default 'pending'
                check (status in ('pending','confirmed','packed','shipped','delivered','cancelled')),
  payment_method text check (payment_method in ('vodafone_cash','instapay','we_pay','orange_cash','cash_on_delivery')),
  payment_status text not null default 'unpaid'
                check (payment_status in ('unpaid','pending_review','paid','refunded')),
  payment_reference text,
  admin_note    text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists orders_profile_idx on orders (profile_id, created_at desc);
create index if not exists orders_status_idx on orders (status, created_at desc);

create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders on delete cascade,
  product_id  uuid references products on delete set null,
  variant_id  uuid references variants on delete set null,
  name_en     text not null,             -- snapshot at purchase time
  name_ar     text not null,
  image_url   text,
  unit_price  numeric(10,2) not null,
  qty         int not null check (qty > 0),
  line_total  numeric(10,2) not null
);
create index if not exists order_items_order_idx on order_items (order_id);

create table if not exists inventory_movements (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid references products on delete cascade,
  variant_id uuid references variants on delete cascade,
  delta      int not null,
  reason     text not null,               -- order, restock, correction
  order_id   uuid references orders on delete set null,
  created_at timestamptz not null default now()
);

-- order number: PC-YYMMDD-XXXX
create or replace function set_order_number() returns trigger
language plpgsql as $$
begin
  if new.order_number is null or new.order_number = '' then
    new.order_number := 'PC-' || to_char(now(),'YYMMDD') || '-' ||
      lpad((floor(random()*9000)+1000)::text, 4, '0');
  end if;
  return new;
end $$;
drop trigger if exists orders_number on orders;
create trigger orders_number before insert on orders
  for each row execute function set_order_number();

-- ---------------------------------------------------------------- content
create table if not exists homepage_sections (
  id         uuid primary key default gen_random_uuid(),
  key        text not null unique,        -- hero, featured, newsletter, why, shop, looks, video
  title_en   text, title_ar   text,
  subtitle_en text, subtitle_ar text,
  body_en    text, body_ar    text,
  image_url  text,
  cta_label_en text, cta_label_ar text,
  cta_url    text,
  settings   jsonb not null default '{}',
  is_visible boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists pages (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,        -- about, faq, shipping, returns, contact
  title_en   text not null, title_ar text not null,
  body_en    text, body_ar text,
  is_published boolean not null default true,
  seo_title  text, seo_description text,
  updated_at timestamptz not null default now()
);

create table if not exists site_settings (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  lang       text default 'ar',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- RLS
alter table profiles            enable row level security;
alter table addresses           enable row level security;
alter table categories          enable row level security;
alter table attributes          enable row level security;
alter table category_attributes enable row level security;
alter table products            enable row level security;
alter table product_media       enable row level security;
alter table product_attributes  enable row level security;
alter table variants            enable row level security;
alter table discounts           enable row level security;
alter table orders              enable row level security;
alter table order_items         enable row level security;
alter table inventory_movements enable row level security;
alter table homepage_sections   enable row level security;
alter table pages               enable row level security;
alter table site_settings       enable row level security;
alter table newsletter_subscribers enable row level security;

-- public storefront reads
create policy "public reads categories" on categories for select using (is_active or is_admin());
create policy "public reads attributes" on attributes for select using (true);
create policy "public reads category_attributes" on category_attributes for select using (true);
create policy "public reads products" on products for select using (status = 'published' or is_admin());
create policy "public reads media" on product_media for select using (true);
create policy "public reads product_attributes" on product_attributes for select using (true);
create policy "public reads variants" on variants for select using (is_active or is_admin());
create policy "public reads sections" on homepage_sections for select using (is_visible or is_admin());
create policy "public reads pages" on pages for select using (is_published or is_admin());
create policy "public reads settings" on site_settings for select using (true);

-- admin writes (every table)
create policy "admin writes categories" on categories for all using (is_admin()) with check (is_admin());
create policy "admin writes attributes" on attributes for all using (is_admin()) with check (is_admin());
create policy "admin writes category_attributes" on category_attributes for all using (is_admin()) with check (is_admin());
create policy "admin writes products" on products for all using (is_admin()) with check (is_admin());
create policy "admin writes media" on product_media for all using (is_admin()) with check (is_admin());
create policy "admin writes product_attributes" on product_attributes for all using (is_admin()) with check (is_admin());
create policy "admin writes variants" on variants for all using (is_admin()) with check (is_admin());
create policy "admin writes discounts" on discounts for all using (is_admin()) with check (is_admin());
create policy "admin writes sections" on homepage_sections for all using (is_admin()) with check (is_admin());
create policy "admin writes pages" on pages for all using (is_admin()) with check (is_admin());
create policy "admin writes settings" on site_settings for all using (is_admin()) with check (is_admin());
create policy "admin reads inventory" on inventory_movements for all using (is_admin()) with check (is_admin());

-- own data
create policy "own profile read" on profiles for select using (id = auth.uid() or is_admin());
create policy "own profile update" on profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "own addresses" on addresses for all using (profile_id = auth.uid() or is_admin()) with check (profile_id = auth.uid() or is_admin());
create policy "own orders read" on orders for select using (profile_id = auth.uid() or is_admin());
create policy "own orders insert" on orders for insert with check (profile_id = auth.uid());
create policy "own order items read" on order_items for select
  using (exists (select 1 from orders o where o.id = order_id and (o.profile_id = auth.uid() or is_admin())));
create policy "admin writes orders" on orders for update using (is_admin()) with check (is_admin());
create policy "admin writes order items" on order_items for all using (is_admin()) with check (is_admin());

-- newsletter: anyone can subscribe, only admin reads the list
create policy "anyone subscribes" on newsletter_subscribers for insert with check (true);
create policy "admin reads subscribers" on newsletter_subscribers for select using (is_admin());

-- ---------------------------------------------------------------- storage
-- one public bucket for product photos and videos; only admins may write
insert into storage.buckets (id, name, public)
values ('product-media','product-media', true)
on conflict (id) do nothing;

create policy "public reads product media files" on storage.objects
  for select using (bucket_id = 'product-media');

create policy "admin uploads product media" on storage.objects
  for insert with check (bucket_id = 'product-media' and is_admin());

create policy "admin updates product media" on storage.objects
  for update using (bucket_id = 'product-media' and is_admin());

create policy "admin deletes product media" on storage.objects
  for delete using (bucket_id = 'product-media' and is_admin());
