// createSim(map, opts): the whole game as pure rules. No drawing, no clock of its own, same input gives same night.
import { clamp, lerp, smooth, rng, inPoly, rectsOverlap, pathLength, alongPath, TAU } from '../map/geom.js';
import { FOOT, sideOf, reachFrom, clampReach } from './foot.js';

export const STEP = 1 / 120;
export const TUNE = {
  hover: 22, minLift: 8, riseSpeed: 34, liftK: 9, catchK: 19,
  fallA: 9, fallJ: 38,                     // slow at first, then faster: about 1.3 s from hover
  follow: 7.5, swing: 4.4, swingT: 0.75,   // how lazily the foot follows the finger. It starts heavy and frees up as the leg swings
  silentV: 19, spanV: 88,                  // touchdown speed: below silentV is silent
  magnet: 2.5,
  wobbleFrom: 3.0, wobbleTo: 7.5, sway: 7,
  quietDelay: 0.7, quiet: 2.3, silentTreat: 5, softTreat: 11,
  hard: 24, soft: 0.35,
  caughtTime: 2.5, caughtKeep: 0.5, caughtMin: 15, caughtMax: 30,     // being caught costs this many woken people
  edge: { oldtown: 0.85, canals: 2, tramtown: 3.8, hills: 3.4, home: 2.6 },     // the city sleeps more lightly as the night goes on (meter only, and mostly for real mistakes)
  help: [{ fall: 1, magnet: 1, pull: 0, noise: 1 }, { fall: 0.72, magnet: 1.45, pull: 5, noise: 0.8 }, { fall: 0.55, magnet: 1.8, pull: 9, noise: 0.65 }],   // quiet kindness after two and three catches in one district
  hitStop: 0.055, hitStopLoud: 0.09,
  assist: { oldtown: 9, canals: 5, tramtown: 4, hills: 4, home: 12 },
};
const SOFT = new Set(['park', 'grass', 'hay', 'mattress', 'field']);
const POOF = new Set(['hay', 'mattress']);
const POSES = ['statue', 'lighthouse', 'tree', 'mountain'];
const WEIGHT = { building: 1, bridge: 0.8, boat: 0.7, tram: 1, cat: 1, wire: 0.6 };

