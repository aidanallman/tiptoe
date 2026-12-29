// TIPTOE, drawn by hand. Six letters sneaking past, one of them up on its toes in the sock.
import { stroke, bands, ribbon } from './ink.js';
export const CREAM = '#f3e7cd', RED = '#c93a32', SKIN = '#f0a58c', SKIN_DARK = '#cf7a66', DEEP = '#061019';

// The sock. Width is [shin side, calf side] so the heel can bulge.
const LEG = [[4, -210, 46, 50], [9, -176, 54, 72], [4, -136, 46, 56], [-9, -104, 38, 40], [-13, -80, 38, 60], [2, -55, 44, 60], [32, -34, 48, 44], [62, -20, 44, 34], [88, -18, 38, 34]];
const S = { seed: 5, rough: 0.8 }, END = 14;
const stripes = () => { const r = ribbon(LEG, S), c = []; for (let a = 30; a < r.len - 40; a += 33) c.push([a, a + 17]); c.push([r.len - 24, r.len + 9]); return c; };
// Little Vs all the way down, the way wool sits.
function stitches() {
  const r = ribbon(LEG, { ...S, step: 2 }), f = n => n.toFixed(1); let d = '';
  for (let s = 12; s < r.len - 6; s += 8.5) { const i = r.S.findIndex(v => v >= s), L = r.L[i], R = r.R[i], w = Math.hypot(L[0] - R[0], L[1] - R[1]), ux = (R[0] - L[0]) / w, uy = (R[1] - L[1]) / w, n = Math.round(w / 9.5), c = w / n; for (let k = 0; k < n; k++) { const m = (k + 0.5) * c, x = L[0] + ux * m, y = L[1] + uy * m, bow = 7 * (1 - (2 * m / w - 1) ** 2), X = x - uy * -bow * -1, Y = y + ux * -bow * -1, a = c * 0.36, b = 4.2; const g = (p, q) => f(X + ux * p + uy * q) + ' ' + f(Y + uy * p - ux * q); d += `M${g(-a, b)}L${g(0, -b * 0.4)}L${g(a, b)}`; } }
  return d;
}

// Each letter: where it stands, how it leans, what it is made of.
export const LETTERS = [
  { ch: 'T', x: 92, y: 4, r: -5, d: [stroke([[4, -176, 46], [-5, -92, 39], [3, 0, 55]], { seed: 1 }), stroke([[-80, -165, 57], [-10, -181, 41], [82, -199, 55]], { seed: 2 })] },
  { ch: 'I', x: 196, y: 10, r: 8, d: [stroke([[0, -158, 58], [-6, -82, 41], [2, 0, 56]], { seed: 3 })] },
  { ch: 'P', x: 286, y: 0, r: -3, d: [stroke([[2, -198, 50], [-5, -96, 41], [0, 0, 55]], { seed: 4 }), stroke([[-6, -177, 44], [40, -181, 44], [76, -164, 50], [84, -132, 54], [64, -102, 50], [34, -88, 42], [-4, -84, 34]], { seed: 6 })] },
  { ch: 'T', x: 458, y: -4, r: 2, sock: true, d: [stroke([[-88, -212, 56], [0, -222, 41], [86, -240, 57]], { seed: 7 })] },
  { ch: 'O', x: 652, y: 4, r: 13, d: ['M6 -181C52 -178 84 -138 84 -84C85 -34 50 8 -2 8C-56 9 -90 -30 -86 -84C-83 -136 -44 -184 6 -181Z' + 'M6 -131C-19 -133 -36 -108 -36 -76C-37 -50 -24 -39 -3 -42C22 -45 36 -66 35 -95C34 -117 24 -130 6 -131Z'] },
  { ch: 'E', x: 804, y: 0, r: -5, d: [stroke([[2, -190, 52], [-4, -92, 41], [2, 4, 54]], { seed: 9 }), stroke([[-16, -168, 46], [48, -177, 40], [94, -186, 51]], { seed: 10 }), stroke([[-4, -93, 36], [36, -96, 34], [74, -101, 45]], { seed: 11 }), stroke([[-16, -19, 46], [52, -22, 41], [102, -30, 53]], { seed: 12 })] },
];
export const VIEW = [-18, -284, 943, 316];

export function sock() {
  const leg = stroke(LEG, { ...S, corner: END }), cuts = bands(LEG, stripes(), { ...S, bow: 4 }).join('');
  const toe = `<g class="tt-toe"><path d="M92 -38C106 -44 127 -36 130 -19C133 -3 119 9 104 7C92 5 84 -4 84 -17C84 -27 86 -35 92 -38Z" fill="${SKIN}"/><path d="M112 -37C123 -35 130 -25 128 -17C121 -14 111 -22 112 -37Z" fill="#fcd9c8"/></g>`;
  const hole = `<path d="M93 -40C82 -32 80 -8 92 5" fill="none" stroke="#7d1f1d" stroke-width="5" stroke-linecap="round"/><path d="M88 -36l-3 -10M82 -20l-9 -3M86 0l-8 6" stroke="${CREAM}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  return `<path d="${leg}" fill="${CREAM}"/><path d="${cuts}" fill="${RED}"/><path d="${stitches()}" fill="none" stroke="#3a1712" stroke-opacity=".13" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>${toe}${hole}`;
}
/** The wordmark as an SVG string. Every letter sits in its own group so it can walk. */
export function wordmark({ cls = 'tt', shadow = true, title = 'Tiptoe' } = {}) {
  const [x, y, w, h] = VIEW, shade = stroke(LEG, { ...S, corner: END });
  const order = [0, 1, 2, 4, 5, 3];                                 // the sock walks in front
  const g = order.map(i => { const l = LETTERS[i]; return `<g transform="translate(${l.x} ${l.y})"><g class="tt-l" style="--i:${i}"><g transform="rotate(${l.r})">${shadow ? `<path transform="translate(-7 9)" fill="${DEEP}" fill-opacity=".55"${l.ch === 'O' ? ' fill-rule="evenodd"' : ''} d="${l.d.join('')}${l.sock ? shade : ''}"/>` : ''}${l.sock ? sock() : ''}<path d="${l.d.join('')}" fill="${CREAM}"${l.ch === 'O' ? ' fill-rule="evenodd"' : ''}/></g></g></g>`; }).join('');
  return `<svg class="${cls}" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}
