# Supabase setup (once Hanaa confirms the free account)

1. New project, region close to Egypt (Frankfurt is the usual pick), note the project URL and the **anon** key.
2. SQL editor → run `schema.sql`, then `seed.sql`.
3. Authentication → create the admin user (her email), then:
   `update profiles set role = 'admin' where id = '<that user id>';`
4. Copy the project URL + anon key into `js/config.js` as `window.PIECE_CFG = {url, anonKey}`.
   The anon key is public by design; every write is gated by the RLS policies in `schema.sql`.
5. Storage: the schema creates the `product-media` bucket and its policies.
6. Never put the service_role key in the site.

Until step 4 is done the storefront keeps using its built-in catalog, so nothing breaks.
