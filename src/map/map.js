// buildMap(seed): the whole sleeping city as plain data. Pure and deterministic.
// Building yaw follows three.js rotation.y: w runs along local x, d along local z, and the front door faces local +z.
// Beyond the contract: boats [{id,x,z,yaw,len,w}], bridges [{id,x,z,yaw,len,w,main}] (also listed in props), rails [{path,w}],
// route [{pad,foot,x,z,alts:[{pad,x,z}]}], people (total), sneezeZ, clock.building (index into buildings), wires[].kind 'power' | 'washing',
// home {x,z,w,d,h,doorX,doorZ,doorW,doorH}: the cottage as big as a mountain. Pads also carry x,z,w,l,yaw. Pad type 'step' is the doorstep.
import { GARDENS, townKey } from './gardens.js'; import { sole, clampReach, plainRing, STEADY } from '../core/foot.js';
import { rng, inPoly, rectPoly, pathLength, alongPath, clamp, rectsOverlap } from './geom.js';
import { districtsFor, planFor } from './route.js';

const X0 = -264, X1 = 264, Z0 = -280, Z1 = 1420, W = X1 - X0, H = Z1 - Z0;
const FREE = 0, STREET = 1, PAD = 2, WATER = 3, BUILT = 4;
const NEAR = 74;                      // inside this the houses are toy-town small, outside they are bigger blocks

