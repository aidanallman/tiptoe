// Everything the city wears, painted once at start on the graphics card: plaster, brick, slate, cobbles, light pools, distance maps.
import * as THREE from 'three';
import { RECT, HASH } from './common.js';

const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
export function pass(renderer, mat, rt, layer = 0, scene = null, camera = cam, clear = false) {
  const old = renderer.getRenderTarget(), ac = renderer.autoClear, sh = renderer.shadowMap.autoUpdate; renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(rt, layer); if (clear) { const c = new THREE.Color(), a = renderer.getClearAlpha(); renderer.getClearColor(c); renderer.setClearColor(0, 0); renderer.clear(true, true, false); renderer.setClearColor(c, a); }
  if (mat) quad.material = mat; renderer.render(scene || qs, camera); renderer.setRenderTarget(old); renderer.autoClear = ac; renderer.shadowMap.autoUpdate = sh;
}
export const FSV = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export const fs = (fragmentShader, uniforms = {}, o = {}) => new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...o });

// Shaders are handed to the driver all at once and picked up when they are done, so nobody stands in a queue.
export async function ready(renderer, rt, mats) {
  const sc = new THREE.Scene(), old = renderer.getRenderTarget(); for (const m of mats) { const me = new THREE.Mesh(quad.geometry, m); me.frustumCulled = false; sc.add(me); }
  renderer.setRenderTarget(rt); const p = renderer.compileAsync(sc, cam); renderer.setRenderTarget(old); await p;
}

// r: billowy fbm, g: cells, b: fine fbm, a: white
export function noiseTexture(renderer) {
  const rt = new THREE.WebGLRenderTarget(256, 256, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, depthBuffer: false }), m = fs(`varying vec2 vUv; ${HASH} ${PN} 
    void main(){ gl_FragColor = vec4(smoothstep(.15,.85,fbm(vUv*4.,4.,6)), worley(vUv*8.,8.).x, smoothstep(.2,.8,fbm(vUv*16.,16.,4)), h21(gl_FragCoord.xy)); }`);
  return { t: rt.texture, done: ready(renderer, rt, [m]).then(() => { pass(renderer, m, rt); m.dispose(); }) };
}
const PN = /* glsl */`
float pn(vec2 p, float per){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 j = mod(i + 1., per); i = mod(i, per); return mix(mix(h21(i), h21(vec2(j.x, i.y)), f.x), mix(h21(vec2(i.x, j.y)), h21(j), f.x), f.y); }
float pq(vec2 p, vec2 per){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); vec2 j = mod(i + 1., per); i = mod(i, per); return mix(mix(h21(i), h21(vec2(j.x, i.y)), f.x), mix(h21(vec2(i.x, j.y)), h21(j), f.x), f.y); }
float fbm(vec2 p, float per, int o){ float a = .5, s = 0.; for (int i = 0; i < o; i++) { s += a * pn(p, per); p = p * 2. + 7.; p = mod(p, per * 2.); per *= 2.; a *= .5; } return s; }
vec3 worley(vec2 p, float per){ vec2 i = floor(p), f = fract(p); float d1 = 9., d2 = 9., id = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), c = mod(i + g, per), o = h22(c) * .8 + .1; float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; id = h21(c + 3.); } else if (d < d2) d2 = d; } return vec3(d1, d2 - d1, id); }
float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }`;

