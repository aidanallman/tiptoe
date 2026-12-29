// Plays the real game page for a while with real presses and listens to what actually comes out of the speakers' tap.
// node tools/audio/live.mjs [seconds]
import { chromium } from 'playwright-core'; import { lock } from '../browser-lock.mjs';
const sec = +(process.argv[2] || 14); await lock();
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage({ viewport: { width: 640, height: 400 } });
p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.log('[' + m.type() + ']', m.text().slice(0, 300)); }); p.on('pageerror', e => console.log('[pageerror]', e.message));
try {
  await p.goto((process.env.URL || 'http://127.0.0.1:5220') + '/?q=low' + (process.env.NIGHT ? '&night=' + process.env.NIGHT : '')); await p.waitForFunction('window.__tiptoe?.ready', null, { timeout: 90000 });
  const st = () => p.evaluate(() => { const a = __tiptoe.views.audio; return { grey: !!a.grey, ctx: a.engine?.ctx?.state || 'none', running: a.running, broken: __tiptoe.broken.audio || null, phase: __tiptoe.state.phase }; });
  console.log('before any press', await st()); await p.waitForTimeout(800); await p.mouse.move(320, 200); await p.mouse.down(); await p.mouse.up(); await p.evaluate(() => __tiptoe.views.audio.ready); await p.waitForTimeout(300); console.log('after the first press', await st());
  await p.evaluate(() => { const a = __tiptoe.views.audio, c = a.engine.ctx, n = c.createAnalyser(); n.fftSize = 32768; a.engine.bus.out.connect(n); const d = new Float32Array(32768); window.tap = () => { n.getFloatTimeDomainData(d); let s = 0, k = 0; for (const v of d) { s += v * v; k = Math.max(k, Math.abs(v)); } return { rms: +(10 * Math.log10(s / d.length + 1e-12)).toFixed(1), peak: +k.toFixed(3), voices: a.engine.live.size, snoring: a.city.snoring, bar: a.music.bar }; }; });
  const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { await p.mouse.down(); await p.waitForTimeout(900); await p.mouse.up(); await p.waitForTimeout(1500); console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', JSON.stringify(await p.evaluate(() => ({ steps: __tiptoe.state.steps, noise: Math.round(__tiptoe.state.noise), ...tap() })))); }
  console.log('files:', await p.evaluate(() => performance.getEntriesByType('resource').filter(r => /mp3/.test(r.name)).map(r => r.name.split('/').pop())), 'decoded', await p.evaluate(() => ['cello@69', 'mumsnore', 'rain'].map(k => k + ' ' + __tiptoe.views.audio.engine.has(k)).join(', ')));
  await p.evaluate(() => __tiptoe.views.audio.setMuted(true)); await p.waitForTimeout(1200); console.log('muted', await p.evaluate(() => tap())); await p.evaluate(() => __tiptoe.views.audio.setMuted(false));
  await p.evaluate(() => { __tiptoe.pause(true); }); await p.waitForTimeout(6000); console.log('unmuted, game paused 6 s', await p.evaluate(() => tap()));
  await p.evaluate(() => { __tiptoe.pause(false); return __tiptoe.views.audio.engine.ctx.suspend(); }); await p.mouse.down(); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(500); console.log('context suspended, then a press', await st(), 'frame ms', await p.evaluate(() => +(1000 / __tiptoe.info().fps).toFixed(1)));
} finally { await b.close(); }
