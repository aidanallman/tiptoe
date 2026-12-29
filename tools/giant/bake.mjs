// Sculpts the giant from distance fields and writes assets/giant/giant-{high,low}.bin
//   node tools/giant/bake.mjs [part ...] [--draft]
// Every vertex carries: position, normal, 4 skin weights, two yarn coordinate frames (k1, k2) and a mask.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import * as S from './sdf.mjs';
import { REST as J, BI, BONES, ARM_DIR as A, ANKLE_H, HIP_X, EYE_R, EYE_SY, UPPER_ARM, FOREARM } from '../../src/render/giant-rig.js';
const { sphere, ellipsoid, cone, chain, torusY, rbox, smin, smax, sstep, clamp, mix, add, sub, mul, dot, norm, cross, len, rng, bez, mix3 } = S;
const args = process.argv.slice(2), draft = args.includes('--draft');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const mir = p => [Math.abs(p[0]), p[1], p[2]];
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- shapes
// SOCK. Local x is measured from the ankle, big toe toward the body's middle (-x on the left foot).
const TOES = [[-3.7, 4.4, 20.9, 3.75], [0.3, 3.9, 22.0, 2.6], [2.9, 3.6, 20.9, 2.45], [5.1, 3.3, 19.0, 2.2]];
const HOLE = [-3.9, 4.65, 22.7], HOLE_N = norm([-0.10, 0.16, 1]);
function footShape(x, y, z) {
  let d = ellipsoid([x, y, z], [0, 5.0, -3.6], [5.4, 5.4, 5.9]);
  d = smin(d, cone([x, y, z], [0, 9, -0.2], [0, 6.2, 9], 5.1, 5.0), 3);
  d = smin(d, ellipsoid([x, y, z], [0.3, 4.6, 14.6], [7.5, 4.9, 7.4]), 3.5);
  for (const t of TOES) d = smin(d, sphere([x, y, z], t, t[3]), 1.7);
  return d;
}
function sockD(p, k) {
  const x = p[0] * k - HIP_X, y = p[1], z = p[2];
  // slouch: soft rings that gather above the ankle
  const a = Math.atan2(x, z), g = sstep(8, 12, y) * sstep(24, 17, y);
  const w = Math.sin(y * 1.55 + Math.sin(a + k) * 1.5 + Math.sin(a * 2 + 1.7 * k) * 0.6);
  let d = cone([x, y, z], [0, 31, 0.2], [0, 9, 0], 5.3, 4.9) - g * (0.35 + 0.62 * w);
  d = smin(d, footShape(x, y, z), 2.6);
  // creases across the instep where the foot folds
  const c = Math.sin((z * 0.9 + y * 1.1) * 1.25 + a * 0.6) * Math.exp(-((z - 6) ** 2) / 22 - ((y - 10.5) ** 2) / 9); d -= 0.28 * c;
  d = smax(d, 0.05 - y, 1.6);
  if (k > 0) { // the hole, with a rolled, tired edge
    const q = sub([x, y, z], HOLE), h = dot(q, HOLE_N), r = Math.hypot(...sub(q, mul(HOLE_N, h)));
    if (h > -5) { d = smax(d, -Math.max(-0.1 - h, r - 3.25), 0.35); d = smax(d, -Math.max(-3.5 - h, r - 2.35), 0.3); const ang = Math.atan2(q[1], q[0]); d = smin(d, Math.hypot(r - 2.72 - 0.12 * Math.sin(ang * 5), h + 0.2 + 0.18 * Math.sin(ang * 3 + 1)) - 0.62, 0.7); }
  }
  return d;
}
// TROUSERS
function trouserD(p) {
  const q = mir(p), [x, y, z] = q;
  let leg = Math.min(cone(q, [8.0, 49, 0], [HIP_X, 30, 0], 8.7, 8.1), cone(q, [HIP_X, 30, 0], [HIP_X, 20.5, 0], 8.1, 7.5));
  const a = Math.atan2(x - HIP_X, z);
  leg -= 0.42 * Math.sin(y * 0.95 + Math.sin(a * 1 + 0.8) * 1.9) * sstep(20, 24, y) * sstep(39, 29, y); // knee and shin folds
  leg -= 0.3 * Math.sin(y * 1.5 - a * 1.5) * sstep(31, 25, y) * sstep(21, 23, y);
  let d = smin(leg, ellipsoid(p, [0, 49.5, -0.3], [15.4, 9.5, 12.4]), 5);
  d = smin(d, leg, 1); d = smax(d, -cone([x, y, z * 0.55], [0, 20, 0], [0, 35.5, 0], 1.15, 0.7), 0.6);
  // turn-up: a fat rolled band with a lip, open at the bottom
  const rr = Math.hypot(x - HIP_X, z), wob = 0.25 * Math.sin(a * 2 + 1) + 0.18 * Math.sin(a * 3);
  const band = (() => { const dx = Math.abs(rr - 7.35) - 0.65, dy = Math.abs(y - 21.6 - wob) - 2.1; return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - 0.75; })();
  const inner = Math.max(rr - 6.3, 19 - y > 6 ? 1e3 : y - 25);
  d = smax(d, 20.4 - y, 0.4); d = Math.min(d, band); d = smax(d, -inner, 0.5);
  return d;
}
// JUMPER
const armFrame = p => { const q = mir(p), r = sub(q, J.armL), t = dot(r, A); return { q, t, u: r[0] * 0.643 + r[1] * 0.766, z: r[2] }; };
const SLEEVE = UPPER_ARM + FOREARM; // wrist
function torsoD(p) {
  const [x, y, z] = p;
  let d = ellipsoid(p, [0, 57, 1.2], [20.2, 15.5, 17.4]);
  d = smin(d, ellipsoid(p, [0, 70, -0.4], [16.6, 12.5, 13.6]), 9);
  d = smin(d, cone(mir(p), [3, 77, -0.5], [13.5, 75, 0], 7.4, 7.2), 5);
  // big soft folds: weight hanging over the hem, a crease under the chest
  const a = Math.atan2(x, z);
  d -= 0.85 * Math.sin(y * 0.62 + Math.cos(a * 2) * 1.3 + 0.7 * Math.sin(a * 3 + 0.6)) * sstep(46, 50, y) * sstep(74, 62, y);
  d -= 0.5 * Math.sin(a * 5 + y * 0.18) * sstep(62, 50, y) * sstep(45, 48, y);
  d = smax(d, 46.4 - y, 2.4);
  const rr = Math.hypot(x / 1.13, z - 0.6); d = smin(d, Math.max(rr - 16.3, Math.abs(y - 49) - 4.0) , 2.2);
  const dx = Math.abs(rr - 14.6) - 1.0, dy = Math.abs(y - 45.4 - 0.4 * Math.sin(a * 2)) - 2.6;
  d = smin(d, Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - 0.9, 1.6);
  return d;
}
function sleeveD(p) {
  const f = armFrame(p), a = Math.atan2(f.z, f.u), t = f.t, r = Math.hypot(f.u, f.z);
  const rad = mix(8.0, 6.7, sstep(0, 14, t)) + 0.5 * sstep(17, 26, t) - 1.6 * sstep(26.5, 30.5, t);
  const fold = 0.62 * Math.sin(t * 0.95 + 1.2 * Math.sin(a + 0.6)) * sstep(3, 9, t) * sstep(31, 27, t) + 0.3 * Math.sin(t * 1.9 + a * 2) * sstep(19, 25, t) * sstep(31, 28, t);
  let d = Math.max((r - rad - fold) * 0.93, -9 - t, t - SLEEVE + 1.5);
  const dx = Math.abs(r - 4.6) - 0.7, dy = Math.abs(t - SLEEVE + 0.4) - 2.1; // cuff
  return smin(d, Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - 0.85, 1.3);
}
function collarD(p) { // big folded roll neck
  const a = Math.atan2(p[0], p[2]), y0 = 82.2 + 0.9 * Math.cos(a) * -1 + 0.35 * Math.sin(a * 2 + 0.5);
  const r = Math.hypot(p[0] / 1.06, p[2] - 1.2), dx = Math.abs(r - 11.0) - 0.9, dy = Math.abs(p[1] - y0) - 1.7;
  let d = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - 1.9;
  return Math.min(d, cone(p, [0, 74, 0.5], [0, 82.5, 1.2], 11.5, 9.6));
}
const jumperD = p => smin(smin(torsoD(p), sleeveD(p), 3.2), collarD(p), 1.1);
// HEAD
const EYE = J.eyeL;
function headD(p) {
  const q = mir(p), [x, y, z] = q;
  let d = ellipsoid(p, [0, 104, 0], [15.4, 14.6, 14.4]);
  d = smin(d, ellipsoid(p, [0, 94.8, 2.4], [15.3, 11.6, 13.4]), 9);
  d = smin(d, ellipsoid(q, [9.3, 94.0, 9.0], [7.5, 6.3, 6.9]), 5.5);           // cheeks
  d = smin(d, ellipsoid(p, [0, 85.4, 11.6], [4.6, 3.3, 3.8]), 4.5);             // chin
  d = smin(d, ellipsoid(p, [0, 88.4, 14.0], [5.2, 3.6, 2.9]), 3.5);           // muzzle
  d = smin(d, ellipsoid(q, [6.4, 109.4, 11.6], [5.6, 2.3, 3.0]), 3.4);        // brow ridge
  d = smax(d, -ellipsoid(q, [EYE[0] + 0.1, EYE[1], EYE[2] + 1.6], [EYE_R * 1.1, EYE_R * 1.22, EYE_R * 1.05]), 1.8);
  d = smin(d, ellipsoid(q, [7.7, 96.2, 14.0], [3.6, 0.8, 1.7]), 2.2);        // tired bags
  d = smin(d, ellipsoid(p, [0, 96.4, 19.4], [6.3, 5.6, 5.8]), 1.5);           // THE nose
  d = smin(d, ellipsoid(p, [0, 101.6, 15.2], [2.3, 4.6, 2.6]), 2.4);          // bridge
  // ears
  const e = sub(q, [17.0, 97.2, -0.4]), ex = e[0] * 0.80 - e[2] * 0.60, ez = e[0] * 0.60 + e[2] * 0.80; // turned forward and out, so it reads from the front and from the side
  let ear = ellipsoid([ex, e[1], ez], [1.9, 0.4, 0], [4.5, 5.6, 1.8]);
  ear = smax(ear, -ellipsoid([ex, e[1], ez], [2.2, 0.7, 1.7], [3.0, 3.9, 1.9]), 0.7); ear = smin(ear, ellipsoid([ex, e[1], ez], [0.9, -0.2, 0.5], [1.1, 1.7, 0.9]), 0.7);
  d = smin(d, ear, 1.6);
  d = smin(d, cone(p, [0, 88, 1], [0, 76, 1], 9.4, 9.4), 3);
  return d;
}
// HAND, left. a = along, n = back of the hand, z = thumb side
const Nn = [0.643, 0.766, 0];
const HB = [0, 1, 2].map(i => ({ b: J['f' + i + 'L'], m: J['g' + i + 'L'], r: [1.82, 1.75, 1.55][i], tip: add(J['g' + i + 'L'], add(mul(A, [3.7, 4.2, 3.2][i]), mul(Nn, -0.35))) }));
const TH = { b: J.f3L, m: J.g3L, tip: add(J.g3L, [A[0] * 1.75 - 0.2, A[1] * 1.75, 2.55]) };
function handD(p) {
  const q = mir(p), r = sub(q, J.handL), t = dot(r, A), u = dot(r, Nn), z = r[2];
  let d = ellipsoid([t, u, z], [5.2, 0.1, 0], [5.3, 2.5, 5.7]);
  d = smin(d, cone(q, add(J.handL, mul(A, -9)), add(J.handL, mul(A, 3)), 2.7, 3.0), 2.2); // a real forearm, rounded off deep inside the sleeve
  let f = 1e9; for (const h of HB) f = smin(f, Math.min(cone(q, h.b, h.m, h.r + 0.1, h.r), cone(q, h.m, h.tip, h.r, h.r + 0.12)), 0.12);
  d = smin(d, f, 1.1);
  d = smin(d, Math.min(cone(q, TH.b, TH.m, 2.3, 1.95), cone(q, TH.m, TH.tip, 1.95, 1.85)), 1.8);
  return d;
}
// THE TOE
const toeP = J.toe, toeT = J.toeTip;
const NAIL = add(toeT, [0, 1.72, 3.35]), NA_ = 0.66;
const nailQ = p => { const c = Math.cos(NA_), s = Math.sin(NA_), y = p[1] - NAIL[1], z = p[2] - NAIL[2]; return [p[0] - NAIL[0], y * c + z * s, -y * s + z * c]; };
const nailD = p => { const q = nailQ(p); return ellipsoid([q[0], q[1] + q[0] * q[0] * 0.10, q[2]], [0, -0.42, 0], [1.66, 0.72, 1.85]); };
function toeD(p) { // a knuckle, a waist, then a fat soft pad with the nail on top
  let d = cone(p, add(toeP, [0, 0, -2]), add(toeT, [0, -0.1, -1.4]), 2.45, 2.4);
  d = smin(d, ellipsoid(p, add(toeT, [0, 0.55, -1.7]), [2.35, 2.3, 1.7]), 0.7);                 // knuckle
  d = smin(d, ellipsoid(p, add(toeT, [-0.05, -0.15, 2.15]), [2.95, 2.55, 3.35]), 1.0);          // tip
  d = smin(d, ellipsoid(p, add(toeT, [-0.05, -0.95, 2.7]), [2.6, 1.9, 2.5]), 0.8);              // pad
  for (const [z, r] of [[-0.35, 0.22], [0.25, 0.16]]) d = smax(d, -(Math.hypot(p[2] - toeT[2] - z + 0.10 * (p[0] - toeT[0]) ** 2 * 0.5, Math.max(0, toeT[1] + 1.9 - p[1])) - r), 0.35); // creases over the joint
  const q = nailQ(p); d = smax(d, -ellipsoid([q[0], q[1] + q[0] * q[0] * 0.10, q[2]], [0, 0.18, 0.05], [1.95, 0.62, 2.1]), 0.3);
  return Math.min(d, nailD(p));
}
const nailM = p => nailD(p) < 0.05 ? 1 : 0;
// HAIR: a dozen and a half big soft locks piled over each other, combed by nobody, with a nest in it
const NEST = [-4.4, 121.6, 4.6], NEST_N = norm([-0.06, 1, 0.40]);
const CL = (() => {
  const L = []; let id = 0;
  const cl = (a, b, c, d, r0, r1, tag, flat = 1) => { const n = 9, pts = bez(a, b, c, d, n), rs = pts.map((_, i) => { const t = i / n; return mix(r0 * 0.75, r0, sstep(0, 0.35, t)) * (1 - sstep(0.45, 1, t)) + r1 * sstep(0.45, 1, t); }); push(pts, rs, tag); };
  const push = (pts, rs, tag) => { const n = pts.length - 1, r0 = Math.max(...rs);
    // carry one frame along the curve so strands never twist
    let u = norm(cross(norm(sub(pts[1], pts[0])), [0.3, 0.1, 1])); const fr = pts.map((q, i) => { const t = norm(sub(pts[Math.min(i + 1, n)], pts[Math.max(i - 1, 0)])); u = norm(sub(u, mul(t, dot(u, t)))); return [u, cross(t, u), t]; });
    L.push({ pts, rs, fr, tag, id: id++, tint: (id * 0.618) % 1, lo: [0, 1, 2].map(k => Math.min(...pts.map(q => q[k])) - r0), hi: [0, 1, 2].map(k => Math.max(...pts.map(q => q[k])) + r0) }); };
  // every lock starts at the parting, follows the skull, stops at the hairline and flicks out
  const C = [0, 105.0, -1.6], E = [18.6, 17.2, 17.4], part = norm([0.42, 1, 0.10]);
  const lineY = a => { const f = Math.abs(a); return mix(mix(113.6, 104.2, sstep(0.75, 1.35, f)), 95.5, sstep(1.7, 2.5, f)); };
  const lock = (az, t0, r0, r1, off, flick, side, wave, tag, extra = 0) => { // az: 0 = face, + = giant's left
    const y = (lineY(az) + extra - C[1]) / E[1], h = Math.sqrt(1 - y * y), end = [Math.sin(az) * h, y, Math.cos(az) * h], n = 15, pts = [], rs = [];
    const om = Math.acos(clamp(dot(part, end), -1, 1)), sl = t => { const a = Math.sin((1 - t) * om) / Math.sin(om), b = Math.sin(t * om) / Math.sin(om); return [0, 1, 2].map(k => part[k] * a + end[k] * b); };
    for (let i = 0; i <= n; i++) { const k = i / n, t = mix(t0, 1, k), u = sl(t), v = sl(Math.min(t + 0.02, 1.02)), dir = norm(sub(v, u)), lat = norm(cross(u, dir)); const lift = off + 1.4 * Math.sin(k * Math.PI) + flick * k ** 4, w = wave * Math.sin(k * 3.6) + side * k * k;
      pts.push([0, 1, 2].map(q => C[q] + u[q] * (E[q] + lift) + lat[q] * w)); rs.push(r0 * (0.55 + 0.45 * sstep(0, 0.35, k)) * (1 - sstep(0.5, 1.02, k)) + r1 * sstep(0.5, 1.02, k)); }
    push(pts, rs, tag); };
  const R = rng(23), J2 = s => (R() - 0.5) * 2 * s;
  // under layer, close and full
  for (let i = 0; i < 15; i++) { const az = -Math.PI + (i + 0.5) / 15 * TAU, f = Math.abs(az) < 1.0; lock(az, 0.12, 5.4, 0.8, -1.9, f ? 0.0 : 1.4 + R(), J2(1.2) - (f ? 1.5 : 0), J2(0.8), f ? 'fringe' : Math.abs(az) > 1.9 ? 'back' : 'side', f ? J2(0.8) - 1.2 : J2(1.2) - 2.6); }
  // top layer, bolder, with opinions
  for (const [az, t0, r, fl, sd, ex] of [[-0.95, 0.10, 5.0, 2.6, 2.0, -1.0], [-0.42, 0.08, 5.6, 2.2, 3.4, -0.6], [0.10, 0.10, 5.2, 2.8, 3.2, 1.8], [0.62, 0.16, 4.8, 3.2, -2.4, 1.4], [1.22, 0.10, 5.4, 4.8, -1.0, 0.5], [-1.55, 0.14, 5.4, 5.2, 1.2, 0], [1.95, 0.14, 5.6, 5.4, 0.8, 1.5], [-2.15, 0.14, 5.6, 5.0, -1.2, 2], [2.65, 0.14, 5.6, 4.0, 1, 2], [-2.8, 0.14, 5.6, 4.2, -1, 1], [3.14, 0.14, 5.6, 4.4, 1, 1]]) lock(az, t0, r, 0.6, 0.4, Math.abs(az) < 0.9 ? 0.3 : fl, sd, J2(1.0), Math.abs(az) < 0.9 ? 'fringe' : Math.abs(az) > 1.9 ? 'back' : 'side', az > -1 && az < 0.2 ? ex - 2.2 : ex);
  // the cowlick
  cl([9, 117, -3], [11, 127, -3], [9.5, 135, -1], [16.0, 134.6, 1.5], 3.9, 0.9, 'tuft'); cl([7, 117, -6], [6, 126, -8], [3, 131.5, -8], [-2.2, 130.0, -7], 3.9, 0.9, 'tuft');
  return L;
})();
const chainS = (p, pts, rs) => { let d = 1e9; for (let i = 0; i < pts.length - 1; i++) { const e = cone(p, pts[i], pts[i + 1], rs[i], rs[i + 1]); d = smin(d, e, 0.9); } return d + 0.12; };
const nestF = p => { const q = sub(p, NEST), h = dot(q, NEST_N), r = sub(q, mul(NEST_N, h)), a = Math.atan2(r[0], r[2]), R = len(r); return { h, R, a }; };
function nestD(p) { const { h, R, a } = nestF(p); if (Math.abs(h) > 6 || R > 13) return 4; const t = Math.atan2(h - 0.6, R - 7.0); return Math.hypot(R - 7.0 - 0.35 * Math.sin(a * 3 + 1), (h - 0.6 - 0.3 * Math.sin(a * 2)) * 0.95) - 2.5 - 0.34 * Math.sin(t * 5 + a * 9); }
function hairD(p) {
  const hl = dot(sub(p, [0, 115.6, 12.0]), [0, 0.70, -0.71]) - 0.35 * Math.sin(p[0] * 0.5 + p[2] * 0.45);
  let k = ellipsoid(p, [0, 104, 0], [15.4, 14.6, 14.4]); k = smin(k, ellipsoid(p, [0, 94.8, 2.4], [15.3, 11.6, 13.4]), 9); k = smin(k, ellipsoid(mir(p), [9.3, 94.0, 9.0], [7.5, 6.3, 6.9]), 5.5); k = smin(k, cone(p, [0, 88, 1], [0, 76, 1], 9.4, 9.4), 3); // the bare skull, no ears
  let d = Math.max(k - mix(-1.7, 2.5, sstep(-2.2, 4.6, hl)), -hl - 3.4); d = smin(d, ellipsoid(p, [0, 105.6, -1.8], [18.0, 16.4, 16.8]) + 9 * sstep(11, 3, hl), 1.5);
  for (const c of CL) {
    let m = 0; for (let k = 0; k < 3; k++) { const e = Math.max(c.lo[k] - p[k], p[k] - c.hi[k], 0); m += e * e; }
    if (m > 9 && m > (d + 1.2) * (d + 1.2) && d > -1) continue;
    d = smin(d, chainS(p, c.pts, c.rs), 1.5);
  }
  const f = nestF(p); if (f.R < 13 && Math.abs(f.h) < 9) { d = smax(d, -ellipsoid([f.R, f.h - 2.6, 0], [0, 0, 0], [6.4, 4.2, 6.4]), 1.0); d = smin(d, nestD(p), 0.8); }
  return d;
}
function hairFlow(p) { // which lock are we on, and where along it
  if (nestD(p) < 0.5) { const { h, R, a } = nestF(p), t = Math.atan2(h - 0.6, R - 7.0); return { k: [Math.cos(t + a * 2), Math.sin(t + a * 2), a * 7], tint: 0.85, tip: 0.5, id: 'nest' }; }
  let best = 1e9, o = null; for (const c of CL) for (let i = 0; i < c.pts.length - 1; i++) { const a = c.pts[i], b = c.pts[i + 1], ab = sub(b, a), t = clamp(dot(sub(p, a), ab) / dot(ab, ab)), q = add(a, mul(ab, t)), e = len(sub(p, q)) - mix(c.rs[i], c.rs[i + 1], t); if (e < best) { best = e; const r = sub(p, q), u = norm(add(mul(c.fr[i][0], 1 - t), mul(c.fr[i + 1][0], t))), v = norm(add(mul(c.fr[i][1], 1 - t), mul(c.fr[i + 1][1], t))), x = dot(r, u), y = dot(r, v), l = Math.hypot(x, y) || 1; o = { k: [x / l, y / l, (i + t) * 2.4 + c.id * 7], tint: c.tint, tip: (i + t) / (c.pts.length - 1), id: c.tag }; } }
  return best > 2.5 ? { k: [p[0] / 18, p[2] / 18, p[1] * 0.2], tint: 0.3, tip: 0.1, id: '' } : o;
}
// BROWS: fat woolly caterpillars
const browPts = (() => bez([3.1, 109.9, 16.2], [5.2, 112.0, 16.4], [8.6, 112.0, 15.2], [12.0, 109.6, 11.8], 8))();
const browD = p => chain(mir(p), browPts, browPts.map((_, i) => 1.62 * Math.sin((i + 1.6) / 10.4 * Math.PI) ** 0.6 + 0.12 * (i % 2)));
// LIDS: half shells that roll around the eyeball
const lidD = (p, up) => { const q = sub(mir(p), EYE), r = len(q), o = Math.abs(r - EYE_R * 1.085) - 0.26; return smax(o - 0.12, up ? -q[1] : q[1], 0.5); };
// BIRD, asleep, facing +z, sitting at the origin
function birdD(p) {
  let d = ellipsoid(p, [0, 1.9, -0.1], [2.25, 2.1, 2.7]);
  d = smin(d, sphere(p, [0.25, 3.5, 1.25], 1.62), 0.8);
  d = smin(d, cone(p, [0, 2.0, -2.0], [0, 2.5, -4.3], 0.95, 0.45), 0.7);
  const q = mir(p); d = smin(d, ellipsoid(q, [1.95, 2.0, -0.5], [0.62, 1.35, 2.2]), 0.25);
  return Math.min(d, cone(p, [0.25, 3.15, 2.6], [0.35, 2.85, 3.75], 0.5, 0.1));
}
// SHOE hanging sole-back, toe down. Modelled heel at the top: +y is toward the laces' tie, toe at -y.
function shoeParts(p) { // x wide, y up along the shoe (heel +), z = top of the shoe toward +z
  const L = 13.5; const [x, y, z] = p;
  const wy = clamp((y + L) / (2 * L)), half = 4.7 + 1.0 * Math.sin((1 - wy) * 2.6) - 0.5 * wy;
  const plan = (px, py) => { const ey = Math.abs(py) - (L - half); return ey > 0 ? Math.hypot(px, ey) - half : Math.abs(px) - half; };
  const pl = plan(x, y);
  const slab = (d2, z0, h, r) => { const a = d2 + r, b = Math.abs(z - z0) - h + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };
  const sole = slab(pl - 0.55, -5.2, 1.45, 0.75);
  const hgt = mix(3.4, 8.8, sstep(-5, 5.5, y)); // toe box low, ankle high
  let up = ellipsoid(p, [0, -7.6, -3.2], [5.0, 6.2, 5.2]); up = smin(up, ellipsoid(p, [0, 5.5, -1.2], [4.7, 8.0, 7.6]), 4.5);
  up = smax(up, -4.2 - z, 0.3);
  const mouth = ellipsoid(p, [0, 7.6, 6.6], [3.2, 5.2, 7.2]); up = smax(up, -mouth, 0.7);
  const cap = smax(ellipsoid(p, [0, -7.9, -3.2], [5.35, 6.4, 5.35]), y + 8.6 - x * x * 0.05, 0.5);
  const tongue = ellipsoid([x, y * 0.94 + z * 0.34, -y * 0.34 + z * 0.94], [0, 1.4, 4.6], [2.7, 5.2, 0.75]);
  return { sole, up, cap: smax(cap, -4.0 - z, 0.3), tongue };
}
const shoeD = p => { const s = shoeParts(p); return Math.min(s.sole, smin(s.up, s.tongue, 0.25), s.cap); };

