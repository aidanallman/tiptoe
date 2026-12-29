// Tiptoe sound. PLACEHOLDER: the full interface, silent for now, so the game can wire it up.
export { BREATH, breath } from './breath.js';

export function createAudio() {
  let muted = false, cinema = null;
  return {
    async unlock() {},
    update(dt, state, events, camera) {},
    setMuted(b) { muted = !!b; },
    setCinema(name) { cinema = name || null; },
    get muted() { return muted; },
    get cinema() { return cinema; },
  };
}
