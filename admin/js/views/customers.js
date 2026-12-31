import { select, update } from '../api.js?v=46';
import {
  h, t, LANG, num, money, dataTable, badge, pageHead, toast, errText, clear, dateStr,
  confirmDialog, searchField, icon,
} from '../ui.js?v=46';

export async function render(el, params, ctx) {
  const box = h('div');
  const state = { q: '' };
  const countChip = h('span', { class: 'count' });

  el.append(pageHead(
    t('العملاء', 'Customers'),
    t('كل حساب مسجّل، وأوردراته وإجمالي شرائه', 'Every registered account, its orders and what it has spent')),
    h('div', { class: 'toolbar' },
      searchField({
        placeholder: t('ابحث بالاسم أو التليفون…', 'Search name or phone…'),
        onInput: (e) => { state.q = e.target.value; draw(); },
      }),
      countChip),
    box);

  async function draw() {
    clear(box).append(h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '76%' } })));

    const [{ data: profiles }, { data: orders }] = await Promise.all([
      select('profiles', { order: 'created_at', asc: false, limit: 300 }),
      select('orders', { select: 'id,profile_id,total,status,created_at' }),
    ]);

    const q = state.q.trim().toLowerCase();
    const rows = profiles
      .filter((p) => !q || `${p.full_name || ''} ${p.phone || ''}`.toLowerCase().includes(q))
      .map((p) => {
        const mine = orders.filter((o) => o.profile_id === p.id);
        return {
          ...p,
          orderCount: mine.length,
          spent: mine.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total || 0), 0),
          last: mine.slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0]?.created_at,
        };
      });

    countChip.textContent = t(`${num(rows.length)} عميل`, `${num(rows.length)} customers`);

    clear(box).append(dataTable({
      rows,
      emptyTitle: q ? t('مفيش عميل بالاسم ده', 'No customer matches that') : t('مفيش عملاء لسه', 'No customers yet'),
      emptyText: q
        ? t('جرّبي جزء من الاسم أو رقم التليفون.', 'Try part of the name or the phone number.')
        : t('أول ما حد يعمل حساب، هيتسجل هنا.', 'As soon as someone signs up, they land here.'),
      emptyIcon: 'customers',
      columns: [
        { label: t('العميل', 'Customer'), ident: true, render: (p) => h('div', { class: 'ident' },
            h('div', { class: 'avatar' }, p.full_name ? initials(p.full_name) : '؟'),
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't' }, p.full_name || t('عميل بدون اسم', 'Unnamed customer')),
              p.phone ? h('div', { class: 's tnum' }, p.phone) : null)) },
        { label: t('الدور', 'Role'), render: (p) => badge(
            p.role === 'admin' ? t('مسؤول', 'admin') : t('عميل', 'customer'),
            p.role === 'admin' ? 'blue' : 'gray') },
        { label: t('أوردرات', 'Orders'), num: true, render: (p) => num(p.orderCount) },
        { label: t('إجمالي الشراء', 'Spent'), num: true, render: (p) => money(p.spent) },
        { label: t('آخر أوردر', 'Last order'), render: (p) => h('span', { class: 'cell-sub' }, p.last ? dateStr(p.last) : '—') },
        { label: t('مسجل من', 'Joined'), render: (p) => h('span', { class: 'cell-sub' }, dateStr(p.created_at)) },
        { label: '', actions: true, render: (p) => h('div', { class: 'row-actions' },
            h('button', {
              class: 'icon-btn',
              title: p.role === 'admin' ? t('شيل صلاحية الإدارة', 'Remove admin access') : t('ادّي صلاحية إدارة', 'Give admin access'),
              onClick: async (e) => {
                e.stopPropagation();
                const toAdmin = p.role !== 'admin';
                const ok = await confirmDialog(
                  toAdmin
                    ? t(`تدّي ${p.full_name || 'العميل'} صلاحية إدارة كاملة؟`, `Give ${p.full_name || 'this customer'} full admin access?`)
                    : t(`تشيل صلاحية الإدارة من ${p.full_name || 'العميل'}؟`, `Remove admin access from ${p.full_name || 'this customer'}?`),
                  { danger: !toAdmin, label: toAdmin ? t('ادّي الإدارة', 'Give admin') : t('شيل الإدارة', 'Remove') });
                if (!ok) return;
                try { await update('profiles', p.id, { role: toAdmin ? 'admin' : 'customer' }); toast(t('اتحدث', 'Updated')); draw(); }
                catch (err) { toast(errText(err), 'bad'); }
              },
            }, icon(p.role === 'admin' ? 'close' : 'check', 'ico'))) },
      ],
    }));
  }

  await draw();
}

function initials(name) {
  const parts = String(name).trim().split(/[\s@._-]+/).filter(Boolean);
  return ((parts[0] || '؟')[0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}
