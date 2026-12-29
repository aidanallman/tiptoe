// The arcade: one headless Chrome on 127.0.0.1:5227 where judges play the real page with real input, in stepped time.
// Use it through tools/judge/play.mjs. Judges only ever get pictures. Everything else goes to .tmp/judge/<session>.jsonl.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import os from 'node:os'; import net from 'node:net'; import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { lock, unlock } from '../browser-lock.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(ROOT, '.tmp', 'judge');
const PORT = +(process.env.ARCADE_PORT || 5227);
// Judges play a frozen copy (tools/judge/freeze.mjs), so edits to the repo cannot change a night half way through.
// .tmp/judge/routes.json, {"<session>": "<base url>"}, sends one session elsewhere. It is read at open and never mentioned in a reply.
const FROZEN = 'http://127.0.0.1:5229/', HOUSED = { 5229: 'round1', 5228: 'early' };
function baseFor(session) { let r = {}; try { r = JSON.parse(fs.readFileSync(path.join(OUT, 'routes.json'), 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw new Error('the arcade\'s session list is unreadable'); } return r[session] || process.env.TIPTOE_URL || FROZEN; }
const listening = port => new Promise(ok => { const c = net.connect(port, '127.0.0.1', () => { c.destroy(); ok(true); }); c.on('error', () => ok(false)); });
// The little file servers for the frozen copies are started here if nobody has (after a restart, say).
async function house(base) {
  const port = +new URL(base).port, dir = HOUSED[port] && path.join(os.homedir(), '.tiptoe-build', HOUSED[port]);
  if (!dir || !fs.existsSync(path.join(dir, 'index.html')) || await listening(port)) return;
  spawn(process.execPath, [path.join(ROOT, 'tools', 'serve.mjs')], { detached: true, stdio: 'ignore', env: { ...process.env, PORT: String(port), ROOT: dir } }).unref();
  for (let i = 0; i < 50 && !await listening(port); i++) await new Promise(r => setTimeout(r, 100));
}
const MAX = 2, IDLE_MS = 15 * 60e3;
const DEVICES = {
  phone: { w: 390, h: 844, touch: true, dpr: 2, cols: 6, tile: 262, at: [0.5, 0.74] },
  desktop: { w: 1280, h: 720, touch: false, dpr: 1, cols: 3, tile: 532, at: [0.5, 0.62] },
  'landscape-phone': { w: 844, h: 390, touch: true, dpr: 2, cols: 2, tile: 780, at: [0.5, 0.7] },
};
fs.mkdirSync(OUT, { recursive: true });
const TOKEN = crypto.randomBytes(16).toString('hex');       // the bots' private channel; judges never need it
const sessions = new Map(); let browser = null, sheetPage = null;

// Runs before the game's own scripts: counts trusted events, and for the negative control swallows them all.
function pageProbe(blocked) {
  const J = window.__judge = { counts: {}, events: [], releases: [] };
  const types = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'mousedown', 'mousemove', 'mouseup', 'click', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'keydown', 'keyup'];
  for (const t of types) window.addEventListener(t, e => {
    if (e.isTrusted) { J.counts[t] = (J.counts[t] || 0) + 1; if ((t === 'pointerup' || (t === 'keyup' && e.code === 'Space')) && window.__tiptoe) J.releases.push(window.__tiptoe.state.t); }
  }, { capture: true, passive: true });
  if (blocked) for (const t of types) window.addEventListener(t, e => { e.stopImmediatePropagation(); }, { capture: true, passive: true });
}
const hookEvents = () => { const J = window.__judge; window.__tiptoe.onFrame = (dt, s, ev) => { for (const e of ev) if (['lift', 'land', 'caught', 'home'].includes(e.type)) J.events.push({ type: e.type, t: +s.t.toFixed(3), loud: e.loud, silent: e.silent, speed: e.speed }); }; };

async function ensureBrowser() {
  if (browser?.isConnected()) return;
  sessions.clear(); sheetPage = null;
  browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
}

async function openPage(name, device, { blocked = false, realtime = false } = {}) {
  const base = baseFor(name); await house(base);
  const D = DEVICES[device], context = await browser.newContext({ viewport: { width: D.w, height: D.h }, deviceScaleFactor: D.dpr, isMobile: D.touch, hasTouch: D.touch });
  try {
  const page = await context.newPage(), s = { name, device, D, context, page, base, realtime, clock: 0, down: false, keys: new Set(), x: D.w * D.at[0], y: D.h * D.at[1], seen: false, n: 0, used: Date.now(), errors: [] };
  page.on('pageerror', e => s.errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') s.errors.push(m.text().slice(0, 300)); });
  await page.addInitScript(pageProbe, blocked);
  await page.goto(base + (realtime ? '' : '?harness=1'), { timeout: 90000 });
  await page.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 90000 });
  await page.evaluate(hookEvents);
  if (realtime) await page.bringToFront();
  s.cdp = D.touch ? await context.newCDPSession(page) : null;
  return s;
  } catch (e) { await context.close().catch(() => {}); throw e; }
}