export const M = { PLASTER: 0, BRICK: 1, ASHLAR: 2, BOARD: 3, SLATE: 4, PANTILE: 5, THATCH: 6, COBBLE: 7, FLAG: 8, ASPHALT: 9, GRASS: 10, DIRT: 11, STRAW: 12, QUILT: 13, TIMBER: 14, METAL: 15, CLOTH: 16, GLASSROOF: 17 };
// rg = slope, b = height, a = tone. One layer per stuff, four world units across.
export function materialArray(renderer, size) {
  const N = 14, rt = new THREE.WebGLArrayRenderTarget(size, size, N, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: 8 });
  const m = fs(`varying vec2 vUv; uniform int L; uniform float px; ${HASH} ${PN}
  // returns height, tone
  vec2 H(vec2 u){
    if (L == 0) { float a = fbm(u*8.,8.,5), b = pn(u*96.,96.); return vec2(a*.5 + b*.10 + .10*smoothstep(.45,.6,fbm(u*20.,20.,3)), fbm(u*4.+3.,4.,4)); }
    if (L == 1) { vec2 g = vec2(8., 18.), p = u*g; p.x += .5*mod(floor(p.y),2.); vec2 i = floor(p), f = fract(p) - .5; i.x = mod(i.x, 8.); float h = h21(i); vec2 s = vec2(4./g.x, 4./g.y); float d = rbox(f*s, s*.5 - .022, .02); float e = smoothstep(.012,-.022,d); return vec2(e*(.7+.3*h) + .12*pn(u*64.,64.), mix(.42, .25+.75*h, e)); }
    if (L == 2) { vec2 g = vec2(4., 6.), p = u*g; p.x += .5*mod(floor(p.y),2.); vec2 i = floor(p), f = fract(p) - .5; i.x = mod(i.x, 4.); float h = h21(i); vec2 s = vec2(4./g.x, 4./g.y); float d = rbox(f*s, s*.5 - .02, .04); float e = smoothstep(.01,-.03,d); return vec2(e*(.75+.25*h) + .22*fbm(u*24.,24.,3), mix(.3, .4+.5*h + .3*(pn(u*16.,16.)-.5), e)); }
    if (L == 3) { float n = 11.; vec2 p = vec2(u.x*n, u.y*1.); float i = floor(p.x), f = fract(p.x) - .5; float h = h11(mod(i,n)+1.); float e = smoothstep(.5,.42,abs(f)); float g = pq(vec2(u.x*88., u.y*8. + floor(h*8.)), vec2(88., 8.)); return vec2(e*(.7+.2*h) + .2*g*e, .25+.6*h*.8+.25*g); }
    if (L == 4) { vec2 g = vec2(9., 9.), p = u*g; float r = floor(p.y); p.x += .5*mod(r,2.) ; vec2 i = vec2(mod(floor(p.x),9.), r), f = fract(p); float h = h21(i), h2 = h21(i+9.); float e = smoothstep(.0,.07,f.x)*smoothstep(1.,.93,f.x); float lip = smoothstep(.0,.10,f.y + (h2-.5)*.06); return vec2(lip*e*(1.05-.72*f.y + .18*h) + .07*pn(u*48.,48.), .15 + .8*h - .25*(1.-e) + .15*pn(u*24.,24.)); }
    if (L == 5) { vec2 g = vec2(10., 8.), p = u*g; vec2 i = vec2(mod(floor(p.x),10.), mod(floor(p.y),8.)), f = fract(p); float h = h21(i); float s = sin(f.x*6.2831853); float prof = .5 + .5*s; prof = f.x < .62 ? sin(f.x/.62*3.14159) : -.35*sin((f.x-.62)/.38*3.14159); float lip = smoothstep(0.,.12,f.y); return vec2(.45 + .42*prof + lip*(.34-.32*f.y) + .08*h, .2+.7*h + .15*pn(u*32.,32.)); }
    if (L == 6) { float w = pq(u*8., vec2(8.)); float a = pq(vec2(u.x*110. + 2.*w, u.y*9.), vec2(110., 9.)), b = pq(vec2(u.x*34., u.y*5.), vec2(34., 5.)), c = pq(vec2(u.x*64., u.y*14.), vec2(64., 14.)); float rw = fract(u.y*3. + .06*pq(vec2(u.x*24., 1.), vec2(24.))); return vec2(a*.4 + b*.35 + c*.25 + .16*(1.-rw)*smoothstep(0.,.14,rw), .22+.4*b+.3*a+.2*c); }
    if (L == 7) { vec2 q = u; q.y += .030*cos(q.x*6.2831853*2.); vec2 g = vec2(9., 9.), p = q*g; float r = floor(p.y); p.x += .5*mod(r,2.); p.y = mod(p.y, 9.); vec2 i = vec2(mod(floor(p.x),9.), floor(p.y)), f = fract(p) - .5; float h = h21(i); vec2 o = (h22(i+4.) - .5)*.10; float d = rbox(f - o, vec2(.44,.42) - .05*h, .16); float e = smoothstep(.03,-.24,d); return vec2(pow(max(e,0.),.55)*(.75+.25*h) + .10*pn(u*64.,64.), mix(.12, .35+.6*h, smoothstep(.02,-.04,d))); }
    if (L == 8) { vec2 p = u*vec2(4.,5.); float r = floor(p.y); p.x += h11(r+2.)*1. ; float c = floor(p.x); vec2 i = vec2(mod(c,4.), r), f = fract(p) - .5; float h = h21(i); vec2 s = vec2(1., .8); float d = rbox(f*s, s*.5 - .022, .05); float e = smoothstep(.01,-.03,d); return vec2(e*(.7+.2*h) + .16*fbm(u*24.,24.,3), mix(.18, .4+.5*h, e) + .2*(fbm(u*8.,8.,3)-.5)); }
    if (L == 9) { float w = worley(u*48.,48.).x; return vec2(.5 - w*.35 + .25*pn(u*8.,8.), .35 + .4*fbm(u*8.,8.,4) + .2*(1.-w)); }
    if (L == 10) { float a = pq(vec2(u.x*70. + 3.*pn(u*8.,8.), u.y*42.), vec2(70., 42.)), b = fbm(u*8.,8.,5), w = worley(u*22.,22.).x; return vec2(a*.45 + b*.35 + (1.-w)*.3, .15 + .5*b + .35*a*(1.-w)); }
    if (L == 11) { vec3 w = worley(u*20.,20.); return vec2(smoothstep(.0,.3,w.y)*.35*step(.45,w.z) + .5*fbm(u*8.,8.,5), .3 + .4*fbm(u*8.+5.,8.,4) + .3*step(.75,w.z)); }
    if (L == 12) { float a = pq(vec2(u.x*20. + 4.*pn(u*6.,6.), u.y*120.), vec2(20., 120.)), b = pq(vec2(u.x*120., u.y*22. + 3.*pn(u*7.,7.)), vec2(120., 22.)); return vec2(max(a, b)*.7 + .3*fbm(u*8.,8.,3), .35 + .6*max(a,b)); }
    vec2 p = fract(u*3.) - .5; float t = (1.-pow(abs(p.x*2.),3.))*(1.-pow(abs(p.y*2.),3.)); float bt = smoothstep(.09,.0,length(abs(p)-.5)); return vec2(t*1.6 - bt*.4, .75 - bt*.6 + .1*pn(u*64.,64.));
  }
  void main(){ vec2 c = H(vUv), x = H(fract(vUv + vec2(px,0.))), y = H(fract(vUv + vec2(0.,px))); vec2 s = (vec2(x.x, y.x) - c.x) / (px * 4.); gl_FragColor = vec4(clamp(s * .12 + .5, 0., 1.), clamp(c.x, 0., 1.), clamp(c.y, 0., 1.)); }`, { L: { value: 0 }, px: { value: 1 / size } });
  rt.texture.anisotropy = 8; return { t: rt.texture, done: ready(renderer, rt, [m]).then(() => { rt.texture.generateMipmaps = false; for (let i = 0; i < N; i++) { m.uniforms.L.value = i; if (i === N - 1) rt.texture.generateMipmaps = true; pass(renderer, m, rt, i); }
    m.dispose(); }) };
}

