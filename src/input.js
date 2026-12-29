// Hold to lift, drag to aim, let go. Mouse points at the ground, touch nudges, keyboard steers.
import * as THREE from 'three';
export function createInput(el, camera, sim, { onPress } = {}) {
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), keys = new Set();
  let pid = null, type = 'mouse', sx = 0, sy = 0, px = 0, py = 0, steering = false, pointer = false, space = false, blend = 0;
  const st = { kind: 'none', enabled: true };
  const held = () => pointer || space, push = () => sim.setHeld(st.enabled && held());
  const at = (x, y, out) => { const r = el.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(ground, out); };
  el.addEventListener('pointerdown', e => {
    if (pid !== null || (e.pointerType === 'mouse' && e.button !== 0)) return; e.preventDefault(); pid = e.pointerId; type = e.pointerType; try { el.setPointerCapture(pid); } catch {}
    sx = px = e.clientX; sy = py = e.clientY; steering = false; blend = 0; st.kind = type === 'mouse' ? 'mouse' : 'touch'; if (onPress?.() === false) return; pointer = true; push();
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== pid || !pointer) return; const x = e.clientX, y = e.clientY;
    if (!steering && Math.hypot(x - sx, y - sy) > (type === 'mouse' ? 5 : 7)) { steering = true; if (type !== 'mouse') { px = x; py = y; } }
    if (steering && type !== 'mouse') {                                     // relative: how far that drag would be on the ground, a little more
      const d = sim.state.drop, p = a.set(d.x, 0, d.z).project(camera), r = el.getBoundingClientRect(), cx = r.left + (p.x + 1) / 2 * r.width, cy = r.top + (1 - p.y) / 2 * r.height;
      if (at(cx, cy, a) && at(cx + (x - px), cy + (y - py), b)) { let mx = (b.x - a.x) * 1.45, mz = (b.z - a.z) * 1.45; const l = Math.hypot(mx, mz); if (l > 24) { mx *= 24 / l; mz *= 24 / l; } sim.aimBy(mx, mz); }
    }
    px = x; py = y;
  });
  const up = e => { if (e.pointerId !== pid) return; pid = null; pointer = false; push(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => {
    if (e.target?.closest?.('button,input,a') && e.code !== 'Space') return;
    if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; keys.add(e.code);
    if (e.code === 'Space' || e.code === 'Enter') { st.kind = 'keys'; if (onPress?.() === false) return; space = true; push(); }
  });
  addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'Space' || e.code === 'Enter') { space = false; push(); } });
  const drop = () => { keys.clear(); pointer = space = false; pid = null; push(); };
  addEventListener('blur', drop);
  st.release = drop;
  st.update = dt => {
    if (!sim.state.up || !held()) { return; }
    if (pointer && type === 'mouse' && steering && at(px, py, hit)) { blend = Math.min(1, blend + dt * 5); const c = sim.aim, k = 1 - Math.pow(1 - blend, 2); sim.aimTo(c.x + (hit.x - c.x) * k, c.z + (hit.z - c.z) * k); }
    const kx = (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0), ky = (keys.has('ArrowDown') || keys.has('KeyS') ? 1 : 0) - (keys.has('ArrowUp') || keys.has('KeyW') ? 1 : 0);
    if (kx || ky) { const e = camera.matrixWorld.elements, rl = Math.hypot(e[0], e[2]) || 1, rx = e[0] / rl, rz = e[2] / rl, v = 34 * dt / Math.hypot(kx, ky); sim.aimBy((rx * kx - rz * ky) * v, (rz * kx + rx * ky) * v); }   // screen directions, laid on the ground
  };
  return st;
}
