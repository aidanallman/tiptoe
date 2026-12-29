// Plays the real page with real mouse or touch in harness time and takes pictures. One browser visit for everything.
// node dev/walk.mjs out-prefix [--grey] [--district n] [--steps n] [--only wide|tall]
import { chromium } from 'playwright-core'; import { lock } from '../tools/browser-lock.mjs';
const a = process.argv.slice(2), out = a[0], opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
await lock(); setTimeout(() => { console.error('walk: gave up after 150 s'); process.exit(2); }, 150000).unref(); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
for (const [name, w, h, touch] of [['wide', 1280, 720, false], ['tall', 390, 844, true]]) {
  if (opt('only') && opt('only') !== name) continue;
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: touch, hasTouch: touch }), p = await c.newPage();
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/404/.test(m.text())) console.log(name, m.text().slice(0, 300)); }); p.on('pageerror', e => console.log(name, 'pageerror', e.message));
  await p.goto(`http://127.0.0.1:5220/?harness=1${a.includes('--grey') ? '&grey=1' : ''}${opt('q') ? '&q=' + opt('q') : ''}${opt('night') ? '&night=' + opt('night') : ''}`); await p.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 60000 });
  const S = (s) => p.evaluate(s => { __tiptoe.step(s); const x = __tiptoe.state; return { up: x.up, y: x.feet[x.active].y, vy: x.feet[x.active].vy, phase: x.phase, hits: x.hits.map(h => h.type), drop: x.drop, noise: x.noise, air: x.airT }; }, s), shot = n => p.screenshot({ path: `${out}-${name}-${n}.png` });
  const cdp = touch ? await c.newCDPSession(p) : null; let X = w / 2, Y = h * 0.62;
  const down = async () => touch ? cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: X, y: Y }] }) : (await p.mouse.move(X, Y), await p.mouse.down());
  const move = async (x, y) => { X = x; Y = y; return touch ? cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }) : p.mouse.move(x, y); };
  const up = async () => touch ? cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) : p.mouse.up();
  const scr = (x, z) => p.evaluate(([x, z]) => { const v = new __tiptoe.THREE.Vector3(x, 0, z).project(__tiptoe.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, [x, z]);
  await S(1); await shot('0title'); for (let i = 0; i < 4 && (await S(0.1)).phase === 'title'; i++) { await down(); await S(0.1); await up(); await S(3); } 
  if (opt('district')) { await p.evaluate(d => __tiptoe.teleport(d), +opt('district')); await S(1); }
  await shot('1rest'); const N = +opt('steps', 2);
  for (let i = 0; i < N; i++) {
    X = w * (touch ? 0.6 : 0.5); Y = h * (touch ? 0.8 : 0.62); await down(); let s = await S(0.7); for (let k = 0; !s.up && s.phase === 'play' && k < 6; k++) { if (k === 3) { await up(); await S(0.2); await down(); } s = await S(0.5); }
    const goal = await p.evaluate(() => { const T = __tiptoe, s = T.state, st = s.feet[1 - s.active]; let r = null, bd = 99; for (const q of T.map.route) { const d = Math.abs(q.z - st.z - 34); if (d < bd) { bd = d; r = q; } } return r; });
    for (let k = 0; k < 8; k++) { const [gx, gy] = await scr(goal.x, goal.z); if (touch) { const [dx, dy] = await scr(s.drop.x, s.drop.z); await move(X + (gx - dx) * 0.5, Y + (gy - dy) * 0.5); } else await move(gx, gy); s = await S(0.12); }
    if (i < 3) await shot(`2held${i}`); console.log(name, 'step', i, 'aim error', (s.drop.x - goal.x).toFixed(1), (s.drop.z - goal.z).toFixed(1), 'hits', s.hits.join(), 'hand', await p.evaluate(() => { const h = __tiptoe.views.hud; return (h.hand?.mode || 'away') + ' ' + Object.entries(h.learned || {}).filter(q => q[1]).map(q => q[0]).join('+'); })); await up(); s = await S(0.95); if (i < 3) await shot(`3fall${i}`); for (let k = 0; k < 20 && s.up; k++) s = await S(0.1); if (i < 3) await shot(`4land${i}`); await S(0.8);
  }
  if (a.includes('--bad')) { await p.evaluate(() => { const T = __tiptoe; T.sim.setHeld(true); T.step(0.8, false); const d = T.state.reach; T.sim.aimTo(d.x + (T.state.active ? -18 : 18), d.z + 4); }); await S(1); await shot('5bad'); await S(3.4); await shot('5wobble'); console.log(name, 'hits', JSON.stringify(await p.evaluate(() => [__tiptoe.state.hits, __tiptoe.state.clear, __tiptoe.state.wobble]))); await p.evaluate(() => __tiptoe.sim.setHeld(false)); await S(1.7); await shot('5squash'); }
  await shot('5end'); console.log(name, JSON.stringify(await p.evaluate(() => __tiptoe.info())));
  if (a.includes('--caught')) { await p.evaluate(() => { __tiptoe.state.noise = 101; }); await S(1.6); await shot('6caught'); }
  if (a.includes('--home')) { await p.evaluate(() => { __tiptoe.teleport(4); }); await S(1.5); await shot('7home'); for (let i = 0; i < 4; i++) { await p.evaluate(i => { const T = __tiptoe, r = T.map.route.slice(-4)[i]; T.sim.setHeld(true); T.step(0.6, false); T.sim.aimTo(r.x, r.z); T.step(1, false); T.sim.setHeld(false); T.step(2, false); }, i); } await S(0.1); await shot('8home'); await S(4.5); await shot('9home'); }
  await c.close();
}
await b.close();
