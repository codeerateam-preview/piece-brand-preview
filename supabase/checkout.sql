-- PIECE — cart & checkout functions
-- Run after supabase/schema.sql and supabase/seed.sql.
-- place_order is the only way an order is created: the browser never sends a price,
-- the discount, the shipping fee or the total. Everything is computed here, and
-- stock is checked and taken in the same transaction.

-- ------------------------------------------------------------------ coupons
create or replace function public.validate_coupon(p_code text, p_subtotal numeric)
returns table(code text, valid boolean, kind text, amount numeric, message text)
language plpgsql security definer set search_path = public as $$
declare d discounts%rowtype; amt numeric(10,2) := 0;
begin
  select * into d from discounts where lower(discounts.code) = lower(btrim(p_code)) and is_active limit 1;
  if not found then
    return query select btrim(p_code), false, null::text, 0::numeric, 'code not found'::text; return;
  end if;
  if d.starts_at is not null and now() < d.starts_at then
    return query select d.code, false, d.kind, 0::numeric, 'not started yet'::text; return;
  end if;
  if d.ends_at is not null and now() > d.ends_at then
    return query select d.code, false, d.kind, 0::numeric, 'expired'::text; return;
  end if;
  if d.usage_limit is not null and d.used_count >= d.usage_limit then
    return query select d.code, false, d.kind, 0::numeric, 'fully used'::text; return;
  end if;
  if d.min_subtotal is not null and p_subtotal < d.min_subtotal then
    return query select d.code, false, d.kind, 0::numeric, ('minimum order ' || d.min_subtotal::text)::text; return;
  end if;
  if d.kind = 'percent' then amt := round(p_subtotal * d.value / 100.0, 2);
  else amt := least(d.value, p_subtotal); end if;
  return query select d.code, true, d.kind, amt, null::text;
end $$;

grant execute on function public.validate_coupon(text, numeric) to anon, authenticated;

