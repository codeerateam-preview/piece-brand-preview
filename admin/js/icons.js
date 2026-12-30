/* PIECE admin — one icon family. 24px grid, 1.75 stroke, currentColor, no fills.
   Every icon is drawn on the same grid so weights and corners match across the UI. */
const P = {
  dashboard: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="4.5" rx="1.6"/><rect x="13.5" y="10.5" width="7.5" height="10.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/>',
  products: '<path d="M3.5 7.8 12 3.2l8.5 4.6v8.4L12 20.8 3.5 16.2z"/><path d="M3.7 7.9 12 12.4l8.3-4.5M12 12.4v8.3"/>',
  categories: '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
  attributes: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="17" r="2"/>',
  inventory: '<path d="M3.5 8.5h17v11.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M2.5 3.5h19v5h-19zM10 12.5h4"/>',
  orders: '<path d="M6 3.5h12a1 1 0 0 1 1 1v16l-3-2-2 2-2-2-2 2-2-2-3 2v-16a1 1 0 0 1 1-1z"/><path d="M9 8.5h6M9 12.5h6"/>',
  customers: '<circle cx="9" cy="8" r="3.2"/><path d="M3.2 20c0-3.2 2.6-5.6 5.8-5.6s5.8 2.4 5.8 5.6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6M17.5 14.9c2 .7 3.3 2.4 3.3 5.1"/>',
  discounts: '<path d="M20.5 12.6 12.6 20.5a1.6 1.6 0 0 1-2.3 0L3.5 13.8V3.5h10.3l6.7 6.7a1.6 1.6 0 0 1 0 2.4z"/><circle cx="8" cy="8" r="1.6"/>',
  homepage: '<rect x="3.5" y="4" width="17" height="16" rx="1.6"/><path d="M3.5 9.5h17M9.5 9.5V20"/>',
  pages: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.7V8.2h4.4M9 12.5h7M9 16.5h5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.5 4.5l1.7 1.7M17.8 17.8l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.5 19.5l1.7-1.7M17.8 6.2l1.7-1.7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1.8"/><path d="m3.6 6.6 8.4 6 8.4-6"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chevron: '<path d="m6 9.5 6 6 6-6"/>',
  chevronStart: '<path d="m14 6-6 6 6 6"/>',
  chevronEnd: '<path d="m10 6 6 6-6 6"/>',
  external: '<path d="M8 16 16.5 7.5M9.5 7.5h7v7"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.9 12.2a1.4 1.4 0 0 0 1.4 1.3h6.4a1.4 1.4 0 0 0 1.4-1.3L17.5 7"/>',
  eye: '<path d="M2.8 12S6.4 5.8 12 5.8 21.2 12 21.2 12 17.6 18.2 12 18.2 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeOff: '<path d="M4 4.5 20 20.5M9.6 6.2A9.8 9.8 0 0 1 12 5.8c5.6 0 9.2 6.2 9.2 6.2a16 16 0 0 1-3 3.7M6.4 8A16 16 0 0 0 2.8 12S6.4 18.2 12 18.2c1 0 1.9-.2 2.7-.5"/>',
  pencil: '<path d="M4 20h4.2L19 9.2a1.8 1.8 0 0 0 0-2.5l-1.7-1.7a1.8 1.8 0 0 0-2.5 0L4 15.8z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  filter: '<path d="M3.5 6.5h17l-6.5 7.5v6l-4-2.2v-3.8z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  more: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
  alert: '<path d="M12 3.8 21 19.6H3z"/><path d="M12 9.5v4.2M12 16.6v.1"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3.2 2"/>',
  money: '<rect x="2.8" y="6" width="18.4" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.2 9.6v4.8M17.8 9.6v4.8"/>',
  image: '<rect x="3.2" y="4.5" width="17.6" height="15" rx="1.8"/><circle cx="8.6" cy="10" r="1.7"/><path d="m4 17.5 5-4.6 3.4 3 2.6-2.4 5 4.6"/>',
  spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/>',
  store: '<path d="M4 9.5V20h16V9.5"/><path d="M2.8 9.5 5 4h14l2.2 5.5a3 3 0 0 1-5.6 1.4 3 3 0 0 1-5.6 0 3 3 0 0 1-5.6-1.4z"/>',
  logout: '<path d="M14 4.5H6.5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1H14"/><path d="M17 8.5 20.5 12 17 15.5M10.5 12h10"/>',
};

export function icon(name, cls = 'ico', extra = {}) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', cls);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', extra.stroke || '1.75');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.innerHTML = P[name] || P.spark;
  return svg;
}
export const iconNames = Object.keys(P);