const bodyD = p => { // everything, for ambient occlusion
  let d = Math.min(trouserD(p), jumperD(p)); if (p[1] < 34) d = Math.min(d, sockD(p, p[0] > 0 ? 1 : -1));
  if (p[1] > 74) d = Math.min(d, headD(p), hairD(p)); if (Math.abs(p[0]) > 34) d = Math.min(d, handD(p)); return d;
};
const ao = (p, n, f) => { let o = 0, w = 0; for (const h of [0.7, 1.8, 4, 8]) { const d = f(add(p, mul(n, h))); o += clamp(1 - d / h) * (1 / h + 0.12); w += 1 / h + 0.12; } return clamp(1 - o / w * 0.95); };

// ---------------------------------------------------------------- skin weights
const W = (...a) => { const o = []; for (let i = 0; i < a.length; i += 2) if (a[i + 1] > 0.004) o.push([a[i], a[i + 1]]); return o; };
const bend = s => { const x = clamp(s, -1, 1), f = v => v * v * (3 - 2 * v); return x < 0 ? [f(-x), 1 - f(-x), 0] : [0, 1 - f(x), f(x)]; }; // upper, middle, lower
function sockW(p) { const s = p[0] > 0 ? 'L' : 'R', z = p[2]; const v = sockK(p)[2], [a, b, c] = bend((v - 22.5) / 7); const t = sstep(13.5, 19.5, z);
  let toe = 0; if (s === 'L') { toe = sstep(4.6, 2.4, Math.hypot(p[0] - J.toe[0], p[1] - J.toe[1])) * sstep(19, 23, z) * 0.6; }
  return W('shin' + s, a, 'ank' + s, b, 'foot' + s, c * (1 - t), 'ball' + s, c * t * (1 - toe), 'toe', c * t * toe); }
