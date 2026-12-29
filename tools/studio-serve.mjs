// The studio's front door: serves the repo on 5225 and streams both logs live. PORT=5225 node tools/studio-serve.mjs
//   GET /studio/          the page          GET /live   server-sent events: history first, then every new line
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), port = +(process.env.PORT || 5225);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jsonl': 'text/plain', '.md': 'text/plain' };
const logs = ['studio/events.jsonl', '.tmp/studio/activity.jsonl'].map(f => ({ f: path.join(root, f), pos: 0, ino: 0 })), rooms = new Set();
const lines = b => b.toString('utf8').split('\n').filter(Boolean);
const history = () => logs.flatMap(l => { try { return lines(fs.readFileSync(l.f)); } catch { return []; } });
const send = (r, name, data) => r.write(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
function poll() {
  for (const l of logs) { let s; try { s = fs.statSync(l.f); } catch { continue; }
    if (l.ino && (s.ino !== l.ino || s.size < l.pos)) { l.ino = s.ino; l.pos = s.size; for (const r of rooms) send(r, 'history', history()); continue; } // log was rebuilt
    l.ino = s.ino; if (s.size === l.pos) continue;
    const fd = fs.openSync(l.f, 'r'), b = Buffer.alloc(s.size - l.pos); fs.readSync(fd, b, 0, b.length, l.pos); fs.closeSync(fd);
    const cut = b.lastIndexOf(10); if (cut < 0) continue; l.pos += cut + 1; const L = lines(b.subarray(0, cut)); if (L.length) for (const r of rooms) send(r, 'more', L); }
}
for (const l of logs) try { const s = fs.statSync(l.f); l.pos = s.size; l.ino = s.ino; } catch {}
setInterval(poll, 1200); setInterval(() => { for (const r of rooms) r.write(': still here\n\n'); }, 25000);
http.createServer((q, r) => {
  let p; try { p = decodeURIComponent(new URL(q.url, 'http://x').pathname); } catch { r.writeHead(400).end(); return; }
  if (p === '/') { r.writeHead(302, { location: '/studio/' }).end(); return; }
  if (p === '/live') { r.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' }); send(r, 'history', history()); rooms.add(r); q.on('close', () => rooms.delete(r)); return; }
  if (p.endsWith('/')) p += 'index.html'; const f0 = path.join(root, p), rel = path.relative(root, f0);
  if (rel.startsWith('..') || rel.split(path.sep).some(x => x.startsWith('.')) || rel === path.join('studio', 'local.json')) { r.writeHead(403).end(); return; }
  const f = /^studio\/(activity\.jsonl|totals\.json|shots\/[0-9a-f]{12}\.jpg)$/.test(rel) ? path.join(root, '.tmp', rel) : f0; // the freshest copy lives behind .tmp
  fs.stat(f, (e, s) => { if (e || !s.isFile()) { r.writeHead(404).end('not found'); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'content-length': s.size, 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r); });
}).listen(port, '127.0.0.1', () => console.log('studio live view on http://localhost:' + port + '/studio/'));
