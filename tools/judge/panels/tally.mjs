// node tools/judge/panels/tally.mjs round1  : real averages from the judges' own files, nothing else
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const r = process.argv[2] || 'round1', dir = decodeURIComponent(new URL(`./${r}/`, import.meta.url).pathname);
const J = readdirSync(dir).filter(f => /^[A-Z]\w*\.json$/.test(f)).map(f => JSON.parse(readFileSync(dir + f, 'utf8')));
const avg = a => a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2) : null, med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const P = J.flatMap(j => j.people.map(p => ({ ...p, device: j.device, panel: j.panel }))), L = J.flatMap(j => j.live_view || []);
const keys = ['stop_scrolling', 'beauty', 'fun', 'clear_without_help', 'original', 'finished', 'would_share', 'overall'];
const out = { round: r, judges: P.length, panels: J.length, game: Object.fromEntries(keys.map(k => [k, avg(P.map(p => p[k]))])), median_overall: med(P.map(p => p.overall)), lowest: P.slice().sort((a, b) => a.overall - b.overall).slice(0, 6).map(p => `${p.name} ${p.age} (${p.device}) ${p.overall}: ${p.worst}`), phone: avg(P.filter(p => p.device === 'phone').map(p => p.overall)), laptop: avg(P.filter(p => p.device === 'laptop').map(p => p.overall)), would_quit: P.filter(p => !/^never/i.test(String(p.would_quit_at))).map(p => `${p.name}: ${p.would_quit_at}`),
  live_view: L.length ? { judges: L.length, ...Object.fromEntries(['fun_to_watch', 'understood', 'charm', 'overall'].map(k => [k, avg(L.map(p => p[k]))])) } : null };
writeFileSync(dir + 'summary.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
console.log('\nFIXES\n' + J.flatMap(j => j.top_fixes.map(f => `[${j.panel} s${f.severity}] ${f.what} @${f.where}: ${f.why}`)).join('\n') + '\n\nBUGS\n' + J.flatMap(j => (j.bugs || []).map(b => `[${j.panel}] ${b}`)).join('\n'));
