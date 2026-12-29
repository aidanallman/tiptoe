// What the game costs in memory over a long sitting. Its own Chrome, real input, stepped time, a few real frames.
// node tools/bots/memory.mjs <frozen|current> <phone|desktop>     load, night, restart, 3 catches, night, restart, restart
// node tools/bots/memory.mjs shots <phone|desktop>                what 200 arcade-style pictures add on their own
// Results: .tmp/mem/<name>-<device>.json
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { lock, unlock } from '../browser-lock.mjs';
import { goodPlace, aHouse } from './lib.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(ROOT, '.tmp', 'mem');
const [mode, device = 'phone'] = process.argv.slice(2), phone = device === 'phone';
if (!['frozen', 'current', 'shots'].includes(mode)) { console.log('memory.mjs <frozen|current|shots> <phone|desktop>'); process.exit(1); }
const URL_ = (mode === 'current' ? 'http://127.0.0.1:5220/' : 'http://127.0.0.1:5229/') + '?harness=1';

// Runs before the game: adds up what WebGL is asked to allocate, and remembers who asked.
function glLedger() {
  Error.stackTraceLimit = 40;
  const BPP = { 0x8058: 4, 0x8C43: 4, 0x881A: 8, 0x8814: 16, 0x8C3A: 4, 0x8059: 4, 0x822F: 4, 0x822D: 2, 0x822E: 4, 0x8230: 8, 0x822B: 2, 0x8229: 1, 0x8051: 4, 0x8C41: 4, 0x805B: 8, 0x81A5: 2, 0x81A6: 4, 0x8CAC: 4, 0x88F0: 4, 0x8CAD: 8, 0x8D48: 1, 0x1908: 4, 0x1907: 4, 0x1902: 4, 0x84F9: 4, 0x1909: 1, 0x1906: 1, 0x190A: 2, 0x8D62: 2, 0x8056: 2, 0x8057: 2 };
  const L = window.__gl = { tex: new Map(), rb: new Map(), buf: new Map(), contexts: [] };
  const who = () => (new Error().stack || '').split('\n').filter(l => /\/(src|code)\//.test(l)).slice(0, 2).map(l => l.replace(/^.*?(\/(src|code)\/)/, '$1').replace(/\?[^:]*/, '').replace(/\)$/, '')).join(' < ') || 'three itself';
  const unit = gl => (gl.__u ||= { active: 0, tex: {}, rb: null, buf: {} });
  const P = WebGL2RenderingContext.prototype, wrap = (n, f) => { const o = P[n]; P[n] = function (...a) { const r = o.apply(this, a); try { f.call(this, ...a); } catch {} return r; }; };
  const getContext = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = getContext.call(this, t, ...a); if (c && t === 'webgl2' && !L.contexts.includes(c)) L.contexts.push(c); return c; };
  const bound = (gl, target) => { const u = unit(gl), cube = target >= 0x8515 && target <= 0x851A; return u.tex[u.active + ':' + (cube ? 0x8513 : target)]; };
  const entry = (map, obj, kind) => { let e = map.get(obj); if (!e) map.set(obj, e = { parts: {}, who: who(), kind, w: 0, h: 0, d: 1, mips: false, fmt: 0 }); return e; };
  const put = (gl, target, level, fmt, w, h, d, bytes) => { const t = bound(gl, target); if (!t) return; const e = entry(L.tex, t, 'texture'); e.parts[target + ':' + level] = bytes ?? w * h * d * (BPP[fmt] || 4); if (!level) Object.assign(e, { w, h, d, fmt }); };
  wrap('activeTexture', function (i) { unit(this).active = i; });
  wrap('bindTexture', function (target, t) { const u = unit(this); u.tex[u.active + ':' + target] = t; });
  wrap('texImage2D', function (...a) { const [target, level, fmt] = a; if (a.length >= 8) put(this, target, level, fmt, a[3], a[4], 1); else { const s = a[5]; put(this, target, level, fmt, s.videoWidth || s.naturalWidth || s.width, s.videoHeight || s.naturalHeight || s.height, 1); } });
  wrap('texImage3D', function (target, level, fmt, w, h, d) { put(this, target, level, fmt, w, h, d); });
  wrap('compressedTexImage2D', function (target, level, fmt, w, h, b, data) { put(this, target, level, fmt, w, h, 1, data.byteLength); });
  const storage = function (target, levels, fmt, w, h, d = 1) { const t = bound(this, target); if (!t) return; const e = entry(L.tex, t, 'texture'); let sum = 0, x = w, y = h; for (let i = 0; i < levels; i++) { sum += x * y * d * (BPP[fmt] || 4); x = Math.max(1, x >> 1); y = Math.max(1, y >> 1); } e.parts = { all: sum * (target === 0x8513 ? 6 : 1) }; Object.assign(e, { w, h, d, fmt }); };
  wrap('texStorage2D', function (t, l, f, w, h) { storage.call(this, t, l, f, w, h); }); wrap('texStorage3D', storage);
  wrap('generateMipmap', function (target) { const t = bound(this, target), e = t && L.tex.get(t); if (e) e.mips = true; });
  wrap('deleteTexture', function (t) { L.tex.delete(t); });
  wrap('bindRenderbuffer', function (_, r) { unit(this).rb = r; });
  const rbs = (gl, samples, fmt, w, h) => { const r = unit(gl).rb; if (!r) return; const e = entry(L.rb, r, 'renderbuffer'); e.parts = { all: w * h * (BPP[fmt] || 4) * Math.max(1, samples) }; Object.assign(e, { w, h, fmt, samples }); };
  wrap('renderbufferStorage', function (_, f, w, h) { rbs(this, 1, f, w, h); }); wrap('renderbufferStorageMultisample', function (_, s, f, w, h) { rbs(this, s, f, w, h); });
  wrap('deleteRenderbuffer', function (r) { L.rb.delete(r); });
  wrap('bindBuffer', function (t, b) { unit(this).buf[t] = b; });
  wrap('bufferData', function (t, d) { const b = unit(this).buf[t]; if (b) entry(L.buf, b, 'buffer').parts = { all: typeof d === 'number' ? d : d?.byteLength || 0 }; });
  wrap('deleteBuffer', function (b) { L.buf.delete(b); });
  L.sum = () => {
    const size = e => Object.values(e.parts).reduce((a, b) => a + b, 0) * (e.mips ? 4 / 3 : 1), all = m => [...m.values()].reduce((a, e) => a + size(e), 0);
    let screen = 0, note = '';
    for (const gl of L.contexts) if (gl.canvas.isConnected) { const a = gl.getContextAttributes(), px = gl.drawingBufferWidth * gl.drawingBufferHeight, s = a.antialias ? gl.getParameter(gl.SAMPLES) || 4 : 0; screen += px * 4 * 2 + (s ? px * s * 8 : a.depth ? px * 4 : 0); note = `${gl.drawingBufferWidth}x${gl.drawingBufferHeight}${s ? ' msaa ' + s : ''}`; }
    const top = [...L.tex.values(), ...L.rb.values()].map(e => ({ mb: size(e) / 1048576, what: `${e.kind} ${e.w}x${e.h}${e.d > 1 ? 'x' + e.d : ''} fmt 0x${e.fmt.toString(16)}${e.mips ? ' mips' : ''}${e.samples > 1 ? ' x' + e.samples : ''}`, who: e.who })).sort((a, b) => b.mb - a.mb).slice(0, 8);
    return { textures: all(L.tex) / 1048576, renderbuffers: all(L.rb) / 1048576, buffers: all(L.buf) / 1048576, screen: screen / 1048576, screenNote: note, top };
  };
}

