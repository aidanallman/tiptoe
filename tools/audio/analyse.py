"""Reads captures and reports levels, clicks and silence.  python3 tools/audio/analyse.py .tmp/audio/cap-events-solo.wav [step]"""
import json, subprocess, sys
sys.dont_write_bytecode = True
from dsp import *

path = sys.argv[1]; x = read(path); meta = json.load(open(path[:-4] + '.json'))


def loud2(y, win=.2, extra=None):
    g = (lambda f: kweight(f) * extra(f)) if extra else kweight
    k = sum(filt(np.concatenate([c, np.zeros(int(win * SR))]), g) ** 2 for c in y); c = np.cumsum(np.concatenate([[0], k])); n = int(win * SR); return -0.691 + 10 * np.log10(max(1e-12, (c[n:] - c[:-n]).max() / n))


def clicks(y):       # a click is a lone jump far steeper than the sound around it
    d = np.abs(np.diff(y, 2, axis=1)).max(0); m = np.convolve(d, np.ones(441) / 441, 'same'); r = d / (m + 2e-4); i = int(r.argmax()); return r[i], i / SR


r = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
s = r[r.rfind('Summary'):]; g = lambda k: s[s.find(k):].split('\n')[0]
print(path.split('/')[-1], '%.1f s' % (x.shape[1] / SR), '|', g('I:').strip(), '|', g('LRA:').strip(), '|', g('Peak:').strip(), '| DC %.5f' % np.abs(x.mean(1)).max(), '| over', meta['over'], '| finite', np.isfinite(x).all())
marks = meta['marks']
if 'name' in marks[0]:
    print('%-24s %8s %8s %6s %7s %14s' % ('event', 'LUFS.2s', 'phone', 'peak', 'balance', 'sharpest jump'))
    marks = [m for i, m in enumerate(marks) if i + 1 == len(marks) or marks[i + 1]['t'] - m['t'] > .05]
    for i, m in enumerate(marks):
        a = int(m['t'] * SR); b = int(marks[i + 1]['t'] * SR) if i + 1 < len(marks) else x.shape[1]; y = x[:, a:b]; L = 10 * np.log10(np.mean(y[0] ** 2) + 1e-12); R = 10 * np.log10(np.mean(y[1] ** 2) + 1e-12); c = clicks(y)
        print('%-24s %8.1f %8.1f %6.2f %+7.1f %8.1f @%.2f' % (m['name'], loud2(y), loud2(y, extra=hp(250, 3)), np.abs(y).max(), R - L, c[0], c[1]))
else:
    from collections import Counter; print(Counter(m['type'] for m in marks))
    for k in range(0, int(x.shape[1] / SR), int(sys.argv[2]) if len(sys.argv) > 2 else 10):
        y = x[:, k * SR:(k + 10) * SR]; print('%4ds  loudest %.1f  typical %.1f' % (k, loud2(y), -0.691 + 10 * np.log10(sum(np.median((filt(c, kweight)[:len(c) // 4410 * 4410] ** 2).reshape(-1, 4410).mean(1)) for c in y) + 1e-12)))
    h = 4410; k = sum((filt(c, kweight)[:len(c) // h * h] ** 2).reshape(-1, h).mean(1) for c in x); q = -0.691 + 10 * np.log10(np.percentile(k, [5, 25, 50, 75, 95, 99]) + 1e-12); print('100 ms levels at 5/25/50/75/95/99 percent of the time:', ' '.join('%.1f' % v for v in q))
