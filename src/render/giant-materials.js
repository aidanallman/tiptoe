// Yarn, skin, corduroy, hair, eyes. Everything the giant is made of.
// One light model on top of three's: moon rim from behind, a soft storybook fill on the face,
// warm street light from below, and night haze that thickens with height.

// A tile of 4 x 4 knit stitches: rg = slope, b = height, a = fibre shade. Drawn once at start.
export function knitTexture(THREE, size = 512) {
  const N = 4, H = new Float32Array(size * size), F = new Float32Array(size * size), px = size / N;
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const ns = (x, y, w) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, m = v => ((v % w) + w) % w, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); const a = hash(m(i), m(j)), b = hash(m(i + 1), m(j)), c = hash(m(i), m(j + 1)), d = hash(m(i + 1), m(j + 1)); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const R = 0.265, LEN = 1.42;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x + 0.5) / px, v = (y + 0.5) / px, cu = Math.floor(u), fu = u - cu; let best = 0.0, shade = 0.5;
    const side = fu < 0.5 ? -1 : 1, ax = side < 0 ? 0.5 - fu : fu - 0.5; // distance from the middle of the V
    for (let r = Math.floor(v) - 2; r <= Math.floor(v) + 1; r++) {
      const jx = (hash(cu + 9, ((r % N) + N) % N) - 0.5) * 0.05, t = (v - r) / LEN; if (t < -0.15 || t > 1.15) continue;
      const cx = 0.10 + 0.27 * Math.pow(Math.max(t, 0), 0.8) + jx, slope = 0.27 / LEN, d = (ax - cx) / Math.sqrt(1 + slope * slope), rad = R * (0.86 + 0.2 * Math.sin(Math.min(Math.max(t, 0), 1) * Math.PI));
      if (Math.abs(d) > rad) continue; const end = Math.min(1, Math.min((t + 0.15) / 0.2, (1.15 - t) / 0.2));
      const prof = Math.sqrt(1 - (d / rad) ** 2), z = 0.30 + 0.34 * Math.sin((t * 0.9 + 0.12) * Math.PI) - 0.10 * t, h = (z + prof * 0.36) * Math.sqrt(Math.max(end, 0));
      if (h > best) { const ply = Math.sin((t * 3.4 + side * d / rad * 0.42) * Math.PI * 2); const fib = ns(u * 14 + side * v * 6, v * 9 - side * u * 5, 1e6) - 0.5; best = h + ply * 0.028 * prof; shade = 0.5 + ply * 0.20 * prof + fib * 0.35; }
    }
    H[y * size + x] = best; F[y * size + x] = shade;
  }
  const D = new Uint8Array(size * size * 4), w = v => (v + size) % size, c8 = v => Math.max(0, Math.min(255, Math.round(v)));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, k = px * 0.5; const dx = (H[y * size + w(x + 1)] - H[y * size + w(x - 1)]) * k, dy = (H[w(y + 1) * size + x] - H[w(y - 1) * size + x]) * k; D[i * 4] = c8(127.5 + dx * 26); D[i * 4 + 1] = c8(127.5 + dy * 26); D[i * 4 + 2] = c8(H[i] * 255); D[i * 4 + 3] = c8(F[i] * 255); }
  const t = new THREE.DataTexture(D, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

const COMMON = /* glsl */`
uniform float uSnow, uTime, uHazeAmt, uRim, uFuzz, uPupil, uWide, uBlush, uTeeth, uTongue, uWet;
uniform vec3 uMoonDir, uMoonCol, uFillDir, uFillCol, uHazeCol, uCity;
uniform sampler2D uKnit;
uniform vec3 uEyeC[2];
varying vec4 vK1, vK2, vM; varying vec3 vRest, vWp; float gHairS;
float hash3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); 
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y), mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
#define STW 52.
float cableH(vec2 q) { // two ropes trading places; q.x across (-1..1), q.y along
  float a = q.y * 3.14159, s = sin(a) * .50, c = cos(a); float r1 = 1. - pow(abs(q.x - s) / .43, 2.), r2 = 1. - pow(abs(q.x + s) / .43, 2.);
  float h1 = sqrt(max(r1, 0.)) * (.72 + .28 * c) , h2 = sqrt(max(r2, 0.)) * (.72 - .28 * c); return max(h1, h2); }
struct Yarn { vec2 uv; vec2 gx; vec2 gy; vec2 slope; float h; float f; float far; };
// cylinder coordinates without a seam: pick whichever derivative does not jump
Yarn yarn(vec3 k, float count, float row) {
  Yarn y; float a = atan(k.x, k.y) / 6.2831853, b = fract(a + 1.) ; vec2 v = vec2(a, k.z / row);
  float ax = dFdx(a), ay = dFdy(a), bx = dFdx(b), by = dFdy(b);
  y.gx = vec2((abs(ax) < abs(bx) ? ax : bx) * count, dFdx(v.y)); y.gy = vec2((abs(ay) < abs(by) ? ay : by) * count, dFdy(v.y));
  y.uv = vec2((a + 1.) * count, v.y); vec4 t = textureGrad(uKnit, y.uv * .25, y.gx * .25, y.gy * .25);
  y.slope = (t.rg * 255. - 127.5) / 26.; y.h = t.b; y.f = t.a; y.far = smoothstep(.12, .75, max(length(y.gx), length(y.gy))); return y;
}
vec3 bumpBy(vec3 N, vec3 pos, vec2 gx, vec2 gy, vec2 slope) { // slope in height per uv unit
  vec3 q0 = dFdx(pos), q1 = dFdy(pos), q1p = cross(q1, N), q0p = cross(N, q0);
  vec3 T = q1p * gx.x + q0p * gy.x, B = q1p * gx.y + q0p * gy.y; float d = max(dot(T, T), dot(B, B)); float s = d == 0. ? 0. : inversesqrt(d);
  return normalize(N - (T * slope.x + B * slope.y) * s);
}
`;

// Loose fibres: a thin skin just outside the wool, thrown away everywhere except where it catches the edge
const FUZZ = /* glsl */`{ float nv = abs(dot(gN, normalize(vViewPosition))), fz = vnoise(vRest * vec3(7., 11., 7.)) * .5 + vnoise(vRest * 19.) * .35 + vnoise(vRest * 41.) * .15; if (nv > .66 || fz < .50 + .26 * nv || vM.w > .5) discard; }\n`;

// kind: { color: glsl that sets diffuseColor/roughness helpers and `bump`, light: glsl that edits outgoingLight }
export function dress(THREE, U, { color, light = '', rough = 0.9, side, defines = {}, name, shell = 0, wind = '', snow = '' }) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: rough, metalness: 0, side: side ?? THREE.FrontSide }); m.name = name;
  m.customProgramCacheKey = () => 'giant-' + name; m.defines = { ...m.defines, ...defines };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uGust, uTime; attribute vec4 k1, k2, mk; varying vec4 vK1, vK2, vM; varying vec3 vRest, vWp;`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvK1 = k1 * vec4(2., 2., 100., 100.); vK2 = k2 * vec4(2., 2., 100., 100.); vM = mk; vRest = position; vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    if (wind) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nif (abs(uGust) > .004) { float w = ${wind}; transformed.x += uGust * w * (.9 + .55 * sin(uTime * 17. + position.y * .55 + position.z * .3)); transformed.y += abs(uGust) * w * .35 * sin(uTime * 23. + position.x * .5); }`);
    if (snow) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nif (uSnow > .01) { vec3 sn = inverseTransformDirection(normalize(vNormal), viewMatrix); float k = smoothstep(.40, .74, sn.y + (vnoise(vRest * 1.3) - .5) * .7 + (vnoise(vRest * 5.) - .5) * .3) * uSnow * ${snow}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .70, .78), k * .92); }`);
    if (shell) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed += normal * ${shell.toFixed(3)};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + COMMON)
      .replace('#include <color_fragment>', `float gAO = vM.x, gSheen = 0., gSSS = 0., gRimK = 1.; vec3 gScat = vec3(0.); vec2 bSlope = vec2(0.), bGx = vec2(0.), bGy = vec2(0.); vec3 gN = normalize(vNormal);\n${shell ? FUZZ : ''}${color}${shell ? 'bSlope *= 0.; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.4))) , .1) * .95; gSheen = .5; gAO = 1.; gRimK = .22;' : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nif (dot(bSlope, bSlope) > 0.) normal = bumpBy(normal, -vViewPosition, bGx, bGy, bSlope);`)
      .replace('#include <opaque_fragment>', /* glsl */`{
        vec3 Nw = inverseTransformDirection(normal, viewMatrix), Ng = inverseTransformDirection(normalize(vNormal), viewMatrix), Vw = normalize(cameraPosition - vWp);
        vec3 alb = diffuseColor.rgb; float ndv = saturate(dot(Nw, Vw)), fres = pow(1. - saturate(dot(normalize(Nw + Ng), Vw)), 2.6);
        outgoingLight *= mix(1., gAO, .75);
        float wrap = saturate(dot(Nw, uFillDir) * .62 + .38);
        outgoingLight += alb * uFillCol * wrap * wrap * gAO + alb * uFillCol * gScat * saturate(dot(Nw, uFillDir) * .5 + .62) * (1. - wrap) * gAO;
        outgoingLight += alb * uCity * saturate(.45 - .75 * Nw.y) * (.78 * exp(-max(vWp.y, 0.) * .026) + .30) * mix(.35, 1., gAO);
        float back = saturate(dot(Nw, uMoonDir) * .75 + .42), edge = fres * back * mix(.16, 1., smoothstep(-.25, .65, dot(-Vw, uMoonDir))); // a rim needs the moon behind him, not behind us
        outgoingLight += uMoonCol * uRim * edge * gRimK * mix(alb, vec3(1.), .42) * mix(.35, 1., gAO);
        outgoingLight += uMoonCol * alb * gSheen * pow(1. - ndv, 2.) * (.10 + .35 * back) * mix(.35, 1., smoothstep(-.25, .65, dot(-Vw, uMoonDir)));
        ${light}
        float hz = smoothstep(38., 128., vWp.y) * uHazeAmt; outgoingLight = mix(outgoingLight, uHazeCol * (1. + .5 * edge), hz);
      }
      #include <opaque_fragment>`);
  }; return m;
}

