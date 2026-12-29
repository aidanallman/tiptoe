// Talking to the arcade, and starting it if nobody has.
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, '..', '..', '.tmp', 'judge'), PORT = +(process.env.ARCADE_PORT || 5227);
function request(method, url, body) {
  return new Promise((ok, bad) => {
    const r = http.request({ host: '127.0.0.1', port: PORT, method, path: url, headers: body ? { 'content-type': 'application/json' } : {} }, res => {
      let s = ''; res.on('data', c => s += c); res.on('end', () => { try { const j = JSON.parse(s); j.error ? bad(new Error(j.error)) : ok(j); } catch (e) { bad(e); } });
    });
    r.on('error', bad); r.end(body ? JSON.stringify(body) : undefined);
  });
}
export async function ensure() {
  try { await request('GET', '/'); return; } catch (e) { if (e.code !== 'ECONNREFUSED') throw e; }
  fs.mkdirSync(OUT, { recursive: true }); const log = fs.openSync(path.join(OUT, 'arcade.log'), 'a');
  spawn(process.execPath, [path.join(HERE, 'arcade.mjs')], { detached: true, stdio: ['ignore', log, log] }).unref();
  for (let i = 0; i < 100; i++) { await new Promise(r => setTimeout(r, 100)); try { await request('GET', '/'); return; } catch {} }
  throw new Error('the arcade did not start; see .tmp/judge/arcade.log');
}
export const send = (session, cmd, args = [], opts = {}) => request('POST', '/', { session, cmd, args, opts });
export const token = () => fs.readFileSync(path.join(OUT, '.token'), 'utf8');
export const probe = (session, what = {}) => request('POST', '/private', { token: token(), session, ...what });
