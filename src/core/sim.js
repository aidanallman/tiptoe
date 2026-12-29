// createSim(map, opts): the whole game as pure rules. No drawing, no clock of its own, same input gives same night.
import { clamp, lerp, smooth, rng, inPoly, rectsOverlap, pathLength, alongPath, TAU } from '../map/geom.js';
import { FOOT, HEAR, STEADY, LIGHT, sideOf, reachFrom, reachRing, cutRing, clampReach, underSole, sole } from './foot.js';
import { createWeather } from './weather.js';

export const STEP = 1 / 120;
export const TUNE = {
  hover: 22, minLift: 8, arm: 10, riseSpeed: 34, liftK: 9, catchK: 19,    // below arm a let-go is only a twitch, above it the foot finishes its lift first
  fallA: 9, fallJ: 38,                     // slow at first, then faster: about 1.3 s from hover
  follow: 7.5, swing: 4.4, swingT: 0.75,   // how lazily the foot follows the finger. It starts heavy and frees up as the leg swings
  silentV: 19, spanV: 88,                  // touchdown speed: below silentV is silent
  magnet: 3, skid: 0,
  wobbleFrom: 3.5, wobbleTo: 10, sway: 7.5, stumble: 26, calm: 40, calmCap: 92,   // a stumble is simply loud, and nothing goes from calm to caught in one step
  hear: HEAR, sleepersPerHouse: 3,          // how far a noise carries past the sock, times the square root of the noise
  bite: 7,                               // THE rule of the three Zs: every person woken eats this much, everywhere, at that moment. Nothing else eats them
  quietDelay: 1.6, quiet: 0.9, silentTreat: 3, softTreat: 11,       // and they only grow back after a calm second
  hard: 24, soft: 0.35,
  caughtTime: 5.8, caughtSkip: 1.5, caughtMin: 15,     // being caught costs at least this many woken people. The count never goes down
  steadyFrom: 0.45, steadyFor: 1.5, steadyCut: STEADY,                // hold the foot still and it comes down softer. Moving it, or wobbling, spoils it
  light: LIGHT,     // the later it gets the further a noise carries. The ring shows it
  help: [{ fall: 1, magnet: 1, pull: 0, noise: 1 }, { fall: 0.72, magnet: 1.45, pull: 5, noise: 0.8 }, { fall: 0.55, magnet: 1.8, pull: 9, noise: 0.65 }],   // quiet kindness after two and three catches in one district
  hitStop: 0.055, hitStopLoud: 0.09,
  assist: { oldtown: 9, canals: 2, tramtown: 0, hills: 0, home: 6 },
};
const SOFT = new Set(['park', 'grass', 'hay', 'mattress', 'field']);
const POOF = new Set(['hay', 'mattress']);
const POSES = ['statue', 'lighthouse', 'tree', 'mountain'];
const NOSKID = new Set(['water', 'hay', 'mattress', 'step']);
const WEIGHT = { building: 1, bridge: 0.8, boat: 0.7, tram: 1, cat: 1, dog: 1, wire: 0.6 };