export const KNIT_JUMPER = /* glsl */`
{
  float slv = smoothstep(-.12, .12, vK1.w), col = step(.5, vK2.w * step(vK1.w, 0.));
  float cuff = smoothstep(28.4, 29.2, vK2.z) * slv, hem = (1. - smoothstep(47.6, 48.6, vK1.z)) * (1. - slv), rib = max(max(cuff, hem), col);
  Yarn t = yarn(vK1.xyz, STW, 1.75), a = yarn(vK2.xyz, 24., 1.75), y = t; if (slv > .5) y = a;
  float n = vnoise(vRest * .35) * .6 + vnoise(vRest * 1.3) * .4;
  vec3 base = mix(vec3(.620,.236,.016), vec3(.750,.335,.036), n); vec2 sl = y.slope * .60; float h = y.h, dark = 1.;
  // ribbing
  float rp = cos(y.uv.x * 3.14159); if (rib > 0.) { sl.x += -sin(y.uv.x * 3.14159) * 1.25 * rib; dark *= mix(1., .52 + .48 * smoothstep(-.9, .5, rp), rib); }
  // cables down the front: a fat one in the middle, thin ones beside it
  float ang = atan(vK1.x, vK1.y) * 57.2958, front = (1. - slv) * (1. - rib) * smoothstep(80.5, 78., vK1.z);
  if (front > 0.) for (int i = -1; i <= 1; i++) { float w = i == 0 ? 14. : 8.5, c0 = float(i) * 31.; vec2 q = vec2((ang - c0) / w, vK1.z / (i == 0 ? 6.6 : 4.2));
    if (abs(q.x) < 1.25) { float e = .04, ch = cableH(q), m = smoothstep(1.22, 1.02, abs(q.x)) * front; float cx = (cableH(q + vec2(e, 0.)) - cableH(q - vec2(e, 0.))) / (2. * e), cy = (cableH(q + vec2(0., e)) - cableH(q - vec2(0., e))) / (2. * e);
      float gut = smoothstep(.0, .45, ch); sl.x += clamp(cx * (360. / STW) / w * 2.1, -2.6, 2.6) * m; sl.y += clamp(cy * .55, -2., 2.) * m; dark *= mix(1., .36 + .72 * gut, m); } }
  float seam = exp(-pow(vK1.w / .55, 2.)) * smoothstep(.2, .6, 1. - col); dark *= 1. - .35 * seam * (.6 + .4 * sin(y.uv.y * 6.2831));
  float cav = mix(smoothstep(.10, .74, h), .62, y.far * .8);
  diffuseColor.rgb = base * mix(.30, 1.14, cav) * mix(.86, 1.14, y.f) * dark; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02,.80,.62), (1. - cav) * .5);
  gAO *= mix(.72, 1., cav); bSlope = sl * (1. - .55 * y.far); bGx = y.gx; bGy = y.gy; gSheen = 1.1; }`;