await lock();
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 720 }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message)); page.on('crash', () => errors.push('PAGE CRASHED'));
await page.addInitScript(glLedger);
const cdp = await context.newCDPSession(page), bcdp = await browser.newBrowserCDPSession(), nodes = new Set();
let made = 0;
cdp.on('WebAudio.audioNodeCreated', e => { made++; nodes.add(e.node.nodeId); }); cdp.on('WebAudio.audioNodeWillBeDestroyed', e => nodes.delete(e.nodeId));
await cdp.send('WebAudio.enable'); await cdp.send('Performance.enable'); await cdp.send('HeapProfiler.enable');
await page.goto(URL_, { timeout: 90000 }); await page.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 90000 });

// Judges share this machine: every 20 s let go of the browser lock long enough for a waiting command to get in.
let held = Date.now();
async function breathe() { if (Date.now() - held < 20000) return; unlock(); await new Promise(r => setTimeout(r, 1500)); await lock({ quiet: true }); held = Date.now(); }

// ---- measuring
const MB = 1048576, rows = [];
const footprint = pid => { try { const m = execFileSync('footprint', [String(pid)], { stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000 }).toString().match(/Footprint:\s*([\d.]+)\s*(KB|MB|GB)/); return m ? +m[1] * { KB: 1 / 1024, MB: 1, GB: 1024 }[m[2]] : null; } catch { return null; } };
async function processes() {
  const list = (await bcdp.send('SystemInfo.getProcessInfo')).processInfo, out = [];
  for (const p of list) if (/renderer|gpu/i.test(p.type)) { let rss = 0; try { rss = +execFileSync('ps', ['-o', 'rss=', '-p', String(p.id)]).toString() / 1024; } catch {} out.push({ type: p.type.toLowerCase(), pid: p.id, rss, footprint: footprint(p.id) }); }
  return out;
}
async function measure(label) {
  await page.waitForTimeout(2500);                                                  // let scheduled sounds end
  await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage');
  const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])), heap = await cdp.send('Runtime.getHeapUsage');
  const game = await page.evaluate(() => { const T = window.__tiptoe, i = T.renderer.info; let objects = 0; T.scene.traverse(() => objects++); return { geometries: i.memory.geometries, textures: i.memory.textures, programs: i.programs?.length, objects, elements: document.getElementsByTagName('*').length, phase: T.state.phase, district: T.state.district, steps: T.state.steps, caught: T.state.caughts, gl: window.__gl.sum() }; });
  const procs = await processes(), pick = (re, k) => Math.round(Math.max(0, ...procs.filter(p => re.test(p.type)).map(p => p[k] || 0)));
  const row = { label, heap: +(m.JSHeapUsedSize / MB).toFixed(1), arrays: +((heap.backingStorageSize || 0) / MB).toFixed(1), domNodes: m.Nodes, listeners: m.JSEventListeners, audioLive: nodes.size, audioMade: made,
    rendererRss: pick(/renderer/, 'rss'), rendererFoot: pick(/renderer/, 'footprint'), gpuRss: pick(/gpu/, 'rss'), gpuFoot: pick(/gpu/, 'footprint'), ...game, load: Math.round(os.loadavg()[0]) };
  rows.push(row); console.log(`${label}: heap ${row.heap} geo ${row.geometries} tex ${row.textures} prog ${row.programs} dom ${row.domNodes} lis ${row.listeners} audio ${row.audioLive} gl ${Math.round(row.gl.textures + row.gl.renderbuffers + row.gl.buffers + row.gl.screen)}MB renderer ${row.rendererRss}/${row.rendererFoot} gpu ${row.gpuRss}/${row.gpuFoot} (${row.phase}, step ${row.steps}, caught ${row.caught}, load ${row.load})`);
  save();
}
const save = () => { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, `${mode}-${device}.json`), JSON.stringify({ url: URL_, device, at: new Date().toISOString(), rows, errors: errors.slice(0, 10) }, null, 1)); };

