/* PIECE admin — DOM + i18n helpers. No framework, no build step. */
import { icon } from './icons.js?v=49';
export { icon };

const LANG_KEY = 'piece-admin-lang';
export let LANG = localStorage.getItem(LANG_KEY) || 'ar';
export const t = (ar, en) => (LANG === 'ar' ? ar : en);
export const isRTL = () => LANG === 'ar';

export function setLang(l) {
  LANG = l;
  localStorage.setItem(LANG_KEY, l);
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('lang-toggle').textContent = l === 'ar' ? 'EN' : 'ع';
}
setLang(LANG);

export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'dataset') Object.assign(el.dataset, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  for (const kid of kids.flat(9)) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

export const clear = (node) => { while (node.firstChild) node.removeChild(node.firstChild); return node; };

/* ---------------- toast ---------------- */
export function toast(msg, kind = 'ok') {
  const box = document.getElementById('toasts');
  const el = h('div', { class: `toast ${kind}` }, msg);
  box.append(el);
  setTimeout(() => el.remove(), kind === 'bad' ? 6000 : 3200);
}

export function errText(e) {
  if (!e) return t('مش واضح إيه الغلط', 'Unknown error');
  return e.message || e.error_description || e.details || String(e);
}

/* ---------------- modal ---------------- */
export function modal({ title, body, actions = [], wide = false }) {
  const root = document.getElementById('modal-root');
  const close = () => bg.remove();
  const foot = actions.length
    ? h('div', { class: 'modal-f' }, ...actions.map((a) => h('button', {
        class: `btn ${a.class || 'btn-outline'}`, type: 'button',
        onClick: async (ev) => {
          if (a.onClick) {
            ev.target.disabled = true;
            try { const keep = await a.onClick(close); if (!keep) close(); }
            catch (err) { toast(errText(err), 'bad'); }
            finally { ev.target.disabled = false; }
          } else close();
        },
      }, a.label)))
    : null;
  const box = h('div', { class: `modal ${wide ? 'wide' : ''}` },
    h('div', { class: 'modal-h' }, h('h3', null, title), h('button', { class: 'icon-btn', type: 'button', onClick: close }, '×')),
    h('div', { class: 'modal-b' }, body),
    foot);
  const bg = h('div', { class: 'modal-bg', onClick: (e) => { if (e.target === bg) close(); } }, box);
  root.append(bg);
  return { close, box };
}

export function confirmDialog(msg, { danger = false, label } = {}) {
  return new Promise((resolve) => {
    let answered = false;
    const m = modal({
      title: t('متأكد؟', 'Confirm'),
      body: h('p', { style: { margin: '0' } }, msg),
      actions: [
        { label: t('بلاش', 'Cancel'), class: 'btn-outline', onClick: (close) => { answered = true; resolve(false); close(); } },
        { label: label || t('أيوه', 'Yes'), class: danger ? 'btn-danger' : 'btn-primary',
          onClick: (close) => { answered = true; resolve(true); close(); } },
      ],
    });
    const orig = m.close;
    m.box.closest('.modal-bg').addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-bg') && !answered) resolve(false);
    });
  });
}


/* ---------------- combo box: searchable sheet, ordered, one choice ---------------- */
function openPicker({ title, options, value, onPick }) {
  let current = value;
  const many = options.length > 6;
  const search = many
    ? h('input', { type: 'search', class: 'picker-search', dir: LANG === 'ar' ? 'rtl' : 'ltr', placeholder: t('دوّر…', 'Search…') })
    : null;
  const list = h('div', { class: 'picker-list' });
  const paint = () => {
    const q = (search && search.value ? search.value : '').trim().toLowerCase();
    clear(list);
    const shown = options.filter((o) => !q || String(o.label).toLowerCase().includes(q));
    if (!shown.length) { list.append(h('div', { class: 'picker-empty' }, t('مفيش نتائج', 'No matches'))); return; }
    for (const o of shown) {
      const on = String(o.value) === String(current);
      list.append(h('button', {
        type: 'button', class: `picker-row${on ? ' on' : ''}`, 'aria-pressed': on ? 'true' : 'false',
        onClick: () => { current = o.value; paint(); },
      }, h('span', { class: 'picker-txt' }, o.label),
         h('span', { class: 'picker-tick', 'aria-hidden': 'true' }, on ? '\u2713' : '')));
    }
  };
  paint();
  if (search) search.addEventListener('input', paint);
  modal({
    title: title || t('اختار', 'Choose'),
    body: h('div', { class: 'picker' }, search, list),
    actions: [
      { label: t('بلاش', 'Cancel'), class: 'btn-outline' },
      { label: t('تأكيد', 'Confirm'), class: 'btn-primary', onClick: (close) => { onPick(current); close(); } },
    ],
  });
  if (search) setTimeout(() => search.focus(), 80);
}

