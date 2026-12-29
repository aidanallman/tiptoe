// One headless browser at a time across the whole team. Import and `await lock()` before launching; it frees itself on exit.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.tmp'); const f = path.join(dir, 'browser.lock');
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
let mine = false, dog = null;
export async function lock({ quiet = false, maxWaitMs = 540000, maxHoldMs = 600000 } = {}) {
  if (mine) return; fs.mkdirSync(dir, { recursive: true }); const t0 = Date.now(); let said = false;
  for (;;) {
    try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); mine = true; dog = setTimeout(() => { console.error('browser lock: held for ' + maxHoldMs / 60000 + ' minutes, giving up so others can work'); process.exit(3); }, maxHoldMs); dog.unref(); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    let pid = 0; try { pid = +fs.readFileSync(f, 'utf8'); } catch {}
    if (pid && !alive(pid)) { try { fs.unlinkSync(f); } catch {} continue; }
    if (Date.now() - t0 > maxWaitMs) throw new Error('browser lock: waited too long for pid ' + pid);
    if (!said && !quiet) { console.error('waiting for another browser to finish...'); said = true; }
    await new Promise(r => setTimeout(r, 400 + Math.random() * 400));
  }
}
export function unlock() { if (mine) { try { fs.unlinkSync(f); } catch {} mine = false; clearTimeout(dog); } }
process.on('exit', unlock); for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => { unlock(); process.exit(1); });
