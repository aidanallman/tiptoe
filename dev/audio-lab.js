// Drives the sound module with the real rules (or single fake events) and can print the result to samples, faster than real time.
import { createAudio } from '../src/audio/audio.js';
import { buildMap } from '../src/map/map.js';
import { createSim } from '../src/core/sim.js';
import { careful, careless, noSteer } from '../tools/tests/players.mjs';
import { rng } from '../src/map/geom.js';

const SR = 44100, towns = {}, town = n => (towns[n] ||= buildMap(7, { night: n })), map = town(1);
export const camera = { matrixWorldInverse: { elements: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, -60, -150, 1] }, projectionMatrix: { elements: [1.4] }, follow(z) { this.matrixWorldInverse.elements[14] = -(z + 150); } };
export const brains = { tiptoe: () => careful({ feather: true }), normal: () => careful({}), stomp: () => careless(rng(4)), simple: () => noSteer(1) };
export function fakeState(over = {}) {
  const f = x => ({ x, y: 0, z: 30, yaw: 0, vx: 0, vy: 0, vz: 0, planted: true, surface: 'square', wet: 0 });
  return { t: 0, phase: 'play', phaseT: 0, district: 0, feet: [f(12), f(-12)], active: 0, held: false, up: false, drop: { x: 12, z: 60, yaw: 0 }, clear: 1, hits: [], wobble: 0, noise: 0, woken: 0, asleep: 900, people: 900, steps: 3, silent: 0, mask: 0, sneeze: 0, trams: [], cats: [], dogs: [], progress: 0, airT: 0, landIn: 0, falling: false, pinch: false, ...over };
}
const at = { x: 6, z: 50 };
export const EVENTS = {
  'nothing, just the city': [], 'landing, silent': [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0, silent: true, hits: [] }], 'landing, normal': [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0.3, silent: false, hits: [] }],
  'landing, loud': [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0.75, silent: false, hits: [] }], 'landing on grass': [{ type: 'land', foot: 1, ...at, surface: 'park', loud: 0.2, silent: false, hits: [] }], lift: [{ type: 'lift', foot: 0, ...at }],
  'squash a house': [{ type: 'squash', id: 1, ...at, force: 1 }], 'wake, small': [{ type: 'wake', ...at, radius: 20, power: 0.2 }], 'wake, big': [{ type: 'wake', ...at, radius: 70, power: 0.8 }], settle: [{ type: 'settle' }],
  tramBell: [{ type: 'tramBell', id: 0, x: -30, z: 60 }], catLook: [{ type: 'catLook', id: 0, ...at }], cat: [{ type: 'cat', id: 0, ...at }], 'dog growl': [{ type: 'dog', id: 0, level: 1, x: 30, z: 40 }], 'dog underfoot': [{ type: 'dog', id: 0, level: 2, trodden: true, ...at }], 'dog bark': [{ type: 'dog', id: 0, level: 2, x: 30, z: 40 }],
  wire: [{ type: 'wire', id: 0, ...at }], alarm: [{ type: 'alarm', ...at }], splash: [{ type: 'splash', ...at, loud: 0.5 }], squelch: [{ type: 'squelch', foot: 0, ...at }], poof: [{ type: 'poof', ...at }], creak: [{ type: 'creak', ...at, loud: 0.4 }],
  clock: [{ type: 'clock', n: 1, of: 9, x: -27, z: 80 }], sneezeStart: [{ type: 'sneezeStart' }], sneezeHeld: [{ type: 'sneezeHeld' }], 'nose held': [], strain: [], 'print goes white': [], sneeze: [{ type: 'sneeze', ...at }], slip: [{ type: 'slip', foot: 0, ...at }], checkpoint: [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0, silent: true, hits: [] }, { type: 'checkpoint', district: 1, ...at }],
  'caught, statue': [{ type: 'caught', pose: 'statue', ...at }], 'caught, lighthouse': [{ type: 'caught', pose: 'lighthouse', ...at }], 'caught, tree': [{ type: 'caught', pose: 'tree', ...at }], 'caught, mountain': [{ type: 'caught', pose: 'mountain', ...at }], home: [{ type: 'home', ...at }], 
  twitch: [{ type: 'twitch', foot: 0, ...at }], totter: [{ type: 'totter', foot: 0, ...at }], ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map(n => ['streak of ' + n, [{ type: 'land', foot: n & 1, ...at, surface: 'square', loud: 0.3, silent: false, unheard: true, woke: 0, streak: n, hits: [] }]])),
};
export const WEATHER = {
  'snow, nothing': ['snow', []], 'snow, soft landing': ['snow', [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0.05, silent: true, unheard: true, streak: 1, hits: [] }]], 'snow, heavy landing': ['snow', [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0.7, silent: false, unheard: false, streak: 0, hits: [] }]], slide: ['snow', [{ type: 'slide', foot: 0, ...at }]], flump: ['snow', [{ type: 'flump', ids: [1, 2, 3], ...at }]],
  'storm, nothing': ['storm', []], 'storm, landing': ['storm', [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0.3, silent: false, unheard: true, streak: 1, hits: [] }]], gustSoon: ['storm', [{ type: 'gustSoon', in: 1.6, dir: 1, dur: 2 }]], flash: ['storm', [{ type: 'flash', in: 1.9, dur: 3.2 }]], thunder: ['storm', [{ type: 'thunder', dur: 3.2 }]], 'puddle': ['storm', [{ type: 'splash', ...at, loud: 0.1, puddle: true }]],
};
const CALM = { kind: 'clear', wind: 0, gustIn: 0, gustDir: 0, gust: 0, flash: 0, rollIn: 0, rumble: 0 };
async function offline(seconds, frame, opts = {}) {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * SR), SR), audio = createAudio({ audioContext: ctx, film: opts.film }); await audio.unlock(); if (opts.weather) await audio.engine.more('c'); if (opts.cinema) audio.setCinema(opts.cinema);
  let i = 0; const tick = () => { try { frame(audio, i++, ctx.currentTime); } catch (e) { if (!opts.err) { opts.err = 1; console.error('frame ' + i + ': ' + e.stack); } } const n = i / 60; if (n < seconds - 0.02) ctx.suspend(n).then(() => { tick(); ctx.resume(); }); };
  tick(); const b = await ctx.startRendering(); audio.dispose(); const n = b.length, out = new Int16Array(n * 2), L = b.getChannelData(0), R = b.getChannelData(1); let over = 0;
  for (let k = 0; k < n; k++) { if (Math.abs(L[k]) > 1 || Math.abs(R[k]) > 1) over++; out[k * 2] = Math.max(-1, Math.min(1, L[k])) * 32767; out[k * 2 + 1] = Math.max(-1, Math.min(1, R[k])) * 32767; }
  return { pcm: new Uint8Array(out.buffer), over };
}
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
export async function printEvents(gap = 5, names = Object.keys(EVENTS), solo = false) {
  const s = fakeState(), marks = [], sky = names.every(n => WEATHER[n]); let last = -1;
  const r = await offline(names.length * gap, (a, i, t) => { const k = Math.floor(t / gap), nm = names[k], list = sky ? WEATHER[nm][1] : EVENTS[nm], ev = k !== last ? (last = k, marks.push({ name: nm, t }), list.map(e => ({ ...e }))) : [], q = t - k * gap; s.weather = sky ? { ...CALM, kind: WEATHER[nm][0], gustDir: 1, gustIn: nm === 'gustSoon' ? Math.max(0, 1.6 - q) : 0, gust: nm === 'gustSoon' && q > 1.6 && q < 3.6 ? Math.sin((q - 1.6) / 2 * Math.PI) ** 2 : 0, rumble: nm === 'thunder' ? Math.min(1, q / 0.35, Math.max(0, 1 - (q - 3.2) / 0.6)) : 0 } : CALM; s.up = nm === 'totter'; s.airT = s.up ? 4 + q : 0; s.wobble = s.up ? Math.min(1, 0.3 + q * 0.15) : 0; s.sneeze = nm === 'nose held' ? 0.6 - q * 0.1 : 0; s.pinch = nm === 'nose held' && q > 0.5; if (nm === 'nose held' && s.sneeze < 0.05) s.sneeze = 0; s.strain = nm === 'strain' ? Math.min(1, q) : 0; if (nm === 'strain' || nm === 'print goes white') { s.up = q < 4; s.airT = 1 + q; } s.quiet = nm === 'print goes white' ? q > 1.5 : undefined; s.heard = s.quiet === false ? 14 : 0; s.t = t; if (solo) { a.engine.level('amb', 0, 0.01); } s.phase = /caught/.test(nm) && t - k * gap < 2.5 ? 'caught' : /home/.test(nm) ? 'home' : 'play'; s.phaseT = t - k * gap; s.district = nm === 'checkpoint' ? 1 : 0; camera.follow(30); a.update(1 / 60, s, ev, camera); }, { weather: sky });
  return { wav: b64(r.pcm), over: r.over, marks };
}
export async function printRun(brain = 'normal', seconds = 60, district = null, opts = {}) {
  const sim = createSim(town(opts.night || 1)), B = brains[brain](), marks = []; let q = 0; const stem = opts.stem; sim.start(); if (district !== null) sim.teleport(district);
  const r = await offline(seconds, (a, i, t) => { for (let k = 0; k < 2; k++) { if (q++ % 4 === 0) B(sim); sim.tick(); } const ev = sim.drain(); for (const e of ev) marks.push({ t: +t.toFixed(3), type: e.type, loud: e.loud, silent: e.silent, noise: +sim.state.noise.toFixed(1), d: sim.state.district }); camera.follow(sim.state.feet[0].z / 2 + sim.state.feet[1].z / 2); if (stem) for (const b of ['music', 'sfx', 'voice', 'amb']) if (b !== stem) a.engine.level(b, 0, 0.001); a.update(1 / 60, sim.state, ev, camera); }, { ...opts, weather: (opts.night || 1) > 1 });
  return { wav: b64(r.pcm), over: r.over, marks };
}
export async function printBox(seconds = 60, district = 0) {        // the whole tune on the music box, nothing else
  const s = fakeState({ district }), r = await offline(seconds, (a, i, t) => { for (const b of ['sfx', 'voice', 'amb']) a.engine.level(b, 0, 0.001); s.t = t; a.update(1 / 60, s, [], camera); }, { cinema: 'score' }); return { wav: b64(r.pcm), over: r.over, marks: [{ t: 0, type: 'box' }] };
}
// The opening film as it sounds, or (tap) what a stranger hears after the first press on the title.
export async function printOpening(seconds = 14, tap = false) {
  const T = { dim: 0, down: .05, hover: 1.65, land: 2.0, pot: 2.2, toe: 2.45, rise: 3.05, face: 4.35, title: 4.35, end: 6.3 }, c = { mode: 'opening', T, t: tap ? 6.3 : 0 }, s = fakeState({ phase: 'title' }), marks = [{ name: tap ? 'tap' : 'film', t: 0 }]; let set = false;
  const r = await offline(seconds, (a, i, t) => { if (!tap) { c.t += (c.t < T.end ? 0.93 : 1) / 60; for (const k of ['land', 'rise', 'title']) if (c.t >= T[k] && !marks.some(m => m.name === k)) marks.push({ name: k, t }); if (c.t < T.title) a.setCinema('opening'); else if (!set) { set = true; a.setCinema(null); } } s.t = t; s.phaseT = t; const ev = !tap && c.t >= T.land && !marks.landed ? (marks.landed = 1, [{ type: 'land', foot: 0, x: 12, z: 30, surface: 'square', loud: 0, silent: true, hits: [] }]) : []; camera.follow(30); a.update(1 / 60, s, ev, camera); }, { film: () => c });
  return { wav: b64(r.pcm), over: r.over, marks };
}
// The whole statue: his pose, the street, the hush, Mum on the phone, and back to work. The clock and a cat try to interrupt.
export async function printStatue(pose = 'statue', district = 0, seconds = 12) {
  const s = fakeState({ district, noise: 100, stats: { caught: 1 } }), marks = []; let h = -1;
  const r = await offline(seconds, (a, i, t) => { s.t = t; const ev = []; if (h < 0 && t >= 2) { h = 0; s.phase = 'caught'; ev.push({ type: 'wake', ...at, radius: 900, power: 1, people: 0 }, { type: 'caught', pose, ...at }); marks.push({ name: 'caught', t }); } if (h >= 0) { const was = h; h += (t < 2.6 ? 0.4 : 1) / 60; s.phaseT = h; for (const [n, v] of [['hush', 3.0 - 0.4], ['Mum', 3], ['after Mum', 4]]) if (was <= v && h > v) marks.push({ name: n, t }); if (was <= 4.5 && h > 4.5) ev.push({ type: 'clock', n: 2, of: 9, ...at }, { type: 'catLook', id: 0, ...at }, { type: 'tramBell', id: 0, ...at }); if (h >= 5.8 && s.phase === 'caught') { s.phase = 'play'; s.noise = 12; marks.push({ name: 'play again', t }); } } camera.follow(30); a.update(1 / 60, s, ev, camera); });
  return { wav: b64(r.pcm), over: r.over, marks };
}
// Coming home to each of the five Mums. woken picks which. skip = when a tap jumps to the letter. mark = seconds since the last step.
export async function printHome(woken = 0, skip = 0, seconds = 24) {
  const s = fakeState({ phase: 'home', district: 4, woken, streak: woken ? 2 : 8 }), marks = [], cues = [[0, 'home'], [2.4, 'land'], [5, 'mum'], [5.6, 'settle']]; let n = 0, h = 0;
  const r = await offline(seconds, (a, i, t) => { h += 1 / 60; if (skip && t >= skip) { h = Math.max(h, 12.1); skip = 0; marks.push({ name: 'tap', t }); } s.t = t + 1; s.phaseT = h; const ev = []; while (n < cues.length && h >= cues[n][0]) { const k = cues[n++][1]; if (k === 'settle' && woken) continue; ev.push(k === 'land' ? { type: 'land', foot: 0, ...at, surface: 'step', loud: 0, silent: true, hits: [] } : { type: k, ...at }); marks.push({ name: k + ' ' + woken, t }); }
    for (const [c, v] of [['him', 7.75], ['her', 9.4], ['letter', 12.1]]) if (h >= v && h - 1 / 60 < v) marks.push({ name: c, t }); camera.follow(30); a.update(1 / 60, s, ev, camera); });
  return { wav: b64(r.pcm), over: r.over, marks };
}
export { map, town, createSim };
