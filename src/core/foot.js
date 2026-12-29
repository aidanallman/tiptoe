// The numbers that say how a foot moves. Shared by sim, tests and level checks.
export const FOOT = {
  length: 34, width: 15,
  hitHalfL: 13.6, hitHalfW: 6.0,          // forgiving footprint, 80 percent of the sock
  reachAhead: 33, reachSide: 12, reachX: 27, reachZ: 25,
  apart: 15.5,                             // side by side the feet never overlap
  corridor: 58,
};
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const sideOf = (foot) => (foot === 0 ? 1 : -1);
export function reachFrom(stance, foot) {
  return { x: stance.x + sideOf(foot) * FOOT.reachSide, z: stance.z + FOOT.reachAhead, rx: FOOT.reachX, rz: FOOT.reachZ };
}
// Clamp a wanted spot into the reach of the moving foot. Writes to out.
export function clampReach(stance, foot, x, z, out = { x: 0, z: 0 }) {
  const side = sideOf(foot), r = reachFrom(stance, foot);
  for (let i = 0; i < 2; i++) {
    let dx = (x - r.x) / r.rx, dz = (z - r.z) / r.rz; const d = Math.hypot(dx, dz);
    if (d > 1) { x = r.x + (dx / d) * r.rx; z = r.z + (dz / d) * r.rz; }
    const ahead = z - stance.z, across = (x - stance.x) * side;
    if (ahead < 31 && across < FOOT.apart) {            // would tread on the other foot: slide outward
      const ease = clamp01((ahead - 23) / 8);               // toes may tuck in once nearly a foot ahead
      const need = FOOT.apart * (1 - ease * ease);
      if (across < need) x = stance.x + side * need;
    }
  }
  if (x > FOOT.corridor) x = FOOT.corridor; if (x < -FOOT.corridor) x = -FOOT.corridor;
  out.x = x; out.z = z; return out;
}
