import { select, update, insert, remove, sb } from '../api.js?v=36';
import { h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, dateStr, money, confirmDialog } from '../ui.js?v=36';

/* ---------------------------------------------------------------- shape
   Shipping lives in its own table (owned by the schema, written here):

   shipping_zones( id, name_ar, name_en, cost_egp numeric, governorates text[],
                   is_active bool, sort_order int )

   Everything else a customer reads is a site_settings row, one key per value,
   stored as a JSON string:
     payment_vodafone_number, payment_instapay_number, payment_instapay_address,
     payment_instapay_link, contact_link_hub
------------------------------------------------------------------------- */

const SETTING_FIELDS = [
  { key: 'payment_vodafone_number', label: ['رقم فودافون كاش', 'Vodafone Cash number'], ltr: true },
  { key: 'payment_instapay_number', label: ['رقم إنستاباي', 'InstaPay number'], ltr: true },
  { key: 'payment_instapay_address', label: ['عنوان إنستاباي', 'InstaPay address'], ltr: true },
  { key: 'payment_instapay_link', label: ['رابط دفع إنستاباي', 'InstaPay payment link'], ltr: true },
  { key: 'contact_link_hub', label: ['رابط التواصل (لينك هَب)', 'Contact link hub'], ltr: true },
];
const KNOWN = SETTING_FIELDS.map((f) => f.key);

