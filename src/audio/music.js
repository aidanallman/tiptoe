// The feet conduct. One footstep is one bar of the tune: the lift plays the pickup, the landing plays the downbeat,
// the rest of the bar tiptoes after it, and while the sock is in the air the strings hold their breath.
import { TUNE, KEYS } from './bank.js';

const ORDER = ['oldtown', 'canals', 'tramtown', 'hills', 'home'];
// e = length of one eighth note. lead and soft choose who sings and who murmurs.
const COLOUR = {
  oldtown: { e: 0.205, lead: 'cello', soft: 'cello', hold: 'clarinet', brush: 0.7 },
  canals: { e: 0.23, lead: 'harp', soft: 'harp', hold: 'glass', brush: 0.25 },
  tramtown: { e: 0.18, lead: 'cello', soft: 'cello', low: 'bassoon', hold: 'clarinet', brush: 1.15 },
  hills: { e: 0.215, lead: 'clarinet', soft: 'harp', hold: 'clarinet', brush: 0.4 },
  home: { e: 0.25, lead: 'celesta', soft: 'harp', hold: 'clarinet', brush: 0.2 },
  box: { e: 0.27, lead: 'celesta', soft: 'celesta', hold: 'glass', brush: 0 },
};
// What the weather does to the band. slow stretches time, oct moves the singer.
const WINTER = { slow: 1.2, lead: 'celesta', soft: 'harp', hold: 'glass', brush: 0, low: null, frost: true }, STORM = { slow: 0.96, lead: 'cello', soft: 'cello', hold: 'clarinet', oct: -12, bow: true, low: null };
const LEVEL = { arco: 1, cello: 1, harp: 1.2, clarinet: 1.55, celesta: 1.25, bassoon: 0.7, glass: 0.9 };