export const KNIT_SOCK = /* glsl */`{
  float side = vK1.w, v = vK1.z, tail = vM.w; Yarn y = yarn(vK1.xyz, 40., .74);
  // stripes follow the knitted rows, with the little jog where a new colour begins
  float jog = (atan(vK1.x, vK1.y) / 6.2831853 + .5) * .74, vv = v + jog - 1.2, per = 6.4, s = fract(vv / per);
  float aa = max(fwidth(vv) / per, .012), red = smoothstep(.0, aa, s) * (1. - smoothstep(.5, .5 + aa, s));
  float foot = 0., heel = smoothstep(.03, .0, length(vec2((v - 24.) / 7., vK1.y + .95)) - .70); red = mix(red, 1., smoothstep(45.6, 45.75, v)); red *= 1. - smoothstep(43.6, 43.75, v) * (1. - smoothstep(45.6, 45.75, v)); red = max(red, heel);
  float n = vnoise(vRest * .9); vec3 cr = mix(vec3(.80,.72,.57), vec3(.93,.87,.73), n), rd = mix(vec3(.56,.050,.042), vec3(.74,.095,.070), n), base = mix(cr, rd, red);
  vec2 sl = y.slope * .62; float h = y.h, dark = 1.;
  // the darn: somebody's gran, blue wool, a proper woven patch on the right foot
  vec2 d = side < 0. ? vec2(atan(vK1.x, vK1.y) * 4.6 - 1.4, v - 33.6) : vec2(99.); float pr = max(abs(d.x) - 2.1, abs(d.y) - 2.3) + .35 * (vnoise(vec3(d * 1.6, 3.)) - .5); float patch_ = smoothstep(.10, -.05, pr);
  if (patch_ > 0.) { vec2 c = d * 2.6; float ov = step(.5, fract((floor(c.x) + floor(c.y)) * .5)); vec2 f = fract(c) - .5; float bh = ov > .5 ? 1. - abs(f.y) * 1.7 : 1. - abs(f.x) * 1.7; vec3 bc = mix(vec3(.20,.36,.47), vec3(.33,.52,.60), n) * mix(.35, 1.1, smoothstep(.05, .8, bh)) * (.9 + .2 * sin((ov > .5 ? c.x : c.y) * 18.)); base = mix(base, bc, patch_); h = mix(h, .5 + bh * .4, patch_); sl = mix(sl, (ov > .5 ? vec2(0., -sign(f.y)) : vec2(-sign(f.x), 0.)) * .5, patch_); }
  dark *= 1. - .45 * smoothstep(.45, .0, abs(pr)) * step(0., pr) * step(pr, .45);
  // worn thin round the hole
  float worn = vM.y * (1. - tail); base = mix(base, base * vec3(1.25,1.15,1.1) + .03, worn * .55);
  float cav = mix(smoothstep(.10, .74, h), .62, y.far * .8); if (tail > .5) { cav = .85; sl = vec2(0.); base = mix(vec3(.74,.10,.075), vec3(.93,.87,.73), step(.5, fract(vRest.x * 3.7))); }
  diffuseColor.rgb = base * mix(.24, 1.12, cav) * mix(.80, 1.2, y.f) * dark * (1. - .35 * uWet * vM.z);
  gAO *= mix(.68, 1., cav); bSlope = sl * (1. - .55 * y.far); bGx = y.gx; bGy = y.gy; gSheen = 1.3; }`;

