// Does the landing print tell the truth? state.heard / state.stir / state.wakes promise what happens if you let go and
// do nothing more; state.quiet means nobody wakes. This records the promise at several moments, then what happened.
//   node tools/bots/truth.mjs sim [episodes]         thousands of seeded landings in plain Node
//   node tools/bots/truth.mjs replay <seed> <district> <step>
// Results: .tmp/truth/sim.json
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { buildMap } from '../../src/map/map.js';
import { createSim, STEP } from '../../src/core/sim.js';
import { rng } from '../../src/map/geom.js';
import { clampReach } from '../../src/core/foot.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(ROOT, '.tmp', 'truth');
export const promise = s => ({ heard: s.heard, quiet: s.quiet, stir: [...s.stir], wakes: s.wakes, mask: s.mask, slip: s.slipping, drop: { x: s.drop.x, z: s.drop.z }, hits: s.hits.map(h => h.type + ':' + h.id).sort(), y: s.feet[s.active].y });

// Why could a promise made at `p` honestly differ from what happened? Only things that changed after it was made.
export function reasons(p, out) {
  const why = [], moving = h => h.filter(x => /^(tram|cat):/.test(x)).join();
  if (moving(p.hits) !== moving(out.hits)) why.push('tram or cat moved in or out');
  if (Math.abs(p.mask - out.mask) > 1e-4) why.push('clock struck or stopped');
  if (p.slip !== out.slip) why.push('balance went');
  const slid = Math.hypot(p.drop.x - out.at.x, p.drop.z - out.at.z);
  if (slid > 0.3) why.push('print moved ' + (slid > 5 ? 'more than 5' : slid > 1.5 ? '1.5 to 5' : '0.3 to 1.5'));
  return why;
}
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));

// One verdict per sampled promise.
export function judge(p, o) {
  // A wire the foot twangs on the way down wakes people too. It counts for promises made before it sounded.
  const late = (o.twangs || []).filter(t => t.i >= p.i), extra = late.reduce((n, t) => n + t.people, 0), out = { ...o, woke: o.landWoke + extra, ids: [...o.landIds, ...late.flatMap(t => t.ids)] };
  const why = reasons(p, out), far = out.woke ? out.far : 0, miss = out.far !== null && !p.quiet ? Math.abs(out.far - p.heard) : null;
  const fault = extra ? 'a wire twanged on the way down' : miss !== null && miss <= 0.2 ? 'ring right to 0.2, a house on its edge' : miss !== null ? 'ring smaller or bigger than promised' : 'other';
  return { woke: out.woke, fault, extra, when: p.when, quietLie: p.quiet && out.woke > 0, noiseEmpty: !p.quiet && p.wakes > 0 && out.woke === 0, rangNobody: !p.quiet && p.wakes === 0, off: out.woke - p.wakes, houses: sameSet(p.stir, out.ids),
    radiusOff: !p.quiet && out.far !== null ? out.far - p.heard : null, far, why };
}

