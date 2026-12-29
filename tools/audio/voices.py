"""Everybody who has a mouth: the giant, Mum, the neighbours, the cat, the dog, and a city full of snorers.
Voices are harmonics of a throat pitch, coloured by moving mouth shapes (formants), plus breath noise."""
from dsp import *

V = {  # mouth shapes: four formants, how open (level), how breathy
    'a': (730, 1120, 2500, 3500, 1.0), 'e': (530, 1800, 2500, 3500, .9), 'i': (300, 2200, 2950, 3600, .75),
    'o': (520, 860, 2450, 3400, .95), 'u': (320, 780, 2250, 3300, .75), 'x': (500, 1400, 2450, 3450, .85),
    'A': (660, 1650, 2450, 3500, .95), 'm': (260, 1050, 2150, 3200, .42), 'n': (260, 1450, 2350, 3300, .42),
    'r': (430, 1250, 1650, 3200, .7), 'w': (300, 650, 2200, 3200, .55), 'l': (360, 1250, 2650, 3400, .6),
    'y': (280, 2150, 2900, 3500, .6), 'b': (240, 800, 2100, 3200, .06), 'd': (260, 1650, 2600, 3300, .06), 'g': (260, 1900, 2300, 3300, .06),
}
BW = np.array([90, 120, 170, 260.])


def formants(f, F, wide=1.0):
    """Mouth response. f [..], F [.., 4]"""
    out = 1.0
    for i in range(4):
        c = F[..., i]; b = BW[i] * wide
        out = out * c * c / np.sqrt((c * c - f * f) ** 2 + (b * f) ** 2 + 1)
    return out * (1 + (f / 1500) ** 2) ** .5 / (1 + (f / 4600) ** 4) ** .5   # lift stands in for the missing upper formants