export const CORDUROY = /* glsl */`{
  float a = atan(vK1.x, vK1.y) / 6.2831853, b = fract(a + 1.), ax = abs(dFdx(a)) < abs(dFdx(b)) ? dFdx(a) : dFdx(b), ay = abs(dFdy(a)) < abs(dFdy(b)) ? dFdy(a) : dFdy(b); float c = 44.;
  float cuff = vM.y, far = smoothstep(.2, .9, length(vec2(ax, ay)) * c), w = cos(a * c * 6.2831853), n = vnoise(vRest * .5) * .6 + vnoise(vRest * vec3(4., .8, 4.)) * .4;
  vec3 base = mix(vec3(.052,.070,.108), vec3(.095,.122,.175), n); base = mix(base, base * 1.75 + vec3(.012,.012,.012), cuff);
  float hem = cuff * smoothstep(.16, .06, abs(vK1.z - 23.0)) * step(.35, fract(a * c * .75));
  diffuseColor.rgb = base * mix(1., mix(.55, 1.2, smoothstep(-.9, .4, w)), 1. - far * .8); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.50,.30), hem * .8);
  bSlope = vec2(-sin(a * c * 6.2831853) * .8 * (1. - far) * mix(1., .4, cuff), 0.); bGx = vec2(ax * c, dFdx(vK1.z)); bGy = vec2(ay * c, dFdy(vK1.z)); gSheen = .9; }`;

