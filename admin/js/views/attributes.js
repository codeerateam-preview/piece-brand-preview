import { select, insert, update, remove } from '../api.js?v=39';
import {
  h, t, LANG, dataTable, badge, pageHead, form, modal, confirmDialog, toast, errText, clear,
  searchField, icon, num,
} from '../ui.js?v=39';

const TYPES = [['text', 'نص', 'Text'], ['number', 'رقم', 'Number'], ['select', 'اختيار', 'Select'], ['color', 'لون', 'Color']];

export async function render(el, params, ctx) {
  const state = { q: '' };
  const countChip = h('span', { class: 'count' });
  const box = h('div');

  el.append(pageHead(
    t('الخصائص', 'Attributes'),
    t('خصائص مرنة تستخدمها الأقسام: خامة، مقاس، لون، أي حاجة', 'Flexible attributes categories can use: material, size, colour, anything'),
    [h('button', { class: 'btn btn-primary', onClick: () => edit(null) }, icon('plus', 'ico'), t('خاصية جديدة', 'New attribute'))]),
    h('div', { class: 'toolbar' },
      searchField({
        placeholder: t('ابحث بالاسم أو المفتاح…', 'Search a name or key…'),
        onInput: (e) => { state.q = e.target.value.toLowerCase(); paint(); },
      }),
      countChip),
    box);

  let rows = [];

  async function draw() {
    clear(box).append(h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '84%' } })));
    const { data } = await select('attributes', { order: 'sort', asc: true });
    rows = data;
    paint();
  }

  function paint() {
    const q = state.q;
    const shown = q ? rows.filter((a) => `${a.key} ${a.label_ar} ${a.label_en}`.toLowerCase().includes(q)) : rows;
    countChip.textContent = t(`${num(shown.length)} خاصية`, `${num(shown.length)} attributes`);

    clear(box).append(dataTable({
      rows: shown,
      emptyTitle: q ? t('مفيش خاصية بالاسم ده', 'No attribute matches that') : t('مفيش خصائص لسه', 'No attributes yet'),
      emptyText: q ? t('جرّبي المفتاح أو جزء من الاسم.', 'Try the key or part of the name.')
        : t('الخصائص هي اللي بتخلي القسم يسأل عن الخامة والمقاس واللون.', 'Attributes are how a category asks for material, size and colour.'),
      emptyIcon: 'attributes',
      columns: [
        { label: t('الخاصية', 'Attribute'), ident: true, render: (a) => h('div', { class: 'ident' },
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't' }, LANG === 'ar' ? a.label_ar : a.label_en),
              h('div', { class: 's', style: { fontFamily: 'var(--mono)' } }, a.key))) },
        { label: t('النوع', 'Type'), render: (a) => badge(t(TYPES.find((x) => x[0] === a.type)?.[1] || a.type, a.type), 'blue') },
        { label: t('الوحدة', 'Unit'), render: (a) => h('span', { class: 'cell-sub' }, a.unit || '—') },
        { label: t('الترتيب', 'Sort'), num: true, render: (a) => h('span', { class: 'cell-sub tnum' }, num(a.sort)) },
        { label: '', actions: true, render: (a) => h('div', { class: 'row-actions' },
            h('button', { class: 'icon-btn', title: t('تعديل', 'Edit'), onClick: (e) => { e.stopPropagation(); edit(a); } },
              icon('pencil', 'ico')),
            h('button', { class: 'icon-btn', title: t('امسح', 'Delete'), onClick: async (e) => {
              e.stopPropagation();
              if (!(await confirmDialog(t('تحذف الخاصية؟ هتشيلها من كل الأقسام والمنتجات.',
                'Delete this attribute? It is removed from every category and product.'),
                { danger: true, label: t('امسح', 'Delete') }))) return;
              try { await remove('attributes', a.id); toast(t('اتحذفت', 'Deleted')); draw(); } catch (err) { toast(errText(err), 'bad'); }
            } }, icon('trash', 'ico'))) },
      ],
    }));
  }

  function edit(a) {
    const f = form([
      { key: 'key', label: t('المفتاح', 'Key'), hint: 'yarn, size, color', full: true },
      { key: 'label_ar', label: t('الاسم بالعربي', 'Label (Arabic)') },
      { key: 'label_en', label: t('الاسم بالإنجليزي', 'Label (English)') },
      { key: 'type', label: t('النوع', 'Type'), type: 'select', options: TYPES.map(([v, ar, en]) => ({ value: v, label: t(ar, en) })) },
      { key: 'unit', label: t('الوحدة', 'Unit'), hint: 'cm, g, ml' },
      { key: 'sort', label: t('الترتيب', 'Sort'), type: 'number' },
    ], a || { type: 'text', sort: 0 });
    modal({
      title: a ? t('تعديل خاصية', 'Edit attribute') : t('خاصية جديدة', 'New attribute'), body: f.node,
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          if (!v.key || !v.label_ar || !v.label_en) throw new Error(t('المفتاح والاسم مطلوبين', 'Key and labels are required'));
          if (a) await update('attributes', a.id, v); else await insert('attributes', v);
          toast(t('اتحفظ', 'Saved'));
          draw();
        } },
      ],
    });
  }

  await draw();
}
