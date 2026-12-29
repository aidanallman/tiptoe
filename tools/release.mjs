// Builds the published site into docs/ (GitHub Pages). node tools/release.mjs [https://live.address/]
// docs/studio/ belongs to tools/studio-build.mjs and is left alone.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { build } from 'esbuild';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), D = path.join(R, 'docs'), live = process.argv[2] || 'https://aidanallman.github.io/tiptoe/';
for (const f of ['code', 'assets']) fs.rmSync(path.join(D, f), { recursive: true, force: true });
// main.js loads its parts by name, which a bundler cannot follow, so spell the names out for it
const spell = { name: 'spell', setup(b) { b.onLoad({ filter: /src[\\/]main\.js$/ }, a => {
  let s = fs.readFileSync(a.path, 'utf8'); const list = [...new Set([...s.matchAll(/:\s*\[\s*'(\.\/[^']+\.js)'/g)].map(m => m[1]))].filter(f => fs.existsSync(path.join(R, 'src', f)));
  if (!s.includes('await import(url)') || list.length < 4) throw new Error('release: main.js changed the way it loads its parts');
  s = s.replace('await import(url)', 'await PARTS[url]()') + '\nvar PARTS = {' + list.map(f => `${JSON.stringify(f)}: () => import(${JSON.stringify(f)})`).join(',') + '};\n';
  // PARTS must exist before anything runs
  const tail = s.lastIndexOf('\nvar PARTS'); s = s.slice(tail + 1) + s.slice(0, tail); return { contents: s, loader: 'js' }; }); } };
const out = await build({ entryPoints: [path.join(R, 'src/main.js')], bundle: true, minify: true, format: 'esm', target: ['safari16', 'chrome110', 'firefox115'], outfile: path.join(D, 'code/v/tiptoe.js'), plugins: [spell], metafile: true, legalComments: 'none', logLevel: 'warning' });
fs.cpSync(path.join(R, 'assets'), path.join(D, 'assets'), { recursive: true, filter: f => !path.basename(f).startsWith('.') });
fs.copyFileSync(path.join(R, 'site.webmanifest'), path.join(D, 'site.webmanifest')); fs.copyFileSync(path.join(R, 'node_modules/three/LICENSE'), path.join(D, 'code/three-LICENSE.txt'));
const v = Date.now().toString(36); let h = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
h = h.replace(/<script type="importmap">.*?<\/script>\n?/s, '').replace('./src/main.js', './code/v/tiptoe.js?' + v).replace('content="assets/ui/og.jpg"', `content="${live}assets/ui/og.jpg"`)
  .replace('<meta property="og:type"', `<link rel="canonical" href="${live}"><meta property="og:url" content="${live}"><meta property="og:type"`);
if (/node_modules|importmap/.test(h)) throw new Error('release: development paths left in index.html');
fs.writeFileSync(path.join(D, 'index.html'), h); fs.writeFileSync(path.join(D, '.nojekyll'), '');
let total = 0; const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else total += fs.statSync(p).size; } }; walk(D);
console.log('code', (Object.values(out.metafile.outputs)[0].bytes / 1024 | 0) + ' KB', 'site', (total / 1048576).toFixed(2) + ' MB', live);
