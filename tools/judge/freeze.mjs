// The copy of the game that judges play: a release build of a commit, kept outside the repo.
// node tools/judge/freeze.mjs [commit]   (default HEAD). Close judge sessions first; anything opened afterwards gets the new copy.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), B = path.join(os.homedir(), '.tiptoe-build'), src = path.join(B, 'round1-src'), out = path.join(B, 'round1'), ref = process.argv[2] || 'HEAD';
const hash = execFileSync('git', ['-C', R, 'rev-parse', '--short', ref]).toString().trim();
fs.rmSync(src, { recursive: true, force: true }); fs.mkdirSync(src, { recursive: true });
const tar = execFileSync('git', ['-C', R, 'archive', hash, 'src', 'assets', 'tools', 'index.html', 'site.webmanifest', 'package.json'], { maxBuffer: 1 << 29 });
execFileSync('tar', ['-x', '-C', src], { input: tar });
fs.symlinkSync(fs.realpathSync(path.join(R, 'node_modules')), path.join(src, 'node_modules'));
execFileSync(process.execPath, [path.join(src, 'tools', 'release.mjs'), 'http://127.0.0.1:5229/'], { stdio: 'inherit' });
fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(path.join(src, 'docs'), out, { recursive: true });
fs.rmSync(src, { recursive: true, force: true });
fs.writeFileSync(path.join(B, 'round1-commit.txt'), hash + '\n');
console.log(`judges now play commit ${hash}`);
