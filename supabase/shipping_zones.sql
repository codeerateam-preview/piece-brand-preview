-- PIECE — shipping zones
-- One row per zone; governorates holds the Arabic governorate names the checkout lists.
-- A governorate belongs to exactly one zone. If none covers it, place_order refuses the order.

create table if not exists shipping_zones (
  id          uuid primary key default gen_random_uuid(),
  name_ar     text not null,
  name_en     text not null,
  cost_egp    numeric(10,2) not null check (cost_egp >= 0),
  governorates text[] not null,
  is_active   boolean not null default true,
  sort_order  int not null default 0
);

alter table shipping_zones enable row level security;

drop policy if exists "public reads shipping zones" on shipping_zones;
create policy "public reads shipping zones" on shipping_zones for select using (is_active or is_admin());

drop policy if exists "admin writes shipping zones" on shipping_zones;
create policy "admin writes shipping zones" on shipping_zones for all using (is_admin()) with check (is_admin());

insert into shipping_zones (name_ar, name_en, cost_egp, governorates, sort_order) values
  ('القاهرة والجيزة', 'Cairo & Giza', 65,
   array['القاهرة','الجيزة'], 1),
  ('الإسكندرية والدلتا', 'Alexandria & Delta', 85,
   array['الإسكندرية','البحيرة','كفر الشيخ','الدقهلية','الغربية','المنوفية','الشرقية','دمياط','بورسعيد','الإسماعيلية','السويس'], 2),
  ('الصعيد والمحافظات البعيدة', 'Upper Egypt & Remote', 105,
   array['بني سويف','الفيوم','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء'], 3)
on conflict do nothing;