export function buildMap(seed = 7, { night = 1, plan = planFor(night), sweep = null } = {}) {
  const DISTRICTS = districtsFor(plan); seed += (plan.deal || 0) * 100;
  let R = rng(seed); const local = (i, j = 0) => { R = rng((seed * 7919 + i * 104729 + j * 1299709) >>> 0); }, grid = new Uint8Array(W * H);
  const length = DISTRICTS[DISTRICTS.length - 1].z1;
  const map = { seed, night, weather: plan.weather, mirror: false, hard: plan.hard || 0, puddles: [], gardens: [], work: 0, length, spawn: [{ x: 11, z: 22 }, { x: -11, z: 6 }], districts: [], streets: [], pads: [], water: [], buildings: [], lamps: [], trees: [], props: [], trams: [], rails: [], cats: [], dogs: [], wires: [], boats: [], bridges: [], route: [], clock: null, home: { x: 0, z: length + 95, w: 210, d: 110, h: 190, doorX: 0, doorZ: length + 40, doorW: 62, doorH: 138 }, sneezeZ: 0 };

  const cellAt = (x, z) => { const i = Math.floor(x - X0), j = Math.floor(z - Z0); return i < 0 || j < 0 || i >= W || j >= H ? 255 : grid[j * W + i]; };
  const each = (x0, z0, x1, z1, fn) => { for (let j = Math.max(0, Math.floor(z0 - Z0)); j <= Math.min(H - 1, Math.floor(z1 - Z0)); j++) for (let i = Math.max(0, Math.floor(x0 - X0)); i <= Math.min(W - 1, Math.floor(x1 - X0)); i++) fn(i + X0 + 0.5, j + Z0 + 0.5, j * W + i); };
  function stampLine(pts, w, code, over) {
    for (let k = 1; k < pts.length; k++) {
      const [ax, az] = pts[k - 1], [bx, bz] = pts[k], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1, r = w / 2;
      each(Math.min(ax, bx) - r, Math.min(az, bz) - r, Math.max(ax, bx) + r, Math.max(az, bz) + r, (x, z, i) => {
        const t = clamp(((x - ax) * dx + (z - az) * dz) / L2, 0, 1), ex = x - ax - dx * t, ez = z - az - dz * t;
        if (ex * ex + ez * ez <= r * r && (over || grid[i] === FREE)) grid[i] = code;
      });
    }
  }
  function stampPoly(poly, code, over, grow = 0) {
    const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]);
    each(Math.min(...xs) - grow, Math.min(...zs) - grow, Math.max(...xs) + grow, Math.max(...zs) + grow, (x, z, i) => {
      if (!over && grid[i] !== FREE) return;
      if (inPoly(poly, x, z) || (grow && [[grow, 0], [-grow, 0], [0, grow], [0, -grow]].some(o => inPoly(poly, x + o[0], z + o[1])))) grid[i] = code;
    });
  }
  // Can a w by d rectangle stand here? Samples the grid on a half unit lattice.
  function fits(x, z, w, d, yaw) {
    const s = Math.sin(yaw), c = Math.cos(yaw), hw = w / 2 - 0.35, hd = d / 2 - 0.35, nx = Math.ceil(hw * 2 / 0.9), nz = Math.ceil(hd * 2 / 0.9);
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const u = -hw + (2 * hw * i) / nx, v = -hd + (2 * hd * j) / nz; if (cellAt(x + u * c + v * s, z - u * s + v * c) !== FREE) return false; }
    return true;
  }
  const districtAt = (z) => (z < 260 ? 'oldtown' : z < 520 ? 'canals' : z < 780 ? 'tramtown' : z < 1040 ? 'hills' : 'home');
  const PEOPLE = { house: [1, 4], terrace: [2, 5], shop: [1, 3], tower: [8, 22], church: [0, 1], clock: [1, 1], factory: [0, 2], barn: [0, 1] };
  function build(kind, x, z, w, d, h, yaw, force) {
    if (!force && !fits(x, z, w, d, yaw)) return null;
    if (force && map.pads.some(p => rectsOverlap(x, z, w / 2 + 0.5, d / 2 + 0.5, yaw, p.x, p.z, p.w / 2, p.l / 2, p.yaw))) throw new Error('landmark on a pad: ' + kind + ' ' + x + ',' + z);
    const p = PEOPLE[kind], far = Math.abs(x) > NEAR || z < -20 || z > length + 20;
    const b = { id: map.buildings.length, x: +x.toFixed(2), z: +z.toFixed(2), w: +w.toFixed(2), d: +d.toFixed(2), h: +h.toFixed(2), yaw: +yaw.toFixed(4), kind, people: Math.round(R.range(p[0], p[1]) * (far ? 1.6 : 1)), hue: +R().toFixed(3) };
    if (far) b.far = true;
    map.buildings.push(b); stampPoly(rectPoly(x, z, w - 0.3, d - 0.3, yaw), BUILT, true); return b;
  }

  // 1. Pads, water, rails: the authored bones.
  let foot = 1;
  for (const D of DISTRICTS) {
    local(1, D.z0); const cp = [], start = map.route.length;
    if (D.spawn) { const [t, x, z, w, l, yaw] = D.spawn, poly = rectPoly(x, D.z0 + z, w, l, yaw); map.pads.push({ id: 'spawn', type: t, poly, x, z: D.z0 + z, w, l, yaw }); stampPoly(poly, PAD, true, 0.6); }
    for (const c of D.canals || []) {
      const pts = c.pts.map(p => [p[0], p[1] + D.z0]), left = [], right = [];
      pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; left.push([p[0] + nx * c.w / 2, p[1] + nz * c.w / 2]); right.unshift([p[0] - nx * c.w / 2, p[1] - nz * c.w / 2]); });
      const poly = [...left, ...right]; map.water.push({ poly, pts, w: c.w, main: !!c.main }); stampPoly(poly, WATER, true);
    }
    D.pads.forEach(([role, type, x, lz, w, l, yaw, ex = {}], n) => {
      const z = lz + D.z0, id = ex.id, pad = { id, type, poly: rectPoly(x, z, w, l, yaw), x, z, w, l, yaw, district: D.id, main: role === 'at' };
      map.pads.push(pad);
      if (type !== 'water') stampPoly(pad.poly, PAD, true, 0.6);
      if (role === 'at') { map.route.push({ pad: id, foot, x: x + (ex.at?.[0] || 0), z: z + (ex.at?.[1] || 0), alts: [] }); foot = 1 - foot; } else map.route[map.route.length - 1].alts.push({ pad: id, x, z });
      if (ex.cat) map.cats.push({ id: 'cat' + map.cats.length, x: x + ex.cat[0], z: z + ex.cat[1] });
      if (ex.dog) map.dogs.push({ id: 'dog' + map.dogs.length, x: x + ex.dog[0], z: z + ex.dog[1] });
      if (type === 'carpark') for (let r = 0; r < 2; r++) for (let k = 0; k < Math.floor(l / 4.2); k++) if (R() < 0.8) map.props.push({ kind: 'car', x: +(x + (r ? 1 : -1) * (w / 2 - 2.4)).toFixed(2), z: +(z - l / 2 + 2.6 + k * 4.2).toFixed(2), yaw: 1.5708, hue: +R().toFixed(2) });
    });
    for (const c of D.cats) map.cats.push({ id: 'cat' + map.cats.length, x: c[0], z: c[1] + D.z0 });
    for (const c of D.dogs) map.dogs.push({ id: 'dog' + map.dogs.length, x: c[0], z: c[1] + D.z0 });
    for (const w of D.wires || []) map.wires.push({ id: 'wire' + map.wires.length, ax: w[0], az: w[1] + D.z0, bx: w[2], bz: w[3] + D.z0, y: w[4], kind: D.id === 'hills' ? 'washing' : 'power' });
    for (const b of D.bridges || []) map.bridges.push({ id: 'bridge' + map.bridges.length, x: b[0], z: b[1] + D.z0, len: b[2], w: b[3], yaw: b[4], main: true });
    for (const b of D.boats || []) map.boats.push({ id: 'boat' + map.boats.length, x: b[0], z: b[1] + D.z0, yaw: b[2], len: 6.5, w: 2.4 });
    if (D.sneezeAt) map.sneezeZ = D.z0 + D.sneezeAt;
    D.start = start;
  }
  // 2. Rails and trams.
  for (const D of DISTRICTS) for (const r of D.rails || []) {
    const path = r.pts.map(p => [p[0], p[1] + D.z0]), L = pathLength(path), railId = map.rails.length;
    map.rails.push({ path, w: 5 }); map.streets.push({ pts: path, w: 6, kind: 'rail' }); stampLine(path, 7, STREET);
    for (let k = 0; k < r.trams; k++) map.trams.push({ id: 'tram' + map.trams.length, rail: railId, path, len: r.len, speed: r.speed, phase: +(k / r.trams).toFixed(3), gap: +(L / r.trams / r.speed).toFixed(2) });
  }

  local(5);
  // 3. Streets: a main street strung through the squares, then a hand-wobbled lattice.
  const wob = (a, b) => { const p1 = R() * 6.28, p2 = R() * 6.28; return (t) => Math.sin(t * 0.021 + p1) * a + Math.sin(t * 0.057 + p2) * b; };
  const street = (pts, w, kind) => { const clean = pts.map(p => [+p[0].toFixed(2), +p[1].toFixed(2)]); map.streets.push({ pts: clean, w, kind }); stampLine(clean, w + 1, STREET); };
  // Lay a street, but break it wherever it would run lengthwise down a canal.
  const dryStreet = (pts, w, kind) => {
    let run = [], wet = 0;
    for (const p of pts) { if (cellAt(p[0], p[1]) === WATER) wet++; else { if (wet > 2) { run.length -= Math.min(run.length, wet); if (run.length > 1) street(run, w, kind); run = []; } wet = 0; } run.push(p); }
    if (wet > 2) run.length -= Math.min(run.length, wet);
    if (run.length > 1) street(run, w, kind);
  };
  const kindAt = (z) => (z < 520 ? 'cobble' : z < 1000 ? 'asphalt' : 'path');
  const centre = (z) => { let a = { x: 0, z: -40 }, b = a; for (const r of map.route) { b = r; if (r.z > z) break; a = r; } const t = b.z === a.z ? 0 : clamp((z - a.z) / (b.z - a.z), 0, 1); return a.x + (b.x - a.x) * t; };
  { const pts = []; for (let z = Z0; z <= length + 10; z += 9) pts.push([z < 0 ? Math.sin(z * 0.03) * 9 : centre(z) * 0.8, z]);
    for (const D of [[Z0, 340], [470, 1000], [1000, length + 10]]) street(pts.filter(p => p[1] >= D[0] - 9 && p[1] <= D[1]), 6, D[0] < 300 ? 'cobble' : D[0] < 1000 ? 'asphalt' : 'path'); }
  for (const c of map.water) for (const s of [1, -1]) {          // quays along every canal
    const pts = c.pts.map((p, i) => { const a = c.pts[Math.max(0, i - 1)], b = c.pts[Math.min(c.pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + ((b[1] - a[1]) / l) * s * (c.w / 2 + 1.8), p[1] - ((b[0] - a[0]) / l) * s * (c.w / 2 + 1.8)]; });
    street(pts, 3.2, 'cobble');
  }
  for (const x of [-230, -186, -142, -106, -72, -46, 46, 72, 106, 142, 186, 230]) {
    const w = wob(Math.abs(x) < 60 ? 5 : 9, 2.5), near = Math.abs(x) < NEAR + 6;
    let pts = []; for (let z = Z0; z <= Z1; z += 10) { if (z > length + 10 && Math.abs(x) < 130) continue; pts.push([x + w(z), z]); }
    for (let k = 0; k < pts.length - 1; k += 13) dryStreet(pts.slice(k, k + 14), near ? 5 : 5.5, kindAt(pts[k][1]));
  }
  for (let z = Z0 + 14; z < Z1; z += R.range(34, 44)) {
    if (z > length + 6 && z < length + 160) continue;
    const w = wob(6, 3), hills = z > 780, pts = []; for (let x = X0; x <= X1; x += 11) pts.push([x, z + w(x)]);
    if (hills && R() < 0.3) continue;
    street(pts, 5, kindAt(z));
  }

  // 4. Landmarks.
  for (const D of DISTRICTS) {
    if (D.clock) { const [x, z, w, d, h, yaw] = D.clock; const b = build('clock', x, z + D.z0, w, d, h, yaw, true); map.clock = { x, z: z + D.z0, w, d, h, building: b.id, strikes: 9, beat: 1.25, every: 24 }; }
    for (const [k, x, z, w, d, h, yaw] of D.buildings) build(k, x, z + D.z0, w, d, h, yaw, true);
  }

  // 5. Houses: rows shoulder to shoulder, facing whatever they stand beside.
  function row(pts, off, side) {
    local(2, Math.round(pts[0][0] * 3 + pts[0][1] * 7) * 4 + side);
    const L = pathLength(pts); let s = R.range(0, 3);
    while (s < L - 3) {
      const p0 = alongPath(pts, s), far = Math.abs(p0.x) > NEAR || p0.z < -20 || p0.z > length + 20, dist = districtAt(p0.z);
      const loose = dist === 'hills' || dist === 'home';
      let w = far ? R.range(9, 15) : R.range(5, 8), d = far ? R.range(8, 11) : R.range(5, 7.4), h = R.range(4.2, 7) + (dist === 'canals' ? 1.6 : 0) + (dist === 'tramtown' ? 0.9 : 0) + (far ? 1.5 : 0);
      if (loose) { h = R.range(4, 5.6); }
      const p = alongPath(pts, s + w / 2), nx = Math.cos(p.yaw) * side, nz = -Math.sin(p.yaw) * side, yaw = Math.atan2(-nx, -nz);
      const r = R(); let kind = loose ? 'house' : r < 0.62 ? 'terrace' : r < 0.8 ? 'shop' : 'house';
      if (!loose && R() < (far ? 0.035 : 0.012)) { kind = 'tower'; w = d = far ? 10 : 7.4; h = R.range(14, far ? 26 : 19); }
      const cx = p.x + nx * (off + d / 2), cz = p.z + nz * (off + d / 2);
      if (build(kind, cx, cz, w, d, h, yaw)) s += w + (loose ? R.range(2.5, 7) : R() < 0.12 ? 1.6 : 0);
      else s += 1.6;
    }
  }
  for (const p of map.pads) if (!['water', 'hay', 'field'].includes(p.type)) { const q = p.poly; row([...q, q[0]], 1.1, inPoly(q, q[0][0] + 0.01, q[0][1]) ? 1 : 1); row([q[0], ...[...q].reverse()], 1.1, -1); }
  const near = map.streets.filter(s => s.kind !== 'rail'), rails = map.streets.filter(s => s.kind === 'rail');
  for (const s of [...rails, ...near]) for (const side of [1, -1]) row(s.pts, s.w / 2 + 0.7, side);
  // Leftover pockets: small back houses or a tree in the courtyard.
  for (let z = Z0 + 6; z < Z1 - 6; z += 6.5) for (let x = X0 + 6; x < X1 - 6; x += 6.5) {
    local(3, Math.round(z * 1000 + x));
    const px = x + R.range(-1.6, 1.6), pz = z + R.range(-1.6, 1.6), far = Math.abs(px) > NEAR || pz < -20 || pz > length + 20, hills = pz > 780;
    if (Math.abs(px) < 118 && pz > length + 10 && pz < length + 175) continue;                  // room for the cottage
    if (!far && !hills && R() < 0.75 && build('house', px, pz, R.range(4.6, 5.6), R.range(4.6, 5.6), R.range(3.8, 5.4), R.pick([0, 1.5708]) + R.range(-0.12, 0.12))) continue;
    if (cellAt(px, pz) === FREE && R() < (hills ? 0.4 : 0.34)) { const r = R.range(1.1, 2.3) * (hills ? 1.15 : 1); map.trees.push({ x: +px.toFixed(2), z: +pz.toFixed(2), r: +r.toFixed(2), h: +(r * R.range(2.1, 3.1)).toFixed(2) }); }
  }

  // 5b. A quiet way on, always. From every place on the walk at least one of the next landings has no bed inside the ring of a plain let-go.
  // Where the houses stand too close, a few of them give way to a garden.
  { const saved = GARDENS[townKey(map.buildings)], SOFTER = sweep || saved ? Math.sqrt(1 - STEADY) + 0.04 : 0.95, ROOM = { oldtown: 5, canals: 2.6, tramtown: 3.3, hills: 2.6, home: 2.6 }, FIXED = new Set(['clock', 'church', 'tower', 'factory', 'barn']), gone = new Set(), rows = new Map(); map.buildings.forEach(b => { const k = Math.floor(b.z / 20); if (!rows.has(k)) rows.set(k, []); rows.get(k).push(b); });
    const beds = (x, z, yaw, far) => { const out = [], n = Math.sin(yaw), c = Math.cos(yaw), k0 = Math.floor(z / 20); for (let k = k0 - 2; k <= k0 + 2; k++) for (const b of rows.get(k) || []) { map.work++; if (gone.has(b.id) || !b.people) continue; const dx = b.x - x, dz = b.z - z, u = clamp(dx * n + dz * c, -10.5, 10.5); if (Math.hypot(dx - n * u, dz - c * u) - 6.5 - Math.min(b.w, b.d) / 2 < far) out.push(b); } return out; };
    map.route.slice(0, -1).forEach((r, i) => { const nx = map.route[i + 1]; for (const st of [r, ...r.alts]) {
      let best = null; for (const t of [nx, ...nx.alts]) { const pad = map.pads.find(p => p.id === t.pad); if (pad.type === 'step') { best = null; break; } const c = clampReach(st, nx.foot, t.x, t.z), yaw = clamp((t.x - st.x) * 0.006, -0.22, 0.22); if (Math.hypot(c.x - t.x, c.z - t.z) > 2) continue;
        const list = beds(t.x, t.z, yaw, Math.max(plainRing(pad.type, districtAt(t.z)), plainRing(pad.type, districtAt(st.z))) * (1 + map.hard) * SOFTER + ROOM[districtAt(t.z)]), cost = list.length + list.filter(b => FIXED.has(b.kind)).length * 100; if (!best || cost < best.cost) best = { cost, list }; }
      if (best) for (const b of best.list) if (!FIXED.has(b.kind)) { gone.add(b.id); map.gardens.push([b.x, b.z]); } else b.people = 0; } });
    // 5c. And off the walk too. From every place a foot can stand there must be a landing that costs nothing to somebody who waits a moment. Finding out which houses
    // stand in the way takes seconds, so dev/gardens.mjs does it ahead of time and writes the answer down. A town the list was not made for keeps the walk only.
    { const list = sweep ? sweep({ map, beds, gone, FIXED, districtAt, length }) : saved || ''; let id = 0; if (sweep) return list;
      for (const step of list.split(' ')) { if (!step) continue; id += parseInt(step, 36); const b = map.buildings[id]; if (FIXED.has(b.kind)) b.people = 0; else if (!gone.has(id)) { gone.add(id); map.gardens.push([b.x, b.z]); } } }
    // 5d. The garden in front of the cottage. From the gate to the door nobody lives within earshot, so the last steps are a held breath and never a trap.
    { const D = map.pads.find(p => p.type === 'step'); for (const b of map.buildings) if (b.z > D.z - 104 && Math.abs(b.x) < 84 && !gone.has(b.id)) { gone.add(b.id); map.gardens.push([b.x, b.z]); } for (const k of ['cats', 'dogs']) map[k] = map[k].filter(c => c.z < D.z - 66); }
    if (gone.size) { const clock = map.clock && map.buildings[map.clock.building]; map.buildings = map.buildings.filter(b => !gone.has(b.id)); map.buildings.forEach((b, i) => { b.id = i; }); if (clock) map.clock.building = clock.id; }
    local(7); for (const [x, z] of map.gardens) { if (R() < 0.45 || map.pads.some(p => Math.abs(p.x - x) < 40 && Math.abs(p.z - z) < 40 && inPoly(p.poly, x, z))) continue; const q = R.range(1, 1.6); map.trees.push({ x: +x.toFixed(2), z: +z.toFixed(2), r: +q.toFixed(2), h: +(q * R.range(1.7, 2.3)).toFixed(2) }); }
  }
  local(4);
  // 6. Dressing: lamps on kerbs, trees at park edges, benches, bales, bridges.
  for (const s of map.streets) {
    if (s.w < 3) continue; const L = pathLength(s.pts); let k = 0;
    for (let d = 6; d < L; d += 21) { const p = alongPath(s.pts, d), side = k++ % 2 ? 1 : -1, x = p.x + Math.cos(p.yaw) * side * (s.w / 2 + 0.1), z = p.z - Math.sin(p.yaw) * side * (s.w / 2 + 0.1), c = cellAt(x, z); if (c !== WATER && c !== BUILT && c !== 255 && !inAnyPad(x, z)) map.lamps.push({ x: +x.toFixed(2), z: +z.toFixed(2), h: 4.2 }); }
  }
  function inAnyPad(x, z, m = 0) { return map.pads.some(p => Math.abs(p.x - x) < 48 && Math.abs(p.z - z) < 48 && inPoly(p.poly, x, z)); }
  for (const p of map.pads) {
    const q = p.poly, soft = ['park', 'grass', 'field'].includes(p.type);
    if (p.type === 'water') continue;
    for (const [cx, cz] of q) { const x = p.x + (cx - p.x) * 0.96, z = p.z + (cz - p.z) * 0.97; if (!soft) map.lamps.push({ x: +x.toFixed(2), z: +z.toFixed(2), h: 4.6 }); else if (R() < 0.75) map.trees.push({ x: +x.toFixed(2), z: +z.toFixed(2), r: 1.6, h: 4.4 }); }
    const kinds = { square: ['bench', 'stall'], park: ['bench'], hay: ['bale', 'bale', 'bale'], mattress: ['mattress', 'mattress'], sand: [], step: [] }[p.type] || [];
    for (const k of kinds) { const e = R.pick([-1, 1]); map.props.push({ kind: k, x: +(p.x + e * (p.w / 2 - 1.2)).toFixed(2), z: +(p.z + R.range(-0.4, 0.4) * p.l).toFixed(2), yaw: 1.5708 * e }); }
  }
  // A street bridge wherever a street crosses a canal.
  for (const s of map.streets) if (s.w >= 5) for (const c of map.water) for (let i = 1; i < s.pts.length; i++) for (let j = 1; j < c.pts.length; j++) {
    const [ax, az] = s.pts[i - 1], [bx, bz] = s.pts[i], [cx, cz] = c.pts[j - 1], [dx, dz] = c.pts[j], den = (bx - ax) * (dz - cz) - (bz - az) * (dx - cx); if (Math.abs(den) < 1e-6) continue;
    const t = ((cx - ax) * (dz - cz) - (cz - az) * (dx - cx)) / den, u = ((cx - ax) * (bz - az) - (cz - az) * (bx - ax)) / den; if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
    const sin = Math.abs(den) / (Math.hypot(bx - ax, bz - az) * Math.hypot(dx - cx, dz - cz)); if (sin < 0.5) continue;
    const x = ax + (bx - ax) * t, z = az + (bz - az) * t; if (map.bridges.some(b => Math.hypot(b.x - x, b.z - z) < 12) || map.pads.some(p => inPoly(p.poly, x, z))) continue;
    map.bridges.push({ id: 'bridge' + map.bridges.length, x: +x.toFixed(2), z: +z.toFixed(2), len: +(c.w / sin + 3).toFixed(2), w: s.w, yaw: +Math.atan2(bx - ax, bz - az).toFixed(4) });
  }
  for (const b of map.bridges) map.props.push({ kind: 'bridge', x: b.x, z: b.z, yaw: b.yaw, len: b.len, w: b.w, id: b.id });
  for (const b of map.boats) map.props.push({ kind: 'boat', x: b.x, z: b.z, yaw: b.yaw, id: b.id });

  // 7. Checkpoints. The first route pad of a district plus the last pad of the one before.
  for (const D of DISTRICTS) {
    const i = D.start, a = map.route[i], prev = map.route[i - 1];
    const cp = [null, null];
    if (!prev) { cp[0] = { ...map.spawn[0] }; cp[1] = { ...map.spawn[1] }; }
    else { cp[prev.foot] = { x: prev.x, z: prev.z }; cp[a.foot] = { x: a.x, z: a.z }; }
    map.districts.push({ id: D.id, z0: D.z0, z1: D.z1, checkpoint: cp });
  }
  map.people = map.buildings.reduce((n, b) => n + b.people, 0);
  // 8. A wet night leaves puddles on the stones, always with a dry way round.
  if (plan.weather === 'storm') for (const p of map.pads) {
    if (!['square', 'carpark'].includes(p.type) || p.id === 'spawn') continue; local(6, Math.round(p.z * 10 + p.x)); const way = map.route.find(r => r.pad === p.id) || p, foot = map.route.find(r => r.pad === p.id || r.alts.some(a => a.pad === p.id))?.foot ?? 0;
    for (let k = 0, got = 0; k < 40 && got < 2; k++) { const r = R.range(2.2, 4), u = R.range(-1, 1) * (p.w / 2 - r * 0.6), v = R.range(-1, 1) * (p.l / 2 - r), s = Math.sin(p.yaw), c = Math.cos(p.yaw), x = p.x + u * c + v * s, z = p.z - u * s + v * c;
      if (sole((x - way.x) * (foot === 0 ? 1 : -1), z - way.z) < r + 1.6 || map.puddles.some(q => Math.hypot(q.x - x, q.z - z) < q.r + r + 1)) continue; map.puddles.push({ x: +x.toFixed(2), z: +z.toFixed(2), r: +r.toFixed(2) }); got++; }
  }
  if (plan.mirror) flip(map);
  return map;
}
// The whole town left to right. Feet swap sides, so the walk is exactly as fair as before. The cottage stays: it is home.
function flip(map) {
  const seen = new Set(), line = (a) => { if (seen.has(a)) return a; seen.add(a); for (const p of a) p[0] = -p[0]; return a; }, turn = (o) => { o.x = -o.x; if (o.yaw) o.yaw = -o.yaw; return o; };
  map.mirror = true; map.spawn = [turn(map.spawn[1]), turn(map.spawn[0])];
  for (const p of map.pads) { turn(p); line(p.poly).reverse(); }
  for (const w of map.water) { line(w.poly).reverse(); line(w.pts); }
  for (const l of [map.buildings, map.lamps, map.trees, map.props, map.cats, map.dogs, map.boats, map.bridges, map.puddles]) l.forEach(turn);
  for (const s of map.streets) line(s.pts); for (const r of map.rails) line(r.path); for (const t of map.trams) line(t.path);
  for (const g of map.gardens) g[0] = -g[0];
  for (const w of map.wires) [w.ax, w.az, w.bx, w.bz] = [-w.bx, w.bz, -w.ax, w.az];
  for (const r of map.route) { r.foot = 1 - r.foot; r.x = -r.x; r.alts.forEach(turn); }
  if (map.clock) turn(map.clock); for (const d of map.districts) d.checkpoint = [turn(d.checkpoint[1]), turn(d.checkpoint[0])];
}
export default buildMap;