export const SKIN = /* glsl */`{
  float n = vnoise(vRest * 1.7) * .5 + vnoise(vRest * 5.) * .5, bl = saturate(vM.y * (1. + uBlush * .7) + uBlush * .15), nail = step(.4, vM.w) * step(vRest.y, 40.), lash = vM.w * step(80., vRest.y);
  vec3 base = mix(vec3(.840,.500,.350), vec3(.895,.575,.412), n); base = mix(base, vec3(.840,.300,.235), bl * .66);
  vec2 fq = vec2(abs(vRest.x) - 9.4, vRest.y - 96.6); vec3 cell = vec3(floor(vRest.xy * 1.05), 1.); vec2 fo = fract(vRest.xy * 1.05) - .5 - (vec2(hash3(cell), hash3(cell + 7.)) - .5) * .6;
  float fr = step(.52, hash3(cell + 3.)) * smoothstep(.24, .10, length(fo)) * smoothstep(5.2, 2.6, length(fq * vec2(.8, 1.1))) * step(8., vRest.z) * step(lash, .01); base = mix(base, vec3(.52,.235,.150), fr * .62);
  base = mix(base, vec3(.93,.70,.62), nail * .7); base = mix(base, vec3(.105,.050,.045), smoothstep(.55, .92, lash)); 
  diffuseColor.rgb = base * mix(.74, 1., step(70., vRest.y)); gScat = vec3(.42,.15,.10); gRimK = mix(.9, .05, smoothstep(.1, .5, lash)); gAO *= mix(1., .45, nail * 0.); }`;
export const SKIN_LIGHT = /* glsl */`
  outgoingLight += alb * vec3(1., .30, .16) * uMoonCol * (vM.z * 1.05 * saturate(dot(-Vw, uMoonDir) * .6 + .5) + .06 * pow(1. - ndv, 1.6)) * gAO;
  outgoingLight += uFillCol * .16 * pow(saturate(dot(Nw, normalize(uFillDir + Vw))), 26.) * gAO;`;

export const HAIR = /* glsl */`{
  vec2 cs = normalize(vK1.xy + 1e-4); float brow = step(.9, vM.w), nest = step(.3, vM.w) * (1. - brow); vec3 q = vec3(cs, vK1.z * .05);
  float s1 = vnoise(q * vec3(5., 5., 3.) + 7.), s2 = vnoise(q * vec3(15., 15., 5.)), s3 = vnoise(q * vec3(38., 38., 9.)), far = smoothstep(.05, .30, length(fwidth(vRest))); float st = .5 + ((mix(s2, .5, far * .5) - .5) * .16 + (mix(s3, .5, far) - .5) * .42) * .75;
  vec3 base = mix(vec3(.190,.076,.030), vec3(.390,.172,.068), saturate(.5 + (st - .5) * .42 + (vM.z - .5) * .30)); base = mix(base, vec3(.50,.255,.115), vM.y * vM.y * .55); base = mix(base, base * .72, brow);
  base = mix(base, base * vec3(1.25,1.15,.95), nest * .6); diffuseColor.rgb = base * mix(.92, 1.05, smoothstep(.22, .75, st)); gAO = gAO * mix(gAO, 1., .4); gHairS = st; gSheen = .9; gRimK = mix(.55, 1.45, st) * (1. - .92 * smoothstep(.06, .22, fwidth(dot(gN, normalize(vViewPosition))))); }`;          // where one lock turns away within a pixel or two the moon would draw a hard white line
