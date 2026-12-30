import { select, update, insert } from '../api.js?v=24';
import { h, t, LANG, num, dataTable, badge, pageHead, toast, errText, clear, dateStr, money } from '../ui.js?v=24';

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('المخزون', 'Inventory'), t('كمية كل منتج وآخر حركات المخزون', 'Stock per product and every stock movement')), box);

  const filter = h('div', { class: 'toolbar' },
    h('input', { type: 'search', class: 'grow', placeholder: t('ابحث عن منتج…', 'Search a product…'), onInput: (e) => { q = e.target.value.toLowerCase(); paint(); } }),
    h('span', { class: 'muted', style: { fontSize: '12.5px' } }, t('التعديل السريع بيكتب حركة مخزون مع السبب', 'Quick edit writes a stock movement with a reason')));
  let q = '';
  const prodBox = h('div');
  const moveBox = h('div', { style: { marginTop: '22px' } });
  el.append(filter, prodBox, moveBox);

  let products = [];
  let moves = [];
  const names = {};

  async function load() {
    const [{ data: ps }, { data: ms }] = await Promise.all([
      select('products', { select: 'id,name_en,name_ar,stock_qty,low_stock_at,stock_mode,price,status', order: 'name_en', asc: true, limit: 500 }),
      select('inventory_movements', { order: 'created_at', asc: false, limit: 40 }),
    ]);
    products = ps; moves = ms;
    ps.forEach((p) => { names[p.id] = LANG === 'ar' ? p.name_ar : p.name_en; });
  }

  function paint() {
    const rows = products.filter((p) => !q || (p.name_en + p.name_ar).toLowerCase().includes(q));
    clear(prodBox).append(dataTable({
      rows,
      columns: [
        { label: t('المنتج', 'Product'), render: (p) => h('div', null, h('div', { class: 'cell-main' }, LANG === 'ar' ? p.name_ar : p.name_en),
            h('div', { class: 'cell-sub' }, p.stock_mode === 'made_to_order' ? t('يصنع عند الطلب', 'made to order') : t('من المخزون', 'from stock'))) },
        { label: t('المتاح', 'Available'), num: true, render: (p) => p.stock_mode === 'made_to_order'
            ? badge('∞', 'blue')
            : badge(num(p.stock_qty ?? 0), (p.stock_qty ?? 0) <= (p.low_stock_at ?? 2) ? 'red' : 'gray') },
        { label: t('تعديل', 'Adjust'), render: (p) => {
            const input = h('input', { type: 'number', style: { width: '90px' }, placeholder: '±' });
            const reason = h('input', { type: 'text', style: { width: '130px' }, placeholder: t('السبب', 'reason') });
            const go = h('button', { class: 'btn btn-outline btn-sm' }, t('تطبيق', 'Apply'));
            go.addEventListener('click', async () => {
              const d = Number(input.value);
              if (!d) { toast(t('اكتب كمية', 'Enter a quantity'), 'bad'); return; }
              go.disabled = true;
              try {
                const next = (p.stock_qty ?? 0) + d;
                await update('products', p.id, { stock_qty: next, updated_at: new Date().toISOString() });
                await insert('inventory_movements', { product_id: p.id, delta: d, reason: reason.value || 'admin adjustment' });
                toast(t('اتحدث', 'Updated'));
                await load(); paint();
              } catch (e) { toast(errText(e), 'bad'); } finally { go.disabled = false; }
            });
            return h('div', { style: { display: 'flex', gap: '6px' } }, input, reason, go);
          } },
      ],
      emptyText: t('مفيش منتجات', 'No products'),
    }));

    clear(moveBox).append(
      h('div', { class: 'section-title' }, t('آخر الحركات', 'Latest movements')),
      dataTable({
        rows: moves,
        columns: [
          { label: t('التاريخ', 'When'), render: (m) => dateStr(m.created_at) },
          { label: t('المنتج', 'Product'), render: (m) => names[m.product_id] || '—' },
          { label: t('التغيير', 'Change'), num: true, render: (m) => h('strong', { style: { color: m.delta > 0 ? 'var(--ok)' : 'var(--bad)' } }, (m.delta > 0 ? '+' : '') + m.delta) },
          { label: t('السبب', 'Reason'), key: 'reason' },
        ],
        emptyText: t('مفيش حركات لسه', 'No movements yet'),
      }));
  }

  await load();
  paint();
}
