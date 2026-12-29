"""Small numpy toolbox for making every sound in Tiptoe from nothing. MIT, no samples."""
import numpy as np
import subprocess, wave

SR = 44100
TAU = 2 * np.pi


def T(d):
    return np.arange(int(round(d * SR))) / SR


def rng(seed):
    return np.random.default_rng(seed)


def curve(t, pts):
    """Smooth line through (time, value) points."""
    p = np.array(pts, float)
    return np.interp(t, p[:, 0], p[:, 1])


def smooth(x, ms):
    n = max(3, int(ms * 0.001 * SR) | 1)
    w = np.hanning(n + 2)[1:-1]
    w /= w.sum()
    pad = n // 2
    y = np.concatenate([np.full(pad, x[0]), x, np.full(pad, x[-1])])
    m = len(y) + n
    N = 1 << int(np.ceil(np.log2(m)))
    out = np.fft.irfft(np.fft.rfft(y, N) * np.fft.rfft(w, N), N)[n - 1:n - 1 + len(x)]
    return out


def fade(x, a=0.003, r=0.02):
    x = x.copy()
    na, nr = max(2, int(a * SR)), max(2, int(r * SR))
    na, nr = min(na, len(x) // 2), min(nr, len(x) // 2)
    x[:na] *= 0.5 - 0.5 * np.cos(np.pi * np.arange(na) / na)
    x[-nr:] *= 0.5 + 0.5 * np.cos(np.pi * np.arange(1, nr + 1) / nr)
    return x


def filt(x, gain):
    """Zero phase filter, gain is a function of frequency in Hz."""
    n = len(x)
    N = 1 << int(np.ceil(np.log2(n + 4096)))
    f = np.fft.rfftfreq(N, 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, N) * gain(f), N)[:n]


def lp(fc, order=2):
    return lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * order))


def hp(fc, order=2):
    return lambda f: 1 / np.sqrt(1 + (fc / np.maximum(f, 1e-3)) ** (2 * order))


def bp(lo, hi, order=2):
    a, b = hp(lo, order), lp(hi, order)
    return lambda f: a(f) * b(f)


def peak(fc, bw):
    return lambda f: 1 / np.sqrt(1 + ((f - fc) / (bw / 2)) ** 2)