async function readSettings() {
  const { data } = await select('site_settings', { order: 'key', asc: true });
  const map = {};
  for (const row of data) map[row.key] = row.value;
  return { map, rows: data };
}
async function writeSetting(key, value) {
  const { error } = await sb.from('site_settings').upsert(
    { key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) throw error;
}

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('إعدادات الموقع', 'Site settings'),
    t('الشحن والمحافظ وبيانات التواصل — المتجر بيقراها من هنا مباشرة، مش مكتوبة في الكود',
      'Shipping, wallets and contact details — the store reads them here, never hardcoded')), box);
  clear(box).append(h('div', { class: 'loading' }, '…'));

  let zones = [];
  let zonesError = null;
  try {
    const { data } = await select('shipping_zones', { order: 'sort_order', asc: true });
    zones = data;
  } catch (e) { zonesError = e; }

  const { map, rows } = await readSettings();
  const rest = rows.filter((r) => !KNOWN.includes(r.key));

  /* ---------------- shipping zones ---------------- */
  const shipCard = h('div', { class: 'card' });

  async function saveZone(z, patch) {
    try {
      await update('shipping_zones', z.id, patch);
      Object.assign(z, patch);
      toast(t('اتحفظ', 'Saved'), 'ok');
    } catch (e) { toast(errText(e), 'bad'); paintShipping(); }
  }

  function govEditor(z) {
    const wrap = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' } });
    const addInput = h('input', { type: 'text', placeholder: t('أضف محافظة', 'add governorate'),
      style: { width: '130px', padding: '4px 8px', fontSize: '12.5px' } });
    const add = async () => {
      const v = addInput.value.trim();
      if (!v) return;
      const next = [...(z.governorates || []), v];
      addInput.value = '';
      await saveZone(z, { governorates: next });
      paintShipping();
    };
    addInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    (z.governorates || []).forEach((g, i) => wrap.append(h('span', {
      class: 'badge gray', style: { gap: '6px', padding: '4px 8px' },
    }, g, h('button', {
      class: 'icon-btn', style: { fontSize: '13px', padding: '0 2px', lineHeight: '1' }, title: t('شيل', 'Remove'),
      onClick: async () => {
        const next = z.governorates.filter((_, j) => j !== i);
        await saveZone(z, { governorates: next });
        paintShipping();
      },
    }, '×'))));
    wrap.append(h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '2px', whiteSpace: 'nowrap' } },
      addInput, h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onClick: add }, '+')));
    return wrap;
  }

  function paintShipping() {
    if (zonesError) {
      clear(shipCard).append(
        h('div', { class: 'card-h' }, h('h3', null, t('الشحن', 'Shipping'))),
        h('p', { class: 'muted' }, t('جدول مناطق الشحن لسه مش موجود في قاعدة البيانات. محتاج يتعمل الأول (shipping_zones).',
          'The shipping zones table does not exist in the database yet. It needs creating first (shipping_zones).')),
        h('pre', { style: { background: 'var(--cream)', border: '1px solid var(--line)', borderRadius: '10px', padding: '12px', fontSize: '11.5px', overflow: 'auto', direction: 'ltr', textAlign: 'left' } },
          `create table shipping_zones (\n  id uuid primary key default gen_random_uuid(),\n  name_ar text not null,\n  name_en text not null,\n  cost_egp numeric(10,2) not null,\n  governorates text[] not null,\n  is_active boolean not null default true,\n  sort_order int not null default 0\n);`));
      return;
    }

    const rows = zones.map((z, idx) => {
      const nameAr = h('input', { type: 'text', value: z.name_ar || '', style: { minWidth: '165px' } });
      const nameEn = h('input', { type: 'text', value: z.name_en || '', style: { minWidth: '165px' } });
      const cost = h('input', { type: 'number', min: '0', step: 'any', value: z.cost_egp ?? '', style: { width: '90px' } });
      nameAr.addEventListener('blur', () => { if (nameAr.value !== z.name_ar) saveZone(z, { name_ar: nameAr.value.trim() }); });
      nameEn.addEventListener('blur', () => { if (nameEn.value !== z.name_en) saveZone(z, { name_en: nameEn.value.trim() }); });
      cost.addEventListener('blur', () => { if (Number(cost.value) !== Number(z.cost_egp)) saveZone(z, { cost_egp: Number(cost.value || 0) }); });
      const active = h('input', { type: 'checkbox' });
      active.checked = z.is_active !== false;
      active.addEventListener('change', () => saveZone(z, { is_active: active.checked }));
      return h('tr', null,
        h('td', null, nameAr),
        h('td', null, nameEn),
        h('td', { class: 'num' }, cost),
        h('td', null, govEditor(z)),
        h('td', null, h('label', { class: 'check' }, active, h('span', null, z.is_active !== false ? t('مفعّل', 'active') : t('موقوف', 'off')))),
        h('td', null, h('div', { style: { display: 'flex', gap: '2px' } },
          h('button', { class: 'btn btn-ghost btn-icon', title: t('فوق', 'Move up'), disabled: idx === 0,
            onClick: async () => { await swap(idx, idx - 1); } }, '↑'),
          h('button', { class: 'btn btn-ghost btn-icon', title: t('تحت', 'Move down'), disabled: idx === zones.length - 1,
            onClick: async () => { await swap(idx, idx + 1); } }, '↓'),
          h('button', { class: 'btn btn-ghost btn-icon', title: t('امسح', 'Delete'), onClick: async () => {
            if (!(await confirmDialog(t(`تحذف منطقة "${z.name_ar}"؟`, `Delete the zone "${z.name_en}"?`), { danger: true, label: t('امسح', 'Delete') }))) return;
            try { await remove('shipping_zones', z.id); zones = zones.filter((x) => x.id !== z.id); toast(t('اتحذفت', 'Deleted')); paintShipping(); }
            catch (e) { toast(errText(e), 'bad'); }
          } }, '🗑'))),
      );
    });

    async function swap(i, j) {
      const a = zones[i], b = zones[j];
      try {
        await update('shipping_zones', a.id, { sort_order: b.sort_order ?? j });
        await update('shipping_zones', b.id, { sort_order: a.sort_order ?? i });
        const { data } = await select('shipping_zones', { order: 'sort_order', asc: true });
        zones = data; paintShipping();
      } catch (e) { toast(errText(e), 'bad'); }
    }

    clear(shipCard).append(
      h('div', { class: 'card-h' },
        h('div', null,
          h('h3', null, t('مناطق الشحن', 'Shipping zones')),
          h('div', { class: 'muted', style: { fontSize: '12.5px' } },
            t('التكلفة بتتحدد من محافظة العميل. أي تعديل بيتحفظ على طول.', 'The cost comes from the customer governorate. Every edit saves immediately.'))),
        h('button', { class: 'btn btn-primary btn-sm', onClick: () => editZone(null) }, t('+ منطقة', '+ Zone'))),
      zones.length
        ? h('div', { class: 'table-wrap' }, h('table', null,
            h('thead', null, h('tr', null,
              h('th', null, t('الاسم عربي', 'Name (AR)')),
              h('th', null, t('الاسم إنجليزي', 'Name (EN)')),
              h('th', { class: 'num' }, t('التكلفة (ج.م)', 'Cost (EGP)')),
              h('th', null, t('المحافظات', 'Governorates')),
              h('th', null, t('الحالة', 'Active')),
              h('th', null, ''))),
            h('tbody', null, ...rows)))
        : h('p', { class: 'muted' }, t('مفيش مناطق شحن. ضيف أول منطقة.', 'No shipping zones yet. Add the first one.')),
    );
  }

  function editZone(z) {
    const govText = h('textarea', { rows: 4, placeholder: t('كل محافظة في سطر', 'one governorate per line') });
    govText.value = (z?.governorates || []).join('\n');
    const f = form([
      { key: 'name_ar', label: t('الاسم عربي', 'Name (Arabic)') },
      { key: 'name_en', label: t('الاسم إنجليزي', 'Name (English)') },
      { key: 'cost_egp', label: t('التكلفة بالجنيه', 'Cost (EGP)'), type: 'number', min: 0 },
      { key: 'sort_order', label: t('الترتيب', 'Sort order'), type: 'number' },
    ], z || { cost_egp: 0, sort_order: zones.length });
    const body = h('div', null, f.node,
      h('label', { class: 'field full', style: { marginTop: '12px' } },
        h('span', null, t('المحافظات اللي بتغطيها', 'Governorates it covers')), govText));
    modal({
      title: z ? t('تعديل منطقة', 'Edit zone') : t('منطقة جديدة', 'New zone'), wide: true, body,
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          const v = f.read();
          v.governorates = govText.value.split('\n').map((s) => s.trim()).filter(Boolean);
          if (!v.name_ar || !v.name_en) throw new Error(t('الاسم مطلوب', 'Both names are required'));
          if (z) await update('shipping_zones', z.id, v);
          else await insert('shipping_zones', v);
          const { data } = await select('shipping_zones', { order: 'sort_order', asc: true });
          zones = data; toast(t('اتحفظ', 'Saved')); paintShipping();
        } },
      ],
    });
  }

  /* ---------------- payments + contact ---------------- */
  const payCard = h('div', { class: 'card' });
  const payInputs = {};
  const fields = SETTING_FIELDS.map((f) => {
    const input = h('input', { type: 'text', dir: f.ltr ? 'ltr' : 'auto' });
    input.value = map[f.key] ?? '';
    payInputs[f.key] = input;
    return h('label', { class: 'field' }, h('span', null, t(f.label[0], f.label[1])), input);
  });
  const savePay = h('button', { class: 'btn btn-primary' }, t('احفظ البيانات', 'Save details'));
  savePay.addEventListener('click', async () => {
    savePay.disabled = true;
    try {
      for (const f of SETTING_FIELDS) await writeSetting(f.key, payInputs[f.key].value.trim());
      toast(t('اتحفظت', 'Saved'));
    } catch (e) { toast(errText(e), 'bad'); } finally { savePay.disabled = false; }
  });
  payCard.append(
    h('div', { class: 'card-h' },
      h('div', null,
        h('h3', null, t('بيانات الدفع والتواصل', 'Payment and contact details')),
        h('div', { class: 'muted', style: { fontSize: '12.5px' } },
          t('المتجر بيقرا القيم دي من هنا. لو غيّرتي رقم، بيتغير في كل الصفحات.',
            'The store reads these values from here. Change a number once and it changes everywhere.')))),
    h('div', { class: 'form-grid' }, ...fields),
    h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginTop: '16px' } }, savePay),
  );

  /* ---------------- any other settings ---------------- */
  const otherCard = h('div', { class: 'card' });
  function paintOthers() {
    clear(otherCard).append(
      h('div', { class: 'card-h' },
        h('h3', null, t('إعدادات أخرى', 'Other settings')),
        h('button', { class: 'btn btn-outline btn-sm', onClick: () => editOther(null) }, t('+ إعداد', '+ Setting'))),
      rest.length
        ? h('div', { class: 'grid', style: { gap: '12px' } }, ...rest.map((s) => h('div', null,
            h('div', { class: 'card-h', style: { marginBottom: '6px' } },
              h('div', null, h('strong', null, s.key), h('span', { class: 'cell-sub' }, ' · ' + dateStr(s.updated_at))),
              h('button', { class: 'btn btn-ghost btn-sm', onClick: () => editOther(s) }, t('تعديل', 'Edit'))),
            h('pre', { style: { margin: '0', background: 'var(--cream)', border: '1px solid var(--line)', borderRadius: '10px', padding: '10px', fontSize: '11.5px', overflow: 'auto', maxHeight: '110px', direction: 'ltr', textAlign: 'left' } },
              JSON.stringify(s.value, null, 2)))))
        : h('p', { class: 'muted' }, t('مفيش إعدادات تانية', 'No other settings')),
    );
  }
  function editOther(s) {
    const f = form([
      { key: 'key', label: t('المفتاح', 'Key'), full: true, disabled: !!s },
      { key: 'value', label: t('القيمة JSON', 'Value (JSON)'), type: 'json', full: true, rows: 10 },
    ], s || { value: '' });
    modal({
      title: s ? t(`تعديل ${s.key}`, `Edit ${s.key}`) : t('إعداد جديد', 'New setting'), wide: true, body: f.node,
      actions: [
        { label: t('بلاش', 'Cancel') },
        { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          let v;
          try { v = f.read(); } catch (e) { throw new Error(t('JSON غير صحيح', 'Invalid JSON')); }
          if (!v.key && s) v.key = s.key;   // the key field is disabled when editing, so read() drops it
          if (!v.key) throw new Error(t('لازم المفتاح', 'Key is required'));
          await writeSetting(v.key, v.value);
          const fresh = await readSettings();
          rest.length = 0; rest.push(...fresh.rows.filter((r) => !KNOWN.includes(r.key)));
          toast(t('اتحفظ', 'Saved')); paintOthers();
        } },
      ],
    });
  }

  paintShipping();
  paintOthers();
  clear(box).append(h('div', { class: 'grid', style: { gap: '16px' } }, shipCard, payCard, otherCard));
}
