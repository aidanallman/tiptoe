// The last steps, played by hand: real touches on a phone shape, a real mouse on a laptop shape, nights 1 to 3.
// Every step from the garden gate on is steered left, right, too far and back. The print must follow, never go the other way, stay white, and the night must end at home.
//   node dev/door.mjs [address] [folder for pictures]        the address defaults to the dev server; give the release build's address to check that
import { chromium } from 'playwright-core'; import { lock, unlock } from '../tools/browser-lock.mjs';
const [, , base = 'http://127.0.0.1:5220/', out = ''] = process.argv; await lock(); let failed = 0;
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
for (const shape of ['phone', 'laptop']) for (const night of [1, 2, 3]) {
  if (process.env.ONLY && process.env.ONLY !== shape + night) continue; const touch = shape === 'phone', W = touch ? 390 : 1280, H = touch ? 844 : 720, c = await b.newContext({ viewport: { width: W, height: H }, isMobile: touch, hasTouch: touch }), p = await c.newPage(); let errors = 0; p.on('pageerror', e => { errors++; console.log('  page error', e.message); });
  await p.goto(`${base}?harness=1&q=mid&night=${night}`); await p.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 90000 }); await p.evaluate(() => { const T = __tiptoe; T.start(); T.step(.5, false); T.teleport(4); T.step(2, false); });
  const cdp = touch ? await c.newCDPSession(p) : null; let at = [0, 0];
  const put = async (type, x, y) => { at = [x, y]; if (touch) await cdp.send('Input.dispatchTouchEvent', { type: { down: 'touchStart', move: 'touchMove', up: 'touchEnd' }[type], touchPoints: type === 'up' ? [] : [{ x, y }] }); else if (type === 'move') await p.mouse.move(x, y); else if (type === 'down') { await p.mouse.move(x, y); await p.mouse.down(); } else await p.mouse.up(); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); };      // the browser hands moves over once a frame
  const look = s => p.evaluate(s => { const T = __tiptoe; T.step(s, false); const S = T.state, D = T.map.pads.find(q => q.type === 'step'), cam = T.rig.aimCamera(S), v = new T.THREE.Vector3(T.sim.aim.x, 0, T.sim.aim.z).project(cam); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight, quiet: S.quiet, up: S.up, phase: S.phase, hits: S.hits.length, z: Math.max(S.feet[0].z, S.feet[1].z), door: D.z, woken: S.woken, held: S.held }; }, s);
  let steps = 0, steered = 0, against = 0, dead = 0, loud = 0, apart = 0, s = await look(.1); const start = s.woken; let atGate = null;
  while (s.phase === 'play' && steps < 14) {
    const last = s.z > s.door - 78; if (last && atGate === null) atGate = s.woken; let x0 = touch ? 195 : Math.round(W / 2), y0 = touch ? 640 : 470; await put('down', x0, y0); s = await look(1); if (!s.up) { await put('up', x0, y0); s = await look(1); continue; } steps++;
    if (!last) { let k = 0; while (!s.quiet && k < 60) { const a = k * 2.4, r = 10 + k * 2.2; await put('move', x0 + Math.cos(a) * r, y0 + Math.sin(a) * r); s = await look(.25); k++; } }      // on the way to the gate: look for a white print, as anybody would
    else {
      steered++; if (!touch) { await put('move', x0, y0 + 9); x0 = Math.round(s.x); y0 = Math.round(s.y); } await put('move', x0, y0 - 9); await put('move', x0, y0); s = await look(.4); const home = { x: s.x, y: s.y }; let here = s;
      for (const [dx, dy] of [[-70, 0], [70, 0], [0, -70], [0, 70], [-170, 0], [60, 160]]) for (const dir of [1, -1]) { let went = 0; for (let k = 1; k <= 8; k++) { const u = dir > 0 ? k / 8 : 1 - k / 8; await put('move', x0 + dx * u, y0 + dy * u); s = await look(.05); const l = Math.hypot(dx, dy), m = ((s.x - here.x) * dx + (s.y - here.y) * dy) / l * dir; if (m < -1.2) { against++; if (process.env.TELL) console.log('   against', shape, night, steered, [dx, dy, dir, k].join(), m.toFixed(1), 'from', here.x | 0, here.y | 0, 'to', s.x | 0, s.y | 0); } went += m; if (!s.quiet || s.hits) loud++; here = s; } if (went < 4 && dir > 0) { dead++; if (process.env.TELL) console.log('   dead', shape, night, steered, [dx, dy].join(), 'print', here.x | 0, here.y | 0, 'press', x0, y0, 'foot z to the door', (s.door - s.z).toFixed(0)); } if (dir < 0) { s = await look(.3); here = s; apart = Math.max(apart, Math.hypot(s.x - home.x, s.y - home.y)); } }
      if (out) { await look(.05); await p.evaluate(() => __tiptoe.step(1 / 60)); await p.screenshot({ path: `${out}/${shape}-${night}-${steered}.png` }); }
    }
    await put('up', ...at); s = await look(1.6);
  }
  const ok = s.phase === 'home' && steered > 1 && !against && !loud && !errors && apart < 12 && s.woken === (atGate ?? s.woken) && dead <= steered * 2; if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${shape} night ${night}: ended ${s.phase}, steps steered from the gate on ${steered}, moves against the hand ${against}, drags that moved nothing ${dead} of ${steered * 6}, moments that were not white ${loud}, print to where it began after coming back ${apart.toFixed(1)} px, woken from the gate on ${s.woken - (atGate ?? s.woken)}`); await c.close();
}
await b.close(); await unlock?.(); process.exit(failed ? 1 : 0);
