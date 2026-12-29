// How the city looks: facades with a life behind every window, tiled roofs, and the bend and bounce when a sock lands.
import * as THREE from 'three';
import { surface, HASH } from './common.js';
import { M } from './bake.js';
import { WIN, PW, PH } from './windows.js';
import { X } from './arch.js';

export const BLDW = 128;
// Two texels per building. A: lights on at, lights off at, how many windows, height scale. B: centre x, centre z, jiggle, breathing phase.
export const BLD_V = /* glsl */`
uniform highp sampler2D wBld; attribute float aBid;
vec4 bldA(int i) { return texelFetch(wBld, ivec2((i % ${BLDW}) * 2, i / ${BLDW}), 0); } vec4 bldB(int i) { return texelFetch(wBld, ivec2((i % ${BLDW}) * 2 + 1, i / ${BLDW}), 0); }
vec3 bend(vec3 p, vec4 A, vec4 B, float t) {
  if (B.w < 0. && A.w > .999 && abs(B.z) < .001) return p; float stir = max(-B.z, 0.); B.z = max(B.z, 0.); float br = B.w < 0. ? 0. : .5 - .5 * cos(wBreath * 6.2831853 - B.w), sq = A.w; vec2 r = p.xz - B.xy; float k = clamp(p.y * .16, 0., 1.4), flat_ = max(1. - sq, 0.);
  p.y *= sq * (1. + .026 * br); r *= 1. + flat_ * .30 + .020 * br * k; r += B.z * vec2(sin(t * 34. + B.x), cos(t * 29. + B.y)) * p.y * .035; if (stir > 0.) { float sh = pow(max(sin(t * 6.5 + B.x * 1.7), 0.), 3.) * stir; r += sh * vec2(sin(t * 47. + B.x), cos(t * 41. + B.y)) * p.y * .030; p.y *= 1. + sh * .035; } p.xz = B.xy + r; return p; }`;

