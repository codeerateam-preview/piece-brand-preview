import { select, selectOne, insert, update, remove, uploadMedia, cfg, slugify } from '../api.js?v=49';
import {
  h, t, LANG, money, num, dataTable, badge, pageHead, pager, form, modal, confirmDialog,
  toast, errText, clear, dateStr, STATUS_TONE, mediaUrl, comboBox, searchField, icon, thumb,
} from '../ui.js?v=49';

const STATUS_LABEL = { draft: ['مسودة', 'Draft'], published: ['منشور', 'Published'], hidden: ['مخفي', 'Hidden'] };
const STATUS_BADGE = { draft: 'amber', published: 'green', hidden: 'gray' };
const stLabel = (s) => t(STATUS_LABEL[s]?.[0] || s, STATUS_LABEL[s]?.[1] || s);

export async function render(el, params, ctx) {
  if (params[0] === 'new') return editor(el, null, ctx);
  if (params[0]) return editor(el, params[0], ctx);
  return list(el, ctx);
}

/* ================================================================== list */
async function list(el, ctx) {
  const state = { page: 0, search: '', cat: '', status: '', pageSize: 20 };
  const { data: cats } = await select('categories', { select: 'id,name_en,name_ar,parent_id', order: 'sort', asc: true });
  const catName = (id) => {
    const c = cats.find((x) => x.id === id);
    return c ? (LANG === 'ar' ? c.name_ar : c.name_en) : '—';
  };
  const box = h('div');
  el.append(pageHead(t('المنتجات', 'Products'), t('كل قطعة في المتجر، حالتها ومخزونها', 'Every piece in the store, its status and stock'),
    [h('a', { class: 'btn btn-primary', href: '#/products/new' }, icon('plus', 'ico'), t('منتج جديد', 'New product'))]), box);

  const countChip = h('span', { class: 'count' });
  const toolbar = h('div', { class: 'toolbar' },
    searchField({ placeholder: t('ابحث بالاسم…', 'Search by name…'),
      onInput: (e) => { state.search = e.target.value; state.page = 0; draw(); } }),
    comboBox({
      value: state.cat, width: '190px', title: t('القسم', 'Category'),
      options: [{ value: '', label: t('كل الأقسام', 'All categories') },
        ...cats.map((c) => ({ value: c.id, label: (c.parent_id ? '— ' : '') + (LANG === 'ar' ? c.name_ar : c.name_en) }))],
      onChange: (v) => { state.cat = v; state.page = 0; draw(); },
    }),
    comboBox({
      value: state.status, width: '150px', title: t('الحالة', 'Status'),
      options: [{ value: '', label: t('كل الحالات', 'All statuses') },
        ...Object.keys(STATUS_LABEL).map((s) => ({ value: s, label: stLabel(s) }))],
      onChange: (v) => { state.status = v; state.page = 0; draw(); },
    }),
    countChip,
  );

  async function draw() {
    clear(box).append(toolbar, h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '82%' } })));
    const { data, count } = await select('products', {
      order: 'created_at', asc: false, limit: state.pageSize, offset: state.page * state.pageSize,
      eq: { category_id: state.cat, status: state.status }, search: state.search,
      searchCols: ['name_en', 'name_ar', 'slug'], count: true,
    });
    const media = data.length
      ? (await select('product_media', { eq: { kind: 'image' }, in: ['product_id', data.map((p) => p.id)], order: 'sort', asc: true })).data
      : [];
    const thumbOf = (id) => (media.find((m) => m.product_id === id) || {}).url;

    const table = dataTable({
      rows: data,
      onRowClick: (r) => { location.hash = `#/products/${r.id}`; },
      emptyTitle: t('مفيش منتجات بالفلتر ده', 'No products match this filter'),
      emptyText: t('جرّبي قسم تاني أو امسحي الفلتر.', 'Try another category, or clear the filter.'),
      emptyIcon: 'products',
      emptyAction: h('button', { class: 'btn btn-outline btn-sm', onClick: () => {
        state.cat = ''; state.status = ''; state.search = ''; state.page = 0;
        const inp = toolbar.querySelector('input[type=search]'); if (inp) inp.value = '';
        draw();
      } }, t('امسحي الفلتر', 'Clear filters')),
      columns: [
        { label: t('المنتج', 'Product'), ident: true, render: (r) => h('div', { class: 'ident' },
            thumb(thumbOf(r.id)),
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't' }, LANG === 'ar' ? r.name_ar : r.name_en),
              h('div', { class: 's' }, catName(r.category_id)))) },
        { label: t('السعر', 'Price'), num: true, render: (r) => h('div', null,
            h('div', null, money(r.price, r.currency)),
            r.compare_at_price ? h('div', { class: 'cell-sub', style: { textDecoration: 'line-through' } }, money(r.compare_at_price, r.currency)) : null) },
        { label: t('المخزون', 'Stock'), render: (r) => r.stock_mode === 'made_to_order'
            ? badge(t('عند الطلب', 'Made to order'), 'blue')
            : r.stock_qty === null || r.stock_qty === undefined
              ? badge(t('غير متتبع', 'Not tracked'), 'gray')
              : badge(num(r.stock_qty), r.stock_qty <= (r.low_stock_at ?? 2) ? 'red' : 'gray') },
        { label: t('الحالة', 'Status'), render: (r) => badge(stLabel(r.status), STATUS_BADGE[r.status]) },
        { label: '', actions: true, render: (r) => h('div', { class: 'row-actions' },
            h('button', { class: 'icon-btn', title: t('تعديل', 'Edit'),
              onClick: (e) => { e.stopPropagation(); location.hash = `#/products/${r.id}`; } }, icon('pencil', 'ico')),
            h('button', { class: 'icon-btn', title: r.status === 'published' ? t('إخفاء', 'Hide') : t('نشر', 'Publish'),
              onClick: async (e) => {
                e.stopPropagation();
                try { await update('products', r.id, { status: r.status === 'published' ? 'hidden' : 'published', updated_at: new Date().toISOString() });
                  toast(t('اتحفظ', 'Saved')); draw(); } catch (err) { toast(errText(err), 'bad'); }
              } }, icon(r.status === 'published' ? 'eyeOff' : 'eye', 'ico')),
            h('button', { class: 'icon-btn', title: t('امسح', 'Delete'),
              onClick: async (e) => {
                e.stopPropagation();
                if (!(await confirmDialog(t(`تحذف "${r.name_ar}"؟ مش هينفع ترجع.`, `Delete "${r.name_en}"? This cannot be undone.`), { danger: true, label: t('امسح', 'Delete') }))) return;
                try { await remove('products', r.id); toast(t('اتحذف', 'Deleted')); draw(); } catch (err) { toast(errText(err), 'bad'); }
              } }, icon('trash', 'ico')),
          ) },
      ],
    });
    countChip.textContent = t(`${num(count || 0)} منتج`, `${num(count || 0)} products`);
    clear(box).append(toolbar, table, pager({ page: state.page, pageSize: state.pageSize, count: count || 0, onPage: (p) => { state.page = p; draw(); } }));
  }
  await draw();
}

