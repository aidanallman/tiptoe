"""Weight, weather and slapstick."""
from dsp import *
from instruments import pluck, celesta, woodblock
import voices as vx


# --- a sock the size of a street ---------------------------------------------
def thump(size=0):   # layered so a phone speaker still gets the 'whump' at 200 to 500 Hz
    d = (1.1, 1.7)[size]; t = T(d); lo, hi = ((44, 74), (36, 88))[size]
    f = lo + (hi - lo) * np.exp(-t / .055); ph = TAU * np.cumsum(f) / SR; at = np.clip(t / .012, 0, 1)
    x = np.sin(ph) * np.exp(-t / (.17, .36)[size]) + .42 * np.sin(2 * ph + .5) * np.exp(-t / .13) + .55 * np.sin(4 * ph + 1) * np.exp(-t / .10) + .42 * np.sin(6 * ph) * np.exp(-t / .075) + .22 * np.sin(9 * ph) * np.exp(-t / .05)
    n = filt(noise(len(t), 101 + size), bp(140, 620, 1)); x += n * 1.05 * np.exp(-t / (.055, .11)[size])
    if size: x += filt(noise(len(t), 105, .5), bp(60, 420, 1)) * .22 * np.exp(-t / .5)
    return fade(norm(soft(x * at, 1.3)), .004, d * .3)


def cloth(i=0):      # wool settling onto cobbles
    d = .75; t = T(d); r = rng(110 + i); g = smooth(np.abs(r.standard_normal(len(t))), 9); g = (g / g.max()) ** 2.2
    e = curve(t, [(0, 0), (.03, 1), (.10, .55), (.32, .22), (d, 0)])
    return fade(norm(sweepnoise(d, 112 + i, [(0, 520), (.07, 1500), (.7, 620)], .75) * e * (.4 + g)), .008, .2)


def rollout():       # air pushed out sideways, the mist going with it
    d = 1.9; return fade(norm(sweepnoise(d, 120, [(0, 640), (.25, 400), (1.9, 190)], [(0, .5), (1.9, .7)]) * curve(T(d), [(0, 0), (.10, 1), (.4, .42), (1.1, .1), (d, 0)])), .02, .4)


def cobbles():       # loose stones ticking, a few late ones
    d = 1.0; r = rng(130); x = np.zeros(int(round(d * SR)))
    for _ in range(26):
        at = min(.85, .01 + r.exponential(.16)); place(x, woodblock(r.uniform(900, 2300))[:int(.09 * SR)] * np.exp(-T(.09) / .012), at, r.uniform(.2, 1) * np.exp(-at * 2.4))
    return fade(norm(filt(x, bp(400, 5200, 1))), .002, .1)


def panes():         # window glass trembling in old frames
    d = 1.3; t = T(d); r = rng(140); x = np.zeros(len(t))
    for i in range(9):
        f = r.uniform(1300, 3900); rate = r.uniform(17, 31); pulses = np.clip(np.sin(TAU * rate * t * (1 - .12 * t) + r.uniform(0, 6)), 0, 1) ** 14
        x += np.sin(TAU * f * t) * smooth(pulses, 2) * np.exp(-t / r.uniform(.16, .5)) * r.uniform(.3, 1)
    return fade(norm(filt(x, lp(4200, 1))), .006, .25)


def rustle():        # grass, leaves, hay
    d = .85; t = T(d); r = rng(150); g = np.zeros(len(t))
    for _ in range(60): place(g, np.exp(-T(.03) / .006), min(.75, r.exponential(.2)), r.uniform(.2, 1))
    return fade(norm(filt(noise(len(t), 151), bp(1300, 5200, 1)) * smooth(g, 3) * np.exp(-t / .4)), .01, .2)


