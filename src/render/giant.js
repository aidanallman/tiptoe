// The giant. createGiant({ THREE, scene, quality }) -> { update, group, headPos, toePos, setExpression, setPose, ready }
import { BONES, REST, EYE_R } from './giant-rig.js';
import { Body, POSES, poseName } from './giant-body.js';
import { createMouth, FACE } from './giant-face.js';
import { createExtras } from './giant-extras.js';
import * as MAT from './giant-materials.js';

async function loadParts(THREE, lod) {
  const r = await fetch(new URL(`../../assets/giant/giant-${lod}.bin`, import.meta.url)); if (!r.ok) throw new Error('giant asset ' + r.status); const b = await r.arrayBuffer(), dv = new DataView(b), jl = dv.getUint32(4, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, jl))), base = 8 + jl, geo = {};
  for (const name in head.meshes) { const m = head.meshes[name], n = m.nv * 4, g = new THREE.BufferGeometry(), src = new Uint16Array(b, base + m.pos, n), pos = new Float32Array(m.nv * 3); for (let i = 0; i < m.nv; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = src[i * 4 + k] / 65535 * m.size + m.lo[k];
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const nn = new Int8Array(b, base + m.nor, n), nor = new Float32Array(m.nv * 3); for (let i = 0; i < m.nv; i++) for (let k = 0; k < 3; k++) nor[i * 3 + k] = nn[i * 4 + k] / 127; g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b, base + m.si, n), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b, base + m.sw, n), 4, true)); g.setAttribute('k1', new THREE.BufferAttribute(new Int16Array(b, base + m.k1, n), 4, true)); g.setAttribute('k2', m.k2 !== undefined ? new THREE.BufferAttribute(new Int16Array(b, base + m.k2, n), 4, true) : new THREE.BufferAttribute(new Uint8Array(n), 4, true)); g.setAttribute('mk', new THREE.BufferAttribute(new Uint8Array(b, base + m.mk, n), 4, true));
    g.setIndex(new THREE.BufferAttribute(m.wide ? new Uint32Array(b, base + m.idx, m.ni) : new Uint16Array(b, base + m.idx, m.ni), 1)); geo[name] = g; }
  return { geo, face: head.face };
}
function eyesGeometry(THREE, seg) { // two balls, skinned to the eye bones; k1 carries the direction from the pupil
  const s = new THREE.SphereGeometry(EYE_R, seg, Math.round(seg * .7)), n = s.attributes.position.count, g = new THREE.BufferGeometry(), pos = [], nor = [], si = [], sw = [], k1 = [], mk = [], idx = [];
  for (let e = 0; e < 2; e++) { const c = REST[e ? 'eyeR' : 'eyeL'], b = BONES.indexOf(e ? 'eyeR' : 'eyeL'); for (let i = 0; i < n; i++) { const x = s.attributes.normal.getX(i), y = s.attributes.normal.getZ(i) * -1, z = s.attributes.normal.getY(i); pos.push(c[0] + x * EYE_R, c[1] + y * EYE_R, c[2] + z * EYE_R); nor.push(x, y, z); si.push(b, 0, 0, 0); sw.push(1, 0, 0, 0); k1.push(x / 2, y / 2, z / 100, (e ? -1 : 1) / 100); mk.push(1, 0, 0, 0); } for (const v of s.index.array) idx.push(v + e * n); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setAttribute('k1', new THREE.Float32BufferAttribute(k1, 4)); g.setAttribute('k2', new THREE.Float32BufferAttribute(new Float32Array(n * 8), 4)); g.setAttribute('mk', new THREE.Float32BufferAttribute(mk, 4)); g.setIndex(idx); return g;
}

export function createGiant({ THREE, scene, quality = 'high' }) {
  const group = new THREE.Group(); group.name = 'giant'; scene?.add(group);
  const col = (r, g, b) => ({ value: new THREE.Color(r, g, b) }), val = value => ({ value });
  const U = { uTime: val(0), uKnit: val(MAT.knitTexture(THREE, quality === 'low' ? 256 : 512)), uMoonDir: val(new THREE.Vector3(-.25, .55, -.8).normalize()), uMoonCol: col(.80, .92, 1.08), uRim: val(2.1), uFuzz: val(1), uFillDir: val(new THREE.Vector3(.45, .35, .82).normalize()), uFillCol: col(.37, .385, .405), uHazeCol: col(.050, .112, .145), uHazeAmt: val(.22), uCity: col(.30, .155, .052), uPupil: val(.55), uWide: val(0), uBlush: val(0), uTeeth: val(0), uTongue: val(0), uWet: val(0), uEyeC: val([new THREE.Vector3(), new THREE.Vector3()]) };
  const mats = { jumper: MAT.dress(THREE, U, { color: MAT.KNIT_JUMPER, name: 'jumper', rough: .95 }), trousers: MAT.dress(THREE, U, { color: MAT.CORDUROY, name: 'trousers', rough: .95 }), sock: MAT.dress(THREE, U, { color: MAT.KNIT_SOCK, name: 'sock', rough: .95 }), skin: MAT.dress(THREE, U, { color: MAT.SKIN, light: MAT.SKIN_LIGHT, name: 'skin', rough: .62 }), hair: MAT.dress(THREE, U, { color: MAT.HAIR, light: MAT.HAIR_LIGHT, name: 'hair', rough: .7 }), props: MAT.dress(THREE, U, { color: MAT.PROPS, name: 'props', rough: .8 }), eyes: MAT.dress(THREE, U, { color: MAT.EYE, light: MAT.EYE_LIGHT, name: 'eyes', rough: .25 }), mouth: MAT.dress(THREE, U, { color: MAT.MOUTH, name: 'mouth', rough: .5 }) };
  const fuzz = { jumper: MAT.dress(THREE, U, { color: MAT.KNIT_JUMPER, name: 'jumper-fuzz', rough: 1, shell: .34 }), sock: MAT.dress(THREE, U, { color: MAT.KNIT_SOCK, name: 'sock-fuzz', rough: 1, shell: .20 }) }; let fuzzy = [];
  const body = new Body(THREE), skeleton = new THREE.Skeleton(body.bones, body.inv), extras = createExtras(THREE, U); group.add(extras.group);
  const headPos = new THREE.Vector3(0, 97, 0), toePos = new THREE.Vector3(5, 5, 28); let moon = null, moonWait = 0; const behind = new THREE.Vector3(-.08, .14, -.5); let mouth = null, mouthMesh = null, meshes = [], loaded = null, warm = 0;
  const add = (g, m) => { const s = new THREE.SkinnedMesh(g, m); s.bind(skeleton, new THREE.Matrix4()); s.frustumCulled = false; s.castShadow = true; s.receiveShadow = m.name !== 'eyes'; s.name = 'giant-' + m.name; group.add(s); meshes.push(s); return s; };
  async function load(q) { const lod = q === 'low' ? 'low' : 'high'; if (loaded === lod) return; loaded = lod; const { geo, face } = await loadParts(THREE, lod); for (const m of meshes) { group.remove(m); m.geometry.dispose(); } meshes = [];
    for (const n in geo) add(geo[n], mats[n]); fuzzy = lod === 'low' ? [] : ['jumper', 'sock'].map(n => { const m = add(geo[n], fuzz[n]); m.castShadow = false; m.visible = false; return m; }); const e = add(eyesGeometry(THREE, lod === 'low' ? 14 : 24), mats.eyes); e.castShadow = false;
    if (!mouth) { mouth = createMouth(THREE, face); mouthMesh = new THREE.Mesh(mouth.geometry, mats.mouth); mouthMesh.matrixAutoUpdate = false; mouthMesh.frustumCulled = false; group.add(mouthMesh); } }
  const api = { group, headPos, toePos, uniforms: U, body, faces: Object.keys(FACE), poses: ['title', 'shh', 'home', 'mum', ...POSES],
    ready: load(quality), setQuality: q => load(q), setExpression(n) { body.forceFace = n || null; }, setPose(n) { body.forcePose = n === null || n === undefined ? null : ['title', 'shh', 'home', 'mum'].includes(n) ? n : poseName(n); },
    update(dt, state, events, camera) {
      if (!state || !state.feet) return; if (events) for (const e of events) { if (e.type === 'mum') body.mum = true; else body.event(e); } if (state.phase !== 'home') body.mum = false;
      body.update(dt, state, camera); U.uTime.value += dt; const f = body.face.v; U.uPupil.value = Math.max(.12, f.pup); U.uBlush.value = f.blush; U.uTeeth.value = f.teeth; U.uTongue.value = f.tongue; for (let i = 0; i < 2; i++) U.uEyeC.value[i].copy(body.eyeC[i]);
      warm += ((state.phase === 'caught' ? 1 : (state.noise || 0) / 100 * .5) - warm) * Math.min(1, dt * 2.5); U.uCity.value.setRGB(.30 + warm * .9, .155 + warm * .46, .052 + warm * .13); U.uWet.value = Math.max(state.feet[0].wet || 0, state.feet[1].wet || 0) ? 1 : 0;
      headPos.set(0, 15, 3).applyQuaternion(body.Q.head).add(body.P.head); toePos.copy(body.P.toeTip); if (mouthMesh) { mouth.update(f); mouthMesh.matrix.compose(body.P.head, body.Q.head, body.sc.set(1, 1, 1)); mouthMesh.matrixWorldNeedsUpdate = true; } extras.update(dt, body, quality === 'low' ? .8 : 1);
      if (camera && fuzzy.length) { fuzzy[0].visible = camera.position.distanceTo(body.P.chest) < 90; fuzzy[1].visible = Math.min(camera.position.distanceTo(body.P.footL), camera.position.distanceTo(body.P.footR)) < 88; } // loose fibres, close-ups only
      if (!moon && moonWait-- < 0) { moonWait = 30; scene?.traverse(o => { if (o.isDirectionalLight && (!moon || o.castShadow)) moon = o; }); } // rim from the real moon, eased toward straight behind so both shoulders catch it
      if (moon) U.uMoonDir.value.copy(moon.position).sub(moon.target.position).normalize().multiplyScalar(.55).add(behind).normalize();
    },
    dispose() { scene?.remove(group); for (const m of meshes) m.geometry.dispose(); for (const k in mats) mats[k].dispose(); for (const k in fuzz) fuzz[k].dispose(); U.uKnit.value.dispose(); } };
  return api;
}
