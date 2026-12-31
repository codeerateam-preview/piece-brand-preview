import { select, insert, update, remove, slugify } from '../api.js?v=40';
import {
  h, t, LANG, dataTable, badge, pageHead, form, modal, confirmDialog, toast, errText, clear,
  searchField, icon, num,
} from '../ui.js?v=40';

export async function render(el, params, ctx) {
  const state = { q: '' };
  const countChip = h('span', { class: 'count' });
  const box = h('div');

  el.append(pageHead(
    t('الأقسام', 'Categories'),
    t('أقسام رئيسية وفروع، وكل قسم بيظهر بأي خصائص وفلتر', 'Top-level categories and subcategories, and which attributes each one filters by'),
    [h('button', { class: 'btn btn-primary', onClick: () => editCat(null, null) }, icon('plus', 'ico'), t('قسم جديد', 'New category'))]),
    h('div', { class: 'toolbar' },
      searchField({
        placeholder: t('ابحث باسم القسم…', 'Search a category…'),
        onInput: (e) => { state.q = e.target.value.toLowerCase(); paint(); },
      }),
      countChip),
    box);

  let cats = [];
  let attrs = [];
  let catAttrs = [];

  async function draw() {
    clear(box).append(h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '64%' } })));
    const [c, a, ca] = await Promise.all([
      select('categories', { order: 'sort', asc: true }),
      select('attributes', { order: 'sort', asc: true }),
      select('category_attributes', {}),
    ]);
    cats = c.data; attrs = a.data; catAttrs = ca.data;
    paint();
  }

  function paint() {
    const byParent = (pid) => cats.filter((c) => (c.parent_id || null) === pid).sort((a, b) => a.sort - b.sort);
    const ordered = [];
    for (const top of byParent(null)) {
      ordered.push({ ...top, depth: 0 });
      for (const child of byParent(top.id)) ordered.push({ ...child, depth: 1 });
    }
    const q = state.q;
    const shown = q
      ? ordered.filter((c) => `${c.name_ar} ${c.name_en} ${c.slug}`.toLowerCase().includes(q))
      : ordered;
    const attrCount = (id) => catAttrs.filter((ca) => ca.category_id === id).length;
    const roots = ordered.filter((c) => !c.depth).length;
    countChip.textContent = t(`${num(roots)} قسم · ${num(ordered.length - roots)} فرع`, `${num(roots)} categories · ${num(ordered.length - roots)} sub`);

    clear(box).append(dataTable({
      rows: shown,
      emptyTitle: q ? t('مفيش قسم بالاسم ده', 'No category matches that') : t('مفيش أقسام لسه', 'No categories yet'),
      emptyText: q ? t('جرّبي جزء من الاسم.', 'Try part of the name.')
        : t('الأقسام هي اللي المتجر بيرتّب بيها القطع.', 'Categories are how the store groups its pieces.'),
      emptyIcon: 'categories',
      columns: [
        { label: t('القسم', 'Category'), ident: true, render: (c) => h('div', {
            class: 'ident', style: c.depth ? { paddingInlineStart: '24px' } : {} },
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't' }, (c.depth ? '↳ ' : '') + (LANG === 'ar' ? c.name_ar : c.name_en)),
              h('div', { class: 's' }, `/${c.slug}`))) },
        { label: t('الخصائص', 'Attributes'), render: (c) => badge(num(attrCount(c.id)), attrCount(c.id) ? 'blue' : 'gray') },
        { label: t('في القائمة', 'In nav'), render: (c) => badge(c.in_nav ? t('موجود', 'listed') : t('مخفي', 'hidden'),
            c.in_nav ? 'green' : 'gray') },
        { label: t('الحالة', 'Status'), render: (c) => badge(c.is_active ? t('معروض', 'live') : t('متوقف', 'off'),
            c.is_active ? 'green' : 'gray') },
        { label: t('الترتيب', 'Sort'), num: true, render: (c) => h('span', { class: 'cell-sub tnum' }, num(c.sort)) },
        { label: '', actions: true, render: (c) => h('div', { class: 'row-actions' },
            h('button', { class: 'icon-btn', title: t('تعديل', 'Edit'), onClick: (e) => { e.stopPropagation(); editCat(c); } },
              icon('pencil', 'ico')),
            !c.parent_id ? h('button', { class: 'icon-btn', title: t('فرع جديد', 'Add subcategory'),
              onClick: (e) => { e.stopPropagation(); editCat(null, c.id); } }, icon('plus', 'ico')) : null,
            h('button', { class: 'icon-btn', title: t('الخصائص', 'Attributes'),
              onClick: (e) => { e.stopPropagation(); editAttrs(c); } }, icon('filter', 'ico')),
            h('button', { class: 'icon-btn', title: t('امسح', 'Delete'), onClick: async (e) => {
              e.stopPropagation();
              if (!(await confirmDialog(t('تحذف القسم؟ المنتجات اللي جواه هيبقوا بدون قسم.', 'Delete this category? Products inside become uncategorised.'),
                { danger: true, label: t('امسح', 'Delete') }))) return;
              try { await remove('categories', c.id); toast(t('اتحذف', 'Deleted')); draw(); } catch (err) { toast(errText(err), 'bad'); }
            } }, icon('trash', 'ico'))) },
      ],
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
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          v.slug = slugify(v.slug || v.name_en || v.name_ar);
          if (parentId) v.parent_id = parentId;
          if (!v.name_ar || !v.name_en || !v.slug) throw new Error(t('الاسم والرابط لازم', 'Name and slug are required'));
          if (c) await update('categories', c.id, v); else await insert('categories', v);
          toast(t('اتحفظ', 'Saved'));
          draw();
        } },
      ],
    });
  }

  function editAttrs(cat) {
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
        h('label', { class: 'check' }, req, h('span', null, t('لازم', 'Required')))) };
    });
    modal({
      title: t(`خصائص قسم ${cat.name_ar}`, `Attributes for ${cat.name_en}`), wide: true,
      body: h('div', null,
        h('p', { class: 'muted' }, t('اختار الخصائص اللي تنطبق على القسم ده، وحدد أي واحدة تظهر كفلتر في المتجر.',
          'Choose the attributes this category uses and which ones show as storefront filters.')),
        rows.length ? h('div', null, ...rows.map((r) => r.node))
          : h('p', { class: 'muted' }, t('مفيش خصائص متعرّفة لسه — اعملها من صفحة الخصائص.', 'No attributes exist yet — create them on the Attributes page.'))),
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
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
          toast(t('اتحفظ', 'Saved'));
          draw();
        } },
      ],
    });
  }

  await draw();
}
