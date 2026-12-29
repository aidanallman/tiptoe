// What a silent step gets: a small whisper by the sock. The longer the run of silence, the quieter and the prouder it gets.
export const WHISPERS = ['shh', 'shhh', 'shhhh…', 'soft as butter', 'was that a moth?', 'even the moth is impressed', 'did you land at all?', 'the cats are taking notes', 'somebody just dreamed of you', 'your socks deserve a medal', '(quiet applause)', 'you were never here'];
export const whisper = n => n <= WHISPERS.length ? WHISPERS[Math.max(0, n - 1)] : WHISPERS[7 + (n - 1 - WHISPERS.length) % 5];

export function createHush(root, THREE) {
  const el = document.createElement('div'); el.className = 'tshh'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<span></span>'; root.append(el);
  const span = el.firstChild, v = new THREE.Vector3(); let t = 9, life = 1.5, at = null, w = 0, side = 1;
  return {
    land(e) { const n = Math.max(1, e.streak || 1), text = whisper(n); span.textContent = text; el.style.fontSize = Math.max(.6, 1.12 - n * .07).toFixed(2) + 'em'; at = { x: e.x, z: e.z }; side = e.foot === 0 ? 1 : -1; t = 0; life = 1.25 + Math.min(1, text.length * .035); el.classList.remove('on'); w = span.offsetWidth; el.classList.add('on'); el.style.setProperty('--life', life + 's'); },
    clear() { t = 9; el.classList.remove('on'); },
    update(dt, camera) {
      if (t > life) { if (at) { at = null; el.classList.remove('on'); } return; } t += dt; const W = root.clientWidth, H = root.clientHeight; v.set(at.x + side * 15, 3, at.z + 6).project(camera); let x = (v.x + 1) / 2 * W - (side > 0 ? 0 : w), y = (1 - v.y) / 2 * H - 18;
      el.style.transform = `translate(${Math.max(14, Math.min(W - w - 14, x)).toFixed(1)}px,${Math.max(H * .3, Math.min(H - 64, y)).toFixed(1)}px)`;
    },
  };
}
