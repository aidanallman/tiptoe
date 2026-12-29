// Snow hushes the town. A storm hides you, and you can hear exactly when it starts to and when it is about to stop.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a);
export function createWeatherSound(E, music) {
  const rain = [E.loop('rain', { pan: -0.75 }), E.loop('rain', { pan: 0.75, rate: 0.91 })], drip = E.loop('drip', { pan: 0.3, send: 0.3 }), roll = [E.loop('rumble', { pan: -0.55 }), E.loop('rumble', { pan: 0.55, rate: 0.88 })];
  const gale = E.loop(null, { band: [480, 2.2], pan: 0.0001 }), howl = E.loop(null, { band: [700, 11], pan: 0.0001, rate: 0.8 });
  let kind = null, left = 0, taps = 0, lastT = 0, gustT = 0, flumpT = -99;
  // Cover is ending: three soft knocks, each lower than the last. The same three for thunder and for the clock.
  function count(s) { const d = clamp(s.t - lastT, 0, 0.2); if (left <= 0) return; left -= d; const want = left < 0.35 ? 3 : left < 0.75 ? 2 : left < 1.15 ? 1 : 0; while (taps < want) { E.play('block', { gain: 2.4 - taps * 0.3, rate: [0.82, 0.69, 0.55][taps], bus: 'music', pan: 0.1, send: 0.3 }); taps++; } }
  return {
    get kind() { return kind; }, cover(sec) { left = sec; taps = 0; },
    update(s) {
      const w = s.weather, k = w?.kind || 'clear'; if (k !== kind) { kind = k; music.sky(k === 'clear' ? null : k); E.weather(k === 'snow' ? 2700 : 20000, k === 'snow' ? 0.4 : 0.9); if (k !== 'clear' && !E.has('rain')) E.more('c'); }
      count(s); if (s.phase !== 'play') left = 0; lastT = s.t; if (k !== 'storm') return;
      const indoors = s.phase === 'home' && s.phaseT > 4.3, out = indoors ? 0.22 : s.phase === 'caught' ? 0.6 : 1, r = w.rumble * (s.phase === 'play' ? 1 : 0.2), end = left > 0 && left < 1.2 ? 1 - left / 1.2 : 0;
      rain[0].set(0.95 * out * (1 + 0.5 * w.gust), 0.3); rain[1].set(0.95 * out * (1 + 0.5 * w.gust), 0.3); drip.set(0.9 * out, 0.4);
      roll[0].set(0.62 * r, 0.06); roll[1].set(0.62 * r, 0.06); roll[0].rate(1 - 0.28 * end, 0.1); roll[1].rate(0.88 - 0.25 * end, 0.1);
      const soon = w.gustIn > 0 ? 1 - w.gustIn / 1.6 : 0, g = w.gust, d = w.gustDir || 0, lv = Math.max(0.26 * soon ** 1.5, 0.1 * (g > 0 ? 1 : 0) + 0.3 * g) * out; gustT = g > 0 ? Math.min(1, gustT + 0.012) : 0;
      gale.freq(340 + 240 * soon * (g ? 0 : 1) + 420 * g, 0.08); gale.set(lv, 0.08); howl.freq(560 + 260 * (g || soon * 0.5), 0.1); howl.set(lv * 0.8, 0.1); const p = d * (-0.75 + 1.5 * gustT); gale.pan(p); howl.pan(p * 0.7);     // it comes from one side and leaves by the other
    },
    crunch(e) { const g = e.silent ? 0.22 : 0.32 + 1.0 * clamp(e.loud, 0, 1); E.play('crunch' + (e.foot & 1), { gain: g, rate: rnd(0.9, 1.08), pan: e.foot ? -0.12 : 0.12 }); },
    slide(e) { E.play('skid', { gain: 0.8, rate: rnd(0.95, 1.06), pan: 0.05 }); },
    flump(e, pan) { const m = (e.ids || [0]).length, n = Math.min(4, m), t = E.now(), k = (t - flumpT < 7 ? 0.5 : 1) * (0.55 + 0.45 * Math.min(1, m / 5)); flumpT = t; for (let i = 0; i < n; i++) E.play('flump' + (i & 1), { t: t + 0.08 + i * rnd(0.16, 0.3), gain: k * (1 - i * 0.17), rate: rnd(0.88, 1.15), pan: clamp(pan + rnd(-0.6, 0.6), -0.85, 0.85) }); },
    flash(e) { E.play('swish', { gain: 4, rate: 1.7, bus: 'sfx', pan: rnd(-0.4, 0.4) }); E.play('switch', { gain: 1.6, rate: 1.6, bus: 'sfx' }); E.duck('amb', 0.4, Math.max(0.3, (e.in || 1.8) - 0.3), 0.15); },      // the air holds its breath until the thunder
    thunder(e) { left = e.dur || 3; taps = 0; E.play('crack', { gain: 0.95, rate: rnd(0.9, 1.05), pan: rnd(-0.5, 0.5), send: 0.35 }); },
    gust(e) { const t = E.now(), d = e.dir || 1; for (let i = 0; i < 3; i++) E.play('cloth' + (i & 1), { t: t + 0.15 + i * rnd(0.17, 0.26), gain: 0.4 * (e.power || 0.7), rate: rnd(0.55, 0.75), pan: d * (-0.6 + i * 0.5) }); E.play('shutter', { t: t + 0.5 * (e.dur || 2), gain: 0.5, rate: 0.8, pan: d * 0.6, lp: 1800 }); },
    reset() { left = 0; taps = 0; },
  };
}