// Let `frames` sixtieths of game time pass in 1/30 s slices. CSS fades are driven by the same clock, so they match the night.
async function run(s, frames, render) {
  if (s.realtime) {          // the page runs itself; wait until its own clock has moved this far, however slowly a busy machine draws it
    if (frames) await s.page.waitForFunction(t => window.__tiptoe.state.t >= t, await s.page.evaluate(() => window.__tiptoe.state.t) + frames / 60 - 1e-6, { timeout: 120000 })
      .catch(() => { throw new Error('the real clock is not running'); });
    s.clock += frames / 60; return;
  }
  await s.page.evaluate(([frames, render]) => {
    const css = ms => { for (const a of document.getAnimations()) { if (a.playState === 'running') a.pause(); if (a.playState !== 'paused') continue; const end = a.effect?.getComputedTiming().endTime, next = (a.currentTime || 0) + ms; if (Number.isFinite(end) && next >= end) a.finish(); else a.currentTime = next; } };
    let left = frames;
    while (left > 0) { const n = Math.min(2, left); left -= n; if (!document.querySelector('.tpanel')) window.__tiptoe.step(n / 60, render && left === 0); css(n * 1000 / 60); }   // the pause card stops the night, as it does for a player
    if (!frames) css(0);
  }, [frames, render]);
  s.clock += frames / 60;
}

async function snap(s) {
  const jpg = await s.page.screenshot({ type: 'jpeg', quality: 82, scale: 'css' });
  return { jpg: jpg.toString('base64'), t: s.clock, x: s.x, y: s.y, down: s.down };
}

// Draw frames into one picture. A mouse player sees their pointer and a thumb knows where it is, so both are drawn on.
async function compose(s, frames, { cols, tile, labels }) {
  if (!sheetPage) sheetPage = await (await browser.newContext()).newPage();
  const url = await sheetPage.evaluate(async ({ frames, cols, tile, labels, w, h, touch }) => {
    const gap = labels ? 4 : 0, bar = labels ? 22 : 0, k = tile / w, th = Math.round(h * k), c = document.createElement('canvas');
    c.width = cols * tile + (cols - 1) * gap; const rows = Math.ceil(frames.length / cols); c.height = rows * (th + bar) + (rows - 1) * gap;
    const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < frames.length; i++) {
      const f = frames[i], img = new Image(); img.src = 'data:image/jpeg;base64,' + f.jpg; await img.decode();
      const x = (i % cols) * (tile + gap), y = Math.floor(i / cols) * (th + bar + gap);
      g.drawImage(img, x, y + bar, tile, th);
      if (labels) { g.fillStyle = '#fff'; g.font = '15px system-ui, sans-serif'; g.textBaseline = 'middle'; g.fillText(f.t.toFixed(2) + ' s', x + 6, y + 11); }
      const px = x + f.x * k, py = y + bar + f.y * k;
      g.lineWidth = 2; g.strokeStyle = '#fff'; g.shadowColor = '#000'; g.shadowBlur = 3;
      if (touch && f.down) { g.beginPath(); g.arc(px, py, 22 * Math.max(k, 0.6), 0, 7); g.stroke(); }
      if (!touch && f.x >= 0) { g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + 17); g.lineTo(px + 4.5, py + 13); g.lineTo(px + 12, py + 12.5); g.closePath(); g.fillStyle = f.down ? '#ffd27a' : '#fff'; g.fill(); g.strokeStyle = '#000'; g.lineWidth = 1; g.stroke(); }
      g.shadowBlur = 0;
    }
    return c.toDataURL('image/jpeg', 0.85);
  }, { frames: s.D.touch || s.seen ? frames : frames.map(f => ({ ...f, x: -1 })), cols, tile, labels, w: s.D.w, h: s.D.h, touch: s.D.touch });
  const dir = path.join(OUT, s.name); fs.mkdirSync(dir, { recursive: true });
  let file; do { file = path.join(dir, String(++s.n).padStart(4, '0') + '.jpg'); } while (fs.existsSync(file));
  fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
  return path.relative(ROOT, file);
}
const still = async (s, f) => compose(s, [f], { cols: 1, tile: s.D.w, labels: false });
const sheet = async (s, frames) => compose(s, frames, { cols: Math.min(s.D.cols, frames.length), tile: s.D.tile, labels: true });

