/* PIECE shop — shared chrome, language and formatting for the cart/checkout/account/order pages.
   Reuses the site's own storage keys (piece_lang) and CSS tokens. */
(function () {
  const T = {
    en: {
      shop: 'Shop', cart: 'Cart', account: 'Account', slogan: 'More than just a piece',
      bag: 'Your bag', empty_bag: 'Your bag is empty.', empty_bag_sub: 'Pieces you add will wait here until you are ready.',
      keep_shopping: 'Keep looking', cart_title: 'Your <em>bag</em>', cart_sub: 'Everything here is held for you. Nothing is charged yet.',
      item: 'item', items: 'items', remove: 'Remove', subtotal: 'Subtotal', shipping: 'Shipping', discount: 'Discount',
      total: 'Total', checkout: 'Continue to checkout', coupon: 'Coupon code', apply: 'Apply', remove_coupon: 'Remove',
      calc_at_checkout: 'Calculated at checkout', free: 'Free',
      secure: 'Payment is a manual transfer confirmed by us. You are never charged here.',
      qty: 'Qty', out_of_stock: 'Only {n} left in stock', sold_out: 'Sold out',
      checkout_title: 'Check<em>out</em>', step_account: 'Account', step_address: 'Delivery', step_pay: 'Payment', step_review: 'Review',
      signin: 'Sign in', signup: 'Create account', email: 'Email', password: 'Password', fullname: 'Full name', phone: 'Phone number',
      have_account: 'Already have an account?', need_account: 'New here?', account_required: 'An account is needed to order, so your pieces, invoices and order status stay with you.',
      addr_title: 'Where should it go?', governorate: 'Governorate', city: 'City / area', street: 'Street', building: 'Building, floor, apartment',
      landmark: 'Landmark (optional)', notes: 'Order note (optional)', save_addr: 'Save this address for next time',
      new_addr: 'Use a new address', saved_addr: 'Saved addresses', pay_title: 'How will you pay?',
      pay_manual: 'Manual transfer', pay_manual_sub: 'InstaPay or a mobile wallet. We send the number and confirm your order once the transfer arrives.',
      pay_cod: 'Cash on delivery', pay_cod_sub: 'Pay the courier when your order arrives, if this is offered for your area.',
      review: 'Review', place_order: 'Place order', placing: 'Placing your order…',
      order_note: 'By placing the order you confirm the delivery details above are correct.',
      order_placed: 'Order placed', order_no: 'Order', thanks: 'Thank you — your pieces are reserved.',
      pay_next: 'Next step: transfer the total, then send us the transfer reference. Your order shows as pending until we confirm it in the dashboard.',
      view_order: 'View order', track_title: 'Order <em>status</em>',
      status_pending: 'Pending payment', status_confirmed: 'Confirmed', status_packed: 'Packed', status_shipped: 'Shipped', status_delivered: 'Delivered', status_cancelled: 'Cancelled',
      account_title: 'Your <em>account</em>', orders: 'Orders', no_orders: 'No orders yet.', addresses: 'Addresses', signout: 'Sign out',
      cancel_order: 'Cancel order', cancel_confirm: 'Cancel this order?', not_signed: 'Please sign in to see your orders.',
      login_title: 'Sign in to continue', login_sub: 'Your bag is saved. Sign in and pick up where you left off.',
      err_required: 'Please fill this in.', err_email: 'That email does not look right.', err_generic: 'Something went wrong. Please try again.',
      loading: 'Loading…', total_items: 'Total', delivery_to: 'Deliver to', change: 'Change', back_to_cart: 'Back to bag'
    },
    ar: {
      shop: 'المتجر', cart: 'الحقيبة', account: 'حسابي', slogan: 'أكثر من مجرد قطعة',
      bag: 'حقيبتك', empty_bag: 'حقيبتك فارغة.', empty_bag_sub: 'ستبقى القطع التي تضيفها هنا حتى تكون مستعدًا.',
      keep_shopping: 'متابعة التصفح', cart_title: 'حقيبت<em>ك</em>', cart_sub: 'كل ما هنا محفوظ لك، ولا يُخصم أي مبلغ الآن.',
      item: 'قطعة', items: 'قطع', remove: 'إزالة', subtotal: 'المجموع الفرعي', shipping: 'الشحن', discount: 'الخصم',
      total: 'الإجمالي', checkout: 'متابعة الدفع', coupon: 'رمز الخصم', apply: 'تطبيق', remove_coupon: 'إزالة الرمز',
      calc_at_checkout: 'يُحسب عند الدفع', free: 'مجانًا',
      secure: 'الدفع تحويل يدوي نؤكده بأنفسنا، ولا يُخصم أي مبلغ من هذه الصفحة.',
      qty: 'الكمية', out_of_stock: 'المتبقي {n} فقط', sold_out: 'نفدت الكمية',
      checkout_title: 'إتمام <em>الطلب</em>', step_account: 'الحساب', step_address: 'التوصيل', step_pay: 'الدفع', step_review: 'المراجعة',
      signin: 'تسجيل الدخول', signup: 'إنشاء حساب', email: 'البريد الإلكتروني', password: 'كلمة المرور', fullname: 'الاسم الكامل', phone: 'رقم الهاتف',
      have_account: 'لديك حساب بالفعل؟', need_account: 'أول مرة معنا؟', account_required: 'يلزم حساب لإتمام الطلب، لتبقى قطعك وفواتيرك وحالة طلبك معك.',
      addr_title: 'إلى أين نوصل الطلب؟', governorate: 'المحافظة', city: 'المدينة أو المنطقة', street: 'الشارع', building: 'المبنى والدور والشقة',
      landmark: 'علامة مميزة (اختياري)', notes: 'ملاحظة على الطلب (اختياري)', save_addr: 'احفظ هذا العنوان في المرة القادمة',
      new_addr: 'استخدام عنوان جديد', saved_addr: 'العناوين المحفوظة', pay_title: 'كيف تدفع؟',
      pay_manual: 'تحويل يدوي', pay_manual_sub: 'فودافون كاش أو إنستاباي. نرسل إليك بيانات التحويل، ويبقى الطلب غير مدفوع حتى نؤكده.',
      pay_cod: 'الدفع عند الاستلام', pay_cod_sub: 'تدفع للمندوب عند وصول الطلب، إن كان متاحًا في منطقتك.',
      review: 'المراجعة', place_order: 'تأكيد الطلب', placing: 'جارٍ تسجيل الطلب…',
      order_note: 'بتأكيد الطلب فإنك تقر بأن بيانات التوصيل أعلاه صحيحة.',
      order_placed: 'تم تسجيل الطلب', order_no: 'طلب', thanks: 'شكرًا لك، قطعك محفوظة.',
      pay_next: 'الخطوة التالية: حوّل المبلغ ثم أرسل إلينا رقم عملية التحويل. يبقى الطلب بانتظار الدفع حتى نؤكده من لوحة التحكم.',
      view_order: 'عرض الطلب', track_title: 'حالة <em>الطلب</em>',
      status_pending: 'بانتظار الدفع', status_confirmed: 'مؤكد', status_packed: 'تم التجهيز', status_shipped: 'تم الشحن', status_delivered: 'تم التوصيل', status_cancelled: 'ملغى',
      account_title: 'حساب<em>ك</em>', orders: 'الطلبات', no_orders: 'لا توجد طلبات بعد.', addresses: 'العناوين', signout: 'تسجيل الخروج',
      cancel_order: 'إلغاء الطلب', cancel_confirm: 'هل تريد إلغاء هذا الطلب؟', not_signed: 'يرجى تسجيل الدخول لعرض طلباتك.',
      login_title: 'سجّل الدخول للمتابعة', login_sub: 'حقيبتك محفوظة. سجّل الدخول وتابع من حيث توقفت.',
      err_required: 'يرجى تعبئة هذا الحقل.', err_email: 'البريد الإلكتروني غير صحيح.', err_generic: 'حدث خطأ، يرجى المحاولة مرة أخرى.',
      loading: 'جارٍ التحميل…', total_items: 'الإجمالي', delivery_to: 'التوصيل إلى', change: 'تغيير', back_to_cart: 'العودة إلى الحقيبة'
    }
  };

  function lang() { try { return localStorage.getItem('piece_lang') === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; } }
  function setLang(l) {
    try { localStorage.setItem('piece_lang', l); } catch (e) {}
    location.reload();
  }
  function t(k, vars) {
    let s = (T[lang()] && T[lang()][k]) || T.en[k] || k;
    if (vars) Object.keys(vars).forEach(v => { s = s.split('{' + v + '}').join(vars[v]); });
    return s;
  }
  function money(n) {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    const s = v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
    return (lang() === 'ar' ? 'ج.م ' : 'EGP ') + s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function date(s) {
    if (!s) return '';
    const d = new Date(s);
    try {
      return d.toLocaleDateString(lang() === 'ar' ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
        ' · ' + d.toLocaleTimeString(lang() === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function mountHeader(active) {
    const host = document.getElementById('siteHeader');
    if (!host) return;
    const c = window.PieceCart ? window.PieceCart.count() : 0;
    const L = lang();
    host.innerHTML =
      '<header><div class="hd">' +
        '<a class="logo" dir="ltr" href="../index.html#top">Piec<i>e</i></a>' +
        '<nav class="main">' +
          '<a href="../index.html#shop"' + (active === 'shop' ? ' class="on"' : '') + '>' + esc(t('shop')) + '</a>' +
          '<a href="cart.html"' + (active === 'cart' ? ' class="on"' : '') + '>' + esc(t('cart')) + '</a>' +
          '<a href="account.html"' + (active === 'account' ? ' class="on"' : '') + '>' + esc(t('account')) + '</a>' +
        '</nav>' +
        '<div style="margin-inline-start:auto;display:flex;align-items:center;gap:8px">' +
          '<button class="hd-btn" id="langBtn2" aria-label="Switch language" style="width:auto;padding:0 15px;border-radius:100px;font-family:var(--mono);font-size:12px;letter-spacing:.05em">' + (L === 'ar' ? 'EN' : 'ع') + '</button>' +
          '<a class="hd-btn" href="cart.html" aria-label="Bag" style="text-decoration:none">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#17160F" stroke-width="2"><path d="M6 8h12l-1 13H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>' +
            '<span class="badge" id="bagCount">' + c + '</span></a>' +
        '</div>' +
      '</div></header>';
    const b = document.getElementById('langBtn2');
    if (b) b.onclick = () => setLang(L === 'ar' ? 'en' : 'ar');
    window.addEventListener('piece:cart', e => {
      const el = document.getElementById('bagCount');
      if (el) el.textContent = (e.detail.items || []).reduce((a, x) => a + (x.qty || 1), 0);
    });
  }

  function mountFooter() {
    const host = document.getElementById('siteFooter');
    if (!host) return;
    host.innerHTML =
      '<footer style="border-top:1px solid var(--line);margin-top:clamp(40px,7vw,80px);padding:26px 0;background:var(--paper)">' +
        '<div class="shop-wrap" style="display:flex;gap:14px;justify-content:space-between;flex-wrap:wrap;align-items:center">' +
          '<div class="mono" style="font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)">Piece — ' + esc(t('slogan')) + '</div>' +
          '<div class="mono" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)">© ' + new Date().getFullYear() + ' PIECE · Cairo</div>' +
        '</div></footer>';
  }

  function applyDir() {
    const L = lang();
    document.documentElement.lang = L;
    document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  }

  function toast(msg) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  window.PieceUI = { t, lang, setLang, money, esc, date, mountHeader, mountFooter, applyDir, toast, T };
})();
