/* thin data layer over supabase-js: every call returns data or throws */
/* If the Supabase library did not load (offline, a cached half-download, a
   blocked script) the app must say so instead of painting a blank page. */
const lib = window.supabase;
if (!lib || typeof lib.createClient !== 'function') {
  const card = document.getElementById('auth');
  if (card) card.hidden = false;
  const sub = document.getElementById('auth-sub');
  if (sub) sub.textContent = 'الصفحة ما اتحمّلتش كاملة — حدّثي الصفحة (Ctrl+R).';
  throw new Error('supabase-js did not load');
}
const { createClient } = lib;
export const cfg = window.PIECE_CONFIG;

export const sb = createClient(cfg.url, cfg.anonKey, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: 'piece-admin-auth' },
});

export async function select(table, opts = {}) {
  let q = sb.from(table).select(opts.select || '*', opts.count ? { count: 'exact' } : undefined);
  for (const [k, v] of Object.entries(opts.eq || {})) {
    if (v === undefined || v === null || v === '') continue;
    q = q.eq(k, v);
  }
  if (opts.in && opts.in[0]) q = q.in(opts.in[0], opts.in[1]);
  if (opts.search && opts.searchCols) {
    const s = opts.search.replace(/[%,()]/g, ' ').trim();
    if (s) q = q.or(opts.searchCols.map((c) => `${c}.ilike.%${s}%`).join(','));
  }
  if (opts.order) q = q.order(opts.order, { ascending: opts.asc !== false });
  if (opts.limit) q = q.range(opts.offset || 0, (opts.offset || 0) + opts.limit - 1);
  const { data, error, count } = await q;
  if (error) throw error;
  return { data: data || [], count };
}

export async function selectOne(table, id) {
  const { data, error } = await sb.from(table).select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function insert(table, values) {
  const { data, error } = await sb.from(table).insert(values).select().single();
  if (error) throw error;
  return data;
}

export async function update(table, id, values) {
  const { data, error } = await sb.from(table).update(values).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function remove(table, id) {
  const { error } = await sb.from(table).delete().eq('id', id);
  if (error) throw error;
}

export async function countRows(table, eq = {}) {
  let q = sb.from(table).select('*', { count: 'exact', head: true });
  for (const [k, v] of Object.entries(eq)) if (v !== undefined && v !== null) q = q.eq(k, v);
  const { count, error } = await q;
  if (error) throw error;
  return count || 0;
}

/* ---------- storage ---------- */
export async function uploadMedia(file, folder = 'uploads') {
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const safe = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(cfg.mediaBucket).upload(safe, file, {
    cacheControl: '31536000', upsert: false, contentType: file.type || undefined,
  });
  if (error) throw error;
  const { data } = sb.storage.from(cfg.mediaBucket).getPublicUrl(safe);
  return data.publicUrl;
}

/* ---------- auth ---------- */
export async function signIn(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}
export async function signOut() { await sb.auth.signOut(); }
export async function session() {
  const { data } = await sb.auth.getSession();
  return data.session || null;
}
export async function myProfile() {
  const s = await session();
  if (!s) return null;
  const { data, error } = await sb.from('profiles').select('id,full_name,phone,role').eq('id', s.user.id).maybeSingle();
  if (error) throw error;
  return data;
}
export function slugify(s) {
  return (s || '').toString().trim().toLowerCase()
    .replace(/[\s_]+/g, '-').replace(/[^\p{L}\p{N}-]+/gu, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
}
