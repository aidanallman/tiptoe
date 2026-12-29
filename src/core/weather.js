// Weather is part of the rules: written down in advance from the seed, so every gust and every roll of thunder can be seen coming.
// u is seconds of play tonight. It never runs backwards, not even when he is caught.
import { rng, clamp } from '../map/geom.js';
const GUST = 13;                                   // units a full gust moves a raised foot
export const RUMBLE = { rise: 0.35, fall: 0.6 };
const level = (u, a, b, rise, fall) => (u <= a ? 0 : u <= b ? Math.min(1, (u - a) / rise) : Math.max(0, 1 - (u - b) / fall));
export function createWeather(map, seed) {
  const kind = map.weather || 'clear', snow = kind === 'snow', storm = kind === 'storm', state = { kind, wind: 0, gustIn: 0, gustDir: 0, gust: 0, flash: 0, rollIn: 0, rumble: 0 };
  let u = 0, gusts = [], rolls = [];
  if (storm) {
    const R = rng(seed * 131 + (map.night || 1) * 977 + 5); let dir = 1;
    for (let t = 7; t < 1800;) { dir = R() < 0.7 ? -dir : dir; const dur = R.range(1.7, 2.6); gusts.push({ a: t, b: t + dur, dir, dur, power: R.range(0.65, 1) }); t += dur + R.range(4.5, 10); }
    for (let t = 9; t < 1800;) { const dur = R.range(2.8, 4.6), gap = R.range(1.8, 2.3); rolls.push({ f: t, a: t + gap, b: t + gap + dur, dur, gap }); t += gap + dur + R.range(5, 14); }
  }
  const find = (list, t, pad) => { for (const g of list) { if (g.b + pad < t) continue; return g; } return null; };
  const windAt = (t) => { const g = find(gusts, t, 0); if (!g || t < g.a) return 0; const s = Math.sin(Math.PI * (t - g.a) / g.dur); return g.dir * g.power * GUST * s * s; };
  const maskAt = (t) => { const g = find(rolls, t, RUMBLE.fall); return g ? level(t, g.a, g.b, RUMBLE.rise, RUMBLE.fall) : 0; };
  return {
    state, windy: storm, carry: snow ? 0.55 : 1, meter: snow ? 0.75 : 1, snow,
    tune: snow ? { skid: 5, wobbleFrom: 2.6, wobbleTo: 8.2 } : {},
    reset() { u = 0; Object.assign(state, { wind: 0, gustIn: 0, gustDir: 0, gust: 0, flash: 0, rollIn: 0, rumble: 0 }); },
    get wind() { return state.wind; }, maskIn: (h) => (storm ? maskAt(u + h) : 0),
    /** Where the wind will have carried a foot that follows its aim with stiffness w, h seconds from now, beyond where it would be in still air. */
    drift(h, w) { let y = 0, v = 0; const d = 1 / 60; for (let t = 0; t < h; t += d) { v += (w * w * (windAt(u + t) - y) - 2 * w * v) * d; y += v * d; } return y; },
    tick(dt, emit) {
      if (!storm) return; const was = u; u += dt; const g = find(gusts, u, 0), r = find(rolls, u, RUMBLE.fall), hit = (t) => was < t && u >= t;
      if (g) { const s = clamp((u - g.a) / g.dur, 0, 1), soon = g.a - u; state.gustIn = soon > 0 && soon < 1.6 ? soon : 0; state.gustDir = soon < 1.6 ? g.dir : 0; state.gust = soon < 0 ? g.power * Math.sin(Math.PI * s) ** 2 : 0; state.wind = windAt(u); if (hit(g.a - 1.6)) emit('gustSoon', { in: 1.6, dir: g.dir, dur: g.dur }); if (hit(g.a)) emit('gust', { dir: g.dir, dur: g.dur, power: g.power }); }
      if (r) { state.flash = u >= r.f ? Math.max(0, 1 - (u - r.f) / 0.5) : 0; state.rollIn = u >= r.f && u < r.a ? r.a - u : 0; state.rumble = maskAt(u); if (hit(r.f)) emit('flash', { in: r.gap, dur: r.dur }); if (hit(r.a)) emit('thunder', { dur: r.dur }); }
    },
  };
}
