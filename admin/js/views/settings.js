import { select, update, insert, remove, sb } from '../api.js?v=48';
import {
  h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, money, confirmDialog,
  icon, num, thumb,
} from '../ui.js?v=48';

/* ---------------------------------------------------------------- shape
   Shipping lives in its own table (owned by the schema, written here):

   shipping_zones( id, name_ar, name_en, cost_egp numeric, governorates text[],
                   is_active bool, sort_order int )

   Everything else a customer reads is a site_settings row, one key per value,
   stored as a JSON string.
------------------------------------------------------------------------- */

const SETTING_FIELDS = [
  { key: 'payment_vodafone_number', label: ['رقم فودافون كاش', 'Vodafone Cash number'], ltr: true, icon: 'money' },
  { key: 'payment_instapay_number', label: ['رقم إنستاباي', 'InstaPay number'], ltr: true, icon: 'money' },
  { key: 'payment_instapay_address', label: ['عنوان إنستاباي', 'InstaPay address'], ltr: true, icon: 'mail' },
  { key: 'payment_instapay_link', label: ['رابط دفع إنستاباي', 'InstaPay payment link'], ltr: true, icon: 'external' },
  { key: 'contact_link_hub', label: ['رابط التواصل (لينك هَب)', 'Contact link hub'], ltr: true, icon: 'external' },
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
  el.append(pageHead(
    t('إعدادات الموقع', 'Site settings'),
    t('الشحن والمحافظ وبيانات التواصل — المتجر بيقراها من هنا مباشرة، مش مكتوبة في الكود',
      'Shipping, wallets and contact details — the store reads them here, never hardcoded')),
    box);
  clear(box).append(h('div', { class: 'loading' },
    h('div', { class: 'sk', style: { width: '100%' } }),
    h('div', { class: 'sk', style: { width: '72%' } })));

  let zones = [];
  let zonesError = null;
  try {
    const { data } = await select('shipping_zones', { order: 'sort_order', asc: true });
    zones = data;
  } catch (e) { zonesError = e; }

  const { map, rows: settingRows } = await readSettings();
  const rest = settingRows.filter((r) => !KNOWN.includes(r.key));

  /* ---------------- payment + contact ---------------- */
  function paymentCard() {
    const fields = SETTING_FIELDS.map((f) => {
      const input = h('input', { type: 'text', dir: f.ltr ? 'ltr' : 'rtl', value: map[f.key] ?? '' });
      const saved = h('span', { class: 'cell-sub', style: { opacity: 0, transition: 'opacity .15s' } }, t('اتحفظ', 'saved'));
      input.addEventListener('blur', async () => {
        const v = input.value.trim();
        if (v === String(map[f.key] ?? '')) return;
        try {
          await writeSetting(f.key, v);
          map[f.key] = v;
          saved.style.opacity = 1;
          setTimeout(() => { saved.style.opacity = 0; }, 1600);
        } catch (e) { toast(errText(e), 'bad'); }
      });
      return h('label', { class: 'field' },
        h('span', { class: 'field-label' }, icon(f.icon, 'ico'), t(f.label[0], f.label[1])),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--s2)' } }, input, saved));
    });
    return h('div', { class: 'card' },
      h('div', { class: 'card-h' },
        h('div', null,
          h('h3', null, t('الدفع والتواصل', 'Payment and contact')),
          h('div', { class: 'sub' }, t('المتجر بيعرض الأرقام دي للعميل في الشيك أوت.', 'The store shows these to the customer at checkout.')))),
      h('div', { class: 'form-grid' }, ...fields),
      h('p', { class: 'muted', style: { fontSize: 'var(--fs-12)', margin: 'var(--s3) 0 0' } },
        t('الحفظ تلقائي أول ما تسيبي الخانة.', 'Saves by itself as soon as you leave the field.')));
  }

  /* ---------------- flash sale + best sellers ---------------- */
  function salesCard() {
    const flash = (map.flash_sale && typeof map.flash_sale === 'object') ? map.flash_sale : { enabled: true, duration_hours: 24 };
    const best = (map.best_sellers && typeof map.best_sellers === 'object') ? map.best_sellers : { enabled: true, limit: 8 };
    const save = async (key, value) => {
      try { await writeSetting(key, value); map[key] = value; toast(t('اتحفظ', 'Saved')); }
      catch (e) { toast(errText(e), 'bad'); }
    };
    const onOff = (key, obj) => {
      const input = h('input', { type: 'checkbox' });
      input.checked = obj.enabled !== false;
      input.addEventListener('change', () => save(key, { ...obj, enabled: input.checked }));
      return h('label', { class: 'field', style: { display: 'flex', alignItems: 'center', gap: '10px' } },
        input, h('span', { class: 'field-label', style: { margin: 0 } }, t('السكشن ظاهر', 'Section is on')));
    };
    const numberField = (key, obj, prop, label, min) => {
      const input = h('input', { type: 'number', min, step: 1, value: obj[prop] ?? '' });
      input.addEventListener('blur', () => {
        const v = input.value === '' ? null : Number(input.value);
        save(key, { ...obj, [prop]: v });
      });
      return h('label', { class: 'field' }, h('span', { class: 'field-label' }, label), input);
    };
    return h('div', { class: 'card' },
      h('div', { class: 'card-h' },
        h('div', null,
          h('h3', null, t('فلاش سيل والأكثر مبيعاً', 'Flash sale and best sellers')),
          h('div', { class: 'sub' }, t('لو السكشن مقفول أو مفيش قطع، مابيظهرش للعميل خالص.',
            'A section that is off, or has no pieces, never shows to the customer.')))),
      h('div', { class: 'form-grid' },
        onOff('flash_sale', flash),
        numberField('flash_sale', flash, 'duration_hours', t('مدة الفلاش (ساعات)', 'Flash length (hours)'), 1),
        onOff('best_sellers', best),
        numberField('best_sellers', best, 'limit', t('أقصى عدد قطع', 'Max pieces'), 1)),
      h('p', { class: 'muted', style: { fontSize: 'var(--fs-12)', margin: 'var(--s3) 0 0' } },
        t('سعر الفلاش ووقته لكل قطعة من صفحة المنتج. اليدوي في الأكثر مبيعاً بيكسب الأوتوماتيك.',
          'Per-piece flash price and window live on the product page. A manual best-seller rank beats the automatic list.')));
  }

  /* ---------------- shipping ---------------- */
  function shippingCard() {
    const card = h('div', { class: 'card flush' });
    const head = h('div', { class: 'card-h' },
      h('div', null,
        h('h3', null, t('مناطق الشحن', 'Shipping zones')),
        h('div', { class: 'sub' }, t('كل منطقة بتحمل سعرها وقايمة المحافظات اللي بتغطيها.', 'Each zone carries its own price and the governorates it covers.'))),
      h('button', { class: 'btn btn-outline btn-sm', onClick: () => editZone(null) }, icon('plus', 'ico'), t('منطقة', 'Zone')));

    function paint() {
      clear(card);
      card.append(head);
      if (zonesError) {
        card.append(h('div', { class: 'empty' },
          h('div', { class: 'cell-main' }, t('جدول مناطق الشحن مش موجود في قاعدة البيانات.', 'The shipping_zones table is missing.')),
          h('p', null, t('لازم يتعمل الأول قبل ما الشحن يشتغل.', 'It has to exist before shipping works.'))));
        return;
      }
      if (!zones.length) {
        card.append(h('div', { class: 'empty' },
          h('div', { class: 'cell-main' }, t('مفيش مناطق شحن', 'No shipping zones')),
          h('p', null, t('من غير منطقة واحدة، الشيك أوت مش هيحسب شحن.', 'Without a zone, checkout cannot price delivery.')),
          h('button', { class: 'btn btn-primary', onClick: () => editZone(null) }, icon('plus', 'ico'), t('أول منطقة', 'First zone'))));
        return;
      }
      card.append(h('div', { class: 'table-wrap', style: { border: 0, borderRadius: 0 } }, h('table', null,
        h('thead', null, h('tr', null,
          h('th', null, t('المنطقة', 'Zone')),
          h('th', { class: 'num' }, t('السعر', 'Cost')),
          h('th', null, t('المحافظات', 'Governorates')),
          h('th', null, t('الحالة', 'Status')),
          h('th', null, ''))),
        h('tbody', null, ...zones.map((z) => h('tr', null,
          h('td', { class: 'cell-ident' }, h('div', { class: 'ident' },
            h('div', { class: 'thumb' }, icon('inventory', 'ico')),
            h('div', { style: { minWidth: 0 } },
              h('div', { class: 't' }, LANG === 'ar' ? z.name_ar : z.name_en),
              h('div', { class: 's' }, LANG === 'ar' ? z.name_en : z.name_ar)))),
          h('td', { class: 'num' }, money(z.cost_egp)),
          h('td', null, h('div', { class: 'chip-row' },
            ...(z.governorates || []).slice(0, 4).map((g) => h('span', { class: 'chip' }, g)),
            (z.governorates || []).length > 4 ? h('span', { class: 'chip more' }, `+${num(z.governorates.length - 4)}`) : null)),
          h('td', null, badge(z.is_active !== false ? t('مفعّلة', 'active') : t('موقوفة', 'off'),
            z.is_active !== false ? 'green' : 'gray')),
          h('td', { class: 'cell-actions' }, h('div', { class: 'row-actions' },
            h('button', { class: 'icon-btn', title: t('تعديل', 'Edit'), onClick: () => editZone(z) }, icon('pencil', 'ico')),
            h('button', { class: 'icon-btn', title: t('امسح', 'Delete'), onClick: async () => {
              if (!(await confirmDialog(t(`تحذف منطقة ${z.name_ar}؟`, `Delete zone ${z.name_en}?`),
                { danger: true, label: t('امسح', 'Delete') }))) return;
              try { await remove('shipping_zones', z.id); zones = zones.filter((x) => x.id !== z.id); toast(t('اتحذفت', 'Deleted')); paint(); }
              catch (e) { toast(errText(e), 'bad'); }
            } }, icon('trash', 'ico'))))))))));
    }

    function editZone(z) {
      const f = form([
        { key: 'name_ar', label: t('الاسم بالعربي', 'Name (Arabic)') },
        { key: 'name_en', label: t('الاسم بالإنجليزي', 'Name (English)') },
        { key: 'cost_egp', label: t('سعر الشحن (جنيه)', 'Shipping cost (EGP)'), type: 'number', min: 0 },
        { key: 'sort_order', label: t('الترتيب', 'Sort'), type: 'number' },
        { key: 'governorates', label: t('المحافظات', 'Governorates'), type: 'textarea', rows: 6, full: true,
          hint: t('محافظة في كل سطر، أو بينهم فاصلة', 'one per line, or comma separated') },
        { key: 'is_active', label: t('مفعّلة', 'Active'), type: 'checkbox', full: true },
      ], {
        ...(z || { is_active: true, cost_egp: 0, sort_order: zones.length * 10 }),
        governorates: (z?.governorates || []).join('\n'),
      });
      modal({
        title: z ? t(`تعديل منطقة ${z.name_ar}`, `Edit zone ${z.name_en}`) : t('منطقة شحن جديدة', 'New shipping zone'),
        body: f.node,
        actions: [
          { label: t('بلاش', 'Cancel') },
          { label: t('احفظ', 'Save'), class: 'btn-primary', onClick: async () => {
            const v = f.read();
            v.governorates = String(v.governorates || '')
              .split(/[\n,،]+/).map((x) => x.trim()).filter(Boolean);
            if (!v.name_ar || !v.name_en) throw new Error(t('الاسم مطلوب', 'A name is required'));
            if (z) {
              const saved = await update('shipping_zones', z.id, v);
              zones = zones.map((x) => (x.id === z.id ? saved : x));
            } else {
              const saved = await insert('shipping_zones', v);
              zones = [...zones, saved];
            }
            toast(t('اتحفظ', 'Saved'));
            paint();
          } },
        ],
      });
    }

    paint();
    return card;
  }

  /* ---------------- other keys ---------------- */
  function otherCard() {
    if (!rest.length) return null;
    return h('div', { class: 'card' },
      h('div', { class: 'card-h' },
        h('div', null,
          h('h3', null, t('مفاتيح تانية', 'Other settings')),
          h('div', { class: 'sub' }, t('أي مفتاح في site_settings المتجر بيقراه.', 'Any other site_settings key the store reads.')))),
      h('div', null, ...rest.map((r) => {
        const input = h('input', { type: 'text', value: r.value ?? '', dir: 'ltr' });
        input.addEventListener('blur', async () => {
          if (input.value === String(r.value ?? '')) return;
          try { await writeSetting(r.key, input.value); r.value = input.value; toast(t('اتحفظ', 'Saved')); }
          catch (e) { toast(errText(e), 'bad'); }
        });
        return h('label', { class: 'field', style: { marginBottom: 'var(--s3)' } },
          h('span', { style: { fontFamily: 'var(--mono)' } }, r.key), input);
      })));
  }

  clear(box).append(
    h('div', { class: 'grid', style: { gap: 'var(--s5)' } },
      paymentCard(),
      salesCard(),
      shippingCard(),
      otherCard()));
}