def poof():          # mattress factory. A small treat.
    d = 1.25; t = T(d); a = sweepnoise(d, 160, [(0, 1100), (.12, 700), (1.2, 260)], .7) * curve(t, [(0, 0), (.05, 1), (.22, .55), (.8, .1), (d, 0)])
    f = 150 * np.exp(-t / .10) + 88; b = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / .13) * np.clip(t / .015, 0, 1)
    s = sum(partials(d, [(q, 1, .5)]) * (.5 + .5 * np.sin(TAU * 13 * t)) for q in (233, 311)) * curve(t, [(0, 0), (.18, 0), (.25, .12), (.5, 0), (d, 0)])  # one spring
    return fade(norm(a / np.std(a) * .4 + b * 1.1 + s), .01, .3)


def splash():
    d = 1.7; t = T(d); r = rng(170); x = sweepnoise(d, 171, [(0, 700), (.12, 2300), (.6, 1500), (1.7, 900)], .8); x *= curve(t, [(0, 0), (.04, .8), (.13, 1), (.45, .3), (1.0, .07), (d, 0)]) / np.std(x)
    for _ in range(26):                                             # bubbles: rising sine blips
        L = r.uniform(.03, .09); q = T(L); f = r.uniform(420, 1500) * (1 + 1.1 * q / L); place(x, np.sin(TAU * np.cumsum(f) / SR) * np.exp(-q / (L * .4)) * np.clip(q / .003, 0, 1), min(1.4, .06 + r.exponential(.32)), r.uniform(.4, 1.7))
    f = 60 + 80 * np.exp(-t / .07); x += np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / .16) * np.clip(t / .01, 0, 1) * 1.6
    return fade(norm(soft(x * .5)), .006, .3)


def squelch(i=0):    # sschlup
    d = .5; t = T(d); f0 = (260, 215)[i]; c = curve(t, [(0, 1), (.10, .7), (.24, 2.2), (.36, 3.4), (d, 3.6)])
    p = np.sin(TAU * np.cumsum(f0 * c) / SR) * curve(t, [(0, 0), (.02, .7), (.12, .35), (.24, 1), (.35, .25), (.40, 0), (d, 0)])
    w = sweepnoise(d, 180 + i, [(0, 600), (.1, 420), (.3, 1500), (d, 2400)], .4) * curve(t, [(0, 0), (.03, 1), (.14, .4), (.27, .9), (.4, .1), (d, 0)])
    gur = .55 + .45 * np.sign(np.sin(TAU * np.cumsum(curve(t, [(0, 34), (d, 62)])) / SR))
    return fade(norm((p + w / np.std(w) * .5) * smooth(gur, 6)), .005, .05)


# --- buildings are springy -----------------------------------------------------
def squash(i=0):     # squeezed like an accordion, then boi-oi-oing
    d = 1.55; t = T(d); r = rng(190 + i); x = np.zeros(len(t)); k = (1, 1.19)[i]
    q = T(.26); sq = np.sin(TAU * np.cumsum(curve(q, [(0, 620), (.24, 210)]) * k) / SR); sq = np.tanh(2 * sq) * curve(q, [(0, 0), (.02, .5), (.2, .35), (.26, 0)]); place(x, filt(sq, bp(200, 2200, 1)), 0, .5)
    place(x, sweepnoise(.3, 191 + i, [(0, 1300), (.3, 380)], .7) * curve(T(.3), [(0, 0), (.03, 1), (.3, 0)]), 0, 2.2)
    b = T(1.25); wob = np.exp(-b / .42); rate = 7.5 + 5.5 * (1 - np.exp(-b / .5)); f = 146 * k * (1 + .9 * np.exp(-b / .10)) * (1 + .30 * wob * np.sin(TAU * np.cumsum(rate) / SR))
    ph = TAU * np.cumsum(f) / SR; bo = np.zeros(len(b))
    for h in range(1, 22):                                          # jaw harp mouth opening and closing as it wobbles
        fh = f * h; form = 620 + 520 * np.sin(TAU * np.cumsum(rate) / SR + .6) * (.4 + .6 * wob) + 200; bo += np.sin(h * ph) / h ** .7 * (np.exp(-((fh - form) / 260) ** 2) + .16 / h)
    place(x, bo * np.exp(-b / .36) * np.clip(b / .006, 0, 1), .27, 1.1)
    place(x, np.sin(TAU * np.cumsum(70 + 60 * np.exp(-T(.3) / .04)) / SR) * np.exp(-T(.3) / .08), 0, .8)
    return fade(norm(x), .003, .3)


