// The sleeping city: a wide chorus of snores on the shared breath, night air, water, crickets, somebody's far away dog.
import { BREATH } from './breath.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a);
export function createCity(E, small = false) {
  const N = small ? 9 : 14, sleepers = Array.from({ length: N }, (_, i) => ({ kind: i % 6, rate: [1, .93, 1.07, .97, 1.12, 1.03][(i * 5) % 6] * (i > 6 ? 0.95 : 1), pan: ((i * 0.618) % 1) * 1.7 - 0.85, off: ((i * 0.37) % 1) * 0.75, far: 0.35 + ((i * 0.71) % 1) * 0.65, up: false, v: null }));
  const wind = [E.loop(null, { band: [340, 0.7], pan: -0.6 }), E.loop(null, { band: [420, 0.8], pan: 0.6, rate: 0.87 })], high = E.loop(null, { band: [760, 2.4], pan: 0.2, rate: 0.7 });
  const water = E.loop('water', { pan: 0.35 }), crick = E.loop('crickets', { pan: -0.5 }), rail = E.loop('rail', { pan: 0.01 }), hum = E.loop(null, { band: [240, 14], pan: -0.2 }), crowd = [E.loop('murmur', { pan: -0.7, bus: 'sfx', send: 0.2 }), E.loop('murmur', { pan: 0.7, rate: 0.93, bus: 'sfx', send: 0.2 })];
  let beat = null, awake = 0, nextFar = 9, calm = 1, wx = 'clear';
  return {
    get snoring() { return sleepers.filter(s => s.up).length; },
    update(s, id, where, cinema) {
      wx = s.weather?.kind || 'clear'; const snow = wx === 'snow', wet = wx === 'storm';
      const t = E.now(), quiet = s.phase === 'caught' || calm < 0.5, share = s.people ? s.asleep / s.people : 1;
      const want = quiet ? 0 : Math.round(N * Math.pow(clamp(1 - s.noise / 96, 0, 1), 0.8) * (0.4 + 0.6 * share));
      sleepers.forEach((p, i) => { const up = i < want; if (p.up && !up && p.v) { p.v.stop(0.12); p.v = null; if (!quiet && Math.random() < 0.3) E.play('mumble' + (i % 8), { t: t + 0.2, gain: 0.45, pan: p.pan, bus: 'amb', lp: 1500, send: 0.4 }); } p.up = up; });
      const b = Math.floor(s.t / BREATH), late = (s.t / BREATH - b) * BREATH;
      if (b !== beat) { beat = b; if (late < 0.6) for (const p of sleepers) if (p.up) { const nearness = clamp(1 - p.far, 0, 0.65); p.v = E.play('snore' + p.kind, { t: t + p.off, rate: p.rate * rnd(0.985, 1.015), gain: (0.35 + nearness) * rnd(0.8, 1.1) * (wet ? 0.8 : 1), pan: p.pan, bus: 'amb', lp: (900 + 2600 * nearness) * (snow ? 0.6 : 1), send: 0.5 * p.far }); } }
      const hush = (quiet ? 0.1 : 1) * (1 - 0.65 * clamp((s.noise - 55) / 40, 0, 1)), g = Math.sin(t * 0.31) * 0.5 + Math.sin(t * 0.83 + 1) * 0.3;
      wind[0].freq(330 + 90 * g, 0.4); wind[1].freq(410 - 80 * g, 0.4); wind[0].set(0.034 * hush * (1 + 0.35 * g), 0.5); wind[1].set(0.032 * hush * (1 - 0.35 * g), 0.5);
      const y = s.feet[s.active].y; high.freq(560 + y * 16, 0.3); high.set((s.up ? 0.0035 + y * 0.0004 : 0.003) * hush * (id === 'hills' ? 1.6 : 1), 0.4);
      water.set(id === 'canals' && !snow ? 0.9 * hush : 0, 0.8); crick.set(!snow && !wet && (id === 'hills' || id === 'home') ? 0.9 * hush : 0, 0.8); hum.set(cinema === 'opening' ? 0.05 : id === 'oldtown' || id === 'tramtown' ? 0.012 * hush : 0, 0.6);
      let best = 1e9, tr = null; for (const q of s.trams || []) { const f = s.feet[1 - s.active], d = Math.hypot(q.x - f.x, q.z - f.z); if (d < best) { best = d; tr = q; } }
      rail.set(tr && !quiet && best < 85 && (tr.v === undefined || tr.v > 0.5) ? 0.9 * (1 - best / 85) ** 1.3 : 0, 0.25); if (tr && rail.on) { rail.pan(where(tr).pan); rail.rate(tr.v ? 0.7 + 0.3 * Math.min(1.3, tr.v / 12) : 1); }
      if (t > nextFar) { nextFar = t + rnd(16, 38); if (!quiet && !wet && s.noise < 45) { const o = id === 'hills' || Math.random() < 0.3 ? 'owl' : 'far'; E.play(o, { gain: o === 'owl' ? 0.12 : 0.9, pan: rnd(-0.8, 0.8), bus: 'amb', lp: 1100, send: 0.8 }); } }
      if (awake && t > awake) { crowd[0].set(0, 0.5); crowd[1].set(0, 0.5); if (t > awake + 5) awake = 0; } else if (!awake) { crowd[0].set(0); crowd[1].set(0); }
    },
    murmur(sec, g = 1) { awake = E.now() + sec; crowd[0].set(0.85 * g, 0.35); crowd[1].set(0.8 * g, 0.45); },
    shush() { if (awake) awake = Math.min(awake, E.now()); },
    calm(v) { calm = v; }, stopSnores(fade = 0.05) { for (const p of sleepers) { p.v?.stop(fade); p.v = null; p.up = false; } }, reset() { beat = null; calm = 1; awake = 0; },
  };
}