export const HAIR_LIGHT = /* glsl */`outgoingLight += alb * uFillCol * .55 * pow(saturate(Nw.y * .6 + .4), 2.) * gAO * mix(.5, 1.3, gHairS);`;

export const PROPS = /* glsl */`{ gAO = vK1.w; float n = vnoise(vRest * 3.) ; diffuseColor.rgb = pow(vM.rgb, vec3(2.0)) * (.86 + .28 * n); gSheen = .15; gRimK = .4; }`; // small things: a full moon rim would swallow their colour;

export const EYE = /* glsl */`{
  vec3 d = normalize(vK1.xyz); float r = acos(clamp(d.z, -1., 1.)), an = atan(d.y, d.x), ir = .66 + .02 * uWide, pu = ir * uPupil; gAO = 1.;
  vec3 wh = mix(vec3(.90,.88,.84), vec3(.86,.62,.56), smoothstep(.75, 1.5, r)); float fib = vnoise(vec3(an * 7., r * 5., 2.)) * .5 + vnoise(vec3(an * 19., r * 3., 5.)) * .5;
  vec3 irc = mix(vec3(.075,.040,.024), vec3(.40,.205,.075), smoothstep(-.7, .9, -d.y / max(r, .01)) * .75 + fib * .35) ; float aa = fwidth(r) + .004;
  irc = mix(irc, vec3(.020,.012,.012), smoothstep(ir - .13, ir - .01, r)); irc = mix(vec3(.010,.007,.010), irc, smoothstep(pu - aa, pu + .035 + aa, r)); vec3 c = mix(irc, wh, smoothstep(ir - aa, ir + aa, r));
  diffuseColor.rgb = c; gRimK = .25; }`;
export const EYE_LIGHT = /* glsl */`{
  vec3 e = normalize(vWp - uEyeC[vK1.w > 0. ? 0 : 1]); float hi = dot(e, normalize(Vw + vec3(-.36, .46, 0.))), lo = dot(e, normalize(Vw + vec3(.34, -.36, 0.)));
  outgoingLight *= mix(.42, 1., smoothstep(.75, -.2, Ng.y)); outgoingLight = mix(outgoingLight, vec3(1.25, 1.32, 1.4), smoothstep(.978, .985, hi)); outgoingLight += vec3(.32,.36,.42) * smoothstep(.986, .996, lo) * .7; }`;

export const MOUTH = /* glsl */`{
  gAO = 1.; float lip = step(.5, vM.w); vec2 q = vK1.xy; // q.x across 0..1, q.y 0 bottom .. 1 top
  vec3 ins = mix(vec3(.090,.018,.022), vec3(.25,.045,.045), smoothstep(.55, 0., q.y)); float tn = smoothstep(.36, .30, length((q - vec2(.5, .02)) * vec2(.9, 1.2))) * uTongue; ins = mix(ins, vec3(.62,.19,.18), tn);
  float edge = vK1.z, top = vK1.w; float tx = q.x * 9. ; float gap = smoothstep(.02, .10, abs(fract(tx) - .5) * -1. + .5);
  float th = uTeeth * smoothstep(-.02, .02, top - (1. - .55 * min(uTeeth, 1.))) ; vec3 tc = vec3(.90,.87,.78) * mix(.45, 1., gap); ins = mix(ins, tc, saturate(th));
  diffuseColor.rgb = mix(ins, vec3(.72,.36,.275), lip); gSheen = 0.; gRimK = lip; }`;
