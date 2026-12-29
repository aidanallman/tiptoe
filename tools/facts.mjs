// Prints every number the fact sheet uses, read from git and the logs. Nothing here is typed in by hand.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
const sh = (c) => execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
const root = new URL('..', import.meta.url); process.chdir(decodeURIComponent(root.pathname));
const log = sh("git log --reverse --format=%h%x09%aI%x09%s").split('\n').map((l) => l.split('\t'));
const files = sh('git ls-files').split('\n').filter((f) => !f.startsWith('docs/') && fs.existsSync(f));
const group = { game: /^(src\/|index\.html)/, 'live view': /^(studio\/|tools\/studio)/, 'tests, bots, judges and film tools': /^(tools|dev|bin)\// };
const code = /\.(js|mjs|py|html|css|sh|glsl)$/;
const lines = {};
for (const f of files) {
  if (!code.test(f)) continue;
  const g = Object.entries(group).find(([, r]) => r.test(f))?.[0] ?? 'other';
  const n = fs.readFileSync(f, 'utf8').split('\n').filter((l) => l.trim()).length;
  (lines[g] ??= { files: 0, lines: 0 }).files++; lines[g].lines += n;
}
const t = JSON.parse(fs.readFileSync(fs.existsSync('.tmp/studio/totals.json') ? '.tmp/studio/totals.json' : 'studio/totals.json', 'utf8'));
const agents = Object.entries(t.agents);
const sum = (k) => agents.reduce((a, [, v]) => a + (v[k] || 0), 0);
const rounds = {};
for (const r of ['round1', 'round2', 'round3', 'round4']) { const p = `tools/judge/panels/${r}/summary.json`; if (fs.existsSync(p)) { const s = JSON.parse(fs.readFileSync(p)); rounds[r] = { judges: s.judges, game: s.game, live: s.live_view }; } }
const size = sh("du -sk docs | cut -f1");
console.log(JSON.stringify({
  commits: log.length, first: log[0], last: log.at(-1),
  linesOfCodeWithoutBlanks: lines, total: Object.values(lines).reduce((a, v) => a + v.lines, 0),
  agentsInLog: agents.map(([k]) => k), toolCalls: sum('tools'), toolErrors: sum('errors'), outputTokens: sum('output'),
  publishedKB: +size, rounds,
}, null, 1));
