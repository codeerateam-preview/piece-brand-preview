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

Verified against the live project: sign-up with a real mailbox, the confirmation mail, sign-in, the profile row created by the signup trigger, an address written and read under the customer's own token, the pages loading that real session, product read with real prices and media, cart re-pricing, order page not-found path, all four pages on desktop and mobile in both languages.

Verified on a local Postgres with `schema.sql` + `seed.sql` + `checkout.sql` loaded (Supabase roles stubbed): a full order with a 10% coupon — order `PC-261230-3029`, subtotal 2900, discount 290, shipping 50, total 2660, stock 5→3, an `inventory_movements` row of −2 `order`, `used_count` 1. Free shipping over the threshold took shipping to 0. Overselling was refused with "only 3 left of …" and left stock untouched. Cancel restored stock and the coupon use, and refused a second cancel. `validate_coupon` answered correctly for valid, unknown and below-minimum codes. No session, a bad payment method and a missing address were each refused.

Stock semantics, decided here and worth keeping: `stock_qty` null means the count has not been set for that piece yet, so it is sellable and nothing is decremented; `stock_qty` 0 means sold out and the order is refused. Every seeded product is currently null, so a stricter rule would block the whole catalogue.

Not yet exercised: placing an order on the live project itself.
