// The statue on the real clock: his line, Mum's line, how long it stands, what a press does, and the number afterwards. node dev/statue.mjs out-prefix
import { chromium } from 'playwright-core'; import { lock, unlock } from '../tools/browser-lock.mjs';
const out = process.argv[2] || '.tmp/statue'; let bad = 0; const ok = (y, ...a) => { if (!y) bad++; console.log(y ? 'ok ' : 'NO ', ...a); }; await lock(); setTimeout(() => { console.error('statue: gave up'); process.exit(2); }, 280000).unref();
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
for (const [name, w, h, m] of [['phone', 390, 844, 1], ['laptop', 1280, 720, 0]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: m ? 2 : 1, isMobile: !!m, hasTouch: !!m })).newPage(); p.setDefaultTimeout(90000); p.on('pageerror', e => ok(false, name, e.message));
  await p.goto('http://127.0.0.1:5220/?q=' + (m ? 'low' : 'mid')); await p.waitForFunction('window.__tiptoe?.ready'); await p.evaluate('__tiptoe.start()'); await p.waitForTimeout(1500); const press = () => m ? p.touchscreen.tap(200, 300) : p.mouse.click(600, 300), lines = new Set();
  for (const round of [0, 1, 2, 3]) {
    await p.evaluate(`(()=>{const g=__tiptoe,L=window.__S={t0:performance.now()};g.state.woken+=21;g.state.noise=101;(function f(){const n=performance.now()-L.t0,q=s=>document.querySelector(s),ph=g.state.phase;if(ph==='caught')L.caught??=n;if(L.caught!=null&&!L.over){if(q('.tmum.on'))L.mum??=n;if(ph==='play'){L.over=n;L.woken=g.state.woken;L.count=q('.tcount').className+' '+q('.tcount').textContent}}if(!L.over)requestAnimationFrame(f)})()})()`);
    await p.waitForFunction('__S.caught!=null'); let when = 0;
    if (round < 2) { await p.waitForFunction('__S.mum'); await p.waitForTimeout(700); lines.add(await p.evaluate('document.querySelector(".tmum").textContent')); const r = await p.evaluate(`(()=>{const a=document.querySelector('.tmum b').getBoundingClientRect(),c=+getComputedStyle(document.querySelector('.tcap')).opacity;return {in:a.left>=0&&a.right<=innerWidth&&a.bottom<=innerHeight,cap:c}})()`); ok(r.in && r.cap < .05, name, 'Mum fits and has the floor', JSON.stringify(r)); await p.screenshot({ path: `${out}-${name}-${round}.png` }); }
    else { await p.waitForFunction(`__tiptoe.state.phaseT>${round === 2 ? .7 : 1.6}`); when = await p.evaluate('performance.now()-__S.t0'); await press(); }
    await p.waitForFunction('__S.over'); const S = await p.evaluate('__S'), stood = (S.over - S.caught) / 1000;
    if (round < 2) ok(stood > 5.5, name, `stands ${stood.toFixed(2)} s, Mum after ${((S.mum - S.caught) / 1000).toFixed(2)} s:`, [...lines].at(-1)); else if (round === 2) ok(stood > 5, name, `a press after ${((when - S.caught) / 1000).toFixed(2)} s is too early: stands ${stood.toFixed(2)} s`); else ok(stood < 3.5, name, `a press after ${((when - S.caught) / 1000).toFixed(2)} s skips it: over at ${stood.toFixed(2)} s`);
    await p.waitForTimeout(500); const c = await p.evaluate(`(()=>{const e=document.querySelector('.tcount');return {on:e.classList.contains('on'),text:e.textContent,woken:__tiptoe.state.woken}})()`); ok(c.on && c.text.startsWith(c.woken.toLocaleString('en') + ' '), name, 'then the number is there:', c.text, c.on); if (round === 0) await p.screenshot({ path: `${out}-${name}-after.png` }); if (round < 2) ok([...lines].at(-1).includes(c.woken.toLocaleString('en')), name, 'and it is the number Mum said'); await p.waitForTimeout(700);
  }
  ok(lines.size === 2, name, 'she never says the same thing twice running'); await p.context().close();
}
await b.close(); unlock(); console.log(bad ? `${bad} PROBLEMS` : 'all well'); process.exit(bad ? 1 : 0);
