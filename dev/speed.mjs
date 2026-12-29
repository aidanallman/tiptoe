// Frame rate of the published build while it is really being played, real clock, every town. Prints the machine load beside each reading.
//   node dev/speed.mjs [address]
import os from 'node:os'; import { chromium } from 'playwright-core'; import { lock } from '../tools/browser-lock.mjs';
const base = process.argv[2] || 'https://aidanallman.github.io/tiptoe/'; await lock();
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
const cases = [['laptop 1440x900 at 2x', 1440, 900, 2, false, 1], ['big screen 1920x1080', 1920, 1080, 1, false, 1], ['phone 390x844 at 3x', 390, 844, 3, true, 1], ['phone, processor slowed 4 times', 390, 844, 3, true, 4]];
for (const [name, w, h, dpr, mobile, slow] of cases) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile }), all = [], per = [];
  for (const district of [0, 1, 2, 3]) {
    const p = await c.newPage(); p.on('pageerror', e => console.log('pageerror', e.message)); if (slow > 1) await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: slow });
    await p.goto(base + '?district=' + district); await p.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 90000 }); await p.waitForTimeout(2500);
    const T = await p.evaluate(async () => { const T = __tiptoe; if (T.state.phase === 'title') T.start(); await new Promise(r => setTimeout(r, 1500)); const gaps = []; let last = 0, run = true; const tick = t => { if (last) gaps.push(t - last); last = t; if (run) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
      const s0 = T.state.steps, wait = ms => new Promise(r => setTimeout(r, ms)); for (let i = 0; i < 4; i++) { const s = T.state, z = s.feet[1 - s.active].z, g = T.map.route.reduce((m, q) => Math.abs(q.z - z - 30) < Math.abs(m.z - z - 30) ? q : m); T.sim.setHeld(true); await wait(500); T.sim.aimTo(g.x, g.z); await wait(700); T.sim.setHeld(false); await wait(1900); }
      run = false; return { gaps, steps: T.state.steps - s0, quality: T.quality, load: T.renderer?.info?.render?.triangles }; });
    all.push(...T.gaps); const f = g => (1000 * g.length / g.reduce((a, x) => a + x, 0)).toFixed(1); per.push(`${f(T.gaps)} (${T.steps} steps)`); await p.close();
  }
  const s = [...all].sort((x, y) => x - y), q = k => s[Math.min(s.length - 1, Math.floor(k * s.length))].toFixed(1);
  console.log(`${name}: ${(1000 * all.length / all.reduce((a, x) => a + x, 0)).toFixed(1)} frames a second over ${all.length} frames; middle gap ${q(.5)} ms, slowest 1 in 100 ${q(.99)} ms, worst ${q(1)} ms, over 25 ms ${(100 * all.filter(x => x > 25).length / all.length).toFixed(2)}%; towns ${per.join(', ')}; load ${os.loadavg()[0].toFixed(1)}`); await c.close();
}
await b.close(); process.exit(0);
