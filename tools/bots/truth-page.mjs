// The print against the landing in the real page, with real touch input, plus pictures of the ring and the lazy players.
//   node tools/bots/truth-page.mjs [url]      results: .tmp/truth/page.json, sheet: .tmp/truth/sheet.jpg
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { lock, unlock } from '../browser-lock.mjs';
import { judge } from './truth.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(ROOT, '.tmp', 'truth');
const URL_ = (process.argv[2] || 'http://127.0.0.1:5220/') + '?harness=1';
await lock();
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const W = 390, H = 844, home = { x: W / 2, y: H * 0.74 }; let at = { ...home };
const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page);
page.on('pageerror', e => { errors.push(e.message); console.log('pageerror', e.message); }); page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('console', m.text().slice(0, 200)); });
await page.goto(URL_, { timeout: 90000 }); await page.waitForFunction(() => window.__tiptoe?.ready, null, { timeout: 240000 });
let held = Date.now();
async function breathe() { if (Date.now() - held < 20000) return; unlock(); await new Promise(r => setTimeout(r, 1500)); await lock({ quiet: true }); held = Date.now(); }
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
const press = async () => { at = { ...home }; await touch('touchStart', [{ ...at, id: 1 }]); };
const move = async (x, y) => { at = { x, y }; await touch('touchMove', [{ x, y, id: 1 }]); };
const release = () => touch('touchEnd', []);
const S = (sec, draw = false) => page.evaluate(([sec, draw]) => { let n = Math.max(1, Math.round(sec * 60)); while (n--) window.__tiptoe.step(1 / 60, draw); }, [sec, draw]);

