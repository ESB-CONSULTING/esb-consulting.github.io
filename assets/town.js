// The night town on the "About us" page: the ESB house with a room for each profession,
// the neighbourhood of clients, and the sky with the way we work.
// town.draw(ctx, {W, H, box, small, t, view, words, active, drift, font}) paints one frame.
window.town = (() => {
const { sin, cos, PI, min, max, abs, floor, hypot, pow } = Math, T = 2 * PI;
const mix = (a, b, m) => a + (b - a) * m, sm = x => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };
const seed = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let g, t = 0;
const R = (c, x, y, w, h, r = 0) => { g.fillStyle = c; if (r) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); } else g.fillRect(x, y, w, h); };
const O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, T); g.fill(); };
const L = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); };
const P = (c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.fill(); };
const grad = (x0, y0, x1, y1, a, b) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
const glow = (x, y, r, c, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
// ---------- People. x, y = seat or feet. ----------
const skin = ['#f2c7a5', '#d79a72', '#8f5a3c', '#f6d5bd', '#b97a52'], hair = ['#2a1a14', '#6b3f22', '#120d12', '#d9a441', '#3a2230'];
function person(x, y, k, shirt, o = {}) {
  const b = sin(t * 1.6 + k * 2) * 1.2, s = o.side || 1, a = o.arm ?? .4;
  g.save(); g.translate(x, y); g.scale(s, 1);
  if (o.stand) { R('#1a2350', -11, -44, 10, 44, 3); R('#222d66', 1, -44, 10, 44, 3); } else R('#1a2350', -8, -12, 34, 12, 5);
  const y0 = o.stand ? -42 : -8;
  R(shirt, -15, y0 - 44 + b, 30, 48, 11);
  g.strokeStyle = shirt; g.lineCap = 'round'; g.lineWidth = 9; const hx = 12 + cos(a) * 30, hy = y0 - 32 + b - sin(a) * 30 + (o.wave ? sin(t * 4 + k) * 3 : 0);
  g.beginPath(); g.moveTo(9, y0 - 34 + b); g.lineTo(hx, hy); g.stroke(); O(skin[k % 5], hx + 3, hy, 5);
  R(skin[k % 5], -4, y0 - 53 + b, 9, 12); O(skin[k % 5], 1, y0 - 62 + b, 13);
  g.fillStyle = hair[k % 5]; g.beginPath(); g.arc(-1, y0 - 65 + b, 13.5, PI * .92, PI * 1.96); g.lineTo(9, y0 - 67 + b); g.fill(); if (k % 2) { g.beginPath(); g.ellipse(-10, y0 - 58 + b, 6, 13, .1, 0, T); g.fill(); }
  O('#1a1430', 8, y0 - 62 + b, 1.6); if (o.glasses) { g.strokeStyle = '#1a1430'; g.lineWidth = 1.4; g.beginPath(); g.arc(8, y0 - 62 + b, 4.5, 0, T); g.stroke(); }
  g.restore();
}
const desk = (x, y, w, c = '#c98d5a') => { R(c, x, y - 40, w, 7, 2); R('#8a5a38', x + 6, y - 33, 5, 33); R('#8a5a38', x + w - 11, y - 33, 5, 33); };
const lamp = (x, y, h = 24) => { L('#ffe7b0', 1.5, [x, y], [x, y + h]); P('#ffcf6b', [x - 13, y + h + 9], [x + 13, y + h + 9], [x + 6, y + h - 2], [x - 6, y + h - 2]); glow(x, y + h + 12, 90, '255,215,130', .5); };
const plant = (x, y, s = 1) => { P('#e2734f', [x - 9 * s, y - 17 * s], [x + 9 * s, y - 17 * s], [x + 6 * s, y], [x - 6 * s, y]); for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * .45 + sin(t + i) * .03; g.fillStyle = i % 2 ? '#1fae83' : '#17866a'; g.save(); g.translate(x, y - 17 * s); g.rotate(a); g.beginPath(); g.ellipse(17 * s, 0, 18 * s, 5.5 * s, 0, 0, T); g.fill(); g.restore(); } };
const chair = (x, y, c = '#34409a') => { R(c, x - 16, y - 16, 34, 7, 3); R(c, x - 19, y - 58, 7, 48, 3); R('#232c70', x - 2, y - 9, 4, 9); };
// ---------- The rooms, in the order of the list of professions ----------
const rooms = [
  { x: -320, y: -150, w: 213, c: ['#3f7bff', '#234bc0'], f(x, y, w) { R('#f4f8ff', x + 74, y - 122, 122, 70, 3); const s = [[92, -102], [130, -78], [168, -102]], q = (t * .5) % 3; s.forEach((a, i) => { R(i <= q ? '#1fd59d' : '#c4d3f5', x + a[0] - 13, y + a[1] - 8, 28, 17, 4); if (i) L('#7d94cf', 2.5, [x + s[i - 1][0] + 15, y + s[i - 1][1]], [x + a[0] - 13, y + a[1]]); }); L('#c4d3f5', 3, [x + 88, y - 62], [x + 180, y - 62]); plant(x + 192, y, 1.1); person(x + 46, y, 0, '#ffb14a', { stand: 1, arm: .75, wave: 1 }); person(x + 142, y - 2, 3, '#1fd59d', { side: -1, arm: .1 }); } },
  { x: -320, y: 0, w: 240, c: ['#e8a25c', '#b06a3a'], f(x, y, w) { const r = seed(3); for (let j = 0; j < 3; j++) { R('#6f3f24', x + 10, y - 104 + j * 34, 104, 5); let q = x + 13; while (q < x + 106) { const a = 5 + r() * 5, h = 19 + r() * 9; R(['#1f4fc4', '#1fae83', '#d9493f', '#f6e3bd', '#3a2a78'][floor(r() * 5)], q, y - 104 + j * 34 - h, a, h); q += a + 1; } } lamp(x + 172, y - 150, 34); chair(x + 146, y, '#7a3e2a'); person(x + 148, y - 8, 1, '#20307c', { arm: .05, glasses: 1 }); desk(x + 160, y, 74, '#7a4527'); R('#fff8e6', x + 178, y - 44, 26, 4); L('#ffd36b', 3, [x + 216, y - 40], [x + 216, y - 66]); L('#ffd36b', 2.5, [x + 203, y - 63], [x + 229, y - 63]); const b = sin(t * 1.2) * 2.5; for (const e of [-1, 1]) { g.fillStyle = '#ffd36b'; g.beginPath(); g.arc(x + 216 + e * 13, y - 54 + e * b, 6.5, 0, PI); g.fill(); } } },
  { x: 72, y: 0, w: 248, c: ['#25b9a9', '#0f7682'], f(x, y, w) { R('#0f4fa8', x + 96, y - 126, 128, 72, 3); g.strokeStyle = 'rgba(200,230,255,.85)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x + 104, y - 74); g.lineTo(x + 216, y - 74); for (let i = 0; i < 4; i++) { g.moveTo(x + 132 + i * 28, y - 74); g.arc(x + 118 + i * 28, y - 74, 14, 0, PI, true); } g.moveTo(x + 104, y - 96); g.quadraticCurveTo(x + 160, y - 126, x + 216, y - 96); g.stroke(); const gear = (cx, cy, r, n, a, c) => { g.save(); g.translate(cx, cy); g.rotate(a); g.fillStyle = c; for (let i = 0; i < n; i++) { g.rotate(T / n); g.fillRect(-r * .17, -r * 1.24, r * .34, r * .5); } g.beginPath(); g.arc(0, 0, r, 0, T); g.arc(0, 0, r * .42, 0, T, true); g.fill(); g.restore(); }; gear(x + 36, y - 112, 17, 9, t * .7, '#ffcf6b'); gear(x + 65, y - 93, 12, 7, -t * .9 + .2, '#eaf4ff'); P('#c98d5a', [x + 116, y - 38], [x + 206, y - 58], [x + 208, y - 51], [x + 118, y - 31]); R('#8a5a38', x + 158, y - 44, 6, 44); P('#eaf4ff', [x + 130, y - 43], [x + 190, y - 56], [x + 190, y - 54], [x + 130, y - 41]); person(x + 92, y, 4, '#ffcf6b', { stand: 1, arm: -.15 }); g.fillStyle = '#ff8d3a'; g.beginPath(); g.arc(x + 92, y - 106 + sin(t * 1.6 + 8) * 1.2, 15, PI, 0); g.fill(); R('#ff8d3a', x + 74, y - 107 + sin(t * 1.6 + 8) * 1.2, 38, 4, 2); plant(x + 230, y); } },
  { x: -107, y: -150, w: 214, c: ['#2b2f86', '#161a56'], f(x, y, w) { for (let i = 0; i < 3; i++) { const X = x + 62 + i * 49, Y = y - 112 + (i === 1 ? -6 : 0); R('#070b2c', X - 3, Y - 3, 48, 42, 3); R('#0d2a63', X, Y, 42, 36); g.strokeStyle = ['#1fd59d', '#ffcf6b', '#6fb0ff'][i]; g.lineWidth = 2; if (i === 1) for (let j = 0; j < 6; j++) { const h = 8 + 20 * abs(sin(t * .9 + j * 1.3)); R('#ffcf6b', X + 3 + j * 6.4, Y + 34 - h, 4.4, h); } else { g.beginPath(); for (let j = 0; j <= 10; j++) g.lineTo(X + 2 + j * 3.8, Y + 18 + sin(j * .9 + t * 2 + i) * 8 - j * .7); g.stroke(); } } glow(x + 128, y - 86, 100, '90,170,255', .5); desk(x + 74, y, 126, '#4a55b8'); chair(x + 44, y); person(x + 46, y - 8, 2, '#8f7bff', { arm: .05, glasses: 1 }); R('#c9d6ff', x + 84, y - 43, 30, 3); } },
  { x: 107, y: -150, w: 213, c: ['#8a5cf0', '#5a35b4'], f(x, y, w) { for (let i = 0; i < 6; i++) { const h = 14 + i * 9 + 5 * sin(t * 1.1 - i * .7); R(i === 5 ? '#ffcf6b' : '#d8c8ff', x + 96 + i * 17, y - 52 - h, 11, h, 2); } L('#fff', 2, [x + 90, y - 51], [x + 200, y - 51]); lamp(x + 38, y - 150, 24); chair(x + 48, y, '#3b2286'); person(x + 50, y - 8, 1, '#1fd59d', { arm: .05 }); desk(x + 64, y, 82, '#e2b06f'); P('#dfe6ff', [x + 82, y - 41], [x + 104, y - 41], [x + 113, y - 60], [x + 91, y - 60]); for (let i = 0; i < 4; i++) R('#ffcf6b', x + 122, y - 45 - i * 4.5, 16, 3.5, 1.5); plant(x + 190, y, 1.2); } },
  { x: -320, y: -300, w: 320, c: ['#ff9f6e', '#d9604f'], f(x, y, w) { R('#fff3e2', x + 196, y - 124, 100, 58, 4); R('#1c49ff', x + 201, y - 119, 90, 48); P('#fff', [x + 238, y - 106], [x + 238, y - 84], [x + 257, y - 95]); person(x + 92, y, 3, '#2440b8', { stand: 1, arm: .35 }); g.save(); g.translate(x + 128, y - 88); g.rotate(-.12); P('#fff', [0, -7], [30, -18], [30, 18], [0, 7]); R('#1fd59d', -8, -7, 9, 14, 3); g.restore(); for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${(1 - q) * .9})`; g.lineWidth = 3; g.beginPath(); g.arc(x + 146, y - 92, 20 + q * 34, -.75, .5); g.stroke(); } person(x + 238, y, 2, '#ffcf6b', { stand: 1, side: -1, arm: .5, wave: 1 }); plant(x + 28, y, 1.3); R('#e9774f', x + 276, y - 24, 32, 24, 5); } },
  { x: 0, y: -300, w: 320, c: ['#ffd36b', '#eda63c'], f(x, y, w) { R('#fff', x + 120, y - 128, 92, 72, 3); const q = (t * .25) % 1; O('#1fd59d', x + 152, y - 94, 19 * sm(q * 5)); g.fillStyle = '#3f7bff'; const z = sm(q * 5 - 1); g.fillRect(x + 164, y - 84 - 28 * z, 32 * z, 28 * z); P('#ff7d5c', [x + 138, y - 66], [x + 138 + 30 * sm(q * 5 - 2), y - 66], [x + 138 + 15 * sm(q * 5 - 2), y - 66 - 24 * sm(q * 5 - 2)]); L('#8a5a38', 4, [x + 138, y - 56], [x + 126, y]); L('#8a5a38', 4, [x + 194, y - 56], [x + 206, y]); person(x + 84, y, 0, '#8f4be0', { stand: 1, arm: .5, wave: 1 }); ['#1fd59d', '#3f7bff', '#ff7d5c', '#8f7bff', '#fff', '#10204a'].forEach((c, i) => R(c, x + 236 + (i % 3) * 23, y - 122 + floor(i / 3) * 25, 19, 21, 3)); chair(x + 252, y, '#c4682f'); person(x + 254, y - 8, 4, '#1fae83', { side: 1, arm: .1 }); desk(x + 264, y, 50); plant(x + 28, y, 1.1); } }
];
function house(active, sign) {
  glow(0, -230, 620, '70,130,255', .28); R('#0a1136', -346, -14, 692, 16, 3); R('#dfe8ff', -332, -462, 664, 462, 6);
  rooms.forEach((q, i) => {
    const h = 142, X = q.x + 5, w = q.w - 10, on = active === i; g.save(); g.beginPath(); g.rect(X, q.y - h - 3, w, h); g.clip();
    g.fillStyle = grad(0, q.y - h, 0, q.y, q.c[0], q.c[1]); g.fillRect(X, q.y - h - 3, w, h); g.save(); g.translate(0, -3); R('rgba(5,10,50,.3)', X, q.y - 7, w, 8); q.f(q.x, q.y - 6, q.w); g.restore();
    q.lit = mix(q.lit ?? 1, active == null || active < 0 || on ? 1 : .62, .1); if (q.lit < .98) R(`rgba(4,8,42,${1 - q.lit})`, X, q.y - h - 3, w, h); g.restore();
    if (on) { g.strokeStyle = '#1fd59d'; g.lineWidth = 6; g.strokeRect(X - 1, q.y - h - 4, w + 2, h + 2); }
  });
  // Hall with the green door
  g.fillStyle = grad(0, -146, 0, -4, '#20306f', '#111b4c'); g.fillRect(-75, -145, 142, 142); lamp(-4, -146, 12); R('#1fd59d', -34, -104, 60, 101, 4); R('#13a77a', -27, -96, 46, 42, 3); O('#fff', 15, -46, 3.5); R('#c9d6ff', -42, -5, 76, 5); plant(-57, -4, .95); plant(49, -4, .95);
  // Roof with the logo
  R('#b9c8f2', -340, -470, 680, 12, 3); plant(-290, -470, 1.5); plant(-252, -470, 1.1); plant(290, -470, 1.5); L('#8fa3dd', 3, [240, -470], [240, -530]); L('#8fa3dd', 3, [226, -516], [254, -516]); O(`rgba(255,120,110,${.5 + .5 * sin(t * 3)})`, 240, -533, 4);
  if (sign) {
    // The lit sign on the roof
    for (const x of [-190, -64, 64, 190]) L('#8fa3dd', 6, [x, -470], [x, -500]); glow(0, -556, 330, '255,205,120', .34); R('#0a1136', -246, -620, 492, 124, 14); g.strokeStyle = '#1fd59d'; g.lineWidth = 5; g.beginPath(); g.roundRect(-237, -611, 474, 106, 9); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#ffe9b0'; g.font = '800 45px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif'; g.fillText('PLEASURE IN THE JOB PUTS', 0, -571); g.fillText('PERFECTION IN THE WORK', 0, -533); g.fillStyle = '#8ff0cf'; g.font = '600 19px Geologica, sans-serif'; g.fillText('After an idea of Aristotle', 0, -512); g.translate(0, -137);
  }
  L('#8fa3dd', 5, [-30, -470], [-30, -488]); L('#8fa3dd', 5, [30, -470], [30, -488]); glow(0, -546, 170, '31,213,157', .55); O('#071034', 0, -546, 60); if (town.logo) { g.save(); g.translate(-60, -606); g.scale(120 / 199, 120 / 199); g.fillStyle = '#1fd59d'; g.fill(town.logo, 'evenodd'); g.restore(); }
  if (sign) g.translate(0, 137);
}
// ---------- The neighbours, in the order of the list of clients ----------
const win = (x, y, w, h, n, m, k, c = '255,217,138') => { const r = seed(k); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const e = r(), f = r(); R(e < .3 ? 'rgba(6,14,60,.65)' : `rgba(${c},${.55 + .4 * sin(t * .5 + f * 9)})`, x + i * w / n + w / n * .2, y + j * h / m + h / m * .2, w / n * .6, h / m * .6, 1.5); } };
const flag = (x, y, c, h = 60) => { L('#c9d6ff', 3, [x, y], [x, y - h]); g.fillStyle = c; g.beginPath(); g.moveTo(x, y - h); for (let i = 0; i <= 8; i++) g.lineTo(x + i * 5, y - h + sin(t * 4 - i * .7) * i * .5); for (let i = 8; i >= 0; i--) g.lineTo(x + i * 5, y - h + 22 + sin(t * 4 - i * .7) * i * .5); g.fill(); };
const homes = [
  { x: -620, w: 320, h: 300, f(x) { R('#dfe6fb', x - 160, -28, 320, 28); R('#c5d0f2', x - 148, -46, 296, 20); R('#8b9ad0', x - 134, -196, 268, 152); for (let i = 0; i < 6; i++) { const q = x - 122 + i * 48; g.fillStyle = grad(q - 11, 0, q + 13, 0, '#ffffff', '#a9b7e4'); g.fillRect(q - 10, -190, 22, 146); R('#eef2ff', q - 14, -196, 30, 9); } R('#ffd98a', x - 16, -118, 32, 74); R('#eef2ff', x - 148, -212, 296, 18); P('#dfe6fb', [x - 158, -212], [x + 158, -212], [x, -276]); O('#3f7bff', x, -234, 13); flag(x, -274, '#3f7bff', 44); } },
  { x: -1290, w: 260, h: 390, f(x) { g.fillStyle = grad(0, -200, 0, 0, '#e9a36d', '#b9643f'); g.fillRect(x - 130, -200, 260, 200); win(x - 122, -190, 84, 130, 2, 2, 5); win(x + 40, -190, 84, 130, 2, 2, 6); P('#8f3f35', [x - 142, -200], [x + 142, -200], [x + 104, -238], [x - 104, -238]); R('#f3c08c', x - 32, -340, 64, 340); O('#fff8e6', x, -296, 23); const a = t * .15; L('#10204a', 3, [x, -296], [x + sin(a) * 13, -296 - cos(a) * 13]); L('#10204a', 2.2, [x, -296], [x + sin(a * 12) * 18, -296 - cos(a * 12) * 18]); P('#8f3f35', [x - 40, -338], [x + 40, -338], [x, -396]); R('#5e2b22', x - 17, -66, 34, 66, 16); flag(x + 100, -236, '#1fd59d', 50); } },
  { x: 575, w: 250, h: 250, f(x) { g.fillStyle = grad(0, -190, 0, 0, '#2dc7ad', '#118075'); g.fillRect(x - 125, -190, 250, 190); for (let i = 0; i < 3; i++) P('#0c5f5b', [x - 125 + i * 83, -190], [x - 125 + i * 83, -232], [x - 42 + i * 83, -190]); R('#ffe1a0', x - 108, -166, 216, 74, 4); for (let i = 0; i < 4; i++) { person(x - 80 + i * 50, -92, i, ['#8f7bff', '#ff8d5c', '#3f7bff', '#ffcf6b'][i], { arm: .1, side: i % 2 ? -1 : 1 }); } R('#0c5f5b', x - 112, -98, 224, 8); R('#0a4b4a', x - 28, -70, 56, 70, 3); const q = (t * .22) % 1, ry = -232 - q * 330; g.globalAlpha = 1 - q * q; P('#fff', [x + 68, ry - 34], [x + 78, ry - 8], [x + 58, ry - 8]); R('#fff', x + 58, ry - 10, 20, 26, 3); P('#ff7d5c', [x + 58, ry + 4], [x + 49, ry + 19], [x + 58, ry + 15]); P('#ff7d5c', [x + 78, ry + 4], [x + 87, ry + 19], [x + 78, ry + 15]); glow(x + 68, ry + 24, 26, '255,200,110', 1); g.globalAlpha = 1; } },
  { x: 895, w: 300, h: 210, f(x) { [['#ffcf6b', '#d9493f'], ['#8fb4ff', '#1c49ff'], ['#f7a4c0', '#8f4be0']].forEach(([c, a], i) => { const q = x - 150 + i * 100, h = [170, 196, 160][i]; R(c, q, -h, 98, h); win(q + 8, -h + 10, 82, h - 108, 2, 1, i + 20); R('#fff4d6', q + 10, -66, 48, 48, 3); R('#5a3420', q + 66, -68, 24, 68, 2); for (let j = 0; j < 7; j++) { g.fillStyle = j % 2 ? '#fff' : a; g.beginPath(); g.moveTo(q + j * 14, -92); g.lineTo(q + 14 + j * 14, -92); g.lineTo(q + 14 + j * 14, -74); g.arc(q + 7 + j * 14, -74, 7, 0, PI); g.fill(); } for (let j = 0; j < 3; j++) O(['#ff7d5c', '#1fae83', '#ffb14a'][(i + j) % 3], q + 20 + j * 13, -26, 6); }); } },
  { x: 1210, w: 200, h: 640, f(x) { g.fillStyle = grad(x - 90, 0, x + 90, 0, '#3f6fe6', '#1b2f8f'); g.beginPath(); g.moveTo(x - 90, 0); g.lineTo(x - 90, -560); g.lineTo(x + 90, -640); g.lineTo(x + 90, 0); g.fill(); win(x - 82, -545, 164, 500, 6, 18, 40, '190,225,255'); R('#0b1a5e', x - 34, -44, 68, 44); R('#ffd98a', x - 27, -37, 54, 37); L('#c9d6ff', 3, [x + 60, -628], [x + 60, -690]); O(`rgba(255,110,110,${.5 + .5 * sin(t * 3 + 1)})`, x + 60, -692, 5); } },
  { x: -985, w: 220, h: 230, f(x) { R('#ffc0b0', x - 105, -140, 210, 140); P('#d9604f', [x - 124, -138], [x + 124, -138], [x, -224]); win(x - 98, -122, 72, 66, 2, 1, 61); win(x + 28, -122, 72, 66, 2, 1, 62); R('#8f3f35', x - 19, -76, 38, 76, 18); const k = 1 + .08 * sin(t * 2.6); g.save(); g.translate(x, -166); g.scale(k, k); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 15); g.bezierCurveTo(-26, -4, -14, -22, 0, -8); g.bezierCurveTo(14, -22, 26, -4, 0, 15); g.fill(); g.restore(); person(x - 62, 0, 1, '#3f7bff', { stand: 1, arm: .9, wave: 1 }); person(x + 60, 0, 2, '#1fd59d', { stand: 1, side: -1, arm: .9, wave: 1 }); } },
  { x: -1640, w: 340, h: 360, f(x) { g.fillStyle = grad(0, -200, 0, 0, '#f3e2bd', '#c4a274'); g.fillRect(x - 170, -170, 340, 170); win(x - 160, -156, 110, 120, 3, 2, 71); win(x + 52, -156, 110, 120, 3, 2, 72); R('#fff3d6', x - 52, -216, 104, 216); for (let i = 0; i < 4; i++) R('#d9c196', x - 42 + i * 25, -150, 10, 122); P('#fff3d6', [x - 62, -214], [x + 62, -214], [x, -250]); R('#e7d3a8', x - 40, -280, 80, 40); g.fillStyle = grad(x - 44, 0, x + 44, 0, '#46d8b4', '#137a6d'); g.beginPath(); g.arc(x, -278, 44, PI, 0); g.fill(); L('#fff', 3, [x, -320], [x, -346]); R('#6b4726', x - 13, -70, 26, 70, 12); person(x - 108, 0, 4, '#8f7bff', { stand: 1, arm: .1 }); person(x + 104, 0, 3, '#ff8d5c', { stand: 1, side: -1, arm: .1 }); } },
  { x: 1500, w: 290, h: 320, f(x) { R('#6d7ff0', x - 140, -150, 280, 150); win(x - 132, -138, 264, 84, 6, 2, 81, '170,255,230'); R('#3b46a8', x - 146, -156, 292, 9); R('#c9d6ff', x - 66, -196, 132, 42); g.fillStyle = grad(x - 72, 0, x + 72, 0, '#f2f6ff', '#8fa0dc'); g.beginPath(); g.arc(x, -194, 70, PI, 0); g.fill(); g.save(); g.translate(x, -214); g.rotate(-.95 + .12 * sin(t * .3)); R('#10204a', 0, -13, 38, 26); R('#ffcf6b', 30, -10, 64, 20, 4); g.globalCompositeOperation = 'lighter'; g.fillStyle = grad(94, 0, 560, 0, 'rgba(150,255,225,.45)', 'rgba(150,255,225,0)'); g.beginPath(); g.moveTo(94, -8); g.lineTo(560, -60); g.lineTo(560, 60); g.lineTo(94, 8); g.fill(); g.restore(); R('#232c80', x - 18, -52, 36, 52, 3); } }
];
const tree = (x, s, k) => { R('#4a2f2a', x - 4 * s, -48 * s, 8 * s, 48 * s); for (const [a, b, r] of [[0, -84, 34], [-20, -64, 26], [20, -66, 27]]) O(k ? '#17866a' : '#126b5a', x + a * s + sin(t * .8 + x) * 2, b * s, r * s); };
const post = x => { L('#5668b8', 4, [x, 0], [x, -104]); O('#ffe9b5', x, -110, 8); glow(x, -108, 74, '255,215,140', .55); };
function street(x0, x1) {
  const see = (x, w) => x + w > x0 && x - w < x1;
  // Lycabettus-like hills and the Acropolis behind the town
  for (const [c, y, a, f, p] of [['#101f63', -250, 120, .0011, 0], ['#0d1850', -150, 90, .0017, 2]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x0 - 60, 4); for (let x = floor(x0 / 60) * 60 - 60; x <= x1 + 90; x += 60) g.lineTo(x, y - a * (sin(x * f + p) + .4 * sin(x * f * 2.7))); g.lineTo(x1 + 90, 4); g.fill(); }
  if (see(560, 330)) { g.save(); g.translate(560, -372); g.scale(1.15, 1.15); P('#17297c', [-250, 160], [-170, 42], [-128, 14], [148, 14], [196, 50], [250, 160]); glow(0, -10, 190, '255,205,130', .5); R('#ffe2ae', -78, 6, 156, 9); for (let i = 0; i < 8; i++) R('#ffd596', -70 + i * 19, -36, 9, 42); R('#ffe2ae', -78, -46, 156, 11); P('#ffd596', [-80, -46], [80, -46], [0, -70]); g.restore(); }
  R('#0a1136', x0 - 20, 0, x1 - x0 + 40, 700); R('#26348c', x0 - 20, 0, x1 - x0 + 40, 9); for (let x = floor(x0 / 90) * 90; x < x1 + 90; x += 90) R('#33429e', x, 46, 46, 5);
  homes.forEach(h => { if (see(h.x, h.w)) h.f(h.x); });
  for (const [x, s] of [[-445, 1.1], [-810, 1.25], [-838, .9], [-1130, 1], [-1445, 1.15], [-1850, 1.3], [-1890, 1], [420, 1.1], [722, .95], [1075, 1.05], [1345, 1], [1690, 1.3], [1740, 1]]) if (see(x, 60)) tree(x, s, s > 1.05);
  for (const x of [-400, -790, -1108, -1475, 395, 735, 1062, 1330]) if (see(x, 90)) post(x);
  for (let i = 0; i < 9; i++) { const d = i % 2 ? 1 : -1, x = ((i * 431 + d * t * (17 + i % 3 * 5)) % 3900 + 3900) % 3900 - 1950; if (!see(x, 40)) continue; g.save(); g.translate(x, 34); g.scale(.78, .78); const s = sin(t * 6 + i); L('#1a2350', 9, [0, -42], [s * 11, 0]); L('#222d66', 9, [0, -42], [-s * 11, 0]); g.translate(0, 0); const y0 = -42; R(['#ff8d5c', '#1fd59d', '#8f7bff', '#ffcf6b'][i % 4], -13, y0 - 44, 26, 50, 11); O(skin[i % 5], d * 2, y0 - 60, 12); g.fillStyle = hair[i % 5]; g.beginPath(); g.arc(0, y0 - 63, 12.5, PI, T); g.fill(); g.restore(); }
  const cx = ((t * 95) % 4400) - 2200; if (see(cx, 90)) { g.save(); g.translate(cx, 66); R('#1fd59d', -62, -34, 124, 26, 9); g.fillStyle = '#1fd59d'; g.beginPath(); g.moveTo(-38, -32); g.lineTo(-22, -56); g.lineTo(24, -56); g.lineTo(42, -32); g.fill(); P('#bfe4ff', [-28, -34], [-17, -51], [0, -51], [0, -34]); P('#bfe4ff', [5, -34], [5, -51], [21, -51], [33, -34]); O('#060a2a', -34, -8, 12); O('#060a2a', 36, -8, 12); O('#8fa3dd', -34, -8, 5); O('#8fa3dd', 36, -8, 5); glow(78, -20, 46, '255,240,190', .9); g.restore(); }
}
// ---------- The sky, in the order of the list of methods ----------
const stars = [[-330, -1090], [-250, -1400], [40, -1235], [330, -1420], [360, -1120], [10, -1520]], links = [[0, 1], [1, 2], [2, 3], [2, 4], [0, 2], [1, 5], [5, 3], [3, 4]];
const r0 = seed(12), dots = Array.from({ length: 420 }, () => [r0() * 5200 - 2600, -240 - r0() * 1700, r0(), r0() * T]);
let starA = 1;
function sky(active, x0, x1, y0, y1, moon) {
  for (const [x, y, z, a] of dots) if (x > x0 && x < x1 && y > y0 && y < y1) R(`rgba(225,235,255,${(.2 + .7 * z) * (.6 + .4 * sin(t * 1.7 + a))})`, x, y, 1.6 + z * 2.4, 1.6 + z * 2.4);
  starA += ((moon || view === 1 ? 1 : 0) - starA) * .07;
  if (y0 < -760 && starA > .02) {
    g.save(); g.globalAlpha = starA;
    if (moon) { O('#fff3cf', 640, -960, 44); O('rgba(9,16,70,1)', 662, -972, 40); }
    links.forEach(([a, b], i) => { const A = stars[a], B = stars[b], on = active === a || active === b; L(on ? 'rgba(31,213,157,.95)' : 'rgba(140,180,255,.5)', on ? 4 : 2.5, A, B); const q = (t * .28 + i * .21) % 1; glow(mix(A[0], B[0], q), mix(A[1], B[1], q), 20, '225,245,255', sm(q * 6) * sm((1 - q) * 6)); });
    stars.forEach(([x, y], i) => { const on = active === i, k = (on ? 1.5 : 1) * (1 + .12 * sin(t * 2 + i)); glow(x, y, 78 * k, on ? '31,213,157' : '150,190,255', .8); g.save(); g.translate(x, y); g.rotate(t * .15 + i); g.scale(k, k); g.fillStyle = on ? '#1fd59d' : '#fff'; g.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? 7 : 24; g.lineTo(cos(j * PI / 4) * r, sin(j * PI / 4) * r); } g.fill(); g.restore(); }); g.restore();
  }
}
// ---------- Labels keep the same size on every screen ----------
let hits = [];
function label(m, x, y, text, on, o, font, free) {
  g.font = `600 ${o.small ? 13.5 : 16}px ${font}`; const w = g.measureText(text).width + (o.small ? 20 : 28), h = o.small ? 28 : 34, X = free ? m.x + x * m.k : max(8 + w / 2, min(o.W - 8 - w / 2, m.x + x * m.k)), Y = m.y + y * m.k;
  g.fillStyle = on ? '#1fd59d' : 'rgba(5,11,51,.88)'; g.strokeStyle = on ? '#1fd59d' : 'rgba(150,180,255,.7)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(X - w / 2, Y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.fillStyle = on ? '#01020c' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, X, Y + 1);
}
function camera(v, o) {
  const b = o.box, f = (w, h, x, y) => { const k = min(b.w / w, b.h / h); return { k, x: b.x + b.w / 2 - x * k, y: b.y + b.h / 2 - y * k }; };
  if (v === 0) return f(720, 800, 0, -352);
  if (v === 1) return o.small ? f(860, 700, 0, -1300) : f(1000, 640, 20, -1300);
  const k = o.small ? min(b.h / 560, .62) : min(max(o.W / 2700, .42), (o.H - 96 - b.y - 330) / 560 + .14, .8), c = o.active >= 0 ? homes[o.active].x : o.drift; street.c = mix(street.c ?? 0, c, .06);
  return { k, x: o.W / 2 - street.c * k + (o.small ? 0 : o.W * .1), y: o.small ? b.y + b.h - 70 : o.H - 96 };
}
const rows = []; homes.map((h, i) => i).sort((a, b) => homes[a].x - homes[b].x).forEach((i, k) => { rows[i] = k % 2; });
let cam = null, from = null, last = 0, view = 0, at = 0;
return {
  homes, stars, rooms, logo: null, house, begin(ctx, time) { g = ctx; t = time; },
  kit: { R, O, L, P, grad, glow, person, plant, tree, post, homes, win, flag, seed, sm, mix, logo: () => town.logo },
  draw(ctx, o) {
    g = ctx; const now = performance.now(); t = o.t;
    if (o.view !== view) { from = cam; view = o.view; at = now; if (view === 2) street.c = 0; }
    const c = camera(view, o), m = o.still ? 1 : sm((now - at) / 1500);
    if (from && m < 1) { const k = from.k * pow(c.k / from.k, m), fx = (o.W / 2 - from.x) / from.k, fy = (o.H / 2 - from.y) / from.k, cx = (o.W / 2 - c.x) / c.k, cy = (o.H / 2 - c.y) / c.k; cam = { k, x: o.W / 2 - mix(fx, cx, m) * k, y: o.H / 2 - mix(fy, cy, m) * k }; } else { cam = c; from = null; }
    const x0 = -cam.x / cam.k, x1 = (o.W - cam.x) / cam.k, y0 = -cam.y / cam.k, y1 = (o.H - cam.y) / cam.k;
    g.save(); g.translate(cam.x, cam.y); g.scale(cam.k, cam.k); g.lineCap = 'round'; g.lineJoin = 'round';
    sky(view === 1 ? o.active : -1, x0, x1, y0, y1, !o.small); if (y1 > -700) { street(x0, x1); house(view === 0 ? o.active : null, true); } g.restore();
    if (m > .85) { g.globalAlpha = sm((m - .85) / .15);
      o.words.forEach((w, i) => { const on = i === o.active; if (view === 0 && (on || !o.small && cam.k * 213 > 163)) { const q = rooms[i]; label(cam, q.x + q.w / 2, q.y - 4, w, on, cam.k * 213 < 195 ? { ...o, small: true } : o, o.font); } if (view === 1) label(cam, stars[i][0], stars[i][1] + (o.small ? 78 : 58), w, on, o, o.font); if (view === 2) { const h = homes[i], X = cam.x + h.x * cam.k; if (o.small ? on : X > -160 && X < o.W + 160) label(cam, h.x, (o.small ? 40 : rows[i] ? 72 : 32) / cam.k, w, on, o, o.font, !o.small); } }); g.globalAlpha = 1; }
  },
  // Which room, star or building is at this point of the screen?
  hit(px, py) {
    if (!cam) return -1; const x = (px - cam.x) / cam.k, y = (py - cam.y) / cam.k;
    if (view === 0) return rooms.findIndex(q => x > q.x && x < q.x + q.w && y > q.y - 150 && y < q.y);
    if (view === 1) return stars.findIndex(s => hypot(s[0] - x, s[1] - y) < 95);
    return homes.findIndex(h => abs(x - h.x) < h.w / 2 + 12 && y > -h.h && y < 90);
  }
};
})();
