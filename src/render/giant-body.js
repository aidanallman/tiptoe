// The performance. Reads the sim, decides what the giant feels, and solves every joint in world space.
// Feet are law: they go exactly where the sim puts them. Everything above them is acting.
import { REST, BONES, BI, ARM_DIR, UPPER_ARM, FOREARM, THIGH, SHIN, ANKLE_H, SOLE_Z, BALL_Z, HIP_X, EYE_SY } from './giant-rig.js';
import { FACE, FACE_KEYS, Face } from './giant-face.js';

const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const LEG = THIGH + SHIN, TAU = Math.PI * 2;

class Spring { // one number that overshoots nicely
  constructor(x = 0) { this.x = x; this.v = 0; }
  to(t, w, z, dt, snap) { if (snap) { this.x = t; this.v = 0; return t; } const n = Math.max(1, Math.ceil(dt * w / 0.25)), h = dt / n; for (let i = 0; i < n; i++) { this.v += (w * w * (t - this.x) - 2 * z * w * this.v) * h; this.x += this.v * h; } return this.x; }
}
class Spring3 { constructor() { this.a = [new Spring(), new Spring(), new Spring()]; } to(x, y, z, w, d, dt, snap, out) { return out.set(this.a[0].to(x, w, d, dt, snap), this.a[1].to(y, w, d, dt, snap), this.a[2].to(z, w, d, dt, snap)); } }

// Arms: p = hand from the chest joint, a = where the fingers point, n = back of the hand, c = curls [index, middle, ring, thumb], s = spread, pole = elbow side
const ARM = {
  hang:   { p: [23, -23, 6], a: [.25, -.95, .15], n: [.95, .25, .1], c: [.35, .4, .45, .2], s: .05, pole: [.7, -.1, -1] },
  shoes:  { p: [25, -9, 15], a: [-.15, -.35, .92], n: [.25, .88, .35], c: [1.35, 1.4, 1.45, .7], s: 0, pole: [.9, -.6, -.6] },
  shoesUp:{ p: [29, -2, 12], a: [.1, -.25, .95], n: [.2, .92, .25], c: [1.4, 1.45, 1.5, .7], s: 0, pole: [1, -.5, -.4] },
  tip:    { p: [24, 1, 17], a: [.52, .12, .82], n: [-.12, .98, -.1], c: [.18, .32, .5, .1], s: .2, pole: [.8, -.9, -.5] },
  out:    { p: [31, 5, 7], a: [.88, .34, .28], n: [-.34, .93, 0], c: [.0, .08, .12, -.1], s: .42, pole: [.4, -1, -.3] },
  panic:  { p: [27, 16, 6], a: [.6, .78, .1], n: [-.6, .5, -.5], c: [-.15, -.1, -.1, -.3], s: .55, pole: [1, -.3, -.3] },
  sorry:  { p: [13, 3, 23], a: [-.35, .9, .2], n: [.35, -.05, -.95], c: [.1, .15, .2, 0], s: .16, pole: [.9, -.9, 0] },
  tuck:   { p: [11, -1, 20], a: [-.75, .45, .3], n: [.35, .3, .88], c: [1.0, 1.05, 1.1, .5], s: 0, pole: [1, -.8, -.2] },
  side:   { p: [19.5, -26, 1], a: [.04, -1, .05], n: [1, .04, 0], c: [.03, .03, .03, .05], s: 0, pole: [.8, 0, -1] },
  torch:  { p: [18, 39, 4], a: [.1, .95, .3], n: [.35, .35, -.85], c: [1.4, 1.45, 1.5, .8], s: 0, pole: [1, .1, -.2] },
  tablet: { p: [7, -8, 21], a: [-.92, .35, .1], n: [.3, .15, .94], c: [.7, .75, .8, .3], s: 0, pole: [1, -.7, -.1] },
  branch: { p: [29, 26, 4], a: [.35, .92, .1], n: [-.9, .35, .1], c: [.1, .5, .25, -.2], s: .6, pole: [.6, -1, 0] },
  branch2:{ p: [30, 13, 4], a: [.75, .62, .1], n: [-.62, .75, .1], c: [.35, .05, .3, -.2], s: .6, pole: [1, -.4, 0] },
  cover:  { p: [12, 26.5, 20.2], a: [-.34, .93, -.12], n: [.12, .12, 1], c: [.12, .16, .2, .1], s: .4, pole: [1, -.35, .1] },
  cover2: { p: [13, 20.5, 21], a: [-.34, .93, -.12], n: [.12, .12, 1], c: [.14, .22, 1.35, .85], s: .4, pole: [1, -.35, .1] },
  hands:  { p: [8, -6, 20], a: [-.55, -.25, .75], n: [.55, .7, .3], c: [.9, .95, 1.0, .4], s: 0, pole: [1, -.6, -.3] },
  pump:   { p: [15, 6, 20], a: [-.25, .93, .2], n: [.6, .1, -.75], c: [1.5, 1.55, 1.6, .9], s: 0, pole: [1, -.9, -.2] },
  kiss:   { p: [12, 12, 24], a: [-.45, .85, .1], n: [.45, .3, .8], c: [.95, .5, .2, .85], s: .2, pole: [1, -.8, 0] },
  tada:   { p: [29, 14, 10], a: [.6, .78, .15], n: [-.7, .5, -.5], c: [-.1, -.05, 0, -.25], s: .5, pole: [.8, -.8, -.2] },
  wave:   { p: [22, 22, 12], a: [.15, .98, .1], n: [.1, 0, -1], c: [.05, .05, .1, 0], s: .35, pole: [1, -.8, 0] },
};
const WRIST = 1.2, SWING = .30; // how far a shoe may swing from where it hangs, as a share of its laces
const PINCH = { a: [-.30, .93, .05], n: [.12, .0, .95], tip: [-4.8, 97.4, 25.6], back: 15, c: [.45, 1.5, 1.6, .05], pole: [1, -.8, .1] }; // from below: finger one side, thumb the other, forearm straight into the sleeve
export const POSES = ['liberty', 'lighthouse', 'tree', 'mountain'];
export function poseName(p) {
  if (p === null || p === undefined || p === false) return null; if (typeof p === 'number') return POSES[((p % 4) + 4) % 4]; p = String(p).toLowerCase();
  if (/lib|statue|torch/.test(p)) return 'liberty'; if (/light|house|beacon/.test(p)) return 'lighthouse'; if (/tree|bird/.test(p)) return 'tree'; if (/mount|hill|duck|rock/.test(p)) return 'mountain'; return POSES[p.length % 4];
}

