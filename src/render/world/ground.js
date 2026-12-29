// One surface for all the ground: cobbles, kerbs, flagstones, tram rails, parks, puddles. Edges come from distance maps, so they stay sharp up close.
import * as THREE from 'three';
import { surface, HASH, RECT } from './common.js';
import { M, SD, PADID } from './bake.js';
const MAPUV = `vec2 mu = (wP.xz - vec2(${RECT.x0}., ${RECT.z0}.)) / vec2(${RECT.w}., ${RECT.h}.);`;
export const WATER_Y = -0.62;

export function groundGeometry(map, groundY) {
  const xs = []; for (let x = -640; x < -270; x += 46) xs.push(x); for (let x = -270; x < -84; x += 11) xs.push(x); for (const x of [-84, -42, 0, 42, 84]) xs.push(x); for (let x = 95; x <= 270; x += 11) xs.push(x); for (let x = 316; x <= 660; x += 46) xs.push(x);
  const out = [], CZ = 144; for (let z0 = -620; z0 < map.length + 620; z0 += CZ) {
    const zs = []; for (let z = z0; z <= z0 + CZ + .1; z += 12) zs.push(z); const P = [], N = [], I = [], n = xs.length;
    for (const z of zs) for (const x of xs) { P.push(x, groundY(x, z), z); const e = 3, dx = groundY(x + e, z) - groundY(x - e, z), dz = groundY(x, z + e) - groundY(x, z - e), l = Math.hypot(dx, 2 * e, dz); N.push(-dx / l, 2 * e / l, -dz / l); }
    for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); g.computeBoundingSphere(); out.push(g);
  } return out;
}
export function groundMaterial(U, tex, maps, low, refl) {
  const S = U.kind === 'snow', W = U.kind === 'storm';
  return surface(U, {
    name: 'ground' + (low ? 'L' : ''), uniforms: { tMat: { value: tex.mat }, tA: { value: maps.A }, tB: { value: maps.B }, tC: { value: maps.C }, tRef: refl.tex, wRefK: refl.k, wRefM: refl.m },
    fDecl: `precision highp sampler2DArray; uniform sampler2DArray tMat; uniform sampler2D tA, tB, tC, tRef; uniform float wRefK; uniform mat4 wRefM; float gPud = 0., gPad = 0., outer = 0., gHill = 0.; ${HASH}
      float road_(float d) { return smoothstep(-.1, .1, d); } vec4 mt(float l, vec2 uv) { return texture(tMat, vec3(uv, l)); } float dc(float v) { return (v - .5) * ${2 * SD}.; }`,
    color: /* glsl */`
      ${MAPUV} vec4 A = texture2D(tA, mu), B = texture2D(tB, mu); bool inMap = mu.x > 0. && mu.x < 1. && mu.y > 0. && mu.y < 1.; if (!inMap) { A = B = vec4(0.); }
      float dW = dc(B.r); if (dW > 0.) discard;
      vec2 p = wP.xz; float px = fwidth(p.x) + fwidth(p.y), aa = clamp(px * .7, .015, .6), farK = smoothstep(.25, 1.1, px), n1 = texture2D(wNoise, p * .0125).r, n2 = texture2D(wNoise, p * .061 + .3).b, n3 = texture2D(wNoise, p * .23).r;
      float dC = dc(A.r), dT = dc(A.g), dP = dc(A.b), rail = (1. - A.a) * 4., dG = dc(B.g), dH = dc(B.b), dS = dc(B.a); int pid = int(texture2D(tC, mu).r * 16. + .5); if (!inMap) pid = 0;
      float hills = smoothstep(770., 800., p.y + (n1 - .5) * 30.); outer = max(smoothstep(255., 290., abs(p.x) + (n1 - .5) * 30.), smoothstep(-520., -590., p.y)); hills = max(hills, outer); gHill = hills * (1. - outer);
      vec4 gr = mt(${M.GRASS}., p * .21), di = mt(${M.DIRT}., p * .25), co = mt(${M.COBBLE}., p * .25), fl = mt(${M.FLAG}., p * .25); vec2 sl;
      // yards and gardens between the houses
      vec3 grass = mix(vec3(.030, .062, .030), vec3(.085, .125, .050), gr.a * .8 + n2 * .3) * mix(.55, 1.1, gr.b); vec3 dirt = mix(vec3(.10, .085, .066), vec3(.19, .165, .13), di.a) * mix(.6, 1.1, n2);
      float gk = smoothstep(.40, .56, n1 + (n2 - .5) * .35 + hills * .5); alb = mix(dirt, grass, gk); sl = mix((di.rg - .5) * .9, (gr.rg - .5) * 1.2, gk); gloss = .1; spec = .10;
      // the hills: a quilt of little fields, and stone terraces where the ground climbs
      if (hills > .02) { vec2 wq = p + (vec2(n1, texture2D(wNoise, p * .0125 + .5).r) - .5) * 26., cs = vec2(24., 33.), ci = floor(wq / cs), cf = fract(wq / cs); float ch = h21(ci + 5.), an = floor(ch * 40.) * .785, rows = sin(dot(p, vec2(cos(an), sin(an))) * 2.1), rk = 1. - smoothstep(.6, 2.2, px), rw = mix(0., smoothstep(-.35, .45, rows) - .55, rk); float kd = fract(ch * 7.3);
        vec3 q = kd < .34 ? grass * (1.25 + .22 * mix(0., sign(rows), rk)) : kd < .56 ? mix(dirt * .55, vec3(.055, .105, .045), .62 + rw * .8) : kd < .72 ? mix(dirt * .6, vec3(.120, .165, .135), .74 + rw * .30) : kd < .86 ? vec3(.24, .205, .095) * (.8 + .3 * gr.a + rw * .3) : mix(dirt * .5, vec3(.080, .130, .105), .62 + rw * .8);
        vec2 ed2 = min(cf, 1. - cf) * cs; float eg = min(ed2.x, ed2.y) + (n3 - .5) * .5, hg = smoothstep(.95 + aa, .95 - aa, eg), lane = smoothstep(2.0 + aa, 2.0 - aa, eg) * (1. - hg); q = mix(q, vec3(.17, .15, .105) * (.7 + .5 * n2), lane * .55); q = mix(q, vec3(.022, .050, .028) * (.6 + 1.1 * n3), hg * .92);
        float cl = smoothstep(3., 9., wP.y), tf = fract(wP.y / 5.2 + (n2 - .5) * .05), gy_ = fwidth(wP.y / 5.2) * 1.2; float wall = smoothstep(.20 + gy_, .20 - gy_, tf) * cl * (1. - smoothstep(.25, .8, gy_)); vec3 wc = mix(vec3(.13, .13, .12), vec3(.36, .36, .33), co.a) * (.45 + .75 * smoothstep(.0, .18, tf)); q *= mix(1., .62 + .6 * smoothstep(1., .55, tf), cl * rk); q = mix(q, wc, wall * .55); alb = mix(alb, q * 1.55, hills * (1. - .35 * outer)); sl = mix(sl, (co.rg - .5) * 1.4, wall * hills); }
      // pads
      if (dG > -1.) { float k = smoothstep(-aa, aa, dG + (n3 - .5) * .5); vec3 g2 = grass * vec3(1.15, 1.3, 1.05); if (pid == ${PADID.field}) { float fu = sin(p.x * 2.4 + n2 * 1.2) * (1. - smoothstep(.45, 1.3, px)); g2 = mix(vec3(.065, .055, .034), vec3(.15, .15, .060), smoothstep(-.3, .6, fu + (gr.a - .5))) * (.7 + .5 * gr.b); sl.x += cos(p.x * 2.4) * .35; } else if (pid == ${PADID.park}) { float ring = abs(length(texture2D(wNoise, p * .004).rg - .5)); float ms = p.x * .9 + p.y * .9, mw = fwidth(ms) + .05, mow = mix(smoothstep(-mw, mw, sin(ms)), .5, smoothstep(.5, 1.6, mw)); g2 *= .88 + .24 * mow; vec2 fl2 = floor(p * 1.6); float fh = h21(fl2); vec2 fo = fract(p * 1.6) - .5 - (h22(fl2 + 3.) - .5) * .6; g2 = mix(g2, fh > .5 ? vec3(.55, .52, .44) : vec3(.42, .30, .38), step(.90, fh) * smoothstep(.16, .08, length(fo)) * (1. - farK)); } alb = mix(alb, g2, k); sl = mix(sl, (gr.rg - .5) * 1.5, k); }
      if (dS > -1.) { float k = smoothstep(-aa, aa, dS + (n3 - .5) * .4 * (pid == ${PADID.mattress} ? 0. : 1.)); vec3 c; vec2 s2; if (pid == ${PADID.hay}) { vec4 st = mt(12., p * .2); c = mix(vec3(.20, .135, .045), vec3(.50, .37, .14), st.a) * mix(.5, 1.1, st.b); s2 = (st.rg - .5) * 1.6; } else if (pid == ${PADID.mattress}) { vec4 qu = mt(13., p * .075); c = mix(vec3(.50, .52, .56), vec3(.20, .30, .42), step(.72, fract(p.x * .16)) * .8) * (.55 + .6 * qu.a); s2 = (qu.rg - .5) * 9.; k = smoothstep(-aa, aa, dS); alb *= 1. - .5 * smoothstep(-1., 0., dS) * (1. - k); } else { c = mix(vec3(.23, .19, .13), vec3(.42, .36, .26), di.a) * (.75 + .5 * n2); s2 = (di.rg - .5) * 1.3; } alb = mix(alb, c, k); sl = mix(sl, s2, k); }
      if (dP > -1.) { float k = smoothstep(-.35, .35, dP + (n3 - .5) * 1.2); alb = mix(alb, mix(vec3(.17, .14, .105), vec3(.30, .26, .20), di.a) * (.7 + .5 * n2) * (1. - .28 * smoothstep(.35, .0, abs(dP - 1.4))), k); sl = mix(sl, (di.rg - .5) * 1.2, k); }
      // paved streets
      float dR = max(dC, dT), pave = max(dR, -10.); 
      if (dR > -1.6) {
        float walk = smoothstep(-1.5 - aa, -1.5 + aa, dR), kerb = smoothstep(-.34 - aa, -.34 + aa, dR), road = smoothstep(-aa, aa, dR); if (hills > .5 && dC < -4.9) { }
        vec3 fc = mix(vec3(.09, .10, .105), vec3(.235, .235, .22), fl.a) * mix(.6, 1.08, fl.b); alb = mix(alb, fc, walk); sl = mix(sl, (fl.rg - .5) * .8, walk); spec = mix(spec, .5, walk); gloss = mix(gloss, .45, walk);
        float ks = smoothstep(.06, .0, abs(fract((p.x + p.y) * .62) - .5) - .0) ; alb = mix(alb, vec3(.42, .42, .39) * (.75 + .4 * n3) * (1. - .5 * ks * (1. - farK)), kerb * (1. - road));
        vec3 cc = mix(vec3(.060, .078, .092), vec3(.235, .245, .245), co.a) * mix(.35, 1.12, smoothstep(.02, .7, co.b)); vec2 cs = (co.rg - .5) * 1.7; if (dT > dC) { vec4 as_ = mt(${M.ASPHALT}., p * .25); cc = mix(vec3(.050, .060, .070), vec3(.115, .125, .130), as_.a) * (.8 + .4 * n2); cs = (as_.rg - .5) * .9; float cl = smoothstep(.10 + aa, .10, abs(dT - 2.5)) * step(.5, fract((p.y + p.x) * .22)) * step(2.2, dT); cc = mix(cc, vec3(.42, .40, .33), cl * .55); float man = 0.; }
        ${S ? 'snowK *= mix(1., mix(.16, .80, smoothstep(.30, .62, n2 * .6 + n1 * .5 + .10 * sin(dR * 2.6))), road) * mix(1., .55, smoothstep(.5, 0., abs(dR)));' : ''} alb = mix(alb, cc, road); sl = mix(sl, cs, road); float gut = smoothstep(1.0, .0, dR) * road; wet = road * (.46 + .5 * smoothstep(.45, .7, n1 + (n2 - .5) * .5) + gut * .4); alb *= 1. - .40 * smoothstep(.9, 0., abs(dR - .0)) * road; ao *= mix(1., .7, smoothstep(.5, 0., dR) * road);
      }
      if (dH > -.6) { float k = smoothstep(-aa, aa, dH), ed = smoothstep(.9 + aa, .9 - aa, dH) ; vec3 sc; vec2 ss; if (pid == ${PADID.carpark}) { vec4 as_ = mt(${M.ASPHALT}., p * .25); sc = mix(vec3(.055, .064, .074), vec3(.12, .13, .135), as_.a); ss = (as_.rg - .5) * .5; } else if (pid == ${PADID.step}) { vec4 bo = mt(3., p.yx * .035); sc = mix(vec3(.10, .062, .040), vec3(.26, .175, .115), bo.a) * mix(.3, 1.1, bo.b); ss = (bo.rg - .5) * 4.; } else { vec2 r = floor(p / 3.4); vec4 f2 = mt(${M.FLAG}., p * .27 + 4.); sc = mix(vec3(.075, .085, .092), vec3(.215, .212, .195), f2.a) * mix(.45, 1.1, f2.b); sc *= mod(r.x + r.y, 2.) < .5 ? .90 : 1.06; ss = (f2.rg - .5) * .9; }
        sc = mix(sc, vec3(.36, .355, .33) * (.7 + .4 * n3), ed * .75); alb = mix(alb, sc, k); sl = mix(sl, ss, k); wet = mix(wet, .26 + .5 * smoothstep(.52, .72, n1 + (n2 - .5) * .4) + smoothstep(120., 80., p.y) * .34 * smoothstep(.50, .66, n1 * .45 + n2 * .35 + n3 * .20), k); spec = mix(spec, .45, k); gloss = mix(gloss, .45, k); alb *= 1. - .45 * smoothstep(-.5, 0., dH) * (1. - k); }
      // rails
      if (rail < 2.4) { float r = abs(rail - .62), bed = smoothstep(1.5 + aa, 1.5, rail) * road_(dC); vec3 bc = mix(vec3(.10, .11, .115), vec3(.24, .245, .24), fl.a) * mix(.5, 1.05, fl.b); alb = mix(alb, bc, bed * .7); float gv = smoothstep(.17 + aa, .17, r), st = smoothstep(.085 + aa, .085, r); alb = mix(alb, vec3(.012), gv * .85); ${S ? 'snowK *= 1. - max(st, gv * .7);' : ''} alb = mix(alb, vec3(.46, .49, .52), st); sl = mix(sl, vec2(0.), st); spec = mix(spec, 3.2, st); gloss = mix(gloss, .82, st); wet = mix(wet, .9, st); }
      // stone lip along the water
      if (dW > -3.) { float cp = smoothstep(-1.0 - aa, -1.0, dW); alb = mix(alb, vec3(.34, .34, .315) * (.65 + .5 * fl.a) * (1. - .5 * smoothstep(.05, .0, abs(fract((p.x + p.y) * .45) - .5) * 2.2) * (1. - farK)), cp); sl = mix(sl, (n3 - .5) * vec2(.4), cp); wet = max(wet, cp * .55); alb *= 1. - .3 * smoothstep(-1.5, -1., dW) * (1. - cp); spec = max(spec, cp * .8); gloss = max(gloss, cp * .5); }
      float nk = 1. - smoothstep(.015, .09, px); if (nk > 0.) { vec4 d2 = mt(${M.PLASTER}., p * .9), d3 = mt(${M.ASPHALT}., p * .55); sl += ((d2.rg - .5) * .8 + (d3.rg - .5) * .8) * nk; alb *= 1. + ((d2.a - .5) * .7 + (d3.a - .5) * .6) * nk; }
      ${W ? 'wet = max(wet, .30) + .30 * smoothstep(.35, .7, n1 + (n3 - .5) * .3);' : ''}
      float pud = smoothstep(.78, .98, wet + (1. - fl.b) * .10 + (n3 - .5) * .16); alb *= mix(1., .55, wet * .8); gloss = max(gloss, wet * .80); spec = max(spec, wet * .9); sl *= mix(1., .12, pud); gloss = mix(gloss, .97, pud); if (dT > dC) spec *= .45; gPud = pud; sunK = .22;
      ${S ? 'if (pid > 0) { float pe = max(max(dG, dH), dS); snowK *= 1. - .55 * smoothstep(1.5, .5, abs(pe - .3)) * smoothstep(.25, .6, n3 + .2); }' : ''}
      gPad = smoothstep(-.4, 2.6, max(max(dG, dH), dS)) * step(.5, float(pid)); alb = mix(alb, vec3(dot(alb, vec3(.4))) * vec3(.92, 1.02, 1.04) + alb * .5, gPad * .22 * farK);
      N = normalize(N + vec3(-sl.x, 0., -sl.y) * .55 * (1. - farK * .75)); if (farK > .5) ao *= .97;`,
    glow: /* glsl */`
      outgoingLight += alb * vec3(.50, .74, .84) * gHill * .34;      // open country holds more moonlight than streets do
      // places to stand: calm pools of moonlight, clearest where the foot can reach
      if (gPad > 0. && wFocus.z > 0.) { float rk = 1. - smoothstep(.80, 1.30, length((wP.xz - wReach.xy) / (wReach.zw + 7.))), ah = smoothstep(150., 70., abs(wP.z - wReach.y - 22.)); outgoingLight += (alb * ${S ? '.40' : '.72'} + .030) * vec3(.62, .88, 1.) * gPad * (rk * .62 + ah * .26) * wFocus.z; }
      if (wRefK > 1.5 && wet > .05) { vec4 rc = wRefM * vec4(wP, 1.); vec2 uv = rc.xy / rc.w + (N.xz * mix(.10, .02, gPud) + (texture2D(wNoise, wP.xz * .9 + wT * .02).rb - .5) * .012 * gPud) * vec2(.5, 1.); vec3 r = min(texture2D(tRef, uv).rgb, vec3(5.)); if (gPud < .9) { float b = .018 * (1. - gPud); r = (r + min(texture2D(tRef, uv + vec2(0., b)).rgb, vec3(5.)) + min(texture2D(tRef, uv - vec2(0., b * .7)).rgb, vec3(5.))) / 3.; } float f = .06 + .94 * pow(1. - saturate(V.y), 3.); outgoingLight = mix(outgoingLight, outgoingLight * .55, gPud * f) + r * f * wet * mix(.50, .85, gPud); }
      if (outer > .05) { vec2 gq = wP.xz / 11., gi = floor(gq), gf = fract(gq) - .5 - (h22(gi) - .5) * .5; float gh = h21(gi + 9.), aw = wWave(gi * 11.).y; float lit = step(.90, gh) + step(.38, gh) * aw * 1.6; float r2 = dot(gf, gf) * mix(9., 1., smoothstep(110., 420., length(wP - cameraPosition))); outgoingLight += vec3(1., .54, .19) * outer * lit * (1. + min(length(wP - cameraPosition), 700.) * .0032) * (exp(-r2 * 90.) * 1.5 + exp(-r2 * 12.) * .10); }
      // wet stone throws the lamps back at you in long streaks
      if (wet > .03) { vec3 R = reflect(-V, normalize(mix(vec3(0., 1., 0.), N, .30))); R.y = max(R.y, .10); vec2 q = wP.xz + R.xz / R.y * 3.6; vec3 a = wLamp(q) + wLamp(mix(wP.xz, q, .55)) * .4 + wGlow(q) * .8; float f = pow(1. - saturate(V.y), 2.) * .85 + .10; outgoingLight += a * wet * f * mix(.35, 1.5, smoothstep(.0, 1., alb.g * 6. * (1. - pud) + pud)) * .62; }`,
  });
}