// ---- top-down maps
const topCam = () => { const c = new THREE.OrthographicCamera(RECT.x0, RECT.x0 + RECT.w, RECT.z0, RECT.z0 + RECT.h, -1, 1); return c; };
// world xz is written straight into clip space, so texture v grows with z
const TOPV = `attribute vec4 a, b; varying vec2 vP; varying vec4 vA, vB; void main(){ vP = position.xy; vA = a; vB = b; vec2 u = (position.xy - vec2(${RECT.x0}., ${RECT.z0}.)) / vec2(${RECT.w}., ${RECT.h}.); gl_Position = vec4(u * 2. - 1., 0., 1.); }`;
function quads() { const p = [], a = [], b = [], idx = []; return { p, add(x0, z0, x1, z1, A, B = [0, 0, 0, 0]) { const k = p.length / 3; p.push(x0, z0, 0, x1, z0, 0, x1, z1, 0, x0, z1, 0); for (let i = 0; i < 4; i++) { a.push(...A); b.push(...B); } idx.push(k, k + 1, k + 2, k, k + 2, k + 3); }, mesh(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(a, 4)); g.setAttribute('b', new THREE.Float32BufferAttribute(b, 4)); g.setIndex(idx); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; const s = new THREE.Scene(); s.add(m); return s; } }; }
const maxMat = (frag, uniforms = {}) => new THREE.ShaderMaterial({ vertexShader: TOPV, fragmentShader: `varying vec2 vP; varying vec4 vA, vB;\n${frag}`, uniforms, depthTest: false, depthWrite: false, side: THREE.DoubleSide, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, toneMapped: false });
export const SD = 5;                                   // distances are stored from -SD to +SD