def creak():         # the doorstep: stick, slip, complain
    d = 1.35; t = T(d); r = rng(200); rate = curve(t, [(0, 26), (.35, 72), (.6, 44), (.95, 118), (1.25, 60), (d, 40)]) * (1 + .10 * smooth(r.standard_normal(len(t)), 20) * 12)
    ph = np.cumsum(rate) / SR; hits = np.diff(np.floor(ph), prepend=0) > 0; imp = np.zeros(len(t)); imp[hits] = r.uniform(.5, 1, hits.sum()); y = np.zeros(len(t))
    for f, a, w in ((410, 1, .010), (760, .9, .008), (1240, .7, .006), (1980, .4, .004)): y += filt(imp, peak(f, 90)) * a
    y = convolve(imp, sum(np.sin(TAU * f * T(.05)) * np.exp(-T(.05) / w) * a for f, a, w in ((410, 1, .012), (760, .9, .009), (1240, .7, .006), (1980, .35, .004))))[:len(t)]
    return fade(norm(y * curve(t, [(0, 0), (.06, .5), (.35, .9), (.58, .3), (.62, .25), (.95, 1), (1.25, .3), (d, 0)])), .01, .1)


# --- street furniture -------------------------------------------------------------
def tram_bell():     # ding ding!
    def b(): return partials(1.1, [(1046, 1, 1.0), (1046 * 1.003, .4, .9), (2090, .45, .55), (2790, .5, .4), (4180, .22, .2), (5600, .1, .1)])
    return fade(norm(mix(1.35, (b(), 0, 1), (b(), .21, .95), (woodblock(1500), 0, .15), (woodblock(1500), .21, .15))), .001, .4)


def tram_brake():    # a polite squeal and a sulky hiss
    d = 1.3; t = T(d); f = curve(t, [(0, 1180), (.7, 930), (.95, 640), (d, 560)]) * (1 + .004 * np.sin(TAU * 31 * t)); ph = TAU * np.cumsum(f) / SR
    s = (np.sin(ph) + .4 * np.sin(2.01 * ph) + .2 * np.sin(2.76 * ph)) * (.6 + .4 * np.sin(TAU * 23 * t) ** 2) * curve(t, [(0, 0), (.06, .8), (.6, .7), (.95, .1), (1, 0), (d, 0)])
    h = filt(noise(len(t), 210), bp(1100, 4200, 1)) * curve(t, [(0, 0), (.85, 0), (.9, .45), (1.1, .2), (d, 0)])
    return fade(norm(filt(s, lp(2600, 1)) * .7 + h * .7), .01, .1)


def twang(m, i=0):   # a power line caught by a toe
    d = 1.9; t = T(d); x = pluck(m, d, bright=3600, pos=.09, sustain=2.4, seed=220 + i, thump=.05, finger=.3, B=2.2e-4)
    return fade(norm(resample(np.concatenate([x, np.zeros(4000)]), 1 + .035 * np.exp(-t / .5) * np.sin(TAU * 6.2 * t) + .02 * np.exp(-t / .06))[:len(t)]), .001, .6)


def alarm(i=0):      # very small car, very big feelings
    d = 2.3; t = T(d)
    if i == 0: f = 880 + 330 * (2 / np.pi) * np.arcsin(np.sin(TAU * 2.4 * t)); g = np.ones(len(t))
    else: f = np.where((t * 5.2) % 2 < 1, 1175, 880.) ; g = np.clip(np.sin(TAU * 5.2 * t) * 6 + 5, 0, 1); f = smooth(f, 6)
    ph = TAU * np.cumsum(f) / SR; s = np.sin(ph) + .33 * np.sin(3 * ph) + .12 * np.sin(5 * ph)
    return fade(norm(filt(s * g, bp(600, 3000, 1)) * curve(t, [(0, 0), (.02, 1), (1.7, .9), (d, 0)])), .005, .2)


