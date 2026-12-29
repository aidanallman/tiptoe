// The photographs for the shop window: sixteen of the game, four of the live view. node tools/film/stills.mjs [--full] [--url which build] [names]
// Drafts go to deliverables/draft/screenshots/, with --full to deliverables/screenshots/ at one and a half times the detail, shrunk.
import { chromium } from 'playwright-core'; import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { film } from './capture.mjs'; import { lock, unlock } from '../browser-lock.mjs'; import { STILLS } from './shots.mjs';
const A = process.argv.slice(2), full = A.includes('--full'), i = A.indexOf('--url'), url = i < 0 ? 'http://127.0.0.1:5220/' : A[i + 1], root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = path.join(root, 'deliverables', full ? 'screenshots' : 'draft/screenshots'), pick = A.filter((a, k) => !a.startsWith('--') && k !== i + (i < 0 ? 99 : 1)); fs.mkdirSync(out, { recursive: true });
const names = Object.keys(STILLS).filter(n => !pick.length || pick.some(p => n.includes(p))); if (names.length) await film(names, { ss: full ? 1.5 : 1, url, photos: out });
if (!pick.length || pick.includes('studio')) {
  await lock({ quiet: true, maxWaitMs: 2400000 }); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  for (const [n, w, h, q, secs] of [['20-studio-wide', 1920, 1080, 'last=1200&speed=8&sock=12', 6], ['21-studio-house', 1920, 1080, 'last=1200&speed=8&sock=4', 5.5], ['22-studio-earlier', 1920, 1080, 'last=7200&speed=8&sock=40', 10], ['23-studio-phone', 1170, 2532, 'last=1200&speed=8&sock=12', 6]]) {
    const p = await (await b.newContext({ viewport: w < h ? { width: 390, height: 844 } : { width: 1920, height: 1080 }, deviceScaleFactor: w < h ? 3 : 1 })).newPage(); p.on('pageerror', e => console.log(n, e.message));
    try { await p.goto(`http://localhost:5225/studio/?harness=1&replay=1&${q}`); await p.waitForSelector('body[data-ready]', { timeout: 60000 }); await p.evaluate(s => { for (let k = 0; k < s * 30; k++) __studio.step(1 / 30); }, secs); await p.screenshot({ path: path.join(out, n + '.jpg'), type: 'jpeg', quality: 94 }); console.log(n); } catch (e) { console.log(n, 'did not come out:', e.message.slice(0, 200)); } await p.context().close(); }
  await b.close(); unlock();
}
execFileSync('sh', ['-c', `cd "${out}" && ls *.jpg | wc -l`], { stdio: 'inherit' }); process.exit(0);
