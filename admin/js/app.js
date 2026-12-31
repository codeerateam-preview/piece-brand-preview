import { session, myProfile, signIn, signOut, cfg } from './api.js?v=48';
import { h, t, setLang, LANG, toast, errText, clear } from './ui.js?v=48';
import { icon } from './icons.js?v=48';

/* The sidebar mirrors the two jobs of a store admin: what you sell, and what
   you publish. Overview sits alone above both, because it is the one screen
   you open to decide what to do next. */
const NAV = [
  { group: null, items: [
    { id: 'dashboard', icon: 'dashboard', ar: 'نظرة عامة', en: 'Overview' },
  ]},
  { group: ['البيع', 'Selling'], items: [
    { id: 'orders', icon: 'orders', ar: 'الأوردرات', en: 'Orders' },
    { id: 'products', icon: 'products', ar: 'المنتجات', en: 'Products' },
    { id: 'inventory', icon: 'inventory', ar: 'المخزون', en: 'Inventory' },
    { id: 'customers', icon: 'customers', ar: 'العملاء', en: 'Customers' },
    { id: 'discounts', icon: 'discounts', ar: 'الكوبونات', en: 'Discounts' },
  ]},
  { group: ['المتجر', 'Store'], items: [
    { id: 'categories', icon: 'categories', ar: 'الأقسام', en: 'Categories' },
    { id: 'attributes', icon: 'attributes', ar: 'الخصائص', en: 'Attributes' },
    { id: 'homepage', icon: 'homepage', ar: 'الصفحة الرئيسية', en: 'Homepage' },
    { id: 'pages', icon: 'pages', ar: 'الصفحات', en: 'Pages' },
  ]},
  { group: ['الإعدادات', 'Settings'], items: [
    { id: 'settings', icon: 'settings', ar: 'إعدادات الموقع', en: 'Site settings' },
    { id: 'subscribers', icon: 'mail', ar: 'المشتركون', en: 'Subscribers' },
  ]},
];

const TITLES = {
  dashboard: ['نظرة عامة', 'Overview'], products: ['المنتجات', 'Products'], categories: ['الأقسام', 'Categories'],
  attributes: ['الخصائص', 'Attributes'], inventory: ['المخزون', 'Inventory'], orders: ['الأوردرات', 'Orders'],
  customers: ['العملاء', 'Customers'], discounts: ['الكوبونات', 'Discounts'], homepage: ['الصفحة الرئيسية', 'Homepage', ['الرئيسية', 'Home']],
  pages: ['الصفحات', 'Pages'], settings: ['إعدادات الموقع', 'Site settings', ['الإعدادات', 'Settings']], subscribers: ['المشتركون', 'Subscribers'],
};
/* the four screens worth a permanent slot on a phone */
const TABS = ['dashboard', 'orders', 'products', 'customers'];

const V = '48';   // bump together with the ?v in index.html so a reload always gets fresh code
let PROFILE = null;

/* ------------------------------------------------------------------ auth */
const authEl = document.getElementById('auth');
const appEl = document.getElementById('app');

function paintAuthCopy() {
  document.getElementById('auth-title').textContent = t('لوحة الإدارة', 'Admin dashboard');
  document.getElementById('auth-sub').textContent = t('دخول للمسؤولين بس', 'Staff sign-in only');
  document.getElementById('lbl-email').textContent = t('البريد الإلكتروني', 'Email');
  document.getElementById('lbl-pass').textContent = t('كلمة المرور', 'Password');
  document.getElementById('auth-submit').textContent = t('دخول', 'Sign in');
  document.getElementById('to-site').textContent = t('← العودة للمتجر', '← Back to store');
  const al = document.getElementById('auth-lang');
  if (al) al.textContent = LANG === 'ar' ? 'English' : 'العربية';
}

