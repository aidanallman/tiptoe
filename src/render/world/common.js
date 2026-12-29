// Shared light and air. One set of uniforms, one block of GLSL, used by every surface in the city and by the giant.
import * as THREE from 'three';

export const RECT = { x0: -270, z0: -290, w: 540, h: 1720 };        // what the baked top-down maps cover
export const ACT = 260;                                               // size of the live window that follows the action
const v2 = (x = 0, y = 0) => new THREE.Vector2(x, y), v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v4 = (x = 0, y = 0, z = 0, w = 0) => new THREE.Vector4(x, y, z, w);

// kind: clear, snow or storm. The weather is written into the shaders only on the nights that have it, so a clear night compiles exactly what it always did.
export function makeUniforms(kind = 'clear') {
  const U = {
    wFlash: { value: 0 }, wWind: { value: 0 }, wCloud: { value: v2() }, wBolt: { value: v2() },
    wT: { value: 0 }, wLampTex: { value: null }, wGlowTex: { value: null }, wMistTex: { value: null }, wNoise: { value: null }, wMat: { value: null },
    wAct: { value: v4(0, 0, 1 / ACT, 0) },                            // x0, z0, 1/size
    wMoonDir: { value: v3(-0.70, 0.58, -0.56).normalize() },          // where the light comes from
    wMoonVis: { value: v3(-0.17, 0.19, -1).normalize() },            // where the moon is drawn, lower and more central
    wMistAmt: { value: 1 }, wHazeAmt: { value: 1 }, wLampAmt: { value: 1 }, wWarm: { value: 0 },
    wFoot: { value: null }, wDrop: { value: v4(0, 0, 1, 0) }, wDropB: { value: v4(0, 0, 1, 0) }, wHits: { value: Array.from({ length: 6 }, () => v4(0, 0, -1, 0)) },
    wCaught: { value: v4(0, 0, -1, 0) }, wFocus: { value: v4() }, wReach: { value: v4(0, 0, 27, 25) }, wRip: { value: [v4(), v4(), v4()] },                              // centre and radius of the big wave
    wBld: { value: null }, wBreath: { value: 0 }, wEar: { value: v4() }, wHush: { value: v4() }, wSkyH: { value: v3(.0105, .0350, .0550) }, wSkyZ: { value: v3(.0020, .0078, .0168) }, wDawn: { value: 0 }, wHome: { value: 0 }, wGlitch: { value: 0 }, wWire: { value: v4() }, wPal: { value: v2() },
  };
  Object.defineProperty(U, 'kind', { value: kind, enumerable: false }); return U;
}

