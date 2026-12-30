# PIECE — store project

The design is the one Hanaa approved on the old Piece preview: same layout, same sections,
same components, same responsive behaviour. Everything under `css/` and the markup in
`index.html` is carried over unchanged from the approved page; only the data layer changes.

```
index.html          page shell (sections, dialogs, drawers) — design untouched
css/site.css        the approved stylesheet, extracted as-is
js/site.js          storefront logic (catalog render, bag, wishlist, compare, looks, i18n)
js/config.js        runtime config (Supabase URL + anon key once the project exists)
assets/             product and campaign images
supabase/schema.sql tables, triggers and row-level security for the whole store
supabase/seed.sql   the 8 starter categories, attributes and the 22 starter products
docs/PLAN.md        stages, decisions, open items
```

## Run locally

```
cd app
python3 -m http.server 8200
# open http://localhost:8200/
```

## Status

- Stage 1 (structure + schema + seed) — done, not deployed.
- The live preview at https://piece-brand-preview.onrender.com/ still serves the
  content-only build; this project replaces it once the catalog reads from the database.

## Rules that do not change

- Do not change layout, section order, spacing, card design, buttons, animations or breakpoints.
- Official logo files only — never redraw, recolour or approximate them.
- No fake orders or fake payments: an order is real only when it is written to `orders`.
