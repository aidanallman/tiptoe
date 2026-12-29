// Every shot of the film. at: which night and district. before: what happens off camera. play: the hand on the mouse. cam: only for beauty shots,
// the game's own camera films the rest. Times are seconds of the night, x and z are the town's own coordinates.
const film = (from) => function* (R) { const c = R.T.views.hud.cinema; for (let i = 0; i < 1200 && c.t < from; i++) yield; };      // the opening film, up to a moment
const toward = (R, name) => R.T.views.giant[name];
export const SHOTS = {
  sock: { secs: 5.2, before: film(3.5) },
  demo: { at: { district: 0 }, secs: 5, before: function* (R) { yield* R.wait(1.2); }, play: function* (R) { yield* R.wait(.3); yield* R.step(-12, 54, { hold: 2, soft: .16, swing: 1 }); } },
  cat: { at: { district: 0 }, secs: 6, before: function* (R) { yield* R.walk(3); yield* R.wait(.6); }, play: function* (R) { yield* R.hold(1.8, 14, 160, .6); yield* R.drop(0); } },
  tram: { at: { district: 2 }, secs: 6, before: function* (R) { yield* R.wait(.6); }, play: function* (R) { yield* R.hold(1.4, -22, 580, .6); yield* R.until(s => s.trams.some(t => t.x > -75 && t.x < -58 && t.z > 560 && t.z < 590), 6); yield* R.drop(0); } },
  boing: { at: { district: 0 }, secs: 4.5, before: function* (R) { yield* R.wait(.6); }, play: function* (R) { yield* R.hold(1.1, -40, 44, .5); yield* R.drop(0); } },
  wobble: { at: { district: 1 }, secs: 5, before: function* (R) { yield* R.wait(.5); yield* R.hold(5); }, play: function* (R) { yield* R.hold(9); } },
  caught: { at: { district: 2 }, secs: 6, before: function* (R) { yield* R.wait(.4); }, play: function* (R) { for (let i = 0; i < 6 && R.S.phase === 'play'; i++) { const r = R.S.reach; yield* R.step(r.x + (R.S.active ? -14 : 14), r.z - 4, { hold: .8, soft: 0, swing: .4 }); } } },
  snow: { at: { district: 0, night: 2 }, secs: 5, before: function* (R) { yield* R.walk(2); }, play: function* (R) { yield* R.walk(3); } },
  storm: { at: { district: 0, night: 3 }, secs: 6, before: function* (R) { yield* R.walk(1); }, play: function* (R) { yield* R.walk(4); } },
  home: { at: { district: 4 }, secs: 16, before: function* (R) { yield* R.walk(3); }, play: function* (R) { yield* R.walk(4); } },
};
export const LISTS = { trailer: ['sock', 'demo', 'cat', 'tram', 'boing', 'wobble', 'caught', 'snow', 'storm', 'home'] };
