// A small sculpting kit: signed distance shapes, a surface-nets mesher and a decimator.
import { MeshoptSimplifier } from 'three/addons/libs/meshopt_simplifier.module.js';
await MeshoptSimplifier.ready;

export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = a => Math.hypot(a[0], a[1], a[2]);
export const norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix = (a, b, t) => a + (b - a) * t;
export const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export const sphere = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
export function ellipsoid(p, c, r) {
  const x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2];
  const k0 = Math.hypot(x / r[0], y / r[1], z / r[2]), k1 = Math.hypot(x / (r[0] * r[0]), y / (r[1] * r[1]), z / (r[2] * r[2]));
  return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1;
}
// tapered capsule; also reports how far along we are
export function cone(p, a, b, ra, rb) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2];
  const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz));
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - mix(ra, rb, t);
}
export function chain(p, pts, rs) { // smooth-ish tapered tube through points
  let d = 1e9; for (let i = 0; i < pts.length - 1; i++) d = Math.min(d, cone(p, pts[i], pts[i + 1], rs[i], rs[i + 1])); return d;
}
export function torusY(p, c, R, r, sy = 1) { const x = p[0] - c[0], y = (p[1] - c[1]) / sy, z = p[2] - c[2]; return Math.hypot(Math.hypot(x, z) - R, y) - r; }
export function rbox(p, c, h, r) { const x = Math.abs(p[0] - c[0]) - h[0] + r, y = Math.abs(p[1] - c[1]) - h[1] + r, z = Math.abs(p[2] - c[2]) - h[2] + r; return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r; }
export const bez = (a, b, c, d, n) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([0, 1, 2].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); } return o; };

export function grad(f, p, e = 0.12) {
  // tetrahedron differences: four samples
  const a = f([p[0] + e, p[1] - e, p[2] - e]), b = f([p[0] - e, p[1] - e, p[2] + e]), c = f([p[0] - e, p[1] + e, p[2] - e]), d = f([p[0] + e, p[1] + e, p[2] + e]);
  return [(a - b - c + d) / (4 * e), (-a - b + c + d) / (4 * e), (-a + b - c + d) / (4 * e)];
}