function trouserW(p) { const s = p[0] > 0 ? 'L' : 'R', o = p[0] > 0 ? 'R' : 'L', sh = 0.5 + 0.5 * sstep(0, 5, Math.abs(p[0]));
  const [h0, h1, h2] = bend((47 - p[1]) / 7), [k0, k1, k2] = bend((J.kneeL[1] - p[1]) / 7.5);
  return W('pelvis', h0, 'hip' + s, h1 * sh, 'hip' + o, h1 * (1 - sh), 'thigh' + s, h2 * k0 * sh, 'thigh' + o, h2 * k0 * (1 - sh), 'knee' + s, h2 * k1, 'shin' + s, h2 * k2); }
function jumperW(p) {
  const s = p[0] > 0 ? 'L' : 'R', f = armFrame(p), y = p[1];
  const arm = sstep(-3.5, 6, f.t) * Math.max(sstep(-1.6, 2.2, torsoD(p) - sleeveD(p)), sstep(-3, 2, f.u) * 0.9), [e0, e1, e2] = bend((f.t - UPPER_ARM) / 6.5);
  const t = 1 - arm, cl = t * sstep(5, 13, Math.abs(p[0])) * sstep(67, 76, y) * 0.85, r = t - cl;
  const nk = sstep(79.5, 83.5, y) * sstep(15, 12, Math.hypot(p[0], p[2])) * 0.45, q = r * (1 - nk);
  const hem = sstep(52, 46, y) * 0.75, bl = Math.exp(-((y - 56) ** 2) / 70 - p[0] ** 2 / 160) * sstep(2, 16, p[2]) * 0.8 * (1 - hem);
  const ch = sstep(58, 69, y), lo = sstep(56, 48, y), sp = 1 - ch - lo > 0 ? 1 - ch - lo : 0, k = (1 - hem) * (1 - bl) / (ch + lo + sp);
  return W('arm' + s, arm * e0, 'elbow' + s, arm * e1, 'fore' + s, arm * e2, 'clav' + s, cl, 'neck', r * nk, 'hem', q * hem, 'belly', q * bl, 'chest', q * k * ch, 'pelvis', q * k * lo, 'spine', q * k * sp);
}
function headW(p) { const q = mir(p), s = p[0] > 0 ? 'L' : 'R';
  const nose = sstep(7.4, 4.2, len(sub(p, [0, 96.4, 19.8]))), ear = sstep(15.6, 18.4, q[0]) * sstep(9, 6.5, Math.abs(p[1] - 97.2));
  const ch = Math.exp(-(len(sub(q, [10.2, 92.4, 11.5])) ** 2) / 34) * 0.95 * (1 - nose), neck = sstep(85, 79, p[1]);
  const m = Math.max(0, 1 - nose - ear - ch); return W('nose', nose, 'ear' + s, ear, 'cheek' + s, ch, 'neck', m * neck, 'head', m * (1 - neck)); }
