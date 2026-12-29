"""The little orchestra. Every note is built from sine waves and shaped noise."""
from dsp import *


def pluck(m, dur=1.4, bright=2600, pos=0.17, sustain=1.0, seed=1, body=(98, 190, 290, 430), thump=0.22, B=8e-5, finger=0.5):
    """A finger on a gut string: comb from the pluck position, faster decay up high, wooden body."""
    f0 = float(hz(m)); t = T(dur); r = rng(seed + int(m * 7))
    glide = 1 + 0.0055 * np.exp(-t / 0.028)
    ph = np.cumsum(glide) / SR
    x = np.zeros(len(t))
    base = sustain * 1.9 * (110 / f0) ** 0.42
    for k in range(1, 60):
        f = f0 * k * np.sqrt(1 + B * k * k)
        if f > min(9500, bright * 5):
            break
        a = abs(np.sin(np.pi * k * pos)) / k ** 0.75 / (1 + (f / bright) ** 2.2) ** 0.9
        d = base / (1 + 0.16 * (k - 1) + (f / 1700) ** 1.1)
        for det, w in ((0, .7), (r.uniform(-.0009, .0009), .3)):       # two polarisations beat gently
            x += a * w * np.exp(-6.91 * t / (d * (1 if det == 0 else 1.5))) * np.sin(TAU * f * (1 + det) * ph + r.uniform(-.4, .4))
    x /= np.max(np.abs(x))
    n = noise(len(t), seed + 50)
    x += finger * 0.35 * filt(n, bp(300, 2600, 1)) * np.exp(-t / 0.006) * np.clip(t / .001, 0, 1)
    for i, b in enumerate(body):
        x += thump * np.sin(TAU * b * t + i) * np.exp(-t / (0.055 - i * 0.008))
    return fade(norm(filt(x, hp(45))), 0.0015, dur * .3)


def bass(m): return pluck(m, 1.5, bright=900, pos=0.22, sustain=1.25, seed=3, thump=.3, body=(82, 160, 240, 350), finger=.35)
def cello(m): return pluck(m, 1.25, bright=2100, pos=0.19, sustain=.85, seed=5)
def harp(m): return pluck(m, 1.9, bright=3000, pos=0.42, sustain=2.0, seed=9, thump=.08, finger=.12, B=3e-5)


def celesta(m, dur=1.9):
    f = float(hz(m)); d = 1.9 * (523 / f) ** .35; t = T(dur)
    x = partials(dur, [(f, 1, d), (f * 1.0016, .28, d * 1.1), (f * 2.003, .05, d * .5), (f * 4.02, .16, d * .22), (f * 6.8, .05, d * .1), (f * 9.6, .035, .07)])
    x += .10 * filt(noise(len(t), 21), bp(900, 3200, 1)) * np.exp(-t / .005)
    x += .12 * np.sin(TAU * 310 * t) * np.exp(-t / .018)
    return fade(norm(x), .0015, dur * .35)


def glass(m, dur=3.0):
    f = float(hz(m)); t = T(dur); r = rng(int(m))
    x = np.zeros(len(t))
    for ratio, a in ((1, 1), (2.001, .10), (2.32, .05), (3.0, .04), (4.25, .025)):
        beat = 1 + .22 * np.sin(TAU * r.uniform(2.6, 4.2) * t + r.uniform(0, 6))
        x += a * beat * np.sin(TAU * f * ratio * t + r.uniform(0, 6))
    x += .02 * filt(noise(len(t), 31), peak(f, 60)) * 3
    e = np.clip(t / .35, 0, 1) ** 1.5 * np.exp(-np.maximum(0, t - .5) / .9)
    return fade(norm(x * e), .02, .6)


def _unused(): pass


