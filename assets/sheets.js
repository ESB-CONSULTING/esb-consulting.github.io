// The balance sheets page: finds the PDF files by year and paints the scene behind them.
{
const $ = id => document.getElementById(id), years = $('years'), folder = years.dataset.folder, now = new Date().getFullYear();
Promise.all(Array.from({ length: now - 2021 }, (_, i) => now - i).map(async y => {
  try { const r = await fetch(`${folder}${y}.pdf`, { method: 'HEAD' }); if (r.ok) return y; } catch { /* not there yet */ }
  return null;
})).then(all => {
  const found = all.filter(Boolean);
  years.innerHTML = found.map(y => `<li><a class="paper" href="${folder}${y}.pdf"><b>${y}</b><span>${years.dataset.open}</span></a></li>`).join('') || `<li class="paper soon"><b>${years.dataset.soon}</b><span>${years.dataset.wait}</span></li>`;
});
const cv = $('view'), g = cv.getContext('2d'), art = document.querySelector('.art'), sig = document.querySelector('.sig'), still = matchMedia('(prefers-reduced-motion: reduce)');
town.logo = new Path2D(document.querySelector('.mark path').getAttribute('d'));
let W, H, beat = 0;
const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); if (still.matches) paint(7000); };
function paint(ms) {
  const r = art.getBoundingClientRect(), small = W <= 800, o = { W, H, small, t: ms / 1000, tx: 0, art: [r.left + r.width / 2, r.top + r.height / 2, Math.min(r.width / 2 / 1.05, r.height / 2 / 1.06)] };
  world.service(g, 'regulation', o, 0); world.service(g, 'regulation', o, 1);
  if (small) return; const b = g.createLinearGradient(0, H * .3, W * .6, 0); b.addColorStop(0, 'rgba(4,20,48,.72)'); b.addColorStop(1, 'rgba(4,20,48,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
}
const loop = ms => { if (beat = !beat) paint(ms); if (!still.matches) requestAnimationFrame(loop); };
addEventListener('resize', size); addEventListener('scroll', () => { if (still.matches) paint(7000); }, { passive: true }); size(); document.fonts?.ready.then(size); if (!still.matches) requestAnimationFrame(loop);
}
