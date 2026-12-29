// The film parts: the opening, the title frame, getting caught, coming home. Owns the camera only while it tells a story,
// and dresses a pretend state for the views meanwhile, so the rules of the game never hear about it.
import * as THREE from 'three';
import { createRoom, LAYER, AT, DOOR } from './render/mum-room.js';
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/** Keys: [time, px,py,pz, lx,ly,lz, fov, hold?]. Smooth through every key, still at the ones marked hold. */
export function track(keys) {
  const n = keys.length, tan = (i, c) => { if (i === 0 || i === n - 1 || keys[i][8]) return 0; const a = keys[i - 1], b = keys[i], d = keys[i + 1], h0 = b[0] - a[0], h1 = d[0] - b[0]; const m0 = (b[c] - a[c]) / h0, m1 = (d[c] - b[c]) / h1; if (m0 * m1 <= 0) return 0; const m = (m0 * h1 + m1 * h0) / (h0 + h1); return Math.sign(m) * Math.min(Math.abs(m), 3 * Math.abs(m0), 3 * Math.abs(m1)); };
  const M = keys.map((_, i) => [0, 1, 2, 3, 4, 5, 6, 7].map(c => c ? tan(i, c) : 0));
  return (t, o) => { let i = 0; while (i < n - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], h = b[0] - a[0], u = clamp((t - a[0]) / h), u2 = u * u, u3 = u2 * u; const at = c => (2 * u3 - 3 * u2 + 1) * a[c] + (u3 - 2 * u2 + u) * h * M[i][c] + (-2 * u3 + 3 * u2) * b[c] + (u3 - u2) * h * M[i + 1][c]; o.pos.set(at(1), at(2), at(3)); o.look.set(at(4), at(5), at(6)); o.fov = at(7); };
}

// ---- the opening, second by second
// The sock is in the very first picture, hanging over the square. Film seconds are wall seconds on a phone; a desk takes it a touch slower.
const PACE = [.93, 1], START = 0;                                    // speed wide, speed tall
export const T = { dim: 0, down: .05, hover: 1.65, land: 2.0, pot: 2.2, toe: 2.45, rise: 3.05, face: 4.35, title: 4.35, end: 6.3 };
const WIDE = track([[0, -5.0, 1.95, 58.6, 5.4, 8.6, 10, 50], [1.75, -3.4, 1.75, 55.4, 4.2, 7.4, 8, 47], [3.05, -2.6, 1.6, 52.0, 4.0, 7.0, 12, 45], [3.62, 7, 30, 74, 9.5, 34, 20, 52], [4.12, 18, 74, 92, 15, 73, 10, 48], [T.end, 23, 95, 101, 28.2, 92.5, 4, 43, 1]]);
const TALL = track([[0, -2.6, 1.95, 60.4, 3.4, 11.4, 18, 64], [1.75, -1.4, 1.8, 57.2, 2.6, 10.6, 14, 60], [3.05, -0.9, 1.75, 54.6, 2.7, 10.2, 14, 58], [3.62, 5, 32, 84, 7, 33, 16, 60], [4.12, 4, 74, 112, 3, 64, 8, 58], [T.end, 1.5, 90, 140, 1, 66, 4, 54, 1]]);

/** Which Mum is waiting. Wake nobody at all and she never knows. */
export const moodFor = s => s.woken <= 0 ? 'asleep' : s.woken <= 25 ? 'proud' : s.woken <= 130 ? 'raised' : s.woken <= 420 ? 'cross' : 'done';

// ---- coming home, in seconds since the last step
export const H = { door: 2.7, walk: 3.0, dark: 3.75, black: 4.35, click: 5, oops: 7.75, photo: 8.7, back: 9.4, letter: 12.1 };      // her, him, her again: one look at each other, and only then the letter
const YARD = track([[0, -52, 30, 1132, 1, 13, 1184, 50, 1], [1.05, -52, 28, 1108, 1, 24, 1186, 50], [2.6, -30, 11, 1052, 0, 92, 1210, 58], [5, -36, 9, 1022, 0, 96, 1210, 57, 1]]);
const YARD_T = track([[0, -58, 36, 1124, 1, 16, 1184, 64, 1], [1.05, -52, 34, 1098, 1, 26, 1186, 64], [2.6, -14, 11, 1030, 0, 92, 1210, 70], [5, -16, 9, 1000, 0, 96, 1210, 69, 1]]);

