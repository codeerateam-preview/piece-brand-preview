import { select, insert, update, uploadMedia } from '../api.js?v=43';
import { h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, mediaUrl, icon, thumb, plainText } from '../ui.js?v=43';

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
            h('div', { class: 'sub', style: { fontFamily: 'var(--mono)' } }, `${s.key} · ${t('ترتيب', 'sort')} ${s.sort ?? 0}`))),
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
