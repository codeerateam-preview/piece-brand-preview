import { select, update, sb, insert } from '../api.js?v=8';
import { h, t, LANG, badge, pageHead, form, modal, toast, errText, clear, dateStr, money, confirmDialog } from '../ui.js?v=8';

/* ---------------------------------------------------------------- shape
   Two keys in site_settings, both plain JSON so the storefront and the cart
   read the same rows the dashboard writes:

   shipping = { currency, zones: [ { id, name_ar, name_en, cost, governorates[], is_active } ] }
   payments = { vodafone_cash:{ number, name }, instapay:{ number, address, link, name }, note }

   Governorates are matched by exact Arabic name, so the checkout finds the
   first active zone whose governorates list contains the customer's pick.
------------------------------------------------------------------------- */

const DEFAULT_SHIPPING = {
  currency: 'EGP',
  zones: [
    { id: 'cairo-giza', name_ar: 'القاهرة والجيزة', name_en: 'Cairo & Giza', cost: 65,
      governorates: ['القاهرة', 'الجيزة'], is_active: true },
    { id: 'alex-delta', name_ar: 'الإسكندرية والدلتا', name_en: 'Alexandria & the Delta', cost: 85,
      governorates: ['الإسكندرية', 'البحيرة', 'كفر الشيخ', 'الغربية', 'المنوفية', 'الدقهلية', 'الشرقية', 'دمياط', 'بورسعيد', 'الإسماعيلية'],
      is_active: true },
    { id: 'upper-egypt', name_ar: 'الصعيد والمحافظات البعيدة', name_en: 'Upper Egypt & distant governorates', cost: 105,
      governorates: ['بني سويف', 'الفيوم', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'مطروح', 'شمال سيناء', 'جنوب سيناء', 'الوادي الجديد'],
      is_active: true },
  ],
};

const DEFAULT_PAYMENTS = {
  vodafone_cash: { number: '01070245860', name: 'PIECE' },
  instapay: { number: '01070245860', address: 'hanaavizaal-ahly1@instapay', link: 'https://ipn.eg/S/hanaavizaal-ahly1/instapay/1djIdc', name: 'PIECE' },
  note: '',
};

