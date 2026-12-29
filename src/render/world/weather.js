// What falls out of the sky, and what it leaves on the ground. Built only on the nights that have it.
import * as THREE from 'three';
import { surface, AIR, HASH } from './common.js';
import { WRINGS } from './ground.js';

const QUAD = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
// A box of weather that travels with the eye while every flake keeps its own place in the world.
const BOX = `uniform vec3 uBox; uniform vec3 uDrift; vec3 place(vec3 s) { vec3 f = -vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z), c = cameraPosition + f * uBox.z * .46; return c + mod(s * uBox + uDrift - c + uBox * .5, uBox) - uBox * .5; }`;

function falling(U, scene, low, snow) {
  const n = snow ? (low ? 620 : 1300) : (low ? 700 : 1700), g = QUAD(), a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random(); g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const u = { ...U, uBox: { value: snow ? new THREE.Vector3(170, 96, 170) : new THREE.Vector3(150, 90, 150) }, uDrift: { value: new THREE.Vector3() }, uLean: { value: new THREE.Vector2() } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, name: snow ? 'flakes' : 'rain',
    vertexShader: snow ? `attribute vec4 a; varying vec2 q; varying vec4 c; ${AIR} ${BOX} void main(){ q = position.xy; float t = wT * (.5 + .5 * a.w); vec3 p = place(a.xyz); p.xz += vec2(sin(t + a.x * 40.), cos(t * .8 + a.z * 40.)) * 1.7; vec4 v = viewMatrix * vec4(p, 1.); float d = -v.z, s = max(.13 + .22 * a.w * a.w, d * .0013); v.xy += position.xy * s;
      vec4 l = wLampG(p.xz); float h = max(p.y - 4., 0.); vec3 lamp = l.rgb / (1. + h * h * .018); c = vec4(vec3(.36, .47, .60) + wSkyH * 1.6 + lamp * 1.5, smoothstep(2., 10., d) * smoothstep(165., 90., d) * (.55 + .45 * a.w)); gl_Position = p.y < l.a + .1 || d < 1. ? vec4(3.) : projectionMatrix * v; }`
      : `attribute vec4 a; uniform vec2 uLean; varying vec2 q; varying vec4 c; ${AIR} ${BOX} void main(){ q = position.xy; vec3 p = place(a.xyz), dir = normalize(vec3(uLean.x, -1., uLean.y)); float len = 2.4 + 2.6 * a.w; vec4 v = viewMatrix * vec4(p, 1.), e = viewMatrix * vec4(p + dir * len, 1.); float d = -v.z; vec2 along = e.xy / -e.z - v.xy / -v.z; vec2 side = normalize(vec2(-along.y, along.x) + 1e-5); vec4 k = mix(v, e, position.y * .5 + .5); k.xy += side * position.x * max(.03, d * .0008);
      vec4 l = wLampG(p.xz); float h = max(p.y - 4., 0.); vec3 lamp = l.rgb / (1. + h * h * .012); c = vec4(vec3(.34, .44, .58) + lamp * 2.6 + vec3(.8, .95, 1.3) * wFlash * 1.2, smoothstep(2., 12., d) * smoothstep(145., 80., d) * (.40 + .55 * min(dot(lamp, vec3(.5)), 1.) + .35 * wFlash)); gl_Position = p.y < l.a || d < 1. ? vec4(3.) : projectionMatrix * k; }`,
    fragmentShader: snow ? 'varying vec2 q; varying vec4 c; void main(){ float r = length(q), a = smoothstep(1., .25, r) * c.a; if (a < .01) discard; gl_FragColor = vec4(c.rgb, a); }'
      : 'varying vec2 q; varying vec4 c; void main(){ float a = (1. - q.x * q.x) * smoothstep(-1., .3, q.y) * smoothstep(1., .85, q.y) * c.a; if (a < .01) discard; gl_FragColor = vec4(c.rgb, a); }' });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 934; me.name = snow ? 'flakes' : 'rain'; scene.add(me); return { me, u };
}

// Marks lying on the street: his footprints in the snow, or the puddles between the stones.
function marks(U, scene, n, name, size, opts) {
  const g = new THREE.PlaneGeometry(size[0], size[1]).rotateX(-Math.PI / 2), at = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('aP', at);
  const mat = surface(U, { name, transparent: true, vDecl: 'attribute vec4 aP; varying vec2 vL; varying vec4 vPr;', vMain: 'vL = position.xz; vPr = aP;', ...opts }); mat.depthWrite = false; mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -4;
  const me = new THREE.InstancedMesh(g, mat, n); me.frustumCulled = false; me.receiveShadow = true; me.count = 0; me.renderOrder = 2; me.name = name; me.userData.late = true; scene.add(me); return { me, at };
}
const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0);

