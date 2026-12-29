"""Renders every sound, balances each one to a chosen loudness, packs them into three mp3 files (a: first, b: the rest, c: weather) and writes src/audio/bank.js.
    python3 tools/audio/build.py            (about 15 s, one process)
Targets are LUFS over the loudest 200 ms, so a cat and a cello can be compared fairly."""
import hashlib, json, os, subprocess, sys, time
sys.dont_write_bytecode = True
from dsp import *
import instruments as I, voices as Vx, effects as E, tune

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
TMP = os.path.join(subprocess.run(['sh', os.path.join(ROOT, 'tools', 'workdir.sh')], capture_output=True, text=True).stdout.strip(), 'audio'); OUT = os.path.join(ROOT, 'assets', 'audio')

# name: (loudness target, function, args list, loop?, file)
INST = {  # midi roots; the game shifts each note by at most a few semitones
    'bass': (-22, I.bass, [38, 43, 48, 53, 58], 0, 'a'), 'cello': (-23, I.cello, [57, 61, 65, 69, 73, 77, 81], 0, 'a'),
    'celesta': (-28, I.celesta, [74, 79, 84, 89, 94, 99], 0, 'a'), 'clarinet': (-28, I.clarinet, [57, 62, 67, 72, 77], 0, 'a'),
    'bassoon': (-26, I.bassoon, [38, 45, 52, 59], 0, 'a'), 'trem': (-34, I.tremolo, [57, 64, 71, 78], 1, 'a'),
    'arco': (-25, I.arco, [38, 45, 52], 0, 'c'),
    'harp': (-25, I.harp, [60, 66, 72, 78, 84], 0, 'b'), 'glass': (-32, I.glass, [69, 76, 83], 0, 'b'), 'hum': (-28, Vx.g_hum, [50, 55, 60], 0, 'b'),
}
FX = {
    'brush': (-34, lambda: I.brush('tap'), 0, 'a'), 'swish': (-37, lambda: I.brush('swish'), 0, 'a'), 'block': (-33, I.woodblock, 0, 'a'), 'ting': (-37, I.ting, 0, 'a'),
    'thump0': (-20, lambda: E.thump(0), 0, 'a'), 'thump1': (-13, lambda: E.thump(1), 0, 'a'), 'cloth0': (-26, lambda: E.cloth(0), 0, 'a'), 'cloth1': (-26, lambda: E.cloth(1), 0, 'a'),
    'rollout': (-24, E.rollout, 0, 'a'), 'cobbles': (-27, E.cobbles, 0, 'a'), 'panes': (-27, E.panes, 0, 'a'), 'rustle': (-29, E.rustle, 0, 'a'),
    'poof': (-21, E.poof, 0, 'b'), 'splash': (-18, E.splash, 0, 'b'), 'squelch0': (-20, lambda: E.squelch(0), 0, 'b'), 'squelch1': (-20, lambda: E.squelch(1), 0, 'b'),
    'squash0': (-16, lambda: E.squash(0), 0, 'a'), 'squash1': (-16, lambda: E.squash(1), 0, 'a'), 'creak': (-18, E.creak, 0, 'b'),
    'bell': (-19, E.tram_bell, 0, 'b'), 'brake': (-24, E.tram_brake, 0, 'b'), 'twang0': (-19, lambda: E.twang(50, 0), 0, 'b'), 'twang1': (-19, lambda: E.twang(57, 1), 0, 'b'),
    'alarm0': (-23, lambda: E.alarm(0), 0, 'b'), 'alarm1': (-23, lambda: E.alarm(1), 0, 'b'), 'bong': (-18, E.bong, 0, 'b'),
    'shutter': (-27, E.shutter, 0, 'a'), 'switch': (-31, E.switch, 0, 'a'), 'lampclick': (-24, E.lampclick, 0, 'b'),
    'scratch': (-16, E.scratch, 0, 'a'), 'foghorn': (-19, E.foghorn, 0, 'b'), 'fanfare': (-20, E.fanfare, 0, 'b'), 'owl': (-21, Vx.owl, 0, 'b'), 'goat': (-21, Vx.goat, 0, 'b'),
    'mrrp': (-22, Vx.cat_mrrp, 0, 'a'), 'yowl': (-15.5, Vx.cat_yowl, 0, 'a'), 'growl': (-21, Vx.dog_growl, 0, 'b'), 'bark0': (-17, lambda: Vx.dog_bark(0), 0, 'b'), 'bark1': (-17, lambda: Vx.dog_bark(1), 0, 'b'), 'far': (-40, Vx.dog_far, 0, 'b'),
    'breath': (-29, Vx.g_breath, 0, 'a'), 'phew': (-25, Vx.g_phew, 0, 'a'), 'oop': (-21, Vx.g_oop, 0, 'a'), 'sorry': (-24, Vx.g_sorry, 0, 'a'), 'whoa': (-20, Vx.g_whoa, 0, 'a'),
    'ah0': (-23, lambda: Vx.g_ah(0), 0, 'b'), 'ah1': (-21, lambda: Vx.g_ah(1), 0, 'b'), 'ah2': (-19, lambda: Vx.g_ah(2), 0, 'b'), 'sneeze': (-11.5, Vx.g_sneeze, 0, 'b'), 'stifle': (-20, Vx.g_stifle, 0, 'b'),
    'mum': (-17, Vx.mum, 0, 'b'), 'murmur': (-21, Vx.murmur, 1, 'a'), 'water': (-38, E.water, 1, 'b'), 'crickets': (-48, E.crickets, 1, 'b'), 'rail': (-33, E.rail, 1, 'b'),
}
FX.update({
    'shh': (-29, Vx.shh, 0, 'a'), 'toe': (-24, E.toe, 0, 'a'), 'pot': (-27, E.pot, 0, 'a'), 'wh0': (-33, lambda: Vx.whisper(0), 0, 'a'), 'wh1': (-32, lambda: Vx.whisper(1), 0, 'a'), 'wh2': (-33, lambda: Vx.whisper(2), 0, 'a'),
    'mmhm': (-20, Vx.mum_mmhm, 0, 'b'), 'mumsigh': (-20, Vx.mum_sigh, 0, 'b'), 'mumsnore': (-25, Vx.mum_snore, 0, 'b'), 'tut': (-25, Vx.tut, 0, 'b'), 'slipper': (-24, E.slipper, 0, 'b'), 'paper': (-27, E.paper, 0, 'b'),
    'crunch0': (-22, lambda: E.crunch(0), 0, 'c'), 'crunch1': (-22, lambda: E.crunch(1), 0, 'c'), 'skid': (-24, E.skid, 0, 'c'), 'flump0': (-19, lambda: E.flump(0), 0, 'c'), 'flump1': (-19, lambda: E.flump(1), 0, 'c'),
    'rain': (-34, E.rain, 1, 'c'), 'drip': (-38, E.drip, 1, 'c'), 'rumble': (-20, E.rumble, 1, 'c'), 'crack': (-18, E.crack, 0, 'c'),
})
for i in range(8): FX['mumble%d' % i] = (-25, lambda i=i: Vx.mumble(i), 0, 'a')
for i in range(6): FX['snore%d' % i] = (-37, lambda i=i: Vx.snore(i), 0, 'a')
MARK = .06; HEAD = .2; GAP = .06


