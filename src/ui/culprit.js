// Orange has a reason, and the reason gets an outline: the one roof, cat, boat or wire he would touch, or the one house that would hear him.
// It is drawn over everything, with a small mark above it, so it shows behind a chimney and beside a finger.
const NS = 'http://www.w3.org/2000/svg';
export function createCulprit(ctx, root) {
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'tculprit'); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<path class="under"/><path class="line"/><g><path class="under" d="M-8 -15L0 -3L8 -15"/><path class="line" d="M-8 -15L0 -3L8 -15"/></g>'; root.prepend(svg);
  const [under, line] = svg.children, pin = svg.children[2], v = new ctx.THREE.Vector3(), finger = { on: false, x: 0, y: 0 }; let t = 0, seen = null;
  const track = e => { if (e.pointerType !== 'touch') return; finger.on = e.type !== 'pointerup' && e.type !== 'pointercancel'; finger.x = e.clientX; finger.y = e.clientY; };
  for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) addEventListener(k, track, { passive: true });
  const box = (x, z, w, d, y0, y1, yaw = 0) => { const c = Math.cos(yaw), s = Math.sin(yaw), o = []; for (const a of [-w / 2, w / 2]) for (const b of [-d / 2, d / 2]) for (const y of [y0, y1]) o.push([x + a * c + b * s, y, z - a * s + b * c]); return o; };
  function shape(c, s) {
    const m = ctx.map, of = l => l.find(q => q.id === c.id);
    if (c.type === 'building') { const b = m.buildings[c.id]; return box(b.x, b.z, b.w + .6, b.d + .6, 0, b.h * 1.04, b.yaw); }
    if (c.type === 'cat') { const q = of(s.cats); return q && box(q.x, q.z, 5, 5, 0, 5); }
    if (c.type === 'dog') { const q = of(s.dogs); return q && box(q.x, q.z, 5, 5, 0, 5); }
    if (c.type === 'tram') { const q = of(s.trams); return q && box(q.x, q.z, 5, 14, 0, 5, q.yaw || 0); }
    if (c.type === 'boat') { const q = of(m.boats); return q && box(q.x, q.z, q.w + 1, q.len + 1, 0, 2, q.yaw); }
    if (c.type === 'bridge') { const q = of(m.bridges); return q && box(q.x, q.z, q.w, q.len, 0, 2.5, q.yaw); }
    const w = of(m.wires); if (!w) return null; const o = []; for (let i = 0; i <= 10; i++) { const k = i / 10, x = w.ax + (w.bx - w.ax) * k; if (Math.abs(x - s.drop.x) < 26) o.push([x, w.y, w.az + (w.bz - w.az) * k]); } return o;
  }
  // the outline of a cloud of points on the glass
  function hull(p) { p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = l => { const o = []; for (const q of l) { while (o.length > 1) { const [a, b] = o.slice(-2); if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0) break; o.pop(); } o.push(q); } o.pop(); return o; }; return [...half(p), ...half([...p].reverse())]; }
  return { update(dt, s, camera, playing) {
    t += dt; const c = playing && s.up ? s.culprit : null, pts = c && shape(c, s); svg.classList.toggle('on', !!pts); if (!pts || pts.length < 2) return;
    const W = root.clientWidth, H = root.clientHeight, p = []; for (const q of pts) { v.set(q[0], q[1], q[2]).project(camera); if (v.z > 1) { svg.classList.remove('on'); return; } p.push([(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]); }
    // Half a house at the edge of the glass still gets a whole outline: whatever lies outside is drawn along the rim.
    for (const q of p) { q[0] = Math.max(8, Math.min(W - 8, q[0])); q[1] = Math.max(8, Math.min(H - 8, q[1])); } { const xs = p.map(q => q[0]), lo = Math.min(...xs), hi = Math.max(...xs); if (hi - lo < 20 && c.type !== 'wire') p.push([lo < W / 2 ? lo + 20 : hi - 20, p[0][1]], [lo < W / 2 ? lo + 20 : hi - 20, p[p.length - 1][1]]); }
    const wire = c.type === 'wire', o = wire ? p : hull(p), d = 'M' + o.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (wire ? '' : 'Z'); under.setAttribute('d', d); line.setAttribute('d', d);
    const top = Math.min(...o.map(q => q[1])), x = Math.max(20, Math.min(W - 20, o.reduce((a, q) => a + q[0], 0) / o.length)); let y = top - 5; if (finger.on && Math.abs(finger.x - x) < 60 && finger.y > top - 70 && finger.y < top + 90) y = Math.min(y, finger.y - 74);      // a thumb is wide: the mark climbs out from under it
    if (seen !== c.type + c.id) { seen = c.type + c.id; t = 0; } pin.setAttribute('transform', `translate(${x.toFixed(1)} ${(Math.max(26, y) - Math.abs(Math.sin(t * 5)) * 5).toFixed(1)})`);
  } };
}
