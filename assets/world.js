// The painted world: the ESB planet on the home page and the six service scenes.
// Each service has one place (see "sets"). It stands on the planet and fills its own page.
window.world = (() => {
const { sin, cos, PI, min, max, abs, floor, hypot } = Math, T = 2 * PI, K = town.kit;
const { R, O, L, P, grad, glow, person, plant, tree, post, homes, win, flag, seed, sm, mix } = K;
let g, t = 0;
const who = (x, y, k, shirt, o, s = 1.3) => { g.save(); g.translate(x, y); g.scale(s, s); person(0, 0, k, shirt, o); g.restore(); };
const put = (x, y, s, f) => { g.save(); g.translate(x, y); g.scale(s, s); f(); g.restore(); };
const line = (c, w, f) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); f(); g.stroke(); };
const cloud = (x, y, s, c = 'rgba(255,255,255,.85)') => { g.fillStyle = c; g.beginPath(); for (const [a, b, r] of [[-46, 0, 24], [-14, -16, 34], [26, -8, 28], [54, 2, 19]]) { g.moveTo(x + (a + r) * s, y + b * s); g.arc(x + a * s, y + b * s, r * s, 0, T); } g.roundRect(x - 68 * s, y - 2 * s, 140 * s, 25 * s, 12 * s); g.fill(); };
const turbine = (x, y, h, sp, k) => {
  P('#f4f8ff', [x - 7, y], [x + 7, y], [x + 3.5, y - h], [x - 3.5, y - h]); P('#c3d2f0', [x + 1, y], [x + 7, y], [x + 3.5, y - h], [x + 1, y - h]);
  g.save(); g.translate(x, y - h); g.rotate(t * sp + k); for (let i = 0; i < 3; i++) { g.rotate(T / 3); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-13, -h * .16, 0, -h * .5); g.quadraticCurveTo(4, -h * .2, 4, 0); g.fill(); } g.restore(); O('#1fd59d', x, y - h, 8);
};
const sheet = (x, y, a, s = 1, tick) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); R('#fff', -19, -25, 38, 50, 3); for (let i = 0; i < 4; i++) R('#b9c8ee', -13, -17 + i * 9, i === 3 ? 14 : 26, 3.5, 1); R(tick ? '#1fd59d' : '#ff8d5c', -13, -21, 11, 3, 1); if (tick) { O('#1fd59d', 11, 16, 9); L('#fff', 2.6, [7, 16], [10, 19], [16, 12]); } g.restore(); };

