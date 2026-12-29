// Prints the live sound engine to wav files, faster than real time, in headless Chrome.
// node tools/audio/capture.mjs [events] [run:normal:60:0] [run:tiptoe:110] [run:normal:60:0:music] [box:40:0] [weather] [opening] [opening:tap] [statue] [statue:tree:3] [home:0] [home:300:6.5] (tap at 6.5 s) [run:normal:60:::3] (night 3) ...   -> <workdir>/audio/cap-*.wav + .json
import { chromium } from 'playwright-core'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { lock } from '../browser-lock.mjs';
const jobs = process.argv.slice(2), out = process.env.OUT || execFileSync('sh', ['tools/workdir.sh']).toString().trim() + '/audio'; fs.mkdirSync(out, { recursive: true }); await lock();
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage();
p.on('console', m => { if (m.type() !== 'log') console.log('[' + m.type() + ']', m.text().slice(0, 300)); }); p.on('pageerror', e => console.log('[pageerror]', e.message, (e.stack || '').split('\n')[1]));
const wav = (pcm) => { const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(176400, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40); return Buffer.concat([h, pcm]); };
try {
  await p.goto((process.env.URL || 'http://127.0.0.1:5220') + '/dev/audio.html'); await p.waitForFunction('window.lab');
  for (const j of jobs) {
    const [k, a, sec, d, stem, night] = j.split(':'), t0 = Date.now(); p.setDefaultTimeout(400000);
    const r = k === 'events' ? await p.evaluate(solo => lab.printEvents(5, undefined, solo), a === 'solo') : k === 'weather' ? await p.evaluate(() => lab.printEvents(5, Object.keys(lab.WEATHER))) : k === 'opening' ? await p.evaluate(a => lab.printOpening(a === 'tap' ? 9 : 14, a === 'tap'), a) : k === 'statue' ? await p.evaluate(([a, d]) => lab.printStatue(a, d), [a || 'statue', +(sec || 0)]) : k === 'home' ? await p.evaluate(([w, t]) => lab.printHome(w, t), [+(a || 0), +(sec || 0)]) : k === 'box' ? await p.evaluate(([s, d]) => lab.printBox(s, d), [+(a || 40), +(sec || 0)]) : await p.evaluate(([a, s, d, stem, night]) => lab.printRun(a, s, d, { stem, night }), [a || 'normal', +(sec || 60), d ? +d : null, stem, +(night || 1)]);
    const name = out + '/cap-' + [k, a, k === 'box' || k === 'statue' ? sec : k === 'home' && sec ? 'tap' : d, stem, night && 'night' + night].filter(Boolean).join('-'); fs.writeFileSync(name + '.wav', wav(Buffer.from(r.wav, 'base64'))); fs.writeFileSync(name + '.json', JSON.stringify({ over: r.over, marks: r.marks })); console.log(name + '.wav', 'samples over full scale:', r.over, 'took', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
} finally { await b.close(); }
