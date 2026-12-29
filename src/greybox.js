// Stand-ins so the game can be played before the real world, giant and sound arrive.
import * as THREE from 'three';
const C = (h) => new THREE.Color(h);
export function greyWorld({ scene, map }) {
  const root = new THREE.Group(); scene.add(root); scene.background = C('#10293a'); scene.fog = new THREE.Fog('#10293a', 190, 520);
  const hemi = new THREE.HemisphereLight('#8fb4cc', '#16252e', 1.5), moon = new THREE.DirectionalLight('#dce9f5', 2.2); moon.position.set(-60, 120, -90); root.add(hemi, moon, moon.target);
  const flat = (poly, y, col) => { const s = new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], -p[1]))), m = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: col, side: 2 })); m.position.y = y; root.add(m); };
  const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 2100).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#2a3f4b' })); g.position.set(0, -0.1, 550); root.add(g);
  const pc = { square: '#6d7c80', park: '#3f6b4b', grass: '#4a7a4d', carpark: '#4c5761', rooftop: '#7c6a64', mattress: '#c9ccd2', hay: '#a08d4a', field: '#5c7042', sand: '#93866b', step: '#8b7a66', water: '#1d5674' };
  { const pos = [], idx = []; for (const s of map.streets) for (let i = 1; i < s.pts.length; i++) { const [ax, az] = s.pts[i - 1], [bx, bz] = s.pts[i], l = Math.hypot(bx - ax, bz - az) || 1, nx = (bz - az) / l * s.w / 2, nz = -(bx - ax) / l * s.w / 2, k = pos.length / 3; pos.push(ax + nx, 0, az + nz, ax - nx, 0, az - nz, bx + nx, 0, bz + nz, bx - nx, 0, bz - nz); idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); root.add(new THREE.Mesh(q, new THREE.MeshLambertMaterial({ color: '#4a5d67', side: 2 }))); }
  for (const w of map.water) flat(w.poly, 0.02, pc.water); for (const p of map.pads) flat(p.poly, p.type === 'water' ? 0.025 : 0.05, pc[p.type]);
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();
  const inst = (list, mat, put) => { const m = new THREE.InstancedMesh(box, mat, Math.max(1, list.length)); m.frustumCulled = false; list.forEach((o, i) => put(m, o, i)); root.add(m); return m; };
  const setB = (m, b, i, k = 1) => { Q.setFromAxisAngle(Y, b.yaw); m.setMatrixAt(i, M.compose(P.set(b.x, 0, b.z), Q, S.set(b.w * (2 - k), b.h * k, b.d * (2 - k)))); };
  const dark = map.buildings.map(b => C('#50616b').offsetHSL(b.hue * 0.05, 0, (b.hue - 0.5) * 0.1)), gold = C('#ffbe5c').multiplyScalar(1.3);
  const bl = inst(map.buildings, new THREE.MeshLambertMaterial(), (m, b, i) => { setB(m, b, i); m.setColorAt(i, dark[i]); });
  inst(map.trees, new THREE.MeshLambertMaterial({ color: '#2c5140' }), (m, t, i) => m.setMatrixAt(i, M.compose(P.set(t.x, 0, t.z), Q.identity(), S.set(t.r * 1.6, t.h, t.r * 1.6))));
  inst(map.lamps, new THREE.MeshBasicMaterial({ color: '#d79a4c' }), (m, t, i) => m.setMatrixAt(i, M.compose(P.set(t.x, t.h - 0.6, t.z), Q.identity(), S.set(0.5, 0.6, 0.5))));
  const solid = map.props.filter(p => ['car', 'boat', 'bridge'].includes(p.kind)); inst(solid, new THREE.MeshLambertMaterial({ color: '#8a7f78' }), (m, p, i) => { Q.setFromAxisAngle(Y, p.yaw); m.setMatrixAt(i, M.compose(P.set(p.x, 0, p.z), Q, p.kind === 'bridge' ? S.set(p.w, 1.6, p.len) : p.kind === 'boat' ? S.set(2.4, 1.2, 6.5) : S.set(1.8, 1.3, 3.8))); });
  for (const w of map.wires) root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(w.ax, w.y, w.az), new THREE.Vector3(w.bx, w.y, w.bz)]), new THREE.LineBasicMaterial({ color: '#e8e2c8' })));
  const tr = inst(map.trams, new THREE.MeshLambertMaterial({ color: '#c8503c', emissive: '#40150c' }), () => {}), ct = inst(map.cats, new THREE.MeshLambertMaterial({ color: '#15181c', emissive: '#c7d64a', emissiveIntensity: 0.35 }), () => {}), dg = inst(map.dogs, new THREE.MeshLambertMaterial({ color: '#a26a3c' }), () => {});
  const h = map.home, hm = new THREE.Mesh(box, new THREE.MeshLambertMaterial({ color: '#4d5b62' })); hm.position.set(h.x, 0, h.z); hm.scale.set(h.w, h.h, h.d); const dr = new THREE.Mesh(box, new THREE.MeshLambertMaterial({ color: '#7a4632' })); dr.position.set(h.doorX, 0, h.doorZ); dr.scale.set(h.doorW, h.doorH, 2); root.add(hm, dr);
  const pops = new Map(), lit = new Map(); let t = 0;
  return { update(dt, s, events) {
    t += dt; moon.target.position.set(0, 0, s.feet[0].z); moon.position.z = s.feet[0].z - 90;
    for (const e of events) { if (e.type === 'squash' && !e.kind) pops.set(e.id, t); if (e.type === 'wake') for (const b of map.buildings) { const d = Math.hypot(b.x - e.x, b.z - e.z); if (d < e.radius && d < 420) lit.set(b.id, t + d / 120); } if (e.type === 'checkpoint' || (e.type === 'settle')) for (const k of lit.keys()) lit.set(k, -Math.abs(t)); }
    let col = false; for (const [id, at] of lit) { if (at > 0 && t >= at) { bl.setColorAt(id, gold); col = true; if (t > at + 7) lit.set(id, -t); } else if (at < 0) { bl.setColorAt(id, dark[id]); lit.delete(id); col = true; } } if (col) bl.instanceColor.needsUpdate = true;
    for (const [id, at] of pops) { const u = t - at, k = u < 0.5 ? 0.15 : 1 - Math.exp(-(u - 0.5) * 5) * Math.cos((u - 0.5) * 17) * 0.85; setB(bl, map.buildings[id], id, k); if (u > 2) { setB(bl, map.buildings[id], id, 1); pops.delete(id); } bl.instanceMatrix.needsUpdate = true; }
    s.trams.forEach((q, i) => { Q.setFromAxisAngle(Y, q.yaw); tr.setMatrixAt(i, M.compose(P.set(q.x, 0, q.z), Q, S.set(2, 2.4, 9))); }); tr.instanceMatrix.needsUpdate = true;
    s.cats.forEach((q, i) => { Q.setFromAxisAngle(Y, q.yaw); ct.setMatrixAt(i, M.compose(P.set(q.x, 0, q.z), Q, S.set(1.1, 2.2, 2.2))); }); ct.instanceMatrix.needsUpdate = true;
    s.dogs.forEach((q, i) => { Q.setFromAxisAngle(Y, 0); dg.setMatrixAt(i, M.compose(P.set(q.x, q.alert > 0.4 ? Math.abs(Math.sin(t * 14)) * 0.5 : 0, q.z), Q, S.set(1.4, 2, 2.6))); }); dg.instanceMatrix.needsUpdate = true;
  }, dispose() { scene.remove(root); } };
}
export function greyGiant({ scene }) {
  const root = new THREE.Group(); scene.add(root); const mat = (c) => new THREE.MeshLambertMaterial({ color: c }), sock = mat('#c23b32'), cream = mat('#efe2c8'), dark = mat('#2b3440'), knit = mat('#d9a02c'), skin = mat('#e3b08e');
  const feet = [0, 1].map(() => { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), sock); a.scale.set(6.8, 4.6, 16.5); a.position.set(0, 4.4, 0); const toe = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), cream); toe.scale.set(6.9, 4, 5); toe.position.set(0, 3.9, 11.5); const an = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.8, 13, 16), cream); an.position.set(0, 10, -9); g.add(a, toe, an); root.add(g); return g; });
  const seg = (m, r) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.86, 1, 14), m); root.add(q); return q; }, shin = [seg(dark, 5), seg(dark, 5)], thigh = [seg(dark, 6.6), seg(dark, 6.6)], a = new THREE.Vector3(), b = new THREE.Vector3(), k = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const link = (m, p, q) => { m.position.copy(p).add(q).multiplyScalar(0.5); m.scale.y = p.distanceTo(q); m.quaternion.setFromUnitVectors(up, q.clone().sub(p).normalize()); };
  const body = new THREE.Group(), tor = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), knit); tor.scale.set(17, 25, 13); tor.position.y = 20; const head = new THREE.Mesh(new THREE.SphereGeometry(13, 24, 18), skin); head.position.set(0, 56, 4); const nose = new THREE.Mesh(new THREE.SphereGeometry(4, 14, 10), mat('#d98672')); nose.position.set(0, 54, 17); body.add(tor, head, nose);
  for (const x of [-5, 5]) { const e = new THREE.Mesh(new THREE.SphereGeometry(2, 10, 8), mat('#10151a')); e.position.set(x, 60, 15.5); body.add(e); } root.add(body); const c = new THREE.Vector3();
  return { update(dt, s) {
    s.feet.forEach((f, i) => { feet[i].position.set(f.x, f.y, f.z); feet[i].rotation.set(f.planted ? 0 : 0.12, f.yaw, 0); });
    const st = s.feet[1 - s.active], ac = s.feet[s.active], w = s.up ? 0.3 : 0.5; c.set(st.x * (1 - w) + ac.x * w, 60 - (s.up ? 0 : 3), st.z * (1 - w) + ac.z * w - 2); body.position.lerp(c, 1 - Math.exp(-5 * dt)); if (body.position.distanceTo(c) > 80) body.position.copy(c); body.rotation.z = s.wobble * Math.sin(s.t * 5) * 0.12; body.rotation.x = 0.12;
    s.feet.forEach((f, i) => { a.copy(body.position); a.x += i ? -7 : 7; b.set(f.x, f.y + 15, f.z - 9); k.copy(a).add(b).multiplyScalar(0.5); k.z += 14; k.x += i ? -3 : 3; link(thigh[i], a, k); link(shin[i], k, b); });
  }, dispose() { scene.remove(root); } };
}
export function greyHud() {
  const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:max(14px,env(safe-area-inset-top));text-align:center;color:#eaf2f6;font:600 30px ui-rounded,system-ui;letter-spacing:.3em;pointer-events:none'; document.body.append(el); let last = '';
  return { update(dt, s) { const z = Math.ceil(3 * (1 - s.noise / 100)); const t = s.phase === 'title' ? 'tiptoe' : s.phase === 'home' ? 'home, ' + s.woken + ' woken' : s.phase === 'caught' ? 'awake' : 'Z '.repeat(z).trim() + (s.woken ? '  ' + s.woken : ''); if (t !== last) el.textContent = last = t; }, dispose() { el.remove(); } };
}
