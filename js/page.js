/* PIECE — content pages. The page chrome is in the HTML; the words come from the database
   (pages.title_*, pages.intro_*, pages.sections) so she can edit them from the panel. */
(function () {
  var CFG = window.PIECE_CFG || {};
  var slug = document.body.querySelector('main[data-page]');
  slug = slug ? slug.getAttribute('data-page') : '';
  var lang = 'en';
  try { lang = localStorage.getItem('piece_lang') || 'en'; } catch (e) {}
  var HUB = '';
  var ZONES = null;
  var PAGE = null;

  var btn = document.getElementById('langBtn');
  function applyChrome(l) {
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.lang = l;
    document.body.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (btn) btn.textContent = l === 'ar' ? 'EN' : 'ع';
  }
  applyChrome(lang);
  if (btn) btn.onclick = function () {
    lang = document.documentElement.getAttribute('data-lang') === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('piece_lang', lang); } catch (e) {}
    applyChrome(lang);
    render();
  };

  // bag count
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
  function pick(o, base) { return lang === 'ar' ? (o[base + '_ar'] || o[base + '_en'] || '') : (o[base + '_en'] || ''); }
  function money(v) { return 'EGP ' + Number(v || 0).toLocaleString('en-US'); }

  function render() {
    if (!PAGE) return;
    document.getElementById('pgTitle').textContent = pick(PAGE, 'title');
    document.getElementById('pgIntro').textContent = pick(PAGE, 'intro');
    var out = [];
    if (PAGE.needs_review) {
      out.push(lang === 'ar'
        ? '<div class="draft-note" dir="rtl"><b>مسوّدة.</b> جزء من هذه الصفحة لم يُعتمد بعد، ويبقى ظاهرًا حتى تعطيه.</div>'
        : '<div class="draft-note"><b>Draft.</b> Part of this page is not approved yet and stays marked until it is.</div>');
    }
    (PAGE.sections || []).forEach(function (sec) {
      var h = pick(sec, 'h'); if (h) out.push('<h2 class="pg-h2">' + esc(h) + '</h2>');
      var p = pick(sec, 'p'); if (p) out.push('<p class="pg-p">' + esc(p) + '</p>');
      if (sec.zones && ZONES) {
        out.push('<div class="zone-table">' + ZONES.filter(function (z) { return z.is_active !== false; })
          .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); })
          .map(function (z) {
            return '<div class="zone-row"><span>' + esc(lang === 'ar' ? z.name_ar : z.name_en) + '</span><b>' + money(z.cost_egp) + '</b></div>';
          }).join('') + '</div>');
      }
      if (sec.q_en) {
        out.push('<details class="qa"><summary>' + esc(pick(sec, 'q')) + '</summary><p>' + esc(pick(sec, 'a')) + '</p></details>');
      }
      if (sec.hub && HUB) {
        out.push('<p class="pg-p"><a class="btn btn-blue" href="' + esc(HUB) + '" target="_blank" rel="noopener">' +
          (lang === 'ar' ? 'افتح روابطنا' : 'Open our links') + '</a></p>');
        out.push('<p class="pg-p"><a href="' + esc(HUB) + '" target="_blank" rel="noopener" style="word-break:break-all">' + esc(HUB) + '</a></p>');
      }
      if (sec.cta) {
        out.push('<p class="pg-p"><a class="btn btn-line" href="contact.html">' + (lang === 'ar' ? 'تواصل معنا' : 'Contact us') + '</a></p>');
      }
    });
    document.getElementById('pgBody').innerHTML = out.join('');
  }

  if (!CFG.url || !CFG.anonKey) {
    document.getElementById('pgBody').innerHTML = '<p class="pg-p">The store database is not connected.</p>';
    return;
  }
  var H = { apikey: CFG.anonKey, Authorization: 'Bearer ' + CFG.anonKey };
  function get(path) {
    return fetch(CFG.url + '/rest/v1/' + path, { headers: H }).then(function (r) {
      if (!r.ok) throw new Error('load ' + r.status);
      return r.json();
    });
  }
  Promise.all([
    get('pages?slug=eq.' + encodeURIComponent(slug) + '&select=title_en,title_ar,intro_en,intro_ar,sections,needs_review&limit=1'),
    get('shipping_zones?select=name_en,name_ar,cost_egp,is_active,sort_order&order=sort_order.asc'),
    get('site_settings?select=key,value&key=eq.contact_link_hub')
  ]).then(function (res) {
    PAGE = (res[0] || [])[0] || null;
    ZONES = res[1] || [];
    var hub = (res[2] || [])[0];
    HUB = hub ? String(hub.value).replace(/^"|"$/g, '') : '';
    if (!PAGE) {
      document.getElementById('pgBody').innerHTML = '<p class="pg-p">This page has no content yet.</p>';
      return;
    }
    render();
  }).catch(function (e) {
    document.getElementById('pgBody').innerHTML = '<p class="pg-p">' + esc(lang === 'ar' ? 'تعذّر تحميل الصفحة.' : 'This page could not load.') + '</p>';
  });
})();
