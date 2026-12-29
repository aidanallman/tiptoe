// Is aiming repeatable? node dev/aim.mjs
// spread: the same pointer, reached by five different ways (straight, from far left, from far right, from the very front, pressed in a hurry), how far apart do the feet land.
// nudge: the most the foot moves on the ground for ten pixels of pointer, anywhere in reach.
import * as THREE from 'three'; import { buildMap } from '../src/map/map.js'; import { createSim } from '../src/core/sim.js'; import { createRig } from '../src/camera.js';
globalThis.addEventListener ??= () => {}; const { createInput } = await import('../src/input.js');
export function stage(map, W, H, district = 1, wait = 1.5) {
  const on = {}, el = { addEventListener: (k, f) => { on[k] = f; }, getBoundingClientRect: () => ({ left: 0, top: 0, width: W, height: H }), setPointerCapture() {} }, sim = createSim(map), cam = new THREE.PerspectiveCamera(46, W / H, 1, 1600), rig = createRig(cam, map); rig.setAspect(W / H); sim.start(); sim.teleport(district); const input = createInput(el, cam, sim, { aim: rig.aimCamera });
  const run = (s, each) => { for (let i = 0; i < Math.round(s * 60); i++) { input.update(1 / 60); sim.advance(1 / 60, 1); rig.update(1 / 60, sim.state, sim.drain()); each?.(); } }, send = (k, type, x, y) => on[k]({ pointerId: 1, pointerType: type, button: 0, clientX: x, clientY: y, preventDefault() {} });
  const screen = (p, c = cam) => { const v = new THREE.Vector3(p.x, 0, p.z).project(c); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H }; }; run(wait); return { sim, run, send, screen, rig, input, cam };
}
export function measure(map, W, H, districts = [0, 1, 2, 3]) {
  let spread = 0, nudge = 0, still = 0, off = 0, n = 0;
  for (const d of districts) {
    const g0 = stage(map, W, H, d), R = g0.sim.state.reach, spots = []; for (let k = 0; k < 9; k++) { const a = k * 2.4, r = Math.sqrt(k / 9) * 0.92; spots.push(g0.screen({ x: R.x + Math.cos(a) * r * R.rx, z: R.z + Math.sin(a) * r * R.rz }, g0.rig.aimCamera(g0.sim.state))); }
    for (const p of spots) { const lands = [];
      for (const way of [[], [[-260, 0]], [[260, 40]], [[0, 230]], [[-120, -200], [200, 200]], 'hurry']) {
        const g = stage(map, W, H, d, way === 'hurry' ? 0.2 : 1.5), list = way === 'hurry' ? [] : way, s = list.length ? { x: p.x + list[0][0], y: p.y + list[0][1] } : p; g.send('pointerdown', 'mouse', s.x, s.y); g.run(0.6);
        for (const q of [...list.slice(1), [0, 0]]) { for (let i = 1; i <= 10; i++) { g.send('pointermove', 'mouse', s.x + (p.x + q[0] - s.x) * i / 10, s.y + (p.y + q[1] - s.y) * i / 10); g.run(1 / 60); } s.x = p.x + q[0]; s.y = p.y + q[1]; g.run(0.5); }
        g.run(0.6); const a = { ...g.sim.aim }; g.run(0.5, () => { still = Math.max(still, Math.hypot(g.sim.aim.x - a.x, g.sim.aim.z - a.z)); }); const q = g.screen(g.sim.state.drop); if (!g.input.over) off = Math.max(off, Math.hypot(q.x - p.x, q.y - p.y)); lands.push(a); n++; }
      for (const a of lands) for (const b of lands) spread = Math.max(spread, Math.hypot(a.x - b.x, a.z - b.z)); }
    const g = stage(map, W, H, d); const c = g.screen(g.sim.state.reach, g.rig.aimCamera(g.sim.state)); g.send('pointerdown', 'mouse', c.x, c.y); g.run(0.8);
    for (let y = 40; y < H - 10; y += 46) for (let x = 60; x < W - 50; x += 74) { const one = []; for (const [ax, ay] of [[0, 0], [10, 0], [0, 10], [7, 7]]) { g.send('pointermove', 'mouse', x + ax, y + ay); g.input.update(1 / 60); one.push({ ...g.sim.aim }); } for (let i = 1; i < 4; i++) { const m = Math.hypot(one[i].x - one[0].x, one[i].z - one[0].z); if (m > nudge) { nudge = m; measure.at = [d, x, y, i]; } } }
  }
  return { spread, nudge, still, off, n };
}
if (process.argv[1]?.endsWith('aim.mjs')) { const map = buildMap(7); for (const [W, H] of [[1280, 720], [1440, 900], [900, 860]]) { const r = measure(map, W, H); console.log(W, H, 'landings', r.n, '| same pointer, apart by at most', r.spread.toFixed(2), '| still pointer, foot moved', r.still.toFixed(3), '| ten pixels move the foot at most', r.nudge.toFixed(1), measure.at.join(','), '| print off the pointer px', r.off.toFixed(1)); } }
