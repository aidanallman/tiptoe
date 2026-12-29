// Small 2D helpers shared by the map and the sim. No three.js in here.
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const TAU = Math.PI * 2;

// Deterministic random numbers (mulberry32).
export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.range = (lo, hi) => lo + (hi - lo) * f();
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  return f;
}

export function inPoly(poly, x, z) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

// Oriented rectangles. yaw turns local +z toward +x, same as three.js rotation.y.
export function rectPoly(cx, cz, w, l, yaw = 0) {
  const s = Math.sin(yaw), c = Math.cos(yaw), hw = w / 2, hl = l / 2;
  return [[-hw, -hl], [hw, -hl], [hw, hl], [-hw, hl]].map(([x, z]) => [cx + x * c + z * s, cz - x * s + z * c]);
}

// Overlap test for two oriented rectangles given as half sizes. Separating axis theorem.
export function rectsOverlap(ax, az, ahw, ahl, ayaw, bx, bz, bhw, bhl, byaw) {
  const dx = bx - ax, dz = bz - az, R = Math.hypot(ahw, ahl) + Math.hypot(bhw, bhl);
  if (dx * dx + dz * dz > R * R) return false;
  const ac = Math.cos(ayaw), as = Math.sin(ayaw), bc = Math.cos(byaw), bs = Math.sin(byaw);
  // axes: a-width (c,-s), a-length (s,c), same for b
  const c = Math.abs(ac * bc + as * bs), s = Math.abs(ac * bs - as * bc);
  if (Math.abs(dx * ac - dz * as) > ahw + bhw * c + bhl * s) return false;
  if (Math.abs(dx * as + dz * ac) > ahl + bhw * s + bhl * c) return false;
  if (Math.abs(dx * bc - dz * bs) > bhw + ahw * c + ahl * s) return false;
  if (Math.abs(dx * bs + dz * bc) > bhl + ahw * s + ahl * c) return false;
  return true;
}

export function pathLength(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }

// Point and heading at distance s along a polyline.
export function alongPath(pts, s) {
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1], l = Math.hypot(dx, dz) || 1e-6;
    if (s <= l || i === pts.length - 1) { const k = clamp(s / l, 0, 1); return { x: pts[i - 1][0] + dx * k, z: pts[i - 1][1] + dz * k, yaw: Math.atan2(dx, dz) }; }
    s -= l;
  }
  return { x: pts[0][0], z: pts[0][1], yaw: 0 };
}
