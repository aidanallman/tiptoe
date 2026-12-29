// The architects' office. Turns every building in the map into real little architecture, merged by neighbourhood.
import * as THREE from 'three';
import { rng } from '../../map/geom.js';
import { M } from './bake.js';
import { WIN } from './windows.js';
const X = { CLOCK: 18, AWNING: 19, GLOWCAP: 20 };
const lin = (h) => { const c = new THREE.Color(h); return [Math.sqrt(c.r), Math.sqrt(c.g), Math.sqrt(c.b)]; };
const pal = (s) => s.split(' ').map(h => lin('#' + h));
const WALLS = {
  oldtown: pal('d9b98c e3d2b4 c98f6e c9a27a b9b796 dcc9a0 a9b3a6 cf9f8a e0bf7f b98a72 d8cfc0'),
  canals: pal('9a5540 7d4336 b26a4c 6b3f3a c7ab86 8d5a48 d6c4a4 5f4a48 a34f3c'),
  tramtown: pal('b7ab98 a3a69c cbb99a 9a8f86 bda58c 8e9a98 c9c2b0 a98b78'),
  hills: pal('e6dcc6 d9cfb8 cfb99a e0d0ae c4b9a4 d7b89a'), home: pal('e6dcc6 d9cfb8 cfb99a e0d0ae'),
};
const ROOFS = { oldtown: [['a65a3c', 5], ['8f4a34', 5], ['4a5866', 4], ['b0694a', 5], ['55606a', 4]], canals: [['3f4a57', 4], ['7e4030', 5], ['4a4f5c', 4], ['5a3a34', 5]], tramtown: [['46535f', 4], ['566470', 4], ['3d4751', 4], ['6e4a3e', 5]], hills: [['8d7a52', 6], ['7a6a4a', 6], ['9a5a40', 5], ['6b5a48', 4]], home: [['8d7a52', 6], ['9a5a40', 5]] };
for (const k in ROOFS) ROOFS[k] = ROOFS[k].map(([c, m]) => [lin('#' + c), m]);
const PAINT = pal('2f6a63 7a2f2a 2e4f74 5d7a4a b98a3a 3b3f4a 8c4a5c 4a7f8c c2b59a 6a4a7a');
const STONE = lin('#c9c0ae'), TRIM = lin('#e8e2d2'), DARK = lin('#2a3038'), WOOD = lin('#6b4a34'), POT = lin('#b0623f'), LEAD = lin('#5d6b74'), REDW = lin('#8f3a2c'), COP = lin('#5f9183');

class Geo {
  constructor() { this.n = 0; this.cap = 0; this.grow(6000); this.idx = []; this.F(0, 0, 0, 0, 0); }
  grow(c) { const g = (o, T, k) => { const a = new T(c * k); if (o) a.set(o); return a; }; this.P = g(this.P, Float32Array, 3); this.N = g(this.N, Int8Array, 4); this.U = g(this.U, Float32Array, 2); this.C = g(this.C, Uint8Array, 4); this.A = g(this.A, Uint8Array, 4); this.S = g(this.S, Uint8Array, 4); this.B = g(this.B, Float32Array, 1); this.cap = c; }
  F(x, y, z, yaw, bid) { this.x = x; this.y = y; this.z = z; this.c = Math.cos(yaw); this.s = Math.sin(yaw); this.bid = bid; return this; }
  // corners counter-clockwise seen from outside, in the building's own space
  poly(pts, uv, col, mat, fac, sty) {
    if (this.n + pts.length > this.cap) this.grow(Math.ceil(this.cap * 1.7)); const [a, b] = pts, c = pts[pts.length - 1];
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const wx = nx * this.c + nz * this.s, wz = -nx * this.s + nz * this.c, k0 = this.n;
    pts.forEach((p, i) => { const k = this.n++; this.P[k * 3] = this.x + p[0] * this.c + p[2] * this.s; this.P[k * 3 + 1] = this.y + p[1]; this.P[k * 3 + 2] = this.z - p[0] * this.s + p[2] * this.c; this.N[k * 4] = wx * 127; this.N[k * 4 + 1] = ny * 127; this.N[k * 4 + 2] = wz * 127; this.U[k * 2] = uv[i][0]; this.U[k * 2 + 1] = uv[i][1]; this.C.set([col[0] * 255, col[1] * 255, col[2] * 255, mat], k * 4); if (fac) this.A.set(fac, k * 4); if (sty) this.S.set(sty, k * 4); this.B[k] = this.bid; });
    for (let i = 2; i < pts.length; i++) this.idx.push(k0, k0 + i - 1, k0 + i);
  }
  // flat quad with uv in world units measured along its first edge
  q(a, b, c, d, col, mat, off = 0) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), H = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]), sk = ((d[0] - a[0]) * (b[0] - a[0]) + (d[1] - a[1]) * (b[1] - a[1]) + (d[2] - a[2]) * (b[2] - a[2])) / L, hh = Math.sqrt(Math.max(0, H * H - sk * sk)), L2 = Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2]); this.poly([a, b, c, d], [[off, 0], [off + L, 0], [off + sk + L2, hh], [off + sk, hh]], col, mat); }
  t(a, b, c, col, mat) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), sk = ((c[0] - a[0]) * (b[0] - a[0]) + (c[1] - a[1]) * (b[1] - a[1]) + (c[2] - a[2]) * (b[2] - a[2])) / L, H = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]); this.poly([a, b, c], [[0, 0], [L, 0], [sk, Math.sqrt(Math.max(0, H * H - sk * sk))]], col, mat); }
  box(x0, y0, z0, x1, y1, z1, col, mat, skip = '') {
    if (!skip.includes('f')) this.q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col, mat); if (!skip.includes('b')) this.q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], col, mat);
    if (!skip.includes('r')) this.q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], col, mat); if (!skip.includes('l')) this.q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], col, mat);
    if (!skip.includes('t')) this.q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], col, mat); if (skip.includes('u')) this.q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], col, mat);
  }
  // wall from (x0,z0) to (x1,z1), outside on the right hand when walking it. w: window recipe
  wall(x0, z0, x1, z1, y0, y1, col, mat, w) {
    const L = Math.hypot(x1 - x0, z1 - z0), pts = [[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]; if (!w) return this.poly(pts, [[0, 0], [L, 0], [L, y1 - y0], [0, y1 - y0]], col, mat);
    const base = Math.max(0, w.from ?? 0), cols = Math.max(0, Math.min(40, Math.floor((L - (w.pad ?? .5)) / (w.cw || 1.6)))), rows = Math.max(0, Math.min(40, Math.floor((y1 - y0 - base + .15) / w.ch))); if (!cols || !rows) return this.poly(pts, [[0, 0], [L, 0], [L, y1 - y0], [0, y1 - y0]], col, mat);
    const cw = Math.floor(Math.min(3.2, (L - (w.pad ?? .5) * .6) / cols) * 20) / 20, ch = Math.round(w.ch * 20) / 20, u0 = -(L - cw * cols) / 2, v0 = -base;
    this.poly(pts, [[u0, v0], [u0 + L, v0], [u0 + L, v0 + y1 - y0], [u0, v0 + y1 - y0]], col, mat, [cols, rows, cw * 20, ch * 20], [w.win, w.ground || 0, w.door ?? 255, w.seed]);
  }
}