export function createMusic(E) {
  let id = 'oldtown', key = KEYS.oldtown, col = { ...COLOUR.oldtown }, pace = 3, bar = 0, streak = 0, landT = -9, pulseAt = 0, pulseN = 0, auto = null, off = false, sky = null, tot = 0, hold = 0;
  const air = [0, 1, 2].map(i => E.loop('trem@' + [57, 64, 71][i], { bus: 'music', send: 0.3, pan: [-0.4, 0.05, 0.4][i] })), roots = [57, 64, 71];
  const cell = i => TUNE[key.mode][((i % 16) + 16) % 16], M = m => m + key.shift, lowBass = m => { let b = M(m); while (b > 55) b -= 12; while (b < 35) b += 12; return b; };
  const n = (inst, m, o) => E.note(inst, m, { tag: 'tune', ...o, gain: (o.gain ?? 1) * (LEVEL[inst] || 1) * (0.94 + Math.random() * 0.12) });
  const lead = (m0, t, g, c = col) => {
    const m = m0 + (c.oct || 0);
    n(c.lead, m, { t, gain: g, pan: -0.08, dur: c.lead === 'clarinet' ? c.e * 1.7 : 0, release: 0.12 });
    if (c.lead === 'clarinet') n('cello', m, { t, gain: g * 0.55, pan: 0.1 });
    if (c.frost) n('glass', m, { t: t + 0.01, gain: g * 0.55, dur: c.e * 1.6, release: 0.5, send: 0.5, pan: 0.2 });
    if (c.low) n(c.low, m - 24, { t, gain: g * 0.8, dur: c.e * 0.9, pan: 0.25 });
  };

  const tempo = e => e * Math.min(1.35, Math.max(0.85, pace / 2.9));      // the tune walks at your speed
  function dress() { const w = sky === 'snow' ? WINTER : sky === 'storm' ? STORM : null; col = { ...COLOUR[id], ...(w || {}) }; col.e = tempo(COLOUR[id].e) * (w ? w.slow : 1); if (sky === 'snow' && id === 'tramtown') col.lead = 'harp'; if (sky === 'storm') col.brush = Math.max(0.6, col.brush); }
  function setKey(district, silentReset = true) { id = ORDER[district] || 'oldtown'; key = KEYS[id]; dress(); if (silentReset) bar = id === 'home' ? 5 : 0; }

  // One bar. how: 'plain' | 'box'. joy: how many steps in a row nobody heard. Each one brings another friend, until the whole street is whispering along.
  function playBar(i, t, how, g = 1, c = col, thin = 0, stretch = 1, joy = 0) {
    const e = c.e * stretch, A = cell(i * 2), B = cell(i * 2 + 1), box = how === 'box', m1 = M(A[1]), m2 = M(B[1]), hi = m => (m + 12 > 103 ? m : m + 12);
    lead(m1, t, g, c); n('bass', lowBass(A[2]), { t, gain: 0.95 * g }); lead(M(B[0]), t + 2 * e, 0.8 * g, c); lead(m2, t + 3 * e, 1.0 * g, c); n('bass', lowBass(B[2]), { t: t + 3 * e, gain: 0.62 * g });
    if (c.bow) { n('arco', lowBass(A[2]), { t, gain: 0.8 * g, dur: 2.6 * e, release: 0.25, send: 0.3, pan: -0.2 }); n('arco', lowBass(B[2]), { t: t + 3 * e, gain: 0.7 * g, dur: 2.7 * e, release: 0.4, send: 0.3, pan: -0.2 }); }
    const s = (cel, at, k) => cel[3].forEach((m, j) => { if (j < 3 - thin) n(c.soft, M(m), { t: at + j * 0.013, gain: k * g * (box ? 0.7 : 1), pan: -0.35 + j * 0.3, lp: box ? 0 : 2600 }); });
    s(A, t + 0.012, 0.26); if (joy < 5) s(A, t + e, 0.2); s(B, t + 4 * e, 0.17); if (thin < 1 && joy < 5) s(B, t + 5 * e, 0.12);
    if (c.brush) { E.play('brush', { t: t + e, gain: 0.8 * c.brush * g, bus: 'music', pan: 0.3, tag: 'tune' }); E.play('swish', { t: t + 2.6 * e, gain: 0.9 * c.brush * g, bus: 'music', pan: 0.35, tag: 'tune' }); E.play('brush', { t: t + 4 * e, gain: 0.55 * c.brush * g, bus: 'music', pan: 0.3, tag: 'tune' }); }
    if (joy < 1) return;
    n('celesta', hi(m1), { t, gain: 0.95 * g, send: 0.5 }); n('celesta', hi(m2), { t: t + 3 * e, gain: 0.6 * g, send: 0.5 }); n('celesta', hi(M(A[3][2])), { t: t + 0.09, gain: 0.4 * g, pan: 0.3, send: 0.6 });
    if (joy > 1) { n(c.hold, m1 - (c.hold === 'clarinet' ? 12 : 0), { t: t + 0.02, gain: 0.7 * g, dur: 3 * e, release: 0.5, send: 0.45, attack: 0.05 }); n(c.hold, M(A[3][1]), { t: t + 0.05, gain: 0.45 * g, dur: 5 * e, release: 0.6, send: 0.45, attack: 0.08, pan: 0.25 }); }
    if (joy > 2) { [...A[3].slice(-2), A[1], B[1]].map(m => M(m) + 12).sort((x, y) => x - y).forEach((m, j) => n('celesta', j > 1 ? hi(m) : m, { t: t + 0.13 + j * 0.062, gain: (0.45 - j * 0.07) * g, pan: -0.3 + j * 0.2, send: 0.6 })); E.play('ting', { t: t + 0.03, gain: 0.8 * g, bus: 'music', send: 0.6, pan: 0.2, tag: 'tune' }); }
    if (joy > 3) { n('hum', m1 - 12, { t: t + 0.03, gain: 0.8, dur: 2 * e, release: 0.2 }); n('hum', m2 - 12, { t: t + 3 * e, gain: 0.7, dur: 2.4 * e, release: 0.3 }); }                  // so pleased with ourselves we hum along
    if (joy > 4) [A[3][0], A[3][1], A[3][2], B[3][0], B[3][1], B[3][2]].forEach((m, k) => n('harp', M(m) + 12, { t: t + k * e, gain: 0.32 * g, pan: 0.45 - k * 0.05, send: 0.4 }));       // a harp climbs the stairs
    if (joy > 5) { n('glass', M(A[3][2]) + 12, { t, gain: 0.6 * g, dur: 5 * e, release: 0.8, send: 0.6, pan: -0.5 }); const lo = lowBass(A[2]) - 12; if (lo > 33) n('bass', lo, { t, gain: 0.6 * g }); }
    if (joy > 6) { for (const [k, m] of [[1, A], [2, A], [4, B], [5, B]]) n('bassoon', lowBass(m[2]) + (k % 3 === 1 ? 7 : 12), { t: t + k * e, gain: 0.42 * g, dur: 0.1, pan: -0.45 }); E.play('block', { t: t + 3 * e, gain: 0.5 * g, bus: 'music', pan: -0.5, tag: 'tune' }); }
    if (joy > 7) {                                              // tip, toe: a tiny orchestra of whispers, and the sleepers hum the chord without waking
      for (const [k, w] of [[0, 1], [2, 0], [3, 1], [5, 0]]) for (const p of E.small ? [-0.6, 0.6] : [-0.75, -0.3, 0.35, 0.8]) E.play('wh' + w, { t: t + k * e + 0.004 + Math.random() * 0.022, gain: (k % 3 ? 0.55 : 0.8) * (0.8 + Math.random() * 0.4), rate: 0.9 + Math.random() * 0.25, pan: p, bus: 'music', send: 0.35, tag: 'tune' });
      A[3].forEach((m, j) => { let q = M(m); while (q > 63) q -= 12; n('hum', q, { t: t + 0.05 + j * 0.03, gain: 0.3, dur: 5 * e, attack: 0.12, release: 0.5, pan: [-0.8, 0.8, 0][j], send: 0.6 }); });
    }
  }
  function sour(t, g) {                                          // the tune treads on its own foot
    const A = cell(bar * 2), m = M(A[1]); n(col.lead, m + 1, { t, gain: 1.1 * g, bend: [[0.05, 0], [0.34, -2.2]] }); n('cello', m - 5, { t: t + 0.02, gain: 0.8 * g, bend: [[0.3, -1.3]] });
    n('bassoon', lowBass(A[2]) + 13, { t, gain: 1.5 * g, bend: [[0.1, 0.4], [0.5, -3]], dur: 0.55 }); n('bass', lowBass(A[2]) + 1, { t, gain: 0.9 * g });
    [[0.33, -1], [0.45, -4], [0.68, -3], [0.98, -10]].forEach(([d, s], j) => n(j === 3 ? 'bass' : 'cello', (j === 3 ? lowBass(A[2]) : m) + (j === 3 ? -2 : s), { t: t + d + Math.random() * 0.03, gain: (0.62 - j * 0.09) * g, pan: (j % 2 ? 1 : -1) * 0.3, bend: [[0.2, -0.6]] }));
  }

  return {
    setKey, get bar() { return bar; }, get eighth() { return col.e; }, get streak() { return streak; },
    key: () => key, chord: () => { const A = cell(bar * 2); return [M(A[2]), ...A[3].map(M), M(A[1])]; },
    lift() { tot = 0; const t = Math.max(E.now(), landT + 5 * col.e), p = cell(bar * 2)[0]; if (off) return; lead(M(p), t, 0.6); E.play('brush', { t, gain: 0.5 * col.brush, bus: 'music', pan: 0.3, tag: 'tune' }); pulseAt = t + 3 * col.e; pulseN = 0; },
    land(e, noise, arriving = false) {
      const t = E.now(), good = e.unheard ?? e.silent, bad = !good && (e.stumble || e.loud > 0.44 || (e.hits && e.hits.some(h => h.type !== 'wire'))); tot = 0; if (t - landT < 9) { pace += (Math.min(5, Math.max(1.6, t - landT)) - pace) * 0.4; dress(); } landT = t; pulseAt = 1e9; if (off) return; E.stopTag('pulse', 0.06);
      if (bad) { streak = 0; E.stopTag('tune', 0.08); sour(t, 0.75 + 0.4 * e.loud); landT = t + 0.3; return; }
      const lost = !good && streak > 2; streak = good ? (e.streak ?? streak + 1) : 0; const i = arriving ? 7 : bar, thin = noise > 75 ? 2 : noise > 50 ? 1 : 0;
      playBar(i, t, 'plain', good ? 0.5 - 0.013 * Math.min(8, streak) : 0.8, col, good ? thin : Math.max(1, thin), 1, good ? streak : 0); if (lost) n('bassoon', lowBass(cell(i * 2)[2]) + 12, { t: t + 0.03, gain: 1, dur: 0.3, bend: [[0.25, -3]] }); bar = arriving ? (id === 'home' ? 5 : 0) : (bar + 1) % 8;
    },
    // Every frame while a foot is up: the held breath, and a tiny sneaking pulse until it starts to fall.
    airborne(s, on) {
      const t = E.now(), up = on && s.up && !off, A = cell(bar * 2 - 1 < 0 ? 13 : bar * 2 - 1), ch = [A[3][0], A[3][1], A[3][2]], fall = s.falling ? Math.max(0, 1 - (s.landIn || 0) / 0.9) : 0;
      const lv = up ? Math.min(1, 0.25 + s.airT * 0.32) * (1 + 0.9 * s.wobble + 0.8 * fall + (s.quiet === false ? 0.7 * Math.min(1, (s.heard || 0) / 16) : 0)) : 0;
      air.forEach((L, i) => { const g = lv * [0.8, 0.7, 0.55][i]; if (g) L.rate(2 ** ((M(ch[i]) + (i === 2 && (s.wobble > 0.4 || (s.quiet === false && s.airT > 0.45)) ? 1 : 0) + 12 * (roots[i] > M(ch[i]) + 6) - roots[i]) / 12) * (1 + s.wobble * 0.01 * Math.sin(t * 9 + i)) * (tot ? 1 + 0.028 * Math.min(1, (t - tot) * 2) * Math.sin((t - tot) * (30 + 9 * s.wobble) + i * 0.7) : 1), tot ? 0.012 : 0.03); L.set(g * (tot ? 1.7 : 1), up ? 0.12 : 0.035); });
      if (!up || s.falling) return; const e = col.e * (s.mask > 0.5 ? 0.85 : 1);
      if (t > pulseAt - 0.05 && t < pulseAt + 1) {
        const at = Math.max(t, pulseAt), k = Math.max(0.24, 0.5 - pulseN * 0.03) * (s.mask > 0.5 ? 2 : 1), low = lowBass(A[2]);
        n('bass', pulseN % 2 ? low + 7 > 55 ? low - 5 : low + 7 : low, { t: at, gain: k, tag: 'pulse' }); if (pulseN % 2) n(col.soft, M(ch[pulseN % 3]), { t: at + e, gain: k * 0.6, tag: 'pulse', lp: 2200, pan: 0.3 });
        E.play('brush', { t: at + 1.5 * e, gain: k * 1.4 * col.brush, bus: 'music', tag: 'pulse', pan: 0.3 }); if (s.noise > 45) n('bassoon', low + (pulseN % 4 === 3 ? 13 : 12), { t: at, gain: 0.5 * k * s.noise / 45, dur: 0.12, tag: 'pulse' });
        if (s.mask > 0.5) { E.play('block', { t: at, gain: 1, bus: 'music', tag: 'pulse', pan: -0.3 }); E.play('block', { t: at + 1.5 * e, gain: 0.6, rate: 1.2, bus: 'music', tag: 'pulse', pan: -0.3 }); }
        pulseAt = at + 3 * e; pulseN++;
      }
    },
    // Thinks better of it: the pickup is taken back.
    twitch() { if (off) return; const t = E.now(), m = M(cell(bar * 2)[0]) + (col.oct || 0); E.stopTag('tune', 0.05); E.stopTag('pulse', 0.05); pulseAt = 1e9; n(col.lead, m, { t, gain: 0.4 }); n(col.lead, m - 5, { t: t + 0.13, gain: 0.45 }); },
    safe() { if (off) return; const A = cell(bar * 2); n('celesta', M(A[1]) + 12, { gain: 0.42, send: 0.6, pan: 0.15, tag: 'pulse' }); E.play('ting', { gain: 0.5, bus: 'music', send: 0.5, pan: 0.15, tag: 'pulse' }); },
    totter() { tot = E.now(); },
    sky(k) { if (k === sky) return; sky = k; dress(); },
    // Two notes of the tune on their own: tip, toe.
    tiptoe(g = 0.7) { const t = E.now(), A = cell(0); for (const [d, m, k] of [[0.02, A[0], 0.75], [0.26, A[1], 1]]) { n('celesta', M(m) + 12, { t: t + d, gain: g * k * 1.2, send: 0.6 }); n('cello', M(m), { t: t + d, gain: g * k * 0.7 }); } n('bass', lowBass(A[2]), { t: t + 0.26, gain: g * 0.7 }); },
    rise(sec) { const t = E.now(), A = cell(0), B = cell(1), ladder = [...A[3], ...A[3].map(m => m + 12), B[1] + 12, A[1] + 12, A[3][1] + 24]; ladder.forEach((m, j) => n(j < 6 ? 'harp' : 'celesta', M(m), { t: t + sec * (j / (ladder.length - 1)) ** 0.85, gain: 0.3 + 0.035 * j, pan: -0.5 + j * 0.11, send: 0.6 })); },
    wait(sec) { hold = E.now() + sec; },
    arrive(d) {                                                 // new district, new key: a small bloom of light on top of the landing
      const t = E.now(), A = cell(14), up = [...A[3], A[1], A[3][1] + 12, A[1] + 12]; up.forEach((m, j) => n(j % 2 ? 'celesta' : col.soft, M(m), { t: t + 0.42 + j * 0.085, gain: 0.55 - j * 0.03, pan: -0.5 + j * 0.2, send: 0.6 })); n(col.hold, M(A[3][2]), { t: t + 0.4, gain: 0.7, dur: 1.4, release: 0.6, send: 0.5, attack: 0.1 });
    },
    doorstep() { off = false; const t = E.now(); E.stopTag('tune', 0.1); const A = cell(12); n('bass', lowBass(A[2]), { t, gain: 0.9 }); A[3].forEach((m, j) => n('harp', M(m), { t: t + 0.1 + j * 0.09, gain: 0.45, send: 0.5 })); lead(M(A[1]), t + 0.05, 0.9); n('clarinet', M(A[3][2]), { t: t + 0.3, gain: 0.6, dur: 1.5, release: 0.4, send: 0.4, attack: 0.15 }); lead(M(cell(13)[0]), t + 1.1, 0.7); lead(M(cell(13)[1]), t + 1.45, 0.8); lead(M(cell(14)[0]), t + 2.0, 0.6); },
    last(joy = 3) { playBar(7, E.now(), 'plain', 0.52, COLOUR.home, 0, 1.45, Math.min(8, Math.max(3, joy))); streak = 0; },
    stumble() { E.stopTag('tune', 0.04); E.stopTag('pulse', 0.04); bar = bar & 4; streak = 0; },
    kill(fade = 0.04) { E.stopTag('tune', fade); E.stopTag('pulse', fade); auto = null; pulseAt = 1e9; tot = 0; for (const L of air) L.set(0, fade); },
    silence(b) { off = b; }, reset() { bar = id === 'home' ? 5 : 0; streak = 0; landT = -9; pulseAt = 1e9; auto = null; },
    // The music box: plays the whole tune by itself, for the title and for the score.
    box(on, g = 0.8) {
      if (!on) { if (auto) { auto = null; E.stopTag('tune', 0.5); } return; } const t = E.now(); if (t < hold) return; if (!auto) auto = { at: t + 0.12, i: 0 };
      while (t > auto.at - 0.35) { const c = COLOUR.box, i = auto.i % 8, slow = i === 7 ? 1.35 : i === 3 ? 1.12 : 1; lead(M(cell(i * 2)[0]), auto.at, 0.55 * g, c); playBar(i, auto.at + c.e, 'box', g, c, 0, slow); if (auto.i % 16 > 7) { n('clarinet', M(cell(i * 2)[3][1]), { t: auto.at + c.e, gain: 0.45 * g, dur: 2.6 * c.e, attack: 0.06, release: 0.3, send: 0.4 }); n('clarinet', M(cell(i * 2 + 1)[3][1]), { t: auto.at + 4 * c.e, gain: 0.4 * g, dur: 2.6 * c.e, attack: 0.06, release: 0.3, send: 0.4 }); } auto.at += 6 * c.e * slow + (i === 7 ? 1.6 : 0); auto.i++; }
    },
  };
}
