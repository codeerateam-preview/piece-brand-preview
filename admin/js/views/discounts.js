import { select, insert, update, remove } from '../api.js?v=36';
import {
  h, t, LANG, money, num, dataTable, badge, pageHead, form, modal, confirmDialog, toast,
  errText, clear, dateStr, searchField, icon, emptyState,
} from '../ui.js?v=36';

export async function render(el, params, ctx) {
  const state = { q: '' };
  const countChip = h('span', { class: 'count' });
  const box = h('div');

  el.append(pageHead(
    t('الكوبونات', 'Discount codes'),
    t('كودات خصم بنسبة أو مبلغ ثابت، بحد أدنى وحدود استخدام', 'Percent or fixed-amount codes with a minimum and usage limits'),
    [h('button', { class: 'btn btn-primary', onClick: () => edit(null) }, icon('plus', 'ico'), t('كوبون جديد', 'New code'))]),
    h('div', { class: 'toolbar' },
      searchField({
        placeholder: t('ابحث بالكود…', 'Search a code…'),
        onInput: (e) => { state.q = e.target.value.trim().toUpperCase(); paint(); },
      }),
      countChip),
    box);

  let rows = [];

  async function draw() {
    clear(box).append(h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '70%' } })));
    const { data } = await select('discounts', { order: 'created_at', asc: false });
    rows = data;
    paint();
  }

  function paint() {
    const now = Date.now();
    const shown = rows.filter((d) => !state.q || String(d.code).toUpperCase().includes(state.q));
    countChip.textContent = t(`${num(shown.length)} كوبون`, `${num(shown.length)} codes`);

    clear(box).append(rows.length ? dataTable({
      rows: shown,
      emptyTitle: t('مفيش كود بالاسم ده', 'No code matches that'),
      emptyText: t('جرّبي جزء من الكود.', 'Try part of the code.'),
      emptyIcon: 'discounts',
      columns: [
        { label: t('الكود', 'Code'), ident: true, render: (d) => h('div', { class: 'ident' },
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't', style: { fontFamily: 'var(--mono)', letterSpacing: '.04em' } }, d.code),
              h('div', { class: 's' }, d.kind === 'percent' ? t('نسبة مئوية', 'percent') : t('مبلغ ثابت', 'fixed amount')))) },
        { label: t('الخصم', 'Discount'), num: true, render: (d) => h('strong', null,
            d.kind === 'percent' ? `${num(d.value)}%` : money(d.value)) },
        { label: t('أقل مبلغ', 'Min subtotal'), num: true, render: (d) => h('span', { class: 'cell-sub' },
            Number(d.min_subtotal) ? money(d.min_subtotal) : '—') },
        { label: t('الاستخدام', 'Used'), num: true, render: (d) => h('span', { class: 'tnum' },
            `${num(d.used_count)}${d.usage_limit ? ' / ' + num(d.usage_limit) : ''}`) },
        { label: t('الصلاحية', 'Window'), render: (d) => {
            const expired = d.ends_at && new Date(d.ends_at).getTime() < now;
            const future = d.starts_at && new Date(d.starts_at).getTime() > now;
            return h('div', null,
              h('div', { class: 'cell-sub' }, `${d.starts_at ? dateStr(d.starts_at) : '—'} ← ${d.ends_at ? dateStr(d.ends_at) : '—'}`),
              expired ? badge(t('منتهي', 'expired'), 'red') : future ? badge(t('لسه ما بدأش', 'scheduled'), 'amber') : null);
          } },
        { label: t('مفعّل', 'Active'), render: (d) => badge(d.is_active ? t('مفعّل', 'active') : t('متوقف', 'off'),
            d.is_active ? 'green' : 'gray') },
        { label: '', actions: true, render: (d) => h('div', { class: 'row-actions' },
            h('button', { class: 'icon-btn', title: t('تعديل', 'Edit'), onClick: (e) => { e.stopPropagation(); edit(d); } },
              icon('pencil', 'ico')),
            h('button', { class: 'icon-btn', title: t('امسح', 'Delete'), onClick: async (e) => {
              e.stopPropagation();
              if (!(await confirmDialog(t(`تحذف كود ${d.code}؟`, `Delete code ${d.code}?`), { danger: true, label: t('امسح', 'Delete') }))) return;
              try { await remove('discounts', d.id); toast(t('اتحذف', 'Deleted')); draw(); } catch (err) { toast(errText(err), 'bad'); }
            } }, icon('trash', 'ico'))) },
      ],
    }) : emptyState({
      iconName: 'discounts',
      title: t('مفيش كوبونات لسه', 'No discount codes yet'),
      text: t('أول كود تعمليه هيظهر هنا مع استخدامه وصلاحيته.', 'Your first code shows up here with its usage and window.'),
      action: h('button', { class: 'btn btn-primary', onClick: () => edit(null) }, icon('plus', 'ico'), t('كوبون جديد', 'New code')),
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
          toast(t('اتحفظ', 'Saved'));
          draw();
        } },
      ],
    });
  }

  await draw();
}
