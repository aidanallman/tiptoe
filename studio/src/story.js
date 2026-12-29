// The real night. Reads both logs (live from the server, or as plain files) and hands events out in order as the scene clock passes them.
import { BASE } from './signs.js';
// one sentence, no paths: people read this on a phone
export function firstWords(s) { s = String(s || '').replace(/(?:[\w.-]+\/)+([\w.-]+)/g, '$1').replace(/\s+/g, ' ').trim(); const P = s.split(/(?<=[.!?])\s+(?=[A-Z0-9])/); let o = P[0]; if (o.length < 34 && P[1] && (o + ' ' + P[1]).length <= 82) o += ' ' + P[1]; o = o.replace(/[:]$/, ''); if (o.length > 82) { const c = Math.max(...[', ', '; ', ': ', ' and ', ' but ', '. '].map(q => o.lastIndexOf(q, 80))); o = (c > 28 ? o.slice(0, c) : o.slice(0, o.lastIndexOf(' ', 78))).replace(/[,;:.]$/, '') + '...'; } return o.replace(/[,;:]$/, ''); }
export class Story {
  constructor() { this.ev = []; this.i = 0; this.seen = new Set(); }
  add(lines) { let late = false; for (const l of lines) { if (this.seen.has(l)) continue; let e; try { e = JSON.parse(l); } catch { continue; } this.seen.add(l); e.ms = Date.parse(e.t); if (!e.ms || !e.who) continue; const L = this.ev; if (L.length && L[L.length - 1].ms > e.ms) late = true; L.push(e); } if (late) { const head = this.ev.slice(0, this.i), tail = this.ev.slice(this.i).sort((a, b) => a.ms - b.ms); this.ev = this.i ? head.concat(tail) : tail; } }
  get next() { return this.i < this.ev.length ? this.ev[this.i].ms : null; }
  take(T, fn) { while (this.i < this.ev.length && this.ev[this.i].ms <= T) fn(this.ev[this.i++]); }
  async load(live) {
    if (live && !window.STUDIO_BASE) try { await new Promise((ok, no) => { const s = new EventSource(new URL('../live', BASE)); let first = true; s.addEventListener('history', m => { this.add(JSON.parse(m.data)); if (first) { first = false; ok(); } }); s.addEventListener('more', m => this.add(JSON.parse(m.data))); s.onerror = () => { if (first) { s.close(); no(new Error('no live feed')); } }; }); return true; } catch {}
    for (const f of ['events.jsonl', 'activity.jsonl']) { const r = await fetch(BASE + f); if (r.ok) this.add((await r.text()).split('\n').filter(Boolean)); } this.ev.sort((a, b) => a.ms - b.ms); return false;
  }
}
const nice = { 'DESIGN.md': 'the big plan', 'PROGRESS.md': 'the progress notes', 'package.json': 'the recipe', 'MUM.md': 'the note about Mum' }, f = e => nice[e.file] || e.file, cap = s => s[0].toUpperCase() + s.slice(1);
const rows = { giant: 'rows knitted', sound: 'lines scored', city: 'lines painted', gameplay: 'lines hammered in', studio: 'lines nailed on', director: 'lines penned', cinema: 'lines drawn', interface: 'cogs turned' };
export function words(e, room) { // what they are doing, in plain words
  if (room === 'tester') { const w = { run: 'Having a go', test: 'Having a go', look: 'Looking closely', read: 'Reading the rules', write: 'Making notes', edit: 'Making notes', search: 'What does this do?' }[e.kind]; if (w) return [w, '']; }
  switch (e.kind) {
    case 'write': return e.file ? [`Making ${f(e)}`, e.add > 9 ? `${e.add} ${rows[room] || 'new lines'}` : ''] : ['Writing it down', '']; case 'edit': if (room === 'tester') return ['Making notes', '']; return [e.file ? `Fixing ${f(e)}` : 'Fixing a bit', ''];
    case 'read': return [e.file ? `Reading ${f(e)}` : 'Reading up', '']; case 'look': return ['Checking the picture', '']; case 'test': return ['Running the tests', '']; case 'run': return [e.file ? `Trying ${f(e)}` : 'Trying something', ''];
    case 'search': return ['Where did I put it?', '']; case 'commit': return ['That one is a keeper', '']; case 'wait': return ['Waiting my turn', '']; case 'message': return [e.to ? `Note for ${cap(e.to)}` : 'Sending a note', '']; case 'spawn': return [e.to ? `Come in, ${cap(e.to)}!` : 'We need a hand', '']; case 'error': return ['Oops', '']; case 'start': return ['Hello!', '']; case 'finish': return ['Off to bed', ''];
  } return ['', '']; }
