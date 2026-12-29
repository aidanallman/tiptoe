// Scripted players. Each one only uses what a person has: hold, aim, let go.
import { clampReach } from '../../src/core/foot.js';
import { STEP } from '../../src/core/sim.js';

export function play(sim, brain, maxSeconds) {
  const log = [], N = Math.round(maxSeconds / STEP); let i = 0;
  for (; i < N && sim.state.phase !== 'home'; i++) { if (i % 4 === 0) brain(sim, i * STEP); sim.tick(); for (const e of sim.drain()) log.push({ t: +(i * STEP).toFixed(2), ...e }); }
  return { log, seconds: i * STEP };
}
// Aims at the next good pad, waits for a clear outline, lets go. feather: taps near the ground.
export function careful({ feather = false, react = 0.25, look = 0.7 } = {}) {
  let goal = null, wait = 0, rest = 0, tap = 0;
  return (sim) => {
    const s = sim.state, f = s.feet[s.active], st = s.feet[1 - s.active], dt = STEP * 4;
    if (s.phase !== 'play') { sim.setHeld(false); return; }
    if (s.sneeze > 0) { sim.setHeld(true); return; }
    if (!s.up) { rest += dt; goal = null; wait = 0; tap = 0; sim.setHeld(rest > react && rest % 1 < 0.9); return; }
    rest = 0;
    if (!goal) { let best = -1e9; for (const q of sim.map.pads) { const w = sim.map.route.find(r => r.pad === q.id), p = w ? { ...q, x: w.x, z: w.z } : q; if (p.z < st.z + 9 || p.z > st.z + 60) continue; const c = clampReach(st, s.active, p.x, p.z), off = Math.hypot(c.x - p.x, c.z - p.z); if (off > 4) continue; const v = -Math.abs(p.z - st.z - 36) - off * 4 + (p.main ? 25 : 0); if (v > best) { best = v; goal = c; } } goal ||= sim.defaultSpot(); }
    sim.aimTo(goal.x, goal.z); wait += dt;
    if (s.falling) { if (feather) { if (f.y < 5 && -f.vy > 14 && tap <= 0) tap = 0.075; tap -= dt; sim.setHeld(tap > 0); } return; }
    if (tap > 0) { tap -= dt; sim.setHeld(tap > 0); return; }
    const near = Math.hypot(s.drop.x - goal.x, s.drop.z - goal.z) < 3.5;
    sim.setHeld(!((wait > look && near && s.hits.length === 0) || s.airT > 5.5));
  };
}
// Stamps about: random aim, never looks.
export function careless(rand) {
  let ax = 0, az = 0, hold = 0, rest = 0;
  return (sim) => { const s = sim.state, dt = STEP * 4; if (!s.up) { rest += dt; hold = 0.5; ax = rand.range(-30, 30); az = rand.range(20, 55); sim.setHeld(rest > 0.15 && rest % 1 < 0.9); return; } rest = 0; const st = s.feet[1 - s.active]; sim.aimTo(st.x + ax, st.z + az); hold -= dt; if (hold < 0) sim.setHeld(false); };
}
// Holds and lets go. Never steers, never looks.
export function noSteer(holdFor = 1) { let t = 0; return (sim) => { t += STEP * 4; const s = sim.state; if (s.sneeze > 0) return sim.setHeld(true); if (!s.up) { sim.setHeld(t > 0.4); if (t > 0.45) t = 0; } else { if (t > holdFor) { sim.setHeld(false); if (s.falling) t = 0; } } }; }
