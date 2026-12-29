// The camera rig. Lives ahead of the giant and looks back, eases in while a foot is up, never cuts during play.
// Cinematics: rig.setOverride(fn, fadeIn) where fn(dt, state, pose) writes pose.pos, pose.look, pose.fov. rig.clearOverride(fadeOut).
import * as THREE from 'three';
import { clamp, lerp, smooth } from './map/geom.js';
import { reachFrom } from './core/foot.js';

// d: distance ahead of the landing zone, x: step to the side, y: height, ly/lz: where to look relative to the landing zone, fov: vertical degrees.
// rest and held keep the whole giant, face included. fall leans in to the sock. react finds the face again for half a second.
// Three framings were photographed (low hero, over the rooftops, from the air). Rooftops won: eyes, horizon and a readable print.
export const SHOTS = {
  wide: { rest: { d: 136, x: 30, y: 74, ly: 50, lz: -18, fov: 55 }, held: { d: 132, x: 29, y: 74, ly: 47, lz: -16, fov: 61 }, fall: { d: 102, x: 25, y: 71, ly: 38, lz: -12, fov: 59 }, react: { d: 103, x: 25, y: 71, ly: 58, lz: -20, fov: 57 } },
  tall: { rest: { d: 148, x: 16, y: 84, ly: 46, lz: -16, fov: 60 }, held: { d: 142, x: 15, y: 82, ly: 44, lz: -16, fov: 61 }, fall: { d: 108, x: 11, y: 78, ly: 37, lz: -12, fov: 60 }, react: { d: 117, x: 12, y: 80, ly: 52, lz: -20, fov: 58 } },
};
const KEYS = ['d', 'x', 'y', 'ly', 'lz', 'fov'], mix = (a, b, t) => { const o = {}; for (const k of KEYS) o[k] = lerp(a[k], b[k], t); return o; };
class Spring3 { constructor() { this.v = new THREE.Vector3(); this.p = new THREE.Vector3(); } go(to, w, dt) { const e = Math.exp(-w * dt), d = this.p.clone().sub(to), t = this.v.clone().addScaledVector(d, w).multiplyScalar(dt); this.v.addScaledVector(t, -w).multiplyScalar(e); this.p.copy(to).add(d.add(t).multiplyScalar(e)); return this.p; } set(p) { this.p.copy(p); this.v.set(0, 0, 0); } }