async function readSetting(key) {
  const { data } = await select('site_settings', { eq: { key } });
  return data[0] || null;
}
async function writeSetting(key, value) {
  const { error } = await sb.from('site_settings').upsert(
    { key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) throw error;
}

export async function render(el, params, ctx) {
  const box = h('div');
  el.append(pageHead(t('إعدادات الموقع', 'Site settings'),
    t('الشحن والمحافظ وبيانات الدفع — المتجر بيقراها من هنا مباشرة', 'Shipping, wallets and payment details — the store reads them from here')), box);
  clear(box).append(h('div', { class: 'loading' }, '…'));

  const [shipRow, payRow, others] = await Promise.all([
    readSetting('shipping'), readSetting('payments'),
    select('site_settings', { order: 'key', asc: true }),
  ]);

  const zones = (shipRow?.value?.zones || []).slice();
  const payments = payRow?.value || null;
  const rest = others.data.filter((s) => s.key !== 'shipping' && s.key !== 'payments');

  /* ---------------- shipping ---------------- */
  const shipCard = h('div', { class: 'card' });
  function paintShipping() {
    const rows = h('tbody');
    const collect = [];
    zones.forEach((z, i) => {
      const nameAr = h('input', { type: 'text', value: z.name_ar || '' });
      const nameEn = h('input', { type: 'text', value: z.name_en || '' });
      const cost = h('input', { type: 'number', min: '0', step: 'any', value: z.cost ?? '' , style: { width: '90px' } });
      const govs = h('input', { type: 'text', value: (z.governorates || []).join('، ') });
      const active = h('input', { type: 'checkbox' }); active.checked = z.is_active !== false;
      collect.push({ id: z.id || `zone-${Date.now()}-${i}`, nameAr, nameEn, cost, govs, active });
      rows.append(h('tr', null,
        h('td', null, nameAr),
        h('td', null, nameEn),
        h('td', { class: 'num' }, cost),
        h('td', null, govs, h('div', { class: 'cell-sub' }, t('المحافظات بينهم فاصلة', 'governorates separated by commas'))),
        h('td', null, h('label', { class: 'check' }, active, h('span', null, t('مفعّل', 'active')))),
        h('td', null, h('button', { class: 'btn btn-ghost btn-icon', title: t('حذف', 'Delete'), onClick: () => {
          zones.splice(i, 1); paintShipping();
        } }, '🗑')),
      ));
    });

    const save = h('button', { class: 'btn btn-primary' }, t('حفظ الشحن', 'Save shipping'));
    save.addEventListener('click', async () => {
      save.disabled = true;
      try {
        const next = collect.map((r) => ({
          id: r.id,
          name_ar: r.nameAr.value.trim(),
          name_en: r.nameEn.value.trim(),
          cost: Number(r.cost.value || 0),
          governorates: r.govs.value.split(/[,،]/).map((s) => s.trim()).filter(Boolean),
          is_active: r.active.checked,
        }));
        if (next.some((z) => !z.name_ar || !z.name_en)) throw new Error(t('كل منطقة محتاجة اسم بالعربي والإنجليزي', 'Every zone needs an Arabic and an English name'));
        await writeSetting('shipping', { currency: shipRow?.value?.currency || 'EGP', zones: next });
        toast(t('اتحفظ الشحن', 'Shipping saved'));
        zones.length = 0; zones.push(...next);
        paintShipping();
      } catch (e) { toast(errText(e), 'bad'); } finally { save.disabled = false; }
    });

    clear(shipCard).append(
      h('div', { class: 'card-h' },
        h('div', null,
          h('h3', null, t('الشحن', 'Shipping')),
          h('div', { class: 'muted', style: { fontSize: '12.5px' } },
            t('كل منطقة بسعرها، وال checkout بيختار المنطقة من محافظة العميل', 'Each zone has its own price; checkout picks the zone from the customer governorate'))),
        h('div', { style: { display: 'flex', gap: '8px' } },
          !zones.length ? h('button', { class: 'btn btn-outline btn-sm', onClick: () => { zones.push(...JSON.parse(JSON.stringify(DEFAULT_SHIPPING.zones))); paintShipping(); } },
            t('القيم الافتراضية', 'Add default zones')) : null,
          h('button', { class: 'btn btn-outline btn-sm', onClick: () => {
            zones.push({ id: `zone-${Date.now()}`, name_ar: '', name_en: '', cost: 0, governorates: [], is_active: true });
            paintShipping();
          } }, t('+ منطقة', '+ Zone')))),
      zones.length
        ? h('div', { class: 'table-wrap' }, h('table', null,
            h('thead', null, h('tr', null,
              h('th', null, t('الاسم عربي', 'Name (AR)')),
              h('th', null, t('الاسم إنجليزي', 'Name (EN)')),
              h('th', { class: 'num' }, t('التكلفة', 'Cost')),
              h('th', null, t('المحافظات', 'Governorates')),
              h('th', null, t('الحالة', 'Active')),
              h('th', null, ''))),
            rows))
        : h('p', { class: 'muted' }, t('مفيش مناطق شحن لسه. ضيف منطقة أو ابدأ بالقيم الافتراضية.', 'No shipping zones yet. Add one, or start from the defaults.')),
      h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginTop: '14px' } }, save),
      shipRow ? h('div', { class: 'muted', style: { fontSize: '11.5px', marginTop: '8px' } }, t('آخر تحديث', 'Updated') + ' ' + dateStr(shipRow.updated_at)) : null,
    );
  }
  paintShipping();

  /* ---------------- payments ---------------- */
  const payCard = h('div', { class: 'card' });
  function paintPayments() {
    const p = payments || DEFAULT_PAYMENTS;
    const f = form([
      { type: 'section', label: t('فودافون كاش', 'Vodafone Cash') },
      { key: 'vc_number', label: t('الرقم', 'Number'), hint: t('اللي العميل بيحوّل عليه', 'the number customers send to') },
      { key: 'vc_name', label: t('الاسم المسجل', 'Account name') },
      { type: 'section', label: t('إنستاباي', 'InstaPay') },
      { key: 'ip_number', label: t('رقم الموبايل', 'Phone number') },
      { key: 'ip_address', label: t('عنوان إنستاباي', 'InstaPay address') },
      { key: 'ip_link', label: t('رابط الدفع', 'Payment link'), full: true },
      { key: 'note', label: t('ملاحظة للعميل', 'Note to the customer'), type: 'textarea', rows: 2,
        hint: t('اختيارية، بتظهر جوه صفحة الدفع', 'optional, shown on the payment step') },
    ], {
      vc_number: p.vodafone_cash?.number, vc_name: p.vodafone_cash?.name,
      ip_number: p.instapay?.number, ip_address: p.instapay?.address, ip_link: p.instapay?.link,
      note: p.note,
    });

    const save = h('button', { class: 'btn btn-primary' }, t('حفظ بيانات الدفع', 'Save payment details'));
    save.addEventListener('click', async () => {
      save.disabled = true;
      try {
        const v = f.read();
        const value = {
          vodafone_cash: { number: v.vc_number || '', name: v.vc_name || '' },
          instapay: { number: v.ip_number || '', address: v.ip_address || '', link: v.ip_link || '', name: p.instapay?.name || 'PIECE' },
          note: v.note || '',
        };
        await writeSetting('payments', value);
        toast(t('اتحفظت بيانات الدفع', 'Payment details saved'));
        payments = value;
        paintPayments();
      } catch (e) { toast(errText(e), 'bad'); } finally { save.disabled = false; }
    });

    clear(payCard).append(
      h('div', { class: 'card-h' },
        h('div', null,
          h('h3', null, t('بيانات الدفع', 'Payment details')),
          h('div', { class: 'muted', style: { fontSize: '12.5px' } },
            t('المتجر بيقرا الأرقام من هنا، مش مكتوبة جوه الكود', 'The store reads these numbers from here, never hardcoded'))),
        !payments ? h('button', { class: 'btn btn-outline btn-sm', onClick: () => { payments = JSON.parse(JSON.stringify(DEFAULT_PAYMENTS)); paintPayments(); } }, t('القيم الافتراضية', 'Use defaults')) : null),
      f.node,
      h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginTop: '14px' } }, save),
      payRow ? h('div', { class: 'muted', style: { fontSize: '11.5px', marginTop: '8px' } }, t('آخر تحديث', 'Updated') + ' ' + dateStr(payRow.updated_at)) : null,
    );
  }
  paintPayments();

  /* ---------------- everything else ---------------- */
  const otherCard = h('div', { class: 'card' });
  function paintOthers() {
    clear(otherCard).append(
      h('div', { class: 'card-h' },
        h('h3', null, t('إعدادات أخرى', 'Other settings')),
        h('button', { class: 'btn btn-outline btn-sm', onClick: () => edit(null) }, t('+ إعداد', '+ Setting'))),
      rest.length
        ? h('div', { class: 'grid', style: { gap: '12px' } }, ...rest.map((s) => h('div', null,
            h('div', { class: 'card-h', style: { marginBottom: '6px' } },
              h('div', null, h('strong', null, s.key), h('span', { class: 'cell-sub' }, ' · ' + dateStr(s.updated_at))),
              h('button', { class: 'btn btn-ghost btn-sm', onClick: () => edit(s) }, t('تعديل', 'Edit'))),
            h('pre', { style: { margin: '0', background: 'var(--cream)', border: '1px solid var(--line)', borderRadius: '10px', padding: '10px', fontSize: '11.5px', overflow: 'auto', maxHeight: '120px', direction: 'ltr', textAlign: 'left' } },
              JSON.stringify(s.value, null, 2)))))
        : h('p', { class: 'muted' }, t('مفيش إعدادات تانية', 'No other settings')),
    );
  }

  function edit(s) {
    const f = form([
      { key: 'key', label: t('المفتاح', 'Key'), full: true, disabled: !!s },
      { key: 'value', label: t('القيمة JSON', 'Value (JSON)'), type: 'json', full: true, rows: 12 },
    ], s || { value: {} });
    modal({
      title: s ? t(`تعديل ${s.key}`, `Edit ${s.key}`) : t('إعداد جديد', 'New setting'), wide: true, body: f.node,
      actions: [
        { label: t('إلغاء', 'Cancel') },
        { label: t('حفظ', 'Save'), class: 'btn-primary', onClick: async () => {
          let v;
          try { v = f.read(); } catch (e) { throw new Error(t('JSON غير صحيح', 'Invalid JSON')); }
          if (!v.key) throw new Error(t('المفتاح مطلوب', 'Key is required'));
          await writeSetting(v.key, v.value);
          toast(t('اتحفظ', 'Saved'));
          const fresh = await select('site_settings', { order: 'key', asc: true });
          rest.length = 0; rest.push(...fresh.data.filter((x) => x.key !== 'shipping' && x.key !== 'payments'));
          paintOthers();
        } },
      ],
    });
  }
  paintOthers();

  clear(box).append(h('div', { class: 'grid', style: { gap: '16px' } }, shipCard, payCard, otherCard));
}