function handW(p) { const s = p[0] > 0 ? 'L' : 'R', q = mir(p); let best = 0, d0 = 1e9; HB.concat([TH]).forEach((h, i) => { const d = Math.min(cone(q, h.b, h.m, 1.9, 1.9), cone(q, h.m, h.tip, 1.9, 1.9)); if (d < d0) { d0 = d; best = i; } });
  const h = best < 3 ? HB[best] : TH, dir = norm(sub(h.m, h.b)), t = dot(sub(q, h.b), dir), L = len(sub(h.m, h.b));
  const f = sstep(-1.6, 1.4, t) * (best === 3 ? sstep(3.2, 1.0, d0) : 1), g = sstep(L - 1.5, L + 1.5, t) * f; const wr = (1 - f) * sstep(1.4, -2.4, dot(sub(q, J.handL), A)); // the skin bends at the wrist, the forearm stays in the sleeve
  return W('fore' + s, wr, 'hand' + s, 1 - f - wr, 'f' + best + s, f - g, 'g' + best + s, g); }
function toeW(p) { const t = sstep(toeP[2] - 1.2, toeP[2] + 2.6, p[2]); return W('toe', 1 - t, 'toeTip', t); }
function hairW(p, fl) { let t = fl.id === 'tuft' ? sstep(121, 131, p[1]) : 0, f = fl.id === 'fringe' ? sstep(118, 111, p[1]) * 0.7 : 0, b = fl.id === 'back' ? sstep(112, 94, p[1]) * 0.75 : fl.id === 'side' ? sstep(110, 101, p[1]) * 0.4 : 0; return W('tuft', t, 'hairF', f, 'hairB', b, 'head', 1 - t - f - b); }
const browW = p => { const s = p[0] > 0 ? 'L' : 'R', t = sstep(5, 10.4, Math.abs(p[0])); return W('browI' + s, 1 - t, 'browO' + s, t); };

