import { session, myProfile, signIn, signOut, cfg } from './api.js?v=24';
import { h, t, setLang, LANG, toast, errText, clear } from './ui.js?v=24';

const NAV = [
  { group: ['المتجر', 'Store'], items: [
    { id: 'dashboard', icon: '▦', ar: 'نظرة عامة', en: 'Overview' },
    { id: 'products', icon: '▤', ar: 'المنتجات', en: 'Products' },
    { id: 'categories', icon: '◈', ar: 'الأقسام', en: 'Categories' },
    { id: 'attributes', icon: '⚑', ar: 'الخصائص', en: 'Attributes' },
    { id: 'inventory', icon: '▣', ar: 'المخزون', en: 'Inventory' },
  ]},
  { group: ['البيع', 'Selling'], items: [
    { id: 'orders', icon: '❐', ar: 'الأوردرات', en: 'Orders' },
    { id: 'customers', icon: '☺', ar: 'العملاء', en: 'Customers' },
    { id: 'discounts', icon: '%', ar: 'الكوبونات', en: 'Discounts' },
  ]},
  { group: ['المحتوى والإعدادات', 'Content & settings'], items: [
    { id: 'homepage', icon: '⌂', ar: 'الصفحة الرئيسية', en: 'Homepage' },
    { id: 'pages', icon: '≡', ar: 'الصفحات', en: 'Pages' },
    { id: 'settings', icon: '⚙', ar: 'إعدادات الموقع', en: 'Site settings' },
    { id: 'subscribers', icon: '✉', ar: 'المشتركون', en: 'Subscribers' },
  ]},
];

const TITLES = {
  dashboard: ['نظرة عامة', 'Overview'], products: ['المنتجات', 'Products'], categories: ['الأقسام', 'Categories'],
  attributes: ['الخصائص', 'Attributes'], inventory: ['المخزون', 'Inventory'], orders: ['الأوردرات', 'Orders'],
  customers: ['العملاء', 'Customers'], discounts: ['الكوبونات', 'Discounts'], homepage: ['الصفحة الرئيسية', 'Homepage'],
  pages: ['الصفحات', 'Pages'], settings: ['إعدادات الموقع', 'Site settings'], subscribers: ['المشتركون', 'Subscribers'],
};

const V = '24';   // bump together with the ?v in index.html so a reload always gets fresh code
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
  const s = await session();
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
  document.getElementById('who').textContent = profile.full_name || s.user.email;
  document.getElementById('side-role').textContent = t('إدارة', 'admin');
  paintChrome();
  window.addEventListener('hashchange', route);
  route();
}

function showAuth() { appEl.hidden = true; authEl.hidden = false; paintAuthCopy(); }

function paintChrome() {
  document.getElementById('view-site').innerHTML =
    `<span>${t('المتجر', 'Store')}</span><svg class="ico-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
  document.getElementById('lang-toggle').textContent = LANG === 'ar' ? 'EN' : 'ع';
  const nav = document.getElementById('nav');
  clear(nav);
  for (const g of NAV) {
    nav.append(h('div', { class: 'nav-sep' }, t(g.group[0], g.group[1])));
    for (const it of g.items) {
      nav.append(h('a', { href: `#/${it.id}`, dataset: { id: it.id } },
        h('span', { style: { opacity: .8, width: '16px', textAlign: 'center' } }, it.icon),
        h('span', null, t(it.ar, it.en))));
    }
  }
  markActive();
}

function markActive() {
  const id = currentRoute().id;
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.id === id));
  const tt = TITLES[id] || TITLES.dashboard;
  document.getElementById('page-title').textContent = t(tt[0], tt[1]);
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
  document.getElementById('side').classList.remove('open');
  if (!known.includes(id)) { viewEl.replaceChildren(h('div', { class: 'empty' }, t('الصفحة مش موجودة', 'Page not found'))); return; }
  viewEl.replaceChildren(h('div', { class: 'loading' }, t('لحظة…', 'Loading…')));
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
document.getElementById('burger').addEventListener('click', () => document.getElementById('side').classList.toggle('open'));
document.getElementById('side-close').addEventListener('click', () => document.getElementById('side').classList.remove('open'));

paintAuthCopy();
boot();
