// Loses files on purpose. Serves a built site (node tools/release.mjs) from a plain static folder, on a phone with a CPU 4x slower.
//   node tools/bots/lossy.mjs <site folder> [list | slow | from to]      results append to .tmp/lossy/results.jsonl
// Every case must end in a live game or in the message with a tap that brings the game back. Anything else is STUCK.
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { lock, unlock } from '../browser-lock.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(ROOT, '.tmp', 'lossy');
const [site, ...args] = process.argv.slice(2); const dir = path.resolve(site), LIMIT = 45000;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let fault = null, seen = new Set(), hits = 0; const asked = []; const hanging = new Set();
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname).slice(1) || 'index.html'; seen.add(p); asked.push(p);
  if (fault && p === fault.file && (fault.kind !== 'dropped once' || hits++ === 0)) {
    if (fault.kind.startsWith('dropped')) return void q.socket.destroy();
    if (fault.kind === '404') return void r.writeHead(404).end('not found');
    hanging.add(r); r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'text/plain', 'content-length': 99999999 }); return void r.write(' ');          // stalled: a byte, then silence
  }
  fs.readFile(path.join(dir, p), (e, b) => { if (e) return void r.writeHead(404).end(); r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'content-length': b.length, 'cache-control': 'max-age=600' }); r.end(b); });
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok)); const base = `http://127.0.0.1:${server.address().port}/`;

await lock();
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
let held = Date.now();
async function breathe() { if (Date.now() - held < 20000) return; unlock(); await new Promise(r => setTimeout(r, 1500)); await lock({ quiet: true }); held = Date.now(); }

async function visit(f, { slow = false } = {}) {
  fault = f; hits = 0; for (const r of hanging) r.socket?.destroy(); hanging.clear();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message.slice(0, 120)));
  const cdp = await context.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  if (slow) { await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 1.5e6 / 8, uploadThroughput: 750e3 / 8 }); }
  const t0 = Date.now(), since = () => +((Date.now() - t0) / 1000).toFixed(1);
  const state = () => page.evaluate(() => ({ live: !!window.__tiptoe?.ready && document.documentElement.classList.contains('awake'), msg: !!document.getElementById('lost') })).catch(() => ({}));
  const until = async (test, ms) => { const end = Date.now() + ms; while (Date.now() < end) { const s = await state(); if (test(s)) return s; await new Promise(r => setTimeout(r, 300)); } return null; };
  page.goto(base, { timeout: 120000, waitUntil: 'commit' }).catch(e => errors.push('goto ' + e.message.slice(0, 80)));
  const res = { file: f?.file || (slow ? '(all, 1.5 Mbit, 300 ms)' : '(nothing lost)'), fault: f?.kind || (slow ? 'slow' : 'none'), first: null, at: null, tap: null, liveAt: null };
  let s = await until(x => x.live || x.msg, slow ? 90000 : LIMIT);
  if (!s) res.first = 'STUCK'; else { res.first = s.live ? 'live' : 'message'; res.at = since(); }
  if (s?.msg && !s.live) {
    if (slow) { const l = await until(x => x.live, 90000); res.tap = l ? 'none needed' : 'STUCK'; res.liveAt = l ? since() : null; }
    else {
      fault = null; for (const r of hanging) r.socket?.destroy(); hanging.clear();                    // the file is back
      const t1 = Date.now(); await page.touchscreen.tap(195, 420);
      const l = await until(x => x.live, LIMIT); res.tap = l ? 'recovered' : 'STUCK'; res.liveAt = l ? +((Date.now() - t1) / 1000).toFixed(1) : null;
    }
  }
  await page.waitForTimeout(500); res.errors = [...new Set(errors)]; res.load = Math.round((await import('node:os')).loadavg()[0]);
  await context.close(); return res;
}

fs.mkdirSync(OUT, { recursive: true });
const note = r => { fs.appendFileSync(path.join(OUT, 'results.jsonl'), JSON.stringify(r) + '\n'); console.log(JSON.stringify(r)); };
if (args[0] === 'list') {
  note(await visit(null)); const files = [...seen].filter(p => p !== 'index.html').sort(); fs.writeFileSync(path.join(OUT, 'files.json'), JSON.stringify(files)); console.log(files);
} else if (args[0] === 'extra') {
  // Tap while the file is still gone (the note must come back), then a key once it returns. And lost sound must be asked for again.
  for (const file of ['code/v/tiptoe.js', 'assets/giant/giant-low.bin', 'assets/audio/tiptoe-a.mp3']) {
    fault = { file, kind: 'dropped always' };
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await context.newPage(), out = { file };
    await page.goto(base, { waitUntil: 'commit' });
    if (file.includes('audio')) {
      await page.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 60000 }); const n = () => asked.filter(p => p === file).length, a = n(); fault = null; await page.waitForTimeout(20000); out.askedAgain = n() - a;
    } else {
      const up = () => page.waitForSelector('#lost', { timeout: 40000 }).then(() => true, () => false);
      out.note = await up(); await page.screenshot({ path: path.join(OUT, path.basename(file) + '.jpg'), type: 'jpeg', scale: 'css' });
      await page.touchscreen.tap(195, 420); await page.waitForTimeout(100); out.noteBackWhileStillGone = await up();
      fault = null; await page.keyboard.press('Enter'); out.keyRecovers = await page.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 40000 }).then(() => true, () => false);
    }
    note(out); await context.close();
  }
} else if (args[0] === 'laptop') {
  // A laptop asks for the fine giant; lose it and the light one must stand in.
  for (const kind of ['dropped always', '404', 'stalled']) {
    fault = { file: 'assets/giant/giant-high.bin', kind }; seen = new Set(); const context = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await context.newPage(), t0 = Date.now();
    await page.goto(base, { waitUntil: 'commit' });
    const first = await page.waitForFunction(() => window.__tiptoe?.ready ? 'live' : document.getElementById('lost') ? 'message' : null, null, { timeout: 45000 }).then(h => h.jsonValue(), () => 'STUCK');
    note({ file: fault.file, fault: kind, first, at: +((Date.now() - t0) / 1000).toFixed(1), askedHigh: seen.has(fault.file), askedLight: seen.has('assets/giant/giant-low.bin') }); await context.close();
  }
} else if (args[0] === 'slow') note(await visit(null, { slow: true }));
else {
  const files = JSON.parse(fs.readFileSync(path.join(OUT, 'files.json'))), cases = files.flatMap(file => ['dropped once', 'dropped always', 'stalled', '404'].map(kind => ({ file, kind })));
  console.log(cases.length, 'cases');
  for (const c of cases.slice(+args[0] || 0, args[1] ? +args[1] : cases.length)) { await breathe(); note(await visit(c)); }
}
await browser.close(); unlock(); server.closeAllConnections(); server.close();