export function cityMaterial(U, tex, low) {
  const S = U.kind === 'snow';
  return surface(U, {
    name: 'city' + (low ? 'L' : ''), uniforms: { tMat: { value: tex.mat }, tPaint: { value: tex.paint }, tGlow: { value: tex.glow } },
    vDecl: BLD_V + `attribute vec2 aUv; attribute vec4 aCol, aFac, aSty; varying vec2 vU; flat varying vec4 vC, vF, vS, vL; flat varying vec4 vB;${S ? ' flat varying float vBare;' : ''}`,
    vMain: `int bi = int(aBid + .5); vec4 bA = bldA(bi), bB = bldB(bi); transformed = bend(transformed, bA, bB, wT); vU = aUv; vC = aCol; vF = aFac; vS = aSty; vL = vec4(bA.xyz, bB.z); vB = vec4(aBid, ${S ? 'mod(floor(bB.w / 62.831853), 4.), bB.xy); vBare = step(251., bB.w);' : 'floor(bB.w / 62.831853), bB.xy);'}`,
    fDecl: `precision highp sampler2DArray; uniform sampler2DArray tMat, tPaint, tGlow; varying vec2 vU; flat varying vec4 vC, vF, vS, vL; flat varying vec4 vB; ${S ? 'flat varying float vBare;' : ''} ${HASH}
      vec4 mt(float l, vec2 uv) { return texture(tMat, vec3(uv, l)); }`,
    color: /* glsl */`
      int mat = int(vC.a + .5); vec3 base = vC.rgb / 255.; base *= base; vec3 T = normalize(vec3(N.z, 0., -N.x) + 1e-5), Bt = cross(N, T); vec2 uw = vU, dUx = dFdx(vU), dUy = dFdy(vU); float bh = h11(vB.x + 1.);
      float lay = float(mat == ${M.TIMBER} || mat == ${X.AWNING} || mat == ${X.CLOCK} ? 0 : mat); vec2 muv = (mat == ${M.PLASTER} || mat == ${M.TIMBER} ? uw * .16 : uw * .25) + bh * 7.; vec4 mm = mt(lay, muv); vec2 sl = (mm.rg - .5) / .12;
      bool roof = mat >= ${M.SLATE} && mat <= ${M.THATCH}; float big = texture2D(wNoise, wP.xz * .021 + wP.y * .03).r;
      if (roof) {
        alb = base * mix(.42, 1.5, mm.a) * mix(.35, 1.1, smoothstep(.1, .8, mm.b)); float mo = smoothstep(.52, .72, big + .22 * (1. - mm.b)) * .55; alb = mix(alb, vec3(.055, .085, .045) * (.6 + mm.a), mo);
        sl *= mat == ${M.PANTILE} ? .16 : mat == ${M.THATCH} ? .05 : .13; gloss = mat == ${M.SLATE} ? .50 : .22; spec = (mat == ${M.THATCH} ? .1 : .75) * (1. - mo) * (.4 + .9 * mm.a);
        // a small skylight for everybody asleep up there. It flickers when they stir and lights when they wake, one light for each.
        if (vB.y > .5 && N.y > .22) { bool fl = N.y > .985; vec2 od = fl ? vec2(0., 1.) : normalize(N.xz); if (fl || od.y > .25 || (abs(od.y) <= .25 && od.x > 0.)) { vec2 rc = wP.xz - vB.zw; float n = min(vB.y, 3.), al = dot(rc, vec2(od.y, -od.x)) / 1.62 + n * .5, i = floor(al), dn = dot(rc, od) / max(N.y, .3) - (fl ? 0. : 2.0), pw = fwidth(al) * 1.62 + fwidth(dn);
          if (i >= 0. && i < n && abs(dn) < 1.2) { vec2 q = vec2((al - i - .5) * 1.62, dn), aq = abs(q) - vec2(.54, .72); float box = max(aq.x, aq.y), e = pw * .7 + .01, fr = smoothstep(e, -e, box), gls = smoothstep(e, -e, box + .13) * (1. - .8 * smoothstep(.05 + e, .05, min(abs(q.x), abs(q.y - .05))) * (1. - smoothstep(.12, .4, pw))), h = h21(vec2(i + 3., vB.x * .37));
            float t0 = wT - vL.x - i * .24 - h * .1, li = clamp(t0 / .14, 0., 1.) * (1. + 1.3 * exp(-max(t0, 0.) * .9)) * (1. - smoothstep(0., .3, wT - vL.y - h * 4.)), st = max(-vL.w, 0.) * step(i, .5) * step(.42, fract(wT * 1.9 + h) + .25 * sin(wT * 23.)) * .5; li = max(li, st);
            alb = mix(alb, mix(vec3(.20, .20, .185), vec3(.010, .016, .022), gls), fr * .85); spec = mix(spec, 1.1, gls * fr); gloss = mix(gloss, .9, gls * fr); emi = vec3(1., .54, .17) * li * (gls * fr * 4.2 + .55 * exp(-max(box, 0.) * 2.6) * (1. - fr)); } } }
      } else if (mat == ${X.AWNING}) {
        float st = step(.5, fract(uw.x * 1.15)); alb = mix(vec3(.72, .66, .55), base * .9, st) * (.8 + .3 * mm.a) * mix(.7, 1., smoothstep(0., .12, uw.y)); sl = vec2(0.);
      } else if (mat == ${X.CLOCK}) {
        float r = length(uw), a = atan(uw.x, uw.y), aa = fwidth(r) * 1.2 + .004; alpha = 1.; if (r > 1.) discard; alb = vec3(.08); sl = vec2(0.);
        float tick = smoothstep(.055 + aa, .055, abs(fract(a / 6.2831853 * 12. + .5) - .5) * r) * smoothstep(.68, .70, r) * smoothstep(.90, .88, r), rim = smoothstep(.93 - aa, .93, r), hub = smoothstep(.07, .07 - aa, r);
        float mn = 47. / 60. * 6.2831853, hr = (2. + 47. / 60.) / 12. * 6.2831853;          // 2:47, like his watch and Mum's wall
        vec2 d1 = vec2(sin(mn), cos(mn)), d2 = vec2(sin(hr), cos(hr)); float h1 = max(abs(dot(uw, vec2(d1.y, -d1.x))) - .028 , max(-dot(uw, d1) - .12, dot(uw, d1) - .78)), h2 = max(abs(dot(uw, vec2(d2.y, -d2.x))) - .045, max(-dot(uw, d2) - .1, dot(uw, d2) - .50));
        float ink = max(max(tick, hub), 1. - smoothstep(0., aa, min(h1, h2))); emi = mix(mix(vec3(1.5, 1.02, .48), vec3(.95, .52, .17), smoothstep(.1, 1., r)), vec3(.012, .010, .008), ink); emi = mix(emi, vec3(.02, .022, .02), rim) * (1. + max(vL.w, 0.) * 1.5); spec = 0.;
      } else {
        float dirt = smoothstep(2.2, 0., wP.y) * .35 + smoothstep(.45, .8, big) * .22; alb = base * mix(.55, 1.25, mm.a) * mix(.62, 1.05, mm.b) * (1. - dirt); bool pl = mat == ${M.PLASTER} || mat == ${M.TIMBER}; sl *= pl ? .10 : .13; gloss = .15; spec = .12;
        float nearK = 1. - smoothstep(.02, .10, length(fwidth(uw))); if (nearK > 0.) { vec4 d2 = mt(0., uw * .83 + bh); sl += (d2.rg - .5) / .12 * .05 * nearK; alb *= 1. + (d2.a - .5) * .5 * nearK;
          if (mat == ${M.PLASTER} && vF.x > .5) { float pn = texture2D(wNoise, uw * .055 + bh * 3.).r + .20 * d2.b + .10 * smoothstep(1.6, 0., wP.y); float br = smoothstep(.80, .835, pn), rim = smoothstep(.76, .80, pn) * (1. - br); vec4 bk = mt(1., uw * .25); alb = mix(alb, vec3(.24, .10, .062) * mix(.5, 1.4, bk.a) * mix(.4, 1.1, bk.b), br * nearK); sl = mix(sl, (bk.rg - .5) / .12 * .13, br * nearK); alb *= 1. - .30 * rim * nearK; } }
      }
      vec2 cs = max(vF.zw / 20., .05), g = uw / cs, id = floor(g), f = g - id; float pxs = max(length(dUx), length(dUy)); vec4 gl = vec4(0.); float on = 0., wh = 0., far = smoothstep(.55, 1.6, pxs);
      bool inWin = vF.x > .5 && id.x >= 0. && id.y >= 0. && id.x < vF.x && id.y < vF.y; vec3 warm = vec3(0.);
      if (mat == ${M.TIMBER}) { vec2 q = abs(f - .5) * cs; float bw = .10, e = pxs; float bm = smoothstep(bw + e, bw, min(cs.x * .5 - q.x, cs.y * .5 - q.y)); vec2 qd = (f - .5) * cs; float hh = h21(id + bh * 90.); if (id.x < 0. || id.x >= vF.x || hh > .82) bm = max(bm, smoothstep(.08 + e, .08, abs(qd.y * cs.x - qd.x * cs.y * (hh > .91 ? 1. : -1.)) / length(cs))); bm *= step(.6, g.y); alb = mix(alb, vec3(.060, .038, .026) * (.6 + .8 * mm.a), bm); }
      if (inWin) {
        float ly = vS.x; if (id.y < .5 && vS.y > .5) { if (vS.y > 1.5 && vS.y < 2.5) ly = h21(id + bh) < .30 || id.x == vS.z ? ${WIN.SHOPB}. : ${WIN.SHOPA}.; else if (id.x == vS.z) ly = vS.y > 2.5 ? ${WIN.DOOR2}. : ${WIN.DOOR}.; }
        vec2 full = (ly == ${WIN.SHOPA}. || ly == ${WIN.SHOPB}.) ? cs : vec2(${PW.toFixed(1)}, ${PH.toFixed(1)}); vec2 fc = f; if (ly >= 8. && ly <= 12.) fc.y = f.y * cs.y / full.y; else fc.y = (f.y - .5) * cs.y / full.y + .5; fc.x = (f.x - .5) * cs.x / full.x + .5;
        if (fc.y > 0. && fc.y < 1. && fc.x > 0. && fc.x < 1.) {
          vec2 gx = dUx / full, gy = dUy / full; vec4 pt = textureGrad(tPaint, vec3(fc, ly), gx, gy); vec3 vt = vec3(dot(V, T), dot(V, Bt), max(dot(V, N), .25)); vec2 fr = fc - vt.xy / vt.z * .035 * (1. - far); 
          vec4 g0 = textureGrad(tGlow, vec3(fc, ly), gx, gy); gl = textureGrad(tGlow, vec3(clamp(fr, .01, .99), ly), gx, gy); gl.r = g0.r; vec3 tint = h11(bh * 77.) < .5 ? vec3(.030, .115, .105) : h11(bh * 31.) < .5 ? vec3(.17, .035, .028) : vec3(.045, .075, .16);
          alb *= mix(.25, 1., pt.b); vec3 pc = mix(vec3(.62, .57, .47), tint * 2.4, pt.g) * pt.r; alb = mix(alb, pc, pt.a * (1. - g0.r)); sl *= 1. - pt.a; alb = mix(alb, vec3(.006, .010, .014), g0.r); 
          wh = h21(id + vec2(vS.w, vB.x * .37)); float h2 = h21(id + vec2(vB.x * .11, vS.w + 4.)); vec2 jt = (vec2(h2, wh) - .5) * .10; N = normalize(N + (T * jt.x + Bt * jt.y) * g0.r); gloss = mix(gloss, .95, g0.r); spec = mix(spec, 1.6, g0.r);
          float tOn = vL.x + wh * wh * 1.3 + id.y * .10, tOff = vL.y + h2 * 7., fr2 = vL.z; float a = (wT - tOn) / .16; on = step(h2, fr2) * clamp(a, 0., 1.) * (1. + 1.1 * exp(-max(a, 0.) * .30)) * (1. - smoothstep(tOff, tOff + .22, wT));
          on = max(on, max(-vL.w, 0.) * step(.86, wh) * step(.5, fract(wT * 1.7 + h2 * 9.)) * .55);
          on = max(on, step(.988, wh) * .55); float cu = gl.b * step(.28, h2), k = gl.g * (.42 + .75 * gl.a); warm = mix(vec3(1., .43, .115), vec3(1., .68, .30), h11(wh * 91.)); if (h11(wh * 37.) > .965) { warm = vec3(.42, .66, 1.) * (.6 + .4 * sin(wT * 9. + wh * 40.) * sin(wT * 3.7)); }
          vec3 cur = mix(vec3(.95, .30, .12), vec3(1., .80, .52), h11(h2 * 53.)); vec3 lit = warm * k * 3.6; lit = mix(lit, warm * cur * (.55 + gl.b) * 1.5, step(.02, gl.b) * step(.28, h2) * .92);
          // somebody at the window: up from below, a little sway, gone before the light goes
          if (far < .8 && wh > .52 && ly != ${WIN.PLANT}. && fr2 > .02) { float up = smoothstep(.35, 1.0, wT - tOn) * (1. - smoothstep(-2.2, -1.5, wT - tOff)); vec2 q = vec2((fr.x - .5 - .015 * sin(wT * 1.7 + wh * 30.) + (h2 - .5) * .10) * ${PW.toFixed(1)}, (fr.y - .5) * ${PH.toFixed(1)} + .62 - up * .50); float hd = length(q - vec2(0., .28)) - .135, tf = length(q - vec2(.05 * sign(h2 - .5), .42)) - .055, bd = length((q - vec2(0., -.12)) / vec2(1., 1.5)) - .22; float body = min(min(hd, h2 > .6 ? tf : 1.), bd); lit = mix(lit, warm * vec3(.05, .03, .03), smoothstep(.02, -.02, body) * up); }
          emi = lit * gl.r * on * (1. + 1.1 * wWarm) * mix(1., 1.7, far); float mean = .30 * (1. - smoothstep(tOff + 1., tOff + 2., wT)) * step(vL.x, wT); emi = mix(emi, emi, far); emi += warm * on * pt.a * (1. - g0.r) * .10;
        }
        if (vS.y > 1.5 && vS.y < 2.5 && id.y < .5) { emi *= 1.15; }
      }
      emi += alb * vec3(1.5, .55, .30) * max(vL.w, 0.) * (.8 + .5 * sin(wT * 16.)) + alb * vec3(1., .52, .22) * max(-vL.w, 0.) * (.34 + .22 * sin(wT * 9. + vB.x));
      ${S ? 'if (roof) snowK = 1. - .97 * vBare; if (mat == ' + X.CLOCK + ') snowK = 0.; if (inWin && !roof) { float sy = (f.y - .5) * cs.y + .5 * ' + PH.toFixed(1) + '; float sill = smoothstep(.20, .12, abs(sy - .02)) * smoothstep(.5, .46, abs(f.x - .5) * cs.x / ' + PW.toFixed(1) + ') * (1. - far); alb = mix(alb, vec3(.56, .65, .77), sill); }' : ''}
      ao = mix(.55, 1., smoothstep(0., 2.4, wP.y)) ; N = normalize(N - (T * sl.x + Bt * sl.y) * (1. - far * .8));`,
  });
}
export function cityDepth(U) {
  const m = new THREE.MeshDepthMaterial(); m.customProgramCacheKey = () => 'w-citydepth';
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform highp float wT; uniform float wBreath;\n${BLD_V}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nint bi = int(aBid + .5); transformed = bend(transformed, bldA(bi), bldB(bi), wT);`); };
  return m;
}
