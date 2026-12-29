// The face: expressions as plain numbers, blended by springs, plus a small mouth that is rebuilt every frame.
import { REST, EYE_R } from './giant-rig.js';

// uL/uR upper lid (0 shut, 1 wide), dL/dR lower lid squeeze (0 relaxed, 1 squeezed up), slant = sad outer droop of the lids
// bY brow height, bT worry tilt (inner ends up), bL/bR extra per brow, pup = pupil size
// mw mouth half width, mo open, mc corners up, mk pucker, mz wobble, teeth, tongue, mx sideways, chk cheek puff, nos nose size, blush
export const FACE = {
  calm:    { uL: .66, uR: .63, dL: .1, dR: .1, slant: .5, bY: .1, bT: .55, bL: 0, bR: 0, pup: .56, mw: 3.3, mo: .16, mc: .05, mk: 0, mz: .15, teeth: 0, tongue: 0, mx: 0, chk: 0, nos: 1, blush: 0 },
  sneak:   { uL: .70, uR: .67, dL: .12, dR: .12, slant: .6, bY: .35, bT: .8, bL: 0, bR: .2, pup: .52, mw: 2.6, mo: .18, mc: -.25, mk: .1, mz: .3, teeth: 0, tongue: 0, mx: .3, chk: .05, nos: 1, blush: 0 },
  breath:  { uL: .82, uR: .78, dL: .22, dR: .22, slant: .5, bY: .8, bT: .85, bL: 0, bR: .25, pup: .47, mw: 1.25, mo: .22, mc: -.1, mk: .85, mz: 0, teeth: 0, tongue: 0, mx: 0, chk: 1, nos: 1.03, blush: .45 },
  wince1:  { uL: .03, uR: .46, dL: .95, dR: .4, slant: .2, bY: -.45, bT: .45, bL: -.7, bR: .7, pup: .42, mw: 4.3, mo: .85, mc: -.35, mk: 0, mz: .4, teeth: 1.4, tongue: 0, mx: .9, chk: .12, nos: .95, blush: .2 },
  wince2:  { uL: .0, uR: .0, dL: 1, dR: 1, slant: .3, bY: -.6, bT: .75, bL: 0, bR: 0, pup: .4, mw: 5.0, mo: 1.15, mc: -.55, mk: 0, mz: .45, teeth: 1.8, tongue: 0, mx: 0, chk: .15, nos: .92, blush: .4 },
  relief:  { uL: .14, uR: .14, dL: .3, dR: .3, slant: .5, bY: .55, bT: .7, bL: 0, bR: 0, pup: .56, mw: 1.7, mo: 1.0, mc: 0, mk: .55, mz: 0, teeth: 0, tongue: .3, mx: 0, chk: .2, nos: 1, blush: .15 },
  pleased: { uL: .66, uR: .66, dL: .85, dR: .85, slant: .15, bY: .6, bT: .5, bL: 0, bR: 0, pup: .6, mw: 4.3, mo: .22, mc: .95, mk: 0, mz: 0, teeth: 0, tongue: 0, mx: 0, chk: .18, nos: 1, blush: .5 },
  sorry:   { uL: .72, uR: .72, dL: .15, dR: .15, slant: .9, bY: 1.0, bT: 1.15, bL: 0, bR: 0, pup: .62, mw: 2.4, mo: .9, mc: -.5, mk: .2, mz: 0, teeth: .5, tongue: .5, mx: 0, chk: 0, nos: 1, blush: .5 },
  shh:     { uL: .72, uR: .69, dL: .15, dR: .15, slant: .6, bY: .7, bT: .95, bL: 0, bR: .3, pup: .54, mw: 1.3, mo: .45, mc: 0, mk: .9, mz: 0, teeth: 0, tongue: 0, mx: 0, chk: .08, nos: 1, blush: .15 },
  panic:   { uL: 1.1, uR: 1.1, dL: 0, dR: 0, slant: .2, bY: 1.6, bT: .9, bL: 0, bR: 0, pup: .24, mw: 3.2, mo: 2.6, mc: -.35, mk: .15, mz: .12, teeth: .5, tongue: .4, mx: 0, chk: 0, nos: 1.02, blush: .1 },
  uhoh:    { uL: .97, uR: .95, dL: .05, dR: .05, slant: .3, bY: 1.0, bT: 1.0, bL: 0, bR: .15, pup: .38, mw: 2.2, mo: .8, mc: -.5, mk: .1, mz: .3, teeth: .9, tongue: 0, mx: 0, chk: .35, nos: 1, blush: .25 },
  smug:    { uL: .46, uR: .54, dL: .55, dR: .5, slant: .05, bY: .25, bT: .1, bL: -.15, bR: .85, pup: .56, mw: 3.7, mo: .13, mc: .8, mk: 0, mz: 0, teeth: 0, tongue: 0, mx: 1.1, chk: .2, nos: 1.02, blush: .35 },
  bliss:   { uL: .12, uR: .12, dL: 1.15, dR: 1.15, slant: -.15, bY: 1.25, bT: .5, bL: 0, bR: 0, pup: .6, mw: 5.2, mo: 1.25, mc: 1.05, mk: 0, mz: 0, teeth: .95, tongue: .7, mx: 0, chk: .45, nos: 1.05, blush: 1 },
  hmm:     { uL: .60, uR: .78, dL: .3, dR: .15, slant: .3, bY: .3, bT: .5, bL: -.35, bR: .7, pup: .5, mw: 2.0, mo: .12, mc: -.35, mk: .35, mz: .2, teeth: 0, tongue: 0, mx: 1.0, chk: .2, nos: .97, blush: .1 },
  gust:    { uL: .24, uR: .20, dL: .75, dR: .8, slant: .2, bY: -.35, bT: .45, bL: 0, bR: 0, pup: .46, mw: 3.2, mo: .14, mc: -.55, mk: .2, mz: .35, teeth: 0, tongue: 0, mx: .2, chk: .4, nos: .97, blush: .4 },
  caught:  { uL: 1.08, uR: 1.08, dL: -.1, dR: -.1, slant: 0, bY: 1.5, bT: .75, bL: 0, bR: 0, pup: .24, mw: 1.5, mo: .7, mc: -.2, mk: .6, mz: 0, teeth: 0, tongue: 0, mx: 0, chk: 0, nos: 1, blush: 0 },
  statue:  { uL: .92, uR: .92, dL: 0, dR: 0, slant: .1, bY: 1.0, bT: .5, bL: .0, bR: .5, pup: .32, mw: 2.5, mo: .16, mc: -.15, mk: 0, mz: .8, teeth: 0, tongue: 0, mx: 0, chk: .1, nos: 1, blush: .2 },
  tickle:  { uL: .52, uR: .22, dL: .6, dR: .8, slant: .7, bY: 1.35, bT: 1.3, bL: .2, bR: 0, pup: .5, mw: 2.7, mo: 1.7, mc: -.1, mk: .2, mz: .2, teeth: .5, tongue: .5, mx: 0, chk: .1, nos: 1.16, blush: .7 },
  pinch:   { uL: .0, uR: .0, dL: 1, dR: 1, slant: .2, bY: .2, bT: .9, bL: 0, bR: 0, pup: .5, mw: 1.4, mo: .15, mc: -.5, mk: .6, mz: .3, teeth: 0, tongue: 0, mx: 0, chk: 1.25, nos: .82, blush: 1 },
  sneeze:  { uL: .0, uR: .0, dL: 1, dR: 1, slant: 0, bY: -.7, bT: .2, bL: 0, bR: 0, pup: .5, mw: 4.4, mo: 3.0, mc: 0, mk: 0, mz: 0, teeth: .6, tongue: 1, mx: 0, chk: .2, nos: 1.25, blush: 1 },
  guilty:  { uL: .66, uR: .66, dL: .05, dR: .05, slant: 1, bY: 1.0, bT: 1.3, bL: 0, bR: 0, pup: .68, mw: 3.6, mo: .5, mc: .35, mk: 0, mz: .7, teeth: 1.5, tongue: 0, mx: 0, chk: .1, nos: 1, blush: 1 },
  yawn:    { uL: .06, uR: .06, dL: .7, dR: .7, slant: .4, bY: 1.0, bT: .6, bL: 0, bR: 0, pup: .56, mw: 2.9, mo: 3.0, mc: 0, mk: .3, mz: 0, teeth: .35, tongue: 1, mx: 0, chk: 0, nos: 1.05, blush: .2 },
  sing:    { uL: .8, uR: .8, dL: 0, dR: 0, slant: .1, bY: 1.2, bT: .5, bL: 0, bR: 0, pup: .34, mw: 1.9, mo: 1.7, mc: 0, mk: .7, mz: 0, teeth: 0, tongue: 0, mx: 0, chk: .1, nos: 1, blush: .1 },
};
export const FACE_KEYS = Object.keys(FACE.calm);