// Surface nets over a box, skipping blocks far from the surface. f(p) -> distance.
export function mesh(f, lo, hi, cell, { slack = 1.6, eps = 0.12 } = {}) {
  const B = 8, n = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / cell / B) * B), [nx, ny, nz] = n;
  const sx = nx + 1, sy = ny + 1, V = new Float32Array(sx * sy * (nz + 1)).fill(NaN);
  const vi = (i, j, k) => i + sx * (j + sy * k), P = (i, j, k) => [lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell];
  const reach = B * cell * 0.5 * Math.sqrt(3) * slack, blocks = [];
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    if (Math.abs(f(P(i + B / 2, j + B / 2, k + B / 2))) > reach) continue; blocks.push([i, j, k]);
    for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) { const q = vi(i + a, j + b, k + c); if (V[q] !== V[q]) V[q] = f(P(i + a, j + b, k + c)); }
  }
  const pos = [], idx = [], cellV = new Map(), E = [[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  const g = new Float64Array(8);
  for (const [bi, bj, bk] of blocks) for (let k = bk; k < bk + B; k++) for (let j = bj; j < bj + B; j++) for (let i = bi; i < bi + B; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { g[c] = V[vi(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (g[c] < 0) m |= 1 << c; }
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, cnt = 0;
    for (const [a, b] of E) if (((m >> a) & 1) !== ((m >> b) & 1)) { const t = g[a] / (g[a] - g[b]); x += mix(a & 1, b & 1, t); y += mix((a >> 1) & 1, (b >> 1) & 1, t); z += mix(a >> 2, b >> 2, t); cnt++; }
    cellV.set(vi(i, j, k), pos.length / 3); const p = P(i + x / cnt, j + y / cnt, k + z / cnt); pos.push(...p);
  }
  const quad = (a, b, c, d, flip) => {
    if (a === undefined || b === undefined || c === undefined || d === undefined) return;
    const D = (u, v) => (pos[u * 3] - pos[v * 3]) ** 2 + (pos[u * 3 + 1] - pos[v * 3 + 1]) ** 2 + (pos[u * 3 + 2] - pos[v * 3 + 2]) ** 2;
    if (flip) [b, d] = [d, b];
    if (D(a, c) <= D(b, d)) idx.push(a, b, c, a, c, d); else idx.push(a, b, d, b, c, d);
  };
  const seen = v => v === v;
  for (const [bi, bj, bk] of blocks) for (let k = bk; k < bk + B; k++) for (let j = bj; j < bj + B; j++) for (let i = bi; i < bi + B; i++) {
    const v0 = V[vi(i, j, k)], c = (a, b, d) => cellV.get(vi(a, b, d));
    const vx = V[vi(i + 1, j, k)], vy = V[vi(i, j + 1, k)], vz = V[vi(i, j, k + 1)];
    if (j && k && seen(vx) && (v0 < 0) !== (vx < 0)) quad(c(i, j - 1, k - 1), c(i, j, k - 1), c(i, j, k), c(i, j - 1, k), v0 >= 0);
    if (i && k && seen(vy) && (v0 < 0) !== (vy < 0)) quad(c(i - 1, j, k - 1), c(i - 1, j, k), c(i, j, k), c(i, j, k - 1), v0 >= 0);
    if (i && j && seen(vz) && (v0 < 0) !== (vz < 0)) quad(c(i - 1, j - 1, k), c(i, j - 1, k), c(i, j, k), c(i - 1, j, k), v0 >= 0);
  }
  const m = { pos: new Float32Array(pos), idx: new Uint32Array(idx) };
  snap(m, f, eps); return m;
}
export function snap(m, f, eps = 0.12, its = 3) { // pull vertices onto the true surface, take true normals
  const { pos } = m, nor = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 3) {
    const p = [pos[i], pos[i + 1], pos[i + 2]]; let g;
    for (let k = 0; k < its; k++) { const d = f(p); g = grad(f, p, eps); const l2 = Math.max(dot(g, g), 0.2); const s = clamp(d / l2, -0.5, 0.5); p[0] -= g[0] * s; p[1] -= g[1] * s; p[2] -= g[2] * s; }
    g = norm(grad(f, p, eps)); pos.set(p, i); nor.set(g, i);
  }
  m.nor = nor;
}
// Keep n triangles. extra(p) -> small numbers whose change should resist collapse (joints, colours).
export function decimate(m, tris, extra, w = 0.5) {
  const nv = m.pos.length / 3, ne = extra ? extra([m.pos[0], m.pos[1], m.pos[2]]).length : 0, S = 3 + ne, at = new Float32Array(nv * S);
  for (let i = 0; i < nv; i++) { at.set(m.nor.subarray(i * 3, i * 3 + 3), i * S); if (ne) at.set(extra([m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]]), i * S + 3); }
  const [idx] = MeshoptSimplifier.simplifyWithAttributes(m.idx, m.pos, 3, at, S, [w, w, w, ...Array(ne).fill(1)], null, Math.min(m.idx.length, tris * 3), 1, []);
  const map = new Map(), pos = [], nor = [], out = new Uint32Array(idx.length);
  idx.forEach((v, i) => { let k = map.get(v); if (k === undefined) { k = map.size; map.set(v, k); pos.push(...m.pos.subarray(v * 3, v * 3 + 3)); nor.push(...m.nor.subarray(v * 3, v * 3 + 3)); } out[i] = k; });
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: out };
}
// Sweep a tube along points (yarn ends, laces, wires)
export function tube(pts, r, sides = 5) {
  const pos = [], nor = [], idx = [], N = pts.length; let up = [0.3, 1, 0.2];
  for (let i = 0; i < N; i++) {
    const t = norm(sub(pts[Math.min(i + 1, N - 1)], pts[Math.max(i - 1, 0)])); const s = norm(cross(up, t)), u = cross(t, s); up = u; const R = typeof r === 'function' ? r(i / (N - 1)) : r;
    for (let k = 0; k < sides; k++) { const a = k / sides * Math.PI * 2, n = add(mul(s, Math.cos(a)), mul(u, Math.sin(a))); nor.push(...n); pos.push(...add(pts[i], mul(n, R))); }
    if (i) for (let k = 0; k < sides; k++) { const a = (i - 1) * sides + k, b = (i - 1) * sides + (k + 1) % sides, c = a + sides, d = b + sides; idx.push(a, b, d, a, d, c); }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
}
