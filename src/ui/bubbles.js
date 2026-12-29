// Mumbles from the windows. One at a time, each on its own torn scrap of paper.
import { MUMBLES, RTL } from './lines.js';
const rnd = (a, b) => a + Math.random() * (b - a);
/** A soft hand-cut bubble around w by h, tail dropping toward (tx, h + 13). */
function blob(w, h, tx) {
  const P = [], n = 26, a = w / 2, b = h / 2, seed = Math.random() * 9; let s = `M`; const tailAt = Math.max(-0.5, Math.min(0.5, (tx - a) / a));
  for (let i = 0; i < n; i++) { const u = i / n * Math.PI * 2 + Math.PI / 2, c = Math.cos(u), q = Math.sin(u), e = 0.62, k = 1 + Math.sin(i * 1.7 + seed) * 0.018; P.push([a + Math.sign(c) * Math.abs(c) ** e * a * k, b + Math.sign(q) * Math.abs(q) ** e * b * (1 + Math.sin(i * 2.3 + seed) * 0.03)]); }
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1); s += f(mid(P[n - 1], P[0])); for (let i = 0; i < n; i++) s += `Q${f(P[i])} ${f(mid(P[i], P[(i + 1) % n]))}`;
  const x = a + tailAt * a; return s + `ZM${(x + 10).toFixed(1)} ${(h - 6).toFixed(1)}Q${(x + 9).toFixed(1)} ${(h + 6).toFixed(1)} ${tx.toFixed(1)} ${(h + 13).toFixed(1)}Q${(x + 1).toFixed(1)} ${(h + 3).toFixed(1)} ${(x - 9).toFixed(1)} ${(h - 5).toFixed(1)}Z`;
}
export function createBubbles(root, THREE) {
  const live = [], v = new THREE.Vector3(); let bag = [], first = true, cool = 0;
  const next = () => { if (!bag.length) { bag = MUMBLES.map((_, i) => i); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (first) { bag = bag.filter(i => i !== 0); bag.push(0); first = false; } } return MUMBLES[bag.pop()]; };
  const drop = b => { b.el.remove(); live.splice(live.indexOf(b), 1); };
  function pop(x, y, z, line = next()) {
    while (live.length) drop(live[0]); const [lang, text] = line, el = document.createElement('div'); el.className = 'tb'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="pop"><svg><path/></svg><span></span></div>'; const span = el.querySelector('span'); span.textContent = text; span.lang = lang; span.dir = RTL.has(lang) ? 'rtl' : 'ltr'; root.append(el);
    const w = span.offsetWidth, h = span.offsetHeight, side = Math.random() < 0.5 ? -1 : 1, tx = w / 2 - side * Math.min(w * 0.24, 34), po = el.firstChild; po.style.setProperty('--tx', tx + 'px'); po.style.setProperty('--r', rnd(-3.5, 3.5).toFixed(1) + 'deg'); el.querySelector('path').setAttribute('d', blob(w, h, tx));
    const b = { el, x, y, z, w, h, tx, t: 0, life: 1.7 + Math.min(1.1, text.length * 0.045), off: false }; live.push(b); return b;
  }
  return {
    live, pop, clear() { while (live.length) drop(live[0]); },
    /** The next foot is up: whatever is being said is said. */
    hush() { this.queue.length = 0; for (const b of live) b.life = Math.min(b.life, b.t); },
    wake(e) { if (e.radius > 400 || !(e.people > 0) || (cool > 0 && live.length)) return; const n = e.power > 0.45 ? 2 : 1; for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), r = Math.min(26, e.radius * 0.7); this.queue.push({ t: 0.18 + i * 0.4 + Math.random() * 0.15, x: e.x + Math.cos(a) * r + (i ? 14 : -14), z: e.z + Math.sin(a) * r * 0.6 - 6 }); } cool = 1.1; },
    queue: [],
    update(dt, camera, avoid = []) {
      cool -= dt; for (let i = this.queue.length - 1; i >= 0; i--) { const q = this.queue[i]; if ((q.t -= dt) > 0) continue; q.late = (q.late || 0) + dt; if (live.length && q.late < 1.6) continue; this.queue.splice(i, 1); if (!live.length) pop(q.x, 9, q.z); }
      const W = root.clientWidth, H = root.clientHeight; let prev = null;
      for (const b of [...live]) {
        b.t += dt; if (b.t > b.life + 0.22) { drop(b); continue; } if (b.t > b.life && !b.off) { b.off = true; b.el.classList.add('off'); }
        v.set(b.x, b.y, b.z).project(camera); let x = (v.x + 1) / 2 * W - b.tx, y = (1 - v.y) / 2 * H - b.h - 14; if (v.z > 1) { x = W / 2; y = H * 0.4; }
        x = Math.max(12, Math.min(W - b.w - 12, x)); y = Math.max(Math.min(118, H * 0.24), Math.min(H - b.h - 34, y));
        if (prev && Math.abs(x - prev.x) < Math.max(b.w, prev.w) && Math.abs(y - prev.y) < b.h + 16) y = prev.y > H * 0.45 ? prev.y - b.h - 20 : prev.y + b.h + 20; 
        // never on the hand, never on the landing print: step over it, and if that lands on the other one, step aside
        const on = r => x < r.x + r.w && x + b.w > r.x && y < r.y + r.h && y + b.h + 13 > r.y;
        for (let pass = 0; pass < 3 && avoid.some(on); pass++) for (const r of avoid) if (on(r)) { if (pass < 2) y = r.y - b.h - 22 > H * 0.12 ? r.y - b.h - 22 : r.y + r.h + 12; else x = r.x + r.w / 2 > W / 2 ? 12 : W - b.w - 12; }
        if (avoid.some(on)) { b.life = Math.min(b.life, b.t); b.off = true; b.el.classList.add('off'); b.el.style.visibility = 'hidden'; }      // no room beside the hand and the print: say it another time
        prev = { x, y, w: b.w };
        b.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      }
    },
  };
}