/* ================================================================ editor */
async function editor(el, id, ctx) {
  let isNew = !id;
  const [{ data: cats }, { data: attrs }, { data: catAttrs }] = await Promise.all([
    select('categories', { order: 'sort', asc: true }),
    select('attributes', { order: 'sort', asc: true }),
    select('category_attributes', {}),
  ]);
  let p = isNew
    ? { status: 'draft', currency: cfg.currency, stock_mode: 'stock', stock_qty: 0, low_stock_at: 2, tags: [], is_featured: false, price: 0 }
    : await selectOne('products', id);
  if (!p) { el.append(h('div', { class: 'empty' }, t('المنتج مش موجود', 'Product not found'))); return; }

  const head = h('div');
  const tabsEl = h('div', { class: 'tabs' });
  const bodyEl = h('div');
  el.append(head, tabsEl, bodyEl);

  function paintHead() {
    clear(head).append(
      pageHead(
        (LANG === 'ar' ? p.name_ar : p.name_en) || t('منتج جديد', 'New product'),
        isNew
          ? t('لسه متحفظش — املأ الأساسيات واحفظ', 'Not saved yet — fill in the basics and save')
          : `${t('اتعمل', 'Created')} ${dateStr(p.created_at)}${p.updated_at && p.updated_at !== p.created_at ? ` · ${t('آخر تعديل', 'Updated')} ${dateStr(p.updated_at)}` : ''}`,
        [
          badge(stLabel(p.status), STATUS_BADGE[p.status]),
          h('a', { class: 'btn btn-outline', href: '#/products' }, t('كل المنتجات', 'All products')),
          h('a', { class: 'btn btn-outline', href: '../index.html', target: '_blank', rel: 'noopener' }, icon('store', 'ico'), t('المتجر', 'Store')),
        ],
        t('المنتجات', 'Products')),
    );
  }

  /* ---------------- tabs ---------------- */
  const TABS = [
    ['basic', ['الأساسيات', 'Basics']],
    ['media', ['الصور والفيديو', 'Media']],
    ['attrs', ['الخصائص', 'Attributes']],
    ['variants', ['المتغيرات', 'Variants']],
    ['stock', ['المخزون', 'Stock']],
  ];
  let active = 'basic';
  function paintTabs() {
    clear(tabsEl).append(...TABS.map(([k, l]) => h('button', {
      class: active === k ? 'active' : '', type: 'button',
      onClick: () => { active = k; paintTabs(); paintBody(); },
    }, t(l[0], l[1]))));
  }
  function paintBody() {
    clear(bodyEl);
    if (active === 'basic') bodyEl.append(tabBasic());
    if (active === 'media') tabMedia(bodyEl);
    if (active === 'attrs') tabAttrs(bodyEl);
    if (active === 'variants') tabVariants(bodyEl);
    if (active === 'stock') tabStock(bodyEl);
  }

  /* ---------------- basics ---------------- */
  function tabBasic() {
    const f = form([
      { type: 'section', label: t('الاسم والرابط', 'Name and URL') },
      { key: 'name_ar', label: t('الاسم بالعربي', 'Name (Arabic)'), required: true },
      { key: 'name_en', label: t('الاسم بالإنجليزي', 'Name (English)'), required: true },
      { key: 'slug', label: t('الرابط', 'Slug'), hint: t('لو سبتيه فاضي هيتعمل من الاسم الإنجليزي', 'Left empty it is built from the English name'), full: true },
      { type: 'section', label: t('الوصف', 'Description') },
      { key: 'description_ar', label: t('الوصف بالعربي', 'Description (Arabic)'), type: 'textarea', rows: 5 },
      { key: 'description_en', label: t('الوصف بالإنجليزي', 'Description (English)'), type: 'textarea', rows: 5 },
      { type: 'section', label: t('التسعير والقسم', 'Pricing and category') },
      { key: 'price', label: t('السعر', 'Price'), type: 'number', min: 0 },
      { key: 'compare_at_price', label: t('السعر قبل الخصم', 'Compare-at price'), type: 'number', min: 0, hint: t('لو حبيتي', 'optional') },
      { type: 'section', label: t('فلاش سيل والأكثر مبيعاً', 'Flash sale and best sellers') },
      { key: 'flash_price', label: t('سعر الفلاش', 'Flash price'), type: 'number', min: 0, hint: t('سيبيه فاضي = القطعة مش في فلاش', 'empty = not on flash') },
      { key: 'best_seller_rank', label: t('ترتيب الأكثر مبيعاً (يدوي)', 'Best-seller rank (manual)'), type: 'number', min: 1, hint: t('1 = الأول. اليدوي بيكسب الأوتوماتيك', '1 = first. Manual wins over automatic') },
      { key: 'flash_starts_at', label: t('الفلاش يبدأ', 'Flash starts'), type: 'datetime' },
      { key: 'flash_ends_at', label: t('الفلاش ينتهي', 'Flash ends'), type: 'datetime' },
      { key: 'currency', label: t('العملة', 'Currency'), type: 'text', hint: t('EGP افتراضي', 'EGP by default') },
      { key: 'category_id', label: t('القسم', 'Category'), type: 'select',
        options: [...cats.map((c) => ({ value: c.id, label: (c.parent_id ? '— ' : '') + (LANG === 'ar' ? c.name_ar : c.name_en) })),
          { value: '', label: t('بدون قسم', 'No category') }] },
      { key: 'status', label: t('الحالة', 'Status'), type: 'select',
        options: Object.keys(STATUS_LABEL).map((s) => ({ value: s, label: stLabel(s) })) },
      { key: 'is_featured', label: t('منتج مميز', 'Featured'), type: 'checkbox', checkLabel: t('يظهر في المميز', 'Show as featured'), full: true },
      { type: 'section', label: t('تاجات و SEO', 'Tags and SEO') },
      { key: 'tags', label: t('تاجات', 'Tags'), hint: t('بينهم فاصلة', 'comma separated'), full: true },
      { key: 'seo_title', label: t('عنوان SEO', 'SEO title'), full: true },
      { key: 'seo_description', label: t('وصف SEO', 'SEO description'), type: 'textarea', rows: 2 },
    ], { ...p, tags: (p.tags || []).join(', ') });

    const startBtn = h('button', { class: 'btn btn-outline btn-sm', type: 'button' },
      t('شغّلي الفلاش لمدة المحفوظة', 'Start the flash for the saved length'));
    startBtn.addEventListener('click', async () => {
      let hours = 24;
      try {
        const { data } = await select('site_settings', { eq: { key: 'flash_sale' } });
        if (data && data[0] && data[0].value && data[0].value.duration_hours) hours = Number(data[0].value.duration_hours) || 24;
      } catch (e) { /* keep 24 */ }
      const p2 = (n) => String(n).padStart(2, '0');
      const local = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
      const now = new Date();
      f.inputs.flash_starts_at.value = local(now);
      f.inputs.flash_ends_at.value = local(new Date(now.getTime() + hours * 3600 * 1000));
      toast(t(`الفلاش اتظبط لمدة ${hours} ساعة — اضغطي احفظ`, `Flash set for ${hours} hours — now press Save`));
    });
    const save = h('button', { class: 'btn btn-primary', type: 'button' }, t('احفظ', 'Save'));
    save.addEventListener('click', async () => {
      let v;
      try { v = f.read(); } catch (e) { toast(t('في حقل فيه JSON غلط', 'A field has invalid input'), 'bad'); return; }
      v.slug = slugify(v.slug || v.name_en || v.name_ar);
      v.tags = (v.tags || '').split(',').map((s) => s.trim()).filter(Boolean);
      v.compare_at_price = v.compare_at_price || null;
      ['flash_starts_at', 'flash_ends_at'].forEach((k) => { v[k] = v[k] ? new Date(v[k]).toISOString() : null; });
      v.flash_price = v.flash_price ? Number(v.flash_price) : null;
      v.best_seller_rank = v.best_seller_rank ? Number(v.best_seller_rank) : null;
      v.currency = (v.currency || cfg.currency).toUpperCase();
      v.updated_at = new Date().toISOString();
      if (!v.name_ar || !v.name_en || !v.slug) { toast(t('الاسم والرابط لازم', 'Name and slug are required'), 'bad'); return; }
      save.disabled = true;
      try {
        if (isNew) { p = await insert('products', v); id = p.id; isNew = false; location.hash = `#/products/${p.id}`; }
        else p = await update('products', p.id, v);
        toast(t('اتحفظ', 'Saved'));
        paintHead();
      } catch (e) { toast(errText(e), 'bad'); } finally { save.disabled = false; }
    });
    return h('div', { class: 'card' }, f.node, h('div', { class: 'form-actions' }, startBtn, save));
  }

  /* ---------------- media ---------------- */
  async function tabMedia(host) {
    const wrap = h('div', { class: 'card' });
    host.append(wrap);
    async function draw() {
      const { data: media } = await select('product_media', { eq: { product_id: p.id }, order: 'sort', asc: true });
      clear(wrap).append(
        h('div', { class: 'card-h' }, h('h3', null, t('صور وفيديو المنتج', 'Product images and video')),
          h('span', { class: 'muted', style: { fontSize: '12.5px' } }, t('أول صورة هي الصورة الرئيسية', 'The first image is the main one'))),
        isNew ? h('p', { class: 'muted' }, t('احفظ المنتج الأول بعدين ارفع الصور.', 'Save the product first, then upload media.')) : uploader(draw),
        h('div', { class: 'media-grid', style: { marginTop: '16px' } }, ...media.map((m) => h('div', { class: 'media-item' },
          m.kind === 'video'
            ? h('video', { src: mediaUrl(m.url), muted: true, playsinline: true })
            : h('img', { src: mediaUrl(m.url), alt: m.alt_en || '' }),
          h('span', { class: 'tag' }, m.kind === 'video' ? 'video' : 'image'),
          h('button', { class: 'del', title: t('امسح', 'Remove'), onClick: async () => {
            if (!(await confirmDialog(t('تحذف الملف ده؟', 'Remove this file?'), { danger: true }))) return;
            try { await remove('product_media', m.id); toast(t('اتحذف', 'Removed')); draw(); } catch (e) { toast(errText(e), 'bad'); }
          } }, '×'),
          h('div', { style: { position: 'absolute', bottom: '0', insetInline: '0', display: 'flex', gap: '2px', background: 'rgba(255,255,255,.9)' } },
            h('button', { class: 'btn btn-ghost btn-icon', title: t('قبل', 'Earlier'), onClick: () => move(m, -1, media, draw) }, '‹'),
            h('button', { class: 'btn btn-ghost btn-icon', title: t('بعد', 'Later'), onClick: () => move(m, +1, media, draw) }, '›')),
        ))),
      );
    }
    async function move(m, dir, media, redraw) {
      const i = media.findIndex((x) => x.id === m.id);
      const j = i + dir;
      if (j < 0 || j >= media.length) return;
      try {
        await update('product_media', media[i].id, { sort: j });
        await update('product_media', media[j].id, { sort: i });
        redraw();
      } catch (e) { toast(errText(e), 'bad'); }
    }
    await draw();
  }

  function uploader(onDone) {
    const input = h('input', { type: 'file', accept: 'image/*,video/*', multiple: true, style: { display: 'none' } });
    const drop = h('div', { class: 'drop' }, t('اسحب الصور أو الفيديو هنا، أو اضغط للاختيار', 'Drop images or video here, or click to choose'));
    const status = h('div', { class: 'muted', style: { fontSize: '12.5px', marginTop: '8px' } });
    drop.addEventListener('click', () => input.click());
    input.addEventListener('change', () => send([...input.files]));
    ['dragover', 'dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => {
      e.preventDefault();
      drop.classList.toggle('over', ev === 'dragover');
      if (ev === 'drop') send([...e.dataTransfer.files]);
    }));
    async function send(files) {
      if (!files.length) return;
      let ok = 0;
      for (const file of files) {
        try {
          status.textContent = t(`بيرفع ${file.name}…`, `Uploading ${file.name}…`);
          const url = await uploadMedia(file, p.id);
          const { data: existing } = await select('product_media', { eq: { product_id: p.id }, order: 'sort', asc: false, limit: 1 });
          await insert('product_media', {
            product_id: p.id, kind: file.type.startsWith('video') ? 'video' : 'image', url,
            sort: (existing[0]?.sort ?? -1) + 1, alt_en: p.name_en, alt_ar: p.name_ar,
          });
          ok += 1;
        } catch (e) { toast(`${file.name}: ${errText(e)}`, 'bad'); }
      }
      status.textContent = ok ? t(`اترفع ${ok} ملف`, `${ok} file(s) uploaded`) : '';
      if (ok) { toast(t('اترفع', 'Uploaded')); onDone(); }
    }
    return h('div', null, drop, input, status);
  }

  /* ---------------- attributes ---------------- */
  async function tabAttrs(host) {
    const wrap = h('div', { class: 'card' });
    host.append(wrap);
    const ids = catAttrs.filter((ca) => ca.category_id === p.category_id).map((ca) => ca.attribute_id);
    const list = attrs.filter((a) => ids.includes(a.id));
    if (!p.category_id) { wrap.append(h('p', { class: 'muted' }, t('اختار قسم للمنتج الأول من تبويب الأساسيات.', 'Pick a category in Basics first.'))); return; }
    if (!list.length) { wrap.append(h('p', { class: 'muted' }, t('القسم ده مفيهوش خصائص مربوطة. ضيفها من صفحة الأقسام.', 'This category has no attributes linked. Add them from Categories.'))); return; }
    const { data: current } = await select('product_attributes', { eq: { product_id: p.id } });
    const valueOf = (aid) => current.find((c) => c.attribute_id === aid) || {};
    const rows = list.map((a) => {
      const cur = valueOf(a.id);
      const input = a.type === 'number'
        ? h('input', { type: 'number', step: 'any', value: cur.value_number ?? '' })
        : a.type === 'color'
          ? h('input', { type: 'color', value: cur.value_color || '#000000', style: { padding: '2px', height: '36px' } })
          : h('input', { type: 'text', value: cur.value_text ?? '' });
      return { a, input, row: h('div', { class: 'attr-row' },
        h('div', null, h('div', { class: 'cell-main' }, LANG === 'ar' ? a.label_ar : a.label_en),
          h('div', { class: 'cell-sub' }, a.key)),
        h('div', { class: 'muted' }, a.type),
        input,
        h('span'), h('span')) };
    });
    const save = h('button', { class: 'btn btn-primary' }, t('احفظ الخصائص', 'Save attributes'));
    save.addEventListener('click', async () => {
      save.disabled = true;
      try {
        for (const r of rows) {
          const payload = { product_id: p.id, attribute_id: r.a.id, value_text: null, value_number: null, value_color: null };
          if (r.a.type === 'number') payload.value_number = r.input.value === '' ? null : Number(r.input.value);
          else if (r.a.type === 'color') payload.value_color = r.input.value;
          else payload.value_text = r.input.value || null;
          const { error } = await (await import('../api.js')).sb.from('product_attributes')
            .upsert(payload, { onConflict: 'product_id,attribute_id' });
          if (error) throw error;
        }
        toast(t('اتحفظت', 'Saved'));
      } catch (e) { toast(errText(e), 'bad'); } finally { save.disabled = false; }
    });
    wrap.append(h('div', { class: 'card-h' }, h('h3', null, t('خصائص القسم', 'Category attributes'))),
      ...rows.map((r) => r.row),
      h('div', { class: 'form-actions' }, save));
  }

  /* ---------------- variants ---------------- */
  async function tabVariants(host) {
    const wrap = h('div', { class: 'card' });
    host.append(wrap);
    if (isNew) { wrap.append(h('p', { class: 'muted' }, t('احفظ المنتج الأول.', 'Save the product first.'))); return; }
    async function draw() {
      const { data: vs } = await select('variants', { eq: { product_id: p.id }, order: 'sort', asc: true });
      clear(wrap).append(
        h('div', { class: 'card-h' }, h('h3', null, t('متغيرات المنتج', 'Product variants')),
          h('button', { class: 'btn btn-outline btn-sm', onClick: () => editVariant(null) }, t('+ متغير', '+ Variant'))),
        dataTable({
          rows: vs,
          columns: [
            { label: t('الاسم', 'Name'), render: (v) => h('div', null, h('div', { class: 'cell-main' }, (LANG === 'ar' ? v.name_ar : v.name_en) || '—'),
                h('div', { class: 'cell-sub' }, Object.entries(v.options || {}).map(([k, x]) => `${k}: ${x}`).join(' · ') || '—')) },
            { label: 'SKU', render: (v) => v.sku || '—' },
            { label: t('السعر', 'Price'), num: true, render: (v) => (v.price ? money(v.price) : t('سعر المنتج', 'inherits')) },
            { label: t('المخزون', 'Stock'), num: true, render: (v) => (v.stock_qty ?? '—') },
            { label: t('مفعّل', 'Active'), render: (v) => badge(v.is_active ? t('نعم', 'yes') : t('لا', 'no'), v.is_active ? 'green' : 'gray') },
            { label: '', render: (v) => h('div', { style: { display: 'flex', gap: '4px' } },
                h('button', { class: 'btn btn-ghost btn-icon', onClick: () => editVariant(v) }, '✎'),
                h('button', { class: 'btn btn-ghost btn-icon', onClick: async () => {
                  if (!(await confirmDialog(t('تحذف المتغير؟', 'Delete this variant?'), { danger: true }))) return;
                  try { await remove('variants', v.id); draw(); } catch (e) { toast(errText(e), 'bad'); }
                } }, '🗑')) },
          ],
          emptyText: t('مفيش متغيرات', 'No variants'),
        }));
    }
    function editVariant(v) {
      const f = form([
        { key: 'name_ar', label: t('الاسم بالعربي', 'Name (AR)') },
        { key: 'name_en', label: t('الاسم بالإنجليزي', 'Name (EN)') },
        { key: 'sku', label: 'SKU', full: true },
        { key: 'options', label: t('الخيارات JSON', 'Options (JSON)'), type: 'json', hint: '{"color":"beige","size":"M"}', full: true },
        { key: 'price', label: t('سعر خاص', 'Own price'), type: 'number', hint: t('فاضي = سعر المنتج', 'empty = product price') },
        { key: 'stock_qty', label: t('المخزون', 'Stock qty'), type: 'number' },
        { key: 'is_active', label: t('مفعّل', 'Active'), type: 'checkbox', full: true },
      ], v || { options: {}, is_active: true });
      modal({
        title: v ? t('تعديل متغير', 'Edit variant') : t('متغير جديد', 'New variant'), body: f.node,
        actions: [
          { label: t('بلاش', 'Cancel') },
          { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
            const val = f.read();
            val.product_id = p.id;
            if (v) await update('variants', v.id, val); else await insert('variants', val);
            toast(t('اتحفظ', 'Saved')); draw();
          } },
        ],
      });
    }
    await draw();
  }

  /* ---------------- stock ---------------- */
  function tabStock(host) {
    const f = form([
      { key: 'stock_mode', label: t('طريقة البيع', 'Selling mode'), type: 'select',
        options: [{ value: 'stock', label: t('مخزون جاهز', 'From stock') }, { value: 'made_to_order', label: t('يصنع عند الطلب', 'Made to order') }] },
      { key: 'stock_qty', label: t('الكمية المتاحة', 'Stock qty'), type: 'number', min: 0 },
      { key: 'low_stock_at', label: t('تنبيه عند', 'Low stock at'), type: 'number', min: 0 },
      { key: 'made_in_days', label: t('مدة التصنيع (أيام)', 'Made in (days)'), type: 'number', min: 0 },
    ], p);
    const save = h('button', { class: 'btn btn-primary' }, t('احفظ', 'Save'));
    save.addEventListener('click', async () => {
      try {
        const v = f.read();
        p = await update('products', p.id, { ...v, updated_at: new Date().toISOString() });
        toast(t('اتحفظ', 'Saved'));
      } catch (e) { toast(errText(e), 'bad'); }
    });

    const delta = h('input', { type: 'number', placeholder: t('مثال: 5 أو -2', 'e.g. 5 or -2') });
    const reason = h('input', { type: 'text', placeholder: t('السبب: تصنيع جديد / جرد / تالف', 'Reason: restock / count / damage') });
    const apply = h('button', { class: 'btn btn-outline' }, t('تطبيق الحركة', 'Apply movement'));
    const log = h('div', { style: { marginTop: '18px' } });
    apply.addEventListener('click', async () => {
      if (isNew) { toast(t('احفظ المنتج الأول', 'Save the product first'), 'bad'); return; }
      const d = Number(delta.value);
      if (!d) { toast(t('اكتب كمية', 'Enter a quantity'), 'bad'); return; }
      apply.disabled = true;
      try {
        const next = (p.stock_qty ?? 0) + d;
        p = await update('products', p.id, { stock_qty: next, updated_at: new Date().toISOString() });
        await insert('inventory_movements', { product_id: p.id, delta: d, reason: reason.value || 'admin adjustment' });
        delta.value = ''; reason.value = '';
        toast(t(`المخزون بقى ${next}`, `Stock is now ${next}`));
        await paintLog();
      } catch (e) { toast(errText(e), 'bad'); } finally { apply.disabled = false; }
    });
    async function paintLog() {
      if (isNew) return;
      const { data: moves } = await select('inventory_movements', { eq: { product_id: p.id }, order: 'created_at', asc: false, limit: 20 });
      clear(log).append(
        h('div', { class: 'section-title' }, t('آخر حركات المخزون', 'Latest stock movements')),
        dataTable({
          rows: moves,
          columns: [
            { label: t('التاريخ', 'When'), render: (m) => dateStr(m.created_at) },
            { label: t('التغيير', 'Change'), num: true, render: (m) => h('strong', { style: { color: m.delta > 0 ? 'var(--ok)' : 'var(--bad)' } }, (m.delta > 0 ? '+' : '') + m.delta) },
            { label: t('السبب', 'Reason'), key: 'reason' },
          ],
          emptyText: t('مفيش حركات', 'No movements yet'),
        }));
    }
    host.append(h('div', { class: 'card' }, h('div', { class: 'card-h' }, h('h3', null, t('المخزون', 'Stock'))), f.node,
      h('div', { class: 'form-actions' }, save),
      h('div', { class: 'hr' }),
      h('div', { class: 'card-h' }, h('h3', null, t('تسجيل حركة مخزون', 'Record a stock movement'))),
      h('div', { style: { display: 'grid', gridTemplateColumns: '140px 1fr auto', gap: '10px' } }, delta, reason, apply),
      log));
    paintLog();
  }

  paintHead();
  paintTabs();
  paintBody();
}
