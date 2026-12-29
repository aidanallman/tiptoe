// The photographs for the shop window: sixteen of the game. Four of the live view only when asked for by name: studio. node tools/film/stills.mjs [--full] [--built: the published files in docs/ | --url which build] [names]
// Drafts go to deliverables/draft/screenshots/, with --full to deliverables/screenshots/ at one and a half times the detail, shrunk.
import { chromium } from 'playwright-core'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { film, serveBuilt } from './capture.mjs'; import { lock, unlock } from '../browser-lock.mjs'; import { STILLS } from './shots.mjs';
const A = process.argv.slice(2), full = A.includes('--full'), built = A.includes('--built'), pick = [], val = {}; for (let k = 0; k < A.length; k++) if (/^--(url|hold)$/.test(A[k])) val[A[k].slice(2)] = A[++k]; else if (!A[k].startsWith('--')) pick.push(A[k]);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = path.join(root, 'deliverables', full ? 'screenshots' : 'draft/screenshots'), stop = t => { console.error(t); process.exit(4); }; fs.mkdirSync(out, { recursive: true });
const names = Object.keys(STILLS).filter(n => !pick.length || pick.some(p => n.includes(p))), lost = pick.filter(p => p !== 'studio' && !Object.keys(STILLS).some(n => n.includes(p))); if (lost.length) stop('no picture is called ' + lost.join(', '));
const url = built ? await serveBuilt(path.join(root, 'docs')) : val.url || 'http://127.0.0.1:5220/', began = Date.now(); if (names.length) await film(names, { ss: full ? 1.5 : 1, url, photos: out });
const bad = names.filter(n => { try { const f = fs.statSync(path.join(out, n + '.jpg')); return f.mtimeMs < began || f.size < 40000; } catch { return true; } }); if (bad.length) stop('these did not come out: ' + bad.join(', ')); console.log(names.length + ' pictures of the game');
if (pick.includes('studio')) {
  await lock({ quiet: true, maxWaitMs: 2400000 }); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  for (const [n, w, h, q, secs] of [['20-studio-wide', 1920, 1080, 'last=1200&speed=8&sock=12', 6], ['21-studio-house', 1920, 1080, 'last=1200&speed=8&sock=4', 5.5], ['22-studio-earlier', 1920, 1080, 'last=7200&speed=8&sock=40', 10], ['23-studio-phone', 1170, 2532, 'last=1200&speed=8&sock=12', 6]]) {
    const p = await (await b.newContext({ viewport: w < h ? { width: 390, height: 844 } : { width: 1920, height: 1080 }, deviceScaleFactor: w < h ? 3 : 1 })).newPage(); p.on('pageerror', e => console.log(n, e.message));
    try { await p.goto(`http://localhost:5225/studio/?harness=1&replay=1&${q}`); await p.waitForSelector('body[data-ready]', { timeout: 60000 }); await p.evaluate(s => { for (let k = 0; k < s * 30; k++) __studio.step(1 / 30); }, secs); await p.screenshot({ path: path.join(out, n + '.jpg'), type: 'jpeg', quality: 94 }); console.log(n); } catch (e) { console.log(n, 'did not come out:', e.message.slice(0, 200)); } await p.context().close(); }
  await b.close(); unlock();
}
process.exit(0);