// ---- tallies
export function tally(landings) {
  const T = { landings: landings.length, samples: 0, quiet: 0, quietLies: 0, quietLiesUnexplained: 0, promisedPeople: 0, noiseEmpty: 0, noiseEmptyUnexplained: 0, exact: 0, offBy1to3: 0, offBy4plus: 0, offUnexplained: 0, housesSame: 0, reasons: {}, faults: {}, quietLieCauses: {}, byWhen: {}, worst: [], voidedByRepress: 0 };
  for (const l of landings) {
    T.voidedByRepress += l.voided || 0;
    for (const p of l.samples) {
      const v = judge(p, l.out), w = (T.byWhen[v.when] ||= { n: 0, quiet: 0, quietLies: 0, noisePromised: 0, noiseEmpty: 0, exact: 0, within3: 0, worstOff: 0, wrongCount: 0, unexplained: 0 }); T.samples++; w.n++;
      if (p.quiet) w.quiet++; else if (p.wakes > 0) w.noisePromised++; if (!v.off) w.exact++; if (Math.abs(v.off) <= 3) w.within3++; if (v.noiseEmpty) w.noiseEmpty++; w.worstOff = Math.max(w.worstOff, Math.abs(v.off));
      if (p.quiet) T.quiet++; else if (p.wakes > 0) T.promisedPeople++;
      if (v.houses) T.housesSame++;
      const wrong = v.off !== 0 || v.quietLie;
      if (v.quietLie) { const k = v.why.length ? v.why.join(' + ') : v.fault; T.quietLieCauses[k] = (T.quietLieCauses[k] || 0) + 1; }
      if (wrong && !v.why.length) T.faults[v.fault] = (T.faults[v.fault] || 0) + 1;
      if (!v.off) T.exact++; else if (Math.abs(v.off) <= 3) T.offBy1to3++; else T.offBy4plus++;
      if (v.quietLie) { T.quietLies++; w.quietLies++; if (!v.why.length) T.quietLiesUnexplained++; }
      if (v.noiseEmpty) { T.noiseEmpty++; if (!v.why.length) T.noiseEmptyUnexplained++; }
      if (wrong) { w.wrongCount++; for (const r of v.why.length ? v.why : ['none found']) T.reasons[r] = (T.reasons[r] || 0) + 1; if (!v.why.length) { T.offUnexplained++; w.unexplained++; } T.worst.push({ ...l.id, when: v.when, promised: p.wakes, quiet: p.quiet, woke: v.woke, fault: v.why.length ? undefined : v.fault, why: v.why, speed: +(l.out.speed || 0).toFixed(1), slip: l.out.slip, hits: l.out.hits }); }
    }
  }
  T.worst.sort((a, b) => (b.quiet && b.woke > 0) - (a.quiet && a.woke > 0) || !b.why.length - !a.why.length || Math.abs(b.woke - b.promised) - Math.abs(a.woke - a.promised));
  return T;
}

// ---- the plain-Node run. One episode: a district, a fresh night, up to 12 footsteps of one seeded player.
const NIGHT = +(process.env.NIGHT || 1), map = buildMap(7, { night: NIGHT });
export function episode(seed, district, { only = null, trace = false } = {}) {
  const sim = createSim(map, { seed }), s = sim.state, R = rng(seed * 31 + district), out = [], wires = [];
  sim.start(); sim.teleport(district); sim.drain();
  let step = 0;
  const events = () => sim.drain();
  const tick = (bag) => { sim.tick(); for (const e of events()) bag.push(e); };
  for (let guard = 0; step < 12 && guard < 200 && s.phase !== 'home'; guard++) {
    const bag = [];
    if (s.phase !== 'play') { sim.setHeld(false); tick(bag); guard--; continue; }
    if (s.sneeze > 0) { sim.setHeld(true); tick(bag); guard--; continue; }
    sim.setHeld(false); for (let i = 0; i < 60; i++) tick(bag);
    if (s.sneeze > 0 || s.phase !== 'play') continue;
    // How this footstep will be played: where to, how long to hover, and whether to catch it on the way down.
    const st = s.feet[1 - s.active], f = s.feet[s.active], style = R(), buildings = map.buildings;
    let goal;
    if (style < 0.45) { const pads = map.pads.filter(p => p.z > st.z + 10 && p.z < st.z + 60); goal = pads.length ? pads[Math.floor(R() * pads.length)] : { x: 0, z: st.z + 34 }; }
    else if (style < 0.6) { const near = buildings.filter(b => b.z > st.z + 8 && b.z < st.z + 60 && Math.abs(b.x - st.x) < 45); goal = near.length ? near[Math.floor(R() * near.length)] : { x: 0, z: st.z + 34 }; }
    else goal = { x: st.x + R.range(-35, 35), z: st.z + R.range(12, 58) };
    goal = clampReach(st, s.active, goal.x + R.range(-4, 4), goal.z + R.range(-4, 4), {});
    const hold = R() < 0.75 ? R.range(0.5, 2.2) : R.range(2.2, 8.2), catches = R() < 0.25 ? 1 : 0, catchAt = R.range(0.15, 0.85);
    sim.setHeld(true); tick(bag);
    if (!s.up) { sim.setHeld(false); tick(bag); continue; }
    let samples = [], voided = 0, t = 0;
    while (s.up && t < hold && s.phase === 'play') { sim.aimTo(goal.x, goal.z); tick(bag); t += STEP; }
    const snap = when => ({ when, i: bag.length, ...promise(s) });
    if (s.up) samples.push(snap('held, at release'));
    sim.setHeld(false); let k = 0, again = catches, total = null, startY = f.y;
    while (s.up && s.phase === 'play' && k < 2000) {
      tick(bag); k++; if (!s.up) break;
      if (k === 1) { samples.push(snap('just let go')); total = Math.max(0.05, s.landIn); }
      if (again && s.falling && f.y < startY * catchAt) { voided += samples.length; samples = []; again = 0; sim.setHeld(true); for (let i = 0; i < 50 && s.up; i++) { sim.aimTo(goal.x, goal.z); tick(bag); } if (!s.up) break; samples.push(snap('held, at release')); sim.setHeld(false); k = 0; startY = f.y; continue; }
      for (const [name, frac] of [['quarter way', 0.25], ['half way', 0.5], ['three quarters', 0.75]]) if (total && k === Math.round(total * frac / STEP)) samples.push(snap(name));
      if (total && s.landIn < 0.06 && !samples.some(p => p.when === 'last moment')) samples.push(snap('last moment'));
    }
    const land = bag.find(e => e.type === 'land');
    if (!land) continue;                                  // a twitch: the foot settled back, nothing was promised or done
    step++;
    const at = bag.indexOf(land), wake = bag.slice(at).find(e => e.type === 'wake' && e.cause === 'step'), twang = bag.slice(0, at).filter(e => e.type === 'wake' && e.people > 0);
    const extra = twang.reduce((n, e) => n + e.people, 0), result = { woke: land.woke + extra, landWoke: land.woke, landIds: wake ? wake.ids : [], twangs: twang.map(e => ({ i: bag.indexOf(e), people: e.people, ids: e.ids || [] })), far: wake ? wake.far : null, twang: extra, at: { x: land.x, z: land.z }, speed: land.speed, slip: land.stumble, surface: land.surface,
      hits: land.hits.map(h => h.type + ':' + h.id).sort(), mask: s.mask };
    const rec = { id: { seed, district, step }, out: result, samples, voided };
    if (only === null || only === step) { out.push(rec); if (trace) console.log(JSON.stringify(rec, null, 1)); }
    if (only === step) break;
  }
  return out;
}

