// The edit. One line per cut: which shot, from where (seconds, or an event of the night and an offset, so it survives a change in the game), how long.
// The words sit on top in the game's own lettering. at: seconds after the cut. where: top | low | left. Safe area: x 60 to 960, y 220 to 1540.
export const CUT = [
  { shot: 'sock', from: 0, secs: 4.4, words: [{ kind: 'patch', text: 'You are very big.', at: .25, secs: 1.6, where: 'low' }, { kind: 'curfew', at: 2.85, secs: 1.55 }] },
  { shot: 'city', from: .2, secs: 2.1, words: [{ kind: 'patch', text: 'Get home.\nWake nobody.', at: .15, secs: 1.95, where: 'top' }] },
  { shot: 'demo', from: .1, secs: 4.4, words: [{ kind: 'hand', mode: 'press', text: 'hold', at: .1, secs: .95 }, { kind: 'hand', mode: 'drag', text: 'aim', at: 1.05, secs: .85 }, { kind: 'hand', mode: 'lift', text: 'let go', at: 1.9, secs: 1.2 }, { kind: 'patch', text: 'Shhh.', at: ['land', .1], secs: .85, where: 'left' }] },
  { shot: 'cat', from: .25, secs: 2.1, words: [{ kind: 'patch', text: 'Mind the cat.', at: .15, secs: 1.8, where: 'low' }] },
  { shot: 'tram', from: ['land', -1.0], secs: 2.0, words: [{ kind: 'patch', text: 'Mind the tram.', at: .1, secs: 1.6, where: 'low' }] },
  { shot: 'stomp', from: ['land', -.6], secs: 1.35, words: [] },
  { shot: 'boing', from: .12, secs: 1.25, words: [{ kind: 'patch', text: 'Oops.', at: .35, secs: .9, where: 'top' }] },
  { shot: 'wobble', from: 1.75, secs: 1.6, words: [{ kind: 'patch', text: 'Steady…', at: .1, secs: 1.4, where: 'low' }] },
  { shot: 'wave', from: ['caught', -.45], secs: 2.3, words: [] },
  { shot: 'caught', from: ['caught', 1.1], secs: 1.9, words: [{ kind: 'patch', text: 'Just a statue.', at: .3, secs: 1.5, where: 'low' }] },
  { shot: 'snow', from: 1.3, secs: 1.15, words: [{ kind: 'patch', text: 'Snow.', at: .1, secs: 1.05, where: 'low' }] },
  { shot: 'storm', from: ['flash', -.45], secs: 1.35, words: [{ kind: 'patch', text: 'Storm.', at: .1, secs: 1.25, where: 'low' }] },
  { shot: 'home', from: ['mum', -3.55], secs: 2.5, words: [{ kind: 'patch', text: 'Home. Nobody heard.', at: .5, secs: 1.75, where: 'top' }] },
  { shot: 'home', from: ['mum', -.85], secs: 2.75, id: 'mum', words: [{ kind: 'mum', text: 'I said ten.', at: 1.35, secs: 1.4 }] },
  { shot: 'home', from: ['mum', 2.1], secs: .95, id: 'oops', words: [] },
  { shot: 'face', from: 1, secs: 3.6, id: 'end', words: [{ kind: 'end', at: 0, secs: 3.6 }] },
];
export const at = (log, v) => { if (typeof v === 'number') return v; const e = log.find(e => e.type === v[0]); if (!e) throw new Error('nothing called ' + v[0] + ' happened in this shot'); return Math.max(0, e.t + v[1]); };
/** Places every cut on the timeline, in whole frames. logs: { shot: events }. */
export function timeline(logs, fps = 30) { let f = 0; return CUT.map((c, i) => { const from = Math.round(at(logs[c.shot] || [], c.from) * fps), n = Math.round(c.secs * fps), r = { ...c, i, id: c.id || c.shot, f0: f, n, from, t: f / fps, words: c.words.map(w => ({ ...w, at: Array.isArray(w.at) ? at(logs[c.shot], w.at) - from / fps : w.at })) }; f += n; return r; }); }
