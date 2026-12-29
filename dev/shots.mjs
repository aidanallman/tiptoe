// Batch of looks at the city in one browser visit. node dev/shots.mjs <outdir> name [name...]   (views below). --mobile, --q=mid
import { chromium } from 'playwright-core'; import { lock, unlock } from '../tools/browser-lock.mjs';
const a = process.argv.slice(2), out = a[0], names = a.slice(1).filter(x => !x.startsWith('--')), mobile = a.includes('--mobile'), Q = (a.find(x => x.startsWith('--q=')) || '--q=high').slice(4), big = a.includes('--big'), extra = (a.find(x => x.startsWith('--x=')) || '--x=').slice(4);
const go = (d, sec = .4) => `W.sim.teleport(${d}); W.rig.snap(); W.run(${sec});`;
export const V = {
  title: `W.cam(); W.sim.toTitle(); W.rig.snap(); W.run(3);`,
  rest0: `W.cam(); ${go(0)}`, rest1: `W.cam(); ${go(1)}`, rest2: `W.cam(); ${go(2, 3)}`, rest3: `W.cam(); ${go(3)}`, rest4: `W.cam(); ${go(4)}`,
  held0: `W.cam(); ${go(0)} W.sim.setHeld(true); W.run(1.3); `, held1: `W.cam(); ${go(1)} W.sim.setHeld(true); W.run(1.3);`, held2: `W.cam(); ${go(2, 3)} W.sim.setHeld(true); W.run(1.3);`,
  bad0: `W.cam(); ${go(0)} W.sim.setHeld(true); W.run(.4); W.sim.aimTo(-40, 40); W.run(.9);`,
  stomp0: `W.cam(); W.sim.setHeld(false); ${go(0)} W.sim.setHeld(true); W.run(.4); W.sim.aimTo(-40, 40); W.run(1); W.sim.setHeld(false); W.run(2.2);`,
  wake: `W.sim.setHeld(false); W.cam(); ${go(0, 1)} W.world.wake(0, 40, 60, .9); W.run(1.5);`, wake2: `W.run(1.2);`, wake3: `W.run(5);`,
  caught: `W.cam(); W.sim.setHeld(false); ${go(0, 1)} W.world.wave(0, 40); W.run(2.2);`,
  street: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([6, 2.6, 70], [-3, 5, 20], 50); W.run(1);`, street2: `W.cam([-26, 2.4, 62], [-31, 4, 20], 50); W.run(.3);`,
  moon: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([4, 16, 130], [-10, 44, 0], 50); W.run(1);`,
  roofs: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([30, 26, 96], [-10, 4, 40], 40); W.run(1);`,
  canal: `W.sim.setHeld(false); W.sim.teleport(1); W.cam([4, 14, 440], [2, 2, 380], 48); W.run(1);`, canal2: `W.cam([20, 5, 372], [6, 3, 300], 50); W.run(.2);`,
  trams: `W.sim.setHeld(false); W.sim.teleport(2); W.cam([20, 13, 706], [-6, 5, 670], 45); W.run(4);`, clock: `W.cam([10, 18, 760], [-27, 20, 716], 50); W.run(.2);`,
  cat: `W.sim.setHeld(false); W.sim.teleport(0); W.cam([18, 3.4, 168], [14, 1.4, 160], 40); W.run(.5);`, hills: `W.sim.teleport(3); W.cam([30, 20, 920], [10, 2, 860], 46); W.run(.5);`, wash: `W.cam([20, 5, 958], [16, 4, 944], 50); W.run(.2);`,
};
const run = async () => {
  await lock(); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  try { const c = await b.newContext({ viewport: mobile ? { width: 390, height: 844 } : big ? { width: 1920, height: 1080 } : { width: 1280, height: 720 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile }), p = await c.newPage(); let n = 0; p.on('console', m => { if (['error', 'warning'].includes(m.type()) && n++ < 12) console.log('[' + m.type() + ']', m.text().slice(0, 1800)); }); p.on('pageerror', e => console.log('[pageerror]', e.message, (e.stack || '').split('\n').slice(1, 3).join('|')));
    await p.goto('http://127.0.0.1:5220/dev/world.html?hold&q=' + Q + extra); await p.waitForFunction('window.ready', null, { timeout: 90000 }).catch(e => console.log('not ready')); 
    for (const v of names) { const [k, js] = v.includes('=') ? [v.split('=')[0], v.slice(v.indexOf('=') + 1)] : [v, V[v]]; const i = await p.evaluate(`(() => { ${js}; return W.info(); })()`).catch(e => console.log(k, e.message.slice(0, 300))); console.log(k, JSON.stringify(i)); await p.screenshot({ path: out + '/' + k + (mobile ? '-m' : '') + '.png' }); }
  } finally { await b.close(); unlock(); }
}; await run();