export function groundMaps(renderer, map, ppu) {
  const W = Math.round(RECT.w * ppu), H = Math.round(RECT.h * ppu), mk = () => new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
  const A = mk(), B = mk(), enc = `float e(float d){ return clamp(d / ${2 * SD}. + .5, 0., 1.); }`;
  // streets: r cobble, g asphalt, b path, a distance from the middle of a tram line
  const seg = quads(), KI = { cobble: 0, asphalt: 1, path: 2, rail: 3 };
  for (const s of map.streets) for (let i = 1; i < s.pts.length; i++) { const [ax, az] = s.pts[i - 1], [bx, bz] = s.pts[i], r = s.w / 2 + SD; seg.add(Math.min(ax, bx) - r, Math.min(az, bz) - r, Math.max(ax, bx) + r, Math.max(az, bz) + r, [ax, az, bx, bz], [s.w / 2, KI[s.kind], 0, 0]); }
  const m1 = maxMat(`${enc} void main(){ vec2 d = vA.zw - vA.xy, q = vP - vA.xy; float t = clamp(dot(q, d) / dot(d, d), 0., 1.), l = length(q - d * t); float s = e(vB.x - l); vec4 o = vec4(0.); if (vB.y < .5) o.r = s; else if (vB.y < 1.5) o.g = s; else if (vB.y < 2.5) o.b = s; else { o.r = s; o.a = clamp(1. - l / 4., 0., 1.); } gl_FragColor = o; }`);
  // pads and water: r water, g green, b paved, a soft (sand, hay, mattress)
  const GI = { water: 0, park: 1, grass: 1, field: 1, square: 2, carpark: 2, step: 2, rooftop: 2, sand: 3, hay: 3, mattress: 3 };
  const pm = maxMat(`${enc} uniform vec2 pts[64]; uniform int n; uniform float ch; void main(){ float d = 1e9, s = 1.; for (int i = 0; i < 64; i++) { if (i >= n) break; int j = i == 0 ? n - 1 : i - 1; vec2 v = pts[i], w = pts[j], ed = w - v, q = vP - v; vec2 b = q - ed * clamp(dot(q, ed) / max(dot(ed, ed), 1e-6), 0., 1.); d = min(d, dot(b, b)); bvec3 c = bvec3(vP.y >= v.y, vP.y < w.y, ed.x * q.y > ed.y * q.x); if (all(c) || all(not(c))) s = -s; }
    float k = e(-s * sqrt(d)); gl_FragColor = vec4(ch < .5 ? k : 0., ch > .5 && ch < 1.5 ? k : 0., ch > 1.5 && ch < 2.5 ? k : 0., ch > 2.5 ? k : 0.); }`, { pts: { value: Array.from({ length: 64 }, () => new THREE.Vector2()) }, n: { value: 0 }, ch: { value: 0 } });
  let first = true; const poly = (pts, ch) => { const q = quads(), xs = pts.map(p => p[0]), zs = pts.map(p => p[1]); q.add(Math.min(...xs) - SD, Math.min(...zs) - SD, Math.max(...xs) + SD, Math.max(...zs) + SD, [0, 0, 0, 0]); pts.slice(0, 64).forEach((p, i) => pm.uniforms.pts.value[i].set(p[0], p[1])); pm.uniforms.n.value = Math.min(64, pts.length); pm.uniforms.ch.value = ch; const s = q.mesh(pm); pass(renderer, null, B, 0, s, topCam(), first); first = false; s.children[0].geometry.dispose(); };
  // nearest-sampled id of the pad type, painted a little wider than the pad
  const C = new THREE.WebGLRenderTarget(RECT.w, RECT.h, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), idq = quads(), T = PADID;
  for (const p of map.pads) { const c = Math.cos(p.yaw), s = Math.sin(p.yaw), r = Math.hypot(p.w, p.l) / 2 + 3; idq.add(p.x - r, p.z - r, p.x + r, p.z + r, [p.x, p.z, c, s], [p.w / 2 + 2, p.l / 2 + 2, T[p.type] || 1, 0]); }
  const m = new THREE.ShaderMaterial({ vertexShader: TOPV, fragmentShader: 'varying vec2 vP; varying vec4 vA, vB; void main(){ vec2 r = vP - vA.xy, l = abs(vec2(r.x * vA.z - r.y * vA.w, r.x * vA.w + r.y * vA.z)); if (l.x > vB.x || l.y > vB.y) discard; gl_FragColor = vec4(vB.z / 16., 0., 0., 1.); }', side: THREE.DoubleSide, depthTest: false, toneMapped: false });
  const done = ready(renderer, A, [m1, pm, m]).then(() => {
    let sc = seg.mesh(m1); pass(renderer, null, A, 0, sc, topCam(), true); sc.children[0].geometry.dispose(); m1.dispose();
    for (const w of map.water) poly(w.poly, 0); for (const p of map.pads) poly(p.poly, GI[p.type] ?? 2); pm.dispose();
    sc = idq.mesh(m); pass(renderer, null, C, 0, sc, topCam(), true); sc.children[0].geometry.dispose(); m.dispose(); });
  return { A: A.texture, B: B.texture, C: C.texture, done };
}
export const PADID = { square: 1, carpark: 2, step: 3, rooftop: 4, park: 5, grass: 6, field: 7, sand: 8, hay: 9, mattress: 10, water: 11 };

