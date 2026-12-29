// Tiny static server. PORT=5221 node tools/serve.mjs
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.env.ROOT || '.'); const port = +(process.env.PORT || 5220);
const T = {'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg','.m4a':'audio/mp4','.ogg':'audio/ogg','.glb':'model/gltf-binary','.bin':'application/octet-stream','.woff2':'font/woff2','.mp4':'video/mp4','.jsonl':'text/plain','.webmanifest':'application/manifest+json'};
http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p); if (!f.startsWith(root)) { r.writeHead(403).end(); return; }
  fs.stat(f, (e, s) => { if (e || !s.isFile()) { r.writeHead(404).end('not found'); return; }
    r.writeHead(200, {'content-type': T[path.extname(f)] || 'application/octet-stream', 'content-length': s.size, 'cache-control': 'no-store'}); fs.createReadStream(f).pipe(r); });
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