function cloudBank() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) { const a = r() * 6.28, q = Math.sqrt(r()), x = 128 + Math.cos(a) * q * 84, y = 68 + Math.sin(a) * q * 26, R = 12 + r() * 26, k = g.createRadialGradient(x, y, 0, x, y, R); k.addColorStop(0, 'rgba(255,255,255,.12)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(x - R, y - R, R * 2, R * 2); }
  const tex = new THREE.CanvasTexture(c), group = new THREE.Group(); group.name = 'cinema-clouds';
  for (const [x, y, z, w, o] of [[-18, 60, 58, 70, .5], [36, 66, 54, 70, .5], [6, 76, 66, 74, .5], [-34, 82, 52, 70, .45], [50, 80, 50, 80, .45], [4, 56, 54, 66, .4]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * .42), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(.20, .31, .38), transparent: true, depthWrite: false, opacity: 0, toneMapped: false })); m.material.userData.noAir = true; m.position.set(x, y, z); m.userData = { o, x }; m.renderOrder = 940; group.add(m); }
  return group;
}
// What the square sees first: something soft and enormous between it and the moon.
function shade() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.translate(32, 64); g.scale(1, 2); const k = g.createRadialGradient(0, 0, 2, 0, 0, 31); k.addColorStop(0, 'rgba(0,0,0,1)'); k.addColorStop(.62, 'rgba(0,0,0,.92)'); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(-32, -32, 64, 64);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: '#02060a', transparent: true, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); m.material.userData.noAir = true; m.renderOrder = 5; m.name = 'cinema-shade'; return m;
}
function flowerpot() {
  const g = new THREE.Group(), P = (r, pts, c) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), r), new THREE.MeshStandardMaterial({ color: c, roughness: .9 }));
  const clay = P(14, [[0, 0], [.20, 0], [.27, .42], [.32, .43], [.32, .55], [.26, .55], [.25, .48], [0, .48]], '#a4583a'); g.add(clay); const leaf = new THREE.MeshStandardMaterial({ color: '#4f7a4a', roughness: .9 }), pet = new THREE.MeshStandardMaterial({ color: '#efe6d0', roughness: .8 }), sun = new THREE.MeshStandardMaterial({ color: '#d9a22b', roughness: .8 });
  for (let i = 0; i < 9; i++) { const a = i * 2.4, m = new THREE.Mesh(new THREE.SphereGeometry(.13, 7, 5), leaf); m.scale.set(1, .6, 1.3); m.position.set(Math.cos(a) * .16, .58 + (i % 3) * .07, Math.sin(a) * .16); m.rotation.y = a; g.add(m); }
  for (const [x, y, z] of [[0, 1.02, 0], [.18, .9, .1], [-.17, .86, .06]]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, y - .5, 5), leaf); s.position.set(x * .7, (y + .5) / 2, z * .7); g.add(s); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, p = new THREE.Mesh(new THREE.SphereGeometry(.065, 6, 4), pet); p.scale.set(1, 1, .45); p.position.set(x + Math.cos(a) * .10, y + Math.sin(a) * .10, z + .02); g.add(p); } const c = new THREE.Mesh(new THREE.SphereGeometry(.06, 7, 5), sun); c.position.set(x, y, z + .05); g.add(c); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function createCinema(ctx, hud) {
  const { scene, rig, state: S0 } = ctx, G = () => window.__tiptoe || {}, still = matchMedia('(prefers-reduced-motion: reduce)');
  let mode = null, t = 0, installed = false, landed = false, props = null, aspect = 1.78, seen = false, tEnd = 0;
  const tallness = () => clamp((1.15 - innerWidth / innerHeight) / 0.55), A = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 50 }, B = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 50 }, focus = new THREE.Vector3();

  // ---- pretend state
  // It hangs, thinks about it, and comes down slower and slower.
  const drop = u => 1.3 + lerp(11, 15, tallness()) * Math.pow(1 - u * u * (1.6 - .6 * u), 1.35), lift = () => t < T.hover ? drop(clamp((t - T.down) / (T.hover - T.down))) : 1.3 * (1 - ss(T.hover, T.land, t));
  const poke = () => { const j = t - T.toe; return j < 0 ? 1 : Math.exp(-j * 7) * Math.cos(j * 13); };                 // the big toe hides in the sock, then pops out
  // The film puts the foot down a little back from the houses, then eases to the real spot while only the face is in frame.
  const away = () => 1 - ss(3.85, 4.4, t), off = (f, z = 0) => ({ ...f, x: f.x - 9 * away(), z: f.z - 13 * away() + z });
  const staged = () => mode === 'opening';
  function fakeGiant(s) { const k = ss(T.rise + .05, T.rise + .9, t), up = k < 1, f = s.feet; return Object.assign(Object.create(s), { phase: t < T.land + .15 ? 'play' : 'title', up, held: up, falling: false, active: 1, wobble: 0, noise: 0, cats: [], feet: [{ ...off(f[0]), y: 0, planted: true }, { ...off(f[1], -16 * (1 - k)), y: 24 * (1 - k), planted: !up }] }); }
  function fakeWorld(s) { const u = clamp(t / 3), trams = s.trams.slice(); if (trams.length) trams[0] = { ...trams[0], x: lerp(-44, 66, u), z: -11, yaw: Math.PI / 2, braking: false }; return Object.assign(Object.create(s), { trams, feet: [{ ...off(s.feet[0]), y: lift(), planted: t >= T.land }, { ...s.feet[1], y: 40, planted: false }] }); }
  function install() {
    const v = G().views; if (installed || !v?.giant || !v.world) return; installed = true;
    import('./render/giant-rig.js').then(r => { const B = v.giant.body?.bones; if (B) { v.giant.body.toeA = B[r.BI.toe]; v.giant.body.toeB = B[r.BI.toeTip]; } }).catch(() => {});
    const g = v.giant.update.bind(v.giant), w = v.world.update.bind(v.world), a = v.audio?.update?.bind(v.audio);
    v.giant.update = (dt, s, e, c) => {
      if (mode === 'home') return g(dt, fakeHome(s), e, c);
      if (!staged() || !v.giant.body) { if (v.giant.group) v.giant.group.position.y = 0; return g(dt, s, e, c); }
      const Y = lift(); g(dt, fakeGiant(s), e, c); const pk = poke(); for (const b of v.giant.body.bones) { const m = b.matrixWorld.elements; if (pk && (b === v.giant.body.toeA || b === v.giant.body.toeB)) { for (let i = 0; i < 11; i++) if (i % 4 < 3) m[i] *= 1 - .34 * pk; m[14] -= 6.5 * pk; m[13] -= .5 * pk; } m[13] += Y; } v.giant.headPos.y += Y; v.giant.toePos.y += Y; v.giant.group.position.y = Y;
    };
    let told = [false, false]; const tell = (i, e, s) => { if (!staged()) { told[i] = false; return i && hush && e.some(x => x.type === 'mum') ? e.filter(x => x.type !== 'mum') : e; } if (t < T.land || told[i]) return e; told[i] = true; return [...e, { type: 'land', foot: 0, x: off(s.feet[0]).x, z: off(s.feet[0]).z, yaw: 0, surface: 'square', loud: i ? 0 : .12, silent: true, hits: [], speed: 4 }]; };
    v.world.update = (dt, s, e, c) => w(dt, staged() ? fakeWorld(s) : s, tell(0, e, s), c); if (a) v.audio.update = (dt, s, e, c) => a(dt, s, tell(1, e, s), c);
  }
  function dress(on) {
    if (on && !props) { props = { clouds: cloudBank(), pot: flowerpot(), shade: shade() }; scene.add(props.shade); props.pot.position.set(2.35, .99, 48.9); scene.add(props.clouds, props.pot); }
    if (!on && props) { scene.remove(props.clouds, props.pot, props.shade); props.shade.geometry.dispose(); props.shade.material.map.dispose(); props.shade.material.dispose(); props.clouds.traverse(m => { m.geometry?.dispose(); m.material?.dispose(); }); props = null; }
  }

  // ---- the camera
  function shoot(dt, s, o) {
    if (mode === 'opening') {
      const k = tallness(); t += dt * (t < T.end ? lerp(...PACE, k) : 1); WIDE(Math.min(t, T.end), A); TALL(Math.min(t, T.end), B); o.pos.lerpVectors(A.pos, B.pos, k); o.look.lerpVectors(A.look, B.look, k); o.fov = lerp(A.fov, B.fov, k);
      const n = still.matches ? 0 : 1, w = G().state?.t ?? t, sway = o.pos.y > 40 ? 1 : .07; o.pos.x += Math.sin(w * .31) * 1.3 * sway * n; o.pos.y += Math.sin(w * .43 + 1) * .9 * sway * n; o.look.y += Math.sin(w * .43 + 1) * .5 * sway * n;
      const j = t - T.land; if (j > 0 && j < .8) o.pos.y -= Math.sin(j / .8 * Math.PI) * .10 * Math.exp(-j * 2);
    }
  }
  let meet = 0;
  function shootHome(dt, s, o) {
    const him = G().views?.giant?.body; if (s.phaseT < H.oops && him?.s?.hyaw) meet = clamp(150 * Math.tan((him.s.hyaw.x || 0) + (hush ? 0 : .25 * Math.sin((him.t + H.photo - s.phaseT) * .9))), -60, 60);
    const h = s.phaseT, k = tallness(), put = (p, l, f, at) => { o.pos.set(...p).add(at); o.look.set(...l).add(at); o.fov = f; };
    if (h < H.black) { YARD(h, A); YARD_T(h, B); o.pos.lerpVectors(A.pos, B.pos, k); o.look.lerpVectors(A.look, B.look, k); o.fov = lerp(A.fov, B.fov, k); if (h < H.walk) clearOf(s, o.pos); return; }
    const drift = Math.sin(s.t * .5) * .8;
    if (h < H.oops) { const u = ss(H.click, H.oops + .4, h); put([lerp(-4, 6, k) + drift, 86, lerp(lerp(182, 150, u), lerp(200, 172, u), k)], [lerp(5, 13, k), lerp(77, 74, k), 0], lerp(40, 58, k), AT); }
    else if (h < H.back) { const u = (h - H.oops) / (H.back - H.oops); put([meet + drift * .4, 66, 158 - 12 * u], [0, lerp(68, 63, k), 0], lerp(47, 62, k), DOOR); }      // the lens is where his eyes come to rest: he is looking at her
    else { const u = ss(H.letter - .9, H.letter + 1.6, h), near = 1 - .07 * ss(H.back, H.letter - .7, h); put([lerp(lerp(2, 30, u), 0, k) + drift, 88, lerp(142, 160 + 16 * u, k) * near], [lerp(lerp(4, 37, u), 2, k), lerp(84, lerp(76, 58, u), k), 0], lerp(40, 58, k), AT); }
  }
  // Caught: the ring races away first, then the camera whips in close on the frozen giant and creeps nearer while nothing moves.
  const spot = new THREE.Vector3();
  function shootCaught(dt, s, o) {
    const k = tallness(), on = s.phase === 'caught', w = on ? ss(.62, .84, s.phaseT) : 1, u = on ? clamp((s.phaseT - .84) / 2.3) : 1; if (w <= 0) return; if (on) spot.set((s.feet[0].x + s.feet[1].x) / 2, 0, (s.feet[0].z + s.feet[1].z) / 2);
    A.pos.set(lerp(-26, -10, k) + u * 4, lerp(40, 46, k) + u * 4, lerp(104, 132, k) - u * 12).add(spot); A.look.set(lerp(-4, 0, k), lerp(78, 72, k), 0).add(spot); o.pos.lerp(A.pos, w); o.look.lerp(A.look, w); o.fov = lerp(o.fov, lerp(54, 60, k), w);
  }
  // Nobody films from inside a trouser leg: whatever the path, the lens keeps its distance from both legs and the body.
  function clearOf(s, p) { const mx = (s.feet[0].x + s.feet[1].x) / 2, mz = (s.feet[0].z + s.feet[1].z) / 2; for (const [x, z, r] of [[s.feet[0].x, s.feet[0].z, 30], [s.feet[1].x, s.feet[1].z, 30], [mx, mz, 36]]) { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz); if (d < r) { const q = d > .1 ? r / d : 0; p.x = x + (q ? dx * q : -r); p.z = z + (q ? dz * q : 0); } } }
  function startHome() { mode = 'home'; rig.setOverride(shootHome, .7); layered = false; }
  let room = null, layered = false, keep = null;
  function layers(on) { if (on === layered) return; layered = on; ctx.camera.layers.set(on ? LAYER : 0); const g = G().views?.giant?.group; g?.traverse(m => on ? m.layers.enable(LAYER) : m.layers.disable(LAYER)); if (room) room.group.visible = on;
    const v = G().views?.giant, x = v?.group?.getObjectByName('giant-extras'); x?.children.slice(0, -1).forEach(m => { m.visible = !on; });          // no clouds in the hall
    if (v?.uniforms) { if (on) { keep = [v.uniforms.uRim.value, v.uniforms.uHazeAmt.value]; v.uniforms.uRim.value = .22; } else if (keep) [v.uniforms.uRim.value, v.uniforms.uHazeAmt.value] = keep; }
    const o = G().views?.world?.U; if (o?.wHazeAmt) { if (on) airs = [o.wHazeAmt.value, o.wMistAmt.value]; else if (airs) [o.wHazeAmt.value, o.wMistAmt.value] = airs; } }
  // Indoors: no street lamps, no morning mist, no glow of home on his front. Only Mum's hall light, so his cheeks and his knitting can be seen.
  let airs = null; function indoors() { const o = G().views?.world?.U, g = G().views?.giant?.uniforms; if (o?.wHazeAmt) for (const k of ['wHazeAmt', 'wMistAmt', 'wLampAmt', 'wHome']) o[k].value = 0; if (g) { g.uHazeAmt.value = 0; g.uCity.value.multiplyScalar(.35); } }
  function home(dt, s, events) {
    const h = s.phaseT, W = G().views?.world, post = G().post; room ||= makeRoom();
    if (!set) { set = true; const m = moodFor(s); hush = m === 'asleep'; room.setMood({ mood: m, people: s.woken, minutes: 167 + (s.stats?.seconds || 0) / 60, look: H.back - H.click, away: H.oops - H.click }); }
    if (hush && events) for (const [i, at, line] of [[0, H.click + .6, 'mm… Gary?'], [1, H.back + 1.1, 'zzzzz']]) if (h >= at && !(murmured & 1 << i)) { murmured |= 1 << i; const b = hud.bubbles?.pop(room.headPos.x + 6, room.headPos.y + 14, room.headPos.z + 14, ['en', line]); if (b) b.life = i ? 12 : 1.7; if (!i) try { G().views?.audio?.update?.(0, s, [{ type: 'settle' }], ctx.camera); } catch {} } W?.home?.setDoor?.(ss(H.door, H.door + 1.1, h));
    if (h < H.click) hud.veil(ss(H.dark, H.black - .05, h), 0); else if (!layered || !lit) { lit = true; hud.veil(0, 0); }
    layers(h >= H.black); if (layered) { room.update(dt, h - H.click); indoors(); }
    post?.focusOn?.(h < 1.4 ? focus.set(s.feet[0].x, 4, s.feet[0].z + 8) : h < H.black ? focus.set(0, 60, 1190) : h >= H.oops && h < H.back ? focus.copy(DOOR).setY(80) : focus.copy(room.headPos), h < H.black ? 60 : 70);
  }
  let lit = false, set = false, hush = false, murmured = 0; function makeRoom() { const r = createRoom({ quality: ctx.quality }); r.group.visible = false; scene.add(r.group); return r; }
  // Mum's room is built while the giant stands still in the last hills, and its shaders wait ready behind the door.
  function prepare() { const post = G().post; room = makeRoom(); if (!post?.warm) return; const eye = ctx.camera.clone(), r = room; eye.layers.set(LAYER); r.group.visible = true; post.warm([r.group, G().views?.giant?.group].filter(Boolean), eye, 5).catch(() => {}).then(() => { if (!layered) r.group.visible = false; }); }
  function endHome() { layers(false); lit = set = hush = false; murmured = 0; mode = null; hud.veil(0, .3); G().post?.focusOn?.(null); G().views?.world?.home?.setDoor?.(0); rig.snap(); rig.clearOverride(.01); if (room) { scene.remove(room.group); room.dispose(); room = null; } }
  function fakeHome(s) {                                            // two last tiptoe steps, through the door
    const h = s.phaseT; if (h >= H.black) return Object.assign(Object.create(s), { ...(hush ? { phase: 'title' } : {}), up: false, feet: [{ ...s.feet[0], x: 10, y: 0, z: DOOR.z + 4, yaw: .12, planted: true }, { ...s.feet[1], x: -10, y: 0, z: DOOR.z + 2, yaw: -.12, planted: true }] });
    if (h < H.walk) return s; const go = (f, a, d) => { const u = clamp((h - H.walk - a) / .6); return { ...f, z: f.z + d * ss(0, 1, u), y: Math.sin(u * Math.PI) * 9, planted: u <= 0 || u >= 1 }; }, a = go(s.feet[0], 0, 30), b = go(s.feet[1], .55, 34); return Object.assign(Object.create(s), { up: !a.planted || !b.planted, active: a.planted ? 1 : 0, held: true, feet: [a, b] });
  }

  function begin(from = 0) { mode = 'opening'; t = from; landed = false; rig.setOverride(shoot, 0); dress(from < T.title); hud.showTitle(false); try { G().views?.audio?.setCinema?.('opening'); } catch {} }
  // Skipping the film is a blink: eyes shut first, the heavy frame happens in the dark, and they open once the picture runs smoothly again.
  let blink = false;
  function toTitle(play = false) {
    if (blink) return; if (play && t >= T.end) { G().start?.(); return; }      // no film tonight, so nothing to close our eyes for
    blink = true; hud.veil(1, .09);
    setTimeout(() => { t = T.end; if (play) G().start?.(); let was = performance.now(), calm = 0; const late = was + 1200; requestAnimationFrame(function open() { const now = performance.now(); calm = now - was < 45 ? calm + 1 : 0; was = now; if (calm < 3 && now < late) return requestAnimationFrame(open); blink = false; hud.veil(0, .45); }); }, 100);
  }

  // Straight to the letter, eyes shut on the way. If tonight has no photograph yet, it is taken in the dark.
  function toLetter() {
    if (blink) return; blink = true; hud.veil(1, .09);
    setTimeout(() => { const go = () => { if (S0.phase === 'home') S0.phaseT = Math.max(S0.phaseT, H.letter); blink = false; hud.veil(0, .4); }; if (hud.photoless && S0.phaseT < H.photo) { S0.phaseT = H.photo + .01; setTimeout(go, 120); } else go(); }, 100);
  }

  // Any press while the film runs goes straight to the game.
  const jump = e => {
    if (mode === 'home' && S0.phase === 'home') {                 // a press on the way to the letter opens it. Beside the letter it does nothing.
      if (e.target?.closest?.('button,.tnote') || (e.type === 'keydown' && !/^(Space|Enter|Arrow)/.test(e.code))) return; e.stopPropagation(); e.preventDefault?.(); if (!e.repeat && !hud.note.open && S0.phaseT > H.click + .6 && S0.phaseT < H.letter - .3) toLetter(); return;
    }
    if (e.type === 'keydown' && (e.repeat || !/^(Space|Enter|Escape|Arrow)/.test(e.code))) return; if (e.target?.closest?.('button')) return;
    if (!G().ready) { e.stopPropagation(); e.preventDefault?.(); return; }      // still loading: index.html has written it down
    if (mode !== 'opening' || S0.phase !== 'title' || (t > T.title && !blink)) return; e.stopPropagation(); e.preventDefault?.(); try { G().views?.audio?.unlock?.(); } catch {} toTitle(true);
  };
  addEventListener('pointerdown', jump, true); addEventListener('keydown', jump, true);

  const api = {
    get mode() { return mode; }, get t() { return t; }, T, H, begin, seek(v) { t = v; }, toTitle,
    update(dt, s, events) {
      if (!installed) { install(); if (installed && mode === 'opening') for (let i = 0; i < 24; i++) G().views.giant.update(.05, s, [], ctx.camera); }      // he is on screen from the first picture, so he takes his pose before it
      if (window.__early && G().ready) { window.__early = 0; if (mode === 'opening' && s.phase === 'title') { try { G().views?.audio?.unlock?.(); } catch {} toTitle(true); } }
      const post = G().post;
      if (!room && s.phase === 'play' && s.district >= 3 && !s.up && !s.held) prepare();
      if (mode === 'home' && s.phase !== 'home') endHome();
      if (s.phase === 'caught' && mode !== 'caught' && !still.matches) { mode = 'caught'; rig.setOverride(shootCaught, 0); }
      if (mode === 'caught' && s.phase !== 'caught') { mode = null; rig.clearOverride(.7); }
      if (mode === 'opening' && s.phase !== 'title') { mode = null; seen = true; hud.showTitle(false); dress(false); if (!blink) hud.veil(0, .2); post?.focusOn?.(null); rig.snap(); rig.clearOverride(1.5); const g = G().views?.giant; if (g?.group) { g.group.visible = true; g.group.position.y = 0; } try { G().views?.audio?.setCinema?.(null); } catch {} }
      if (s.phase === 'home') { if (mode !== 'home') startHome(); home(dt, s, events); return; }
      if (s.phase === 'title' && mode !== 'opening') begin(seen || still.matches || S0.night > 1 ? T.end : START);
      if (mode === 'opening') {
        if (t < T.title && !blink) hud.veil(.22 * ss(T.dim, T.dim + 1.2, t) * (1 - ss(T.hover, T.land + .5, t)), 0);
        if (t >= T.title && !hud.titleShown) { hud.showTitle(true); if (!blink) hud.veil(0, .4); try { G().views?.audio?.setCinema?.(null); } catch {} seen = true; }
        if (t > T.end + 1 && props) dress(false);
        if (props) { const f = off(s.feet[0]), u = ss(0, T.land, t), q = props.shade; q.position.set(f.x + lerp(-7, .5, u), .14, f.z + lerp(37, 7, u)); q.scale.set(lerp(13, 19, u), 1, lerp(15, 37, u)); q.material.opacity = lerp(.9, .95, u) * (1 - ss(T.rise, T.rise + .5, t));      // the shadow gets there before he does
          const a = ss(3.2, 3.5, t) * (1 - ss(3.95, 4.7, t)); props.clouds.children.forEach((m, i) => { m.material.opacity = a * m.userData.o; m.position.x = m.userData.x + (t - 3.5) * (i % 2 ? 2.4 : -2); m.quaternion.copy(ctx.camera.quaternion); }); const j = t - T.pot; props.pot.rotation.z = j > 0 && j < 3 ? .42 * Math.exp(-j * 2.1) * Math.sin(j * 8.5) * Math.min(1, j * 5) : 0; props.pot.position.y = .99 + Math.abs(props.pot.rotation.z) * .2; }
        const g = G().views?.giant; if (post?.focusOn && g) { if (t < 3.65) post.focusOn(focus.copy(g.toePos), 0); else post.focusOn(focus.copy(g.headPos), 26); }
      }
    },
    dispose() { removeEventListener('pointerdown', jump, true); removeEventListener('keydown', jump, true); dress(false); if (mode === 'home') endHome(); },
  };
  if (S0.phase === 'title' && !new URLSearchParams(location.search).has('district')) begin(still.matches || S0.night > 1 ? T.end : START)      // whoever sneaks out again has seen the sock: straight to the face and tonight's note;
  return api;
}
