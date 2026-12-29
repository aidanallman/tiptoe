// The sleep meter: three Zs breathing with the city. Noise takes bites out of them, quiet grows them back.
import { stroke } from './ink.js';
import { BREATH, breath } from '../audio/breath.js';
const NS = 'http://www.w3.org/2000/svg', el = (n, a = {}, kids = []) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); e.append(...kids); return e; };
const zed = (s, seed) => stroke([[0, 6 * s, 19 * s], [22 * s, 4 * s, 16 * s], [48 * s, 2 * s, 19 * s]], { seed, corner: 3.4 * s, rough: 0.3, step: 5 }) + stroke([[41 * s, 6 * s, 17 * s], [24 * s, 28 * s, 17 * s], [7 * s, 50 * s, 17 * s]], { seed: seed + 1, corner: 3 * s, rough: 0.3, step: 5 }) + stroke([[0, 54 * s, 19 * s], [24 * s, 53 * s, 16 * s], [52 * s, 50 * s, 20 * s]], { seed: seed + 2, corner: 3.4 * s, rough: 0.3, step: 5 });
const SIZES = [[6, 50, 0.66, -7, 1], [47, 32, 0.86, 4, 4], [101, 8, 1.1, -5, 7]];        // x, y, size, lean, seed
const BITE = 'M-90 -20H2C-12 -14 -13 12 1 18C-13 24 -13 44 1 49C-10 54 -10 74 2 84H-90Z';

