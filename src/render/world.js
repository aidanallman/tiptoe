// The sleeping city. createWorld() builds it once from the map, update() lets it breathe, wake, squash and glow.
import * as THREE from 'three';
import { rectsOverlap } from '../map/geom.js';
import { FOOT } from '../core/foot.js';
import { makeUniforms, dressForeign, AIR, ACT, RECT, EDGE } from './world/common.js';
import { noiseTexture, materialArray, groundMaps, lampMap, footTexture } from './world/bake.js';
import { windowArrays } from './world/windows.js';
import { makeGround } from './world/terrain.js';
import { planCity } from './world/arch.js';
import { BLDW, cityMaterial, cityDepth } from './world/city.js';
import { groundGeometry, groundMaterial, waterMaterial, WATER_Y } from './world/ground.js';
import { createSky, createBeams, nightfall } from './world/sky.js';
import { createHills } from './world/hills.js';
import { createHome } from './world/home.js';
import { createFlow } from './world/flow.js';
import { createHero, heroLamps, heroCats } from './world/hero.js';
import { createWeatherView } from './world/weather.js';
import { createTrees, createLamps, createSmoke, createDust, createMotes, createShouts, createLanterns, createTrams, createPets, createWires, createProps } from './world/life.js';

const BREATH = 4.4, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// Work in bites, so the page can breathe while the town goes up.
const bites = ms => { let t = performance.now(); return () => performance.now() - t < ms ? null : new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); t = performance.now(); r(); }; c.port2.postMessage(0); }); };