export function createSim(map, opts = {}) {
  const T = { ...TUNE, ...(opts.tune || {}) }, seed = opts.seed ?? map.seed ?? 1;
  let rand = rng(seed + 99), events = [], acc = 0, freeze = 0;
  const cellSize = 24, buckets = new Map(), key = (i, j) => i * 4096 + j;
  for (const b of map.buildings) { const k = key(Math.floor((b.x + 600) / cellSize), Math.floor((b.z + 600) / cellSize)); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(b); }
  function near(x, z, r, fn) { const i0 = Math.floor((x - r + 600) / cellSize), i1 = Math.floor((x + r + 600) / cellSize), j0 = Math.floor((z - r + 600) / cellSize), j1 = Math.floor((z + r + 600) / cellSize); for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const l = buckets.get(key(i, j)); if (l) for (const b of l) fn(b); } }

  const door = map.pads.find(p => p.type === 'step');                // nobody walks past their own front door
  const railOf = map.trams.map(t => ({ path: t.path, L: pathLength(t.path) }));
  const people = map.people ?? map.buildings.reduce((n, b) => n + b.people, 0);
  const foot0 = () => ({ x: 0, y: 0, z: 0, yaw: 0, vx: 0, vy: 0, vz: 0, planted: true, surface: 'square', wet: 0 });
  const state = {
    t: 0, phase: 'title', phaseT: 0, district: 0, feet: [foot0(), foot0()], active: 1, held: false, up: false,
    drop: { x: 0, z: 0, yaw: 0 }, clear: 1, hits: [], reach: { x: 0, z: 0, rx: 0, rz: 0 }, wobble: 0,
    noise: 0, woken: 0, asleep: people, steps: 0, silent: 0, mask: 0, sneeze: 0, trams: [], cats: [], dogs: [], progress: 0,
    // extras beyond the contract, safe to ignore
    airT: 0, landIn: 0, falling: false, slipping: false, pinch: false, caughts: 0, hitStop: 0, pose: null, people, clockIn: 0, creak: 0, assist: 0,
    // what the note on the kitchen table wants to know. seconds counts play only.
    stats: { seconds: 0, steps: 0, silent: 0, streak: 0, bestStreak: 0, cats: 0, dogs: 0, houses: 0, trams: 0, caught: 0, sneezed: false, loudest: 0 },
  };
  // private
  let aim = { x: 0, z: 0 }, wantHeld = false, needRelease = false, liftT = 0, fallT = 0, mag = { x: 0, z: 0 }, magWant = { x: 0, z: 0 }, tickN = 0, sinceNoise = 9, clockT = 0, sneezeMode = 'none', sneezeT = 0, wokeSet = new Set(), base = 0, twanged = new Set(), settled = true, trams = [], cats = [], dogs = [], homeFrom = null, catches = 0, H = T.help[0];
  const setHelp = () => { state.assist = catches >= 3 ? 2 : catches >= 2 ? 1 : 0; H = T.help[state.assist]; };
  const emit = (type, o = {}) => { events.push({ type, ...o }); };

  function resetActors() {
    trams = map.trams.map((t, i) => ({ id: t.id, i, s: t.phase * railOf[i].L, v: t.speed, wait: 0, braking: false, x: 0, z: 0, yaw: 0 }));
    cats = map.cats.map(c => ({ id: c.id, x: c.x, z: c.z, hx: c.x, hz: c.z, mode: 'sit', yaw: 0, t: 0, seen: 0, dir: 1 }));
    dogs = map.dogs.map(d => ({ id: d.id, x: d.x, z: d.z, alert: 0, lvl: 0 }));
    state.trams = trams; state.cats = cats; state.dogs = dogs; placeTrams();
  }
  function placeTrams() { for (const t of trams) { const p = alongPath(railOf[t.i].path, t.s); t.x = p.x; t.z = p.z; t.yaw = p.yaw; } }
  const district = () => map.districts[state.district];

  function load(d) {
    const D = map.districts[d]; if (d !== state.district) catches = 0; state.district = d; setHelp();
    for (let f = 0; f < 2; f++) Object.assign(state.feet[f], foot0(), { x: D.checkpoint[f].x, z: D.checkpoint[f].z, surface: surfaceAt(D.checkpoint[f].x, D.checkpoint[f].z) });
    state.active = state.feet[0].z < state.feet[1].z ? 0 : 1;
    Object.assign(state, { up: false, held: false, falling: false, slipping: false, wobble: 0, airT: 0, noise: 0, mask: 0, sneeze: 0, pinch: false, hits: [], clear: 1, pose: null, creak: 0 });
    sneezeMode = D.z0 > map.sneezeZ ? 'done' : 'none'; sneezeT = 0; clockT = 0; sinceNoise = 9; settled = true; needRelease = wantHeld; freeze = 0;
    resetActors(); idlePreview();
  }
  function teleport(d) { d = clamp(d | 0, 0, map.districts.length - 1); state.phase = 'play'; state.phaseT = 0; load(d); }
  function toTitle() { state.phase = 'title'; state.phaseT = 0; state.woken = base = 0; state.steps = state.silent = state.caughts = 0; catches = 0; Object.assign(state.stats, { seconds: 0, steps: 0, silent: 0, streak: 0, bestStreak: 0, cats: 0, dogs: 0, houses: 0, trams: 0, caught: 0, sneezed: false, loudest: 0 }); wokeSet = new Set(); state.asleep = people; rand = rng(seed + 99); load(0); }
  function start() { if (state.phase === 'title') { state.phase = 'play'; state.phaseT = 0; needRelease = wantHeld; } }
  function restart() { toTitle(); start(); }

  function surfaceAt(x, z) {
    let wet = false; for (const p of map.pads) { if (Math.abs(p.x - x) > 48 || Math.abs(p.z - z) > 48 || !inPoly(p.poly, x, z)) continue; if (p.type === 'water') wet = true; else return p.type; }
    if (wet) return 'water'; for (const w of map.water) if (inPoly(w.poly, x, z)) return 'water'; return 'street';
  }
  const yawFor = (foot, x) => clamp((x - state.feet[1 - foot].x) * 0.006, -0.22, 0.22);

  // ---- what is under a footprint at (x,z)
  function hitsAt(x, z, yaw, eta, out) {
    out.length = 0; const hw = FOOT.hitHalfW, hl = FOOT.hitHalfL; let w = 0;
    near(x, z, 34, b => { if (rectsOverlap(x, z, hw, hl, yaw, b.x, b.z, b.w / 2, b.d / 2, b.yaw)) { out.push({ type: 'building', id: b.id }); w += WEIGHT.building; } });
    for (const b of map.bridges) if (Math.abs(b.z - z) < 40 && rectsOverlap(x, z, hw, hl, yaw, b.x, b.z, b.w / 2, b.len / 2, b.yaw)) { out.push({ type: 'bridge', id: b.id }); w += WEIGHT.bridge; }
    for (const b of map.boats) if (Math.abs(b.z - z) < 40 && rectsOverlap(x, z, hw, hl, yaw, b.x, b.z, b.w / 2, b.len / 2, b.yaw)) { out.push({ type: 'boat', id: b.id }); w += WEIGHT.boat; }
    for (const c of cats) if (c.mode !== 'bolt' && inFoot(x, z, yaw, c.x, c.z, 1.1)) { out.push({ type: 'cat', id: c.id }); w += WEIGHT.cat; }
    for (const q of map.wires) if (crossesWire(x, z, yaw, q)) { out.push({ type: 'wire', id: q.id }); w += WEIGHT.wire; }
    if (eta >= 0) for (const t of trams) {
      if (Math.abs(t.z - z) > 30) continue; const p = alongPath(railOf[t.i].path, (t.s + t.v * eta) % railOf[t.i].L);
      if (rectsOverlap(x, z, hw + 1.5, hl, yaw, p.x + Math.sin(p.yaw) * 3, p.z + Math.cos(p.yaw) * 3, 1.4, map.trams[t.i].len / 2 + 3.5, p.yaw)) { out.push({ type: 'tram', id: t.id }); w += WEIGHT.tram; }
    }
    return w;
  }
  function inFoot(x, z, yaw, px, pz, m) { const dx = px - x, dz = pz - z, s = Math.sin(yaw), c = Math.cos(yaw); return Math.abs(dx * c - dz * s) < FOOT.hitHalfW + m && Math.abs(dx * s + dz * c) < FOOT.hitHalfL + m; }
  function crossesWire(x, z, yaw, q) { const mx = (q.ax + q.bx) / 2, mz = (q.az + q.bz) / 2; if (Math.abs(mz - z) > 26) return false; const l = Math.hypot(q.bx - q.ax, q.bz - q.az); return rectsOverlap(x, z, FOOT.hitHalfW, FOOT.hitHalfL, yaw, mx, mz, 0.1, l / 2, Math.atan2(q.bx - q.ax, q.bz - q.az)); }

  // ---- where the foot comes down
  function fallTime(y, vy, ft) { let t = 0; const h = 1 / 60; y = Math.max(y, 1); while (y > 0 && t < 3) { if (vy > 0) vy *= Math.exp(-14 * h); vy -= (T.fallA + T.fallJ * ft) * H.fall * h; ft += h; y += vy * h; t += h; } return t; }
  function swayAt(w, out) { const r = w * w * T.sway, a = state.airT * 2.3; out.x = Math.sin(a) * r; out.z = Math.cos(a * 0.8) * r * 0.8; return out; }
  const sw = { x: 0, z: 0 }, scratch = [], best = [];
  function predict() {
    const f = state.feet[state.active], held = state.held && !state.slipping, eta = fallTime(held ? Math.max(f.y, T.minLift) : f.y, held ? Math.min(0, f.vy) : f.vy, held ? 0 : fallT);
    state.landIn = eta; swayAt(state.wobble, sw);
    const w = T.follow, e = Math.exp(-w * eta), tx = aim.x + sw.x, tz = aim.z + sw.z, pre = state.falling ? mag : { x: 0, z: 0 };
    const dx = f.x - tx - pre.x, dz = f.z - tz - pre.z; let x = tx + (dx + (f.vx + w * dx) * eta) * e, z = tz + (dz + (f.vz + w * dz) * eta) * e;
    const yaw = yawFor(state.active, x);
    if (tickN % 4 === 0) {                                  // gentle magnet: look around for a kinder spot
      let bw = hitsAt(x, z, yaw, eta, best), bx = 0, bz = 0;
      if (bw > 0) for (const r of [0.5, 1]) for (let k = 0; k < 8; k++) { const ox = Math.cos(k * TAU / 8) * r * T.magnet * H.magnet, oz = Math.sin(k * TAU / 8) * r * T.magnet * H.magnet; const ww = hitsAt(x + ox, z + oz, yaw, eta, scratch) + r * 0.1; if (ww < bw - 0.05) { bw = ww; bx = ox; bz = oz; } }
      magWant.x = bx; magWant.z = bz;
    }
    const k = 1 - Math.exp(-9 * STEP); mag.x += (magWant.x - mag.x) * k; mag.z += (magWant.z - mag.z) * k;
    state.drop.x = x + mag.x; state.drop.z = z + mag.z; state.drop.yaw = yaw;
    if (tickN % 4 === 0) { const hits = []; const ww = hitsAt(state.drop.x, state.drop.z, yaw, eta, hits); state.hits = hits; state.clear = clamp(1 - ww / 2.5, 0, 1); }
  }
  function idlePreview() { const r = reachFrom(state.feet[1 - state.active], state.active), f = state.feet[state.active]; Object.assign(state.reach, r); Object.assign(state.drop, { x: f.x, z: f.z, yaw: f.yaw }); state.hits = []; state.clear = 1; state.landIn = 0; }

  // The spot the foot swings to when nobody steers. Generous at first, then only a nudge toward the nearest pad.
  function defaultSpot() {
    const f = state.active, st = state.feet[1 - f], side = sideOf(f), ideal = { x: clamp(st.x + side * 24, -34, 34), z: st.z + 34 }, c = { x: 0, z: 0 };
    ideal.x = lerp(ideal.x, side * 12, 0.5); let bestD = 1e9, bx = ideal.x, bz = ideal.z;
    for (const p of map.pads) { if (p.z < st.z + 10 || p.z > st.z + 62) continue; clampReach(st, f, p.x, p.z, c); const off = Math.hypot(c.x - p.x, c.z - p.z); if (off > 3) continue; const d = Math.hypot(c.x - ideal.x, c.z - ideal.z) + off * 2 + (p.main ? 0 : 10); if (d < bestD) { bestD = d; bx = c.x; bz = c.z; } }
    const pull = state.district === 0 && state.steps < 3 ? 99 : T.assist[district().id] + H.pull, dx = bx - ideal.x, dz = bz - ideal.z, l = Math.hypot(dx, dz), k = l > pull ? pull / l : 1;
    const o = clampReach(st, f, ideal.x + dx * k, ideal.z + dz * k, { x: 0, z: 0 }); if (door && o.z > door.z - 14) { o.z = Math.min(o.z, door.z); o.x = clamp(o.x, door.x - 21, door.x + 21); } return o;
  }

  // ---- noise and waking
  // A noise wakes the nearest sleepers first: a let-go stirs a couple of people, one squashed house wakes its street.
  function wake(x, z, add) {
    if (add < 1.5) return; const reach = 14 + add * 1.6, list = []; let want = add < 8 ? add * 0.32 : 2.5 + (add - 8) * 0.42, n = 0, far = 10;
    near(x, z, reach + 8, b => { if (!wokeSet.has(b.id) && b.people) { const d = Math.hypot(b.x - x, b.z - z) - (b.w + b.d) / 4; if (d < reach) list.push([d, b]); } });
    list.sort((p, q) => p[0] - q[0] || p[1].id - q[1].id);
    for (const [d, b] of list) { if (want < 0.5) break; wokeSet.add(b.id); const k = Math.min(b.people, Math.max(1, Math.round(want))); n += k; want -= k; far = Math.max(far, d + 4); }
    state.woken += n; state.asleep = Math.max(0, people - state.woken); settled = false;
    emit('wake', { x, z, radius: clamp(Math.max(far, 6 + add), 10, reach), power: clamp(add / 45, 0.05, 1), people: n });
  }
  function makeNoise(add, x, z) { add *= (1 - state.mask) * H.noise; if (add <= 0.05) return 0; state.noise = Math.min(100, state.noise + add * lerp(1, T.edge[district().id], clamp(add / 18, 0.3, 1))); sinceNoise = 0; wake(x, z, add); return add; }

  function lift() {
    const f = state.feet[state.active]; f.planted = false; state.up = true; state.falling = false; state.slipping = false; state.airT = 0; liftT = 0; fallT = 0; f.vx = f.vz = 0; f.vy = 7; mag.x = mag.z = magWant.x = magWant.z = 0; twanged.clear();
    aim = defaultSpot(); Object.assign(state.reach, reachFrom(state.feet[1 - state.active], state.active)); emit('lift', { foot: state.active, x: f.x, z: f.z });
  }

  function land() {
    const i = state.active, f = state.feet[i], v = -f.vy; f.y = 0; f.vy = f.vx = f.vz = 0; f.planted = true; f.yaw = state.drop.yaw; f.surface = surfaceAt(f.x, f.z);
    const hits = []; hitsAt(f.x, f.z, f.yaw, 0, hits); const surface = f.surface, soft = SOFT.has(surface);
    let loud = clamp((v - T.silentV) / T.spanV, 0, 1) * (state.slipping ? 1.35 : 1), n = loud * T.hard * (soft ? T.soft : surface === 'water' ? 0.6 : surface === 'step' ? 1.9 : surface === 'sand' ? 1.25 : 1);
    const force = 0.5 + 0.5 * clamp((v - 8) / 36, 0, 1); let thump = 0, blds = 0;
    for (const h of hits) {
      if (h.type === 'building') { blds++; state.stats.houses++; emit('squash', { id: h.id, x: map.buildings[h.id].x, z: map.buildings[h.id].z, force }); }
      else if (h.type === 'bridge') { thump += 9 * force; emit('squash', { id: h.id, kind: 'bridge', x: f.x, z: f.z, force }); }
      else if (h.type === 'boat') { thump += 7 * force; emit('squash', { id: h.id, kind: 'boat', x: f.x, z: f.z, force }); }
      else if (h.type === 'cat') { const c = cats.find(q => q.id === h.id); c.mode = 'bolt'; c.t = 0; c.dir = Math.sign(c.x - f.x) || 1; thump += 26; state.stats.cats++; emit('cat', { id: c.id, x: c.x, z: c.z }); }
      else if (h.type === 'tram') { const t = trams.find(q => q.id === h.id); thump += 7; state.stats.trams++; t.wait = 0.01; emit('tramBell', { id: t.id, x: t.x, z: t.z }); }
    }
    if (blds) { n += Math.min(46, 14 + blds * 5) * force; for (const h of hits) if (h.type === 'building' && !wokeSet.has(h.id)) { wokeSet.add(h.id); state.woken += Math.min(3, map.buildings[h.id].people); } }
    n += thump; loud = clamp(Math.max(loud, n / 48), 0, 1);
    const silent = n < 0.6;
    if (surface === 'water') { emit('splash', { x: f.x, z: f.z, loud }); f.wet = 2; }
    else if (f.wet > 0) { f.wet--; n += silent ? 0.8 : 3; emit('squelch', { foot: i, x: f.x, z: f.z }); }
    if (surface === 'carpark' && v > T.silentV + 7) { n += 10; emit('alarm', { x: f.x, z: f.z }); }
    if (POOF.has(surface) && !blds) { n *= 0.2; state.noise = Math.max(0, state.noise - T.softTreat); emit('poof', { x: f.x, z: f.z }); }
    if (surface === 'step') { state.creak = 1; emit('creak', { x: f.x, z: f.z, loud }); }
    if (silent) { state.silent++; state.noise = Math.max(0, state.noise - T.silentTreat); }
    const q = state.stats; if (silent) { q.silent++; q.streak++; q.bestStreak = Math.max(q.bestStreak, q.streak); } else q.streak = 0; q.steps++; q.loudest = Math.max(q.loudest, loud);
    state.steps++; state.up = false; state.falling = false; state.slipping = false; state.wobble = 0; state.airT = 0; needRelease = wantHeld;
    emit('land', { foot: i, x: f.x, z: f.z, yaw: f.yaw, surface, loud, silent, hits, speed: v });
    makeNoise(n, f.x, f.z); blockRails(f);
    state.active = 1 - i; state.held = false; freeze = silent ? 0 : lerp(T.hitStop, T.hitStopLoud, loud);
    const lead = Math.max(state.feet[0].z, state.feet[1].z); state.progress = clamp(lead / map.length, 0, 1);
    let d = state.district; while (d < map.districts.length - 1 && f.z >= map.districts[d + 1].z0 + 5) d++;
    if (d !== state.district && state.noise < 100) { state.district = d; base = state.woken; clockT = 0; catches = 0; setHelp(); state.noise *= 0.5; emit('checkpoint', { district: d, x: f.x, z: f.z }); }
    if (state.noise >= 100) return caught();
    if (surface === 'step' || (door && f.z > door.z - 12)) return arrive();
    if (sneezeMode === 'none' && f.z >= map.sneezeZ && district().id === 'hills') { sneezeMode = 'soon'; sneezeT = 0; }
    idlePreview();
  }
  // Trams already under or right beside the sock skid back out of the way.
  function blockRails(f) { for (const t of trams) { const r = railOf[t.i], s0 = footOnRail(r, f); if (!s0) continue; const half = map.trams[t.i].len / 2; if (t.s + half > s0[0] - 1 && t.s - half < s0[1] + 1) { t.s = t.s < (s0[0] + s0[1]) / 2 + 2 ? s0[0] - half - 1.5 : s0[1] + half + 1.5; t.v = 0; } } }
  function footOnRail(r, f) { let a = null, b = null, s = 0; for (let i = 1; i < r.path.length; i++) { const [ax, az] = r.path[i - 1], [bx, bz] = r.path[i], l = Math.hypot(bx - ax, bz - az); if (!(Math.min(az, bz) - 20 > f.z || Math.max(az, bz) + 20 < f.z || Math.min(ax, bx) - 12 > f.x || Math.max(ax, bx) + 12 < f.x)) for (let d = 0; d <= l; d += 1) { if (inFoot(f.x, f.z, f.yaw, ax + (bx - ax) * d / l, az + (bz - az) * d / l, 1.5)) { if (a === null) a = s + d; b = s + d; } } s += l; } return a === null ? null : [a, b]; }

  function caught() { state.phase = 'caught'; state.phaseT = 0; state.caughts++; state.stats.caught++; state.stats.streak = 0; catches++; state.pose = POSES[(state.caughts - 1) % POSES.length]; state.held = false; state.pinch = false; const f = state.feet[1 - state.active]; emit('wake', { x: f.x, z: f.z, radius: 900, power: 1, people: 0 }); emit('caught', { pose: state.pose, x: f.x, z: f.z }); }
  function arrive() { state.phase = 'home'; state.phaseT = 0; state.noise = Math.min(state.noise, 60); state.progress = 1; const g = state.feet[state.active], h = state.feet[1 - state.active]; homeFrom = { x: g.x, z: g.z, tx: h.x + sideOf(state.active) * 17, tz: h.z, foot: state.active }; idlePreview(); emit('home', { x: h.x, z: h.z, woken: state.woken, steps: state.steps, silent: state.silent }); }

  // ---- one 1/120 second
  function tick() {
    const dt = STEP; tickN++; state.t += dt; state.phaseT += dt; sinceNoise += dt; state.creak = Math.max(0, state.creak - dt);
    moveTrams(dt); moveCats(dt); moveClock(dt);
    if (state.phase === 'caught') { const f = state.feet[state.active]; if (state.up) { f.vy = Math.max(-40, f.vy - 120 * dt); f.y += f.vy * dt; if (f.y <= 0) { f.y = 0; f.vy = f.vx = f.vz = 0; f.planted = true; state.up = state.falling = false; state.wobble = 0; } } if (state.phaseT >= T.caughtTime) { state.woken = base + Math.round(clamp((state.woken - base) * T.caughtKeep, T.caughtMin, T.caughtMax)); base = state.woken; state.asleep = people - state.woken; wokeSet.clear(); state.phase = 'play'; state.phaseT = 0; load(state.district); } return; }
    if (state.phase === 'home') { const g = state.feet[homeFrom.foot], k = clamp((state.phaseT - 0.9) / 1.5, 0, 1), e = smooth(k); if (k > 0 && g.y >= 0) { g.x = lerp(homeFrom.x, homeFrom.tx, e); g.z = lerp(homeFrom.z, homeFrom.tz, e); const y = Math.sin(k * Math.PI) * 11; g.vy = (y - g.y) / dt; g.y = y; const was = g.planted; g.planted = k >= 1; if (g.planted && !was) { g.y = g.vy = 0; g.surface = 'step'; emit('land', { foot: homeFrom.foot, x: g.x, z: g.z, yaw: 0, surface: 'step', loud: 0, silent: true, hits: [], speed: 0 }); } } if (state.phaseT >= 5 && state.phaseT - dt < 5) emit('mum', { x: map.home.x, z: map.home.z }); return; }
    if (state.phase === 'title') { state.held = false; return; }
    state.stats.seconds += dt;

    if (!wantHeld) needRelease = false;
    const pressing = wantHeld && !needRelease;
    if (sneezeMode === 'soon') { sneezeT += dt; if (sneezeT > 0.4) { sneezeMode = 'on'; state.sneeze = 0.12; needRelease = false; emit('sneezeStart'); } state.held = false; }
    else if (sneezeMode === 'on') {
      state.pinch = pressing; state.held = false; state.sneeze = clamp(state.sneeze + (pressing ? -0.36 : 0.2) * dt, 0, 1);
      if (state.sneeze <= 0) { sneezeMode = 'done'; state.pinch = false; needRelease = wantHeld; emit('sneezeHeld'); }
      else if (state.sneeze >= 1) { sneezeMode = 'done'; state.pinch = false; state.sneeze = 0; state.stats.sneezed = true; const f = state.feet[1 - state.active]; emit('sneeze', { x: f.x, z: f.z }); makeNoise(58, f.x, f.z + 30); if (state.noise >= 100) return caught(); }
    } else if (!state.up) { state.held = pressing; if (pressing) lift(); }
    if (state.up) air(dt, pressing);
    if (state.phase !== 'play') return;
    moveDogs(dt);
    if (sinceNoise > T.quietDelay && state.noise > 0 && !state.slipping) { state.noise = Math.max(0, state.noise - T.quiet * dt); if (state.noise === 0 && !settled) { settled = true; emit('settle'); } }
    if (state.noise >= 100) caught();
  }

  function air(dt, pressing) {
    const f = state.feet[state.active]; state.airT += dt; liftT += dt;
    state.wobble = smooth((state.airT - T.wobbleFrom) / (T.wobbleTo - T.wobbleFrom));
    if (state.airT > T.wobbleTo && !state.slipping) { state.slipping = true; emit('slip', { foot: state.active, x: f.x, z: f.z }); }
    state.held = pressing && !state.slipping;
    const committed = liftT < 0.4 && f.y < T.minLift && !state.falling;       // a quick tap still makes a small step
    if (state.held || committed) {
      state.falling = false; fallT = 0;
      const bob = Math.sin(state.airT * 2.6) * 0.35, want = clamp((T.hover + bob - f.y) * 5, -20, T.riseSpeed), k = f.vy < -1 ? T.catchK : T.liftK;
      f.vy += (want - f.vy) * (1 - Math.exp(-k * dt));
    } else {
      state.falling = true; if (f.vy > 0) f.vy *= Math.exp(-14 * dt);
      f.vy -= (T.fallA + T.fallJ * fallT) * H.fall * (state.slipping ? 1.35 : 1) * dt; fallT += dt;
    }
    predict();
    swayAt(state.wobble, sw); const w = lerp(T.swing, T.follow, smooth(liftT / T.swingT)), tx = aim.x + sw.x + (state.falling ? mag.x : 0), tz = aim.z + sw.z + (state.falling ? mag.z : 0);
    f.vx += (w * w * (tx - f.x) - 2 * w * f.vx) * dt; f.vz += (w * w * (tz - f.z) - 2 * w * f.vz) * dt; f.x += f.vx * dt; f.z += f.vz * dt;
    f.yaw += (yawFor(state.active, f.x) - f.yaw) * (1 - Math.exp(-6 * dt));
    const y0 = f.y; f.y += f.vy * dt;
    for (const q of map.wires) if (f.vy < 0 && f.y < q.y && y0 >= f.y && !twanged.has(q.id) && f.y < q.y && crossesWire(f.x, f.z, f.yaw, q)) { twanged.add(q.id); emit('wire', { id: q.id, x: f.x, z: f.z }); makeNoise(11, f.x, f.z); }
    if (f.y <= 0) { if (state.falling || f.vy < 0) land(); else f.y = 0; }
  }

  function moveTrams(dt) {
    for (const t of trams) {
      const r = railOf[t.i], m = map.trams[t.i], half = m.len / 2; let gap = 1e9, byFoot = false;
      if (Math.abs(t.z - state.feet[1 - state.active].z) < 90) for (const f of state.feet) { if (!f.planted) continue; const s = footOnRail(r, f); if (!s) continue; const d = s[0] - (t.s + half); if (d > -2 && d < gap) { gap = d; byFoot = true; } }
      for (const o of trams) if (o !== t && map.trams[o.i].rail === m.rail) { let d = o.s - t.s; if (d < 0) d += r.L; d -= m.len + 3; if (d < gap) { gap = d; byFoot = false; } }
      const want = gap < 1.5 ? 0 : Math.min(m.speed, Math.max(0, (gap - 1.5) * 1.5));
      t.v += clamp(want - t.v, -60 * dt, 7 * dt); t.braking = want < m.speed * 0.6; t.s += t.v * dt; if (t.s >= r.L) t.s -= r.L;
      if (byFoot && t.v < 0.5) { t.wait += dt; if (t.wait > 4.5) { t.wait = 0.01; emit('tramBell', { id: t.id, x: t.x, z: t.z }); if (state.phase === 'play') makeNoise(3.5, t.x, t.z); } } else if (!byFoot) t.wait = 0;
    }
    placeTrams();
  }
  function moveCats(dt) {
    const f = state.feet[state.active], over = state.up && state.phase === 'play' && f.y > 3, d = state.drop;
    for (const c of cats) {
      c.t += dt; const under = over && inFoot(d.x, d.z, d.yaw, c.x, c.z, 2.6);
      if (c.mode === 'sit') { c.seen = under ? c.seen + dt : 0; if (c.seen > 0.12) { c.mode = 'look'; c.t = 0; c.dir = c.x >= d.x ? 1 : -1; emit('catLook', { id: c.id, x: c.x, z: c.z }); } }
      else if (c.mode === 'look') { if (c.t > 0.55) { c.mode = 'walk'; c.t = 0; c.yaw = c.dir * Math.PI / 2; } }
      else if (c.mode === 'walk') { c.x += c.dir * 4.6 * dt; if (under) c.t = 0; if (c.t > 0.5) { c.mode = 'sit'; c.seen = 0; c.t = 0; } }
      else if (c.mode === 'bolt') { if (c.t < 1.3) { c.x += c.dir * 30 * dt; c.yaw = c.dir * Math.PI / 2; } else if (c.t > 3) { c.mode = 'sit'; c.seen = 0; } }
    }
  }
  function moveDogs(dt) {
    for (const g of dogs) {
      let d = 1e9; for (const f of state.feet) if (f.planted) d = Math.min(d, Math.hypot(Math.max(0, Math.abs(f.x - g.x) - 7), Math.max(0, Math.abs(f.z - g.z) - 16)));
      g.alert = clamp(g.alert + (d < 11 ? 0.17 : -0.3) * dt, 0, 1);
      if (g.alert > 0.4 && g.lvl < 1) { g.lvl = 1; emit('dog', { id: g.id, level: 1, x: g.x, z: g.z }); } else if (g.alert < 0.3) g.lvl = 0;
      if (g.alert >= 1) { g.alert = 0.72; g.lvl = 2; state.stats.dogs++; emit('dog', { id: g.id, level: 2, x: g.x, z: g.z }); makeNoise(9, g.x, g.z); }
    }
  }
  function moveClock(dt) {
    const c = map.clock; if (!c || state.phase !== 'play' || district().id !== 'tramtown') { state.mask = Math.max(0, state.mask - dt * 1.5); return; }
    const was = clockT; clockT += dt; const first = 9, span = c.strikes * c.beat, cyc = span + c.every, u = clockT - first, k = u < 0 ? -1 : u % cyc; state.clockIn = u < 0 ? -u : k > span ? cyc - k : 0;
    if (u >= 0 && k < span) { const n = Math.floor(k / c.beat), pu = was - first; if (pu < 0 || Math.floor(pu / cyc) !== Math.floor(u / cyc) || Math.floor((pu % cyc) / c.beat) !== n) emit('clock', { n: n + 1, of: c.strikes, x: c.x, z: c.z }); }
    const on = u >= 0 && k < span + 0.3; state.mask = clamp(state.mask + (on ? 6 : -2) * dt, 0, 1);
  }

  toTitle();
  const api = {
    state, map, tune: T, step: STEP,
    setHeld(h) { wantHeld = !!h; },
    // Steering. aimTo takes a ground point for the foot, aimBy nudges it. Both respect the reach of the leg.
    aimTo(x, z) { if (state.up && !state.slipping && state.phase === 'play') { clampReach(state.feet[1 - state.active], state.active, x, z, aim); if (door && aim.z > door.z - 14) { aim.z = Math.min(aim.z, door.z + 3); aim.x = clamp(aim.x, door.x - 21, door.x + 21); } } },
    aimBy(dx, dz) { api.aimTo(aim.x + dx, aim.z + dz); },
    get aim() { return aim; },
    tick,
    // Real seconds in, fixed ticks out. A heavy landing holds the world still for a blink.
    advance(dt, scale = 1) { let n = 0; if (freeze > 0) { const u = Math.min(freeze, dt); freeze -= u; dt -= u; } state.hitStop = freeze; acc += Math.min(dt, 0.25) * scale; while (acc >= STEP && n < 60) { acc -= STEP; tick(); n++; if (freeze > 0) { state.hitStop = freeze; acc = 0; break; } } return n; },
    drain() { const e = events; events = []; return e; },
    start, restart, toTitle, teleport, defaultSpot,
    hitsAt: (x, z, yaw = 0) => { const o = []; hitsAt(x, z, yaw, -1, o); return o; },
  };
  return api;
}
export default createSim;
