// Proves the rig: bots play through real input and the measured facts go to notes/JUDGE-RIG-PROOF.md.
// node tools/judge/prove.mjs <phone|desktop|realtime>   then the report holds every part run so far.
// Exit 0: every claim true and every part present. 1: a claim is false. 2: parts still to run.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { play } from '../bots/bots.mjs';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(ROOT, '.tmp', 'judge');
const PARTS = { phone: ['careful', 'stomper', 'sleeper', 'ghost', 'button-masher'], desktop: ['careful', 'stomper', 'sleeper', 'ghost', 'button-masher', 'keys'], realtime: ['stepped', 'real'] };
const part = process.argv[2];
if (part && !PARTS[part]) { console.error('part is phone, desktop or realtime'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const file = p => path.join(OUT, `prove-${p}.json`), read = p => { try { return JSON.parse(fs.readFileSync(file(p), 'utf8')); } catch { return null; } };

if (part) {
  const rows = read(part)?.rows || [], only = process.argv[3];          // a third word re-runs one bot
  for (const name of PARTS[part]) {
    if (only && name !== only) continue;
    const r = part === 'realtime' ? { ...await play('careful', 'desktop', { steps: 5, realtime: name === 'real' }), bot: name } : await play(name, part);
    console.log(`${part} ${name}: ${r.steps} steps, moved ${r.moved}, ${r.phase}, caught ${r.caught}, ${r.trusted} trusted events, ${r.wallSeconds} s`);
    const i = rows.findIndex(x => x.bot === name); r.at = new Date().toISOString(); if (i < 0) rows.push(r); else rows[i] = r;
    fs.writeFileSync(file(part), JSON.stringify({ rows }, null, 1));
  }
}

const commit = (() => { try { return fs.readFileSync(path.join(os.homedir(), '.tiptoe-build', 'round1-commit.txt'), 'utf8').trim(); } catch { return 'unknown'; } })();
const phone = read('phone')?.rows, desktop = read('desktop')?.rows, real = read('realtime')?.rows;
const bots = [...(phone || []), ...(desktop || [])], claims = [], missing = [];
for (const [p, list] of Object.entries(PARTS)) { const have = (p === 'phone' ? phone : p === 'desktop' ? desktop : real) || []; for (const n of list) if (!have.some(r => r.bot === n)) missing.push(`${p} ${n}`); }
const of = name => bots.filter(r => r.bot === name), say = r => `${r.device} ${r.bot}`;
const claim = (text, rows, test, fact) => { if (!rows.length) return; const bad = rows.filter(r => !test(r)); claims.push({ text, ok: !bad.length, facts: rows.map(r => `${say(r)} ${fact(r)}`).join('; ') }); };
claim('Inputs reach the game', bots.filter(r => ['careful', 'stomper', 'keys'].includes(r.bot)), r => r.trusted > 0 && r.steps > 0, r => `${r.trusted} events, ${r.steps} steps`);
claim('The state changes', [...of('careful'), ...of('button-masher'), ...of('keys')], r => r.steps > 0 && r.moved > 0, r => `moved ${r.moved}`);
claim('A run can succeed', of('careful'), r => r.home && r.phase === 'home', r => r.home ? `home in ${r.steps} steps` : `stopped in ${r.phase} after ${r.steps} steps`);
claim('A run can fail', of('stomper'), r => r.caught > 0, r => `caught ${r.caught}`);
claim('No input means no progress', of('sleeper'), r => r.trusted === 0 && r.steps === 0 && r.moved === 0 && r.phase === 'title', r => `${r.trusted} events, ${r.steps} steps, ${r.phase}`);
claim('Blocked input means no progress', of('ghost'), r => r.trusted > 0 && r.steps === 0 && r.moved === 0 && r.phase === 'title', r => `${r.trusted} events sent, ${r.steps} steps, ${r.phase}`);

const mean = a => a.reduce((x, y) => x + y, 0) / a.length, f2 = v => v.toFixed(3);
let clock = null;
if (real?.length === 2) {
  const [a, b] = ['stepped', 'real'].map(n => real.find(r => r.bot === n));
  const m = r => ({ n: r.falls.length, fall: mean(r.falls.map(x => x.fall)), loud: mean(r.falls.map(x => x.loud)), speed: mean(r.falls.map(x => x.speed)) });
  clock = { a: m(a), b: m(b) };
  const ok = a.steps >= 5 && b.steps >= 5 && Math.abs(clock.a.fall - clock.b.fall) / clock.a.fall < 0.1 && Math.abs(clock.a.loud - clock.b.loud) < 0.05;
  claims.push({ text: 'The stepped clock behaves like the real clock', ok, facts: `fall ${f2(clock.a.fall)} s against ${f2(clock.b.fall)} s, loudness ${f2(clock.a.loud)} against ${f2(clock.b.loud)}` });
}

const row = r => `| ${r.bot} | ${r.device} | ${r.trusted} | ${r.steps} | ${r.moved} | ${r.phase} | ${r.caught} | ${r.woken} | ${r.home ? 'yes' : 'no'} |`;
const md = ['# Judge rig proof', '',
  `Measured by \`tools/judge/prove.mjs\` on ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC. Bots send only the arcade's input commands (real CDP touch, mouse and keyboard events). Build played: the frozen copy of commit ${commit} (\`node tools/judge/freeze.mjs\` refreshes it). Machine load at write time: ${os.loadavg()[0].toFixed(0)}.`, '',
  '| bot | device | trusted events seen by page | steps | ground covered | final phase | times caught | people woken | reached home |', '|---|---|---|---|---|---|---|---|---|', ...bots.map(row), '',
  'Ground covered is how far the leading foot got past its starting point, in world units.', '',
  ...(clock ? ['## Stepped clock against real clock (desktop, 5 careful steps each)', '', '| clock | landings | mean fall, release to touchdown (game s) | mean loudness 0 to 1 | mean touchdown speed |', '|---|---|---|---|---|',
    ...[['stepped', clock.a], ['real', clock.b]].map(([n, c]) => `| ${n} | ${c.n} | ${f2(c.fall)} | ${f2(c.loud)} | ${c.speed.toFixed(1)} |`), ''] : []),
  '## Verdicts', '', ...claims.map(c => `- **${c.ok ? 'TRUE' : 'FALSE'}**: ${c.text}. ${c.facts}.`),
  ...(missing.length ? ['', `Not run yet: ${missing.join(', ')}.`] : []), ''].join('\n');
fs.writeFileSync(path.join(ROOT, 'notes', 'JUDGE-RIG-PROOF.md'), md);
for (const c of claims) console.log(`${c.ok ? 'TRUE ' : 'FALSE'} ${c.text}`);
if (missing.length) console.log('not run yet: ' + missing.join(', '));
process.exit(claims.some(c => !c.ok) ? 1 : missing.length ? 2 : 0);
