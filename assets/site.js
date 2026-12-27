{
// ---------- Services. Their drawings are in assets/world.js. ----------
const films = ['esg', 'policy', 'business', 'communication', 'regulation', 'events'].map(id => ({ id }));
const root = document.documentElement.dataset.root;
const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
for (const f of films) f.name = $(f.id).dataset.title;
all('.page h1').forEach(h => { const w = h.textContent.split(' '); h.setAttribute('aria-label', h.textContent); h.innerHTML = w.map((x, n) => `<span aria-hidden="true"><b style="--n:${n}">${x}</b></span>`).join(' '); });

const still = matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, PI, min, max, floor, hypot, pow, abs } = Math, mix = (a, b, m) => a + (b - a) * m;
const sm = x => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };

// ---------- The beams: the same lines, a new shape for every page ----------
let hold = 0, pressed = false;
// u = which line, v = position along it (both -1..1), t = time. wide: spans the whole screen, else it fits the page's .art box.
const env = [[-1, -.62], [0, .14], [1, -.62], [1, .62], [-1, .62], [-1, -.62], [1, -.62]];
const shape = {
  home: { a: .85, s: .7, c: [110, 220, 255], f: (u, v, t) => { const a = PI * (1.5 + v * .56), k = 1.5 + .06 * sin(a * 3 - t * .4) + u * .2 * sin(a * 2.1 + t * .25); return [k * cos(a), k * sin(a)]; } },
  services: { wide: 1, a: .6, s: .7, c: [255, 190, 220], f: (u, v, t) => [v * 1.15, -.5 + sin(v * 3.4 - t * .35) * .3 + u * .34 * sin(v * 2.4 + t * .22)] },
  esg: { a: .6, c: [200, 255, 225], f: (u, v, t) => [v * 3.2, -.62 + .2 * sin(v * 4 - t * .5) + u * .3 * sin(v * 3.1 + t * .25)] },
  policy: { a: .5, c: [255, 225, 200], f: (u, v, t) => { const a = PI * (1.5 + u * .52), k = .3 + (v + 1) * 1.15; return [k * cos(a) * 1.15, -.5 + k * sin(a) * .9 + .03 * sin(k * 5 - t * 1.4 + u * 4)]; } },
  business: { a: .7, c: [220, 250, 255], f: (u, v, t) => { const q = (v + 1) / 2; return [-1.9 + q * 3.7, .9 - pow(q, 2.1) * 3.3 * (.45 + .55 * (u + 1) / 2) + .03 * sin(q * 9 - t + u * 5)]; } },
  communication: { a: .6, c: [255, 215, 225], f: (u, v, t) => { const k = .15 + 1.7 * (u + 1) / 2 + .03 * sin(t * 1.6 - u * 9); return [.73 + k * cos(v * PI), -1.03 + k * sin(v * PI)]; } },
  regulation: { a: .5, c: [255, 245, 205], f: (u, v, t) => { const k = (1 - sm((v + .55) / 1.1)) * (1 - hold); return [-.35 + v * 2 + k * .3 * cos(v * 8 + u * 11 + t * .4), -.55 + u * .5 + k * .6 * sin(v * 7 + u * 9 + t * .5)]; } },
  events: { a: .7, c: [255, 170, 230], f: (u, v, t) => { const a = u * PI + t * .08, b = a + 2.25, q = (v + 1) / 2, p = 1 - q; return [(p * p * cos(a) + q * q * cos(b)) * 2.1, -.5 + (p * p * sin(a) + q * q * sin(b)) * 1.35]; } },
  why: { wide: 1, a: .8, s: .6, c: [31, 213, 157], f: (u, v, t) => [v * 1.15, sin(v * 3 - t * .3) * .3 + u * .4 * sin(v * 2.2 + t * .2)] },
  about: { wide: 1, a: .55, s: .5, c: [70, 110, 255], f: (u, v, t) => [v * 1.15, -.62 + sin(v * 2.8 + t * .22) * .16 + u * .24 * sin(v * 2 - t * .18 + .6)] },
  contact: { c: [31, 213, 175], f: (u, v, t) => { const d = (v + 1) * 3, i = min(5, floor(d + 1e-6)), q = d - i, k = .74 + .26 * (u + 1) / 2; return [mix(env[i][0], env[i + 1][0], q) * k + .02 * sin(t + u * 3), mix(env[i][1], env[i + 1][1], q) * k + .035 * sin(t * .9 + v * 3)]; } }
};
const cv = $('view'), P = 72;
let g = cv.getContext('2d'), paused = 0;   // paused: time during which the drawings stood still
const logo = new Path2D(document.querySelector('.mark path').getAttribute('d'));
const dust = Array.from({ length: 110 }, () => [Math.random(), Math.random(), Math.random()]), waves = [];
const pages = all('.page'), arts = {}, btn = $('hold');
let W, H, L, small, Rend, slow = 0, pace = 16, seen = 0, last = 0, mx = 0, my = 0, tx = 0, ty = 0, born = 0, since = 0;
let room = 0, under = null, page = '', go = null, bend = null, look = null;   // go: page change under way. bend: beams changing shape.
const filmOf = id => films.findIndex(f => f.id === id), key = id => id;
function size() {
  const d = min(slow ? 1 : 2, devicePixelRatio || 1);
  W = cv.clientWidth; H = cv.clientHeight; small = W <= 800; L = floor((small ? 30 : 44) * (slow > 1 ? .6 : 1)); Rend = hypot(W, H) * .56;
  cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  for (const p of pages) { const a = p.querySelector('.art'); if (!a) continue; const r = a.getBoundingClientRect(), y = p.id === page ? scrollY : 0; arts[p.id] = [r.left + r.width / 2, r.top + y + r.height / 2, min(r.width / 2 / (small ? 1.02 : 1.08), r.height / 2 / (p.id === 'about' ? 1.04 : 1.06))]; }
  arts.home = arts.services = [W / 2, H / 2, 1]; room = $('home').querySelector('.room').offsetTop;
}
function place(k, u, v, t) {
  const s = shape[k], p = s.f(u, v, t);
  if (s.wide) return [W * (.5 + p[0] * .5), H * (.5 + p[1] * .46)];
  if (k === 'home') { const c = world.frame(); return [c[0] + p[0] * c[2], c[1] + p[1] * c[2]]; }
  if (filmOf(k) >= 0) { const b = world.base(options(k, t)), z = b[2] * 268; return [b[0] + p[0] * z, b[1] + (p[1] - .98) * z]; }
  const id = k, a = arts[id];
  return [a[0] + p[0] * a[2], a[1] + p[1] * a[2] - down(id)];
}
const down = id => id === page ? scrollY : go && go.slide && id === go.from ? go.y0 : 0;   // how far a page is scrolled
const options = (id, t) => { const a = arts[id]; return { W, H, small, t, tx, art: [a[0], a[1] - down(id), a[2]] }; };
const film = (f, t, layer) => world.service(g, f.id, options(f.id, t), layer);
function globe(t, beam) {
  world.planet(g, { W, H, small, t, floor: room, scroll: down('home'), beams: beam, held: spun !== null, over: look !== null, look: look === null ? null : films[look].id, still: still.matches });
  const b = small ? g.createLinearGradient(0, 0, 0, H * .62) : g.createLinearGradient(0, H * .4, W * .56, H * .3); b.addColorStop(0, 'rgba(10,18,84,.62)'); b.addColorStop(small ? .7 : .55, 'rgba(10,18,84,.4)'); b.addColorStop(1, 'rgba(10,18,84,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  names.forEach((a, n) => { const [x, y, o] = world.spot(films[n].id, W, small), w = a.offsetWidth / 2, X = max(w + 8, min(W - w - 8, x)); a.style.transform = `translate(${X - w}px,${y - 20 + down('home')}px)`; a.style.opacity = go && !go.slide ? 0 : o; a.classList.toggle('near', o > .5 && !go); });
}
function night(c, t) {
  const b = g.createRadialGradient(W * .6, H * .5, 0, W * .6, H * .5, max(W, H) * .75);
  b.addColorStop(0, `rgb(${c[0] * .1 | 0},${c[1] * .1 | 0},${20 + c[2] * .18 | 0})`); b.addColorStop(1, '#01020c');
  g.fillStyle = b; g.fillRect(0, 0, W, H);
  for (const [a, o, z] of dust) { g.fillStyle = `rgba(190,215,255,${(.15 + .5 * z) * (.6 + .4 * sin(t * 1.5 + a * 40))})`; g.fillRect(a * W + tx * z * 18, (((o * H - scrollY * z * .3) % H) + H) % H + ty * z * 18, .8 + z * 1.4, .8 + z * 1.4); }
}
const backdrop = (id, t) => id === 'services' || id === 'contact' ? world.sky(g, id, W, H, t) : night(shape[id].c, t);
function shade(a) {
  g.fillStyle = `rgba(3,8,44,${.05 * a})`; g.fillRect(0, 0, W, H);
  const b = small ? g.createLinearGradient(0, H * .3, 0, H * .8) : g.createLinearGradient(0, H * .3, W * .58, 0);
  b.addColorStop(small ? 1 : 0, `rgba(4,8,44,${.74 * a})`); b.addColorStop(small ? 0 : 1, 'rgba(4,8,44,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
}
function scene(id, t, age) {
  const n = filmOf(id), beam = go && !go.slide ? null : under;
  if (n >= 0) { film(films[n], t, 0); if (beam) beam(); film(films[n], t, 1); shade(sm(age / .8)); return; }
  if (id === 'home') return globe(t, beam);
  backdrop(id, t); if (id === 'about') { if (beam) beam(); paintTown(t); }
}
// ---------- One frame ----------
function draw(ms) {
  if (!W || !page) return;
  born ||= ms;
  const t = (ms - paused) / 1000; tx += (mx - tx) * .06; ty += (my - ty) * .06;
  const was = hold; hold = pressed ? min(1, hold + .016) : hold > .995 ? 1 : max(0, hold - .03);
  if (hold !== was) { btn.style.setProperty('--h', hold); btn.classList.toggle('done', hold > .6); if (hold === 1) btn.textContent = btn.dataset.done; }
  while (waves.length && ms - waves[0].t > 2600) waves.shift();
  g.globalCompositeOperation = 'source-over';
  let ring = null, A = key(page), B = null, m = 0;
  if (go && go.slide) return slide(ms, t);
  if (go) {
    const x = min(1, (ms - go.at) / go.ms), n = filmOf(go.to), e = sm(x);
const r = 10 * pow(Rend / 10, e), near = sm(r / (min(W, H) * .5)), px = mix(go.x, W / 2, near), py = mix(go.y, H / 2, near), z = go.from === 'home' && n >= 0 ? 1 + e * e * 1.8 : 1;
    // Leaving the planet for a service flies towards its place.
    g.save(); g.translate(go.x, go.y); g.scale(z, z); g.translate(-go.x, -go.y); scene(go.from, t, 9); g.restore();
    g.save(); g.beginPath(); g.arc(px, py, r, 0, 7); g.clip();
    if (n >= 0) { film(films[n], t, 0); film(films[n], t, 1); } else if (go.to === 'home') globe(t); else { backdrop(go.to, t); if (go.to === 'about') paintTown(t); }
    g.restore(); ring = [px, py, max(r, min(W, H) * .06)];
    ring[2] *= 1.05; A = go.look; B = key(go.to);
    if (x < .7) { m = sm(x / .35); B = null; } else { A = B; B = null; m = 1 - sm((x - .7) / .3) * .0; }
    if (x >= 1) { go = null; since = ms; bend = { ring, at: ms, ms: 800 }; }
  } else {
    if (bend) { const x = min(1, (ms - bend.at) / bend.ms); if (bend.from) { B = A; A = bend.from; m = sm(x); } else { ring = bend.ring; m = 1 - sm(x); } if (x >= 1) { bend = null; ring = null; B = null; m = 0; } }
  }
  if (go) beams(A, B, m, ring, t, ms);
  else {
    // Behind the drawings, but in front on the plain pages.
    under = () => beams(A, B, m, ring, t, ms); scene(page, t, still.matches ? 9 : (ms - since) / 1000);
    if (front(page)) under();
  }
}
const front = id => id !== 'about' && id !== 'home' && filmOf(id) < 0;
// Scrolling to the next page, on phones: one still picture melts softly into the next, so nothing rushes past.
function freeze(id, t, ms) {
  const c = document.createElement('canvas'), main = g; c.width = cv.width; c.height = cv.height; g = c.getContext('2d'); g.setTransform(main.getTransform());
  under = () => beams(key(id), null, 0, null, t, ms); scene(id, t, 9); if (front(id)) under(); g = main; return c;
}
function slide(ms, t) {
  const a = $(go.from).style, b = $(go.to).style, d = go.dir;
  if (!go.pics) { go.pics = [freeze(go.from, t, ms), freeze(go.to, t, ms)]; go.at = ms; }
  const x = min(1, max(0, (ms - go.at) / go.ms)), e = .5 - cos(PI * x) / 2, out = sm(x / .5), into = sm((x - .4) / .6);
  g.drawImage(go.pics[0], 0, 0, W, H); g.globalAlpha = e; g.drawImage(go.pics[1], 0, 0, W, H); g.globalAlpha = 1;
  a.opacity = 1 - out; a.transform = `translateY(${-go.y0 - d * 18 * out}px)`; b.opacity = into; b.transform = `translateY(${d * 18 * (1 - into)}px)`;
  if (x >= 1) { tidy(); since = ms - 9000; }
}
function tidy() {
  if (go && go.slide) { for (const id of [go.from, go.to]) $(id).style.transform = $(id).style.opacity = ''; if (go.pics) paused += last - go.at; $(go.from).classList.remove('leaving', 'in'); $(go.to).classList.remove('ready'); }
  go = null;
}
function beams(A, B, m, ring, t, ms) {
  const a0 = shape[A], b0 = B && shape[B], c = (b0 ? a0.c.map((a, j) => mix(a, b0.c[j], m)) : ring ? a0.c.map(a => mix(a, 170, m * .4)) : a0.c).map(floor);
  const al = mix(a0.a || 1, b0 ? b0.a || 1 : 1, m), sp = mix(a0.s || 1, b0 ? b0.s || 1 : 1, m), lens = still.matches ? 1 : sm((ms - born) / 2400);
  g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round';
  for (let n = 0; n < L; n++) {
    const w = n / (L - 1) * 2 - 1, path = new Path2D();
    for (let j = 0; j <= P; j++) {
      const v = (j / P * 2 - 1) * lens; let p = m < 1 ? place(A, w, v, t) : null;
      if (m > 0) {
        let b;
        if (B) b = place(B, w, v, t); else { const a = v * PI + w * .5 + t * .25, r = ring[2] * (1 + .07 * w * sin(a * 3 + t + w * 4) + .05 * (w + 1)); b = [ring[0] + r * cos(a), ring[1] + r * sin(a)]; }
        p = p ? [mix(p[0], b[0], m), mix(p[1], b[1], m)] : b;
      }
      const o = sin((v + 1) * PI / 2) * (1 + w); let X = p[0] + tx * 22 * o, Y = p[1] + ty * 22 * o;
      for (const q of waves) { const age = (ms - q.t) / 1000, dx = X - q.x, dy = Y - q.y, d = hypot(dx, dy) + 1, f = (d - age * 620) / 80; if (f > -2.5 && f < 2.5) { const z = Math.exp(-f * f - age * 1.1) * 42 / d; X += dx * z; Y += dy * z; } }
      j ? path.lineTo(X, Y) : path.moveTo(X, Y);
    }
    g.setLineDash([]); g.strokeStyle = `rgba(${c},${.08 * al})`; g.lineWidth = 7; g.stroke(path);
    g.strokeStyle = `rgba(${c},${(.4 + .3 * abs(w)) * al})`; g.lineWidth = 1.3; g.stroke(path);
    g.setLineDash([46, 620]); g.lineDashOffset = -(t * (90 + 50 * sin(n * 7)) + n * 137); g.strokeStyle = `rgba(240,252,255,${.85 * al * sp})`; g.lineWidth = 2; g.stroke(path);
  }
  g.setLineDash([]); g.globalCompositeOperation = 'source-over';
}
// ---------- Changing page ----------
const homeTitle = document.title;
let tapX = null, tapY = null, turnTo = 0;
// ---------- Scrolling from page to page ----------
const route = ['home', 'services', 'why', 'about', 'contact'], stops = all('#stops a'), more = $('more');
// A service leads to the next service; after the last one the route goes on.
function beside(d) {
  const n = filmOf(page); if (n >= 0) return n + d < 0 ? 'services' : n + d > 5 ? 'why' : films[n + d].id;
  return route[route.indexOf(page) + d];
}
function travel(d) { const to = beside(d); if (!to || go) return; turnTo = d; location.hash = to; }
function mark() {
  const at = route.indexOf(filmOf(page) >= 0 ? 'services' : page), to = beside(1);
  stops.forEach((a, n) => n === at ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  more.hidden = !to; if (to) { more.setAttribute('aria-label', $(to).dataset.title); more.firstElementChild.textContent = $(to).dataset.title; } more.classList.toggle('first', page === 'home');
}
more.onclick = () => travel(1);
stops.forEach((a, n) => a.addEventListener('click', () => { const at = route.indexOf(filmOf(page) >= 0 ? 'services' : page); if (n !== at) turnTo = n > at ? 1 : -1; }));
// Phones and tablets only: a computer always shows the menu, so there the pages change from the menu.
const flow = matchMedia('(max-width:900px)');
const atEdge = (d, near = 3) => d > 0 ? scrollY + innerHeight >= document.documentElement.scrollHeight - near : scrollY <= near;
const shut = () => $('sheet').classList.contains('show');
let push = null, wheeled = 0, rest = 0;
addEventListener('wheel', e => {
  if (!flow.matches || e.ctrlKey || shut()) return;
  const now = e.timeStamp, d = Math.sign(e.deltaY); if (!d || abs(e.deltaX) > abs(e.deltaY)) return;
  // One push of the wheel or trackpad turns one page, and only if it starts at the edge of the page.
  if (!push || now - wheeled > 180 || push.d !== d) push = { d, edge: atEdge(d, 100), sum: 0, done: now < rest ? now : 0 };
  wheeled = now; push.sum += abs(e.deltaY) * (e.deltaMode ? 30 : 1);
  if (push.edge && !push.done && !go && push.sum > 40) { push.done = now; rest = now + 1500; travel(d); }
}, { passive: true });
let from0 = null;
addEventListener('touchstart', e => { from0 = !flow.matches || e.touches.length > 1 || shut() || e.target.closest('#hold') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, up: atEdge(-1, 100), down: atEdge(1, 100) }; }, { passive: true });
addEventListener('touchend', e => {
  if (!from0) return; const dx = e.changedTouches[0].clientX - from0.x, dy = e.changedTouches[0].clientY - from0.y, d = dy < 0 ? 1 : -1;
  if (abs(dy) > 55 && abs(dy) > abs(dx) * 1.4 && (d > 0 ? from0.down : from0.up)) travel(d); from0 = null;
}, { passive: true });
addEventListener('keydown', e => {
  const d = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key]; if (!d || !flow.matches || shut() || (e.key === ' ' && e.target.closest('a,button'))) return;
  if (atEdge(d) && !e.repeat) { e.preventDefault(); travel(d); }
});
function open(id, first) {
  if (!$(id)?.classList.contains('page')) id = 'home';
  const way = turnTo; turnTo = 0;
  if (id === page) return;
  if (go) tidy();
  const from = page, now = performance.now(), quick = first || still.matches, before = from && key(from), y = scrollY;
  $('sheet').classList.remove('show'); $('burger').setAttribute('aria-expanded', false); $('burger').textContent = $('burger').dataset.open;
  const glide = way && !quick;   // the old page stays in view while it moves away, the new one arrives complete
  for (const p of pages) { if (glide && p.id === from) p.classList.add('leaving'); else p.classList.remove('in'); p.classList.remove('on'); }
  page = id; $(id).classList.add('on'); if (glide) $(id).classList.add('ready', 'in'); scrollTo(0, way < 0 ? document.documentElement.scrollHeight : 0); size(); mark();
  if (!quick && way) { go = { slide: 1, from, to: id, dir: way, y0: y, at: now, ms: 1000 }; bend = null; $(from).style.transform = `translateY(${-y}px)`; $(id).style.opacity = 0; }
  else if (!quick) { const a = arts[from] || [W / 2, H / 2]; go = { from, to: id, look: before, at: now, ms: from === 'home' && filmOf(id) >= 0 ? 1500 : 1250, x: tapX ?? a[0], y: tapY ?? a[1] }; bend = null; }
  else since = now;
  tapX = tapY = null;
  const reveal = () => { if (page === id) { $(id).classList.add('in'); if (!first) $(id).querySelector('h1').focus({ preventScroll: true }); } };
  quick ? requestAnimationFrame(() => requestAnimationFrame(reveal)) : setTimeout(reveal, go.ms * (way ? .3 : .72));
  document.querySelectorAll('.lang').forEach(a => { a.hash = id === 'home' ? '' : id; });
  document.title = id === 'home' ? homeTitle : $(id).dataset.title + ' – ESB 4.0';
  const n = filmOf(id), tab = n >= 0 ? 'services' : id;
  all('.bar>a,.drop>a,#sheet>a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  reel(id === 'why'); if (id === 'about') wait = now + 3200;
  if (still.matches) requestAnimationFrame(() => draw(4000));
}
addEventListener('hashchange', () => open(location.hash.slice(1) || 'home'));
addEventListener('click', e => { if (e.target.closest('a[href^="#"]') && e.clientX) { tapX = e.clientX; tapY = e.clientY; } }, true);
$('burger').onclick = () => { const s = $('sheet').classList.toggle('show'); $('burger').setAttribute('aria-expanded', s); $('burger').textContent = s ? $('burger').dataset.close : $('burger').dataset.open; };
const step = d => { const n = filmOf(page); if (n >= 0) location.hash = films[(n + d + 6) % 6].id; };
addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'Escape' && $('sheet').classList.contains('show')) $('burger').click(); });
let sx = 0, sy = 0;
$('films').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
$('films').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (!pressed && abs(dx) > 70 && abs(dx) > abs(dy) * 2) step(dx < 0 ? 1 : -1); });
// ---------- Touch and mouse ----------
addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; });
addEventListener('pointerdown', e => { waves.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (waves.length > 3) waves.shift(); });
const press = on => e => { if (e.key && e.key !== ' ' && e.key !== 'Enter') return; if (e.key) e.preventDefault(); pressed = on; if (still.matches && on) { hold = .99; draw(4000); } };
btn.addEventListener('pointerdown', press(true)); btn.addEventListener('keydown', press(true)); btn.addEventListener('keyup', press(false)); btn.addEventListener('contextmenu', e => e.preventDefault());
for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => { pressed = false; });
// ---------- Home: the planet ----------
const names = all('#globe a'), homePage = $('home');
let spun = null, speed = 0;
names.forEach((a, n) => {
  a.draggable = false;
  a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') look = n; }); a.addEventListener('pointerleave', () => { look = null; });
  a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { look = n; world.aim(films[n].id); if (still.matches) draw(4000); } }); a.addEventListener('blur', () => { look = null; });
  a.addEventListener('click', e => { if (abs(moved) > 8) { e.preventDefault(); e.stopPropagation(); } });
});
let moved = 0;
homePage.addEventListener('pointerdown', e => { moved = 0; if (e.target.closest('.btn')) return; spun = e.clientX; speed = 0; homePage.classList.add('held'); });
addEventListener('pointermove', e => { if (spun === null) return; const d = e.clientX - spun; spun = e.clientX; moved += abs(d); speed = mix(speed, d * 60, .35); world.push(d); if (still.matches) draw(4000); });
const drop = () => { if (spun === null) return; spun = null; world.fling(speed); homePage.classList.remove('held'); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
// ---------- Why choose us ----------
const acts = all('.act');
acts.forEach(a => {
  const pick = () => acts.forEach(o => { const on = o === a; o.classList.toggle('open', on); o.querySelector('button').setAttribute('aria-expanded', on); });
  a.addEventListener('click', pick); a.addEventListener('focusin', pick);
  a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pick(); });
});
function reel(on) {
  for (const v of document.querySelectorAll('.act video')) {
    if (!on || still.matches) { v.pause(); continue; }
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  }
}
// ---------- About us: the town ----------
const sets = JSON.parse($('globe-words').textContent), tabs = all('#tabs button'), about = $('about');
let view = 0, active = 0, wait = 0, pull = 0, held = null;
town.logo = logo;
const order = () => view === 2 ? town.homes.map((h, i) => i).sort((a, b) => town.homes[a].x - town.homes[b].x) : sets[view][1].map((w, i) => i);
const move = d => { const o = order(); active = o[(o.indexOf(active) + d + o.length) % o.length]; };
function tell(n) {
  view = n; pull = 0; active = n === 2 ? 0 : 0; wait = performance.now() + 1800;
  tabs.forEach((b, k) => b.setAttribute('aria-pressed', k === n)); $('told').textContent = sets[n][0]; $('heard').innerHTML = sets[n][1].map(w => `<li>${w}</li>`).join('');
  if (still.matches && page) draw(4000);
}
tabs.forEach((b, n) => { b.onclick = () => tell(n); });
function paintTown(t) {
  const now = performance.now(), a = about.querySelector('.art').getBoundingClientRect(); if (now > wait && !still.matches) { move(1); wait = now + 2300; }
  if (held === null) pull *= .995;
  town.draw(g, { W, H, box: { x: a.left, y: a.top, w: a.width, h: a.height }, small, t, view, words: sets[view][1], active, drift: 520 * sin(t * .13) + pull, font: 'Geologica, sans-serif', still: still.matches });
}
about.addEventListener('pointermove', e => {
  if (held !== null && view === 2 && !small) { pull = max(-1300, min(1300, pull - e.movementX * 1.7)); return; }
  if (e.pointerType !== 'mouse' || e.target.closest('button')) return;
  const n = town.hit(e.clientX, e.clientY); about.style.cursor = n >= 0 ? 'pointer' : ''; if (n >= 0) { active = n; wait = performance.now() + 3500; if (still.matches) draw(4000); }
});
about.addEventListener('pointerdown', e => { if (!e.target.closest('button')) held = e.clientX; });
addEventListener('pointerup', e => {
  if (held === null) return; const d = e.clientX - held; held = null; if (page !== 'about') return;
  if (small && view === 2 && abs(d) > 35) move(d < 0 ? 1 : -1); else if (abs(d) < 10) { const n = town.hit(e.clientX, e.clientY); if (n >= 0) active = n; }
  wait = performance.now() + 5000; if (still.matches) draw(4000);
});
addEventListener('pointercancel', () => { held = null; });
// ---------- Contact ----------
$('want').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  for (const o of $('want').children) o.setAttribute('aria-pressed', o === b);
  $('mail').href = 'mailto:info@esbconsulting.gr?subject=' + encodeURIComponent(b.dataset.subject); $('mail').textContent = $('mail').dataset.label + b.textContent;
});
function loop(ms) {
  // On a slower device, draw less so that everything stays smooth.
  if (last && ms - last < 200) { pace = mix(pace, ms - last, .04); if (++seen > 80 && pace > 25 && slow < 2) { slow++; seen = 0; pace = 16; size(); } }
  last = ms;
  draw(ms); if (!still.matches) requestAnimationFrame(loop);
}
const fit = () => { size(); if (still.matches) draw(4000); };
addEventListener('resize', fit); addEventListener('scroll', () => { if (still.matches) draw(4000); }, { passive: true });
still.addEventListener('change', () => { if (!still.matches) requestAnimationFrame(loop); });
tell(0); open(location.hash.slice(1) || 'home', true); document.fonts?.ready.then(fit); requestAnimationFrame(loop);
}