export function createZs(root, still) {
  const svg = el('svg', { viewBox: '0 0 160 78', class: 'tz', 'aria-hidden': 'true' }), defs = el('defs'); svg.append(defs); const uid = 'z' + Math.random().toString(36).slice(2, 7);
  const zs = SIZES.map(([x, y, s, r, seed], i) => {
    const d = zed(s, seed), bite = el('path', { d: BITE }), keep = el('path', { d: BITE }); defs.append(el('clipPath', { id: uid + i }, [bite]), el('clipPath', { id: uid + 'k' + i }, [keep]));
    const live = el('path', { d, class: 'live' }), g = el('g', { class: 'z' }, [el('path', { d, class: 'edge' }), el('path', { d, class: 'ghost' }), el('g', { 'clip-path': `url(#${uid}${i})` }, [el('path', { d, class: 'risk' }), el('g', { 'clip-path': `url(#${uid}k${i})` }, [live])])]);
    svg.append(el('g', { transform: `translate(${x} ${y}) rotate(${r})` }, [g])); return { g, bite, keep, kept: -1, s, w: 58 * s, fill: 1, shown: -1, k: 0, kv: 0, x, y };
  });
  const crumbs = [], babies = []; root.append(svg); let calm = 1, last = 0, t = 0, danger = false, grow = 0, risk = 0;
  function spill(z, n = 4) { for (let i = 0; i < n; i++) { const p = el('path', { class: 'crumb', d: 'M0 0L6 1.5L4 6L-1 4Z' }); svg.append(p); crumbs.push({ p, x: z.x + z.w * Math.max(0.15, z.fill) * 0.9, y: z.y + 10 + Math.random() * 30 * z.s, vx: 30 + Math.random() * 60, vy: -60 - Math.random() * 60, r: Math.random() * 360, vr: 300 - Math.random() * 600, t: 0 }); } while (crumbs.length > 12) crumbs.shift().p.remove(); }
  return {
    el: svg,
    /** A silent step: the three puff up one after another like happy cheeks, and little ones float off, up to three. */
    cheer(n) { zs.forEach((z, i) => { z.puff = .02 + i * .1; }); if (still.matches) return; for (let i = 0; i < Math.min(3, n); i++) { const p = el('path', { class: 'baby', d: zed(.26, i + 3), opacity: 0 }); svg.append(p); babies.push({ p, x: 132 + i * 9, y: 6 + i * 5, t: -.22 - i * .24, s: 1 - i * .16 }); } while (babies.length > 6) babies.shift().p.remove(); },
    reset() { calm = 1; last = 0; },
    update(dt, state) {
      t = state.t; const want = 1 - Math.min(100, state.noise) / 100, jump = state.noise - last; last = state.noise;
      // Growing back is a deep slow breath. A bite is a bite.
      const was = calm; calm += (want - calm) * (1 - Math.exp(-(want < calm ? 13 : 4) * dt)); grow += ((jump < 0 ? 1 : 0) - grow) * (1 - Math.exp(-3 * dt)); risk += ((state.up && state.phase === 'play' && !state.quiet ? (state.cost || 0) / 100 : 0) - risk) * (1 - Math.exp(-(state.up ? 12 : 30) * dt)); const d = state.noise > 68;      // orange is what this landing would eat if (d !== danger) { danger = d; svg.classList.toggle('danger', d); }
      for (let i = 0; i < 3; i++) {
        const z = zs[i], left = Math.max(0, Math.min(1, (calm - risk) * 3 - i)), f = Math.max(0, Math.min(1, calm * 3 - i)), eaten = z.fill - f > 0.0005; z.fill = f;
        if (jump > 2) { const near = Math.max(0, 1 - Math.abs(want * 3 - 0.5 - i) * 0.4); z.kv += Math.min(9, 2 + jump * 0.22) * (0.35 + near); if (eaten && near > 0.6 && !still.matches) spill(z, Math.min(9, 1 + Math.round(jump / 5))); }
        if (z.puff > 0 && (z.puff -= dt) <= 0) z.kv += 4.6;
        z.kv += (-190 * z.k - 11 * z.kv) * dt; z.k += z.kv * dt;
        const b = still.matches ? 0 : breath(t - i * 0.22), mine = Math.max(0, f - left), tr = still.matches ? 0 : Math.sin(t * 47 + i * 2) * Math.max(danger ? (state.noise - 68) / 32 * 2.6 : 0, mine > .02 ? .7 + 1.7 * mine : 0), live = (0.35 + 0.65 * f) * (1 + grow * 1.1), K = still.matches ? 0 : z.k;
        z.g.style.transform = `translate(${tr.toFixed(2)}px,${(-b * 3.2 * live - K * 9).toFixed(2)}px) rotate(${(b * 3 * live + K * 26 * (i - 1.2)).toFixed(2)}deg) scale(${(1 + b * 0.085 * live + K * 0.32).toFixed(3)},${(1 + b * 0.1 * live - K * 0.1).toFixed(3)})`;
        const cut = (e, v) => e.setAttribute('transform', `translate(${(v >= 0.995 ? z.w + 40 : v <= 0.004 ? -30 : -4 + v * (z.w + 8)).toFixed(1)} 0) scale(1 ${z.s})`), w = Math.round(left * 120); if (w !== z.kept) { z.kept = w; cut(z.keep, left); }
        const q = Math.round(f * 120); if (q !== z.shown) { z.shown = q; cut(z.bite, f); }
      }
      for (let i = babies.length - 1; i >= 0; i--) { const c = babies[i]; c.t += dt; if (c.t > 1.7) { c.p.remove(); babies.splice(i, 1); } else if (c.t > 0) { const u = c.t / 1.7, k = c.s * (.5 + .5 * Math.min(1, c.t * 6)); c.p.setAttribute('transform', `translate(${(c.x + u * 34 + Math.sin(c.t * 5) * 4).toFixed(1)} ${(c.y - u * 6).toFixed(1)}) rotate(${(Math.sin(c.t * 5) * 12).toFixed(1)}) scale(${k.toFixed(2)})`); c.p.setAttribute('opacity', Math.min(1, c.t * 8, (1 - u) * 2.5).toFixed(2)); } }
      for (let i = crumbs.length - 1; i >= 0; i--) { const c = crumbs[i]; c.t += dt; c.vy += 420 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.t > 0.8) { c.p.remove(); crumbs.splice(i, 1); } else { c.p.setAttribute('transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) rotate(${c.r.toFixed(0)})`); c.p.style.opacity = 1 - c.t / 0.8; } }
    },
  };
}
export { BREATH };
