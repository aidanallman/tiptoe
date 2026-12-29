// Films the real game, frame by frame. Never drops a frame, never needs a fast machine, never fakes a thing.
//   node tools/film/capture.mjs sock demo cat ...        shots by name from shots.mjs (or `trailer`, `stills`: a list from there)
//     --scale .5     half size (default 1)         --ss 1.5    drawn bigger, then shrunk (default 1)     --fps 30
//     --stills .5    no film: one picture every .5 s, laid out in a contact sheet
//     --url http://127.0.0.1:5220/   which build     --dir name   subfolder of the big disk (default film)
//     --hold 110     keep the shared browser that many seconds (default 0: give it up after every shot, so nobody waits for us)
import { chromium } from 'playwright-core'; import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import os from 'node:os'; import net from 'node:net'; import { lock, unlock } from '../browser-lock.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..'), A = process.argv.slice(2), opt = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : A[i + 1]; };
export const workdir = sub => { const d = path.join(execFileSync('sh', [path.join(root, 'tools/workdir.sh')], { encoding: 'utf8' }).trim(), sub); fs.mkdirSync(d, { recursive: true }); return d; };
const MAXHOLD = +opt('hold', 0) * 1000, src = fs.readFileSync(path.join(here, 'shots.mjs'), 'utf8'), page_ = fs.readFileSync(path.join(here, 'page.js'), 'utf8');

/** Serves a built copy of the game on 5226 until this program ends, however it ends. The project keeps to ports 5220 to 5229. */
export async function serveBuilt(folder, port = 5226) {
  if (!fs.existsSync(path.join(folder, 'code/v/tiptoe.js'))) { console.error('no built game there'); process.exit(5); }
  await new Promise((ok, no) => { const t = net.createServer().once('error', no).listen(port, '127.0.0.1', () => t.close(ok)); }).catch(() => { console.error(`port ${port} is taken by somebody else`); process.exit(7); });
  const srv = spawn(process.execPath, [path.join(root, 'tools/serve.mjs')], { env: { ...process.env, ROOT: folder, PORT: String(port) }, stdio: 'ignore' }); process.on('exit', () => srv.kill());
  const url = `http://127.0.0.1:${port}/`; for (let i = 0; i < 50; i++) { if (await fetch(url).then(r => r.ok, () => false)) return url; await new Promise(r => setTimeout(r, 100)); } console.error('the little server did not start'); process.exit(7);
}

