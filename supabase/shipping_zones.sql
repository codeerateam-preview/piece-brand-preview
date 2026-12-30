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

-- the 27 governorates, each in exactly one zone
insert into shipping_zones (name_ar, name_en, cost_egp, governorates, sort_order) values
  ('القاهرة والجيزة', 'Cairo & Giza', 65,
   array['القاهرة','الجيزة','القليوبية'], 1),
  ('الإسكندرية والدلتا', 'Alexandria & Delta', 85,
   array['الإسكندرية','البحيرة','كفر الشيخ','الدقهلية','الغربية','المنوفية','الشرقية','دمياط','بورسعيد','الإسماعيلية','السويس'], 2),
  ('الصعيد والمحافظات البعيدة', 'Upper Egypt & Remote', 105,
   array['بني سويف','الفيوم','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء'], 3);

-- a governorate in two zones would make the price ambiguous
create or replace function public.check_zone_overlap() returns trigger
language plpgsql as $$
declare g text;
begin
  foreach g in array new.governorates loop
    if exists (select 1 from shipping_zones z
                where z.id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid)
                  and z.is_active and g = any(z.governorates)) then
      raise exception 'governorate % is already in another zone', g;
    end if;
  end loop;
  return new;
end $$;

drop trigger if exists shipping_zones_no_overlap on shipping_zones;
create trigger shipping_zones_no_overlap before insert or update on shipping_zones
  for each row execute function check_zone_overlap();
