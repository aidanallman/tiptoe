// The desk: context, unlock, buses, ducking, reverb, limiter and a small sampler. Silent and harmless until unlocked.
import { SOUNDS, MARK, VERSION } from './bank.js';
import { get } from '../fetch.js';

const SR = 44100, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const W = typeof window !== 'undefined' ? window : {};
const AC = W.AudioContext || W.webkitAudioContext, OAC = W.OfflineAudioContext || W.webkitOfflineAudioContext;

export function createEngine({ ctx: given = null, base = null, small = false } = {}) {
  let ctx = null, muted = false, quietCity = 1, live = new Set(), raw = { a: null, b: null };
  const buf = {}, insts = {}, bus = {}, loops = new Set();
  for (const k in SOUNDS) { const [n, m] = k.split('@'); if (m) (insts[n] ||= []).push(+m); }

  // ---- files. Fetched early, decoded without touching the speakers, cut into separate sounds.
  const places = base ? [base] : [new URL('../../assets/audio/', import.meta.url).href, 'assets/audio/'];
  async function grab(f) { for (const p of places) { try { return await get(p + 'tiptoe-' + f + '.mp3?v=' + VERSION); } catch { /* try the next place */ } } throw new Error('no sound file ' + f); }
  const decode = ab => new Promise((ok, no) => { const c = new OAC(1, 1, SR), p = c.decodeAudioData(ab, ok, no); p?.catch?.(no); });
  async function load(f) {
    const big = await decode(await grab(f)), d = big.getChannelData(0), sr = big.sampleRate; let at = 0, top = 0;
    for (let i = 0; i < sr * 0.18; i++) { const v = Math.abs(d[i]); if (v > top) { top = v; at = i; } }     // the mark tells us how much padding this browser kept
    const off = at - Math.round(MARK * sr);
    for (const k in SOUNDS) { const [file, s, len] = SOUNDS[k]; if (file !== f) continue; const n = Math.round(len * sr), b = new AudioBuffer({ length: n, numberOfChannels: 1, sampleRate: sr }), i = Math.round(s * sr) + off; b.copyToChannel(d.subarray(i, i + n), 0); buf[k] = b; }
  }
  // Sound is a bonus: the night starts without it, and a lost file is asked for again, quietly, for as long as the page is open.
  async function keep(f, pause = 8000) { try { await load(f); } catch (e) { if (pause === 8000) console.warn('[tiptoe] no sound yet, will keep trying: ' + e.message); setTimeout(() => keep(f, Math.min(60000, pause * 2)), pause); } }
  const ready = AC && OAC ? keep('a').then(() => keep('b')) : Promise.resolve();

  // ---- the graph
  function gain(v, to) { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }
  function makeNoise(sec) { const n = Math.floor(sec * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let a = 0, e = 0, g = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; a = 0.997 * a + 0.03 * w; e = 0.963 * e + 0.09 * w; g = 0.57 * g + 0.35 * w; d[i] = (a * 2.2 + e + g + w * 0.08) * 0.32; } const x = 2048; for (let i = 0; i < x; i++) { const k = i / x; d[i] = d[i] * k + d[n - x + i] * (1 - k); } } b.loopTo = (n - 2048) / ctx.sampleRate; return b; }
  function makeStreet() {                                       // night street reverb: soft slaps from house fronts, then a dark tail
    const sr = ctx.sampleRate, n = Math.floor(sr * (small ? 1.4 : 2.3)), b = ctx.createBuffer(2, n, sr), pre = Math.floor(sr * 0.018);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let l1 = 0, l2 = 0, hp = 0;
      for (let i = pre; i < n; i++) { const t = (i - pre) / sr, w = Math.random() * 2 - 1, k = 0.10 + 0.42 * Math.exp(-t * 3.2); l1 += k * (w - l1); l2 += k * (l1 - l2); hp += 0.02 * (l2 - hp); d[i] = (l2 - hp) * Math.exp(-t * 3.1) * Math.min(1, t / 0.05) / Math.sqrt(k); }
      for (let i = 0; i < 9; i++) { const at = pre + Math.floor((0.012 + Math.random() * 0.1) * sr), g = (Math.random() < 0.5 ? -1 : 1) * 0.5 * Math.exp(-at / sr * 14); for (let j = 0; j < 40; j++) d[at + j] += g * Math.sin(Math.PI * j / 40) * 0.5; }
    }
    return b;
  }
  function build() {
    const out = gain(muted ? 0 : 1, ctx.destination), clip = ctx.createWaveShaper(), post = gain(0.5), lim = ctx.createDynamicsCompressor(), hp = ctx.createBiquadFilter(), N = 4097, curve = new Float32Array(N);
    for (let i = 0; i < N; i++) { const x = (i / (N - 1) * 2 - 1) * 2, a = Math.abs(x); curve[i] = Math.sign(x) * (a < 0.66 ? a : 0.66 + 0.26 * Math.tanh((a - 0.66) / 0.26)); }
    clip.curve = curve; hp.type = 'highpass'; hp.frequency.value = 32; hp.Q.value = 0.6;
    lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.16;
    const makeup = Math.pow(1 / Math.pow(10, (-4 + 4 / 20) / 20), 0.6);     // browsers add this much on their own
    post.gain.value = 0.5 / makeup;                                          // 0.5 because the soft clipper reads twice the range
    hp.connect(lim); lim.connect(post); post.connect(clip); clip.connect(out);
    bus.out = out; bus.trim = gain(1.35, hp);
    bus.air = ctx.createBiquadFilter(); bus.air.type = 'lowpass'; bus.air.Q.value = 0.3; bus.air.frequency.value = 20000; bus.air.connect(bus.trim);     // the weather sits here: snow closes it
    bus.rev = ctx.createConvolver(); bus.rev.buffer = makeStreet(); bus.revOut = gain(0.9, bus.trim); bus.rev.connect(bus.revOut);
    for (const [n, v] of [['music', 0.8], ['sfx', 0.85], ['voice', 0.9], ['amb', 1]]) { const duck = gain(1, n === 'sfx' || n === 'amb' ? bus.air : bus.trim), g = gain(v, duck), send = gain(1, bus.rev); bus[n] = { in: g, duck: duck.gain, send, level: v }; }
    bus.noise = makeNoise(4.7);
  }

  // ---- unlock, sleep, wake
  const poke = () => { if (!given && ctx && ctx.state !== 'running' && !(W.document && document.hidden)) ctx.resume().catch(() => {}); };
  function unlock() {
    if (!ctx) {
      if (given) ctx = given; else { if (!AC) return Promise.resolve(); try { ctx = new AC({ latencyHint: 'interactive' }); } catch { return Promise.resolve(); } }
      build(); const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 64, ctx.sampleRate); s.connect(bus.out); s.start();
    }
    poke(); return ready;
  }
  const onGesture = () => unlock(), onHide = () => { if (!ctx || given) return; if (document.hidden) ctx.suspend().catch(() => {}); else poke(); };
  const GEST = ['pointerup', 'touchend', 'click', 'keydown'];
  if (!given && W.document) { for (const g of GEST) W.addEventListener(g, onGesture, { passive: true, capture: true }); document.addEventListener('visibilitychange', onHide); W.addEventListener('pageshow', poke); W.addEventListener('focus', poke); }

  // ---- playing things
  const now = () => (ctx ? ctx.currentTime : 0);
  function wire(src, o, level) {
    const b = bus[o.bus || 'sfx'], g = ctx.createGain(), t = o.t; g.gain.value = 0; let head = src; const extra = [];
    if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; f.Q.value = 0.4; head.connect(f); head = f; extra.push(f); }
    head.connect(g); let tail = g; if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -0.9, 0.9); g.connect(p); tail = p; extra.push(p); }
    tail.connect(b.in); let s = null; if (o.send) { s = gain(o.send, b.send); tail.connect(s); extra.push(s); }
    if (o.attack) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + o.attack); } else g.gain.setValueAtTime(level, t);
    return { g, all: [src, g, ...extra], pan: extra.find(e => e.pan) };
  }
  function play(name, o = {}) {
    const b = buf[name]; if (!ctx || !b || (!given && ctx.state !== 'running') || live.size > (o.bus === 'music' || o.bus === 'amb' ? (small ? 64 : 110) : 150)) return null;      // a crowded phone loses a whisper, never a landing
    const src = ctx.createBufferSource(); src.buffer = b; o = { ...o, t: Math.max(now(), o.t || 0) }; const rate = o.rate || 1, w = wire(src, o, SOUNDS[name][3] * (o.gain ?? 1));
    src.playbackRate.setValueAtTime(rate, o.t); if (o.bend) for (const [dt, semi] of o.bend) src.playbackRate.exponentialRampToValueAtTime(rate * 2 ** (semi / 12), o.t + dt);
    src.start(o.t, o.offset || 0);
    const v = { name, t: o.t, tag: o.tag, stop(fade = 0.05) { const n = now(); if (n < v.t) { try { src.stop(n); } catch { /* already done */ } g0(); return; } w.g.gain.cancelScheduledValues(n); w.g.gain.setTargetAtTime(0, n, fade / 3); try { src.stop(n + fade * 2); } catch { /* already done */ } } };
    const g0 = () => { live.delete(v); for (const x of w.all) x.disconnect(); };
    if (o.dur) { w.g.gain.setTargetAtTime(0, o.t + o.dur, (o.release || 0.09) / 2); src.stop(o.t + o.dur + (o.release || 0.09) * 4); }
    src.onended = g0; live.add(v); return v;
  }
  function note(inst, midi, o = {}) {
    let best = insts[inst][0]; for (const m of insts[inst]) if (Math.abs(m - midi) < Math.abs(best - midi)) best = m;
    return play(inst + '@' + best, { bus: 'music', send: 0.22, ...o, rate: 2 ** ((midi - best) / 12) * (o.rate || 1) });
  }
  // A sound that keeps going. Quiet ones cost nothing: they stop themselves and start again when needed.
  function loop(name, o = {}) {
    let src = null, w = null, want = 0, idle = 0, rate = o.rate || 1;
    const L = {
      set(level, tau = 0.12) {
        const lv = level < 0.002 ? 0 : level; if (lv && !src) { start(); } if (!src) return; if (Math.abs(lv - want) > 0.004 || (!lv && want)) { want = lv; w.g.gain.setTargetAtTime(lv * (name ? SOUNDS[name][3] : 1), now(), tau); }
        if (!lv) { if (!idle) idle = now() + tau * 6; else if (now() > idle) L.kill(); } else idle = 0;
      },
      rate(r, tau = 0.08) { rate = r; src?.playbackRate.setTargetAtTime(r, now(), tau); },
      freq(f, tau = 0.05) { L.f0 = f; w?.f?.frequency.setTargetAtTime(f, now(), tau); },
      pan(p) { w?.pan?.pan.setTargetAtTime(clamp(p, -0.9, 0.9), now(), 0.1); },
      kill() { if (src) { try { src.stop(); } catch { /* fine */ } for (const x of w.all) x.disconnect(); w.f?.disconnect(); src = w = null; want = 0; idle = 0; } },
      get on() { return !!src; },
    };
    function start() {
      const b = name ? buf[name] : bus.noise; if (!ctx || !b) return; src = ctx.createBufferSource(); src.buffer = b; src.loop = true; if (!name) src.loopEnd = b.loopTo; src.playbackRate.value = rate;
      let head = src, f = null; if (o.band) { f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = L.f0 || o.band[0]; f.Q.value = o.band[1]; src.connect(f); head = f; }
      w = wire(head, { bus: 'amb', pan: 0.0001, ...o, t: now() }, 0); w.f = f; w.all.push(src); src.start(now(), Math.random() * b.duration * 0.9);
    }
    loops.add(L); return L;
  }
  function duck(name, to, hold, back = 0.5) { if (!ctx) return; const p = bus[name].duck, n = now(); p.cancelScheduledValues(n); p.setTargetAtTime(to, n, 0.02); p.setTargetAtTime(1, n + hold, back); }
  function level(name, v, tau = 0.4) { if (!ctx || bus[name].level === v) return; bus[name].level = v; bus[name].in.gain.setTargetAtTime(v, now(), tau); bus[name].send.gain.setTargetAtTime(v, now(), tau); }
  function weather(hz, echo) { if (!ctx) return; bus.air.frequency.setTargetAtTime(hz, now(), 0.6); bus.revOut.gain.setTargetAtTime(echo, now(), 0.6); }
  function setMuted(b) { muted = !!b; if (ctx) bus.out.gain.setTargetAtTime(muted ? 0 : 1, now(), 0.03); }
  return {
    unlock, ready, small, weather, more: f => (AC && OAC ? ready.then(() => keep(f)) : ready), play, note, loop, duck, level, setMuted, now, live, loops, bus, has: n => !!buf[n], get ctx() { return ctx; }, get muted() { return muted; }, get ok() { return !!ctx && !!buf['cello@69'] && (given || ctx.state === 'running'); },
    stopTag(tag, fade) { for (const v of [...live]) if (v.tag === tag) v.stop(fade); },
    dispose() { for (const g of GEST) W.removeEventListener?.(g, onGesture, { capture: true }); W.document?.removeEventListener('visibilitychange', onHide); W.removeEventListener?.('pageshow', poke); W.removeEventListener?.('focus', poke); if (!given) ctx?.close(); ctx = null; },
  };
}