const S3 = new THREE.Vector3(), REACT = 0.55, calmEyes = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export function createRig(camera, map) {
  const pos = new Spring3(), look = new Spring3(), want = new THREE.Vector3(), wantL = new THREE.Vector3(), pose = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 45 };
  let hold = 0, fov = 46, aspect = 16 / 9, kick = 0, kickV = 0, t = 0, over = null, overW = 0, overTo = 0, overRate = 1, first = true, glide = 0, az = 0, phase = 'title', beat = 0, fallK = 0, wob = 0, proud = 0, sneeze = 0; const beatAt = { x: 0, z: 0 }, fix = { tilt: 0, turn: 0, wide: 0 };
  // Whatever the step, the whole print and the whole head stay in the picture. Tilts first, turns if it must, and only then opens the lens a little.
  const HAIR = 140, TOP = 0.025, LOW = 0.075, SIDE = 0.86, DEG = Math.PI / 180;
  function keepIn(s, p, l, f, dt, ideal) {
    let tilt = 0, turn = 0, wide = 0; const on = ideal || s.phase === 'play' && overW < 0.5 && !(s.sneeze > 0);
    if (on) {
      const dx = l.x - p.x, dz = l.z - p.z, flat = Math.hypot(dx, dz) || 1, ux = dx / flat, uz = dz / flat, now = Math.atan2(l.y - p.y, flat), ahead = (x, z) => Math.max(8, (x - p.x) * ux + (z - p.z) * uz), across = (x, z) => (x - p.x) * -uz + (z - p.z) * ux;
      // It frames everything the leg can do, never the print itself. A camera that follows the print slides the ground away under the pointer.
      const down = !ideal && s.up && s.falling, done = !ideal && beat > 0, R = down ? { x: s.drop.x, z: s.drop.z, rx: 1, rz: 1 } : done ? { x: beatAt.x, z: beatAt.z, rx: 1, rz: 1 } : s.reach, b = s.feet[1 - s.active], half0 = Math.tan(f * DEG / 2) * aspect * SIDE; let low = 9, left = 9, right = -9;
      for (let k = 0; k < 16; k++) { const e = k / 16 * Math.PI * 2, x = R.x + Math.cos(e) * R.rx + Math.sign(Math.cos(e)) * 7, z = R.z + Math.sin(e) * R.rz + Math.sign(Math.sin(e)) * 15.5, h = ahead(x, z); low = Math.min(low, Math.atan2(-p.y, h)); const q = across(x, z) / Math.hypot(h, p.y); left = Math.min(left, q); right = Math.max(right, q); }
      if (right - left > half0 * 2) { left = 9; right = -9; const D = s.up && !ideal ? s.drop : R; for (const u of [-8, 8]) for (const v of [-16.5, 16.5]) { const x = D.x + u, z = D.z + v, q = across(x, z) / Math.hypot(ahead(x, z), p.y); left = Math.min(left, q); right = Math.max(right, q); } }      // a phone is too narrow for that, so there it turns with the foot
      const hair = Math.atan2(HAIR - p.y, ahead(b.x, (R.z + R.rz * 0.6) * 0.3 + b.z * 0.7 + 4)); let half = Math.tan(f * DEG / 2), lo = 0, hi = 0;
      for (let i = 0; i < 24; i++) { lo = hair - Math.atan((1 - 2 * TOP) * half); hi = low + Math.atan((1 - 2 * LOW) * half); if (lo <= hi || wide >= 16) break; wide += 0.5; half = Math.tan((f + wide) * DEG / 2); }
      const go = lo > hi ? (ideal ? hi : lerp(lo, hi, s.up ? smooth(s.airT / 0.7) : 0)) :      // with both feet down his face comes first
        clamp(now, lo, hi); tilt = go - now; const room = half * aspect * SIDE; if (right > room) turn = Math.atan(right) - Math.atan(room); else if (left < -room) turn = Math.atan(left) + Math.atan(room);
    }
    if (ideal) { ideal.tilt = tilt; ideal.turn = turn; ideal.wide = wide; return; }
    const k = 1 - Math.exp(-(on ? 7 : 2.5) * dt); fix.tilt += (tilt - fix.tilt) * k; fix.turn += (turn - fix.turn) * k; fix.wide += (wide - fix.wide) * k;
  }
  function apply(p, l, fix_ = fix) { const dx = l.x - p.x, dz = l.z - p.z, flat = Math.hypot(dx, dz) || 1, t = Math.atan2(l.y - p.y, flat) + fix_.tilt, c = Math.cos(fix_.turn), n = Math.sin(fix_.turn); l.set(p.x + dx * c - dz * n, p.y + Math.tan(t) * flat, p.z + dx * n + dz * c); }
  // Aiming is read from the picture as it will stand once the camera has settled for this stance. That picture depends on where he stands and on nothing else,
  // so a still pointer is a still foot, and the same pointer is the same landing whatever happened before.
  const aimCam = camera.clone(), aP = new THREE.Vector3(), aL = new THREE.Vector3(), aFix = { tilt: 0, turn: 0, wide: 0 }; let aimKey = '';
  function aimCamera(s) {
    const st = s.feet[1 - s.active], key = `${st.x},${st.z},${s.active},${aspect}`; if (key === aimKey) return aimCam; aimKey = key;
    const tall = clamp((1.15 - aspect) / 0.55, 0, 1), S = mix(SHOTS.wide.held, SHOTS.tall.held, tall), r = reachFrom(st, s.active), fx = lerp((st.x + r.x) / 2, r.x, 0.6), home = smooth((r.z - (map.length - 178)) / 115), a = -1.45 * home - 0.2 * smooth((r.z - (map.length - 25)) / 30), c = Math.cos(a), n = Math.sin(a), d = S.d + home * lerp(26, 52, tall);
    aL.set(fx * 0.82 - n * S.lz, S.ly, r.z + c * S.lz - home * lerp(10, 20, tall)); aP.set(fx * 0.6 + S.x * (1 - home) + n * d, S.y + home * 14, r.z + c * d);
    keepIn({ ...s, reach: r }, aP, aL, S.fov, 0, aFix); apply(aP, aL, aFix); aimCam.position.copy(aP); aimCam.lookAt(aL); aimCam.fov = S.fov + aFix.wide; aimCam.aspect = aspect; aimCam.updateProjectionMatrix(); aimCam.updateMatrixWorld(); return aimCam;
  }
  const rig = {
    aimCamera,
    shots: SHOTS, get beat() { return beat; },
    get hold() { return hold; }, get azimuth() { return az; },
    setOverride(fn, fadeIn = 1) { over = fn; overTo = 1; overRate = fadeIn > 0 ? 1 / fadeIn : 1e6; },
    clearOverride(fadeOut = 1) { overTo = 0; overRate = fadeOut > 0 ? 1 / fadeOut : 1e6; },
    snap() { first = true; },
    setAspect(a) { aspect = a; },
    update(dt, s, events) {
      t += dt; const tall = clamp((1.15 - aspect) / 0.55, 0, 1), W = SHOTS.wide, L = SHOTS.tall;
      if (s.phase !== phase) { if (s.phase === 'play') glide = phase === 'title' ? 2.6 : phase === 'caught' ? 0.9 : 0; phase = s.phase; }
      glide = Math.max(0, glide - dt);
      const toHold = s.up && s.phase === 'play' ? 1 : 0; hold += (toHold - hold) * (1 - Math.exp(-(toHold ? 3.0 : 1.5) * dt));
      for (const e of events) if (e.type === 'land' && s.phase === 'play') { beat = REACT; proud = e.unheard ? Math.min(1, 0.45 + (e.streak || 0) * 0.08) : 0; beatAt.x = e.x; beatAt.z = e.z; }
      if (s.up || s.phase !== 'play') beat = Math.min(beat, 0.001); beat = Math.max(0, beat - dt);
      const nearK = s.up && s.falling ? smooth(1 - s.landIn / 1.15) : 0; fallK += (nearK - fallK) * (1 - Math.exp(-(nearK > fallK ? 9 : 4) * dt));
      // It stands ready where the next step will need it, so lifting a foot moves nothing under the pointer.
      const ready = s.phase === 'play' ? 1 : 0, h = Math.max(smooth(hold), ready), shotOf = (S) => mix(mix(mix(S.rest, S.held, h), S.fall, fallK), S.react, smooth(beat / REACT * 1.6)), shot = mix(shotOf(W), shotOf(L), tall); if (beat > 0) { shot.d -= 9 * proud; shot.fov -= 2 * proud; }      // a silent one earns a closer look at the grin
      const st = s.feet[1 - s.active], r = reachFrom(st, s.active), near = fallK * 0.6; let fx = lerp(lerp((st.x + r.x) / 2, r.x, h * 0.6), s.drop.x, near), fz = s.phase === 'home' ? st.z + 12 : lerp(r.z, s.drop.z, near);
      if (beat > 0) { fx = beatAt.x; fz = beatAt.z + 4; }
      // On the way home the camera swings round to the side, and the cottage comes into view.
      // It must be round before the garden wall, or the wall hides the landing.
      const homeward = smooth((r.z - (map.length - 178)) / 115); az = -1.45 * homeward - 0.2 * smooth((r.z - (map.length - 25)) / 30);
      let d = shot.d + homeward * lerp(26, 52, tall), y = shot.y + homeward * 14, ly = shot.ly, w = beat > 0 ? 5.6 : s.up && !s.falling ? 7 : 4.6; const side = shot.x * (1 - homeward);
      sneeze += ((s.phase === 'play' && s.sneeze > 0 ? 1 : 0) - sneeze) * (1 - Math.exp(-5 * dt));
      if (s.phase === 'title') { const u = Math.min(1, s.phaseT / 12); want.set(-15 + u * 3, 5 + u * 1.5, 71 - u * 4); wantL.set(1, 17 + u * 9, 10); w = 1.2; }
      else {
        if (s.phase === 'caught') { d += lerp(62, 40, tall); y += 46; ly = lerp(54, 52, tall); w = 1.9; }
        if (s.phase === 'home') { d += lerp(66, 120, tall); y -= 20; ly = 62; w = 1.1; }
        const lx = Math.cos(az), sx = Math.sin(az);
        wantL.set(fx * 0.82 + sx * -shot.lz * -1, ly, fz + lx * shot.lz - homeward * lerp(10, 20, tall));
        want.set(fx * 0.6 + side + sx * d + Math.sin(t * 0.37) * 0.8 * (1 - hold), y + Math.sin(t * 0.55) * 0.7 * (1 - hold), fz + lx * d);
        if (glide > 0) w = lerp(w, 1.5, clamp(glide - 0.9, 0, 1));
      }
      // The sneeze is a scene of its own: right up to the nose, a little closer with every ah.
      if (s.phase === 'play' && sneeze > 0.01) { const mx = (s.feet[0].x + s.feet[1].x) / 2, mz = (s.feet[0].z + s.feet[1].z) / 2 + 6, k = smooth(sneeze), near = 1 - 0.16 * (s.sneeze || 0); S3.set(mx + 16, 92, mz + lerp(74, 104, tall) * near); want.lerp(S3, k); S3.set(mx, lerp(97, 92, tall), mz); wantL.lerp(S3, k); w = lerp(w, 5, k); }
      if (first) { pos.set(want); look.set(wantL); fov = shot.fov; first = false; fix.tilt = fix.turn = fix.wide = 0; }
      pos.go(want, w, dt); look.go(wantL, w * 1.12, dt); fov += ((s.phase === 'title' ? 52 : shot.fov) - fov) * (1 - Math.exp(-3 * dt));
      for (const e of events) if (e.type === 'land') kickV -= 5 + e.loud * 60; else if (e.type === 'sneeze') kickV += 60;
      kickV += (-105 * kick - 12 * kickV) * dt; kick += kickV * dt;                 // one small weighty nod, then still
      keepIn(s, pos.p, look.p, fov, dt); pose.pos.copy(pos.p); pose.look.copy(look.p); apply(pose.pos, pose.look); pose.pos.y += kick; pose.look.y += kick * 0.75; pose.fov = fov + fix.wide;
      overW += clamp(overTo - overW, -overRate * dt, overRate * dt); if (overW <= 0 && overTo === 0) over = null;
      if (over) { const o = { pos: pose.pos.clone(), look: pose.look.clone(), fov: pose.fov }; over(dt, s, o); const k = smooth(overW); pose.pos.lerp(o.pos, k); pose.look.lerp(o.look, k); pose.fov = lerp(pose.fov, o.fov, k); }
      // Losing his balance: the whole picture starts to sway with him, long before he goes over.
      wob += ((s.phase === 'play' && s.up ? s.wobble : 0) - wob) * (1 - Math.exp(-5 * dt)); const sway = calmEyes ? 0 : wob * (1 - overW);
      pose.pos.x += Math.sin(t * 2.1) * 5.5 * sway; pose.pos.y += Math.sin(t * 2.9 + 1) * 2.2 * sway;
      camera.position.copy(pose.pos); camera.lookAt(pose.look); if (sway > 0.001) camera.rotateZ(Math.sin(t * 2.1 + 0.6) * 0.05 * sway);
      if (Math.abs(camera.fov - pose.fov) > 0.001 || camera.aspect !== aspect) { camera.fov = pose.fov; camera.aspect = aspect; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
    },
  };
  return rig;
}
