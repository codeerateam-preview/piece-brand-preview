import { select, insert, update, sb } from '../api.js?v=6';
import { h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, dateStr } from '../ui.js?v=6';

/* keys the storefront reads; the editor also allows any new key */
const KNOWN = {
  shipping: { ar: 'الشحن', en: 'Shipping' },
  payments: { ar: 'الدفع والمحافظ', en: 'Payments' },
  contact: { ar: 'التواصل والسوشيال', en: 'Contact and social' },
  store: { ar: 'بيانات المتجر', en: 'Store' },
};

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('إعدادات الموقع', 'Site settings'),
    t('الشحن، المحافظ، بيانات التواصل — كلها JSON والمتجر بيقراها مباشرة', 'Shipping, wallets, contact — stored as JSON and read by the store'),
    [h('button', { class: 'btn btn-primary', onClick: () => edit(null) }, t('+ إعداد جديد', '+ New setting'))]), box);

  async function draw() {
    const { data } = await select('site_settings', { order: 'key', asc: true });
    clear(box).append(h('div', { class: 'grid' }, ...data.map((s) => h('div', { class: 'card' },
      h('div', { class: 'card-h' },
        h('div', null, h('h3', null, KNOWN[s.key] ? t(KNOWN[s.key].ar, KNOWN[s.key].en) : s.key),
          h('div', { class: 'muted', style: { fontSize: '12px' } }, `${s.key} · ${dateStr(s.updated_at)}`)),
        h('button', { class: 'btn btn-outline btn-sm', onClick: () => edit(s) }, t('تعديل', 'Edit'))),
      h('pre', { style: { margin: '0', background: 'var(--cream)', border: '1px solid var(--line)', borderRadius: '10px', padding: '12px', fontSize: '12px', overflow: 'auto', maxHeight: '190px', direction: 'ltr', textAlign: 'left' } },
        JSON.stringify(s.value, null, 2)),
    ))));
  }

  function edit(s) {
    const f = form([
      { key: 'key', label: t('المفتاح', 'Key'), full: true, disabled: !!s, hint: t('زي shipping أو payments', 'e.g. shipping or payments') },
      { key: 'value', label: t('القيمة JSON', 'Value (JSON)'), type: 'json', full: true, rows: 14 },
    ], s || { value: {} });
    modal({
      title: s ? t(`تعديل ${s.key}`, `Edit ${s.key}`) : t('إعداد جديد', 'New setting'), wide: true, body: f.node,
      actions: [
        { label: t('إلغاء', 'Cancel') },
        { label: t('حفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          let v;
          try { v = f.read(); } catch (e) { throw new Error(t('JSON غير صحيح', 'Invalid JSON')); }
          if (!v.key) throw new Error(t('المفتاح مطلوب', 'Key is required'));
          const payload = { key: v.key, value: v.value, updated_at: new Date().toISOString() };
          const { error } = await sb.from('site_settings').upsert(payload, { onConflict: 'key' });
          if (error) throw error;
          toast(t('اتحفظ', 'Saved')); draw();
        } },
      ],
    });
  }

  await draw();
}
