// The giant's rest skeleton. Pure data: the sculpting script (tools/giant/bake.mjs) and the
// runtime animator both read it, so a joint can never be in two places at once.
// Rest pose: facing +z, arms out and down, feet flat. +x is the giant's left (screen right).
const A = [0.766, -0.643, 0]; // arm direction, left side
const at = (o, d, l) => [o[0] + d[0] * l, o[1] + d[1] * l, o[2] + d[2] * l];

export const UPPER_ARM = 17, FOREARM = 16.5, THIGH = 21.5, SHIN = 19.5;
export const ANKLE_H = 8.5;        // ankle above the sole
export const SOLE_Z = 7.5;         // sole centre sits this far ahead of the ankle
export const BALL_Z = 17;          // ball joint ahead of the ankle
export const HIP_X = 9.4;
export const EYE_R = 4.7, EYE_SY = 1.16;

const J = {};
J.pelvis = [0, 48, 0]; J.belly = [0, 56, 8]; J.spine = [0, 56, 0]; J.chest = [0, 68, 0]; J.hem = [0, 47, 0];
J.neck = [0, 81, 1]; J.head = [0, 84, 1]; J.jaw = [0, 90, 4]; J.nose = [0, 96.5, 15];
J.tuft = [9, 119, -2]; J.hairF = [0, 112, 11]; J.hairB = [0, 104, -11];
for (const [s, k] of [['L', 1], ['R', -1]]) {
  const m = v => [v[0] * k, v[1], v[2]];
  J['clav' + s] = m([5, 76, 0]);
  const sh = [15, 74.5, 0], el = at(sh, A, UPPER_ARM), wr = at(el, A, FOREARM);
  J['arm' + s] = m(sh); J['elbow' + s] = m(el); J['fore' + s] = m(el); J['hand' + s] = m(wr);
  for (let i = 0; i < 3; i++) { // fingers: front to back
    const b = at(wr, A, 8.6 - (i === 1 ? -0.4 : 0.3)); b[2] = 4.1 - i * 4.0;
    J['f' + i + s] = m(b); J['g' + i + s] = m(at(b, A, 4.2));
  }
  const tb = at(wr, A, 2.6); tb[2] = 3.4; const td = [A[0] * 0.55, A[1] * 0.55, 0.835];
  J['f3' + s] = m(tb); J['g3' + s] = m(at(tb, td, 4.0));
  J['hip' + s] = m([HIP_X, 48, 0]); J['thigh' + s] = m([HIP_X, 48, 0]);
  const kn = [HIP_X, 48 - THIGH, 0]; const an = [HIP_X, ANKLE_H, 0];
  J['knee' + s] = m(kn); J['shin' + s] = m(kn); J['ank' + s] = m(an);
  J['foot' + s] = m(an); J['ball' + s] = m([HIP_X, 4.2, BALL_Z]);
  J['cheek' + s] = m([9.5, 92.5, 9]);
  J['eye' + s] = m([7.5, 102.6, 12.6]); J['lidU' + s] = m([7.5, 102.6, 12.6]); J['lidD' + s] = m([7.5, 102.6, 12.6]);
  J['browI' + s] = m([4.4, 111, 14.4]); J['browO' + s] = m([10.6, 110.8, 11.6]);
  J['ear' + s] = m([15.4, 97, 0]);
  J['shoe' + s] = [0, 0, 0]; // sculpted at the origin, hung from the laces
}
J.toe = [HIP_X - 3.9, 4.6, 21.6]; J.toeTip = [HIP_X - 4.05, 4.75, 25.4];
J.bird0 = [-8.0, 121.3, 7.2]; J.bird1 = [-0.6, 121.5, 7.0]; J.bird2 = [-4.6, 123.4, 1.6];
export const REST = J;
export const BONES = Object.keys(J);
export const BI = Object.fromEntries(BONES.map((n, i) => [n, i]));
export const ARM_DIR = A;