/* Supabase auth errors arrive in English; she never needs to see them raw */
function authMessage(e) {
  const raw = errText(e);
  if (/invalid/i.test(raw)) return t('البريد أو كلمة المرور مش مظبوطين', 'Wrong email or password');
  if (/email not confirmed/i.test(raw)) return t('الإيميل لسه ما اتأكدش. لازم يتأكد الأول.', 'This email is not confirmed yet.');
  if (/rate limit|too many/i.test(raw)) return t('محاولات كتير. استني شوية وجرّبي تاني.', 'Too many attempts. Wait a moment and try again.');
  if (/network|fetch/i.test(raw)) return t('النت قطع. جرّبي تاني.', 'Connection problem. Try again.');
  return t('مش عارفين ندخّلك دلوقتي. جرّبي تاني.', 'We could not sign you in. Try again.');
}

function authError(msg) {
  const e = document.getElementById('auth-err');
  e.hidden = false;
  e.textContent = msg;
}

document.getElementById('auth-form').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const btn = document.getElementById('auth-submit');
  const fd = new FormData(ev.target);
  document.getElementById('auth-err').hidden = true;
  btn.disabled = true;
  btn.textContent = t('بدخل…', 'Signing in…');
  try {
    await signIn(fd.get('email').trim(), fd.get('password'));
    await boot();
  } catch (e) {
    authError(authMessage(e));
  } finally {
    btn.disabled = false;
    btn.textContent = t('دخول', 'Sign in');
  }
});

document.getElementById('auth-lang').addEventListener('click', () => {
  setLang(LANG === 'ar' ? 'en' : 'ar');
  paintAuthCopy();
});

document.getElementById('logout').addEventListener('click', async () => { await signOut(); location.reload(); });

/* ------------------------------------------------------------------ boot */
async function boot() {
  /* a stored session can be stale or unreadable (expired refresh token, a
     half-written storage entry). Never leave the page blank: drop it and ask
     for a fresh sign-in. */
  let s = null;
  try {
    s = await session();
  } catch (e) {
    try { await signOut(); } catch (_) { /* storage already gone */ }
    s = null;
  }
  if (!s) { showAuth(); return; }
  let profile = null;
  try { profile = await myProfile(); } catch (e) { showAuth(); authError(errText(e)); return; }
  if (!profile || profile.role !== 'admin') {
    await signOut();
    showAuth();
    authError(t('الحساب ده مش حساب إدارة. تواصل مع المسؤول.', 'This account is not an admin account.'));
    return;
  }
  PROFILE = profile;
  authEl.hidden = true;
  appEl.hidden = false;
  document.getElementById('tabbar').hidden = false;
  paintChrome();
  window.addEventListener('hashchange', route);
  route();
}

function showAuth() { appEl.hidden = true; authEl.hidden = false; paintAuthCopy(); }