/** Film a list of shots. Returns { name: { file, frames, log } }. */
export async function film(names, { scale = 1, ss = 1, fps = 30, stills = 0, url = 'http://127.0.0.1:5220/', dir = 'film', quality = .95, photos = '' } = {}) {
  const M = await import(pathToFileURL(path.join(here, 'shots.mjs')).href), SHOTS = { ...M.SHOTS, ...M.STILLS }, D = workdir(dir), done = {};
  let b = null, c = null, p = null, open = '', since = 0; const close = async () => { await b?.close().catch(() => {}); b = c = p = null; open = ''; unlock(); };
  for (const name of names) {
    const shot = SHOTS[name]; if (!shot) throw new Error('no shot called ' + name); const [W, H] = shot.size || [1080, 1920], w = Math.round(W * scale / 2) * 2, h = Math.round(H * scale / 2) * 2, view = shot.view || (W < H ? [432, 768] : [1280, 720]);
    if (b && Date.now() - since > MAXHOLD) { await close(); await new Promise(r => setTimeout(r, 2500)); }
    if (!b) { await lock({ quiet: true, maxWaitMs: 2400000, maxHoldMs: 300000 }); since = Date.now(); b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }); }
    const q = new URLSearchParams({ harness: 1, q: 'high', ...(shot.at || {}) }), key = q + '|' + view + '|' + w, t0 = Date.now();
    await c?.close(); c = await b.newContext({ viewport: { width: view[0], height: view[1] }, deviceScaleFactor: w / view[0], reducedMotion: 'no-preference' }); p = await c.newPage(); open = key;
    p.on('pageerror', e => console.log(name, 'pageerror', e.message)); p.on('console', m => { if (m.type() === 'warning' && /tiptoe/.test(m.text())) console.log(name, m.text().slice(0, 300)); });
    await p.addInitScript(() => { let s = 7; Math.random = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; });
    await p.goto(url + '?' + q, { timeout: 120000 }); await p.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 150000 }); await p.evaluate(page_); await p.addScriptTag({ type: 'module', content: src + '\nwindow.__SHOTS = { ...SHOTS, ...STILLS };' }); await p.waitForFunction('window.__SHOTS');
    await p.evaluate(([n, w, h, ss]) => { __film.size(w, h, ss); __film.begin(__SHOTS[n]); }, [name, w, h, ss]); const t1 = Date.now(), ticks = 60 / fps, secs = shot.secs;
    if (shot.still !== undefined) {                                       // a photograph: walk up to the moment, unseen, then draw it twice so the focus has settled
      const [ev, off] = Array.isArray(shot.still) ? shot.still : [null, shot.still], file = path.join(photos || D, name + '.jpg'); fs.mkdirSync(path.dirname(file), { recursive: true });
      const u = await p.evaluate(([ev, off, hud]) => { const R = __film; let end = ev ? 1e9 : off; if (ev && off < 0) { while (R.t < 40 && !R.log.some(e => e.type === ev)) R.next(1); const at = R.log.find(e => e.type === ev).t; R.begin(R.shot); end = at + off; } for (let i = 0; i < 2400 && R.t < end; i++) { R.next(1, hud ? 'page' : null); if (end === 1e9) { const e = R.log.find(e => e.type === ev); if (e) end = e.t + off; } } return R.next(1, hud ? 'page' : 'pic', .97); }, [ev, off, shot.hud]);
      if (shot.hud) await p.screenshot({ path: file, type: 'jpeg', quality: 95 }); else fs.writeFileSync(file, Buffer.from(u, 'base64')); done[name] = { file, frames: 1 };
    } else if (stills) {
      const every = Math.max(1, Math.round(stills * 60)), N = Math.floor(secs * 60 / every) + 1, tmp = path.join(D, 'st-' + name); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
      for (let i = 0; i < N; i++) { const u = await p.evaluate(([k, hud]) => __film.next(k, hud ? 'page' : 'pic'), [i ? every : 1, shot.hud]); const f = path.join(tmp, `s-${String(i).padStart(3, '0')}.jpg`); if (shot.hud) await p.screenshot({ path: f, type: 'jpeg', quality: 92 }); else fs.writeFileSync(f, Buffer.from(u, 'base64')); }
      const cols = Math.min(N, W < H ? 8 : 4), file = path.join(D, name + '-sheet.jpg'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-start_number', '0', '-i', path.join(tmp, 's-%03d.jpg'), '-vf', `tile=${cols}x${Math.ceil(N / cols)}:padding=4`, '-frames:v', '1', '-q:v', '3', file]); fs.rmSync(tmp, { recursive: true, force: true }); done[name] = { file, frames: N };
    } else {
      const file = path.join(D, `${name}.mp4`), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', scale < 1 ? '16' : '10', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', file], { stdio: ['pipe', 'inherit', 'inherit'] }), N = Math.round(secs * fps);
      for (let i = 0; i < N; i++) { let u = await p.evaluate(([k, hud, q]) => __film.next(k, hud ? 'page' : 'pic', q), [ticks, shot.hud, quality]); u = shot.hud ? await p.screenshot({ type: 'jpeg', quality: 95 }) : Buffer.from(u, 'base64'); if (!ff.stdin.write(u)) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); await new Promise(r => ff.on('close', r)); done[name] = { file, frames: N, fps, w, h, load: t1 - t0, ms: Date.now() - t1 };
    }
    done[name].log = await p.evaluate(() => __film.log.slice()); fs.writeFileSync(path.join(D, name + '.json'), JSON.stringify({ name, at: new Date().toISOString(), url, ...done[name], file: undefined }));
    console.log(`${name.padEnd(10)} ${done[name].frames} frames, load ${((t1 - t0) / 1000).toFixed(0)} s, film ${((Date.now() - t1) / 1000).toFixed(0)} s, machine load ${os.loadavg()[0].toFixed(0)}  ${done[name].log.map(e => e.type + '@' + e.t.toFixed(2)).join(' ').slice(0, 420)}`);
  }
  await close(); return done;
}
if (process.argv[1] && pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url) {
  const flags = new Set(); A.forEach((a, i) => { if (a.startsWith('--')) { flags.add(i); flags.add(i + 1); } }); const M = await import('./shots.mjs'); let names = A.filter((_, i) => !flags.has(i)).flatMap(n => M.LISTS[n] || [n]);
  if (!names.length) { console.log('shots:', Object.keys(M.SHOTS).join(' '), '\nlists:', Object.keys(M.LISTS).join(' ')); process.exit(0); }
  await film(names, { scale: +opt('scale', 1), ss: +opt('ss', 1), fps: +opt('fps', 30), stills: +opt('stills', 0), url: opt('url', 'http://127.0.0.1:5220/'), dir: opt('dir', 'film') }); process.exit(0);
}
