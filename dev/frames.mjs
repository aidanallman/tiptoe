// Camera and motion pictures of the real game. One browser visit.
// node dev/frames.mjs out --alts A,B,C --moments held,fall,react --step 5     compares framings at one step
// node dev/frames.mjs out --strip 24 --every 0.1 --step 5 [--shape wide|tall] a strip of one full step at normal speed
import { chromium } from 'playwright-core'; import { lock } from '../tools/browser-lock.mjs';
const a = process.argv.slice(2), out = a[0], opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
await lock(); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
for (const [shape, w, h] of [['wide', 1280, 720], ['tall', 390, 844]]) {
  if (opt('shape') && opt('shape') !== shape) continue;
  const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => console.log('pageerror', e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.text().slice(0, 240)); });
  await p.goto(`http://127.0.0.1:5220/?harness=1&district=0&q=${opt('q', 'high')}`); await p.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 90000 }); await p.evaluate(() => __tiptoe.views.giant?.ready);
  const setup = (alt, step) => p.evaluate(([alt, step]) => { const T = __tiptoe; T.sim.setHeld(false); T.teleport(0); T.start(); T.step(0.05, false); const r = T.map.route, prev = r[step - 1], pp = r[step - 2]; const S = T.state;
    if (step > 1) { const d = T.map.districts.findIndex(d => prev.z < d.z1); T.teleport(Math.max(0, d)); S.feet[prev.foot].x = prev.x; S.feet[prev.foot].z = prev.z; const o = pp || T.map.spawn[1 - prev.foot]; S.feet[1 - prev.foot].x = o.x; S.feet[1 - prev.foot].z = o.z; S.active = 1 - prev.foot; } T.rig.snap(); T.step(1.2, false); }, [alt, step]);
  const lift = (step, secs) => p.evaluate(([step, secs]) => { const T = __tiptoe, r = T.map.route[step]; T.sim.setHeld(true); T.step(0.25, false); T.sim.aimTo(r.x, r.z); T.step(secs, true); }, [step, secs]);
  const step = +opt('step', 5), shot = n => p.screenshot({ path: `${out}-${shape}-${n}.png` });
  if (opt('strip')) {
    await setup(opt('alt'), step); const n = +opt('strip'), ev = +opt('every', 0.1); let released = false;
    for (let i = 0; i < n; i++) { const t = i * ev; if (i === 1) await p.evaluate(s => { const T = __tiptoe; T.sim.setHeld(true); }, step); if (Math.abs(t - 0.4) < ev / 2) await p.evaluate(s => { const T = __tiptoe, r = T.map.route[s]; T.sim.aimTo(r.x, r.z); }, step); if (t >= +opt('release', 1.2) && !released) { released = true; await p.evaluate(() => __tiptoe.sim.setHeld(false)); } await p.evaluate(e => __tiptoe.step(e), ev); await shot(String(i).padStart(2, '0')); }
  } else if (opt('tour')) for (const st of opt('tour').split(',').map(Number)) { await setup('', st); await lift(st, +opt('hold', 0.7)); await shot('t' + String(st).padStart(2, '0')); console.log(shape, st, JSON.stringify(await p.evaluate(() => [__tiptoe.state.hits.map(h => h.type), __tiptoe.info().calls, __tiptoe.info().triangles])));
  } else for (const alt of opt('alts', 'A').split(',')) {
    await setup(alt, step); await p.evaluate(() => __tiptoe.step(1 / 60)); if (opt('moments', '').includes('rest')) await shot(alt + '0rest'); await lift(step, 1.5); await shot(alt + '1held'); await p.evaluate(() => { const T = __tiptoe; T.sim.setHeld(false); T.step(0.95); }); await shot(alt + '2fall'); await p.evaluate(() => { const T = __tiptoe; let n = 0; while (T.state.up && n++ < 200) T.step(1 / 60, false); T.step(0.4); }); await shot(alt + '3react');
    console.log(shape, alt, JSON.stringify(await p.evaluate(() => { const T = __tiptoe, h = T.views.giant.headPos; return { head: [h.x | 0, h.y | 0, h.z | 0], stance: T.state.feet.map(f => [f.x | 0, f.z | 0]), info: T.info().calls, tris: T.info().triangles, broken: T.broken }; })));
  }
  await p.close();
}
await b.close();
