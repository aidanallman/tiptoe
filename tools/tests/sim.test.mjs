import test from 'node:test'; import assert from 'node:assert/strict';
import { buildMap } from '../../src/map/map.js'; import { rng, rectsOverlap, inPoly } from '../../src/map/geom.js';
import { createSim } from '../../src/core/sim.js'; import { clampReach, FOOT } from '../../src/core/foot.js';
import { play, careful, careless, noSteer } from './players.mjs';
const map = buildMap(7); const fresh = () => { const s = createSim(map); s.start(); return s; };

test('the map is the same city every time', () => { assert.equal(JSON.stringify(buildMap(7)), JSON.stringify(map)); assert.ok(map.buildings.length > 1500 && map.buildings.length < 3600); });
test('every hop on the route is reachable and lands clear of houses', () => {
  const st = [map.spawn[0], map.spawn[1]];
  for (const r of map.route) { const c = clampReach(st[1 - r.foot], r.foot, r.x, r.z); assert.ok(Math.hypot(c.x - r.x, c.z - r.z) < 0.6, r.pad + ' out of reach'); for (const b of map.buildings) assert.ok(!rectsOverlap(r.x, r.z, FOOT.hitHalfW, FOOT.hitHalfL, 0, b.x, b.z, b.w / 2, b.d / 2, b.yaw), r.pad + ' has a house on it'); st[r.foot] = r; }
});
test('every fork can be reached from the step before and leads on to the step after, even when you stood a little off', () => {
  let from = [map.spawn[0]]; const forks = {};
  for (const r of map.route) { const here = [r, ...r.alts]; if (r.alts.length) { const d = map.districts.find(d => r.z < d.z1 + 3).id; forks[d] = (forks[d] || 0) + 1; }
    for (const p of from) for (const h of here) for (const [ox, oz] of [[0, 0], [2.5, 0], [-2.5, 0], [0, 2.5], [0, -2.5]]) { const c = clampReach({ x: p.x + ox, z: p.z + oz }, r.foot, h.x, h.z), off = Math.hypot(c.x - h.x, c.z - h.z); assert.ok(off < 5, `${p.pad || 'spawn'} to ${h.pad} misses by ${off.toFixed(1)}`); }
    from = here; }
  for (const d of ['oldtown', 'canals', 'tramtown', 'hills', 'home']) assert.ok(forks[d] >= 2, d);
});
test('a careful player gets home without being caught', () => { const s = fresh(), { log, seconds } = play(s, careful(), 400); assert.equal(s.state.phase, 'home'); assert.equal(s.state.caughts, 0); assert.ok(seconds < 230, seconds + 's'); assert.ok(log.filter(e => e.type === 'checkpoint').length === 4); });
test('a feathering player gets home nearly unheard', () => { const s = fresh(); play(s, careful({ feather: true }), 400); assert.equal(s.state.phase, 'home'); assert.ok(s.state.silent >= s.state.steps * 0.8, s.state.silent + ' of ' + s.state.steps); assert.ok(s.state.woken < 60, s.state.woken + ' woken'); });
test('a careless player gets caught and restarts at a checkpoint', () => { const s = fresh(), { log } = play(s, careless(rng(3)), 120); assert.ok(log.some(e => e.type === 'caught')); assert.equal(s.state.feet.some(f => Number.isNaN(f.x + f.y + f.z)), false); });
test('nobody at the controls means nobody goes anywhere', () => { const s = fresh(); play(s, () => {}, 60); assert.equal(s.state.steps, 0); assert.equal(s.state.noise, 0); assert.equal(s.state.phase, 'play'); });
test('just holding and letting go is a legal step that a beginner survives', () => { const s = fresh(); const { log } = play(s, noSteer(), 16); assert.ok(s.state.steps >= 3); assert.equal(s.state.caughts, 0); assert.ok(log.filter(e => e.type === 'land').slice(0, 3).every(e => e.hits.length === 0 && e.loud < 0.4)); });
test('a let-go from hover falls in 1 to 1.6 seconds', () => { const s = fresh(); s.setHeld(true); for (let i = 0; i < 150; i++) s.tick(); s.setHeld(false); let t = 0; while (s.state.up && t < 4) { s.tick(); t += 1 / 120; } assert.ok(t > 1 && t < 1.6, t.toFixed(2)); });
test('hovering too long slips', () => { const s = fresh(); s.setHeld(true); const { log } = play(s, () => {}, 12); assert.ok(log.some(e => e.type === 'slip')); assert.equal(s.state.steps, 1); });
test('the same input gives the same night', () => { const a = fresh(), b = fresh(); play(a, careful(), 60); play(b, careful(), 60); assert.equal(JSON.stringify(a.state), JSON.stringify(b.state)); });
test('caught lasts two and a half seconds, then the district starts again with a fair count', () => { const s = fresh(); s.teleport(2); s.state.noise = 101; s.tick(); assert.equal(s.state.phase, 'caught'); let t = 0; while (s.state.phase === 'caught' && t < 9) { s.tick(); t += 1 / 120; } assert.ok(Math.abs(t - 2.5) < 0.1, t + 's'); assert.equal(s.state.noise, 0); assert.equal(s.state.district, 2); assert.ok(s.state.woken <= 40); for (const f of [0, 1]) assert.equal(s.state.feet[f].z, map.districts[2].checkpoint[f].z); });
test('holding still pinches the sneeze, ignoring it does not', () => { for (const hold of [true, false]) { const s = fresh(); s.teleport(3); const steer = careful(); const { log } = play(s, (q, t) => (q.state.sneeze > 0 ? q.setHeld(hold) : steer(q, t)), 40); assert.ok(log.some(e => e.type === (hold ? 'sneezeHeld' : 'sneeze')), 'hold ' + hold); } });
test('one tap in the last moment makes a landing silent', () => { const s = fresh(); s.setHeld(true); for (let i = 0; i < 150; i++) s.tick(); s.setHeld(false); while (s.state.landIn > 0.12 || !s.state.falling) s.tick(); s.setHeld(true); for (let i = 0; i < 9; i++) s.tick(); s.setHeld(false); while (s.state.up) s.tick(); assert.equal(s.state.silent, 1); });
test('two catches in one district quietly bring help, and a new district takes it away', () => {
  const s = fresh(), falls = []; s.teleport(1);
  const drop = () => { s.setHeld(false); s.tick(); s.setHeld(true); for (let i = 0; i < 150; i++) s.tick(); s.setHeld(false); let n = 0; while (s.state.up) { s.tick(); n++; } return n; };
  falls.push(drop()); for (let k = 0; k < 2; k++) { s.state.noise = 101; s.tick(); while (s.state.phase === 'caught') s.tick(); } assert.equal(s.state.assist, 1); falls.push(drop()); assert.ok(falls[1] > falls[0] * 1.1, falls.join()); s.teleport(2); assert.equal(s.state.assist, 0);
});
test('one squashed house wakes its street, and being caught costs 15 to 30', () => {
  const s = fresh(); let done = null; s.teleport(1); for (let i = 0; i < 60 && done === null; i++) { s.setHeld(true); for (let k = 0; k < 90; k++) s.tick(); const r = s.state.reach; s.aimTo(r.x - 24 + (i * 7) % 48, r.z - 18 + (i * 11) % 40); for (let k = 0; k < 100; k++) s.tick(); const before = s.state.woken; s.setHeld(false); while (s.state.up) s.tick(); const e = s.drain().find(e => e.type === 'land'); if (e && e.hits.length === 1 && e.hits[0].type === 'building') done = s.state.woken - before; if (s.state.phase !== 'play') while (s.state.phase !== 'play') s.tick(); s.tick(); }
  assert.ok(done !== null, 'never squashed exactly one'); assert.ok(done >= 4 && done <= 16, done + ' woken by one house');
  const q = fresh(); q.teleport(1); q.state.noise = 101; q.tick(); while (q.state.phase === 'caught') q.tick(); assert.ok(q.state.woken >= 15 && q.state.woken <= 30); assert.equal(q.state.stats.caught, 1);
});
