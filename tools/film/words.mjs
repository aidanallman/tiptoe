// Draws the words of the film as see-through pictures, fifteen a second, in the game's own hand. words(list, dir, scale) -> [{ dir, n }]
import { chromium } from 'playwright-core'; import fs from 'node:fs'; import path from 'node:path'; import { lock, unlock } from '../browser-lock.mjs';
export const RATE = 15;
export async function words(list, dir, scale = 1, url = 'http://127.0.0.1:5220/') {
  fs.rmSync(dir, { recursive: true, force: true }); await lock({ quiet: true, maxWaitMs: 2400000 }); const t0 = Date.now(), b = await chromium.launch({ channel: 'chrome', headless: true }), p = await (await b.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5 * scale })).newPage(), out = [];
  p.on('pageerror', e => console.log('words', e.message)); await p.goto(url + 'tools/film/cards.html'); await p.waitForFunction('window.ready', null, { timeout: 60000 });
  for (const [i, w] of list.entries()) { const d = path.join(dir, String(i).padStart(2, '0')), n = Math.ceil(w.secs * RATE); fs.mkdirSync(d, { recursive: true }); await p.evaluate(w => card(w), w); for (let k = 0; k < n; k++) { await p.evaluate(t => draw(t), k / RATE + .001); await p.screenshot({ path: path.join(d, `w-${String(k).padStart(3, '0')}.png`), omitBackground: true, animations: 'allow' }); } out.push({ dir: d, n }); }
  await b.close(); unlock(); out.ms = Date.now() - t0; return out;
}