// ---- playing, with real input
const W = phone ? 390 : 1280, H = phone ? 844 : 720, home = { x: W / 2, y: H * (phone ? 0.74 : 0.62) }; let at = { ...home };
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
const press = async (p = home) => { at = { ...p }; if (phone) await touch('touchStart', [{ ...at, id: 1 }]); else { await page.mouse.move(at.x, at.y); await page.mouse.down(); } };
const move = async (x, y) => { at = { x, y }; if (phone) await touch('touchMove', [{ x, y, id: 1 }]); else await page.mouse.move(x, y); };
const release = () => (phone ? touch('touchEnd', []) : page.mouse.up());
const S = (sec, draw = false) => page.evaluate(([sec, draw]) => { let n = Math.max(1, Math.round(sec * 30)); while (n--) window.__tiptoe.step(1 / 30, draw); }, [sec, draw]);
const look = goal => page.evaluate(goal => { const T = window.__tiptoe, s = T.state, pr = (x, z) => { const v = new T.THREE.Vector3(x, 0, z).project(T.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; };
  return { s: { phase: s.phase, sneeze: s.sneeze, up: s.up, airT: s.airT, active: s.active, feet: s.feet.map(f => ({ x: f.x, z: f.z })), drop: { x: s.drop.x, z: s.drop.z }, hits: s.hits.length, caught: s.caughts, district: s.district, steps: s.steps }, g: goal && pr(goal.x, goal.z), d: pr(s.drop.x, s.drop.z) }; }, goal || null);
let map = null, district = -1;
async function step(choose, lookFor, patient) {
  await breathe();
  let { s } = await look();
  if (s.district !== district) { district = s.district; for (let i = 0; i < 4; i++) { await S(0.5, true); await page.waitForTimeout(150); } }   // real frames, and time for anything built on the side
  if (s.phase !== 'play') { await S(1, true); return; }
  if (s.sneeze > 0) { await press(); await S(3, true); await release(); await S(0.3); return; }
  await S(0.3); await press(); await S(0.15); ({ s } = await look());
  if (!s.up) { await release(); await S(0.3); return; }
  const goal = choose(s, map);
  for (let k = 0; k < 40; k++) {
    const r = await look(goal); s = r.s; if (!s.up || s.phase !== 'play') break;
    if ((s.airT > lookFor && Math.hypot(s.drop.x - goal.x, s.drop.z - goal.z) < 3.5 && (!patient || !s.hits)) || s.airT > (patient ? 5.5 : 2.5)) break;
    const to = phone ? [at.x + (r.g[0] - r.d[0]) * 0.5, at.y + (r.g[1] - r.d[1]) * 0.5] : r.g, from = { ...at };
    for (let i = 1; i <= 8; i++) await move(from.x + (Math.min(W - 8, Math.max(8, to[0])) - from.x) * i / 8, from.y + (Math.min(H - 8, Math.max(8, to[1])) - from.y) * i / 8);
    await S(0.15);
  }
  await release(); await S(0.3);
  for (let k = 0; k < 24; k++) { ({ s } = await look()); if (!s.up || s.phase !== 'play') break; await S(0.25); }
  await S(0.4); await S(1 / 30, true);
}
async function begin() { for (let i = 0; i < 6 && (await look()).s.phase === 'title'; i++) { await press(); await release(); await S(1, true); } }
async function night() {
  for (let i = 0; i < 160 && (await look()).s.phase !== 'home'; i++) await step(goodPlace, 0.9, true);
  for (let i = 0; i < 12; i++) await S(1, true);                                    // the door, Mum, the note
}
async function caughtThrice() {
  const from = (await look()).s.caught;
  for (let i = 0; i < 60 && (await look()).s.caught < from + 3; i++) await step(aHouse, 0.3, false);
  for (let i = 0; i < 4; i++) await S(1, true);
}
async function tapOn(selector, text) {
  const el = page.locator(selector, text ? { hasText: text } : undefined).first(); await el.waitFor({ state: 'visible', timeout: 30000 });
  await page.evaluate(() => { for (const a of document.getAnimations()) try { a.finish(); } catch {} });
  const b = await el.boundingBox(); await press({ x: b.x + b.width / 2, y: b.y + b.height / 2 }); await release(); await S(2, true); district = -1;
}

try {
  map = await page.evaluate(() => { const m = window.__tiptoe.map; return { pads: m.pads.map(p => ({ id: p.id, x: p.x, z: p.z, type: p.type, main: p.main })), route: m.route, buildings: m.buildings.map(b => ({ x: b.x, z: b.z })) }; });
  if (mode === 'shots') {
    await begin(); await S(3, true); await measure('before pictures');
    const sheet = await (await browser.newContext()).newPage();
    for (let i = 1; i <= 200; i++) {
      await breathe(); await S(1 / 30, true); const jpg = (await page.screenshot({ type: 'jpeg', quality: 82, scale: 'css' })).toString('base64');
      await sheet.evaluate(async jpg => { const img = new Image(); img.src = 'data:image/jpeg;base64,' + jpg; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0); c.toDataURL('image/jpeg', 0.85); }, jpg);
      if (i % 100 === 0) await measure(`after ${i} pictures`);
    }
  } else {
    await measure('after load'); await begin(); await S(2, true); await measure('playing');
    await night(); await measure('night 1 home');
    await tapOn('button.go, .go'); await measure('sneak out again');
    await caughtThrice(); await measure('caught 3 times');
    await night(); await measure('night 2 home');
    await tapOn('button.go, .go'); await measure('restart 2');
    await tapOn('.tpause'); await tapOn('.tpanel button', 'Start the night again'); await measure('restart 3');
  }
} catch (e) { errors.push(String(e.message).split('\n')[0]); console.log('stopped:', errors.at(-1)); save(); process.exitCode = 1; }
await browser.close();