export function comboBox({ id, name, options = [], value = '', disabled = false, placeholder, title, onChange, width }) {
  const hidden = h('input', { type: 'hidden', id, name });
  hidden.value = value === undefined || value === null ? '' : value;
  const label = h('span', { class: 'combo-label' });
  const chev = h('svg', { class: 'combo-chev', viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    h('path', { d: 'M6 9l6 6 6-6' }));
  const btn = h('button', { type: 'button', class: 'combo', disabled: disabled || undefined,
    style: width ? { width } : undefined }, label, chev);
  const sync = () => {
    const cur = options.find((o) => String(o.value) === String(hidden.value));
    label.textContent = cur ? cur.label : (placeholder || t('اختار…', 'Choose…'));
    label.classList.toggle('is-empty', !cur);
  };
  sync();
  btn.addEventListener('click', () => openPicker({
    title: title || placeholder || t('اختار', 'Choose'),
    options, value: hidden.value,
    onPick: (v) => { hidden.value = v; sync(); if (onChange) onChange(v); },
  }));
  const wrap = h('div', { class: 'combo-wrap' }, hidden, btn);
  Object.defineProperty(wrap, 'value', { get: () => hidden.value, set: (v) => { hidden.value = v; sync(); } });
  return wrap;
}

/* ---------------- form builder ---------------- */
export function form(fields, values = {}) {
  const inputs = {};
  const grid = h('div', { class: 'form-grid' });
  for (const f of fields) {
    if (f.type === 'section') { grid.append(h('div', { class: 'full section-title', style: { margin: '6px 0 0' } }, f.label)); continue; }
    const id = `f-${f.key}`;
    const v = values[f.key];
    let input;
    const common = { id, name: f.key, disabled: f.disabled || undefined };
    switch (f.type) {
      case 'textarea':
        input = h('textarea', { ...common, rows: f.rows || 4, placeholder: f.placeholder || '' });
        input.value = v ?? '';
        break;
      case 'json':
        input = h('textarea', { ...common, class: 'tall', spellcheck: 'false' });
        input.value = v === undefined || v === null ? '' : JSON.stringify(v, null, 2);
        break;
      case 'select':
        input = comboBox({
          id, name: f.key, options: f.options || [], value: v ?? '', disabled: f.disabled,
          placeholder: f.placeholder || t('اختار…', 'Choose…'), title: f.label,
        });
        break;
      case 'checkbox':
        input = h('input', { ...common, type: 'checkbox' });
        input.checked = !!v;
        break;
      case 'number':
        input = h('input', { ...common, type: 'number', step: f.step || 'any', min: f.min, placeholder: f.placeholder || '' });
        input.value = v ?? '';
        break;
      case 'date':
        input = h('input', { ...common, type: 'date' });
        input.value = v ? String(v).slice(0, 10) : '';
        break;
      case 'datetime': {
        input = h('input', { ...common, type: 'datetime-local' });
        if (v) {
          const d = new Date(v);
          const p2 = (n) => String(n).padStart(2, '0');
          input.value = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
        }
        break;
      }
      case 'file':
        input = h('input', { ...common, type: 'file', accept: f.accept || 'image/*', class: 'file-input' });
        break;
      default:
        input = h('input', { ...common, type: f.type || 'text', placeholder: f.placeholder || '' });
        input.value = v ?? '';
    }
    inputs[f.key] = input;
    const control = f.type === 'checkbox'
      ? h('label', { class: 'check', for: id }, input, h('span', null, f.checkLabel || f.label))
      : input;
    const wrap = f.type === 'checkbox'
      ? h('div', { class: `field ${f.full ? 'full' : ''}` }, control)
      : h('label', { class: `field ${f.full || f.type === 'textarea' || f.type === 'json' ? 'full' : ''}`, for: id },
          h('span', null, f.label, f.hint ? h('span', { class: 'hint' }, ' — ' + f.hint) : null),
          control);
    grid.append(wrap);
  }

  function read() {
    const out = {};
    for (const f of fields) {
      if (f.type === 'section' || f.disabled) continue;
      const el = inputs[f.key];
      if (f.type === 'checkbox') out[f.key] = el.checked;
      else if (f.type === 'number') out[f.key] = el.value === '' ? null : Number(el.value);
      else if (f.type === 'json') {
        const raw = el.value.trim();
        out[f.key] = raw === '' ? (f.default ?? {}) : JSON.parse(raw);
      } else if (f.type === 'date') out[f.key] = el.value || null;
      else if (f.type === 'datetime') out[f.key] = el.value || null;
      else if (f.type === 'file') continue;
      else out[f.key] = el.value === '' ? (f.nullable === false ? '' : null) : el.value;
    }
    return out;
  }
  return { node: grid, read, inputs };
}

/* ---------------- table ---------------- */
export function emptyState({ title, text, iconName = 'spark', action } = {}) {
  return h('div', { class: 'empty' },
    icon(iconName, 'ico'),
    title ? h('h4', null, title) : null,
    text ? h('p', null, text) : null,
    action || null);
}

export function dataTable({ columns, rows, onRowClick, emptyText, emptyTitle, emptyAction, emptyIcon }) {
  if (!rows.length) {
    return h('div', { class: 'table-wrap' }, emptyState({
      title: emptyTitle || t('مفيش حاجة لسه', 'Nothing here yet'),
      text: emptyTitle ? emptyText : null,
      iconName: emptyIcon || 'spark', action: emptyAction,
    }));
  }
  const thead = h('thead', null, h('tr', null, ...columns.map((c) => h('th', { class: c.num ? 'num' : '' }, c.label))));
  const tbody = h('tbody', null, ...rows.map((row) => h('tr', {
    class: onRowClick ? 'row-click' : '', onClick: onRowClick ? () => onRowClick(row) : undefined,
  }, ...columns.map((c) => h('td', {
    class: [c.num ? 'num' : '', c.ident ? 'cell-ident' : '', c.actions ? 'cell-actions' : ''].filter(Boolean).join(' '),
    dataset: { label: typeof c.label === 'string' ? c.label : '' },
  }, c.render ? c.render(row) : (row[c.key] ?? ''))))));
  return h('div', { class: 'table-wrap' }, h('table', null, thead, tbody));
}

export function pager({ page, pageSize, count, onPage }) {
  const from = count === 0 ? 0 : page * pageSize + 1;
  const to = Math.min(count, (page + 1) * pageSize);
  const pages = Math.max(1, Math.ceil(count / pageSize));
  return h('div', { class: 'pager' },
    h('span', null, t(`${from}–${to} من ${count}`, `${from}–${to} of ${count}`)),
    h('div', { class: 'pgs' },
      h('button', { class: 'btn btn-outline btn-sm', disabled: page === 0, onClick: () => onPage(page - 1) }, icon('chevronEnd', 'ico-sm'), t('السابق', 'Prev')),
      h('span', { class: 'tnum' }, `${page + 1} / ${pages}`),
      h('button', { class: 'btn btn-outline btn-sm', disabled: page + 1 >= pages, onClick: () => onPage(page + 1) }, t('التالي', 'Next'), icon('chevronStart', 'ico-sm'))));
}

/* ---------------- formatting ---------------- */
/* prices and quantities keep Latin digits in both languages: Arabic-Indic
   digits are hard to scan and the storefront prints Latin ones */
const NUM_LOCALE = () => (LANG === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US');
export function money(n, cur = 'EGP') {
  if (n === null || n === undefined || n === '') return '—';
  const v = Number(n);
  /* currency first, exactly like the storefront prints it (EGP 2,600) */
  return `${cur} ${v.toLocaleString(NUM_LOCALE(), { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}
export function num(n) { return n === null || n === undefined ? '—' : Number(n).toLocaleString(NUM_LOCALE()); }
export function dateStr(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  const loc = LANG === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
  const date = d.toLocaleDateString(loc, { year: 'numeric', month: 'short', day: 'numeric' });
  const time = d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
  /* non-breaking spaces keep the date and the am/pm marker on one line */
  return `${date} \u00b7 ${time}`.replace(/ /g, '\u00a0');
}
/* media stored relative to the site root ("assets/p1.jpg") must resolve from /admin/ */
export function mediaUrl(u) {
  if (!u) return '';
  if (/^(https?:|data:|blob:)/i.test(u)) return u;
  if (u.startsWith('/')) return '..' + u;
  return '../' + u;
}

/* a catalogue thumbnail that never shows an empty box: if the file is missing
   or blocked, it falls back to a neutral tile with the product icon */
export function thumb(url, cls = 'thumb') {
  if (!url) return h('div', { class: cls }, icon('products', 'ico'));
  const img = h('img', { class: cls, src: mediaUrl(url), alt: '', loading: 'lazy', decoding: 'async' });
  img.addEventListener('error', () => {
    const tile = h('div', { class: cls }, icon('products', 'ico'));
    img.replaceWith(tile);
  });
  return img;
}

export function plainText(v, max = 180) {
  if (!v) return '';
  const out = String(v)
    .replace(/\[\[[a-z_]+\]\]/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`~]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return max && out.length > max ? out.slice(0, max).trim() + '…' : out;
}

export function badge(text, tone = 'gray') { return h('span', { class: `badge ${tone}` }, text); }

export const STATUS_TONE = { pending: 'amber', confirmed: 'blue', packed: 'blue', shipped: 'blue', delivered: 'green', cancelled: 'red' };
export const PAY_TONE = { unpaid: 'amber', pending_review: 'blue', paid: 'green', refunded: 'gray' };
export const STATUS_AR = { pending: 'قيد الانتظار', confirmed: 'مؤكد', packed: 'متجهز', shipped: 'تم الشحن', delivered: 'تم التسليم', cancelled: 'ملغي' };
export const PAY_AR = { unpaid: 'غير مدفوع', pending_review: 'تحت المراجعة', paid: 'مدفوع', refunded: 'مسترد' };
export const statusLabel = (s) => (LANG === 'ar' ? (STATUS_AR[s] || s) : s);
export const payLabel = (s) => (LANG === 'ar' ? (PAY_AR[s] || s) : s);

export function pageHead(title, sub, actions = [], eyebrow) {
  return h('div', { class: 'page-head' },
    h('div', null,
      eyebrow ? h('div', { class: 'eyebrow' }, eyebrow) : null,
      h('h1', null, title),
      sub ? h('p', null, sub) : null),
    actions.length ? h('div', { class: 'actions' }, ...actions) : null);
}

/* one number, one meaning, and the line that explains it */
export function statCard({ label, value, detail, iconName, lead = false, href }) {
  const body = [
    h('div', { class: 'k' }, iconName ? icon(iconName, 'ico') : null, h('span', null, label)),
    h('div', { class: 'v' }, value),
    detail ? h('div', { class: 'd' }, detail) : null,
  ];
  return href
    ? h('a', { class: `stat${lead ? ' lead' : ''}`, href }, ...body)
    : h('div', { class: `stat${lead ? ' lead' : ''}` }, ...body);
}

export function loadingBox() {
  return h('div', { class: 'loading' },
    h('div', { class: 'sk', style: { width: '34%' } }),
    h('div', { class: 'sk', style: { width: '68%' } }),
    h('div', { class: 'sk', style: { width: '52%' } }));
}

/* small helper: a search field with the icon inside it */
export function searchField({ placeholder, onInput, value = '' }) {
  const input = h('input', { type: 'search', placeholder, value });
  if (onInput) input.addEventListener('input', onInput);
  return h('div', { class: 'search-wrap' }, icon('search', 'ico'), input);
}
