// Is anything private in the public logs? Private words are asked of this machine at run time, never written here. Exit 1 if found.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), w = new Set([os.userInfo().username, path.basename(os.homedir()), os.hostname().split('.')[0]]);
for (const k of ['user.name', 'user.email']) try { const v = execFileSync('git', ['config', k], { cwd: R, encoding: 'utf8' }).trim(); w.add(v); v.split(/[\s@.]+/).forEach(x => w.add(x)); } catch {}
const words = [...w].filter(x => x.length > 3 && !/^(gmail|users|noreply|github|local|localhost|macbook)$/i.test(x));
const shapes = [['absolute path', /\/(Users|home|private|var|tmp|Library)\//], ['home path', /~\//], ['email', /[\w.+-]+@[\w-]+\.\w+/], ['key', /\b(sk-|ghp_|gho_|xox|AKIA|Bearer )/], ['session id', /[0-9a-f]{8}-[0-9a-f]{4}-/], ['web address', /https?:\/\//]];
const allowed = new Set(['t', 'who', 'kind', 'n', 'of', 'file', 'add', 'ms', 'to', 'role', 'shot', 'cast']); let bad = 0;
const files = process.argv.slice(2).length ? process.argv.slice(2) : ['studio/activity.jsonl', 'studio/events.jsonl', 'studio/totals.json'];
for (const f of files) { let s; try { s = fs.readFileSync(path.resolve(R, f), 'utf8'); } catch { continue; } const L = s.trim().split('\n');
  L.forEach((l, i) => { const hit = words.some(x => l.toLowerCase().includes(x.toLowerCase())) ? 'private word' : (shapes.find(p => p[1].test(l)) || [])[0]; if (hit) { bad++; console.log(`${f}:${i + 1} ${hit}`); }
    if (f.endsWith('activity.jsonl')) for (const k of Object.keys(JSON.parse(l))) if (!allowed.has(k)) { bad++; console.log(`${f}:${i + 1} unexpected field`); } });
  console.log(`${f}: ${L.length} lines read`); }
console.log(bad ? bad + ' problems' : 'clean: no names, paths, emails, keys, ids or addresses'); process.exit(bad ? 1 : 0);
