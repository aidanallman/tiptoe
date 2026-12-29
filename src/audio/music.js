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
const LEVEL = { cello: 1, harp: 1, clarinet: 1.25, celesta: 1.25, bassoon: 0.7, glass: 0.9 };

export function createMusic(E) {
  let id = 'oldtown', key = KEYS.oldtown, col = { ...COLOUR.oldtown }, pace = 3, bar = 0, streak = 0, landT = -9, pulseAt = 0, pulseN = 0, auto = null, off = false;
  const air = [0, 1, 2].map(i => E.loop('trem@' + [57, 64, 71][i], { bus: 'music', send: 0.3, pan: [-0.4, 0.05, 0.4][i] })), roots = [57, 64, 71];
  const cell = i => TUNE[key.mode][((i % 16) + 16) % 16], M = m => m + key.shift, lowBass = m => { let b = M(m); while (b > 55) b -= 12; while (b < 35) b += 12; return b; };
  const n = (inst, m, o) => E.note(inst, m, { tag: 'tune', ...o, gain: (o.gain ?? 1) * (LEVEL[inst] || 1) * (0.94 + Math.random() * 0.12) });
  const lead = (m, t, g, c = col) => {
    n(c.lead, m, { t, gain: g, pan: -0.08, dur: c.lead === 'clarinet' ? c.e * 1.7 : 0, release: 0.12 });
    if (c.lead === 'clarinet') n('cello', m, { t, gain: g * 0.55, pan: 0.1 });
    if (c.low) n(c.low, m - 24, { t, gain: g * 0.8, dur: c.e * 0.9, pan: 0.25 });
  };

  const tempo = e => e * Math.min(1.35, Math.max(0.85, pace / 2.9));      // the tune walks at your speed
  function setKey(district, silentReset = true) { id = ORDER[district] || 'oldtown'; key = KEYS[id]; col = { ...COLOUR[id], e: tempo(COLOUR[id].e) }; if (silentReset) bar = id === 'home' ? 5 : 0; }

  // One bar. how: 'plain' | 'silent' | 'box'
  function playBar(i, t, how, g = 1, c = col, thin = 0, stretch = 1) {
    const e = c.e * stretch, A = cell(i * 2), B = cell(i * 2 + 1), sil = how === 'silent', box = how === 'box';
    lead(M(A[1]), t, g, c); n('bass', lowBass(A[2]), { t, gain: 0.95 * g }); lead(M(B[0]), t + 2 * e, 0.62 * g, c); lead(M(B[1]), t + 3 * e, 0.88 * g, c); n('bass', lowBass(B[2]), { t: t + 3 * e, gain: 0.62 * g });
    const s = (cel, at, k) => cel[3].forEach((m, j) => { if (j < 3 - thin) n(c.soft, M(m), { t: at + j * 0.013, gain: k * g * (box ? 0.7 : 1), pan: -0.35 + j * 0.3, lp: box ? 0 : 2600 }); });
    s(A, t + 0.012, 0.26); s(A, t + e, 0.2); s(B, t + 4 * e, 0.17); if (thin < 1) s(B, t + 5 * e, 0.12);
    if (c.brush) { E.play('brush', { t: t + e, gain: 0.8 * c.brush * g, bus: 'music', pan: 0.3, tag: 'tune' }); E.play('swish', { t: t + 2.6 * e, gain: 0.9 * c.brush * g, bus: 'music', pan: 0.35, tag: 'tune' }); E.play('brush', { t: t + 4 * e, gain: 0.55 * c.brush * g, bus: 'music', pan: 0.3, tag: 'tune' }); }
    if (sil) {                                                  // the perfect landing: glitter going up, a long warm note under it
      const up = [...A[3].slice(-2), A[1], B[1]].map(m => M(m) + 12).sort((a, b) => a - b); n('celesta', M(A[1]) + 12, { t, gain: 0.95 * g, send: 0.5 });
      up.forEach((m, j) => n('celesta', m + (j > 1 ? 12 : 0) > 104 ? m : m + (j > 1 ? 12 : 0), { t: t + 0.07 + j * 0.062, gain: (0.5 - j * 0.07) * g, pan: -0.3 + j * 0.2, send: 0.6 }));
      n(c.hold, M(A[1]) - (c.hold === 'clarinet' ? 12 : 0), { t: t + 0.02, gain: 0.7 * g, dur: 3 * e, release: 0.5, send: 0.45, attack: 0.05 }); n(c.hold, M(A[3][1]), { t: t + 0.05, gain: 0.45 * g, dur: 5 * e, release: 0.6, send: 0.45, attack: 0.08, pan: 0.25 });
      n('celesta', M(B[1]) + 12, { t: t + 3 * e, gain: 0.6 * g, send: 0.5 }); E.play('ting', { t: t + 0.03, gain: 0.8 * g, bus: 'music', send: 0.6, pan: 0.2, tag: 'tune' });
      if (streak >= 4) { n('hum', M(A[1]) - 12, { t: t + 0.03, gain: 1, dur: 2 * e, release: 0.2 }); n('hum', M(B[1]) - 12, { t: t + 3 * e, gain: 0.9, dur: 2.4 * e, release: 0.3 }); }     // so pleased with ourselves we hum along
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
    lift() { const t = Math.max(E.now(), landT + 5 * col.e), p = cell(bar * 2)[0]; if (off) return; lead(M(p), t, 0.6); E.play('brush', { t, gain: 0.5 * col.brush, bus: 'music', pan: 0.3, tag: 'tune' }); pulseAt = t + 3 * col.e; pulseN = 0; },
    land(e, noise, arriving = false) {
      const t = E.now(), bad = !e.silent && (e.loud > 0.44 || (e.hits && e.hits.length > 0)); if (t - landT < 9) { pace += (Math.min(5, Math.max(1.6, t - landT)) - pace) * 0.4; col.e = tempo(COLOUR[id].e); } landT = t; pulseAt = 1e9; if (off) return; E.stopTag('pulse', 0.06);
      if (bad) { streak = 0; E.stopTag('tune', 0.08); sour(t, 0.75 + 0.4 * e.loud); landT = t + 0.3; return; }
      streak = e.silent ? streak + 1 : 0; const i = arriving ? 7 : bar; playBar(i, t, e.silent ? 'silent' : 'plain', e.silent ? 0.56 : 0.85, col, noise > 75 ? 2 : noise > 50 ? 1 : 0); bar = arriving ? (id === 'home' ? 5 : 0) : (bar + 1) % 8;
    },
    // Every frame while a foot is up: the held breath, and a tiny sneaking pulse until it starts to fall.
    airborne(s, on) {
      const t = E.now(), up = on && s.up && !off, A = cell(bar * 2 - 1 < 0 ? 13 : bar * 2 - 1), ch = [A[3][0], A[3][1], A[3][2]], fall = s.falling ? Math.max(0, 1 - (s.landIn || 0) / 0.9) : 0;
      const lv = up ? Math.min(1, 0.25 + s.airT * 0.32) * (1 + 0.9 * s.wobble + 0.8 * fall) : 0;
      air.forEach((L, i) => { const g = lv * [0.8, 0.7, 0.55][i]; if (g) L.rate(2 ** ((M(ch[i]) + (i === 2 && s.wobble > 0.4 ? 1 : 0) + 12 * (roots[i] > M(ch[i]) + 6) - roots[i]) / 12) * (1 + s.wobble * 0.01 * Math.sin(t * 9 + i)), 0.03); L.set(g, up ? 0.12 : 0.035); });
      if (!up || s.falling) return; const e = col.e * (s.mask > 0.5 ? 0.85 : 1);
      if (t > pulseAt - 0.05 && t < pulseAt + 1) {
        const at = Math.max(t, pulseAt), k = Math.max(0.24, 0.5 - pulseN * 0.03) * (s.mask > 0.5 ? 2 : 1), low = lowBass(A[2]);
        n('bass', pulseN % 2 ? low + 7 > 55 ? low - 5 : low + 7 : low, { t: at, gain: k, tag: 'pulse' }); if (pulseN % 2) n(col.soft, M(ch[pulseN % 3]), { t: at + e, gain: k * 0.6, tag: 'pulse', lp: 2200, pan: 0.3 });
        E.play('brush', { t: at + 1.5 * e, gain: k * 1.4 * col.brush, bus: 'music', tag: 'pulse', pan: 0.3 }); if (s.noise > 45) n('bassoon', low + (pulseN % 4 === 3 ? 13 : 12), { t: at, gain: 0.5 * k * s.noise / 45, dur: 0.12, tag: 'pulse' });
        if (s.mask > 0.5) { E.play('block', { t: at, gain: 1, bus: 'music', tag: 'pulse', pan: -0.3 }); E.play('block', { t: at + 1.5 * e, gain: 0.6, rate: 1.2, bus: 'music', tag: 'pulse', pan: -0.3 }); }
        pulseAt = at + 3 * e; pulseN++;
      }
    },
    arrive(d) {                                                 // new district, new key: a small bloom of light on top of the landing
      const t = E.now(), A = cell(14), up = [...A[3], A[1], A[3][1] + 12, A[1] + 12]; up.forEach((m, j) => n(j % 2 ? 'celesta' : col.soft, M(m), { t: t + 0.42 + j * 0.085, gain: 0.55 - j * 0.03, pan: -0.5 + j * 0.2, send: 0.6 })); n(col.hold, M(A[3][2]), { t: t + 0.4, gain: 0.7, dur: 1.4, release: 0.6, send: 0.5, attack: 0.1 });
    },
    doorstep() { off = false; const t = E.now(); E.stopTag('tune', 0.1); const A = cell(12); n('bass', lowBass(A[2]), { t, gain: 0.9 }); A[3].forEach((m, j) => n('harp', M(m), { t: t + 0.1 + j * 0.09, gain: 0.45, send: 0.5 })); lead(M(A[1]), t + 0.05, 0.9); n('clarinet', M(A[3][2]), { t: t + 0.3, gain: 0.6, dur: 1.5, release: 0.4, send: 0.4, attack: 0.15 }); lead(M(cell(13)[0]), t + 1.1, 0.7); lead(M(cell(13)[1]), t + 1.45, 0.8); lead(M(cell(14)[0]), t + 2.0, 0.6); },
    last() { streak = 9; playBar(7, E.now(), 'silent', 0.8, COLOUR.home, 0, 1.45); streak = 0; },
    stumble() { E.stopTag('tune', 0.04); E.stopTag('pulse', 0.04); bar = bar & 4; streak = 0; },
    kill(fade = 0.04) { E.stopTag('tune', fade); E.stopTag('pulse', fade); auto = null; pulseAt = 1e9; for (const L of air) L.set(0, fade); },
    silence(b) { off = b; }, reset() { bar = id === 'home' ? 5 : 0; streak = 0; landT = -9; pulseAt = 1e9; auto = null; },
    // The music box: plays the whole tune by itself, for the title and for the score.
    box(on, g = 0.8) {
      if (!on) { if (auto) { auto = null; E.stopTag('tune', 0.5); } return; } const t = E.now(); if (!auto) auto = { at: t + 0.3, i: 0 };
      while (t > auto.at - 0.35) { const c = COLOUR.box, i = auto.i % 8, slow = i === 7 ? 1.35 : i === 3 ? 1.12 : 1; lead(M(cell(i * 2)[0]), auto.at, 0.55 * g, c); playBar(i, auto.at + c.e, 'box', g, c, 0, slow); if (auto.i % 16 > 7) { n('clarinet', M(cell(i * 2)[3][1]), { t: auto.at + c.e, gain: 0.45 * g, dur: 2.6 * c.e, attack: 0.06, release: 0.3, send: 0.4 }); n('clarinet', M(cell(i * 2 + 1)[3][1]), { t: auto.at + 4 * c.e, gain: 0.4 * g, dur: 2.6 * c.e, attack: 0.06, release: 0.3, send: 0.4 }); } auto.at += 6 * c.e * slow + (i === 7 ? 1.6 : 0); auto.i++; }
    },
  };
}
