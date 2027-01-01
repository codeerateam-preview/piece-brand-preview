/* PIECE — content pages. Chrome lives in the HTML; the words come from the database
   (pages.title_ar / body_ar, pages.title_en / body_en) so she can edit them in the panel.
   Body format: blank line separates blocks; a line starting "## " is a heading;
   a line that is exactly [[zones]], [[hub]] or [[wallets]] is replaced with live data. */
(function () {
  var CFG = window.PIECE_CFG || {};
  var main = document.querySelector('main[data-page]');
  var slug = main ? main.getAttribute('data-page') : '';
  var lang = 'en';
  try { lang = localStorage.getItem('piece_lang') || 'en'; } catch (e) {}

  var PAGE = null, ZONES = [], SET = {};
  /* About page: a written draft from what is known about the brand. Every word
     here can be replaced in the admin (pages.slug = about); nothing is invented. */
  var DRAFT = {
    about: {
      title_en: 'More than just a piece.',
      title_ar: 'أكثر من مجرد قطعة.',
      body_en: [
        'PIECE is an Egyptian brand of clothes and things for the home, worked by hand in small drops. Fewer pieces, made to stay.',
        '## The brand',
        'Every drop starts with a small idea and ends with a short run of pieces, worked by hand in Cairo. Nothing is made in the thousands, and nothing is here to be thrown away next season.',
        '## How a piece is made',
        'Each piece is crocheted and knitted by hand, stitch by stitch, then finished and checked before it is packed.',
        'TODO: the steps only you know — where the yarn comes from, how long one piece takes, who works on it with you, and what you check before it ships.',
        '[[photos]]',
        '## What we make',
        'Bags, clothing, blankets and things for the home, plus small accessories and gifts. The categories grow with every drop.',
        '>> Shop the drop | index.html#shop'
      ].join('\n\n'),
      body_ar: [
        'PIECE براند مصري بيعمل هدوم وحاجات للبيت بالإيد، على دفعات صغيرة. قطع أقل، معمولة تعيش.',
        '## البراند',
        'كل دفعة بتبدأ بفكرة صغيرة وبتخلص بعدد قليل من القطع، مشتغلة بالإيد في القاهرة. مفيش حاجة بتتعمل بالآلاف، ومفيش حاجة هنا معمولة تترمي بعد موسم.',
        '## القطعة بتتعمل إزاي',
        'كل قطعة بتتعمل كروشيه وتريكو بالإيد، غرزة غرزة، وبعدها بتتظبط وتتراجع قبل ما تتغلف.',
        'TODO: الخطوات اللي انتي بس تعرفيها — الخيط بييجي منين، القطعة بتاخد وقت قد إيه، مين بيشتغل معاكي، وبتتأكدي من إيه قبل الشحن.',
        '[[photos]]',
        '## بنعمل إيه',
        'شنط وهدوم وبطانيات وحاجات للبيت، وكمان إضافات وهدايا صغيرة. الأقسام بتكبر مع كل دفعة.',
        '>> تسوقي الدفعة | index.html#shop'
      ].join('\n\n'),
      /* the part that is added under her own words when the page has no sections yet */
      sections_en: [
        '## How a piece is made',
        'Each piece is crocheted and knitted by hand, stitch by stitch, then finished and checked before it is packed.',
        'TODO: the steps only you know — where the yarn comes from, how long one piece takes, who works on it with you, and what you check before it ships.',
        '[[photos]]',
        '## What we make',
        'Bags, clothing, blankets and things for the home, plus small accessories and gifts. The categories grow with every drop.',
        '>> Shop the drop | index.html#shop'
      ].join('\n\n'),
      sections_ar: [
        '## القطعة بتتعمل إزاي',
        'كل قطعة بتتعمل كروشيه وتريكو بالإيد، غرزة غرزة، وبعدها بتتظبط وتتراجع قبل ما تتغلف.',
        'TODO: الخطوات اللي انتي بس تعرفيها — الخيط بييجي منين، القطعة بتاخد وقت قد إيه، مين بيشتغل معاكي، وبتتأكدي من إيه قبل الشحن.',
        '[[photos]]',
        '## بنعمل إيه',
        'شنط وهدوم وبطانيات وحاجات للبيت، وكمان إضافات وهدايا صغيرة. الأقسام بتكبر مع كل دفعة.',
        '>> تسوقي الدفعة | index.html#shop'
      ].join('\n\n')
    }
  };
  var btn = document.getElementById('langBtn');
  // chrome words that are not in the HTML: the search field and the header buttons
  var PH = { en: 'Search pieces, materials, moods…', ar: 'دوّري على قطعة، خامة، أو مزاج…' };
  var SR = { en: 'Search products', ar: 'البحث في القطع' };
  var AL = { en: 'Switch language', ar: 'تغيير اللغة' };
  var BG = { en: 'Open bag', ar: 'افتحي الشنطة' };
  function applyChrome(l) {
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.lang = l;
    document.body.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (btn) btn.textContent = l === 'ar' ? 'EN' : 'ع';
    var sIn = document.getElementById('pageSearch');
    if (sIn) { sIn.placeholder = PH[l] || PH.en; sIn.setAttribute('aria-label', SR[l] || SR.en); }
    if (btn) btn.setAttribute('aria-label', AL[l] || AL.en);
    var bagA = document.getElementById('bagBtn');
    if (bagA) bagA.setAttribute('aria-label', BG[l] || BG.en);
  }
  applyChrome(lang);
  if (btn) btn.onclick = function () {
    lang = document.documentElement.getAttribute('data-lang') === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('piece_lang', lang); } catch (e) {}
    applyChrome(lang);
    render();
  };

  try {
    var bag = JSON.parse(localStorage.getItem('piece_bag') || '[]');
    var n = Array.isArray(bag) ? bag.reduce(function (a, it) { return a + (it.qty || 1); }, 0) : 0;
    var el = document.getElementById('bagCount');
    if (el) el.textContent = n;
  } catch (e) {}
  var s = document.getElementById('pageSearch');
  if (s) s.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && s.value.trim()) location.href = 'index.html#shop';
  });

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(v) { return 'EGP ' + Number(v || 0).toLocaleString('en-US'); }
  function setting(k) {
    var v = SET[k];
    if (v == null) return '';
    return typeof v === 'string' ? v : String(v);
  }

  function blocks(text) {
    var t = String(text || '');
    var parts = /\n\s*\n/.test(t) ? t.split(/\n\s*\n/) : t.split(/\n/);
    return parts.map(function (b) { return b.replace(/\s+$/, ''); }).filter(Boolean);
  }

  function render() {
    if (!PAGE) return;
    document.getElementById('pgTitle').textContent = lang === 'ar' ? (PAGE.title_ar || '') : (PAGE.title_en || '');
    document.getElementById('pgIntro').textContent = '';
    // one language per page: an English page never shows Arabic body copy, or the other way round
    var body = lang === 'ar' ? (PAGE.body_ar || '') : (PAGE.body_en || '');
    var out = [];
    if (!String(body).trim()) {
      var empty = lang === 'ar' ? 'الصفحة دي لسه مش مكتوبة بالعربي.' : 'This page is not written in English yet.';
      document.getElementById('pgBody').innerHTML = '<p class="pg-p">' + empty + '</p>';
      return;
    }
    function tokenBlock(tok) {
      if (tok === '[[zones]]') {
        out.push('<div class="zone-table">' + ZONES.filter(function (z) { return z.is_active !== false; })
          .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); })
          .map(function (z) {
            return '<div class="zone-row"><span>' + esc(lang === 'ar' ? z.name_ar : z.name_en) + '</span><b>' + money(z.cost_egp) + '</b></div>';
          }).join('') + '</div>');
        return true;
      }
      if (tok === '[[hub]]') {
        var hub = setting('contact_link_hub');
        if (hub) out.push('<p class="pg-p"><a class="btn btn-blue" href="' + esc(hub) + '" target="_blank" rel="noopener">' +
          (lang === 'ar' ? 'افتح روابطنا' : 'Open our links') + '</a></p>' +
          '<p class="pg-p"><a href="' + esc(hub) + '" target="_blank" rel="noopener" style="word-break:break-all">' + esc(hub) + '</a></p>');
        return true;
      }
      if (tok === '[[wallets]]') {
        var vf = setting('payment_vodafone_number'), ip = setting('payment_instapay_number'), ia = setting('payment_instapay_address'), il = setting('payment_instapay_link');
        var rows = [];
        if (vf) rows.push('<div class="zone-row"><span>Vodafone Cash</span><b>' + esc(vf) + '</b></div>');
        if (ip) rows.push('<div class="zone-row"><span>InstaPay</span><b>' + esc(ip) + '</b></div>');
        if (ia) rows.push('<div class="zone-row"><span>InstaPay</span><b style="word-break:break-all">' + esc(ia) + '</b></div>');
        if (il) rows.push('<div class="zone-row"><span>InstaPay</span><b><a href="' + esc(il) + '" target="_blank" rel="noopener">' + (lang === 'ar' ? 'رابط الدفع' : 'Pay link') + '</a></b></div>');
        if (rows.length) out.push('<div class="zone-table">' + rows.join('') + '</div>');
        return true;
      }
      return false;
    }
    var IMG = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;
    var CTA = /^>>\s*(.+?)\s*\|\s*(\S+)$/;
    function photos() {
      var n = 3, tiles = [];
      var word = lang === 'ar' ? 'صورة شغل — تتبعت من لوحة التحكم' : 'Work photo — upload it in the admin';
      for (var i = 0; i < n; i++) tiles.push('<div class="pg-photo">' + esc(word) + '</div>');
      out.push('<div class="pg-photos">' + tiles.join('') + '</div>');
    }
    blocks(body).forEach(function (b) {
      var lines = b.split('\n');
      var head = lines[0].indexOf('## ') === 0 ? lines.shift().slice(3) : '';
      if (head) out.push('<h2 class="pg-h2">' + esc(head) + '</h2>');
      var buf = [];
      var flush = function () {
        var txt = buf.join('\n').trim();
        if (txt) out.push('<p class="pg-p">' + esc(txt) + '</p>');
        buf = [];
      };
      lines.forEach(function (ln) {
        var tok = ln.trim();
        var im = tok.match(IMG);
        var ct = tok.match(CTA);
        if (tok === '[[zones]]' || tok === '[[hub]]' || tok === '[[wallets]]') { flush(); tokenBlock(tok); }
        else if (tok === '[[photos]]') { flush(); photos(); }
        else if (im) { flush(); out.push('<figure class="pg-fig"><img src="' + esc(im[2]) + '" alt="' + esc(im[1]) + '" loading="lazy">' + (im[1] ? '<figcaption>' + esc(im[1]) + '</figcaption>' : '') + '</figure>'); }
        else if (ct) { flush(); out.push('<p class="pg-cta"><a class="btn btn-blue" href="' + esc(ct[2]) + '">' + esc(ct[1]) + '</a></p>'); }
        else if (tok.indexOf('TODO:') === 0) { flush(); out.push('<div class="draft-note"><b>' + (lang === 'ar' ? 'مكان محتاج كلامك' : 'A spot waiting for your words') + '</b><br>' + esc(tok.slice(5).trim()) + '</div>'); }
        else buf.push(ln);
      });
      flush();
    });
    document.getElementById('pgBody').innerHTML = out.join('');
  }

  var bodyEl = document.getElementById('pgBody');
  /* hold the space while the words travel: the page is never blank */
  var holdTimer = null, settled = false;
  function stopHold() { settled = true; if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } }
  if (!CFG.url || !CFG.anonKey) {
    bodyEl.innerHTML = '<p class="pg-p">' + (lang === 'ar' ? 'المتجر مش متوصل بقاعدة البيانات.' : 'The store database is not connected.') + '</p>';
    stopHold();
    return;
  }
  bodyEl.innerHTML = '<div class="pg-loading" aria-hidden="true"><span></span><span></span><span></span></div>';
  holdTimer = setTimeout(function () {
    if (settled) return;
    bodyEl.innerHTML = '<p class="pg-p">' + (lang === 'ar' ? 'الصفحة بتاخد وقت أطول من العادة.' : 'This page is taking longer than usual.') +
      ' <a href="#" id="pgRetry" style="text-decoration:underline">' + (lang === 'ar' ? 'حدّثي الصفحة' : 'Reload the page') + '</a></p>';
    var r = document.getElementById('pgRetry');
    if (r) r.onclick = function (e) { e.preventDefault(); location.reload(); };
  }, 12000);
  var H = { apikey: CFG.anonKey, Authorization: 'Bearer ' + CFG.anonKey };
  function get(path) {
    return fetch(CFG.url + '/rest/v1/' + path, { headers: H, cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('load ' + r.status);
      return r.json();
    });
  }
  Promise.all([
    get('pages?slug=eq.' + encodeURIComponent(slug) + '&select=slug,title_en,title_ar,body_en,body_ar,is_published&limit=1'),
    get('shipping_zones?select=name_en,name_ar,cost_egp,is_active,sort_order&order=sort_order.asc').catch(function () { return []; }),
    get('site_settings?select=key,value').catch(function () { return []; })
  ]).then(function (res) {
    stopHold();
    PAGE = (res[0] || [])[0] || null;
    ZONES = res[1] || [];
    (res[2] || []).forEach(function (row) { SET[row.key] = row.value; });
    var draft = DRAFT[slug];
    if (draft) {
      PAGE = PAGE || {};
      var key = lang === 'ar' ? 'title_ar' : 'title_en';
      if (!PAGE[key]) PAGE[key] = draft[key];
      var bkey = lang === 'ar' ? 'body_ar' : 'body_en';
      var okey = lang === 'ar' ? 'body_en' : 'body_ar';
      var skey = lang === 'ar' ? 'sections_ar' : 'sections_en';
      [bkey, okey].forEach(function (k) {
        var own = String(PAGE[k] || '').trim();
        if (!own) PAGE[k] = draft[k];
        /* her own words stay first; the sections and the photo spots go under them,
           and they step aside the moment the page has its own headings */
        else if (own.indexOf('## ') < 0) PAGE[k] = own.split(/\n+/).filter(Boolean).join('\n\n') + '\n\n' + draft[skey];
      });
      var tkey = lang === 'ar' ? 'title_en' : 'title_ar';
      if (!PAGE[tkey]) PAGE[tkey] = draft[tkey];
    }
    if (!PAGE) { bodyEl.innerHTML = '<p class="pg-p">' + (lang === 'ar' ? 'لا يوجد محتوى لهذه الصفحة بعد.' : 'This page has no content yet.') + '</p>'; return; }
    render();
  }).catch(function (e) {
    stopHold();
    bodyEl.innerHTML = '<p class="pg-p">' + (lang === 'ar' ? 'تعذّر تحميل الصفحة.' : 'This page could not load.') + '</p>';
  });
})();

/* header search: the row itself turns into the field, height never changes */
(function(){
  var hd=document.querySelector('.hd');
  if(!hd)return;
  var t=document.getElementById('searchToggle');
  var i=document.getElementById('searchInput')||document.getElementById('pageSearch');
  var x=document.getElementById('searchClose');
  if(!t||!i)return;
  function open(){
    hd.classList.add('searching');
    t.setAttribute('aria-expanded','true');
    setTimeout(function(){try{i.focus();}catch(e){}},60);
  }
  function close(){
    if(!hd.classList.contains('searching'))return;
    hd.classList.remove('searching');
    t.setAttribute('aria-expanded','false');
    try{t.focus();}catch(e){}
  }
  t.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
    hd.classList.contains('searching')?close():open();});
  if(x)x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Esc')close();});
  document.addEventListener('click',function(e){
    if(hd.classList.contains('searching')&&!hd.contains(e.target))close();});
})();
