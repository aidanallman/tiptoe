// Studio log: node tools/say.mjs <who> <start|note|done|blocked|unblocked|handoff> "text" [--to name]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const a = process.argv.slice(2); const i = a.indexOf('--to'); let to; if (i >= 0) { to = a[i + 1]; a.splice(i, 2); }
const [who, type, ...rest] = a; const ok = ['start', 'note', 'done', 'blocked', 'unblocked', 'handoff', 'hello', 'bye'];
if (!who || !ok.includes(type)) { console.error('usage: say.mjs <who> <' + ok.join('|') + '> "text" [--to name]'); process.exit(1); }
const f = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'studio', 'events.jsonl');
const e = { t: new Date().toISOString(), src: 'say', who: who.toLowerCase(), type, text: rest.join(' ').slice(0, 160) }; if (to) e.to = to.toLowerCase();
fs.appendFileSync(f, JSON.stringify(e) + '\n');