export class Face {
  constructor() { this.v = { ...FACE.calm }; this.d = {}; for (const k of FACE_KEYS) this.d[k] = 0; this.blink = 0; this.nextBlink = 1.5; this.blinkT = -1; }
  // goal: plain object of numbers. Lids and brows are quick, cheeks and blush are lazy.
  step(goal, dt, snap, quick = 1) {
    const n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;
    for (const k of FACE_KEYS) {
      if (snap) { this.v[k] = goal[k]; this.d[k] = 0; continue; }
      const w = quick * (k === 'blush' ? 5 : k[0] === 'u' || k[0] === 'd' ? 26 : k[0] === 'b' ? 19 : k === 'chk' ? 15 : 21), z = k === 'chk' ? 0.42 : k[0] === 'b' ? 0.55 : k[0] === 'u' || k[0] === 'd' ? 0.8 : 0.62;
      for (let i = 0; i < n; i++) { this.d[k] += (w * w * (goal[k] - this.v[k]) - 2 * z * w * this.d[k]) * h; this.v[k] += this.d[k] * h; }
    }
    this.nextBlink -= dt; if (this.nextBlink < 0) { this.blinkT = 0; this.nextBlink = 2.2 + 3.1 * Math.abs(Math.sin(this.v.bY * 91 + dt * 7919)) + (Math.abs(this.d.bY) > 1 ? 1 : 0); }
    if (this.blinkT >= 0) { this.blinkT += dt; const t = this.blinkT / 0.24; this.blink = t >= 1 ? 0 : t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65; if (t >= 1) this.blinkT = -1; } else this.blink = 0;
  }
}