// Nothing is built until somebody asks for a neighbourhood: list = what goes where, make(key, simple) = a generator that builds one, resting between houses.
export function planCity(map, groundY, { detail = 1, bidBase = 0, bidNone = 0 } = {}) {
  let lite = false, smoke = []; const extraLamps = [], CZ = 72, chunks = new Map(), spill = [];
  const put = (b, filler) => { const band = b.x < -92 ? 0 : b.x > 92 ? 2 : 1, n = Math.floor((b.z + 288) / CZ), k = band + ':' + n; let c = chunks.get(k); if (!c) chunks.set(k, c = { key: k, x: [-180, 0, 180][band], z: (n + .5) * CZ - 288, r: 100, list: [], filler }); c.list.push(b); };
  const dist = z => z < 260 ? 'oldtown' : z < 520 ? 'canals' : z < 780 ? 'tramtown' : z < 1040 ? 'hills' : 'home';

  function chimney(G, R, x, y0, z, top, b) { const w = .32 + R() * .14, d = .26 + R() * .1; G.box(x - w, y0, z - d, x + w, lite ? top : top - .08, z + d, lin2(.52, .30, .24), M.BRICK, lite ? 'b' : ''); if (!lite) G.box(x - w - .06, top - .16, z - d - .06, x + w + .06, top, z + d + .06, STONE, M.PLASTER); const n = R() < .5 ? 2 : 1; if (!lite) for (let i = 0; i < n; i++) { const px = x + (n > 1 ? (i - .5) * w : 0); G.box(px - .11, top, z - .11, px + .11, top + .34, z + .11, POT, M.PLASTER); } if (R() < .45) { const wx = G.x + x * G.c + z * G.s, wz = G.z - x * G.s + z * G.c; smoke.push([wx, G.y + top + .4, wz, b.id]); } }
  const lin2 = (r, g, b) => [Math.sqrt(r), Math.sqrt(g), Math.sqrt(b)];
  function gable(G, w, d, y, rh, ov, col, mat, trim, along = 'x', xo = 0, zo = 0, rich = true) {           // ridge along x or z
    const s = along === 'x', a = (s ? w : d) / 2 + ov * .5, b = (s ? d : w) / 2, k = rh / b, e = b + ov, ye = y - ov * k, T = .16, V = (u, v, h) => s ? [xo + u, h, zo + v] : [xo + v, h, zo - u];
    G.q(V(-a, e, ye + T), V(a, e, ye + T), V(a, 0, y + rh + T), V(-a, 0, y + rh + T), col, mat, G.bid * 1.37 % 7); G.q(V(a, -e, ye + T), V(-a, -e, ye + T), V(-a, 0, y + rh + T), V(a, 0, y + rh + T), col, mat, G.bid * 2.11 % 7);
    if (lite) return;
    G.q(V(-a, e, ye), V(a, e, ye), V(a, e, ye + T), V(-a, e, ye + T), trim, M.PLASTER); G.q(V(a, -e, ye), V(-a, -e, ye), V(-a, -e, ye + T), V(a, -e, ye + T), trim, M.PLASTER);
    for (const q of [1, -1]) { const A = a * q; const f = (p, r, m, n) => q > 0 ? G.q(p, r, m, n, trim, M.PLASTER) : G.q(r, p, n, m, trim, M.PLASTER); f(V(A, e, ye), V(A, 0, y + rh), V(A, 0, y + rh + T), V(A, e, ye + T)); f(V(A, 0, y + rh), V(A, -e, ye), V(A, -e, ye + T), V(A, 0, y + rh + T)); }
    if (rich) { const r = .11; G.q(V(-a, r, y + rh + T - .02), V(a, r, y + rh + T - .02), V(a, 0, y + rh + T + .13), V(-a, 0, y + rh + T + .13), col, M.PLASTER); G.q(V(a, -r, y + rh + T - .02), V(-a, -r, y + rh + T - .02), V(-a, 0, y + rh + T + .13), V(a, 0, y + rh + T + .13), col, M.PLASTER); }
  }
  function gableEnds(G, w, d, y, rh, col, mat, along, xo = 0, zo = 0, win = -1, seed = 0) {
    const s = along === 'x', a = (s ? w : d) / 2, b = (s ? d : w) / 2, V = (u, v, h) => s ? [xo + u, h, zo + v] : [xo + v, h, zo - u], cw = 2, ch = 2.2;
    for (const q of [1, -1]) { const p = q > 0 ? [V(a, b, y), V(a, -b, y), V(a, 0, y + rh)] : [V(-a, -b, y), V(-a, b, y), V(-a, 0, y + rh)]; const u0 = -b + cw / 2, v0 = -Math.max(-.35, rh * .40 - ch * .5); if (win >= 0 && rh > 1.35) G.poly(p, [[u0, v0], [u0 + 2 * b, v0], [u0 + b, v0 + rh]], col, mat, [1, 1, cw * 20, ch * 20], [win, 0, 255, seed]); else G.t(p[0], p[1], p[2], col, mat); }
  }
  function hip(G, w, d, y, rh, ov, col, mat, trim, xo = 0, zo = 0, inset = null) {
    const a = w / 2 + ov, b = d / 2 + ov, r = inset ?? Math.max(0, Math.max(a, b) - Math.min(a, b)), T = .14, top = y + rh, X1 = a >= b ? r : 0, Z1 = a >= b ? 0 : r, p = (x, h, z) => [xo + x, h, zo + z];
    G.q(p(-a, y, b), p(a, y, b), p(X1, top, Z1), p(-X1, top, Z1), col, mat, G.bid % 5); G.q(p(a, y, -b), p(-a, y, -b), p(-X1, top, -Z1), p(X1, top, -Z1), col, mat, G.bid % 3); G.q(p(a, y, b), p(a, y, -b), p(X1, top, -Z1), p(X1, top, Z1), col, mat); G.q(p(-a, y, -b), p(-a, y, b), p(-X1, top, Z1), p(-X1, top, -Z1), col, mat);
    if (!lite) G.box(xo - a, y - T, zo - b, xo + a, y, zo + b, trim, M.PLASTER, 't');
  }
  function cornice(G, w, d, y, t, o, col, all = true) { if (lite) return; G.box(-w / 2 - o, y, all ? -d / 2 - o : d / 2, w / 2 + o, y + t, d / 2 + o, col, M.PLASTER, all ? '' : 'b'); }
  function dormer(G, R, x, zf, yb, w, h, wallC, roofC, roofM, depth, seed) { if (lite) return;
    const a = w / 2, zb = zf - depth; G.poly([[x - a, yb, zf], [x + a, yb, zf], [x + a, yb + h, zf], [x - a, yb + h, zf]], [[1 - a, 1.03 - h * .5], [1 + a, 1.03 - h * .5], [1 + a, 1.03 + h * .5], [1 - a, 1.03 + h * .5]], wallC, M.PLASTER, [1, 1, 40, 44], [WIN.ATTIC, 0, 255, seed]);
    G.t([x + a, yb, zf], [x + a, yb + h, zb], [x + a, yb + h, zf], wallC, M.PLASTER); G.t([x - a, yb, zf], [x - a, yb + h, zf], [x - a, yb + h, zb], wallC, M.PLASTER); const o = .14, rh = w * .42, zr = zb - .35;
    G.q([x + a + o, yb + h - .06, zf + o], [x + a + o, yb + h - .06, zr], [x, yb + h + rh, zr - .3], [x, yb + h + rh, zf + o], roofC, roofM); G.q([x - a - o, yb + h - .06, zr], [x - a - o, yb + h - .06, zf + o], [x, yb + h + rh, zf + o], [x, yb + h + rh, zr - .3], roofC, roofM); G.t([x - a - o, yb + h - .06, zf + o], [x + a + o, yb + h - .06, zf + o], [x, yb + h + rh, zf + o], TRIM, M.PLASTER);
  }
  function stepGable(G, w, z, y, rh, col, mat, seed, bell) {
    const t = .34, n = bell ? 5 : 4, zf = z, zb = z - t; let px = w / 2;
    for (let i = 0; i < n; i++) { const k0 = i / n, k1 = (i + 1) / n, f = bell ? (k) => .5 * (1 - Math.pow(k, .62)) * .92 + .10 : (k) => .5 * (1 - k * .86); const a = w * f(k0), ya = y + rh * 1.12 * k0, yb = y + rh * 1.12 * k1;
      if (i === 1) G.poly([[-a, ya, zf], [a, ya, zf], [a, yb, zf], [-a, yb, zf]], [[1 - a, .5], [1 + a, .5], [1 + a, .5 + yb - ya], [1 - a, .5 + yb - ya]], col, mat, [1, 1, 40, 44], [WIN.ATTIC, 0, 255, seed]); else G.q([-a, ya, zf], [a, ya, zf], [a, yb, zf], [-a, yb, zf], col, mat);
      G.q([a, ya, zb], [-a, ya, zb], [-a, yb, zb], [a, yb, zb], col, mat); G.q([a, ya, zf], [a, ya, zb], [a, yb, zb], [a, yb, zf], col, mat); G.q([-a, ya, zb], [-a, ya, zf], [-a, yb, zf], [-a, yb, zb], col, mat); const c = .09; if (!lite) G.box(-a - c, yb, zb - c, a + c, yb + .13, zf + c, TRIM, M.PLASTER, ''); }
  }
  function awning(G, x0, x1, y, z, col) { if (lite) return; const o = 1.05, dr = .5; G.poly([[x0, y - dr, z + o], [x1, y - dr, z + o], [x1, y, z], [x0, y, z]], [[0, 0], [x1 - x0, 0], [x1 - x0, 1], [0, 1]], col, X.AWNING); G.poly([[x0, y - dr - .26, z + o], [x1, y - dr - .26, z + o], [x1, y - dr, z + o], [x0, y - dr, z + o]], [[0, 0], [x1 - x0, 0], [x1 - x0, .1], [0, .1]], col, X.AWNING); }

  function house(G, b, R, x0, w, d, h, kind, near, D, ends) {
    // one house front, w wide, centred at local x0. ends: [left wall seen, right wall seen]
    const seed = R() * 255 | 0, wallC = R.pick(WALLS[D]).map(v => v * (.93 + R() * .1)), [roofC0, roofM] = R.pick(ROOFS[D]), roofC = roofC0.map(v => v * (.9 + R() * .22)), paint = R.pick(PAINT), cottage = D === 'hills' || D === 'home', r = R(), trim = R() < .7 ? TRIM : STONE;
    const mat = D === 'canals' ? (R() < .72 ? M.BRICK : M.PLASTER) : cottage ? (R() < .35 ? M.TIMBER : R() < .3 ? M.ASHLAR : M.PLASTER) : D === 'tramtown' ? (R() < .35 ? M.ASHLAR : R() < .35 ? M.BRICK : M.PLASTER) : (R() < .22 ? M.TIMBER : R() < .12 ? M.BRICK : M.PLASTER);
    const style = cottage ? 'gable' : D === 'canals' ? (r < .5 ? 'step' : r < .75 ? 'gable' : 'mansard') : D === 'tramtown' ? (r < .55 ? 'mansard' : r < .8 ? 'gable' : 'hip') : (r < .58 ? 'gable' : r < .72 ? 'cross' : r < .88 ? 'mansard' : 'hip');
    const frac = style === 'mansard' ? .36 : cottage ? .52 : style === 'step' ? .38 : style === 'hip' ? .34 : .40, rh = Math.max(1.2, h * frac), y = h - rh, ch = Math.max(1.35, Math.min(1.95, y / Math.max(1, Math.round(y / 1.65)))), win = R.pick(cottage ? [WIN.CROSS, WIN.BOX, WIN.SHUT, WIN.SHUT] : D === 'canals' ? [WIN.SASH, WIN.SASH, WIN.ARCH, WIN.CROSS] : D === 'tramtown' ? [WIN.SASH, WIN.BALC, WIN.ARCH, WIN.SASH] : [WIN.SHUT, WIN.SHUT, WIN.BOX, WIN.CROSS, WIN.SASH, WIN.CLOSED]);
    const cw = win === WIN.SHUT ? 1.75 : 1.4, cols = Math.floor((w - .4) / cw), door = Math.floor(R() * cols), hx = w / 2, hz = d / 2, L = x0 - hx, Q = x0 + hx, wall = (a, c, e, f, o) => G.wall(a, c, e, f, -3 * (G.y > .2 ? 1 : 0), y, wallC, mat, o), deep = G.y > .2 ? 3 : 0;
    const shop = kind === 'shop', cols2 = Math.max(1, Math.floor((w - .4) / cw));
    wall(L, hz, Q, hz, { win, cw, ch, from: deep, ground: shop ? 2 : 1, door, seed, pad: .4 }); wall(Q, -hz, L, -hz, { win: WIN.CROSS, cw: 1.7, ch, from: deep, seed: seed ^ 91, ground: 1, door: 0 });
    if (ends[1]) wall(Q, hz, Q, -hz, { win: WIN.CROSS, cw: 2.1, ch, from: deep, seed: seed ^ 33, pad: 1.4 }); if (ends[0]) wall(L, -hz, L, hz, { win: WIN.CROSS, cw: 2.1, ch, from: deep, seed: seed ^ 57, pad: 1.4 });
    const ox = G.x, oz = G.z; G.x += x0 * G.c; G.z -= x0 * G.s;          // roof pieces are centred on this unit
    if (near && !cottage && R() < .7 && !lite) G.box(-hx, ch - .08, hz, hx, ch + .08, hz + .13, trim, M.PLASTER, 'b');
    if (style === 'gable' || style === 'cross') {
      const al = style === 'cross' || (cottage && R() < .35) ? 'z' : 'x', ov = cottage ? .42 : .24; gable(G, w, d, y, rh, ov, roofC, roofM, cottage ? WOOD : trim, al, 0, 0, near); gableEnds(G, w, d, y, rh, wallC, mat, al, 0, 0, R() < .75 ? (R() < .3 ? WIN.ROUND : WIN.ATTIC) : -1, seed ^ 7);
      if (al === 'x' && detail && (near || Math.abs(b.x) < 150) && R() < .55) { const n = w > 6 ? 2 : 1, k = rh / hz; for (let i = 0; i < n; i++) { const dw = 1.05, dx = n > 1 ? (i - .5) * w * .48 : (R() - .5) * w * .3, zf = hz * .62, yb = y + (hz - zf) * k + .1; dormer(G, R, dx, zf, yb, dw, .95, wallC, roofC, roofM, .95 / k, seed ^ (i + 40)); } }
      chimney(G, R, (al === 'x' ? (R() < .5 ? 1 : -1) * (hx - .55) : (R() - .5) * w * .3), y + rh * .35, al === 'x' ? (R() - .5) * d * .24 : (R() < .5 ? 1 : -1) * (hz - .8), y + rh + .75 + R() * .5, b);
    } else if (style === 'step') { gable(G, w - .1, d - .3, y, rh, .02, roofC, roofM, trim, 'z', 0, -.2, near); gableEnds(G, w - .1, d - .5, y, rh, wallC, mat, 'z', 0, -.15); stepGable(G, w, hz + .02, y, rh, wallC, mat, seed ^ 5, R() < .4); chimney(G, R, (R() < .5 ? 1 : -1) * w * .22, y + rh * .3, -hz * .45, y + rh + .55, b);
      if (near && R() < .5) { G.box(-.08, y + rh * .92, hz, .08, y + rh * .92 + .1, hz + .7, WOOD, M.PLASTER, 'b'); }
    } else if (style === 'mansard') {
      const lo = rh * .66, i = .62; cornice(G, w, d, y - .12, .24, .16, trim); const o = .05, a = hx + o, c = hz + o, a2 = hx - i, c2 = hz - i, y2 = y + .1 + lo, s = (p, q, r2, t) => G.q(p, q, r2, t, roofC, M.SLATE, seed % 7);
      s([-a, y + .1, c], [a, y + .1, c], [a2, y2, c2], [-a2, y2, c2]); s([a, y + .1, -c], [-a, y + .1, -c], [-a2, y2, -c2], [a2, y2, -c2]); s([a, y + .1, c], [a, y + .1, -c], [a2, y2, -c2], [a2, y2, c2]); s([-a, y + .1, -c], [-a, y + .1, c], [-a2, y2, c2], [-a2, y2, -c2]); if (!lite) G.box(-a2 - .08, y2 - .05, -c2 - .08, a2 + .08, y2 + .08, c2 + .08, LEAD, M.PLASTER, 't'); hip(G, a2 * 2, c2 * 2, y2 + .08, rh - lo, .02, roofC.map(v => v * .92), M.SLATE, LEAD);
      if (near || Math.abs(b.x) < 170) { const n = Math.max(1, Math.floor(w / 2.4)); for (let k = 0; k < n; k++) dormer(G, R, (k - (n - 1) / 2) * w / n, hz - .06, y + .2, 1, Math.min(1.05, lo * .8), TRIM, roofC, M.SLATE, .55, seed ^ (k + 80)); }
      chimney(G, R, (R() < .5 ? 1 : -1) * (hx - .7), y + .5, 0, h + .6, b); if (R() < .4) chimney(G, R, -(hx - .7) * .3, y + .5, -hz * .5, h + .5, b);
    } else { hip(G, w, d, y, rh, .3, roofC, roofM, trim); chimney(G, R, w * .22, y + rh * .4, -d * .1, y + rh + .6, b); }
    if (near && !shop && !lite) { const cwq = Math.floor(Math.min(3.2, (w - .24) / Math.max(1, cols2)) * 20) / 20, dx = (door + .5 - cols2 / 2) * cwq; G.box(dx - .55, 0, hz, dx + .55, .16, hz + .5, STONE, M.PLASTER, 'b'); }
    if (shop && near) awning(G, -hx + .3, hx - .3, ch + .02, hz + .02, paint);
    G.x = ox; G.z = oz; return paint;
  }
  function tower(G, b, R, D) {
    const { w, d, h } = b, seed = R() * 255 | 0, wallC = R.pick(WALLS[D === 'oldtown' ? 'tramtown' : D]).map(v => v * .95), mat = R() < .45 ? M.ASHLAR : R() < .5 ? M.BRICK : M.PLASTER, rh = Math.min(5, h * .2), y = h - rh, ch = 1.75, hx = w / 2, hz = d / 2, dp = G.y > .2 ? 3 : 0, roofC = R.pick(ROOFS.tramtown)[0], win = R.pick([WIN.SASH, WIN.BALC, WIN.ARCH]);
    const o = { win, cw: 1.45, ch, from: dp, seed, ground: 1, door: 1 }; G.wall(-hx, hz, hx, hz, -dp, y, wallC, mat, { ...o, ground: 2 }); G.wall(hx, -hz, -hx, -hz, -dp, y, wallC, mat, { ...o, seed: seed ^ 9 }); G.wall(hx, hz, hx, -hz, -dp, y, wallC, mat, { ...o, seed: seed ^ 19, ground: 0 }); G.wall(-hx, -hz, -hx, hz, -dp, y, wallC, mat, { ...o, seed: seed ^ 29, ground: 0 });
    cornice(G, w, d, ch + .02, .22, .18, STONE); cornice(G, w, d, Math.floor(y / ch / 2) * ch, .16, .12, STONE); cornice(G, w, d, y - .2, .34, .3, STONE); if (!lite) for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) G.box(x * hx - .22, 0, z * hz - .22, x * hx + .22, y, z * hz + .22, wallC.map(v => v * 1.05), M.ASHLAR, 't');
    const r = R(); if (r < .5) { hip(G, w, d, y + .14, rh * 1.15, .1, roofC, M.SLATE, STONE, 0, 0, 0); G.box(-.09, h + .2, -.09, .09, h + 1.7, .09, LEAD, M.PLASTER); }
    else if (r < .8) { const lo = rh * .7, i = 1; const s = (p, q, a, t) => G.q(p, q, a, t, roofC, M.SLATE); const a2 = hx - i, c2 = hz - i, Y = y + .14, y2 = Y + lo; s([-hx, Y, hz], [hx, Y, hz], [a2, y2, c2], [-a2, y2, c2]); s([hx, Y, -hz], [-hx, Y, -hz], [-a2, y2, -c2], [a2, y2, -c2]); s([hx, Y, hz], [hx, Y, -hz], [a2, y2, -c2], [a2, y2, c2]); s([-hx, Y, -hz], [-hx, Y, hz], [-a2, y2, c2], [-a2, y2, -c2]); hip(G, a2 * 2, c2 * 2, y2, rh * .4, .08, roofC, M.SLATE, LEAD); for (let k = -1; k <= 1; k++) dormer(G, R, k * w * .3, hz - .1, Y + .15, 1.1, 1.2, TRIM, roofC, M.SLATE, .8, seed ^ (k + 7)); }
    else { G.box(-hx, y + .1, -hz, hx, y + .12, hz, LEAD, M.PLASTER, 'fblr'); for (const s of [[-hx, y, hz - .2, hx, y + .75, hz], [-hx, y, -hz, hx, y + .75, -hz + .2], [hx - .2, y, -hz, hx, y + .75, hz], [-hx, y, -hz, -hx + .2, y + .75, hz]]) G.box(...s, wallC, mat); const c = 1.1; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) G.box(x * c - .08, y, z * c - .08, x * c + .08, y + 1.7, z * c + .08, DARK, M.PLASTER, 't'); prism(G, 0, y + 1.6, 0, 1.5, 1.5, 1.7, 8, WOOD, M.BOARD); cone(G, 0, y + 3.3, 0, 1.75, .9, 8, LEAD, M.SLATE); }
    chimney(G, R, hx - 1.1, y, -hz + 1.1, y + 2.4, b);
  }
  function prism(G, x, y, z, r0, r1, h, n, col, mat) { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; G.q([x + Math.sin(a) * r0, y, z + Math.cos(a) * r0], [x + Math.sin(b) * r0, y, z + Math.cos(b) * r0], [x + Math.sin(b) * r1, y + h, z + Math.cos(b) * r1], [x + Math.sin(a) * r1, y + h, z + Math.cos(a) * r1], col, mat, i * 1.3); } }
  function cone(G, x, y, z, r, h, n, col, mat) { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; G.t([x + Math.sin(a) * r, y, z + Math.cos(a) * r], [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x, y + h, z], col, mat); } }
  function spire(G, w, y, h, col, zo = 0) { const a = w / 2 + .15, r = a * .72, T = y + h; for (const [p, q] of [[[-a, a], [a, a]], [[a, a], [a, -a]], [[a, -a], [-a, -a]], [[-a, -a], [-a, a]]]) { const k = .3; const p2 = [p[0] * k + (p[0] + q[0]) * .06, p[1] * k + (p[1] + q[1]) * .06], q2 = [q[0] * k + (p[0] + q[0]) * .06, q[1] * k + (p[1] + q[1]) * .06]; G.q([p[0], y, zo + p[1]], [q[0], y, zo + q[1]], [q2[0], y + h * .3, zo + q2[1]].map((v, i) => i === 0 ? q[0] * .62 : i === 2 ? zo + q[1] * .62 : v), [p[0] * .62, y + h * .3, zo + p[1] * .62], col, M.SLATE); G.t([p[0] * .62, y + h * .3, zo + p[1] * .62], [q[0] * .62, y + h * .3, zo + q[1] * .62], [0, T, zo], col, M.SLATE); } G.box(-.07, T - .3, zo - .07, .07, T + 1.5, zo + .07, lin('#caa24a'), M.PLASTER); G.box(-.4, T + .75, zo - .07, .4, T + .9, zo + .07, lin('#caa24a'), M.PLASTER, 'u'); }
  function church(G, b, R) {
    const { w, d, h } = b, C = R.pick([lin('#c8bba0'), lin('#b9b2a4'), lin('#cdb795')]), tw = w * .46, hz = d / 2, nz0 = -hz, nz1 = hz - tw * .7, nd = nz1 - nz0, nw = w * .8, y = h * .46, rh = h * .36, roof = lin('#4c5a66'), zo = (nz0 + nz1) / 2, W = { win: WIN.LANCET, cw: 2, ch: y * .92, seed: R() * 255 | 0, pad: .8 }, dp = G.y > .2 ? 3 : 0;
    W.ch = Math.min(4, W.ch); G.wall(nw / 2, nz1, nw / 2, nz0, -dp, y, C, M.ASHLAR, { ...W, from: dp }); G.wall(-nw / 2, nz0, -nw / 2, nz1, -dp, y, C, M.ASHLAR, { ...W, from: dp }); G.wall(nw / 2, nz0, -nw / 2, nz0, -dp, y, C, M.ASHLAR, { ...W, from: dp }); G.wall(-nw / 2, nz1, nw / 2, nz1, -dp, y, C, M.ASHLAR);
    gable(G, nw, nd, y, rh, .35, roof, M.SLATE, STONE, 'z', 0, zo); gableEnds(G, nw, nd, y, rh, C, M.ASHLAR, 'z', 0, zo, WIN.ROUND, 9); for (let z = nz0 + 1; z < nz1; z += 2.95) for (const s of [1, -1]) { const x = s * nw / 2; G.box(Math.min(x, x + s * .55), -dp, z - .25, Math.max(x, x + s * .55), y * .78, z + .25, C, M.ASHLAR); }
    const tz = hz - tw / 2, ty = h * .92, a = tw / 2, T = (s, g = 0) => ({ win: WIN.LANCET, cw: 1.7, ch: Math.min(4.2, ty / 3), seed: s, ground: g, door: 0, from: dp, pad: .6 }); G.wall(-a, tz + a, a, tz + a, -dp, ty, C, M.ASHLAR, T(3, 3)); G.wall(a, tz + a, a, tz - a, -dp, ty, C, M.ASHLAR, T(4)); G.wall(a, tz - a, -a, tz - a, -dp, ty, C, M.ASHLAR, T(5)); G.wall(-a, tz - a, -a, tz + a, -dp, ty, C, M.ASHLAR, T(6));
    for (const Y of [ty * .36, ty * .68, ty - .1]) G.box(-a - .18, Y, tz - a - .18, a + .18, Y + .24, tz + a + .18, STONE, M.PLASTER, 'u'); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { G.box(x * a - .28, -dp, tz + z * a - .28, x * a + .28, ty + .5, tz + z * a + .28, C, M.ASHLAR); cone(G, x * a, ty + .5, tz + z * a, .42, 1.3, 4, C, M.ASHLAR); }
    spire(G, tw * .9, ty + .14, h * .72, R() < .5 ? COP : roof, tz);
  }
  function clock(G, b) {
    const { w, d, h } = b, C = lin('#c9b48e'), Y1 = h * .58, Y2 = h * .77, Y3 = h * .88, a = w / 2, s1 = a * .86, s2 = a * .92;
    G.box(-a, 0, -a, a, h * .12, a, STONE, M.ASHLAR); for (const [x0, z0, x1, z1, g] of [[-s1, s1, s1, s1, 3], [s1, s1, s1, -s1, 0], [s1, -s1, -s1, -s1, 0], [-s1, -s1, -s1, s1, 0]]) G.wall(x0, z0, x1, z1, h * .12, Y1, C, M.ASHLAR, { win: WIN.LANCET, cw: 2.2, ch: 4, seed: 40 + g, pad: 1.6 });
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { G.box(x * s1 - .5, 0, z * s1 - .5, x * s1 + .5, Y2, z * s1 + .5, C.map(v => v * 1.04), M.ASHLAR); cone(G, x * s1, Y2 + .4, z * s1, .75, 2.4, 6, COP, M.SLATE); }
    G.box(-s2 - .35, Y1 - .3, -s2 - .35, s2 + .35, Y1 + .1, s2 + .35, STONE, M.PLASTER, 'u'); for (const [x0, z0, x1, z1] of [[-s2, s2, s2, s2], [s2, s2, s2, -s2], [s2, -s2, -s2, -s2], [-s2, -s2, -s2, s2]]) { G.wall(x0, z0, x1, z1, Y1, Y2, C, M.ASHLAR); const nx = -(z1 - z0) / (2 * s2), nz = (x1 - x0) / (2 * s2), r = (Y2 - Y1) * .47, cy = (Y1 + Y2) / 2, tx = (x1 - x0) / (2 * s2), tz = (z1 - z0) / (2 * s2), cx = nx * (s2 + .12), cz = nz * (s2 + .12), p = (u, v) => [cx + tx * u * r, cy + v * r, cz + tz * u * r]; G.poly([p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)], [[-1, -1], [1, -1], [1, 1], [-1, 1]], [1, 1, 1], X.CLOCK); }
    G.box(-s2 - .45, Y2, -s2 - .45, s2 + .45, Y2 + .42, s2 + .45, STONE, M.PLASTER, 'u'); const s3 = s2 * .72; for (const [x0, z0, x1, z1] of [[-s3, s3, s3, s3], [s3, s3, s3, -s3], [s3, -s3, -s3, -s3], [-s3, -s3, -s3, s3]]) G.wall(x0, z0, x1, z1, Y2 + .42, Y3 + .4, C, M.ASHLAR, { win: WIN.LANCET, cw: 1.9, ch: 3.6, seed: 77, pad: .4 }); G.box(-s3 - .3, Y3 + .4, -s3 - .3, s3 + .3, Y3 + .7, s3 + .3, STONE, M.PLASTER, 'u'); spire(G, s3 * 2, Y3 + .7, h * .42, COP);
  }
  function factory(G, b, R) {
    const { w, d, h } = b, C = R.pick(pal('8a4a3a 7a4a40 95604a')), y = h * .62, n = Math.max(2, Math.round(d / 5)), s = d / n, dp = G.y > .2 ? 3 : 0, o = { win: WIN.PLANT, cw: 2.1, ch: 2.2, seed: 11, from: dp + .3, pad: .8 }, rf = lin('#4a5560');
    G.wall(-w / 2, d / 2, w / 2, d / 2, -dp, y, C, M.BRICK, { ...o, ground: 3, door: 2, from: dp }); G.wall(w / 2, -d / 2, -w / 2, -d / 2, -dp, y, C, M.BRICK, { ...o, seed: 12 }); G.wall(w / 2, d / 2, w / 2, -d / 2, -dp, y, C, M.BRICK, { ...o, seed: 13 }); G.wall(-w / 2, -d / 2, -w / 2, d / 2, -dp, y, C, M.BRICK, { ...o, seed: 14 });
    for (let i = 0; i < n; i++) { const z1 = d / 2 - i * s, z0 = z1 - s, t = h * .98; G.wall(-w / 2, z1, w / 2, z1, y, t, DARK, M.PLASTER, { win: WIN.PLANT, cw: 2.2, ch: Math.min(2.2, t - y), seed: 15 + i, pad: .2 }); G.q([w / 2, y, z0], [-w / 2, y, z0], [-w / 2, t, z1], [w / 2, t, z1], rf, M.SLATE); G.t([w / 2, y, z1], [w / 2, y, z0], [w / 2, t, z1], C, M.BRICK); G.t([-w / 2, y, z0], [-w / 2, y, z1], [-w / 2, t, z1], C, M.BRICK); }
    const sx = w / 2 - 1.6, sz = -d / 2 + 1.8; prism(G, sx, 0, sz, 1.15, .72, h * 1.75, 10, lin('#93503c'), M.BRICK); prism(G, sx, h * 1.75, sz, .92, .92, .5, 10, STONE, M.PLASTER); smoke.push([G.x + sx * G.c + sz * G.s, G.y + h * 1.75 + .8, G.z - sx * G.s + sz * G.c, b.id]);
  }
  function barn(G, b, R) {
    const { w, d, h } = b, y = h * .45, y2 = h * .8, C = REDW, rf = lin('#59636b'), i = w * .2, hx = w / 2, hz = d / 2, o = .35, dp = G.y > .2 ? 3 : 0; G.wall(-hx, hz, hx, hz, -dp, y, C, M.BOARD, { win: WIN.BARN, cw: 3.1, ch: 2.6, from: dp, seed: 3, pad: 3 }); G.wall(hx, -hz, -hx, -hz, -dp, y, C, M.BOARD); G.wall(hx, hz, hx, -hz, -dp, y, C, M.BOARD, { win: WIN.CROSS, cw: 3, ch: 2.2, from: dp + .6, seed: 4 }); G.wall(-hx, -hz, -hx, hz, -dp, y, C, M.BOARD, { win: WIN.CROSS, cw: 3, ch: 2.2, from: dp + .6, seed: 5 });
    for (const s of [1, -1]) { const p = [[-hx, y, hz * s], [hx, y, hz * s], [hx - i, y2, hz * s], [0, h, hz * s], [-hx + i, y2, hz * s]]; G.poly(s > 0 ? p : p.slice().reverse(), (s > 0 ? p : p.slice().reverse()).map(q => [q[0] + 1, q[1] - y - .3]), C, M.BOARD, [1, 1, 40, 44], [WIN.ROUND, 0, 255, 6]); }
    const Z = hz + o; G.q([hx + o, y - .3, Z], [hx + o, y - .3, -Z], [hx - i, y2 + .1, -Z], [hx - i, y2 + .1, Z], rf, M.SLATE); G.q([hx - i, y2 + .1, Z], [hx - i, y2 + .1, -Z], [0, h + .1, -Z], [0, h + .1, Z], rf, M.SLATE); G.q([-hx - o, y - .3, -Z], [-hx - o, y - .3, Z], [-hx + i, y2 + .1, Z], [-hx + i, y2 + .1, -Z], rf, M.SLATE); G.q([-hx + i, y2 + .1, -Z], [-hx + i, y2 + .1, Z], [0, h + .1, Z], [0, h + .1, -Z], rf, M.SLATE);
  }

  for (const b of map.buildings) { put(b, false); spill.push([b.x + Math.sin(b.yaw) * (b.d / 2 + .8), b.z + Math.cos(b.yaw) * (b.d / 2 + .8), Math.max(b.w, b.d) * .5 + 3.5, b.id]); }
  // the city goes on behind the first square, up the hill, as far as the haze allows
  { const R = rng(4242); let id = 0; for (let z = -300; z > -560; z -= 15) for (let x = -400 + R() * 8; x < 400; x += 11 + R() * 9) { if (R() < .16) continue; const X_ = x + R() * 3, Z_ = z + Math.sin(x * .02) * 9 + R() * 4, t = R() < .06; put({ id: id++, none: true, x: X_, z: Z_, w: t ? 11 : 9 + R() * 5, d: 8 + R() * 3, h: t ? 17 + R() * 9 : 6 + R() * 3, yaw: Math.sin(x * .02) * -.2 + (R() < .3 ? 1.57 : 0), kind: t ? 'tower' : 'terrace', far: true }, true); if (R() < .3) extraLamps.push([X_ + 6, Z_ + 6]); } }

  function build(G, b) {
    const R = rng(b.id * 7919 + (b.none ? 71 : 13)), D = b.none ? 'oldtown' : dist(b.z), near = !b.far && detail > 0; G.F(b.x, groundY(b.x, b.z), b.z, b.yaw, b.none ? bidNone : b.id + bidBase);
    if (b.kind === 'tower') tower(G, b, R, D); else if (b.kind === 'church') church(G, b, R); else if (b.kind === 'clock') clock(G, b); else if (b.kind === 'factory') factory(G, b, R); else if (b.kind === 'barn') barn(G, b, R); else if (b.none) house(G, b, R, 0, b.w, b.d, b.h, 'terrace', false, D, [true, true]);
    else { const n = b.w > 10.5 && b.kind !== 'house' ? 2 : 1; let x = -b.w / 2; const s0 = n > 1 ? .42 + R() * .16 : 1; for (let i = 0; i < n; i++) { const w = n > 1 ? b.w * (i ? 1 - s0 : s0) : b.w; house(G, b, R, x + w / 2, w, b.d - (n > 1 && i ? R() * .8 : 0), b.h * (n > 1 ? .88 + R() * .16 : 1), b.kind, near, D, [true, true]); x += w; } }
  }
  function* make(key, simple, smokeOut) {
    const G = new Geo(); let k = 0; for (const b of chunks.get(key).list) { lite = simple; smoke = smokeOut || []; build(G, b); if (++k % 6 === 0) yield; }
    const g = new THREE.BufferGeometry(), n = G.n; g.setAttribute('position', new THREE.BufferAttribute(G.P.slice(0, n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(G.N.slice(0, n * 4), 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(G.U.slice(0, n * 2), 2)); g.setAttribute('aCol', new THREE.BufferAttribute(G.C.slice(0, n * 4), 4)); g.setAttribute('aFac', new THREE.BufferAttribute(G.A.slice(0, n * 4), 4)); g.setAttribute('aSty', new THREE.BufferAttribute(G.S.slice(0, n * 4), 4)); g.setAttribute('aBid', new THREE.BufferAttribute(G.B.slice(0, n), 1)); g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(G.idx) : new Uint16Array(G.idx), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
  }
  return { list: [...chunks.values()], make, extraLamps, spill };
}
export { Geo, X, lin };