def bong():          # D, with a bell's sad minor third
    d = 4.2; f = float(hz(50)); t = T(d)
    x = partials(d, [(f * .5, .30, 5.5), (f, .85, 4.2), (f * 1.19, .55, 3.2), (f * 1.5, .28, 2.2), (f * 2, 1, 3.0), (f * 2.51, .28, 1.4), (f * 3.01, .34, 1.3), (f * 4.17, .28, .9), (f * 5.43, .16, .5), (f * 6.8, .08, .3)])
    x += .25 * filt(noise(len(t), 230), bp(300, 1800, 1)) * np.exp(-t / .012)
    return fade(norm(x * np.clip(t / .003, 0, 1)), .002, 1.4)


def shutter():       # a window going up somewhere
    d = .5; x = np.zeros(int(round(d * SR))); place(x, sweepnoise(.26, 240, [(0, 700), (.26, 1500)], .4) * curve(T(.26), [(0, 0), (.05, .5), (.22, 1), (.26, 0)]), 0, .8); place(x, woodblock(430), .25, 1.3); place(x, woodblock(610), .29, .5)
    return fade(norm(x), .008, .08)


def switch():        # one lamp clicking on
    x = np.zeros(int(round(.12 * SR))); place(x, woodblock(1900)[:int(.05 * SR)], 0, 1); place(x, woodblock(1250)[:int(.05 * SR)], .028, .6); return fade(norm(x), .001, .03)


def lampclick():     # Mum's lamp. The loudest click in the world.
    d = .5; t = T(d); x = np.zeros(len(t)); r = rng(250)
    for at, g, f in ((0, .55, 1500), (.055, 1, 1050)):
        q = T(.12); c = (partials(.12, [(f, 1, .05), (f * 2.7, .6, .03), (f * .37, .8, .08)]) + .8 * noise(len(q), 251) * np.exp(-q / .0015)); place(x, c, at, g)
    x += .05 * np.sin(TAU * 2350 * t) * curve(t, [(0, 0), (.07, 0), (.08, 1), (d, 0)])           # filament ping
    return fade(norm(x), .001, .1)


def dooropen():
    return fade(norm(filt(resample(creak(), .8), lp(1700, 1))), .01, .1)


# --- being caught -------------------------------------------------------------------
def scratch():       # an actual record of our own tune, stopped by hand
    from tune import minor_chord_clip
    src = minor_chord_clip(); d = .62; t = T(d)
    rate = curve(t, [(0, 1), (.05, 1), (.13, -2.6), (.22, 3.2), (.30, -2.0), (.40, 1.5), (.55, .05), (d, 0)]); pos = np.cumsum(rate) + .5 * SR
    x = np.interp(pos, np.arange(len(src)), src); n = filt(noise(len(t), 260), bp(700, 3800, 1)) * np.abs(rate) / 3.2
    return fade(norm(x / np.std(x) * .6 + n * .7) * curve(t, [(0, 1), (.5, 1), (d, 0)]), .003, .05)


def foghorn():
    d = 1.7; t = T(d); f = 98 * (1 + .015 * np.exp(-t / .1)) * curve(t, [(0, 1), (1.3, 1), (d, .9)]); ph = TAU * np.cumsum(f) / SR
    x = sum(np.sin(h * ph) * np.exp(-((h * 98 - 340) / 260) ** 2) + np.sin(h * ph) * .15 / h for h in range(1, 14))
    return fade(norm(x * curve(t, [(0, 0), (.1, 1), (1.3, .9), (d, 0)])), .02, .2)


