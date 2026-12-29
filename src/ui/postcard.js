// The note as a picture to keep or send: tonight's photograph, what Mum wrote, and where the city is. Drawn once, when the note opens.
import { edge } from './paper.js';
import { wordmark } from './wordmark.js';
const W = 1080, H = 1350;
// Nobody loses the top of his head: the picture starts a little above his hair, wherever that is.
function headroom(g, tall, h) { const p = g.views?.giant?.headPos, spare = tall - h; if (!p?.clone || spare < 1) return 0; const v = p.clone(); v.y += 27; v.project(g.camera); return v.z < 1 ? Math.max(0, Math.min(spare, (1 - v.y) / 2 * tall - h * .13)) : spare * .42; }
/** A square-ish photograph of whatever is on screen right now. The picture is drawn again because the browser has already thrown the last one away. */
export function snap(state) {
  const g = window.__tiptoe, c = g?.renderer?.domElement; if (!g?.post?.render || !c) return null;
  try { g.post.render(0, state); const p = document.createElement('canvas'), k = Math.min(c.width / 4, c.height / 5), w = k * 4, h = k * 5, top = headroom(g, c.height, h); p.width = 864; p.height = 1080; const x = p.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, (c.width - w) / 2, top, w, h, 0, 0, 864, 1080); return p; } catch { return null; }
}
const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
function wrap(x, text, max) { const out = ['']; for (const w of text.split(' ')) { const t = (out.at(-1) + ' ' + w).trim(); if (x.measureText(t).width > max && out.at(-1)) out.push(w); else out[out.length - 1] = t; } return out; }

export async function postcard(n, photo) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), note = s => `${s}px "Tiptoe Note"`, hand = s => `${s}px "Tiptoe Hand"`;
  await Promise.race([Promise.all([document.fonts?.load(note(80), 'Mum'), document.fonts?.load(hand(40), 'Tiptoe')]), new Promise(ok => setTimeout(ok, 3000))]).catch(() => {});   // a lost font never holds the card
  x.fillStyle = '#07141f'; x.fillRect(0, 0, W, H); if (photo) { x.drawImage(photo, 0, 0, W, W * photo.height / photo.width); const g = x.createLinearGradient(0, 560, 0, 1100); g.addColorStop(0, 'rgba(7,20,31,0)'); g.addColorStop(1, 'rgba(7,20,31,1)'); x.fillStyle = g; x.fillRect(0, 560, W, H - 560); }
  // the paper, as tall as what she wrote
  const px = 92, pw = 740, inX = 56, rows = []; const put = (t, size, colour, gap = 0, font = note, right = false) => { if (!t) return; x.font = font(size); wrap(x, t, pw - inX * 2).forEach((line, i) => rows.push({ line, size, colour, gap: i ? 0 : gap, font, right })); };
  put(n.head, 84, '#22324a'); put(n.me, 66, '#a8322c', 4); if (n.secret) n.him.forEach((l, i) => put(l, 50, '#b8332b', i ? 0 : 18, hand)); put(n.rank, 54, '#22324a', 18); put(n.sign, 64, '#22324a', 4, note, true);
  const tall = rows.reduce((a, r) => a + r.gap + r.size * 1.04, 0) + 92, py = H - tall - 64; x.save(); x.translate(px + pw / 2, py + tall / 2); x.rotate(-.028); x.translate(-pw / 2, -tall / 2);
  const paper = new Path2D(), m = new DOMMatrix().scale(pw / 100, tall / 100); paper.addPath(new Path2D(edge(3)), m); x.save(); x.translate(12, 16); x.fillStyle = 'rgba(3,8,13,.55)'; x.fill(paper); x.restore(); x.fillStyle = '#f1e6cb'; x.fill(paper); x.fillStyle = 'rgba(201,183,141,.16)'; x.save(); x.clip(paper); x.fillRect(0, tall * .5, pw, tall); x.restore();
  let y = 44; for (const r of rows) { y += r.gap + r.size * 1.04; x.font = r.font(r.size); x.fillStyle = r.colour; x.textAlign = r.right ? 'right' : 'left'; x.fillText(r.line, r.right ? pw - inX - 30 : inX, y - r.size * .22); } x.restore();
  const svg = wordmark({ shadow: true }).replace('<svg ', '<svg width="943" height="316" '), logo = await picture('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)).catch(() => null); if (logo) x.drawImage(logo, 44, 36, 400, 400 * 316 / 943);
  x.save(); x.translate(W - 40, H - 60); x.rotate(-Math.PI / 2); x.textAlign = 'left'; x.fillStyle = '#f3e7cd'; x.font = hand(34); x.fillText('aidanallman.github.io/tiptoe', 0, 0); x.restore();
  return new Promise(ok => c.toBlob(ok, 'image/jpeg', .9));
}
