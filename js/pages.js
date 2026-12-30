/* PIECE — chrome for the content pages. Same header and footer as the storefront;
   only the bag count and the search jump are live here. */
(function () {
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

  // language: the page carries both, the choice is remembered across the site
  var btn = document.getElementById('langBtn');
  function applyLang(l) {
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.lang = l;
    document.body.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (btn) btn.textContent = l === 'ar' ? 'EN' : 'ع';
  }
  var saved = 'en';
  try { saved = localStorage.getItem('piece_lang') || 'en'; } catch (e) {}
  applyLang(saved);
  if (btn) btn.onclick = function () {
    var l = document.documentElement.getAttribute('data-lang') === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('piece_lang', l); } catch (e) {}
    applyLang(l);
  };
})();
