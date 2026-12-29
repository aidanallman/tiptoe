// The level, written by hand. Every line is [type, x, z, width, length, yaw, extras], z local to its district.
// 'at' lines are the intended walk: feet alternate, right foot first. An 'opt' line is a fork: another place for the same foot
// as the 'at' line above it, reachable from the step before and leading on to the step after. Forks trade one trouble for another.
// at: where in the pad the intended step falls. Long pads leave room for a greedier stride.
// lane: how the giant is meant to feel here.
import { rng } from './geom.js';
export const DISTRICT_LEN = 260;
export const DISTRICTS = [
  { // OLD TOWN. Idea: squares are safe, roofs are loud. Big easy squares first, then one with a cat in the middle.
    id: 'oldtown', z0: 0, z1: 260,
    spawn: ['square', 0, 14, 48, 56, 0],
    pads: [
      ['at', 'square', -12, 54, 30, 44, 0.05],
      ['at', 'park', 14, 88, 32, 44, -0.06],
      ['at', 'square', 1, 122, 21, 40, 0.04],                       // fork: plain stones straight ahead
      ['opt', 'park', -23, 125, 20, 40, 0, { cat: [1, 6] }],        //   or soft lawn further out, with somebody already on it
      ['at', 'square', 15, 165, 33, 56, 0, { cat: [-1, -5], at: [0, -7] }], // teach: the cat has the middle, there is room beside it
      ['at', 'square', -20, 190, 21, 39, -0.1],                     // tense: narrow, church on one side
      ['at', 'square', -7, 224, 21, 38, 0],                         // fork: the easy little square
      ['opt', 'hay', 16, 227, 18, 38, 0],                           //   or the hay cart yard: narrow, silent, a long reach
      ['at', 'park', -21, 260, 34, 42, 0, { at: [-2, 3] }],                          // relief: soft grass
    ],
    cats: [], dogs: [],
    buildings: [['church', 36, 200, 13, 24, 15, -1.57], ['tower', -34, 156, 8, 8, 20, 0.1], ['tower', 40, 66, 7, 7, 18, 0], ['church', -48, 92, 12, 22, 13, 1.57]],
  },
  { // THE CANALS. Idea: water is quiet but follows you home. Dry quays are small, the canal is wide.
    id: 'canals', z0: 260, z1: 520,
    pads: [
      ['at', 'square', 11, 31, 26, 42, 0],                          // checkpoint
      ['at', 'square', -16, 64, 22, 40, 0.06],
      ['at', 'water', 12, 98, 24, 40, 0],                           // fork: the wide canal, easy to hit, squelches for two steps
      ['opt', 'square', -11, 98, 17, 36, 0],                        //   or the dry quay, barely a foot wide
      ['at', 'square', -21, 141, 21, 50, 0, { at: [0, -9] }],
      ['at', 'water', 2, 161, 24, 42, 0],                           // tense: a slot between two bridges, boats either side
      ['at', 'square', -31, 193, 20, 39, 0.05, { cat: [0, 2] }],    // the cat has all of this one. Hover, wait, wobble
      ['at', 'square', -18, 227, 20, 39, 0],                        // fork: an ordinary quay
      ['opt', 'park', 5, 229, 22, 40, 0, { dog: [13, -2] }],        //   or the soft park, and the dog who lives there
      ['at', 'park', -31, 260, 32, 40, 0],                          // relief
    ],
    cats: [], dogs: [],
    canals: [
      { w: 26, pts: [[12, 78], [12, 108], [6, 136], [2, 165], [2, 200]], main: true },
      { w: 14, pts: [[-264, 82], [-150, 78], [-60, 84], [12, 80], [70, 78], [160, 84], [264, 76]] },
      { w: 14, pts: [[-264, 242], [-140, 236], [-84, 238]] }, { w: 14, pts: [[2, 197], [50, 203], [150, 198], [264, 206]] },
      { w: 13, pts: [[82, 80], [87, 145], [80, 202]] }, { w: 13, pts: [[-84, 82], [-78, 150], [-84, 240]] },
      { w: 12, pts: [[170, 82], [166, 200]] }, { w: 12, pts: [[-172, 80], [-168, 238]] },
    ],
    bridges: [[8, 126, 28, 4.5, 1.57], [2, 188, 28, 4.5, 1.57]],
    boats: [[21, 86, 0.05], [-7.5, 146, 0.1], [12.8, 168, -0.1], [-8, 176, 0.05], [140, 82, 1.6], [-120, 79, 1.5], [84, 130, 0], [-80, 170, 0], [50, 79, 1.6], [-40, 82, 1.6], [200, 203, 1.5]],
    buildings: [['tower', 46, 118, 9, 9, 24, 0], ['church', -52, 150, 12, 24, 15, 1.57], ['factory', 54, 196, 16, 26, 11, 0]],
  },
  { // TRAMTOWN. Idea: rhythm. Trams, wires, car alarms, and a clock that covers for you.
    id: 'tramtown', z0: 520, z1: 780,
    pads: [
      ['at', 'square', 2, 27, 26, 42, 0],
      ['at', 'square', -22, 60, 28, 44, 0],                         // teach: one tram line crosses here
      ['at', 'square', -10, 93, 19, 38, 0],                         // fork: narrow and plain
      ['opt', 'carpark', 14, 94, 25, 42, 0],                        //   or wide open, and every car has an alarm
      ['at', 'square', -6, 132, 21, 46, 0, { at: [0, -5] }],        // a dog in the alley makes waiting expensive
      ['at', 'square', 29, 156, 27, 56, 0, { at: [0, 3] }],         // tense: two lines, both ways
      ['at', 'square', 16, 195, 19, 38, 0],                         // fork: a wire at each end
      ['opt', 'mattress', -7, 197, 18, 38, 0],                      //   or the mattress shop roof, right under the clock
      ['at', 'square', 30, 229, 21, 40, 0],
      ['at', 'mattress', 5, 259, 27, 42, 0],                        // relief: poof
    ],
    cats: [], dogs: [[-21, 122]],
    rails: [
      { pts: [[-264, 52], [-120, 56], [-40, 60], [30, 60], [120, 56], [264, 62]], trams: 4, len: 9, speed: 15 },
      { pts: [[-264, 150], [-110, 154], [-40, 154], [40, 154], [130, 150], [264, 152]], trams: 4, len: 9, speed: 17 },
      { pts: [[264, 159], [130, 157], [40, 161], [-40, 161], [-110, 161], [-264, 157]], trams: 4, len: 9, speed: 13 },
    ],
    wires: [[-24, 174.5, 40, 176, 8], [-24, 213, 26, 212, 8], [-44, 77.3, 1, 76.8, 7.5], [-44, 38, -8, 39, 7.5]],
    clock: [-27, 196, 9, 9, 34, 0],
    buildings: [['factory', -24, 236, 24, 16, 10, 1.57], ['tower', 46, 40, 9, 9, 26, 0], ['tower', -44, 98, 10, 9, 24, 0], ['factory', -46, 214, 16, 24, 11, 0]],
  },
  { // THE HILLS. Idea: long quiet strides between gardens, dogs that hurry you, one enormous sneeze.
    id: 'hills', z0: 780, z1: 1040,
    pads: [
      ['at', 'park', 41, 32, 30, 42, 0],
      ['at', 'grass', 28, 67, 20, 38, 0],                           // fork: a small safe garden
      ['opt', 'hay', 5, 69, 20, 38, 0, { dog: [-13, 3] }],          //   or silent hay with a dog in it
      ['at', 'grass', 42, 101, 21, 40, 0, { dog: [-14, 4] }],       // teach: he grumbles while you linger
      ['at', 'field', 6, 143, 28, 54, 0, { at: [2, -8] }],          // the sneeze starts once this foot is down. Fork: the near field
      ['opt', 'hay', 32, 146, 20, 38, 0],                           //   or one great stride to the haystacks
      ['at', 'grass', 19, 184, 20, 39, 0, { dog: [14, 6] }],        // tense: long step, washing line, dog again
      ['at', 'grass', -16, 218, 20, 39, 0.06, { cat: [0, 3] }],
      ['at', 'hay', 0, 258, 30, 42, 0, { at: [0, 1] }],                             // relief
    ],
    cats: [], dogs: [], sneezeAt: 128,
    wires: [[2, 164.5, 34, 165.5, 5], [-32, 197.5, -2, 198.5, 5], [16, 85.5, 56, 84.5, 5]],
    buildings: [['barn', 52, 172, 12, 18, 8, 0.3], ['church', -44, 104, 11, 20, 14, 1.3], ['barn', -44, 176, 12, 18, 8, -0.3]],
  },
  { // HOME. Garden path, one creaky step.
    id: 'home', z0: 1040, z1: 1170,
    pads: [
      ['at', 'field', -23, 31, 32, 44, 0],
      ['at', 'sand', -10, 65, 20, 38, 0],                           // fork: Dad's gravel, crunchy
      ['opt', 'grass', 13, 67, 20, 38, 0, { cat: [0, -2] }],        //   or the lawn. The family cat is on the lawn
      ['at', 'grass', -24, 99, 21, 38, 0],                          // fork: the flower bed side, quiet
      ['opt', 'sand', -1, 101, 18, 38, 0],                          //   or straight up the path
      ['at', 'step', 2, 138, 60, 38, 0],                            // the doorstep. It creaks.
    ],
    cats: [], dogs: [], buildings: [],
  },
];

