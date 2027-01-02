/* PIECE — the homepage reads its words and its items from the database.
   Same markup, same styles, same section order: only the source changes.
   If a row is missing or empty, the page keeps the copy already in the HTML. */
(function () {
  var CFG = window.PIECE_CFG || {};
  if (!CFG.url || !CFG.anonKey) return;
  var H = { apikey: CFG.anonKey, Authorization: 'Bearer ' + CFG.anonKey };
  var SECTIONS = {};

  function lang() { try { return localStorage.getItem('piece_lang') || 'en'; } catch (e) { return 'en'; } }
  function pick(row, base) {
    if (!row) return '';
    var l = lang();
    // one language per page: a row only ever fills the language it has, never the other one
    var v = row[base + '_' + l];
    return v == null ? '' : String(v).trim();
  }
  function put(sel, text, asHtml) {
    if (!text) return;
    var el = document.querySelector(sel);
    if (!el) return;
    if (asHtml) el.innerHTML = text; else el.textContent = text;
  }
  function get(path) {
    return fetch(CFG.url + '/rest/v1/' + path, { headers: H, cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  /* hero film: the owner can change the mobile and desktop video from the admin */
  function applyHeroVideo(st) {
    var v = document.querySelector('.hero-video');
    if (!v || !st) return;
    var any = false;
    if (st.video_mobile) { v.setAttribute('data-mobile-src', st.video_mobile); any = true; }
    if (st.poster_mobile) { v.setAttribute('data-mobile-poster', st.poster_mobile); any = true; }
    if (st.video_desktop) { v.setAttribute('data-desktop-src', st.video_desktop); any = true; }
    if (st.poster_desktop) { v.setAttribute('data-desktop-poster', st.poster_desktop); any = true; }
    if (any) document.dispatchEvent(new CustomEvent('piece:herovideo'));
  }

  /* more than one hero item: the page swaps in a slider; one item stays a still film */
  function applyHeroItems(st) {
    var arr = st && st.hero_items;
    if (!Array.isArray(arr) || !arr.length) return false;
    document.dispatchEvent(new CustomEvent('piece:heroitems', { detail: { items: arr } }));
    return true;
  }

  function applySections() {
    var hero = SECTIONS.hero;
    if (hero) {
      if (!applyHeroItems(hero.settings || {})) applyHeroVideo(hero.settings || {});
      var cta = document.querySelector('.cta-row .btn-brand');
      var label = pick(hero, 'cta_label');
      if (cta && label) { cta.textContent = label; if (hero.cta_url) cta.setAttribute('href', hero.cta_url); }
      var st = hero.settings || {};
      var cta2 = document.querySelector('.hero .cta-row .btn-line');
      if (cta2) {
        var l2 = st['cta2_label_' + lang()] ||
          (lang() === 'en' ? 'The PIECE story' : '');
        if (l2) cta2.textContent = l2;
        cta2.setAttribute('href', st.cta2_url || '#videos');
      }
    }
    var shop = SECTIONS.shop;
    if (shop) {
      put('#shop .eyebrow', pick(shop, 'subtitle'));
      put('#shop h2.sec', pick(shop, 'title'), true);
      put('#shop .sec-sub', pick(shop, 'body'));
    }
    var vids = SECTIONS.videos;
    if (vids) {
      put('#videos .eyebrow', pick(vids, 'subtitle'));
      put('#videos h2.sec', pick(vids, 'title'), true);
      put('#videos .sec-sub', pick(vids, 'body'));
    }
  }

  // keep the database copy after a language switch: site.js repaints from its dictionary first
  var langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () { setTimeout(applySections, 0); });

  get('homepage_sections?select=key,title_en,title_ar,subtitle_en,subtitle_ar,body_en,body_ar,cta_label_en,cta_label_ar,cta_url,settings,is_visible,sort&order=sort.asc')
    .then(function (rows) {
      (rows || []).forEach(function (r) {
        if (r.key === 'videos' || r.key === 'video') window.__VIDEO_ROW = r;
        if (r.is_visible !== false) SECTIONS[r.key] = r;
      });
      applySections();
      document.dispatchEvent(new CustomEvent('piece:videos'));
    })
    .catch(function () {});

  // products: a published product in the database appears without a deploy
  var PROD_COLS = 'id,slug,name_en,name_ar,price,flash_price,flash_starts_at,flash_ends_at,best_seller_rank,status,sort,media:product_media(url,kind,sort),categories(name_en,name_ar)';
  var PROD_COLS_OLD = 'id,slug,name_en,name_ar,price,status,sort,media:product_media(url,kind,sort),categories(name_en,name_ar)';
  get('products?select=' + PROD_COLS + '&status=eq.published&order=sort.asc')
    .catch(function () { return get('products?select=' + PROD_COLS_OLD + '&status=eq.published&order=sort.asc'); })
    .then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;
      if (typeof P === 'undefined') return;
      var seen = {};
      rows.forEach(function (r) { seen[String(r.slug || '').split('--')[0]] = true; });
      // a static piece that is no longer published leaves the grid
      for (var i = P.length - 1; i >= 0; i--) {
        if (!seen[P[i].id] && !P[i].uuid) P.splice(i, 1);
      }
      // a published piece that the page does not know yet joins it
      rows.forEach(function (r) {
        var key = String(r.slug || '').split('--')[0];
        var known = P.filter(function (p) { return p.id === key || p.uuid === r.id; })[0];
        if (known) {
          known.uuid = known.uuid || r.id;
          known.flash_price = r.flash_price == null ? null : Number(r.flash_price);
          known.flash_starts_at = r.flash_starts_at || null;
          known.flash_ends_at = r.flash_ends_at || null;
          known.best_seller_rank = r.best_seller_rank == null ? null : Number(r.best_seller_rank);
          return;
        }
        var media = (r.media || []).slice().sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
        var film = media.filter(function (x) { return x && x.kind === 'video'; })[0];
        var m = media.filter(function (x) { return x && x.kind !== 'video'; })[0] || media[0];
        P.push({
          id: key || r.id, uuid: r.id,
          name: r.name_en || '', name_ar: r.name_ar || r.name_en || '',
          cat: (r.categories && r.categories.name_en) || 'Pieces',
          price: Number(r.price) || 0,
          flash_price: r.flash_price == null ? null : Number(r.flash_price),
          flash_starts_at: r.flash_starts_at || null,
          flash_ends_at: r.flash_ends_at || null,
          best_seller_rank: r.best_seller_rank == null ? null : Number(r.best_seller_rank),
          img: (m && m.url) || 'assets/p1.jpg',
          video: (film && film.url) || '',
          sizes: ['One size'], cut: 'regular',
          fit: '', fit_ar: '', mats: [], mats_ar: [],
          story: '', story_ar: '', kw: (r.name_en || '') + ' ' + (r.name_ar || '')
        });
      });
      if (typeof renderGrid === 'function') renderGrid();
      if (typeof syncBadges === 'function') syncBadges();
      if (typeof renderSalesSections === 'function') renderSalesSections();
      document.dispatchEvent(new CustomEvent('piece:videos'));
    })
    .catch(function () {});
})();