export const AIR = /* glsl */`
uniform highp float wT; uniform sampler2D wLampTex, wGlowTex, wMistTex, wNoise; uniform vec4 wAct, wCaught; uniform vec3 wMoonDir, wMoonVis; uniform float wMistAmt, wHazeAmt, wLampAmt, wWarm; uniform vec4 wFocus, wReach, wRip[3], wHush; uniform vec3 wSkyH, wSkyZ; uniform float wDawn, wFlash;
#ifndef saturate
#define saturate(a) clamp(a, 0., 1.)
#endif
float wSq(float x) { return x * x; }
vec3 wSky(vec3 rd) {                       // the sky as light: used for haze, reflections and the dome itself
  float y = max(rd.y, 0.), m = max(dot(normalize(vec3(rd.x, rd.y * .8, rd.z)), normalize(vec3(wMoonVis.x, wMoonVis.y * .8, wMoonVis.z))), 0.);
  vec3 c = mix(wSkyH, wSkyZ, 1. - exp(-y * mix(3.4, 5.2, wDawn)));
  c += vec3(.046, .084, .098) * pow(m, 5.) * exp(-y * 1.6) * .60 * (1. - .75 * wDawn) + vec3(.30, .38, .40) * pow(m, 34.) * .20 * (1. - .8 * wDawn);
  if (wDawn > .001) { float bk = saturate(-normalize(vec3(rd.x, 0., rd.z + 1e-4)).z * .5 + .5); c += (vec3(.40, .115, .062) * exp(-y * 6.5) * .60 + vec3(1.45, .60, .13) * exp(-y * 13.) * wDawn * .95) * wDawn * wDawn * pow(bk, 5.); }          // first gold, behind him
  c += vec3(.30, .36, .56) * wFlash * exp(-y * 1.5) * (.55 + .45 * saturate(-rd.z));
  return c;
}
vec4 wLampG(vec2 p) { vec2 u = (p - vec2(${RECT.x0}., ${RECT.z0}.)) / vec2(${RECT.w}., ${RECT.h}.); vec4 l = texture2D(wLampTex, u); l.rgb *= wLampAmt; return l; }   // a: how high the ground is here
float wHushAt(vec2 p) { vec2 r = p - wHush.xy; return wHush.z * exp(-dot(r, r) * .00085); }          // the hush after a silent landing: lamps lean in, mist lies down
vec3 wLamp(vec2 p) { return wLampG(p).rgb; }
vec3 wGlow(vec2 p) { vec2 u = (p - wAct.xy) * wAct.z; vec2 e = smoothstep(vec2(.5), vec2(.44), abs(u - .5)); return texture2D(wGlowTex, u).rgb * e.x * e.y; }
float wMist(vec2 p) { vec2 u = (p - wAct.xy) * wAct.z; vec2 e = smoothstep(vec2(.5), vec2(.42), abs(u - .5)); return mix(1., texture2D(wMistTex, u).r, e.x * e.y); }
// Quiet: the city dims away from where the giant is about to step.
float wCalm(vec2 p) { return wFocus.z * (1. - .45 * smoothstep(770., 850., p.y) * smoothstep(1090., 1040., p.y)) * smoothstep(40., 118., length((p - wFocus.xy) * vec2(1., .82))); }
// Rings of light running outward from a noise, like a stone dropped in a pond. And the big one, when everybody wakes.
float wRing(vec2 p) { float s = 0.; for (int i = 0; i < 3; i++) { if (wRip[i].w <= 0.) continue; float l = length(p - wRip[i].xy), t = wRip[i].z, x = l - t * 40.; if (x > 14. || x < -44.) continue; s += wRip[i].w * exp(-l * .016) * (exp(-x * x * .045) + .55 * exp(-(x + 12.) * (x + 12.) * .055) + .28 * exp(-(x + 23.) * (x + 23.) * .055)); }
  return s; }
vec2 wWave(vec2 p) { if (wCaught.z < 0.) return vec2(0.); float x = length(p - wCaught.xy) - wCaught.z; return vec2(x > 0. ? exp(-x * .16) : exp(x * .035), smoothstep(8., -60., x)); }
// Street light arriving at a point. Pools on the ground, climbs walls, leaves roofs to the moon.
vec3 wLocal(vec3 p, vec3 n) {
  vec2 q = p.xz + n.xz * 1.3; vec4 g = wLampG(q); float y = p.y - g.a, h = max(y - 1.2, 0.); vec3 L = (g.rgb + wGlow(q)) / (1. + h * h * .055);
  float up = smoothstep(3.2, 6.5, y); vec2 wv = wWave(p.xz); float rg = wRing(p.xz); L *= 1. + wHushAt(p.xz) * vec3(1.05, .85, .55); return L * mix(.62 + .38 * max(n.y, 0.), saturate(.62 - n.y * .75), up) * (1. + wv.y * 1.6) + vec3(1., .53, .185) * (rg * 3.0 * (.45 + .55 * abs(n.y)) + wv.x * 3.4 + wv.y * .11) * exp(-max(y, 0.) * .045);
}
// Everything between the eye and a point: distance haze, and the low mist lying in the streets.
vec3 wAir(vec3 col, vec3 P, float mistK) {
  vec3 d = P - cameraPosition; float dist = length(d); vec3 rd = d / max(dist, 1e-3);
  float b = .0155, ky = clamp(d.y * b, -8., 8.), k = abs(ky) < 1e-3 ? 1. : (1. - exp(-ky)) / ky, dd = max(dist - 38., 0.);
  float od = .0024 * wHazeAmt * (1. - .34 * wDawn) * exp(-max(cameraPosition.y, 0.) * b) * k * dd; od += dd * dd * 5.5e-6 * wHazeAmt;
  vec3 hz = wSky(normalize(vec3(rd.x, abs(rd.y) * .35 + .02, rd.z)));
  vec2 wv = wWave(P.xz); hz = hz * (1. - .55 * max(wv.y, wWarm)) + vec3(.150, .058, .014) * wWarm * (1. - wv.y); hz += (vec3(.21, .082, .018) * wv.y + vec3(.62, .30, .085) * wv.x) * exp(-max(P.y, 0.) * .022); od += wCalm(P.xz) * .26 * exp(-max(P.y, 0.) * .03);
  { float vl = smoothstep(770., 830., P.z) * smoothstep(1140., 1060., P.z); if (vl > 0.) od += vl * .75 * exp(-max(P.y, 0.) * .13) * smoothstep(62., 104., abs(P.x)) * smoothstep(.38, .62, texture2D(wNoise, P.xz * .0052 + wT * .0006).r); }      // mist lies in the folds of the hills
  col = mix(hz, col, exp(-od));
  float gy = wLampG(P.xz).a, py = max(P.y - gy, 0.), cy = max(cameraPosition.y - gy, 0.);
  if (mistK > 0. && py < 16.) {
    const float HH = 2.3; float ea = exp(-py / HH), eb = exp(-min(cy, 60.) / HH), dy = cy - py; float seg = abs(dy) < .05 ? ea * dist : HH * (ea - eb) / dy * dist; seg = clamp(seg, 0., 34.);
    float back = min(dist * .5, 3. + 9. * (1. - saturate(rd.y * -2.))); vec3 A = P - rd * back * .3, B = P - rd * back; vec2 w1 = vec2(wT * .30, wT * .11), w2 = vec2(-wT * .17, wT * .22);
    float n = texture2D(wNoise, (A.xz + w1) * .0113).r * .70 + texture2D(wNoise, (B.xz + w2) * .037).r * .42;
    float mA = wMist(A.xz), mB = wMist(B.xz), dens = smoothstep(.40, 1.02, n * mix(mA, mB, .4) + max(mA - 1., 0.) * .42) + .05 * min(mA, 1.); dens *= 1. - .8 * min(wHushAt(P.xz), 1.);
    float t = exp(-seg * dens * .105 * wMistAmt * mistK * mix(.42, 1., smoothstep(7., 34., cy)));
    vec3 warm = (wLamp(A.xz) * .50 + wGlow(A.xz) * .5 + vec3(1., .54, .19) * (wRing(A.xz) * 1.5 + wv.x * 2.2 + wv.y * .42)) * exp(-py * .16), cool = wSky(normalize(vec3(rd.x, .12, rd.z))) * .62 + vec3(.004, .009, .013);
    col = mix(cool + warm * .55, col, max(t, .10));
  }
  return col;
}
`;

