// Screenshot any page with the real GPU. Usage:
// node tools/shot.mjs <url> <out.png> [--size 1280x720] [--mobile] [--wait 2000] [--eval "js"] [--frames 4 --every 500]
import { chromium } from 'playwright-core';
import { lock, unlock } from './browser-lock.mjs';
const a = process.argv.slice(2); const url = a[0], out = a[1];
const opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
const mobile = a.includes('--mobile'); const [w, h] = opt('size', mobile ? '390x844' : '1280x720').split('x').map(Number);
export const launch = () => chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
await lock(); const b = await launch(); const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
const p = await c.newPage(); p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.log('[' + m.type() + ']', m.text().slice(0, 600)); }); p.on('pageerror', e => console.log('[pageerror]', e.message, (e.stack||'').split('\n')[1]||''));
p.on('requestfailed', r => console.log('[failed]', r.url()));
await p.goto(url); await p.waitForTimeout(+opt('wait', 2000)); const ev = opt('eval'); if (ev) console.log('eval:', JSON.stringify(await p.evaluate(ev)));
const n = +opt('frames', 1), every = +opt('every', 500);
for (let i = 0; i < n; i++) { await p.screenshot({ path: n > 1 ? out.replace(/\.png$/, '-' + i + '.png') : out }); if (i < n - 1) await p.waitForTimeout(every); }
await b.close(); unlock();
