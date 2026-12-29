"""The sound of the film: Pip's trailer cue, a hole in it while he is a statue, and the game's own noises at the moments the game says they happened.
  python3 tools/film/sound.py cues.json out.wav     cues: { hits: {...}, hole: [from, to], fx: [[bank name, time, dB up or down, pan]], beds: [[name, from, to, dB]] }"""
import json, os, subprocess, sys
sys.dont_write_bytecode = True
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, '..', 'audio'))
from dsp import *
import build

J = json.load(open(sys.argv[1])); out = sys.argv[2]; H = J['hits']; N = int(H['length'] * SR); tag = 'film-cue-' + str(os.getpid())
r = subprocess.run([sys.executable, os.path.join(here, '..', 'audio', 'trailer.py'), '--stems', '--out', tag] + ['%s=%.4f' % kv for kv in H.items()], capture_output=True, text=True)
if r.returncode: sys.exit(r.stderr[-2000:] or r.stdout)
print(r.stdout.strip()); work = subprocess.run(['sh', os.path.join(here, '..', 'workdir.sh')], capture_output=True, text=True).stdout.strip(); stem = {}
for s in ('music', 'effects', 'ending'): x = read(os.path.join(work, '%s-%s.wav' % (tag, s)))[:, :N]; stem[s] = np.pad(x, ((0, 0), (0, N - x.shape[1])))
for f in sorted(os.listdir(work)):                                    # that drive removes its own ._ twins
    if f.startswith(tag): os.remove(os.path.join(work, f))
t = np.arange(N) / SR; gate = np.ones(N)
for a, b in J.get('holes', []): gate = np.minimum(gate, np.interp(t, [a - .02, a, b - .03, b], [1, 0, 0, 1]))
y = stem['music'] * gate + stem['effects'] + stem['ending']; dry = np.zeros((2, N + SR * 4)); wet = np.zeros((2, N + SR * 4)); have = {}


def sound(name):
    if name not in have: tg, fn = build.FX[name][:2]; x = norm(fn(), .85); have[name] = x * 10 ** ((tg + 4 - loud(x)) / 20)
    return have[name]


for name, at, db, pan in J['fx']:
    x = sound(name) * 10 ** (db / 20); a = (pan + 1) * np.pi / 4
    for c, k in ((0, np.cos(a) * 1.414), (1, np.sin(a) * 1.414)): place(dry[c], x, at, k); place(wet[c], x, at, k * .25)
for name, a, b, db in J.get('beds', []):
    x = sound(name); n = int((b - a) * SR); x = np.tile(x, n // len(x) + 1)[:n] * 10 ** (db / 20) * np.interp(np.arange(n) / SR, [0, .08, b - a - .08, b - a], [0, 1, 1, 0])
    for c in (0, 1): place(dry[c], x, a, 1.)
ir = reverb_ir(1.8); y = y + dry[:, :N] + np.stack([convolve(wet[c], ir[c])[:N] for c in (0, 1)]) * .5; y *= np.interp(t, [0, .02, H['length'] - .5, H['length']], [0, 1, 1, 0])


def limiter(y, ceil):                                                # looks 4 ms ahead, lets go over 90 ms
    pk = np.abs(y).max(0); need = np.minimum(1, ceil / np.maximum(pk, 1e-9)); n = int(.004 * SR); win = np.lib.stride_tricks.sliding_window_view(np.pad(need, n, constant_values=1), 2 * n + 1).min(1); g = np.empty_like(win); cur = 1.; k = np.exp(-1 / (.09 * SR))
    for i, v in enumerate(win.tolist()): cur = min(v, 1 - (1 - cur) * k); g[i] = cur
    w = np.hanning(n | 1); return y * np.minimum(np.convolve(np.pad(g, (n | 1) // 2, constant_values=1), w / w.sum(), 'valid')[:y.shape[1]], 1)


def lufs(p):
    s = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = s[s.rfind('Summary'):]; f = lambda k: float(s[s.find(k) + len(k):].split()[0]); return f('I:'), f('Peak:')


g = 10 ** (2 / 20)
for _ in range(8):
    write(out, limiter(y * g, .80)); I, P = lufs(out)
    if abs(I + 14) < .15: break
    g *= 10 ** ((-14 - I) / 20)
print('%s  %.2f s  %.1f LUFS  true peak %.1f dBTP' % (os.path.basename(out), N / SR, I, P))
