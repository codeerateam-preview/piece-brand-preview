import { select, countRows } from '../api.js?v=22';
import { h, t, money, num, dateStr, dataTable, badge, statusLabel, STATUS_TONE, payLabel, PAY_TONE, pageHead, LANG } from '../ui.js?v=22';

export async function render(el, params, ctx) {
  const [published, draft, orders, pending, subs] = await Promise.all([
    countRows('products', { status: 'published' }),
    countRows('products', { status: 'draft' }),
    select('orders', { order: 'created_at', asc: false, limit: 8, count: true }),
    countRows('orders', { status: 'pending' }),
    countRows('newsletter_subscribers'),
  ]);

  const { data: allOrders } = await select('orders', { select: 'total,status,payment_status,created_at' });
  const paid = allOrders.filter((o) => o.payment_status === 'paid' && o.status !== 'cancelled');
  const revenue = paid.reduce((s, o) => s + Number(o.total || 0), 0);
  const openValue = allOrders.filter((o) => !['delivered', 'cancelled'].includes(o.status))
    .reduce((s, o) => s + Number(o.total || 0), 0);

  const { data: low } = await select('products', {
    select: 'id,slug,name_en,name_ar,stock_qty,low_stock_at,stock_mode,status',
    eq: { stock_mode: 'stock' }, order: 'stock_qty', asc: true, limit: 50,
  });
  const lowStock = low.filter((p) => p.stock_qty !== null && p.stock_qty <= (p.low_stock_at ?? 2));

  const stat = (k, v, d) => h('div', { class: 'stat' },
    h('div', { class: 'k' }, k), h('div', { class: 'v' }, v), d ? h('div', { class: 'd' }, d) : null);

  el.append(
    pageHead(t('نظرة عامة', 'Overview'), t('كل اللي بيحصل في المتجر دلوقتي', 'What is happening in the store right now')),
    h('div', { class: 'grid grid-4' },
      stat(t('أوردرات مستنية', 'Orders pending'), num(pending), t(`إجمالي ${num(orders.count)} أوردر`, `${num(orders.count)} orders total`)),
      stat(t('فلوس اتحصّلت', 'Collected sales'), money(revenue), t(`${num(paid.length)} أوردر مدفوع`, `${num(paid.length)} paid orders`)),
      stat(t('أوردرات لسه مفتوحة', 'Open order value'), money(openValue), t('لسه ما اتسلمتش', 'Not delivered yet')),
      stat(t('منتجات منشورة', 'Published products'), num(published), t(`${num(draft)} مسودة · ${num(subs)} مشترك`, `${num(draft)} drafts · ${num(subs)} subscribers`)),
    ),
    h('div', { class: 'split', style: { marginTop: '18px' } },
      h('div', { class: 'card' },
        h('div', { class: 'card-h' }, h('h3', null, t('آخر الأوردرات', 'Latest orders')),
          h('a', { class: 'btn btn-ghost btn-sm', href: '#/orders' }, t('الكل', 'All'))),
        dataTable({
          rows: orders.data,
          onRowClick: (r) => { location.hash = `#/orders/${r.id}`; },
          columns: [
            { label: t('الأوردر', 'Order'), render: (r) => h('div', null, h('div', { class: 'cell-main nw' }, r.order_number), h('div', { class: 'cell-sub' }, r.customer_name)) },
            { label: t('الإجمالي', 'Total'), num: true, render: (r) => money(r.total) },
            { label: t('الحالة', 'Status'), render: (r) => badge(statusLabel(r.status), STATUS_TONE[r.status]) },
            { label: t('الدفع', 'Payment'), render: (r) => badge(payLabel(r.payment_status), PAY_TONE[r.payment_status]) },
            { label: t('التاريخ', 'Date'), render: (r) => h('span', { class: 'cell-sub' }, dateStr(r.created_at)) },
          ],
          emptyText: t('مفيش أوردرات لسه', 'No orders yet'),
        })),
      h('div', { class: 'card' },
        h('div', { class: 'card-h' }, h('h3', null, t('مخزون قرب يخلص', 'Low stock')),
          h('a', { class: 'btn btn-ghost btn-sm', href: '#/inventory' }, t('المخزون', 'Inventory'))),
        lowStock.length
          ? h('div', null, ...lowStock.slice(0, 8).map((p) => h('div', { class: 'order-line' },
              h('span', null, LANG === 'ar' ? p.name_ar : p.name_en),
              badge(t(`باقي ${num(p.stock_qty)}`, `${num(p.stock_qty)} left`), p.stock_qty <= 0 ? 'red' : 'amber'))))
          : h('p', { class: 'muted' }, t('كله تمام، مفيش حاجة خلصت.', 'All good, nothing is running out.')),
        h('div', { class: 'hr' }),
        h('div', { class: 'card-h' }, h('h3', null, t('اختصارات', 'Shortcuts'))),
        h('div', { class: 'pill-row' },
          h('a', { class: 'btn btn-outline btn-sm', href: '#/products/new' }, t('+ منتج جديد', '+ New product')),
          h('a', { class: 'btn btn-outline btn-sm', href: '#/homepage' }, t('تعديل الرئيسية', 'Edit homepage')),
          h('a', { class: 'btn btn-outline btn-sm', href: '#/settings' }, t('إعدادات الشحن', 'Shipping settings')),
        ),
      )),
  );
}
