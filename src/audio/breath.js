// The one breath the whole city shares. The Zs, the snores and the mist can all use it.
export const BREATH = 4.4;
/** 0 = breathed out, 1 = lungs full. t is state.t in seconds. */
export const breath = t => 0.5 - 0.5 * Math.cos((t / BREATH) * Math.PI * 2);
