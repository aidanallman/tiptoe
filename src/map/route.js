// The level, written by hand. Every line is [type, x, z, width, length, yaw, extras], z local to its district.
// 'at' lines are the intended walk: feet alternate, right foot first. 'opt' lines are the other choices.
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
      ['at', 'square', 14, 158, 33, 42, 0, { cat: [-1, 1] }],       // teach: the cat has the middle, there is room beside it
      ['opt', 'grass', 38, 142, 20, 38, 0.1],
      ['at', 'square', -12, 192, 21, 39, -0.1],                     // tense: narrow, church on one side
      ['opt', 'park', -34, 204, 24, 40, 0],
      ['at', 'square', 13, 222, 21, 40, 0.06],
      ['opt', 'grass', 28, 240, 22, 38, 0.12],
      ['at', 'park', -12, 254, 34, 42, 0],                          // relief: soft grass
    ],
    cats: [[-34, 204]], dogs: [],
    buildings: [['church', 36, 196, 13, 24, 15, -1.57], ['tower', -32, 158, 8, 8, 20, 0.1], ['tower', 40, 66, 7, 7, 18, 0], ['church', -48, 92, 12, 22, 13, 1.57]],
  },
  { // THE CANALS. Idea: water is quiet but follows you home. Dry quays are small, the canal is wide.
    id: 'canals', z0: 260, z1: 520,
    pads: [
      ['at', 'square', 13, 28, 28, 42, 0],                          // checkpoint
      ['at', 'square', -13, 62, 22, 40, 0.06],
      ['at', 'water', 10, 96, 24, 42, 0],                           // teach: only the canal is open, gentle feet are fine
      ['at', 'square', -16, 128, 21, 40, 0],
      ['opt', 'water', 4, 142, 24, 40, 0],
      ['at', 'square', 21, 160, 22, 40, 0.05, { cat: [0, 2] }],
      ['at', 'water', -2, 188, 24, 40, 0],                          // tense: a slot between two bridges, boats either side
      ['opt', 'square', -26, 204, 20, 38, 0],
      ['at', 'square', 24, 218, 21, 40, -0.06],
      ['at', 'park', -10, 250, 34, 42, 0],                          // relief
    ],
    cats: [[-26, 202]], dogs: [],
    canals: [
      { w: 26, pts: [[8, 78], [8, 100], [4, 130], [-1, 165], [-3, 212]], main: true },
      { w: 14, pts: [[-264, 82], [-150, 78], [-60, 84], [8, 80], [70, 78], [160, 84], [264, 76]] },
      { w: 14, pts: [[-264, 206], [-140, 214], [-50, 228], [-3, 226], [50, 244], [150, 214], [264, 220]], },
      { w: 13, pts: [[82, 80], [86, 150], [80, 226]] }, { w: 13, pts: [[-84, 82], [-78, 150], [-86, 218]] },
      { w: 12, pts: [[170, 82], [166, 214]] }, { w: 12, pts: [[-172, 80], [-168, 210]] },
    ],
    bridges: [[5, 119, 26, 4.5, 1.57], [0, 164.5, 26, 4.5, 1.57], [-3, 211, 26, 4.5, 1.57]],
    boats: [[17.5, 84, 0.05], [-7.5, 150, 0.1], [11, 172, -0.1], [-12, 178, 0.05], [140, 82, 1.6], [-120, 79, 1.5], [84, 130, 0], [-80, 170, 0], [50, 79, 1.6], [-40, 82, 1.6], [200, 215, 1.5]],
    buildings: [['tower', 46, 118, 9, 9, 24, 0], ['church', -46, 150, 12, 24, 15, 1.57], ['factory', 54, 196, 16, 26, 11, 0]],
  },
  { // TRAMTOWN. Idea: rhythm. Trams, wires, car alarms, and a clock that covers for you.
    id: 'tramtown', z0: 520, z1: 780,
    pads: [
      ['at', 'square', 14, 24, 28, 42, 0],
      ['at', 'square', -11, 60, 28, 42, 0],                         // teach: one tram line crosses here
      ['at', 'carpark', 15, 92, 26, 42, 0],                         // alarms if you thump
      ['opt', 'square', 36, 106, 19, 38, 0],
      ['at', 'square', -13, 126, 21, 40, 0],
      ['at', 'square', 12, 160, 30, 44, 0],                         // tense: two lines, both ways
      ['opt', 'rooftop', 36, 140, 21, 40, 0],
      ['at', 'square', -14, 194, 20, 40, 0.05, { wires: true }],
      ['opt', 'carpark', -36, 178, 26, 40, 0],
      ['at', 'square', 11, 226, 20, 40, 0],
      ['at', 'mattress', -13, 256, 28, 42, 0],                      // relief: poof
    ],
    cats: [[36, 106]], dogs: [[-32, 126]],
    rails: [
      { pts: [[-264, 52], [-120, 56], [-40, 60], [30, 60], [120, 56], [264, 62]], trams: 4, len: 9, speed: 15 },
      { pts: [[-264, 150], [-110, 154], [-40, 154], [40, 154], [130, 150], [264, 152]], trams: 4, len: 9, speed: 17 },
      { pts: [[264, 159], [130, 157], [40, 161], [-40, 161], [-110, 161], [-264, 157]], trams: 4, len: 9, speed: 13 },
    ],
    wires: [[-40, 173, 40, 175, 8], [-40, 214.5, 42, 206, 8], [-44, 79, 42, 77, 7.5], [-44, 41, 42, 42, 7.5]],
    clock: [38, 196, 9, 9, 34, 0],
    buildings: [['factory', -46, 246, 26, 18, 10, 1.57], ['tower', 46, 40, 9, 9, 26, 0], ['tower', -44, 92, 10, 9, 24, 0], ['factory', 46, 238, 16, 26, 11, 0]],
  },
  { // THE HILLS. Idea: long quiet strides between gardens, dogs that hurry you, one enormous sneeze.
    id: 'hills', z0: 780, z1: 1040,
    pads: [
      ['at', 'park', 14, 32, 30, 42, 0],
      ['at', 'grass', -14, 68, 24, 40, 0.08],
      ['at', 'grass', 13, 104, 22, 40, -0.1, { dog: [15, 2] }],      // teach: he grumbles while you linger
      ['opt', 'hay', 30, 88, 22, 38, 0.2],
      ['at', 'field', -15, 142, 30, 42, 0],                          // the sneeze starts once this foot is down
      ['at', 'grass', 14, 182, 20, 39, 0, { dog: [-15, 6] }],        // tense: long step, dog, washing line
      ['opt', 'hay', 36, 166, 22, 38, 0],
      ['at', 'grass', -14, 222, 20, 39, 0.06, { cat: [0, 3] }],
      ['opt', 'field', -36, 208, 24, 40, 0],
      ['at', 'hay', 12, 252, 30, 42, 0],                             // relief
    ],
    cats: [], dogs: [], sneezeAt: 128,
    wires: [[2, 160, 32, 161.5, 5], [-32, 200, -2, 201, 5], [-34, 91, -4, 90, 5]],
    buildings: [['barn', 44, 128, 12, 18, 8, 0.4], ['church', -44, 104, 11, 20, 14, 1.3], ['barn', -46, 172, 12, 18, 8, -0.3]],
  },
  { // HOME. Garden path, one creaky step.
    id: 'home', z0: 1040, z1: 1170,
    pads: [
      ['at', 'field', -12, 28, 32, 44, 0],
      ['at', 'sand', 13, 66, 24, 42, 0],
      ['at', 'grass', -12, 100, 26, 42, 0],
      ['at', 'step', 2, 138, 60, 38, 0],                              // the doorstep. It creaks.
    ],
    cats: [[-12, 104]], dogs: [], buildings: [],
  },
];