// Adds street light and air to any lit material, the giant's included. Runs after everything the material already does.
export function dressForeign(m, U, { lamp = 0.5, mist = 1 } = {}) {
  if (m.userData.wAir || m.isShaderMaterial || m.fog === false || !(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isMeshToonMaterial || m.isMeshBasicMaterial)) return false;
  m.userData.wAir = true; const storm = U.kind === 'storm', prev = m.onBeforeCompile, key = m.customProgramCacheKey, lit = !m.isMeshBasicMaterial;
  m.onBeforeCompile = function (s, r) {
    prev?.call(this, s, r); Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wVP;').replace('#include <fog_vertex>', '#include <fog_vertex>\nwVP = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 wVP; uniform float wHome;\n' + AIR).replace('#include <fog_fragment>', `
      { float hot = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)); gl_FragColor.rgb *= hot > .46 ? (.46 + (hot - .46) / (1. + (hot - .46) * 1.9)) / hot : 1.; }
      ${lit ? `{ vec3 wn = inverseTransformDirection(normal, viewMatrix); gl_FragColor.rgb += diffuseColor.rgb * wLocal(wVP, wn) * ${lamp.toFixed(2)}; gl_FragColor.rgb += diffuseColor.rgb * vec3(1., .50, .19) * wHome * pow(saturate(wn.z * .80 + .20 + wn.y * .05), 1.5) * smoothstep(14., 74., wVP.y); ${storm ? `{ vec3 wv = normalize(cameraPosition - wVP); float edge = pow(1. - saturate(dot(wn, wv)), 2.2) * smoothstep(.5, -.5, wn.z); gl_FragColor.rgb = gl_FragColor.rgb * (1. - .82 * min(wFlash, 1.)) + vec3(.85, 1., 1.45) * wFlash * edge * .95; }` : ''} }` : ''}
      gl_FragColor.rgb = min(max(wAir(max(gl_FragColor.rgb, vec3(0.)), wVP, ${mist.toFixed(2)}), vec3(0.)), vec3(60.));`);
  };
  m.customProgramCacheKey = function () { return (key ? key.call(this) : '') + '|air' + lamp + mist + (storm ? 's' : ''); }; m.needsUpdate = true; return true;
}

// The edge of the print. Quiet: one smooth line, breathing slowly. Heard: thick shark teeth that shudder, with short strokes shouting outwards. You can tell them apart without any colour.
// wLean: ground seen side on is squashed, so the line gets that much wider wherever it runs across the view, and keeps one thickness on the glass
export const EDGE = /* glsl */`float wLean(vec2 g, vec3 v) { v = normalize(v); float a = dot(g, normalize(v.xz + vec2(1e-4))) / max(length(g), 1e-3); return mix(1., clamp(.95 / max(v.y, .1), 1., 2.4), a * a); }
float wEdge(float d, vec2 l, float gap, float wk, float bad, float nr, float aa, float lean) {
  float u = atan(l.y * .5, l.x) / 6.2831853, tooth = abs(fract(u * 20. + wT * .5) - .5) * 2., sv = clamp((wk - .3) / .7, 0., 1.), e = d - gap - sv * 1.5 - wk * ((tooth - .25) * (.35 + 3.6 * sv + bad * .4) + sin(wT * 31.) * (.04 + .24 * sv));
  float w = mix(mix(.34, .46, nr) * (1. + .14 * sin(wT * 1.7)), .52 + .34 * sv, min(1., wk * 3.)) * lean, line = 1. - smoothstep(w - aa * .5, w + aa, abs(e) * mix(1., .66, wk));
  float p = fract(wT * 1.8), v = abs(fract(u * 10. + .25) - .5) * 5.6, o = d - gap - 2.7 - p * 1.3; line = max(line, sv * (1. - p * p) * (1. - smoothstep(.26, .30 + aa, v)) * smoothstep(-aa, .1, o) * (1. - smoothstep(1.7, 1.8 + aa, o)));
  return line; }`;
const MARK = kind => /* glsl */`
uniform sampler2D wFoot; uniform vec4 wDrop, wDropB, wHits[6], wEar;      // wEar: how far it will carry, how far it would carry now, does it reach a bed, a shiver
// The landing mark: the giant's own moon shadow, edged with light, laid over whatever is below it.
float wFootD(vec2 l) { l.x *= wDropB.y; return texture2D(wFoot, l / vec2(30., 50.) + .5).r * 16. - 6.; }
${EDGE}
vec3 wMark(vec3 col, vec3 P, vec3 N) {
  if (wDropB.x < .004) return col; vec2 r = P.xz - wDrop.xy; float aa = length(fwidth(P.xz)) * .75 + .02, rr = dot(r, r), on = wDropB.x; if (rr > 1700.) return col;
  vec2 l = vec2(r.x * wDrop.z - r.y * wDrop.w, r.x * wDrop.w + r.y * wDrop.z); float top = mix(.45, 1., smoothstep(.0, .5, N.y));
  vec3 warm = vec3(1.55, .66, .17);
  // How far the landing will carry: ripples on dark water, running out from the sock to one bright crest. Nobody in reach: a pale breath. Somebody: warm, thick and trembling.
  if (wEar.x > .15) { float c = length(vec2(l.x, l.y - clamp(l.y, -10.5, 10.5))) - 6.5, an = atan(l.x, l.y), R = wEar.x, wk = wEar.z; R += wEar.w * sin(an * 4. + wT * 27.) * .8 + wk * (.20 * sin(an * 9. - wT * 6.) + .12 * sin(an * 14. + wT * 9.)) * smoothstep(1., 4., R);
    if (c < R + 4.) { float e = c - R, w = mix(.26, .44, wk) + aa * .6, crest = exp(-e * e / (w * w)), tail = exp(min(e, 0.) * .55) * step(e, 0.), in_ = smoothstep(-.4, .5, c);
      float run = pow(.5 + .5 * cos((c - wT * 4.6) * 2.3), 5.) * smoothstep(R + .1, R - 1.4, c) * in_ * (1. - smoothstep(.25, 1.1, aa)), fill = smoothstep(wEar.y + aa, wEar.y - .9 - aa, c) * in_, lip = exp(-wSq((c - wEar.y) / (.5 + aa))) * step(.2, wEar.y);
      vec3 ec = mix(vec3(.42, .66, .86), warm, wk);${kind === 'snow' ? ` col *= 1. - on * (1. - .45 * wk) * (.52 * exp(-wSq((e + 1.1) / .8)) + .42 * exp(-wSq((e - 1.3) / .8)) + .22 * smoothstep(.4, -.4, e) * in_); col = mix(col, col * vec3(1., .74, .46), on * wk * smoothstep(.4, -.4, e) * in_ * .7);` : ''} float k = on * mix(top, 1., .25) * mix(.45, 1., wk);
      col *= 1. - on * wk * (.34 * exp(-wSq((e - 1.5) / .9)) + .16 * smoothstep(.4, -.4, e) * in_);
      col += ec * k * (crest * 1.15 + tail * .13 * in_ + run * .20 + fill * .20 + lip * .55); } }
  if (rr > 640.) return col;
  float d = wFootD(l), bad = 0., any = 0.; for (int i = 0; i < 6; i++) if (wHits[i].z > 0.) any = 1., bad = max(bad, 1. - smoothstep(wHits[i].z * .7, wHits[i].z + 2., length(l - wHits[i].xy)));
  float near_ = wDropB.z, gap = mix(1.7, .25, near_), wk = wEar.z, wc = min(1., wk * 3.), sv = clamp((wk - .3) / .7, 0., 1.), calm = wHush.w;
  vec3 V = cameraPosition - P; float lean = wLean(vec2(wFootD(l + vec2(.6, 0.)), wFootD(l + vec2(0., .6))) - d, vec3(V.x * wDrop.z - V.z * wDrop.w, V.y, V.x * wDrop.w + V.z * wDrop.z));
  // the print's own soft shadow, just outside the line: white stays white on snow and in lamplight, and on dark ground nobody sees it
  float sh = d - gap - sv * 1.5; sh -= .5 * lean; col *= 1. - on * mix(${kind === 'snow' ? '.95, .80' : '.78, .62'}, wc) * exp(-wSq((sh - .75) / (sh < .75 ? .8 : ${kind === 'snow' ? '2.1' : '1.5'} * mix(1., lean, .5))));
  float ring = abs(d - gap);
  float line = wEdge(d, l, gap, wk, bad, near_, aa, lean);
  float fill = 1. - smoothstep(-1.2, .5, d), soft = exp(-max(d, 0.) * .6) * .25, up = top * mix(1., .30, smoothstep(1., 2.4, P.y));
  vec3 lc = mix(mix(vec3(.80, .95, 1.06), warm * .92, wc), vec3(1.60, .27, .13), max(max(any * .45, sv), smoothstep(.15, .5, bad) * .8));
  col = mix(col, col * vec3(.13, .16, .22) + vec3(.002, .006, .012) + vec3(.16, .022, .01) * bad * fill + vec3(.045, .016, .003) * wk * fill + vec3(.05, .085, .10) * ${kind === 'snow' ? '.35 * ' : ''}calm * fill, max(fill * mix(${kind === 'snow' ? '.84' : '.62'}, .86, near_), soft) * on);
  float halo = exp(-ring * 1.5) * mix(.10, .20, calm)${kind === 'snow' ? ' * .4' : ''} * mix(1., .4, smoothstep(1., 2.4, P.y));
  // a silent landing coming: small stars gather round the toes
  if (calm > .01 && l.y > 4.) { vec2 sg = l * .62, si = floor(sg), sf = fract(sg) - .5; float h = fract(sin(dot(si, vec2(127.1, 311.7))) * 43758.5), h2 = fract(h * 57.3); sf -= (vec2(h, h2) - .5) * .5; float tw = pow(max(sin(wT * (2.2 + h * 2.) + h2 * 40.), 0.), 4.), q = length(sf), st = smoothstep(.17, .0, q) + .75 * smoothstep(.045, .0, min(abs(sf.x), abs(sf.y))) * smoothstep(.42, .05, q); col += vec3(1.15, 1.25, 1.2) * st * tw * calm * on * step(.35, h2) * smoothstep(-.6, .4, d) * smoothstep(4.6, 2., d) * smoothstep(4., 8., l.y) * 1.3; }
  return col + lc * (line * mix(1.0, 1.35, near_) * up + halo) * on;
}`;

const REFL = /* glsl */`
float gGloss = 0., gSpecK = 0.;
struct WMat { vec3 diffuseColor; float specularStrength; };
void RE_W(const in IncidentLight L, const in vec3 gp, const in vec3 n, const in vec3 v, const in vec3 cc, const in LambertMaterial m, inout ReflectedLight o) {
  float nl = dot(n, L.direction); o.directDiffuse += saturate(nl) * L.color * BRDF_Lambert(m.diffuseColor);
  if (gSpecK > 0.) { vec3 h = normalize(L.direction + v); float a = mix(.55, .09, gGloss), a2 = a * a, nh = saturate(dot(n, h)), q = nh * nh * (a2 - 1.) + 1.; o.directSpecular += L.color * smoothstep(-.02, .2, nl) * gSpecK * min(a2 / (3.14159 * q * q), 2.2) * (.25 + .75 * pow(1. - saturate(dot(h, v)), 3.)) * .25; }
}
#undef RE_Direct
#define RE_Direct RE_W`;