def fanfare():       # a very small amount of national pride
    out = np.zeros(int(round(1.7 * SR)))
    for at, L, m in ((0, .16, 62), (.18, .10, 62), (.30, .18, 66), (.50, 1.0, 69)):
        for det, g in ((0, 1), (-5, .5)):
            t = T(L + .15); f = float(hz(m + det)); a = curve(t, [(0, 0), (.03, 1), (L * .8, .75), (L + .1, 0), (L + .15, 0)])
            x = sum(np.sin(TAU * f * h * t + .2 * np.sin(TAU * 5.5 * t) * (t > .3)) / h * a ** (1 + h * .22) * np.exp(-((f * h) / 2600) ** 2) for h in range(1, 12)); place(out, x, at, g)
    return fade(norm(filt(out, bp(280, 2600, 1))), .005, .15)


# --- places ----------------------------------------------------------------------------
def water():         # canal lapping. Loops at 6 s.
    d = 6.0; n = int(d * SR); r = rng(270); x = np.zeros(n)
    for _ in range(120):
        L = r.uniform(.04, .16); q = T(L); f = r.uniform(260, 900) * (1 + r.uniform(.2, .9) * q / L); b = np.sin(TAU * np.cumsum(f) / SR) * np.sin(np.pi * q / L) ** 2
        c = r.uniform(0, 1); g = .3 + .7 * np.sin(np.pi * ((c * 3) % 1)) ** 2; np.add.at(x, (int(c * n) + np.arange(len(b))) % n, b * r.uniform(.1, 1) ** 2 * g)
    t = np.arange(n) / SR; lap = (.4 + .6 * np.sin(np.pi * 3 * t / d) ** 2); f = np.fft.rfftfreq(n, 1 / SR)
    w = np.fft.irfft(np.fft.rfft(noise(n, 271, .5)) * bp(180, 900, 1)(f), n); return norm(x / np.std(x) * .6 + w / np.std(w) * lap * .8, .7)


def crickets():      # hills. Loops at 4 s.
    d = 4.0; n = int(d * SR); t = np.arange(n) / SR; x = np.zeros(n); r = rng(280)
    for f, per, off, g in ((3950, .5, .0, 1), (4300, .8, .23, .6), (3600, 1.0, .5, .5)):
        u = ((t + off) % per); ch = np.clip(np.sin(TAU * 34 * u), 0, 1) ** 1.5 * (u < .118); x += np.sin(TAU * f * t) * smooth(ch * 1.0, 2) * g
    return norm(x, .6)


def rail():          # tram on its rails: soft clatter hum. Loops at 2 s.
    d = 2.0; n = int(d * SR); t = np.arange(n) / SR; f = np.fft.rfftfreq(n, 1 / SR)
    w = np.fft.irfft(np.fft.rfft(noise(n, 290, .6)) * bp(130, 700, 1)(f), n); x = w / np.std(w) * .5 + .4 * np.sin(TAU * 220 * t) + .25 * np.sin(TAU * 331 * t)
    for at in (.1, .24, 1.1, 1.24): place(x, woodblock(520), at, .8)
    return norm(x, .7)


# --- the opening: one toe, one flowerpot --------------------------------------------
def toe():           # pop! and a small rubbery wiggle hello
    d = .62; x = np.zeros(int(round(d * SR))); q = T(.07); place(x, np.sin(TAU * np.cumsum(280 + 720 * (q / .07) ** 1.5) / SR) * np.sin(np.pi * q / .07) ** .7, 0, .9)
    t = T(.48); f = 420 * (1 + .16 * np.sin(TAU * 7.2 * t)) * (1 + .12 * t); place(x, (np.sin(TAU * np.cumsum(f) / SR) + .22 * np.sin(TAU * 2 * np.cumsum(f) / SR)) * np.clip(np.sin(TAU * 7.2 * t - .6) * .5 + .45, 0, 1) * curve(t, [(0, 0), (.04, .5), (.3, .35), (.48, 0)]), .10, .8)
    return fade(norm(x), .002, .05)