function initials(name, email) {
  const src = (name || email || 'P').trim();
  const parts = src.split(/[\s@._-]+/).filter(Boolean);
  return ((parts[0] || 'P')[0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

/* the phone drawer: one place opens and closes it, so the page behind stays
   locked while it is open and the scrim and the More cell always agree with it. */
function openDrawer() {
  document.getElementById('side').classList.add('open');
  document.getElementById('scrim').classList.add('show');
  document.documentElement.classList.add('drawer-open');
}
function closeDrawer() {
  document.getElementById('side').classList.remove('open');
  document.getElementById('scrim').classList.remove('show');
  document.documentElement.classList.remove('drawer-open');
}

function paintChrome() {
  document.getElementById('view-site').replaceChildren(icon('external', 'ico'));
  document.getElementById('view-site').title = t('افتح المتجر', 'Open the store');
  document.getElementById('lang-toggle').textContent = LANG === 'ar' ? 'EN' : 'ع';
  document.getElementById('logout-label').textContent = t('خروج', 'Sign out');

  /* sidebar */
  const nav = document.getElementById('nav');
  clear(nav);
  for (const g of NAV) {
    if (g.group) nav.append(h('div', { class: 'nav-sep' }, t(g.group[0], g.group[1])));
    for (const it of g.items) {
      nav.append(h('a', { href: `#/${it.id}`, dataset: { id: it.id } },
        icon(it.icon, 'ico'), h('span', null, t(it.ar, it.en))));
    }
  }

  /* who */
  const who = document.getElementById('who');
  clear(who).append(
    h('span', { class: 'avatar' }, initials(PROFILE?.full_name, PROFILE?.email)),
    h('span', { class: 'who-t' },
      h('b', null, PROFILE?.full_name || t('مسؤول', 'Admin')),
      h('span', null, PROFILE?.email || '')));

  /* phone tab bar */
  const tb = document.getElementById('tabbar');
  clear(tb);
  for (const id of TABS) {
    const tt = TITLES[id];
    tb.append(h('a', { href: `#/${id}`, dataset: { id } }, icon(NAV.flatMap((g) => g.items).find((i) => i.id === id).icon, 'ico'), h('span', null, t(tt[0], tt[1]))));
  }
  tb.append(h('button', { type: 'button', onClick: openDrawer },
    icon('menu', 'ico'), h('span', null, t('المزيد', 'More'))));

  markActive();
}

function markActive() {
  const id = currentRoute().id;
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.id === id));
  document.querySelectorAll('#tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.id === id));
  const moreBtn = document.querySelector('#tabbar button');
  if (moreBtn) moreBtn.classList.toggle('on', !TABS.includes(id));
  const tt = TITLES[id] || TITLES.dashboard;
  const narrow = window.innerWidth <= 430 && tt[2];
  const label = narrow ? t(tt[2][0], tt[2][1]) : t(tt[0], tt[1]);
  document.getElementById('page-title').textContent = label;
  document.title = `PIECE — ${t(tt[0], tt[1])}`;
  clear(document.getElementById('crumbs')).append(
    h('span', { class: 'crumb-root' }, t('المتجر', 'Store')),
    h('span', { class: 'crumb-sep' }, icon('chevronStart', 'ico')),
    h('b', null, label));
}

function currentRoute() {
  const raw = (location.hash || '#/dashboard').replace(/^#\/?/, '');
  const [id, ...rest] = raw.split('/');
  return { id: id || 'dashboard', params: rest };
}

/* ------------------------------------------------------------------ router */
async function route() {
  const { id, params } = currentRoute();
  const known = NAV.flatMap((g) => g.items.map((i) => i.id));
  const viewEl = document.getElementById('view');
  markActive();
  closeDrawer();
  if (!known.includes(id)) { viewEl.replaceChildren(h('div', { class: 'empty' }, t('الصفحة مش موجودة', 'Page not found'))); return; }
  viewEl.replaceChildren(h('div', { class: 'loading' },
    h('div', { class: 'sk', style: { width: '34%' } }),
    h('div', { class: 'sk', style: { width: '68%' } }),
    h('div', { class: 'sk', style: { width: '52%' } })));
  try {
    const mod = await import(`./views/${id}.js?v=${V}`);
    clear(viewEl);
    await mod.render(viewEl, params, { profile: PROFILE, go: (p) => { location.hash = p; } });
  } catch (e) {
    console.error(e);
    clear(viewEl).append(h('div', { class: 'card' },
      h('h3', null, t('في حاجة غلط', 'Something went wrong')),
      h('p', { class: 'muted' }, errText(e))));
  }
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  setLang(LANG === 'ar' ? 'en' : 'ar');
  if (!PROFILE) { paintAuthCopy(); return; }   // signed out: never build the app shell
  paintChrome();
  route();
});

/* Every table gets a data-label on each cell, taken from its header row, so the
   phone layout can stack rows as labelled cards without sideways scrolling. */
function labelTables(root = document) {
  root.querySelectorAll('table').forEach((table) => {
    const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    if (!heads.length) return;
    table.querySelectorAll('tbody tr').forEach((tr) => {
      [...tr.children].forEach((cell, i) => {
        if (cell.tagName !== 'TD') return;
        if (!cell.dataset.label && heads[i]) cell.dataset.label = heads[i];
      });
    });
  });
}
labelTables();
new MutationObserver(() => labelTables()).observe(document.body, { childList: true, subtree: true });
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('side').classList.contains('open') ? closeDrawer() : openDrawer();
});
document.getElementById('side-close').addEventListener('click', closeDrawer);
document.getElementById('scrim').addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
window.addEventListener('resize', () => { if (window.innerWidth > 860) closeDrawer(); });

paintAuthCopy();
boot().catch((e) => {
  showAuth();
  authError(t('الصفحة ما اتحمّلتش كاملة. حدّثي الصفحة (Ctrl+R).', 'The page did not finish loading. Reload it (Ctrl+R).'));
  console.error(e);
});
