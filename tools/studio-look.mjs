// Several looks at the live view in one browser visit. node tools/studio-look.mjs out-prefix WxH "query" t1,t2,t3   (seconds of scene time)
import { chromium } from 'playwright-core'; import { lock } from './browser-lock.mjs';
const [out, sz, q, ts] = process.argv.slice(2), [w, h] = sz.split('x').map(Number); await lock();
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/404/.test(m.text())) console.log(m.text().slice(0, 700)); }); p.on('pageerror', e => console.log('pageerror', e.message, (e.stack || '').split('\n')[1]));
await p.goto(`http://localhost:5225/studio/?harness=1&${q}`); await p.waitForSelector('body[data-ready]', { timeout: 60000 }).catch(() => console.log('never ready')); let at = 0;
for (const [i, T] of ts.split(',').map(Number).entries()) { const n = Math.round((T - at) * 30); at = T; const ms = await p.evaluate(async n => { const a = performance.now(); for (let i = 0; i < n; i++) { __studio.step(1 / 30); if (i % 30 === 29) await new Promise(r => setTimeout(r, 0)); } return performance.now() - a; }, n); await p.screenshot({ path: `${out}-${i}.png` }); if (!i) console.log(JSON.stringify(await p.evaluate(() => __studio.info())), 'ms/frame', (ms / n).toFixed(1)); }
await b.close();