// ---------------------------------------------------------------- yarn coordinates: (cos, sin, along)
function sockK(p) { const k = p[0] > 0 ? 1 : -1, x = p[0] * k - HIP_X, y = p[1], z = p[2], R = 7; let f, v;
  if (y > 12) { f = z; v = 30 - y; } else if (z > 7) { f = y - 5; v = 18 + R * Math.PI / 2 + (z < 17 ? z - 7 : 10 + 7.2 * Math.atan2((z - 17) * 1.15, Math.hypot(x * 0.72, f) + 1e-3)); } else { const a = 7 - z, b = 12 - y; f = R - Math.hypot(a, b); v = 18 + R * Math.atan2(b, a); }
  const l = Math.hypot(x, f) || 1; return [x / l, f / l, v]; }
const torsoK = p => { const l = Math.hypot(p[0], p[2] - 0.6) || 1; return [p[0] / l, (p[2] - 0.6) / l, p[1]]; };
const sleeveK = p => { const f = armFrame(p), l = Math.hypot(f.u, f.z) || 1; return [f.z / l, f.u / l, f.t]; };
const legK = p => { const s = p[0] > 0 ? 1 : -1, x = p[0] - s * HIP_X, l = Math.hypot(x, p[2]) || 1; return [x / l, p[2] / l, p[1]]; };