// Light pools. Every lamp throws light that houses block, so alleys stay dark and corners glow.
export function lampMap(renderer, map, lamps, ppu, steps, groundY) {
  const W = Math.round(RECT.w * ppu), H = Math.round(RECT.h * ppu), occ = new THREE.WebGLRenderTarget(RECT.w * 2, RECT.h * 2, { depthBuffer: false }), out = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, type: THREE.HalfFloatType });
  let q = quads(); for (const b of map.buildings) { const r = Math.hypot(b.w, b.d) / 2 + 1; q.add(b.x - r, b.z - r, b.x + r, b.z + r, [b.x, b.z, Math.cos(b.yaw), Math.sin(b.yaw)], [b.w / 2 - 0.25, b.d / 2 - 0.25, b.h, 0]); }
  const q0 = q, m0 = maxMat('void main(){ vec2 r = vP - vA.xy, l = abs(vec2(r.x * vA.z - r.y * vA.w, r.x * vA.w + r.y * vA.z)); if (l.x > vB.x || l.y > vB.y) discard; gl_FragColor = vec4(1.); }');
  q = quads(); for (const l of lamps) { const r = l.r || 13; q.add(l.x - r, l.z - r, l.x + r, l.z + r, [l.x, l.z, r, l.h || 4.2], l.c || [1, .56, .20, l.k || 1]); }
  const m = new THREE.ShaderMaterial({ vertexShader: TOPV, uniforms: { occ: { value: occ.texture } }, fragmentShader: `varying vec2 vP; varying vec4 vA, vB; uniform sampler2D occ;
    void main(){ vec2 r = vP - vA.xy; float d = length(r) / vA.z; if (d >= 1.) discard; float f = 1.45 / (1. + pow(length(r) / (vA.z * .2), 2.)) * pow(1. - d * d, 2.); float s = 1.; for (int i = 1; i < ${steps}; i++) { vec2 p = mix(vP, vA.xy, float(i) / ${steps}.); s -= texture2D(occ, (p - vec2(${RECT.x0}., ${RECT.z0}.)) / vec2(${RECT.w}., ${RECT.h}.)).r * 3.2 / ${steps}.; }
      gl_FragColor = vec4(vB.rgb * vB.w * f * max(s, .03), 0.); }`, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, toneMapped: false });
  // the ground's own height rides along in alpha
  const nx = 68, nz = 216, g = new THREE.PlaneGeometry(RECT.w, RECT.h, nx, nz), P = g.attributes.position, a = new Float32Array(P.count * 4); for (let i = 0; i < P.count; i++) { const x = P.getX(i) + RECT.x0 + RECT.w / 2, z = P.getY(i) + RECT.z0 + RECT.h / 2; P.setXY(i, x, z); a[i * 4] = groundY(x, z); }
    g.setAttribute('a', new THREE.BufferAttribute(a, 4)); g.setAttribute('b', new THREE.BufferAttribute(new Float32Array(P.count * 4), 4)); const hm = new THREE.ShaderMaterial({ vertexShader: TOPV, fragmentShader: 'varying vec4 vA; void main(){ gl_FragColor = vec4(0., 0., 0., vA.x); }', side: THREE.DoubleSide, depthTest: false, depthWrite: false }), me = new THREE.Mesh(g, hm), hs = new THREE.Scene(); me.frustumCulled = false; hs.add(me);
  return { t: out.texture, done: ready(renderer, out, [m0, m, hm]).then(() => {
    let sc = q0.mesh(m0); pass(renderer, null, occ, 0, sc, topCam(), true); sc.children[0].geometry.dispose(); m0.dispose(); pass(renderer, null, out, 0, hs, topCam(), true); g.dispose(); hm.dispose();
    sc = q.mesh(m); pass(renderer, null, out, 0, sc, topCam()); sc.children[0].geometry.dispose(); m.dispose(); occ.dispose(); }) };
}

