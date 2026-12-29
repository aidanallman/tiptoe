// The end of the night: a note on the kitchen table, in Mum's handwriting.
import { noteFor, shareText } from './lines.js';
import { stroke } from './ink.js';
const LINK = 'https://' + (typeof location !== 'undefined' && !/^(localhost|127\.|\[)/.test(location.hostname) ? location.host + location.pathname : 'tiptoe.game');
function edge(seed) {                                             // torn from a pad: soft sides, a ragged top
  const f = n => n.toFixed(2), rnd = i => { const s = Math.sin(i * 91.7 + seed) * 43758.5; return s - Math.floor(s); }; let d = 'M0.6 1.6';
  for (let i = 1; i < 46; i++) d += `L${f(i * 100 / 46)} ${f(0.4 + rnd(i) * 1.1)}`; d += 'L99.5 1.3'; for (let i = 1; i < 6; i++) d += `L${f(99.4 + rnd(i + 60) * 0.5)} ${f(i * 16.4)}`; d += 'L99 99.4'; for (let i = 5; i > 0; i--) d += `L${f(i * 16.6)} ${f(99.2 + rnd(i + 80) * 0.6)}`; return d + 'L0.8 99.2Z';
}
const PAPER = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${edge(3)}" fill="#03080d" fill-opacity=".5" transform="translate(1.6 1.7)"/><path d="${edge(3)}" fill="#f1e6cb"/><path d="M.6 47.6L99.6 46.9L99 99.4L.8 99.2Z" fill="#c9b78d" fill-opacity=".16"/></svg><svg viewBox="0 0 400 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="none" stroke="#9c6a35"><path d="M392 60C398 102 366 140 322 138C280 136 254 100 262 60C269 24 306 4 342 12C366 17 386 34 391 56" stroke-width="5" stroke-opacity=".16"/><path d="M386 64C388 100 358 131 322 131C286 130 262 100 268 64" stroke-width="1.6" stroke-opacity=".2"/></g></svg>`;
const BLOB = stroke([[3, 28, 50], [100, 26, 47], [197, 29, 51]], { seed: 12, corner: 12, rough: 1, step: 10 });

export function createNote(root, { onAgain }) {
  let box = null, stats = null;
  async function share(btn) {
    const text = shareText(stats), url = LINK, span = btn.querySelector('span'); const say = t => { span.textContent = t; root.dispatchEvent(new CustomEvent('tui-say', { detail: t })); setTimeout(() => { if (btn.isConnected) span.textContent = 'Tell someone'; }, 2200); };
    if (navigator.share) try { await navigator.share({ title: 'Tiptoe', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); say('Copied. Shh.'); } catch { const a = document.createElement('textarea'); a.value = text + ' ' + url; box.append(a); a.select(); const ok = document.execCommand?.('copy'); a.remove(); say(ok ? 'Copied. Shh.' : 'Could not copy'); }
  }
  return {
    get open() { return !!box; },
    show(s) {
      if (box) return; stats = s; const n = noteFor(s); box = document.createElement('div'); box.className = 'tnote'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'tnh'); box.tabIndex = -1; box.addEventListener('keydown', e => e.stopPropagation());
      box.innerHTML = `<div class="paper">${PAPER}<div class="cols"><div><h2 id="tnh"></h2><p class="me"></p></div><div class="list"></div></div><p class="rank"></p><div class="bye"><span>Dinner is in the oven.</span><b>Mum x</b></div><div class="acts"><button type="button" class="go"><svg viewBox="0 0 200 56" preserveAspectRatio="none" aria-hidden="true"><path d="${BLOB}" fill="#c93a32"/></svg><span style="background:none">Sneak out again</span></button><button type="button" class="sh"><span>Tell someone</span></button></div></div>`;
      const $ = q => box.querySelector(q); $('h2').textContent = n.head; $('.me').textContent = n.me; $('.rank').textContent = n.rank; for (const l of n.lines) { const p = document.createElement('p'); p.textContent = l; $('.list').append(p); }
      $('.go').onclick = () => onAgain(); $('.sh').onclick = e => share(e.currentTarget); root.append(box); setTimeout(() => (s.keys ? $('.go') : box)?.focus({ preventScroll: true }), 850);
    },
    hide() { box?.remove(); box = null; },
  };
}
