/* PIECE shop — shared chrome, language and formatting for the cart/checkout/account/order pages.
   Reuses the site's own storage keys (piece_lang) and CSS tokens. */
(function () {
  const T = {
    en: {
      shop: 'Shop', cart: 'Cart', account: 'Account', slogan: 'More than just a piece', city_name: 'Cairo', aria_lang: 'Switch language', aria_bag: 'Your bag',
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
      shop: 'المتجر', cart: 'الشنطة', account: 'حسابي', slogan: 'أكتر من مجرد قطعة', city_name: 'القاهرة', aria_lang: 'تغيير اللغة', aria_bag: 'شنطتك',
      bag: 'شنطتك', empty_bag: 'شنطتك فاضية.', empty_bag_sub: 'القطع اللي تضيفيها هتستناك هنا لحد ما تكوني جاهزة.',
      keep_shopping: 'كمّلي فرجة', cart_title: 'شنطت<em>ك</em>', cart_sub: 'كل حاجة هنا محفوظة لك، ومفيش أي مبلغ بيتخصم دلوقتي.',
      item: 'قطعة', items: 'قطع', remove: 'شيل', subtotal: 'الإجمالي قبل الشحن', shipping: 'الشحن', discount: 'الخصم',
      total: 'الإجمالي', checkout: 'كمّلي الطلب', coupon: 'كود خصم', apply: 'تطبيق', remove_coupon: 'شيل الكود',
      calc_at_checkout: 'بيتحسب عند الدفع', free: 'مجاني',
      secure: 'الدفع تحويل يدوي وإحنا اللي بنأكده، ومفيش أي مبلغ بيتخصم من هنا.',
      qty: 'الكمية', out_of_stock: 'فاضل {n} بس', sold_out: 'خلص',
      checkout_title: 'كمّلي <em>الطلب</em>', step_account: 'الحساب', step_address: 'التوصيل', step_pay: 'الدفع', step_review: 'المراجعة',
      signin: 'دخول', signup: 'حساب جديد', email: 'البريد الإلكتروني', password: 'كلمة السر', fullname: 'الاسم بالكامل', phone: 'رقم الموبايل',
      have_account: 'عندك حساب بالفعل؟', need_account: 'أول مرة معانا؟', account_required: 'محتاجة حساب عشان تعملي طلب، عشان قطعك وفواتيرك وحالة الطلب تفضل معاك.',
      addr_title: 'نوصّل فين؟', governorate: 'المحافظة', city: 'المدينة أو المنطقة', street: 'الشارع', building: 'العمارة والدور والشقة',
      landmark: 'علامة مميزة (اختياري)', notes: 'ملاحظة على الطلب (اختياري)', save_addr: 'احفظي العنوان للمرة الجاية',
      new_addr: 'عنوان جديد', saved_addr: 'عناوين محفوظة', pay_title: 'هتدفعي إزاي؟',
      pay_manual: 'تحويل يدوي', pay_manual_sub: 'Vodafone Cash أو InstaPay. بنبعتلك بيانات التحويل، والطلب بيفضل مش مدفوع لحد ما نأكده.',
      pay_cod: 'الدفع عند الاستلام', pay_cod_sub: 'تدفعي للمندوب لما الطلب يوصل، لو متاح في منطقتك.',
      review: 'المراجعة', place_order: 'أكدي الطلب', placing: 'بنعمل الطلب…',
      order_note: 'اتأكد من بيانات التوصيل اللي فوق قبل ما تأكد الطلب.',
      order_placed: 'الطلب اتسجل', order_no: 'طلب', thanks: 'شكرًا، قطعك محفوظة.',
      pay_next: 'الخطوة الجاية: حوّلي المبلغ وابعتيلنا رقم التحويل. الطلب هيفضل مستني الدفع لحد ما نأكده من لوحة التحكم.',
      view_order: 'شوف الطلب', track_title: 'حالة <em>الطلب</em>',
      status_pending: 'مستني الدفع', status_confirmed: 'اتأكد', status_packed: 'اتجهز', status_shipped: 'اتشحن', status_delivered: 'اتوصل', status_cancelled: 'ملغي',
      account_title: 'حساب<em>ك</em>', orders: 'الطلبات', no_orders: 'مفيش طلبات لسه.', addresses: 'العناوين', signout: 'خروج',
      cancel_order: 'إلغاء الطلب', cancel_confirm: 'تلغي الطلب ده؟', not_signed: 'سجّلي الدخول عشان تشوفي طلباتك.',
      login_title: 'سجّلي الدخول لتكمّلي', login_sub: 'شنطتك محفوظة. سجّلي الدخول وكمّلي من حيث ما وقفتي.',
      err_required: 'املأي الخانة دي.', err_email: 'البريد الإلكتروني ده شكله مش صح.', err_generic: 'حصلت مشكلة، جربي تاني.',
      loading: 'لحظة…', total_items: 'الإجمالي', delivery_to: 'التوصيل لـ', change: 'تغيير', back_to_cart: 'رجوع للشنطة'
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
  // the bag stores a site-root path ("assets/p1.jpg"); these pages live in /shop/
  function img(u) {
    if (!u) return '';
    if (/^(https?:|data:|\/\/)/i.test(String(u))) return String(u);
    return '../' + String(u).replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function date(s) {
    if (!s) return '';
    const d = new Date(s);
    try {
      // Latin digits everywhere: the prices use them, so the dates must match
      const loc = lang() === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
      return d.toLocaleDateString(loc, { day: '2-digit', month: 'short', year: 'numeric' }) +
        ' · ' + d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function mountHeader(active) {
    const host = document.getElementById('siteHeader');
    if (!host) return;
    const c = window.PieceCart ? window.PieceCart.count() : 0;
    const L = lang();
    host.innerHTML =
      '<header><div class="hd">' +
        '<a class="logo" href="../index.html#top" aria-label="PIECE — More than just a piece"><span class="logo-wm" aria-hidden="true">Piec<i>e</i></span></a>' +
        '<nav class="main">' +
          '<a href="../index.html#shop"' + (active === 'shop' ? ' class="on"' : '') + '>' + esc(t('shop')) + '</a>' +
          '<a href="cart.html"' + (active === 'cart' ? ' class="on"' : '') + '>' + esc(t('cart')) + '</a>' +
          '<a href="account.html"' + (active === 'account' ? ' class="on"' : '') + '>' + esc(t('account')) + '</a>' +
        '</nav>' +
        '<div style="margin-inline-start:auto;display:flex;align-items:center;gap:8px">' +
          '<button class="hd-btn" id="langBtn2" aria-label="' + esc(t('aria_lang')) + '" style="width:auto;padding:0 15px;border-radius:100px;font-family:var(--mono);font-size:12px;letter-spacing:.05em">' + (L === 'ar' ? 'EN' : 'ع') + '</button>' +
          '<a class="hd-btn" href="cart.html" aria-label="' + esc(t('aria_bag')) + '" style="text-decoration:none">' +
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
   Reuses the site's own storage keys (piece_lang) and CSS tokens. */
(function () {
  const T = {
    en: {
      shop: 'Shop', cart: 'Cart', account: 'Account', slogan: 'More than just a piece', city_name: 'Cairo', aria_lang: 'Switch language', aria_bag: 'Your bag',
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
      shop: 'المتجر', cart: 'الشنطة', account: 'حسابي', slogan: 'أكتر من مجرد قطعة', city_name: 'القاهرة', aria_lang: 'تغيير اللغة', aria_bag: 'شنطتك',
      bag: 'شنطتك', empty_bag: 'شنطتك فاضية.', empty_bag_sub: 'القطع اللي تضيفيها هتستناك هنا لحد ما تكوني جاهزة.',
      keep_shopping: 'كمّلي فرجة', cart_title: 'شنطت<em>ك</em>', cart_sub: 'كل حاجة هنا محفوظة لك، ومفيش أي مبلغ بيتخصم دلوقتي.',
      item: 'قطعة', items: 'قطع', remove: 'شيل', subtotal: 'الإجمالي قبل الشحن', shipping: 'الشحن', discount: 'الخصم',
      total: 'الإجمالي', checkout: 'كمّلي الطلب', coupon: 'كود خصم', apply: 'تطبيق', remove_coupon: 'شيل الكود',
      calc_at_checkout: 'بيتحسب عند الدفع', free: 'مجاني',
      secure: 'الدفع تحويل يدوي وإحنا اللي بنأكده، ومفيش أي مبلغ بيتخصم من هنا.',
      qty: 'الكمية', out_of_stock: 'فاضل {n} بس', sold_out: 'خلص',
      checkout_title: 'كمّلي <em>الطلب</em>', step_account: 'الحساب', step_address: 'التوصيل', step_pay: 'الدفع', step_review: 'المراجعة',
      signin: 'دخول', signup: 'حساب جديد', email: 'البريد الإلكتروني', password: 'كلمة السر', fullname: 'الاسم بالكامل', phone: 'رقم الموبايل',
      have_account: 'عندك حساب بالفعل؟', need_account: 'أول مرة معانا؟', account_required: 'محتاجة حساب عشان تعملي طلب، عشان قطعك وفواتيرك وحالة الطلب تفضل معاك.',
      addr_title: 'نوصّل فين؟', governorate: 'المحافظة', city: 'المدينة أو المنطقة', street: 'الشارع', building: 'العمارة والدور والشقة',
      landmark: 'علامة مميزة (اختياري)', notes: 'ملاحظة على الطلب (اختياري)', save_addr: 'احفظي العنوان للمرة الجاية',
      new_addr: 'عنوان جديد', saved_addr: 'عناوين محفوظة', pay_title: 'هتدفعي إزاي؟',
      pay_manual: 'تحويل يدوي', pay_manual_sub: 'Vodafone Cash أو InstaPay. بنبعتلك بيانات التحويل، والطلب بيفضل مش مدفوع لحد ما نأكده.',
      pay_cod: 'الدفع عند الاستلام', pay_cod_sub: 'تدفعي للمندوب لما الطلب يوصل، لو متاح في منطقتك.',
      review: 'المراجعة', place_order: 'أكدي الطلب', placing: 'بنعمل الطلب…',
      order_note: 'اتأكد من بيانات التوصيل اللي فوق قبل ما تأكد الطلب.',
      order_placed: 'الطلب اتسجل', order_no: 'طلب', thanks: 'شكرًا، قطعك محفوظة.',
      pay_next: 'الخطوة الجاية: حوّلي المبلغ وابعتيلنا رقم التحويل. الطلب هيفضل مستني الدفع لحد ما نأكده من لوحة التحكم.',
      view_order: 'شوف الطلب', track_title: 'حالة <em>الطلب</em>',
      status_pending: 'مستني الدفع', status_confirmed: 'اتأكد', status_packed: 'اتجهز', status_shipped: 'اتشحن', status_delivered: 'اتوصل', status_cancelled: 'ملغي',
      account_title: 'حساب<em>ك</em>', orders: 'الطلبات', no_orders: 'مفيش طلبات لسه.', addresses: 'العناوين', signout: 'خروج',
      cancel_order: 'إلغاء الطلب', cancel_confirm: 'تلغي الطلب ده؟', not_signed: 'سجّلي الدخول عشان تشوفي طلباتك.',
      login_title: 'سجّلي الدخول لتكمّلي', login_sub: 'شنطتك محفوظة. سجّلي الدخول وكمّلي من حيث ما وقفتي.',
      err_required: 'املأي الخانة دي.', err_email: 'البريد الإلكتروني ده شكله مش صح.', err_generic: 'حصلت مشكلة، جربي تاني.',
      loading: 'لحظة…', total_items: 'الإجمالي', delivery_to: 'التوصيل لـ', change: 'تغيير', back_to_cart: 'رجوع للشنطة'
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
  // the bag stores a site-root path ("assets/p1.jpg"); these pages live in /shop/
  function img(u) {
    if (!u) return '';
    if (/^(https?:|data:|\/\/)/i.test(String(u))) return String(u);
    return '../' + String(u).replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function date(s) {
    if (!s) return '';
    const d = new Date(s);
    try {
      // Latin digits everywhere: the prices use them, so the dates must match
      const loc = lang() === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
      return d.toLocaleDateString(loc, { day: '2-digit', month: 'short', year: 'numeric' }) +
        ' · ' + d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function mountHeader(active) {
    const host = document.getElementById('siteHeader');
    if (!host) return;
    const c = window.PieceCart ? window.PieceCart.count() : 0;
    const L = lang();
    host.innerHTML =
      '<header><div class="hd">' +
        '<a class="logo" href="../index.html#top" aria-label="PIECE — More than just a piece"><span class="logo-wm" aria-hidden="true">Piec<i>e</i></span></a>' +
        '<nav class="main">' +
          '<a href="../index.html#shop"' + (active === 'shop' ? ' class="on"' : '') + '>' + esc(t('shop')) + '</a>' +
          '<a href="cart.html"' + (active === 'cart' ? ' class="on"' : '') + '>' + esc(t('cart')) + '</a>' +
          '<a href="account.html"' + (active === 'account' ? ' class="on"' : '') + '>' + esc(t('account')) + '</a>' +
        '</nav>' +
        '<div style="margin-inline-start:auto;display:flex;align-items:center;gap:8px">' +
          '<button class="hd-btn" id="langBtn2" aria-label="' + esc(t('aria_lang')) + '" style="width:auto;padding:0 15px;border-radius:100px;font-family:var(--mono);font-size:12px;letter-spacing:.05em">' + (L === 'ar' ? 'EN' : 'ع') + '</button>' +
          '<a class="hd-btn" href="cart.html" aria-label="' + esc(t('aria_bag')) + '" style="text-decoration:none">' +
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
          '<div class="mono" style="font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)">Piece. ' + esc(t('slogan')) + '</div>' +
          '<div class="mono" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)">© ' + 2026 + ' PIECE · ' + esc(t('city_name')) + '</div>' +
        '</div></footer>';
  }

  function applyDir() {
    const L = lang();
    document.documentElement.lang = L;
    document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  }

  /* one place that turns whatever the network said into a sentence a customer can use.
     Technical detail never reaches the page. */
  function errText(m) {
    var ar = lang() === 'ar';
    var raw = String(m == null ? '' : m);
    var low = raw.toLowerCase();
    if (/invalid login credentials|invalid_grant|wrong password/.test(low)) return ar ? 'البريد الإلكتروني أو كلمة السر مش صح.' : 'That email or password is not right.';
    if (/already registered|user already/.test(low)) return ar ? 'البريد الإلكتروني ده متسجل قبل كده، سجّلي الدخول بيه.' : 'That email is already registered. Sign in instead.';
    if (/email not confirmed|not confirmed/.test(low)) return ar ? 'أكدي بريدك الأول.' : 'Confirm your email first.';
    if (/jwt|token|expected \d+ parts|expired|refresh_token|session/.test(low)) return ar ? 'سجّلي الدخول تاني.' : 'Please sign in again.';
    if (/failed to fetch|networkerror|network request|load failed|timeout|offline/.test(low)) return ar ? 'النت قطع شوية. جرّبي تاني.' : 'The connection dropped. Try again.';
    if (/not_configured|not connected/.test(low)) return ar ? 'المتجر مش متوصل بقاعدة البيانات.' : 'The store database is not connected.';
    if (/password.*(short|6)|weak/.test(low)) return ar ? 'كلمة السر ٦ حروف على الأقل.' : 'The password needs at least 6 characters.';
    return ar ? 'حصلت مشكلة. جرّبي تاني.' : 'Something went wrong. Please try again.';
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

  window.PieceUI = { t, lang, setLang, money, esc, img, date, mountHeader, mountFooter, applyDir, toast, errText, T };
})();
