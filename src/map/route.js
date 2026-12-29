// The level, written by hand. Every line is [type, x, z, width, length, yaw, extras], z local to its district.
// 'at' lines are the intended walk: feet alternate, right foot first. 'opt' lines are the other choices.
// at: where in the pad the intended step falls. Long pads leave room for a greedier stride.
// lane: how the giant is meant to feel here.
export const DISTRICT_LEN = 260;
export const DISTRICTS = [
  { // OLD TOWN. Idea: squares are safe, roofs are loud. Big easy squares first, then one with a cat in the middle.
    id: 'oldtown', z0: 0, z1: 260,
    spawn: ['square', 0, 14, 48, 56, 0],
    pads: [
      ['at', 'square', -12, 54, 30, 44, 0.05],
      ['at', 'park', 14, 88, 32, 44, -0.06],
      ['at', 'square', -14, 122, 24, 42, 0.08],
      ['at', 'square', 15, 165, 33, 56, 0, { cat: [-1, -5], at: [0, -7] }],       // teach: the cat has the middle, there is room beside it
      ['at', 'square', -20, 190, 21, 39, -0.1],                     // tense: narrow, church on one side
      ['at', 'square', 8, 226, 21, 40, 0.06],
      ['at', 'park', -14, 258, 34, 40, 0],                          // relief: soft grass
    ],
    cats: [[36, 128]], dogs: [],
    buildings: [['church', 36, 200, 13, 24, 15, -1.57], ['tower', -34, 156, 8, 8, 20, 0.1], ['tower', 40, 66, 7, 7, 18, 0], ['church', -48, 92, 12, 22, 13, 1.57]],
  },
  { // THE CANALS. Idea: water is quiet but follows you home. Dry quays are small, the canal is wide.
    id: 'canals', z0: 260, z1: 520,
    pads: [
      ['at', 'square', 12, 32, 26, 42, 0],                          // checkpoint
      ['at', 'square', -16, 64, 22, 40, 0.06],
      ['at', 'water', 12, 98, 24, 40, 0],                           // teach: only the canal is open, gentle feet are fine
      ['at', 'square', -21, 138, 21, 56, 0, { at: [0, -8] }],
      ['at', 'water', 2, 161, 24, 42, 0],                           // tense: a slot between two bridges, boats either side
      ['at', 'square', -31, 193, 20, 39, 0.05, { cat: [0, 2] }],
      ['at', 'square', -3, 227, 21, 40, -0.06],
      ['at', 'park', -27, 258, 32, 42, 0],                          // relief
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
    boats: [[21, 86, 0.05], [-7.5, 146, 0.1], [11.5, 168, -0.1], [-8, 176, 0.05], [140, 82, 1.6], [-120, 79, 1.5], [84, 130, 0], [-80, 170, 0], [50, 79, 1.6], [-40, 82, 1.6], [200, 203, 1.5]],
    buildings: [['tower', 46, 118, 9, 9, 24, 0], ['church', -52, 150, 12, 24, 15, 1.57], ['factory', 54, 196, 16, 26, 11, 0]],
  },
  { // TRAMTOWN. Idea: rhythm. Trams, wires, car alarms, and a clock that covers for you.
    id: 'tramtown', z0: 520, z1: 780,
    pads: [
      ['at', 'square', 3, 27, 26, 42, 0],
      ['at', 'square', -22, 60, 28, 44, 0],                         // teach: one tram line crosses here
      ['at', 'carpark', 11, 92, 25, 42, 0],                         // alarms if you thump
      ['at', 'square', -7, 131, 21, 50, 0, { at: [0, -4] }],
      ['at', 'square', 29, 157, 27, 62, 0, { at: [0, 2] }],                         // tense: two lines, both ways
      ['at', 'square', 8, 194, 20, 40, 0.05],                       // under the clock, a wire at each end
      ['at', 'square', 39, 228, 20, 40, 0],
      ['at', 'mattress', 14, 258, 27, 42, 0],                       // relief: poof
    ],
    cats: [], dogs: [[-24, 128]],
    rails: [
      { pts: [[-264, 52], [-120, 56], [-40, 60], [30, 60], [120, 56], [264, 62]], trams: 4, len: 9, speed: 15 },
      { pts: [[-264, 150], [-110, 154], [-40, 154], [40, 154], [130, 150], [264, 152]], trams: 4, len: 9, speed: 17 },
      { pts: [[264, 159], [130, 157], [40, 161], [-40, 161], [-110, 161], [-264, 157]], trams: 4, len: 9, speed: 13 },
    ],
    wires: [[-24, 174.5, 40, 176, 8], [-24, 213, 26, 212, 8], [-44, 81.5, 0, 81, 7.5], [-44, 38, -8, 39, 7.5]],
    clock: [-27, 196, 9, 9, 34, 0],
    buildings: [['factory', -14, 244, 24, 16, 10, 1.57], ['tower', 46, 40, 9, 9, 26, 0], ['tower', -44, 98, 10, 9, 24, 0], ['factory', -46, 214, 16, 24, 11, 0]],
  },
  { // THE HILLS. Idea: long quiet strides between gardens, dogs that hurry you, one enormous sneeze.
    id: 'hills', z0: 780, z1: 1040,
    pads: [
      ['at', 'park', 41, 38, 30, 54, 0, { at: [0, -6] }],
      ['at', 'grass', 13, 66, 22, 40, 0.08],
      ['at', 'grass', 35, 102, 21, 40, -0.1, { dog: [15, 2] }],      // teach: he grumbles while you linger
      ['at', 'field', 0, 143, 28, 54, 0, { at: [2, -6] }],
      ['opt', 'hay', 31, 146, 20, 38, 0],                            // the sneeze starts once this foot is down
      ['at', 'grass', 19, 184, 20, 39, 0, { dog: [-15, 6] }],        // tense: long step, dog, washing line
      ['at', 'grass', -16, 218, 20, 39, 0.06, { cat: [0, 3] }],
      ['at', 'hay', 0, 257, 30, 42, 0],                              // relief
    ],
    cats: [], dogs: [], sneezeAt: 128,
    wires: [[2, 164.5, 34, 165.5, 5], [-32, 197.5, -2, 198.5, 5], [0, 85, 28, 84.5, 5]],
    buildings: [['barn', 52, 172, 12, 18, 8, 0.3], ['church', -44, 104, 11, 20, 14, 1.3], ['barn', -44, 176, 12, 18, 8, -0.3]],
  },
  { // HOME. Garden path, one creaky step.
    id: 'home', z0: 1040, z1: 1170,
    pads: [
      ['at', 'field', -23, 31, 32, 44, 0],
      ['at', 'sand', 5, 68, 24, 42, 0],
      ['at', 'grass', -16, 102, 26, 42, 0],
      ['at', 'step', 2, 138, 60, 38, 0],                              // the doorstep. It creaks.
    ],
    cats: [[-12, 104]], dogs: [], buildings: [],
  },
];