// ---- whole nights: careful play against the two lazy ways. Same rules, plain Node.
export async function lazy(nights) {
  const { careful, noSteer, play } = await import('../tests/players.mjs');
  const clicks = () => { let t = 0; return sim => { t += STEP * 4; sim.setHeld(sim.state.sneeze > 0 || t % 0.24 < 0.12); }; };
  const out = {};
  for (const [name, make] of [['careful', () => careful()], ['hold and release, no aiming', () => noSteer(1)], ['rapid clicks', clicks]]) {
    const rows = [];
    for (let seed = 1; seed <= nights; seed++) { const sim = createSim(map, { seed }); sim.start(); play(sim, make(), 420); const s = sim.state; rows.push({ woken: s.woken, caught: s.caughts, steps: s.steps, home: s.phase === 'home' }); }
    const mean = k => +(rows.reduce((a, r) => a + r[k], 0) / rows.length).toFixed(1);
    out[name] = { nights, woken: mean('woken'), caught: mean('caught'), steps: mean('steps'), home: rows.filter(r => r.home).length };
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, a, b, c] = process.argv.slice(2);
  if (cmd === 'replay') { episode(+a, +b, { only: +c, trace: true }); process.exit(0); }
  if (cmd === 'lazy') { const r = await lazy(+(a || 20)); fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'lazy.json'), JSON.stringify(r, null, 1)); console.table(r); process.exit(0); }
  if (cmd !== 'sim') { console.log('truth.mjs sim [episodes per district] | replay <seed> <district> <step>'); process.exit(1); }
  const N = +(a || 40), all = [], per = {};
  for (let d = 0; d < map.districts.length; d++) for (let seed = 1; seed <= N; seed++) { const got = episode(seed, d); all.push(...got); per[map.districts[d].id] = (per[map.districts[d].id] || 0) + got.length; }
  const T = tally(all); T.quietLieLandings = all.filter(l => l.samples.some(p => judge(p, l.out).quietLie)).length; T.perDistrict = per; T.twangLandings = all.filter(l => l.out.twang).length;
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, `sim-night${NIGHT}.json`), JSON.stringify({ ...T, worst: T.worst.slice(0, 40) }, null, 1));
  console.log(JSON.stringify({ ...T, worst: T.worst.slice(0, 8) }, null, 1));
}
