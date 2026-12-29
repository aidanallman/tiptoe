// Real pointer events on a pretend canvas, through the real camera: does the print follow the finger?
import test from 'node:test'; import assert from 'node:assert/strict'; import * as THREE from 'three';
import { buildMap } from '../../src/map/map.js'; import { createSim } from '../../src/core/sim.js'; import { createRig } from '../../src/camera.js';
const typed = {}; globalThis.addEventListener = (k, f) => { typed[k] = f; }; const { createInput } = await import('../../src/input.js'); const map = buildMap(7);
function stage(W, H, district = 1) {
  const on = {}, el = { addEventListener: (k, f) => { on[k] = f; }, getBoundingClientRect: () => ({ left: 0, top: 0, width: W, height: H }), setPointerCapture() {} }, sim = createSim(map), cam = new THREE.PerspectiveCamera(46, W / H, 1, 1600), rig = createRig(cam, map); rig.setAspect(W / H); sim.start(); sim.teleport(district); const input = createInput(el, cam, sim, { aim: rig.aimCamera });
  const run = (s) => { for (let i = 0; i < s * 60; i++) { input.update(1 / 60); sim.advance(1 / 60, 1); rig.update(1 / 60, sim.state, sim.drain()); } }, send = (k, type, x, y) => on[k]({ pointerId: 1, pointerType: type, button: 0, clientX: x, clientY: y, preventDefault() {} });
  const screen = (p, c = cam) => { const v = new THREE.Vector3(p.x, 0, p.z).project(c); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H }; }; run(1.5); return { sim, run, send, screen, rig, input };
}
test('a finger that turns round after stretching too far moves the print at once', () => {
  for (const [ox, oy] of [[175, 105], [-190, 60], [60, 230], [-40, -260]]) for (const jumps of [1, 12]) for (const step of [0, 1]) {
    const g = stage(390, 844); if (step) { g.send('pointerdown', 'touch', 195, 500); g.run(1.2); g.send('pointerup', 'touch', 195, 500); g.run(3); } g.send('pointerdown', 'touch', 195, 500); g.run(1); const first = g.screen(g.sim.aim);
    for (let i = 1; i <= jumps; i++) { g.send('pointermove', 'touch', 195 + ox * i / jumps, 500 + oy * i / jumps); g.run(0.02); }
    const far = g.screen(g.sim.aim), l = Math.hypot(ox, oy); assert.ok((far.x - first.x) * ox + (far.y - first.y) * oy > 0, 'follows ' + [ox, oy, jumps, step]);
    g.send('pointermove', 'touch', 195 + ox - ox / l * 30, 500 + oy - oy / l * 30); const back = g.screen(g.sim.aim), moved = -((back.x - far.x) * ox + (back.y - far.y) * oy) / l; assert.ok(moved > 4, 'turned back only ' + moved.toFixed(1) + ' px for ' + [ox, oy, jumps, step]);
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
  for (const [dx, dy] of [[30, 0], [-30, 0], [0, 30], [0, -30]]) { const g = stage(390, 844); g.send('pointerdown', 'touch', 195, 600); g.run(1); g.sim.aimTo(g.sim.state.reach.x + (g.sim.state.active ? -10 : 10), g.sim.state.reach.z + 8); g.send('pointermove', 'touch', 195 + Math.sign(dx) * 7.1, 600 + Math.sign(dy) * 7.1); const a = g.screen(g.sim.aim); g.send('pointermove', 'touch', 195 + Math.sign(dx) * 7.1 + dx, 600 + Math.sign(dy) * 7.1 + dy); const b = g.screen(g.sim.aim); assert.ok(Math.hypot(b.x - a.x - dx, b.y - a.y - dy) < 2, `${dx},${dy} moved ${(b.x - a.x).toFixed(1)},${(b.y - a.y).toFixed(1)}`); }
});
test('the same pointer is the same landing whatever came before, a still pointer is a still foot, and ten pixels never move the foot more than nine units', async () => {
  const { measure } = await import('../../dev/aim.mjs'); for (const [W, H] of [[1280, 720], [900, 860]]) { const r = measure(map, W, H, [1, 3]); assert.ok(r.spread < 0.5, `${r.spread} apart`); assert.ok(r.still < 0.05, `still pointer moved ${r.still}`); assert.ok(r.nudge < 9, `${r.nudge} units for ten pixels at ${measure.at}`); assert.ok(r.off < 8, `${r.off} px off the pointer`); }
});
test('a finger never makes the foot jump either', () => {
  const g = stage(390, 844); g.send('pointerdown', 'touch', 195, 600); g.run(1); let far = 0, x = 195, y = 600; for (let i = 0; i < 400; i++) { const a = Math.floor(i / 25) * 2.4; x += Math.cos(a) * 10; y += Math.sin(a) * 10; const b = { ...g.sim.aim }; g.send('pointermove', 'touch', x, y); far = Math.max(far, Math.hypot(g.sim.aim.x - b.x, g.sim.aim.z - b.z)); } assert.ok(far < 9, far + ' units for ten pixels');
});
// Straight from two panels: the pointer at the limit, and the print going the other way.
const across = (g, type, a, b, steps) => { const p0 = g.screen(g.sim.aim, g.rig.aimCamera(g.sim.state)); for (let i = 1; i <= steps; i++) { g.send('pointermove', type, a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps); g.input.update(1 / 60); } const p1 = g.screen(g.sim.aim, g.rig.aimCamera(g.sim.state)); return { x: p1.x - p0.x, y: p1.y - p0.y }; };
test('dragging across and far beyond the reach, in every direction, the print never moves against the pointer', async () => {
  const { stage: real } = await import('../../dev/aim.mjs'); let n = 0;
  for (const [W, H, type] of [[1280, 720, 'mouse'], [390, 844, 'touch']]) for (const d of [0, 1, 2, 3, 4]) for (const foot of [0, 1]) {
    const g = real(map, W, H, d); if (g.sim.state.active !== foot) { g.sim.setHeld(true); g.run(1.2); g.sim.setHeld(false); g.run(3); } if (g.sim.state.phase !== 'play' || g.sim.state.sneeze > 0) continue;
    const c = g.screen(g.sim.state.reach, g.rig.aimCamera(g.sim.state)); g.send('pointerdown', type, c.x, c.y); g.run(1);
    for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832, far = W * 0.6, p = { x: c.x - Math.cos(a) * far, y: c.y - Math.sin(a) * far }; for (let i = 0; i < 6; i++) { g.send('pointermove', type, c.x, c.y); g.input.update(1 / 60); } g.send('pointermove', type, p.x, p.y); for (let i = 0; i < 12; i++) g.input.update(1 / 60);
      for (let i = 0; i < 60; i++) { const q = { x: p.x + Math.cos(a) * far * 2 / 60, y: p.y + Math.sin(a) * far * 2 / 60 }, m = across(g, type, [p.x, p.y], [q.x, q.y], 1), along = m.x * Math.cos(a) + m.y * Math.sin(a), l = Math.hypot(m.x, m.y); n++; assert.ok(along > -0.6, `${type} district ${d} foot ${foot} angle ${k}: went ${along.toFixed(1)} px against the pointer`); if (type === 'touch') assert.ok(l < 1 || along / l > 0.7, `the finger was led astray, ${along.toFixed(1)} of ${l.toFixed(1)}`); p.x = q.x; p.y = q.y; } } }
  assert.ok(n > 10000);
});
test('the very drags the judges reported', () => {
  for (const [W, H, type, a, b] of [[1280, 720, 'mouse', [520, 600], [500, 680]], [390, 844, 'touch', [300, 755], [305, 805]], [390, 844, 'touch', [135, 695], [125, 750]], [390, 844, 'touch', [25, 745], [20, 775]]]) for (const d of [0, 1, 3]) for (const [ox, oz] of [[0, 0], [0.9, 0.9], [-0.9, 0.9], [0, 1.2], [-1.2, 0], [1.2, 0], [0, -1.2]]) {
    const g = stage(W, H, d); g.send('pointerdown', type, a[0], a[1]); g.run(1); const R = g.sim.state.reach; if (type === 'touch') { g.send('pointermove', type, a[0], a[1] + 8); g.send('pointermove', type, a[0], a[1]); g.sim.aimTo(R.x + ox * R.rx, R.z + oz * R.rz); } else { g.send('pointermove', type, a[0] + 9, a[1]); g.send('pointermove', type, a[0], a[1]); g.run(0.4); }
    const eye = g.rig.aimCamera(g.sim.state), p0 = g.screen(g.sim.aim, eye); for (let i = 1; i <= 5; i++) { g.send('pointermove', type, a[0] + (b[0] - a[0]) * i / 5, a[1] + (b[1] - a[1]) * i / 5); g.input.update(1 / 60); } const p1 = g.screen(g.sim.aim, eye), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), mx = p1.x - p0.x, my = p1.y - p0.y, along = (mx * dx + my * dy) / l, side = Math.abs(mx * dy - my * dx) / l;
    assert.ok(along > -0.6 && side < l * 0.75, `${type} ${a} to ${b}: ${mx.toFixed(0)},${my.toFixed(0)}`); if (type === 'mouse') assert.ok(mx < 14, `pointer left, print ${mx.toFixed(0)} px right`); }
});
const key = (code, down = true) => typed[down ? 'keydown' : 'keyup']({ code, preventDefault() {}, target: null });
test('one key at a time: an arrow lifts and steers, Space sets down, a tap lifts and a tap lands, and holding works as ever', () => {
  const g = stage(1280, 720), S = g.sim.state; key('ArrowRight'); g.run(0.7); assert.ok(S.up, 'an arrow alone was silent'); const x = g.sim.aim.x; key('ArrowRight', false); g.run(1); assert.ok(S.up && S.held, 'it stays up with nothing pressed'); key('ArrowLeft'); g.run(0.4); key('ArrowLeft', false); assert.ok(g.sim.aim.x < x, 'and steers'); key('Space'); g.run(0.1); key('Space', false); g.run(2.5); assert.equal(S.up, false); assert.equal(S.steps, 1); g.run(1); assert.equal(S.up, false, 'and rests');
  key('Space'); g.run(0.1); key('Space', false); g.run(1); assert.ok(S.up && S.held, 'a tap lifts'); key('Enter'); g.run(2.5); assert.equal(S.steps, 2); assert.equal(S.up, false, 'a landing key that stays down lifts nothing'); key('Enter', false); g.run(0.5);
  key('Space'); g.run(1.2); assert.ok(S.up); key('ArrowUp'); g.run(0.2); key('ArrowUp', false); key('Space', false); g.run(2.5); assert.equal(S.steps, 3, 'hold and let go'); assert.equal(S.up, false);
});
test('a finger that goes too far and comes back brings the print back with it, at once, and both end where they began', () => {
  for (const L of [110, 260]) for (const d of [0, 1, 2, 3, 4]) for (let k = 0; k < 12; k++) { const g = stage(390, 844, d), a = k / 12 * 6.2832, x0 = 195, y0 = 600, c = Math.cos(a), s = Math.sin(a), eye = () => g.rig.aimCamera(g.sim.state); g.send('pointerdown', 'touch', x0, y0); g.run(1); if (!g.sim.state.up) continue; g.send('pointermove', 'touch', x0 + c * 7.5, y0 + s * 7.5); const home = g.screen(g.sim.aim, eye()); let p = home;
    for (let i = 1; i <= 30; i++) { g.send('pointermove', 'touch', x0 + c * (7.5 + L * i / 30), y0 + s * (7.5 + L * i / 30)); } const far = g.screen(g.sim.aim, eye()), out = Math.hypot(far.x - home.x, far.y - home.y); p = far; let first = 0;
    for (let i = 29; i >= 0; i--) { g.send('pointermove', 'touch', x0 + c * (7.5 + L * i / 30), y0 + s * (7.5 + L * i / 30)); const q = g.screen(g.sim.aim, eye()), m = -((q.x - p.x) * c + (q.y - p.y) * s); if (i === 28) first = Math.hypot(q.x - far.x, q.y - far.y); assert.ok(m > -0.6, `district ${d} angle ${k}: ${m.toFixed(1)} against the finger`); p = q; }
    if (out > 20) assert.ok(first > 0.8, `district ${d} angle ${k}: nothing at once, ${first.toFixed(1)}`); if (L < 200) assert.ok(Math.hypot(p.x - home.x, p.y - home.y) < 16, `district ${d} angle ${k}: ${Math.hypot(p.x - home.x, p.y - home.y).toFixed(1)} px apart at the end`); }
});
test('from the garden gate to the door every place in reach is quiet, on every night and with either foot', () => {
  for (const night of [1, 2, 3, 4, 6]) { const m = buildMap(7, { night }), D = m.pads.find(p => p.type === 'step'); for (let z = D.z - 78; z < D.z - 12; z += 11) for (const x of [-20, 0, 20]) for (const foot of [0, 1]) { const s = createSim(m); s.start(); s.teleport(4); const S = s.state; S.active = foot; const st = S.feet[1 - foot]; st.x = x; st.z = z; S.steps = 20; s.setHeld(true); let g = 0; while (!S.up && g++ < 200) s.tick(); const R = S.reach; for (let i = 0; i < 9; i++) { s.aimTo(R.x + Math.cos(i * 2.4) * i * 3.4, R.z + Math.sin(i * 2.4) * i * 3.4); for (let k = 0; k < 24; k++) s.tick(); assert.ok(S.quiet && !S.hits.length, `night ${night} at ${x},${z} foot ${foot}`); } } }
});