def voice(dur, f0, shapes, amp, breathy=.12, tract=1.0, seed=1, jitter=9, tilt=1.12, wide=1.15, rough=0, rough_hz=28, vib=0, vib_hz=5.4, glide=45, top=5500):
    """f0 = points (t, Hz); shapes = (t, letter); amp = points; breathy = number or points."""
    n = int(round(dur * SR)); hop = 128; tc = np.arange(0, n + hop, hop) / SR; t = np.arange(n) / SR; r = rng(seed)
    st = [s[0] for s in shapes]
    F = np.stack([np.interp(tc, st, [V[s[1]][i] * tract for s in shapes]) for i in range(4)], -1)
    lev = np.interp(tc, st, [V[s[1]][4] for s in shapes])
    k = max(3, int(glide * .001 * SR / hop) | 1); w = np.hanning(k + 2)[1:-1]; w /= w.sum()
    sm = lambda y: np.convolve(np.pad(y, k // 2, mode='edge'), w, 'valid')
    F = np.stack([sm(F[:, i]) for i in range(4)], -1); lev = sm(lev)
    fc = np.exp(sm(np.log(np.interp(tc, *np.array(f0, float).T)))); wob = sm(sm(r.standard_normal(len(tc)))); wob /= max(1e-9, wob.std())
    fc = fc * 2 ** ((wob * jitter + vib * np.sin(TAU * vib_hz * tc)) / 1200)
    a = np.interp(tc, *np.array(amp, float).T); br = np.interp(tc, *np.array(breathy, float).T) if isinstance(breathy, list) else np.full(len(tc), breathy)
    ph = np.cumsum(np.interp(t, tc, fc)) / SR
    x = np.zeros(n); fmin = fc.min()
    for h in range(1, min(90, int(top / fmin)) + 1):
        fh = fc * h; g = formants(fh, F, wide) / h ** tilt * np.clip((top - fh) / 600, 0, 1)
        if g.max() < 1e-4: continue
        x += np.interp(t, tc, g) * np.sin(TAU * h * ph + .3 * h)
    if rough:
        m = smooth(r.standard_normal(n), 12); m /= m.std(); x *= 1 - rough * (.5 + .5 * np.sin(TAU * np.cumsum(rough_hz * (1 + .12 * m)) / SR))
    ns = tvfilt(noise(n, seed + 7), lambda f, tt: formants(f, np.stack([np.interp(tt, tc, F[:, i]) for i in range(4)], -1), 1.8) * hp(300, 1)(f))
    x = x / max(1e-9, np.std(x)); ns = ns / max(1e-9, np.std(ns)); b = np.interp(t, tc, br)
    return (x * (1 - np.clip(b, 0, 1)) + ns * b) * np.interp(t, tc, a * lev)


def hiss(dur, lo, hi, env, seed):
    return filt(noise(int(round(dur * SR)), seed), bp(lo, hi, 2)) * curve(T(dur), env)


# --- the giant ------------------------------------------------------------- warm, big, about sixteen years old
G = dict(tract=.90, jitter=10)


def g_breath():      # quick breath in, then held
    d = .62; x = sweepnoise(d, 11, [(0, 700), (.4, 1500), (.62, 1700)], .75) * curve(T(d), [(0, 0), (.1, .35), (.36, 1), (.43, .15), (.5, 0), (d, 0)])
    return fade(norm(x), .01, .05)


def g_phew():
    d = 1.25; x = sweepnoise(d, 12, [(0, 1900), (.15, 1500), (1.2, 620)], [(0, .5), (.2, .33), (1.2, .5)]) * curve(T(d), [(0, 0), (.09, 1), (.3, .75), (1.0, .12), (d, 0)])
    v = voice(d, [(0, 190), (.15, 200), (1, 118)], [(0, 'y'), (.15, 'u'), (1, 'u')], [(0, 0), (.1, .5), (.35, .42), (.9, .05), (d, 0)], .35, seed=13, **G)
    return fade(norm(x / np.std(x) * .8 + v), .01, .1)


def g_oop():
    d = .34; x = voice(d, [(0, 165), (.12, 235), (.3, 290)], [(0, 'o'), (.1, 'u'), (.3, 'u')], [(0, 0), (.02, 1), (.15, .9), (.19, 0), (d, 0)], .1, seed=14, **G)
    pop = filt(noise(len(x), 15), bp(350, 1500, 1)) * np.exp(-np.maximum(0, T(d) - .2) / .008) * (T(d) > .2) * .5
    return fade(norm(x + pop), .005, .04)


def g_sorry():       # whispered, a bit squeaky at the end
    d = .98; s = hiss(d, 3800, 7500, [(0, 0), (.05, .5), (.13, .55), (.19, 0), (d, 0)], 16)
    v = voice(d, [(0, 165), (.3, 205), (.5, 170), (.7, 215), (.95, 185)], [(0, 'o'), (.2, 'o'), (.4, 'r'), (.55, 'i'), (.95, 'i')], [(0, 0), (.17, 0), (.22, 1), (.42, .75), (.6, .9), (.86, .3), (d, 0)], .42, seed=17, **G)
    return fade(norm(v + s * 1.1), .01, .08)


def g_whoa():
    d = 1.25; x = voice(d, [(0, 150), (.25, 255), (.5, 205), (.75, 270), (1.2, 150)], [(0, 'w'), (.16, 'o'), (.6, 'o'), (.95, 'a'), (1.2, 'x')], [(0, 0), (.06, .7), (.3, 1), (.8, .85), (1.1, .25), (d, 0)], .14, seed=18, vib=70, vib_hz=6.5, **G)
    return fade(norm(x), .01, .1)


def g_hum(m):        # lips closed, for humming the tune
    f = float(hz(m)); d = 1.5
    x = voice(d, [(0, f * .955), (.07, f), (d, f)], [(0, 'm'), (d, 'm')], [(0, 0), (.09, .9), (.5, 1), (1.05, .5), (d, 0)], .06, seed=19 + int(m), vib=11, vib_hz=5, tract=.9, jitter=5, wide=1.6)
    return fade(norm(filt(x, lambda q: 1 / (1 + (q / 1500) ** 2) ** .5)), .01, .2)


def g_ah(n):         # aah.. aaah.. AAAH: each breath in is higher and sillier
    d = (.75, .85, 1.35)[n]; f = (170, 205, 250)[n]; e = d - .12
    x = voice(d, [(0, f * .85), (e * .6, f * 1.1), (e, f * 1.32)], [(0, 'x'), (d * .4, 'a'), (d, 'A')], [(0, 0), (.08, .5), (e * .8, 1), (e, .7), (d, 0)], [(0, .55), (d, .3)], seed=22 + n, vib=(20, 35, 60)[n], vib_hz=8, **G)
    return fade(norm(x), .01, .05)


def g_sneeze():      # the whole city gets it
    d = 2.6; t = T(d); r = np.zeros(len(t))
    ch = sweepnoise(d, 25, [(0, 4600), (.1, 3400), (.3, 1500), (1.2, 420), (2.6, 220)], [(0, .6), (.3, 1.1), (2.6, .9)]); ch *= curve(t, [(0, 0), (.03, .6), (.1, 1), (.24, .8), (.6, .30), (1.4, .07), (d, 0)]) / ch.std()
    v = voice(d, [(0, 300), (.1, 390), (.28, 300), (.7, 135), (d, 90)], [(0, 'i'), (.1, 'u'), (.6, 'u'), (d, 'u')], [(0, 0), (.07, 0), (.11, 1.3), (.35, 1.1), (.75, .12), (1, 0), (d, 0)], .2, seed=26, **G)
    f = 46 + 90 * np.exp(-t / .09); boom = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / .35) * np.clip(t / .01, 0, 1)
    return fade(norm(soft(ch * .55 + v * .8 + boom * 1.2, 1.1)), .008, .5)


def g_stifle():      # mmPF. tch. (sigh)
    d = 1.5
    x = voice(d, [(0, 230), (.13, 330), (.2, 190), (d, 150)], [(0, 'm'), (d, 'm')], [(0, 0), (.03, 1), (.14, 1.2), (.2, 0), (d, 0)], .1, seed=27, **G)
    p = sweepnoise(d, 28, [(0, 2200), (.2, 2600), (.3, 900), (d, 700)], .6) * curve(T(d), [(0, 0), (.15, 0), (.17, 1), (.24, .12), (.3, 0), (.6, 0), (.75, .16), (1.0, .18), (1.4, 0), (d, 0)])
    return fade(norm(x + p / np.std(p) * .55), .005, .1)


# --- Mum --------------------------------------------------------------------
def mum():           # "ahem", falling, unhurried, entirely in charge
    d = 1.15; h = hiss(d, 900, 3200, [(0, 0), (.26, 0), (.3, .5), (.36, 0), (d, 0)], 30)
    x = voice(d, [(0, 205), (.2, 195), (.36, 262), (.55, 225), (1.05, 178)], [(0, 'x'), (.18, 'x'), (.36, 'e'), (.52, 'e'), (.62, 'm'), (1.1, 'm')],
              [(0, 0), (.02, .8), (.13, .6), (.17, 0), (.31, 0), (.35, 1.1), (.52, .95), (.64, 1.5), (.85, 1.1), (1.08, 0), (d, 0)], .1, tract=1.12, seed=31, rough=.12, rough_hz=60, glide=30)
    return fade(norm(x + h * .8), .004, .06)


# --- neighbours, talking sense in their sleep ---------------------------------
def babble(seed, f0=120, tract=1.0, syl=4, mood='grumble', rate=.19, breathy=.18):
    r = rng(seed); cons = list('mnwlbdgy') + ['m', 'n', 'w']; vow = list('aeouxA') + ['x', 'o', 'u']; t = .05; sh = [(0, 'm')]; am = [(0, 0)]; fp = []
    for i in range(syl):
        L = rate * r.uniform(.75, 1.35) * (1.5 if i == syl - 1 else 1); c = cons[r.integers(len(cons))]; v = vow[r.integers(len(vow))]
        sh += [(t, c), (t + L * .28, c), (t + L * .5, v), (t + L * .95, v)]; a = r.uniform(.7, 1)
        am += [(t + .01, .5 * a), (t + L * .3, .55 * a), (t + L * .55, a), (t + L * .95, .6 * a)]
        u = i / max(1, syl - 1); fall = {'grumble': 1.12 - .32 * u, 'ask': .95 + (.55 if i == syl - 1 else .06 * u), 'moan': 1.25 - .45 * u, 'huff': 1.0 + .25 * np.sin(u * 3)}[mood]
        fp += [(t, f0 * fall * r.uniform(.94, 1.04)), (t + L * .6, f0 * fall * r.uniform(.98, 1.12) * (1.18 if mood == 'ask' and i == syl - 1 else 1))]; t += L
    am += [(t + .10, 0), (t + .2, 0)]; sh += [(t + .1, 'm')]; d = t + .2
    x = voice(d, fp, sh, am, breathy, tract, seed=seed + 100, jitter=16, glide=38, rough=.18 if f0 < 140 else .05, rough_hz=34)
    return fade(norm(filt(x, lp(3200, 1))), .01, .06)


MUMBLES = [(201, 98, .95, 4, 'grumble'), (202, 205, 1.15, 3, 'ask'), (203, 128, 1.0, 2, 'ask'), (204, 178, 1.12, 5, 'grumble'),
           (205, 285, 1.32, 2, 'ask'), (206, 88, .92, 3, 'moan'), (207, 230, 1.18, 4, 'huff'), (208, 145, 1.02, 6, 'grumble')]


def mumble(i): s = MUMBLES[i]; return babble(s[0], s[1], s[2], s[3], s[4])


def murmur():        # a whole city asking what time it is. Loops at 6 s.
    d = 6.0; n = int(round(d * SR)); out = np.zeros(n); r = rng(77)
    for i in range(46):
        x = babble(300 + i, r.choice([95, 115, 135, 180, 215, 250]) * r.uniform(.9, 1.1), r.uniform(.92, 1.25), int(r.integers(3, 8)), r.choice(['grumble', 'ask', 'huff', 'moan']), r.uniform(.15, .21))
        at = int(r.uniform(0, n)); idx = (at + np.arange(len(x))) % n; np.add.at(out, idx, x * r.uniform(.25, 1) ** 1.5)
    f = np.fft.rfftfreq(n, 1 / SR); return norm(np.fft.irfft(np.fft.rfft(out) * bp(170, 2300, 1)(f), n), .75)


# --- snores -------------------------------------------------------------------
def snore(i):
    """One breath, 4.1 s long, in time with the Zs: in for 1.8, a small pause, out for 1.7."""
    r = rng(400 + i); d = 4.1; t = T(d)
    f0, tract, rat, whistle, purr = [(74, .95, 24, 0, 1), (112, 1.1, 0, 880, .35), (62, .9, 19, 0, 1.1), (150, 1.25, 27, 1175, .45), (88, 1.0, 22, 660, .8), (190, 1.35, 0, 1320, .25)][i]
    env_in = [(0, 0), (.25, .12), (.9, .55), (1.45, 1), (1.72, .5), (1.85, 0), (d, 0)]
    a = voice(d, [(0, f0 * .85), (1.0, f0), (1.55, f0 * 1.3), (1.8, f0 * 1.1), (d, f0)], [(0, 'x'), (.9, 'o'), (1.5, 'r'), (d, 'x')], env_in, .10, tract, seed=410 + i, jitter=25, rough=.75 if rat else .1, rough_hz=rat or 20, wide=1.4, tilt=1.1) * purr
    air_in = sweepnoise(d, 420 + i, [(0, 420), (1.6, 950), (d, 950)], .4) * curve(t, env_in)
    env_out = [(0, 0), (2.12, 0), (2.2, .8), (2.5, .6), (3.4, .2), (3.95, 0), (d, 0)]
    air_out = sweepnoise(d, 430 + i, [(0, 1000), (2.1, 1050), (2.5, 720), (3.9, 420)], .34) * curve(t, env_out)
    x = a * 1.5 + air_in / np.std(air_in) * .06 + air_out / np.std(air_out) * .17
    if whistle:                                   # some people whistle on the way out
        f = whistle * curve(t, [(0, 1), (2.2, 1.12), (2.6, 1.0), (3.8, .82), (d, .8)]); w = np.sin(TAU * np.cumsum(f) / SR + .4 * np.sin(TAU * 5.5 * t))
        x += w * curve(t, [(0, 0), (2.25, 0), (2.5, .34), (3.0, .26), (3.8, 0), (d, 0)])
    elif i != 2:                                  # and some flap their lips
        fl = .5 + .5 * np.sign(np.sin(TAU * np.cumsum(17 - 2.5 * np.clip(t - 2.2, 0, 2)) / SR)); x += filt(noise(len(t), 440 + i), bp(260, 1100, 1)) * smooth(fl, 14) * curve(t, [(0, 0), (2.2, 0), (2.35, .5), (3.2, .2), (3.7, 0), (d, 0)])
    return fade(norm(filt(x, bp(110, 3000, 1))), .02, .1)


# --- animals ------------------------------------------------------------------
def cat_mrrp():      # mrrp?
    d = .52; x = voice(d, [(0, 390), (.18, 470), (.42, 800), (d, 840)], [(0, 'm'), (.12, 'r'), (.3, 'e'), (d, 'i')], [(0, 0), (.04, .8), (.2, 1), (.4, .9), (.49, 0), (d, 0)], .08, 1.45, seed=50, rough=.0, tilt=1.25, top=7500)
    trill = 1 - .75 * (.5 + .5 * np.sin(TAU * 27 * T(d))) * curve(T(d), [(0, 1), (.22, 1), (.32, 0), (d, 0)])
    return fade(norm(x * trill), .006, .04)


def cat_yowl():      # furious, unharmed
    d = 1.55; x = voice(d, [(0, 520), (.12, 880), (.45, 1010), (.8, 900), (1.2, 700), (d, 460)], [(0, 'y'), (.12, 'i'), (.35, 'A'), (.8, 'a'), (1.2, 'o'), (d, 'u')], [(0, 0), (.03, .8), (.15, 1), (.8, 1), (1.25, .5), (1.5, 0), (d, 0)],
                      .10, 1.35, seed=52, rough=.35, rough_hz=43, vib=45, vib_hz=8.5, tilt=1.15, top=7500, jitter=22)
    return fade(norm(filt(x, lp(4200, 1))), .004, .08)


def dog_growl():
    d = 1.5; x = voice(d, [(0, 82), (.7, 94), (1.3, 112), (d, 105)], [(0, 'u'), (.6, 'o'), (1.3, 'r'), (d, 'r')], [(0, 0), (.25, .6), (1.1, 1), (1.4, .4), (d, 0)], .28, 1.0, seed=54, rough=.85, rough_hz=26, tilt=1.0, jitter=30)
    return fade(norm(filt(x, bp(150, 2600, 1))), .02, .08)


def dog_bark(i=0):
    f = (330, 390)[i]; d = .30; x = voice(d, [(0, f * .8), (.05, f * 1.35), (.16, f * .8), (d, f * .55)], [(0, 'w'), (.05, 'a'), (.14, 'o'), (d, 'u')], [(0, 0), (.012, 1), (.1, .9), (.2, .12), (.26, 0), (d, 0)], .30, 1.12, seed=56 + i, rough=.3, rough_hz=70, tilt=.95, jitter=30, glide=18)
    return fade(norm(soft(x / 3, 1.2)), .003, .05)


def dog_far():       # somebody's dog, several hills away
    b = dog_bark(0); x = mix(2.2, (resample(b, 1.08), 0, .8), (resample(b, 1.0), .36, 1), (resample(b, .97), 1.35, .6))
    return fade(norm(filt(x, bp(250, 1300, 1))), .005, .2)


def owl():
    x = np.zeros(int(round(2.1 * SR)))
    for at, L, f in ((0, .22, 415), (.42, .16, 400), (.66, .75, 420)):
        t = T(L + .1); e = curve(t, [(0, 0), (.05, 1), (L * .6, .8), (L, 0), (L + .1, 0)]); fr = f * (1 + .05 * np.sin(np.pi * np.clip(t / L, 0, 1)))
        y = np.sin(TAU * np.cumsum(fr) / SR) * e + .12 * np.sin(TAU * 2 * np.cumsum(fr) / SR) * e + .05 * filt(noise(len(t), 60), bp(350, 900)) * e; place(x, y, at)
    return fade(norm(x), .01, .2)


def goat():          # for when the giant is pretending to be a mountain
    d = 1.15; x = voice(d, [(0, 330), (.15, 420), (.9, 370), (d, 300)], [(0, 'm'), (.12, 'e'), (.9, 'A'), (d, 'e')], [(0, 0), (.04, .5), (.14, 1), (.8, .8), (1.05, 0), (d, 0)], .1, 1.2, seed=62, tilt=1.05)
    return fade(norm(x * (1 - .7 * (.5 + .5 * np.sin(TAU * 11.5 * T(d))))), .01, .08)


# --- third shift: hushes, whispers and five kinds of Mum ----------------------------
def shh():           # a finger to the lips
    d = .95; return fade(norm(sweepnoise(d, 500, [(0, 2100), (.2, 2700), (d, 2300)], .42) * curve(T(d), [(0, 0), (.10, .8), (.3, 1), (.62, .55), (d, 0)])), .02, .2)


def whisper(i):      # tip, toe, pa: the smallest choir there is. No throat in it at all, so it stays airy.
    shapes, d = [([(0, 'i'), (.1, 'i')], .16), ([(0, 'o'), (.18, 'u')], .24), ([(0, 'a'), (.12, 'x')], .18)][i]; n = int(round(d * SR))
    x = voice(d, [(0, 200), (d, 190)], shapes, [(0, 0), (.02, 1), (d * .5, .5), (d * .85, 0), (d, 0)], 1.0, 1.08, seed=510 + i)[:n]
    t = T(d)[:n]; x = x / np.std(x) + 2.2 * filt(noise(n, 515 + i), bp(1500, 4200, 1)) * np.exp(-t / .006) + (1.4 * filt(noise(n, 518), bp(500, 2200, 1)) * np.exp(-np.maximum(0, t - .115) / .008) * (t > .115) if i == 0 else 0)
    return fade(norm(filt(x, lp(4200, 1))), .002, .03)


def mum_mmhm():      # proud: mm-HM
    d = .95; x = voice(d, [(0, 205), (.2, 198), (.36, 236), (.55, 262), (.9, 214)], [(0, 'm'), (d, 'm')], [(0, 0), (.04, .8), (.18, .7), (.25, .05), (.33, .08), (.40, 1), (.62, .8), (.88, 0), (d, 0)], .06, 1.12, seed=520, wide=1.5, jitter=6, vib=8)
    return fade(norm(filt(x, lp(2400, 1))), .008, .08)


def mum_sigh():      # done in: in through the nose, and all the way out
    d = 1.75; a = sweepnoise(d, 521, [(0, 900), (.42, 1700), (.5, 1500), (d, 620)], .45) * curve(T(d), [(0, 0), (.3, .55), (.42, .1), (.52, .2), (.62, .9), (1.1, .4), (1.65, 0), (d, 0)])
    v = voice(d, [(0, 226), (.55, 232), (.8, 206), (1.6, 158)], [(0, 'x'), (.6, 'A'), (1.1, 'x'), (d, 'x')], [(0, 0), (.52, 0), (.62, .8), (.95, .5), (1.4, .1), (1.6, 0), (d, 0)], .35, 1.12, seed=522, jitter=7)
    return fade(norm(a / np.std(a) * .5 + v), .01, .1)


def mum_snore():
    """The sweetest sound in the game. A small purr going in, a small pyoo coming out, and the pyoo is in tune (A down to F sharp)."""
    d = 4.1; t = T(d); e = [(0, 0), (.3, .15), (1.0, .7), (1.5, 1), (1.78, .3), (1.88, 0), (d, 0)]
    a = voice(d, [(0, 178), (1.0, 185), (1.6, 208), (1.9, 196), (d, 190)], [(0, 'm'), (1.0, 'n'), (1.7, 'm'), (d, 'm')], e, .10, 1.12, seed=530, jitter=6, rough=.42, rough_hz=21, wide=1.7, tilt=1.35)
    b = sweepnoise(d, 531, [(0, 700), (1.7, 1050), (d, 1000)], .32) * curve(t, e)
    out = [(0, 0), (2.12, 0), (2.24, .8), (2.5, 1), (3.1, .45), (3.8, 0), (d, 0)]
    c = sweepnoise(d, 532, [(0, 950), (2.2, 950), (3.8, 640)], .30) * curve(t, out)
    f = curve(t, [(0, 880), (2.25, 880), (2.75, 870), (3.3, 746), (d, 740)]); f = smooth(f, 180) * (1 + .004 * np.sin(TAU * 5.1 * t)); w = np.sin(TAU * np.cumsum(f) / SR) * curve(t, [(0, 0), (2.2, 0), (2.5, 1), (3.2, .55), (3.8, 0), (d, 0)])
    p = np.sin(TAU * np.cumsum(260 - 90 * np.clip((t - 2.12) / .06, 0, 1)) / SR) * np.exp(-np.maximum(0, t - 2.12) / .03) * (t > 2.12)
    return fade(norm(filt(a / a.std() * .75 + b / b.std() * .10 + c / c.std() * .22 + w * .75 + p * .5, bp(120, 2600, 1))), .02, .12)


def tut():           # tut tut. A neighbour in a nightcap.
    x = np.zeros(int(round(.5 * SR)))
    for at, g in ((0, 1), (.21, .8)):
        t = T(.09); y = filt(noise(len(t), 540), bp(1300, 3600, 1)) * np.exp(-t / .004) * 1.2 + np.sin(TAU * (1500 - 500 * t / .09) * t) * np.exp(-t / .011); place(x, y, at, g)
    return fade(norm(x), .001, .05)