def pot():           # clay rocking on a window sill, deciding to stay
    x = np.zeros(int(round(1.1 * SR))); at = 0; g = 1; gap = .19
    while at < .85 and g > .1: place(x, partials(.16, [(1180, 1, .09), (1960, .6, .06), (3100, .25, .035), (560, .5, .05)], phase_seed=int(at * 99)), at, g); at += gap; gap *= .86; g *= .78
    return fade(norm(x), .001, .1)


# --- night two: snow -------------------------------------------------------------------
def crunch(i=0):     # cold snow, squeezed slowly
    d = .72; t = T(d); r = rng(600 + i); g = np.zeros(len(t))
    for _ in range(150): place(g, np.exp(-T(.012) / .0025), min(.6, abs(r.normal(.13, .13))), r.uniform(.1, 1) ** 2)
    a = filt(noise(len(t), 601 + i), bp(700, 2900, 1)) * g; rate = curve(t, [(0, 150), (.12, 235), (.3, 185), (d, 130)]) * (1.0, .86)[i] * (1 + .05 * smooth(r.standard_normal(len(t)), 8) * 10)
    imp = np.zeros(len(t)); h = np.diff(np.floor(np.cumsum(rate) / SR), prepend=0) > 0; imp[h] = r.uniform(.4, 1, h.sum()); c = filt(imp, bp(480, 1700, 1)) * curve(t, [(0, 0), (.05, .8), (.18, 1), (.34, .25), (.5, 0), (d, 0)])
    return fade(norm(a / np.std(a) * .55 + c / np.std(c) * .42), .006, .15)


def skid():          # a sock on snow, further than planned. The rules slide it for 0.42 s.
    d = .95; x = sweepnoise(d, 610, [(0, 1500), (.42, 760), (d, 480)], .42) * curve(T(d), [(0, 0), (.05, .9), (.3, .8), (.44, .3), (.6, .08), (d, 0)]); t = T(d); s = np.sin(TAU * np.cumsum(curve(t, [(0, 690), (.42, 430), (d, 400)])) / SR) * curve(t, [(0, 0), (.08, .5), (.36, .35), (.46, 0), (d, 0)])
    return fade(norm(x / np.std(x) * .5 + s * .35), .01, .2)


def flump(i=0):      # a roofful of snow has had enough
    d = 1.25; t = T(d); k = (1, 1.22)[i]; o = .24
    x = sweepnoise(d, 620 + i, [(0, 620 * k), (o, 1100 * k), (o + .05, 520 * k), (d, 300)], .55) * curve(t, [(0, 0), (.08, .16), (o, .45), (o + .03, 1), (o + .2, .35), (.8, .06), (d, 0)]); x /= np.std(x)
    u = np.maximum(0, t - o); f = (58 + 95 * np.exp(-u / .05)) * k; b = (np.sin(TAU * np.cumsum(f) / SR) + .5 * np.sin(TAU * 3 * np.cumsum(f) / SR)) * np.exp(-u / .13) * np.clip(u / .012, 0, 1)
    p = filt(noise(len(t), 622 + i), bp(1800, 4600, 1)) * curve(t, [(0, 0), (o, 0), (o + .12, .10), (.9, .02), (d, 0)])
    return fade(norm(x * .33 + b * 1.25 + p), .01, .3)


# --- night three: storm ------------------------------------------------------------------
def _loopadd(x, y, at): np.add.at(x, (int(at * SR) + np.arange(len(y))) % len(x), y)


def rain():          # slates, awnings, the lid of a bin. Loops at 5 s.
    d = 5.0; n = int(d * SR); r = rng(630); x = np.zeros(n); q = T(.02)
    for _ in range(1500): f = 10 ** r.uniform(2.75, 3.5); _loopadd(x, np.sin(TAU * f * q + r.uniform(0, 6)) * np.exp(-q / r.uniform(.0015, .005)) * np.clip(q / .0006, 0, 1), r.uniform(0, d)) if r.random() < .75 else _loopadd(x, partials(.05, [(f * .5, 1, .03)]) * r.uniform(.4, 1.3), r.uniform(0, d))
    f = np.fft.rfftfreq(n, 1 / SR); w = np.fft.irfft(np.fft.rfft(noise(n, 631, .35)) * bp(420, 3600, 1)(f), n); y = x / np.std(x) * .55 + w / np.std(w) * .5
    return norm(np.fft.irfft(np.fft.rfft(y) * lp(4200, 1)(f), n), .7)


