// Watches the real ending in the real page and prints which sound starts when, next to the film's own cuts.
// node tools/audio/ending.mjs [woken] [tap at, seconds since the last step]
import { chromium } from 'playwright-core'; import { lock } from '../browser-lock.mjs';
await lock(); const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
try {
  for (const job of process.argv.slice(2).length ? process.argv.slice(2) : ['80']) {
    const [woken, tap] = job.split(':').map(Number), p = await b.newPage({ viewport: { width: 640, height: 400 } }); p.on('pageerror', e => console.log('[pageerror]', e.message));
    await p.goto((process.env.URL || 'http://127.0.0.1:5220') + '/?q=low&district=4'); await p.waitForFunction('window.__tiptoe?.ready', null, { timeout: 90000 });
    await p.evaluate(async n => { const T = __tiptoe, a = T.views.audio; a.unlock(); await a.ready; const E = a.engine, play = E.play, log = window.heard = []; E.play = (k, o = {}) => { if (T.state.phase === 'home' && !/@/.test(k)) log.push([+(T.state.phaseT + (o.t ? o.t - E.now() : 0)).toFixed(2), k]); return play(k, o); };
      const { careful } = await import('/tools/tests/players.mjs'), B = careful({}); let i = 0; while (T.state.phase !== 'home' && i++ < 40000) { if (i % 4 === 0) B(T.sim); T.sim.tick(); T.sim.drain(); } T.state.woken = n; T.state.phaseT = 0; }, woken);
    if (tap) { await p.waitForFunction(t => __tiptoe.state.phaseT > t, tap); await p.mouse.click(320, 200); }
    await p.waitForFunction(() => __tiptoe.state.phaseT > 14, null, { timeout: 60000 });
    const r = await p.evaluate(() => ({ H: __tiptoe.views.hud.cinema.H, heard: window.heard, broken: __tiptoe.broken, note: !!document.querySelector('.tnote') })); console.log('woken', woken, tap ? 'tap at ' + tap : '', 'cuts', JSON.stringify(r.H), 'letter up', r.note, 'broken', JSON.stringify(r.broken)); console.log('  ' + r.heard.filter(x => x[0] > 4 && !/^snore/.test(x[1])).map(x => x.join(' ')).join(', ')); await p.close();
  }
} finally { await b.close(); }
