// Which houses give way to gardens, so that from every place a foot can stand something quiet is in reach. Takes a while, so it is done here and saved as a list.
// Run it again after any change to the map or to how far a noise carries:   node dev/gardens.mjs
import fs from 'node:fs'; import { buildMap } from '../src/map/map.js'; import { clampReach, plainRing, STEADY, FOOT } from '../src/core/foot.js'; import { inPoly } from '../src/map/geom.js'; import { townKey } from '../src/map/gardens.js';
const C = 3, X0 = -45, NX = 31, SOFTER = Math.sqrt(1 - STEADY) + 0.04;
function sweep({ map, beds, gone, FIXED, districtAt, length }) {
  const key = townKey(map.buildings), NZ = Math.ceil((length + 40) / C), ringAt = new Float32Array(NX * NZ), price = new Float32Array(NX * NZ), PADS = map.pads.filter(p => p.type !== 'step'), out = new Set();
  const surf = (x, z) => { for (const p of PADS) if (Math.abs(p.x - x) < 48 && Math.abs(p.z - z) < 48 && inPoly(p.poly, x, z)) return p.type; return 'street'; }, solid = [...map.bridges, ...map.boats];
  const taut = (x, z) => map.wires.some(q => { const n = Math.ceil(Math.hypot(q.bx - q.ax, q.bz - q.az) / 4); for (let k = 0; k <= n; k++) if (Math.abs(q.ax + (q.bx - q.ax) * k / n - x) < 8 && Math.abs(q.az + (q.bz - q.az) * k / n - z) < 15.5) return true; return false; });
  const blocked = (x, z) => solid.some(b => Math.abs(b.z - z) < 40 && Math.hypot(b.x - x, Math.max(0, Math.abs(b.z - z) - 11)) < 7.5 + Math.min(b.w, b.len) / 2 + Math.abs(b.w - b.len) * 0.3) || taut(x, z);
  const far = (x, z) => Math.max(plainRing(surf(x, z), districtAt(z)), plainRing(surf(x, z), districtAt(z - 30))) * (1 + map.hard) * SOFTER + 0.9, costs = (k) => { const l = beds(X0 + (k % NX) * C, Math.floor(k / NX) * C, 0, ringAt[k]); price[k] = l.length + 100 * l.filter(b => FIXED.has(b.kind)).length; };
  for (let k = 0; k < NX * NZ; k++) { const x = X0 + (k % NX) * C, z = Math.floor(k / NX) * C; if (blocked(x, z)) { price[k] = 1e6; ringAt[k] = -1; } else { ringAt[k] = far(x, z); costs(k); } }
  const cells = [0, 1].map(foot => { const o = []; for (let j = 0; j <= 20; j++) for (let i = -16; i <= 16; i++) { const q = clampReach({ x: 0, z: 0 }, foot, i * C, j * C); if (Math.hypot(q.x - i * C, q.z - j * C) < 0.1) o.push([i, j]); } return o; });
  // every stance and the cells it can reach. A stance is happy with one free cell. Remove the houses that make most stances happy for the fewest houses, again and again.
  let sad = []; for (let sj = 0; sj * C < length - 70; sj += 2) for (let si = 0; si < NX; si += 2) for (const foot of [0, 1]) { const l = []; for (const [i, j] of cells[foot]) { const a = si + i, b = sj + j; if (a >= 0 && a < NX && b < NZ && price[b * NX + a] < 1e5) l.push(b * NX + a); } if (l.length) sad.push(l); }
  const all = sad.length; sad = sad.filter(l => !l.some(k => price[k] === 0)); const first = sad.length;
  while (sad.length) { const joy = new Map(); for (const l of sad) for (const k of l) joy.set(k, (joy.get(k) || 0) + 1); let best = 0, at = -1; for (const [k, n] of joy) { const v = n / (price[k] + 1.5); if (v > best) { best = v; at = k; } }
    for (const b of beds(X0 + (at % NX) * C, Math.floor(at / NX) * C, 0, ringAt[at])) { out.add(b.id); if (FIXED.has(b.kind)) b.people = 0; else gone.add(b.id); }
    const row = Math.floor(at / NX); for (let j = Math.max(0, row - 18); j < Math.min(NZ, row + 19); j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; if (ringAt[k] > 0 && price[k] > 0) costs(k); } price[at] = 0; sad = sad.filter(l => !l.some(k => price[k] === 0)); }
  let was = 0; const ids = [...out].sort((a, b) => a - b).map(id => { const d = id - was; was = id; return d.toString(36); }).join(' '); console.log(`${key}: ${all} stances, ${first} had nothing quiet, ${out.size} houses give way`); return { key, ids };
}
const nights = (process.argv[2] || '1,2,3').split(',').map(Number), rows = nights.map(night => ({ night, ...buildMap(7, { night, sweep }) }));
fs.writeFileSync(new URL('../src/map/gardens.js', import.meta.url), `// Written by dev/gardens.mjs. Do not edit by hand: run it again after any change to the map or to how far a noise carries.
/** A town by its houses: when one of them moves, the key changes and an old list is never used on a new town. */
export const townKey = (houses) => { let h = houses.length; for (const b of houses) h = (h * 31 + Math.round(b.x * 100) * 7 + Math.round(b.z * 100)) >>> 0; return h.toString(36); };
/** House numbers that give way, each as the step from the one before, in base 36. */
export const GARDENS = {
${rows.map(r => `  '${r.key}': '${r.ids}',      // night ${r.night}`).join('\n')}
};
`);
