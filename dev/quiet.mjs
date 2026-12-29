// Is there always somewhere quiet to go? From every main and fork stance, and from a little off it, look for a landing where a plain let-go wakes nobody (at once on the walk, after a moment of waiting beside it).
// node dev/quiet.mjs [nights]
import { buildMap } from '../src/map/map.js'; import { createSim } from '../src/core/sim.js'; import { clampReach, reachFrom } from '../src/core/foot.js';
export function search(night, off = 4) {
  const m = buildMap(7, { night }), s = createSim(m), bad = [], main = []; let n = 0, spots = 0, stands = 0;
  m.route.slice(0, -1).forEach((r, i) => { const nx = m.route[i + 1], lit = m.districts.findLast(d => r.z >= d.z0 + 5)?.id || 'oldtown';
    for (const h of [r, ...r.alts]) for (const [ox, oz] of [[0, 0], [off, 0], [-off, 0], [0, off], [0, -off]]) { const st = { x: h.x + ox, z: h.z + oz }, c = reachFrom(st, nx.foot); stands++; let got = 0, go = 0;
      for (let x = c.x - c.rx; x <= c.x + c.rx; x += 2) for (let z = c.z - c.rz; z <= c.z + c.rz; z += 2) { const q = clampReach(st, nx.foot, x, z); if (Math.hypot(q.x - x, q.z - z) > 0.5) continue; const yaw = Math.max(-0.22, Math.min(0.22, (x - st.x) * 0.006)); n++; if (s.quietAt(x, z, yaw, nx.foot, lit, 0.9, ox || oz ? 1 : 0)) { got++; if (z > st.z + 18) go++; } }
      if (m.pads.find(p => p.id === nx.pad).type === 'step') continue; if (go < 3) bad.push(`${h.pad}${ox || oz ? `(${ox},${oz})` : ''}: ${got}/${go}`); spots += go; }
    for (const t of [nx, ...nx.alts]) { const yaw = Math.max(-0.22, Math.min(0.22, (t.x - r.x) * 0.006)); if (!s.quietAt(t.x, t.z, yaw, nx.foot, lit)) main.push(t.pad); } });
  return { bad, main, stands, average: spots / stands };
}
if (process.argv[1]?.endsWith('quiet.mjs')) for (const n of (process.argv[2] || '1,2,3,4,5,6').split(',').map(Number)) { const r = search(n); console.log('night', n, 'stances', r.stands, 'without a quiet way on', r.bad.length, 'quiet spots on average', r.average.toFixed(0), '| route spots that are not quiet:', r.main.join(' ') || 'none', '\n   ', r.bad.join('  ')); }
