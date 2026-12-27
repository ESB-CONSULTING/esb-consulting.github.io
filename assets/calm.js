// Decides whether this computer shows moving or still pictures.
// Still when the visitor's system asks for less motion, or when the computer turns out to be too slow.
// A slow computer is remembered for a week. ?motion=off and ?motion=on in the address set it by hand.
window.calm = (() => {
  const less = matchMedia('(prefers-reduced-motion: reduce)'), KEY = 'esb-still', WEEK = 6048e5; let slow = false; const heard = [];
  const keep = on => { try { on ? localStorage.setItem(KEY, Date.now()) : localStorage.removeItem(KEY); } catch { /* private window */ } };
  const mark = () => document.documentElement.classList.toggle('calm', slow);
  const asked = new URLSearchParams(location.search).get('motion');
  try { slow = Date.now() - (localStorage.getItem(KEY) || 0) < WEEK; } catch { /* private window */ }
  if (asked === 'off' || asked === 'on') { slow = asked === 'off'; keep(slow); } mark();
  let from = 0, last = 0, n = 0, bad = -1;   // the first second, while the page loads, does not count
  return {
    get matches() { return less.matches || slow; },
    addEventListener: (_, f) => { heard.push(f); less.addEventListener('change', f); },
    // Called on every frame. Returns the average time of a frame, once per second, and goes still after two bad seconds in a row.
    pace(ms) {
      const gap = ms - last; last = ms; if (gap > 1500 || document.hidden) { from = ms; n = 0; return 0; }   // the tab was away
      n++; if (ms - from < 1100 || n < 2) return 0;
      const mean = (ms - from) / n; from = ms; n = 0; bad = bad < 0 ? 0 : mean > 48 ? bad + 1 : 0;
      if (asked !== 'on' && bad > 1) { slow = true; keep(true); mark(); heard.forEach(f => f()); }
      return mean;
    }
  };
})();
