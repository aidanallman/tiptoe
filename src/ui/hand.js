// The teacher: one drawn hand (or a mouse, or a space bar) that shows the next thing, then gets out of the way.
import { stroke } from './ink.js';
const SKIN = '#f0a58c', MUST = '#d9a22b', DEEP = '#061019', CREAM = '#f3e7cd', RED = '#c93a32';
const r = { cap: 'round', rough: 0.4, step: 5 };
const finger = [[62, 100, 27], [59, 62, 24], [57, 30, 23]], parts = [stroke([[76, 104, 24], [80, 80, 23], [80, 70, 22]], r), stroke([[92, 108, 23], [97, 86, 22], [97, 78, 21]], r), stroke([[106, 112, 21], [111, 95, 19], [111, 89, 18]], r), stroke([[50, 118, 26], [35, 102, 21], [27, 84, 19]], r), 'M46 98C58 88 108 92 117 100C124 116 116 142 106 148L58 148C46 138 42 112 46 98Z'];
const cuff = stroke([[48, 148, 26], [82, 152, 25], [116, 147, 26]], { rough: 0.6, corner: 7, step: 5 });
const HAND = `<g class="tip"><path d="${stroke(finger, r)}${parts.join('')}${cuff}" fill="${DEEP}" stroke="${DEEP}" stroke-width="8" stroke-linejoin="round"/><path d="${stroke(finger, r)}${parts.join('')}" fill="${SKIN}"/><path d="M71 100C72 92 70 84 69 80M88 102C89 95 88 88 87 84M103 105C104 100 103 96 103 93M52 40C54 36 60 36 62 39" fill="none" stroke="#b9604e" stroke-width="3" stroke-linecap="round"/><path d="${cuff}" fill="${MUST}"/><path d="M58 141l1 21M70 143l1 21M82 143l0 21M94 143l-1 20M106 141l-2 20" stroke="#9a6d14" stroke-width="2.6" stroke-linecap="round"/></g>`;
const body = 'M66 44C94 43 101 62 101 92C101 124 90 142 66 142C42 142 31 124 31 92C31 62 38 43 66 44Z';
const MOUSE = `<g class="tip"><path d="M66 44C66 24 82 30 80 12" fill="none" stroke="${DEEP}" stroke-width="10" stroke-linecap="round"/><path d="M66 44C66 24 82 30 80 12" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/><path d="${body}" fill="${CREAM}" stroke="${DEEP}" stroke-width="5"/><path class="btn" d="M64 46C42 46 35 62 34 86C44 90 54 91 64 91Z" fill="${CREAM}"/><path d="M34 87C54 93 80 93 99 87M65 46L65 91" fill="none" stroke="${DEEP}" stroke-width="3.2" stroke-linecap="round"/></g>`;
const key = (x, y, w, h, s) => stroke([[x, y + h / 2, h], [x + w / 2, y + h / 2 + 0.8, h - 1.5], [x + w, y + h / 2, h]], { seed: s, corner: 7, rough: 0.5, step: 5 });
const KEYS = `<g class="tip"><path d="${key(-14, 112, 160, 34, 3)}" fill="${DEEP}" transform="translate(0 7)"/><g class="cap"><path class="btn" d="${key(-14, 112, 160, 34, 3)}" fill="${CREAM}" stroke="${DEEP}" stroke-width="4"/><path d="M42 126l0 6l48 0l0 -6" fill="none" stroke="${DEEP}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g class="arr">${[[50, 34, 'M59 57l7 -8l7 8', 1], [14, 68, 'M34 78l-8 7l8 7', 2], [50, 68, 'M59 81l7 8l7 -8', 3], [86, 68, 'M98 78l8 7l-8 7', 4]].map(([x, y, d, s]) => `<path d="${key(x, y, 32, 30, s)}" fill="${CREAM}" stroke="${DEEP}" stroke-width="4"/><path d="${d}" fill="none" stroke="${DEEP}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g></g>`;

