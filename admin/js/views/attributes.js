import { select, insert, update, remove } from '../api.js?v=15';
import { h, t, LANG, dataTable, badge, pageHead, form, modal, confirmDialog, toast, errText, clear } from '../ui.js?v=15';

const TYPES = [['text', 'نص', 'Text'], ['number', 'رقم', 'Number'], ['select', 'اختيار', 'Select'], ['color', 'لون', 'Color']];

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('الخصائص', 'Attributes'), t('خصائص مرنة تستخدمها الأقسام: خامة، مقاس، لون، أي حاجة', 'Flexible attributes categories can use: material, size, colour, anything'),
    [h('button', { class: 'btn btn-primary', onClick: () => edit(null) }, t('+ خاصية جديدة', '+ New attribute'))]), box);

  async function draw() {
    const { data } = await select('attributes', { order: 'sort', asc: true });
    clear(box).append(dataTable({
      rows: data,
      columns: [
        { label: t('الخاصية', 'Attribute'), render: (a) => h('div', null, h('div', { class: 'cell-main' }, LANG === 'ar' ? a.label_ar : a.label_en), h('div', { class: 'cell-sub' }, a.key)) },
        { label: t('النوع', 'Type'), render: (a) => badge(t(TYPES.find((x) => x[0] === a.type)?.[1] || a.type, a.type), 'blue') },
        { label: t('الوحدة', 'Unit'), render: (a) => a.unit || '—' },
        { label: t('الترتيب', 'Sort'), num: true, key: 'sort' },
        { label: '', render: (a) => h('div', { style: { display: 'flex', gap: '4px' } },
            h('button', { class: 'btn btn-ghost btn-icon', onClick: () => edit(a) }, '✎'),
            h('button', { class: 'btn btn-ghost btn-icon', onClick: async () => {
              if (!(await confirmDialog(t('تحذف الخاصية؟ هتشيلها من كل الأقسام والمنتجات.', 'Delete this attribute? It is removed from every category and product.'), { danger: true }))) return;
              try { await remove('attributes', a.id); toast(t('اتحذفت', 'Deleted')); draw(); } catch (e) { toast(errText(e), 'bad'); }
            } }, '🗑')) },
      ],
      emptyText: t('مفيش خصائص', 'No attributes yet'),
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
          toast(t('اتحفظ', 'Saved')); draw();
        } },
      ],
    });
  }

  await draw();
}
