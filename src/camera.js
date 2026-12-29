// The camera rig. Lives ahead of the giant and looks back, eases in while a foot is up, never cuts during play.
// Cinematics: rig.setOverride(fn, fadeIn) where fn(dt, state, pose) writes pose.pos, pose.look, pose.fov. rig.clearOverride(fadeOut).
import * as THREE from 'three';
import { clamp, lerp, smooth } from './map/geom.js';
import { reachFrom } from './core/foot.js';

// d: distance ahead of the landing zone, y: height, ly/lz: where to look relative to the landing zone, fov: vertical degrees
export const SHOTS = {
  wide: { rest: { d: 146, y: 90, ly: 57, lz: -14, fov: 52 }, held: { d: 88, y: 86, ly: 10, lz: -7, fov: 47 } },
  tall: { rest: { d: 150, y: 104, ly: 32, lz: -14, fov: 60 }, held: { d: 74, y: 85, ly: 7, lz: -6, fov: 60 } },
};
const mix = (a, b, t) => ({ d: lerp(a.d, b.d, t), y: lerp(a.y, b.y, t), ly: lerp(a.ly, b.ly, t), lz: lerp(a.lz, b.lz, t), fov: lerp(a.fov, b.fov, t) });
class Spring3 { constructor() { this.v = new THREE.Vector3(); this.p = new THREE.Vector3(); } go(to, w, dt) { const e = Math.exp(-w * dt), d = this.p.clone().sub(to), t = this.v.clone().addScaledVector(d, w).multiplyScalar(dt); this.v.addScaledVector(t, -w).multiplyScalar(e); this.p.copy(to).add(d.add(t).multiplyScalar(e)); return this.p; } set(p) { this.p.copy(p); this.v.set(0, 0, 0); } }

export function createRig(camera, map) {
  const pos = new Spring3(), look = new Spring3(), want = new THREE.Vector3(), wantL = new THREE.Vector3(), pose = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 45 };
  let hold = 0, fov = 46, aspect = 16 / 9, kick = 0, kickV = 0, t = 0, over = null, overW = 0, overTo = 0, overRate = 1, first = true, glide = 0, az = 0, phase = 'title';
  const rig = {
    get hold() { return hold; }, get azimuth() { return az; },
    setOverride(fn, fadeIn = 1) { over = fn; overTo = 1; overRate = fadeIn > 0 ? 1 / fadeIn : 1e6; },
    clearOverride(fadeOut = 1) { overTo = 0; overRate = fadeOut > 0 ? 1 / fadeOut : 1e6; },
    snap() { first = true; },
    setAspect(a) { aspect = a; },
    update(dt, s, events) {
      t += dt; const tall = clamp((1.15 - aspect) / 0.55, 0, 1), a = SHOTS.wide, b = SHOTS.tall;
      if (s.phase !== phase) { if (s.phase === 'play') glide = phase === 'title' ? 2.6 : phase === 'caught' ? 0.9 : 0; phase = s.phase; }
      glide = Math.max(0, glide - dt);
      const toHold = s.up && s.phase === 'play' ? 1 : 0; hold += (toHold - hold) * (1 - Math.exp(-(toHold ? 3.0 : 1.5) * dt));
      const h = smooth(hold), shot = mix(mix(a.rest, a.held, h), mix(b.rest, b.held, h), tall);
      const st = s.feet[1 - s.active], r = reachFrom(st, s.active), cx = lerp((st.x + r.x) / 2, r.x, h * 0.6), cz = r.z;
      const fall = s.falling ? clamp(1 - s.landIn / 1.3, 0, 1) : 0, fx = lerp(cx, s.drop.x, s.up ? 0.18 + fall * 0.22 : 0), fz = s.phase === 'home' ? st.z + 12 : lerp(cz, s.drop.z, s.up ? 0.18 + fall * 0.22 : 0);
      // On the way home the camera swings round to the side, and the cottage comes into view.
      const homeward = smooth((st.z - (map.length - 165)) / 110); az = -1.62 * homeward + 0.05 * Math.sin(st.z * 0.013);
      let d = shot.d * (1 - fall * 0.07) + homeward * 26, y = shot.y * (1 - fall * 0.05), ly = shot.ly + homeward * 10, w = 3.4;
      if (s.phase === 'title') { const u = Math.min(1, s.phaseT / 12); want.set(-15 + u * 3, 5 + u * 1.5, 71 - u * 4); wantL.set(1, 17 + u * 9, 10); w = 1.2; }
      else {
        if (s.phase === 'caught') { d += lerp(62, 40, tall); y += 46; ly = lerp(54, 52, tall); w = 1.9; }
        if (s.phase === 'home') { d += lerp(66, 120, tall); y -= 20; ly = 62; w = 1.1; }
        const lx = Math.cos(az), sx = Math.sin(az);
        wantL.set(fx * 0.82 + sx * -shot.lz * -1, ly, fz + lx * shot.lz - homeward * lerp(6, 14, tall));
        want.set(fx * 0.55 + sx * d, y + Math.sin(t * 0.55) * 0.7, fz + lx * d);
        if (glide > 0) w = lerp(w, 1.5, clamp(glide - 0.9, 0, 1));
      }
      if (first) { pos.set(want); look.set(wantL); fov = shot.fov; first = false; }
      pos.go(want, w, dt); look.go(wantL, w * 1.12, dt); fov += ((s.phase === 'title' ? 52 : shot.fov) - fov) * (1 - Math.exp(-3 * dt));
      for (const e of events) if (e.type === 'land') kickV -= 5 + e.loud * 26; else if (e.type === 'sneeze') kickV += 60;
      kickV += (-160 * kick - 15 * kickV) * dt; kick += kickV * dt;                 // one small weighty nod, then still
      pose.pos.copy(pos.p); pose.pos.y += kick; pose.look.copy(look.p); pose.look.y += kick * 0.75; pose.fov = fov;
      overW += clamp(overTo - overW, -overRate * dt, overRate * dt); if (overW <= 0 && overTo === 0) over = null;
      if (over) { const o = { pos: pose.pos.clone(), look: pose.look.clone(), fov: pose.fov }; over(dt, s, o); const k = smooth(overW); pose.pos.lerp(o.pos, k); pose.look.lerp(o.look, k); pose.fov = lerp(pose.fov, o.fov, k); }
      camera.position.copy(pose.pos); camera.lookAt(pose.look);
      if (Math.abs(camera.fov - pose.fov) > 0.001 || camera.aspect !== aspect) { camera.fov = pose.fov; camera.aspect = aspect; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
    },
  };
  return rig;
}