/** A surface of the city. All snippets are GLSL.
 *  vDecl/vMain: vertex extras (edit transformed / objectNormal). fDecl: declarations. color: set `alb`, `gloss`, `spec`. normal: edit world normal `N`. glow: edit `emi`. */
export function surface(U, { name, vDecl = '', vNormal = '', vMain = '', fDecl = '', color = '', glow = '', mark = true, side = THREE.FrontSide, mist = 1, lamp = 1, uniforms = {}, alphaTest = 0, a2c = false, transparent = false }) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, side, transparent }); m.name = name; m.fog = false; const S = U.kind === 'snow', W = U.kind === 'storm'; m.userData.wAir = true; if (alphaTest) m.alphaTest = alphaTest; if (a2c) m.alphaToCoverage = true;
  m.customProgramCacheKey = () => 'w-' + name + (S ? '*' : W ? '~' : '');
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 wP; uniform highp float wT; uniform float wBreath;\n${vDecl}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${vNormal}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${vMain}`)
      .replace('#include <fog_vertex>', `wP = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 wP;\n${AIR}\n${mark ? MARK(U.kind) : ''}\n${fDecl}`)
      .replace('#include <lights_lambert_pars_fragment>', `#include <lights_lambert_pars_fragment>\n${REFL}`)
      .replace('#include <color_fragment>', '').replace('#include <alphatest_fragment>', '').replace('#include <emissivemap_fragment>', '')
      .replace('#include <normal_fragment_maps>', `
        vec3 N = inverseTransformDirection(normal, viewMatrix), V = normalize(cameraPosition - wP), alb = vec3(.3), emi = vec3(0.); float sunK = 1., gloss = 0., spec = 0., ao = 1., alpha = 1., wet = 0.;${S ? ' float snowK = 1., snowUp = -2.;' : W ? ' float wetK = 1.;' : ''}
        ${color}
        ${S ? `if (snowK > 0.) { vec3 N0 = inverseTransformDirection(normal, viewMatrix); float sn = texture2D(wNoise, wP.xz * .17 + wP.y * .11).r, sf = texture2D(wNoise, wP.xz * .83 + wP.y * .7).b, u0 = snowUp > -1.5 ? snowUp : N0.y, sc = smoothstep(.26, .50, u0 + (sn - .5) * .40 + (sf - .5) * .16) * snowK;
          alb = mix(alb, mix(vec3(.46, .56, .71), vec3(.70, .77, .86), sn * .55 + sf * .55), sc); N = normalize(mix(N, normalize(N0 + vec3(sn - .5, 0., sf - .5) * .5), sc)); gloss = mix(gloss, .3, sc); spec = mix(spec, .10, sc); wet *= 1. - sc; ao = mix(ao, 1., sc * .5); emi *= 1. - .6 * sc; }` : ''}
        ${W ? `{ float up = saturate(inverseTransformDirection(normal, viewMatrix).y * 1.3) * wetK; alb *= 1. - .34 * wetK; gloss = max(gloss, .30 + .40 * up); spec = max(spec, (.25 + .95 * up) * wetK); }` : ''}
        ${alphaTest ? `if (alpha < ${alphaTest.toFixed(2)}) discard;` : ''}
        N = normalize(N); normal = normalize((viewMatrix * vec4(N, 0.)).xyz); diffuseColor = vec4(alb, alpha); gGloss = gloss; gSpecK = spec * sunK;`)
      .replace('#include <opaque_fragment>', `
        outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * ao + reflectedLight.directSpecular;
        outgoingLight += alb * wLocal(wP, N) * ${lamp.toFixed(2)} * mix(.5, 1., ao);
        { float fr = pow(1. - saturate(dot(N, V)), 4.); outgoingLight += wSky(reflect(-V, N)) * (.05 + .95 * fr) * spec * (.3 + .7 * gloss) * ao; }
        outgoingLight *= 1. - ${S ? '.40' : '.56'} * wCalm(wP.xz);
        ${W ? 'outgoingLight += (alb + .02) * vec3(.62, .74, 1.08) * wFlash * (.35 + 1.5 * saturate(N.y) + 1.5 * saturate(dot(N, vec3(-.18, .30, -.94))));' : ''}
        ${glow}
        outgoingLight += emi;
        ${mark ? 'outgoingLight = wMark(outgoingLight, wP, N);' : ''}
        #include <opaque_fragment>`)
      .replace('#include <fog_fragment>', `gl_FragColor.rgb = min(max(wAir(gl_FragColor.rgb, wP, ${mist.toFixed(2)}), vec3(0.)), vec3(60.));`);
  };
  return m;
}

export const HASH = /* glsl */`
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }`;