// ---------------------------------------------------------------- build
const parts = {}; // name -> { list of finished chunks }
const want = n => { const w = args.filter(a => !a.startsWith('--')); return !w.length || w.includes(n); };
function finish(name, m, f) { // f(p, n) -> { w, k1, k2, m }
  const nv = m.pos.length / 3, si = new Uint8Array(nv * 4), sw = new Uint8Array(nv * 4), k1 = new Float32Array(nv * 4), k2 = new Float32Array(nv * 4), mk = new Uint8Array(nv * 4);
  for (let i = 0; i < nv; i++) {
    const p = [...m.pos.subarray(i * 3, i * 3 + 3)], n = [...m.nor.subarray(i * 3, i * 3 + 3)], o = f(p, n);
    const w = o.w.sort((a, b) => b[1] - a[1]).slice(0, 4), sum = w.reduce((a, b) => a + b[1], 0); let left = 255;
    w.forEach(([b, v], j) => { if (BI[b] === undefined) throw new Error('bone ' + b); si[i * 4 + j] = BI[b]; const q = j === w.length - 1 ? left : Math.min(left, Math.round(v / sum * 255)); sw[i * 4 + j] = q; left -= q; });
    k1.set(o.k1 || [0, 0, 0, 0], i * 4); k2.set(o.k2 || [0, 0, 0, 0], i * 4); mk.set((o.m || [1, 0, 0, 0]).map(v => Math.round(clamp(v) * 255)), i * 4);
  }
  (parts[name] ||= []).push({ ...m, si, sw, k1, k2, mk });
}
const TRI = { high: { jumper: 11000, trousers: 4600, sock: 5700, head: 7000, hand: 1850, toe: 1100, hair: 7800, brow: 260, lid: 330, bird: 460, shoe: 2200 }, low: { jumper: 4200, trousers: 1700, sock: 2200, head: 3400, hand: 820, toe: 420, hair: 3100, brow: 120, lid: 160, bird: 190, shoe: 760 } };
const mirrorMesh = m => { const o = { pos: m.pos.slice(), nor: m.nor.slice(), idx: m.idx.slice() }; for (let i = 0; i < o.pos.length; i += 3) { o.pos[i] *= -1; o.nor[i] *= -1; } for (let i = 0; i < o.idx.length; i += 3) { const t = o.idx[i]; o.idx[i] = o.idx[i + 1]; o.idx[i + 1] = t; } return o; };
const cache = {}; const cs = draft ? 1.6 : 1;
function sculpt(key, f, lo, hi, cell, tris, extra, w) { const t0 = Date.now(); const M = cache[key] ||= S.mesh(f, lo, hi, cell * cs); const m = S.decimate(M, tris, extra, w); S.snap(m, f, 0.1, 2); console.log(`${key}: ${M.idx.length / 3} -> ${m.idx.length / 3} tris, ${Date.now() - t0} ms`); return m; }
const place = (m, o, s = 1) => { const q = { pos: m.pos.slice(), nor: m.nor, idx: m.idx }; for (let i = 0; i < q.pos.length; i += 3) for (let k = 0; k < 3; k++) q.pos[i + k] = m.pos[i + k] * s + o[k]; return q; };

