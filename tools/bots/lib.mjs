// Bots press the same buttons a judge does (the arcade's input commands). They peek at the state only to know where to aim.
import { ensure, send, probe, token } from '../judge/client.mjs';
import { clampReach } from '../../src/core/foot.js';

export async function sit(session, device, extra = {}) {
  await ensure();
  const t = token(), B = { session, device, map: null, pictures: [], trace: [], covered: 0, startZ: null, gameSeconds: 0 };
  B.cmd = (cmd, args = [], o = {}) => send(session, cmd, args, { token: t, quiet: true, ...o });
  B.look = async (what = {}) => {
    const r = await probe(session, what), s = r.state, far = Math.max(s.feet[0].z, s.feet[1].z);
    B.startZ ??= far; B.covered = Math.max(B.covered, far - B.startZ); if (r.errors.length) B.errors = r.errors; B.last = r; return r;
  };
  B.watch = sec => B.cmd('watch', [sec]);
  B.picture = async () => { const r = await send(session, 'watch', [0], { token: t }); B.pictures.push(r.picture); };
  await B.cmd('open', [device], { fresh: true, ...extra });
  B.map = (await B.look({ map: true })).map;
  B.size = () => B.last.pointer;
  B.home = () => ({ x: B.size().w * 0.5, y: B.size().h * (B.size().touch ? 0.74 : 0.62) });
  return B;
}
export async function report(B, name) {
  const r = await B.look({ events: true }), s = r.state, ev = r.events;
  const lands = ev.events.filter(e => e.type === 'land'), falls = [];
  for (const l of lands) { const rel = ev.releases.filter(t => t < l.t).pop(); if (rel !== undefined) falls.push({ fall: l.t - rel, loud: l.loud, speed: l.speed }); }
  await B.picture();
  const out = { bot: name, device: B.device, trusted: Object.values(s.trusted).reduce((a, b) => a + b, 0), steps: s.steps, moved: +B.covered.toFixed(1), phase: s.phase, caught: s.caught, woken: s.woken, home: s.phase === 'home', gameSeconds: s.t, falls, pictures: B.pictures, errors: B.errors || [] };
  await B.cmd('close'); return out;
}
// Past the opening film and the title, with taps, as a person would.
export async function begin(B) {
  for (let i = 0; i < 6; i++) { if ((await B.look()).state.phase !== 'title') return; const p = B.home(); await B.cmd('tap', [p.x, p.y], { then: 0.8 }); }
}
// The sneeze: hold on until it passes.
async function pinch(B) {
  const p = B.home(); await B.cmd('press', [p.x, p.y], { then: 0.2 });
  for (let i = 0; i < 30; i++) { await B.watch(0.25); const s = (await B.look()).state; if (s.sneeze <= 0 || s.phase !== 'play') break; }
  await B.cmd('release', [], { then: 0.3 });
}
// One step: press, steer the outline onto `goal` with real moves, wait `look` seconds, let go, wait for the foot.
export async function step(B, choose, { look = 0.9, patient = true } = {}) {
  let s = (await B.look()).state;
  if (s.phase === 'caught') { await B.watch(1); return s; }
  if (s.phase !== 'play') return s;
  if (s.sneeze > 0) { await pinch(B); return s; }
  await B.watch(0.3); const p = B.home(); await B.cmd('press', [p.x, p.y], { then: 0.15 });
  s = (await B.look()).state;
  if (!s.up) { await B.cmd('release', [], { then: 0.3 }); return s; }
  const goal = choose(s, B.map);
  for (let k = 0; k < 40; k++) {
    const r = await B.look({ project: [[goal.x, goal.z]] }); s = r.state; if (!s.up || s.phase !== 'play') break;
    const near = Math.hypot(s.drop.x - goal.x, s.drop.z - goal.z) < 3.5;
    if ((s.airT > look && near && (!patient || !s.hits.length)) || s.airT > (patient ? 5.5 : 2.5)) break;
    const g = r.screen[0], d = r.drop, at = r.pointer, pad = 8;
    const to = at.touch ? [at.x + (g[0] - d[0]) * 0.5, at.y + (g[1] - d[1]) * 0.5] : g;
    await B.cmd('drag', [Math.min(at.w - pad, Math.max(pad, to[0])), Math.min(at.h - pad, Math.max(pad, to[1])), 0.12], { then: 0.03 });
  }
  await B.cmd('release', [], { then: 0.3 });
  for (let k = 0; k < 24; k++) { s = (await B.look()).state; if (!s.up || s.phase !== 'play') break; await B.watch(0.25); }
  await B.watch(0.4); return (await B.look()).state;
}
// The next good stepping place, the same way the game's own scripted player picks it.
export function goodPlace(s, map) {
  const st = s.feet[1 - s.active]; let best = -1e9, goal = null;
  for (const q of map.pads) {
    const w = map.route.find(r => r.pad === q.id), p = w ? { ...q, x: w.x, z: w.z } : q; if (p.z < st.z + 9 || p.z > st.z + 60) continue;
    const c = clampReach(st, s.active, p.x, p.z), off = Math.hypot(c.x - p.x, c.z - p.z); if (off > 4) continue;
    const v = -Math.abs(p.z - st.z - 36) - off * 4 + (p.main ? 25 : 0); if (v > best) { best = v; goal = { x: c.x, z: c.z }; }
  }
  return goal || clampReach(st, s.active, (s.active ? -12 : 12), st.z + 34);
}
// The nearest roof a leg can reach.
export function aHouse(s, map) {
  const st = s.feet[1 - s.active]; let best = 1e9, goal = null;
  for (const b of map.buildings) {
    if (b.z < st.z + 6 || b.z > st.z + 62) continue; const c = clampReach(st, s.active, b.x, b.z), v = Math.hypot(c.x - b.x, c.z - b.z) * 4 + Math.abs(b.z - st.z - 30);
    if (v < best) { best = v; goal = { x: c.x, z: c.z }; }
  }
  return goal || goodPlace(s, map);
}
