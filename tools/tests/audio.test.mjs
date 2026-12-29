// The sound list, the files and the rules must agree with each other.
import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs'; import crypto from 'node:crypto';
import { SOUNDS, TUNE, VERSION } from '../../src/audio/bank.js';
const R = new URL('../../', import.meta.url), read = f => fs.readFileSync(new URL(f, R)), src = ['audio', 'music', 'city', 'weather'].map(f => read(`src/audio/${f}.js`).toString()).join('\n');
test('sound files match the list and stay under 3.2 MB', () => {
  const all = ['a', 'b', 'c'].map(f => read(`assets/audio/tiptoe-${f}.mp3`)); assert.equal(crypto.createHash('md5').update(Buffer.concat(all)).digest('hex').slice(0, 8), VERSION); assert.ok(all.reduce((n, b) => n + b.length, 0) < 3.2 * 1048576);
});
test('every sound asked for by name exists', () => {
  const have = k => SOUNDS[k] || Object.keys(SOUNDS).some(s => s.startsWith(k)); for (const m of src.matchAll(/(?:E\.play|E\.loop|fx|say|v)\('([\w@]+)'/g)) assert.ok(have(m[1]), m[1]);
});
test('every event of the rules has a sound, or is quiet on purpose', () => {
  const rules = read('src/core/sim.js') + '' + read('src/core/weather.js'), quiet = ['gustSoon'];   // gustSoon is heard through state.weather.gustIn
  for (const m of rules.matchAll(/emit\('(\w+)'/g)) assert.ok(quiet.includes(m[1]) || new RegExp(`[\\s{,]${m[1]}(\\(|:)`).test(read('src/audio/audio.js') + ''), m[1]);
});
test('the tune is eight bars in both moods', () => { for (const k of ['minor', 'major']) { assert.equal(TUNE[k].length, 16); for (const c of TUNE[k]) assert.equal(c[3].length, 3); } });
