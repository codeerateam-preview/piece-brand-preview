import { select, update, insert } from '../api.js?v=11';
import { h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, dateStr } from '../ui.js?v=11';

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('الصفحات', 'Pages'), t('من نحن، الأسئلة، الشحن، الاسترجاع، تواصل معنا', 'About, FAQ, shipping, returns, contact'),
    [h('button', { class: 'btn btn-primary', onClick: () => create() }, t('+ صفحة جديدة', '+ New page'))]), box);

  async function draw() {
    const { data } = await select('pages', { order: 'slug', asc: true });
    clear(box).append(h('div', { class: 'grid grid-2' }, ...data.map((p) => h('div', { class: 'card' },
      h('div', { class: 'card-h' },
        h('div', null, h('h3', null, LANG === 'ar' ? p.title_ar : p.title_en), h('div', { class: 'muted', style: { fontSize: '12px' } }, `/${p.slug}`)),
        h('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } },
          badge(p.is_published ? t('منشورة', 'published') : t('مسودة', 'draft'), p.is_published ? 'green' : 'amber'),
          h('button', { class: 'btn btn-outline btn-sm', onClick: () => edit(p) }, t('تعديل', 'Edit')))),
      h('p', { class: 'muted', style: { fontSize: '13px', maxHeight: '80px', overflow: 'hidden' } },
        ((LANG === 'ar' ? p.body_ar : p.body_en) || '').slice(0, 200) || '—'),
      h('div', { class: 'muted', style: { fontSize: '11.5px' } }, t('آخر تحديث', 'Updated') + ' ' + dateStr(p.updated_at)),
    ))));
  }

  function create() {
    const f = form([
      { key: 'slug', label: t('الرابط', 'Slug'), hint: 'about, faq, shipping, returns, contact', full: true },
      { key: 'title_ar', label: t('العنوان عربي', 'Title (AR)') },
      { key: 'title_en', label: t('العنوان إنجليزي', 'Title (EN)') },
      { key: 'is_published', label: t('منشورة', 'Published'), type: 'checkbox', full: true },
    ], { is_published: true });
    modal({
      title: t('صفحة جديدة', 'New page'), body: f.node,
      actions: [
        { label: t('إلغاء', 'Cancel') },
        { label: t('إنشاء', 'Create'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          if (!v.slug || !v.title_ar || !v.title_en) throw new Error(t('الرابط والعنوان مطلوبين', 'Slug and titles are required'));
          await insert('pages', v);
          toast(t('اتعملت', 'Created')); draw();
        } },
      ],
    });
  }

  function edit(p) {
    const f = form([
      { key: 'title_ar', label: t('العنوان عربي', 'Title (AR)') },
      { key: 'title_en', label: t('العنوان إنجليزي', 'Title (EN)') },
      { key: 'body_ar', label: t('المحتوى عربي', 'Body (AR)'), type: 'textarea', rows: 12 },
      { key: 'body_en', label: t('المحتوى إنجليزي', 'Body (EN)'), type: 'textarea', rows: 12 },
      { key: 'seo_title', label: t('عنوان SEO', 'SEO title'), full: true },
      { key: 'seo_description', label: t('وصف SEO', 'SEO description'), type: 'textarea', rows: 2 },
      { key: 'is_published', label: t('منشورة', 'Published'), type: 'checkbox', full: true },
    ], p);
    modal({
      title: t(`تعديل صفحة: ${p.slug}`, `Edit page: ${p.slug}`), wide: true, body: f.node,
      actions: [
        { label: t('إلغاء', 'Cancel') },
        { label: t('حفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          v.updated_at = new Date().toISOString();
          await update('pages', p.id, v);
          toast(t('اتحفظت', 'Saved')); draw();
        } },
      ],
    });
  }

  await draw();
}
