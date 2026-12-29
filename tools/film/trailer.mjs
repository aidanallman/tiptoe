// Cuts the trailer. One command does all of it:
//   node tools/film/trailer.mjs --full                 films every shot at 1080x1920 from the current build, draws the words, mixes, cuts -> deliverables/tiptoe-trailer.mp4
//   node tools/film/trailer.mjs                        the half-size animatic -> deliverables/draft/tiptoe-animatic.mp4
//     --keep        use the shots already filmed        --only a,b     film just these again      --url which build    --fps 30 | 60    --ss 1.25 supersample
//     --board       the storyboard, one picture -> deliverables/draft/storyboard.jpg
import { spawnSync, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { film, workdir } from './capture.mjs'; import { words, RATE } from './words.mjs'; import { CUT, timeline, at } from './cut.mjs';
const A = process.argv.slice(2), has = n => A.includes('--' + n), opt = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : A[i + 1]; }, root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const full = has('full'), scale = full ? 1 : .5, fps = +opt('fps', 30), url = opt('url', 'http://127.0.0.1:5220/'), dir = full ? 'film-full' : 'film', D = workdir(dir), W = 1080 * scale, H = 1920 * scale, names = [...new Set(CUT.map(c => c.shot))];
const ff = (...a) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], { encoding: 'utf8' }); if (r.status) { console.error(r.stderr.slice(-3000)); process.exit(1); } };
const ok = n => fs.existsSync(path.join(D, n + '.mp4')) && fs.existsSync(path.join(D, n + '.json')), need = opt('only', '') ? opt('only').split(',') : has('keep') ? names.filter(n => !ok(n)) : names;
if (need.length) await film(need, { scale, ss: +opt('ss', full ? 1.25 : 1), fps, url, dir });
const logs = Object.fromEntries(names.map(n => [n, JSON.parse(fs.readFileSync(path.join(D, n + '.json'))).log])), T = timeline(logs, fps), len = T.at(-1).t + T.at(-1).n / fps, cut = id => T.find(c => c.id === id), when = (id, ev, off = 0) => { const c = cut(id); return c.t + at(logs[c.shot], [ev, off]) - c.from / fps; };

// ---- sound. The cue follows the picture: every hit is an event of the night, or a cut.
const S = [], fx = (n, t, db = 0, pan = 0) => S.push([n, +t.toFixed(3), db, pan]), land = cut('sock').t + .81, click = when('mum', 'mum'), dark = when('mum', 'mum', -.72), st = cut('caught'), sn = cut('snow');
fx('toe', land + .42, 2); fx('swish', cut('sock').t + 1.9, 6); fx('shh', 3.5, 4); fx('ting', when('demo', 'land', .05), 3); fx('phew', when('demo', 'land', .35), 2);
fx('mrrp', cut('cat').t + .5, 2, .2); fx('bell', when('tram', 'land', .12), 3, -.3); fx('brake', when('tram', 'land', .05), 0, -.2); fx('squash0', when('stomp', 'land'), 1); fx('oop', when('stomp', 'land', .5), 1); fx('squash1', cut('boing').t + .3, 0, -.2); fx('panes', cut('boing').t + .4, 0); fx('mumble1', cut('boing').t + .75, 3, .3);
fx('whoa', cut('wobble').t + .15, 2); fx('squash0', when('wave', 'caught'), 1); fx('ah2', when('wave', 'caught', .3), 0); for (let i = 0; i < 7; i++) fx('shutter', when('wave', 'caught', .3 + i * .19), 1 - i * .4, Math.sin(i * 2.4) * .7);
fx('scratch', st.t, 0); fx('far', st.t + .55, 10, .6); fx('owl', st.t + 1.0, -3, -.5); fx('crunch0', sn.t + .3, 2); fx('flump0', sn.t + .75, 0, .3); fx('crack', when('storm', 'flash'), 2); fx('creak', cut('home').t + .55, 2);
fx('tut', click + .75, 3); fx('mmhm', click + 1.2, 1); fx('slipper', click + 1.65, 0, .2); const sound = path.join(D, 'mix.wav'), cues = path.join(D, 'cues.json');
fs.writeFileSync(cues, JSON.stringify({ hits: { hold: .02, land, groove: cut('city').t, build: cut('tram').t, stop: dark, click, final: cut('end').t + .1, length: len }, holes: [[st.t, sn.t]], beds: [['crickets', st.t, sn.t, 12], ['rain', cut('storm').t, cut('storm').t + cut('storm').n / fps, 8]], fx: S }));
const py = spawnSync('python3', [path.join(root, 'tools/film/sound.py'), cues, sound], { encoding: 'utf8' }); console.log(py.stdout.trim()); if (py.status) { console.error(py.stderr.slice(-3000)); process.exit(1); }

// ---- words
const L = T.flatMap(c => c.words.map(w => ({ ...w, t: c.t + w.at }))), drawn = await words(L, path.join(D, 'words'), scale, url);
// ---- the cut
const inputs = [], F = []; T.forEach((c, i) => { inputs.push('-i', path.join(D, c.shot + '.mp4')); F.push(`[${i}:v]trim=start_frame=${c.from}:end_frame=${c.from + c.n},setpts=PTS-STARTPTS,fps=${fps},setsar=1[c${i}]`); });
F.push(T.map((_, i) => `[c${i}]`).join('') + `concat=n=${T.length}:v=1:a=0[v0]`); L.forEach((w, i) => { inputs.push('-framerate', String(RATE), '-i', path.join(drawn[i].dir, 'w-%03d.png')); const k = T.length + i; F.push(`[${k}:v]format=rgba,setpts=PTS-STARTPTS+${w.t.toFixed(4)}/TB[w${i}]`, `[v${i}][w${i}]overlay=0:0:eof_action=pass:enable='between(t,${w.t.toFixed(4)},${(w.t + w.secs).toFixed(4)})'[v${i + 1}]`); });
const outdir = path.join(root, 'deliverables', full ? '' : 'draft'); fs.mkdirSync(outdir, { recursive: true }); const out = path.join(outdir, full ? 'tiptoe-trailer.mp4' : 'tiptoe-animatic.mp4'), lock = path.join(root, '../.gpu-lock');
for (let i = 0; ; i++) { try { fs.mkdirSync(lock); break; } catch { if (!i) console.log('waiting for the machine lock'); if (i > 240) { console.error('the machine lock never came free'); process.exit(2); } await new Promise(r => setTimeout(r, 5000)); } }
try { ff(...inputs, '-i', sound, '-filter_complex', F.join(';'), '-map', `[v${L.length}]`, '-map', `${T.length + L.length}:a`, '-c:v', 'libx264', '-preset', full ? 'slow' : 'veryfast', '-crf', full ? '17' : '21', '-maxrate', '16M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-t', String(len), '-movflags', '+faststart', out); } finally { fs.rmdirSync(lock); }
for (const c of T) console.log(`${c.t.toFixed(2).padStart(6)}  ${(c.n / fps).toFixed(2)} s  ${c.id.padEnd(8)} ${c.words.map(w => (w.text || w.kind).replace('\n', ' ')).join(' / ')}`); console.log(path.relative(root, out), len.toFixed(2) + ' s', (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
fs.writeFileSync(path.join(D, 'timeline.json'), JSON.stringify({ len, cuts: T })); process.exit(0);
