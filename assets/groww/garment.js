/*! Copyright (c) 2026 GROWW Apparel. All rights reserved. This code and design may not be copied, modified or reused without written permission. */
/* Shared by the GROWW variations: cut a garment photo to its outline. Needs cutouts.js first. */
window.PIECES = [
  { id: 'crane-red', name: 'Red Crane Shirt', short: 'Red Crane', color: '#a3151c', text: 'Camp collar, short sleeve. Plum blossom and cranes over red and black.' },
  { id: 'crane-pine', name: 'Pine Crane Shirt', short: 'Pine Crane', color: '#135043', text: 'Camp collar, short sleeve. Cranes lifting off white waves on deep green.' },
  { id: 'crane-plum', name: 'Plum Crane Shirt', short: 'Plum Crane', color: '#3a2147', text: 'The crane-and-wave print on a dark plum ground.' },
  { id: 'bazaar-jacket', name: 'Bazaar Jacket', short: 'Bazaar', color: '#161a24', text: 'Zip jacket with a brown collar and a market street running round the hem.' }
];
window.garment = function (id, side) {
  const c = CUTOUTS[id], cv = document.createElement('canvas');
  cv.width = c.w; cv.height = c.h;
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', (PIECES.find(p => p.id === id) || {}).name + ', ' + (side || 'front'));
  cv.ready = new Promise(ok => {
    const img = new Image();
    const draw = () => {
      const x = cv.getContext('2d');
      x.beginPath(); c.poly.forEach(p => x.lineTo(p[0], p[1])); x.closePath(); x.clip();
      x.drawImage(img, 0, 0, c.w, c.h); ok(cv);
    };
    // unpack the picture off the main thread first, so drawing it doesn't stall a moving rail
    img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(draw);
    img.fetchPriority = side === 'back' ? 'low' : 'high';   // fronts first, backs are only seen on a turn
    const load = () => img.src = c[side || 'front'];
    if (side === 'back' && window.backsLater) window.backsLater.then(load); else load();
  });
  return cv;
};
/* the hanger from the logo, as an inline drawing */
window.HANGER = '<svg class="hk" viewBox="0 0 200 92" aria-hidden="true"><path d="M82 22C83 10 92 4 101 4s17 6 17 15c0 12-18 12-18 27" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M100 42c10 0 14 12 30 20 16 8 44 14 62 27v3C160 77 120 64 100 55 80 64 40 77 8 92v-3c18-13 46-19 62-27 16-8 20-20 30-20Z" fill="currentColor"/></svg>';
