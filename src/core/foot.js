// The numbers that say how a foot moves. Shared by sim, tests and level checks.
export const FOOT = {
  length: 34, width: 15,
  hitHalfL: 13.6, hitHalfW: 6.0,          // forgiving footprint, 80 percent of the sock
  reachAhead: 28, reachSide: 12, reachX: 28, reachZ: 26,          // from almost on the spot to a great stride
  apart: 15.5,                             // side by side the feet never overlap
  corridor: 46,
};
// How far a noise carries past the sock: HEAR times the light sleep of the district times the root of the noise.
export const HEAR = 3, STEADY = 0.7, LIGHT = { oldtown: 0.8, canals: 1, tramtown: 1.2, hills: 1.3, home: 1 };
/** The ring of a plain let-go on clear ground. Level design needs it to leave room for a quiet landing. */
export const plainRing = (surface, district) => HEAR * LIGHT[district] * Math.sqrt(['park', 'grass', 'field'].includes(surface) ? 2.6 : surface === 'sand' ? 9.1 : surface === 'step' ? 13.8 : ['hay', 'mattress'].includes(surface) ? 0.6 : surface === 'water' ? 4.4 : surface === 'carpark' ? 17.3 : 7.3);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const sideOf = (foot) => (foot === 0 ? 1 : -1);
export function reachFrom(stance, foot) {
  return { x: stance.x + sideOf(foot) * FOOT.reachSide, z: stance.z + FOOT.reachAhead, rx: FOOT.reachX, rz: FOOT.reachZ };
}
// The reach is one plump round shape with its inner corner cut off along a straight line, where the foot would tread on the other one.
// It has no dents, and that matters: only then does the nearest place in reach always move the way the finger moves.
const LEAN = 2.3, EDGE_A = 23 + LEAN * 64 / 31, EDGE_X = FOOT.apart * (1 - ((EDGE_A - 23) / 8) ** 2), EDGE_L = Math.hypot(1, LEAN);
const inside = (across, ahead) => (across - EDGE_X + LEAN * (ahead - EDGE_A)) / EDGE_L;          // how far inside the cut, below 0 is outside
/** Cuts a ring of ground points along straight lines [a, b, c]: what stays has a * x + b * z <= c. */
export function cutRing(p, lines) {
  for (const [a, b, c] of lines) { const o = []; p.forEach((q, i) => { const w = p[(i + p.length - 1) % p.length], d = c - a * q.x - b * q.z, e = c - a * w.x - b * w.z; if ((d < 0) !== (e < 0)) { const u = e / (e - d); o.push({ x: w.x + (q.x - w.x) * u, z: w.z + (q.z - w.z) * u }); } if (d >= 0) o.push(q); }); if (o.length > 2) p = o; }
  return p;
}
/** The outline of the reach as a ring of points on the ground, all the way round. */
export function reachRing(stance, foot, n = 72) {
  const side = sideOf(foot), out = [];
  for (let k = 0; k < n; k++) { const t = k / n * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), f = 1 / Math.cbrt(Math.abs(c) ** 3 + Math.abs(q) ** 3); out.push({ x: stance.x + side * (FOOT.reachSide + c * f * FOOT.reachX), z: stance.z + FOOT.reachAhead + q * f * FOOT.reachZ }); }
  return cutRing(out, [[-side, -LEAN, -side * stance.x - LEAN * stance.z - EDGE_X - LEAN * EDGE_A], [1, 0, FOOT.corridor], [-1, 0, FOOT.corridor]]);
}
// Clamp a wanted spot into the reach of the moving foot. Writes to out.
export function clampReach(stance, foot, x, z, out = { x: 0, z: 0 }) {
  const side = sideOf(foot); let u = (x - stance.x) * side, a = z - stance.z;
  const into = () => { const du = (u - FOOT.reachSide) / FOOT.reachX, da = (a - FOOT.reachAhead) / FOOT.reachZ, d = Math.cbrt(Math.abs(du) ** 3 + Math.abs(da) ** 3); if (d <= 1) return false; u = FOOT.reachSide + du / d * FOOT.reachX; a = FOOT.reachAhead + da / d * FOOT.reachZ; return true; };
  const wall = FOOT.corridor, lane = () => { const v = stance.x + u * side; if (Math.abs(v) <= wall) return false; u = (Math.sign(v) * wall - stance.x) * side; return true; };
  for (let i = 0; i < 16; i++) { let moved = into(); const d = inside(u, a); if (d < -1e-6) { u -= d / EDGE_L; a -= d * LEAN / EDGE_L; moved = true; } if (lane()) moved = true; if (!moved) break; }
  x = stance.x + u * side; z = stance.z + a;
  out.x = x; out.z = z; return out;
}

// ---- the sole. The same shape the landing print is drawn with (render/world/bake.js, footTexture), as a distance: below 0 is under the sock.
// Local x points away from the other foot, z towards the toes. What the player sees touch is what touches.
const oval = (x, z, cx, cz, rx, rz) => { x -= cx; z -= cz; const a = Math.hypot(x / rx, z / rz), b = Math.hypot(x / (rx * rx), z / (rz * rz)); return a * (a - 1) / Math.max(b, 1e-4); };
const melt = (a, b, k) => { const h = clamp01(0.5 + 0.5 * (b - a) / k); return b + (a - b) * h - k * h * (1 - h); };
export function sole(x, z) {
  let d = oval(x, z, -0.1, -11.6, 4.9, 5.4); d = melt(d, oval(x, z, 2.0, -3.4, 3.3, 8.6), 3.2); d = melt(d, oval(x, z, 0.3, 4.6, 7.2, 5.4), 3.4);
  const t = Math.min(oval(x, z, -4.6, 13.3, 3.0, 3.7), oval(x, z, -0.2, 14.4, 1.55, 2.6), oval(x, z, 3.0, 13.2, 1.45, 2.3), oval(x, z, 5.75, 11.3, 1.35, 2.0), oval(x, z, 7.9, 8.7, 1.2, 1.7));
  return melt(d, t, 0.35);
}
// A net of points just inside the outline, close enough together that no house slips between them.
export const SOLE = (() => { const p = []; for (let z = -17.4; z <= 17.4; z += 1.2) for (let x = -8.6; x <= 10; x += 1.2) { const d = sole(x, z); if (d <= -0.35 && (d > -1.9 || (Math.round(x / 1.2) % 2 === 0 && Math.round(z / 1.2) % 2 === 0))) p.push([x, z]); } return p; })();
export const SOLE_BOX = { x0: -7.7, x1: 9.2, z0: -17, z1: 17.1 };
/** Is any part of the sock (foot 0 or 1, at x, z, yaw) over the rectangle b {x, z, w, d, yaw}? tail: how far it slid to get there. */
export function underSole(x, z, yaw, foot, bx, bz, hw, hd, byaw, tail = 0) {
  const s = Math.sin(yaw), c = Math.cos(yaw), k = foot === 0 ? 1 : -1, bs = Math.sin(byaw), bc = Math.cos(byaw), ox = x - bx, oz = z - bz; if (ox * ox + oz * oz > (Math.hypot(hw, hd) + 18 + tail) ** 2) return false;
  for (let t = 0; ; t = Math.min(tail, t + 2.5)) { for (const p of SOLE) { const lx = p[0] * k, lz = p[1] - t, dx = ox + lx * c + lz * s, dz = oz - lx * s + lz * c; if (Math.abs(dx * bc - dz * bs) < hw && Math.abs(dx * bs + dz * bc) < hd) return true; } if (t >= tail) return false; }
}
