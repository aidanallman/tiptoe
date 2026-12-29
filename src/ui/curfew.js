// The reason to go home, on the title: what Mum wrote before bed, and what his watch says now.
import { edge } from './paper.js';
import { stroke } from './ink.js';
const INK = '#22324a', NOTES = [['Home by ten.', 'Love, Mum x'], ['Home by TEN.', 'Love, Mum x'], ['Home by ten.', 'At NIGHT. Mum x']];
const hand = (a, r, w, c) => { const t = a * Math.PI / 180, x = Math.sin(t), y = -Math.cos(t); return `<path d="M${(-x * 4).toFixed(1)} ${(-y * 4).toFixed(1)}L${(x * r).toFixed(1)} ${(y * r).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`; };
const ticks = (r0, r1, w, c) => Array.from({ length: 12 }, (_, i) => { const t = i * Math.PI / 6, s = Math.sin(t), k = -Math.cos(t), q = i % 3 ? 3 : 0; return `<path d="M${(s * (r0 + q)).toFixed(1)} ${(k * (r0 + q)).toFixed(1)}L${(s * r1).toFixed(1)} ${(k * r1).toFixed(1)}" stroke="${c}" stroke-width="${i % 3 ? w * .6 : w}" stroke-linecap="round"/>`; }).join('');
const ring = (r, w, seed) => { const n = 20, p = []; for (let i = 0; i <= n; i++) { const a = i / n * 6.6 - 1.2, k = r * (1 + .025 * Math.sin(i * 1.9 + seed)); p.push(`${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`); } return `<path d="M${p.join('L')}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`; };
const strap = stroke([[0, -92, 34], [1, 0, 38], [-1, 92, 34]], { seed: 4, corner: 6, rough: .8, step: 6 });
const WATCH = `<svg class="watch" viewBox="-60 -96 120 192"><path d="${strap}" fill="#061019" stroke="#061019" stroke-width="9" stroke-linejoin="round"/><circle r="47" fill="#061019"/><path d="${strap}" fill="#c93a32"/><path d="M-1 -84v34M0 52v33" stroke="#8f2520" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><rect x="40" y="-6" width="9" height="12" rx="3" fill="#d9a22b"/><circle r="42" fill="#d9a22b"/><circle r="35" fill="#f3e7cd"/>${ticks(25, 30, 4, '#1d2b3a')}${hand(83.5, 17, 6.5, '#1d2b3a')}${hand(282, 26, 4.6, '#1d2b3a')}<g class="sec">${hand(0, 27, 2, '#c93a32')}</g><circle r="3.6" fill="#c93a32"/></svg>`;

export function curfew(night = 1) {
  const [a, b] = NOTES[(night - 1) % NOTES.length];
  return `<div class="tcurf" aria-hidden="true"><div class="scrap"><svg class="pap" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${edge(8)}" fill="#03080d" fill-opacity=".45" transform="translate(1.4 2.6)"/><path d="${edge(8)}" fill="#f1e6cb"/><path d="M.8 52L99.5 50.8L99 99.4L.8 99.2Z" fill="#c9b78d" fill-opacity=".2"/></svg><svg class="ten" viewBox="-40 -40 80 80">${ring(31, 3.4, 2)}${ticks(23, 26, 2.6, INK)}${hand(300, 13, 4.4, INK)}${hand(0, 20, 3.4, INK)}</svg><p>${a}<br>${b}</p></div>${WATCH}</div>`;
}