function build(lod) {
  for (const k in parts) delete parts[k]; const T = TRI[lod];
  if (want('jumper')) finish('jumper', sculpt('jumper', jumperD, [-46, 39, -22], [46, 92, 24], 0.72, T.jumper, p => { const f = armFrame(p); return [sstep(-3, 6, f.t) * 0.3, sstep(10, 24, f.t) * 0.5]; }), (p, n) => {
    const f = armFrame(p), col = sstep(-0.2, 0.5, torsoD(p) - collarD(p)); return { w: jumperW(p), k1: [...torsoK(p), Math.min(torsoD(p) - sleeveD(p), f.t + 1.5)], k2: [...sleeveK(p), col], m: [ao(p, n, bodyD), sstep(76, 81, p[1]) * sstep(17, 14, Math.hypot(p[0], p[2])), 0, 0] }; });
  if (want('trousers')) finish('trousers', sculpt('trousers', trouserD, [-20, 17, -18], [20, 62, 18], 0.62, T.trousers), (p, n) => ({ w: trouserW(p), k1: [...legK(p), 0], k2: [0, 0, 0, 0], m: [ao(p, n, bodyD), sstep(24.6, 24.0, p[1]), 0, 0] }));
  if (want('sock')) for (const k of [1, -1]) {
    const lo = [HIP_X - 9.5, -0.6, -11], hi = [HIP_X + 9.5, 29, 28]; if (k < 0) { const a = lo[0]; lo[0] = -hi[0]; hi[0] = -a; }
    const f = p => Math.max(sockD(p, k), p[1] - 27.5), m = sculpt('sock' + k, f, lo, hi, 0.36, T.sock, null, 0.35);
    finish('sock', m, (p, n) => { let fray = 0; if (k > 0) { const q = sub([p[0] - HIP_X, p[1], p[2]], HOLE), h = dot(q, HOLE_N), r = Math.hypot(...sub(q, mul(HOLE_N, h))); fray = h > -4 ? sstep(5.2, 2.9, r) : 0; }
      return { w: sockW(p), k1: [...sockK(p), k], m: [ao(p, n, q => Math.min(sockD(q, k), trouserD(q), q[1] > 20 ? jumperD(q) : 9)), fray, sstep(24, 22, p[1]), 0] }; });
    if (k > 0) { // loose yarn ends round the hole
      const R = rng(7), n = norm(HOLE_N), u = norm(cross([0, 1, 0], n)), v = cross(n, u), c0 = add([HIP_X, 0, 0], HOLE);
      for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + R() * 0.8 + 0.4, d = add(mul(u, Math.cos(a)), mul(v, Math.sin(a))), b = add(c0, add(mul(d, 2.75), mul(n, 0.1))), l = 1.1 + R() * 1.7, si = add(mul(u, -Math.sin(a)), mul(v, Math.cos(a))), tw = (R() - 0.5) * 2.4;
        const e = add(b, add(mul(d, l * 0.55), add(mul(n, l * 0.75), mul(si, tw)))), g = [0, -0.5 * l * R(), 0];
        finish('sock', S.tube(bez(b, add(b, add(mul(n, l * 0.5), mul(d, 0.2))), add(e, mul(n, -0.2)), add(e, g), lod === 'high' ? 6 : 3), t => 0.17 * (1 - 0.3 * t), lod === 'high' ? 5 : 3), p => ({ w: W('toe', 0.4, 'ballL', 0.6), k1: [Math.cos(a), Math.sin(a), 44, 1], m: [0.95, 1, 1, 1] })); }
    }
  }
  if (want('skin')) {
    const blush = p => { const q = mir(p); return clamp(Math.exp(-(len(sub(q, [10.8, 93.6, 13])) ** 2) / 26) * 0.85 + sstep(6.8, 4.4, len(sub(p, [0, 96.0, 20.2]))) * 0.8 + sstep(16.4, 19.5, q[0]) * 0.7); };
    finish('skin', sculpt('head', p => Math.max(headD(p), 78 - p[1]), [-24, 77, -17], [24, 120, 28], 0.62, T.head, p => [blush(p) * 0.25], 0.6), (p, n) => ({ w: headW(p), k1: [0, 0, 0, 0], m: [ao(p, n, q => Math.min(headD(q), hairD(q), collarD(q))), blush(p), Math.max(sstep(16.6, 19.5, Math.abs(p[0])) * sstep(8, 5, Math.abs(p[1] - 97.2)), 0.42 * sstep(7.4, 5.0, len(sub(p, [0, 96.0, 20.2])))), 0] }));
    const hm = sculpt('hand', handD, [28, 31, -9], [60, 65, 13], 0.42, T.hand, null, 0.4);
    for (const m of [hm, mirrorMesh(hm)]) finish('skin', m, (p, n) => { const q = mir(p), tip = Math.min(...HB.concat([TH]).map(h => len(sub(q, h.tip)))); return { w: handW(p), m: [0.55 + 0.45 * ao(p, n, q => Math.min(handD(q), sleeveD(q))), sstep(3.4, 1.2, tip) * 0.5 + 0.12, 0.06, 0] }; });
    finish('skin', sculpt('toe', toeD, [-1, 0, 16], [11, 10, 32], 0.27, T.toe, p => [nailM(p) * 0.6], 0.4), (p, n) => ({ w: toeW(p), m: [ao(p, n, q => Math.min(toeD(q), sockD(q, 1))), 0.30 + 0.35 * sstep(25, 28.5, p[2]), 0.45, nailM(p) * 0.5] }));
    for (const up of [1, 0]) { const NA = lod === 'high' ? 26 : 16, prof = []; const Ro = EYE_R * 1.145, Ri = EYE_R * 1.03, rm = (Ro + Ri) / 2, th = (Ro - Ri) / 2; const NP = lod === 'high' ? 7 : 5;
      for (let i = 0; i <= NP; i++) { const a = i / NP * Math.PI / 2 * 0.985; prof.push([Math.sin(a) * Ro, Math.cos(a) * Ro, Math.sin(a), Math.cos(a)]); } for (const b of [45, 90, 135]) { const t = b / 180 * Math.PI; prof.push([rm + Math.cos(t) * th, -Math.sin(t) * th, Math.cos(t), -Math.sin(t)]); } prof.push([Ri, 0.1, -1, 0], [Math.sin(1.2) * Ri, Math.cos(1.2) * Ri, -0.93, -0.36]);
      for (const k of [1, -1]) { const pos = [], nor = [], idx = [], f = up ? 1 : -1; for (const [r, h, nr, nh] of prof) for (let a = 0; a < NA; a++) { const c = Math.cos(a / NA * TAU), s = Math.sin(a / NA * TAU); pos.push(EYE[0] * k + c * r, EYE[1] + h * f, EYE[2] + s * r); nor.push(c * nr, nh * f, s * nr); }
        for (let i = 0; i < prof.length - 1; i++) for (let a = 0; a < NA; a++) { const A0 = i * NA + a, B0 = i * NA + (a + 1) % NA, C = A0 + NA, D = B0 + NA; if (f > 0) idx.push(A0, B0, D, A0, D, C); else idx.push(A0, D, B0, A0, C, D); }
        finish('skin', { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) }, (p, n) => { const h = (p[1] - EYE[1]) * f; return { w: W((up ? 'lidU' : 'lidD') + (k > 0 ? 'L' : 'R'), 1), m: [0.86 + 0.14 * sstep(0, 2.5, h), up ? 0.40 : 0.5, 0.1, (h < 0.2 ? 1 : 0.5 * sstep(1.6, 0.2, h) * (up ? 1 : 0.6)) * sstep(0.8, 2.2, p[2] - EYE[2] - 0.22 * (Math.abs(p[0]) - EYE[0]))] }; }); } }
  }
  if (want('hair')) {
    finish('hair', sculpt('hair', hairD, [-28, 82, -29], [28, 141, 27], 0.74, T.hair, null, 0.45), (p, n) => { const f = hairFlow(p); return { w: hairW(p, f), k1: [...f.k, 0], m: [ao(p, n, q => Math.min(hairD(q), headD(q))), f.tip, f.tint, f.id === 'nest' ? 0.4 : 0] }; });
    const bm = sculpt('brow', p => browD(p), [1, 106, 11], [14.5, 115, 20.5], 0.4, T.brow, null, 0.3);
    for (const m of [bm, mirrorMesh(bm)]) finish('hair', m, (p, n) => ({ w: browW(p), k1: [clamp(n[1], -1, 1), n[2], Math.abs(p[0]) * 0.5, 0], m: [0.95, 0.25, 0.15, 1] }));
  }
  if (want('props')) { // colours live in the mask here: rgb + occlusion in k1.w
    const bird = sculpt('bird', birdD, [-3.4, -0.6, -5.2], [3.4, 5.8, 4.4], 0.3, T.bird, null, 0.3);
    const pal = [[[0.62, 0.72, 0.80], [0.93, 0.90, 0.82]], [[0.78, 0.55, 0.42], [0.95, 0.86, 0.74]], [[0.55, 0.62, 0.58], [0.88, 0.88, 0.78]]];
    for (let i = 0; i < 3; i++) finish('props', place(bird, J['bird' + i], 1.3), (P, n) => { const p = mul(sub(P, J['bird' + i]), 1 / 1.3); let c = mix3(pal[i][0], pal[i][1], sstep(-0.1, 0.55, n[2] * 0.7 - n[1] * 0.35 + (p[2] - 1) * 0.22)); if (cone(p, [0.25, 3.15, 2.6], [0.35, 2.85, 3.75], 0.5, 0.1) < 0.1) c = [0.95, 0.62, 0.25]; const q = mir(sub(p, [0.25, 0, 0])); if (Math.abs(q[0] - 0.95) < 0.38 && Math.abs(p[1] - 3.55) < 0.17 && p[2] > 1.6) c = [0.12, 0.1, 0.12]; const o = ao(p, n, birdD); return { w: W('bird' + i, 1), k1: [0, 0, 1, o], m: [...c, 0] }; });
    { const R = rng(19), u = norm(cross(NEST_N, [0, 0, 1])), v = cross(u, NEST_N); for (let i = 0; i < 13; i++) { const a = R() * TAU, g = (R() - 0.5) * 1.1, P = (t, r, h) => add(NEST, add(add(mul(u, Math.sin(a + t) * r), mul(v, Math.cos(a + t) * r)), mul(NEST_N, h))), h0 = 1.4 + R() * 2.0, l = 0.7 + R() * 0.7, c = i % 4 === 3 ? [0.80, 0.26, 0.22] : [0.82, 0.70, 0.46];
      finish('props', S.tube([P(-l, 9.0 + g, h0 - 0.6), P(-l * 0.4, 8.9, h0 + 0.5), P(l * 0.3, 8.6, h0 + 0.7), P(l, 9.6 + R() * 1.6, h0 + 0.5 + R())], 0.26, lod === 'high' ? 4 : 3), () => ({ w: W('head', 1), k1: [0, 0, 1, 0.9], m: [...c, 0] })); } }
    const shoe = sculpt('shoe', shoeD, [-7, -15.5, -8], [7, 15.5, 9.5], 0.42, T.shoe, p => { const s = shoeParts(p); return [s.sole < 0.1 ? 0.4 : 0, s.cap < 0.1 ? 0.4 : 0]; }, 0.4);
    for (const s of ['L', 'R']) {
      finish('props', shoe, (p, n) => { const q = shoeParts(p), o = ao(p, n, shoeD); let c = [0.17, 0.47, 0.46]; if (q.tongue < 0.12) c = [0.24, 0.56, 0.53]; if (ellipsoid(p, [0, 7.6, 6.6], [3.2, 5.2, 7.2]) < 0.35) c = [0.34, 0.25, 0.20]; if (q.cap < 0.1) c = [0.90, 0.84, 0.70]; if (q.sole < 0.1) c = Math.abs(p[2] + 4.7) < 0.32 ? [0.76, 0.22, 0.17] : [0.90, 0.84, 0.70]; return { w: W('shoe' + s, 1), k1: [0, 0, 0.6, o], m: [...c, 0] }; });
      const lace = pts => finish('props', S.tube(pts, 0.36, lod === 'high' ? 5 : 3), () => ({ w: W('shoe' + s, 1), k1: [0, 0, 0.8, 1], m: [0.95, 0.92, 0.84, 0] }));
      const surf = (x, y) => { let z = 12; for (let i = 0; i < 40; i++) { const d = shoeD([x, y, z]); z -= d * 0.8; if (d < 0.01) break; } return z + 0.2; };
      for (let i = 0; i < 4; i++) { const y = -4.6 + i * 1.9; for (const k of [1, -1]) lace([-2.5, -1.3, 0, 1.3, 2.5].map((x, j) => [x, y + k * x * 0.32, surf(x, y + k * x * 0.32) + (k > 0 ? 0.15 : 0)])); }
    }
  }
  return parts;
}
// Mouth ground: how far forward the face is at (x, y), so the runtime can lay a moving mouth on it
const face = { x0: -13, x1: 13, y0: 80, y1: 96, nx: 27, ny: 17, z: [] };
for (let j = 0; j < face.ny; j++) for (let i = 0; i < face.nx; i++) { const x = mix(face.x0, face.x1, i / (face.nx - 1)), y = mix(face.y0, face.y1, j / (face.ny - 1)); let z = 30; const f = p => { const noNose = headD(p); return noNose; }; for (let k = 0; k < 80 && z > 0; k++) { const d = f([x, y, z]); z -= Math.max(d * 0.8, 0); if (d < 0.004) break; } face.z.push(+z.toFixed(2)); }

