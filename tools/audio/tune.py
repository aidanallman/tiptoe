"""The Tiptoe tune: eight bars of 6/8, two footsteps to a bar.
Each step is a cell: a pickup note as the foot lifts ('tip') and a landing note with its harmony ('toe').
Written once in D minor and once in D major, moved to a key for each district."""
from dsp import *

N = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def n(s):
    return 12 * (int(s[-1]) + 1) + N[s[0]] + s.count('#') - s.count('b')


# pickup, landing, bass, inner voices (low to high)
MINOR = [l.split() for l in """
A4  D5  D3  F3 A3 D4
E5  F5  A2  A3 D4 F4
E5  D5  Bb2 F3 Bb3 D4
C#5 A4  A2  G3 C#4 E4
A4  D5  D3  F3 A3 D4
F5  A5  F2  A3 C4 F4
G#5 G5  G2  Bb3 D4 F4
F5  E5  A2  G3 C#4 E4
A4  D5  D3  A3 D4 F4
E5  F5  C3  A3 D4 F4
G5  A5  B2  A3 D4 F4
A5  Bb5 Bb2 G3 D4 F4
A5  G5  A2  G3 C#4 E4
F5  E5  C#3 G3 Bb3 E4
C#5 D5  D3  F3 A3 D4
A4  D5  D2  F3 A3 D4
""".strip().split('\n')]
MAJOR = [l.split() for l in """
A4  D5  D3  F#3 A3 D4
E5  F#5 A2  A3 D4 F#4
E5  D5  B2  F#3 A3 D4
C#5 A4  A2  G3 C#4 E4
A4  D5  D3  F#3 A3 D4
F#5 A5  F#2 A3 D4 F#4
G#5 G5  G2  B3 D4 F#4
F#5 E5  A2  G3 C#4 E4
A4  D5  D3  A3 D4 F#4
E5  F#5 C#3 A3 C#4 F#4
G5  A5  B2  A3 D4 F#4
A5  B5  G#2 B3 D4 E4
A5  G5  A2  G3 C#4 E4
F#5 E5  C#3 G3 A3 E4
C#5 D5  D3  F#3 A3 D4
A4  D5  D2  F#3 A3 D4
""".strip().split('\n')]
# The night travels: D minor, its bright cousin F, darker G minor, wide B flat, and home to D major.
KEYS = {'oldtown': (0, 'minor'), 'canals': (3, 'major'), 'tramtown': (5, 'minor'), 'hills': (-4, 'major'), 'home': (0, 'major')}
START = {'oldtown': 0, 'canals': 8, 'tramtown': 0, 'hills': 8, 'home': 13}


def cells(mode):
    return [[n(c[0]), n(c[1]), n(c[2]), [n(q) for q in c[3:]]] for c in (MINOR if mode == 'minor' else MAJOR)]


def minor_chord_clip():
    from instruments import cello, bass, celesta
    return mix(1.6, (bass(38), 0, 1), *[(cello(m), 0.01 * i, .6) for i, m in enumerate((57, 62, 65, 74))], (cello(76), .28, .7), (cello(77), .5, .8), (celesta(86), .5, .3), (bass(45), .75, .8))
