// What a silent step gets: a small whisper by the sock. The longer the run of silence, the quieter and the prouder it gets.
// Nobody hears the same one twice in a night: each line is drawn from a bag, and a night has fewer steps than the bags have lines.
export const SOFT = ['shhh', 'soft as butter', 'was that a moth?', 'good toes', 'tiptoe, tiptoe', 'like a falling sock', 'that was mostly air', 'nice and woolly', 'one snore, uninterrupted', 'the milk barely wobbled', 'a pillow is jealous', 'the cobbles say thank you', 'who taught you that?', 'owls have been louder'];
export const PROUD = ['even the moth is impressed', 'did you land at all?', 'the cats are taking notes', 'somebody dreamed of you', 'your socks deserve a medal', '(quiet applause)', 'you were never here', 'the moon saw nothing', 'the street will deny it', 'a mouse wants lessons', 'the dog smiled in its sleep', 'a baby sighed. a good sigh.', 'ghosts want your number', 'nobody will believe this', 'even your knees were quiet', 'a librarian nods', 'they will blame the wind', 'a feather just got fired', 'your big toe is a genius', 'ninjas wear socks too', 'museums should hire you', 'the kettle never knew', 'Mum heard nothing. Probably.', 'the pigeons owe you one', 'the clock held its breath', 'not one curtain moved', 'the whole street: zzz', 'a mile high and no heavier', 'the lamp posts are blushing', 'even the wind said shh'];
/** The first is always a plain shh. After that a short run of silence is praised gently and a long one proudly. */
export function whisperer(random = Math.random) {
  let first = true, last = ''; const bags = new Map(), draw = list => { let b = bags.get(list); if (!b?.length) return null; return b.splice(Math.floor(random() * b.length), 1)[0]; }, fill = () => { for (const l of [SOFT, PROUD]) bags.set(l, l.filter(x => x !== last)); }; fill();
  return streak => { if (first) { first = false; return 'shh'; } const a = streak > 3 ? PROUD : SOFT; let s = draw(a) || draw(a === PROUD ? SOFT : PROUD); if (!s) { fill(); s = draw(a); } return last = s; };
}