// Time passes and, if asked, `want` pictures are taken evenly through it.
async function pass(s, seconds, film, want = 6) {
  const total = Math.max(0, Math.round(seconds * 60));
  if (!total) { if (film) { await run(s, 1, true); film.push(await snap(s)); } return; }       // a picture is always freshly drawn
  if (!film) return run(s, total, false);
  const k = Math.min(want, total); let done = 0;
  for (let i = 1; i <= k; i++) { const upto = Math.round(total * i / k); await run(s, upto - done, true); done = upto; film.push(await snap(s)); }
}

// ---- real input
const inside = (s, x, y) => [Math.min(s.D.w - 1, Math.max(0, x)), Math.min(s.D.h - 1, Math.max(0, y))];
const touch = (s, type, pts) => s.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
async function pressAt(s, x, y) {
  [s.x, s.y] = inside(s, x, y); s.down = true; s.seen = true;
  if (s.D.touch) await touch(s, 'touchStart', [{ x: s.x, y: s.y, id: 1 }]); else { await s.page.mouse.move(s.x, s.y); await s.page.mouse.down(); }
}
async function moveTo(s, x, y) {
  [s.x, s.y] = inside(s, x, y); s.seen = true;
  if (!s.D.touch) await s.page.mouse.move(s.x, s.y); else if (s.down) await touch(s, 'touchMove', [{ x: s.x, y: s.y, id: 1 }]);
}
async function lift(s) { if (!s.down) return false; s.down = false; if (s.D.touch) await touch(s, 'touchEnd', []); else await s.page.mouse.up(); return true; }
async function dragTo(s, x, y, seconds, film, want) {
  const n = Math.max(8, Math.round(seconds * 30)), x0 = s.x, y0 = s.y, total = Math.round(seconds * 60), [tx, ty] = inside(s, x, y);
  const marks = new Set(); if (film) for (let i = 1; i <= want; i++) marks.add(Math.round(n * i / want));
  let done = 0;
  for (let i = 1; i <= n; i++) {
    await moveTo(s, x0 + (tx - x0) * i / n, y0 + (ty - y0) * i / n);
    const upto = Math.round(total * i / n), shoot = marks.has(i); if (upto > done || shoot) await run(s, Math.max(upto - done, shoot ? 1 : 0), shoot); done = Math.max(done, upto);
    if (shoot) film.push(await snap(s));
  }
}
const isUp = s => s.page.evaluate(() => { const x = window.__tiptoe.state; return x.up && x.phase === 'play'; });

