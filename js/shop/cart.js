/* PIECE shop — cart state.
   Shares the site's own bag storage (`piece_bag`) and item shape
   {id,name,img,cat,price,size,qty} so the header drawer and these pages
   always show the same bag. */
(function () {
  const KEY = 'piece_bag';
  const CKEY = 'piece_coupon';
  const SHIP_KEY = 'piece_ship_quote';

  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v.map(norm).filter(x => x.id) : [];
    } catch (e) { return []; }
  }
  function norm(it) {
    return {
      id: it.id,
      name: it.name || '',
      name_ar: it.name_ar || it.name || '',
      img: String(it.img || '').replace(/^(\.\.\/)+/, ''),
      cat: it.cat || '',
      price: Number(it.price) || 0,
      size: it.size || null,
      qty: Math.max(1, parseInt(it.qty, 10) || 1),
      variant_id: it.variant_id || null,
      max: it.max == null ? null : Number(it.max)
    };
  }
  function write(items) {
    const clean = items.map(norm).filter(x => x.id && x.qty > 0);
    try { localStorage.setItem(KEY, JSON.stringify(clean)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('piece:cart', { detail: { items: clean } }));
    return clean;
  }
  function key(it) { return it.id + '|' + (it.size || '') + '|' + (it.variant_id || ''); }

  function add(item) {
    const items = read();
    const it = norm(item);
    const ex = items.find(x => key(x) === key(it));
    if (ex) ex.qty += it.qty || 1;
    else items.push(it);
    return write(items);
  }
  function setQty(it, qty) {
    const items = read();
    const target = items.find(x => key(x) === key(it));
    if (!target) return items;
    target.qty = Math.max(0, parseInt(qty, 10) || 0);
    return write(items.filter(x => x.qty > 0));
  }
  function remove(it) { return write(read().filter(x => key(x) !== key(it))); }
  function clear() { return write([]); }
  function count() { return read().reduce((a, x) => a + x.qty, 0); }
  function subtotal(items) { return (items || read()).reduce((a, x) => a + x.price * x.qty, 0); }

  function coupon() { try { return JSON.parse(localStorage.getItem(CKEY) || 'null'); } catch (e) { return null; } }
  function setCoupon(c) {
    try { c ? localStorage.setItem(CKEY, JSON.stringify(c)) : localStorage.removeItem(CKEY); } catch (e) {}
    window.dispatchEvent(new CustomEvent('piece:cart', { detail: { items: read() } }));
  }
  function shipQuote() { try { return JSON.parse(localStorage.getItem(SHIP_KEY) || 'null'); } catch (e) { return null; } }
  function setShipQuote(v) {
    try { v ? localStorage.setItem(SHIP_KEY, JSON.stringify(v)) : localStorage.removeItem(SHIP_KEY); } catch (e) {}
  }

  window.PieceCart = { read, write, add, setQty, remove, clear, count, subtotal, key, coupon, setCoupon, shipQuote, setShipQuote, KEY };
})();