export function createHand(root, still) {
  const box = document.createElement('div'); box.className = 'tteach'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<div class="word"></div><svg class="kit" viewBox="0 0 132 170"><circle class="ring" cx="57" cy="24" r="20"/><g class="what"></g></svg>'; root.append(box);
  const word = box.querySelector('.word'), ring = box.querySelector('.ring'), what = box.querySelector('.what'); let kind = '', mode = null, t = 0;
  return {
    get mode() { return mode; },
    setKind(k) { k = k === 'keys' ? 'keys' : k === 'mouse' ? 'mouse' : 'touch'; if (k === kind) return; kind = k; what.innerHTML = { keys: KEYS, mouse: MOUSE, touch: HAND }[k]; ring.style.display = k === 'touch' ? '' : 'none'; },
    show(m, w = '') { if (mode !== m) { mode = m; t = 0; } if (word.textContent !== w) word.textContent = w; box.classList.toggle('on', !!m); },
    /** Stand well clear of the spot (sx, sy) where the foot will land. Picks a corner when it appears and stays there. */
    aside(on, sx = 0, sy = 0, W = 0, H = 0) {
      box.classList.toggle('aside', on); if (!on || (box.classList.contains('on') && t > .1)) return; const big = box.classList.contains('big'), w = big ? 126 : 82, h = big ? 168 : 110; let best = -1e9, bx = 0, by = 0;
      for (const [x, y, like] of [[22, H - h - 62, 40], [W - w - 22, H - h - 62, 40], [22, H * .52, 0], [W - w - 22, H * .52, 0]]) { if (big && like === 0) continue; const d = Math.min(420, Math.hypot(x + w / 2 - sx, y + h / 2 - sy)) + like; if (d > best) { best = d; bx = x; by = y; } }
      box.style.setProperty('--hx', bx.toFixed(0) + 'px'); box.style.setProperty('--hy', by.toFixed(0) + 'px');
    },
    /** Where it stands on screen right now, with a little air, or null when nobody sees it. */
    rect() { if (!mode) return null; const r = box.getBoundingClientRect(), o = root.getBoundingClientRect(); return { x: r.left - o.left - 8, y: r.top - o.top - 8, w: r.width + 16, h: r.height + 16 }; },
    hide() { mode = null; box.classList.remove('on'); },
    update(dt) {
      if (!mode && t > 1) return; t += dt; let down = 0, x = 0, y = 0, ringK = 0;
      const ease = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
      if (mode === 'press') { const u = t % 2.3; down = ease((u - 0.35) / 0.22) - ease((u - 1.85) / 0.25); ringK = u; }
      else if (mode === 'drag') { down = 1; x = Math.sin(Math.max(0, t - 0.2) * 3.1) * 30; y = Math.sin(Math.max(0, t - 0.2) * 1.7) * 6; }
      else if (mode === 'wait') { down = 1; ringK = t; }
      else if (mode === 'lift') { down = 1 - ease((t % 1.7 - 0.35) / 0.2) + ease((t % 1.7 - 1.45) / 0.25); }
      else if (mode === 'tap') { const u = t % 0.52; down = u < 0.24 ? ease(u / 0.09) : 1 - ease((u - 0.24) / 0.12); }
      const tip = what.firstElementChild; if (!tip) return;
      const btn = tip.querySelector('.btn'), arr = tip.querySelector('.arr'), cap = tip.querySelector('.cap'); if (still.matches) { x = y = 0; }
      if (kind === 'keys') { cap.setAttribute('transform', `translate(0 ${(down * 6).toFixed(1)})`); btn.setAttribute('fill', down > 0.5 ? RED : CREAM); arr.style.opacity = mode === 'drag' ? 1 : 0; [...arr.children].forEach((p, i) => { if (i % 2 === 0) p.setAttribute('fill', mode === 'drag' && ((x > 9 && i === 6) || (x < -9 && i === 2)) ? RED : CREAM); }); return; }
      if (btn) btn.setAttribute('fill', down > 0.5 ? RED : CREAM);
      tip.setAttribute('transform', kind === 'touch' ? `translate(${(x + (1 - down) * 7).toFixed(1)} ${(y + (1 - down) * 13).toFixed(1)}) rotate(${((1 - down) * 5).toFixed(1)} 80 150)` : `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const hold = mode === 'wait' ? 1 - (t % 1.8) / 1.8 * 1.5 : mode === 'press' ? Math.max(0, ringK - 0.5) : t; ring.setAttribute('cx', (57 + x).toFixed(1)); ring.setAttribute('cy', (24 + y).toFixed(1)); ring.setAttribute('r', (17 + down * (6 + Math.min(1, hold) * 9)).toFixed(1)); ring.style.opacity = down; ring.setAttribute('stroke-dashoffset', (-hold * 14).toFixed(1));
    },
  };
}