export async function createWorld({ renderer, scene, map, quality = 'high', state: s0 }) {
  const t00 = performance.now(), mk = n => performance.mark('world:' + n); mk('start'); const U = makeUniforms(map.weather || 'clear'), root = new THREE.Group(); root.name = 'world'; scene.add(root); scene.background = null; scene.fog = null;
  let q = quality; const low = q === 'low', TIER = { high: { mat: 512, sdf: 2, lamp: 1.6, sh: 2048, ref: .5 }, mid: { mat: 512, sdf: 2, lamp: 1.3, sh: 1536, ref: .34 }, low: { mat: 256, sdf: 1.5, lamp: 1, sh: 1024, ref: 0 } }, K = { ...TIER[q] };
  U.wImp = { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 9, 0)) };

  const rest = bites(12);

  // ---- paint
  const groundY = makeGround(map); const noise = noiseTexture(renderer), stuff = materialArray(renderer, K.mat), mat = stuff.t, maps = groundMaps(renderer, map, K.sdf), foot = footTexture(renderer), lampT = lampMap(renderer, map, [...map.lamps, ...heroLamps(map), { x: map.home.doorX + map.home.doorW / 2 + 17, z: map.home.doorZ - 16, r: 74, k: 1.3 }], K.lamp, low ? 8 : 16, groundY); U.wNoise.value = noise.t; U.wFoot.value = foot.t; U.wLampTex.value = lampT.t; await rest(); const win = windowArrays(rest), painted = Promise.all([noise.done, stuff.done, maps.done, foot.done, lampT.done, win.done]);

  mk('paint');
  // ---- light
  const hemi = new THREE.HemisphereLight('#7fb2cc', '#22343e', .34), moon = new THREE.DirectionalLight('#c3dcf0', 1.75); root.add(hemi, moon, moon.target);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; moon.castShadow = true; moon.shadow.mapSize.set(K.sh, K.sh); moon.shadow.bias = -.0006; moon.shadow.normalBias = .10; moon.shadow.radius = 2.2; moon.shadow.intensity = .94;
  const SHW = 104; Object.assign(moon.shadow.camera, { left: -SHW, right: SHW, top: SHW * .9, bottom: -SHW * .62, near: 10, far: 520 }); moon.shadow.camera.updateProjectionMatrix();
  const mv = new THREE.Matrix4().lookAt(U.wMoonDir.value, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)), mi = mv.clone().invert(), tmp = new THREE.Vector3();
  function aimMoon(x, z) { const tx = 2 * SHW / K.sh; tmp.set(x, 0, z).applyMatrix4(mi); tmp.x = Math.round(tmp.x / tx) * tx; tmp.y = Math.round(tmp.y / tx) * tx; tmp.applyMatrix4(mv); moon.target.position.copy(tmp); moon.position.copy(tmp).addScaledVector(U.wMoonDir.value, 260); moon.target.updateMatrixWorld(); moon.updateMatrixWorld(); }

  // ---- the state of every building, as a small texture the shaders read
  const nB = map.buildings.length, iBridge = nB, iBoat = iBridge + map.bridges.length, iCar = iBoat + map.boats.length, iNone = iCar + map.props.length, total = iNone + 1, rows = Math.ceil(total / BLDW), D = new Float32Array(BLDW * 2 * rows * 4), bt = new THREE.DataTexture(D, BLDW * 2, rows, THREE.RGBAFormat, THREE.FloatType); bt.minFilter = bt.magFilter = THREE.NearestFilter;
  const A = i => i * 8, now = () => U.wT.value; const cx = new Float32Array(total), cz = new Float32Array(total), hsh = i => { const s = Math.sin(i * 91.7 + 3.1) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < total; i++) { const b = i < nB ? map.buildings[i] : i < iBoat ? map.bridges[i - iBridge] : i < iCar ? map.boats[i - iBoat] : i < iNone ? map.props[i - iCar] : { x: 0, z: 0 }; cx[i] = b.x; cz[i] = b.z; D.set([-999, -999, 0, 1, b.x, b.z, 0, i < nB ? 1.2 + ((.010 * b.z + .006 * b.x + hsh(i) * .7) % 6.2831853 + 6.2831853) % 6.2831853 + 62.831853 * Math.min(3, b.people || 0) : -1], A(i)); } bt.needsUpdate = true; U.wBld.value = bt;
  const cell = 24, grid = new Map(), gk = (x, z) => Math.floor((x + 600) / cell) * 4096 + Math.floor((z + 600) / cell); map.buildings.forEach((b, i) => { const k = gk(b.x, b.z); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); });
  const nearB = (x, z, r, fn) => { for (let i = -r; i <= r; i += cell) for (let j = -r; j <= r; j += cell) { const l = grid.get(gk(x + i, z + j)); if (l) for (const b of l) fn(b); } };

  mk('state');
  // ---- build
  // The street in front of the camera first, the rest of town behind the scenes. `make` rests between houses, `need` hurries if somebody walks fast.
  const city = planCity(map, groundY, { detail: low ? 0 : 1, bidNone: iNone }), cm = cityMaterial(U, { mat, ...win.win }, low), dm = cityDepth(U), lod = city.list.map(c => ({ key: c.key, c: new THREE.Vector3(c.x, 0, c.z), z: c.z, r: c.r, filler: c.filler })), jobs = [];
  { const D1 = low ? 100 : 185; for (const l of lod) { const d = Math.hypot(l.c.x, l.c.z - 70) - 36, near = d < D1; if (!l.filler) jobs.push({ l, simple: false, p: near ? 0 : 2 }); jobs.push({ l, simple: true, p: l.z < 235 && !near ? 1 : 2 }); } jobs.sort((a, b) => a.p - b.p || a.l.z - b.l.z); }
  let zs = [], cityTris = 0; const smokes = [];
  function* build(job) { const l = job.l, first = !l.m && !l.f, out = first ? zs : null, it = city.make(l.key, job.simple, out); let r; while (!(r = it.next()).done) yield; const g = r.value, m = new THREE.Mesh(g, cm); m.customDepthMaterial = dm; m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.visible = first; m.name = job.simple ? 'cityFar' : 'city'; root.add(m); l[job.simple ? 'f' : 'm'] = m; if (first) { l.c = g.boundingSphere.center; l.r = g.boundingSphere.radius; } if (!job.simple) cityTris += g.index.count / 3; }
  const puff = () => { if (zs.length) smokes.push(createSmoke(U, root, zs, low)); zs = []; };
  let current = null; const work = () => { current ||= jobs.length ? build(jobs[0]) : null; if (!current) return false; if (current.next().done) { jobs.shift(); current = null; if (!jobs.length) puff(); } return true; };
  while (jobs[0]?.p < 2) { work(); await rest(); }
  const bare = (l, z) => !l.m && !l.f && l.z < z, need = z => { while (lod.some(l => bare(l, z))) { if (!current) { const i = jobs.findIndex(j => bare(j.l, z)); if (i < 0) return; jobs.unshift(...jobs.splice(i, 1)); } work(); } };
  mk('city');
  const refl = { tex: { value: null }, k: { value: 0 }, m: { value: new THREE.Matrix4() } };
  const gm = groundMaterial(U, { mat }, maps, low, refl), grounds = groundGeometry(map, groundY).map(g => { const m = new THREE.Mesh(g, gm); m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = 'ground'; root.add(m); return m; });
  const wm = waterMaterial(U, refl, low); let wx0 = 1e9, wz0 = 1e9, wz1 = -1e9; for (const w of map.water) for (const p of w.poly) { wx0 = Math.min(wx0, p[0]); wz0 = Math.min(wz0, p[1]); wz1 = Math.max(wz1, p[1]); }
  const water = new THREE.Mesh(new THREE.PlaneGeometry(540, wz1 - wz0 + 8, 1, 1).rotateX(-Math.PI / 2), wm); water.position.set(0, WATER_Y, (wz0 + wz1) / 2); water.receiveShadow = true; water.name = 'water'; root.add(water); const wbox = new THREE.Box3(new THREE.Vector3(-150, -1, wz0), new THREE.Vector3(150, 0, wz1));
  mk('ground');
  const sky = createSky(U, root), beams = createBeams(U, root); createTrees(U, root, map.trees, groundY, low); await rest(); const halos = createLamps(U, root, [...map.lamps, ...heroLamps(map), ...city.extraLamps.map(([x, z]) => ({ x, z, h: 4.2 }))], groundY, low), dust = createDust(U, root), motes = createMotes(U, root), shouts = createShouts(U, root), lanterns = createLanterns(U, root);
  puff(); await rest(); const trams = createTrams(U, root, map.trams), pets = createPets(U, root, { cats: map.cats, dogs: map.dogs }, heroCats(map)), wires = createWires(U, root, map.wires); createProps(U, root, map, groundY, { bridge: iBridge, boat: iBoat, car: iCar, none: iNone });
  mk('life');
  await rest(); const hero = createHero(U, root, map);
  let home = null, hills = null; const later = (function* () { home = createHome(U, root, map, mat); yield; hills = yield* createHills(U, root, map, groundY, low); })(); let planted = false; const plant = () => planted ||= later.next().done;
  const thawed = new Set(), sky2 = createWeatherView({ U, scene: root, map, low, dust, groundY, bare: { has: i => thawed.has(i), add(i) { thawed.add(i); D[A(i) + 7] += 251.327412; dirty = true; } } });
  const flow = createFlow(renderer, U, city.spill, low);

  mk('home');
  // the landing mark seen through whatever hides it
  const ghost = new THREE.Mesh(new THREE.PlaneGeometry(30, 50).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, depthFunc: THREE.GreaterDepth, toneMapped: false, vertexShader: 'varying vec2 l; varying vec3 v; void main(){ l = position.xz; v = (inverse(modelViewMatrix) * vec4(0., 0., 0., 1.)).xyz - position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 l; varying vec3 v; uniform sampler2D wFoot; uniform vec4 wDropB, wHits[6], wEar; uniform highp float wT; ${EDGE} float fd(vec2 q) { q.x *= wDropB.y; return texture2D(wFoot, q / vec2(30., 50.) + .5).r * 16. - 6.; } void main(){ float d = fd(l), bad = 0., any = 0.; for (int i = 0; i < 6; i++) if (wHits[i].z > 0.) any = 1., bad = max(bad, 1. - smoothstep(wHits[i].z * .7, wHits[i].z + 2., length(l - wHits[i].xy))); float gap = mix(1.7, .25, wDropB.z), aa = fwidth(d) + .02, ln = wEdge(d, l, gap, wEar.z, bad, wDropB.z, aa, wLean(vec2(fd(l + vec2(.6, 0.)), fd(l + vec2(0., .6))) - d, v)); vec3 c = mix(mix(vec3(.80, .95, 1.06), vec3(1.43, .61, .16), min(1., wEar.z * 3.)), vec3(1.6, .27, .13), max(max(any * .45, clamp((wEar.z - .3) / .7, 0., 1.)), smoothstep(.15, .5, bad) * .8)); gl_FragColor = vec4(c * 1.1, ln * mix(.34, .62, any) * wDropB.x); if (gl_FragColor.a < .004) discard; }` })); ghost.renderOrder = 930; ghost.frustumCulled = false; ghost.visible = false; root.add(ghost);

  // far things turn simple, then go; only what stands near the feet throws a shadow
  const cull = []; root.traverse(o => { const far = { trees: [420, 360, 300], treesFar: [420, 340, 260], lamps: [470, 400, 320], props: [330, 270, 210] }[o.name]; if (!far) return; o.geometry.boundingSphere || o.geometry.computeBoundingSphere(); cull.push({ o, b: o.isInstancedMesh ? o.boundingSphere : o.geometry.boundingSphere, far, full: o.geometry, lite: o.userData.lite, sh: o.castShadow }); });
  function thin(cam, fx, fz) { moon.updateMatrixWorld(); moon.target.updateMatrixWorld(); moon.shadow.updateMatrices(moon); const t = q === 'high' ? 0 : q === 'mid' ? 1 : 2, near = [150, 110, 70][t]; for (const c of cull) { const d = Math.hypot(c.b.center.x - cam.x, c.b.center.y - cam.y, c.b.center.z - cam.z) - c.b.radius; c.o.visible = d < c.far[t]; if (c.lite) { const g = d + c.b.radius * .55 > near ? c.lite : c.full; if (c.o.geometry !== g) c.o.geometry = g; } if (c.sh) c.o.castShadow = Math.hypot(c.b.center.x - fx, c.b.center.z - fz) - c.b.radius < 80 && reach(c.o); } for (const o of casters) o.castShadow = (o.name !== 'cottage' || fz > map.length - 150) && reach(o); }
  // The moon's map covers a patch round his feet. A box wholly outside the moon's own frame cannot leave a shadow in it, so it is not drawn for one.
  const casters = new Set(), tramZ = map.trams.flatMap(t => (t.path || []).map(q => q[1])), boxOf = o => { if (o.userData.box) return o.userData.box; const g = o.geometry; if (o.isInstancedMesh) o.computeBoundingBox(); else g.boundingBox || g.computeBoundingBox(); const b = (o.isInstancedMesh ? o.boundingBox : g.boundingBox).clone().applyMatrix4(o.matrixWorld); if (o.name === 'trams' && tramZ.length) { b.min.z = Math.min(...tramZ) - 20; b.max.z = Math.max(...tramZ) + 20; b.min.x = -999; b.max.x = 999; } return o.userData.box = b; };
  const cornr = new THREE.Vector3(), MARGIN = 5;
  function reach(o) { const b = boxOf(o), c = moon.shadow.camera, e = c.matrixWorldInverse; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < 8; i++) { cornr.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(e); x0 = Math.min(x0, cornr.x); x1 = Math.max(x1, cornr.x); y0 = Math.min(y0, cornr.y); y1 = Math.max(y1, cornr.y); } return x1 > c.left - MARGIN && x0 < c.right + MARGIN && y1 > c.bottom - MARGIN && y0 < c.top + MARGIN; }
  // Round bounds keep a lot that never reaches the screen. A box outside the picture, and outside its reflection in the canals, is left out.
  const eyeF = new THREE.Frustum(), eyeM = new THREE.Matrix4(), bx = new THREE.Box3(), eyeB = new THREE.Box3();
  const inView = b => eyeB.intersectsBox(b) && eyeF.intersectsBox(b);          // the planes alone let through a big box behind the lens whose far corner pokes past it
  function crop(cam) {
    cam.updateMatrixWorld(); eyeF.setFromProjectionMatrix(eyeM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); eyeB.makeEmpty(); for (let i = 0; i < 8; i++) eyeB.expandByPoint(cornr.set(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1).unproject(cam));
    const out = o => { if (o.castShadow) return false; bx.copy(boxOf(o)).expandByScalar(5); if (inView(bx)) return false; const y = bx.min.y; bx.min.y = -bx.max.y - 4; bx.max.y = -y; return !inView(bx); };
    const cut = o => { o.userData.cut = o.visible && out(o); if (o.userData.cut) o.visible = false; };
    for (const c of cull) cut(c.o); for (const o of casters) { if (o.name === 'cottage') o.visible = true; if (o.name === 'cottage' || o.name.startsWith('city')) cut(o); }
  }
  const enlist = () => root.traverse(o => { if (o.isMesh && o.castShadow && !casters.has(o) && /^(props|city|cityFar|trams|cottage)$/.test(o.name)) casters.add(o); });

  // ---- waking, squashing, jiggling
  const hush = { t: 99, k: 0 }; let hour = -1; let dirty = false, awakeUntil = 0, lastT = -1, phase = 'title', caughtAt = -1, scan = 0, wmT = 0; const sq = new Map(), jig = new Map(), wokeAt = new Float32Array(total).fill(-999);
  function light(i, on, hold, frac) { const a = A(i), t = now(), cur = D[a] <= t && D[a + 1] > t; if (cur) { D[a + 1] = Math.max(D[a + 1], on + hold); D[a + 2] = Math.max(D[a + 2], frac); } else { D[a] = on; D[a + 1] = on + hold; D[a + 2] = frac; } awakeUntil = Math.max(awakeUntil, D[a + 1] + 9); dirty = true; }
  function ripple(x, z, R, w) { const rp = U.wRip.value.reduce((a, b) => a.w <= 0 ? a : b.w <= 0 ? b : a.z > b.z ? a : b); rp.set(x, z, 0, w); rp.max = R; }
  // Only the houses that heard it. Every one of them lights up, a light for each person, nearest first.
  function wake(x, z, r, p, ids) { const t = now(), R = r * 1.3 + 4; ripple(x, z, ids ? r + 10 : R, clamp(.45 + p, .4, 1.3)); if (ids) { for (const i of ids) { const d = Math.hypot(cx[i] - x, cz[i] - z); light(i, t + .06 + d / 60 + hsh(i) * .16, 9 + 5 * hsh(i + 3), .80); const b = map.buildings[i]; lanterns.lit(b.x, groundY(b.x, b.z) + b.h * .92, b.z + b.d * .2, t + .06 + d / 60 + hsh(i) * .16, Math.max(b.w, b.d)); } return; } for (let i = 0; i < nB; i++) { const d = Math.hypot(cx[i] - x, cz[i] - z); if (d > R) continue; const k = d / R; if (hsh(i + 7) > 1.45 - k * .9) continue; light(i, t + .10 + d / 40 + hsh(i) * .28, (5.5 + 8 * p) * (1.15 - .6 * k) + hsh(i + 3) * 4, clamp((.72 + .5 * p) * (1.2 - .55 * k), .35, .96)); } }
  function wave(x, z) { const t = now(); caughtAt = t; U.wCaught.value.set(x, z, 0, 0); for (let i = 0; i < nB; i++) { const d = Math.hypot(cx[i] - x, cz[i] - z); light(i, t + (Math.sqrt(16900 + 360 * d) - 130) / 180 + hsh(i) * .2, 600, .86 + .14 * hsh(i + 1)); } }
  function allSleep(span) { const t = now(); for (let i = 0; i < nB; i++) { const a = A(i); if (D[a + 1] > t) { if (D[a] > t) D[a] = D[a + 1] = -999; else D[a + 1] = t + hsh(i) * span; } } awakeUntil = t + span + 10; caughtAt = -1; U.wCaught.value.z = -1; dirty = true; }
  function reset() { for (let i = 0; i < total; i++) { const a = A(i); D[a] = D[a + 1] = -999; D[a + 2] = 0; D[a + 3] = 1; D[a + 6] = 0; } sq.clear(); jig.clear(); stir.clear(); for (const i of thawed) D[A(i) + 7] -= 251.327412; thawed.clear(); sky2.reset(); caughtAt = -1; U.wCaught.value.z = -1; dirty = true; }
  const KIND = { building: 0, bridge: iBridge, boat: iBoat }, idx = (type, id) => type === 'building' ? id : type === 'bridge' ? iBridge + map.bridges.findIndex(b => b.id === id) : type === 'boat' ? iBoat + map.boats.findIndex(b => b.id === id) : -1;
  const size = i => i < nB ? map.buildings[i] : i < iBoat ? { ...map.bridges[i - iBridge], d: map.bridges[i - iBridge].len, h: 1.8 } : { ...map.boats[i - iBoat], d: map.boats[i - iBoat].len, h: 1.6 };
  const stir = new Map(), ear = { r: 0, v: 0, kick: 0, was: 0 }; const hot = new Map(), hit = (type, id) => hot.get(type + id) || 0; let wasHot = new Set();
  // One question answers for the print, the ring, the roofs and the wire: will anybody hear this? They all change on the same clock.
  const loud = s => s.up && s.phase === 'play' && !s.quiet, PACE = 15;
  const topOf = b => b.h * (b.kind === 'clock' ? 1.32 : b.kind === 'church' ? 1.15 : 1.02);
  function springs(dt, s) {
    for (const f of s.feet) { if (f.y > 40) continue; nearB(f.x, f.z, 24, i => { if (sq.has(i)) return; const b = map.buildings[i]; if (f.y < b.h * 1.02 && rectsOverlap(f.x, f.z, FOOT.hitHalfW, FOOT.hitHalfL, f.yaw, b.x, b.z, b.w / 2, b.d / 2, b.yaw)) sq.set(i, { v: 1, s: 0 }); }); }
    for (const [i, o] of sq) {
      const b = size(i); let lim = 9; for (const f of s.feet) if (f.y < b.h * 1.02 && rectsOverlap(f.x, f.z, FOOT.hitHalfW, FOOT.hitHalfL, f.yaw, b.x, b.z, b.w / 2, b.d / 2, b.yaw)) lim = Math.min(lim, Math.max(i < nB ? .07 : .35, f.y / topOf(b)));      // a spire is part of the tower: it gives way when the sock touches its tip, and not before
     
      const tall = b.h > 12.4 && b.kind && b.kind !== 'factory', K1 = tall ? 95 : 240, K2 = tall ? 2.4 : 7.5; let n = 4; const h = Math.min(dt, .05) / n; while (n--) { o.s += ((1 - o.v) * K1 - o.s * K2) * h;      // tall things sway up and down for a good while
      o.v += o.s * h; if (o.v > lim) { o.v = lim; o.s = Math.min(0, o.s); } if (o.v < .05) { o.v = .05; o.s = Math.max(0, o.s); } }
      if (lim > 8 && Math.abs(o.v - 1) < .004 && Math.abs(o.s) < .05) { o.v = 1; sq.delete(i); } D[A(i) + 3] = o.v; dirty = true;
    }
    const want = new Set(loud(s) ? s.hits.map(h => h.type + h.id) : []); for (const h of s.hits) if (want.has(h.type + h.id) && !hot.has(h.type + h.id)) { hot.set(h.type + h.id, 0); const i = idx(h.type, h.id); if (i >= 0) jig.set(h.type + h.id, i); }
    for (const [k, v] of hot) { const t = want.has(k) ? 1 : 0, n = v + (t - v) * (1 - Math.exp(-dt * PACE)); if (!t && n < .01) { hot.delete(k); if (jig.has(k)) { D[A(jig.get(k)) + 6] = 0; jig.delete(k); dirty = true; } } else { hot.set(k, n); if (jig.has(k)) { D[A(jig.get(k)) + 6] = n; dirty = true; } } }
    // houses that are about to hear it shiver a little in their sleep
    const st = new Set(loud(s) ? s.stir : []); for (const i of st) if (!stir.has(i)) stir.set(i, 0);
    for (const [i, v] of stir) { const t = st.has(i) ? 1 : 0, n = v + (t - v) * (1 - Math.exp(-dt * PACE)), shaken = hot.has('building' + i); if (!t && n < .02) { stir.delete(i); if (!shaken) D[A(i) + 6] = 0; } else { stir.set(i, n); if (!shaken) D[A(i) + 6] = -n; } dirty = true; }
  }
  const byW = new Map(map.wires.map(w => [w.id, w]));
  function mark(dt, s) {
    const on = s.up && s.phase === 'play' ? 1 : 0, B = U.wDropB.value; B.x += (on - B.x) * (1 - Math.exp(-(on ? 13 : 10) * dt)); if (B.x < .004) B.x = 0; ghost.visible = B.x > 0; wires?.warn(loud(s) ? s.wire : null, dt); if (!on) return; const f = s.feet[s.active], c = Math.cos(s.drop.yaw), n = Math.sin(s.drop.yaw);
    
    { const E = U.wEar.value, want = s.heard || 0; if (B.x < .15) { ear.r = 0; ear.v = 0; ear.kick = 0; ear.was = want; }          // the ring lives on a spring: a good catch snaps it in and it quivers
      if (want < ear.was - 1.2) ear.kick = Math.min(1, ear.kick + (ear.was - want) * .10); ear.was = want; const q = Math.min(dt, .05) / 3; for (let i = 0; i < 3; i++) { ear.v += ((want - ear.r) * 300 - ear.v * 19) * q; ear.r += ear.v * q; } if (ear.r < 0) { ear.r = 0; ear.v = Math.abs(ear.v) * .2; } ear.kick *= Math.exp(-dt * 5.5);
      const k = 1 - Math.exp(-dt * PACE); E.x = ear.r; E.y += (Math.min(s.heardNow || 0, ear.r) - E.y) * (1 - Math.exp(-dt * 20)); E.z += ((loud(s) ? .32 + .68 * Math.min(1, Math.pow((s.wakes || 0) / 40, .8)) : 0) - E.z) * k;      // one person: nearly smooth. Forty: alarming
      E.w = ear.kick; const H = U.wHush.value; H.w += ((s.quiet ? 1 : 0) - H.w) * k; }
    U.wDrop.value.set(s.drop.x, s.drop.z, c, n); B.y = s.active === 0 ? 1 : -1; B.z = 1 - clamp(f.y / 22, 0, 1); ghost.position.set(s.drop.x, .15, s.drop.z); ghost.rotation.y = s.drop.yaw;
    for (let i = 0; i < 6; i++) { const h = s.hits[i], v = U.wHits.value[i]; if (!h || s.quiet) { v.z = -1; continue; } let x, z, r = 4; const b = idx(h.type, h.id); if (h.type === 'building') { const m = map.buildings[h.id]; x = m.x; z = m.z; r = Math.min(6.5, (m.w + m.d) / 4 + 1); } else if (b >= 0) { x = clamp(cx[b], s.drop.x - 7, s.drop.x + 7); z = clamp(cz[b], s.drop.z - 15, s.drop.z + 15); r = 5; } else if (h.type === 'cat') { const m = s.cats.find(k => k.id === h.id) || s.drop; x = m.x; z = m.z; r = 3.4; } else if (h.type === 'tram') { const m = s.trams.find(k => k.id === h.id) || s.drop; x = clamp(m.x, s.drop.x - 7, s.drop.x + 7); z = m.z; r = 6; } else { const w = byW.get(h.id); if (!w) { v.z = -1; continue; } x = s.drop.x; z = w.az + (w.bz - w.az) * ((x - w.ax) / (w.bx - w.ax || 1)); r = 3.2; }
      const dx = x - s.drop.x, dz = z - s.drop.z; v.set(dx * c - dz * n, dx * n + dz * c, r, 0); }
  }

  // ---- mirror for the canals
  const vc = new THREE.PerspectiveCamera(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), rt = K.ref ? new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 4 }) : null, plane = new THREE.Plane(), cp = new THREE.Vector4(), qv = new THREE.Vector4(), size2 = new THREE.Vector2();
  function mirror(camera) {
    refl.k.value = 0; if (!rt || !K.ref || camera.position.y < .5) return; pm.multiplyMatrices(camera.projectionMatrix, tmpM.copy(camera.matrixWorld).invert()); fr.setFromProjectionMatrix(pm); const street = camera.position.z < 150 && camera.position.y < 24; if (!street && (!fr.intersectsBox(wbox) || camera.position.z < wz0 - 10 || camera.position.z > wz1 + 260)) return;
    renderer.getDrawingBufferSize(size2); const w = Math.max(2, Math.round(size2.x * K.ref)), h = Math.max(2, Math.round(size2.y * K.ref)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    const y = street ? 0 : WATER_Y, m = camera.matrixWorld.elements, dir = new THREE.Vector3(-m[8], m[9], -m[10]); vc.position.set(camera.position.x, 2 * y - camera.position.y, camera.position.z); vc.up.set(-m[4], m[5], -m[6]).multiplyScalar(1); vc.up.set(m[4], -m[5], m[6]).negate(); const look = vc.position.clone().add(dir); vc.up.set(0, 1, 0); vc.lookAt(look); vc.projectionMatrix.copy(camera.projectionMatrix); vc.updateMatrixWorld(); vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
    refl.m.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    plane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, y - .02, 0)).applyMatrix4(vc.matrixWorldInverse); cp.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const p = vc.projectionMatrix, e = p.elements; qv.set((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(qv)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w;
    const hide = [water, ghost, ...smokes, ...grounds], vis = hide.map(o => o.visible); hide.forEach(o => { o.visible = false; }); const old = renderer.getRenderTarget(), au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, vc); renderer.setRenderTarget(old); renderer.shadowMap.autoUpdate = au; hide.forEach((o, i) => { o.visible = vis[i]; }); refl.tex.value = rt.texture; refl.k.value = street ? 2 : 1;
  } const tmpM = new THREE.Matrix4();

  // the giant's materials get the same street light and mist as everything else
  function adopt() { for (const o of scene.children) { if (o === root) continue; o.traverse(m => { if (m.isMesh && m.material) for (const k of [].concat(m.material)) if (!k.userData.noAir) dressForeign(k, U, { lamp: .55, mist: 1 }); }); } }

  let seen = 0;                          // no mirror before the shaders are ready
  const api = {
    U, root, city, get home() { return home; }, stats: { build: 0, get cityTris() { return cityTris; } },
    update(dt, s, events, camera) {
      const T = U.wT.value += dt; if (s.t < lastT - .5) reset(); lastT = s.t; U.wBreath.value = s.t / BREATH;
      for (const v of U.wImp.value) v.z += dt; for (const v of U.wRip.value) if (v.w > 0) { v.z += dt; if (v.z * 40 > v.max) v.w *= Math.exp(-dt * 5); if (v.w < .01) v.w = 0; }
      { const f = U.wFocus.value, on = s.phase === 'play' ? (s.up ? 1 : .78) : 0, k = 1 - Math.exp(-dt * 2.2), r = s.reach, z0 = Math.max(s.feet[0].z, s.feet[1].z); f.z += (on - f.z) * k; const tx = r.x * .7, tz = r.z + 4, sn = Math.hypot(tx - f.x, tz - f.y) > 120 ? 1 : k; f.x += (tx - f.x) * sn; f.y += (tz - f.y) * sn; U.wReach.value.set(U.wReach.value.x + (r.x - U.wReach.value.x) * sn, U.wReach.value.y + (r.z - U.wReach.value.y) * sn, r.rx || 27, r.rz || 25); }
      for (const e of events) {
        if (e.type === 'wake') { if (e.radius < 300) wake(e.x, e.z, e.radius, e.power ?? .4, e.ids); }
        else if (e.type === 'caught') wave(e.x ?? s.feet[0].x, e.z ?? s.feet[0].z);
        else if (e.type === 'squash') { const i = e.kind ? idx(e.kind, e.id) : e.id; if (i >= 0) { const o = sq.get(i) || { v: 1, s: 0 }; o.s = -14; sq.set(i, o); if (i < nB) light(i, T + .05, 9 + 6 * hsh(i), .96); } }
        else if (e.type === 'land') { const L = e.loud || 0, im = U.wImp.value.reduce((a, b) => a.z > b.z ? a : b); im.set(e.x, e.z, 0, .30 + 1.1 * L); flow.impulse(e.x, e.z, e.yaw || 0, 13 + 26 * L); if (e.unheard && s.phase === 'play') { const k = Math.min(1, (e.streak || 1) / 6), c = Math.cos(e.yaw || 0), n = Math.sin(e.yaw || 0); hush.t = 0; hush.k = .55 + .6 * k; U.wHush.value.x = e.x; U.wHush.value.y = e.z; motes.lift(e.x + 13 * n, e.z + 15 * c, T, 20 + Math.round(28 * k)); } if (e.surface !== 'water') dust.burst(e.x, e.z, e.yaw || 0, T, e.surface === 'hay' ? .9 : .12 + L, false); }
        else if (e.type === 'dog') { const d = s.dogs.find(q => q.id === e.id) || e; shouts.cry(d.x, 4.2, d.z, e.level > 1 ? 1 : .45, T); if (e.level > 1) ripple(d.x, d.z, 17, .62); } else if (e.type === 'tramBell') shouts.cry(e.x, 4.4, e.z, .6, T); else if (e.type === 'cat') shouts.cry(e.x, 3.4, e.z, .7, T); else if (e.type === 'splash') dust.burst(e.x, e.z, 0, T, .5 + (e.loud || 0), true); else if (e.type === 'wire') { wires?.twang(e.id, T); shouts.cry(e.x, 9, e.z, 1, T); ripple(e.x, e.z, 15, .6); } else if (e.type === 'alarm') { let n = 0; for (const p of map.props) if (p.kind === 'car' && n < 5 && Math.hypot(p.x - e.x, p.z - e.z) < 22) { n++; shouts.cry(p.x, 3, p.z, .8, T); } ripple(e.x, e.z, 22, .9); } else if (e.type === 'settle') { for (let i = 0; i < nB; i++) { const a = A(i); if (D[a + 1] > T + 5) { D[a + 1] = T + 1 + hsh(i) * 4; dirty = true; } } }
      }
      if (s.phase !== phase) { if (phase === 'caught') allSleep(2.2); if (s.phase === 'title') { reset(); home?.setDoor(0); home?.setLamp(0); } phase = s.phase; } if (caughtAt >= 0) { const c = T - caughtAt; U.wCaught.value.z = c * (130 + 90 * c); } { const z = U.wCaught.value.z; U.wWarm.value += ((caughtAt >= 0 ? Math.min(1, Math.max(0, (z - 60) / 380)) : 0) - U.wWarm.value) * (1 - Math.exp(-dt * (caughtAt >= 0 ? 5 : 1.5))); } beams.visible = U.wWarm.value > .02;
      hush.t += dt; U.wHush.value.z = hush.k * Math.min(1, hush.t / .45) * Math.exp(-Math.max(0, hush.t - .9) * .85);
      { const c = s.phase === 'title' ? 0 : s.phase === 'home' ? 1 : clamp((Math.min(s.feet[0].z, s.feet[1].z) * .5 + Math.max(s.feet[0].z, s.feet[1].z) * .5) / map.length, 0, 1), far = Math.abs(c - hour) > .12; hour = far || hour < 0 ? c : hour + (c - hour) * (1 - Math.exp(-dt * .9)); nightfall(U, hemi, moon, hour); U.wHome.value = .62 * Math.pow(clamp((hour - .04) / .92, 0, 1), 1.35) * (.96 + .04 * Math.sin(T * 1.7) * Math.sin(T * .63)); }
      if (map.weather === 'clear' || !map.weather) U.wCloud.value.x = T * .0035; else sky2.update(dt, s, events, T);
      springs(dt, s); mark(dt, s); if (dirty) { bt.needsUpdate = true; dirty = false; }
      const fx = (s.feet[0].x + s.feet[1].x) / 2, fz = (s.feet[0].z + s.feet[1].z) / 2; aimMoon(fx * .6, fz + 22); trams.update(dt, s, groundY, hit); pets.update(dt, s, events, hit, camera);
      let n = 0; for (const t of s.trams) { if (Math.abs(t.z - fz) > 150) continue; const q = new THREE.Matrix4().makeRotationY(t.yaw); q.scale(new THREE.Vector3(5, 1, 8)); q.setPosition(t.x + Math.sin(t.yaw) * 4, 0, t.z + Math.cos(t.yaw) * 4); if (n < 24) flow.extra.setMatrixAt(n++, q); } flow.extra.count = n; if (n) flow.extra.instanceMatrix.needsUpdate = true;
      flow.update(dt, s, fx, fz + 26, T < awakeUntil); if ((scan -= dt) <= 0) { scan = .8; adopt(); enlist(); } if (camera) { const D1 = { high: 170, mid: 125, low: 85 }[q], D2 = { high: 470, mid: 400, low: 320 }[q]; thin(camera.position, fx, fz); if (hero) { hero.moths.visible = camera.position.z < 190; if (hero.body) hero.body.visible = camera.position.z < 620; } if (camera.position.z > 480) while (!plant()); hills?.update(dt, camera.position.z, fz); if (home) { home.root.visible = camera.position.z > map.length - 420; } need(camera.position.z + 40); for (const l of lod) { const d = Math.hypot(l.c.x - camera.position.x, l.c.y - camera.position.y, l.c.z - camera.position.z) - l.r * .35, far = d > D1; if (l.m) l.m.visible = (!far || !l.f) && d < D2; if (l.f) l.f.visible = (far || !l.m) && d < D2; } crop(camera); if (seen++) mirror(camera); }
    },
    adopt, need, get left() { return jobs.length; },
    // the rest of town, a few houses a frame, once the curtain is up
    stream(ms = 3) { return api.full ||= new Promise(done => { (function some() { const t = performance.now(); while (work()) if (performance.now() - t > ms) return void requestAnimationFrame(some); while (!plant()) if (performance.now() - t > ms) return void requestAnimationFrame(some); done(); })(); }); },
    wake, wave, // cheap things change at once: shadow size, mirror size, how far detail reaches. The painted textures stay as they are.
    setQuality(v) { if (!TIER[v] || v === q) return; q = v; K.ref = Math.min(TIER[v].ref, TIER[quality].ref); if (K.sh !== TIER[v].sh) { K.sh = TIER[v].sh; moon.shadow.map?.dispose(); moon.shadow.map = null; moon.shadow.mapSize.set(K.sh, K.sh); } }, dispose() { scene.remove(root); flow.dispose(); rt?.dispose(); root.traverse(o => { o.geometry?.dispose?.(); }); },
  };
  mk('done');
  await Promise.all([painted, flow.ready]);
  api.stats.build = Math.round(performance.now() - t00); return api;
}