def drip():          # gutters talking to drainpipes. Loops at 4 s.
    d = 4.0; n = int(d * SR); r = rng(640); x = np.zeros(n)
    for i in range(30):
        L = r.uniform(.05, .12); q = T(L); f = r.choice([392, 440, 587, 659, 784, 880]) * (1 + .5 * q / L); _loopadd(x, np.sin(TAU * np.cumsum(f) / SR) * np.exp(-q / (L * .3)) * np.clip(q / .002, 0, 1) * r.uniform(.2, 1) ** 1.5, r.uniform(0, d))
    f = np.fft.rfftfreq(n, 1 / SR); t = np.arange(n) / SR; g = np.fft.irfft(np.fft.rfft(noise(n, 641, .4)) * bp(260, 800, 1)(f), n) * (.55 + .45 * np.sin(TAU * 5.25 * t + 2 * np.sin(TAU * .5 * t))); return norm(x / np.std(x) * .7 + g / np.std(g) * .35, .7)


def rumble():        # thunder rolling along the whole sky. Loops at 6 s; the game opens and shuts it exactly with the cover.
    d = 6.0; n = int(d * SR); f = np.fft.rfftfreq(n, 1 / SR); r = rng(650); t = np.arange(n) / SR; am = sum(np.sin(TAU * k / d * t + r.uniform(0, 6)) / k ** .4 for k in range(2, 22)); am = 1 + .30 * am / am.std()
    lo = np.fft.irfft(np.fft.rfft(noise(n, 651, .8)) * bp(38, 170, 1)(f), n); mid = np.fft.irfft(np.fft.rfft(noise(n, 652, .7)) * bp(170, 620, 1)(f), n)
    return norm(lo / lo.std() * np.clip(am, .3, 2) + mid / mid.std() * .95 * np.clip(np.roll(am, 9000), .2, 2.2) ** 1.3, .8)


def crack():         # how the roll begins: several soft doors slamming in heaven
    d = 2.1; t = T(d); x = np.zeros(len(t)); r = rng(660)
    for at, g in ((0, .8), (.10, 1), (.27, .7), (.46, .85), (.8, .5)):
        L = .9; y = sweepnoise(L, int(661 + at * 100), [(0, 900), (.15, 380), (L, 150)], [(0, 1.0), (L, .8)], .3) * np.exp(-T(L) / .19) * np.clip(T(L) / .018, 0, 1); place(x, y / np.std(y), at, g)
    return fade(norm(soft(x * .25, 1)), .01, .5)


def slipper():       # Mum's foot, waiting
    t = T(.2); return fade(norm(partials(.2, [(240, 1, .09), (390, .6, .06), (820, .2, .02)]) + .5 * filt(noise(len(t), 670), bp(400, 1900, 1)) * np.exp(-t / .012)), .002, .05)


def paper():         # Mum's note, sliding across the kitchen table
    d = .62; t = T(d); r = rng(680); g = np.zeros(len(t))
    for _ in range(46): place(g, np.exp(-T(.02) / .005), min(.5, r.uniform(0, .30) + r.exponential(.03)), r.uniform(.15, 1) ** 2)
    x = sweepnoise(d, 681, [(0, 1500), (.28, 2300), (d, 1700)], .55) * curve(t, [(0, 0), (.06, .7), (.26, 1), (.33, .15), (.36, .5), (.42, .1), (d, 0)])
    return fade(norm(x / np.std(x) * (.35 + .65 * smooth(g, 3) / g.max())), .01, .12)