export function createHush(root, THREE) {
  const el = document.createElement('div'); el.className = 'tshh'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<span></span>'; root.append(el);
  const span = el.firstChild, v = new THREE.Vector3(), next = whisperer(), M = 20, GAP = 10; let t = 9, life = 1.5, at = null, w = 0, h = 0, words = '', spot = null, least = 1, W = 1, H = 1;
  // The rectangle a sock (or the print of the next one, when flat) takes up on the glass.
  function sock(f, camera, flat = false, z0 = -11, z1 = 23) { const b = { l: 1e9, r: -1e9, t: 1e9, b: -1e9 }; for (const x of [-8, 8]) for (const y of flat ? [0] : [1, 15]) for (const z of [z0, z1]) { v.set(f.x + x, (flat ? 0 : f.y || 0) + y, f.z + z).project(camera); const X = (v.x + 1) / 2 * W, Y = (1 - v.y) / 2 * H; b.l = Math.min(b.l, X); b.r = Math.max(b.r, X); b.t = Math.min(b.t, Y); b.b = Math.max(b.b, Y); } return b; }
  const halves = s => { let best = 0, d = 1e9; for (let i = s.indexOf(' '); i > 0; i = s.indexOf(' ', i + 1)) { const q = Math.abs(i - (s.length - 1) / 2); if (q < d) { d = q; best = i; } } return best ? [s.slice(0, best), s.slice(best + 1)] : [s]; };
  const set = l => { span.replaceChildren(...l.flatMap((q, i) => i ? [document.createElement('br'), q] : [q])); w = span.offsetWidth; h = span.offsetHeight; }, meet = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
  // Toes and heel apart: he stands at an angle, and one box around both would be mostly street. bite: how many pixels wide the words lie on him.
  const parts = (f, c) => [sock(f, c, false, 6, 23), sock(f, c, false, -11, 6)], bite = (a, b) => Math.min(a.b, b.b) - Math.max(a.t, b.t) > 8 ? Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) : 0;
  // Three places around the sock: beside it on either side, and under his toes.
  const PLACES = { out: 0, in: 0, toes: 0 }, room = (k, b, side) => k === 'toes' ? W - 2 * M : (k[0] === 'o') === side > 0 ? W - M - GAP - b.r : b.l - GAP - M;
  const LEAST = 22;                                                   // smaller than this nobody reads it
  function put(k, b, side, w, h) { const right = (k[0] === 'o') === side > 0, x = k === 'toes' ? (b.l + b.r - w) / 2 : right ? b.r + GAP : b.l - GAP - w, y = k === 'toes' ? b.b + 6 : b.b - h, X = Math.max(M, Math.min(W - w - M, x)), Y = Math.max(H * .3, Math.min(H - h - 22, y)); return { l: X, r: X + w, t: Y, b: Y + h }; }
  // One line if it fits, else two. Level with his toes, because the other sock stands further back and higher up. The place with the least in its way wins.
  function choose(s, cams) {
    const side = at.side, o = s?.feet?.[side > 0 ? 1 : 0], views = cams.map(c => { const b = sock(at, c), busy = parts(at, c).map(q => [q, 9]); if (o) busy.push(...parts({ ...o, y: 0 }, c).map(q => [q, 9]), [sock(s.up ? s.drop : { x: o.x, z: at.z + 36 }, c, true), 4]); return { b, busy }; });
    let best = null; el.style.fontSize = ''; const px = parseFloat(getComputedStyle(el).fontSize), sizes = [[words], halves(words)].map(l => { set(l); return { l, w, h }; });
    for (const k in PLACES) { const R = views.map(c => room(k, c.b, side)), z = sizes[0].w <= Math.min(...R) ? sizes[0] : sizes[1]; let cost = k === 'out' ? 0 : 200, top = 0; views.forEach(({ b, busy }, i) => { const q = Math.max(LEAST / px, Math.min(1, R[i] / z.w)), a = put(k, b, side, z.w * q, z.h * q); top = Math.max(top, q); cost += (1 - q) * 5000; for (const [r, n] of busy) cost += n * meet(a, r); }); if (!best || cost < best.cost) best = { k, q: top, l: z.l, cost }; }
    el.style.fontSize = (px * best.q).toFixed(1) + 'px'; el.style.textAlign = best.k === 'toes' ? 'center' : (best.k[0] === 'o') === side > 0 ? 'left' : 'right'; set(best.l); least = Math.min(1, LEAST / (px * best.q)); return best.k;
  }
  return {
    land(e) { words = next(Math.max(1, e.streak || 1)); at = { x: e.x, z: e.z, y: 0, side: e.foot === 0 ? 1 : -1 }; t = 0; spot = null; life = 2 + Math.min(1.5, words.length * .055); el.classList.remove('on'); el.style.setProperty('--life', life + 's'); },
    clear() { t = 9; el.classList.remove('on'); },
    update(dt, camera, s = null) {
      // The place is judged twice, in the close look at the landing and in the picture the camera moves on to.
      if (t > life) { if (at) { at = null; el.classList.remove('on'); } return; } t += dt; W = root.clientWidth; H = root.clientHeight; if (!spot) { if (t < .3) return; spot = choose(s, [camera, s && globalThis.__tiptoe?.rig?.aimCamera?.(s)].filter(Boolean)); void el.offsetWidth; el.classList.add('on'); }
      const b = sock(at, camera), k = Math.max(least, Math.min(1, room(spot, b, at.side) / w)), a = put(spot, b, at.side, w * k, h * k); el.style.transform = `translate(${a.l.toFixed(1)}px,${a.t.toFixed(1)}px) scale(${k.toFixed(3)})`;
      const under = s?.feet && s.feet.some(f => parts(f, camera).some(q => bite(a, q) > 12)) || s?.up && meet(a, sock(s.drop, camera, true)) > 40; if (under && t < life - .2) { t = 9; at = null; el.classList.remove('on'); }      // the next step needs the room
    },
  };
}
