"""Does the music box really play the tune? Finds each expected melody note in a capture and measures its pitch.  check_tune.py .tmp/audio/cap-box-40-0.wav oldtown"""
import sys
sys.dont_write_bytecode = True
from dsp import *; import tune
x = read(sys.argv[1]).mean(0); shift, mode = tune.KEYS[sys.argv[2]]; c = tune.cells(mode); e = .27 * 1.0; t = .3; bad = 0; worst = 0; row = []
for bar in range(8):
    slow = {7: 1.35, 3: 1.12}.get(bar, 1); A, B = c[bar * 2], c[bar * 2 + 1]; E1 = e * slow
    for at, m in ((t, A[0]), (t + e, A[1]), (t + e + 2 * E1, B[0]), (t + e + 3 * E1, B[1])):
        i = int((at + .32 * .1) * SR); y = x[i:i + int(.2 * SR)] * np.hanning(int(.2 * SR)); X = np.abs(np.fft.rfft(y, 1 << 18)); f = np.fft.rfftfreq(1 << 18, 1 / SR); w = (f > float(hz(m + shift)) * .94) & (f < float(hz(m + shift)) * 1.06)
        cents = 1200 * np.log2(f[w][X[w].argmax()] / float(hz(m + shift))); hot = X[w].max() / X[(f > 300) & (f < 1800)].max(); row.append('%d:%+.0f' % (m + shift, cents)); bad += abs(cents) > 12 or hot < .35; worst = max(worst, abs(cents))
    t += 6 * e * slow
print(sys.argv[2], ' '.join(row), '\n  notes that are missing or out of tune:', bad, 'of 32, worst', round(worst, 1), 'cents')
