// Is there somewhere quiet to go from wherever a player really ends up? Simulated people and one who stamps about play whole nights, and before every single step
// (off the route, after a stumble, after being caught, both feet, at the edge of town) the whole reach is searched for places where a plain let-go wakes nobody.
// node dev/stances.mjs [players per kind] [nights]
import { buildMap } from '../src/map/map.js'; import { createSim, STEP } from '../src/core/sim.js'; import { clampReach, reachFrom } from '../src/core/foot.js'; import { rng } from '../src/map/geom.js'; import { person, careless } from '../tools/tests/players.mjs';
const G = 2;
/** Every quiet place in reach, joined into patches. best: the size of the largest patch in cells of 2 by 2 units. */
export function look(s, steady = 0) {
  const S = s.state, st = S.feet[1 - S.active], c = reachFrom(st, S.active), lit = s.map.districts[S.district].id, cells = new Set(); let ways = 0;
  const nx = Math.ceil(c.rx / G), nz = Math.ceil(c.rz / G), key = (i, j) => i * 100 + j;
  for (let i = -nx; i <= nx; i++) for (let j = -nz; j <= nz; j++) { const x = c.x + i * G, z = c.z + j * G, q = clampReach(st, S.active, x, z); if (Math.hypot(q.x - x, q.z - z) > 0.3) continue; ways++; if (s.quietAt(x, z, Math.max(-0.22, Math.min(0.22, (x - st.x) * 0.006)), S.active, lit, 0.3, steady)) cells.add(key(i, j)); }
  let best = 0; const seen = new Set(); for (const k of cells) { if (seen.has(k)) continue; let n = 0; const todo = [k]; seen.add(k); while (todo.length) { const q = todo.pop(); n++; for (const o of [100, -100, 1, -1]) if (cells.has(q + o) && !seen.has(q + o)) { seen.add(q + o); todo.push(q + o); } } best = Math.max(best, n); }
  return { cells: cells.size, best, ways };
}
export function survey(night, players = 6, steady = 0) {
  const map = buildMap(7, { night }), all = [];
  for (const kind of ['child', 'adult', 'gamer', 'stamper']) for (let p = 0; p < players; p++) {
    const s = createSim(map, {}, { seed: p + 1 }), S = s.state, r = rng(p * 77 + 5), brain = kind === 'stamper' ? careless(r) : person(kind, r); s.start(); let was = true, how = 'start';
    for (let i = 0; i < 120 * 200 && S.phase !== 'home' && !(S.phase === 'play' && S.steps > 60); i++) { if (i % 4 === 0) brain(s, i * STEP); s.tick(); for (const e of s.drain()) { if (e.type === 'land') how = e.stumble ? 'stumble' : 'step'; if (e.type === 'caught') how = 'caught'; }
      if (S.phase === 'play' && S.up && !was) { const q = look(s, steady), st = S.feet[1 - S.active], home = map.districts[S.district].id === 'home'; if (!(home && st.z > map.length - 60)) all.push({ ...q, night, kind, foot: S.active, how, district: map.districts[S.district].id, x: Math.round(st.x), z: Math.round(st.z), other: Math.round(S.feet[S.active].x) }); } was = S.up; }
  }
  return all;
}
export const FIND = 6;          // smaller than six cells, about the size of the ball of his foot, and nobody finds it in time
if (process.argv[1]?.endsWith('stances.mjs')) for (const n of (process.argv[3] || '1,2,3').split(',').map(Number)) for (const steady of [0, 1]) {
  const a = survey(n, +(process.argv[2] || 6), steady), none = a.filter(q => !q.cells), small = a.filter(q => q.cells && q.best < FIND), by = (l, k) => { const o = {}; for (const q of l) o[q[k]] = (o[q[k]] || 0) + 1; return JSON.stringify(o); }; const bad = [...none, ...small];
  console.log(`night ${n} ${steady ? 'after waiting' : 'at once'}: ${a.length} stances, no quiet place ${none.length}, too small to find ${small.length} | feet ${by(bad, 'foot')} how ${by(bad, 'how')} where ${by(bad, 'district')} who ${by(bad, 'kind')} | median best patch ${a.map(q => q.best).sort((x, y) => x - y)[a.length >> 1]}`);
  if (!steady) console.log('   ', bad.slice(0, 12).map(q => `${q.x},${q.z}/${q.foot}`).join(' '));
}
