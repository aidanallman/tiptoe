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
  wake: `W.sim.setHeld(false); W.cam(); ${go(0, 1)} W.world.wake(-10, 45, 55, .7); W.run(.7);`, wake2: `W.run(.45);`, wake3: `W.run(.5);`, wake4: `W.run(7);`,
  caught: `W.cam(); W.sim.setHeld(false); ${go(0, 1)} W.s.phase = 'caught'; W.s.phaseT = 0; W.world.wave(0, 40); W.run(.8);`, caught2: `W.run(.8);`, caught3: `W.run(.7);`,
  real0: `W.cam(); W.sim.setHeld(false); ${go(0, .6)} W.s.noise = 101; W.run(.7);`, real1: `W.run(.8);`, real2: `W.run(.7);`, real3: `W.run(1.6);`,
bad1: `W.cam(); W.sim.setHeld(false); ${go(0)} W.sim.setHeld(true); W.run(.4); for (let i = 0; i < 20; i++) { W.sim.aimTo(-12, 78); W.run(.03); }`, bad2: `W.sim.setHeld(false); W.run(.55);`, bad3: `W.run(.3);`, bad4: `W.run(.5);`, bad5: `W.run(.5);`,
  street: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([6, 2.6, 70], [-3, 5, 20], 50); W.run(1);`, street2: `W.cam([-26, 2.4, 62], [-31, 4, 20], 50); W.run(.3);`,
  moon: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([4, 16, 130], [-10, 44, 0], 50); W.run(1);`,
  roofs: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([30, 26, 96], [-10, 4, 40], 40); W.run(1);`,
  canal: `W.sim.setHeld(false); W.sim.teleport(1); W.cam([4, 14, 440], [2, 2, 380], 48); W.run(1);`, canal2: `W.cam([20, 5, 372], [6, 3, 300], 50); W.run(.2);`,
  trams: `W.sim.setHeld(false); W.sim.teleport(2); W.cam([20, 13, 706], [-6, 5, 670], 45); W.run(4);`, clock: `W.cam([10, 18, 760], [-27, 20, 716], 50); W.run(.2);`,
  hero: `W.sim.setHeld(false); W.sim.toTitle(); W.cam([-9, 2.6, 66], [4, 3, 50], 46); W.run(.5);`, hero2: `W.cam([-15, 2.2, 60], [-24, 3.4, 40], 50); W.run(.1);`, moonclose: `W.cam([0, 90, 150], [-24, 118, 0], 24); W.run(.1);`,
  home1: `W.sim.setHeld(false); W.sim.teleport(4); W.cam([-190, 96, 1080], [10, 80, 1185], 50); W.run(1);`, home2: `W.cam([-20, 30, 1080], [0, 74, 1210], 56); W.run(.1);`, home3: `W.world.home.setDoor(.5); W.world.home.setLamp(1); W.cam([30, 46, 1110], [-6, 84, 1210], 60); W.run(.1);`,
  cat: `W.sim.setHeld(false); W.sim.teleport(0); W.cam([18, 3.4, 168], [14, 1.4, 160], 40); W.run(.5);`, hills: `W.sim.teleport(3); W.cam([30, 20, 920], [10, 2, 860], 46); W.run(.5);`, wash: `W.cam([20, 5, 958], [16, 4, 944], 50); W.run(.2);`,
};
// cost of each part: triangles, draws, and milliseconds per frame with the queue flushed every frame
V.time = `(() => { const gl = W.renderer.getContext(), px = new Uint8Array(4), ts = [], cpu = []; for (let i = 0; i < 40; i++) { const t = performance.now(); W.frame(1 / 60); cpu.push(performance.now() - t); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); ts.push(performance.now() - t); } ts.sort((a, b) => a - b); cpu.sort((a, b) => a - b); W.perf = { median: +ts[20].toFixed(1), best: +ts[2].toFixed(1), cpu: +cpu[20].toFixed(1) }; })()`;
V.perf = `(() => { W.cam(); W.sim.setHeld(false); W.sim.teleport(0); W.rig.snap(); W.run(.5); const gl = W.renderer.getContext(), px = new Uint8Array(4), one = (n = 24) => { const ts = []; for (let i = 0; i < n; i++) { const t = performance.now(); W.frame(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); ts.push(performance.now() - t); } ts.sort((a, b) => a - b); return +ts[n >> 1].toFixed(1); };
  const o = { all: [one(), W.info().calls, W.info().tris] }, R = W.world.root, names = [...new Set(R.children.map(c => c.name || 'other'))]; for (const n of names) { const l = R.children.filter(c => (c.name || 'other') === n && c.visible); l.forEach(c => { c.visible = false; }); o[n] = [one(12), W.info().calls, W.info().tris]; l.forEach(c => { c.visible = true; }); } R.visible = false; o.giantOnly = [one(12), W.info().calls, W.info().tris]; R.visible = true; W.renderer.shadowMap.enabled = false; W.renderer.shadowMap.autoUpdate = false; o.noShadowUpdate = [one(12), W.info().calls, W.info().tris]; W.renderer.shadowMap.enabled = true; W.renderer.shadowMap.autoUpdate = true; W.perf = o; })()`;
const run = async () => {
  await lock(); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  try { const c = await b.newContext({ viewport: mobile ? { width: 390, height: 844 } : big ? { width: 1920, height: 1080 } : { width: 1280, height: 720 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile }), p = await c.newPage(); let n = 0; p.on('console', m => { if (['error', 'warning'].includes(m.type()) && n++ < 12) console.log('[' + m.type() + ']', m.text().slice(0, 1800)); }); p.on('pageerror', e => console.log('[pageerror]', e.message, (e.stack || '').split('\n').slice(1, 3).join('|')));
    await p.goto('http://127.0.0.1:5220/dev/world.html?hold&q=' + Q + extra); await p.waitForFunction('window.ready', null, { timeout: 90000 }).catch(e => console.log('not ready')); 
    for (const v of names) { const [k, js] = v.startsWith('t:') ? [v.replace(':', '-'), V[v.slice(2)] + ';' + V.time] : v.includes('=') ? [v.split('=')[0], v.slice(v.indexOf('=') + 1)] : [v, V[v]]; const i = await p.evaluate(`(() => { ${js}; return W.perf ? (console.warn(JSON.stringify(W.perf)), W.perf = null, W.info()) : W.info(); })()`).catch(e => console.log(k, e.message.slice(0, 300))); console.log(k, JSON.stringify(i)); await p.screenshot({ path: out + '/' + k + (mobile ? '-m' : '') + '.png' }); }
  } finally { await b.close(); unlock(); }
}; await run();
