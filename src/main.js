// Boots the night: rules, camera, input, then whichever views are ready. Missing or broken views fall back to grey boxes.
import * as THREE from 'three';
import { buildMap } from './map/map.js';
import { createSim } from './core/sim.js';
import { createRig } from './camera.js';
import { createInput } from './input.js';
import * as grey from './greybox.js';

performance.mark('code'); const q = new URLSearchParams(location.search), num = (k) => (q.has(k) ? +q.get(k) : null), harness = q.get('harness') === '1', onlyGrey = q.get('grey') === '1';
const canvas = document.getElementById('game'), coarse = matchMedia('(pointer: coarse)').matches;
const saved = (() => { try { return localStorage.getItem('tiptoe.tier'); } catch { return null; } })();
let quality = ['low', 'mid', 'high'].includes(q.get('q')) ? q.get('q') : ['low', 'mid'].includes(saved) ? saved : coarse ? 'low' : (navigator.hardwareConcurrency || 8) < 6 ? 'mid' : 'high';
const night = Math.max(1, Math.min(999, num('night') | 0 || 1)), map = buildMap(num('seed') ?? 7, { night }), sim = createSim(map), state = sim.state;
// Another night is another town: the page opens again and every view builds what it finds.
sim.nextNight = (n = night + 1) => { const u = new URL(location.href); u.searchParams.set('night', n); u.searchParams.delete('district'); location.href = u.href; };
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: harness });
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = quality !== 'low'; renderer.info.autoReset = false;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 1, 1, 1600), rig = createRig(camera, map);
const views = {}, broken = {};
let post = null, scale = 1, wantScale = 1, paused = false, last = performance.now(), pr = 1, slowT = 0, fps = 60, wantPr = 1, struggling = 0; const times = [];

// ---- views
const makers = {
  world: ['./render/world.js', 'createWorld', () => grey.greyWorld({ scene, map })],
  giant: ['./render/giant.js', 'createGiant', () => grey.greyGiant({ scene })],
  audio: ['./audio/audio.js', 'createAudio', () => ({ update() {} })],
  hud: ['./ui/hud.js', 'createHud', () => grey.greyHud()],
};
async function load(name) {
  const [url, fn, fallback] = makers[name], ctx = { THREE, renderer, scene, camera, map, sim, state, rig, quality, root: document.body };
  let v = null;
  if (!onlyGrey || name === 'audio') try { v = await (await import(url))[fn](ctx); if (typeof v?.update !== 'function') throw new Error(fn + ' has no update'); } catch (e) { broken[name] = e.message; if (!/fetch|import|404/i.test(e.message)) console.warn('[tiptoe] ' + name + ' fell back: ' + (e.stack || e.message)); v = null; }
  if (v) views[name] = v; else { views[name] = fallback(); views[name].grey = true; }
}
function run(name, dt, events) {
  const v = views[name]; if (!v) return;
  try { v.update(dt, state, events, camera); } catch (e) {
    broken[name] = e.message; console.warn('[tiptoe] ' + name + ' broke, using grey boxes: ' + (e.stack || e.message)); if (v.grey) { delete views[name]; return; }
    try { v.dispose?.(); } catch {} views[name] = makers[name][2](); views[name].grey = true;
  }
}

// ---- size and quality
function size() {
  const w = innerWidth, h = innerHeight, cap = quality === 'high' ? 1.5 : quality === 'mid' ? 1.25 : 1.6; const p = Math.min(devicePixelRatio || 1, cap) * pr;
  renderer.setPixelRatio(p); renderer.setSize(w, h, false); rig.setAspect(w / h); post?.setSize?.(w, h, p);
}
function setQuality(v) { quality = v; for (const o of [...Object.values(views), post]) o?.setQuality?.(v); size(); }
addEventListener('resize', size);

// ---- input
let unlocked = false;
const input = createInput(canvas, camera, sim, { aim: rig.aimCamera, onPress() {
  if (!unlocked) { unlocked = true; const a = views.audio; try { (a?.unlock || a?.start || a?.resume)?.call(a); } catch {} }
  if (state.phase === 'title') { if (state.phaseT > 0.4) sim.start(); return false; }
  if (state.phase === 'home') { if (state.phaseT > 8) { sim.toTitle(); rig.snap(); } return false; }
  if (state.phase === 'caught') { sim.skipCaught(); return false; }
  return true;
} });
addEventListener('visibilitychange', () => { if (document.hidden) input.release(); last = performance.now(); });
addEventListener('keydown', e => { if (e.code === 'KeyR' && !e.metaKey && !e.ctrlKey && state.phase === 'play') { sim.teleport(state.district); } });