const COLS = 26, ROWS = 6, RING = 5;
export function createMouth(THREE, face) {
  const nF = (COLS + 1) * (ROWS + 1), nL = COLS * 2 * RING, n = nF + nL;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), K = new Float32Array(n * 4), M = new Float32Array(n * 4), I = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { const a = j * (COLS + 1) + i; I.push(a, a + 1, a + COLS + 2, a, a + COLS + 2, a + COLS + 1); }
  for (let i = 0; i < COLS * 2; i++) for (let k = 0; k < RING; k++) { const a = nF + i * RING + k, b = nF + i * RING + (k + 1) % RING, c = nF + ((i + 1) % (COLS * 2)) * RING + k, d = nF + ((i + 1) % (COLS * 2)) * RING + (k + 1) % RING; I.push(a, b, d, a, d, c); M.set([1, 0, 0, 1], a * 4); }
  for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) { const a = j * (COLS + 1) + i; K.set([i / COLS / 2, j / ROWS / 2, 0, j / ROWS / 100], a * 4); M.set([1, 0, 0, 0], a * 4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('k1', new THREE.BufferAttribute(K, 4)); g.setAttribute('k2', new THREE.BufferAttribute(new Float32Array(n * 4), 4)); g.setAttribute('mk', new THREE.BufferAttribute(M, 4)); g.setIndex(I);
  const Z = (x, y) => { const u = Math.min(Math.max((x - face.x0) / (face.x1 - face.x0) * (face.nx - 1), 0), face.nx - 1.001), v = Math.min(Math.max((y - face.y0) / (face.y1 - face.y0) * (face.ny - 1), 0), face.ny - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, q = j * face.nx + i, z = face.z; return (z[q] * (1 - a) + z[q + 1] * a) * (1 - b) + (z[q + face.nx] * (1 - a) + z[q + face.nx + 1] * a) * b; };
  const O = REST.head, loop = Array.from({ length: COLS * 2 }, () => [0, 0, 0]); const CY = 88.0;
  // everything lives in head space, relative to the head pivot
  function update(f) {
    const w = f.mw * (1 - .25 * f.mk), o = Math.max(f.mo, .1), cy = CY - Math.max(0, o - .6) * .55, puck = f.mk * .65;
    const line = (t, up) => { const q = 2 * t - 1, e = Math.pow(Math.max(0, 1 - q * q), f.mk > .4 ? .5 : .62); const mid = cy + f.mc * (q * q - .35) * 1.9 + f.mz * Math.sin(q * 6.5 + 1.2) * .42 + f.mx * q * .55; return mid + (up ? o * .85 : -o * 1.1) * e; };
    let a = 0; for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++, a += 3) { const t = i / COLS, x = f.mx * .7 + (2 * t - 1) * w, y = line(t, 0) + (line(t, 1) - line(t, 0)) * j / ROWS; P[a] = x - O[0]; P[a + 1] = y - O[1]; P[a + 2] = Z(x, y) + .18 + puck - O[2]; N[a] = x * .05; N[a + 1] = -.1; N[a + 2] = 1; }
    for (let i = 0; i < COLS * 2; i++) { const up = i < COLS, t = up ? i / COLS : 1 - (i - COLS) / COLS, x = f.mx * .7 + (2 * t - 1) * w, y = line(t, up), L = loop[i]; L[0] = x; L[1] = y; L[2] = Z(x, y) + .2 + puck; }
    for (let i = 0; i < COLS * 2; i++) { const L = loop[i], A = loop[(i + COLS * 2 - 1) % (COLS * 2)], B = loop[(i + 1) % (COLS * 2)]; let tx = B[0] - A[0], ty = B[1] - A[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const up = i < COLS, r = (.25 + .5 * f.mk + (up ? 0 : .12)) * (.72 + .28 * Math.sin((up ? i : i - COLS) / COLS * Math.PI));
      for (let k = 0; k < RING; k++) { const an = k / RING * 6.2832, c = Math.cos(an), s = Math.sin(an), nx = -ty * c, ny = tx * c, q = nF * 3 + (i * RING + k) * 3; N[q] = nx; N[q + 1] = ny; N[q + 2] = s; P[q] = L[0] + nx * r - O[0]; P[q + 1] = L[1] + ny * r - O[1]; P[q + 2] = L[2] + s * r * 1.1 - O[2]; } }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }
  return { geometry: g, update, Z };
}