// ---------- The six places. Ground is y = 0, centre is x = 0. ----------
const sets = {
  esg() {
    g.fillStyle = grad(0, -300, 0, 0, '#46cf8c', '#148a68'); g.beginPath(); g.moveTo(-330, 0); g.bezierCurveTo(-240, -40, -190, -240, -60, -262); g.lineTo(60, -262); g.bezierCurveTo(190, -230, 230, -60, 330, 0); g.fill();
    turbine(-150, -196, 270, 1.1, 0); turbine(128, -214, 330, .85, 1); turbine(232, -84, 220, 1.3, 2);
    P('#8a6a55', [-50, -262], [52, -262], [72, 0], [-72, 0]); g.fillStyle = grad(0, -262, 0, 0, '#dff8ff', '#4cc3f5'); g.beginPath(); g.moveTo(-34, -264); g.lineTo(36, -264); g.lineTo(52, 4); g.lineTo(-52, 4); g.fill();
    for (let i = 0; i < 9; i++) { const q = (t * .55 + i * .37) % 1, x = -28 + i * 7; L('rgba(255,255,255,.85)', 3, [x * (1 + q * .4), -262 + q * 235], [x * (1.05 + q * .4), -262 + q * 235 + 26]); }
    for (let i = 0; i < 7; i++) O('rgba(255,255,255,.8)', -56 + i * 19, -2 + sin(t * 3 + i * 2) * 3, 11 + 3 * sin(t * 2 + i));
    for (let i = 0; i < 3; i++) { const x = 98 + i * 66; P('#1c3f9e', [x, -12], [x + 54, -12], [x + 68, -52], [x + 14, -52]); L('#8fc2ff', 1.5, [x + 18, -12], [x + 32, -52]); L('#8fc2ff', 1.5, [x + 36, -12], [x + 50, -52]); L('#8fc2ff', 1.5, [x + 7, -32], [x + 61, -32]); L('#e8f0ff', 4, [x + 32, -12], [x + 32, 0]); }
    tree(-300, .95, 1); tree(-262, 1.2, 0); tree(-90, .7, 1);
    who(-196, 0, 3, '#ffcf6b', { stand: 1, arm: -.3 }, 1.15); who(-112, 0, 4, '#ff7d5c', { stand: 1, side: -1, arm: -.3 }, 1.15); L('#7a4a2c', 5, [-154, 0], [-154, -40]); O('#5fe39f', -154, -54 + sin(t * 1.4) * 1.5, 19); O('#1fae83', -164, -44, 11);
  },
  policy() {
    R('#dfe6fb', -345, -16, 690, 16); R('#c5d0f2', -322, -34, 644, 20); g.fillStyle = grad(0, -340, 0, -34, '#ff9f6e', '#d8566a'); g.fillRect(-300, -345, 600, 311); R('#8f3657', -300, -44, 600, 10);
    R('#fff', -118, -318, 236, 122, 5); const q = t * .45 % 4, S = [[-84, -258], [-6, -288], [-6, -228], [78, -258]];
    for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 3]]) L(q > b ? '#1fd59d' : '#cdd8f6', 4, S[a], S[b]); S.forEach((s, i) => { R(q > i ? '#1fd59d' : '#7f9bf0', s[0] - 21, s[1] - 14, 42, 28, 7); R('#fff', s[0] - 11, s[1] - 2.5, 22, 5, 2); });
    who(-206, -44, 0, '#3f7bff', { stand: 1, arm: .7, wave: 1 }); who(205, -44, 1, '#1fae83', { stand: 1, side: -1, arm: .5 });
    who(-92, -62, 2, '#ffcf6b', { arm: .1 }); who(14, -62, 3, '#8f7bff', { arm: .1, side: -1, glasses: 1 }); who(104, -62, 4, '#20307c', { side: -1, arm: .1 });
    R('#8a4a2c', -146, -118, 292, 14, 5); R('#6d3821', -128, -106, 256, 64); R('#fff8e6', -70, -124, 40, 6); R('#fff8e6', 34, -124, 40, 6); plant(-2, -117, .8);
    for (const x of [-316, -266, 266, 316]) { g.fillStyle = grad(x - 17, 0, x + 19, 0, '#fff', '#a9b7e4'); g.fillRect(x - 15, -338, 30, 304); R('#eef2ff', x - 21, -346, 42, 12); R('#eef2ff', x - 21, -44, 42, 12); }
    R('#eef2ff', -352, -374, 704, 30); P('#dfe6fb', [-366, -374], [366, -374], [0, -480]); P('#8fa6ea', [-250, -388], [250, -388], [0, -458]); O('#1fd59d', 0, -418, 19); L('#fff', 5, [-9, -418], [-2, -410], [10, -426]); flag(0, -478, '#3f7bff', 66);
  },
  business() {
    const B = [[-272, 118, '#ff9a6b', '#d95f4c'], [-150, 200, '#ffd36b', '#e79a35'], [-28, 290, '#36d3ab', '#12866f'], [94, 390, '#5a93ff', '#2348c4'], [222, 505, '#a77bff', '#5f35bd']];
    B.forEach(([x, h, a, b], i) => { const e = h * (1 + .012 * sin(t * 1.3 - i)); g.fillStyle = grad(0, -e, 0, 0, a, b); g.beginPath(); g.roundRect(x - 56, -e, 112, e, [8, 8, 0, 0]); g.fill(); win(x - 48, -e + 14, 96, e - (i ? 76 : 78), 3, max(1, floor(h / 48) - 1), 90 + i); R('#fff', x - 60, -e - 6, 120, 10, 3); R('#1b2560', x - 17, -46, 34, 46, 4); R('#ffd98a', x - 12, -41, 24, 41, 2); });
    for (let j = 0; j < 8; j++) R(j % 2 ? '#fff' : '#1fd59d', -328 + j * 14, -62, 14, 19, [0, 0, 7, 7]);
    who(-272, -126, 1, '#1c49ff', { stand: 1, arm: .8, wave: 1 }, 1.05); who(-150, -208, 0, '#8f4be0', { stand: 1, arm: .3 }, 1.05); who(-28, -298, 4, '#ff7d5c', { stand: 1, arm: .8, wave: 1 }, 1.05); who(94, -398, 2, '#ffcf6b', { stand: 1, arm: .3 }, 1.05); who(212, -514, 3, '#1fd59d', { stand: 1, arm: .95 }, 1.05); flag(254, -512, '#1fd59d', 96);
    const q = t * .2 % 1, y = -140 - q * 520, x = -326 - q * 20; g.globalAlpha = 1 - q * q; glow(x, y + 34, 40, '255,190,90', 1); P('#fff', [x, y - 50], [x + 16, y - 14], [x - 16, y - 14]); R('#fff', x - 16, y - 16, 32, 38, 5); O('#3f7bff', x, y - 2, 8); P('#ff7d5c', [x - 16, y + 4], [x - 30, y + 28], [x - 16, y + 22]); P('#ff7d5c', [x + 16, y + 4], [x + 30, y + 28], [x + 16, y + 22]); P('#ffcf6b', [x - 9, y + 22], [x + 9, y + 22], [x, y + 44 + 6 * sin(t * 30)]); g.globalAlpha = 1;
  },
  communication() {
    for (const e of [-1, 1]) L('#ff6f61', 8, [196 + e * 62, 0], [196 + e * 6, -470]); for (let i = 0; i < 9; i++) { const y = -i * 50, w = 62 - i * 6, w2 = 56 - i * 6; L(i % 2 ? '#fff' : '#ff6f61', 5, [196 - w, y], [196 + w2, y - 50], [196 - w2, y - 50], [196 + w, y]); } L('#fff', 6, [196, -466], [196, -540]);
    for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; for (const e of [0, PI]) line(`rgba(255,240,190,${1 - q})`, 6, () => g.arc(196, -540, 26 + q * 130, e - .7, e + .7)); } glow(196, -540, 70, '255,140,110', .9); O('#fff', 196, -540, 10);
    R('#f2f5ff', -330, -262, 420, 262, 8); g.fillStyle = grad(0, -250, 0, 0, '#ff7fa8', '#a63f9c'); g.fillRect(-316, -248, 392, 236); R('#5e2369', -316, -22, 392, 12); R('#c9d4f5', -342, -276, 444, 16, 4);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) P(i + j & 1 ? '#ff97b8' : '#e8669b', [-306 + i * 24, -238 + j * 24], [-284 + i * 24, -238 + j * 24], [-295 + i * 24, -218 + j * 24]);
    R('#1b1550', -128, -232, 130, 82, 5); const c = ['#1fd59d', '#ffcf6b', '#6fb0ff']; for (let i = 0; i < 9; i++) { const h = 10 + 44 * abs(sin(t * 1.7 + i * .8)); R(c[i % 3], -119 + i * 13, -191 - h / 2, 8, h, 4); }
    who(-212, -30, 1, '#ffcf6b', { arm: .3 }); R('#fff', -274, -106, 176, 13, 5); R('#c884d8', -262, -94, 152, 72); L('#1b1550', 5, [-152, -106], [-160, -138]); g.save(); g.translate(-164, -146); g.rotate(-.35); R('#1b1550', -10, -16, 20, 30, 10); R('#8fa6ea', -10, -16, 20, 14, 8); g.restore(); line('#1b1550', 5, () => g.arc(-211, -122, 21, PI * 1.05, PI * 1.95)); R('#1fd59d', -217, -128, 10, 17, 4);
    who(38, -22, 2, '#3f7bff', { stand: 1, side: -1, arm: .15 }); R('#1b1550', -26, -132, 42, 28, 5); P('#1b1550', [-26, -124], [-40, -132], [-40, -104], [-26, -112]); L('#1b1550', 4, [-6, -104], [-24, -22]); L('#1b1550', 4, [-6, -104], [12, -22]); O(`rgba(255,80,80,${.5 + .5 * sin(t * 3)})`, 8, -124, 4);
    const bub = (x, y, col, f, k) => { g.save(); g.translate(x, y + sin(t * 1.2 + k) * 9); g.fillStyle = col; g.beginPath(); g.roundRect(-46, -34, 92, 62, 20); g.moveTo(-14, 24); g.lineTo(-22, 48); g.lineTo(12, 26); g.fill(); f(); g.restore(); };
    bub(-276, -366, '#fff', () => { g.fillStyle = '#ff5f7e'; g.beginPath(); g.moveTo(0, 16); g.bezierCurveTo(-32, -6, -16, -30, 0, -12); g.bezierCurveTo(16, -30, 32, -6, 0, 16); g.fill(); }, 0);
    bub(-134, -414, '#1fd59d', () => L('#fff', 9, [-17, -4], [-4, 9], [18, -16]), 2); bub(4, -354, '#ffcf6b', () => { for (let i = 0; i < 3; i++) O('#7a4a10', -20 + i * 20, -3 + sin(t * 4 - i) * 4, 6); }, 4);
    put(-262, -276, 1, () => { L('#8fa6ea', 6, [0, 0], [0, -20]); g.save(); g.translate(0, -28); g.rotate(-.7); g.fillStyle = '#eef2ff'; g.beginPath(); g.arc(0, 0, 32, 0, PI); g.fill(); L('#ff6f61', 4, [0, 0], [0, -24]); g.restore(); });
  },
  regulation() {
    const book = (x, y, w, h, c, c2, k) => { R(c, x - w / 2, y - h, w, h, 8); R('#fff6df', x - w / 2 + (k ? 16 : -2), y - h + 9, w - 14, h - 18, 3); for (let i = 1; i < 4; i++) R('#e5d3a8', x - w / 2 + (k ? 16 : -2), y - h + 9 + i * (h - 18) / 4, w - 14, 1.8); R(c2, k ? x - w / 2 : x + w / 2 - 16, y - h, 16, h, 7); };
    book(-70, 0, 400, 92, '#3f7bff', '#234bc0', 1); book(-54, -92, 350, 72, '#ff7d5c', '#cf4b3a', 0); book(-82, -164, 330, 78, '#1fd59d', '#118a68', 1); book(-62, -242, 270, 58, '#ffcf6b', '#dc9430', 0);
    R('#7a3e22', -92, -74, 48, 74, [24, 24, 0, 0]); O('#ffcf6b', -54, -34, 4); for (const x of [-196, -146, 4, 54]) { R('#ffe39a', x, -62, 28, 34, 5); glow(x + 14, -45, 30, '255,220,130', .5); }
    [['#8f7bff', 214], ['#ff9f6e', 246], ['#36d3ab', 196], ['#5a93ff', 232]].forEach(([c, h], i) => { const x = 146 + i * 47; R(c, x, -h, 43, h, 5); R('rgba(255,255,255,.55)', x, -h + 20, 43, 7); R('rgba(255,255,255,.55)', x, -h + 34, 43, 4); R('#fff', x + 11, -92, 21, 34, 3); });
    put(-62, -300, 1, () => { const b = sin(t * .9) * .09; L('#c98a2a', 9, [0, 0], [0, -132]); R('#c98a2a', -36, -9, 72, 10, 4); O('#ffcf6b', 0, -138, 11); g.save(); g.translate(0, -126); g.rotate(b); L('#ffcf6b', 8, [-92, 0], [92, 0]); g.restore(); for (const e of [-1, 1]) { const x = e * 92 * cos(b), y = -126 + e * 92 * sin(b); L('#ffe7b0', 2.5, [x - 32, y + 56], [x, y], [x + 32, y + 56]); g.fillStyle = '#ffcf6b'; g.beginPath(); g.arc(x, y + 54, 36, 0, PI); g.fill(); if (e < 0) for (let i = 0; i < 3; i++) R('#fff', x - 20, y + 48 - i * 6, 40, 5); else { O('#1fd59d', x, y + 36, 17); L('#fff', 4, [x - 8, y + 36], [x - 2, y + 42], [x + 9, y + 29]); } } });
    for (const x of [106, 138]) L('#8a5a38', 6, [x, 0], [x - 24, -236]); for (let i = 1; i < 9; i++) L('#8a5a38', 5, [106 - i * 2.7, -i * 26], [138 - i * 2.7, -i * 26]);
    who(112, -114, 3, '#ff5f7e', { stand: 1, arm: .5 }, 1.15); who(92, -240, 0, '#3f7bff', { side: -1, arm: .1, glasses: 1 }, 1.15); who(-300, 0, 2, '#ffcf6b', { stand: 1, arm: .6, wave: 1 });
    for (let i = 0; i < 6; i++) { const q = (t * .09 + i / 6) % 1, e = sm(q), x = mix(-430, 226, e), y = -210 - 250 * sin(e * PI) - i % 2 * 26 + e * 10; g.globalAlpha = min(1, q * 8, (1 - q) * 8); sheet(x, y, (1 - e) * sin(t * 1.3 + i) * .9, .95, e > .55); g.globalAlpha = 1; }
  },
  events() {
    for (const x of [-318, 318]) { L('#d6dcff', 7, [x - 11, 0], [x - 11, -430]); L('#d6dcff', 7, [x + 11, 0], [x + 11, -430]); for (let i = 0; i < 10; i++) L('#aab6f2', 3, [x - 11, -i * 43], [x + 11, -i * 43 - 43]); } R('#d6dcff', -345, -452, 690, 9); R('#d6dcff', -345, -428, 690, 7); for (let i = 0; i < 17; i++) L('#aab6f2', 3, [-340 + i * 40, -446], [-320 + i * 40, -424]);
    R('#fff', -222, -392, 444, 268, 8); g.save(); g.beginPath(); g.rect(-212, -382, 424, 248); g.clip(); g.fillStyle = grad(-212, -382, 212, -134, '#ffb14a', '#ff5f8f'); g.fillRect(-212, -382, 424, 248);
    for (let i = 0; i < 12; i++) line(`rgba(255,255,255,${.25 + i * .05})`, 3, () => { for (let j = 0; j <= 24; j++) { const v = j / 12 - 1; g.lineTo(v * 215, -256 + sin(v * 3 + t * .7) * 46 + (i - 6) * 13 * sin(v * 2.2 - t * .5)); } });
    if (K.logo()) { O('#071034', 128, -300, 44); g.translate(84, -344); g.scale(88 / 199, 88 / 199); g.fillStyle = '#1fd59d'; g.fill(K.logo(), 'evenodd'); } g.restore();
    P('#7c4be0', [-330, -46], [330, -46], [364, 0], [-364, 0]); R('#b78cff', -330, -54, 660, 10, 3); for (let i = 0; i < 13; i++) O(sin(t * 3 + i) > 0 ? '#ffe39a' : '#ffb14a', -318 + i * 53, -22, 6);
    g.save(); g.globalCompositeOperation = 'lighter'; [['255,120,200', -230], ['120,200,255', -80], ['255,220,120', 80], ['130,255,200', 230]].forEach(([c, x], i) => { const a = x * -.35 + sin(t * .8 + i * 1.7) * 130; g.fillStyle = grad(0, -424, 0, -50, `rgba(${c},.5)`, `rgba(${c},.04)`); g.beginPath(); g.moveTo(x - 8, -424); g.lineTo(x + 8, -424); g.lineTo(x + a + 78, -50); g.lineTo(x + a - 78, -50); g.fill(); }); g.restore(); for (const x of [-230, -80, 80, 230]) { R('#1b1550', x - 14, -434, 28, 24, 6); O('#fff', x, -410, 8); }
    R('#fff', -166, -132, 58, 80, 6); R('#1fd59d', -158, -122, 42, 26, 4); who(-188, -54, 1, '#1c49ff', { stand: 1, arm: .7, wave: 1 }, 1.45); who(92, -54, 4, '#1fd59d', { stand: 1, side: -1, arm: .2 }, 1.45); L('#1b1550', 4, [58, -128], [50, -150]);
    const r = seed(8); for (let i = 0; i < 34; i++) { const a = r(), b = r(), q = (t * (.09 + a * .08) + b) % 1; g.save(); g.translate(-340 + r() * 680 + sin(t + i) * 14, -470 + q * 460); g.rotate(t * 2 + i); g.globalAlpha = min(1, (1 - q) * 5); R(['#1fd59d', '#ffcf6b', '#ff7d5c', '#6fb0ff', '#fff'][i % 5], -5, -3, 10, 6, 1); g.restore(); }
  }
};
// ---------- A service page: sky, hills, its place, ground ----------
const look = {
  esg: { sky: ['#0d6fa8', '#49bcc4', '#ffe0a3'], hill: ['#58bfa0', '#2b9c7c'], land: ['#17805f', '#063a35'], sun: [330, -520, '255,240,180'] },
  policy: { sky: ['#2a2f9c', '#7a5fd0', '#ffb59a'], hill: ['#8a6ad0', '#5a49b4'], land: ['#39409f', '#10144e'], sun: [-420, -330, '255,215,170'] },
  business: { sky: ['#1a55c9', '#5fa6f2', '#ffd59a'], hill: ['#6f9fe8', '#4478d0'], land: ['#2a55b8', '#0b1c5c'], sun: [420, -330, '255,235,170'] },
  communication: { sky: ['#3a1f8c', '#a04cc0', '#ff9f8f'], hill: ['#8c48b4', '#5f3199'], land: ['#4a2a90', '#170c48'], sun: [-60, -250, '255,190,150'] },
  regulation: { sky: ['#0a5f80', '#2fb0a4', '#ffd98a'], hill: ['#3fa794', '#1f8480'], land: ['#136a70', '#052e3c'], sun: [360, -430, '255,235,170'] },
  events: { sky: ['#1c1266', '#5a2fb4', '#f0609c'], hill: ['#5a2ca4', '#3c1f86'], land: ['#34207e', '#0f0a40'], sun: null }
};
const birds = (x, y, n) => { for (let i = 0; i < n; i++) { const X = x + i * 46 + t * 14 % 900, Y = y + (i % 3) * 24, f = 9 * sin(t * 7 + i); line('#fff', 4, () => { g.moveTo(X - 15, Y - f); g.quadraticCurveTo(X - 5, Y - 5, X, Y); g.quadraticCurveTo(X + 5, Y - 5, X + 15, Y - f); }); } };
function crowd(x0, x1) { for (let row = 0; row < 3; row++) for (let i = -28; i < 14; i++) { const x = i * 66 + row * 31, y = 62 + row * 64 + sin(t * 2.2 + i * 1.7 + row) * 4; if (x < x0 - 40 || x > x1 + 40) continue; const c = ['#6a3fc4', '#4a2ca0', '#2c1a78'][row]; R(c, x - 26, y + 14, 52, 90, 22); O(['#f2c7a5', '#b97a52', '#d79a72', '#8f5a3c'][(i + 40 + row) % 4], x, y, 17); g.fillStyle = ['#2a1a14', '#6b3f22', '#120d12', '#d9a441'][(i * 3 + 200 + row) % 4]; g.beginPath(); g.arc(x, y - 2, 18, 0, T); g.fill(); if ((i + row * 5 + 60) % 7 === 0) { L(c, 10, [x + 20, y + 26], [x + 31, y - 24 + sin(t * 5 + i) * 5]); O('#d79a72', x + 31, y - 30 + sin(t * 5 + i) * 5, 7); } } }
// art = [x, y, r]: the place in the page kept free for the drawing.
const base = o => { const a = o.art; return [a[0], a[1] + a[2] * (o.small ? 1.02 : .98), o.small ? max(a[2] / 330, o.W / 860) : a[2] / 268]; };
function service(ctx, id, o, layer) {
  g = ctx; t = o.t; town.begin(g, t); const c = look[id], [X, Y, k] = base(o), x0 = -X / k, x1 = (o.W - X) / k, y0 = -Y / k, y1 = (o.H - Y) / k;
  g.save(); g.translate(X + o.tx * 8, Y); g.scale(k, k); g.lineCap = g.lineJoin = 'round';
  if (layer !== 1) {
    const b = g.createLinearGradient(0, min(y0, -500), 0, 0); c.sky.forEach((q, i) => b.addColorStop([0, .5, 1][i], q)); g.fillStyle = b; g.fillRect(x0 - 30, y0 - 5, x1 - x0 + 60, -y0 + 10);
    if (c.sun) { glow(c.sun[0], c.sun[1], 330, c.sun[2], .8); O(`rgb(${c.sun[2]})`, c.sun[0], c.sun[1], 56); } else { const r = seed(4); for (let i = 0; i < 150; i++) R(`rgba(255,235,255,${.25 + .5 * r()})`, x0 + r() * (x1 - x0), y0 + r() * -y0 * .8, 3, 3); }
    if (id !== 'events') for (let i = 0; i < 6; i++) { const w = x1 - x0 + 400; cloud(((i * 431 + t * (6 + i)) % w + w) % w + x0 - 200, -400 - (i * 97) % 330, .9 + i % 3 * .45, `rgba(255,255,255,${.5 + i % 2 * .25})`); }
    c.hill.forEach((q, n) => { g.fillStyle = q; g.beginPath(); g.moveTo(x0 - 30, 4); for (let x = floor(x0 / 40) * 40 - 40; x <= x1 + 80; x += 40) g.lineTo(x, -[190, 90][n] - [70, 46][n] * (sin(x * .0042 + n * 2) + .5 * sin(x * .0097 + n))); g.lineTo(x1 + 90, 4); g.fill(); });
  }
  if (layer !== 0) {
    if (id === 'esg') birds(x0 * .6, -560, 5);
    g.fillStyle = grad(0, 0, 0, min(620, y1), c.land[0], c.land[1]); g.fillRect(x0 - 30, -2, x1 - x0 + 60, y1 + 10); R('rgba(255,255,255,.16)', x0 - 30, -2, x1 - x0 + 60, 6);
    for (const [x, s] of [[-470, 1.3], [-520, 1], [-800, 1.4], [-1130, 1.2], [-1190, .9], [-1500, 1.3], [455, 1.2], [520, 1.5]]) if (x > x0 - 60 && x < x1 + 60) tree(x, s, s > 1.15); if (id !== 'esg') for (const x of [-410, -660, -980, -1330, 405]) if (x > x0 - 60 && x < x1 + 60) post(x);
    if (id === 'esg') { g.fillStyle = '#3fb4ea'; g.beginPath(); g.ellipse(0, 34, 260, 30, 0, 0, T); g.fill(); for (let i = 0; i < 4; i++) L('rgba(255,255,255,.6)', 3, [-150 + i * 80 + sin(t + i) * 12, 24 + i % 3 * 10], [-96 + i * 80 + sin(t + i) * 12, 24 + i % 3 * 10]); }
    sets[id](); if (id === 'events') crowd(x0, x1);
  }
  g.restore();
}
// ---------- The planet ----------
const lighthouse = () => {
  P('#5d6a9e', [-120, 0], [-84, -38], [-20, -56], [60, -44], [118, 0]); const c = cos(t * .8); g.save(); g.translate(0, -352); g.globalCompositeOperation = 'lighter'; for (const e of [-1, 1]) { const w = 430 * c * e; P(grad(0, 0, w || 1, 0, "rgba(255,240,180,.75)", "rgba(255,240,180,0)"), [0, -6], [w, -62], [w, 62], [0, 6]); } g.restore();
  P('#fff', [-42, -46], [42, -46], [27, -322], [-27, -322]); for (let i = 0; i < 3; i++) { const y = -84 - i * 84, w = 40 - i * 4.6; P('#1fae83', [-w, y], [w, y], [w - 2.4, y - 44], [-w + 2.4, y - 44]); } R('#20307c', -38, -334, 76, 12, 3); R('#ffe9a8', -22, -374, 44, 42); R('#20307c', -3, -374, 6, 42); P('#ff6f61', [-32, -372], [32, -372], [0, -412]); glow(0, -352, 100, '255,235,160', .95); R('#7a3e22', -13, -88, 26, 42, [13, 13, 0, 0]);
};
const home = i => () => { g.save(); g.translate(-homes[i].x, 0); homes[i].f(homes[i].x); g.restore(); };
const temple = () => { P('#5d9c78', [-210, 0], [-150, -92], [-112, -120], [118, -120], [160, -86], [210, 0]); glow(0, -190, 210, '255,215,140', .5); R('#ffe9c0', -108, -130, 216, 12); for (let i = 0; i < 8; i++) R(i % 2 ? '#ffdba0' : '#fff0d0', -98 + i * 26, -190, 13, 62); R('#ffe9c0', -108, -204, 216, 15); P('#ffdba0', [-112, -204], [112, -204], [0, -238]); tree(-150, .7, 1); tree(150, .8, 0); };
const places = [
  { a: 0, s: .74, h: 560, id: 'esg' }, { a: 30, s: .56, h: 0, f: () => town.house(null) }, { a: 60, s: .66, h: 580, id: 'policy' }, { a: 90, s: 1.05, f: lighthouse },
  { a: 120, s: .68, h: 640, id: 'business' }, { a: 150, s: .95, f: temple }, { a: 180, s: .66, h: 580, id: 'communication' }, { a: 210, s: .95, f: home(6) },
  { a: 240, s: .7, h: 480, id: 'regulation' }, { a: 270, s: 1.05, f: home(3) }, { a: 300, s: .66, h: 480, id: 'events' }, { a: 330, s: 1, f: home(5) }
];
// Morning, noon, sunset, night: top, middle and horizon colours of the sky.
const skies = [['#3a3aa0', '#c46ab4', '#ffb58a'], ['#0d4fc0', '#3b8df0', '#9fdcff'], ['#33208a', '#c04a96', '#ff9a56'], ['#040a35', '#12237c', '#3b3fae']].map(s => s.map(h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16))));
const U = 820;
let ang = 0, spin = 0, aim = null, lastT = null, C = [0, 0, 1];
function planet(ctx, o) {
  g = ctx; t = o.t; town.begin(g, t); const { W, H, small } = o, dt = lastT === null || o.still ? 0 : min(.1, max(0, t - lastT)); lastT = t;
  const Rp = small ? max(W * .66, H * .3) : min(H * .62, W * .37), cx = small ? W / 2 : W * .72, cy = (small ? o.floor + Rp * 1.42 : H + Rp * .2) - o.scroll, k = Rp / U; C = [cx, cy, Rp];
  if (aim !== null) { const d = ((aim - ang + PI) % T + T) % T - PI; ang += d * min(1, dt * 5 + (o.still ? 1 : 0)); if (abs(d) < .004) aim = null; } else if (!o.held) ang += (spin - (o.over ? 0 : .055)) * dt; spin *= .96;
  // Sky. On phones the common sky is already there, and it is always sunset.
  const q = o.air ? 1.75 : (t / 13 + 1.7) % 4, i = floor(q), m = sm((q - i - .45) / .55), col = n => skies[i][n].map((v, j) => floor(mix(v, skies[(i + 1) % 4][n][j], m))), night = i === 3 ? 1 - m : i === 2 ? m : 0;
  if (!o.air) { const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, `rgb(${col(0)})`); b.addColorStop(.52, `rgb(${col(1)})`); b.addColorStop(1, `rgb(${col(2)})`); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  if (night > .02 && !o.air) { const r = seed(9); for (let j = 0; j < 130; j++) { const x = r() * W, y = r() * H * .85, z = r(); R(`rgba(255,255,255,${night * (.3 + .6 * z) * (.6 + .4 * sin(t * 2 + j))})`, x, y, 1 + z * 1.8, 1 + z * 1.8); } }
  // Sun and moon take turns behind the planet
  for (const [z, c, at] of [[1, '255,236,170', 1], [0, '240,244,255', 3]]) { const d = ((q - at - .25 + 6) % 4 - 2) * .8, r = Rp * (small ? 1.72 : 1.62), x = cx + r * sin(d), y = cy - r * cos(d); if (abs(d) > 1.5) continue; glow(x, y, Rp * (z ? .55 : .3), c, z ? .75 : .5); if (z) O(`rgb(${c})`, x, y, Rp * .1); else { g.fillStyle = `rgb(${c})`; g.beginPath(); g.arc(x, y, Rp * .075, .9, .9 + PI); g.quadraticCurveTo(x + Rp * .03, y - Rp * .025, x + Rp * .075 * cos(.9), y + Rp * .075 * sin(.9)); g.fill(); } }
  if (o.beams) o.beams();
  g.save(); g.translate(cx, cy); g.scale(k, k); g.lineCap = g.lineJoin = 'round';
  glow(0, 0, U * 1.35, night > .5 ? '80,150,255' : '255,240,200', .4);
  for (let j = 0; j < 7; j++) { g.save(); g.rotate(t * (.012 + j % 3 * .006) + j * .9); cloud(0, -U * (1.5 + j % 3 * .13), 1.5 + j % 2 * .7, `rgba(255,255,255,${(j % 2 ? .65 : .85) - night * .45})`); g.restore(); }
  { g.save(); g.rotate(sin(t * .07) * .5 - .28); g.translate(0, -U * 1.6 + sin(t * .8) * 16); L('#e8f0ff', 3, [-26, 62], [-15, 104]); L('#e8f0ff', 3, [26, 62], [15, 104]); R('#a9683a', -20, 102, 40, 28, 6); for (let j = 0; j < 5; j++) { g.fillStyle = j % 2 ? '#fff' : '#ff7d5c'; g.beginPath(); g.ellipse(0, 0, 72 - j * 17, 78, 0, 0, T); g.fill(); } g.restore(); }
  // Body: the ESB globe
  g.save(); g.rotate(ang); O('#0a5468', 0, 0, U); g.save(); g.scale(U / 97, U / 97); g.translate(-99, -99); g.fillStyle = '#1fd59d'; g.fill(town.logo, 'evenodd'); g.restore(); g.restore();
  { const s = g.createRadialGradient(-U * .35, -U * .6, U * .2, 0, 0, U); s.addColorStop(0, 'rgba(255,255,220,.28)'); s.addColorStop(.6, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(0,50,80,.4)'); O(s, 0, 0, U); }
  line('#7ff2c4', 16, () => g.arc(0, 0, U - 6, 0, T));
  const lim = small ? 1.05 : 1.9, turn = p => ((p.a * PI / 180 + ang + PI) % T + T) % T - PI;
  for (let j = 0; j < 24; j++) { const A = ((j * 15 + 7.5) * PI / 180 + ang + PI + T * 9) % T - PI; if (abs(A) > lim) continue; g.save(); g.rotate(A); g.translate(0, -U + 3); j % 3 ? tree(0, .8 + j % 2 * .35, j % 2) : post(0); g.restore(); }
  for (const p of places) { const A = turn(p); if (abs(A) > lim) continue; g.save(); g.rotate(A); g.translate(0, -U - 6); g.scale(p.s, p.s); R('#e9efff', -300 * (p.id ? 1.15 : .7), -3, 600 * (p.id ? 1.15 : .7), 20, 10); (p.f || sets[p.id])(); if (o.look === p.id) glow(0, -220, 420, '255,255,220', .25); g.restore(); }
  // Railway around the planet
  line('rgba(6,50,70,.55)', 9, () => g.arc(0, 0, U - 84, 0, T)); line('rgba(235,245,255,.7)', 3, () => g.arc(0, 0, U - 78, 0, T));
  for (let j = 0; j < 5; j++) { g.save(); g.rotate(t * .11 - j * .118 + ang * .2); g.translate(0, -U + 80); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-52, -46, 104, 40, j ? 7 : [7, 26, 7, 7]); g.fill(); R('#ff7d5c', -52, -17, 104, 7); for (let w = 0; w < 3; w++) R('#1c3f9e', -42 + w * 30, -38, 22, 15, 3); O('#1b2560', -30, -4, 7); O('#1b2560', 30, -4, 7); g.restore(); }
  g.restore();
}
// ---------- Phones: one sky and one beam from the top of the page to the bottom ----------
// Colours by page: 0 = top of the first page, 1 = top of the second, and so on.
const down = [[0, '#33208a'], [.36, '#8d3b9a'], [.62, '#dc5f86'], [.84, '#f0806e'], [1.05, '#f0806e'], [1.3, '#b84c9c'], [1.65, '#6a34a6'], [2, '#3d2690'], [2.5, '#1e1b6e'], [3, '#0d1552'], [3.4, '#081040'], [3.9, '#0a1136'], [4.04, '#0a1136'], [4.34, '#143c8a'], [4.68, '#3590c4'], [4.92, '#ffc79a'], [5, '#ffc79a']];
const at = (o, v) => { const n = min(4, floor(v)); return mix(o.marks[n], o.marks[n + 1], v - n); };
// o: W, h = height of this drawing, top = where it starts on the page, marks = where the five pages start and end.
function air(ctx, o) {
  g = ctx; t = o.t; town.begin(g, t); const end = o.marks[5], s = g.createLinearGradient(0, -o.top, 0, end - o.top);
  for (const [v, c] of down) s.addColorStop(min(1, at(o, v) / end), c); g.fillStyle = s; g.fillRect(0, 0, o.W, o.h);
  const r = seed(21); for (let i = 0; i < 420; i++) { const x = r() * o.W, y = r() * end - o.top, z = r(); if (y < 0 || y > o.h) continue; const v = (y + o.top) / end * 5, a = v < .6 ? .5 : v < 1.8 ? .12 : v < 4.2 ? 1 : .25; R(`rgba(255,255,255,${a * (.2 + .5 * z)})`, x, y, 1 + z * 1.7, 1 + z * 1.7); }
  for (let i = 0; i < 12; i++) { const y = at(o, 1.12 + i * .1) - o.top; if (y < -80 || y > o.h + 80) continue; const w = o.W + 340; cloud(((i * 263 + t * (5 + i % 3 * 3)) % w) - 170, y, .75 + i % 3 * .35, `rgba(255,255,255,${.3 - i * .016})`); }
  ribbon(o);
}
// A calm arch of a few lines over the planet. The lines never cross, so they stay lines.
function arch(ctx, time) {
  g = ctx; const [x, y, r] = C, k = (u, a) => r * (1.43 + .03 * sin(a * 2 - time * .22) + u * (.105 + .035 * sin(a * 1.7 + time * .14)));
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,236,246,.5)'; g.lineWidth = 1.5; g.beginPath();
  for (let n = 0; n < 11; n++) for (let i = 0; i <= 44; i++) { const a = PI * (.92 + i / 44 * 1.16), q = k(n / 5 - 1, a); i ? g.lineTo(x + q * cos(a), y + q * sin(a)) : g.moveTo(x + q * cos(a), y + q * sin(a)); } g.stroke();
  for (let n = 1; n < 11; n += 3) { const p = (time * .045 + n * .29) % 1; g.strokeStyle = `rgba(255,255,255,${.9 * sin(p * PI)})`; g.lineWidth = 2.2; g.beginPath(); for (let i = 0; i <= 6; i++) { const a = PI * (1 + p) + i * .018, q = k(n / 5 - 1, a); g.lineTo(x + q * cos(a), y + q * sin(a)); } g.stroke(); }
  g.restore();
}
function ribbon(o) {
  const a = o.marks[1] - 150, b = at(o, 4.62), y0 = max(a, o.top - 20), y1 = min(b, o.top + o.h + 20); if (y0 >= y1) return;
  const X = (u, y) => o.W * (.5 + .4 * sin(y / 310 + t * .1) * sm((b - y) / 500) + u * (.15 + .07 * sin(y / 430 - t * .09 + .6)));
  const gap = at(o, 3.97), fade = y => sm((y - a) / 260) * sm((b - y) / 260) * sm((abs(y - gap) - 45) / 200), c = g.createLinearGradient(0, -o.top, 0, o.marks[5] - o.top);
  [[1, '255,225,205', 0], [1.35, '255,205,235', .55], [2.1, '150,255,220', .55], [3, '110,190,255', .5], [3.75, '110,195,255', .4], [3.92, '110,200,255', 0], [4.02, '110,200,255', 0], [4.3, '110,220,255', .5], [4.45, '120,255,250', .6], [4.62, '120,255,250', 0]].forEach(([v, q, k]) => c.addColorStop(at(o, v) / o.marks[5], `rgba(${q},${k})`));
  g.save(); g.lineCap = g.lineJoin = 'round'; const N = 13;
  for (let n = 0; n < N; n++) {
    const u = n / (N - 1) * 2 - 1; g.strokeStyle = c; g.lineWidth = 1.4; g.beginPath(); for (let y = floor(y0 / 14) * 14; y <= y1 + 14; y += 14) g.lineTo(X(u, y), y - o.top); g.stroke();
    const go = (t * (42 + 12 * sin(n * 7)) + n * 171) % 760; if (n % 2) continue; for (let y = floor((y0 - go) / 760) * 760 + go; y < y1; y += 760) { if (y < y0 - 60 || y < a) continue; g.strokeStyle = `rgba(255,255,255,${.8 * fade(y)})`; g.lineWidth = 2; g.beginPath(); for (let k = 0; k <= 5; k++) g.lineTo(X(u, y + k * 10), y + k * 10 - o.top); g.stroke(); }
  }
  g.restore();
}
// The planet sinks into a bank of clouds that belongs to both pages.
function mist(ctx, o) {
  g = ctx; t = o.t; town.begin(g, t);
  const e = o.marks[4] - o.top; if (o.top < o.marks[4] - 1 && e < o.h + 5) { g.fillStyle = grad(0, e - 60, 0, e - 6, 'rgba(10,17,54,0)', '#0a1136'); g.fillRect(0, e - 60, o.W, 70); }
  const y = o.marks[1] - o.top; if (y > o.h + 160 || y < -160) return;
  const s = g.createLinearGradient(0, y - 90, 0, y); s.addColorStop(0, 'rgba(240,128,110,0)'); s.addColorStop(.85, '#f0806e'); s.addColorStop(1, '#f0806e'); if (o.top < o.marks[1] - 1) { g.fillStyle = s; g.fillRect(0, y - 90, o.W, 94); }
  for (let i = 0; i < 9; i++) { const w = o.W + 260, x = ((i * 97 + t * (4 + i % 3 * 2)) % w) - 130; cloud(x, y - 16 + (i % 4) * 26, 1 + i % 3 * .3, `rgba(255,${226 + i % 3 * 8},${222 + i % 2 * 14},${.5 + i % 3 * .12})`); }
}
// A coloured evening sky for the pages without a place of their own.
function sky(ctx, id, W, H, time, hills, land = H) {   // land = where the ground ends
  g = ctx; t = time; town.begin(g, t); const [a, b, c, h1, h2] = id === 'contact' ? ['#0b3f8f', '#2f8fc4', '#ffd0a0', '#2f9c96', '#0d5a63'] : ['#1f1a78', '#7a3fae', '#ff9a72', '#7a3c9c', '#331f74'];
  if (!hills) {
  const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, a); s.addColorStop(.55, b); s.addColorStop(1, c); g.fillStyle = s; g.fillRect(0, 0, W, H);
  const r = seed(5); for (let i = 0; i < 70; i++) R(`rgba(255,255,255,${.5 * r() * (.6 + .4 * sin(t * 2 + i))})`, r() * W, r() * H * .5, 2, 2);
  for (let i = 0; i < 5; i++) { const w = W + 400; cloud(((i * 377 + t * (7 + i * 2)) % w) - 200, H * (.2 + i * .11), .7 + i % 3 * .4, 'rgba(255,255,255,.3)'); }
  }
  for (const [q, y, f, p] of [[h1, .84, .0034, 0], [h2, .93, .0052, 2]]) { g.fillStyle = q; g.beginPath(); g.moveTo(0, land + 4); for (let x = 0; x <= W + 40; x += 40) g.lineTo(x, land - min(H, 820) * (1 - y) - 34 * (sin(x * f + p) + .5 * sin(x * f * 2.3))); g.lineTo(W + 40, land + 4); g.fill(); }
}
return {
  service, sky, air, arch, mist, planet, places, base,
  // Where the label of a place goes: [x, y, visible 0..1, angle]
  spot(id, W, small) { const p = places.find(q => q.id === id), A = ((p.a * PI / 180 + ang + PI) % T + T) % T - PI, r = C[2] * (1 + (p.h * p.s + (small ? 70 : 50)) / U), x = C[0] + r * sin(A); return [x, C[1] - r * cos(A), small ? sm((.5 - abs(A)) / .14) : sm((1.02 - abs(A)) / .12) * sm((x - W * .5) / 50) * sm((W - 90 - x) / 50), A]; },
  aim(id) { aim = -places.find(p => p.id === id).a * PI / 180; }, push(px) { ang += px / C[2]; aim = null; }, fling(v) { spin = max(-2, min(2, v / C[2])); },
  frame: () => C
};
})();