// Raindrops on standing water: little rings, each cell in its own time.
export const WRINGS = /* glsl */`vec2 wRings(vec2 p, float cs) { vec2 o = vec2(0.); for (int k = 0; k < 2; k++) { vec2 q = p / cs + float(k) * 7.31, i = floor(q); float h = h21(i + float(k) * 3.), n = floor(wT * 1.3 + h * 9.), t = fract(wT * 1.3 + h * 9.); vec2 c = (h22(i + n * 1.7) - .5) * .5, d = fract(q) - .5 - c; float r = length(d), x = (r - t * .42) * 26.; o += d / max(r, .01) * exp(-x * x) * (1. - t) * smoothstep(.5, .40, r); } return o; }`;
export function waterMaterial(U, refl, low) {
  const S = U.kind === 'snow', W = U.kind === 'storm';
  return surface(U, {
    name: 'water' + (low ? 'L' : ''), uniforms: { tRef: refl.tex, wRefK: refl.k, wRefM: refl.m }, mark: true,
    fDecl: `${S ? 'float ice = 1.;' : ''} uniform sampler2D tRef; uniform float wRefK; uniform mat4 wRefM; ${HASH} ${W ? WRINGS : ''}`,
    color: /* glsl */`
      vec2 p = wP.xz; float px = fwidth(p.x) + fwidth(p.y), fk = 1. - smoothstep(.3, 2., px); vec2 a = texture2D(wNoise, p * .050 + vec2(wT * .006, wT * .004)).rb, b = texture2D(wNoise, p * vec2(.17, .12) - vec2(wT * .010, -wT * .007)).rb, c = texture2D(wNoise, p * .47 + vec2(-wT * .05, wT * .035)).rb;
      vec2 rip = (a - .5) * .9 + (b - .5) * .7 + (c - .5) * .45 * fk; float push = wMist(p); rip += (push - 1.) * vec2(sin(p.x * 1.3), cos(p.y * 1.3)) * .6;
      ${S ? 'rip = (c - .5) * .8 * fk;' : W ? 'rip = rip * 1.7 + wRings(p, 2.6) * 9. * fk;' : ''} N = normalize(vec3(rip.x * .07, 1., rip.y * .07)); alb = vec3(.010, .030, .036); gloss = .93; spec = 0.;
      ${S ? `{ float dr = texture2D(wNoise, p * vec2(.021, .013) + .3).r * .7 + texture2D(wNoise, p * .11).b * .3, ck = abs(texture2D(wNoise, p * .031 + .7).r - .5) + abs(texture2D(wNoise, p * .19).b - .5) * .06; alb = mix(vec3(.060, .125, .165), vec3(.17, .27, .33), texture2D(wNoise, p * .07).r); alb = mix(alb, vec3(.42, .54, .62), smoothstep(.012, .003, ck) * .7 * fk); snowK = smoothstep(.44, .60, dr); ice = 1. - snowK * .92; }` : ''}`,
    glow: /* glsl */`
      { vec3 R = reflect(-V, N); R.y = abs(R.y) + .02; R = normalize(R); float fr = .10 + .90 * pow(1. - saturate(dot(V, N)), 3.2); vec3 sk = wSky(R); vec3 rf = sk;
        vec2 q = wP.xz + R.xz / max(R.y, .12) * 3.8; vec3 lampR = (wLamp(q) + wGlow(q)) * .55;
        if (wRefK > .5 && wRefK < 1.5) { vec4 rc = wRefM * vec4(wP, 1.); vec2 uv = rc.xy / rc.w; uv += rip * vec2(.006, .022); vec4 t = texture2D(tRef, uv); t += texture2D(tRef, uv + vec2(0., .010)) + texture2D(tRef, uv - vec2(0., .012)); t /= 3.; rf = t.rgb; lampR *= .25; } 
        float ml = pow(saturate(dot(R, wMoonVis)), 420.) * 2.6 + pow(saturate(dot(R, wMoonVis)), 40.) * .16;
        float rk = 1. - smoothstep(.80, 1.30, length((wP.xz - wReach.xy) / (wReach.zw + 7.))); outgoingLight += vec3(.020, .046, .054) * rk * wFocus.z; outgoingLight = outgoingLight * ${S ? '1.' : '.6'} + rf * fr * ${S ? '.62 * ice' : '1.25'} + lampR * (fr + .12) + vec3(.80, .92, 1.) * ml * fr; }`,
  });
}
