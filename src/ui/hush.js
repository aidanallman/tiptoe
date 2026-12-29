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
  const span = el.firstChild, v = new THREE.Vector3(); const next = whisperer(); let t = 9, life = 1.5, at = null, w = 0, side = 1;
  return {
    land(e) { const n = Math.max(1, e.streak || 1), text = next(n); span.textContent = text; el.style.fontSize = ''; at = { x: e.x, z: e.z }; side = e.foot === 0 ? 1 : -1; t = 0; life = 2 + Math.min(1.5, text.length * .055); el.classList.remove('on'); w = span.offsetWidth; const room = root.clientWidth - 32; if (w > room) { el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * room / w).toFixed(1) + 'px'; w = span.offsetWidth; } el.classList.add('on'); el.style.setProperty('--life', life + 's'); },
    clear() { t = 9; el.classList.remove('on'); },
    update(dt, camera) {
      if (t > life) { if (at) { at = null; el.classList.remove('on'); } return; } t += dt; const W = root.clientWidth, H = root.clientHeight; v.set(at.x + side * 15, 3, at.z + 6).project(camera); let x = (v.x + 1) / 2 * W - (side > 0 ? 0 : w), y = (1 - v.y) / 2 * H - 18;
      el.style.transform = `translate(${Math.max(14, Math.min(W - w - 14, x)).toFixed(1)}px,${Math.max(H * .3, Math.min(H - 64, y)).toFixed(1)}px)`;
    },
  };
}