await page.evaluate(() => {
  const T = window.__tiptoe; window.__bag = [];
  T.onFrame = (dt, s, events) => { for (const e of events) if (e.type === 'land' || e.type === 'wake') window.__bag.push({ ...e, mask: s.mask }); };
  T.scene.traverse(o => { const u = o.material?.uniforms; if (u?.wEar && u?.wDropB) window.__U = u; });
});
const look = goal => page.evaluate(goal => {
  const T = window.__tiptoe, s = T.state, pr = (x, z) => { const v = new T.THREE.Vector3(x, 0, z).project(T.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; };
  return { s: { phase: s.phase, sneeze: s.sneeze, up: s.up, falling: s.falling, y: s.feet[s.active].y, airT: s.airT, active: s.active, feet: s.feet.map(f => ({ x: f.x, z: f.z })), drop: { x: s.drop.x, z: s.drop.z }, steps: s.steps, woken: s.woken, caught: s.caughts, district: s.district }, g: goal && pr(goal.x, goal.z), d: pr(s.drop.x, s.drop.z) };
}, goal);
const snap = when => page.evaluate(when => {
  const T = window.__tiptoe, s = T.state, U = window.__U;
  return { when, i: window.__bag.length, heard: s.heard, quiet: s.quiet, stir: [...s.stir], wakes: s.wakes, mask: s.mask, slip: s.slipping, drop: { x: s.drop.x, z: s.drop.z }, hits: s.hits.map(h => h.type + ':' + h.id).sort(), up: s.up,
    ring: U ? { radius: U.wEar.value.x, on: U.wDropB.value.x, hush: U.wHush.value.w } : null };
}, when);
async function outcome() {
  const bag = await page.evaluate(() => window.__bag), li = bag.findIndex(e => e.type === 'land'); if (li < 0) return null;
  const land = bag[li], wake = bag.slice(li).find(e => e.type === 'wake' && e.cause === 'step'), tw = bag.slice(0, li).map((e, i) => ({ e, i })).filter(x => x.e.type === 'wake' && x.e.people > 0);
  return { woke: land.woke + tw.reduce((n, x) => n + x.e.people, 0), landWoke: land.woke, landIds: wake ? wake.ids : [], twangs: tw.map(x => ({ i: x.i, people: x.e.people, ids: x.e.ids || [] })), far: wake ? wake.far : null, at: { x: land.x, z: land.z }, speed: land.speed, slip: land.stumble, surface: land.surface, mask: land.mask, hits: land.hits.map(h => h.type + ':' + h.id).sort() };
}
const pictures = [];
async function picture(label) {
  await S(1 / 60, true);
  const p = await snap(label), r = await look(); const [x, y] = r.d;
  const clip = { x: Math.max(0, Math.min(W - 250, x - 125)), y: Math.max(0, Math.min(H - 300, y - 150)), width: 250, height: 300 };
  const jpg = (await page.screenshot({ type: 'jpeg', quality: 85, clip, scale: 'css' })).toString('base64');
  pictures.push({ n: pictures.length + 1, label, heard: +p.heard.toFixed(1), quiet: p.quiet, wakes: p.wakes, ring: p.ring && { radius: +p.ring.radius.toFixed(1), on: +p.ring.on.toFixed(2), hush: +p.ring.hush.toFixed(2) }, jpg });
}

// ---- landings
const landings = [];
let seed = 12345; const rnd = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
for (let i = 0; i < 6 && (await look()).s.phase === 'title'; i++) { await press(); await release(); await S(1, true); }
for (let d = 0; d < 5; d++) {
  await page.evaluate(d => window.__tiptoe.sim.teleport(d), d); await S(3, true); await page.waitForTimeout(400); await S(1, true);
  let got = 0;
  for (let tries = 0; tries < 12 && got < 4; tries++) {
    await breathe(); let s = (await look()).s;
    if (s.phase !== 'play') { await S(2, true); continue; }
    if (s.sneeze > 0) { await press(); await S(3, true); await release(); await S(0.3); continue; }
    await S(0.5); await page.evaluate(() => { window.__bag.length = 0; }); await press(); await S(0.2); ({ s } = await look());
    if (!s.up) { await release(); await S(0.3); continue; }
    const st = s.feet[1 - s.active], goal = await page.evaluate(([st, r]) => { const near = window.__tiptoe.map.pads.filter(p => p.z > st.z + 10 && p.z < st.z + 55); return r[0] < 0.5 && near.length ? { x: near[Math.floor(r[1] * near.length)].x, z: near[Math.floor(r[1] * near.length)].z } : { x: st.x + (r[1] - 0.5) * 60, z: st.z + 15 + r[2] * 40 }; }, [st, [rnd(), rnd(), rnd()]]);
    const hover = 0.6 + rnd() * 2.2;
    for (let k = 0; k < 40; k++) {
      const r = await look(goal); if (!r.s.up || r.s.airT > hover) break;
      const to = [at.x + (r.g[0] - r.d[0]) * 0.5, at.y + (r.g[1] - r.d[1]) * 0.5], from = { ...at };
      for (let j = 1; j <= 6; j++) await move(from.x + (Math.min(W - 8, Math.max(8, to[0])) - from.x) * j / 6, from.y + (Math.min(H - 8, Math.max(8, to[1])) - from.y) * j / 6);
      await S(0.15);
    }
    const want = pictures.length < 10 && got < 2, samples = [];
    await S(0.1, true); samples.push(await snap('held, at release'));
    if (want) await picture('held');
    await release(); await S(1 / 30); samples.push(await snap('just let go'));
    const feather = d % 2 === 0 && got === 1; let pressedAgain = false, half = false, late = false, y0 = (await look()).s.y;
    for (let k = 0; k < 400; k++) {
      s = (await look()).s; if (!s.up || s.phase !== 'play') break;
      if (feather && !pressedAgain && s.falling && s.y < y0 * 0.3) { pressedAgain = true; samples.length = 0; await press(); await S(0.12); await release(); await S(1 / 30, true); samples.push(await snap('just let go')); if (pictures.length < 10) await picture('after a catch'); continue; }
      if (!half && s.falling && s.y < y0 * 0.55) { half = true; samples.push(await snap('half way')); if (want && got === 1 && pictures.length < 10) await picture('half way'); }
      if (!late && s.falling && s.y < 4) { late = true; samples.push(await snap('last moment')); }
      await S(1 / 30);
    }
    await S(0.2, true);
    const out = await outcome(); if (!out) continue;
    got++; landings.push({ district: d, n: got, samples: samples.filter(p => p.up), out, recaught: pressedAgain });
  }
}

// ---- the lazy players, by real touches, first district
const lazy = {};
for (const [name, go] of [['rapid clicks', async () => { for (let i = 0; i < 60; i++) { await press(); await S(0.1); await release(); await S(0.1); } }],
  ['hold and release, no aiming', async () => { for (let i = 0; i < 16; i++) { await breathe(); const s = (await look()).s; if (s.phase !== 'play') { await S(2, true); continue; } await press(); await S(1.2); await release(); await S(1.6); } }]]) {
  await page.evaluate(() => { const T = window.__tiptoe; T.sim.restart(); T.sim.teleport(0); }); await S(3, true);
  for (let i = 0; i < 4 && (await look()).s.phase === 'title'; i++) { await press(); await release(); await S(1, true); }
  const a = (await look()).s; await go(); await S(2, true); const b = (await look()).s;
  lazy[name] = { steps: b.steps - a.steps, woken: b.woken - a.woken, caught: b.caught - a.caught };
}

// ---- contact sheet
const sheet = await context.newPage();
await sheet.setViewportSize({ width: 1250, height: 660 });
await sheet.setContent('<body style="margin:0;background:#000;color:#fff;font:12px sans-serif;display:grid;grid-template-columns:repeat(5,250px)">' + pictures.map(p => `<div style="position:relative;height:330px"><img src="data:image/jpeg;base64,${p.jpg}" style="display:block"><div style="padding:2px 4px">${p.n}. ${p.label}: heard ${p.heard}, quiet ${p.quiet}, wakes ${p.wakes}<br>ring uniform r ${p.ring?.radius}, shown ${p.ring?.on}, hush ${p.ring?.hush}</div></div>`).join('') + '</body>');
fs.mkdirSync(OUT, { recursive: true }); await sheet.screenshot({ path: path.join(OUT, 'sheet.jpg'), type: 'jpeg', quality: 85, fullPage: true, scale: 'css' });
await browser.close(); unlock();

const verdicts = landings.flatMap(l => l.samples.map(p => ({ ...judge(p, l.out), district: l.district, n: l.n, quiet: p.quiet, promised: p.wakes })));
const ringWrong = landings.flatMap(l => l.samples.filter(p => p.ring && ((p.quiet && p.ring.radius > 0.6) || (p.heard > 0 && (p.ring.radius <= 0 || p.ring.on < 0.15)))).map(p => ({ district: l.district, n: l.n, when: p.when, heard: +p.heard.toFixed(1), quiet: p.quiet, radius: +p.ring.radius.toFixed(1), shown: +p.ring.on.toFixed(2) })));
const res = { url: URL_, landings: landings.length, samples: verdicts.length, quiet: verdicts.filter(v => v.quiet).length, quietLies: verdicts.filter(v => v.quietLie), noiseEmpty: verdicts.filter(v => v.noiseEmpty).length, exact: verdicts.filter(v => v.off === 0).length, within3: verdicts.filter(v => Math.abs(v.off) <= 3).length, wrong: verdicts.filter(v => v.off), ringWrong, lazy, pictures: pictures.map(({ jpg, ...p }) => p), errors: errors.slice(0, 5) };
fs.writeFileSync(path.join(OUT, 'page.json'), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res));