def reed(m, dur, harm, attack, breath, vib, seed, scoop=0.0, tail=.25):
    f = float(hz(m)); t = T(dur); r = rng(seed)
    drift = smooth(r.standard_normal(len(t)), 90); drift /= max(1e-9, drift.std())
    v = vib * np.sin(TAU * 4.9 * t + 1) * np.clip((t - .35) / .5, 0, 1)
    f_t = f * 2 ** ((drift * 1.6 + v - scoop * np.exp(-t / .035)) / 1200)
    ph = np.cumsum(f_t) / SR
    x = np.zeros(len(t))
    for k in range(1, 40):
        fk = f * k
        if fk > 9000: break
        a = harm(k, fk)
        if a < 1e-4: continue
        x += a * (1 - np.exp(-t / (attack * (1 + .10 * k)))) * np.sin(TAU * k * ph + r.uniform(0, 6))
    x /= np.max(np.abs(x))
    n = filt(noise(len(t), seed + 1), bp(700, 3800, 1))
    x = x * (1 + .03 * drift) + n * (breath * (.35 + np.exp(-t / .05)))
    env = np.clip(t / attack, 0, 1) ** .7 * np.exp(-t / (dur * 1.1))
    return fade(norm(x * env), .006, tail)


def clarinet(m, dur=2.4):
    def h(k, f):
        odd = {1: 1, 3: .42, 5: .2, 7: .11, 9: .06}.get(k, .6 / k ** 1.4 if k % 2 else 0)
        even = .035 * k ** .4 if k % 2 == 0 else 0
        return (odd + even) / (1 + (f / 1900) ** 3)
    return reed(m, dur, h, .038, .012, 5, 40, tail=.7)


def bassoon(m, dur=1.5):
    def h(k, f):
        form = np.exp(-((f - 480) / 210) ** 2) + .32 * np.exp(-((f - 1180) / 330) ** 2) + .10 * np.exp(-((f - 2400) / 600) ** 2)
        return form + .13 / k
    return reed(m, dur, h, .022, .010, 7, 60, scoop=35, tail=.45)


def tremolo(m, dur=3.0):
    """Four quiet players shaking their bows. Every frequency repeats exactly in 3 s, so it loops."""
    f = float(hz(m)); n = int(round(dur * SR)); t = np.arange(n) / SR; r = rng(int(m) + 70); q = lambda v: np.round(v * dur) / dur
    x = np.zeros(n)
    for p in range(4):
        f0 = q(f * 2 ** (r.uniform(-9, 9) / 1200)); s = np.zeros(n)
        for k in range(1, 26):
            if f0 * k > 6000: break
            s += np.sin(TAU * q(f0 * k) * t + r.uniform(0, 6)) / k ** 1.25 / (1 + (f0 * k / 1500) ** 2)
        rate = q(r.uniform(10.3, 12.6)); am = .5 + .5 * np.sin(TAU * rate * t + r.uniform(0, 6) + .5 * np.sin(TAU * q(1.33) * t))
        s = s / np.std(s) + .20 * filt_loop(noise(n, int(m) + p + 80), bp(900, 3600, 1))
        x += s * (.35 + .65 * am ** 1.6)
    return norm(x, .7)


def filt_loop(x, g):
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) * g(f), len(x))


# --- brushes and small wood ------------------------------------------------
def brush(kind, seed=1):
    if kind == 'tap':
        t = T(.22); x = filt(noise(len(t), seed), bp(1500, 7000, 1)) * (np.exp(-t / .028) + .25 * np.exp(-t / .08)) + .5 * np.sin(TAU * 210 * t) * np.exp(-t / .02)
        return fade(norm(x), .002, .06)
    t = T(.5); e = np.sin(np.pi * np.clip(t / .42, 0, 1)) ** 1.4 * (1 + .5 * np.sin(TAU * 21 * t))
    x = sweepnoise(.5, seed, [(0, 2600), (.25, 4600), (.5, 3000)], .8) * e
    return fade(norm(x), .02, .1)


def woodblock(f=820):
    t = T(.22); x = partials(.22, [(f, 1, .12), (f * 2.42, .4, .06), (f * .52, .3, .1)]) + .15 * noise(len(t), 3) * np.exp(-t / .002)
    return fade(norm(x), .001, .06)


def ting(f=3150):
    return fade(norm(partials(1.6, [(f, 1, 1.8), (f * 1.51, .5, 1.1), (f * 2.63, .25, .6), (f * .5, .12, .5)])), .001, .6)


def arco(m, dur=2.2):   # a low bow, close to the string, for the stormy night
    def h(k, f):
        body = np.exp(-((f - 230) / 110) ** 2) + .7 * np.exp(-((f - 480) / 190) ** 2) + .35 * np.exp(-((f - 1100) / 450) ** 2)
        return (.30 + body) / k ** .8 / (1 + (f / 2300) ** 4)
    return reed(m, dur, h, .06, .010, 11, 45, tail=.7)
