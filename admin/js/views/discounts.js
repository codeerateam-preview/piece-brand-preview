import { select, insert, update, remove } from '../api.js?v=19';
import { h, t, LANG, money, num, dataTable, badge, pageHead, form, modal, confirmDialog, toast, errText, clear, dateStr } from '../ui.js?v=19';

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('الكوبونات', 'Discount codes'), t('كودات خصم بنسبة أو مبلغ ثابت، بحد أدنى وحدود استخدام', 'Percent or fixed-amount codes with a minimum and usage limits'),
    [h('button', { class: 'btn btn-primary', onClick: () => edit(null) }, t('+ كوبون', '+ New code'))]), box);

  async function draw() {
    const { data } = await select('discounts', { order: 'created_at', asc: false });
    const now = Date.now();
    clear(box).append(dataTable({
      rows: data,
      columns: [
        { label: t('الكود', 'Code'), render: (d) => h('div', null, h('div', { class: 'cell-main', style: { fontFamily: 'monospace' } }, d.code)) },
        { label: t('الخصم', 'Discount'), render: (d) => d.kind === 'percent' ? `${num(d.value)}%` : money(d.value) },
        { label: t('أقل مبلغ', 'Min subtotal'), num: true, render: (d) => (Number(d.min_subtotal) ? money(d.min_subtotal) : '—') },
        { label: t('الاستخدام', 'Used'), num: true, render: (d) => `${num(d.used_count)}${d.usage_limit ? ' / ' + num(d.usage_limit) : ''}` },
        { label: t('الصلاحية', 'Window'), render: (d) => {
            const from = d.starts_at ? dateStr(d.starts_at) : '—';
            const to = d.ends_at ? dateStr(d.ends_at) : '—';
            const expired = d.ends_at && new Date(d.ends_at).getTime() < now;
            const future = d.starts_at && new Date(d.starts_at).getTime() > now;
            return h('span', { class: 'cell-sub' }, `${from} → ${to}`, expired ? h('div', null, badge(t('منتهي', 'expired'), 'red')) : future ? h('div', null, badge(t('لسه', 'scheduled'), 'amber')) : null);
          } },
        { label: t('مفعّل', 'Active'), render: (d) => badge(d.is_active ? t('نعم', 'yes') : t('لا', 'no'), d.is_active ? 'green' : 'gray') },
        { label: '', render: (d) => h('div', { style: { display: 'flex', gap: '4px' } },
            h('button', { class: 'btn btn-ghost btn-icon', onClick: () => edit(d) }, '✎'),
            h('button', { class: 'btn btn-ghost btn-icon', onClick: async () => {
              if (!(await confirmDialog(t('تحذف الكوبون؟', 'Delete this code?'), { danger: true }))) return;
              try { await remove('discounts', d.id); toast(t('اتحذف', 'Deleted')); draw(); } catch (e) { toast(errText(e), 'bad'); }
            } }, '🗑')) },
      ],
      emptyText: t('مفيش كوبونات', 'No discount codes yet'),
    }));
  }

  function edit(d) {
    const f = form([
      { key: 'code', label: t('الكود', 'Code'), full: true, hint: t('حروف كبيرة بدون مسافات', 'uppercase, no spaces') },
      { key: 'kind', label: t('النوع', 'Type'), type: 'select', options: [{ value: 'percent', label: t('نسبة %', 'Percent') }, { value: 'fixed', label: t('مبلغ ثابت', 'Fixed amount') }] },
      { key: 'value', label: t('القيمة', 'Value'), type: 'number', min: 0 },
      { key: 'min_subtotal', label: t('أقل مبلغ للأوردر', 'Minimum subtotal'), type: 'number', min: 0 },
      { key: 'usage_limit', label: t('حد الاستخدام', 'Usage limit'), type: 'number', min: 0, hint: t('فاضي = بلا حد', 'empty = unlimited') },
      { key: 'starts_at', label: t('يبدأ', 'Starts'), type: 'date' },
      { key: 'ends_at', label: t('ينتهي', 'Ends'), type: 'date' },
      { key: 'is_active', label: t('مفعّل', 'Active'), type: 'checkbox', full: true },
    ], d || { kind: 'percent', is_active: true, min_subtotal: 0 });
    modal({
      title: d ? t('تعديل كوبون', 'Edit code') : t('كوبون جديد', 'New code'), body: f.node,
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          v.code = (v.code || '').trim().toUpperCase().replace(/\s+/g, '');
          if (!v.code) throw new Error(t('الكود مطلوب', 'Code is required'));
          if (v.starts_at) v.starts_at = new Date(v.starts_at + 'T00:00:00').toISOString();
          if (v.ends_at) v.ends_at = new Date(v.ends_at + 'T23:59:59').toISOString();
          if (d) await update('discounts', d.id, v); else await insert('discounts', v);
          toast(t('اتحفظ', 'Saved')); draw();
        } },
      ],
    });
  }

  await draw();
}