// ---- private: what only the bots and the log may read
const snapshot = s => s.page.evaluate(() => { const x = window.__tiptoe.state, J = window.__judge, r = v => +(+v || 0).toFixed(2); return {
  t: r(x.t), phase: x.phase, phaseT: r(x.phaseT), district: x.district, feet: x.feet.map(f => ({ x: r(f.x), y: r(f.y), z: r(f.z), planted: f.planted })),
  active: x.active, up: x.up, held: x.held, falling: x.falling, airT: r(x.airT), sneeze: r(x.sneeze), steps: x.steps, noise: r(x.noise), woken: x.woken, caught: x.caughts, silent: x.silent,
  drop: { x: r(x.drop.x), z: r(x.drop.z) }, hits: x.hits.map(h => h.type), paused: !!document.querySelector('.tpanel'), trusted: J.counts }; });

async function probe({ session, project = [], events = false, map = false }) {
  const s = sessions.get(session); if (!s) throw new Error('no such session');
  s.used = Date.now();
  const state = await snapshot(s), out = { state, errors: s.errors.slice(0, 5) };
  const pts = [...project, [state.drop.x, state.drop.z]];
  out.screen = await s.page.evaluate(pts => { const T = window.__tiptoe; return pts.map(([x, z]) => { const v = new T.THREE.Vector3(x, 0, z).project(T.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }); }, pts);
  out.drop = out.screen.pop(); out.pointer = { x: s.x, y: s.y, down: s.down, w: s.D.w, h: s.D.h, touch: s.D.touch };
  if (events) out.events = await s.page.evaluate(() => ({ events: window.__judge.events, releases: window.__judge.releases }));
  if (map) out.map = await s.page.evaluate(() => { const m = window.__tiptoe.map; return { pads: m.pads.map(p => ({ id: p.id, x: p.x, z: p.z, type: p.type, main: p.main })), route: m.route, buildings: m.buildings.map(b => ({ x: b.x, z: b.z, kind: b.kind })), districts: m.districts.map(d => ({ id: d.id, z0: d.z0 })), length: m.length }; });
  return out;
}

const log = (name, row) => fs.appendFileSync(path.join(OUT, name + '.jsonl'), JSON.stringify(row) + '\n');
// An empty arcade keeps no Chrome at all: textures and the GPU process go with it, and the next `open` starts a fresh one.
async function retire() {
  if (sessions.size || !browser) return;
  const b = browser; browser = null; sheetPage = null; let pids = [];
  try { const c = await b.newBrowserCDPSession(); pids = (await c.send('SystemInfo.getProcessInfo')).processInfo.map(p => p.id); } catch {}
  await b.close().catch(() => {});
  for (const pid of pids) try { process.kill(pid, 0); process.kill(pid, 'SIGKILL'); console.log('killed a Chrome process that stayed behind', pid); } catch {}
}
async function closeSession(name) { const s = sessions.get(name); if (!s) return false; sessions.delete(name); await s.context.close().catch(() => {}); await retire(); return true; }

// ---- commands
const alias = d => (d === 'laptop' ? 'desktop' : d);
const num = (v, d) => (v === undefined || v === '' ? d : Number.isFinite(+v) ? +v : (() => { throw new Error('not a number: ' + v); })());
const span = v => Math.min(60, Math.max(0, v));

async function command({ session, cmd, args = [], opts = {} }) {
  if (!/^[\w-]{1,40}$/.test(session || '')) throw new Error('session names are letters, numbers, - and _ (up to 40)');
  const isPrivate = opts.token === TOKEN, quiet = !!opts.quiet && isPrivate;

  if (cmd === 'close') { const had = await closeSession(session); log(session, { at: new Date().toISOString(), cmd }); return { line: had ? `closed ${session}` : `${session} was not open` }; }
  if (cmd === 'film') {
    const seconds = Math.min(60, Math.max(1, num(args[0], 20))), device = alias(args[1] || 'phone'); if (!DEVICES[device]) throw new Error('device is phone, desktop or landscape-phone');
    await ensureBrowser(); const s = await openPage(session, device).catch(async e => { await retire(); throw e; });
    try {
      const frames = []; await pass(s, seconds, frames, Math.round(seconds * 2));
      const D = DEVICES[device], cols = device === 'desktop' ? 4 : device === 'phone' ? 8 : 3;
      const file = await compose(s, frames, { cols, tile: Math.min(D.w, Math.floor((1600 - (cols - 1) * 4) / cols)), labels: true });
      log(session, { at: new Date().toISOString(), cmd, base: s.base, seconds, device, errors: s.errors });
      return { line: `filmed the first ${seconds} s on ${device}, 2 pictures a second: ${file}`, sheet: file };
    } finally { await s.context.close().catch(() => {}); await retire(); }
  }
  if (cmd === 'open') {
    const device = alias(args[0] || 'phone'); if (!DEVICES[device]) throw new Error('device is phone, desktop or landscape-phone');
    if (opts.fresh) await closeSession(session);
    let s = sessions.get(session);
    if (s) { const f = await snap(s), file = await still(s, f); return { line: `${session} is already open on ${s.device} (--fresh starts over). Picture ${s.D.w}x${s.D.h}: ${file}`, picture: file }; }
    if (sessions.size >= MAX) throw new Error(`all ${MAX} seats are taken (${[...sessions.keys()].join(', ')}); close one first`);
    await ensureBrowser();
    s = await openPage(session, device, { blocked: isPrivate && !!opts.blocked, realtime: isPrivate && !!opts.realtime }).catch(async e => { await retire(); throw e; });
    sessions.set(session, s);
    await pass(s, 1.8, null); let file = null;
    if (!quiet) { await run(s, 1, true); file = await still(s, await snap(s)); }
    log(session, { at: new Date().toISOString(), cmd, base: s.base, device, blocked: !!opts.blocked, realtime: s.realtime, after: await snapshot(s) });
    return { line: `opened ${session} on ${device}, ${s.D.w}x${s.D.h} ${s.D.touch ? 'touch' : 'mouse'}. Picture: ${file}`, picture: file };
  }

  const s = sessions.get(session); if (!s) throw new Error(`${session} is not open; run: open ${session} phone|desktop|landscape-phone`);
  s.used = Date.now();
  const before = await snapshot(s), film = quiet ? null : [], then = span(num(opts.then, 0.4));
  const dx = s.D.w * s.D.at[0], dy = s.D.h * s.D.at[1];
  const where = (a, b) => [num(a, s.D.touch || !s.seen ? dx : s.x), num(b, s.D.touch || !s.seen ? dy : s.y)];
  let said = '';
  if (cmd === 'watch') { const sec = span(num(args[0], 2)); await pass(s, sec, film); said = `watched ${sec} s`; }
  else if (cmd === 'press') { if (s.down) throw new Error('already pressing; release first'); await pressAt(s, ...where(args[0], args[1])); await pass(s, then, film); said = `pressing at ${Math.round(s.x)},${Math.round(s.y)}`; }
  else if (cmd === 'drag') {
    if (args.length < 2) throw new Error('drag x y [seconds]');
    if (!s.down && s.D.touch) throw new Error('your finger is not on the screen; press first');
    const sec = span(num(args[2], 0.6)); await dragTo(s, num(args[0]), num(args[1]), sec, film, 4); await pass(s, then, film, 2);
    said = `${s.down ? 'dragged' : 'moved the mouse'} to ${Math.round(s.x)},${Math.round(s.y)} over ${sec} s${s.down ? ', still pressing' : ''}`;
  }
  else if (cmd === 'release') { const had = await lift(s); await pass(s, then, film); said = had ? 'let go' : 'nothing was pressed; time passed'; }
  else if (cmd === 'tap') { if (s.down) throw new Error('already pressing; release first'); await pressAt(s, ...where(args[0], args[1])); await pass(s, 0.08, null); await lift(s); await pass(s, then, film); said = `tapped ${Math.round(s.x)},${Math.round(s.y)}`; }
  else if (cmd === 'hold') { const sec = span(num(args[0], 1)); const fresh = !s.down; if (fresh) await pressAt(s, ...where()); await pass(s, sec, film); if (opts.then !== undefined) await pass(s, then, film, 2); said = `${fresh ? 'pressed and ' : ''}held ${sec} s, still pressing`; }
  else if (cmd === 'key') {
    const [key, how] = args; if (!/^(Space|Enter|Escape|Arrow(Up|Down|Left|Right)|Key[A-Z])$/.test(key || '') || !['down', 'up'].includes(how)) throw new Error('key <Space|Enter|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|KeyW...> down|up');
    const real = key.startsWith('Key') ? 'Key' + key.slice(3) : key;
    if (how === 'down') { await s.page.keyboard.down(real); s.keys.add(real); } else { await s.page.keyboard.up(real); s.keys.delete(real); }
    await pass(s, then, film); said = `${key} ${how}${s.keys.size ? ', held: ' + [...s.keys].join(' ') : ''}`;
  }
  else if (cmd === 'step') {
    if (args.length < 2) throw new Error('step x y [hold seconds]');
    if (s.down) throw new Error('already pressing; release first');
    const hold = span(num(args[2], 0.8)), all = quiet ? null : [], every = async sec => pass(s, sec, all, Math.max(1, Math.round(sec / 0.2)));
    await pressAt(s, dx, dy); await every(0.4); await dragTo(s, num(args[0]), num(args[1]), 0.6, all, 3); await every(hold); await lift(s); await every(0.2);
    let waited = 0; while (waited < 4 && await isUp(s)) { await every(0.2); waited += 0.2; }
    const landed = !(await isUp(s)); await every(0.6);
    if (all) for (let i = 1; i <= 6; i++) film.push(all[Math.round(all.length * i / 6) - 1]);
    said = `one step: pressed, dragged to ${Math.round(s.x)},${Math.round(s.y)}, held ${hold} s, let go, ${landed ? 'foot is down' : 'foot is still up'}`;
  }
  else throw new Error('commands: open watch press drag release tap hold key step close film');

  if (!s.realtime) await run(s, 0, false);                 // freeze any fade that just began
  const after = await snapshot(s);
  log(session, { at: new Date().toISOString(), cmd, args, then: opts.then, clock: +s.clock.toFixed(2), before, after, errors: s.errors.splice(0) });
  if (quiet) return { line: said };
  const sheetFile = await sheet(s, film), latest = film[film.length - 1], latestFile = await still(s, latest);
  return { line: `${said}. Frames: ${sheetFile}  Latest (aim on this one, ${s.D.w}x${s.D.h}): ${latestFile}`, sheet: sheetFile, picture: latestFile };
}

// One command at a time, each inside the team's browser lock. A real-clock page (the proof's control only) keeps
// the lock until it closes, or somebody else's browser would stretch the gaps between its commands.
let queue = Promise.resolve();
const serial = fn => { const next = queue.then(async () => { await lock({ quiet: true }); try { return await fn(); } finally { if (![...sessions.values()].some(s => s.realtime)) unlock(); } }); queue = next.catch(() => {}); return next; };

setInterval(() => { for (const [name, s] of sessions) if (Date.now() - s.used > IDLE_MS) serial(() => closeSession(name)); }, 30e3).unref();

const server = http.createServer((req, res) => {
  const reply = (code, o) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
  if (req.method === 'GET' && req.url === '/') return reply(200, { arcade: true, seats: [...sessions.keys()] });
  // Web pages cannot send this content type across origins without a preflight, which is never granted.
  if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json') return reply(400, { error: 'POST JSON' });
  let body = ''; req.on('data', c => { body += c; if (body.length > 1e5) req.destroy(); });
  req.on('end', async () => {
    try {
      const q = JSON.parse(body);
      if (req.url === '/private') { if (q.token !== TOKEN) return reply(403, { error: 'private' }); return reply(200, await serial(() => probe(q))); }
      reply(200, await serial(() => command(q)));
    } catch (e) { console.error(e); reply(500, { error: String(e.message || e).split('\n')[0].replace(/(https?:\/\/|127\.0\.0\.1|localhost)\S*/g, 'the game') }); }
  });
});
server.on('error', e => { console.error(e.message); process.exit(1); });
server.listen(PORT, '127.0.0.1', () => { fs.writeFileSync(path.join(OUT, '.token'), TOKEN, { mode: 0o600 }); console.log('arcade on 127.0.0.1:' + PORT); });