-- ------------------------------------------------------------------ place order
create or replace function public.place_order(
  p_items jsonb,
  p_address jsonb,
  p_address_id uuid default null,
  p_discount_code text default null,
  p_payment_method text default 'instapay',
  p_note text default null
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_sub numeric(10,2) := 0;
  v_disc numeric(10,2) := 0;
  v_ship numeric(10,2) := null;   -- null means 'no price yet', so the flat fallback can fill it
  v_total numeric(10,2) := 0;
  v_item jsonb;
  v_qty int;
  v_price numeric(10,2);
  v_prod products%rowtype;
  v_var variants%rowtype;
  v_disc_row discounts%rowtype;
  v_img text;
  v_order orders%rowtype;
  v_pm text := coalesce(nullif(btrim(p_payment_method), ''), 'instapay');
  v_zone_rows int := 0;
  v_flat numeric(10,2) := null;
begin
  if v_uid is null then
    raise exception 'sign in to place an order' using errcode = '42501';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'the bag is empty';
  end if;
  if v_pm not in ('vodafone_cash','instapay','we_pay','orange_cash','cash_on_delivery') then
    raise exception 'unsupported payment method: %', v_pm;
  end if;
  if p_address is null or coalesce(btrim(p_address->>'line1'), '') = ''
     or coalesce(btrim(p_address->>'city'), '') = ''
     or coalesce(btrim(p_address->>'governorate'), '') = ''
     or coalesce(btrim(p_address->>'phone'), '') = '' then
    raise exception 'a delivery address with phone, street, city and governorate is required';
  end if;

  -- 1. price and check every line against the live catalog
  for v_item in select * from jsonb_array_elements(p_items) loop
    v_qty := coalesce((v_item->>'qty')::int, 0);
    if v_qty <= 0 then raise exception 'invalid quantity'; end if;

    select * into v_prod from products
      where id = (v_item->>'product_id')::uuid and status = 'published'
      for update;
    if not found then raise exception 'this piece is no longer available'; end if;

    v_price := v_prod.price;

    if coalesce(v_item->>'variant_id', '') <> '' then
      select * into v_var from variants
        where id = (v_item->>'variant_id')::uuid and product_id = v_prod.id and is_active
        for update;
      if not found then raise exception 'this option is no longer available'; end if;
      if v_var.price is not null then v_price := v_var.price; end if;
      if v_var.stock_qty is not null and v_var.stock_qty < v_qty then
        raise exception 'only % left of %', greatest(v_var.stock_qty, 0), v_prod.name_en;
      end if;
    end if;

    -- stock_qty null means the count has not been set for this piece yet: it is
    -- sellable and nothing is decremented. 0 means sold out.
    if v_prod.stock_mode = 'stock' and v_prod.stock_qty is not null then
      if v_prod.stock_qty < v_qty then
        raise exception 'only % left of %', greatest(v_prod.stock_qty, 0), v_prod.name_en;
      end if;
    end if;

    v_sub := v_sub + (v_price * v_qty);
  end loop;

  -- 2. discount
  if coalesce(btrim(p_discount_code), '') <> '' then
    select * into v_disc_row from discounts
      where lower(code) = lower(btrim(p_discount_code)) and is_active
      for update;
    if found then
      if (v_disc_row.starts_at is not null and now() < v_disc_row.starts_at)
         or (v_disc_row.ends_at is not null and now() > v_disc_row.ends_at)
         or (v_disc_row.usage_limit is not null and v_disc_row.used_count >= v_disc_row.usage_limit)
         or (v_disc_row.min_subtotal is not null and v_sub < v_disc_row.min_subtotal) then
        v_disc_row := null;
      else
        if v_disc_row.kind = 'percent' then
          v_disc := round(v_sub * v_disc_row.value / 100.0, 2);
        else
          v_disc := least(v_disc_row.value, v_sub);
        end if;
        update discounts set used_count = used_count + 1 where id = v_disc_row.id;
      end if;
    end if;
  end if;

  -- 3. shipping.
  -- The zone covering this governorate prices the order whenever the zones table is
  -- deployed and has active rows. Until then (or if it is empty) one flat fee from
  -- site_settings.shipping_fee applies, so the store can still take a real order.
  -- to_regclass + EXECUTE keep this function valid while the table is still missing:
  -- a plain SELECT against it would fail to compile the moment it runs.
  if to_regclass('public.shipping_zones') is not null then
    execute 'select count(*) from public.shipping_zones where is_active' into v_zone_rows;
    if v_zone_rows > 0 then
      execute 'select z.cost_egp from public.shipping_zones z'
           || ' where z.is_active and $1 = any(z.governorates) limit 1'
        into v_ship using (p_address->>'governorate');
      if v_ship is null then
        raise exception 'shipping is not available in % yet', coalesce(nullif(btrim(p_address->>'governorate'), ''), 'this governorate');
      end if;
    end if;
  end if;

  if v_ship is null then
    if to_regclass('public.site_settings') is not null then
      begin
        execute 'select nullif(btrim(value #>> ''{}''), '''')::numeric'
             || ' from public.site_settings where key = $1 limit 1'
          into v_flat using 'shipping_fee';
      exception when others then
        v_flat := null;
      end;
    end if;
    v_ship := coalesce(v_flat, 65);
  end if;

  v_total := greatest(v_sub - v_disc + v_ship, 0);

  -- 4. the order
  insert into orders (
    profile_id, customer_name, phone, email,
    address_line1, address_line2, city, governorate, notes,
    subtotal, discount_code, discount_total, shipping_fee, total, currency,
    status, payment_method, payment_status
  ) values (
    v_uid,
    coalesce(nullif(btrim(p_address->>'full_name'), ''), (select p.full_name from profiles p where p.id = v_uid), 'Customer'),
    btrim(p_address->>'phone'),
    (select u.email from auth.users u where u.id = v_uid),
    btrim(p_address->>'line1'),
    nullif(btrim(p_address->>'line2'), ''),
    btrim(p_address->>'city'),
    btrim(p_address->>'governorate'),
    nullif(btrim(p_note), ''),
    v_sub,
    case when v_disc > 0 then v_disc_row.code else null end,
    v_disc, v_ship, v_total, 'EGP',
    'pending', v_pm, 'unpaid'
  ) returning * into v_order;

  -- 5. lines, stock, movements
  for v_item in select * from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'qty')::int;
    select * into v_prod from products where id = (v_item->>'product_id')::uuid;
    v_price := v_prod.price;
    if coalesce(v_item->>'variant_id', '') <> '' then
      select * into v_var from variants where id = (v_item->>'variant_id')::uuid;
      if v_var.price is not null then v_price := v_var.price; end if;
    end if;
    select url into v_img from product_media where product_id = v_prod.id and kind = 'image' order by sort limit 1;

    insert into order_items (order_id, product_id, variant_id, name_en, name_ar, image_url, unit_price, qty, line_total)
    values (v_order.id, v_prod.id, nullif(v_item->>'variant_id', '')::uuid,
            v_prod.name_en, v_prod.name_ar, v_img, v_price, v_qty, v_price * v_qty);

    if v_prod.stock_mode = 'stock' and v_prod.stock_qty is not null then
      update products set stock_qty = stock_qty - v_qty, updated_at = now() where id = v_prod.id;
      insert into inventory_movements (product_id, delta, reason, order_id)
      values (v_prod.id, -v_qty, 'order', v_order.id);
    end if;

    if coalesce(v_item->>'variant_id', '') <> '' then
      update variants set stock_qty = stock_qty - v_qty
        where id = (v_item->>'variant_id')::uuid and stock_qty is not null;
      insert into inventory_movements (product_id, variant_id, delta, reason, order_id)
      values (v_prod.id, (v_item->>'variant_id')::uuid, -v_qty, 'order', v_order.id);
    end if;
  end loop;

  return jsonb_build_object(
    'order_id', v_order.id,
    'order_number', v_order.order_number,
    'subtotal', v_sub,
    'discount_total', v_disc,
    'shipping_fee', v_ship,
    'total', v_total,
    'status', v_order.status,
    'payment_status', v_order.payment_status
  );
end $$;

revoke all on function public.place_order(jsonb, jsonb, uuid, text, text, text) from public, anon;
grant execute on function public.place_order(jsonb, jsonb, uuid, text, text, text) to authenticated;

-- ------------------------------------------------------------------ cancel
create or replace function public.cancel_order(p_order_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  o orders%rowtype;
  it order_items%rowtype;
begin
  if v_uid is null then raise exception 'sign in first' using errcode = '42501'; end if;
  select * into o from orders where id = p_order_id for update;
  if not found then raise exception 'order not found'; end if;
  if o.profile_id <> v_uid and not is_admin() then
    raise exception 'this is not your order' using errcode = '42501';
  end if;
  if o.status not in ('pending','confirmed') then
    raise exception 'this order can no longer be cancelled';
  end if;

  for it in select * from order_items where order_id = o.id loop
    -- only give stock back if the order took stock away: a null count was never
    -- decremented, so cancelling must not invent a number for it
    if it.product_id is not null then
      update products set stock_qty = stock_qty + it.qty
        where id = it.product_id and stock_mode = 'stock' and stock_qty is not null;
      if found then
        insert into inventory_movements (product_id, variant_id, delta, reason, order_id)
        values (it.product_id, it.variant_id, it.qty, 'cancel', o.id);
      end if;
    end if;
    if it.variant_id is not null then
      update variants set stock_qty = coalesce(stock_qty, 0) + it.qty
        where id = it.variant_id and stock_qty is not null;
    end if;
  end loop;

  -- a cancelled order must not keep eating a coupon's usage limit
  if o.discount_code is not null then
    update discounts set used_count = greatest(used_count - 1, 0)
      where lower(code) = lower(o.discount_code);
  end if;

  update orders set status = 'cancelled', updated_at = now() where id = o.id;
  return jsonb_build_object('order_id', o.id, 'status', 'cancelled');
end $$;

revoke all on function public.cancel_order(uuid) from public, anon;
grant execute on function public.cancel_order(uuid) to authenticated;
