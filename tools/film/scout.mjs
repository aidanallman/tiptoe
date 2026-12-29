// Walks the shots without a browser: the real rules, the same hand, no picture. Says when the print is white and how every step lands, in about a second.
//   node tools/film/scout.mjs                every shot        node tools/film/scout.mjs demo city        just these
// trailer.mjs runs `promise()` before it films, so a change in the rules can never put a loud step under the word "Shhh."
import { buildMap } from '../../src/map/map.js'; import { createSim } from '../../src/core/sim.js'; import { SHOTS } from './shots.mjs'; import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, smooth = u => { u = clamp(u); return u * u * (3 - 2 * u); }, page = fs.readFileSync(fileURLToPath(new URL('./page.js', import.meta.url)), 'utf8');
/** The hand from page.js, word for word, holding a plain simulation. */
export function walk(name) {
  const shot = SHOTS[name], map = buildMap(7, { night: shot.at?.night || 1 }), sim = createSim(map), S = sim.state; let down = false;
  const R = { sim, S, map, T: { map, sim, teleport: d => sim.teleport(d) }, clamp, smooth, lerp: (a, b, u) => a + (b - a) * u, t: -99, log: [], hush: [] };
  const push = () => { sim.precise?.(down); sim.setHeld(down); }; R.press = () => { if (!down) { down = true; push(); } }; R.let = () => { if (down) { down = false; push(); } }; R.point = (x, z) => { if (S.up && down) sim.aimTo(x, z); };
  const T = R.T; new Function('R', 'S', 'T', 'smooth', 'clamp', page.slice(page.indexOf('R.wait = '), page.indexOf('R.go = ')))(R, S, T, smooth, clamp); R.go = d => { R.let(); T.teleport(d); };
  const tick = () => { sim.advance(1 / 60); for (const e of sim.drain()) if (R.t >= 0) R.log.push({ t: +R.t.toFixed(3), ...e }); };
  sim.start(); if (shot.at?.district !== undefined) sim.teleport(shot.at.district); sim.drain(); let n = 0;
  if (shot.before) for (const _ of shot.before(R)) { tick(); if (++n > 60000) throw new Error(name + ': the walk up to it never ends'); }
  R.t = 0; R.start = { look: S.cats.some(c => c.mode === 'look') || undefined, woken: S.woken, noise: S.noise, feet: S.feet.map(f => [Math.round(f.x), Math.round(f.z)]) }; const g = shot.play?.(R); let go = !!g, was = null;
  while (R.t < shot.secs) { if (go && g.next().done) go = false; tick(); R.t += 1 / 60; const q = S.up ? (S.quiet ? 'white' : 'amber') : 'down'; if (q !== was) R.hush.push([+R.t.toFixed(2), was = q, S.wakes || 0]); }
  return R;
}
/** What the film says out loud has to be so. Returns the list of broken promises. */
export function promise() {
  const bad = [], d = walk('demo'), l = d.log.find(e => e.type === 'land'), white = d.hush.filter(h => h[1] === 'white' && l && h[0] < l.t).at(-1), after = l && d.hush.some(h => h[1] === 'amber' && white && h[0] > white[0] && h[0] < l.t);
  if (!l || !l.silent || !l.unheard) bad.push('demo: the step under "Shhh." is not silent'); if (!white || after) bad.push('demo: the print does not stay white');
  if (walk('city').hush.some(h => h[1] === 'amber' && h[0] < 2.2)) bad.push('city: an amber print under "Wake nobody."');
  const has = (n, type) => walk(n).log.filter(e => e.type === type); if (has('stomp', 'squash').length < 2) bad.push('stomp: no houses under the sock'); if (!walk('cat').start.look || has('cat', 'cat').length || walk('cat').hush.some(h => h[1] === 'amber' && h[0] > .2 && h[0] < 2.2)) bad.push('cat: it does not look up, or it is trodden on');
  const c = has('caught', 'caught')[0]; if (!c || c.t > 2.7) bad.push('caught: the city does not wake on the first step'); if (!has('storm', 'flash').length) bad.push('storm: no lightning'); const h = walk('home'); if (!h.log.some(e => e.type === 'mum') || h.start.woken <= 130 || h.start.woken > 420) bad.push('home: Mum is not cross'); return bad;
}
if (process.argv[1] && pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url) {
  for (const n of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SHOTS).filter(n => SHOTS[n].at)) { const R = walk(n); console.log(`\n${n}  start ${JSON.stringify(R.start)}\n  print ${R.hush.map(h => h[1] + '@' + h[0] + (h[2] ? '(' + h[2] + ')' : '')).join(' ')}\n  ` + R.log.filter(e => !/^(clock|wind)$/.test(e.type)).map(e => e.type + '@' + e.t.toFixed(2) + (e.type === 'land' ? `[${Math.round(e.x)},${Math.round(e.z)} ${e.surface}${e.silent ? ' silent' : ''}${e.unheard ? ' unheard' : ''} woke ${e.woke}]` : e.type === 'caught' ? '!' : '')).join(' ').slice(0, 900)); }
  console.log('\npromises:', promise().join('; ') || 'kept');
}