export function createSim(map, opts = {}) {
  const W = createWeather(map, opts.seed ?? map.seed ?? 1), T = { ...TUNE, ...W.tune, ...(opts.tune || {}) }, seed = opts.seed ?? map.seed ?? 1;
  let rand = rng(seed + 99), events = [], acc = 0, freeze = 0;
  const cellSize = 24, buckets = new Map(), key = (i, j) => i * 4096 + j;
  for (const b of map.buildings) { const k = key(Math.floor((b.x + 600) / cellSize), Math.floor((b.z + 600) / cellSize)); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(b); }
  function near(x, z, r, fn) { const i0 = Math.floor((x - r + 600) / cellSize), i1 = Math.floor((x + r + 600) / cellSize), j0 = Math.floor((z - r + 600) / cellSize), j1 = Math.floor((z + r + 600) / cellSize); for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const l = buckets.get(key(i, j)); if (l) for (const b of l) fn(b); } }

  const door = map.pads.find(p => p.type === 'step');                // nobody walks past their own front door
  const railOf = map.trams.map(t => ({ path: t.path, L: pathLength(t.path) }));
  const people = map.people ?? map.buildings.reduce((n, b) => n + b.people, 0);
  const foot0 = () => ({ x: 0, y: 0, z: 0, yaw: 0, vx: 0, vy: 0, vz: 0, planted: true, surface: 'square', wet: 0, slide: 0 });
  const state = {
    t: 0, night: map.night || 1, weather: W.state, prints: [], phase: 'title', phaseT: 0, district: 0, feet: [foot0(), foot0()], active: 1, held: false, up: false,
    drop: { x: 0, z: 0, yaw: 0 }, clear: 1, hits: [], reach: { x: 0, z: 0, rx: 0, rz: 0 }, wobble: 0,
    noise: 0, woken: 0, asleep: people, steps: 0, silent: 0, mask: 0, sneeze: 0, trams: [], cats: [], dogs: [], progress: 0,
    // extras beyond the contract, safe to ignore
    heard: 0, heardNow: 0, quiet: true, quietNow: true, stir: [], wakes: 0, twitch: false, streak: 0,   // the noise ring: units past the edge of the sock
    wire: null, airT: 0, landIn: 0, falling: false, slipping: false, pinch: false, caughts: 0, strain: 0, over: null, perch: false, spent: false, steady: 0, waitable: false, cost: 0, hint: null, culprit: null, aimed: false, hitStop: 0, pose: null, people, clockIn: 0, creak: 0, assist: 0,
    // what the note on the kitchen table wants to know. seconds counts play only.
    stats: { seconds: 0, steps: 0, silent: 0, streak: 0, bestStreak: 0, cats: 0, dogs: 0, houses: 0, trams: 0, caught: 0, sneezed: false, loudest: 0 },
  };
  // private
  let armed = false, peaked = false, back = false, from = { x: 0, z: 0 }, tottered = false, stumbles = 0, endV = 0, aim = { x: 0, z: 0 }, wantHeld = false, needRelease = false, liftT = 0, fallT = 0, mag = { x: 0, z: 0 }, magWant = { x: 0, z: 0 }, skidWant = 0, spry = 1, sang = false, plucked = false, treat = 0, hush = 0, precise = false, strict = false, deep = 1, grace = 0, stillT = 0, drift = 0, searchT = 0, seekN = 0, seekBest = null, white = null, rest0 = { x: 0, z: 0 }, was = { x: 0, z: 0 }, held0 = 0, tickN = 0, sinceNoise = 9, clockT = 0, sneezeMode = 'none', sneezeT = 0, wokeSet = new Set(), base = 0, twanged = new Set(), settled = true, trams = [], cats = [], dogs = [], homeFrom = null, skid = 0, slip = null, flumped = new Set(), catches = 0, H = T.help[0];
  const setHelp = () => { state.assist = catches >= 3 ? 2 : catches >= 2 ? 1 : 0; H = T.help[state.assist]; };
  const emit = (type, o = {}) => { events.push({ type, ...o }); };

  function resetActors() {
    trams = map.trams.map((t, i) => ({ id: t.id, i, s: t.phase * railOf[i].L, v: t.speed, wait: 0, dings: 0, braking: false, x: 0, z: 0, yaw: 0 }));
    cats = map.cats.map(c => ({ id: c.id, x: c.x, z: c.z, hx: c.x, hz: c.z, mode: 'sit', yaw: 0, t: 0, seen: 0, dir: 1 }));
    dogs = map.dogs.map(d => ({ id: d.id, x: d.x, z: d.z, alert: 0, lvl: 0, barks: 0 }));
    state.trams = trams; state.cats = cats; state.dogs = dogs; placeTrams();
  }
  function placeTrams() { for (const t of trams) { const p = alongPath(railOf[t.i].path, t.s); t.x = p.x; t.z = p.z; t.yaw = p.yaw; } }
  const district = () => map.districts[state.district];

  function load(d) {
    const D = map.districts[d]; if (d !== state.district) catches = 0; state.district = d; setHelp();
    for (let f = 0; f < 2; f++) Object.assign(state.feet[f], foot0(), { x: D.checkpoint[f].x, z: D.checkpoint[f].z, surface: surfaceAt(D.checkpoint[f].x, D.checkpoint[f].z) });
    state.active = state.feet[0].z < state.feet[1].z ? 0 : 1;
    Object.assign(state, { up: false, held: false, falling: false, slipping: false, wobble: 0, airT: 0, noise: 0, mask: 0, sneeze: 0, pinch: false, hits: [], clear: 1, pose: null, creak: 0, heard: 0, heardNow: 0, quiet: true, quietNow: true, stir: [], wakes: 0, wire: null, twitch: false });
    sneezeMode = D.z0 > map.sneezeZ ? 'done' : 'none'; sneezeT = 0; clockT = 0; sinceNoise = 9; treat = 0; settled = true; needRelease = wantHeld; freeze = 0; skid = 0; slip = null;
    resetActors(); idlePreview();
  }
  function teleport(d) { d = clamp(d | 0, 0, map.districts.length - 1); state.phase = 'play'; state.phaseT = 0; load(d); }
  function toTitle() { state.phase = 'title'; state.phaseT = 0; state.woken = base = 0; state.streak = 0; stumbles = 0; state.steps = state.silent = state.caughts = 0; catches = 0; Object.assign(state.stats, { seconds: 0, steps: 0, silent: 0, streak: 0, bestStreak: 0, cats: 0, dogs: 0, houses: 0, trams: 0, caught: 0, sneezed: false, loudest: 0 }); wokeSet = new Set(); flumped.clear(); state.prints.length = 0; W.reset(); state.asleep = people; rand = rng(seed + 99); load(0); }
  function start() { if (state.phase === 'title') { state.phase = 'play'; state.phaseT = 0; needRelease = wantHeld; } }
  function restart() { toTitle(); start(); }

  function surfaceAt(x, z) {
    let wet = false; for (const p of map.pads) { if (Math.abs(p.x - x) > 48 || Math.abs(p.z - z) > 48 || !inPoly(p.poly, x, z)) continue; if (p.type === 'water') wet = true; else return p.type; }
    if (wet) return 'water'; for (const w of map.water) if (inPoly(w.poly, x, z)) return 'water'; return 'street';
  }
  const yawFor = (foot, x) => clamp((x - state.feet[1 - foot].x) * 0.006, -0.22, 0.22);

  // Houses near the print, looked up once and kept while the print stays in the neighbourhood.
  const block = { x: 1e9, z: 1e9, list: [] };
  function close(x, z, fn) { if (Math.abs(x - block.x) > 6 || Math.abs(z - block.z) > 6) { block.x = x; block.z = z; block.list.length = 0; near(x, z, 40, b => { if (Math.hypot(b.x - x, b.z - z) < 36 + Math.hypot(b.w, b.d) / 2) block.list.push(b); }); } for (const b of block.list) fn(b); }

  // ---- what is under a footprint at (x,z)
  // The sock's own outline decides, the same one the print is drawn with. tail: the stretch it slid over to get here.
  function hitsAt(x, z, yaw, eta, out, tail = 0, foot = state.active) {
    out.length = 0; const hw = 7.4, hl = 16.6, sx = Math.sin(yaw), cz = Math.cos(yaw), mid = tail / 2; let w = 0;
    close(x, z, b => { if (rectsOverlap(x - sx * mid, z - cz * mid, 9.3, 17.2 + mid, yaw, b.x, b.z, b.w / 2, b.d / 2, b.yaw) && underSole(x, z, yaw, foot, b.x, b.z, b.w / 2, b.d / 2, b.yaw, tail)) { out.push({ type: 'building', id: b.id }); w += WEIGHT.building; } });
    for (const b of map.bridges) if (Math.abs(b.z - z) < 40 && underSole(x, z, yaw, foot, b.x, b.z, b.w / 2, b.len / 2, b.yaw, tail)) { out.push({ type: 'bridge', id: b.id }); w += WEIGHT.bridge; }
    for (const b of map.boats) if (Math.abs(b.z - z) < 40 && underSole(x, z, yaw, foot, b.x, b.z, b.w / 2, b.len / 2, b.yaw, tail)) { out.push({ type: 'boat', id: b.id }); w += WEIGHT.boat; }
    for (const c of cats) if (c.mode !== 'bolt' && onSole(x, z, yaw, foot, c.x, c.z) < 1.4) { out.push({ type: 'cat', id: c.id }); w += WEIGHT.cat; }
    for (const g of dogs) if (onSole(x, z, yaw, foot, g.x, g.z) < 1.4) { out.push({ type: 'dog', id: g.id }); w += WEIGHT.dog; }
    for (const q of map.wires) if (crossesWire(x, z, yaw, q)) { out.push({ type: 'wire', id: q.id }); w += WEIGHT.wire; }
    if (eta >= 0) for (const t of trams) {
      if (Math.abs(t.z - z) > 32) continue; const p = alongPath(railOf[t.i].path, (t.s + t.v * eta) % railOf[t.i].L);
      if (rectsOverlap(x, z, hw, hl, yaw, p.x + Math.sin(p.yaw) * 3, p.z + Math.cos(p.yaw) * 3, 1.4, map.trams[t.i].len / 2 + 3.5, p.yaw)) { out.push({ type: 'tram', id: t.id }); w += WEIGHT.tram; }
    }
    return w;
  }
  const onSole = (x, z, yaw, foot, px, pz) => { const dx = px - x, dz = pz - z, s = Math.sin(yaw), c = Math.cos(yaw); return sole((dx * c - dz * s) * sideOf(foot), dx * s + dz * c); };
  function inFoot(x, z, yaw, px, pz, m) { const dx = px - x, dz = pz - z, s = Math.sin(yaw), c = Math.cos(yaw); return Math.abs(dx * c - dz * s) < FOOT.hitHalfW + m && Math.abs(dx * s + dz * c) < FOOT.hitHalfL + m; }
  function crossesWire(x, z, yaw, q) { const mx = (q.ax + q.bx) / 2, mz = (q.az + q.bz) / 2; if (Math.abs(mz - z) > 28) return false; const l = Math.hypot(q.bx - q.ax, q.bz - q.az); return rectsOverlap(x, z, FOOT.hitHalfW, FOOT.hitHalfL, yaw, mx, mz, 0.1, l / 2, Math.atan2(q.bx - q.ax, q.bz - q.az)); }

  // ---- where the foot comes down
  // Plays the way down in advance, tick for tick the same as air() below, including the rest of the lift if it is not finished yet.
  const way = new Float32Array(600), passes = (y) => { let i = 599; while (i > 0 && way[i] < y) i--; return (i + 1) * STEP; };      // when the sock last comes down past height y
  function fallTime(y, vy, ft, done) {
    let t = 0, n = 0; const h = STEP; y = Math.max(y, 1); way.fill(-1);
    while (y > 0 && t < 4) {
      if (y >= T.hover - 2.5) done = true;
      if (!done) vy += (clamp((T.hover + Math.sin((state.airT + t) * 2.6) * 0.35 - y) * 5, -20, T.riseSpeed * spry) - vy) * (1 - Math.exp(-(vy < -1 ? T.catchK : T.liftK * spry) * h));
      else { if (vy > 0) vy *= Math.exp(-14 * h); vy -= (T.fallA + T.fallJ * ft) * H.fall * (state.slipping ? 1.35 : 1) * h; ft += h; }
      y += vy * h; t += h; if (n < 600) way[n++] = y;
    }
    endV = -vy; return t;
  }
  function swayAt(w, out) { const r = w * w * T.sway, a = state.airT * 2.3; out.x = Math.sin(a) * r; out.z = Math.cos(a * 0.8) * r * 0.8; return out; }
  const sw = { x: 0, z: 0 }, scratch = [];
  function predict() {
    const f = state.feet[state.active], held = state.held && !state.slipping, eta = fallTime(held ? Math.max(f.y, T.minLift) : f.y, f.vy, state.falling ? fallT : 0, peaked || state.slipping), v = endV;
    state.landIn = eta; swayAt(state.wobble, sw);
    // Then the way across, with the lazy swing, the sway and the wind all played forward.
    const gx = Math.sin(f.yaw) * skid, gz = Math.cos(f.yaw) * skid, h = 1 / 60; let x = f.x, z = f.z, g = 0, vg = 0, vx = f.vx, vz = f.vz;
    for (let t = 0; t < eta; t += h) {
      const d = Math.min(h, eta - t), w = lerp(T.swing, T.follow, smooth((liftT + t) / T.swingT)), wob = smooth((state.airT + t - T.wobbleFrom) / (T.wobbleTo - T.wobbleFrom)), r = wob * wob * T.sway, q = (state.airT + t) * 2.3;
      vx += (w * w * (aim.x + mag.x + Math.sin(q) * r + W.windIn(t) - gx - x) - 2 * w * vx) * d; vz += (w * w * (aim.z + mag.z + Math.cos(q * 0.8) * r * 0.8 - gz - z) - 2 * w * vz) * d; x += vx * d; z += vz * d; vg += (w * w * (1 - g) - 2 * w * vg) * d; g += vg * d;      // g: how much of a nudge still arrives in time
    }
    x += gx; z += gz;
    const yaw = yawFor(state.active, x); if (tickN % 4 === 0) skidWant = T.skid && !NOSKID.has(surfaceAt(state.drop.x, state.drop.z)) ? T.skid : 0;
    if (tickN % 8 === 0 && g > 0.9) {                      // the magnet: the sock would rather stand beside a house than in it, and the print shows it moving over. It makes up its mind and keeps it.
      const M = T.magnet * H.magnet * (precise ? 0.3 : 1), at = (ox, oz) => hitsAt(x + (ox - mag.x) * g, z + (oz - mag.z) * g, yaw, eta, scratch, skid), plain = at(0, 0); let bw = plain, bx = 0, bz = 0;
      if (plain > 0) { bw = at(magWant.x, magWant.z) + Math.hypot(magWant.x, magWant.z) / M * 0.3 - 0.2; bx = magWant.x; bz = magWant.z; for (const r of [0, 0.25, 0.5, 0.75, 1]) for (let k = 0; k < (r ? 12 : 1); k++) { const ox = Math.cos(k * TAU / 12) * r * M, oz = Math.sin(k * TAU / 12) * r * M, s = r ? Math.max(0, 1 - 0.45 / (r * M)) : 1, ww = Math.max(at(ox, oz), r ? at(ox * s, oz * s) : 0) + r * 0.3; if (ww < bw - 0.05) { bw = ww; bx = ox; bz = oz; } } }
      magWant.x = bx; magWant.z = bz;
    }
    const k = 1 - Math.exp(-9 * STEP); mag.x += (magWant.x - mag.x) * k; mag.z += (magWant.z - mag.z) * k;
    state.drop.x = x; state.drop.z = z; state.drop.yaw = yaw;
    if (tickN % 4 === 0) { const hits = []; const ww = hitsAt(state.drop.x, state.drop.z, yaw, eta, hits, skid); state.hits = hits; state.clear = clamp(1 - ww / 2.5, 0, 1); listen(eta > 0 ? v : 0); }
  }
  // The last yards narrow towards the front door: three straight lines, so the reach never gets a dent.
  const DOOR = door ? [[0, 1, door.z + 3], [1, 0.6, door.x + 21 + 0.6 * (door.z + 3)], [-1, 0.6, -door.x + 21 + 0.6 * (door.z + 3)]] : [];
  function reachTo(x, z, out) { clampReach(state.feet[1 - state.active], state.active, x, z, out); if (door && out.z > door.z - 60) for (let i = 0; i < 6; i++) { let off = false; for (const [a, b, c] of DOOR) { const l = Math.hypot(a, b), d = (a * out.x + b * out.z - c) / l; if (d > 1e-6) { out.x -= a / l * d; out.z -= b / l * d; off = true; } } if (!off) break; clampReach(state.feet[1 - state.active], state.active, out.x, out.z, out); } return out; }
  function idlePreview() { const r = reachFrom(state.feet[1 - state.active], state.active), f = state.feet[state.active]; Object.assign(state.reach, r); Object.assign(state.drop, { x: f.x, z: f.z, yaw: f.yaw }); state.hits = []; state.clear = 1; state.landIn = 0; }

  // The spot the foot swings to when nobody steers. Generous at first, then only a nudge toward the nearest pad.
  function defaultSpot() {
    const f = state.active, st = state.feet[1 - f], side = sideOf(f), ideal = { x: clamp(st.x + side * 24, -34, 34), z: st.z + 34 }, c = { x: 0, z: 0 };
    ideal.x = lerp(ideal.x, side * 12, 0.5); let bestD = 1e9, bx = ideal.x, bz = ideal.z;
    for (const p of map.pads) { if (p.z < st.z + 10 || p.z > st.z + 62) continue; clampReach(st, f, p.x, p.z, c); const off = Math.hypot(c.x - p.x, c.z - p.z); if (off > 3) continue; const d = Math.hypot(c.x - ideal.x, c.z - ideal.z) + off * 2 + (p.main ? 0 : 10); if (d < bestD) { bestD = d; bx = c.x; bz = c.z; } }
    const pull = state.district === 0 && state.steps < 3 ? 99 : T.assist[district().id] + H.pull, dx = bx - ideal.x, dz = bz - ideal.z, l = Math.hypot(dx, dz), k = l > pull ? pull / l : 1;
    const o = clampReach(st, f, ideal.x + dx * k, ideal.z + dz * k, { x: 0, z: 0 }); if (door && o.z > door.z - 14) { o.z = Math.min(o.z, door.z - 11); o.x = clamp(o.x, door.x - 13, door.x + 13); } return o;      // room to steer on every side, also on the very last step
  }

  // Where the print waits when a foot goes up. The very first step it is a perfect place. After that it lies beside one, close to a house that would hear, and a small slide puts it right.
  function restingSpot() {
    const d = defaultSpot(), f = state.active, st = state.feet[1 - f], light = district().id; if ((state.steps < 1 && !(map.hard > 0)) || (door && st.z > door.z - 78) || (state.steps > 8 && (state.steps * 7 + map.route.length) % 11 === 0)) return d;
    const far = (p, steady) => carries(loudness(45.5, surfaceAt(p.x, p.z), [], false, 0, steady), 0), ears = (p, yaw, r) => sleepers(p.x, p.z, yaw, r, LEN, RAD, []).length; let best = null, bv = 1e9;
    for (const r of [6, 8, 10.5, 13, 16, 20, 25]) { if (r > 13 && bv < 9) break; for (let k = 0; k < 12; k++) {
      const a = k * TAU / 12 + state.steps, p = reachTo(d.x + Math.cos(a) * r, d.z + Math.sin(a) * r, { x: 0, z: 0 }), off = Math.hypot(p.x - d.x, p.z - d.z); if (off < 5) continue;
      const yaw = yawFor(f, p.x), n = ears(p, yaw, far(p, 0) - 2), hits = [], w = hitsAt(p.x, p.z, yaw, -1, hits, T.skid, f), solid = hits.filter(h => h.type !== 'wire' && h.type !== 'cat').length; if (!n && !(solid && w > 3)) continue;      // clearly heard, or clearly on something. A graze or a wire would slip free
      const v = off * 0.25 + (ears(p, yaw, far(p, 1) + 0.5) || solid ? 0 : 6) + n * 1.2 + solid * 7; if (v < bv) { bv = v; best = p; } } }
    return best || d;
  }

  // ---- noise and waking
  // ---- how loud, how far, and who hears it. The ring on the ground, the count and the meter all come from these three.
  const SURF = { water: 0.6, step: 1.9, sand: 1.25 };
  function loudness(v, surface, hits, slip, wet, steady = state.steady) {
    let n = clamp((v - T.silentV) / T.spanV, 0, 1) * (slip ? 1.2 : 1 - T.steadyCut * steady) * T.hard * (SOFT.has(surface) ? T.soft : SURF[surface] || 1), houses = 0; const force = 0.5 + 0.5 * clamp((v - 8) / 36, 0, 1);
    for (const h of hits) { if (h.type === 'building') houses++; else n += h.type === 'bridge' ? 9 * force : h.type === 'boat' ? 7 * force : h.type === 'cat' || h.type === 'dog' ? 26 : h.type === 'tram' ? 7 : 0; }
    if (houses) n += Math.min(46, 7 + houses * 5) * force;
    if (surface === 'carpark' && v > T.silentV + 7) n += 10;
    if (slip) n = Math.max(n, T.stumble * (SOFT.has(surface) ? 0.5 : 1));
    if (POOF.has(surface) && !houses) n *= 0.2;
    if (wet > 0 && surface !== 'water') n += n < 0.6 ? 0.2 : 2;
    return n;
  }
  const carries = (n, mask = state.mask) => { n *= (1 - mask) * H.noise; return n < 0.6 ? 0 : deep * T.hear * W.carry * T.light[district().id] * (1 + (map.hard || 0)) * Math.sqrt(n); };
  // Everybody whose wall is within reach of the sound. len is half the length of the sock (0 for a bark), r its half width.
  function sleepers(x, z, yaw, far, len, r, out) {
    out.length = 0; if (far <= 0) return out; const sx = Math.sin(yaw), cz = Math.cos(yaw);
    near(x, z, far + len + r + 9, b => { if (!b.people || wokeSet.has(b.id)) return; const dx = b.x - x, dz = b.z - z, k = clamp(dx * sx + dz * cz, -len, len); if (Math.hypot(dx - sx * k, dz - cz * k) - r - Math.min(b.w, b.d) / 2 < far) out.push(b); });
    return out;
  }
  const heads = (b) => Math.min(T.sleepersPerHouse, b.people), LEN = 10.5, RAD = 6.5, WIRE = 11, hear = [], twang = [];
  // Treading on something is never free: a cat, a boat, an empty shed. If the noise itself reaches no bed, the nearest sleeper hears about it.
  // The one thing that makes the print orange: what he would touch, else the wire, else the nearest house that hears it. It stays the same thing for as long as it is true.
  function blame(hear) {
    const D = state.drop, was = state.culprit, near2 = l => { let best = null, d = 1e9; for (const h of l) { const q = placeOf(h) || D, w = Math.hypot(q.x - D.x, q.z - D.z) - (h.type === 'cat' || h.type === 'dog' ? 30 : 0); if (w < d) { d = w; best = h; } } return best; };
    const hits = state.hits.filter(h => h.type !== 'wire'), all = hits.length ? hits : state.wire ? [{ type: 'wire', id: state.wire.id }] : hear.map(b => ({ type: 'building', id: b.id }));
    const pet = h => h.type === 'cat' || h.type === 'dog', same = was && (pet(was) || !all.some(pet)) && all.find(h => h.type === was.type && h.id === was.id), h = same || near2(all); return h && { type: h.type, id: h.id, touch: hits.length > 0 || h.type === 'wire' };
  }
  const placeOf = h => h.type === 'building' ? map.buildings[h.id] : h.type === 'cat' ? cats.find(c => c.id === h.id) : h.type === 'dog' ? dogs.find(c => c.id === h.id) : h.type === 'tram' ? state.trams?.find(q => q.id === h.id) : (h.type === 'boat' ? map.boats : map.bridges).find(q => q.id === h.id);
  // Something tall under a sock is the loudest thing in town, bells or no bells: the nearest houses are up at once.
  const TALL = { clock: 16, church: 10, tower: 8 }, tallIn = hits => hits.filter(h => h.type === 'building').map(h => map.buildings[h.id]).filter(b => TALL[b.kind] && b.h > 12.4), topOf = b => b.h * (b.kind === 'clock' ? 1.32 : b.kind === 'church' ? 1.15 : 1.02);
  function rouse(n, x, z, list) { const all = []; near(x, z, 120, b => { if (b.people && !wokeSet.has(b.id) && !list.includes(b)) all.push(b); }); all.sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)); list.push(...all.slice(0, n)); }
  function tellTale(x, z, hits, list) { if (list.length || !hits.some(h => h.type !== 'wire')) return; let best = null, d = 70; near(x, z, 70, b => { const l = Math.hypot(b.x - x, b.z - z); if (b.people && !wokeSet.has(b.id) && l < d) { d = l; best = b; } }); if (best) list.push(best); }
  // He has been looking for a while and everything is orange: the nearest quiet place gives itself away. A few places are tried every tick, so it costs nothing.
  function seek(dt) {
    if (!state.held || state.quiet || state.waitable) { searchT = Math.max(0, searchT - dt * 2); if (state.quiet || state.falling) state.hint = null; return; }
    searchT += dt; if (searchT < 2) { seekN = 0; seekBest = null; return; } if (state.hint && searchT < 9) return;
    const R = state.reach; for (let i = 0; i < 2 && seekN < 260; i++, seekN++) { const a = seekN * 2.39996, r = Math.sqrt(seekN / 260), p = reachTo(R.x + Math.cos(a) * r * R.rx, R.z + Math.sin(a) * r * R.rz, { x: 0, z: 0 }); if (!api.quietAt(p.x, p.z, yawFor(state.active, p.x), state.active, district().id, 1.2, 1)) continue; const d = Math.hypot(p.x - state.drop.x, p.z - state.drop.z); if (!seekBest || d < seekBest.d) seekBest = { x: p.x, z: p.z, d }; }
    if (seekN >= 260 && seekBest) state.hint = seekBest;
  }
  function makeNoise(n, x, z, cause, sock = null, crushed = null, hits = null) {
    const hard = cause === 'sneeze' || !grace && hits && hits.some(h => h.type !== 'wire'), far = Math.max(hard ? 2 : 0, carries(n) - grace); if (!(far > 0)) return 0; const list = carries(n) - grace > 0 ? sleepers(x, z, sock ? sock.yaw : 0, far, sock ? LEN : 0, sock ? RAD : 1.5, []) : []; if (crushed) for (const b of crushed) if (b.people && !wokeSet.has(b.id) && !list.includes(b)) list.push(b);
    if (hits) { if (hard) for (const b of tallIn(hits)) rouse(TALL[b.kind], b.x, b.z, list); tellTale(x, z, hits, list); } if (cause === 'sneeze') rouse(14, x, z, list);
    let woke = 0; for (const b of list) { wokeSet.add(b.id); woke += heads(b); }
    if (woke) { let gain = woke * T.bite; if (cause === 'sneeze') gain = Math.min(gain, 62); if (state.noise < T.calm) gain = Math.min(gain, T.calmCap - state.noise); state.noise = Math.min(100, state.noise + gain); sinceNoise = 0; treat = 0; }
    if (woke) { state.woken += woke; state.asleep = Math.max(0, people - state.woken); settled = false; emit('wake', { x, z, radius: far + (sock ? 12 : 3), far, power: clamp(n * (1 - state.mask) / 45, 0.05, 1), people: woke, ids: list.map(b => b.id), cause }); }
    return woke;
  }
  // Where on the wire the sock touches it.
  function touchOf(q, x, z) { const dx = q.bx - q.ax, dz = q.bz - q.az, k = clamp(((x - q.ax) * dx + (z - q.az) * dz) / (dx * dx + dz * dz), 0, 1); return { x: q.ax + dx * k, z: q.az + dz * k }; }
  // The promise: what happens if you touch nothing from here, at the moment it lands. heardNow: what if it touched this instant.
  function listen(v) {
    const f = state.feet[state.active], su = surfaceAt(state.drop.x, state.drop.z), cover = (t) => { const k = Math.min(0.25, t * 0.2); return Math.min(maskIn(t - k), maskIn(t), maskIn(t + k)); }, then = cover(state.landIn), n = loudness(v, su, state.hits, state.slipping, f.wet);
    state.heard = Math.max(0, carries(n, then) - grace); state.heardNow = state.falling ? Math.min(state.heard, carries(loudness(-f.vy, su, state.hits, state.slipping, f.wet))) : 0; state.quietNow = state.heardNow === 0 || !sleepers(state.drop.x, state.drop.z, state.drop.yaw, state.heardNow, LEN, RAD, twang).length;
    sleepers(state.drop.x, state.drop.z, state.drop.yaw, state.heard, LEN, RAD, hear); if (state.heard) for (const h of state.hits) if (h.type === 'building') { const b = map.buildings[h.id]; if (b.people && !wokeSet.has(b.id) && !hear.includes(b)) hear.push(b); }
    state.wire = null; let sing = 0;
    for (const h of state.hits) if (h.type === 'wire' && !twanged.has(h.id)) {      // a wire sings on the way down, a little before the landing, and that is never quiet
      const q = map.wires.find(k => k.id === h.id); if (f.y <= q.y && f.vy < 0) continue; const far = carries(WIRE, cover(passes(q.y))) - grace; if (!(far > 0)) continue; const p = touchOf(q, state.drop.x, state.drop.z);
      state.wire = { id: q.id, x: p.x, z: p.z, y: q.y, far }; state.heard = Math.max(state.heard, far - 5, 0.8); sleepers(p.x, p.z, 0, far + 1, 0, 1.5, twang); for (const b of twang) if (!hear.includes(b)) hear.push(b);
    }
    const solid = state.hits.some(h => h.type !== 'wire'); if (solid) { for (const h of state.hits) if (h.type === 'building') { const b = map.buildings[h.id]; if (b.people && !wokeSet.has(b.id) && !hear.includes(b)) hear.push(b); } for (const b of tallIn(state.hits)) rouse(TALL[b.kind], b.x, b.z, hear); tellTale(state.drop.x, state.drop.z, state.hits, hear); state.heard = Math.max(state.heard, 2); }
    // Quiet has one meaning: nobody will wake and nothing will be stepped on.
    state.quiet = !hear.length && !state.hits.some(h => h.type !== 'wire');  if (state.quiet) white = { ...state.drop, tail: skid }; state.stir = hear.map(b => b.id); state.culprit = state.quiet ? null : blame(hear); state.wakes = hear.reduce((q, b) => q + heads(b), 0);
    state.cost = state.wakes ? Math.max(0, Math.min(100, state.noise + (state.noise < T.calm ? Math.min(state.wakes * T.bite, T.calmCap - state.noise) : state.wakes * T.bite)) - state.noise) : 0;
    // Would it go quiet if he only waited?
    state.waitable = false; if (!state.quiet && state.held && !state.wire && !state.hits.length && state.steady < 0.98 && state.airT < 2.4) { const n1 = loudness(v, su, state.hits, false, f.wet, 1), far = carries(n1, 0); state.waitable = !far || !sleepers(state.drop.x, state.drop.z, state.drop.yaw, far + 0.3, LEN, RAD, twang).length; if (state.waitable && dogs.some(g => g.barks < 3 && g.alert > 0.12 && g.closeBy)) state.waitable = false; }
  }

  function lift() {
    const f = state.feet[state.active]; f.planted = false; state.up = true; state.falling = false; state.slipping = false; state.airT = 0; liftT = 0; fallT = 0; f.vx = f.vz = 0; f.vy = 7; mag.x = mag.z = magWant.x = magWant.z = 0; twanged.clear(); sang = plucked = false; spry = 1 + 0.45 * clamp((state.streak - 2) / 5, 0, 1);      // a good run of silence puts a spring in his step
    deep = state.steps < 3 && !(map.hard > 0) ? 0.72 : 1;      // the first three steps of the first night fall on a deep sleep. Set at the lift, so print and landing agree
    armed = peaked = back = tottered = false; from.x = f.x; from.z = f.z; state.twitch = false; aim = restingSpot(); rest0.x = aim.x; rest0.z = aim.z; state.aimed = false; state.culprit = null; stillT = drift = searchT = seekN = 0; seekBest = white = null; state.steady = 0; was.x = aim.x; was.z = aim.z; Object.assign(state.reach, reachFrom(state.feet[1 - state.active], state.active)); emit('lift', { foot: state.active, x: f.x, z: f.z });
  }

  function land() {
    const i = state.active, f = state.feet[i], v = -f.vy; f.y = 0; f.vy = f.vx = f.vz = 0; f.planted = true; f.yaw = state.drop.yaw;
    const at = { x: f.x, z: f.z }, tail0 = skid; let tail = tail0; f.x += Math.sin(f.yaw) * tail; f.z += Math.cos(f.yaw) * tail; f.surface = surfaceAt(f.x, f.z);       // on snow he ends where the print said, a little further on
    const hits = []; hitsAt(f.x, f.z, f.yaw, 0, hits, tail);
    // The print was white and he would only graze something: he sets his foot where the white print was.
    if (grace && white && hits.some(h => h.type !== 'wire') && Math.hypot(white.x - f.x, white.z - f.z) < 5) { const o = []; hitsAt(white.x, white.z, white.yaw, 0, o, white.tail); if (!o.some(h => h.type !== 'wire')) { f.x = white.x; f.z = white.z; f.yaw = white.yaw; f.surface = surfaceAt(f.x, f.z); hits.length = 0; hits.push(...o); tail = white.tail; at.x = f.x - Math.sin(f.yaw) * tail; at.z = f.z - Math.cos(f.yaw) * tail; } }
    const surface = f.surface;
    const fell = state.slipping, wet = f.wet, n = loudness(v, surface, hits, fell, wet), force = 0.5 + 0.5 * clamp((v - 8) / 36, 0, 1), q = state.stats, crushed = [];
    for (const h of hits) {
      if (h.type === 'building') { const b = map.buildings[h.id]; crushed.push(b); q.houses++; emit('squash', { id: h.id, x: b.x, z: b.z, force }); }
      else if (h.type === 'bridge' || h.type === 'boat') emit('squash', { id: h.id, kind: h.type, x: f.x, z: f.z, force });
      else if (h.type === 'dog') { const g = dogs.find(k => k.id === h.id); g.alert = 0.5; g.lvl = 2; g.barks = 3; q.dogs++; emit('dog', { id: g.id, level: 2, x: g.x, z: g.z, trodden: true }); }      // one yelp, already in the price
      else if (h.type === 'cat') { const c = cats.find(k => k.id === h.id); c.mode = 'bolt'; c.t = 0; c.dir = Math.sign(c.x - f.x) || 1; q.cats++; emit('cat', { id: c.id, x: c.x, z: c.z, dir: c.dir }); }
      else if (h.type === 'tram') { const t = trams.find(k => k.id === h.id); q.trams++; t.wait = 0.01; emit('tramBell', { id: t.id, x: t.x, z: t.z }); }
    }
    const loud = clamp(Math.max((v - T.silentV) / T.spanV, n / 48), 0, 1), perfect = n < 0.6, bump = hits.some(h => h.type !== 'wire');
    if (surface === 'water') { emit('splash', { x: f.x, z: f.z, loud }); f.wet = 2; } else if (f.wet > 0) { f.wet--; emit('squelch', { foot: i, x: f.x, z: f.z }); }
    if (surface !== 'water') for (const p of map.puddles || []) if (Math.abs(p.z - f.z) < 24 && onSole(f.x, f.z, f.yaw, i, p.x, p.z) < p.r) { emit('splash', { x: p.x, z: p.z, loud: loud * 0.4, puddle: true }); f.wet = 2; break; }
    if (POOF.has(surface) && !crushed.length) { treat += T.softTreat; emit('poof', { x: f.x, z: f.z }); }
    if (surface === 'step') { state.creak = 1; emit('creak', { x: f.x, z: f.z, loud }); }
    state.steps++; state.up = false; state.falling = false; state.slipping = false; state.wobble = 0; state.airT = 0; needRelease = wantHeld; state.heard = state.heardNow = 0; state.quiet = state.quietNow = true; state.stir = []; state.wakes = 0; state.cost = 0; state.waitable = false; state.steady = 0; state.hint = null; state.culprit = null; state.wire = null;
    const before = events.length, woke = makeNoise(n, f.x, f.z, 'step', f, crushed, hits), unheard = woke === 0 && !bump && !sang; if (woke && surface === 'carpark' && v > T.silentV + 7) emit('alarm', { x: f.x, z: f.z }); const big = grace ? null : tallIn(hits)[0]; if (big) emit('boom', { kind: big.kind, id: big.id, x: big.x, z: big.z, h: topOf(big), woke }); grace = 0; const after = events.splice(before);
    if (unheard) treat += T.silentTreat; else if (woke) treat = 0;
    if (unheard) { q.silent++; state.silent++; if (state.aimed) q.streak++; q.bestStreak = Math.max(q.bestStreak, q.streak); } else q.streak = 0; q.steps++; q.loudest = Math.max(q.loudest, loud); state.streak = q.streak;
    emit('land', { foot: i, x: f.x, z: f.z, yaw: f.yaw, surface, loud, silent: perfect, unheard, aimed: state.aimed, woke, streak: state.aimed ? q.streak : 0,      // praise is for what he aimed
       plucked, stumble: fell, hits, speed: v }); events.push(...after); blockRails(f);
    if (W.snow && surface !== 'water') { state.prints.push({ x: f.x, z: f.z, yaw: f.yaw, foot: i, depth: 0.45 + 0.55 * loud }); if (state.prints.length > 80) state.prints.shift(); shake(f, loud, woke || crushed.length); }
    if (tail > 0.5) { slip = { foot: i, x0: at.x, z0: at.z, x1: f.x, z1: f.z, t: 0 }; f.x = at.x; f.z = at.z; f.slide = 1; emit('slide', { foot: i, x: slip.x1, z: slip.z1 }); }
    if (big) {      // the sock slides off to one side and the tower springs up again right beside it
      const other = state.feet[1 - i], w = big.w / 2 + 9; for (const s of [Math.sign(f.x - big.x) || sideOf(i), -(Math.sign(f.x - big.x) || sideOf(i))]) { const x = big.x + s * w; if (Math.abs(x) > FOOT.corridor || (x - other.x) * sideOf(i) < 3) continue; slip = { foot: i, x0: f.x, z0: f.z, x1: x, z1: f.z, t: -0.35 }; break; } }
    state.active = 1 - i; state.held = false; freeze = perfect ? 0 : lerp(T.hitStop, T.hitStopLoud, loud);
    const lead = Math.max(state.feet[0].z, state.feet[1].z); state.progress = clamp(lead / map.length, 0, 1);
    let d = state.district; while (d < map.districts.length - 1 && f.z >= map.districts[d + 1].z0 + 5) d++;
    if (d !== state.district && state.noise < 100) { state.district = d; base = state.woken; clockT = 0; catches = 0; setHelp(); state.noise *= 0.5; emit('checkpoint', { district: d, x: f.x, z: f.z }); }
    if (state.noise >= 100) return caught();
    if (surface === 'step' || (door && f.z > door.z - 27)) return arrive();      // any closer and there would be no room left for another step
    if (sneezeMode === 'none' && f.z >= map.sneezeZ && district().id === 'hills') { sneezeMode = 'soon'; sneezeT = 0; }
    idlePreview();
  }
  // Snow sits loosely on a roof. Anything that stirs the house brings it down, once.
  function shake(f, loud, stirred) { const far = stirred ? 16 + loud * 22 : loud > 0.12 ? 8 + loud * 18 : 0, ids = []; if (far) near(f.x, f.z, far + 8, b => { if (ids.length < 14 && !flumped.has(b.id) && Math.hypot(b.x - f.x, b.z - f.z) < far + 6) { flumped.add(b.id); ids.push(b.id); } }); if (ids.length) emit('flump', { ids, x: f.x, z: f.z }); }
  function glide(dt) { if (!slip) return; slip.t += dt / 0.42; const f = state.feet[slip.foot], k = clamp(slip.t, 0, 1), e = 1 - (1 - k) ** 2; f.x = lerp(slip.x0, slip.x1, e); f.z = lerp(slip.z0, slip.z1, e); f.slide = 1 - k; if (k >= 1) { f.x = slip.x1; f.z = slip.z1; f.slide = 0; slip = null; if (!state.up) idlePreview(); } }
  // Trams already under or right beside the sock skid back out of the way.
  function blockRails(f) { for (const t of trams) { const r = railOf[t.i], s0 = footOnRail(r, f); if (!s0) continue; const half = map.trams[t.i].len / 2; if (t.s + half > s0[0] - 1 && t.s - half < s0[1] + 1) { t.s = t.s < (s0[0] + s0[1]) / 2 + 2 ? s0[0] - half - 1.5 : s0[1] + half + 1.5; t.v = 0; } } }
  function footOnRail(r, f) { let a = null, b = null, s = 0; for (let i = 1; i < r.path.length; i++) { const [ax, az] = r.path[i - 1], [bx, bz] = r.path[i], l = Math.hypot(bx - ax, bz - az); if (!(Math.min(az, bz) - 20 > f.z || Math.max(az, bz) + 20 < f.z || Math.min(ax, bx) - 12 > f.x || Math.max(ax, bx) + 12 < f.x)) for (let d = 0; d <= l; d += 1) { if (inFoot(f.x, f.z, f.yaw, ax + (bx - ax) * d / l, az + (bz - az) * d / l, 1.5)) { if (a === null) a = s + d; b = s + d; } } s += l; } return a === null ? null : [a, b]; }

  function caught() { state.phase = 'caught'; state.phaseT = 0; state.caughts++; state.stats.caught++; state.stats.streak = 0; catches++; state.woken = Math.max(state.woken, base + T.caughtMin); state.asleep = Math.max(0, people - state.woken); state.pose = POSES[(state.caughts - 1) % POSES.length]; state.held = false; state.pinch = false; const f = state.feet[1 - state.active]; emit('wake', { x: f.x, z: f.z, radius: 900, power: 1, people: 0 }); emit('caught', { pose: state.pose, x: f.x, z: f.z }); }
  function arrive() { state.phase = 'home'; state.phaseT = 0; state.noise = Math.min(state.noise, 60); state.progress = 1; const g = state.feet[state.active], h = state.feet[1 - state.active]; homeFrom = { x: g.x, z: g.z, tx: h.x + sideOf(state.active) * 17, tz: h.z, foot: state.active }; idlePreview(); emit('home', { x: h.x, z: h.z, woken: state.woken, steps: state.steps, silent: state.silent }); }

  // ---- one 1/120 second
  function tick() {
    const dt = STEP; tickN++; state.t += dt; state.phaseT += dt; sinceNoise += dt; state.creak = Math.max(0, state.creak - dt);
    moveTrams(dt); moveCats(dt); moveClock(dt);
    if (state.phase === 'caught') { glide(dt); const f = state.feet[state.active]; if (state.up) { f.vy = Math.max(-40, f.vy - 120 * dt); f.y += f.vy * dt; if (f.y <= 0) { f.y = 0; f.vy = f.vx = f.vz = 0; f.planted = true; state.up = state.falling = false; state.wobble = 0; } } if (state.phaseT >= T.caughtTime) { base = state.woken; wokeSet.clear(); state.phase = 'play'; state.phaseT = 0; load(state.district); state.noise = Math.min(30, 12 + 9 * (state.caughts - 1)); sinceNoise = 0; settled = false; } return; }
    if (state.phase === 'home') { const g = state.feet[homeFrom.foot], k = clamp((state.phaseT - 0.9) / 1.5, 0, 1), e = smooth(k); if (k > 0 && g.y >= 0) { g.x = lerp(homeFrom.x, homeFrom.tx, e); g.z = lerp(homeFrom.z, homeFrom.tz, e); const y = Math.sin(k * Math.PI) * 11; g.vy = (y - g.y) / dt; g.y = y; const was = g.planted; g.planted = k >= 1; if (g.planted && !was) { g.y = g.vy = 0; g.surface = 'step'; emit('land', { foot: homeFrom.foot, x: g.x, z: g.z, yaw: 0, surface: 'step', loud: 0, silent: true, hits: [], speed: 0 }); } } if (state.phaseT >= 5 && state.phaseT - dt < 5) emit('mum', { x: map.home.x, z: map.home.z }); return; }
    if (state.phase === 'title') { state.held = false; return; }
    state.stats.seconds += dt; W.tick(dt, emit); glide(dt);

    if (!wantHeld || !needRelease) held0 = 0; else if ((held0 += dt) > 0.4 && !strict) needRelease = false;      // a button that stays down is a wish, whenever it was pressed
    if (!wantHeld) needRelease = strict = false;
    const pressing = wantHeld && !needRelease && !slip; state.spent = strict;
    if (sneezeMode === 'soon') { sneezeT += dt; if (sneezeT > 0.35) { sneezeMode = 'on'; sneezeT = 0; state.sneeze = 0.35; emit('sneezeStart'); } state.held = false; }
    else if (sneezeMode === 'on') {                                              // ah... ah... A button that is already down counts, and works at once
      sneezeT += dt; needRelease = strict = false; state.pinch = wantHeld && sneezeT > 0.55; state.held = false; state.sneeze = clamp(state.sneeze + (state.pinch ? -0.27 : 0.15) * dt, 0, 1);
      if (state.sneeze <= 0) { sneezeMode = 'phew'; sneezeT = 0; state.pinch = false; if (wantHeld) needRelease = strict = true; emit('sneezeHeld'); }
      else if (state.sneeze >= 1) { sneezeMode = 'phew'; sneezeT = 0; state.pinch = false; state.sneeze = 0; state.stats.sneezed = true; const f = state.feet[1 - state.active]; emit('sneeze', { x: f.x, z: f.z }); makeNoise(58, f.x, f.z + 30, 'sneeze'); if (state.noise >= 100) return caught(); }
    } else if (sneezeMode === 'phew') { sneezeT += dt; state.held = false; if (sneezeT > 0.5) sneezeMode = 'done';       // then the foot is yours again. The press that held the sneeze has done its job: it must be let go before it can lift anything
    } else if (!state.up) { state.held = pressing; if (pressing) lift(); }
    if (state.up) air(dt, pressing); hush = state.up && !state.held ? 0.6 : Math.max(0, hush - dt);
    if (state.phase !== 'play') return;
    moveDogs(dt);
    if (sinceNoise > T.quietDelay && state.noise > 0 && !state.slipping) { const more = Math.min(treat, 7 * dt); treat -= more; state.noise = Math.max(0, state.noise - (T.quiet * dt + more) * (map.hard > 0 ? 0.65 : 1)); if (state.noise === 0 && !settled) { settled = true; emit('settle'); } }
    if (state.noise >= 100) caught();
  }

  function air(dt, pressing) {
    const f = state.feet[state.active]; state.airT += dt; liftT += dt;
    state.wobble = smooth((state.airT - T.wobbleFrom) / (T.wobbleTo - T.wobbleFrom));
    if (state.airT > T.wobbleTo && !state.slipping && pressing) {      // letting go in time is letting go in time
      state.slipping = true; emit('slip', { foot: state.active, x: f.x, z: f.z }); }
    if (!tottered && state.wobble > 0.3) { tottered = true; emit('totter', { foot: state.active, x: f.x, z: f.z }); }
    state.held = pressing && !state.slipping; if (f.y >= T.arm) armed = true; if (f.y >= T.hover - 2.5) peaked = true;
    back = !armed && (back || !pressing); state.twitch = back;                             // let go too soon: the foot thinks better of it and settles where it was
    if (back) { const want = -Math.min(24, 5 + f.y * 3.2); f.vy += (want - f.vy) * (1 - Math.exp(-13 * dt)); state.falling = false; }
    else if (state.held || (!peaked && !state.slipping)) {
      state.falling = false; fallT = 0; grace = 0;
      const bob = Math.sin(state.airT * 2.6) * 0.35, tall = tallIn(state.hits)[0], over = tall ? clamp(topOf(tall) + 2 - T.hover, 0, 11) : 0, want = clamp((T.hover + over + bob - f.y) * 5, -20, T.riseSpeed * spry), k = f.vy < -1 ? T.catchK : T.liftK * spry;
      f.vy += (want - f.vy) * (1 - Math.exp(-k * dt));
    } else {
      if (state.quiet && !state.slipping) grace = 3;      // a white print is a promise: whoever sleeps right on the edge of the ring sleeps on
      state.falling = true; if (f.vy > 0) f.vy *= Math.exp(-14 * dt);
      f.vy -= (T.fallA + T.fallJ * fallT) * H.fall * (state.slipping ? 1.35 : 1) * dt; fallT += dt;
    }
    if (state.held && armed) { const v = Math.hypot(aim.x - was.x, aim.z - was.z) / dt; drift += (v - drift) * (1 - Math.exp(-14 * dt)); stillT = drift < 5 ? Math.min(stillT + dt, T.steadyFrom + T.steadyFor) : Math.max(0, stillT - dt * 5); state.steady = smooth((stillT - T.steadyFrom) / T.steadyFor) * (1 - state.wobble); } was.x = aim.x; was.z = aim.z;
    predict(); seek(dt);
    swayAt(state.wobble, sw); const w = lerp(T.swing, T.follow, smooth(liftT / T.swingT)), tx = back ? from.x : aim.x + sw.x + W.wind - Math.sin(f.yaw) * skid + (state.falling ? mag.x : 0), tz = back ? from.z : aim.z + sw.z - Math.cos(f.yaw) * skid + (state.falling ? mag.z : 0);
    skid += (skidWant - skid) * (1 - Math.exp(-7 * dt));
    f.vx += (w * w * (tx - f.x) - 2 * w * f.vx) * dt; f.vz += (w * w * (tz - f.z) - 2 * w * f.vz) * dt; f.x += f.vx * dt; f.z += f.vz * dt;
    f.yaw += (yawFor(state.active, f.x) - f.yaw) * (1 - Math.exp(-6 * dt));
    const y0 = f.y; f.y += f.vy * dt;
    for (const q of map.wires) if (f.vy < 0 && f.y < q.y && y0 >= f.y && !twanged.has(q.id) && f.y < q.y && state.hits.some(h => h.type === 'wire' && h.id === q.id)) { const p = touchOf(q, f.x, f.z), ev = { id: q.id, x: p.x, z: p.z, woke: 0 }; twanged.add(q.id); emit('wire', ev); const last = events[events.length - 1], n = makeNoise(WIRE, p.x, p.z, 'wire'); last.woke = n; if (n > 0) sang = true; plucked = true; }
    if (f.y <= 0 && back) { Object.assign(f, { x: from.x, z: from.z, y: 0, vx: 0, vy: 0, vz: 0, planted: true }); state.up = state.held = state.twitch = false; state.airT = state.wobble = 0; idlePreview(); emit('twitch', { foot: state.active, x: f.x, z: f.z }); return; }
    if (f.y <= 0) { if (state.falling || f.vy < 0) land(); else f.y = 0; }
  }

  function moveTrams(dt) {
    for (const t of trams) {
      const r = railOf[t.i], m = map.trams[t.i], half = m.len / 2; let gap = 1e9, byFoot = false;
      if (Math.abs(t.z - state.feet[1 - state.active].z) < 90) for (const f of state.feet) { if (!f.planted) continue; const s = footOnRail(r, f); if (!s) continue; const d = s[0] - (t.s + half); if (d > -2 && d < gap) { gap = d; byFoot = true; } }
      for (const o of trams) if (o !== t && map.trams[o.i].rail === m.rail) { let d = o.s - t.s; if (d < 0) d += r.L; d -= m.len + 3; if (d < gap) { gap = d; byFoot = false; } }
      const want = gap < 1.5 ? 0 : Math.min(m.speed, Math.max(0, (gap - 1.5) * 1.5));
      t.v += clamp(want - t.v, -60 * dt, 7 * dt); t.braking = want < m.speed * 0.6; t.s += t.v * dt; if (t.s >= r.L) t.s -= r.L;
      if (byFoot && t.v < 0.5) { t.wait += dt; if (t.wait > 4.5 && t.dings < 2 && hush <= 0) { t.wait = 0.01; t.dings++; emit('tramBell', { id: t.id, x: t.x, z: t.z }); if (state.phase === 'play') makeNoise(3.5, t.x, t.z, 'tram'); } } else if (!byFoot) t.wait = t.dings = 0;
    }
    placeTrams();
  }
  function moveCats(dt) {
    const f = state.feet[state.active], over = state.up && state.phase === 'play' && f.y > 3, d = state.drop;
    for (const c of cats) {
      if (state.falling && c.mode !== 'bolt') continue;      // too late to run: he freezes and stares up. So an orange print over a cat is never suddenly free
      c.t += dt; const under = over && inFoot(d.x, d.z, d.yaw, c.x, c.z, 3);
      if (c.mode === 'sit') { c.seen = under ? c.seen + dt : 0; if (c.seen > 0.12) { c.mode = 'look'; c.t = 0; c.dir = c.x >= d.x ? 1 : -1; emit('catLook', { id: c.id, x: c.x, z: c.z }); } }
      else if (c.mode === 'look') { if (c.t > 0.55) { c.mode = 'walk'; c.t = 0; c.yaw = c.dir * Math.PI / 2; } }
      else if (c.mode === 'walk') { c.x += c.dir * 4.6 * dt; if (under) c.t = 0; if (c.t > 0.5) { c.mode = 'sit'; c.seen = 0; c.t = 0; } }
      else if (c.mode === 'bolt') { if (c.t < 1.3) { c.x += c.dir * 30 * dt; c.yaw = c.dir * Math.PI / 2; } else if (c.t > 3) { c.mode = 'sit'; c.seen = 0; } }
    }
  }
  function moveDogs(dt) {
    for (const g of dogs) {
      let d = 1e9; for (const f of state.feet) if (f.planted) d = Math.min(d, Math.hypot(Math.max(0, Math.abs(f.x - g.x) - 7), Math.max(0, Math.abs(f.z - g.z) - 16)));
      if (d > 16) g.barks = 0; const cross = g.closeBy = d < 11 && g.barks < 3;               // three barks, then he has made his point
      g.alert = clamp(g.alert + (sneezeMode === 'on' || sneezeMode === 'phew' ? 0 : cross ? 0.17 : -0.3) * dt, 0, 1);
      if (g.alert > 0.4 && g.lvl < 1) { g.lvl = 1; emit('dog', { id: g.id, level: 1, x: g.x, z: g.z }); } else if (g.alert < 0.3) g.lvl = 0;
      if (g.alert >= 1 && hush <= 0) {              // even a dog holds his breath while the foot is coming down
        g.alert = 0.5; g.lvl = 2; g.barks++; state.stats.dogs++; emit('dog', { id: g.id, level: 2, x: g.x, z: g.z }); makeNoise(6, g.x, g.z, 'dog'); }
    }
  }
  const CLOCK0 = 9, clockLevel = (t) => { const c = map.clock; if (!c || t < CLOCK0) return 0; const span = c.strikes * c.beat, k = (t - CLOCK0) % (span + c.every); return k < span + 0.3 ? Math.min(1, k * 6) : Math.max(0, 1 - (k - span - 0.3) * 2); };
  const inClock = () => map.clock && state.phase === 'play' && district().id === 'tramtown', maskIn = (h) => Math.max(inClock() ? clockLevel(clockT + h) : 0, W.maskIn(h));
  function moveClock(dt) {
    const c = map.clock; if (!inClock()) { state.mask = Math.max(0, state.mask - dt * 1.5, state.phase === 'play' ? W.maskIn(dt) : 0); return; }
    const was = clockT; clockT += dt; const first = CLOCK0, span = c.strikes * c.beat, cyc = span + c.every, u = clockT - first, k = u < 0 ? -1 : u % cyc; state.clockIn = u < 0 ? -u : k > span ? cyc - k : 0;
    if (u >= 0 && k < span) { const n = Math.floor(k / c.beat), pu = was - first; if (pu < 0 || Math.floor(pu / cyc) !== Math.floor(u / cyc) || Math.floor((pu % cyc) / c.beat) !== n) emit('clock', { n: n + 1, of: c.strikes, x: c.x, z: c.z }); }
    state.mask = Math.max(clockLevel(clockT), W.maskIn(dt));
  }

  toTitle();
  const api = {
    state, map, tune: T, step: STEP,
    setHeld(h) { wantHeld = !!h; },
    // Steering. aimTo takes a ground point for the foot, aimBy nudges it. Both respect the reach of the leg.
    aimTo(x, z) { if (state.up && !state.slipping && state.phase === 'play') { reachTo(x, z, aim); if (Math.hypot(aim.x - rest0.x, aim.z - rest0.z) > 1.5) state.aimed = true; } },
    skipCaught() { if (state.phase === 'caught' && state.phaseT > T.caughtSkip) state.phaseT = Math.max(state.phaseT, T.caughtTime - 0.25); },
    /** The nearest place the foot can really go. */
nearest(x, z) { return reachTo(x, z, { x: 0, z: 0 }); },
    /** The outline of everything the leg can reach right now, as ground points. */
    ring() { return cutRing(reachRing(state.feet[1 - state.active], state.active), DOOR); },
    canReach(x, z, slack = 9) { if (!state.up) return false; const o = clampReach(state.feet[1 - state.active], state.active, x, z, { x: 0, z: 0 }); return Math.hypot(o.x - x, o.z - z) <= slack; },
    /** A mouse points at an exact place, so there the magnet only straightens the sock. */
    precise(on) { precise = on; },
    /** How hard the leg is being asked for more than it has, 0 to 1. */
    strain(k, over = null) { state.strain = k; state.over = over; },
    aimBy(dx, dz) { api.aimTo(aim.x + dx, aim.z + dz); },
    get aim() { return aim; },
    tick,
    // Real seconds in, fixed ticks out. A heavy landing holds the world still for a blink.
    advance(dt, scale = 1) { let n = 0; if (freeze > 0) { const u = Math.min(freeze, dt); freeze -= u; dt -= u; } state.hitStop = freeze; acc += Math.min(dt, 0.25) * scale; while (acc >= STEP && n < 60) { acc -= STEP; tick(); n++; if (freeze > 0) { state.hitStop = freeze; acc = 0; break; } } return n; },
    drain() { const e = events; events = []; return e; },
    start, restart, toTitle, teleport, defaultSpot,
    /** Would a plain let-go here wake anybody? For level checks. */
    quietAt(x, z, yaw, foot, light, margin = 0.9, steady = 0) { const o = []; hitsAt(x, z, yaw, -1, o, T.skid, foot); if (o.some(h => h.type !== 'cat')) return false; const n = loudness(45.5, surfaceAt(x, z), [], false, 0, steady); return !sleepers(x, z, yaw, n < 0.6 ? 0 : T.hear * W.carry * T.light[light] * (1 + (map.hard || 0)) * Math.sqrt(n) + margin, LEN, RAD, []).length; },
    hitsAt: (x, z, yaw = 0, foot = state.active) => { const o = []; hitsAt(x, z, yaw, -1, o, 0, foot); return o; },
  };
  return api;
}
export default createSim;