// ---- other nights. Same walk, different town: the streets and houses are dealt again, some forks shut (houses grow over them),
// others open, a few places change underfoot, and the animals have moved. Night 1 is exactly the map above.
// shut: pads by id. open: [route pad it belongs to, type, x, z, w, l, yaw], z local to the district. kinds: pad id to another surface.
// cats, dogs: pad id to a place in it, or null for a night off. strays: dogs who live between the pads.
export const NIGHTS = {
  1: { weather: 'clear', mirror: false },
  2: { weather: 'snow', mirror: true, deal: 1, hard: 0.1, shut: ['oldtown3', 'canals3', 'hills2', 'home4'], open: [['oldtown6', 'park', -32, 227, 19, 38, 0], ['hills7', 'hay', 16, 219, 18, 38, 0]], kinds: { oldtown5: 'park', canals4: 'park', tramtown3: 'square' },
    cats: { oldtown4: null, oldtown1: [5, 8], canals6: null, canals4: [4, 2], tramtown0: [-6, 6], hills6: [4, 9], hills7: null, home2: [1, 6] }, dogs: { canals8: null, hills3: null, hills0: [-17, 6], home0: [18, 4] }, strays: { tramtown: [[-40, 60]] } },
  3: { weather: 'storm', mirror: false, deal: 2, hard: 0.18, shut: ['oldtown7', 'canals8', 'tramtown3', 'hills5', 'home2'], open: [['hills8', 'grass', -28, 256, 19, 38, 0]], kinds: { oldtown1: 'square', canals9: 'square', tramtown9: 'carpark', hills1: 'hay' },
    cats: { oldtown3: null, oldtown2: [3, 7], canals6: null, canals1: [3, 8], tramtown4: [-4, 8], hills7: null, hills3: [3, -8], home3: [-3, 6] }, dogs: { hills2: [-13, 3], hills3: null, hills6: null, hills4: [17, -6], oldtown8: [19, 2] }, strays: { tramtown: [[14, 130]] } },
};
export function planFor(night = 1) {
  if (NIGHTS[night]) return NIGHTS[night]; const R = rng(night * 7331), weather = ['clear', 'snow', 'storm'][(night - 1) % 3], plan = { weather, mirror: night % 2 === 0, deal: night, hard: Math.min(0.45, 0.18 + (night - 3) * 0.04), shut: [], open: [], kinds: {}, cats: {}, dogs: {} };
  for (const D of DISTRICTS) D.pads.forEach((p, n) => { const id = D.id + n; if (p[0] === 'opt' && R() < 0.45) plan.shut.push(id); if (p[7]?.cat && R() < 0.5) plan.cats[id] = null; else if (R() < 0.14 && p[1] !== 'water' && p[1] !== 'step') plan.cats[id] = [Math.round(R.range(-5, 5)), Math.round(R.range(5, 10)) * (R() < 0.5 ? 1 : -1)]; if (p[7]?.dog && R() < 0.4) plan.dogs[id] = null; });
  for (const o of [...NIGHTS[2].open, ...NIGHTS[3].open]) if (R() < 0.5) plan.open.push(o);
  return plan;
}
export function districtsFor(plan) {
  return DISTRICTS.map(D => {
    const pads = []; D.pads.forEach((p, n) => {
      const id = D.id + n; if (plan.shut?.includes(id) && p[0] === 'opt') return; const ex = { ...(p[7] || {}), id }, q = p.slice(0, 7); if (plan.kinds?.[id]) q[1] = plan.kinds[id];
      for (const k of ['cat', 'dog']) { const m = plan[k + 's']; if (m && id in m) { if (m[id]) ex[k] = m[id]; else delete ex[k]; } }
      pads.push([...q, ex]);
    });
    (plan.open || []).forEach(([after, ...p], k) => { let i = pads.findIndex(q => q[7].id === after); if (i < 0) return; while (pads[i + 1]?.[0] === 'opt') i++; pads.splice(i + 1, 0, ['opt', ...p, { id: after + 'x' + k }]); });
    return { ...D, pads, dogs: plan.strays?.[D.id] || D.dogs };
  });
}
