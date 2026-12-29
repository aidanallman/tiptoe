// Hold to lift, drag to aim, let go. Mouse points at the ground, touch nudges, keyboard steers.
import * as THREE from 'three';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function createInput(el, camera, sim, { onPress, aim: aimCam } = {}) {
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), keys = new Set();
  let pid = null, type = 'mouse', sx = 0, sy = 0, px = 0, py = 0, steering = false, pointer = false, space = false, blend = 0, fresh = false, perch = false, eaten = false, spaceAt = 0, fromGround = false, wasUp = false;
  const st = { kind: 'none', enabled: true, over: null }, eye = () => aimCam?.(sim.state) || camera;
  const held = () => pointer || space || perch, push = () => { sim.precise?.(pointer && type === 'mouse'); sim.setHeld(st.enabled && held()); };
  const at = (x, y, out) => { const r = el.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2); ray.setFromCamera(ndc, eye()); return ray.ray.intersectPlane(ground, out); };
  const p2 = { x: 0, y: 0 }, p3 = { x: 0, y: 0 }, want = { x: 0, z: 0 };
  const scr = (x, z, out) => { const r = el.getBoundingClientRect(), v = a.set(x, 0, z).project(eye()); out.x = r.left + (v.x + 1) / 2 * r.width; out.y = r.top + (1 - v.y) / 2 * r.height; return out; };
  // The place a pointer means. Inside the reach that is the place under it. Outside it is the reachable place that lies nearest to the pointer on the glass.
  // The reach has no dents, on the ground or on the glass, so that place never jumps and never moves against the pointer.
  let ringKey = '', ringPx = [];
  function edge() { const s = sim.state, st = s.feet[1 - s.active], r = el.getBoundingClientRect(), e = eye(), k = [st.x, st.z, s.active, r.left, r.top, r.width, r.height, e === camera ? sim.state.t : 0].join(); if (k !== ringKey) { ringKey = k; ringPx = sim.ring().map(q => scr(q.x, q.z, { x: 0, y: 0 })); } return ringPx; }
  const free = (x, y) => { if (!at(x, y, hit)) return false; const q = sim.nearest(hit.x, hit.z); return Math.hypot(q.x - hit.x, q.z - hit.z) < 0.12; };
  function find(x, y) {
    if (free(x, y)) { want.x = hit.x; want.z = hit.z; return want; }
    const P = edge(); let far = 1e12, bx = x, by = y; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], dx = b.x - a.x, dy = b.y - a.y, u = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1), qx = a.x + dx * u, qy = a.y + dy * u, d = (qx - x) ** 2 + (qy - y) ** 2; if (d < far) { far = d; bx = qx; by = qy; } }
    if (at(bx, by, hit)) { const q = sim.nearest(hit.x, hit.z); want.x = q.x; want.z = q.z; } return want;
  }
  // A finger drags the print along, as far across the glass as the finger goes. At the limit it stops dead on the finger's line, and slides on along the edge only when that is where the finger is really going.
  // A finger that went too far and turns back brings the print back at once, a little slower, so that both are home together: finger where it started, print where it started.
  const from = { x: 0, y: 0 }, F = { x: 0, y: 0 };
  function drag(dx, dy) {
    scr(sim.aim.x, sim.aim.z, p2); const x0 = p2.x, y0 = p2.y, fl = Math.hypot(F.x, F.y), nx = F.x + dx, ny = F.y + dy, nl = Math.hypot(nx, ny), ox = x0 - from.x, oy = y0 - from.y, ol = Math.hypot(ox, oy); F.x = nx; F.y = ny; if (!(Math.hypot(dx, dy) > 0)) return;
    if (nl < fl && fl - ol > 1.5) { const k = nl / fl, r = ol / fl, bx = ox * k + (nx - F0(k, nx, dx)) * r - ox, by = oy * k + (ny - F0(k, ny, dy)) * r - oy, bl = Math.hypot(bx, by); if (bl > 0.01 && (bx * dx + by * dy) / (bl * Math.hypot(dx, dy)) > 0.25) { dx = bx; dy = by; } else { dx *= r; dy *= r; } }
    const l = Math.hypot(dx, dy), o = find(x0 + dx, y0 + dy), gx = o.x, gz = o.z; scr(gx, gz, p3); const mx = p3.x - x0, my = p3.y - y0, m = Math.hypot(mx, my);
    if (m < 0.02 || (mx * dx + my * dy) / (m * l) > 0.8) { sim.aimTo(gx, gz); return; }
    let lo = 0, hi = 1; for (let k = 0; k < 9; k++) { const u = (lo + hi) / 2; if (free(x0 + dx * u, y0 + dy * u)) lo = u; else hi = u; } if (lo > 0 && at(x0 + dx * lo, y0 + dy * lo, hit)) sim.aimTo(hit.x, hit.z);
  }
  // More than a thumb's length past the limit is forgotten, so even after a wild pull the way back is short.
  function forget() { scr(sim.aim.x, sim.aim.z, p2); const gx = from.x + F.x - p2.x, gy = from.y + F.y - p2.y, l = Math.hypot(gx, gy); if (l > 170) { from.x -= gx * (1 - 170 / l); from.y -= gy * (1 - 170 / l); } }
  const F0 = (k, n, d) => (n - d) * k;      // where the finger would be had it only come closer, without turning
  el.addEventListener('pointerdown', e => {
    if (pid !== null || (e.pointerType === 'mouse' && e.button !== 0)) return; e.preventDefault(); pid = e.pointerId; type = e.pointerType; try { el.setPointerCapture(pid); } catch {}
    sx = px = e.clientX; sy = py = e.clientY; steering = false; blend = 0; fresh = true; st.kind = type === 'mouse' ? 'mouse' : 'touch'; if (onPress?.() === false) return; pointer = true; push();
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== pid || !pointer) return; const x = e.clientX, y = e.clientY;
    if (!steering && Math.hypot(x - sx, y - sy) > (type === 'mouse' ? 5 : 7)) { steering = true; if (type !== 'mouse') { scr(sim.aim.x, sim.aim.z, from); F.x = F.y = 0; const l = Math.hypot(x - sx, y - sy); px = sx + (x - sx) * 7 / l; py = sy + (y - sy) * 7 / l; } }   // only the slack is lost, however big the first move
    // Touch: the print moves exactly as far across the glass as the finger does. The aim itself stops at the edge of the reach, so a finger that turns round moves the foot at once.
if (steering && type !== 'mouse') { const n = Math.min(10, Math.ceil(Math.hypot(x - px, y - py) / 14)); for (let i = 0; i < n; i++) drag((x - px) / n, (y - py) / n); forget(); }
    px = x; py = y;
  });
  const up = e => { if (e.pointerId !== pid) return; pid = null; pointer = false; push(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => {
    if (e.target?.closest?.('button,input,a') && e.code !== 'Space') return;
    if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; keys.add(e.code); const S = sim.state;
    if (e.code === 'Space' || e.code === 'Enter') { st.kind = 'keys'; if (onPress?.() === false) return; if (perch) { perch = false; eaten = true; push(); return; } space = true; spaceAt = S.t; fromGround = !S.up && !(S.sneeze > 0); push(); }
    // One key at a time is enough. An arrow alone lifts the foot and steers it, and there it stays until Space or Enter sets it down.
    else if (/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code) && !e.metaKey && !e.ctrlKey) { st.kind = 'keys'; if (S.phase === 'title' || S.phase === 'caught') { onPress?.(); return; } if (S.phase === 'play' && !S.up && !held() && !(S.sneeze > 0)) { perch = true; push(); } }
  });
  addEventListener('keyup', e => {
    keys.delete(e.code); if (e.code !== 'Space' && e.code !== 'Enter') return; if (eaten) { eaten = false; return; } if (!space) return;
    space = false; if (fromGround && sim.state.phase === 'play' && sim.state.t - spaceAt < 0.24) perch = true; push();      // a short tap from the ground lifts the foot and leaves it up. A long press lands on release, as ever
  });
  const drop = () => { keys.clear(); pointer = space = perch = eaten = false; pid = null; push(); };
  addEventListener('blur', drop);
  st.release = drop;
  st.update = dt => {
    if (perch && ((wasUp && !sim.state.up) || sim.state.phase !== 'play' || sim.state.sneeze > 0)) { perch = false; push(); } wasUp = sim.state.up; sim.state.perch = perch;
    if (!sim.state.up || !held()) { st.over = null; sim.strain?.(0); return; }
    // A press means the place it points at, or the nearest the leg can do. Only a press up in the sky or on his face keeps the easy step.
    if (fresh && pointer) { fresh = false; if (type === 'mouse' && !steering && at(px, py, hit)) { const q = sim.nearest(hit.x, hit.z); if (Math.hypot(q.x - hit.x, q.z - hit.z) < 40) steering = true; } }
    // Read from the settled picture of this stance: a still pointer is a still foot. Past the edge of the reach the foot stays, and st.over says how far ahead the pointer has run.
    st.over = null;
    if (pointer && type === 'mouse' && steering) { blend = Math.min(1, blend + dt * 6); const c = sim.aim, o = find(px, py), gx = o.x, gz = o.z, k = 1 - Math.pow(1 - blend, 2); scr(gx, gz, p3); const l = Math.hypot(p3.x - px, p3.y - py); if (l > 14) st.over = { x: px, y: py, far: l }; sim.aimTo(c.x + (gx - c.x) * k, c.z + (gz - c.z) * k); }
    // The same thread for a finger: it runs from the print towards where the finger wants it.
    if (pointer && type !== 'mouse' && steering) { scr(sim.aim.x, sim.aim.z, p3); const gx = from.x + F.x - p3.x, gy = from.y + F.y - p3.y, l = Math.hypot(gx, gy); if (l > 14) st.over = { x: p3.x + gx, y: p3.y + gy, far: l }; }
    sim.strain?.(st.over ? clamp((st.over.far - 14) / 90, 0, 1) : 0, st.over);
    const kx = (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0), ky = (keys.has('ArrowDown') || keys.has('KeyS') ? 1 : 0) - (keys.has('ArrowUp') || keys.has('KeyW') ? 1 : 0);
    if (kx || ky) { const e = camera.matrixWorld.elements, rl = Math.hypot(e[0], e[2]) || 1, rx = e[0] / rl, rz = e[2] / rl, v = 34 * dt / Math.hypot(kx, ky); sim.aimBy((rx * kx - rz * ky) * v, (rz * kx + rx * ky) * v); }   // screen directions, laid on the ground
  };
  return st;
}
