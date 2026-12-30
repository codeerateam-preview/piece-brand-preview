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
})();
