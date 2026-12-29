// Hold to lift, drag to aim, let go. Mouse points at the ground, touch nudges, keyboard steers.
import * as THREE from 'three';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function createInput(el, camera, sim, { onPress, aim: aimCam } = {}) {
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), keys = new Set();
  let pid = null, type = 'mouse', sx = 0, sy = 0, px = 0, py = 0, steering = false, pointer = false, space = false, blend = 0, fresh = false;
  const st = { kind: 'none', enabled: true, over: null }, eye = () => aimCam?.(sim.state) || camera;
  const held = () => pointer || space, push = () => { sim.precise?.(pointer && type === 'mouse'); sim.setHeld(st.enabled && held()); };
  const at = (x, y, out) => { const r = el.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2); ray.setFromCamera(ndc, eye()); return ray.ray.intersectPlane(ground, out); };
  const p2 = { x: 0, y: 0 }, p3 = { x: 0, y: 0 }, want = { x: 0, z: 0 };
  const scr = (x, z, out) => { const r = el.getBoundingClientRect(), v = a.set(x, 0, z).project(eye()); out.x = r.left + (v.x + 1) / 2 * r.width; out.y = r.top + (1 - v.y) / 2 * r.height; return out; };
  // The place a pointer means. Inside the reach that is the place under it. Past the edge the foot stops on the straight line from the middle of the reach to the pointer,
  // so there is one answer for every pointer, it never jumps, and pulling further changes nothing.
  const free = (x, y) => { if (!at(x, y, hit)) return false; const q = sim.nearest(hit.x, hit.z); return Math.hypot(q.x - hit.x, q.z - hit.z) < 0.05; };
  function find(x, y) {
    if (free(x, y)) { want.x = hit.x; want.z = hit.z; return want; }
    const s = sim.state, st = s.feet[1 - s.active], o = sim.nearest(st.x + (s.active ? -27 : 27), st.z + 42), m = scr(o.x, o.z, p3), mx = m.x, my = m.y; let lo = 0, hi = 1;
    for (let k = 0; k < 13; k++) { const u = (lo + hi) / 2; if (free(mx + (x - mx) * u, my + (y - my) * u)) lo = u; else hi = u; }
    if (lo > 0 && at(mx + (x - mx) * lo, my + (y - my) * lo, hit)) { const q = sim.nearest(hit.x, hit.z); want.x = q.x; want.z = q.z; } else { want.x = o.x; want.z = o.z; }
    return want;
  }
  function point(x, y) { const o = find(x, y); sim.aimTo(o.x, o.z); }
  el.addEventListener('pointerdown', e => {
    if (pid !== null || (e.pointerType === 'mouse' && e.button !== 0)) return; e.preventDefault(); pid = e.pointerId; type = e.pointerType; try { el.setPointerCapture(pid); } catch {}
    sx = px = e.clientX; sy = py = e.clientY; steering = false; blend = 0; fresh = true; st.kind = type === 'mouse' ? 'mouse' : 'touch'; if (onPress?.() === false) return; pointer = true; push();
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== pid || !pointer) return; const x = e.clientX, y = e.clientY;
    if (!steering && Math.hypot(x - sx, y - sy) > (type === 'mouse' ? 5 : 7)) { steering = true; if (type !== 'mouse') { const l = Math.hypot(x - sx, y - sy); px = sx + (x - sx) * 7 / l; py = sy + (y - sy) * 7 / l; } }   // only the slack is lost, however big the first move
    // Touch: the print moves exactly as far across the glass as the finger does. The aim itself stops at the edge of the reach, so a finger that turns round moves the foot at once.
    if (steering && type !== 'mouse') { scr(sim.aim.x, sim.aim.z, p2); const n = Math.min(10, Math.ceil(Math.hypot(x - px, y - py) / 14)); for (let i = 1; i <= n; i++) { scr(sim.aim.x, sim.aim.z, p2); point(p2.x + (x - px) / n, p2.y + (y - py) / n); } }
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
    if (!sim.state.up || !held()) { st.over = null; sim.strain?.(0); return; }
    // A press means the place it points at, or the nearest the leg can do. Only a press up in the sky or on his face keeps the easy step.
    if (fresh && pointer) { fresh = false; if (type === 'mouse' && !steering && at(px, py, hit)) { const q = sim.nearest(hit.x, hit.z); if (Math.hypot(q.x - hit.x, q.z - hit.z) < 40) steering = true; } }
    // Read from the settled picture of this stance: a still pointer is a still foot. Past the edge of the reach the foot stays, and st.over says how far ahead the pointer has run.
    st.over = null;
    if (pointer && type === 'mouse' && steering) { blend = Math.min(1, blend + dt * 6); const c = sim.aim, o = find(px, py), gx = o.x, gz = o.z, k = 1 - Math.pow(1 - blend, 2); scr(gx, gz, p3); const l = Math.hypot(p3.x - px, p3.y - py); if (l > 14) st.over = { x: px, y: py, far: l }; sim.aimTo(c.x + (gx - c.x) * k, c.z + (gz - c.z) * k); }
    sim.strain?.(st.over ? clamp((st.over.far - 14) / 90, 0, 1) : 0, st.over);
    const kx = (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0), ky = (keys.has('ArrowDown') || keys.has('KeyS') ? 1 : 0) - (keys.has('ArrowUp') || keys.has('KeyW') ? 1 : 0);
    if (kx || ky) { const e = camera.matrixWorld.elements, rl = Math.hypot(e[0], e[2]) || 1, rx = e[0] / rl, rz = e[2] / rl, v = 34 * dt / Math.hypot(kx, ky); sim.aimBy((rx * kx - rz * ky) * v, (rz * kx + rx * ky) * v); }   // screen directions, laid on the ground
  };
  return st;
}
