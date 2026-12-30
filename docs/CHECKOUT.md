# Cart & checkout module — handoff notes

Owned by the cart/checkout agent. Files:

| path | what it is |
|---|---|
| `shop/cart.html` | bag page: quantities, remove, live price + stock from the database, coupon field, totals |
| `shop/checkout.html` | account gate, delivery address, payment method, review, place order |
| `shop/account.html` | customer account: order history with status, address book |
| `shop/order.html` | one order: status timeline, items, totals, payment reference, cancel |
| `js/shop/sb.js` | Supabase data layer (plain fetch, no SDK) — auth, products, addresses, orders, RPCs |
| `js/shop/cart.js` | cart state, stored in `piece_bag` |
| `js/shop/ui.js` | header/footer for these pages, AR/EN strings, EGP formatting |
| `css/shop.css` | page styles on top of `css/site.css` tokens |
| `supabase/checkout.sql` | `validate_coupon`, `place_order`, `cancel_order` |

## What the storefront side must keep

1. **`js/config.js`** must set `window.PIECE_CFG = { url, anonKey }`. The pages read the same keys the site already uses.
2. **Cart storage** is `localStorage['piece_bag']`, the shape the site already writes:
   `{id, name, name_ar, img, cat, price, size, qty, variant_id}` — `id` must be the **products.id UUID**, `variant_id` the variant UUID when a variant is picked. The drawer and these pages then always agree.
3. **Header links** the shop pages need: `shop/cart.html` (bag icon + nav), `shop/account.html` (nav). The drawer's existing `#checkoutBtn` should go to `shop/checkout.html` instead of showing the old note.
4. Product image URLs in `product_media.url` are relative (`assets/p1.jpg`); `PieceDB.imgUrl()` prefixes `../` for pages under `/shop/`. Set `PIECE_CFG.assetsBase` if the pages move.

## Database

Run `supabase/checkout.sql` after `schema.sql` and `seed.sql`. It creates:

- `validate_coupon(p_code, p_subtotal)` — public, returns `(code, valid, kind, amount, message)`.
- `place_order(p_items, p_address, p_address_id, p_discount_code, p_payment_method, p_note)` — `security definer`, authenticated only. Recomputes every price from `products`/`variants`, checks and takes stock, applies the discount and the shipping fee from `site_settings` (`shipping_fee`, `free_shipping_over`), inserts the order + items, writes `inventory_movements`, returns the order id and number. The browser never sends a price, a discount or a total.
- `cancel_order(p_order_id)` — owner or admin, only while `pending`/`confirmed`; puts stock back.

`p_items` is `[{product_id, variant_id, size, qty}]`; `p_address` is `{full_name, phone, line1, line2, city, governorate}`.

## Honest state

Verified against the live project: product read (real prices, names, media), cart re-pricing and stock clamping, coupon endpoint wiring, all four pages render on desktop and mobile, order page not-found path.
Not yet exercised: placing a real order (needs `checkout.sql` deployed), sign-up/sign-in (needs a mailbox for the confirmation mail), coupon redemption (no `discounts` rows seeded), shipping fee (no `site_settings` rows yet — the page says "Confirmed by us" instead of inventing a number).
