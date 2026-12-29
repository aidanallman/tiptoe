# Does the landing print tell the truth?

## Latest: yes. Commit 81f6d09, 2026-12-29 02:06, all three nights

Run by the director in a clean copy of that commit: `NIGHT=n node tools/bots/truth.mjs sim 45`. The promise is read six times in each fall.

| Night | Landings | Readings | "Nobody wakes" readings | of which woke somebody | Count exact | Worst miss at the last moment |
|---|---|---|---|---|---|---|
| 1, clear | 2367 | 14202 | 1937 | 0 | 96.7% | 9 people |
| 2, snow | 2369 | 14061 | 1706 | 0 | 96.0% | 9 people |
| 3, storm | 2357 | 14142 | 4051 | 0 | 91.5% | 18 people |

The same run fifteen minutes earlier, on the rules of 3b3bbb7, still broke 5 quiet readings on night 1 and 1 on night 2. A dog barking in the middle of a fall was behind the one that was traced; dogs and trams now wait until the foot is down. When noise is promised the number can still be off, mostly because a tram, a cat, thunder or the sliding foot changed things after the promise.

What follows is the first report of the night, kept as it was written.

---

## First report

`node tools/bots/truth.mjs sim 40` (plain Node), `node tools/bots/truth-page.mjs` (real page, real touches), `node tools/bots/truth.mjs lazy 20`. Code at 2402889 with `src/map/` edits uncommitted.

## Plain Node: 2120 landings, all five districts, promise read six times in each fall

| Read at | "nobody wakes" said | of which woke somebody | noise promised, woke nobody | count exact | within 3 | worst miss |
|---|---|---|---|---|---|---|
| held, at release | 290 | 2 | 31 of 1411 | 82% | 92% | 32 |
| just let go | 288 | 1 | 31 of 1415 | 83% | 92% | 32 |
| quarter way | 291 | 0 | 26 of 1432 | 87% | 94% | 35 |
| half way | 290 | 0 | 16 of 1430 | 90% | 96% | 25 |
| three quarters | 290 | 0 | 10 of 1431 | 94% | 98% | 21 |
| last moment | 296 | 0 | 5 of 1430 | 97% | 100% | 4 |

A press during the fall voids the earlier promises; they are not counted.

**Target was zero "nobody wakes" lies. It is not zero: 2 landings.**

1. A wire twangs on the way down and wakes people; the print never counts wires. `node tools/bots/truth.mjs replay 16 3 4` (seed 16, hills, step 4): promised quiet, 5 woke, the foot itself woke none. `listen()`/`loudness()` in `src/core/sim.js` skip `wire` hits.
2. Quiet because the bell is ringing, but the bell stops before the foot lands. `replay 23 2 4` (seed 23, tramtown, step 4): promised quiet, 21 woke. The print should use the mask expected at touchdown.

An earlier build the same night lied on 21 landings, mostly the bell; most of that is fixed.

Count differences with a known cause (samples, can overlap): foot or print moved after the promise (magnet, momentum) 1025, tram or cat 105, balance lost 63, bell 42. With none found: 328, of which 156 the ring size itself changed (mostly while still held: speed is an estimate), 153 ring right to 0.2 units with a house on its edge, 10 a wire, 9 other.

## Real page: 20 landings, 4 per district, 74 readings

No "nobody wakes" lie, no empty noise promise. Count exact 70 of 74, always within 3.

Pictures (10, `.tmp/truth/sheet.jpg`): drawn agrees with state in all. Ring drawn whenever heard > 0 (amber when people would wake), none on the three quiet ones.

## Lazy against careful

| 20 whole nights, plain Node | people woken | times caught | steps |
|---|---|---|---|
| careful | 90 | 1 | 37 |
| hold and release, no aiming | 184 | 6 | 58 |
| rapid clicks on one spot | 0 | 0 | 0 (never moves) |

Real page, first district: 60 rapid taps gave 0 steps and woke nobody; 16 hold and release gave 15 steps, 38 woken, 1 catch.

---

## Final build

Rules of c12f8a9, unchanged in the final release: 2216, 2214 and 2227 landings on nights 1, 2 and 3. A white print woke somebody 0 times in 6657 landings. Counts exact 99.2, 99.2 and 98.1 percent of readings.
