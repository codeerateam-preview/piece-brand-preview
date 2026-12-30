import { select, selectOne, update, sb } from '../api.js?v=27';
import {
  h, t, LANG, money, num, dataTable, badge, pageHead, pager, toast, errText, clear, dateStr,
  STATUS_TONE, PAY_TONE, statusLabel, payLabel, form, modal, mediaUrl, comboBox, searchField, icon,
} from '../ui.js?v=27';

const STATUSES = ['pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];
const PAYS = ['unpaid', 'pending_review', 'paid', 'refunded'];
const PAY_METHOD = {
  vodafone_cash: ['فودافون كاش', 'Vodafone Cash'], instapay: ['إنستاباي', 'InstaPay'],
  we_pay: ['WE Pay', 'WE Pay'], orange_cash: ['أورنج كاش', 'Orange Cash'], cash_on_delivery: ['دفع عند الاستلام', 'Cash on delivery'],
};

export async function render(el, params, ctx) {
  if (params[0]) return detail(el, params[0], ctx);
  return list(el, ctx);
}

/* ------------------------------------------------------------------ list */
async function list(el, ctx) {
  const state = { page: 0, status: '', search: '', pageSize: 25 };
  const box = h('div');
  el.append(pageHead(t('الأوردرات', 'Orders'), t('كل أوردر، حالته، ودفعه', 'Every order, its fulfilment and payment state')), box);

  const countChip = h('span', { class: 'count' });
  const toolbar = h('div', { class: 'toolbar' },
    searchField({ placeholder: t('رقم الأوردر أو اسم العميل أو التليفون…', 'Order number, customer or phone…'),
      onInput: (e) => { state.search = e.target.value; state.page = 0; draw(); } }),
    comboBox({
      value: state.status, width: '170px', title: t('الحالة', 'Status'),
      options: [{ value: '', label: t('كل الحالات', 'All statuses') },
        ...STATUSES.map((s) => ({ value: s, label: statusLabel(s) }))],
      onChange: (v) => { state.status = v; state.page = 0; draw(); },
    }),
    countChip,
  );

  async function draw() {
    clear(box).append(toolbar, h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '78%' } })));
    const { data, count } = await select('orders', {
      order: 'created_at', asc: false, limit: state.pageSize, offset: state.page * state.pageSize,
      eq: { status: state.status }, search: state.search, searchCols: ['order_number', 'customer_name', 'phone'], count: true,
    });
    clear(box).append(toolbar, dataTable({
      rows: data,
      onRowClick: (r) => { location.hash = `#/orders/${r.id}`; },
      emptyTitle: t('مفيش أوردرات', 'No orders yet'),
      emptyText: t('أول أوردر هيظهر هنا مع تفاصيله وحالته.', 'The first order will appear here with its details and status.'),
      emptyIcon: 'orders',
      columns: [
        { label: t('الأوردر', 'Order'), ident: true, render: (r) => h('div', { class: 'ident' },
            h('div', null,
              h('div', { class: 't nw' }, r.order_number),
              h('div', { class: 's' }, dateStr(r.created_at)))) },
        { label: t('العميل', 'Customer'), render: (r) => h('div', null,
            h('div', { class: 'cell-main' }, r.customer_name),
            h('div', { class: 'cell-sub tnum' }, r.phone)) },
        { label: t('المدينة', 'City'), render: (r) => h('span', { class: 'cell-sub' }, `${r.city} · ${r.governorate}`) },
        { label: t('الإجمالي', 'Total'), num: true, render: (r) => money(r.total, r.currency) },
        { label: t('الدفع', 'Payment'), render: (r) => badge(payLabel(r.payment_status), PAY_TONE[r.payment_status]) },
        { label: t('الحالة', 'Status'), render: (r) => badge(statusLabel(r.status), STATUS_TONE[r.status]) },
        { label: '', actions: true, render: (r) => h('div', { class: 'row-actions' },
            h('button', { class: 'icon-btn', title: t('افتح', 'Open'),
              onClick: (e) => { e.stopPropagation(); location.hash = `#/orders/${r.id}`; } }, icon('chevronStart', 'ico'))) },
      ],
    }), pager({ page: state.page, pageSize: state.pageSize, count: count || 0, onPage: (p) => { state.page = p; draw(); } }));
    countChip.textContent = t(`${num(count || 0)} أوردر`, `${num(count || 0)} orders`);
  }
  await draw();
}

