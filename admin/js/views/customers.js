import { select, update, sb } from '../api.js?v=31';
import { h, t, LANG, num, money, dataTable, badge, pageHead, toast, errText, clear, dateStr, confirmDialog } from '../ui.js?v=31';

export async function render(el, params, ctx) {
  const box = h('div');
  const search = h('input', { type: 'search', class: 'grow', placeholder: t('ابحث بالاسم أو التليفون…', 'Search name or phone…') });
  el.append(pageHead(t('العملاء', 'Customers'), t('الحسابات المسجلة وأوردراتها', 'Registered accounts and their orders')),
    h('div', { class: 'toolbar' }, search), box);

  async function draw() {
    clear(box).append(h('div', { class: 'loading' }, '…'));
    const q = search.value.trim().toLowerCase();
    const { data: profiles } = await select('profiles', { order: 'created_at', asc: false, limit: 300 });
    const { data: orders } = await select('orders', { select: 'id,profile_id,total,status,created_at' });
    const rows = profiles.filter((p) => !q || `${p.full_name || ''} ${p.phone || ''}`.toLowerCase().includes(q))
      .map((p) => {
        const mine = orders.filter((o) => o.profile_id === p.id);
        return { ...p, orderCount: mine.length, spent: mine.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total || 0), 0),
          last: mine.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0]?.created_at };
      });
    clear(box).append(dataTable({
      rows,
      columns: [
        { label: t('العميل', 'Customer'), render: (p) => h('div', null, h('div', { class: 'cell-main' }, p.full_name || '—'), h('div', { class: 'cell-sub' }, p.phone || p.id.slice(0, 8))) },
        { label: t('الدور', 'Role'), render: (p) => badge(p.role === 'admin' ? t('مسؤول', 'admin') : t('عميل', 'customer'), p.role === 'admin' ? 'blue' : 'gray') },
        { label: t('أوردرات', 'Orders'), num: true, render: (p) => num(p.orderCount) },
        { label: t('إجمالي الشراء', 'Spent'), num: true, render: (p) => money(p.spent) },
        { label: t('آخر أوردر', 'Last order'), render: (p) => h('span', { class: 'cell-sub' }, p.last ? dateStr(p.last) : '—') },
        { label: t('مسجل من', 'Joined'), render: (p) => h('span', { class: 'cell-sub' }, dateStr(p.created_at)) },
        { label: '', render: (p) => h('button', {
            class: 'btn btn-ghost btn-sm',
            onClick: async () => {
              const toAdmin = p.role !== 'admin';
              if (!(await confirmDialog(toAdmin
                ? t(`تدّي ${p.full_name || 'العميل'} صلاحية إدارة كاملة؟`, `Give ${p.full_name || 'this customer'} full admin access?`)
                : t(`تشيل صلاحية الإدارة من ${p.full_name || 'العميل'}؟`, `Remove admin access from ${p.full_name || 'this customer'}?`), { danger: !toAdmin }))) return;
              try { await update('profiles', p.id, { role: toAdmin ? 'admin' : 'customer' }); toast(t('اتحدث', 'Updated')); draw(); }
              catch (e) { toast(errText(e), 'bad'); }
            },
          }, p.role === 'admin' ? t('شيل الإدارة', 'Make customer') : t('ادّيه إدارة', 'Make admin')) },
      ],
      emptyText: t('مفيش عملاء لسه', 'No customers yet'),
    }));
  }
  search.addEventListener('input', draw);
  await draw();
}
