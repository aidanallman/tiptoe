// The lens. HDR in, bloom on what truly glows, a tilt-shift blur that leaves the landing zone alone, then film.
import * as THREE from 'three';
const FSV = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export function createPost({ renderer, scene, camera, quality = 'high' }) {
  let q = quality; const low = () => q === 'low', cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
  const HF = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }, mk = () => new THREE.WebGLRenderTarget(4, 4, HF), mat = (f, u, o = {}) => new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader: 'varying vec2 vUv;\n' + f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...o });
  let main = null, N = 6, mips = [], dof = mk(), W = 4, H = 4; const focus = { d: 100, r: 30, k: 1, at: null, range: 0 }, v = new THREE.Vector3(); let glow = 0;
  function makeMain() { main?.dispose(); main?.depthTexture?.dispose(); main = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: low() ? 2 : 4, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); main.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); mips.forEach(m => m.dispose()); mips = Array.from({ length: N = low() ? 5 : 6 }, mk); size(); }
  function size() { main.setSize(W, H); let w = W, h = H; for (const m of mips) { w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); m.setSize(w, h); } dof.setSize(low() ? 4 : Math.max(1, W >> 1), low() ? 4 : Math.max(1, H >> 1)); }
  const down = mat(`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = max(texture2D(t, vUv + o * px).rgb, 0.); if (first > .5) { c = min(c, vec3(24.)); } return c; }
    float w(vec3 c){ return first > .5 ? 1. / (1. + max(c.r, max(c.g, c.b))) : 1.; }
    void main(){ vec3 a = s(vec2(-1., -1.)), b = s(vec2(1., -1.)), c = s(vec2(-1., 1.)), d = s(vec2(1., 1.)), e = s(vec2(0.)), f = s(vec2(-2., 0.)), g = s(vec2(2., 0.)), h = s(vec2(0., -2.)), i = s(vec2(0., 2.)); float wa = w(a), wb = w(b), wc = w(c), wd = w(d), we = w(e) * .8, wf = w(f) * .4, wg = w(g) * .4, wh = w(h) * .4, wi = w(i) * .4; vec3 o = (a * wa + b * wb + c * wc + d * wd + e * we + f * wf + g * wg + h * wh + i * wi) / (wa + wb + wc + wd + we + wf + wg + wh + wi);
      if (first > .5) { float l = max(o.r, max(o.g, o.b)); o *= smoothstep(.45, 1.5, l) * .92 + .025; } gl_FragColor = vec4(o, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
  const up = mat(`uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += (texture2D(t, vUv + px * vec2(1., 0.)).rgb + texture2D(t, vUv - px * vec2(1., 0.)).rgb + texture2D(t, vUv + px * vec2(0., 1.)).rgb + texture2D(t, vUv - px * vec2(0., 1.)).rgb) * 2.; c += texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + px * vec2(1., -1.)).rgb + texture2D(t, vUv + px * vec2(-1., 1.)).rgb; gl_FragColor = vec4(c / 16. * k, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } }, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
  const COC = `uniform sampler2D tD; uniform vec4 cz; uniform vec3 fo; float vz(vec2 u){ float z = texture2D(tD, u).r * 2. - 1.; return 2. * cz.x * cz.y / (cz.y + cz.x - z * (cz.y - cz.x)); }
    float cocz(float z){ float n = fo.x - fo.y, f = fo.x + fo.y; float a = z < n ? (n - z) / max(n * .95, 1.) : z > f ? (z - f) / (f * 1.15) : 0.; a = min(a * a * 1.5, 1.); if (z > 900.) a = min(a, .22); return a * fo.z; } float coc(vec2 u){ return cocz(vz(u)); }`;
  const blur = mat(`uniform sampler2D t; uniform vec2 px; ${COC} void main(){ float c0 = coc(vUv); vec4 o = vec4(texture2D(t, vUv).rgb, 1.); float R = 7.5, m = c0, z0 = vz(vUv); if (true) { float ph = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00583)))) * 6.283; for (int i = 0; i < 20; i++) { float r = sqrt((float(i) + .5) / 20.), a = float(i) * 2.39996 + ph; vec2 u = vUv + vec2(cos(a), sin(a)) * r * R * px; float z = vz(u), c = cocz(z); float w = smoothstep(r - .25, r + .1, max(min(c, c0 + .15), c * step(z, z0 + 2.))); if (z < z0 * .94 - 2.) w *= smoothstep(r - .02, r + .08, c);          // something sharp in front keeps its colour to itself
 vec3 s = min(texture2D(t, u).rgb, vec3(9.)); o += vec4(s, 1.) * w; m = max(m, c * w * .9); } } gl_FragColor = vec4(o.rgb / o.a, m); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, tD: { value: null }, cz: { value: new THREE.Vector4() }, fo: { value: new THREE.Vector3() } });
  const final_ = mat(`uniform sampler2D t, tB, tF, tS; uniform float time, lowQ, warm, bl, vig; uniform vec2 res; ${COC}
    float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    vec3 film(vec3 x){ x = max(x, 0.); return clamp((x * (2.46 * x + .10)) / (x * (2.36 * x + .62) + .115), 0., 1.); }
    void main(){ vec3 c = min(max(texture2D(t, vUv).rgb, vec3(0.)), vec3(60.)); float k = coc(vUv);
      if (lowQ > .5) { c = mix(c, texture2D(tS, vUv).rgb, smoothstep(.12, .75, k) * .0); } else { vec4 f = vec4(0.); float ws = 0., z0 = vz(vUv); vec2 hr = vec2(textureSize(tF, 0)), hp = vUv * hr - .5, hi = floor(hp), hf = hp - hi;          // the blur is half size: only take from texels at the same distance
        for (int i = 0; i < 4; i++) { vec2 o = vec2(float(i & 1), float(i >> 1)), u = (hi + o + .5) / hr, q = mix(1. - hf, hf, o); float w = q.x * q.y * exp(-abs(vz(u) - z0) / (z0 * .05 + .5)); f += texture2D(tF, u) * w; ws += w; } f = mix(vec4(c, k), f / max(ws, 1e-4), smoothstep(0., .04, ws)); 
        float s0 = smoothstep(.06, .30, k), e = 0.; vec2 px = 1. / vec2(textureSize(tD, 0)); for (int i = 0; i < 4; i++) e += smoothstep(.06, .30, coc(vUv + px * (i < 2 ? vec2(float(i) * 2. - 1., 0.) : vec2(0., float(i) * 2. - 5.))));          // along an outline the change takes a pixel, so the edge stays smooth
        c = mix(c, f.rgb, smoothstep(.06, .30, max(k, f.a)) * (1. - s0 * (4. - e) / 6.)); }
      vec3 b = texture2D(tB, vUv).rgb; c += b * bl; 
      float l = dot(c, vec3(.25, .62, .13)); c = mix(vec3(l), c, 1.10); c *= mix(vec3(.90, 1.02, 1.10), vec3(1.05, 1., .94), smoothstep(.03, .55, l));
      c = film(c * 1.28); vec2 d = (vUv - .5) * vec2(1., .92); float vg = smoothstep(.86, .28, length(d)); c *= mix(1. - vig, 1., vg);
      c = pow(c, vec3(1. / 2.2)); c = mix(c, c * c * (3. - 2. * c), .16); c += vec3(.002, .008, .013) * (1. - c);
      float g = h(gl_FragCoord.xy + fract(time * 7.13) * 511.) - .5, g2 = h(gl_FragCoord.yx + fract(time * 3.7) * 311.) - .5; c += (g + g2) * (.0045 + .013 * (1. - smoothstep(0., .8, l))); gl_FragColor = vec4(c, 1.); }`,
    { t: { value: null }, tB: { value: null }, tF: { value: null }, tS: { value: null }, tD: { value: null }, cz: { value: new THREE.Vector4() }, fo: { value: new THREE.Vector3() }, time: { value: 0 }, lowQ: { value: 0 }, warm: { value: 0 }, bl: { value: .62 }, vig: { value: .34 }, res: { value: new THREE.Vector2() } });
  function draw(m, rt) { quad.material = m; renderer.setRenderTarget(rt); renderer.render(qs, cam); }
  { const s = renderer.getDrawingBufferSize(new THREE.Vector2()); W = Math.max(4, s.x); H = Math.max(4, s.y); } makeMain();
  // Hand every shader to the driver at once, wait until all are ready, then draw each thing into one pixel so nothing stalls on its first real frame.
  // With `opening`, only what the first shot can see is waited for. The rest wears a blank stand-in (it still casts its shadow) and follows behind the curtain.
  const HAND = 9, rest = () => new Promise(r => requestAnimationFrame(r)), keyOf = m => [].concat(m.material).map(x => x.uuid).join() + !!m.isInstancedMesh + !!m.isSkinnedMesh + m.receiveShadow, touched = new Set();
  function touch(m, eye) {
    const undo = [], set = (o, k, x) => { const was = o[k]; undo.push(() => { o[k] = was; }); o[k] = x; }, hand = o => { const l = o.layers.mask; undo.push(() => { o.layers.mask = l; }); o.layers.enable(HAND); }, sm = renderer.shadowMap, old = renderer.getRenderTarget(), cam2 = eye.clone(); cam2.layers.set(HAND);
    scene.traverse(o => { if (o.isLight && o.layers.test(eye.layers)) hand(o); }); for (let o = m; o; o = o.parent) if (!o.visible) set(o, 'visible', true);
    hand(m); set(m, 'frustumCulled', false); if (m.isInstancedMesh && !m.count) set(m, 'count', 1); set(sm, 'autoUpdate', m.castShadow && sm.enabled); set(scene, 'matrixWorldAutoUpdate', false); main.scissorTest = true; main.scissor.set(0, 0, 1, 1);
    try { renderer.setRenderTarget(main); renderer.render(scene, cam2); } finally { while (undo.length) undo.pop()(); main.scissorTest = false; main.scissor.set(0, 0, W, H); renderer.setRenderTarget(old); }
  }
  const inView = (m, fr) => { if (m.name === 'sky') return true; for (let o = m; o; o = o.parent) if (!o.visible) return false; if (m.userData.late) return false; if (m.isInstancedMesh) return !m.frustumCulled || fr.intersectsObject(m); if (!m.isSkinnedMesh && m.frustumCulled) return fr.intersectsObject(m); if (!m.getVertexPosition) return true; const n = m.geometry.attributes.position.count, p = new THREE.Vector3(); for (let i = 0; i < n; i += Math.max(1, n / 160 | 0)) if (fr.containsPoint(m.getVertexPosition(i, p).applyMatrix4(m.matrixWorld))) return true; return false; };
  async function warm(things, eye = camera, ms = 8, opening = false) {
    const quiet = warmed && globalThis.__tiptoe?.state?.phase === 'play';   // mid-game: one small thing at a time, and only with both feet down
    const all = new Map(), wait = []; let t = performance.now(); const kick = (rt, fn) => { const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); const p = fn(); renderer.setRenderTarget(old); return p; }, breathe = async () => { if (performance.now() - t > ms) { await rest(); t = performance.now(); } };
    for (const o of [].concat(things)) o.traverse(m => { if (m.material && !m.isSprite && !m.userData.standin) { const k = keyOf(m) + eye.layers.mask; if (!touched.has(k)) (all.get(k) || all.set(k, []).get(k)).push(m); } });
    let now = [...all], later = [];
    if (opening) { eye.updateMatrixWorld(); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)); now = []; for (const e of all) (e[1].some(m => inView(m, fr)) ? now : later).push(e); }
    const blank = later.length ? new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }) : null, back = []; if (blank) blank.userData.noAir = true;
    const start = async list => { for (const [k, ms_] of list) { touched.add(k); wait.push(kick(main, () => renderer.compileAsync(ms_[0], eye, scene))); await breathe(); } };
    await start(now);
    if (!warmed) { warmed = true; for (const [m, rt] of [[down, mips[0]], [up, mips[0]], ...(low() ? [] : [[blur, dof]]), [final_, null]]) wait.push(kick(rt, () => { const s = new THREE.Scene(); s.add(new THREE.Mesh(quad.geometry, m)); return renderer.compileAsync(s, cam); })); }
    await Promise.all(wait); for (const [, l] of now) { if (quiet) do await new Promise(r => setTimeout(r, 260)); while (globalThis.__tiptoe?.state?.up); touch(l[0], eye); if (!quiet) await breathe(); }
    if (!later.length) return;
    for (const [, l] of later) for (const m of l) { const real = m.material; m.material = blank; m.userData.standin = true; back.push([m, real]); }
    const dress = m => { const i = back.findIndex(b => b[0] === m); if (i < 0) return; m.material = back[i][1]; delete m.userData.standin; back.splice(i, 1); };
    api.rest = (async () => { for (const [k, l] of later) { if (globalThis.__tiptoe?.state?.phase !== 'title') break; const m = l[0], real = back.find(b => b[0] === m)[1], twin = m.clone(false); twin.material = real; touched.add(k); await kick(main, () => renderer.compileAsync(twin, eye, scene)); await rest(); dress(m); touch(m, eye); l.forEach(dress); await rest(); } })().catch(() => {}).then(() => { while (back.length) dress(back[0][0]); });
  } let warmed = false;
  const api = {
    warm, touch, rest: null, focus, focusOn(p, range = 0) { focus.at = p; focus.range = range; }, get target() { return main; },
    setSize(w, h, pr) { const s = renderer.getDrawingBufferSize(new THREE.Vector2()); if (s.x === W && s.y === H) return; W = Math.max(4, s.x); H = Math.max(4, s.y); size(); },
    setQuality(v) { if (v !== q) { q = v; makeMain(); } },
    render(dt, s) {
      const au = renderer.autoClear, sh = renderer.shadowMap.autoUpdate; renderer.autoClear = true; renderer.setRenderTarget(main); renderer.render(scene, camera); renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
      // focus on where the foot will land, or on the giant's feet when nothing is up
      if (s) {
        const toe = s.phase === 'title' ? globalThis.__tiptoe?.views?.giant?.toePos : null, low_ = camera.position.y < 30; if (focus.at) v.copy(focus.at); else if (toe) v.copy(toe); else v.set(s.up ? s.drop.x : (s.feet[0].x + s.feet[1].x) / 2, 2, s.phase === 'title' ? Math.max(s.feet[0].z, s.feet[1].z) + 15 : s.up ? s.drop.z : (s.feet[0].z + s.feet[1].z) / 2 + 8);
        v.applyMatrix4(camera.matrixWorldInverse); const d = Math.max(4, -v.z), k = 1 - Math.exp(-dt * 4); focus.d += (d - focus.d) * (Math.abs(d - focus.d) > 60 ? 1 : k); focus.r = focus.range || (low_ ? Math.max(12, focus.d * .62) : Math.max(28, focus.d * .30)); glow += ((s.phase === 'caught' ? 1 : 0) - glow) * (1 - Math.exp(-dt * 2.5)); final_.uniforms.bl.value = .62 + .34 * glow;
      }
      let src = main.texture, w = W, h = H; for (let i = 0; i < mips.length; i++) { down.uniforms.t.value = src; down.uniforms.px.value.set(1 / w, 1 / h); down.uniforms.first.value = i ? 0 : 1; draw(down, mips[i]); src = mips[i].texture; w = mips[i].width; h = mips[i].height; }
      for (let i = mips.length - 1; i > 0; i--) { up.uniforms.t.value = mips[i].texture; up.uniforms.px.value.set(1 / mips[i].width, 1 / mips[i].height); up.uniforms.k.value = [0, .85, .85, .80, .72, .6][i]; draw(up, mips[i - 1]); }
      const cz = [camera.near, camera.far, 0, 0]; for (const m of [blur, final_]) { m.uniforms.tD.value = main.depthTexture; m.uniforms.cz.value.set(...cz); m.uniforms.fo.value.set(focus.d, focus.r, focus.k); }
      if (!low()) { blur.uniforms.t.value = main.texture; blur.uniforms.px.value.set(H / W / H * 1.0 * (H / 720), 1 / H * (H / 720)); draw(blur, dof); }
      const f = final_.uniforms; f.t.value = main.texture; f.tB.value = mips[0].texture; f.tF.value = dof.texture; f.lowQ.value = low() ? 1 : 0; f.time.value += dt; draw(final_, null); renderer.autoClear = au; renderer.shadowMap.autoUpdate = sh;
    },
    dispose() { main.dispose(); mips.forEach(m => m.dispose()); dof.dispose(); },
  };
  return api;
}
