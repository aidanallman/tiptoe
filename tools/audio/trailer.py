"""The trailer cue, cut to picture. Every moment is a hit time in seconds, so when the edit moves, run it again.

  python3 tools/audio/trailer.py                                  the default 34 second shape
  python3 tools/audio/trailer.py hold=0.8 land=3.1 groove=5 build=17.5 stop=27 click=28.6 final=30 length=34
  python3 tools/audio/trailer.py squash=20.4 cat=22.1 bell=18.9   optional gags at exact times (repeat with commas: cat=12,22.1)
  options: --stems (also music only and effects only)  --out NAME

hold: the breath in.  land: the first sock.  groove: the tune starts sneaking.  build: it gets out of hand.
stop: everything stops dead.  click: Mum's lamp.  final: the last note."""
import os, subprocess, sys
sys.dont_write_bytecode = True
from dsp import *
import tune, build
from instruments import *
import effects as E, voices as Vx

GAGS = {'squash': lambda: E.squash(0), 'cat': Vx.cat_yowl, 'look': Vx.cat_mrrp, 'bell': E.tram_bell, 'bark': lambda: Vx.dog_bark(0), 'twang': lambda: E.twang(50), 'splash': E.splash, 'thump': lambda: E.thump(1), 'poof': E.poof, 'oop': Vx.g_oop, 'sorry': Vx.g_sorry, 'whoa': Vx.g_whoa, 'sneeze': Vx.g_sneeze, 'ah': lambda: Vx.g_ah(2), 'ahem': Vx.mum, 'bong': E.bong, 'scratch': E.scratch, 'mumble': lambda: Vx.mumble(1)}
GAIN = {'squash': -17, 'cat': -17, 'look': -21, 'bell': -20, 'bark': -18, 'twang': -20, 'splash': -19, 'thump': -14, 'poof': -21, 'oop': -20, 'sorry': -22, 'whoa': -20, 'sneeze': -13, 'ah': -19, 'ahem': -18, 'bong': -19, 'scratch': -17, 'mumble': -23}
H = dict(hold=.7, land=3.0, groove=5.0, build=17.6, stop=27.4, click=28.9, final=30.2, length=34.0); gags = []; out = 'tiptoe-trailer-cue'; stems = '--stems' in sys.argv
args = sys.argv[1:]
if '--out' in args: i = args.index('--out'); out = args[i + 1]; del args[i:i + 2]
for a in args:
    if '=' not in a: continue
    k, v = a.split('=')
    if k in H: H[k] = float(v)
    elif k in GAGS: gags += [(k, float(q)) for q in v.split(',')]
    else: sys.exit('unknown hit: %s (use %s or %s)' % (k, ', '.join(H), ', '.join(GAGS)))
order = [H[k] for k in ('hold', 'land', 'groove', 'build', 'stop', 'click', 'final', 'length')]
if order != sorted(order): sys.exit('hits must be in this order: hold land groove build stop click final length')

N = int(H['length'] * SR); bus = {b: np.zeros((2, N + SR * 3)) for b in ('music', 'fx', 'mwet', 'fwet', 'after', 'awet')}; cache = {}


def put(x, t, lufs, pan=0., send=.2, to='music'):
    g = 10 ** ((lufs - loud(x)) / 20); wet = {'music': 'mwet', 'fx': 'fwet', 'after': 'awet'}[to]; a = (pan + 1) * np.pi / 4
    for c, k in ((0, np.cos(a) * 1.414), (1, np.sin(a) * 1.414)):
        place(bus[to][c], x, t, g * k)
        if send: place(bus[wet][c], x, t, g * k * send)


def nt(inst, m, t, db=0., dur=None, **k):                          # one note, velocity in dB against its bank level
    key = (inst, m)
    if key not in cache: cache[key] = build.INST[inst][1](m)
    x = cache[key]
    if dur: x = fade(x[:int((dur + .12) * SR)], .002, .12)
    put(x, t, build.INST[inst][0] + db, **k)


def low(m):
    while m > 55: m -= 12
    while m < 36: m += 12
    return m


def bar(i, t, e, mode, shift, db, full=0):                          # full: 0 sneaking, 1 more friends, 2 everybody, 3 out of hand
    c = tune.cells(mode); A, B = c[i % 8 * 2], c[i % 8 * 2 + 1]
    for at, m, v in ((t - e, A[0], -4), (t, A[1], 0), (t + 2 * e, B[0], -4), (t + 3 * e, B[1], -1)):
        m += shift; nt('cello', m, at, db + v, pan=-.1)
        if full >= 1: nt('clarinet', m, at, db + v - 1, dur=e * 1.5, pan=.2)
        if full >= 2: nt('celesta', m + 12, at, db + v + 1, pan=.35, send=.4)
        if full >= 3: nt('bassoon', m - 24, at, db + v + 1, dur=e, pan=-.35)
    for at, cel, v in ((t, A, 1), (t + 3 * e, B, -3)): nt('bass', low(cel[2] + shift), at, db + v)
    if full >= 2: nt('bassoon', low(A[2] + shift) + 12, t, db - 2, dur=e * .8, pan=-.3); nt('bassoon', low(B[2] + shift) + 12, t + 3 * e, db - 3, dur=e * .8, pan=-.3)
    for k, cel, v in ((1, A, -10), (2, A, -13), (4, B, -10), (5, B, -13)):
        for j, m in enumerate(cel[3]): nt('harp' if full == 1 else 'cello', m + shift, t + k * e + j * .009, db + v, pan=-.4 + j * .35)
    for k, v in ((1, 0), (2.5, -2), (4, 0), (5, -3)): put(brush('tap'), t + k * e, -34 + db + v + full * 1.5, pan=.35, send=.1)
    if full >= 2:
        for k in range(6): put(woodblock(820 if k % 3 else 640), t + k * e, -35 + db + full, pan=-.45, send=.1)