export function createWeatherView({ U, scene, map, low, dust, groundY, bare }) {
  const kind = U.kind; if (kind === 'clear') return { update() {}, reset() {} };
  const snow = kind === 'snow', fall = falling(U, scene, low, snow), still = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'), drift = fall.u.uDrift.value; let prints = null, was = -1, last = null, flashT = 99, flashAt = -9, lean = 0;
  if (snow) prints = marks(U, scene, 80, 'prints', [30, 50], {
    fDecl: `varying vec2 vL; varying vec4 vPr; float fD(vec2 l) { return texture2D(wFoot, vec2(l.x * vPr.x, l.y) / vec2(30., 50.) + .5).r * 16. - 6.; }`,
    color: `float d = fD(vL), e = .45, dp = vPr.y; vec2 g = vec2(fD(vL + vec2(e, 0.)) - fD(vL - vec2(e, 0.)), fD(vL + vec2(0., e)) - fD(vL - vec2(0., e))) / (2. * e), gw = vec2(g.x * vPr.z + g.y * vPr.w, -g.x * vPr.w + g.y * vPr.z); float nz = texture2D(wNoise, wP.xz * .21).b - .5; d += nz * .7;
      float in_ = smoothstep(.15, -.25, d), wall = smoothstep(-2.1, -.3, d) * in_, ridge = exp(-wSq((d - .75) / .65)) * dp; alpha = max(in_ * .94, ridge * .8); if (alpha < .01) discard;
      alb = mix(mix(vec3(.150, .215, .330), vec3(.060, .095, .165), wall), vec3(.70, .77, .86), ridge * (1. - in_)); alb *= .86 + .4 * (nz + .5); N = normalize(vec3(-gw.x, 0., -gw.y) * (wall * 1.1 - ridge * .7) * dp + vec3(0., 1., 0.)); ao = mix(1., .62, wall); spec = .06; gloss = .2; snowK = 0.;` });
  else { prints = marks(U, scene, Math.max(1, map.puddles.length), 'puddles', [2.3, 2.3], {
    fDecl: `varying vec2 vL; varying vec4 vPr; ${HASH} ${WRINGS}`,
    color: `float r = length(vL) + (texture2D(wNoise, wP.xz * .055 + vPr.x).r - .5) * .55; alpha = smoothstep(1., .93, r); if (alpha < .01) discard; vec2 rg = wRings(wP.xz, 1.9) * .55 + wRings(wP.xz + 40., 3.1) * .45; N = normalize(vec3(rg.x, 1., rg.y)); alb = mix(vec3(.07, .08, .085), vec3(.010, .020, .028), smoothstep(.96, .86, r)); gloss = .97; spec = 0.; wetK = 0.;`,
    glow: `{ vec3 R = reflect(-V, N); R.y = abs(R.y) + .03; R = normalize(R); float fr = .10 + .90 * pow(1. - saturate(dot(V, N)), 3.); vec2 q = wP.xz + R.xz / max(R.y, .12) * 3.6; outgoingLight += wSky(R) * fr * 1.7 + (wLamp(q) + wGlow(q)) * (fr + .16) * .9 + vec3(.55, .7, .85) * saturate(dot(N.xz, vec2(.4, -.9))) * .8; }` });
    map.puddles.forEach((p, i) => { prints.me.setMatrixAt(i, M.compose(P.set(p.x, .07, p.z), Q.identity(), S.set(p.r, 1, p.r))); prints.at.setXYZW(i, i * .37, 0, 1, 0); }); S.set(1, 1, 1); prints.me.count = map.puddles.length; prints.me.instanceMatrix.needsUpdate = true; U.wCloud.value.y = .17; }
  return {
    kind, reset() { was = -1; },
    update(dt, s, events, T) {
      const w = s.weather || {}, big = snow ? 0 : (w.gustDir || 0) * (w.gust || 0), soon = !snow && w.gustIn > 0 ? w.gustDir * .30 * (1 - w.gustIn / 1.6) : 0, breeze = snow ? .05 * Math.sin(T * .21) : .10 * Math.sin(T * .7) + .06; lean += (big + soon + breeze - lean) * (1 - Math.exp(-dt * 5)); U.wWind.value = lean;
      if (snow) { drift.x += dt * (1.1 * Math.sin(T * .13) + lean * 10); drift.y -= dt * 3.1; drift.z += dt * .5; } else { drift.x += dt * lean * 62; drift.y -= dt * 88; drift.z += dt * 5; fall.u.uLean.value.set(lean * .75, .06); }
      drift.x %= 1e4; drift.y %= 1e4; U.wCloud.value.x += dt * (snow ? .0045 : .030 + Math.abs(lean) * .05);
      for (const e of events) {
        // One soft-edged flash at a time: never a strobe, whatever the rules ask for. Gentler still for whoever asked their machine for less motion.
        if (e.type === 'flash' && T - flashAt > .6) { flashAt = T; flashT = 0; U.wBolt.value.set((Math.random() < .5 ? -1 : 1) * (.20 + .22 * Math.random()), Math.random() * 50); }
        else if (e.type === 'flump') for (const id of e.ids) if (!bare.has(id)) { bare.add(id); const b = map.buildings[id]; dust.slump(b, groundY(b.x, b.z), T + Math.random() * .15); }
      }
      flashT += dt; const soft = still?.matches, up = soft ? .30 : .07; U.wFlash.value = (soft ? .30 : 1.15) * (flashT < up ? flashT / up : flashT > 1.6 ? 0 : Math.exp(-(flashT - up) * (soft ? 2.2 : 4.2)));
      if (snow) { const L = s.prints, top = L[L.length - 1]; if (L.length !== was || top !== last) { was = L.length; last = top; L.forEach((p, i) => { prints.me.setMatrixAt(i, M.compose(P.set(p.x, .07 + i * .0006, p.z), Q.setFromAxisAngle(Y, p.yaw), S)); prints.at.setXYZW(i, p.foot === 0 ? 1 : -1, .35 + .65 * p.depth, Math.cos(p.yaw), Math.sin(p.yaw)); }); prints.me.count = L.length; prints.me.instanceMatrix.needsUpdate = prints.at.needsUpdate = true; } }
    },
  };
}
