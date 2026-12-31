import { select } from '../api.js?v=45';
import { h, t, num, dataTable, pageHead, dateStr, clear, searchField, icon } from '../ui.js?v=45';

export async function render(el, params, ctx) {
  const state = { q: '' };
  const countChip = h('span', { class: 'count' });
  const box = h('div');
  let rows = [];

  const exportBtn = h('button', { class: 'btn btn-outline', onClick: () => {
    const shown = filter();
    const csv = 'email,lang,joined\n' + shown.map((s) => `${s.email},${s.lang || ''},${s.created_at}`).join('\n');
    const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
    const a = h('a', { href: url, download: 'piece-subscribers.csv' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } }, icon('mail', 'ico'), t('تنزيل CSV', 'Download CSV'));

  el.append(pageHead(
    t('المشتركون', 'Subscribers'),
    t('الإيميلات اللي اشتركت من المتجر', 'Emails collected from the store newsletter'),
    [exportBtn]),
    h('div', { class: 'toolbar' },
      searchField({
        placeholder: t('ابحث بالإيميل…', 'Search an email…'),
        onInput: (e) => { state.q = e.target.value.toLowerCase(); paint(); },
      }),
      countChip),
    box);

  function filter() {
    return state.q ? rows.filter((s) => String(s.email).toLowerCase().includes(state.q)) : rows;
  }

  function paint() {
    const shown = filter();
    countChip.textContent = t(`${num(shown.length)} مشترك`, `${num(shown.length)} subscribers`);
    exportBtn.disabled = shown.length === 0;
    clear(box).append(dataTable({
      rows: shown,
      emptyTitle: state.q ? t('مفيش إيميل بالاسم ده', 'No email matches that') : t('مفيش مشتركين لسه', 'No subscribers yet'),
      emptyText: state.q ? t('جرّبي جزء من الإيميل.', 'Try part of the email.')
        : t('أول ما حد يشترك من المتجر، إيميله هيظهر هنا.', 'As soon as someone subscribes on the store, their email lands here.'),
      emptyIcon: 'mail',
      columns: [
        { label: t('الإيميل', 'Email'), ident: true, render: (s) => h('div', { class: 'ident' },
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't', dir: 'ltr', style: { textAlign: 'start' } }, s.email))) },
        { label: t('اللغة', 'Language'), render: (s) => h('span', { class: 'cell-sub' }, s.lang === 'en' ? 'English' : s.lang === 'ar' ? 'العربية' : '—') },
        { label: t('الاشتراك', 'Joined'), render: (s) => h('span', { class: 'cell-sub' }, dateStr(s.created_at)) },
      ],
    }));
  }

  const { data } = await select('newsletter_subscribers', { order: 'created_at', asc: false, limit: 1000 });
  rows = data;
  paint();
}