function write(lod) {
  const P = build(lod), head = { bones: BONES, face, meshes: {} }, bufs = []; let off = 0, tris = 0;
  const put = a => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); const o = off; bufs.push(b); off += b.length; const pad = (4 - off % 4) % 4; if (pad) { bufs.push(Buffer.alloc(pad)); off += pad; } return [o, a.length]; };
  for (const name in P) {
    const L = P[name], nv = L.reduce((a, m) => a + m.pos.length / 3, 0), ni = L.reduce((a, m) => a + m.idx.length, 0);
    const pos = new Uint16Array(nv * 4), nor = new Int8Array(nv * 4), si = new Uint8Array(nv * 4), sw = new Uint8Array(nv * 4), k1 = new Int16Array(nv * 4), k2 = new Int16Array(nv * 4), mk = new Uint8Array(nv * 4), idx = new (nv > 65535 ? Uint32Array : Uint16Array)(ni);
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const m of L) for (let i = 0; i < m.pos.length; i++) { lo[i % 3] = Math.min(lo[i % 3], m.pos[i]); hi[i % 3] = Math.max(hi[i % 3], m.pos[i]); }
    const size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]); let v = 0, q = 0;
    for (const m of L) { const n = m.pos.length / 3; for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { pos[(v + i) * 4 + k] = Math.round((m.pos[i * 3 + k] - lo[k]) / size * 65535); nor[(v + i) * 4 + k] = Math.round(clamp(m.nor[i * 3 + k], -1, 1) * 127); } }
      si.set(m.si, v * 4); sw.set(m.sw, v * 4); mk.set(m.mk, v * 4); for (let i = 0; i < n * 4; i++) { k1[v * 4 + i] = Math.round(clamp(m.k1[i] / 100, -1, 1) * 32767 * (i % 4 < 2 ? 50 : 1)); k2[v * 4 + i] = Math.round(clamp(m.k2[i] / 100, -1, 1) * 32767 * (i % 4 < 2 ? 50 : 1)); }
      for (let i = 0; i < m.idx.length; i++) idx[q + i] = m.idx[i] + v; v += n; q += m.idx.length; }
    head.meshes[name] = { nv, ni, lo, size, wide: nv > 65535, pos: put(pos)[0], nor: put(nor)[0], si: put(si)[0], sw: put(sw)[0], k1: put(k1)[0], ...(name === 'jumper' ? { k2: put(k2)[0] } : {}), mk: put(mk)[0], idx: put(idx)[0] };
    tris += ni / 3; console.log(`  ${lod} ${name}: ${ni / 3} tris, ${nv} verts`);
  }
  let js = JSON.stringify(head); while (js.length % 4) js += ' '; const h = Buffer.alloc(8); h.write('TTOE', 0); h.writeUInt32LE(js.length, 4);
  const f = path.join(root, 'assets/giant', `giant-${lod}.bin`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.concat([h, Buffer.from(js), ...bufs])); console.log(`${lod}: ${tris} tris, ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
}
write('high'); if (!draft) write('low');