# --- quiet opening: night, one long breath in, something enormous on its way down
h, land, groove, bld, stop = (H[k] for k in ('hold', 'land', 'groove', 'build', 'stop'))
r = rng(5)
wind = np.stack([filt(noise(N, 600 + c, .5), bp(180, 620, 1)) for c in range(2)]); wind /= wind.std(); t_all = np.arange(N) / SR
bus['fx'][:, :N] += wind * .0055 * np.interp(t_all, [0, .4, land, groove, bld, stop], [0, 1, .8, .45, .3, .2]) * (1 + .3 * np.sin(TAU * .13 * t_all))
for k in range(int((bld - 0) / 4.4) + 1):
    for j, (kind, pan, off) in enumerate(((0, -.6, 0), (3, .5, .35), (1, .1, .6), (5, -.3, .5))):
        x = resample(Vx.snore(kind), 1 + .03 * (j - 1)); put(filt(x, lp(1800, 1)), k * 4.4 + off - 1.2 if k else off, -37 - 1.5 * j - (5 if k * 4.4 > land else 0), pan, .5, 'fx')
put(Vx.g_breath(), h, -25, 0, .15, 'fx')
sw = T(land - h); up = np.clip(sw / sw[-1], 0, 1)
for m, p in ((57, -.5), (64, .1), (70, .45)):
    x = tremolo(m); x = np.tile(x, int(np.ceil(len(sw) / len(x))))[:len(sw)] * (.15 + .85 * up ** 2) * np.clip((sw[-1] - sw) / .04, 0, 1) * np.clip(sw / .3, 0, 1); put(x, h, -31, p, .3)
fall = min(1.5, land - h); a = sweepnoise(fall, 44, [(0, 260), (fall * .7, 520), (fall, 980)], .5) * (T(fall) / fall) ** 2.4 * np.clip((fall - T(fall)) / .02, 0, 1); put(a, land - fall, -23, 0, .2, 'fx')

# --- the sock arrives
put(E.thump(1), land, -14.5, 0, .3, 'fx'); put(E.rollout(), land + .02, -23, 0, .4, 'fx'); put(E.cloth(0), land, -25, 0, .2, 'fx'); put(E.panes(), land + .10, -33, -.5, .4, 'fx'); put(E.cobbles(), land + .04, -32, .3, .3, 'fx')
nt('bass', 38, land, 1); nt('clarinet', 62, land + .03, -1, send=.5); nt('clarinet', 65, land + .06, -4, pan=.3, send=.5)
for j, m in enumerate((74, 77, 81, 86, 89)): nt('celesta', m, land + j * .075, 1 - j * 1.5, pan=-.4 + j * .2, send=.7)
put(ting(), land + .02, -37, .2, .7)

# --- the sneaking groove: whole bars that fit exactly between groove and build
n1 = max(2, round((bld - groove) / (6 * .22))); n1 = 8 if abs(n1 - 8) <= 2 and (bld - groove) / 8 >= 1.2 else n1; e = (bld - groove) / n1 / 6
for i in range(n1): bar(i, groove + i * 6 * e, e, 'minor', 0, -.5 + i * .12, 0 if i < 4 else 1)

# --- out of hand: each bar shorter and a little higher than the last, until somebody would surely notice
sp = stop - bld; b0 = 6 * e * .96; b1 = max(.68, b0 * .56); n2 = max(2, round(sp / ((b0 + b1) / 2))); w = np.linspace(b0, b1, n2); w *= sp / w.sum(); at = bld      # never faster than fingers could pluck
for i in range(n2):
    last = i >= n2 - 1; k = i / max(1, n2 - 1); bar((n1 + 4 * (n1 == 8) + i) % 8 if not last else 6, at, w[i] / 6, 'minor' if i % 4 < 2 else 'major', [0, 0, 1, 1, 3, 3, 5, 5][min(7, int(k * 7.99))], .5 + 4.5 * k, 2 if k < .5 else 3)
    at += w[i]
L = min(3.2, sp * .4); s = T(L); u = s / L                                                      # strings climbing up behind it
for m, p in ((69, -.5), (73, .0), (76, .5)):
    x = np.tile(tremolo(m), 3); x = resample(x, 2 ** (np.linspace(0, 9, len(s)) / 12)); x = x[:len(s)]; x = x * u[:len(x)] ** 1.6; put(x, stop - L, -25, p, .3)
