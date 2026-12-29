// Real pointer events on a pretend canvas, through the real camera: does the print follow the finger?
import test from 'node:test'; import assert from 'node:assert/strict'; import * as THREE from 'three';
import { buildMap } from '../../src/map/map.js'; import { createSim } from '../../src/core/sim.js'; import { createRig } from '../../src/camera.js';
globalThis.addEventListener ??= () => {}; const { createInput } = await import('../../src/input.js'); const map = buildMap(7);
function stage(W, H, district = 1) {
  const on = {}, el = { addEventListener: (k, f) => { on[k] = f; }, getBoundingClientRect: () => ({ left: 0, top: 0, width: W, height: H }), setPointerCapture() {} }, sim = createSim(map), cam = new THREE.PerspectiveCamera(46, W / H, 1, 1600), rig = createRig(cam, map); rig.setAspect(W / H); sim.start(); sim.teleport(district); const input = createInput(el, cam, sim, { aim: rig.aimCamera });
  const run = (s) => { for (let i = 0; i < s * 60; i++) { input.update(1 / 60); sim.advance(1 / 60, 1); rig.update(1 / 60, sim.state, sim.drain()); } }, send = (k, type, x, y) => on[k]({ pointerId: 1, pointerType: type, button: 0, clientX: x, clientY: y, preventDefault() {} });
  const screen = (p) => { const v = new THREE.Vector3(p.x, 0, p.z).project(cam); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H }; }; run(1.5); return { sim, run, send, screen };
}
test('a finger that turns round after stretching too far moves the print at once', () => {
  for (const [ox, oy] of [[175, 105], [-190, 60], [60, 230], [-40, -260]]) for (const jumps of [1, 12]) for (const step of [0, 1]) {
    const g = stage(390, 844); if (step) { g.send('pointerdown', 'touch', 195, 500); g.run(1.2); g.send('pointerup', 'touch', 195, 500); g.run(3); } g.send('pointerdown', 'touch', 195, 500); g.run(1); const first = g.screen(g.sim.aim);
    for (let i = 1; i <= jumps; i++) { g.send('pointermove', 'touch', 195 + ox * i / jumps, 500 + oy * i / jumps); g.run(0.02); }
    const far = g.screen(g.sim.aim), l = Math.hypot(ox, oy); assert.ok((far.x - first.x) * ox + (far.y - first.y) * oy > 0, 'follows ' + [ox, oy, jumps, step]);
    g.send('pointermove', 'touch', 195 + ox - ox / l * 30, 500 + oy - oy / l * 30); const back = g.screen(g.sim.aim), moved = -((back.x - far.x) * ox + (back.y - far.y) * oy) / l; assert.ok(moved > 12, 'turned back only ' + moved.toFixed(1) + ' px for ' + [ox, oy, jumps, step]);
  }
});
test('a mouse press goes to the pointer from the start, when the leg can reach it', () => {
  const g = stage(1280, 720), r = g.sim.state.feet[1 - g.sim.state.active], want = { x: r.x + (g.sim.state.active === 0 ? 26 : -26), z: r.z + 44 }; let p = g.screen(want); g.send('pointerdown', 'mouse', p.x, p.y); g.run(0.9); p = g.screen(g.sim.aim); assert.ok(g.sim.state.up);
  const was = g.sim.aim.x; assert.ok(Math.abs(was - want.x) < 9 && Math.abs(g.sim.aim.z - want.z) < 12, JSON.stringify([g.sim.aim, want]));
  const h = stage(1280, 720); h.send('pointerdown', 'mouse', 20, 20); h.run(0.9); const d = h.sim.defaultSpot(); assert.ok(Math.hypot(h.sim.aim.x - d.x, h.sim.aim.z - d.z) < 1, 'a press on the sky keeps the easy step');
});
test('while the mouse is held the print stays under the pointer, whatever the camera does', () => {
  for (const d of [0, 1, 2, 3]) for (const [kx, kz] of [[0, 0], [0.6, 0.3], [-0.5, -0.4], [0.2, 0.65], [-0.55, 0.45]]) { const g = stage(1280, 720, d), r = g.sim.state.reach, want = { x: r.x + kx * r.rx, z: r.z + kz * r.rz }, p = g.screen(want), n = g.sim.nearest(want.x, want.z); if (Math.hypot(n.x - want.x, n.z - want.z) > 0.5) continue;
    g.send('pointerdown', 'mouse', p.x, p.y); g.run(1); for (let i = 0; i < 20; i++) { g.run(0.1); const q = g.screen(g.sim.state.drop); assert.ok(Math.hypot(q.x - p.x, q.y - p.y) < 16, `district ${d}, ${kx} ${kz}: ${Math.hypot(q.x - p.x, q.y - p.y).toFixed(0)} px away`); } }
});
test('a finger moves the print by the same distance on the glass, all the way', () => {
  for (const [dx, dy] of [[30, 0], [-30, 0], [0, 30], [0, -30]]) { const g = stage(390, 844); g.send('pointerdown', 'touch', 195, 600); g.run(1); g.sim.aimTo(g.sim.state.reach.x + (g.sim.state.active ? -10 : 10), g.sim.state.reach.z); g.send('pointermove', 'touch', 195 + Math.sign(dx) * 7.1, 600 + Math.sign(dy) * 7.1); const a = g.screen(g.sim.aim); g.send('pointermove', 'touch', 195 + Math.sign(dx) * 7.1 + dx, 600 + Math.sign(dy) * 7.1 + dy); const b = g.screen(g.sim.aim); assert.ok(Math.hypot(b.x - a.x - dx, b.y - a.y - dy) < 2, `${dx},${dy} moved ${(b.x - a.x).toFixed(1)},${(b.y - a.y).toFixed(1)}`); }
});
test('the same pointer is the same landing whatever came before, a still pointer is a still foot, and ten pixels never move the foot more than nine units', async () => {
  const { measure } = await import('../../dev/aim.mjs'); for (const [W, H] of [[1280, 720], [900, 860]]) { const r = measure(map, W, H, [1, 3]); assert.ok(r.spread < 0.5, `${r.spread} apart`); assert.ok(r.still < 0.05, `still pointer moved ${r.still}`); assert.ok(r.nudge < 9, `${r.nudge} units for ten pixels at ${measure.at}`); assert.ok(r.off < 8, `${r.off} px off the pointer`); }
});
test('a finger never makes the foot jump either', () => {
  const g = stage(390, 844); g.send('pointerdown', 'touch', 195, 600); g.run(1); let far = 0, x = 195, y = 600; for (let i = 0; i < 400; i++) { const a = Math.floor(i / 25) * 2.4; x += Math.cos(a) * 10; y += Math.sin(a) * 10; const b = { ...g.sim.aim }; g.send('pointermove', 'touch', x, y); far = Math.max(far, Math.hypot(g.sim.aim.x - b.x, g.sim.aim.z - b.z)); } assert.ok(far < 9, far + ' units for ten pixels');
});
