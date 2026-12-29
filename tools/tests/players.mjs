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

// ---------------------------------------------------------------------------------------------------------------
// Simulated people. These are models with parameters, not recordings of anybody. They see only what is on screen.
export const PEOPLE = {
  //          react s, aim error, seconds spent aiming, chance to notice a warning, chance to try a last-moment tap, tap timing error s, chance to take a fork, gives up waiting after s
  child:  { react: 0.55, aim: 6.0, look: 0.55, notice: 0.35, tap: 0.10, tapErr: 0.22, fork: 0.35, wait: 0.6, learn: 0.012 },
  adult:  { react: 0.42, aim: 4.4, look: 0.95, notice: 0.6, tap: 0.20, tapErr: 0.12, fork: 0.35, wait: 1.8, learn: 0.02 },
  gamer:  { react: 0.24, aim: 1.7, look: 0.85, notice: 0.95, tap: 0.85, tapErr: 0.045, fork: 0.5, wait: 2.6, learn: 0.005 },
};
export function person(kind, rand) {
  const P = { ...(typeof kind === 'string' ? PEOPLE[kind] : kind) }, dt = STEP * 4, gauss = () => { let a = 0; for (let i = 0; i < 6; i++) a += rand(); return (a - 3) * 1.41; }, vary = (m, k = 0.35) => m * Math.exp(gauss() * k);
  P.aim *= Math.exp(gauss() * 0.2); let mode = 'rest', t = 0, wait = vary(1.2), goal = null, look = 0, patience = 0, bother = 0, taps = 0, tapAt = 0, tapT = 0, will = false, waits = false, seenSneeze = 0, steps = 0, corrected = 0;
  return (sim) => {
    const s = sim.state; t += dt;
    if (s.phase !== 'play') { sim.setHeld(false); mode = 'rest'; t = 0; wait = vary(P.react * 2.5); return; }
    if (s.sneeze > 0) { seenSneeze += dt; sim.setHeld(seenSneeze > vary(P.react, 0) * 3 + 0.5); mode = 'rest'; t = 0; wait = vary(P.react * 2); return; }
    if (!s.up) { if (mode !== 'rest') { mode = 'rest'; t = 0; wait = vary(P.react + 0.35); steps++; for (const k of ['aim', 'look']) P[k] *= 1 - P.learn; P.tap = Math.min(0.95, P.tap + P.learn * (1 - P.tap)); } sim.setHeld(t > wait && t % 1.2 < 1.1); return; }
    const f = s.feet[s.active], st = s.feet[1 - s.active];
    if (mode === 'rest') {                                                       // pick a place to go
      mode = 'aim'; t = 0; look = vary(P.look); patience = vary(P.wait, 0.5); bother = 0; corrected = 0; will = rand() < P.tap; waits = rand() < P.notice; taps = 0; const seen = [];
      for (const q of sim.map.pads) { if (q.z < st.z + 9 || q.z > st.z + 64) continue; const way = sim.map.route.find(r => r.pad === q.id), x = way ? way.x : q.x, z = way ? way.z : q.z, c = clampReach(st, s.active, x, z), off = Math.hypot(c.x - x, c.z - z); if (off < 5) seen.push({ x: c.x, z: c.z, v: -Math.abs(c.z - st.z - 36) - off * 3 - (q.main ? 0 : rand() < P.fork ? -30 : 30) }); }
      seen.sort((a, b) => b.v - a.v); const g = seen[0] || sim.defaultSpot(); goal = { x: g.x + gauss() * P.aim, z: g.z + gauss() * P.aim * 1.25, gx: g.x, gz: g.z };
    }
    if (mode === 'aim') {
      sim.setHeld(true); const a = sim.aim, k = 1 - Math.exp(-dt * 5); if (t > P.react) sim.aimTo(a.x + (goal.x - a.x) * k, a.z + (goal.z - a.z) * k);
      if (t < P.react + look) return;
      if (s.hits.length && rand() < P.notice * dt * 6) bother = 1;
      if (bother && s.hits.length && t < P.react + look + patience && s.airT < 5.5) { const still = s.hits.some(h => h.type === 'building' || h.type === 'bridge' || h.type === 'boat' || h.type === 'wire'); if (still && corrected < 3 && t > P.react * (corrected + 1) + look) { corrected++; goal.x = goal.gx + gauss() * P.aim * 0.55; goal.z = goal.gz + gauss() * P.aim * 0.55; } return; }
      if (!s.quiet && s.waitable && waits && s.airT < 3.4) return;                 // the ring is closing in: worth a moment
      mode = 'fall'; t = 0; tapAt = 0.10 + gauss() * P.tapErr; sim.setHeld(false); return;
    }
    if (tapT > 0) { tapT -= dt; sim.setHeld(tapT > 0); return; }
    if (!will && taps === 0 && s.wakes > 0 && s.landIn > 0.5 && rand() < P.notice * P.tap * dt * 2.5) will = true;      // the ring shows houses inside it: worth a try
    if (will && s.falling && taps < 3 && s.landIn < Math.max(0.03, tapAt) && -f.vy > 17) { tapT = 0.07 + rand() * 0.05; taps++; tapAt = 0.10 + gauss() * P.tapErr; sim.setHeld(true); return; }
    sim.setHeld(false);
  };
}