// ---- one frame
function frame(dt) {
  slowT = Math.max(0, slowT - dt);
  // A breath of slow motion when the foot is about to come down on something, so there is time to catch it.
  const danger = state.phase === 'play' && state.falling && !state.slipping && state.hits.length && state.landIn < 0.34;
  const target = slowT > 0 ? 0.35 : danger ? 0.55 : wantScale; scale += (target - scale) * (1 - Math.exp(-14 * dt));
  input.update(dt); sim.advance(dt, scale);
  const events = sim.drain(); for (const e of events) if (e.type === 'caught') slowT = 0.55;
  const vdt = state.hitStop > 0 ? dt * 0.08 : dt * scale;
  rig.update(vdt, state, events);
  run('world', vdt, events); run('giant', vdt, events); run('audio', dt, events); run('hud', dt, events);
  if (!harness) reseam(events);
  hooks.onFrame?.(vdt, state, events);
}
function draw(dt) {
  renderer.info.reset();
  if (post) try { post.render(dt, state); return; } catch (e) { broken.post = e.message; console.warn('[tiptoe] post broke: ' + (e.stack || e.message)); post = null; renderer.setRenderTarget(null); }
  renderer.render(scene, camera);
}
// Keep it smooth by trading pixels for frames. Judged on the middle frame of the last second and a half, so one hiccup changes nothing.
// The size only changes the moment a foot lifts, when the whole picture is moving and nobody can see the seam.
function pace(ms) {
  fps += (1000 / ms - fps) * 0.05; times.push(ms); if (times.length < 90) return;
  const mid = times.sort((a, b) => a - b)[45]; times.length = 0;
  if (mid > 20.5) wantPr = Math.max(0.55, pr * Math.max(0.75, Math.sqrt(16 / mid))); else if (mid < 17.4 && pr < 1) wantPr = Math.min(1, pr * 1.06);
  struggling = mid > 27 && pr <= 0.56 ? struggling + 1 : 0;
  if (struggling === 6 && !q.has('q')) try { localStorage.setItem('tiptoe.tier', quality === 'high' ? 'mid' : 'low'); } catch {}   // start lighter next time
}
function reseam(events) { if (Math.abs(wantPr - pr) < 0.03 || !(state.phase === 'title' || events.some(e => e.type === 'lift' || e.type === 'caught'))) return; pr = wantPr; times.length = 0; size(); }
function loop(now) {
  requestAnimationFrame(loop); if (document.hidden) { last = now; return; }
  const ms = Math.max(0, now - last); last = now;                                   // a frame can be stamped earlier than the clock says
  if (paused || harness) return; const dt = Math.min(ms / 1000, 0.1); if (ms > 1 && ms < 200) pace(ms); frame(dt); draw(dt);
}

const hooks = window.__tiptoe = {
  state, map, sim, rig, views, broken, scene, camera, renderer, THREE, ready: false, onFrame: null,
  setQuality, setOverride: rig.setOverride, clearOverride: rig.clearOverride,
  teleport(d) { sim.teleport(d); rig.snap(); }, start: () => sim.start(), restart() { sim.restart(); rig.snap(); }, title() { sim.toTitle(); rig.snap(); },
  pause(v = !paused) { paused = v; }, setTimeScale(v) { wantScale = v; },
  step(seconds = 1 / 60, render = true) { let n = Math.max(1, Math.round(seconds * 60)); while (n--) frame(1 / 60); if (render) draw(1 / 60); },
  info: () => ({ fps: +fps.toFixed(1), quality, pixelRatio: +renderer.getPixelRatio().toFixed(2), calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, grey: Object.keys(views).filter(k => views[k].grey), broken }),
};

size();
await Promise.all(Object.keys(makers).map(load));
if (!onlyGrey) try { const m = await import('./render/post.js'); post = m.createPost({ THREE, renderer, scene, camera, quality, map }); hooks.post = post; size(); } catch (e) { broken.post = e.message; if (!/fetch|import|404/i.test(e.message)) console.warn('[tiptoe] post skipped: ' + (e.stack || e.message)); post = null; }
if (num('district') !== null) hooks.teleport(num('district'));
// No giant, no night: wait for him here, and if he never comes, say so and try again on a tap.
while (views.giant.ready) try { await views.giant.ready; break; } catch (e) { broken.giant = e.message; await new Promise(again => window.__city ? window.__city.fail(again) : again()); views.giant.ready = views.giant.setQuality(quality); }
delete broken.giant;
frame(1 / 60); performance.mark('built');
// Every shader gets ready side by side before the curtain, then the first real picture, then the rest of town goes up quietly behind it.
try { views.world.adopt?.(); await Promise.race([post?.warm?.(scene, camera, 8, !harness && num('district') === null), new Promise(r => setTimeout(r, 12000))]); if (harness || num('district') !== null) await views.world.stream?.(12); } catch (e) { console.warn('[tiptoe] warm-up skipped: ' + e.message); }
performance.mark('warm'); draw(1 / 60); performance.mark('first-frame'); hooks.ready = true; last = performance.now(); requestAnimationFrame(loop); Promise.all([views.world.stream?.(), post?.rest]).then(() => post?.warm?.(scene, camera, 4)).catch(() => {});