// The print of a sock: heel, arch, ball, five toes. Big toe on the inner side. Stored as a distance.
export function footTexture(renderer) {
  const rt = new THREE.WebGLRenderTarget(300, 500, { depthBuffer: false, type: THREE.HalfFloatType });
  const m = fs(`varying vec2 vUv; float el(vec2 p, vec2 c, vec2 r){ p -= c; float k0 = length(p / r), k1 = length(p / (r * r)); return k0 * (k0 - 1.) / max(k1, 1e-4); }
    float sm(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
    void main(){ vec2 p = (vUv - .5) * vec2(30., 50.); float d = el(p, vec2(-.1, -11.6), vec2(4.9, 5.4)); d = sm(d, el(p, vec2(2.0, -3.4), vec2(3.3, 8.6)), 3.2); d = sm(d, el(p, vec2(.3, 4.6), vec2(7.2, 5.4)), 3.4);
      float t = el(p, vec2(-4.6, 13.3), vec2(3.0, 3.7)); t = min(t, el(p, vec2(-.2, 14.4), vec2(1.55, 2.6))); t = min(t, el(p, vec2(3.0, 13.2), vec2(1.45, 2.3))); t = min(t, el(p, vec2(5.75, 11.3), vec2(1.35, 2.0))); t = min(t, el(p, vec2(7.9, 8.7), vec2(1.2, 1.7)));
      d = sm(d, t, .35); gl_FragColor = vec4(clamp((d + 6.) / 16., 0., 1.)); }`);
  return { t: rt.texture, done: ready(renderer, rt, [m]).then(() => { pass(renderer, m, rt); m.dispose(); }) };
}
