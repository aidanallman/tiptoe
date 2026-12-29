import test from 'node:test'; import assert from 'node:assert/strict';
import { buildMap } from '../../src/map/map.js'; import { rng, rectsOverlap, inPoly } from '../../src/map/geom.js';
import { createSim } from '../../src/core/sim.js'; import { clampReach, underSole } from '../../src/core/foot.js';
import { createWeather } from '../../src/core/weather.js';
import { play, careful, careless, noSteer } from './players.mjs';
const map = buildMap(7); const fresh = () => { const s = createSim(map); s.start(); return s; };

test('the map is the same city every time', () => { assert.equal(JSON.stringify(buildMap(7)), JSON.stringify(map)); assert.ok(map.buildings.length > 1500 && map.buildings.length < 3600); });
test('every hop on the route is reachable and lands clear of houses', () => {
  const st = [map.spawn[0], map.spawn[1]];
  for (const r of map.route) { const c = clampReach(st[1 - r.foot], r.foot, r.x, r.z); assert.ok(Math.hypot(c.x - r.x, c.z - r.z) < 0.6, r.pad + ' out of reach'); for (const b of map.buildings) assert.ok(!underSole(r.x, r.z, 0, r.foot, b.x, b.z, b.w / 2, b.d / 2, b.yaw), r.pad + ' has a house on it'); st[r.foot] = r; }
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
test('caught lasts six seconds, its count is final from the first moment, then the district starts again with a fair count', () => { const s = fresh(); s.teleport(2); s.state.noise = 101; s.tick(); assert.equal(s.state.phase, 'caught'); const told = s.state.woken; assert.ok(told >= 15); let t = 0; while (s.state.phase === 'caught' && t < 9) { s.tick(); t += 1 / 120; } assert.ok(Math.abs(t - 5.8) < 0.1, t + 's'); assert.ok(s.state.noise > 5 && s.state.noise < 20, 'the city remembers a little'); assert.equal(s.state.district, 2); assert.equal(s.state.woken, told); assert.ok(s.state.woken <= 40); for (const f of [0, 1]) assert.equal(s.state.feet[f].z, map.districts[2].checkpoint[f].z); });
test('holding still pinches the sneeze, ignoring it does not', () => { for (const hold of [true, false]) { const s = fresh(); s.teleport(3); const steer = careful(); const { log } = play(s, (q, t) => (q.state.sneeze > 0 ? q.setHeld(hold) : steer(q, t)), 40); assert.ok(log.some(e => e.type === (hold ? 'sneezeHeld' : 'sneeze')), 'hold ' + hold); } });
test('one tap in the last moment makes a landing silent', () => { const s = fresh(); s.setHeld(true); for (let i = 0; i < 150; i++) s.tick(); s.setHeld(false); while (s.state.landIn > 0.12 || !s.state.falling) s.tick(); s.setHeld(true); for (let i = 0; i < 9; i++) s.tick(); s.setHeld(false); while (s.state.up) s.tick(); assert.equal(s.state.silent, 1); });
test('two catches in one district quietly bring help, and a new district takes it away', () => {
  const s = fresh(), falls = []; s.teleport(1);
  const drop = () => { s.setHeld(false); s.tick(); s.setHeld(true); for (let i = 0; i < 150; i++) s.tick(); s.setHeld(false); let n = 0; while (s.state.up) { s.tick(); n++; } return n; };
  falls.push(drop()); for (let k = 0; k < 2; k++) { s.state.noise = 101; s.tick(); while (s.state.phase === 'caught') s.tick(); } assert.equal(s.state.assist, 1); falls.push(drop()); assert.ok(falls[1] > falls[0] * 1.1, falls.join()); s.teleport(2); assert.equal(s.state.assist, 0);
});
test('one squashed house wakes its street, and being caught costs 15 to 30', () => {
  const s = fresh(); let done = null; s.teleport(1); for (let i = 0; i < 60 && done === null; i++) { s.setHeld(true); for (let k = 0; k < 90; k++) s.tick(); const r = s.state.reach; s.aimTo(r.x - 24 + (i * 7) % 48, r.z - 18 + (i * 11) % 40); for (let k = 0; k < 100; k++) s.tick(); const before = s.state.woken, asleep = s.state.wakes > 0; s.setHeld(false); while (s.state.up) s.tick(); const e = s.drain().find(e => e.type === 'land'); if (e && asleep && e.hits.length === 1 && e.hits[0].type === 'building') done = s.state.woken - before; if (i % 10 === 9 || s.state.phase === 'home') s.teleport(1); if (s.state.phase !== 'play') while (s.state.phase !== 'play') s.tick(); s.tick(); }
  assert.ok(done !== null, 'never squashed exactly one'); assert.ok(done >= 3 && done <= 24, done + ' woken by one house');
  const q = fresh(); q.teleport(1); q.state.noise = 101; q.tick(); while (q.state.phase === 'caught') q.tick(); assert.ok(q.state.woken >= 15 && q.state.woken <= 30); assert.equal(q.state.stats.caught, 1);
});
test('the ring tells the truth: who would wake is who does wake', () => {
  const s = fresh(), r = rng(5); let told = 0, checked = 0; s.teleport(1);
  for (let i = 0; i < 40; i++) { if (s.state.phase !== 'play') { while (s.state.phase !== 'play') s.tick(); } s.setHeld(false); s.tick(); s.setHeld(true); for (let k = 0; k < 60; k++) s.tick(); const q = s.state.reach; s.aimTo(q.x + r.range(-20, 20), q.z + r.range(-18, 12)); for (let k = 0; k < 110; k++) s.tick(); s.setHeld(false); let last = 0, hits = ''; while (s.state.up) { last = s.state.wakes; hits = s.state.hits.map(h => h.type + h.id).join(); s.tick(); }
    const e = s.drain().filter(e => e.type === 'land').pop(); if (!e || e.hits.some(h => h.type !== 'building')) continue; checked++; if (Math.abs(e.woke - last) <= 5) told++; if (s.state.phase === 'home') break; }
  assert.ok(checked > 15 && told >= checked * 0.85, told + ' of ' + checked);
});
test('quick clicks only twitch the foot, a real hold steps', () => {
  const s = fresh(), x = s.state.feet[s.state.active].x; for (let i = 0; i < 40; i++) { s.setHeld(true); for (let k = 0; k < 18; k++) s.tick(); s.setHeld(false); for (let k = 0; k < 14; k++) s.tick(); } for (let k = 0; k < 240; k++) s.tick();
  assert.equal(s.state.steps, 0); assert.equal(s.state.noise, 0); assert.equal(s.state.feet[s.state.active].x, x); assert.ok(s.drain().some(e => e.type === 'twitch'));
  s.setHeld(true); for (let k = 0; k < 70; k++) s.tick(); s.setHeld(false); while (s.state.up) s.tick(); assert.equal(s.state.steps, 1);
});
test('a stumble costs what it wakes, and one mistake never goes from calm to caught', () => {
  const s = fresh(); s.teleport(3); s.setHeld(true); for (let k = 0; k < 60; k++) s.tick(); const r = s.state.reach; s.aimTo(r.x + 14, r.z - 12); let warned = 0, n = 0; while (s.state.up && n++ < 3000) { s.tick(); if (s.drain().some(e => e.type === 'totter')) warned = s.state.airT; }
  assert.ok(warned > 4 && warned < 8, 'warned at ' + warned); assert.ok(s.state.stats.loudest === 0 || (s.state.noise >= 0 && s.state.noise <= 60), s.state.noise + ' after a stumble');
  for (const [dx, dz] of [[20, 5], [-10, 14], [5, -20], [22, -8]]) { const q = fresh(); q.teleport(2); q.setHeld(true); for (let k = 0; k < 60; k++) q.tick(); const t = q.state.reach; q.aimTo(t.x + dx, t.z + dz); for (let k = 0; k < 60; k++) q.tick(); q.setHeld(false); while (q.state.up) q.tick(); assert.equal(q.state.phase, 'play'); }
});

// ---- the other nights
for (const night of [2, 3, 4, 5, 6]) test(`night ${night}: every landing and fork is reachable and clear, and it is the same night every time`, () => {
  const m = buildMap(7, { night }), s = createSim(m); assert.equal(JSON.stringify(buildMap(7, { night })), JSON.stringify(m)); assert.equal(m.mirror, night % 2 === 0); assert.equal(s.state.night, night); let from = [m.spawn.reduce((a, b) => (a.z > b.z ? a : b))];
  for (const r of m.route) { const here = [r, ...r.alts]; for (const p of from) for (const h of here) { const c = clampReach(p, r.foot, h.x, h.z), off = Math.hypot(c.x - h.x, c.z - h.z); assert.ok(off < 3, `${p.pad || 'spawn'} to ${h.pad} misses by ${off.toFixed(1)}`); const yaw = Math.max(-0.22, Math.min(0.22, (h.x - p.x) * 0.006)), hit = s.hitsAt(h.x, h.z, yaw, r.foot).filter(q => !['wire', 'cat'].includes(q.type)); assert.equal(hit.length, 0, h.pad + ' stands on ' + JSON.stringify(hit)); } from = here; }
});
for (const night of [2, 3]) test(`night ${night} can be walked home, twice the same, and the print keeps its word`, () => {
  const go = () => { const s = createSim(buildMap(7, { night })); s.start(); const { log } = play(s, careful({ feather: true }), 400); return { s, log }; }, a = go(), b = go(); assert.equal(a.s.state.phase, 'home'); assert.equal(JSON.stringify(a.log), JSON.stringify(b.log)); assert.ok(a.s.state.silent > 25);
  const s = createSim(buildMap(7, { night })), r = rng(9); s.start(); let n = 0, right = 0, drift = 0;
  for (let i = 0; i < 70; i++) { if (i % 14 === 0) s.teleport((i / 14) % 4); while (s.state.phase !== 'play') s.tick(); s.setHeld(false); for (let k = 0; k < 90; k++) s.tick(); s.setHeld(true); for (let k = 0; k < 70; k++) s.tick(); const q = s.state.reach; s.aimTo(q.x + r.range(-16, 16), q.z + r.range(-14, 8)); for (let k = 0; k < 110; k++) s.tick(); if (!s.state.up) continue; s.setHeld(false); for (let k = 0; k < 70 && s.state.up; k++) s.tick(); if (!s.state.up) continue;
    const told = s.state.wakes, x = s.state.drop.x, z = s.state.drop.z; s.drain(); while (s.state.up) s.tick(); const e = s.drain().find(e => e.type === 'land'); if (!e || e.hits.some(h => ['tram', 'cat', 'wire'].includes(h.type))) continue; n++; if (Math.abs(e.woke - told) <= 3) right++; drift = Math.max(drift, Math.hypot(e.x - x, e.z - z)); }
  assert.ok(n > 30 && right >= n * 0.9, `${right} of ${n}`); assert.ok(drift < 3.5, 'the print moved ' + drift.toFixed(1));
});
test('thunder is always announced by lightning, gusts by a warning, and both by the same clock', () => {
  const m = buildMap(7, { night: 3 }), W = createWeather(m, 7), log = []; for (let i = 0; i < 120 * 300; i++) { W.tick(1 / 120, (type, o) => log.push({ type, t: i / 120, ...o })); assert.ok(Math.abs(W.state.wind) <= 13.01); }
  const th = log.filter(e => e.type === 'thunder'); assert.ok(th.length > 10); for (const e of th) assert.ok(log.some(f => f.type === 'flash' && Math.abs(f.t + f.in - e.t) < 0.02)); for (const g of log.filter(e => e.type === 'gust')) assert.ok(log.some(f => f.type === 'gustSoon' && Math.abs(f.t + 1.6 - g.t) < 0.02));
});
test('the awake count never goes down, whatever happens, on any night', () => {
  for (const night of [1, 2, 3]) { const s = createSim(buildMap(7, { night })), brain = careless(rng(night + 3)); s.start(); let last = 0, caught = 0; for (let i = 0; i < 120 * 150; i++) { if (i % 4 === 0) brain(s); s.tick(); assert.ok(s.state.woken >= last, `fell from ${last} to ${s.state.woken} in ${s.state.phase}`); last = s.state.woken; } caught = s.state.caughts; assert.ok(caught > 0, 'never caught'); }
});
test('when the print says nobody wakes, nobody wakes: not by the landing, a wire, a bell, a dog or a tram', () => {
  let quiet = 0, sung = 0;
  for (const night of [1, 2, 3]) { const m = buildMap(7, { night }), r = rng(night * 41);
    for (let i = 0; i < 90; i++) { const s = createSim(m, { seed: i + 1 }), S = s.state; s.start(); s.teleport(i % 4); const st = S.feet[1 - S.active], w = m.wires.filter(q => Math.abs(q.az - st.z - 40) < 40)[0]; for (let k = 0; k < 120 * (1 + (i % 7) * 2); k++) s.tick();
      s.setHeld(true); for (let k = 0; k < 80; k++) s.tick(); if (w && i % 3 === 0) s.aimTo(S.reach.x + r.range(-9, 9), w.az + r.range(-14, 14)); else s.aimTo(S.reach.x + r.range(-24, 24), S.reach.z + r.range(-20, 16)); for (let k = 0; k < 130; k++) s.tick();
      if (!S.up) continue; const said = { quiet: S.quiet, wire: S.hits.some(h => h.type === 'wire') && S.wire }; s.drain(); s.setHeld(false); while (S.up) s.tick(); const e = s.drain(), woke = e.filter(q => q.type === 'wake').reduce((n, q) => n + q.people, 0); if (e.some(q => q.type === 'wire')) sung++; if (said.quiet) { quiet++; assert.equal(woke, 0, `night ${night}, try ${i}: ${e.filter(q => q.type === 'wake').map(q => q.cause)}`); } } }
  assert.ok(quiet > 20 && sung > 5, `${quiet} quiet, ${sung} wires`);
});
test('one rule for the three Zs: every person woken costs the same, in every district and every night', () => {
  const cost = new Set(); let seen = 0;
  for (const night of [1, 2, 3]) { const m = buildMap(7, { night }); for (let d = 0; d < 4; d++) for (let i = 0; i < 24; i++) { const s = createSim(m); s.start(); s.teleport(d); s.setHeld(true); for (let k = 0; k < 90; k++) s.tick(); const r = s.state.reach; s.aimTo(r.x - 24 + (i * 7.3) % 48, r.z - 20 + (i * 11.7) % 40); for (let k = 0; k < 80; k++) s.tick(); s.drain(); s.setHeld(false); let guard = 0; while (s.state.up && guard++ < 999) { const n = s.state.noise, w = s.state.woken; s.tick(); const more = s.state.woken - w; if (more > 0 && s.state.noise < 92 && s.state.phase === 'play') { seen++; cost.add(((s.state.noise - n) / more).toFixed(3)); } if (more > 0) assert.ok(s.state.noise > n, 'the Zs grew while people woke'); } } }
  assert.ok(seen > 60, 'only ' + seen); assert.equal(cost.size, 1, [...cost].join(' ')); assert.ok(+[...cost][0] < 8, 'one person is a sliver');
});
test('the Zs only grow back after a calm second', () => {
  const s = createSim(buildMap(7)); s.start(); s.teleport(1); let since = 9, last = s.state.noise, woken = s.state.woken, grew = 0; const steer = careful();
  for (let i = 0; i < 120 * 50 && s.state.phase === 'play'; i++) { if (i % 4 === 0) steer(s, i / 120); if (i === 60) s.state.noise = last = 50; s.tick(); since = s.state.woken > woken ? 0 : since + 1 / 120; if (s.state.phase !== 'play') break; if (s.state.noise < last - 1e-9) { grew++; assert.ok(since > 1, 'grew ' + since.toFixed(2) + ' s after waking somebody'); } last = s.state.noise; woken = s.state.woken; }
  assert.ok(grew > 100);
});
test('there is always a quiet way on, from every stance of the walk and a little off it', async () => { const { search } = await import('../../dev/quiet.mjs'); for (const n of [1, 2, 3, 4, 5, 6]) assert.deepEqual(search(n).bad, [], 'night ' + n); });
test('a sneeze: a button that is already down counts, and that press must be let go before it lifts a foot', () => {
  const s = createSim(buildMap(7)); s.start(); s.teleport(3); const steer = careful(); let t = 0; while (!(s.state.sneeze > 0) && t < 60) { if (Math.round(t * 120) % 4 === 0) steer(s, t); s.tick(); t += 1 / 120; } assert.ok(s.state.sneeze > 0, 'no sneeze'); s.setHeld(true); const top = s.state.sneeze; for (let i = 0; i < 110; i++) s.tick(); assert.ok(s.state.pinch && s.state.sneeze < top + 0.05, 'holding shows at once'); for (let i = 0; i < 120 * 4 && s.state.sneeze > 0; i++) s.tick(); assert.equal(s.state.sneeze, 0); for (let i = 0; i < 360; i++) s.tick(); assert.equal(s.state.up, false, 'a blind stomp'); s.setHeld(false); s.tick(); s.setHeld(true); for (let i = 0; i < 90; i++) s.tick(); assert.ok(s.state.up, 'the foot is his again');
});
test('a button that stays down always lifts the foot within half a second of being free to', () => {
  const s = createSim(buildMap(7)); s.start(); for (let i = 0; i < 60; i++) s.tick(); s.setHeld(true); for (let i = 0; i < 100; i++) s.tick(); s.setHeld(false); while (s.state.landIn > 0.1 || !s.state.falling) s.tick(); s.setHeld(true);      // pressed just before the landing, and never let go again
  while (s.state.up) s.tick(); let t = 0; while (!s.state.up && t < 200) { s.tick(); t++; } assert.ok(t < 90, t / 120 + ' s without an answer');
  const q = createSim(buildMap(7)); q.setHeld(true); q.start(); let n = 0; while (!q.state.up && n < 200) { q.tick(); n++; } assert.ok(n < 90, 'held through the title');
});
test('the first print is white by itself, the second lies beside a quiet place so that a slide turns it white, and later nights give nothing away', () => {
  const lift = s => { s.setHeld(false); for (let i = 0; i < 100; i++) s.tick(); s.setHeld(true); for (let i = 0; i < 130; i++) s.tick(); }, quietNear = s => { const a = { ...s.aim }, d = s.map.districts[s.state.district].id; for (let r = 5; r <= 17; r += 2) for (let k = 0; k < 16; k++) { const p = s.nearest(a.x + Math.cos(k / 2.546) * r, a.z + Math.sin(k / 2.546) * r); if (s.quietAt(p.x, p.z, s.state.drop.yaw, s.state.active, d, 0.9, 0)) return p; } return null; };
  const s = createSim(buildMap(7)); s.start(); lift(s); assert.ok(s.state.quiet, 'the first print'); s.setHeld(false); while (s.state.up) s.tick(); lift(s); assert.equal(s.state.quiet, false, 'the second print needs a slide'); const p = quietNear(s); assert.ok(p, 'nothing quiet beside the second print'); s.aimTo(p.x, p.z); for (let i = 0; i < 90; i++) s.tick(); assert.ok(s.state.quiet, 'and the slide turns it white');
  for (const night of [2, 3, 4]) { const q = createSim(buildMap(7, { night })); q.start(); let free = 0; for (let k = 0; k < 5; k++) { lift(q); if (q.state.quiet) free++; const p = q.state.quiet ? null : quietNear(q); if (p) { q.aimTo(p.x, p.z); for (let i = 0; i < 90; i++) q.tick(); } q.setHeld(false); while (q.state.up) q.tick(); } assert.ok(free <= 2, `night ${night}: ${free} of the first five prints were free`); }
});
test('whatever tall thing he treads on, bells or no bells, the print says so, the town wakes, and the price is the one it promised', () => {
  let n = 0; for (const night of [1, 2, 3]) { const m = buildMap(7, { night }), T = m.buildings.filter(b => ['clock', 'church', 'tower', 'factory'].includes(b.kind) && Math.abs(b.x) < 44 && b.z > 40 && b.z < m.length - 130); assert.ok(T.some(b => b.kind === 'clock'), 'no clock tower in reach');
    for (const b of T) for (const wait of [0, 9, 14, 20]) { const s = createSim(m); s.start(); s.teleport(m.districts.findLastIndex(d => b.z >= d.z0)); const S = s.state, side = S.active === 0 ? 1 : -1, st = S.feet[1 - S.active]; st.x = Math.max(-44, Math.min(44, b.x - side * 13)); st.z = b.z - 34; for (let i = 0; i < wait * 120; i++) s.tick(); s.setHeld(true); for (let i = 0; i < 60; i++) s.tick(); s.aimTo(b.x, b.z); for (let i = 0; i < 90; i++) s.tick(); if (!S.hits.some(h => h.type === 'building' && h.id === b.id)) continue;
      assert.equal(S.quiet, false, `${b.kind} was white`); if (b.kind !== 'factory') assert.ok(S.wakes >= 15, `${b.kind} promised only ${S.wakes}`); assert.ok(S.cost > 0); s.setHeld(false); s.drain(); let told = S.wakes, cost = S.cost, noise = S.noise; while (S.up) { told = S.wakes; cost = S.cost; noise = S.noise; s.tick(); } const l = s.drain(), e = l.find(q => q.type === 'land'); if (!e.hits.some(h => h.type === 'building' && h.id === b.id)) continue; n++;
      assert.ok(Math.abs(e.woke - told) <= 6, `${b.kind} promised ${told}, woke ${e.woke}`); assert.ok(Math.abs(S.noise - noise - cost) < 12 || S.phase === 'caught', `${b.kind}: price ${cost.toFixed(0)}, paid ${(S.noise - noise).toFixed(0)}`); if (b.kind !== 'factory') assert.ok(l.some(q => q.type === 'boom')); } } assert.ok(n > 12, `${n} tall landings`);
});
const careful0 = careful();
test('a sneeze nobody holds wakes a good part of the hills and takes a big bite out of the Zs', () => {
  for (const night of [1, 2, 3]) { const s = createSim(buildMap(7, { night })); s.start(); s.teleport(3); const { log } = play(s, (q) => { if (q.state.sneeze > 0) q.setHeld(false); else careful0(q); }, 60), i = log.findIndex(e => e.type === 'sneeze'); assert.ok(i >= 0, 'never sneezed'); const w = log.slice(i).find(e => e.type === 'wake' && e.cause === 'sneeze'); assert.ok(w && w.people >= 15, `night ${night}: ${w?.people} awake`); }
});
test('no alarm goes off on a landing that woke nobody', () => {
  for (const seed of [1, 2, 3]) { const s = createSim(buildMap(7)), { log } = play((s.start(), s.teleport(2), s), careless(rng(seed)), 60); for (let i = 0; i < log.length; i++) if (log[i].type === 'alarm') { const land = log.slice(0, i + 1).reverse().find(e => e.type === 'land') || log[i + 1]; assert.ok(land.woke > 0 || log.slice(i, i + 4).some(e => e.type === 'wake')); } }
});
test('holding still is real: the ring closes, an orange print can turn white, and moving again opens it', () => {
  let turned = 0, promised = 0; const town = buildMap(7), s0 = createSim(town); s0.start(); s0.teleport(1); s0.setHeld(true); for (let i = 0; i < 110; i++) s0.tick(); const r = s0.state.reach; s0.aimTo(r.x + 9, r.z - 9); for (let i = 0; i < 20; i++) s0.tick(); const wide = s0.state.heard; for (let i = 0; i < 230; i++) s0.tick(); assert.ok(s0.state.heard < wide * 0.7, `${wide} to ${s0.state.heard}`); for (let i = 0; i < 70; i++) { s0.aimBy(i % 20 < 10 ? 0.4 : -0.4, 0); s0.tick(); } assert.ok(s0.state.heard > wide * 0.85, 'moving opens it again');
  for (let i = 0; i < 160; i++) { const s = createSim(town); s.start(); s.teleport(i % 4); s.setHeld(true); for (let k = 0; k < 60; k++) s.tick(); const q = s.state.reach; s.aimTo(q.x - 24 + (i * 7.3) % 48, q.z - 20 + (i * 11.7) % 40); for (let k = 0; k < 40; k++) s.tick(); if (!s.state.waitable) continue; promised++; for (let k = 0; k < 215; k++) s.tick(); if (s.state.quiet) turned++; if (promised > 20) break; } assert.ok(promised > 5 && turned >= promised * 0.9, `${turned} of ${promised} kept`);
});
test('a print that is not white always costs something, and a white one never does', () => {
  let cats = 0, loud = 0; for (const night of [1, 2]) { const m = buildMap(7, { night }); for (const c of m.cats) for (const foot of [0, 1]) { const s = createSim(m); s.start(); s.teleport(m.districts.findLastIndex(d => c.z >= d.z0)); const S = s.state; if (S.active !== foot) continue; const st = S.feet[1 - foot]; st.x = c.x - (foot ? -12 : 12); st.z = c.z - 34; s.setHeld(true); for (let k = 0; k < 60; k++) s.tick(); s.aimTo(S.cats.find(q => q.id === c.id).x, S.cats.find(q => q.id === c.id).z); for (let k = 0; k < 90; k++) s.tick(); if (!S.hits.some(h => h.type === 'cat')) continue; assert.equal(S.quiet, false); const n = S.noise; s.setHeld(false); while (S.up) s.tick(); const e = s.drain().find(q => q.type === 'land'); if (e.hits.some(h => h.type === 'cat')) { cats++; assert.ok(e.woke > 0 && S.noise > n, 'a trodden cat was free'); } } } assert.ok(cats > 0, 'no cat was trodden on');
});
test('building a night stays cheap, and the saved lists of gardens still fit their towns', () => {
  for (const night of [1, 2, 3, 4, 5, 9]) { const m = buildMap(7, { night }); assert.ok(m.work < 30000, `night ${night} looked at ${m.work} houses while clearing gardens`); if (night < 4) assert.ok(m.gardens.length > 250, `night ${night}: the map has changed, run node dev/gardens.mjs`); }
});
test('wherever real play ends up, on nights 1 to 3 and with either foot, a quiet place can be found', async () => {
  const { survey, FIND } = await import('../../dev/stances.mjs'); for (const night of [1, 2, 3]) { const a = survey(night, 2, 1), bad = a.filter(q => q.best < FIND), people = bad.filter(q => q.kind !== 'stamper'); assert.ok(a.length > 200 && a.some(q => q.foot === 0) && a.some(q => q.foot === 1)); assert.ok(people.length <= a.length * 0.01 && bad.length <= a.length * 0.03, `night ${night}: ${bad.length} of ${a.length}, ${bad.map(q => `${q.x},${q.z}`).join(' ')}`); }
});
test('after the first three steps the print rests beside a quiet place: press and let go without aiming usually wakes somebody, and is never praised', () => {
  for (const night of [1, 2, 3]) { const m = buildMap(7, { night }); let n = 0, free = 0, near = 0; for (const start of m.route) { const d = m.districts.findLastIndex(q => start.z >= q.z0); if (d < 1 || start.z > m.length - 130) continue; const s = createSim(m); s.start(); s.teleport(d); const S = s.state, st = S.feet[1 - S.active]; st.x = start.x; st.z = start.z; S.steps = 4 + n; s.setHeld(true); let g = 0; while (!S.up && g++ < 200) s.tick(); if (!S.up) continue;
      for (let i = 0; i < 100; i++) s.tick(); const L = m.districts[d].id; near += [0, 5, 8, 11, 14, 17, 20, 25].some(r => [...Array(12).keys()].some(k => { const p = s.nearest(s.aim.x + Math.cos(k / 1.91) * r, s.aim.z + Math.sin(k / 1.91) * r); return s.quietAt(p.x, p.z, S.drop.yaw, S.active, L, 0.9, 1); })) ? 1 : 0; if (!S.quiet) assert.ok(S.culprit, 'orange without a reason'); s.setHeld(false); g = 0; while (S.up && g++ < 900) s.tick(); const e = s.drain().find(q => q.type === 'land'); if (!e) continue; n++; if (e.unheard) free++; assert.equal(e.aimed, false); assert.equal(e.streak, 0); }
    assert.ok(n > 12, `${n}`); assert.ok(free <= n * 0.45, `night ${night}: ${free} of ${n} were free`); assert.ok(near >= n * 0.9, `night ${night}: a quiet place is near ${near} of ${n}`); }
});
test('treading on a dog is announced in orange, answered with one bark, and paid for once', () => {
  let n = 0; for (const night of [1, 2, 3]) { const m = buildMap(7, { night }); for (const g of m.dogs) { const s = createSim(m); s.start(); s.teleport(m.districts.findLastIndex(d => g.z >= d.z0)); const S = s.state, st = S.feet[1 - S.active]; st.x = g.x + (S.active ? 12 : -12); st.z = g.z - 40; s.setHeld(true); for (let k = 0; k < 60; k++) s.tick(); s.aimTo(g.x, g.z); for (let k = 0; k < 90; k++) s.tick(); if (!S.hits.some(h => h.type === 'dog')) continue; assert.equal(S.quiet, false); assert.equal(S.culprit.type, 'dog'); s.setHeld(false); s.drain(); while (S.up) s.tick(); const l = s.drain(), e = l.find(q => q.type === 'land'); if (!e?.hits.some(h => h.type === 'dog')) continue; n++; assert.ok(e.woke > 0); assert.equal(l.filter(q => q.type === 'dog' && q.level === 2).length, 1); } } assert.ok(n > 0, 'no dog was trodden on');
});
test('"wait" is never the advice while a dog beside him is working up to a bark', () => {
  let seen = 0; for (const night of [1, 2, 3]) { const m = buildMap(7, { night }); for (const g of m.dogs) for (let k = 0; k < 14; k++) { const s = createSim(m); s.start(); s.teleport(m.districts.findLastIndex(d => g.z >= d.z0)); const S = s.state, st = S.feet[1 - S.active]; st.x = g.x + (S.active ? 9 : -9); st.z = g.z - 6; for (let i = 0; i < 180; i++) s.tick(); s.setHeld(true); for (let i = 0; i < 60; i++) s.tick(); const q = S.reach; s.aimTo(q.x + Math.cos(k * 2.4) * k * 2, q.z + Math.sin(k * 2.4) * k * 2); for (let i = 0; i < 120; i++) { s.tick(); if (S.waitable && !S.falling) assert.ok(!S.dogs.some(d => d.closeBy && d.barks < 3 && d.alert > 0.2), `night ${night}, ${g.id}`); } if (S.dogs.some(d => d.closeBy)) seen++; } } assert.ok(seen > 5, 'no dog came near');
});
