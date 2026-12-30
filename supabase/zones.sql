-- PIECE — shipping zones (corrected: all 27 governorates, each in exactly one zone)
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

delete from shipping_zones;
insert into shipping_zones (name_ar, name_en, cost_egp, governorates, sort_order) values
 ('القاهرة والجيزة','Cairo & Giza',65,array['القاهرة','الجيزة','القليوبية'],1),
 ('الإسكندرية والدلتا','Alexandria & the Delta',85,array['الإسكندرية','البحيرة','كفر الشيخ','الدقهلية','الغربية','المنوفية','الشرقية','دمياط','بورسعيد','الإسماعيلية','السويس'],2),
 ('الصعيد والمحافظات البعيدة','Upper Egypt & distant governorates',105,array['بني سويف','الفيوم','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء'],3);

-- coverage check: every governorate exactly once
with all_gov(name) as (values
 ('القاهرة'),('الجيزة'),('القليوبية'),('الإسكندرية'),('البحيرة'),('كفر الشيخ'),('الدقهلية'),('الغربية'),('المنوفية'),
 ('الشرقية'),('دمياط'),('بورسعيد'),('الإسماعيلية'),('السويس'),('بني سويف'),('الفيوم'),('المنيا'),('أسيوط'),('سوهاج'),
 ('قنا'),('الأقصر'),('أسوان'),('البحر الأحمر'),('الوادي الجديد'),('مطروح'),('شمال سيناء'),('جنوب سيناء')),
flat as (select unnest(governorates) as name from shipping_zones)
select (select count(*) from all_gov) as governorates_expected,
       (select count(*) from flat) as governorates_covered,
       (select count(*) from flat f join all_gov a using(name)) as matched,
       (select coalesce(string_agg(a.name, ', '), '-') from all_gov a where a.name not in (select name from flat)) as missing,
       (select count(*) from shipping_zones) as zones;
