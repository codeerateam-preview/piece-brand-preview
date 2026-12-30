-- PIECE — shipping zones. Run after schema.sql.
-- Shape agreed for the admin screen: one row per zone, fee in EGP, governorates listed in Arabic and English
-- so the storefront can match whatever the customer typed on the address form.
create table if not exists shipping_zones (
  id           uuid primary key default gen_random_uuid(),
  key          text not null unique,                 -- cairo_giza | alex_delta | upper_far
  label_en     text not null,
  label_ar     text not null,
  governorates text[] not null default '{}',         -- matched case-insensitively against addresses.governorate
  fee          numeric(10,2) not null default 0,     -- EGP
  is_active    boolean not null default true,
  sort         int not null default 0,
  updated_at   timestamptz not null default now()
);

alter table shipping_zones enable row level security;
drop policy if exists "public reads shipping zones" on shipping_zones;
create policy "public reads shipping zones" on shipping_zones for select using (true);
drop policy if exists "admin writes shipping zones" on shipping_zones;
create policy "admin writes shipping zones" on shipping_zones for all using (is_admin()) with check (is_admin());

insert into shipping_zones (key,label_en,label_ar,governorates,fee,sort) values
 ('cairo_giza','Cairo and Giza','القاهرة والجيزة',
  array['القاهرة','الجيزة','Cairo','Giza','Cairo Governorate','Giza Governorate'],65,0),
 ('alex_delta','Alexandria and the Delta','الإسكندرية والدلتا',
  array['الإسكندرية','الدقهلية','الشرقية','القليوبية','كفر الشيخ','الغربية','المنوفية','البحيرة','دمياط','بورسعيد','الإسماعيلية','السويس',
        'Alexandria','Dakahlia','Sharqia','Qalyubia','Kafr El Sheikh','Gharbia','Monufia','Beheira','Damietta','Port Said','Ismailia','Suez'],85,10),
 ('upper_far','Upper Egypt and the far governorates','الصعيد والمحافظات البعيدة',
  array['الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء',
        'Fayoum','Beni Suef','Minya','Asyut','Sohag','Qena','Luxor','Aswan','Red Sea','New Valley','Matrouh','North Sinai','South Sinai'],105,20)
on conflict (key) do update set label_en=excluded.label_en, label_ar=excluded.label_ar,
  governorates=excluded.governorates, fee=excluded.fee, sort=excluded.sort, updated_at=now();

-- the flat fee the checkout RPC already reads stays as the Cairo/Giza price until it is zone-aware
insert into site_settings (key,value) values ('shipping_fee','65'::jsonb)
on conflict (key) do update set value=excluded.value, updated_at=now();

select key, fee, array_length(governorates,1) as governorates from shipping_zones order by sort;
