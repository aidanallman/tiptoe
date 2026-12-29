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
test('a careful player gets home without being caught', () => { const s = fresh(), { log, seconds } = play(s, careful(), 400); assert.equal(s.state.phase, 'home'); assert.equal(s.state.caughts, 0); assert.ok(seconds < 230, seconds + 's'); assert.ok(log.filter(e => e.type === 'checkpoint').length === 4); });
test('a feathering player gets home nearly unheard', () => { const s = fresh(); play(s, careful({ feather: true }), 400); assert.equal(s.state.phase, 'home'); assert.ok(s.state.silent >= s.state.steps * 0.8, s.state.silent + ' of ' + s.state.steps); assert.ok(s.state.woken < 60, s.state.woken + ' woken'); });
test('a careless player gets caught and restarts at a checkpoint', () => { const s = fresh(), { log } = play(s, careless(rng(3)), 120); assert.ok(log.some(e => e.type === 'caught')); assert.equal(s.state.feet.some(f => Number.isNaN(f.x + f.y + f.z)), false); });
test('nobody at the controls means nobody goes anywhere', () => { const s = fresh(); play(s, () => {}, 60); assert.equal(s.state.steps, 0); assert.equal(s.state.noise, 0); assert.equal(s.state.phase, 'play'); });
test('just holding and letting go is a legal step that a beginner survives', () => { const s = fresh(); const { log } = play(s, noSteer(), 16); assert.ok(s.state.steps >= 3); assert.equal(s.state.caughts, 0); assert.ok(log.filter(e => e.type === 'land').slice(0, 3).every(e => e.hits.length === 0 && e.loud < 0.4)); });
test('a let-go from hover falls in 1 to 1.6 seconds', () => { const s = fresh(); s.setHeld(true); for (let i = 0; i < 150; i++) s.tick(); s.setHeld(false); let t = 0; while (s.state.up && t < 4) { s.tick(); t += 1 / 120; } assert.ok(t > 1 && t < 1.6, t.toFixed(2)); });
test('hovering too long slips', () => { const s = fresh(); s.setHeld(true); const { log } = play(s, () => {}, 12); assert.ok(log.some(e => e.type === 'slip')); assert.equal(s.state.steps, 1); });
test('the same input gives the same night', () => { const a = fresh(), b = fresh(); play(a, careful(), 60); play(b, careful(), 60); assert.equal(JSON.stringify(a.state), JSON.stringify(b.state)); });
