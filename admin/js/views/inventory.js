import { select, update, insert } from '../api.js?v=44';
import {
  h, t, LANG, num, dataTable, badge, pageHead, toast, errText, clear, dateStr,
  searchField, icon, modal, form,
} from '../ui.js?v=44';

export async function render(el, params, ctx) {
  const state = { q: '' };
  const countChip = h('span', { class: 'count' });
  const prodBox = h('div');
  const moveBox = h('div', { style: { marginTop: 'var(--s6)' } });

  el.append(pageHead(
    t('المخزون', 'Inventory'),
    t('الكمية المتاحة من كل قطعة، وكل حركة دخلت أو خرجت', 'How much of each piece is left, and every movement in or out')),
    h('div', { class: 'toolbar' },
      searchField({
        placeholder: t('ابحث عن منتج…', 'Search a product…'),
        onInput: (e) => { state.q = e.target.value.toLowerCase(); paint(); },
      }),
      countChip),
    prodBox,
    moveBox);

  let products = [];
  let moves = [];
  const names = {};

  async function load() {
    const [{ data: ps }, { data: ms }] = await Promise.all([
      select('products', {
        select: 'id,name_en,name_ar,stock_qty,low_stock_at,stock_mode,price,status',
        order: 'name_en', asc: true, limit: 500,
      }),
      select('inventory_movements', { order: 'created_at', asc: false, limit: 40 }),
    ]);
    products = ps;
    moves = ms;
    ps.forEach((p) => { names[p.id] = LANG === 'ar' ? p.name_ar : p.name_en; });
  }

  /* one product, one adjustment: a small dialog keeps the table quiet and
     works the same on a phone */
  function adjust(p) {
    const f = form([
      { key: 'delta', label: t('التغيير', 'Change'), type: 'number',
        hint: t('مثال: 5 للزيادة، -2 للنقص', 'e.g. 5 to add, -2 to take away'), full: true },
      { key: 'reason', label: t('السبب', 'Reason'), type: 'text',
        hint: t('تصنيع جديد / جرد / تالف', 'restock / count / damage'), full: true },
    ], { delta: '', reason: '' });
    modal({
      title: t(`تعديل مخزون: ${LANG === 'ar' ? p.name_ar : p.name_en}`, `Adjust stock: ${p.name_en}`),
      body: h('div', null,
        h('p', { class: 'muted', style: { marginBottom: 'var(--s4)' } },
          t(`المتاح دلوقتي ${num(p.stock_qty ?? 0)}.`, `Currently ${num(p.stock_qty ?? 0)} available.`)),
        f.node),
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('طبّق', 'Apply'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          const d = Number(v.delta);
          if (!d) throw new Error(t('اكتب كمية', 'Enter a quantity'));
          const next = (p.stock_qty ?? 0) + d;
          await update('products', p.id, { stock_qty: next, updated_at: new Date().toISOString() });
          await insert('inventory_movements', { product_id: p.id, delta: d, reason: v.reason || 'admin adjustment' });
          toast(t(`المخزون بقى ${num(next)}`, `Stock is now ${num(next)}`));
          await load(); paint();
        } },
      ],
    });
  }

  function paint() {
    const rows = products.filter((p) => !state.q || (p.name_en + ' ' + p.name_ar).toLowerCase().includes(state.q));
    /* a product with no tracked number is not "low" — it is simply untracked */
    const tracked = (p) => p.stock_mode !== 'made_to_order' && p.stock_qty !== null && p.stock_qty !== undefined;
    const lowCount = rows.filter((p) => tracked(p) && p.stock_qty <= (p.low_stock_at ?? 2)).length;
    const anyTracked = rows.some(tracked);
    countChip.textContent = lowCount
      ? t(`${num(rows.length)} منتج · ${num(lowCount)} قرب يخلص`, `${num(rows.length)} products · ${num(lowCount)} running low`)
      : t(`${num(rows.length)} منتج`, `${num(rows.length)} products`);

    clear(prodBox).append(dataTable({
      rows,
      emptyTitle: t('مفيش منتج بالاسم ده', 'No product matches that'),
      emptyText: t('جرّبي جزء من الاسم.', 'Try part of the name.'),
      emptyIcon: 'inventory',
      columns: [
        { label: t('المنتج', 'Product'), ident: true, render: (p) => h('div', { class: 'ident' },
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't' }, LANG === 'ar' ? p.name_ar : p.name_en),
              h('div', { class: 's' }, p.stock_mode === 'made_to_order'
                ? t('يصنع عند الطلب', 'made to order')
                : t('من المخزون', 'from stock')))) },
        { label: t('المتاح', 'Available'), num: true, render: (p) => {
            if (p.stock_mode === 'made_to_order') return badge(t('عند الطلب', 'on order'), 'blue');
            if (p.stock_qty === null || p.stock_qty === undefined) return badge(t('غير متتبع', 'not tracked'), 'gray');
            return badge(num(p.stock_qty), p.stock_qty <= (p.low_stock_at ?? 2) ? 'red' : 'gray');
          } },
        { label: t('تنبيه عند', 'Low at'), num: true, render: (p) => h('span', { class: 'cell-sub' }, num(p.low_stock_at ?? 2)) },
        { label: '', actions: true, render: (p) => h('div', { class: 'row-actions' },
            h('button', {
              class: 'icon-btn', title: t('تعديل المخزون', 'Adjust stock'),
              onClick: (e) => { e.stopPropagation(); adjust(p); },
            }, icon('pencil', 'ico'))) },
      ],
    }));

    /* 22 rows of the same grey badge is not an answer — say the one thing that matters */
    if (rows.length && !anyTracked) {
      prodBox.insertBefore(h('div', { class: 'note' },
        icon('inventory', 'ico'),
        h('span', null, t('المخزون مش متتبَّع لأي قطعة لسه. اضغط ✏️ على أي منتج وسجّل الكمية، والتنبيه هيشتغل لوحده بعد كده.',
          'Stock is not tracked for any piece yet. Use ✏️ on a product to record its quantity and the low-stock alert starts working.'))),
      prodBox.firstChild);
    }

    clear(moveBox).append(
      h('div', { class: 'section-title' }, t('آخر الحركات', 'Latest movements')),
      dataTable({
        rows: moves,
        emptyTitle: t('مفيش حركات لسه', 'No movements yet'),
        emptyText: t('أول تعديل مخزون هيتسجل هنا بسببه.', 'The first stock adjustment is recorded here with its reason.'),
        emptyIcon: 'clock',
        columns: [
          { label: t('التاريخ', 'When'), render: (m) => h('span', { class: 'cell-sub' }, dateStr(m.created_at)) },
          { label: t('المنتج', 'Product'), render: (m) => names[m.product_id] || '—' },
          { label: t('التغيير', 'Change'), num: true, render: (m) => h('strong', {
              style: { color: m.delta > 0 ? 'var(--ok)' : 'var(--bad)' } },
              (m.delta > 0 ? '+' : '') + num(m.delta)) },
          { label: t('السبب', 'Reason'), render: (m) => h('span', { class: 'cell-sub' }, m.reason || '—') },
        ],
      }));
  }

  await load();
  paint();
}
