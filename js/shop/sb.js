/* PIECE shop — Supabase data layer (plain fetch, no SDK, matching the site's no-build setup).
   Config comes from window.PIECE_CFG {url, anonKey} in js/config.js.
   Column names follow supabase/schema.sql exactly. */
(function () {
  const CFG = window.PIECE_CFG || {};
  const URL = String(CFG.url || '').replace(/\/+$/, '');
  const KEY = CFG.anonKey || CFG.anon || '';
  const SKEY = 'piece_session';
  const configured = !!(URL && KEY);

  function imgUrl(u) {
    if (!u) return '';
    if (/^(https?:|data:|\/\/)/i.test(u)) return u;
    return (CFG.assetsBase || '../') + String(u).replace(/^\/+/, '');
  }

  const PRODUCT_SELECT = 'id,slug,name_en,name_ar,price,compare_at_price,stock_mode,stock_qty,category_id,status,media:product_media(url,kind,sort)';

  /* ---------- session ---------- */
  function session() { try { return JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { return null; } }
  function setSession(s) {
    try { if (s && s.access_token) localStorage.setItem(SKEY, JSON.stringify(s)); else localStorage.removeItem(SKEY); } catch (e) {}
    window.dispatchEvent(new CustomEvent('piece:auth', { detail: { user: s ? s.user : null } }));
  }
  function accessToken() { const s = session(); return s && s.access_token ? s.access_token : KEY; }
  function isSignedIn() { const s = session(); return !!(s && s.access_token); }
  function currentUser() { const s = session(); return s ? s.user : null; }

  async function refresh() {
    const s = session();
    if (!s || !s.refresh_token) return null;
    const r = await fetch(URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    });
    if (!r.ok) { setSession(null); return null; }
    const j = await r.json(); setSession(j); return j;
  }

  /* ---------- request ---------- */
  async function req(path, opts) {
    opts = opts || {};
    if (!configured) throw new Error('not_configured');
    const build = (tok) => {
      const h = Object.assign({ apikey: KEY, Authorization: 'Bearer ' + tok }, opts.headers || {});
      if (opts.body !== undefined) h['Content-Type'] = 'application/json';
      if (opts.prefer) h['Prefer'] = opts.prefer;
      return h;
    };
    const full = /^\/(auth|rest)\/v1\//.test(path) ? URL + path : URL + '/rest/v1' + path;
    let r = await fetch(full, {
      method: opts.method || 'GET', headers: build(opts.token || accessToken()),
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
    });
    if (r.status === 401 && isSignedIn() && !opts.token) {
      const fresh = await refresh();
      if (fresh) r = await fetch(full, {
        method: opts.method || 'GET', headers: build(fresh.access_token),
        body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
      });
    }
    const text = await r.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!r.ok) {
      const msg = (data && (data.message || data.error_description || data.hint || data.details || data.error)) || ('HTTP ' + r.status);
      const err = new Error(msg); err.status = r.status; err.data = data; throw err;
    }
    return data;
  }
  const q = encodeURIComponent;

  /* ---------- auth ---------- */
  async function signUp(email, password, fullName, phone) {
    const r = await fetch(URL + '/auth/v1/signup', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, data: { full_name: fullName || '', phone: phone || '' } })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.msg || j.message || j.error_description || 'signup_failed');
    if (j.access_token) setSession(j);
    return j;
  }
  async function signIn(email, password) {
    const r = await fetch(URL + '/auth/v1/token?grant_type=password', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error_description || j.msg || j.message || 'signin_failed');
    setSession(j); return j;
  }
  async function signOut() {
    const s = session(); setSession(null);
    if (s && s.access_token) {
      try { await fetch(URL + '/auth/v1/logout', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token } }); } catch (e) {}
    }
  }
  /* password recovery: Supabase emails a link that comes back with a recovery
     session in the URL hash. No paid service, no extra provider. */
  async function resetPassword(email) {
    const r = await fetch(URL + '/auth/v1/recover', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.msg || j.message || j.error_description || 'reset_failed');
    return true;
  }
  async function setPassword(pw) {
    const s = session();
    if (!s || !s.access_token) throw new Error('not_signed_in');
    const r = await fetch(URL + '/auth/v1/user', {
      method: 'PUT', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.msg || j.message || j.error_description || 'update_failed');
    return j;
  }
  function adoptRecoveryHash() {
    const raw = String(location.hash || '').replace(/^#/, '');
    if (!raw) return false;
    const o = {};
    raw.split('&').forEach(kv => { const i = kv.indexOf('='); if (i > 0) o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); });
    if (!o.access_token) return false;
    setSession({ access_token: o.access_token, refresh_token: o.refresh_token || '', expires_in: Number(o.expires_in || 3600), token_type: o.token_type || 'bearer', user: null });
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    return o.type === 'recovery';
  }
  async function verify() {
    if (!isSignedIn()) return null;
    try { const u = await req('/auth/v1/user'); const s = session(); if (s) { s.user = u; setSession(s); } return u; }
    catch (e) { return null; }
  }
  async function profile() {
    if (!isSignedIn()) return null;
    try { const rows = await req('/profiles?select=id,full_name,phone,role&id=eq.' + q(currentUser().id) + '&limit=1'); return rows && rows[0] || null; }
    catch (e) { return null; }
  }

  /* ---------- catalogue ---------- */
  function firstImage(p) {
    const m = (p.media || []).filter(x => x.kind !== 'video').sort((a, b) => (a.sort || 0) - (b.sort || 0));
    return m.length ? m[0].url : '';
  }
  async function products(ids) {
    let path = '/products?select=' + PRODUCT_SELECT + '&status=eq.published';
    if (ids && ids.length) path += '&id=in.(' + ids.map(q).join(',') + ')';
    const rows = await req(path);
    return (rows || []).map(p => Object.assign(p, { img: imgUrl(firstImage(p)), name: p.name_en, name_ar: p.name_ar }));
  }
  async function product(id) {
    const rows = await req('/products?select=' + PRODUCT_SELECT + '&id=eq.' + q(id) + '&limit=1');
    const p = rows && rows[0]; if (!p) return null;
    return Object.assign(p, { img: imgUrl(firstImage(p)) });
  }
  async function settings() {
    try {
      const rows = await req('/site_settings?select=key,value');
      const out = {};
      (rows || []).forEach(r => { out[r.key] = r.value; });
      return out;
    } catch (e) { return {}; }
  }
  function settingNum(settings, key) {
    const v = settings[key];
    if (v == null) return null;
    const n = Number(typeof v === 'object' ? (v.amount != null ? v.amount : v.value) : v);
    return isFinite(n) ? n : null;
  }
  async function shippingZones() {
    try { return await req('/shipping_zones?select=*&is_active=eq.true&order=sort_order'); }
    catch (e) { return []; }
  }
  async function validateCoupon(code, subtotal) {
    if (!code) return null;
    const rows = await req('/rpc/validate_coupon', { method: 'POST', body: { p_code: code, p_subtotal: subtotal } });
    return Array.isArray(rows) ? (rows[0] || null) : (rows || null);
  }

  /* ---------- addresses (schema: line1, line2, city, governorate, phone, label) ---------- */
  async function addresses() { return req('/addresses?select=*&order=created_at.desc'); }
  async function addAddress(a) {
    const row = Object.assign({ profile_id: currentUser().id }, a);
    return req('/addresses', { method: 'POST', body: [row], prefer: 'return=representation' });
  }
  async function updateAddress(id, patch) {
    return req('/addresses?id=eq.' + q(id), { method: 'PATCH', body: patch, prefer: 'return=representation' });
  }
  async function deleteAddress(id) { return req('/addresses?id=eq.' + q(id), { method: 'DELETE' }); }

  /* ---------- orders ---------- */
  async function placeOrder(payload) {
    const rows = await req('/rpc/place_order', { method: 'POST', body: payload });
    return Array.isArray(rows) ? rows[0] : rows;
  }
  async function myOrders() {
    return req('/orders?select=*,items:order_items(*)&order=created_at.desc');
  }
  async function order(id) {
    const rows = await req('/orders?select=*,items:order_items(*)&id=eq.' + q(id) + '&limit=1');
    return rows && rows[0] ? rows[0] : null;
  }
  async function orderByNumber(no) {
    const rows = await req('/orders?select=*,items:order_items(*)&order_number=eq.' + q(no) + '&limit=1');
    return rows && rows[0] ? rows[0] : null;
  }
  async function cancelOrder(id) { return req('/rpc/cancel_order', { method: 'POST', body: { p_order_id: id } }); }

  window.PieceDB = {
    configured, req, imgUrl,
    session, setSession, isSignedIn, currentUser, refresh, verify, profile,
    signUp, signIn, signOut, resetPassword, setPassword, adoptRecoveryHash,
    products, product, settings, settingNum, validateCoupon, firstImage, shippingZones,
    addresses, addAddress, updateAddress, deleteAddress,
    placeOrder, myOrders, order, orderByNumber, cancelOrder
  };
})();