def all_sounds():
    for name, (tg, fn, ms, loop, file) in INST.items():
        for m in ms: yield '%s@%d' % (name, m), tg, fn(m), loop, file
    for name, (tg, fn, loop, file) in FX.items(): yield name, tg, fn(), loop, file


def main():
    os.makedirs(TMP, exist_ok=True); os.makedirs(OUT, exist_ok=True); t0 = time.time()
    tr = {'a': [], 'b': [], 'c': []}; pos = {'a': 0, 'b': 0, 'c': 0}; bank = {}; report = []
    for f in tr:
        h = np.zeros(int(HEAD * SR)); i = int(MARK * SR); h[i - 12:i + 13] = np.hanning(25) * .9; tr[f].append(h); pos[f] = len(h)
    for name, tg, x, loop, f in all_sounds():
        assert np.isfinite(x).all() and abs(np.mean(x)) < 6e-3, name
        x = norm(x, .85); L = loud(np.concatenate([x, x]) if loop else x); g = 10 ** ((tg - L) / 20)
        if loop: k = int(.05 * SR); y = np.concatenate([x[-k:], x, x[:k]]); at = pos[f] + k
        else: y = x; at = pos[f]
        bank[name] = [f, round(at / SR, 5), round(len(x) / SR, 5), round(g, 4)] + ([1] if loop else [])
        tr[f] += [y, np.zeros(int(GAP * SR))]; pos[f] += len(y) + int(GAP * SR); report.append((name, len(x) / SR, L, tg, loud(x, extra=hp(250, 3)) - L))
    sizes = {}
    for f in tr:
        w = os.path.join(TMP, 'bank_%s.wav' % f); write(w, np.concatenate(tr[f])); o = os.path.join(OUT, 'tiptoe-%s.mp3' % f)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-map_metadata', '-1', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '96k', '-joint_stereo', '0', o], check=True); sizes[f] = os.path.getsize(o); os.remove(w)
    keys = {d: {'shift': k[0], 'mode': k[1], 'start': tune.START[d]} for d, k in tune.KEYS.items()}
    with open(os.path.join(ROOT, 'src', 'audio', 'bank.js'), 'w') as fh:
        fh.write('// Written by tools/audio/build.py. Edit the Python, then run it again.\n// SOUNDS: name -> [file, start s, length s, gain, loops?]. TUNE cells: [pickup, landing, bass, [inner voices]] as midi notes.\n')
        ver = hashlib.md5(b''.join(open(os.path.join(OUT, 'tiptoe-%s.mp3' % f), 'rb').read() for f in tr)).hexdigest()[:8]
        fh.write('export const VERSION = "%s";      // keeps an old cached file from meeting a new list\n' % ver)
        fh.write('export const MARK = %s;\nexport const SOUNDS = {\n%s\n};\n' % (MARK, ',\n'.join('  %s: %s' % (json.dumps(k), json.dumps(v)) for k, v in bank.items())))
        fh.write('export const TUNE = %s;\nexport const KEYS = %s;\n' % (json.dumps({m: tune.cells(m) for m in ('minor', 'major')}), json.dumps(keys)))
    if '-v' in sys.argv:
        for r in report: print('%-12s %5.2fs raw %6.1f target %6.1f  above250Hz %+5.1f' % r)
    print('%d sounds, %.0f s of audio, files %s, total %.2f MB, took %.1f s' % (len(bank), sum(pos.values()) / SR, {k: '%.0f KB' % (v / 1024) for k, v in sizes.items()}, sum(sizes.values()) / 1048576, time.time() - t0))


if __name__ == '__main__': main()
