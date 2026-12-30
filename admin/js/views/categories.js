import { select, insert, update, remove, slugify } from '../api.js?v=10';
import { h, t, LANG, dataTable, badge, pageHead, form, modal, confirmDialog, toast, errText, clear } from '../ui.js?v=10';

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('الأقسام', 'Categories'), t('أقسام رئيسية وفروع، وكل قسم بيظهر بأي خصائص وفلتر', 'Top-level categories and subcategories, and which attributes each one filters by'),
    [h('button', { class: 'btn btn-primary', onClick: () => editCat(null, null) }, t('+ قسم جديد', '+ New category'))]), box);

  async function draw() {
    const [{ data: cats }, { data: attrs }, { data: catAttrs }] = await Promise.all([
      select('categories', { order: 'sort', asc: true }),
      select('attributes', { order: 'sort', asc: true }),
      select('category_attributes', {}),
    ]);
    const byParent = (pid) => cats.filter((c) => (c.parent_id || null) === pid).sort((a, b) => a.sort - b.sort);
    const ordered = [];
    for (const top of byParent(null)) {
      ordered.push({ ...top, depth: 0 });
      for (const child of byParent(top.id)) ordered.push({ ...child, depth: 1 });
    }
    const attrCount = (id) => catAttrs.filter((ca) => ca.category_id === id).length;

    clear(box).append(dataTable({
      rows: ordered,
      columns: [
        { label: t('القسم', 'Category'), render: (c) => h('div', { style: { paddingInlineStart: c.depth ? '22px' : '0' } },
            h('div', { class: 'cell-main' }, (c.depth ? '↳ ' : '') + (LANG === 'ar' ? c.name_ar : c.name_en)),
            h('div', { class: 'cell-sub' }, `/${c.slug}`)) },
        { label: t('الخصائص', 'Attributes'), render: (c) => badge(String(attrCount(c.id)), attrCount(c.id) ? 'blue' : 'gray') },
        { label: t('في القائمة', 'In nav'), render: (c) => badge(c.in_nav ? t('نعم', 'yes') : t('لا', 'no'), c.in_nav ? 'green' : 'gray') },
        { label: t('ظاهر', 'Active'), render: (c) => badge(c.is_active ? t('نعم', 'yes') : t('لا', 'no'), c.is_active ? 'green' : 'gray') },
        { label: t('الترتيب', 'Sort'), num: true, key: 'sort' },
        { label: '', render: (c) => h('div', { style: { display: 'flex', gap: '4px' } },
            h('button', { class: 'btn btn-ghost btn-icon', title: t('تعديل', 'Edit'), onClick: () => editCat(c) }, '✎'),
            !c.parent_id ? h('button', { class: 'btn btn-ghost btn-icon', title: t('فرع جديد', 'Add subcategory'), onClick: () => editCat(null, c.id) }, '＋') : null,
            h('button', { class: 'btn btn-ghost btn-icon', title: t('الخصائص', 'Attributes'), onClick: () => editAttrs(c, attrs, catAttrs) }, '⚑'),
            h('button', { class: 'btn btn-ghost btn-icon', title: t('حذف', 'Delete'), onClick: async () => {
              if (!(await confirmDialog(t('تحذف القسم؟ المنتجات اللي جواه هيبقوا بدون قسم.', 'Delete this category? Products inside become uncategorised.'), { danger: true }))) return;
              try { await remove('categories', c.id); toast(t('اتحذف', 'Deleted')); draw(); } catch (e) { toast(errText(e), 'bad'); }
            } }, '🗑')) },
      ],
      emptyText: t('مفيش أقسام', 'No categories yet'),
    }));
  }

  function editCat(c, parentId) {
    const f = form([
      { key: 'name_ar', label: t('الاسم بالعربي', 'Name (Arabic)') },
      { key: 'name_en', label: t('الاسم بالإنجليزي', 'Name (English)') },
      { key: 'slug', label: t('الرابط', 'Slug'), hint: t('فاضي = من الاسم الإنجليزي', 'empty = from English name') },
      { key: 'sort', label: t('الترتيب', 'Sort'), type: 'number' },
      { key: 'description_ar', label: t('وصف بالعربي', 'Description (AR)'), type: 'textarea', rows: 3 },
      { key: 'description_en', label: t('وصف بالإنجليزي', 'Description (EN)'), type: 'textarea', rows: 3 },
      { key: 'image_url', label: t('صورة القسم (رابط)', 'Category image URL'), full: true },
      { key: 'is_active', label: t('ظاهر في المتجر', 'Visible in store'), type: 'checkbox' },
      { key: 'in_nav', label: t('يظهر في القائمة', 'Show in nav'), type: 'checkbox' },
    ], c || { sort: 0, is_active: true, in_nav: true, parent_id: parentId });
    modal({
      title: c ? t('تعديل قسم', 'Edit category') : (parentId ? t('فرع جديد', 'New subcategory') : t('قسم جديد', 'New category')),
      body: f.node,
      actions: [
        { label: t('إلغاء', 'Cancel') },
        { label: t('حفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          v.slug = slugify(v.slug || v.name_en || v.name_ar);
          if (parentId) v.parent_id = parentId;
          if (!v.name_ar || !v.name_en || !v.slug) throw new Error(t('الاسم والرابط مطلوبين', 'Name and slug are required'));
          if (c) await update('categories', c.id, v); else await insert('categories', v);
          toast(t('اتحفظ', 'Saved')); draw();
        } },
      ],
    });
  }

  function editAttrs(cat, attrs, catAttrs) {
    const linked = catAttrs.filter((ca) => ca.category_id === cat.id);
    const rows = attrs.map((a) => {
      const cur = linked.find((l) => l.attribute_id === a.id);
      const on = h('input', { type: 'checkbox' }); on.checked = !!cur;
      const filt = h('input', { type: 'checkbox' }); filt.checked = !!cur?.is_filter;
      const req = h('input', { type: 'checkbox' }); req.checked = !!cur?.is_required;
      return { a, on, filt, req, node: h('div', { class: 'attr-row', style: { gridTemplateColumns: '1.6fr auto auto auto' } },
        h('div', null, h('div', { class: 'cell-main' }, LANG === 'ar' ? a.label_ar : a.label_en), h('div', { class: 'cell-sub' }, a.key)),
        h('label', { class: 'check' }, on, h('span', null, t('مربوط', 'Linked'))),
        h('label', { class: 'check' }, filt, h('span', null, t('فلتر', 'Filter'))),
        h('label', { class: 'check' }, req, h('span', null, t('مطلوب', 'Required')))) };
    });
    modal({
      title: t(`خصائص قسم ${cat.name_ar}`, `Attributes for ${cat.name_en}`), wide: true,
      body: h('div', null, h('p', { class: 'muted' }, t('اختار الخصائص اللي تنطبق على القسم ده، وحدد أي واحدة تظهر كفلتر في المتجر.', 'Choose the attributes this category uses and which ones show as storefront filters.')), ...rows.map((r) => r.node)),
      actions: [
        { label: t('إلغاء', 'Cancel') },
        { label: t('حفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const { sb } = await import('../api.js');
          for (const r of rows) {
            const exists = linked.find((l) => l.attribute_id === r.a.id);
            if (r.on.checked) {
              const { error } = await sb.from('category_attributes').upsert({
                category_id: cat.id, attribute_id: r.a.id,
                is_filter: r.filt.checked, is_required: r.req.checked,
              }, { onConflict: 'category_id,attribute_id' });
              if (error) throw error;
            } else if (exists) {
              const { error } = await sb.from('category_attributes').delete()
                .eq('category_id', cat.id).eq('attribute_id', r.a.id);
              if (error) throw error;
            }
          }
          toast(t('اتحفظ', 'Saved')); draw();
        } },
      ],
    });
  }

  await draw();
}
