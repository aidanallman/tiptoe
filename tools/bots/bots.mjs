// The five players (and a keyboard one). Run one: node tools/bots/bots.mjs <careful|stomper|sleeper|ghost|button-masher|keys> <phone|desktop> [--realtime] [--steps n]
import { fileURLToPath } from 'node:url';
import { sit, report, begin, step, goodPlace, aHouse } from './lib.mjs';

export const BOTS = {
  async careful(B, { steps = 90 } = {}) {
    await begin(B); let shot = 0;
    for (let i = 0; i < steps + 20; i++) {
      const s = await step(B, goodPlace); if (s.phase === 'home' || s.steps >= steps) break;
      if (s.steps >= shot + 8) { shot = s.steps; await B.picture(); }
      if (i % 10 === 9) console.error(`  careful ${B.device}: ${s.steps} steps, district ${s.district}, caught ${s.caught}, noise ${s.noise}`);
    }
    if ((await B.look()).state.phase === 'home') await B.watch(10);
  },
  async stomper(B) {
    await begin(B);
    for (let i = 0; i < 40; i++) { const s = await step(B, aHouse, { look: 0.3, patient: false }); if (s.caught > 0) { await B.picture(); break; } if (s.phase === 'home') break; }
    await B.watch(3);
  },
  async sleeper(B) { for (let i = 0; i < 12; i++) { await B.watch(5); await B.look(); } },
  async ghost(B) {
    const p = B.home();
    await B.cmd('tap', [p.x, p.y], { then: 1 }); await B.cmd('tap', [p.x, p.y], { then: 1 });
    for (let i = 0; i < 5; i++) { await B.cmd('press', [p.x, p.y], { then: 0.6 }); await B.cmd('drag', [p.x + 60, p.y - 60, 0.5], { then: 0.5 }); await B.cmd('release', [], { then: 2 }); await B.look(); }
    await B.cmd('key', ['Space', 'down'], { then: 1 }); await B.cmd('key', ['Space', 'up'], { then: 2 }); await B.look();
  },
  async 'button-masher'(B, { seed = 5 } = {}) {
    let a = seed >>> 0; const rand = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = 0; i < 70; i++) { const { w, h } = B.size(); await B.cmd('tap', [rand() * w, rand() * h], { then: 0.2 + rand() * 1.2 }); if (i % 10 === 9) await B.look(); }
  },
  async keys(B) {
    for (let i = 0; i < 4 && (await B.look()).state.phase === 'title'; i++) { await B.cmd('key', ['Space', 'down'], { then: 0.1 }); await B.cmd('key', ['Space', 'up'], { then: 0.8 }); }
    for (let i = 0; i < 3; i++) { await B.cmd('key', ['Space', 'down'], { then: 0.6 }); await B.cmd('key', ['ArrowUp', 'down'], { then: 0.3 }); await B.cmd('key', ['ArrowUp', 'up'], { then: 0.2 }); await B.cmd('key', ['Space', 'up'], { then: 2.5 }); await B.look(); }
  },
};

export async function play(name, device, { realtime = false, ...o } = {}) {
  const t0 = Date.now(), B = await sit(`bot-${name}-${device}${realtime ? '-real' : ''}`, device, { realtime, blocked: name === 'ghost' });
  try { await BOTS[name](B, o); } catch (e) { await B.cmd('close').catch(() => {}); throw e; }
  const r = await report(B, name); r.realtime = realtime; r.wallSeconds = Math.round((Date.now() - t0) / 1000); return r;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), i = a.indexOf('--steps');
  if (!BOTS[a[0]]) { console.log('bots: ' + Object.keys(BOTS).join(', ')); process.exit(1); }
  console.log(JSON.stringify(await play(a[0], a[1] || 'phone', { realtime: a.includes('--realtime'), steps: i < 0 ? undefined : +a[i + 1] })));
}
