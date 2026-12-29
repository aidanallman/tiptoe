// A few real pictures of each night: node dev/nights.mjs out-prefix [--nights 2,3] [--only wide|tall]
import { chromium } from 'playwright-core'; import { lock } from '../tools/browser-lock.mjs';
const a = process.argv.slice(2), out = a[0], opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
await lock(); setTimeout(() => { console.error('nights: gave up'); process.exit(2); }, 400000).unref(); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
for (const night of opt('nights', '2,3').split(',')) for (const [name, w, h] of [['wide', 1280, 720], ['tall', 390, 844]]) {
  if (opt('only') && opt('only') !== name) continue; const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => console.log(night, name, 'pageerror', e.message)); p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/404/.test(m.text())) console.log(night, name, m.text().slice(0, 300)); });
  await p.goto(`http://127.0.0.1:5220/?harness=1&district=0&q=mid&night=${night}`); await p.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 90000 }); await p.evaluate(() => __tiptoe.views.giant?.ready);
  for (const [d, n] of [[0, 2], [1, 3], [2, 2], [3, 3], [4, 2]]) {
    const r = await p.evaluate(([d, n]) => { const T = __tiptoe, S = T.state; T.teleport(d); T.step(1, false); const aim = () => { const st = S.feet[1 - S.active], q = T.map.route.filter(q => q.foot === S.active && q.z > st.z + 8)[0]; if (q) T.sim.aimTo(q.x, q.z); }; const walk = (s, h) => { T.sim.setHeld(h); for (let i = 0; i < s * 30; i++) { if (S.up) aim(); T.step(1 / 30, false); } }; for (let i = 0; i < n; i++) { walk(1.4, true); walk(2.6, false); } walk(1.5, true); T.step(1 / 60); return { night: S.night, phase: S.phase, hits: S.hits.map(h => h.type), wakes: S.wakes, prints: S.prints.length, wind: +S.weather.wind.toFixed(1), rumble: +S.weather.rumble.toFixed(2), broken: T.broken }; }, [d, n]);
    await p.waitForTimeout(500); await p.screenshot({ path: `${out}-${night}${name}-${d}.png` }); console.log(night, name, d, JSON.stringify(r)); await p.evaluate(() => { __tiptoe.sim.setHeld(false); __tiptoe.step(2, false); });
  }
  await p.close();
}
await b.close();
