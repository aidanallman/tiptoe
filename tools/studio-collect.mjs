// The studio's ears. Tails the agents' own transcripts and writes tiny, sanitised, PUBLIC events to studio/activity.jsonl.
//   node tools/studio-collect.mjs            rebuild from the transcripts, then keep following them
//   node tools/studio-collect.mjs --once     rebuild and stop
// The transcripts folder comes from TIPTOE_SESSION or the git-ignored studio/local.json {"session": "..."}.
//
// Privacy: an event is built from nothing, field by field, through emit(). Every field has a shape it must match.
// Command text, prompts, messages, thoughts, paths and tool output are looked at to pick a `kind` and are then forgotten.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto';
import { execFile, execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Written live behind .tmp/ (off the synced Desktop); a snapshot goes into studio/ every 15 minutes, for the repo and the published replay.
const LIVE = path.join(REPO, '.tmp/studio'), SNAP = path.join(REPO, 'studio'); const OUT = path.join(LIVE, 'activity.jsonl'), TOTALS = path.join(LIVE, 'totals.json'), SHOTS = path.join(LIVE, 'shots');
let base = process.env.TIPTOE_SESSION; if (!base) try { base = JSON.parse(fs.readFileSync(path.join(REPO, 'studio/local.json'), 'utf8')).session; } catch {}
if (!base) { console.error('Set TIPTOE_SESSION or studio/local.json'); process.exit(1); }
base = base.replace(/^~(?=\/)/, os.homedir());
const PARENT = base + '.jsonl', SUBS = path.join(base, 'subagents'), DIRECTOR = 'juno';

// ---------- the only shapes that may leave this file
const KINDS = new Set(['start', 'finish', 'write', 'edit', 'read', 'run', 'test', 'look', 'search', 'think', 'message', 'spawn', 'commit', 'wait', 'ok', 'error']);
const FILE = /^[A-Za-z0-9_][A-Za-z0-9_.-]{0,46}\.(js|mjs|json|jsonl|md|html|css|glsl|png|jpg|webp|svg|mp3|wav|ogg|m4a|mp4|txt|sh|woff2)$/;
const NAME = /^([a-z]{2,12}|panel-[a-h])$/, CAST = /^[A-Z][A-Za-z'-]{1,11}$/, SHOT = /^[0-9a-f]{12}\.jpg$/;
const ROLES = [['gameplay', /gameplay|feel/i], ['city', /city|light|mist|world/i], ['giant', /giant/i], ['sound', /music|sound|audio/i], ['studio', /live view|studio/i],
  ['cinema', /cinema|film|video|trailer|clip|edit/i], ['interface', /interface|\bui\b|hud|title/i], ['tester', /test|robot|qa|play|review|check/i], ['judge', /judge|critic|jury/i]];
// second net: anything that smells of this machine or its owner is dropped, even if it has the right shape
const priv = new Set([os.userInfo().username, path.basename(os.homedir()), os.hostname().split('.')[0]]);
for (const k of ['user.name', 'user.email']) try { for (const w of execFileSync('git', ['config', k], { cwd: REPO, encoding: 'utf8' }).trim().split(/[\s@.]+/)) if (w.length > 3) priv.add(w); } catch {}
const smells = s => [...priv].some(p => p.length > 3 && s.toLowerCase().includes(p.toLowerCase()));
const int = (v, max) => Number.isFinite(v) && v > 0 ? Math.min(Math.round(v), max) : undefined;

let sink = [], total = {};
function emit(t, who, kind, x = {}) {
  const ms = Date.parse(t); if (!Number.isFinite(ms) || !NAME.test(who) || !KINDS.has(kind)) return;
  const e = { t: new Date(ms).toISOString(), who, kind };
  if (x.n) e.n = int(x.n, 1e6);
  if (x.of && KINDS.has(x.of)) e.of = x.of;
  if (x.file && FILE.test(x.file) && !smells(x.file)) e.file = x.file;
  if (x.add) e.add = int(x.add, 99999);
  if (x.ms) e.ms = int(x.ms, 36e5);
  if (x.to && NAME.test(x.to)) e.to = x.to;
  if (x.role && ROLES.some(r => r[0] === x.role)) e.role = x.role;
  if (x.cast) { const c = x.cast.filter(n => CAST.test(n) && !smells(n)).slice(0, 5); if (c.length) e.cast = c; }
  if (x.shot && SHOT.test(x.shot)) e.shot = x.shot;
  sink.push(e);
}

// ---------- understanding, locally
function repoFile(p, cwd) { // -> basename, or nothing at all
  if (!p || /[$*?`{}<>|]/.test(p)) return; p = p.replace(/^['"]|['"]$/g, '').replace(/^~(?=\/)/, os.homedir());
  const f = path.resolve(cwd || REPO, p); if (!f.startsWith(REPO + path.sep)) return;
  const rel = path.relative(REPO, f); if (/(^|\/)(node_modules|\.git)(\/|$)/.test(rel) || rel === 'studio/local.json') return;
  const b = path.basename(f); return FILE.test(b) ? { name: b, abs: f, rel } : undefined;
}
const IMG = /\.(png|jpe?g|webp)$/i;
function bash(cmd, cwd) { // -> [{kind, file, add}], most telling thing first
  const out = [], bodies = []; cmd = String(cmd || '').replace(/\\\n/g, ' ');
  const lines = cmd.split('\n'), keep = [];
  for (let i = 0; i < lines.length; i++) { keep.push(lines[i]); const m = /<<-?\s*(['"]?)(\w+)\1/.exec(lines[i]); if (!m) continue;
    const s = i + 1; let j = s; while (j < lines.length && lines[j].trim() !== m[2]) j++; bodies.push({ head: lines[i], text: lines.slice(s, j).join('\n'), n: j - s }); i = j; }
  const sh = keep.join('\n'); const cd = /(?:^|&&|;|\n)\s*cd\s+("[^"]+"|'[^']+'|[^\s;&]+)/.exec(sh); if (cd) cwd = path.resolve(cwd, cd[1].replace(/^['"]|['"]$/g, '').replace(/^~(?=\/)/, os.homedir()));
  const P = `("[^"]+"|'[^']+'|[^\\s;&|()<>]+)`, all = (re, s) => [...s.matchAll(re)];
  for (const b of bodies) { const m = new RegExp(`(>>?|\\btee\\s+(?:-a\\s+)?)\\s*${P}`).exec(b.head.replace(/<<.*$/, m0 => m0.replace(/^<<-?\s*\S+/, '')) + ' '); const f = m && repoFile(m[2], cwd);
    if (f) { out.push({ kind: m[1] === '>>' ? 'edit' : 'write', file: f.name, add: b.n }); continue; }
    if (/\.write\(|write_text|writeFileSync|appendFileSync/.test(b.text)) { const seen = new Set(); for (const q of all(/['"]([\w./ -]+\.(?:m?js|md|html|css|json|glsl))['"]/g, b.text)) { const g = repoFile(q[1], cwd); if (g && fs.existsSync(g.abs)) seen.add(g.name); }
      const L = [...seen].slice(0, 3); L.forEach(n => out.push({ kind: 'edit', file: n, add: Math.ceil(b.n / L.length) })); } }
  for (const m of all(new RegExp(`\\b(?:sed\\s+-i|perl\\s+-\\w*i\\w*)[^\\n;&|]*?\\s${P}(?=\\s*(?:$|[\\n;&|]))`, 'g'), sh)) { const f = repoFile(m[1], cwd); if (f) out.push({ kind: 'edit', file: f.name }); }
  if (/tools\/[\w-]*shot[\w-]*\.mjs|screencapture/.test(sh)) out.push({ kind: 'look' });
  if (/node\s+--test|npm\s+(run\s+)?test|tools\/tests\/|\.test\.m?js/.test(sh)) out.push({ kind: 'test' });
  if (/\bgit\b[^\n;&|]*\bcommit\b/.test(sh)) out.push({ kind: 'commit' });
  if (out.length) return out.slice(0, 4);
  if (/gpu-lock/.test(sh) && /while|until|sleep/.test(sh) || /^\s*sleep\s/.test(sh)) return [{ kind: 'wait' }];
  if (/say\.mjs/.test(sh) && !/&&|\n/.test(sh.trim().replace(/^cd[^&]*&&/, ''))) return []; // the studio log speaks for itself
  if (/(^|[\n;&|]\s*)(node|python3?|npx|npm|esbuild|ffmpeg|bash|sh)\s/.test(sh)) { const m = new RegExp(`\\b(?:node|python3?|bash|sh)\\s+(?:--?[\\w=-]+\\s+)*${P}`).exec(sh); const f = m && repoFile(m[1], cwd); return [{ kind: 'run', file: f && f.name }]; }
  if (/(^|[\n;&|]\s*)(grep|rg|find|ls)\s/.test(sh) && !/(^|[\n;&|]\s*)(cat|sed|head|tail)\s/.test(sh)) return [{ kind: 'search' }];
  if (/(^|[\n;&|]\s*)(cat|sed|head|tail|less|wc)\s/.test(sh)) { const f = all(new RegExp(P, 'g'), sh).map(m => /\.\w+['"]?$/.test(m[1]) && repoFile(m[1], cwd)).find(Boolean); return [{ kind: 'read', file: f && f.name }]; }
  return [{ kind: 'run' }];
}
let thumbs = Promise.resolve();
function shot(f, t, who) { // a small copy of a picture an agent is looking at, only from this repo, only if it is still the same picture
  if (!f || !IMG.test(f.name)) return; const id = crypto.createHash('sha1').update(who + t).digest('hex').slice(0, 12) + '.jpg', dst = path.join(SHOTS, id);
  if (fs.existsSync(dst)) return id;
  try { const age = Date.parse(t) - fs.statSync(f.abs).mtimeMs; if (age < -3000 || age > 9e5) return; } catch { return; }
  const keep = path.join(SHOTS, '.' + id + path.extname(f.name)); try { fs.copyFileSync(f.abs, keep); } catch { return; }
  thumbs = thumbs.then(() => new Promise(r => execFile('ffmpeg', ['-v', 'error', '-y', '-i', keep, '-frames:v', '1', '-map_metadata', '-1', '-vf', "scale='if(gt(iw,ih),420,-2)':'if(gt(iw,ih),-2,420)'", '-q:v', '6', dst], () => { fs.rmSync(keep, { force: true }); r(); })));
  return id;
}
const roleOf = d => /^Judges?\s/.test(d) ? 'judge' : (ROLES.find(r => r[1].test(d.split(':').slice(1).join(':'))) || [])[0];
// the five made-up people a judge panel plays come from the public cast list in this repo, first names only
const castOf = who => { const m = /^panel-([a-h])$/.exec(who); if (!m) return; try { return JSON.parse(fs.readFileSync(path.join(REPO, 'tools/judge/panels/people.json'), 'utf8'))[m[1].toUpperCase()].people.map(p => p.split(',')[0].trim()); } catch {} };
const nameOf = d => { const pn = /^Judges? panel ([A-H])\b/i.exec(String(d || '')); if (pn) return 'panel-' + pn[1].toLowerCase(); const m = /^(?:Judge\s+)?([A-Z][a-z]{1,11})\b/.exec(String(d || '')); return m ? m[1].toLowerCase() : undefined; };

class Tail { // one transcript
  constructor(file, who, role) { this.file = file; this.who = who; this.role = role; this.pos = 0; this.rest = ''; this.open = new Map(); this.n = 0; this.begun = false; this.done = false; this.msgs = new Set(); }
  read() { let st; try { st = fs.statSync(this.file); } catch { return; } if (st.size <= this.pos) return;
    const fd = fs.openSync(this.file, 'r'), buf = Buffer.alloc(st.size - this.pos); fs.readSync(fd, buf, 0, buf.length, this.pos); fs.closeSync(fd);
    const cut = buf.lastIndexOf(10); if (cut < 0) return; this.pos += cut + 1;
    for (const l of buf.subarray(0, cut).toString('utf8').split('\n')) { let d; try { d = JSON.parse(l); } catch { continue; } this.row(d); } }
  row(d) {
    const who = this.who, t = d.timestamp; if (!t || (d.type !== 'assistant' && d.type !== 'user')) return;
    if (!this.begun) { this.begun = true; emit(t, who, 'start', { role: this.role, cast: castOf(who) }); }
    const T = total[who] ||= { tools: 0, errors: 0, written: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }, m = d.message || {}, C = Array.isArray(m.content) ? m.content : [];
    if (d.type === 'user') { for (const c of C) if (c.type === 'tool_result') { const o = this.open.get(c.tool_use_id); if (!o) continue; this.open.delete(c.tool_use_id);
        const ms = Date.parse(t) - o.at; if (c.is_error) T.errors++; emit(t, who, c.is_error ? 'error' : 'ok', { n: o.n, of: o.kind, ms }); } return; }
    if (m.id && m.usage) { this.use ||= new Map(); const u = m.usage, now = [u.input_tokens | 0, u.output_tokens | 0, u.cache_read_input_tokens | 0, u.cache_creation_input_tokens | 0], was = this.use.get(m.id) || [0, 0, 0, 0];
      T.input += now[0] - was[0]; T.output += now[1] - was[1]; T.cacheRead += now[2] - was[2]; T.cacheWrite += now[3] - was[3]; this.use.set(m.id, now); }
    for (const c of C) {
      if (c.type === 'thinking') { this.done = false; if (!(d.thinkingDurationMs <= 5)) emit(t, who, 'think', { ms: d.thinkingDurationMs }); }
      if (c.type !== 'tool_use') continue; this.done = false; T.tools++; const i = c.input || {}, n = ++this.n; let ev = [];
      const f = repoFile(i.file_path, REPO), L = s => String(s || '').split('\n').length;
      switch (c.name) {
        case 'Write': ev = [{ kind: 'write', file: f && f.name, add: L(i.content) }]; break;
        case 'Edit': ev = [{ kind: 'edit', file: f && f.name, add: Math.max(1, L(i.new_string) - L(i.old_string)) }]; break;
        case 'Read': ev = [IMG.test(i.file_path || '') ? { kind: 'look', file: f && f.name, shot: shot(f, t, who) } : { kind: 'read', file: f && f.name }]; break;
        case 'Grep': case 'Glob': case 'ToolSearch': case 'WebSearch': case 'WebFetch': ev = [{ kind: 'search' }]; break;
        case 'Bash': ev = bash(i.command, d.cwd || REPO); break;
        case 'Agent': case 'Task': ev = [{ kind: 'spawn', to: nameOf(i.description), role: roleOf(String(i.description || '')) }]; break;
        case 'SendMessage': ev = [{ kind: 'message', to: whoIs(i.to) }]; break;
        case 'Monitor': ev = [{ kind: 'wait' }]; break;
        default: ev = [{ kind: 'run' }];
      }
      for (const e of ev) { if (e.kind === 'write' || e.kind === 'edit') T.written += e.add | 0; emit(t, who, e.kind, { ...e, n }); }
      if (ev.length) this.open.set(c.id, { n, kind: ev[0].kind, at: Date.parse(t) });
    }
    if (m.stop_reason === 'end_turn' && !this.done && C.some(c => c.type === 'text')) { this.done = true; emit(t, who, who === DIRECTOR ? 'wait' : 'finish'); }
  }
}
const tails = new Map(), ids = new Map(), used = new Set([DIRECTOR]);
const whoIs = to => { const s = String(to || '').toLowerCase(); return ids.get(s) || (used.has(s) ? s : undefined); };
function discover() {
  if (!tails.has(PARENT) && fs.existsSync(PARENT)) tails.set(PARENT, new Tail(PARENT, DIRECTOR));
  let L = []; try { L = fs.readdirSync(SUBS).filter(f => /^agent-\w+\.meta\.json$/.test(f)); } catch {}
  const fresh = []; for (const f of L) { const id = f.slice(6, -10), j = path.join(SUBS, `agent-${id}.jsonl`); if (tails.has(j) || !fs.existsSync(j)) continue;
    let d; try { d = JSON.parse(fs.readFileSync(path.join(SUBS, f), 'utf8')); } catch { continue; } if ((d.spawnDepth || 1) > 1) { tails.set(j, { read() {} }); continue; } fresh.push({ id, j, d: String(d.description || ''), at: fs.statSync(j).birthtimeMs }); }
  for (const a of fresh.sort((x, y) => x.at - y.at)) { const who = nameOf(a.d) || 'helper'; ids.set(a.id.toLowerCase(), who); used.add(who); tails.set(a.j, new Tail(a.j, who, roleOf(a.d))); }
}
function sweep() { discover(); for (const t of tails.values()) t.read(); const L = sink.sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0); sink = []; return L; }
const text = L => L.map(e => JSON.stringify(e) + '\n').join('');
const count = () => { const o = { updated: new Date().toISOString(), agents: total }; fs.writeFileSync(TOTALS + '.tmp', JSON.stringify(o, null, 1) + '\n'); fs.renameSync(TOTALS + '.tmp', TOTALS); };

// one collector at a time, so nothing is ever told twice
const PID = path.join(REPO, '.tmp/studio-collect.pid'), once = process.argv.includes('--once');
if (!once) { let p = 0; try { p = +fs.readFileSync(PID, 'utf8'); process.kill(p, 0); } catch { p = 0; } if (p && p !== process.pid) { console.log('already running'); process.exit(0); }
  fs.mkdirSync(path.dirname(PID), { recursive: true }); fs.writeFileSync(PID, String(process.pid)); }
fs.mkdirSync(SHOTS, { recursive: true }); fs.mkdirSync(path.join(SNAP, 'shots'), { recursive: true });
for (const f of fs.readdirSync(path.join(SNAP, 'shots'))) if (SHOT.test(f) && !fs.existsSync(path.join(SHOTS, f))) fs.copyFileSync(path.join(SNAP, 'shots', f), path.join(SHOTS, f)); // .tmp was emptied: the repo remembers
if (!fs.existsSync(OUT) && fs.existsSync(path.join(SNAP, 'activity.jsonl'))) fs.copyFileSync(path.join(SNAP, 'activity.jsonl'), OUT);
function snapshot() { count(); for (const f of ['activity.jsonl', 'totals.json']) fs.copyFileSync(path.join(LIVE, f), path.join(SNAP, f)); for (const f of fs.readdirSync(SHOTS)) if (SHOT.test(f) && !fs.existsSync(path.join(SNAP, 'shots', f))) fs.copyFileSync(path.join(SHOTS, f), path.join(SNAP, 'shots', f)); }
const all = sweep(); let old = []; try { old = fs.readFileSync(OUT, 'utf8').trim().split('\n'); } catch {}
if (all.length >= old.length * .8) { fs.writeFileSync(OUT + '.tmp', text(all)); fs.renameSync(OUT + '.tmp', OUT); } // same night, retold with today's rules
else { const last = JSON.parse(old.at(-1)).t; fs.appendFileSync(OUT, text(all.filter(e => e.t > last))); }
await thumbs; snapshot(); console.log(new Date().toISOString(), 'backfilled', all.length, 'events from', tails.size, 'transcripts');
if (!once) { let k = 0; setInterval(() => { try { const L = sweep(); if (L.length) fs.appendFileSync(OUT, text(L)); if (++k % 40 === 0) count(); if (k % 600 === 0) snapshot(); } catch (e) { console.log(new Date().toISOString(), 'hiccup', e.code || e.name); } }, 1500); }
