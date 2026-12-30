import { select, countRows } from '../api.js?v=27';
import {
  h, t, money, num, dateStr, dataTable, badge, statusLabel, STATUS_TONE, payLabel, PAY_TONE,
  pageHead, statCard, LANG, icon, emptyState,
} from '../ui.js?v=27';

export async function render(el, params, ctx) {
  const [published, draft, orders, pending, subs] = await Promise.all([
    countRows('products', { status: 'published' }),
    countRows('products', { status: 'draft' }),
    select('orders', { order: 'created_at', asc: false, limit: 6, count: true }),
    countRows('orders', { status: 'pending' }),
    countRows('newsletter_subscribers'),
  ]);

  const { data: allOrders } = await select('orders', { select: 'total,status,payment_status,created_at' });
  const paid = allOrders.filter((o) => o.payment_status === 'paid' && o.status !== 'cancelled');
  const revenue = paid.reduce((s, o) => s + Number(o.total || 0), 0);
  const openOrders = allOrders.filter((o) => !['delivered', 'cancelled'].includes(o.status));
  const openValue = openOrders.reduce((s, o) => s + Number(o.total || 0), 0);

  const { data: low } = await select('products', {
    select: 'id,slug,name_en,name_ar,stock_qty,low_stock_at,stock_mode,status',
    eq: { stock_mode: 'stock' }, order: 'stock_qty', asc: true, limit: 50,
  });
  const lowStock = low.filter((p) => p.stock_qty !== null && p.stock_qty <= (p.low_stock_at ?? 2));

  const today = new Date().toLocaleDateString(LANG === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB',
    { weekday: 'long', day: 'numeric', month: 'long' });

  el.append(
    pageHead(t('نظرة عامة', 'Overview'),
      t('اللي محتاج قرارك النهاردة، والأرقام اللي بتتغيّر لوحدها.', 'What needs a decision today, and the numbers that move on their own.'),
      [h('a', { class: 'btn btn-primary', href: '#/products/new' }, icon('plus', 'ico'), t('منتج جديد', 'New product'))],
      today),

    h('div', { class: 'grid grid-4' },
      statCard({
        label: t('أوردرات مستنية', 'Orders to action'), value: num(pending), iconName: 'orders', lead: true,
        detail: t(`من إجمالي ${num(orders.count)} أوردر`, `of ${num(orders.count)} orders in total`), href: '#/orders',
      }),
      statCard({
        label: t('فلوس اتحصّلت', 'Collected'), value: money(revenue), iconName: 'money',
        detail: t(`${num(paid.length)} أوردر مدفوع`, `${num(paid.length)} paid orders`), href: '#/orders',
      }),
      statCard({
        label: t('قيمة أوردرات مفتوحة', 'Open order value'), value: money(openValue), iconName: 'clock',
        detail: t(`${num(openOrders.length)} أوردر لسه ما اتسلمش`, `${num(openOrders.length)} not delivered`), href: '#/orders',
      }),
      statCard({
        label: t('منتجات منشورة', 'Published pieces'), value: num(published), iconName: 'products',
        detail: t(`${num(draft)} مسودة · ${num(subs)} مشترك`, `${num(draft)} drafts · ${num(subs)} subscribers`), href: '#/products',
      })),

    h('div', { class: 'split', style: { marginTop: 'var(--s5)' } },
      h('div', { class: 'card flush' },
        h('div', { class: 'card-h' },
          h('div', null, h('h3', null, t('آخر الأوردرات', 'Latest orders')),
            h('div', { class: 'sub' }, t('كل أوردر جديد بيظهر هنا أول ما يتعمل', 'Every new order lands here first'))),
          h('a', { class: 'btn btn-outline btn-sm', href: '#/orders' }, t('كل الأوردرات', 'All orders'))),
        dataTable({
          rows: orders.data,
          onRowClick: (r) => { location.hash = `#/orders/${r.id}`; },
          emptyTitle: t('مفيش أوردرات لسه', 'No orders yet'),
          emptyText: t('أول ما حد يطلب، الأوردر هيبان هنا.', 'As soon as someone orders, it shows up here.'),
          emptyIcon: 'orders',
          columns: [
            { label: t('الأوردر', 'Order'), ident: true, render: (r) => h('div', { class: 'ident' },
                h('div', null,
                  h('div', { class: 't nw' }, r.order_number),
                  h('div', { class: 's' }, r.customer_name || '—'))) },
            { label: t('الإجمالي', 'Total'), num: true, render: (r) => h('span', null, money(r.total)) },
            { label: t('الحالة', 'Status'), render: (r) => badge(statusLabel(r.status), STATUS_TONE[r.status]) },
            { label: t('الدفع', 'Payment'), render: (r) => badge(payLabel(r.payment_status), PAY_TONE[r.payment_status]) },
            { label: t('التاريخ', 'Date'), render: (r) => h('span', { class: 'cell-sub' }, dateStr(r.created_at)) },
          ],
        })),

      h('div', { style: { display: 'grid', gap: 'var(--s5)' } },
        h('div', { class: 'card' },
          h('div', { class: 'card-h' },
            h('div', null, h('h3', null, t('محتاج انتباهك', 'Needs attention')),
              h('div', { class: 'sub' }, t('حاجات لو سبتها هتوقف بيع', 'Left alone, these stop a sale'))),
            lowStock.length ? badge(t(`${num(lowStock.length)}`, `${num(lowStock.length)}`), 'red') : null),
          lowStock.length
            ? h('div', null, ...lowStock.slice(0, 5).map((p) => h('a', { class: 'order-line', href: `#/products/${p.id}` },
                h('span', { style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
                  LANG === 'ar' ? p.name_ar : p.name_en),
                badge(p.stock_qty <= 0 ? t('خلص', 'Out') : t(`باقي ${num(p.stock_qty)}`, `${num(p.stock_qty)} left`),
                  p.stock_qty <= 0 ? 'red' : 'amber'))))
            : emptyState({ iconName: 'check', title: t('كله تمام', 'All clear'),
                text: t('مفيش حاجة قربت تخلص.', 'Nothing is running low.') })),
        h('div', { class: 'card' },
          h('div', { class: 'card-h' }, h('h3', null, t('اختصارات', 'Shortcuts'))),
          h('div', { class: 'pill-row' },
            h('a', { class: 'btn btn-outline btn-sm', href: '#/products/new' }, icon('plus', 'ico'), t('منتج جديد', 'New product')),
            h('a', { class: 'btn btn-outline btn-sm', href: '#/homepage' }, icon('homepage', 'ico'), t('تعديل الرئيسية', 'Edit homepage')),
            h('a', { class: 'btn btn-outline btn-sm', href: '#/settings' }, icon('settings', 'ico'), t('إعدادات الشحن', 'Shipping settings')))))));
}
