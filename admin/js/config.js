/* PIECE admin — runtime config.
   The publishable (anon) key is public by design: every table is guarded by
   Row Level Security and the is_admin() check in Postgres. Never put the
   service_role key here. */
window.PIECE_CONFIG = {
  url: 'https://ytveshhhqbmlgadumzty.supabase.co',
  anonKey: 'sb_publishable_R1IeG1n4kwbGavUUxNccnw_My0_QCzr',
  mediaBucket: 'product-media',
  currency: 'EGP'
};
