// One pad of paper for everything Mum writes: soft sides, a ragged top. A path in a 100 by 100 box.
export function edge(seed) {
  const f = n => n.toFixed(2), rnd = i => { const s = Math.sin(i * 91.7 + seed) * 43758.5; return s - Math.floor(s); }; let d = 'M0.6 1.6';
  for (let i = 1; i < 46; i++) d += `L${f(i * 100 / 46)} ${f(0.4 + rnd(i) * 1.1)}`; d += 'L99.5 1.3'; for (let i = 1; i < 6; i++) d += `L${f(99.4 + rnd(i + 60) * 0.5)} ${f(i * 16.4)}`; d += 'L99 99.4'; for (let i = 5; i > 0; i--) d += `L${f(i * 16.6)} ${f(99.2 + rnd(i + 80) * 0.6)}`; return d + 'L0.8 99.2Z';
}
