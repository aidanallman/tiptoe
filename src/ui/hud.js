// Everything drawn on top of the night: title, three Zs, the teaching hand, mumbles, the caught line, Mum's note.
import { createCulprit } from './culprit.js';
import { css } from './css.js';
import { wordmark } from './wordmark.js';
import { createZs } from './zs.js';
import { createHand } from './hand.js';
import { createBubbles } from './bubbles.js';
import { createNote } from './note.js';
import { createHush } from './hush.js';
import { curfew } from './curfew.js';
import { snap } from './postcard.js';
import { scold, CAUGHT, NEST, PLACES, clockAt, nightName, forecastAfter } from './lines.js';
import { createCinema, H } from '../cinema.js';

const store = { get(k) { try { return localStorage.getItem('tiptoe.' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('tiptoe.' + k, v); } catch {} } };
const ICON = {
  pause: '<svg viewBox="0 0 24 24"><path d="M8 4.5C7.6 9 7.8 15 8.2 19.6M16 4.2C16.4 9.5 16.2 14.6 15.8 19.8"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M3 9.4L7 9L12 4.6L12.2 19.4L7 15.2L3.2 15ZM16 8.6C18 10.6 18 13.6 16.1 15.6M18.8 5.8C22.4 9.4 22.4 14.8 18.9 18.4"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M3 9.4L7 9L12 4.6L12.2 19.4L7 15.2L3.2 15ZM16.4 9.2L21.8 15M21.6 9L16.6 15.2"/></svg>',
};

export function createHud(ctx) {
  const { THREE, sim, state: S0, rig } = ctx, game = () => window.__tiptoe, still = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style'); style.textContent = css(); document.head.append(style);
  const root = document.createElement('div'); root.className = 'tui film'; root.lang = 'en';
  root.innerHTML = `<h1 class="sr">Tiptoe</h1><p class="sr" id="tiphow">Hold Space, a mouse button or a finger to lift a foot. Move or use the arrow keys to aim. Let go to step down. Press again to catch the foot before it lands.</p><div class="ttitle">${wordmark()}</div><div class="tplace" aria-hidden="true"></div><div class="tcount" aria-hidden="true"></div><div class="tcap" aria-hidden="true"><b></b></div><div class="tmum" aria-hidden="true"><b></b></div><div class="tbtns"><button type="button" class="tmute"></button><button type="button" class="tpause" aria-label="Pause">${ICON.pause}</button></div><div class="tveil"></div><div class="sr" role="status" aria-live="polite"></div>`;
  (ctx.root || document.body).append(root); const $ = q => root.querySelector(q), title = $('.ttitle'), count = $('.tcount'), cap = $('.tcap'), mum = $('.tmum'), live = $('[role=status]'), veil = $('.tveil');
  document.getElementById('game')?.setAttribute('aria-describedby', 'tiphow');
  const zs = createZs(root, still), hand = createHand(root, still), bubbles = createBubbles(root, THREE), hush = createHush(root, THREE), place = $('.tplace');
  title.insertAdjacentHTML('afterend', curfew(S0.night)); let curf = $('.tcurf'), curfNight = S0.night || 1;
  root.addEventListener('keydown', e => { if (e.target.closest('button')) e.stopPropagation(); }); root.addEventListener('keyup', e => { if (e.target.closest('button')) e.stopPropagation(); });
  root.addEventListener('tui-say', e => say(e.detail)); let sayT = 0; const say = t => { live.textContent = t; };
  const press = (b, fn) => b.addEventListener('click', e => { fn(e); if (e.detail) b.blur(); });          // after a mouse or finger, Space belongs to the feet again

  // ---- sound and pause
  let muted = store.get('muted') === '1', panel = null;
  const audio = () => game()?.views?.audio; function setMuted(m) { muted = m; store.set('muted', m ? '1' : '0'); try { audio()?.setMuted?.(m); } catch {} const b = $('.tmute'); b.innerHTML = ICON[m ? 'mute' : 'sound']; b.setAttribute('aria-label', m ? 'Turn sound on' : 'Turn sound off'); }
  setMuted(muted); press($('.tmute'), () => setMuted(!muted));
  function setPaused(p) {
    if (p === !!panel || (p && S0.phase !== 'play' && S0.phase !== 'caught')) return; game()?.pause?.(p); if (!p) { panel.remove(); panel = null; document.activeElement?.blur?.(); return; }
    panel = document.createElement('div'); panel.className = 'tpanel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Paused');
    panel.innerHTML = `${wordmark({ shadow: false })}<button type="button"><span>Keep sneaking</span></button><button type="button"><span>Start the night again</span></button>`; const [a, b] = panel.querySelectorAll('button'); a.onclick = () => setPaused(false); let sure = -1e9; b.onclick = () => { if (performance.now() - sure < 4000) { setPaused(false); again(); return; } sure = performance.now(); const l = b.firstChild; l.textContent = 'Really? Tap again'; setTimeout(() => { l.textContent = 'Start the night again'; }, 4000); }; root.insertBefore(panel, $('.tbtns')); a.focus({ preventScroll: true });
  }
  press($('.tpause'), () => setPaused(!panel)); const onKey = e => { if (e.code === 'Escape' || (e.code === 'KeyP' && !e.metaKey && !e.ctrlKey)) setPaused(!panel); else if (e.code === 'KeyM' && !e.metaKey && !e.ctrlKey) setMuted(!muted); };
  addEventListener('keydown', onKey, true); const onHide = () => { if (document.hidden) setPaused(true); }; document.addEventListener('visibilitychange', onHide);

  // ---- where no bubble may sit: the teaching hand, and the place the foot is about to land
  const keep = [];
  function keepOut(s, camera) {
    keep.length = 0; if (!bubbles.live.length) return keep; const h = hand.rect(); if (h) { const o = root.getBoundingClientRect(), q = root.querySelector('.tteach .word').getBoundingClientRect(), l = Math.min(h.x, q.left - o.left - 10), t = Math.min(h.y, q.top - o.top - 10); keep.push({ x: l, y: t, w: Math.max(h.x + h.w, q.right - o.left + 10) - l, h: Math.max(h.y + h.h, q.bottom - o.top + 10) - t }); }
    if (s.up && s.phase === 'play') { spot.set(s.drop.x, 0, s.drop.z).project(camera); const W = root.clientWidth, H = root.clientHeight, w = Math.max(90, W * (W < H ? .3 : .11)), k = Math.max(70, H * .13); keep.push({ x: (spot.x + 1) / 2 * W - w / 2, y: (1 - spot.y) / 2 * H - k / 2, w, h: k }); }
    return keep;
  }
  // ---- which kind of hand is out there
  let kind = matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse'; hand.setKind(kind);
  const onPtr = e => { kind = e.pointerType === 'mouse' ? 'mouse' : 'touch'; hand.setKind(kind); }, onK = e => { if (/^(Space|Enter|Arrow)/.test(e.code)) { kind = 'keys'; hand.setKind(kind); } };
  addEventListener('pointerdown', onPtr, true); addEventListener('keydown', onK, true);

  // ---- the night so far
  let frames = 0, lifted = false, cinema = null, tally, phase = '', titleOn = false, titleT = 0, countT = 0, noteT = -1, rung = 0, film = false, capN = 0;
  const fresh = () => ({ seconds: 0, pose: null }); tally = fresh();
  const spot = new ctx.THREE.Vector3(), learned = { hold: false, drag: false, drop: false, catch: true, wait: store.get('waited') === '1' }; if (S0.night > 1) learned.hold = learned.drag = learned.drop = true; let idle = 0, aim0 = null, fallT = 0, wasFalling = false, tries = 0;
  const note = createNote(root, { onAgain: () => again(true) });
  function again(next) { note.hide(); veil.style.opacity = 0; (next && sim.nextNight ? sim.nextNight : sim.restart)?.call(sim); rig?.snap?.(); }
  // Small lettering in the corner: which night it is, where he has got to, and how late.
  const RACKET = new Set(['alarm', 'dog', 'cat', 'tramBell', 'wire', 'boom', 'sneeze', 'flump']);      // no praise in the same breath as a noise, whoever made it
  let placeT = 0, placeQ = [], photo = null, photoOf = ''; const signpost = (text, secs = 2.1) => placeQ.push([text, secs]);
  const where = s => { const n = PLACES[ctx.map?.districts?.[s.district]?.id]; if (n) signpost(`${n}, ${clockAt(s.stats?.seconds)}`); };
  function posts(dt) { if (placeT > 0) { placeT -= dt; if (placeT <= 0) place.classList.remove('on'); } else if (placeQ.length && (placeT -= dt) < -.45) { const [text, secs] = placeQ.shift(); place.textContent = text; place.classList.add('on'); placeT = secs; } }
  function showTitle(v) { if (v === titleOn) return; titleOn = v; titleT = 0; title.classList.toggle('on', v); title.classList.toggle('out', !v && title.dataset.was === '1'); title.dataset.was = v ? '1' : ''; if (v && (S0.night || 1) !== curfNight) { curfNight = S0.night || 1; curf.insertAdjacentHTML('afterend', curfew(curfNight)); curf.remove(); curf = $('.tcurf'); } curf.classList.toggle('out', !v && curf.classList.contains('on')); curf.classList.toggle('on', v); if (v) say('Tiptoe. Mum’s note says: home by ten. It is 2:47 in the morning.'); }

  // Each lesson goes away for good once it has been obeyed twice. It never stands on the landing spot.
  const obeyed = { hold: 0, drag: 0, drop: 0, catch: 0 }, obey = (k) => { if (!heeded[k]) { heeded[k] = true; if (++obeyed[k] >= 2) learned[k] = true; } }; let heeded = {}, pinched = false, tapping = 0, calmT = 0, ahN = 0, soonT = 0, waited = false, closing = false, sinceWord = 9, lastWord = '', good = 0, retired = S0.night > 1; const box = root.querySelector('.tteach');
  function teach(dt, s, events, camera) {
    for (const e of events || []) { if (e.type === 'lift') heeded = {}; else if (e.type === 'land') { if (e.unheard && ++good >= 4) retired = true; if (closing) { closing = waited = false; if (e.unheard) { learned.wait = true; store.set('waited', '1'); } } } else if (e.type === 'twitch') { idle = 1.2; tapping = 3; learned.hold = false; } } tapping -= dt;      // a quick click only twitches the toes: show the long press
    spot.set(s.drop.x, 0, s.drop.z).project(camera); const W = root.clientWidth, H = root.clientHeight; hand.aside(true, (spot.x + 1) / 2 * W, (1 - spot.y) / 2 * H, W, H);
    if (s.sneeze > 0) { if (s.pinch) pinched = true; idle = s.pinch ? 0 : idle + dt; box.classList.add('big'); if (idle > (pinched ? 0.8 : 0.15)) hand.show('press', 'hold'); else hand.hide(); return; } box.classList.remove('big');
    if (s.spent) { hand.show('lift', 'let go'); return; }      // the sneeze is over, and this press is used up
    if (!s.up) { idle += dt; aim0 = null; fallT = 0; if (wasFalling) { wasFalling = false; obey('drop'); } if (idle > (learned.hold || retired ? 12 : 1.1)) hint(dt, 'press', 'hold'); else hint(dt); return; }
    if (s.twitch || (tapping > 0 && s.airT < 0.5)) { hand.show('press', 'hold'); return; } tapping = 0; idle = 0; if (s.airT > 0.5) obey('hold'); if (!aim0) aim0 = { x: sim.aim?.x ?? 0, z: sim.aim?.z ?? 0 };
    if (Math.hypot((sim.aim?.x ?? 0) - aim0.x, (sim.aim?.z ?? 0) - aim0.z) > 1.5) obey('drag');
    if (s.falling) { fallT += dt; wasFalling = true; hint(dt); return; }      // the hand is gone before the foot comes down
    if (wasFalling) wasFalling = false;
    // One word at a time, and only what is true right now. White: let go. Orange that closes by itself: wait. Any other orange: slide.
    calmT = s.quiet ? calmT + dt : 0; soonT = s.waitable && !s.quiet ? soonT + dt : 0; if (soonT > 0.5) waited = true;
    if (waited && s.quiet && !learned.wait) { waited = false; closing = true; }
    if (s.airT < 0.8 || (retired && learned.wait && !closing)) { hint(dt); return; }
    if (s.quiet) { if (calmT > 0.2 && (!learned.drop || closing)) s.perch ? hint(dt, 'press', 'space') : hint(dt, 'lift', 'let go'); else hint(dt); }
    else if (!learned.wait && learned.drag && soonT > 0.25) hint(dt, 'wait', 'wait');
    else if (!retired && !learned.drag) hint(dt, 'drag', 'slide'); else hint(dt);
  }
  // A word that has been said stays said for a second. It may leave early, but no other word takes its place before that.
  function hint(dt, mode = null, word = '') {
    sinceWord += dt; if (!mode) { hand.hide(); return; }
    if (word !== lastWord) { if (sinceWord < 1.1) { hand.hide(); return; } lastWord = word; sinceWord = 0; } hand.show(mode, word);
  }

  function ending(s) {
    veil.style.transition = 'opacity .8s'; veil.style.opacity = 0.25; const key = 'best.' + (s.night || 1), had = store.get(key), was = had === null ? null : +had, clean = !s.stats?.caught, best = was === null || !(was >= 0) ? '' : !clean ? `Quietest so far: ${was.toLocaleString('en')} awake.` : s.woken < was ? `Your quietest yet. It was ${was.toLocaleString('en')}.` : `Quietest so far: ${was.toLocaleString('en')} awake.`; if (clean && (was === null || !(was <= s.woken))) store.set(key, s.woken);      // only a night without a statue can be the quietest
    store.set('last.' + (s.night || 1), s.woken); const shame = s.stats?.caught || 0, statues = (+store.get('statues') || 0) + shame; if (shame) store.set('statues', statues); const tail = statues ? ` Statues so far: ${statues}.` : '';
    const caption = photoOf === 'home' ? 'Just now.' : `As a ${tally.pose || 'statue'}.`;
    note.show({ woken: s.woken, keys: kind === 'keys', ...(s.stats || {}), steps: s.steps, silent: s.silent, pose: tally.pose, seconds: s.stats?.seconds ?? tally.seconds }, { photo, caption, best: best + tail, forecast: sim.nextNight ? forecastAfter(s.night || 1) : '' });
  }

  // The leg has an end. When the pointer runs past it, a taut thread shows how far ahead it is.
  const thread = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); thread.setAttribute('class', 'tthread'); thread.setAttribute('aria-hidden', 'true'); thread.innerHTML = '<path class="under"/><path class="over"/>'; root.prepend(thread);
  function stretch(s, camera) {
    const o = phase === 'play' && s.up && !s.falling ? s.over : null; thread.classList.toggle('on', !!o); if (!o) return; spot.set(s.drop.x, 0, s.drop.z).project(camera); const x = (spot.x + 1) / 2 * root.clientWidth, y = (1 - spot.y) / 2 * root.clientHeight, dx = o.x - x, dy = o.y - y, l = Math.hypot(dx, dy) || 1, from = Math.min(l * .5, 30), hum = Math.sin(s.t * 46) * 2.2 * Math.min(1, s.strain), d = `M${(x + dx / l * from).toFixed(1)} ${(y + dy / l * from).toFixed(1)}Q${(x + dx * .55 - dy / l * hum).toFixed(1)} ${(y + dy * .55 + dx / l * hum).toFixed(1)} ${(o.x - dx / l * 9).toFixed(1)} ${(o.y - dy / l * 9).toFixed(1)}`; for (const p of thread.children) p.setAttribute('d', d);
  }

  // He has searched for a while: the nearest quiet place gives a pale breath of light.
  const lit = document.createElement('div'); lit.className = 'tglow'; lit.setAttribute('aria-hidden', 'true'); lit.innerHTML = '<i></i>'; root.prepend(lit);
  function glow(s, camera) { const h = phase === 'play' && s.up && !s.falling ? s.hint : null; lit.classList.toggle('on', !!h); if (!h) return; spot.set(h.x, 0, h.z).project(camera); lit.style.transform = `translate(${((spot.x + 1) / 2 * root.clientWidth).toFixed(1)}px,${((1 - spot.y) / 2 * root.clientHeight).toFixed(1)}px)`; }

  const culprit = createCulprit(ctx, root); let lastSecs = 0; const forget = () => { photo = null; photoOf = ''; rung = 0; };

  const api = {
    root, showTitle, note, hand, bubbles, learned,
    get titleShown() { return titleOn; }, get photoless() { return !photoOf; },
    /** The camera is telling a story: keep the meter out of the picture. */
    setFilm(v) { film = v; }, veil(v, secs = 0) { veil.style.transition = secs ? `opacity ${secs}s` : 'none'; veil.style.opacity = v; },
    update(dt, s, events, camera) {
      cinema?.update(dt, s, events, camera);
      const secs = s.stats?.seconds ?? 0; if (secs < lastSecs) { tally = fresh(); forget(); bubbles.clear(); bubbles.queue.length = 0; } lastSecs = secs;      // a night begun again from the pause screen: nothing of the old one goes on the note
      if (s.phase !== phase) {
        if (phase === '' && muted) setMuted(true);
        if (s.phase === 'title') { note.hide(); tally = fresh(); bubbles.clear(); if (!cinema) veil.style.opacity = 0; }
        if (s.phase === 'play' && phase !== 'caught') { note.hide(); tally = fresh(); idle = 0; showTitle(false); forget(); placeQ.length = 0; if (sim.nextNight || s.night > 1) { signpost(nightName(s.night || 1, s.weather?.kind), 2.3); const had = store.get('last.' + (s.night - 1)); if (s.night > 1 && had !== null) signpost(+had === 0 ? 'Last night: nobody. Again?' : `Last night: ${(+had).toLocaleString('en')} awake. Beat it.`, 3); } where(s); }
        if (phase === 'caught') { cap.classList.remove('on'); mum.classList.remove('on'); if (s.phase === 'play' && s.woken > 0) { count.textContent = `${s.woken.toLocaleString('en')} awake`; count.classList.add('on'); countT = 4; } } if (s.phase !== 'home') noteT = -1; if (s.phase !== 'play') { hand.hide(); hush.clear(); place.classList.remove('on'); placeQ.length = 0; } if (s.phase === 'caught' || s.phase === 'home') { showTitle(false); bubbles.clear(); bubbles.queue.length = 0; }
        phase = s.phase; root.classList.toggle('film', s.phase !== 'play');
      }
      if (titleOn) titleT += dt;
      if (!lifted && ++frames > 2) { lifted = true; document.documentElement.classList.add('awake'); setTimeout(() => document.getElementById('hush')?.remove(), 1600); }
      if (phase === 'title' && !cinema && !titleOn && s.phaseT > 0.8) showTitle(true);
      if (phase === 'title') { hand.aside(false); if (titleOn && titleT > (kind === 'touch' ? .35 : 1.2)) hand.show('press'); else hand.hide(); }
      if (phase === 'play') { tally.seconds += dt; teach(dt, s, events, camera); }
      for (const e of events || []) {
        if (e.type === 'wake' && phase === 'play') { bubbles.wake(e); if (e.people > 0) { count.textContent = `${s.woken.toLocaleString('en')} awake`; count.classList.add('on'); countT = 2.4; if (sayT <= 0) { say(count.textContent); sayT = 4; } } }
        else if (e.type === 'dog' && phase === 'play') bubbles.pop(e.x, 7, e.z, ['en', e.level > 1 ? 'Woof!' : 'Grrr']);      // whoever wakes the street is seen doing it
        else if (e.type === 'tramBell' && phase === 'play') bubbles.pop(e.x, 9, e.z, ['en', 'Ding ding!']);
        else if (e.type === 'boom' && phase === 'play') { bubbles.clear(); bubbles.pop(e.x, e.h + 3, e.z, ['en', e.kind === 'tower' ? 'BADOINNNG!' : 'BONNNNNG!']); }
        else if (e.type === 'sneeze' && phase !== 'title') { bubbles.clear(); const a = s.feet[0], b = s.feet[1]; bubbles.pop((a.x + b.x) / 2 + 17, 96, (a.z + b.z) / 2 + 12, ['en', 'ATCHOOOO!']); }
        else if (e.type === 'alarm' && phase !== 'title') { bubbles.clear(); bubbles.pop(e.x + 9, 7, e.z, ['en', 'WEE-OO WEE-OO!']); }      // whatever costs him dearly says its own name, on the spot
        else if (e.type === 'wire' && phase === 'play') { bubbles.clear(); bubbles.pop(e.x, 12, e.z, ['en', e.woke ? 'TWANNNG!' : 'plink?']); }      // only a wire somebody heard may shout
        else if (e.type === 'cat' && phase === 'play') { bubbles.clear(); bubbles.pop(e.x + (e.dir || 1) * 9, 8, e.z, ['en', 'MRRROW!']); }
        else if (e.type === 'checkpoint' && phase === 'play') where(s);
        else if (e.type === 'land' && phase === 'play') { if (e.unheard && e.aimed && !e.stumble && !e.plucked && !events.some(q => RACKET.has(q.type))) { hush.land(e); zs.cheer(e.streak || 1); } }
        else if (e.type === 'caught') { idle = -1.2; rung = 0; tally.pose = e.pose; const l = CAUGHT[e.pose] || CAUGHT.statue, line = (s.stats?.caught || 0) === 3 ? NEST : l[capN++ >> 2 & 3] || l[0]; cap.firstChild.textContent = line; cap.classList.remove('on'); void cap.offsetWidth; cap.classList.add('on'); say(line); count.classList.remove('on'); }
        else if (e.type === 'mum') noteT = H.letter - H.click;
        else if (e.type === 'lift') bubbles.hush();
      }
      // One photograph of the night for Mum's note: the last time he was a statue, or the moment the light went on.
      if (s.phase === 'caught' && s.phaseT > 3 && rung !== s.stats?.caught) { rung = s.stats?.caught; const k = +store.get('scold') || 0, line = scold(k, s.woken); store.set('scold', k + 1); mum.firstChild.textContent = line; mum.classList.add('on'); say(`Mum says: ${line}`); }      // the phone at home has been ringing
      if (s.phase === 'caught' && s.phaseT > 1.9 && photoOf !== 'c' + s.stats?.caught) { photoOf = 'c' + s.stats?.caught; photo = snap(s) || photo; }
      if (phase === 'play' && s.sneeze > 0) { const n = s.sneeze > 0.72 ? 3 : s.sneeze > 0.45 ? 2 : 1; if (n > ahN && !s.pinch) { bubbles.clear(); ahN = n; const a = s.feet[0], b = s.feet[1]; bubbles.pop((a.x + b.x) / 2 + 17, 104, (a.z + b.z) / 2 + 12, ['en', ['ah…', 'aah…', 'AAAH…'][n - 1]]); } } else ahN = 0;
      if (s.phase === 'home' && !photoOf && s.phaseT > H.photo && s.phaseT < H.back) { photoOf = 'home'; photo = snap(s); }
      if (noteT > 0 && ((noteT -= dt) <= 0 || (s.phase === 'home' && s.phaseT >= H.letter))) { noteT = -1; ending(s); }
      if (countT > 0 && (countT -= dt) <= 0) count.classList.remove('on'); sayT -= dt;
      stretch(s, camera); glow(s, camera); culprit.update(dt, s, camera, phase === 'play'); if (phase === 'play' || phase === 'caught') zs.update(dt, s); hand.update(dt); bubbles.update(dt, camera, keepOut(s, camera)); hush.update(dt, camera, s); if (phase === 'play') posts(dt);
    },
    dispose() { cinema?.dispose(); removeEventListener('keydown', onKey, true); removeEventListener('pointerdown', onPtr, true); removeEventListener('keydown', onK, true); document.removeEventListener('visibilitychange', onHide); root.remove(); style.remove(); },
  };
  cinema = rig?.setOverride ? createCinema(ctx, api) : null; api.cinema = cinema;
  return api;
}