/* ---------------------------------------------------------------- detail */
async function detail(el, id, ctx) {
  const o = await selectOne('orders', id);
  if (!o) { el.append(h('div', { class: 'empty' }, t('الأوردر مش موجود', 'Order not found'))); return; }
  const { data: items } = await select('order_items', { eq: { order_id: o.id } });
  let profile = null;
  if (o.profile_id) {
    const { data } = await sb.from('profiles').select('id,full_name,phone,created_at').eq('id', o.profile_id).maybeSingle();
    profile = data;
  }

  const statusSel = comboBox({
    value: o.status, width: '170px', title: t('حالة الأوردر', 'Order status'),
    options: STATUSES.map((s) => ({ value: s, label: statusLabel(s) })),
  });
  const paySel = comboBox({
    value: o.payment_status, width: '170px', title: t('حالة الدفع', 'Payment status'),
    options: PAYS.map((s) => ({ value: s, label: payLabel(s) })),
  });
  const note = h('textarea', { rows: 3, placeholder: t('ملاحظة داخلية مش بتظهر للعميل', 'Internal note, never shown to the customer') });
  note.value = o.admin_note || '';
  const refInput = h('input', { type: 'text', placeholder: t('رقم عملية المحفظة / إنستاباي', 'Wallet / InstaPay transaction ref') });
  refInput.value = o.payment_reference || '';

  const saveBtn = h('button', { class: 'btn btn-primary' }, t('احفظ التغييرات', 'Save changes'));
  saveBtn.addEventListener('click', async () => {
    saveBtn.disabled = true;
    try {
      await update('orders', o.id, {
        status: statusSel.value, payment_status: paySel.value,
        admin_note: note.value || null, payment_reference: refInput.value || null,
        updated_at: new Date().toISOString(),
      });
      toast(t('اتحفظ', 'Saved'));
      o.status = statusSel.value; o.payment_status = paySel.value;
      paintHeader();
    } catch (e) { toast(errText(e), 'bad'); } finally { saveBtn.disabled = false; }
  });

  const header = h('div', { class: 'card-h', style: { marginBottom: '18px' } });
  function paintHeader() {
    clear(header).append(
      h('div', null,
        h('a', { class: 'btn btn-ghost btn-sm', href: '#/orders' }, t('→ كل الأوردرات', '→ All orders')),
        h('h3', { style: { fontSize: '20px', marginTop: '8px' } }, o.order_number),
        h('div', { class: 'muted', style: { fontSize: '12.5px' } }, dateStr(o.created_at))),
      h('div', { style: { display: 'flex', gap: '8px' } },
        badge(statusLabel(o.status), STATUS_TONE[o.status]),
        badge(payLabel(o.payment_status), PAY_TONE[o.payment_status])),
    );
  }
  paintHeader();

  const line = (label, value) => h('div', { class: 'order-line' }, h('span', { class: 'muted' }, label), h('span', null, value));

  el.append(header,
    h('div', { class: 'split' },
      h('div', null,
        h('div', { class: 'card' },
          h('div', { class: 'card-h' }, h('h3', null, t('القطع', 'Items'))),
          dataTable({
            rows: items,
            columns: [
              { label: '', render: (i) => i.image_url ? h('img', { class: 'thumb', src: mediaUrl(i.image_url), alt: '' }) : h('div', { class: 'thumb' }) },
              { label: t('القطعة', 'Item'), render: (i) => h('div', null, h('div', { class: 'cell-main' }, LANG === 'ar' ? i.name_ar : i.name_en)) },
              { label: t('السعر', 'Unit'), num: true, render: (i) => money(i.unit_price, o.currency) },
              { label: t('الكمية', 'Qty'), num: true, render: (i) => num(i.qty) },
              { label: t('الإجمالي', 'Line'), num: true, render: (i) => money(i.line_total, o.currency) },
            ],
            emptyText: t('مفيش بنود', 'No items'),
          }),
          h('div', { style: { marginTop: '16px', maxWidth: '360px', marginInlineStart: 'auto' } },
            line(t('المجموع', 'Subtotal'), money(o.subtotal, o.currency)),
            o.discount_total ? line(`${t('خصم', 'Discount')} ${o.discount_code ? '(' + o.discount_code + ')' : ''}`, '− ' + money(o.discount_total, o.currency)) : null,
            line(t('الشحن', 'Shipping'), money(o.shipping_fee, o.currency)),
            h('div', { class: 'order-line total' }, h('span', null, t('الإجمالي', 'Total')), h('span', null, money(o.total, o.currency))),
          )),
        h('div', { class: 'card', style: { marginTop: '16px' } },
          h('div', { class: 'card-h' }, h('h3', null, t('العميل والشحن', 'Customer and delivery'))),
          h('dl', { class: 'kv' },
            h('dt', null, t('الاسم', 'Name')), h('dd', null, o.customer_name),
            h('dt', null, t('التليفون', 'Phone')), h('dd', null, h('a', { href: `tel:${o.phone}` }, o.phone)),
            o.email ? h('dt', null, t('الإيميل', 'Email')) : null, o.email ? h('dd', null, o.email) : null,
            h('dt', null, t('العنوان', 'Address')), h('dd', null, [o.address_line1, o.address_line2, o.city, o.governorate].filter(Boolean).join(', ')),
            h('dt', null, t('طريقة الدفع', 'Payment method')), h('dd', null, PAY_METHOD[o.payment_method] ? t(PAY_METHOD[o.payment_method][0], PAY_METHOD[o.payment_method][1]) : '—'),
            o.notes ? h('dt', null, t('ملاحظة العميل', 'Customer note')) : null, o.notes ? h('dd', null, o.notes) : null,
            profile ? h('dt', null, t('حساب العميل', 'Account')) : null,
            profile ? h('dd', null, `${profile.full_name || '—'} · ${profile.phone || '—'}`) : null,
          ))),
      h('div', null,
        h('div', { class: 'card' },
          h('div', { class: 'card-h' }, h('h3', null, t('تحديث الأوردر', 'Update order'))),
          h('div', { style: { display: 'grid', gap: '12px' } },
            h('label', { class: 'field' }, h('span', null, t('حالة الأوردر', 'Fulfilment status')), statusSel),
            h('label', { class: 'field' }, h('span', null, t('حالة الدفع', 'Payment status')), paySel),
            h('label', { class: 'field' }, h('span', null, t('رقم العملية', 'Transaction ref')), refInput),
            h('label', { class: 'field' }, h('span', null, t('ملاحظة داخلية', 'Internal note')), note),
            saveBtn),
          h('p', { class: 'muted', style: { fontSize: '12px', marginBottom: '0' } },
            t('حالة الدفع بتتغير بإيدك بعد ما تتأكد من التحويل. مفيش تأكيد تلقائي.', 'Payment status is set by hand after you verify the transfer. Nothing is confirmed automatically.'))),
      )),
  );
}
