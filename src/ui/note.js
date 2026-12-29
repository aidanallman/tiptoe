// The end of the night: a note on the kitchen table, in Mum's handwriting.
import { noteFor, shareText, LINK } from './lines.js';
import { stroke } from './ink.js';
import { edge } from './paper.js';
import { postcard } from './postcard.js';
const PAPER = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${edge(3)}" fill="#03080d" fill-opacity=".5" transform="translate(1.6 1.7)"/><path d="${edge(3)}" fill="#f1e6cb"/><path d="M.6 47.6L99.6 46.9L99 99.4L.8 99.2Z" fill="#c9b78d" fill-opacity=".16"/></svg><svg viewBox="0 0 400 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="none" stroke="#9c6a35"><path d="M392 60C398 102 366 140 322 138C280 136 254 100 262 60C269 24 306 4 342 12C366 17 386 34 391 56" stroke-width="5" stroke-opacity=".16"/><path d="M386 64C388 100 358 131 322 131C286 130 262 100 268 64" stroke-width="1.6" stroke-opacity=".2"/></g></svg>`;
const BLOB = stroke([[3, 28, 50], [100, 26, 47], [197, 29, 51]], { seed: 12, corner: 12, rough: 1, step: 10 });

export function createNote(root, { onAgain }) {
  let box = null, stats = null, card = null, back = 0;
  const phone = () => !!navigator.share && matchMedia('(pointer: coarse)').matches, words = () => `${shareText(stats)} ${LINK}`;
  // The button answers in the same breath as the press. What it says is what has happened.
  function answer(btn, text, secs = 2.6) { const span = btn.querySelector('span'); btn.dataset.say ||= span.textContent; btn.style.minWidth ||= btn.offsetWidth + 'px'; span.textContent = text; btn.classList.remove('nod'); void btn.offsetWidth; btn.classList.add('nod'); root.dispatchEvent(new CustomEvent('tui-say', { detail: text })); clearTimeout(back); back = setTimeout(() => { if (btn.isConnected) { span.textContent = btn.dataset.say; btn.style.minWidth = ''; } }, secs * 1000); }
  function copy() { const a = document.createElement('textarea'); a.value = words(); a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; box.append(a); a.select(); a.setSelectionRange(0, a.value.length); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok; }
  // Under the buttons, one plain sentence that stays: what happened, and what to do next.
  function told(text, link = false) {
    const p = box?.querySelector('.told'); if (!p) return; p.textContent = text; root.dispatchEvent(new CustomEvent('tui-say', { detail: text }));
    if (link) { const a = document.createElement('input'); a.type = 'text'; a.readOnly = true; a.value = LINK; a.setAttribute('aria-label', 'The link'); a.onfocus = a.onclick = () => { a.select(); a.setSelectionRange(0, 99); }; p.append(a); a.focus({ preventScroll: true }); }
    if (link) p.scrollIntoView?.({ block: 'nearest' });
  }
  const soon = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))]);
  const picture = () => { if (!card) return null; const f = new File([card], 'mum-was-up.jpg', { type: 'image/jpeg' }); try { return navigator.canShare?.({ files: [f] }) ? f : null; } catch { return null; } };
  // On a phone the letter itself goes out as a picture, with the link beside it. The words are copied first, whatever comes next,
  // so there is always something true to say, even where no share sheet ever opens.
  async function share(btn) {
    const mine = box, here = () => box === mine, ok = copy(), file = phone() ? picture() : null; btn.focus({ preventScroll: true });
    const copied = () => { answer(btn, 'Copied', 3); told('The link is copied. Paste it to a friend.'); }, byHand = () => told(matchMedia('(pointer: coarse)').matches ? 'Here is the link. Press and hold it to copy.' : 'Here is the link, ready to copy.', true);
    if (ok) copied(); else answer(btn, 'One moment', 4);
    if (phone()) {
      if (file && ok) told('Pick a friend for the note. The link is copied too.');
      const send = d => navigator.share(d).then(() => true), sent = file ? send({ files: [file], text: words() }).catch(e => { if (e?.name === 'AbortError') throw e; return send({ title: 'Tiptoe', text: shareText(stats), url: LINK }); }) : send({ title: 'Tiptoe', text: shareText(stats), url: LINK });
      try { await (ok ? sent : soon(sent, 2500)); if (here()) { answer(btn, 'Sent', 3); told(file ? 'The note is on its way.' : 'Sent. Your secret is out.'); } return; } catch { if (ok) { if (here()) told('The link is copied. Paste it to a friend.'); return; } if (!here()) return; }
    } else if (ok) return;
    try { await soon(navigator.clipboard.writeText(words()), 1200); if (here()) copied(); } catch { if (here()) { answer(btn, btn.dataset.say || 'Tell someone', .1); byHand(); } }
  }
  function keep(btn) { if (!card) { answer(btn, 'Still drying…', 1.4); return; } const a = document.createElement('a'), u = URL.createObjectURL(card); a.href = u; a.download = 'mum-was-up.jpg'; box.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 9000); answer(btn, 'Saved'); told('The note is saved as a picture.'); }
  return {
    get open() { return !!box; },
    /** extra: { photo: canvas, caption, forecast, best } and every one of them may be missing. */
    show(s, { photo = null, caption = '', forecast = '', best = '' } = {}) {
      if (box) return; stats = s; card = null; const n = noteFor(s); box = document.createElement('div'); box.className = 'tnote' + (n.secret ? ' secret' : '') + (photo && !n.secret ? ' pic' : ''); box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'tnh'); box.tabIndex = -1; box.addEventListener('keydown', e => e.stopPropagation());
      box.innerHTML = `<div class="paper">${PAPER}<div class="cols"><div class="top"><figure class="snap" hidden><i></i><figcaption></figcaption></figure><h2 id="tnh"></h2><p class="me"></p></div><div class="list"></div></div><p class="rank"></p><div class="bye"><span></span><b></b></div><div class="him"></div><div class="last"><span class="fore"></span><span class="best"></span></div><div class="acts"><button type="button" class="go"><svg viewBox="0 0 200 56" preserveAspectRatio="none" aria-hidden="true"><path d="${BLOB}" fill="#c93a32"/></svg><span style="background:none">Sneak out again</span></button><button type="button" class="sh"><span>Tell someone</span></button><button type="button" class="kp"><span>Keep the note</span></button></div><p class="told" role="status"></p></div>`;
      const $ = q => box.querySelector(q), fill = (q, t) => { const e = $(q); e.textContent = t; e.hidden = !t; }; fill('h2', n.head); fill('.me', n.me); fill('.rank', n.rank); fill('.bye span', n.bye); fill('.bye b', n.sign); fill('.fore', forecast); fill('.best', best); $('.last').hidden = !forecast && !best;
      const lines = (q, a) => { for (const [i, l] of (a || []).entries()) { const p = document.createElement('p'); p.textContent = l; if (q === '.list' && i === 2 && a.length > 3) p.className = 'more'; $(q).append(p); } $(q).hidden = !a?.length; }; lines('.list', n.lines); lines('.him', n.him);
      if (photo) { const f = $('.snap'), small = document.createElement('canvas'); small.width = 480; small.height = 540; const x = small.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(photo, 0, photo.height * .04, photo.width, photo.width * 1.125, 0, 0, 480, 540); small.setAttribute('role', 'img'); small.setAttribute('aria-label', 'A photograph of the giant tonight'); f.querySelector('i').append(small); f.querySelector('figcaption').textContent = caption; f.hidden = false; }
      const mine = box; postcard(n, photo).then(b => { if (box === mine) card = b; }).catch(() => {}); $('.sh span').textContent = phone() ? 'Send the note' : 'Tell someone';
      $('.go').onclick = () => onAgain(); $('.sh').onclick = e => share(e.currentTarget); $('.kp').onclick = e => keep(e.currentTarget); root.append(box); setTimeout(() => (s.keys ? $('.go') : box)?.focus({ preventScroll: true }), 850);
    },
    hide() { box?.remove(); box = null; clearTimeout(back); },
  };
}