export { PINCH };
export class Body {
  constructor(THREE) {
    const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(); this.T = THREE;
    this.bones = BONES.map(() => new THREE.Bone()); for (const b of this.bones) { b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; }
    this.inv = BONES.map(n => new THREE.Matrix4().makeTranslation(-REST[n][0], -REST[n][1], -REST[n][2]));
    this.rest = {}; for (const n of BONES) this.rest[n] = V().fromArray(REST[n]);
    this.P = {}; this.Q = {}; for (const n of BONES) { this.P[n] = V(); this.Q[n] = Q(); }
    this.v = Array.from({ length: 24 }, V); this.q = Array.from({ length: 12 }, Q); this.m = new THREE.Matrix4(); this.m2 = new THREE.Matrix4(); this.sc = V();
    this.X = new THREE.Vector3(1, 0, 0); this.Y = new THREE.Vector3(0, 1, 0); this.Z = new THREE.Vector3(0, 0, 1);
    // rest frames of the hands and the direction of each arm
    this.armRest = [1, -1].map(k => { const a = new THREE.Vector3(ARM_DIR[0] * k, ARM_DIR[1], 0), n = new THREE.Vector3(.643 * k, .766, 0), t = V().crossVectors(a, n); return { a, n, t, q: Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a, n, t)).invert() }; });
    this.foot = [0, 1].map(() => ({ pitch: new Spring(), toe: new Spring(), squash: new Spring(), air: 0, soft: 1, sinceLand: 9, x: 0, y: 0, z: 0, yaw: 0, yawS: new Spring(), wig: new Spring() }));
    this.arm = [0, 1].map(() => ({ p: new Spring3(), a: new Spring3(), n: new Spring3(), pole: new Spring3(), c: [0, 1, 2, 3].map(() => new Spring()), s: new Spring() }));
    this.pel = new Spring3(); this.s = {}; for (const k of ['pyaw', 'proll', 'ppitch', 'cyaw', 'croll', 'cpitch', 'hyaw', 'hpitch', 'hroll', 'shL', 'shR', 'rise', 'chestS', 'ex', 'ey', 'crouch', 'nose', 'toeCurl', 'puff']) this.s[k] = new Spring();
    this.jig = {}; for (const [k, w, z] of [['tuft', 9.5, .16], ['hairF', 13, .25], ['hairB', 10, .28], ['hem', 9, .24], ['belly', 10, .22], ['cheekL', 15, .25], ['cheekR', 15.5, .25], ['earL', 22, .2], ['earR', 21, .2]]) this.jig[k] = { p: V(), v: V(), o: V(), w, z };
    this.birds = [0, 1, 2].map(i => ({ hop: new Spring(), turn: new Spring(), turnT: 0, next: 3 + i * 2.3 })); this.shoe = [0, 1].map(i => ({ p: V(), v: V(), yaw: new Spring(), L: i ? 24.5 : 21 }));
    this.grip = V(); this.head = V(); this.eyeC = [V(), V()]; this.face = new Face(); this.goalFace = { ...FACE.calm };
    this.t = 0; this.fresh = true; this.fx = { wince: 0, relief: 0, sorry: 0, shh: 0, pleased: 0, cat: 0, land: 9, loud: 0, sneeze: 9, pinch: 0, startle: 0, slip: 0 }; this.forcePose = null; this.forceFace = null; this.pose = null; this.glance = { t: 0, x: 0, y: 0 }; this.lookW = V(); this.noise = 0; this.quiet = 0; this.circ = this.rock = 0; this.proudN = 0; this.streak = 0; this.gustDir = 0; this.chill = 0; this.breaths = [];
    this._wm = [0, 1].map(() => ({ p: [0, 0, 0], a: [0, 0, 0], n: [0, 0, 0], c: [0, 0, 0, 0], s: 0, pole: [0, 0, 0] })); Object.assign(this.fx, { proud: 0, twitch: 0, flinch: 0, slide: 0, soon: 0 }); this.windS = new Spring(); this.gusty = { tuft: 900, hairF: 900, hairB: 700, hem: 300, belly: 120 };
  }
  event(e) {
    const f = this.fx; switch (e.type) {
      case 'land': { const l = clamp(e.loud ?? 0), k = this.foot[e.foot ?? 0]; k.soft = 1 - l; k.sinceLand = 0; k.squash.v += 1.2 + l * 5; f.land = 0; f.loud = l; this.hushed = !!e.unheard; const ouch = e.unheard ? 0 : Math.max(l, e.woke ? .24 + Math.min(.4, e.woke * .02) : 0); if (ouch > .22) { f.wince = Math.max(f.wince, .55 + ouch * 1.3); f.winceK = ouch; this.jolt = l; } else { f.wince = 0; f.relief = e.unheard ? 1.15 : .7; } if (ouch > .6) f.sorry = 1.6; if (e.silent && this.noise > 45 && (e.streak || 0) < 3) f.shh = 1.2;
        this.streak = e.unheard ? e.streak || 1 : e.unheard === undefined ? this.streak : 0; if (e.unheard && e.streak) { f.proud = .56; this.proudN = e.streak; if (e.streak >= 3) { f.relief = 0; f.shh = 0; } } if (e.stumble) { f.wince = Math.max(f.wince, 1.1); f.winceK = Math.max(f.winceK || 0, .8); } break; }
      case 'twitch': f.twitch = .85; f.relief = 0; break; case 'totter': f.totter = .5; break; case 'flash': f.flinch = .62; break; case 'gustSoon': f.soon = 1.6; this.gustDir = e.dir || 1; break; case 'slide': f.slide = .55; break;
      case 'squash': f.wince = Math.max(f.wince, 1.3); f.winceK = Math.max(f.winceK || 0, .8); f.sorry = 1.8; break;
      case 'cat': f.wince = 1.5; f.winceK = 1; f.sorry = 2; break; case 'dog': if ((e.level ?? 0) < 2) f.shh = 1.1; break; case 'catLook': f.cat = 1.6; break;
      case 'wire': case 'alarm': case 'tramBell': f.wince = Math.max(f.wince, .9); f.winceK = Math.max(f.winceK || 0, .5); break;
      case 'splash': if (this.hushed && f.land < .1) break; f.wince = Math.max(f.wince, .5); f.winceK = Math.max(f.winceK || 0, .3); break; case 'poof': f.pleased = 1.6; break;
      case 'clock': f.startle = e.n === 1 ? .6 : 0; break; case 'slip': f.slip = 1; break; case 'sneezeStart': f.pinch = 0; break; case 'sneezeHeld': f.pinch = .9; f.relief = 2.2; break; case 'sneeze': f.sneeze = 0; f.sorry = 2.4; break;
      case 'checkpoint': f.pleased = 1.4; break; case 'caught': this.pose = poseName(e.pose ?? Math.floor(this.t * 7)); break;
    } }
  // breath you can see: one puff per exhale in the cold, a big one when he finally lets it go
  exhale(dt, breathe, cold, big) { const out = breathe < this.lastB; this.lastB = breathe; this.puffT = (this.puffT || 0) - dt; if (!cold) return; if (this.held || (out && !this.wasOut) || big && this.puffT < -.12) { if (this.puffT < 0 || this.held) { this.breaths.push(this.held ? 1.6 : 1); this.puffT = big ? .18 : .5; } } this.wasOut = out; this.held = 0; }
  set(name, P, Q, sx = 1, sy = 1, sz = 1) { const b = this.bones[BI[name]]; b.matrixWorld.compose(P, Q, this.sc.set(sx, sy, sz)); }
  // child joint carried rigidly by a parent
  carry(name, parent, Qp = this.Q[parent], Pp = this.P[parent]) { return this.P[name].subVectors(this.rest[name], this.rest[parent]).applyQuaternion(Qp).add(Pp); }
  euler(q, x, y, z) { const e = this._e ||= new this.T.Euler(); return q.setFromEuler(e.set(x, y, z, 'YXZ')); }

  update(dt, st, camera) {
    const { P, Q, v, q, s, fx, rest } = this; const feet = st.feet, phase = st.phase || 'play'; dt = Math.min(Math.max(dt, 0), .1);
    let snap = this.fresh; for (let i = 0; i < 2; i++) { const f = this.foot[i], g = feet[i]; if (Math.hypot(g.x - f.x, g.z - f.z) > 22 + dt * 200) snap = true; f.x = g.x; f.y = g.y || 0; f.z = g.z; f.yaw = g.yaw || 0; }
    this.fresh = false; this.t += dt; const t = this.t; for (const k in fx) if (k === 'land' || k === 'sneeze') fx[k] += dt; else if (k !== 'loud' && k !== 'winceK') fx[k] = Math.max(0, fx[k] - dt);
    this.noise = st.noise || 0; const wob = clamp(st.wobble || 0), up = !!st.up || feet[0].y > .4 || feet[1].y > .4, mv = st.up ? st.active : feet[0].y >= feet[1].y ? 0 : 1, sd = 1 - mv, M = this.foot[mv], G = this.foot[sd], side = sd === 0 ? 1 : -1;
    const pose = phase === 'caught' ? (this.pose || 'liberty') : (this.pose = null, this.forcePose && POSES.includes(this.forcePose) ? this.forcePose : null), sm = this.forcePose || phase;
    const airK = up ? ss(0, 7, M.y) : 0; const sneezeK = clamp(st.sneeze || 0);
    const goal = { L: ARM.tip, R: ARM.shoes, hunch: .16, roll: 0, cyaw: 0, shrug: .35, crouch: 0, hp: 0, hy: 0, hr: 0, rise: 0, armW: 11, face: 'calm', eyes: null, breath: 1 };

    // ---- what is the giant doing?
    const lx = st.drop ? st.drop.x : M.x, lz = st.drop ? st.drop.z : M.z;
    const fwd = clamp(((M.x - G.x) * Math.sin(G.yaw) + (M.z - G.z) * Math.cos(G.yaw)) / 40, -1, 1.3);
    if (up) { goal.L = ARM.out; goal.shrug = .72; goal.hunch = fwd < 0 ? .24 - fwd * .10 : lerp(.24, -.07, Math.min(fwd, 1)); if (st.falling) goal.hunch += .10; goal.rise = 1; goal.face = 'breath'; goal.breath = 0; goal.armW = 9; goal.R = ARM.shoesUp; }
    else { goal.face = this.noise > 55 ? 'sneak' : 'calm'; goal.hunch = .30 - .12 * ss(.3, 1.4, fx.land); goal.hp = -.14 + .1 * ss(.3, 1.4, fx.land); }
    this.airT = up ? (this.airT || 0) + dt : 0; const hold = ss(.5, 1.6, this.airT), strain = ss(1.2, 5, this.airT); // a held pose is never still: sway, strain, a nervous look round
    if (up) { goal.roll += hold * (.035 * Math.sin(t * 1.55) + .012 * strain * Math.sin(t * 19)); goal.hunch += hold * .03 * Math.sin(t * 1.15 + 1); goal.hr -= hold * .04 * Math.sin(t * 1.55 - .6); goal.shrug += strain * (.25 + .05 * Math.sin(t * 21)); const c = this.airT % 2.3; if (hold > .5 && c > 1.75 && c < 2.15) goal.dart = Math.sin(Math.floor(this.airT / 2.3) * 2.4 + 1) > 0 ? 1 : -1; }
    this.lookW.set(lx, 0, lz);
    // ---- losing his balance, in four stages anyone can read on a phone: fingers and toes, circling arm, both arms, full windmill
    this.circ += dt * (4.2 + 9 * wob); this.rock += dt * (2.3 + 3.4 * wob); const ph = this.circ, rk = this.rock, w1 = ss(.01, .14, wob), w2 = ss(.12, .38, wob), w3 = ss(.42, .66, wob), w4 = ss(.72, .95, wob);
    if (up && wob > .01 && !pose) {
      const arm = (o, k, g0, a0, rad, on) => { const W = this._wm[o]; const y = (o ? -3 : 10) + rad * (o ? .55 : 1) * Math.sin(ph * k + o * 2.6), z = (o ? 7 : 4) + rad * (o ? .8 : .62) * Math.cos(ph * k + o * 2.6), A = [28 + 3 * Math.cos(ph * k), y, z], D = o ? [.45, -.25 + .30 * Math.sin(ph * k + 3.1), .80] : [.72, .72 * Math.sin(ph * k + .5), .5 * Math.cos(ph * k + .5)], N = o ? [.1, .92, .3] : [-.5, .62, -.35]; for (let i = 0; i < 3; i++) { W.p[i] = lerp(g0.p[i], A[i], on); W.a[i] = lerp(g0.a[i], D[i], on); W.n[i] = lerp(g0.n[i], N[i], on); W.pole[i] = lerp(g0.pole[i], [1, -.4, -.4][i], on); } for (let i = 0; i < 4; i++) W.c[i] = lerp(g0.c[i], a0[i], w1); W.s = lerp(g0.s, .72, w1); return W; };
      goal.L = arm(0, 1, ARM.out, [-.22, -.12, -.10, -.35], 9 + 14 * w3, w2); goal.L.p[1] += Math.sin(t * 15) * 1.6 * w1 * (1 - w2); goal.R = arm(1, 1, ARM.shoesUp, ARM.shoesUp.c, 7 + 11 * w4, w3); goal.R.s = 0; goal.armR = lerp(9, 24, w3);
      goal.armW = lerp(12, 26, w2); goal.roll += Math.sin(rk) * (.05 * w1 + .13 * w2 + .13 * w4); goal.hunch += Math.cos(rk * .83) * (.03 * w1 + .10 * w2 + .12 * w4); goal.hr = -Math.sin(rk - .5) * (.05 * w1 + .13 * w2); goal.sway = Math.sin(rk) * (1.2 * w1 + 2.6 * w2 + 2.2 * w4); goal.crouch += 2.5 * w2 + 2 * Math.sin(rk * 1.9) * w4; goal.shrug += .25 * w2; goal.grip = w1;
      goal.face = w3 > .5 ? 'panic' : w2 > .4 ? 'uhoh' : 'breath'; if (w2 > .3) goal.dart = 0; if (w3 > .4 && Math.sin(t * 2.3) > .15) goal.eyes = 'cam'; // help
    }
    let winceK = 0; if (fx.wince > 0 && !pose) { winceK = clamp(fx.wince * 2.5) * clamp(.35 + (fx.winceK || 0)); goal.face = (fx.winceK || 0) > .5 ? 'wince2' : 'wince1'; goal.shrug = lerp(goal.shrug, 1.25, winceK); goal.hunch += .10 * winceK; goal.crouch += 3.5 * winceK; goal.hr += .13 * winceK * side; goal.hp += .06; if (!up) { goal.L = ARM.tuck; goal.armW = 16; } }
    else { fx.winceK = 0; if (!up && !pose) {
      if (fx.sorry > 0) { goal.face = 'sorry'; goal.L = ARM.sorry; goal.shrug = .8; goal.mouthing = 1; goal.hr = .1 * Math.sin(t * 2.2); }
      else if (fx.relief > 0 && fx.land > .22) { goal.face = 'relief'; goal.shrug = .02; goal.hunch = .20; goal.crouch += 1.6; goal.hp += .08; }
      else if (fx.pleased > 0) { goal.face = 'pleased'; goal.shrug = .3; goal.hr = .12 * Math.sin(t * 5); }
      if (fx.shh > 0 && fx.sorry <= 0) { goal.L = 'shh'; goal.face = 'shh'; } } }
    if (fx.proud > 0 && !up && !pose && winceK === 0) { // the half second is his: prouder the longer nobody hears him
      const n = this.proudN, e = Math.sin(clamp((.56 - fx.proud) / .56) * Math.PI), beat = Math.sin((.56 - fx.proud) * 23); goal.wig = Math.sin((.56 - fx.proud) * 28) * e; goal.quick = 1.7; goal.L = ARM.tip;
      if (n >= 3) { goal.face = 'smug'; goal.hr = .12 * side; goal.hunch -= .10; goal.eyes = 'cam'; }
      if (n >= 5) { goal.shL = 1.1 * beat; goal.shR = -1.1 * beat; goal.roll += .11 * beat; goal.sway = 2.6 * beat; goal.L = ARM.tuck; goal.hr = -.14 * beat; }
      if (n >= 8) { goal.face = 'bliss'; goal.hp = -.16; goal.armW = 24; const k = n % 3; if (k === 0) { goal.L = ARM.pump; goal.crouch += 3 * e; } else if (k === 1) { goal.L = ARM.kiss; goal.hr = .2; } else { goal.L = ARM.tada; goal.sway = 3.2 * beat; goal.hr = -.2 * beat; } }
    }
    if (fx.twitch > 0 && !up && !pose && !winceK && sm === 'play') { const u = (.85 - fx.twitch) / .85, d = Math.sin(u * Math.PI); goal.face = 'hmm'; goal.hy = .30 * Math.sin(u * 17) * d; goal.shrug = .95 * d + .3; goal.L = ARM.tip; goal.wig = Math.sin(u * 20) * d * .8; goal.hunch += .06 * d; goal.eyes = [.1, -.05]; } // no. Better not.
    if (!up && !pose && sm === 'play' && this.streak >= 3) goal.easy = Math.min(1, this.streak / 10);
    if (up && !pose && sm === 'play') { const door = ss(.955, .972, st.progress || 0); goal.hunch = lerp(goal.hunch, Math.min(goal.hunch, -.06), door) - .10 * door; goal.hp += .05 * door; } // last step: he leans back from the lantern and the door
    // ---- weather
    const W0 = st.weather, cold = W0 && W0.kind === 'snow' ? 1 : 0; this.chill = cold; const wind = this.windS.to(W0 ? (W0.wind || 0) / 13 : 0, 7, .7, dt, snap), gst = Math.abs(wind); this.wind = wind;
    if (cold && !pose) { const sh = .5 + .5 * Math.sin(t * .9), q = up ? .5 : 1; goal.shrug += .28 * q; goal.roll += Math.sin(t * 47) * .011 * (.4 + sh) * q; goal.jit = Math.sin(t * 53) * .55 * (.3 + sh) * q; goal.chatter = up ? 0 : sh; goal.hunch += .05; }
    if (gst > .02 && !pose) { goal.roll += wind * .20; goal.hr += wind * .10; goal.hy -= wind * .10; goal.sway = (goal.sway || 0) - wind * 2.2; goal.shrug += .3 * gst; if (gst > .25 && !(wob > .2) && !winceK && fx.proud <= 0) goal.face = 'gust'; }
    if (fx.soon > 0 && !pose && !winceK && gst < .2) { goal.eyes = [-.46 * this.gustDir, .04]; goal.hy -= .22 * this.gustDir; goal.shrug += .2; }
    if (fx.slide > 0 && !pose) { goal.L = ARM.panic; goal.armW = 22; goal.roll += Math.sin(t * 16) * .10; goal.face = 'uhoh'; }
    if (fx.flinch > 0 && !pose) { const k = ss(0, .12, fx.flinch) ; goal.face = fx.flinch > .42 ? 'caught' : 'wince1'; goal.shrug = lerp(goal.shrug, 1.3, k); goal.crouch += 5 * k; goal.hp += .10 * k; goal.hunch += .08 * k; goal.quick = 1.8; if (!up) { goal.L = ARM.tuck; goal.armW = 24; } }
    if (up && st.strain > .15 && !st.falling && !pose && !st.slipping) { const k = clamp(st.strain); goal.toe = 1; goal.crouch += 5 * k; goal.roll += Math.sin(t * 34) * .018 * k; goal.shrug += .35 * k; goal.L = ARM.tip; goal.face = 'hmm'; }      // the leg has no more to give
    if (fx.cat > 0 && up) { goal.hp += .08; goal.toe = 1; }
    if (fx.slip > 0 || st.slipping) { const u = ph * 1.6; goal.face = 'panic'; goal.L = this._wm[0]; goal.R = this._wm[1]; for (let o = 0; o < 2; o++) { const W = this._wm[o], y = Math.sin(u + o * 3.1), z = Math.cos(u + o * 3.1); W.p = o ? [29, -3 + 10 * y, 6 + 13 * z] : [26, 14 + 19 * y, 3 + 11 * z]; W.a = o ? [.45, -.25 + .35 * y, .80] : [.6, .75 * y + .3, .5 * z]; W.n = o ? [.1, .92, .3] : [-.5, .6, -.4]; W.c = o ? ARM.shoesUp.c : [-.25, -.15, -.1, -.35]; W.s = o ? 0 : .75; W.pole = [1, -.4, -.4]; } goal.armW = 28; goal.armR = 24; goal.hunch += .22; goal.shrug = 1.0; goal.roll += .16 * Math.sin(u); }
    if (sneezeK > .02 && fx.sneeze > 1.3 && !pose) { const k = sneezeK; goal.face = st.pinch || fx.pinch > 0 ? 'pinch' : 'tickle'; goal.hp -= .42 * k; goal.hunch -= .22 * k; goal.shrug = .5 + .6 * k; goal.L = st.pinch || fx.pinch > 0 ? 'pinch' : k > .45 ? ARM.panic : ARM.tip; if (st.pinch) { goal.hp += .35 * k; goal.hunch += .3 * k; goal.shrug += .3; } goal.hitch = k; goal.eyes = [0, .1]; }
    if (fx.pinch > 0) { goal.face = 'pinch'; goal.L = 'pinch'; goal.shrug = 1.1; }
    if (fx.sneeze < 1.2 && !pose) { const k = fx.sneeze; if (k < .55) { goal.face = 'sneeze'; goal.hp = .55; goal.hunch = .62; goal.crouch = 7; goal.shrug = .9; goal.L = ARM.panic; goal.armW = 26; } else { goal.face = 'wince2'; goal.shrug = 1.2; goal.L = ARM.tuck; } }
    if (sm === 'title' || sm === 'shh') { goal.L = 'shh'; goal.face = 'shh'; goal.shrug = .55; goal.hunch = .20; goal.hp = .03; goal.hr = .07 + .03 * Math.sin(t * .7); goal.eyes = 'cam'; }
    if (sm === 'home') { goal.face = 'pleased'; goal.L = ARM.tuck; goal.shrug = .55; goal.roll = .09 * Math.sin(t * 7.5); goal.hr = -.12 * Math.sin(t * 7.5 + .5); goal.wiggle = 1; goal.eyes = 'cam'; goal.toe = Math.sin(t * 9); }
    if (sm === 'mum' || (phase === 'home' && this.mum)) { goal.face = 'guilty'; goal.L = ARM.hands; goal.R = ARM.shoes; goal.shrug = 1.15; goal.hunch = .30; goal.crouch = 6; goal.roll = 0; goal.hr = .10; goal.hp = .10; goal.wiggle = 0; goal.eyes = [.25 * Math.sin(t * .9), .16]; goal.toe = .6; }
    if (pose) { const pt = phase === 'caught' ? st.phaseT ?? 1 : 9, on = pt > .28; goal.breath = 0; goal.wiggle = 0; goal.rise = 0; goal.armW = 15; goal.roll = 0; goal.hr = 0; goal.eyes = [0, 0];
      if (!on) { goal.face = 'caught'; goal.shrug = 1.2; goal.L = ARM.panic; goal.crouch = 2; }
      else { goal.face = 'statue'; const peek = pt > 1.05 ? Math.sin(t * 3.2) : 0; goal.eyes = [.42 * peek, 0]; goal.shrug = 0; goal.hunch = 0;
        if (pose === 'liberty') { goal.R = ARM.torch; goal.L = ARM.tablet; goal.torch = 1; goal.hunch = -.05; goal.hp = -.10; goal.cyaw = .10; goal.crouch = -1; }
        if (pose === 'lighthouse') { goal.L = ARM.side; goal.R = ARM.side; goal.crouch = -2; goal.hy = 1.15 * Math.sin(t * 1.9); goal.face = 'sing'; goal.eyes = [0, 0]; goal.shrug = -.1; }
        if (pose === 'tree') { goal.L = ARM.branch; goal.R = ARM.branch2; goal.roll = .06 * Math.sin(t * 1.4); goal.hr = -.05; goal.crouch = -1; }
        if (pose === 'mountain') { goal.L = ARM.cover; goal.R = ARM.cover2; goal.crouch = 19; goal.hunch = .62; goal.hp = .28; goal.shrug = 1.0; goal.face = pt > 1.1 && peek > .3 ? 'wince1' : 'wince2'; } } }
    if (this.forceFace && FACE[this.forceFace]) goal.face = this.forceFace;

    // ---- feet
    s.rise.to(goal.rise * airK, 5.5, .75, dt, snap);
    const hipYaw = (G.yaw + M.yaw) / 2, cy = Math.cos(hipYaw), sy = Math.sin(hipYaw);
    for (let i = 0; i < 2; i++) { const f = this.foot[i], air = up && i === mv && f.y > .02; f.sinceLand += dt; let pt, w = 9, z = .8, tt = 0;
      if (air) { pt = .36 + .30 * ss(3, 24, f.y); w = 8; tt = .10 + .25 * ss(8, 26, f.y); f.soft = .8; }
      else if (up && i === sd) { pt = .40 * s.rise.x; w = 7; }
      else { pt = 0; w = lerp(26, 5.2, clamp(f.soft)); z = lerp(.55, .95, clamp(f.soft)); }
      if (f.need) pt = Math.max(pt, f.need); if (wob > .05 && i === sd && up) pt += Math.sin(t * 13) * .05 * wob;
      f.th = clamp(f.pitch.to(pt, w, z, dt, snap), 0, .95); f.tt = f.toe.to(air ? tt : 0, 12, .5, dt, snap); f.sq = f.squash.to(0, 20, .35, dt, snap); f.a = air; }

    // ---- pelvis: the weight goes over the standing foot
    let w = up ? .20 + .22 * airK * clamp(((M.x - G.x) * sy + (M.z - G.z) * cy) / 45, -.6, 1) : .56; if (!up) { const nz = feet[0].z > feet[1].z ? 0 : 1; const A = this.foot[nz], B = this.foot[1 - nz]; v[0].set(lerp(B.x, A.x, w), 0, lerp(B.z, A.z, w)); } else v[0].set(lerp(G.x, M.x, w), 0, lerp(G.z, M.z, w));
    v[0].x -= sy * (SOLE_Z - 3.2); v[0].z -= cy * (SOLE_Z - 3.2); if (goal.wiggle) v[0].x += Math.sin(t * 7.5) * 2.2; if (goal.sway) { v[0].x += goal.sway * cy; v[0].z -= goal.sway * sy; }
    const breathe = Math.sin(t * 1.9) * goal.breath; const crouch = s.crouch.to(goal.crouch + (fx.land < .5 && !up ? (1.5 + 5 * fx.loud) * Math.sin(Math.min(1, fx.land / .5) * Math.PI) : 0), 11, .62, dt, snap);
    let py = 46.2 + 4.6 * s.rise.x - crouch + breathe * .25; // then as low as the legs need
    for (let i = 0; i < 2; i++) { const f = this.foot[i], hx = v[0].x + cy * HIP_X * (i ? -1 : 1), hz = v[0].z - sy * HIP_X * (i ? -1 : 1), ax = f.x - Math.sin(f.yaw) * SOLE_Z, az = f.z - Math.cos(f.yaw) * SOLE_Z, h = Math.hypot(ax - hx, az - hz), R = LEG * 1.0; const ay = f.y + ANKLE_H + (f.a ? 0 : 5); const lim = ay + Math.sqrt(Math.max(R * R - h * h, 60)); py = Math.min(py, lim); }
    if (up) { const ax = M.x - Math.sin(M.yaw) * SOLE_Z - v[0].x, az = M.z - Math.cos(M.yaw) * SOLE_Z - v[0].z; py = Math.max(py, Math.min(44, M.y + ANKLE_H + 17 * (1 - ss(12, 34, Math.hypot(ax, az))))); } // room for the foot to pass under
    py = Math.max(py, 21); { const a = this.pel.a, wx = up ? 7.8 : 7.4; P.pelvis.set(a[0].to(v[0].x, wx, .86, dt, snap), a[1].to(py, up ? 10 : 7.6, .84, dt, snap), a[2].to(v[0].z, wx, .86, dt, snap)); }
    const roll = s.proll.to(up ? side * .13 * airK : 0, 8, .6, dt, snap), pyaw = s.pyaw.to(hipYaw + clamp(((this.foot[1].z - this.foot[0].z)) * .008, -.32, .32), 7, .7, dt, snap);
    this.euler(Q.pelvis, s.ppitch.to(.06 + goal.hunch * .25, 8, .7, dt, snap), pyaw, -roll);
    // spine is a soft S: chest leans back over the weight, head levels itself
    const cyaw = s.cyaw.to(hipYaw + goal.cyaw - (pyaw - hipYaw) * .9, 6, .55, dt, snap), cp = s.cpitch.to(goal.hunch + (goal.hitch ? .05 * Math.sin(t * 7) * goal.hitch : 0), 9, .5, dt, snap), cr = s.croll.to(goal.roll + (up ? side * .10 * airK : 0), 6.5, .5, dt, snap);
    this.euler(Q.chest, cp, cyaw, cr); Q.spine.copy(Q.pelvis).slerp(Q.chest, .5);
    P.spine.set(0, 8, 0).applyQuaternion(Q.pelvis).add(P.pelvis); P.chest.set(0, 12, 0).applyQuaternion(Q.spine).add(P.spine);
    const shL = s.shL.to(goal.shrug + (goal.shL || 0) + (up ? .15 : 0) + breathe * .05, goal.shL ? 26 : 13, .5, dt, snap), shR = s.shR.to(goal.shrug + (goal.shR || 0) + breathe * .05, goal.shR ? 26 : 12, .5, dt, snap), shr = (shL + shR) / 2;

    // ---- where to look
    let ex = 0, ey = 0, hy = goal.hy, hp = goal.hp; const toCam = v[1].copy(camera ? camera.position : v[1].set(0, 90, P.chest.z + 150)).sub(P.head.lengthSq() ? P.head : P.chest); this.glance.t -= dt;
    if (Array.isArray(goal.eyes)) { ex = goal.eyes[0]; ey = -goal.eyes[1]; }
    else if (goal.eyes === 'cam') { ex = clamp(Math.atan2(toCam.x, toCam.z) - cyaw, -.5, .5); ey = clamp(Math.atan2(toCam.y, Math.hypot(toCam.x, toCam.z)), -.4, .4); }
    else if (up) { const d = v[2].copy(this.lookW).sub(P.head), yaw = clamp(Math.atan2(d.x, Math.max(d.z, 6)) - hipYaw, -.9, .9), pit = Math.atan2(-d.y, Math.hypot(d.x, Math.max(d.z, 6))); hy += yaw * .45; hp += .12 + clamp(pit - .5, 0, .8) * .28; ex = clamp(yaw * .62, -.46, .46); ey = -clamp((pit - hp) * .55, .1, .52); if (goal.dart) { ex = .5 * goal.dart; ey = -.02; hy = goal.hy + .06 * goal.dart; } }
    else { const g = this.glance; if (g.t < 0) { const r = Math.abs(Math.sin(t * 77.7)) , r2 = Math.sin(t * 41.3); g.t = .7 + 1.6 * r; g.x = r2 * .42; g.y = r < .3 ? .22 : -.12 * r; g.bird = r > .86; } ex = g.x; ey = g.y; hy += g.x * .5; hp -= g.y * .2; }
    const hyaw = s.hyaw.to(hipYaw * .8 + hy, pose === 'lighthouse' ? 9 : 7.5, .62, dt, snap), hpit = s.hpitch.to(hp - (goal.hitch ? .06 * Math.max(0, Math.sin(t * 7)) : 0), 10, .55, dt, snap), hrol = s.hroll.to(goal.hr - cr * .55 + (up ? -side * .05 : 0), 8, .5, dt, snap);
    this.euler(Q.head, hpit, hyaw, hrol); Q.neck.copy(Q.chest).slerp(Q.head, .5);
    P.neck.set(0, 13 - Math.max(0, shr) * 1.4, 1 + Math.max(0, shr) * .8).applyQuaternion(Q.chest).add(P.chest); P.head.set(0, 3 - Math.max(0, shr) * 2.2, 0).applyQuaternion(Q.neck).add(P.neck);

    // ---- arms
    for (let i = 0; i < 2; i++) { const S_ = i ? 'R' : 'L', k = i ? -1 : 1, A = this.arm[i], R = this.armRest[i], sh = i ? shR : shL; let g = i ? goal.R : goal.L, p = v[3], a = v[4], n = v[5], po = v[6];
      P['clav' + S_].copy(rest['clav' + S_]).sub(rest.chest); P['clav' + S_].y += sh * 6.8; P['clav' + S_].x -= k * sh * 2.0; P['clav' + S_].z += Math.max(sh, 0) * 1.2; P['clav' + S_].applyQuaternion(Q.chest).add(P.chest); Q['clav' + S_].copy(q[0].setFromAxisAngle(this.Z, k * sh * .30)).premultiply(Q.chest);
      const shoulder = P['arm' + S_].copy(rest['arm' + S_]).sub(rest['clav' + S_]).applyQuaternion(Q['clav' + S_]).add(P['clav' + S_]);
      if (typeof g === 'string') { // goals pinned to the face, turned into chest space
        const bob = Math.sin(t * 3.1) * .25; if (g === 'shh') { a.set(-.30, .95, .02).normalize(); n.set(.80, .22, .55).normalize(); p.set(-.6, 91.0 + bob, 22.6).sub(rest.head).addScaledVector(a, -16.3); v[7].crossVectors(a, n); p.addScaledVector(v[7], -3.4); this._c = [.02, 1.65, 1.75, 1.0]; po.set(1, -.8, .1); }
        else { const K = PINCH; a.fromArray(K.a).normalize(); n.fromArray(K.n).normalize(); p.fromArray(K.tip); p.y += bob; p.sub(rest.head).addScaledVector(a, -K.back); this._c = K.c; po.fromArray(K.pole); }
        for (const u of [a, n]) u.applyQuaternion(Q.head); p.applyQuaternion(Q.head).add(P.head).sub(P.chest); q[1].copy(Q.chest).invert(); p.applyQuaternion(q[1]); a.applyQuaternion(q[1]); n.applyQuaternion(q[1]); g = { c: this._c, s: 0 };
      } else { p.set(g.p[0] * k, g.p[1] + sh * 2.4 + breathe * .4, g.p[2]); a.set(g.a[0] * k, g.a[1], g.a[2]); n.set(g.n[0] * k, g.n[1], g.n[2]); po.set(g.pole[0] * k, g.pole[1], g.pole[2]); if (!pose && !i && !up) p.y += Math.sin(t * 1.3) * .8; if (goal.jit) { p.x += goal.jit; p.y += goal.jit * .6 * k; } if (gst > .02) p.x += wind * (i ? 3 : 5); }
      const W = (i && goal.armR ? goal.armR : goal.armW * (i ? .92 : 1)), Zt = goal.armW > 18 ? .7 : .58; A.p.to(p.x, p.y, p.z, W, Zt, dt, snap, p); A.a.to(a.x, a.y, a.z, W * .9, .6, dt, snap, a); A.n.to(n.x, n.y, n.z, W * .9, .7, dt, snap, n); A.pole.to(po.x, po.y, po.z, 8, 1, dt, snap, po);
      const H = P['hand' + S_].copy(p).applyQuaternion(Q.chest).add(P.chest); a.applyQuaternion(Q.chest).normalize(); n.applyQuaternion(Q.chest); po.applyQuaternion(Q.chest);
      // two-bone solve
      const d = v[8].subVectors(H, shoulder); let L = d.length(); const max = (UPPER_ARM + FOREARM) * .995; let st1 = 1; if (L > max) { st1 = Math.min(L / max, 1.12); L = Math.min(L, max * st1); d.setLength(L); H.copy(shoulder).add(d); } if (L < 6) { d.setLength(6); L = 6; H.copy(shoulder).add(d); } d.divideScalar(L);
      const l1 = UPPER_ARM * st1, l2 = FOREARM * st1, ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1); po.addScaledVector(d, -po.dot(d)); const pl = po.length(); // when the arm points along its own pole, remember which side the elbow was on
      const mem = A.mem ||= new this.T.Vector3().copy(po).applyQuaternion(q[1].copy(Q.chest).invert()).normalize(); v[13].copy(mem).applyQuaternion(Q.chest); v[13].addScaledVector(d, -v[13].dot(d)); if (v[13].lengthSq() < 1e-4) v[13].set(k, 0, 0); v[13].normalize(); po.multiplyScalar(ss(.05, .5, pl) / (pl || 1)).multiplyScalar(snap ? 50 : dt * 14).add(v[13]).addScaledVector(d, -po.dot(d)).normalize(); mem.copy(po).applyQuaternion(q[1].copy(Q.chest).invert());
      const E = P['fore' + S_].copy(shoulder).addScaledVector(d, ca * l1).addScaledVector(po, Math.sqrt(1 - ca * ca) * l1); P['elbow' + S_].copy(E);
      const u1 = v[9].subVectors(E, shoulder).normalize(), u2 = v[10].subVectors(H, E).normalize(); const ra = v[11].copy(R.a).applyQuaternion(Q['clav' + S_]); Q['arm' + S_].setFromUnitVectors(ra, u1).multiply(Q['clav' + S_]);
      Q['fore' + S_].setFromUnitVectors(u1, u2).multiply(Q['arm' + S_]); Q['elbow' + S_].copy(Q['arm' + S_]).slerp(Q['fore' + S_], .5);
      A.bend = Math.acos(clamp(a.dot(u2), -1, 1)); if (A.bend > WRIST) { q[1].setFromUnitVectors(a, u2); q[0].identity().slerp(q[1], 1 - WRIST / A.bend); a.applyQuaternion(q[0]); n.applyQuaternion(q[0]); } // a wrist only bends so far, whatever the pose asks
      n.addScaledVector(a, -n.dot(a)).normalize(); v[12].crossVectors(a, n); Q['hand' + S_].setFromRotationMatrix(this.m.makeBasis(a, n, v[12])).multiply(R.q);
      const flex = 1 - Math.max(0, u1.dot(u2)); this.set('clav' + S_, P['clav' + S_], Q['clav' + S_]); this.set('arm' + S_, shoulder, Q['arm' + S_]); this.set('elbow' + S_, E, Q['elbow' + S_], 1 + .10 * flex, 1 + .10 * flex, 1 + .10 * flex); this.set('fore' + S_, E, Q['fore' + S_]); this.set('hand' + S_, H, Q['hand' + S_]);
      const sp = A.s.to(g.s, 14, .5, dt, snap); for (let j = 0; j < 4; j++) { const c = A.c[j].to(g.c[j] + (wob > .1 && !i && up ? Math.sin(t * 17 + j * 1.7) * .12 * wob : 0) + (pose ? 0 : Math.sin(t * 1.1 + j) * .04), 15, .55, dt, snap); const fn = 'f' + j + S_, gn = 'g' + j + S_, Qf = Q[fn], Qg = Q[gn];
        if (j < 3) { Qf.copy(Q['hand' + S_]).multiply(q[0].setFromAxisAngle(R.n, -k * k * k * (1 - j) * sp)).multiply(q[1].setFromAxisAngle(this.Z, -k * c * .95)); Qg.copy(Qf).multiply(q[1].setFromAxisAngle(this.Z, -k * c * 1.05)); }
        else { Qf.copy(Q['hand' + S_]).multiply(q[0].setFromAxisAngle(R.n, k * (c * .55 - sp * .5))).multiply(q[1].setFromAxisAngle(R.a, k * c * .9)); Qg.copy(Qf).multiply(q[0].setFromAxisAngle(R.n, k * c * .7)); }
        this.carry(fn, 'hand' + S_); this.carry(gn, fn); this.set(fn, P[fn], Qf); this.set(gn, P[gn], Qg); }
    }

    // ---- legs
    for (let i = 0; i < 2; i++) { const S_ = i ? 'R' : 'L', k = i ? -1 : 1, f = this.foot[i], yaw = f.yawS.to(f.yaw, 16, .8, dt, snap), c = Math.cos(yaw), sn = Math.sin(yaw);
      const hip = this.carry('hip' + S_, 'pelvis'); P['thigh' + S_].copy(hip);
      // ball of the foot is the pivot; when the toes droop in the air the whole foot rides up so nothing dips below the sim height
      f.wig.to(!f.a && goal.wig ? Math.abs(goal.wig) * (i === (fx.proud > 0 ? (this.foot[0].sinceLand < this.foot[1].sinceLand ? 0 : 1) : 0) ? 1 : .35) : !f.a && goal.grip ? -.9 * goal.grip : 0, 26, .5, dt, snap); const toeA = f.a ? f.th * .75 + f.tt : f.th * .02, drop = f.a ? Math.max(0, Math.sin(toeA)) * 7.4 : 0; const curl = i === 0 ? s.toeCurl.x : 0;
      const Qf = this.euler(Q['foot' + S_], f.th, yaw, f.a ? k * .05 * Math.sin(t * 2.1 + i) : 0), B = P['ball' + S_].set(f.x + sn * (BALL_Z - SOLE_Z), f.y + drop, f.z + c * (BALL_Z - SOLE_Z));
      this.euler(Q['ball' + S_], (f.a ? toeA : 0) - Math.max(0, f.wig.x) * .55, yaw, 0); const an = P['ank' + S_].set(0, ANKLE_H, -BALL_Z).applyQuaternion(Qf).add(B); P['foot' + S_].copy(an); B.y += 4.2; // ball joint sits a little above the sole
      const d = v[8].subVectors(an, hip); let L = d.length(), str = 1; const da = LEG * .925, ds = LEG * .07, Ls = L > da ? da + ds * (1 - Math.exp(-(L - da) / ds)) : L; str = L / Ls; // eases into full stretch, so the knee never snaps
      f.need = !f.a ? ss(LEG * .955, LEG * 1.12, L) * .75 + (f.need || 0) * 0 : 0; d.divideScalar(L); const l1 = THIGH * str, l2 = SHIN * str, La = L;
      const ca = clamp((l1 * l1 + La * La - l2 * l2) / (2 * l1 * La), -1, 1), ky = lerp(hipYaw, yaw, .5) + k * .16; const near = Math.max(0, 24 - L) * 1.6; v[13].copy(d).multiplyScalar(L); v[13].y -= near; const po = v[6].crossVectors(v[13], v[7].set(Math.cos(ky), 0, -Math.sin(ky))).normalize(); po.addScaledVector(d, -po.dot(d)).normalize(); // the knee side comes from the leg itself, steadied when hip and ankle nearly meet
      const K = P['shin' + S_].copy(hip).addScaledVector(d, ca * l1).addScaledVector(po, Math.sqrt(Math.max(0, 1 - ca * ca)) * l1); P['knee' + S_].copy(K);
      const frame = (out, from, to) => { const y = v[9].subVectors(from, to).normalize(), x = v[10].crossVectors(y, po).normalize(), z = v[11].crossVectors(x, y); return out.setFromRotationMatrix(this.m.makeBasis(x, y, z)); };
      const Qt = frame(Q['thigh' + S_], hip, K), Qs = frame(Q['shin' + S_], K, an); Q['hip' + S_].copy(Q.pelvis).slerp(Qt, .5); Q['knee' + S_].copy(Qt).slerp(Qs, .5); Q['ank' + S_].copy(Qs).slerp(Qf, .5);
      const flex = 1 - Math.sqrt(1 - Math.min(.9999, (1 - ca * ca))), thin = 1 / Math.sqrt(str), sq = clamp(f.sq * .16, -.1, .16);
      this.set('hip' + S_, hip, Q['hip' + S_], 1.03, 1, 1.03); this.set('thigh' + S_, hip, Qt, thin, str, thin); this.set('knee' + S_, K, Q['knee' + S_], 1.0, 1 + .1 * flex, 1 + .16 * flex); this.set('shin' + S_, K, Qs, thin, str, thin); this.set('ank' + S_, an, Q['ank' + S_], 1.02, 1, 1.02);
      this.set('foot' + S_, an, Qf, 1 + sq * .5, 1 - sq * .4, 1); this.set('ball' + S_, B, Q['ball' + S_], 1 + sq * .8, 1 - sq * .8, 1 + sq * .4);
      if (i === 0) { // the toe is a character
        const wig = goal.toe ? 0 : (Math.sin(t * .63) > .72 || phase === 'title' ? Math.sin(t * 9) * .22 : 0); const near = (st.cats || []).some(u => u.mode !== 'bolt' && Math.hypot(u.x - lx, u.z - lz) < 16) && st.up && st.active === 0; const tc = s.toeCurl.to(goal.wig ? goal.wig * .9 : near || goal.grip > .3 ? .95 : typeof goal.toe === 'number' ? goal.toe * .5 : f.a ? -.28 + wig * .4 : wig, 13, .38, dt, snap);
        P.toe.copy(rest.toe).sub(rest.ballL).applyQuaternion(Q.ballL).add(B); Q.toe.copy(Q.ballL).multiply(q[0].setFromAxisAngle(this.X, tc * .55)); if (goal.wig) Q.toe.multiply(q[0].setFromAxisAngle(this.Y, goal.wig * .35)); P.toeTip.subVectors(rest.toeTip, rest.toe).applyQuaternion(Q.toe).add(P.toe); Q.toeTip.copy(Q.toe).multiply(q[0].setFromAxisAngle(this.X, tc * .9)); this.set('toe', P.toe, Q.toe, 1 + sq, 1 - sq, 1); this.set('toeTip', P.toeTip, Q.toeTip, 1 + sq, 1 - sq, 1); }
    }

    // ---- body write, with soft parts lagging behind
    const J = (name, parent, amt, max) => { const j = this.jig[name], T = this.carry(name, parent); if (snap || j.p.lengthSq() === 0) { j.p.copy(T); j.v.set(0, 0, 0); } const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { if (gst > .02) { j.v.x += wind * (this.gusty[name] || 0) * (1 + .5 * Math.sin(t * 21 + j.w)) * h; } j.v.addScaledVector(v[8].subVectors(T, j.p), j.w * j.w * h).multiplyScalar(Math.exp(-2 * j.z * j.w * h)); j.p.addScaledVector(j.v, h); } j.o.subVectors(j.p, T).multiplyScalar(amt); if (j.o.length() > max) j.o.setLength(max); return j.o; };
    const infl = s.chestS.to(up ? .045 : (fx.relief > 0 ? -.03 : breathe * .014), 8, .7, dt, snap); this.set('pelvis', P.pelvis, Q.pelvis); this.set('spine', P.spine, Q.spine, 1 + infl * .5, 1, 1 + infl * .8); this.set('chest', P.chest, Q.chest, 1 + infl, 1 + infl * .5, 1 + infl * 1.2);
    let o = J('hem', 'pelvis', .55, 3.4); Q.hem.copy(Q.pelvis).slerp(Q.spine, .6); P.hem.add(o); this.set('hem', P.hem, Q.hem); o = J('belly', 'spine', .6, 3.2); P.belly.add(o); this.set('belly', P.belly, Q.spine, 1 + infl * .6, 1, 1 + infl);
    this.set('neck', P.neck, Q.neck); this.set('head', P.head, Q.head);
    // ---- face
    const F = FACE[goal.face] || FACE.calm, gf = this.goalFace; for (const kf of FACE_KEYS) gf[kf] = F[kf]; if (goal.mouthing) { const b = Math.max(0, Math.sin(t * 8.5)) * (Math.sin(t * 2.7) > -.5 ? 1 : 0); gf.mo = .2 + 1.1 * b; gf.mk = .1 + .6 * Math.max(0, Math.sin(t * 4.2)); gf.mw = 2 + 1.1 * Math.max(0, Math.cos(t * 4.2)); } if (goal.hitch) { gf.nos += .08 * Math.sin(t * 16) * goal.hitch; gf.mo *= .5 + goal.hitch * .8; }
    if (up && !goal.hitch && goal.face === 'breath') { gf.chk = .6 + .5 * clamp(strain + wob) + .04 * Math.sin(t * 23) * strain; gf.blush = .3 + .7 * strain; }
    if (goal.easy) { gf.mc += .75 * goal.easy; gf.dL += .25 * goal.easy; gf.dR += .25 * goal.easy; gf.mz *= 1 - goal.easy; } if (goal.chatter) { gf.mo = .25 + .35 * Math.abs(Math.sin(t * 31)) * goal.chatter; gf.teeth = 1.6; gf.mw = Math.max(gf.mw, 2.6); } if (cold) gf.blush = Math.max(gf.blush, .85); if (!up && !pose) this.exhale(dt, Math.sin(t * 2.9), cold, goal.face === 'relief'); else this.held = 1;
    this.face.step(gf, dt, snap, goal.quick || 1); const f = this.face.v, bl = pose || wob > .1 || fx.proud > 0 || goal.face === 'panic' ? 0 : this.face.blink;
    const exx = s.ex.to(ex, 24, .85, dt, snap), eyy = s.ey.to(ey, 24, .85, dt, snap);
    const rel = (name, dx = 0, dy = 0, dz = 0) => P[name].copy(rest[name]).sub(rest.head).add(v[8].set(dx, dy, dz)).applyQuaternion(Q.head).add(P.head);
    for (let i = 0; i < 2; i++) { const S_ = i ? 'R' : 'L', k = i ? -1 : 1; const e = rel('eye' + S_); this.eyeC[i].copy(e);
      const eyeM = (name, rx, ry, rz, r) => { const b = this.bones[BI[name]]; b.matrixWorld.makeRotationFromQuaternion(Q.head).setPosition(e).multiply(this.m.makeScale(r, r * EYE_SY, r)).multiply(this.m2.makeRotationFromEuler((this._e ||= new this.T.Euler()).set(rx, ry, rz, 'ZYX'))); };
      eyeM('eye' + S_, -eyy, exx, 0, 1); const open = lerp(f[i ? 'uR' : 'uL'], -.02, bl), low = lerp(f[i ? 'dR' : 'dL'], 1, bl * .7), sl = -k * f.slant * .30;
      eyeM('lidU' + S_, -(lerp(-.34, 1.02, open) + eyy * .35), 0, sl, 1.0); eyeM('lidD' + S_, -(lerp(-.80, -.24, low) + eyy * .15) , 0, sl * .4, 1.0);
      const by = f.bY + f[i ? 'bR' : 'bL'], yi = by * 1.9 + f.bT * 1.7 - .8, yo = by * 1.5 - f.bT * 1.5 + .1, ang = Math.atan2(yo - yi, 6.4) * k; const Qb = Q['browI' + S_].copy(Q.head).multiply(q[0].setFromAxisAngle(this.Z, ang)); rel('browI' + S_, 0, yi, -.16 * Math.max(yi, 0)); rel('browO' + S_, 0, yo, -.18 * Math.max(yo, 0)); this.set('browI' + S_, P['browI' + S_], Qb, 1, 1.05, 1); Q['browO' + S_].copy(Qb); this.set('browO' + S_, P['browO' + S_], Qb);
      const co = J('cheek' + S_, 'head', .5, 1.6), pf = f.chk; P['cheek' + S_].add(co).add(v[8].set(k * pf * 2.4, pf * .2, pf * 2.0).applyQuaternion(Q.head)); this.set('cheek' + S_, P['cheek' + S_], Q.head, 1 + pf * .40, 1 + pf * .34, 1 + pf * .36);
      const eo = J('ear' + S_, 'head', .6, 1.5); P['ear' + S_].addScaledVector(eo, .2); Q['ear' + S_].copy(Q.head).multiply(q[0].setFromAxisAngle(this.Y, k * (v[8].copy(eo).applyQuaternion(q[1].copy(Q.head).invert()).z * .16))); this.set('ear' + S_, P['ear' + S_], Q['ear' + S_]); }
    rel('nose'); const ns = f.nos * (1 + .05 * Math.max(0, breathe)); Q.nose.copy(Q.head); const sqz = this.sqz = lerp(this.sqz || 0, goal.L === 'pinch' ? 1 : 0, 1 - Math.exp(-dt * 12)); this.set('nose', P.nose, Q.head, ns * (1 - .20 * sqz), ns * (1 + .05 * sqz), ns * (1 + .07 * sqz)); this.set('jaw', rel('jaw'), Q.head);
    // hair and birds
    q[2].copy(Q.head).invert(); for (const [name, amt, max, g] of [['tuft', 1, 7, .075], ['hairF', .8, 3, .06], ['hairB', .9, 4, .05]]) { const oo = v[13].copy(J(name, 'head', amt, max)).applyQuaternion(q[2]); Q[name].copy(Q.head).multiply(this.euler(q[0], oo.z * g, 0, -oo.x * g)); this.set(name, P[name], Q[name]); }
    const jumpy = pose || winceK > .4 || fx.sneeze < .5 || fx.flinch > .3 || (fx.proud > 0 && this.proudN >= 8) || w4 > .3; this.birds.forEach((b, i) => { b.next -= dt; if (b.next < 0) { b.next = 3 + 5 * Math.abs(Math.sin(t * 13 + i)); b.turnT = Math.sin(t * 5 + i * 9) * 1.1; b.hop.v += 9; } if (jumpy && b.hop.x < .3 && b.hop.v < 2) b.hop.v += 14 + 5 * i; const h = Math.max(-.25, b.hop.to(0, 11, .22, dt, snap)); const yw = b.turn.to(b.turnT + [.5, -.45, .1][i], 7, .5, dt, snap), nm = 'bird' + i, br = 1 + .035 * Math.sin(t * 2.3 + i * 2); rel(nm, 0, h * .9 - .6, 0); Q[nm].copy(Q.head).multiply(this.euler(q[0], .06 * Math.sin(t * 2.3 + i), yw, 0)); this.set(nm, P[nm], Q[nm], br, 2 - br + h * .05, br); });
    // ---- shoes: two pendulums from one fist
    const gp = this.grip.set(-ARM_DIR[0], ARM_DIR[1], 0).multiplyScalar(9.5).add(v[8].set(-.643, .766, 0).multiplyScalar(-2.2)).applyQuaternion(Q.handR).add(P.handR); const torch = goal.torch ? 1 : 0; const n = Math.max(1, Math.ceil(dt / .006)), h = dt / n;
    const cyw = Math.cos(cyaw), syw = Math.sin(cyaw); this.torch = this.torch ?? new Spring(); const tk = clamp(this.torch.to(torch, 14, .6, dt, snap), 0, 1.1);
    for (let i = 0; i < 2; i++) { const o2 = this.shoe[i], ox = i ? 6.6 : -6.0, oz = i ? 1.6 : -1.2; const tx = gp.x + ox * cyw + oz * syw, tz = gp.z - ox * syw + oz * cyw, Lh = Math.sqrt(o2.L * o2.L - ox * ox - oz * oz);
      if (snap) { o2.p.set(tx, gp.y - Lh, tz); o2.v.set(0, 0, 0); }
      for (let j = 0; j < n; j++) { o2.v.y -= 210 * h; o2.v.x += ((tx - o2.p.x) * 5 + wind * 150) * h; o2.v.z += (tz - o2.p.z) * 5 * h; o2.v.multiplyScalar(Math.exp(-.75 * h)); o2.p.addScaledVector(o2.v, h); const dd = v[8].subVectors(o2.p, gp), l = dd.length() || 1; dd.divideScalar(l); if (l > o2.L) { o2.p.copy(gp).addScaledVector(dd, o2.L); const vr = o2.v.dot(dd); if (vr > 0) o2.v.addScaledVector(dd, -vr * 1.15); }
        { const ex = o2.p.x - tx, ez = o2.p.z - tz, out = Math.hypot(ex, ez), lim = o2.L * SWING; if (out > lim || o2.p.y > gp.y) { const nx = ex / (out || 1), nz = ez / (out || 1), r = Math.min(out, lim), qx = tx + nx * r, qz = tz + nz * r; const c = 1 - Math.exp(-h * 40); o2.p.x += (qx - o2.p.x) * c; o2.p.z += (qz - o2.p.z) * c; o2.p.y += (gp.y - Math.sqrt(Math.max(1, o2.L * o2.L - (qx - gp.x) ** 2 - (qz - gp.z) ** 2)) - o2.p.y) * c; const vo = o2.v.x * nx + o2.v.z * nz; if (vo > 0) { o2.v.x -= nx * vo * 1.2; o2.v.z -= nz * vo * 1.2; } if (o2.v.y > 0) o2.v.y *= .5; } } } // laces are short and shoes are heavy: they never swing up to his face
      if (i) { const A = this.shoe[0], px = o2.p.x - A.p.x, pz = o2.p.z - A.p.z, side_ = px * cyw - pz * syw, gap = 12.6 - side_; if (gap > 0) { const g = gap / 2; o2.p.x += cyw * g; o2.p.z -= syw * g; A.p.x -= cyw * g; A.p.z += syw * g; const rv = (o2.v.x - A.v.x) * cyw - (o2.v.z - A.v.z) * syw; if (rv < 0) { const h2 = rv * .6; o2.v.x -= cyw * h2; o2.v.z += syw * h2; A.v.x += cyw * h2; A.v.z -= syw * h2; } } } } // two shoes, never one
    for (let i = 0; i < 2; i++) { const o2 = this.shoe[i], ox_ = i ? 6.4 : -6.0; // hang plumb: the heels must not lean together
      const nm = 'shoe' + (i ? 'R' : 'L'), dn = v[8].subVectors(gp, o2.p).normalize().addScaledVector(v[9].set(ox_ * cyw / o2.L, 0, -ox_ * syw / o2.L), 1.05).normalize(); Q[nm].setFromUnitVectors(this.Y, dn).multiply(q[0].setFromAxisAngle(this.Y, o2.yaw.to(cyaw + (i ? .22 : -.26) + clamp((o2.v.x) * .02, -.6, .6), 5, .3, dt, snap)));
      P[nm].copy(o2.p); if (tk > .001) { v[9].copy(gp).add(v[10].set((i ? 7 : -6), 13.5 + i * 1.5, i ? 1.5 : -1).applyQuaternion(Q.chest)); P[nm].lerp(v[9], tk); q[1].copy(Q.chest).multiply(this.euler(q[0], -.15, i ? .5 : -.6, i ? -.25 : .22)); Q[nm].slerp(q[1], clamp(tk)); } this.set(nm, P[nm], Q[nm], .8, .8, .8); }
    this.out = { up, wob, pose, face: f, goal, infl };
  }
}
