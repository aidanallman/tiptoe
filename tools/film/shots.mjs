// Every shot of the film. at: which night and district. before: what happens off camera. play: the hand on the mouse. cam: a lens of our own,
// otherwise the game's camera films it. Times are seconds, x and z are the town's own coordinates. Nothing here touches the rules of the game.
const film = from => function* (R) { const c = R.T.views.hud.cinema; for (let i = 0; i < 1200 && c.t < from; i++) yield; };      // the opening film, up to a moment
const mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
/** A lens on a slow rail: from one place to another over `secs`. [px,py,pz, lx,ly,lz, fov] */
const rail = (a, b = a, secs = 1, ease = true) => (o, t, s, R) => { let u = R.clamp(t / secs); if (ease) u = R.smooth(u); const k = mix(a, b, u); o.pos.set(k[0], k[1], k[2]); o.look.set(k[3], k[4], k[5]); o.fov = k[6]; };
/** The game's own camera, tipped down a little so the landing spot stays clear of the buttons a phone app puts over the picture. */
const tipped = (deg = 5, wide = 0) => (o, t, s, R) => { const d = o.look.clone().sub(o.pos), f = Math.hypot(d.x, d.z), a = Math.atan2(d.y, f) - deg * Math.PI / 180; o.look.set(o.pos.x + d.x, o.pos.y + Math.tan(a) * f, o.pos.z + d.z); o.fov += wide; };
const spot = (x, y, z, r = 20) => () => ({ p: { x, y, z }, r });
/** Noisy steps on the nearest roofs until the town has had enough. */
const stomp = function* (R, until, o = { hold: .7, swing: .35 }) { for (let i = 0; i < 40 && R.S.phase === 'play' && !until(R.S); i++) { yield* R.until(s => !s.up); R.press(); yield; const b = R.roof(); yield* R.hold(o.hold, b.x, b.z, o.swing); yield* R.drop(0); yield* R.wait(.1); } };
const legs = (R, k = .05) => { const s = R.S, z = (s.feet[0].z + s.feet[1].z) / 2; return R.mid = R.mid === undefined || Math.abs(R.mid - z) > 90 ? z : R.mid + (z - R.mid) * k; };

