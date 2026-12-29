// The night itself: a soft enormous moon, thin cloud, stars, and the far city fading into haze.
import * as THREE from 'three';
import { AIR, HASH } from './common.js';
// The night moves on as he walks. Deep teal in the old town, silver over the canals, violet round the trams, a rose-grey hour in the hills, first gold at the gate.
// at, horizon, zenith, moonlight colour and strength, sky light colour, ground light colour and strength, moon x and height, dawn, lamps
const HOURS = [
  [0,    [.0105, .0350, .0550], [.0020, .0078, .0168], [.546, .716, .871], 1.75, [.21, .45, .60], [.016, .034, .048], .34, -.17, .190, 0,   1],
  [.30,  [.0130, .0360, .0650], [.0022, .0082, .0215], [.56, .73, .93], 1.80, [.22, .44, .66], [.016, .034, .052], .36, -.20, .165, .02, 1],
  [.55,  [.0300, .0330, .0730], [.0046, .0080, .0275], [.60, .64, .95], 1.62, [.34, .40, .74], [.026, .030, .056], .42, -.24, .125, .16, 1],
  [.76,  [.0440, .0370, .0680], [.0070, .0120, .0360], [.78, .66, .80], 1.40, [.56, .48, .74], [.050, .040, .056], .50, -.28, .070, .44, 1],
  [.93,  [.1100, .0700, .0860], [.0170, .0270, .0600], [.95, .68, .60], 1.18, [.80, .62, .70], [.080, .056, .054], .74, -.30, .020, .82, .86],
  [1,    [.1800, .1020, .0950], [.0300, .0440, .0780], [1.0, .68, .52], 1.10, [.92, .70, .68], [.095, .062, .054], .84, -.31, -.010, 1,  .80],
];
const DARK = new THREE.Vector3(.86, .80, .82), BOUNCE = new THREE.Color().setRGB(.17, .22, .30);
export function nightfall(U, hemi, moon, p) {
  let i = 0; while (i < HOURS.length - 2 && p > HOURS[i + 1][0]) i++; const a = HOURS[i], b = HOURS[i + 1], k0 = Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0]))), k = k0 * k0 * (3 - 2 * k0), n = j => a[j] + (b[j] - a[j]) * k, v = (j, o) => (o.isColor ? o.setRGB : o.set).call(o, ...a[j].map((x, q) => x + (b[j][q] - x) * k));
  v(1, U.wSkyH.value); v(2, U.wSkyZ.value); const snow = U.kind === 'snow', storm = U.kind === 'storm'; v(3, moon.color); moon.intensity = n(4); v(5, hemi.color); v(6, hemi.groundColor); hemi.intensity = n(7); U.wMoonVis.value.set(n(8), n(9), -1).normalize(); U.wDawn.value = n(10); U.wLampAmt.value = n(11);
  if (snow) { U.wSkyH.value.multiplyScalar(1.25); U.wSkyZ.value.multiplyScalar(1.5); moon.intensity *= .92; hemi.intensity *= 1.55; hemi.groundColor.lerp(BOUNCE, .75); }          // snow gives the light back
  if (storm) { U.wSkyH.value.multiply(DARK); U.wSkyZ.value.multiplyScalar(.8); moon.intensity *= .72; hemi.intensity *= .95; U.wLampAmt.value *= 1.12; }
}
// Torches and searchlights, for when everybody is up.
export function createBeams(U, scene) {
  const n = 9, g = new THREE.InstancedBufferGeometry(), a = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const t = -2.75 + 5.5 * i / (n - 1), r = 120 + (i * 53 % 90); a.set([Math.sin(t) * r * 1.15, -Math.cos(t) * r * .8 - 20, i * 1.7, .8 + (i * 37 % 10) / 16], i * 4); }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, vertexShader: `attribute vec4 a; uniform highp float wT; uniform vec4 wCaught; uniform float wWarm; varying vec2 q; varying float k; void main(){ vec3 b = vec3(wCaught.x + a.x, 2., wCaught.y + a.y); float s = wT * .55 * a.w + a.z; vec3 d = normalize(vec3(-a.x * .004 + sin(s) * .55, 1., -a.y * .003 + cos(s * .8) * .35 + .1)); float L = 330.; vec3 p = b + d * L * position.y; vec3 sd = normalize(cross(d, cameraPosition - b)); p += sd * position.x * mix(1.2, 17., position.y); q = vec2(position.x, position.y); k = wWarm * step(0., wCaught.z) * smoothstep(0., 40., wCaught.z - length(a.xy)); gl_Position = k < .01 ? vec4(3.) : projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: 'varying vec2 q; varying float k; void main(){ float e = 1. - q.x * q.x; gl_FragColor = vec4(vec3(1., .86, .62) * e * e * pow(max(0., 1. - q.y), 1.5) * smoothstep(0., .02, q.y) * k * .30, 1.); }' });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 908; me.name = 'beams'; me.visible = false; scene.add(me); return me;
}
// one crooked line of light and two side branches, only while the flash is bright
const BOLT = /* glsl */`if (wFlash > .05) { float ba = atan(rd.x, -rd.z), y = rd.y, k = smoothstep(.18, .55, wFlash); if (y > .0 && y < .62 && abs(ba - wBolt.x) < .5) { float s = wBolt.y, w = 0., q = 1.; for (int i = 0; i < 5; i++) { float f = y * (7. + 11. * q) + s * (3. + q), a = h11(floor(f) + s * 7. + q), b = h11(floor(f) + 1. + s * 7. + q); w += (mix(a, b, fract(f)) - .5) * .085 / q; q += 1.; }
          float d = abs(ba - wBolt.x - w - (y - .3) * .25), th = .0022 + .0022 * y; float core = smoothstep(th, th * .3, d) + exp(-d * 42.) * .30; float b2 = ba - wBolt.x - w * 1.8 - (y - .3) * -.55, y2 = smoothstep(.36, .30, y) * step(.10, y); core += y2 * (smoothstep(th * .6, 0., abs(b2)) * .7 + exp(-abs(b2) * 70.) * .12); col += vec3(1.5, 1.7, 2.4) * core * k * smoothstep(.62, .5, y); } }`;
export function createSky(U, scene) {
  const m = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, toneMapped: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; gl_Position.z *= .999999; }',
    fragmentShader: `varying vec3 vD; uniform vec2 wCloud, wBolt; ${AIR} ${HASH}
      float sil(float az, float n, float seed, float lo, float hi, out float c, out float cid) { float x = az * n, i = floor(x), f = fract(x); cid = i; float h = h11(i + seed), w = h11(i * 1.7 + seed + 3.), y = mix(lo, hi, h * h); c = f;
        float roof = abs(f - .5); if (w > .62) y += (hi - lo) * .32 * (1. - roof * 2.); if (w > .94) y += (hi - lo) * 1.35 * pow(1. - roof * 2., 3.); return y; }
      void main(){ vec3 rd = normalize(vD); vec3 col = wSky(rd); float md = dot(rd, wMoonVis), px = fwidth(rd.y) * 1.5 + 1e-5;
        // stars
        if (rd.y > .02) { vec3 q = rd * 210.; vec3 c = floor(q), f = fract(q) - .5; float h = h21(c.xy + c.z * 17.3); if (h > .984) { vec2 o = (h22(c.yz + c.x) - .5) * .5; float d = length(f - vec3(o, o.x * .5)); float tw = .65 + .35 * sin(wT * (1.5 + h * 9.) + h * 400.); col += mix(vec3(.75, .88, 1.), vec3(1., .86, .7), step(.9965, h)) * smoothstep(.20, .0, d) * tw * (h - .984) * 62. * smoothstep(.02, .32, rd.y) * (1. - smoothstep(.90, .995, md)) * .8 * (1. - smoothstep(.1, .8, wDawn)); } }
        // moon
        vec3 X = normalize(cross(wMoonVis, vec3(0., 1., 0.))), Y = cross(X, wMoonVis); vec2 mp = vec2(dot(rd, X), dot(rd, Y)) / .128; float r = length(mp), disc = md > 0. ? smoothstep(1.012, .985, r) : 0.;
        if (disc > 0.) { float mz = sqrt(max(0., 1. - r * r)); vec2 su = mp * (1. + .25 * r * r); float ma = texture2D(wNoise, su * .23 + vec2(.17, .62)).r, mb = texture2D(wNoise, su * .62 + .4).r, mg = texture2D(wNoise, su * 1.4 + .1).b; float sea = smoothstep(.40, .62, ma * .66 + mb * .34 + (mg - .5) * .10); vec2 tc = su - vec2(.28, -.62); float ray = smoothstep(.55, .0, length(tc)) * (.5 + .5 * texture2D(wNoise, vec2(atan(tc.y, tc.x) * .32, .5)).r); vec3 mc = mix(vec3(1.36, 1.34, 1.20), vec3(.46, .60, .70), sea * .85) + ray * .28 * vec3(1., 1., .94) + (mg - .5) * .12; mc *= mix(.74, 1.05, pow(mz, .45)); mc *= .92 + .12 * dot(normalize(vec3(mp, mz)), vec3(-.4, .6, .5)); mc *= mix(vec3(1.), vec3(.92, .66, .56), wDawn); col = mix(col, mc * .46, disc * (1. - .35 * wDawn)); }
        float gl = max(r - 1., 0.); if (md > 0.) col += vec3(.50, .64, .70) * (exp(-gl * 2.4) * .15 + exp(-gl * .62) * .050) * (1. - disc) * (1. - .7 * wDawn);
        // thin cloud, silver near the moon
        if (rd.y > .0) { vec2 cu = rd.xz / (rd.y + .14); float t = wCloud.x; float a = texture2D(wNoise, cu * vec2(.045, .115) + vec2(t, .1)).r, b = texture2D(wNoise, cu * vec2(.13, .29) + vec2(t * 2.1, .5)).b, c = texture2D(wNoise, cu * vec2(.34, .62) + vec2(t * 3., .2)).r; float d = a * .62 + b * .26 + c * .16; float cl = smoothstep(.50 - wCloud.y, .80 - wCloud.y * .8, d) * smoothstep(.0, .12, rd.y); float nearM = pow(max(md, 0.), 9.); vec3 cc = mix(vec3(.014, .032, .048), vec3(.30, .39, .44), nearM * .85 * (1. - .7 * wDawn)) * mix(1.15, .60, smoothstep(.62, .86, d)); { float low_ = exp(-rd.y * 4.), bk = saturate(-rd.z); cc += (wSkyH * .8 + vec3(.62, .20, .11) * wDawn * low_ * pow(bk, 3.)) * wDawn; } cc = cc * (1. - .4 * wWarm) + vec3(.20, .078, .018) * wWarm * exp(-rd.y * 7.); cc += vec3(.55, .62, .92) * wFlash * (.35 + .65 * exp(-wSq(length(vec2(atan(rd.x, -rd.z) - wBolt.x, rd.y - .25)) * 2.2))) * (.4 + d * .9); col = mix(col, cc, cl * mix(.55 + wCloud.y * 1.3, .50 + wCloud.y * 1.6, disc)); }
        ${U.kind === 'storm' ? BOLT : ''}
        // the far city, three sheets of it, and hills behind
        float az = atan(rd.x, -rd.z), e = rd.y + .012; vec3 hz = wSky(normalize(vec3(rd.x, .03, rd.z)));
        float hl = .050 + .034 * texture2D(wNoise, vec2(az * .20, .3)).r + .020 * texture2D(wNoise, vec2(az * .63, .7)).r; col = mix(col, hz * .80 + vec3(.004, .010, .014), smoothstep(px, -px, e - hl));
        for (int i = 0; i < 3; i++) { float fi = float(i), n = 62. - fi * 15., c, id; float az2 = az + cameraPosition.x * (.00035 + fi * .00025); float y = sil(az2, n, fi * 31. + 5., .030 - fi * .010, .062 - fi * .011, c, id); float s = smoothstep(px, -px, e - y); vec3 lc = mix(hz * (.80 - fi * .10), vec3(.010, .026, .038), .15 + fi * .14); lc = mix(hz * .92, lc, smoothstep(-.012, .030, e));
          vec2 wv = vec2(az2 * n * 4.5, e * 330. ), wi = floor(wv), wf = abs(fract(wv) - .5); float wh = h21(wi + fi * 40.); float far = 600. - fi * 90., dW = wCaught.z - far; float lit = step(.965, wh) + step(.42, wh) * smoothstep(0., 60., dW - h11(wi.x + wi.y) * 60.); lit *= step(wf.x, .30) * step(wf.y, .30) * step(e, y - .004) * step(.0, e); lc += vec3(1., .56, .20) * lit * (.26 + .14 * fi) * (.6 + .6 * h11(wh * 99.)); col = mix(col, lc, s); }
        col = mix(col, hz, smoothstep(.030, -.012, e) * .92);
        { float g = wWarm * exp(-max(e, 0.) * 10.5) * (.75 + .5 * texture2D(wNoise, vec2(az * .4, e * .7 - wT * .01)).r); col = col * (1. - .72 * min(g, 1.)) + vec3(.36, .135, .030) * g; }
        gl_FragColor = vec4(col, 1.); }` });
  const g = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m); g.frustumCulled = false; g.renderOrder = 900; g.name = 'sky'; scene.add(g); return g;
}
