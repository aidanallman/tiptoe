// One hand draws everything: a wobbly ribbon of ink with a width you can shape along the way.
// Points are [x, y, width] or [x, y, leftWidth, rightWidth]. Pure strings out, runs anywhere.
const f = n => (Math.round(n * 10) / 10).toString();
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const drift = (x, seed) => { const i = Math.floor(x), u = x - i, k = u * u * (3 - 2 * u); return (hash(i + seed * 57) * (1 - k) + hash(i + 1 + seed * 57) * k) * 2 - 1; };

/** Sample a stroke: centre, both edges and distance walked, evenly enough to cut into stripes. */
export function ribbon(pts, { seed = 1, rough = 0.7, step = 7, closed = false } = {}) {
  const P = pts.map(p => [p[0], p[1], p[2] / 2, (p[3] ?? p[2]) / 2]), n = P.length, at = i => closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))], raw = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), m = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step)); for (let k = 0; k < m; k++) raw.push([0, 1, 2, 3].map(j => cr(a[j], b[j], c[j], d[j], k / m))); }
  if (!closed) raw.push([...P[n - 1]]);
  const L = [], R = [], S = [0], N = raw.length;
  for (let i = 0; i < N; i++) {
    const a = raw[closed ? (i - 1 + N) % N : Math.max(0, i - 1)], b = raw[closed ? (i + 1) % N : Math.min(N - 1, i + 1)], p = raw[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
    if (i) S.push(S[i - 1] + Math.hypot(p[0] - raw[i - 1][0], p[1] - raw[i - 1][1]));
    const w = rough * drift(S[i] / 21, seed), v = rough * drift(S[i] / 21, seed + 9);
    L.push([p[0] + nx * (p[2] + w), p[1] + ny * (p[2] + w)]); R.push([p[0] - nx * (p[3] + v), p[1] - ny * (p[3] + v)]);
  }
  return { L, R, S, C: raw, len: S[N - 1] };
}
/** Smooth curve through points, as path commands without the first move. */
function through(q) { let d = ''; for (let i = 1; i < q.length - 1; i++) d += `Q${f(q[i][0])} ${f(q[i][1])} ${f((q[i][0] + q[i + 1][0]) / 2)} ${f((q[i][1] + q[i + 1][1]) / 2)}`; const e = q[q.length - 1]; return d + `L${f(e[0])} ${f(e[1])}`; }
const toward = (a, b, r) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = Math.min(0.5, r / l); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const pt = p => f(p[0]) + ' ' + f(p[1]);
/** Trim r off one end of a side so the corner can be turned softly. */
function trim(q, r) { const a = q.slice(); let left = r; while (a.length > 2) { const l = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]); if (l > left) { a[0] = toward(a[0], a[1], left); break; } left -= l; a.shift(); } return a; }

/** A filled stroke with soft, cut-paper corners. cap 'round' gives a brush end. */
export function stroke(pts, o = {}) {
  const r = ribbon(pts, o);
  if (o.closed) { const ring = q => { const m = [...q, q[0], q[1]]; let d = `M${f((q[0][0] + q[1][0]) / 2)} ${f((q[0][1] + q[1][1]) / 2)}`; for (let i = 1; i < m.length - 1; i++) d += `Q${pt(m[i])} ${f((m[i][0] + m[i + 1][0]) / 2)} ${f((m[i][1] + m[i + 1][1]) / 2)}`; return d + 'Z'; }; return ring(r.L) + ring(r.R.slice().reverse()); }
  return outline(r.L, r.R, o);
}
function outline(L, R, { corner = 9, cap = 'cut' } = {}) {
  const l0 = L[0], r0 = R[0], l1 = L[L.length - 1], r1 = R[R.length - 1];
  if (cap === 'round') { const a = Math.hypot(l1[0] - r1[0], l1[1] - r1[1]) / 2, b = Math.hypot(l0[0] - r0[0], l0[1] - r0[1]) / 2; return `M${pt(l0)}${through(L)}A${f(a)} ${f(a)} 0 0 1 ${pt(r1)}${through(R.slice().reverse())}A${f(b)} ${f(b)} 0 0 1 ${pt(l0)}Z`; }
  let A = trim(L, corner); A = trim(A.reverse(), corner).reverse(); let B = trim(R, corner); B = trim(B.reverse(), corner);
  return `M${pt(A[0])}${through(A)}Q${pt(l1)} ${pt(toward(l1, r1, corner))}L${pt(toward(r1, l1, corner))}Q${pt(r1)} ${pt(B[0])}${through(B)}Q${pt(r0)} ${pt(toward(r0, l0, corner))}L${pt(toward(l0, r0, corner))}Q${pt(l0)} ${pt(A[0])}Z`;
}
/** Bands across a stroke, for knitted stripes. cuts: [[from, to], ...] in distance walked. */
export function bands(pts, cuts, o = {}) {
  const r = ribbon(pts, { ...o, step: 2.5 }); const bow = o.bow ?? 5;
  return cuts.map(([a, b]) => { let i = r.S.findIndex(s => s >= a), j = r.S.findIndex(s => s >= b); if (i < 0) return ''; if (j < 0) j = r.S.length - 1; if (j <= i) return '';
    const edge = k => { const q = r.L[k], p = r.R[k], m = [(q[0] + p[0]) / 2, (q[1] + p[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, tx = (q[1] - p[1]) / l, ty = -(q[0] - p[0]) / l; return [m[0] - tx * bow * 2, m[1] - ty * bow * 2]; };
    return `M${pt(r.L[i])}${through(r.L.slice(i, j + 1))}Q${pt(edge(j))} ${pt(r.R[j])}${through(r.R.slice(i, j + 1).reverse())}Q${pt(edge(i))} ${pt(r.L[i])}Z`; });
}