export const SHOTS = {
  sock: { secs: 5.2, before: film(3.95) },
  city: { at: { district: 0 }, secs: 3.2, before: function* (R) { yield* R.wait(.5); }, play: function* (R) { yield* R.walk(3, { hold: .5 }); }, cam: rail([-56, 176, -150, 6, 74, 60, 58], [-50, 168, -132, 6, 74, 80, 58], 3.2) },
  demo: { at: { district: 0 }, secs: 5, before: function* (R) { yield* R.walk(1); yield* R.wait(1.2); }, play: function* (R) { yield* R.wait(.25); R.press(); yield; const b = R.roof(16, 6); yield* R.hold(.8, b.x, b.z, .3); yield* R.hold(.9, 14, 88, .6); yield* R.drop(.1, 14, 88); }, cam: tipped(6, 3) },
  cat: { at: { district: 0 }, secs: 4.4, before: function* (R) { yield* R.walk(3); yield* R.wait(.6); yield* R.hold(.7, 16, 141, .05); }, play: function* (R) { yield* R.hold(1.9, 20, 163, .3); yield* R.drop(0); }, cam: rail([27, 3.4, 186, 13, 8, 158, 50], [26, 3.2, 183, 12, 7, 158, 48], 4), focus: spot(14, 2, 160, 14) },
  tram: { at: { district: 2 }, secs: 5, before: function* (R) { yield* R.walk(3); yield* R.hold(1.4, 29, 676, .6); yield* R.until(s => s.trams.some(t => t.z > 676 && t.x > 70 && t.x < 73), 5); }, play: function* (R) { yield* R.drop(0); }, cam: (o, t, s, R) => { const a = R.car ||= s.trams.filter(t => t.z > 676 && t.x > 56).sort((a, b) => a.x - b.x)[0].id, c = s.trams.find(t => t.id === a); R.cx = R.cx === undefined ? c.x : R.cx + (c.x - R.cx) * .12; o.pos.set(R.cx + 17, 8, c.z + -1); o.look.set(R.cx + -16, 9, c.z + -3); o.fov = 60; }, focus: s => ({ p: { x: 44, y: 3, z: 679 }, r: 24 }) },
  stomp: { at: { district: 0 }, secs: 3.4, before: function* (R) { yield* R.wait(.6); yield* R.hold(1.1, -38, 44, .5); }, play: function* (R) { yield* R.drop(0); }, cam: rail([6, 17, 98, -24, 8, 46, 54], [4, 16, 94, -24, 8, 46, 52], 3), focus: spot(-28, 4, 48, 26) },
  boing: { at: { district: 0 }, secs: 3, before: function* (R) { yield* R.wait(.6); yield* R.hold(1.1, -38, 44, .5); yield* R.drop(0); yield* R.step(16, 86); yield* R.wait(.3); }, play: function* (R) { yield* R.wait(.2); yield* R.hold(3); }, cam: rail([-46, 13, 90, -28, 5, 46, 50], [-45, 11, 82, -28, 4, 46, 48], 3), focus: spot(-28, 4, 46, 26) },
  wobble: { at: { district: 0 }, secs: 5, before: function* (R) { yield* R.walk(1); yield* R.wait(.3); yield* R.hold(6.4); }, play: function* (R) { yield* R.hold(9); }, cam: rail([34, 5, 150, -4, 52, 70, 62], [30, 5, 152, -2, 54, 74, 60], 4) },
  caught: { at: { district: 2 }, secs: 5.4, before: function* (R) { yield* stomp(R, s => s.noise > 25); yield* R.wait(.2); }, play: function* (R) { yield* stomp(R, () => false); } },
  wave: { at: { district: 2 }, secs: 5.4, before: function* (R) { yield* stomp(R, s => s.noise > 25); yield* R.wait(.2); }, play: function* (R) { yield* stomp(R, () => false); }, cam: (o, t, s, R) => { const z = legs(R, .01); o.pos.set(-44, 196, z + 226 - t * 4); o.look.set(4, 30, z - 40); o.fov = 58; }, focus: spot(0, 30, 560, 220) },
  snow: { at: { district: 0, night: 2 }, secs: 5, before: function* (R) { yield* R.walk(4); }, play: function* (R) { yield* R.walk(3, { hold: .8 }); }, cam: tipped(5) },
  storm: { at: { district: 0, night: 3 }, secs: 4.5, before: function* (R) { yield* R.walk(1); yield* R.wait(4.4); }, play: function* (R) { yield* R.hold(1.1); yield* R.drop(0); }, cam: (o, t, s, R) => { const k = R.mid ||= (s.feet[0].z + s.feet[1].z) / 2; o.pos.set(30 - t, 7, k + 118); o.look.set(0, 62, k); o.fov = 60; } },
  face: { secs: 5.4, before: film(11) },
  home: { at: { district: 3 }, secs: 15, before: function* (R) { for (let i = 0; i < 7 && R.S.woken < 180; i++) { yield* R.until(s => s.phase === 'play', 6); yield* stomp(R, s => false); } yield* R.until(s => s.phase === 'play', 6); R.go(4); yield* R.walk(3); }, play: function* (R) { yield* R.walk(4); } },
};
export const LISTS = { trailer: ['sock', 'demo', 'cat', 'tram', 'boing', 'wobble', 'caught', 'snow', 'storm', 'home'] };

// ---- photographs. The same nights, stopped at one moment: `still` is seconds, or an event and an offset. Wide ones are 1920 by 1080, tall ones the shape of a phone.
const WIDE = { size: [1920, 1080], view: [1280, 720] }, TALL = { size: [1170, 2532], view: [390, 844] }, still = (shot, when, o = WIDE, more = {}) => ({ ...SHOTS[shot], ...o, still: when, ...more });
export const STILLS = {
  '01-the-sock': still('sock', 1.45), '02-the-face': still('face', 1), '03-one-leg': still('wobble', 2.6, WIDE, { cam: rail([52, 6, 158, -2, 56, 72, 50]) }), '04-the-cat': still('cat', .55, WIDE, { cam: rail([24, 3.2, 180, 13, 7.5, 158, 46]) }), '05-the-tram': still('tram', ['land', .1]),
  '06-the-whole-city': still('wave', ['caught', 1.5]), '07-just-a-statue': still('caught', ['caught', 2.4]), '08-snow-night': still('snow', 2.0, WIDE, { cam: null }), '09-storm-night': still('storm', ['flash', .05], WIDE, { cam: rail([44, 7, 164, 0, 58, 40, 50]) }), '10-nearly-home': still('home', ['mum', -2.1]), '11-mum': still('home', ['mum', 1.6]),
  '12-playing': still('demo', 1.5, WIDE, { hud: true, cam: null }), '13-phone-sock': still('sock', 1.45, TALL), '14-phone-playing': still('demo', 1.5, TALL, { hud: true, cam: null }), '15-phone-statue': still('caught', ['caught', 2.4], TALL), '16-phone-home': still('home', ['mum', -2.1], TALL),
};