put(sweepnoise(L, 45, [(0, 400), (L, 2600)], .6) * u ** 2.5, stop - L, -26, 0, .2, 'fx')
for g, t in gags: put(GAGS[g](), t, GAIN[g], {'bell': -.4, 'bark': .45, 'look': .25}.get(g, 0.), .25, 'after' if t >= stop else 'fx')

# --- dead stop. one tiny click. one last note, in the major, because we got home.
put(E.lampclick(), H['click'], -24, .1, .35, 'after'); F = H['final']
for inst, m, d, db, p in (('bass', 38, 0, 0, 0), ('harp', 62, .02, -3, -.3), ('harp', 66, .06, -4, 0), ('harp', 69, .10, -4, .3), ('celesta', 86, .14, 2, .1), ('celesta', 98, .16, -4, .3), ('clarinet', 62, .1, -3, -.2), ('clarinet', 66, .12, -5, .2), ('glass', 74, .1, 0, 0)): nt(inst, m, F + d, db, pan=p, send=.6, to='after')

if H['length'] - F > 5.2:                                          # a card that holds longer gets the end of the tune once more, on the music box, very softly
    A, B = tune.cells('major')[14:16]; e = min(.36, (H['length'] - F - 3.6) / 8); at = F + 2.2
    for k, m, d in ((0, A[0], -5), (1, A[1], -2), (3, B[0], -6), (4, B[1], -3)): nt('celesta', m + 12, at + k * e, d, pan=.1, send=.6, to='after')
    for k, m in ((1, A[3][0]), (2, A[3][2]), (4, B[3][1])): nt('harp', m, at + k * e, -9, pan=-.2, send=.5, to='after')
    nt('glass', 74, at + e, -4, send=.6, to='after')

ir = reverb_ir(2.6); cut = np.clip((stop - np.arange(N) / SR) / .012, 0, 1)


def master(names, limit=None):
    y = np.zeros((2, N))
    for dry, wet in names:
        s_ = np.stack([bus[dry][c][:N] + convolve(bus[wet][c][:N], ir[c])[:N] * .55 for c in range(2)]); y += s_ if dry == 'after' else s_ * cut
    y = np.stack([filt(c, hp(30)) for c in y]); y *= np.interp(np.arange(N) / SR, [0, .15, H['length'] - .6, H['length']], [0, 1, 1, 0]) if N else 1
    return y


def limiter(y, ceil=.84):                                            # look ahead 4 ms, let go over 120 ms
    pk = np.abs(y).max(0); need = np.minimum(1, ceil / np.maximum(pk, 1e-9)); n = int(.004 * SR); win = np.lib.stride_tricks.sliding_window_view(np.pad(need, n, constant_values=1), 2 * n + 1).min(1)
    g = np.empty_like(win); cur = 1.; k = np.exp(-1 / (.12 * SR))
    for i, v in enumerate(win.tolist()): cur = v if v < cur else 1 - (1 - cur) * k; cur = min(cur, v); g[i] = cur
    sm_ = np.hanning(n | 1); return y * np.minimum(np.convolve(np.pad(g, (n | 1) // 2, constant_values=1), sm_ / sm_.sum(), 'valid')[:y.shape[1]], 1)


all_ = [('music', 'mwet'), ('fx', 'fwet'), ('after', 'awet')]; mix_ = master(all_); GOAL = -16.0
dst = subprocess.run(['sh', os.path.join(build.ROOT, 'tools', 'workdir.sh')], capture_output=True, text=True).stdout.strip(); os.makedirs(dst, exist_ok=True)


def lufs(p):
    s_ = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s_ = s_[s_.rfind('Summary'):]; f = lambda k: float(s_[s_.find(k) + len(k):].split()[0]); return f('I:'), f('Peak:'), f('LRA:')


p = os.path.join(dst, out + '.wav'); g = 3.0
for _ in range(6):
    y = limiter(mix_ * g); write(p, y); I_, P_, R_ = lufs(p)
    if abs(GOAL - I_) < .15: break
    g *= 10 ** ((GOAL - I_) / 20)
if stems:
    for nm, b in (('music', [('music', 'mwet')]), ('effects', [('fx', 'fwet')]), ('ending', [('after', 'awet')])): write(os.path.join(dst, out + '-' + nm + '.wav'), np.clip(master(b) * g, -1, 1))
print('%s.wav  %.2f s  %.1f LUFS  true peak %.1f dBFS  range %.1f LU' % (out, N / SR, I_, P_, R_)); print('hits', {k: round(v, 3) for k, v in H.items()}, 'gags', gags, '\ngroove: %d bars, one bar = %.3f s, footsteps land on' % (n1, 6 * e), [round(groove + i * 6 * e, 2) for i in range(n1)], '\nbuild: bars at', [round(bld + float(v), 2) for v in np.concatenate([[0], np.cumsum(w)[:-1]])])
