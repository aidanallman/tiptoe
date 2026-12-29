// Drives the sound module with the real rules (or single fake events) and can print the result to samples, faster than real time.
import { createAudio } from '../src/audio/audio.js';
import { buildMap } from '../src/map/map.js';
import { createSim } from '../src/core/sim.js';
import { careful, careless, noSteer } from '../tools/tests/players.mjs';
import { rng } from '../src/map/geom.js';

const map = buildMap(7), SR = 44100;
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
  tramBell: [{ type: 'tramBell', id: 0, x: -30, z: 60 }], catLook: [{ type: 'catLook', id: 0, ...at }], cat: [{ type: 'cat', id: 0, ...at }], 'dog growl': [{ type: 'dog', id: 0, level: 1, x: 30, z: 40 }], 'dog bark': [{ type: 'dog', id: 0, level: 2, x: 30, z: 40 }],
  wire: [{ type: 'wire', id: 0, ...at }], alarm: [{ type: 'alarm', ...at }], splash: [{ type: 'splash', ...at, loud: 0.5 }], squelch: [{ type: 'squelch', foot: 0, ...at }], poof: [{ type: 'poof', ...at }], creak: [{ type: 'creak', ...at, loud: 0.4 }],
  clock: [{ type: 'clock', n: 1, of: 9, x: -27, z: 80 }], sneezeStart: [{ type: 'sneezeStart' }], sneezeHeld: [{ type: 'sneezeHeld' }], sneeze: [{ type: 'sneeze', ...at }], slip: [{ type: 'slip', foot: 0, ...at }], checkpoint: [{ type: 'land', foot: 0, ...at, surface: 'square', loud: 0, silent: true, hits: [] }, { type: 'checkpoint', district: 1, ...at }],
  'caught, statue': [{ type: 'caught', pose: 'statue', ...at }], 'caught, lighthouse': [{ type: 'caught', pose: 'lighthouse', ...at }], 'caught, tree': [{ type: 'caught', pose: 'tree', ...at }], 'caught, mountain': [{ type: 'caught', pose: 'mountain', ...at }], home: [{ type: 'home', ...at }], mum: [{ type: 'mum', ...at }],
};
async function offline(seconds, frame, opts = {}) {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * SR), SR), audio = createAudio({ audioContext: ctx }); await audio.unlock(); if (opts.cinema) audio.setCinema(opts.cinema);
  let i = 0; const tick = () => { try { frame(audio, i++, ctx.currentTime); } catch (e) { if (!opts.err) { opts.err = 1; console.error('frame ' + i + ': ' + e.stack); } } const n = i / 60; if (n < seconds - 0.02) ctx.suspend(n).then(() => { tick(); ctx.resume(); }); };
  tick(); const b = await ctx.startRendering(); audio.dispose(); const n = b.length, out = new Int16Array(n * 2), L = b.getChannelData(0), R = b.getChannelData(1); let over = 0;
  for (let k = 0; k < n; k++) { if (Math.abs(L[k]) > 1 || Math.abs(R[k]) > 1) over++; out[k * 2] = Math.max(-1, Math.min(1, L[k])) * 32767; out[k * 2 + 1] = Math.max(-1, Math.min(1, R[k])) * 32767; }
  return { pcm: new Uint8Array(out.buffer), over };
}
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
export async function printEvents(gap = 5, names = Object.keys(EVENTS), solo = false) {
  const s = fakeState(), marks = []; let last = -1;
  const r = await offline(names.length * gap, (a, i, t) => { const k = Math.floor(t / gap), nm = names[k], ev = k !== last ? (last = k, marks.push({ name: nm, t }), EVENTS[nm].map(e => ({ ...e }))) : []; s.t = t; if (solo) { a.engine.level('amb', 0, 0.01); } s.phase = /caught/.test(nm) && t - k * gap < 2.5 ? 'caught' : /home|mum/.test(nm) ? 'home' : 'play'; s.phaseT = t - k * gap + (nm === 'mum' ? 5 : 0); s.district = nm === 'checkpoint' ? 1 : 0; camera.follow(30); a.update(1 / 60, s, ev, camera); });
  return { wav: b64(r.pcm), over: r.over, marks };
}
export async function printRun(brain = 'normal', seconds = 60, district = null, opts = {}) {
  const sim = createSim(map), B = brains[brain](), marks = []; let q = 0; const stem = opts.stem; sim.start(); if (district !== null) sim.teleport(district);
  const r = await offline(seconds, (a, i, t) => { for (let k = 0; k < 2; k++) { if (q++ % 4 === 0) B(sim); sim.tick(); } const ev = sim.drain(); for (const e of ev) marks.push({ t: +t.toFixed(3), type: e.type, loud: e.loud, silent: e.silent, noise: +sim.state.noise.toFixed(1), d: sim.state.district }); camera.follow(sim.state.feet[0].z / 2 + sim.state.feet[1].z / 2); if (stem) for (const b of ['music', 'sfx', 'voice', 'amb']) if (b !== stem) a.engine.level(b, 0, 0.001); a.update(1 / 60, sim.state, ev, camera); }, opts);
  return { wav: b64(r.pcm), over: r.over, marks };
}
export async function printBox(seconds = 60, district = 0) {        // the whole tune on the music box, nothing else
  const s = fakeState({ district }), r = await offline(seconds, (a, i, t) => { for (const b of ['sfx', 'voice', 'amb']) a.engine.level(b, 0, 0.001); s.t = t; a.update(1 / 60, s, [], camera); }, { cinema: 'score' }); return { wav: b64(r.pcm), over: r.over, marks: [{ t: 0, type: 'box' }] };
}
export { map, createSim };