def noise(n, seed, tilt=0.0):
    """White noise, or tilted by f^-tilt (0.5 = pink). Circular, so it loops."""
    r = rng(seed)
    X = np.fft.rfft(r.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    X *= (np.maximum(f, 20) / 1000) ** (-tilt)
    X[0] = 0
    x = np.fft.irfft(X, n)
    return x / np.sqrt(np.mean(x ** 2))


def tvfilt(x, H, hop=256, win=1024):
    """Time varying filter. H(f, t) gives gains as [frames, bins]."""
    n = len(x)
    pad = win
    y = np.concatenate([np.zeros(pad), x, np.zeros(pad + win)])
    frames = (len(y) - win) // hop
    w = np.hanning(win + 1)[:-1]
    idx = np.arange(frames)[:, None] * hop + np.arange(win)[None]
    X = np.fft.rfft(y[idx] * w, axis=1)
    f = np.fft.rfftfreq(win, 1 / SR)
    t = np.clip((np.arange(frames) * hop + win / 2 - pad) / SR, 0, n / SR)
    Y = np.fft.irfft(X * H(f[None, :], t[:, None]), win, axis=1) * w
    out = np.zeros(len(y))
    norm = np.zeros(len(y))
    for i in range(frames):
        out[idx[i]] += Y[i]
        norm[idx[i]] += w * w
    return (out / np.maximum(norm, 1e-3))[pad:pad + n]


def sweepnoise(dur, seed, fc, width=0.5, tilt=0.0):
    """Noise through a moving band. fc = points (t, Hz), width in octaves (or points)."""
    x = noise(int(round(dur * SR)), seed, tilt)

    def H(f, t):
        c = np.interp(t, *np.array(fc, float).T)
        wd = np.interp(t, *np.array(width, float).T) if isinstance(width, list) else width
        return np.exp(-0.5 * (np.log2(np.maximum(f, 10) / c) / wd) ** 2)
    return tvfilt(x, H)


def partials(dur, comps, glide=None, phase_seed=1):
    """comps = (freq, amp, decay seconds to -60 dB). glide = multiplier curve on frequency."""
    t = T(dur)
    r = rng(phase_seed)
    ph = t if glide is None else np.cumsum(glide) / SR
    out = np.zeros(len(t))
    for f, a, d in comps:
        if f > SR * 0.45:
            continue
        out += a * np.exp(-6.91 * t / d) * np.sin(TAU * f * ph + r.uniform(0, TAU) * 0.15)
    return out


def norm(x, p=0.8):
    x = x - np.mean(x)
    return x * (p / max(1e-9, np.max(np.abs(x))))


def place(out, x, at, g=1.0):
    i = int(round(at * SR))
    if i < 0:
        x = x[-i:]
        i = 0
    j = min(len(out), i + len(x))
    if j > i:
        out[i:j] += g * x[:j - i]
    return out


def mix(dur, *items):
    """items = (signal, at, gain)"""
    out = np.zeros(int(round(dur * SR)))
    for x, at, g in items:
        place(out, x, at, g)
    return out


def resample(x, rate):
    """Play x at a different speed (rate > 1 = higher and shorter). rate may be a curve."""
    if np.isscalar(rate):
        pos = np.arange(0, len(x) - 1, rate)
    else:
        pos = np.cumsum(rate)
        pos = pos[(pos >= 0) & (pos < len(x) - 1)]
    return np.interp(pos, np.arange(len(x)), x)


def hz(m):
    return 440.0 * 2 ** ((np.asarray(m, float) - 69) / 12)


def soft(x, drive=1.0):
    return np.tanh(x * drive) / np.tanh(drive)


# --- loudness -------------------------------------------------------------
def kweight(f):
    z = np.exp(-1j * TAU * np.minimum(f, 23000) / 48000)
    a = (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z ** 2) / \
        (1 - 1.69065929318241 * z + 0.73248077421585 * z ** 2)
    b = (1 - 2 * z + z ** 2) / (1 - 1.99004745483398 * z + 0.99007225036621 * z ** 2)
    return np.abs(a * b)


def loud(x, win=0.2, extra=None):
    """Loudest 200 ms, K weighted, in LUFS (mono counted as one channel)."""
    g = kweight if extra is None else (lambda f: kweight(f) * extra(f))
    k = filt(np.concatenate([x, np.zeros(int(win * SR))]), g)
    c = np.cumsum(np.concatenate([[0], k * k]))
    n = int(win * SR)
    return -0.691 + 10 * np.log10(max(1e-12, np.max(c[n:] - c[:-n]) / n))


def reverb_ir(dur=2.4, seed=5, bright=3500, pre=0.018):
    """Night street: a few soft early slaps from house fronts, then a dark tail."""
    n = int(round(dur * SR))
    t = T(dur)
    out = np.zeros((2, n))
    r = rng(seed)
    for c in range(2):
        x = noise(n, seed + 10 + c)
        tail = sum(filt(x, bp(a, b)) * np.exp(-6.91 * t / d) for a, b, d in
                   [(120, 400, dur * .8), (400, 1200, dur * .9), (1200, bright, dur * .55), (bright, 9000, dur * .25)])
        tail *= np.clip(t / 0.05, 0, 1)
        out[c] += tail * 0.5
        for _ in range(9):
            i = int(r.uniform(0.012, 0.11) * SR)
            out[c, i] += r.choice([-1, 1]) * 3.0 * r.uniform(.4, 1) * np.exp(-i / SR * 16)
        out[c] = filt(out[c], bp(140, bright * 1.6, 1))
    out = np.concatenate([np.zeros((2, int(pre * SR))), out], axis=1)
    return out / np.sqrt(np.sum(out ** 2) / 2)


def convolve(x, ir):
    n = len(x) + len(ir)
    N = 1 << int(np.ceil(np.log2(n)))
    return np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[:n]


# --- files ----------------------------------------------------------------
def write(path, x):
    x = np.atleast_2d(x)
    d = (np.clip(x.T, -1, 1) * 32767).round().astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(x.shape[0]); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(d.tobytes())


def read(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<f4').reshape(-1, 2).T.astype(float)
