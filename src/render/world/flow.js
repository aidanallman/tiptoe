// Two small live maps that follow the action. Mist: a pushable blanket. Glow: warm light spilling out of windows onto the street.
import * as THREE from 'three';
import { ACT, HASH } from './common.js';
import { fs, pass, ready } from './bake.js';
import { BLDW } from './city.js';
export function createFlow(renderer, U, spill, low) {
  const n = low ? 128 : 224, mk = (s, type) => new THREE.WebGLRenderTarget(s, s, { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  let a = mk(n, THREE.HalfFloatType), b = mk(n, THREE.HalfFloatType); const glow = mk(low ? 128 : 224, THREE.HalfFloatType), feet = [0, 1].map(() => new THREE.Vector4(0, 0, 0, 0)), fv = [0, 1].map(() => new THREE.Vector4()), imp = new THREE.Vector4(0, 0, 0, 0);
  const u = { src: { value: null }, shift: { value: new THREE.Vector2() }, act: U.wAct, dt: { value: 0 }, F: { value: feet }, FV: { value: fv }, I: { value: imp }, reset: { value: 1 }, noise: U.wNoise, T: U.wT };
  const step = fs(`varying vec2 vUv; uniform sampler2D src, noise; uniform vec2 shift; uniform vec4 act, F[2], FV[2], I; uniform float dt, reset, T;
    float foot(vec2 p, vec4 f, float a) { vec2 r = p - f.xy; float c = cos(a), s = sin(a); r = vec2(r.x * c - r.y * s, r.x * s + r.y * c); vec2 q = abs(r) - vec2(3.4, 12.5); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - 4.; }
    void main(){ vec2 p = act.xy + vUv / act.z; vec2 uv = vUv + shift; vec4 s0 = texture2D(src, uv); vec4 s = texture2D(src, uv - s0.ba * dt * act.z); float e = 1.5 / ${n}.; float dv = (texture2D(src, uv + vec2(e, 0.)).b - texture2D(src, uv - vec2(e, 0.)).b + texture2D(src, uv + vec2(0., e)).a - texture2D(src, uv - vec2(0., e)).a) * act.z / (2. * e);
      if (reset > .5 || uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) s = vec4(1., 0., 0., 0.);
      float d = s.r - clamp(dv * dt, -.35, .35) * s.r; d += (1. - d) * (1. - exp(-dt * .14)); vec2 v = s.ba * exp(-dt * 1.35);
      for (int i = 0; i < 2; i++) { float sd = foot(p, F[i], FV[i].x); vec2 dir = normalize(p - F[i].xy + 1e-3); float low_ = exp(-F[i].z * .10); d = mix(d, 0., (1. - smoothstep(-2., 1.2, sd)) * low_ * (1. - exp(-dt * 9.))); float push = max(-FV[i].y, 0.) * exp(-F[i].z * .085) * exp(-max(sd, 0.) * .16) * step(-3., sd); v += dir * push * dt * 2.3; v += FV[i].zw * dt * 2.2 * low_ * exp(-max(sd, 0.) * .3); }
      if (I.w > 0.) { float sd = foot(p, vec4(I.xy, 0., 0.), I.z); vec2 dir = normalize(p - I.xy + 1e-3); float k = exp(-abs(sd - 1.5) * .22) * I.w; v += dir * k * (.75 + .5 * texture2D(noise, p * .031).r); }
      v = clamp(v, -46., 46.); gl_FragColor = vec4(clamp(d, 0., 2.6), 0., v); }`, u);
  // warm light on the street in front of every house that is awake
  const N = spill.length, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const sd = new Float32Array(N * 4); spill.forEach((s, i) => sd.set(s, i * 4)); g.setAttribute('a', new THREE.InstancedBufferAttribute(sd, 4)); g.instanceCount = N;
  const gm = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `attribute vec4 a; uniform highp sampler2D wBld; uniform vec4 wAct; uniform highp float wT; varying vec2 q; varying float k; void main(){ int i = int(a.w + .5); vec4 A = texelFetch(wBld, ivec2((i % ${BLDW}) * 2, i / ${BLDW}), 0); k = smoothstep(.2, 1.3, wT - A.x) * (1. - smoothstep(2., 7., wT - A.y)) * min(A.z * 1.4, 1.); q = position.xy; vec2 u = (a.xy + position.xy * a.z * 1.5 - wAct.xy) * wAct.z * 2. - 1.; gl_Position = k < .004 ? vec4(3., 3., 0., 1.) : vec4(u, 0., 1.); }`,
    fragmentShader: 'varying vec2 q; varying float k; void main(){ float d = 1. - dot(q, q); if (d <= 0.) discard; gl_FragColor = vec4(vec3(1., .50, .165) * d * d * k * .95, 0.); }', transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide, toneMapped: false });
  const gs = new THREE.Scene(), me = new THREE.Mesh(g, gm); me.frustumCulled = false; gs.add(me); const cam = new THREE.Camera(); let cx = NaN, cz = NaN, was = true; const cell = ACT / n;
  // trams and cars throw light too
  const extra = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'uniform vec4 wAct; varying vec2 q; void main(){ q = position.xy; vec4 w = instanceMatrix * vec4(position.x, 0., position.y, 1.); gl_Position = vec4((w.xz - wAct.xy) * wAct.z * 2. - 1., 0., 1.); }', fragmentShader: 'varying vec2 q; void main(){ float d = max(1. - dot(q, q), 0.); gl_FragColor = vec4(vec3(1., .66, .32) * d * d * .55, 0.); }', transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide, toneMapped: false }), 24); extra.count = 0; extra.frustumCulled = false; gs.add(extra);
  return {
    extra, ready: ready(renderer, glow, [step, gm]), impulse(x, z, yaw, k) { imp.set(x, z, yaw, k); },
    update(dt, s, x, z, awake) {
      const X = Math.round((x - ACT / 2) / cell) * cell, Z = Math.round((z - ACT / 2) / cell) * cell; u.reset.value = Number.isNaN(cx) || Math.hypot(X - cx, Z - cz) > ACT * .7 ? 1 : 0; u.shift.value.set((X - (cx || X)) / ACT, (Z - (cz || Z)) / ACT); if (u.reset.value) u.shift.value.set(0, 0); U.wAct.value.set(X, Z, 1 / ACT, 0); cx = X; cz = Z;
      s.feet.forEach((f, i) => { const o = feet[i], far = Math.hypot(f.x - o.x, f.z - o.y) > 60 || dt <= 0; fv[i].set(f.yaw, f.planted ? 0 : Math.max(-60, Math.min(20, f.vy)), far ? 0 : THREE.MathUtils.clamp((f.x - o.x) / dt, -40, 40), far ? 0 : THREE.MathUtils.clamp((f.z - o.y) / dt, -40, 40)); o.set(f.x, f.z, f.y, 0); });
      u.dt.value = Math.min(dt, .05); u.src.value = a.texture; pass(renderer, step, b); [a, b] = [b, a]; U.wMistTex.value = a.texture; imp.w = 0;
      if (awake || extra.count || was) { pass(renderer, null, glow, 0, gs, cam, true); was = !!awake; } U.wGlowTex.value = glow.texture;
    },
    dispose() { a.dispose(); b.dispose(); glow.dispose(); g.dispose(); gm.dispose(); step.dispose(); },
  };
}
