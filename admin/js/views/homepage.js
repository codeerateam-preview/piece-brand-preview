import { select, insert, update, uploadMedia } from '../api.js?v=49';
import { h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, mediaUrl, icon, thumb, plainText } from '../ui.js?v=49';

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('الصفحة الرئيسية', 'Homepage sections'),
    t('نصوص وصور كل قسم في الرئيسية، وترتيب ظهوره', 'Text and imagery for each homepage section, and the order they appear in'),
    [h('button', { class: 'btn btn-primary', onClick: () => create() }, icon('plus', 'ico'), t('قسم جديد', 'New section'))]), box);

  const NAMES = {
    hero: ['الواجهة', 'Hero'],
    stats: ['أرقام المتجر', 'Store numbers'],
    why: ['ليه PIECE', 'Why PIECE'],
    featured: ['قطع مختارة', 'Featured pieces'],
    shop: ['تسوّق الكل', 'Shop all'],
    looks: ['تسوّق الطقم', 'Shop the look'],
    video: ['الفيديو', 'Video'],
    instagram: ['إنستجرام', 'Instagram'],
    reviews: ['آراء العملاء', 'Reviews'],
    marquee: ['الشريط المتحرك', 'Marquee'],
  };
  const nameOf = (key) => (NAMES[key] ? t(NAMES[key][0], NAMES[key][1]) : key);
  const plain = (v) => plainText(v, 0);

  async function draw() {
    clear(box).append(h('div', { class: 'loading' },
      h('div', { class: 'sk', style: { width: '100%' } }),
      h('div', { class: 'sk', style: { width: '82%' } })));
    const { data } = await select('homepage_sections', { order: 'sort', asc: true });
    clear(box).append(h('div', { class: 'grid' }, ...data.map((s) => h('div', { class: 'card' },
      h('div', { class: 'card-h' },
        h('div', { class: 'ident' },
          s.image_url ? thumb(s.image_url) : h('div', { class: 'thumb' }, icon('image', 'ico')),
          h('div', { style: { minWidth: 0 } },
            h('h3', { class: 'nw' }, plain(LANG === 'ar' ? s.title_ar : s.title_en) || nameOf(s.key)),
            h('div', { class: 'sub' }, `${t('ترتيب', 'sort')} ${s.sort ?? 0}`))),
        h('div', { style: { display: 'flex', gap: 'var(--s2)', alignItems: 'center' } },
          badge(s.is_visible ? t('ظاهر', 'visible') : t('مخفي', 'hidden'), s.is_visible ? 'green' : 'gray'),
          h('div', { class: 'row-actions' },
            h('button', {
              class: 'icon-btn', title: s.is_visible ? t('إخفاء', 'Hide') : t('إظهار', 'Show'),
              onClick: async (e) => {
                e.stopPropagation();
                try { await update('homepage_sections', s.id, { is_visible: !s.is_visible, updated_at: new Date().toISOString() }); draw(); }
                catch (err) { toast(errText(err), 'bad'); }
              },
            }, icon(s.is_visible ? 'eyeOff' : 'eye', 'ico')),
            h('button', { class: 'icon-btn', title: t('تعديل', 'Edit'), onClick: (e) => { e.stopPropagation(); edit(s); } },
              icon('pencil', 'ico'))))),
      h('p', { class: 'muted', style: { fontSize: 'var(--fs-13)', lineHeight: 1.7, margin: 0 } },
        plain((LANG === 'ar' ? s.subtitle_ar : s.subtitle_en) || (LANG === 'ar' ? s.body_ar : s.body_en)) || t('مفيش نص لسه', 'No text yet')),
    ))));
  }

  /* hero video: four separate uploads that merge into the row's settings */
  function heroVideoBlock(st, sync) {
    const rows = [
      { k: 'video_mobile', label: t('فيديو الموبايل (طولي)', 'Mobile video (portrait)'), accept: 'video/*' },
      { k: 'poster_mobile', label: t('صورة غلاف الموبايل', 'Mobile poster'), accept: 'image/*' },
      { k: 'video_desktop', label: t('فيديو الديسكتوب (عرضي)', 'Desktop video (landscape)'), accept: 'video/*' },
      { k: 'poster_desktop', label: t('صورة غلاف الديسكتوب', 'Desktop poster'), accept: 'image/*' },
    ];
    const wrap = h('div', { style: { marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--line, #e6e2d6)' } },
      h('div', { style: { fontWeight: 600, marginBottom: '4px' } }, t('فيديو الواجهة', 'Hero video')),
      h('div', { class: 'muted', style: { fontSize: 'var(--fs-13)', marginBottom: '8px', lineHeight: 1.7 } },
        t('لو رفعتي فيديو واحد بس، التاني بيفضل زي ما هو. ولو مرفعتيش حاجة، الفيديو الحالي بيفضل شغال.',
          'Upload only one and the other stays as it is. Upload nothing and the current video stays.')));

    rows.forEach((r) => {
      const state = h('div', { class: 'muted', style: { fontSize: 'var(--fs-13)', flex: '1 1 150px', minWidth: 0, wordBreak: 'break-all' } });
      const paint = () => {
        clear(state);
        const v = st[r.k];
        if (!v) state.append(t('بيستخدم الحالي', 'Using current'));
        else state.append(h('a', { href: v, target: '_blank', rel: 'noopener', style: { textDecoration: 'underline' } }, (v.split('/').pop() || v)));
      };
      paint();
      const input = h('input', { type: 'file', accept: r.accept, style: { display: 'none' } });
      const up = h('button', { class: 'btn btn-outline btn-sm', type: 'button' }, t('ارفع', 'Upload'));
      const rm = h('button', { class: 'btn btn-outline btn-sm', type: 'button' }, t('شيل', 'Remove'));
      up.addEventListener('click', () => input.click());
      input.addEventListener('change', async () => {
        const file = input.files[0]; if (!file) return;
        if (file.size > 50 * 1024 * 1024) {
          toast(t('الملف أكبر من 50 ميجا — صغريه الأول', 'File is over 50 MB — compress it first'), 'bad');
          input.value = ''; return;
        }
        up.disabled = true; const lbl = up.textContent; up.textContent = t('بيرفع…', 'Uploading…');
        try {
          const url = await uploadMedia(file, 'hero');
          st[r.k] = url; sync(); paint();
          toast(t('اترفع — اضغطي احفظ عشان يظهر على الموقع', 'Uploaded — press Save to put it on the site'));
        } catch (e) { toast(errText(e), 'bad'); }
        finally { up.disabled = false; up.textContent = lbl; input.value = ''; }
      });
      rm.addEventListener('click', () => {
        if (!st[r.k]) return;
        delete st[r.k]; sync(); paint();
        toast(t('اتشال — اضغطي احفظ', 'Removed — press Save'));
      });
      wrap.append(h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', padding: '6px 0' } },
        h('div', { style: { flex: '0 0 168px', fontSize: 'var(--fs-13)', fontWeight: 500 } }, r.label),
        state, up, rm, input));
    });
    return wrap;
  }

  /* hero items: more than one film or photo, each with a mobile and a desktop cut */
  function heroItemsBlock(st, sync) {
    const wrap = h('div', { style: { marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--line, #e6e2d6)' } });
    const list = h('div', { style: { display: 'grid', gap: '10px' } });
    const items = () => { if (!Array.isArray(st.hero_items)) st.hero_items = []; return st.hero_items; };
    const blank = () => ({ id: 'h' + Math.random().toString(36).slice(2, 9), type: 'video', enabled: true });

    const head = h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '4px' } },
      h('div', { style: { fontWeight: 600 } }, t('عناصر الواجهة', 'Hero items')),
      h('button', {
        class: 'btn btn-outline btn-sm', type: 'button',
        onClick: () => { items().push(blank()); sync(); paint(); }
      }, icon('plus', 'ico'), t('إضافة عنصر', 'Add item')));

    function slot(it, key, label, accept) {
      const state = h('div', { class: 'muted', style: { fontSize: 'var(--fs-13)', flex: '1 1 130px', minWidth: 0, wordBreak: 'break-all' } });
      const paintSlot = () => {
        clear(state);
        const v = it[key];
        if (!v) state.append(t('فاضي', 'Empty'));
        else state.append(h('a', { href: v, target: '_blank', rel: 'noopener', style: { textDecoration: 'underline' } }, (String(v).split('/').pop() || v)));
      };
      paintSlot();
      const input = h('input', { type: 'file', accept: accept, style: { display: 'none' } });
      const up = h('button', { class: 'btn btn-outline btn-sm', type: 'button' }, t('ارفع', 'Upload'));
      const rm = h('button', { class: 'btn btn-outline btn-sm', type: 'button' }, t('شيل', 'Remove'));
      up.addEventListener('click', () => input.click());
      input.addEventListener('change', async () => {
        const file = input.files[0]; if (!file) return;
        if (file.size > 50 * 1024 * 1024) { toast(t('الملف أكبر من 50 ميجا — صغريه الأول', 'File is over 50 MB — compress it first'), 'bad'); input.value = ''; return; }
        up.disabled = true; const lbl = up.textContent; up.textContent = t('بيرفع…', 'Uploading…');
        try {
          const url = await uploadMedia(file, 'hero');
          it[key] = url; sync(); paintSlot();
          toast(t('اترفع — اضغطي احفظ عشان يظهر', 'Uploaded — press Save to publish'));
        } catch (e) { toast(errText(e), 'bad'); }
        finally { up.disabled = false; up.textContent = lbl; input.value = ''; }
      });
      rm.addEventListener('click', () => { if (!it[key]) return; delete it[key]; sync(); paintSlot(); toast(t('اتشال — اضغطي احفظ', 'Removed — press Save')); });
      return h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', padding: '4px 0' } },
        h('div', { style: { flex: '0 0 150px', fontSize: 'var(--fs-13)', fontWeight: 500 } }, label),
        state, up, rm, input);
    }

    function card(it, i, arr) {
      const isVideo = it.type !== 'image';
      const body = h('div', { style: { display: 'grid', gap: '2px', marginTop: '8px' } });
      if (isVideo) {
        body.append(
          slot(it, 'video_mobile', t('فيديو الموبايل (طولي)', 'Mobile video (portrait)'), 'video/*'),
          slot(it, 'poster_mobile', t('غلاف الموبايل', 'Mobile poster'), 'image/*'),
          slot(it, 'video_desktop', t('فيديو الديسكتوب (عرضي)', 'Desktop video (landscape)'), 'video/*'),
          slot(it, 'poster_desktop', t('غلاف الديسكتوب', 'Desktop poster'), 'image/*'));
      } else {
        body.append(
          slot(it, 'image_mobile', t('صورة الموبايل (طولية)', 'Mobile image (portrait)'), 'image/*'),
          slot(it, 'image_desktop', t('صورة الديسكتوب (عرضية)', 'Desktop image (landscape)'), 'image/*'));
      }
      const move = (dir) => {
        const a = items(), j = i + dir;
        if (j < 0 || j >= a.length) return;
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        sync(); paint();
      };
      const toggle = h('input', { type: 'checkbox' });
      toggle.checked = it.enabled !== false;
      toggle.addEventListener('change', () => { it.enabled = toggle.checked; sync(); });
      const type = h('select', { style: { fontSize: 'var(--fs-13)' } },
        h('option', { value: 'video' }, t('فيديو', 'Video')),
        h('option', { value: 'image' }, t('صورة', 'Image')));
      type.value = isVideo ? 'video' : 'image';
      type.addEventListener('change', () => { it.type = type.value; sync(); paint(); });
      return h('div', { style: { border: '1px solid var(--line, #e6e2d6)', borderRadius: '10px', padding: '10px 12px' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
          h('div', { style: { fontWeight: 600, fontSize: 'var(--fs-13)' } }, t('عنصر', 'Item') + ' ' + (i + 1)),
          type,
          h('label', { style: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--fs-13)' } }, toggle, t('مفعّل', 'Enabled')),
          h('div', { style: { marginInlineStart: 'auto', display: 'flex', gap: '6px' } },
            h('button', { class: 'icon-btn', type: 'button', title: t('فوق', 'Up'), onClick: () => move(-1) }, icon('chevron', 'ico')),
            h('button', { class: 'icon-btn', type: 'button', title: t('تحت', 'Down'), onClick: () => move(1) }, icon('chevron', 'ico')),
            h('button', {
              class: 'icon-btn', type: 'button', title: t('حذف', 'Delete'),
              onClick: () => { const a = items(); a.splice(i, 1); sync(); paint(); }
            }, icon('trash', 'ico')))),
        body);
    }

    function paint() {
      clear(list);
      const arr = items();
      if (!arr.length) {
        list.append(h('div', { class: 'muted', style: { fontSize: 'var(--fs-13)', lineHeight: 1.7 } },
          t('مفيش عناصر — الفيلم الحالي تحت شغال زي ما هو.', 'No items — the single film below stays as it is.')));
      }
      arr.forEach((it, i) => list.append(card(it, i, arr)));
    }

    wrap.append(head,
      h('div', { class: 'muted', style: { fontSize: 'var(--fs-13)', marginBottom: '10px', lineHeight: 1.7 } },
        t('عنصر واحد = الواجهة ثابتة. عنصرين أو أكتر = بيتنقلوا بينهم كل ٦ ثواني.',
          'One item stays still. Two or more rotate every 6 seconds.')),
      list);
    paint();
    return wrap;
  }

  function create() {
    const f = form([
      { key: 'key', label: t('المفتاح', 'Key'), hint: 'hero, featured, why, shop, looks, video', full: true },
      { key: 'title_ar', label: t('العنوان عربي', 'Title (AR)') },
      { key: 'title_en', label: t('العنوان إنجليزي', 'Title (EN)') },
      { key: 'sort', label: t('الترتيب', 'Sort'), type: 'number' },
      { key: 'is_visible', label: t('ظاهر', 'Visible'), type: 'checkbox', full: true },
    ], { is_visible: true, sort: 0 });
    modal({
      title: t('قسم جديد', 'New section'), body: f.node,
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('إنشاء', 'Create'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          if (!v.key) throw new Error(t('لازم المفتاح', 'Key is required'));
          await insert('homepage_sections', { ...v, settings: {} });
          toast(t('اتعمل', 'Created')); draw();
        } },
      ],
    });
  }

  function edit(s) {
    const f = form([
      { type: 'section', label: t('العنوان', 'Heading') },
      { key: 'title_ar', label: t('عنوان عربي', 'Title (AR)') },
      { key: 'title_en', label: t('عنوان إنجليزي', 'Title (EN)') },
      { key: 'subtitle_ar', label: t('سطر فرعي عربي', 'Subtitle (AR)') },
      { key: 'subtitle_en', label: t('سطر فرعي إنجليزي', 'Subtitle (EN)') },
      { key: 'body_ar', label: t('نص عربي', 'Body (AR)'), type: 'textarea', rows: 4 },
      { key: 'body_en', label: t('نص إنجليزي', 'Body (EN)'), type: 'textarea', rows: 4 },
      { type: 'section', label: t('الصورة والزرار', 'Image and button') },
      { key: 'image_url', label: t('رابط الصورة', 'Image URL'), full: true },
      { key: 'cta_label_ar', label: t('نص الزرار عربي', 'Button (AR)') },
      { key: 'cta_label_en', label: t('نص الزرار إنجليزي', 'Button (EN)') },
      { key: 'cta_url', label: t('رابط الزرار', 'Button URL'), full: true },
      { key: 'sort', label: t('الترتيب', 'Sort'), type: 'number' },
      { key: 'is_visible', label: t('ظاهر', 'Visible'), type: 'checkbox' },
      { key: 'settings', label: t('إعدادات إضافية JSON', 'Extra settings (JSON)'), type: 'json', full: true, hint: t('زي عدد العناصر أو الوضع', 'e.g. item count or layout') },
    ], s);
    const body = h('div', null, f.node);
    const fileInput = h('input', { type: 'file', accept: 'image/*', style: { display: 'none' } });
    const uploadBtn = h('button', { class: 'btn btn-outline btn-sm', type: 'button' }, t('ارفع صورة من الجهاز', 'Upload an image'));
    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files[0]; if (!file) return;
      uploadBtn.disabled = true; uploadBtn.textContent = t('بيرفع…', 'Uploading…');
      try {
        const url = await uploadMedia(file, 'sections');
        f.inputs.image_url.value = url;
        toast(t('اترفعت، اضغط حفظ', 'Uploaded, now press Save'));
      } catch (e) { toast(errText(e), 'bad'); }
      finally { uploadBtn.disabled = false; uploadBtn.textContent = t('ارفع صورة من الجهاز', 'Upload an image'); }
    });
    body.append(h('div', { style: { marginTop: '10px' } }, uploadBtn, fileInput));

    if (s.key === 'hero') {
      let st;
      try { st = (s.settings && typeof s.settings === 'object') ? Object.assign({}, s.settings) : JSON.parse(f.inputs.settings.value || '{}'); }
      catch (e) { st = {}; }
      if (!st || typeof st !== 'object' || Array.isArray(st)) st = {};
      const sync = () => { try { f.inputs.settings.value = JSON.stringify(st, null, 2); } catch (e) { /* keep the object */ } };
      body.append(heroItemsBlock(st, sync));
      body.append(heroVideoBlock(st, sync));
    }

    modal({
      title: t(`تعديل قسم: ${s.key}`, `Edit section: ${s.key}`), wide: true, body,
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          v.updated_at = new Date().toISOString();
          await update('homepage_sections', s.id, v);
          toast(t('اتحفظ', 'Saved')); draw();
        } },
      ],
    });
  }

  await draw();
}
