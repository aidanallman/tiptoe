// Runs inside the game's own page. Presses the real canvas with real pointer events, steps the clock by hand, moves the camera when a shot asks for it.
// A shot is a generator: every `yield` is one sixtieth of a second of the night.
(() => {
  const T = window.__tiptoe, S = T.state, el = T.renderer.domElement, V = T.THREE.Vector3, v = new V(), DT = 1 / 60, clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, smooth = u => { u = clamp(u); return u * u * (3 - 2 * u); };
  const R = window.__film = { T, S, map: T.map, sim: T.sim, clamp, smooth, lerp: (a, b, u) => a + (b - a) * u, V, t: 0, n: 0, log: [], cam: null, focus: null };
  // ---- the lens: the game's camera moves first, then the shot may take over, before anything is dressed for it
  const own = T.rig.update.bind(T.rig), o = { pos: new V(), look: new V(), fov: 50, roll: 0 };
  T.rig.update = (dt, s, e) => {
    own(dt, s, e); for (const n of R.shot?.hide || []) { const m = T.scene.getObjectByName(n); if (m) m.visible = false; } if (!R.cam) return; const c = T.camera; o.pos.copy(c.position); c.getWorldDirection(o.look).multiplyScalar(100).add(c.position); o.fov = c.fov; o.roll = 0;
    R.cam(o, R.t, S, R); c.position.copy(o.pos); c.lookAt(o.look); if (o.roll) c.rotateZ(o.roll); c.fov = o.fov; c.updateProjectionMatrix(); c.updateMatrixWorld();
  };
  R.release = () => { R.cam = null; R.focus = null; T.post?.focusOn?.(null); };
  T.onFrame = (dt, s, ev) => { const H = T.views?.hud?.cinema?.H; for (const e of ev) if (e.type === 'mum' && H) R.log.push({ t: +(R.t + H.oops - H.click).toFixed(3), type: 'oops' }, { t: +(R.t + H.back - H.click).toFixed(3), type: 'back' }); for (const e of ev) R.log.push({ t: +R.t.toFixed(3), type: e.type, loud: e.loud, silent: e.silent, unheard: e.unheard, people: e.people, surface: e.surface, x: e.x, z: e.z }); };
  // ---- the hand: a mouse on the canvas. A press means the place it points at, so before a lift it rests where the foot would go by itself.
  let x = innerWidth / 2, y = innerHeight * .7, down = false; const fire = type => el.dispatchEvent(new PointerEvent(type, { pointerId: 1, pointerType: 'mouse', button: type === 'pointermove' ? -1 : 0, buttons: down ? 1 : 0, clientX: x, clientY: y, bubbles: true, cancelable: true, isPrimary: true }));
  R.press = () => { if (!down) { if (!S.up && S.phase === 'play') { const d = T.sim.defaultSpot(), p = R.at(d.x, d.z); if (p[2] < 1) { x = p[0]; y = p[1]; } } down = true; fire('pointerdown'); } }; R.let = () => { if (down) { down = false; fire('pointerup'); } }; R.move = (a, b) => { x = a; y = b; fire('pointermove'); };
  R.at = (wx, wz, wy = 0) => { v.set(wx, wy, wz).project(T.rig.aimCamera?.(S) || T.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, v.z]; };
  // Point at a place on the ground, on the picture the player would have: the game reads the hand from there too, whatever lens is filming.
  R.point = (wx, wz) => { const p = R.at(wx, wz); if (p[2] < 1 && Math.abs(p[0]) < 1e4 && Math.abs(p[1]) < 1e4) R.move(p[0], p[1]); else if (S.up && down) T.sim.aimTo(wx, wz); };
  R.wait = function* (s) { for (let i = Math.round(s * 60); i > 0; i--) yield; };
  R.until = function* (f, max = 12) { for (let i = 0; i < max * 60 && !f(S); i++) yield; };
  /** Hold for `secs`, sliding the aim to x,z over `swing` of them. */
  R.hold = function* (secs, x, z, swing = .7) { R.press(); let a = null; for (let i = 0; i < secs * 60; i++) { if (x !== undefined && S.up) { a ||= { x: S.drop.x, z: S.drop.z, i }; const u = smooth((i - a.i) / 60 / swing); R.point(R.lerp(a.x, x, u), R.lerp(a.z, z, u)); } yield; } };
  /** Let go. soft: catch it with small taps so it lands without a sound. */
  R.drop = function* (soft = 0, x, z) { R.let(); for (let i = 0; i < 600 && S.up; i++) { if (soft && S.falling && S.landIn < soft) { R.press(); if (x !== undefined) R.point(x, z); } else R.let(); yield; } R.let(); };
  /** The roof nearest the middle of what the foot can reach. */
  R.roof = (dx = 0, dz = 0) => { const r = S.reach, d = b => Math.hypot((b.x - r.x - dx) / r.rx, (b.z - r.z - dz) / r.rz); return T.map.buildings.reduce((a, b) => d(b) < d(a) ? b : a); };
  /** The place in reach where the sock comes down on the most houses with somebody in bed. */
  R.crush = () => { const r = S.reach, B = T.map.buildings; let best = R.roof(), top = -1; for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) { const x = r.x + i / 12 * r.rx, z = r.z + j / 12 * r.rz, q = T.sim.nearest(x, z); if (Math.hypot(q.x - x, q.z - z) > .1) continue; const n = T.sim.hitsAt(x, z).filter(h => h.type === 'building').reduce((a, h) => a + .1 + Math.min(4, B[h.id].people || 0), 0); if (n > top) { top = n; best = { x, z }; } } return best; };
  R.step = function* (x, z, { hold = 1.1, soft = .13, swing = .7 } = {}) { yield* R.until(s => !s.up); yield* R.hold(hold, x, z, swing); yield* R.drop(soft, x, z); };
  /** Walk the route the town was built around. */
  R.walk = function* (n, opt) { while (n-- > 0 && S.phase === 'play') { const st = S.feet[1 - S.active], q = T.map.route.find(q => q.z > st.z + 12 && q.foot === S.active); if (S.sneeze > 0) { R.press(); yield* R.until(s => s.sneeze <= 0); R.let(); } if (!q) return; yield* R.step(q.x, q.z, opt); yield* R.wait(.12); } };
  R.go = d => { R.let(); T.teleport(d); }; R.skip = g => { for (const _ of g) frame(false); };
  function frame(draw) { const C = T.views?.hud?.cinema, was = C?.t; frame_(draw); if (C?.mode === 'opening' && C.T && R.t >= 0) for (const k of ['land', 'toe', 'rise', 'face']) if (was < C.T[k] && C.t >= C.T[k]) R.log.push({ t: +R.t.toFixed(3), type: 'film ' + k }); }
  function frame_(draw) { if (R.focus) { const f = R.focus(S, R.t); f && T.post?.focusOn?.(f.p || f, f.r ?? 40); } T.step(DT, draw); }
  // ---- filming
  const out = document.createElement('canvas'), g = out.getContext('2d', { alpha: false }); let run = null, anims = new Map();
  R.size = (w, h, ss) => { out.width = w; out.height = h; const p = w * ss / innerWidth; T.renderer.setPixelRatio(p); T.renderer.setSize(innerWidth, innerHeight, false); T.post?.setSize?.(innerWidth, innerHeight, p); };
  R.begin = shot => { R.release(); R.let(); R.shot = shot; R.t = -99; if (shot.before) R.skip(shot.before(R)); R.cam = shot.cam || null; R.focus = shot.focus || null; R.t = 0; R.n = 0; R.log.length = 0; anims.clear(); run = shot.play ? shot.play(R) : null; if (R.cam || R.focus) { T.draw?.(); } };
  /** One frame of film = `ticks` sixtieths. */
  R.next = (ticks, grab, q = .95) => {
    for (let i = 0; i < ticks; i++) { if (run && run.next().done) run = null; frame(i === ticks - 1); R.t += DT; } R.n++;
    if (!grab) return null;
    if (grab === 'page') { for (const a of document.getAnimations()) { const k = (anims.get(a) ?? -ticks) + ticks; anims.set(a, k); try { a.pause(); const e = a.effect.getComputedTiming().endTime; if (k / 60 * 1000 >= e) a.finish(); else a.currentTime = k / 60 * 1000; } catch {} } return null; }
    g.imageSmoothingQuality = 'high'; g.drawImage(el, 0, 0, out.width, out.height); return out.toDataURL('image/jpeg', q).slice(23);
  };
})();
