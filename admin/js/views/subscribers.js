import { select } from '../api.js?v=29';
import { h, t, num, dataTable, pageHead, dateStr, clear } from '../ui.js?v=29';

export async function render(el, params, ctx) {
  const box = h('div');
  const exportBtn = h('button', { class: 'btn btn-outline' }, t('تنزيل CSV', 'Download CSV'));
  el.append(pageHead(t('المشتركون', 'Subscribers'), t('الإيميلات اللي اشتركت من المتجر', 'Emails collected from the store newsletter')), box);

  const { data } = await select('newsletter_subscribers', { order: 'created_at', asc: false, limit: 1000 });
  exportBtn.addEventListener('click', () => {
    const csv = 'email,lang,joined\n' + data.map((s) => `${s.email},${s.lang || ''},${s.created_at}`).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = h('a', { href: url, download: 'piece-subscribers.csv' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  el.querySelector('.card-h')?.append(exportBtn);

  clear(box).append(dataTable({
    rows: data,
    columns: [
      { label: t('الإيميل', 'Email'), render: (s) => h('span', { dir: 'ltr', class: 'cell-main' }, s.email) },
      { label: t('اللغة', 'Language'), render: (s) => s.lang || '—' },
      { label: t('الاشتراك', 'Joined'), render: (s) => h('span', { class: 'cell-sub' }, dateStr(s.created_at)) },
    ],
    emptyText: t('مفيش مشتركين لسه', 'No subscribers yet'),
  }));
}
