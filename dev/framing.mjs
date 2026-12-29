// Is the whole print and the whole head in the picture? Measured on every route step, in both shapes, without drawing the city.
// node dev/framing.mjs [--night n] [--stretch]
import * as THREE from 'three'; import { buildMap } from '../src/map/map.js'; import { createSim } from '../src/core/sim.js'; import { createRig } from '../src/camera.js'; import { SOLE } from '../src/core/foot.js';
const a = process.argv, night = a.includes('--night') ? +a[a.indexOf('--night') + 1] : 1, map = buildMap(7, { night }), v = new THREE.Vector3();
for (const [name, w, h] of [['wide', 1280, 720], ['ultra', 1720, 720], ['square', 900, 860], ['tablet', 768, 1024], ['phone', 390, 844], ['small', 360, 640]]) {
  const sim = createSim(map), s = sim.state, cam = new THREE.PerspectiveCamera(46, w / h, 1, 1600), rig = createRig(cam, map); rig.setAspect(w / h); sim.start(); let low = [], top = [], side = [], worst = [0, ''], tw = [0, 0], n = 0;
  const step = (sec, held) => { sim.setHeld(held); for (let i = 0; i < sec * 60; i++) { sim.advance(1 / 60); rig.update(1 / 60, s, sim.drain()); look(); } };
  const look = () => {
    if (!s.up || s.phase !== 'play' || s.airT < 0.8) return; n++; const c = Math.cos(s.drop.yaw), q = Math.sin(s.drop.yaw), k = s.active ? -1 : 1; let lo = 1, sd = 0;
    for (const p of SOLE) { const lx = p[0] * k; v.set(s.drop.x + lx * c + p[1] * q, 0, s.drop.z - lx * q + p[1] * c).project(cam); lo = Math.min(lo, (v.y + 1) / 2); sd = Math.max(sd, Math.abs(v.x)); }
    const f = s.feet[s.active], g = s.feet[1 - s.active], x = g.x * 0.65 + f.x * 0.35, z = g.z * 0.7 + f.z * 0.3; v.set(x, HEAD, z + 4).project(cam); low.push(lo); side.push(sd); top.push((v.y + 1) / 2); if (top.at(-1) > tw[0]) tw = [top.at(-1), s.drop.z | 0]; if (lo < worst[0] || !worst[1]) worst = [lo, 'z ' + (s.drop.z | 0)];
  };
  const HEAD = 139; for (let i = 0; i < map.route.length + 6 && s.phase === 'play'; i++) { step(0.7, false); if (s.sneeze > 0) { while (s.sneeze > 0) step(0.1, true); step(0.3, false); } step(0.3, true); const r = s.reach, st = s.feet[1 - s.active], go = map.route.filter(q => q.foot === s.active && q.z > st.z + 8)[0]; if (a.includes('--stretch')) sim.aimTo(r.x, r.z + 40); else if (go) sim.aimTo(go.x, go.z); step(1.6, true); step(0.05, false); for (let k = 0; k < 60 && s.up; k++) step(0.05, false); }
  const pc = (l, q) => [...l].sort((x, y) => x - y)[Math.floor((l.length - 1) * q)].toFixed(3); console.log(name.padEnd(7), 'frames', n, '| lowest toe from the bottom: min', pc(low, 0), '5%', pc(low, .05), 'median', pc(low, .5), '| hair top: max', pc(top, 1), 'median', pc(top, .5), 'over', (top.filter(q => q > 1).length / n * 100).toFixed(1) + '%', 'worst at z', tw[1], '| print side max', pc(side, 1), worst.join(' '));
}
