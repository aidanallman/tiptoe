// The doll's house workshop: one shader for everything handmade (paint, wood, felt, knitting, brass, paper), lit per room
// by its own lamps with soft shadows worked out from a handful of round shapes, plus a builder that glues simple forms together.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const PAINT = 0, WOOD = 1, FELT = 2, KNIT = 3, BRASS = 4, PAPER = 5, GLOW = 6, ALWAYS = 7, BRICK = 8, SLATE = 9, KNITUV = 10;
export const NL = 3, NO = 14;
const NOISE = `
float h1(vec3 p){ p=fract(p*.3183099+vec3(.1,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
export const glNoise = NOISE;
const vert = `
attribute vec2 aM; varying vec2 vU; varying vec3 vO,vR,vN,vC; varying vec2 vM; varying float vD; varying vec3 vW; uniform mat4 uRoomInv; uniform vec4 uTint;
#ifdef HOSE
attribute vec4 iA,iB,iC; attribute vec4 iK;
#else
attribute vec3 color; attribute vec2 aU;
#endif
void main(){
  vec4 w; vec3 n;
#ifdef HOSE
  float t=position.y; vec3 a=iA.xyz,b=iB.xyz,c=iC.xyz; vec3 p=mix(mix(a,b,t),mix(b,c,t),t); vec3 d=normalize(mix(b-a,c-b,t)+vec3(1e-4,2e-4,1e-4));
  vec3 u=normalize(cross(d,abs(d.z)<.9?vec3(0,0,1):vec3(0,1,0))),v=cross(d,u); float r=mix(iA.w,iC.w,t); n=u*position.x+v*position.z; 
  float cap=sin(min(1.,min(t,1.-t)*14.)*1.5708); w=modelMatrix*vec4(p+n*r*max(cap,.02),1.); n=mat3(modelMatrix)*n; vC=iK.rgb; vM=vec2(iK.a,7.); float L=length(b-a)+length(c-b); vO=vec3(position.x*r,t*L,position.z*r); vU=vec2(0.);
#else
  w=modelMatrix*vec4(position,1.); mat3 M=mat3(modelMatrix); vec3 s=vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2])); n=M*(normal/s); vC=color; vM=aM; vO=position; vU=aU;
#endif
  vC=mix(vC,uTint.rgb,uTint.a); vW=w.xyz; vR=(uRoomInv*w).xyz; vN=mat3(uRoomInv)*n; vec4 e=viewMatrix*w; vD=-e.z; gl_Position=projectionMatrix*e; }`;
const frag = `
precision highp float; varying vec2 vU; varying vec3 vO,vR,vN,vC; varying vec2 vM; varying float vD; varying vec3 vW;
uniform mat4 uRoomInv; uniform vec4 uL[${NL}]; uniform vec3 uLc[${NL}]; uniform vec4 uOc[${NO}]; uniform vec3 uAmb,uAmbLo,uMoon,uMoonDir,uFogC; uniform vec4 uBox; uniform float uGlow,uFog,uTime,uWarm; ${NOISE}
void main(){
  vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.),P=vR,V=normalize((uRoomInv*vec4(cameraPosition,1.)).xyz-P); vec3 c=vC; float m=floor(vM.x+.5),fuzz=0.,spec=0.,shin=20.,wrap=.18; float far=smoothstep(60.,18.,vD);
  if(m==0.){ float b=vn(vO*2.3)+.5*vn(vO*vec3(19.,5.,19.)); c*=.84+.2*b; c*=1.-.06*far*step(.8,vn(vO*34.)); spec=.03; }
  else if(m==1.){ vec3 q=vO*13.; if(vM.y<.5) q.x*=.07; else if(vM.y<1.5) q.y*=.07; else q.z*=.07; float g=vn(q)+.5*vn(q*2.7); c*=.62+.5*g; c=mix(c,c*vec3(1.1,.95,.8),vn(vO*1.7)); spec=.1; shin=12.; }
  else if(m==2.){ float g=vn(vO*46.),g2=vn(vO*vec3(120.,90.,120.)); c*=.8+.26*g+.14*g2*far; c*=.92+.16*vn(vO*4.); fuzz=.55; wrap=.42; N=normalize(N+.22*far*(vec3(g,g2,vn(vO*51.+7.))-.5)); }
  else if(m==3.){ float s=vM.y; float R=max(length(vO.xz),.02); vec2 q=vec2(atan(vO.z,vO.x)*floor(R*s*3.14+3.)/3.14159,vO.y*s*.9); float cx=fract(q.x)-.5; float y=q.y+abs(cx)*.9; float r=fract(y)-.5; float st=1.-smoothstep(.12,.5,abs(r)); float gr=smoothstep(.0,.12,abs(cx))*smoothstep(.5,.4,abs(cx)); c*=mix(.8,.45+.75*st*gr,far*.9+.1); c*=.9+.2*vn(vO*30.); fuzz=.4; wrap=.4; }
  else if(m==10.){ vec2 q=vU; float cx=fract(q.x)-.5; float y=q.y+abs(cx)*.8; float r=fract(y)-.5; float st=1.-smoothstep(.15,.5,abs(r)); float gr=smoothstep(0.,.14,abs(cx))*smoothstep(.5,.38,abs(cx)); c*=.42+.8*st*gr; c*=.86+.25*vn(vec3(q*1.7,1.))+.12*vn(vec3(q*vec2(9.,22.),2.)); N=normalize(N+vec3(cx*.9*gr,r*-.5,0.)*.55); fuzz=.5; wrap=.4; }
  else if(m==4.){ c*=.75+.35*vn(vO*6.); spec=.9; shin=34.; }
  else if(m==5.){ c*=.93+.1*vn(vO*60.); wrap=.3; }
  else if(m==8.){ vec2 q=vec2(vO.x+vO.z,vO.y)*vec2(2.1,4.6); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float e=smoothstep(.5,.42,f.x)*smoothstep(.5,.38,f.y); float id=h1(vec3(floor(q),3.)); c*=mix(.55,.8+.45*id,e); c*=.8+.35*vn(vO*9.); }
  else if(m==9.){ c*=.7+.5*vn(vO*vec3(5.,5.,5.))+.15*vn(vO*40.); spec=.25; shin=9.; }
  if(m==6.||m==7.){ float k=m==6.?uGlow:1.; vec3 e=c*vM.y*k; e*=.75+.35*max(dot(N,V),0.); gl_FragColor=vec4(e+c*uAmb*.6,1.); }
  else {
    float ao=1.; vec3 lit=vec3(0.);
    for(int i=0;i<${NO};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 d=s.xyz-P; float l=length(d); float o=max(0.,.25+.75*dot(N,d/l))*min(1.,s.w*s.w/(l*l)); ao*=1.-.75*o*smoothstep(s.w*.93,s.w*1.25,l); }
    if(uBox.w>.5){ vec3 b=uBox.xyz; float k=.42; ao*=1.-(.5-.5*N.x)*exp(-(b.x-P.x)/k)*.62; ao*=1.-(.5+.5*N.x)*exp(-(b.x+P.x)/k)*.62; ao*=1.-(.5-.5*N.y)*exp(-(b.y-P.y)/k)*.55; ao*=1.-(.5+.5*N.y)*exp(-max(P.y,0.)/k)*.4; ao*=1.-(.5+.5*N.z)*exp(-(b.z+P.z)/k)*.5; ao=max(ao,.06); }
    for(int j=0;j<${NL};j++){ vec3 lc=uLc[j]; if(lc.r+lc.g<=.001) continue; vec3 d=uL[j].xyz-P; float l=length(d); d/=l; float nd=max(0.,(dot(N,d)+wrap)/(1.+wrap)); float a=1./(1.+l*l*uL[j].w); float sh=1.;
      for(int i=0;i<${NO};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 oc=s.xyz-P; float b=dot(oc,d); if(b<0.||b>l) continue; float q=sqrt(max(0.,dot(oc,oc)-b*b))-s.w; float o=1.-smoothstep(-.16*b-.02,.13*b+.03,q); sh*=1.-.8*o*smoothstep(s.w*.95,s.w*1.4,length(oc)); }
      float pool=mix(.42,1.,smoothstep(-.35,.45,d.y)); vec3 H=normalize(d+V); lit+=lc*a*pool*sh*(nd+spec*pow(max(dot(N,H),0.),shin)*2.); if(fuzz>0.) lit+=lc*a*sh*fuzz*.4*pow(clamp(1.-dot(N,V),0.,1.),3.); }
    float up=.5+.5*N.y; vec3 amb=mix(uAmbLo,uAmb,up); float md=max(0.,dot(N,uMoonDir)+.25)/1.25; vec3 rim=uMoon*pow(clamp(1.-dot(N,V),0.,1.),3.)*(.35+fuzz)*max(0.,.4+.6*N.y);
    gl_FragColor=vec4(c*(amb*ao+lit*mix(1.,ao,.55)+uMoon*md*ao)+rim*.25*mix(c,vec3(1.),.3)*ao,1.);
  }
  float f=uFog*(1.-exp(-max(-vW.z-3.,0.)*.04)); f=clamp(f+uFog*.5*exp(-max(vW.y+.4,0.)*1.3)*(.5+.5*vn(vec3(vW.x*.35+uTime*.12,vW.y,vW.z*.4))),0.,.93); gl_FragColor.rgb=mix(gl_FragColor.rgb,uFogC,f);
}`;
export const shared = { uTime: { value: 0 }, uMoon: { value: new THREE.Color(.05, .085, .11) }, uMoonDir: { value: new THREE.Vector3(-.5, .6, .62).normalize() }, uFogC: { value: new THREE.Color(.012, .035, .046) } };
export class Light { // a place with its own lamps and shadows
  constructor({ box, amb = [.03, .045, .06], ambLo = [.022, .024, .026], fog = 0 } = {}) {
    this.inv = new THREE.Matrix4(); this.lamps = Array.from({ length: NL }, () => new THREE.Vector4(0, 0, 0, .3)); this.cols = Array.from({ length: NL }, () => new THREE.Color(0, 0, 0)); this.occ = Array.from({ length: NO }, () => new THREE.Vector4(0, 0, 0, 0));
    this.u = { ...shared, uRoomInv: { value: this.inv }, uL: { value: this.lamps }, uLc: { value: this.cols }, uOc: { value: this.occ }, uAmb: { value: new THREE.Color(...amb) }, uAmbLo: { value: new THREE.Color(...ambLo) }, uBox: { value: box ? new THREE.Vector4(...box, 1) : new THREE.Vector4(0, 0, 0, 0) }, uGlow: { value: 1 }, uFog: { value: fog }, uWarm: { value: 0 }, uTint: { value: new THREE.Vector4(0, 0, 0, 0) } };
    this.mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: this.u, side: THREE.DoubleSide }); this.hose = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: this.u, defines: { HOSE: 1 }, side: THREE.DoubleSide });
  }
}
const rgb = c => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
export class Build { // glue things together, get one mesh
  constructor() { this.g = []; this.T = new THREE.Matrix4(); }
  in(at = [0, 0, 0], rot = [0, 0, 0], sc = 1, fn) { const o = this.T.clone(); this.T.multiply(new THREE.Matrix4().compose(new THREE.Vector3(...at), Q.setFromEuler(E.set(...rot)).clone(), typeof sc === 'number' ? new THREE.Vector3(sc, sc, sc) : new THREE.Vector3(...sc))); fn(this); this.T = o; return this; }
  add(geo, o0 = {}, axis = 1) {
    let { at = [0, 0, 0], rot = [0, 0, 0], sc = [1, 1, 1], c = '#888', m = PAINT, k, lump = 0, lf = 3, seed = 0 } = o0;
    let g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute('uv'); if (typeof sc === 'number') sc = [sc, sc, sc];
    const p = g.attributes.position, n = p.count;
    if (lump) { const N = g.attributes.normal; for (let i = 0; i < n; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = lump * (Math.sin(x * lf * 2.1 + seed) * Math.sin(y * lf * 1.7 + seed * 2) + Math.sin(z * lf * 2.3 + seed * 3 + x * lf)); p.setXYZ(i, x + N.getX(i) * q, y + N.getY(i) * q, z + N.getZ(i) * q); } }
    M4.compose(new THREE.Vector3(...at), Q.setFromEuler(E.set(...rot)), new THREE.Vector3(...sc)); g.applyMatrix4(M4.premultiply(this.T));
    const e = new THREE.Vector3(axis === 0 ? 1 : 0, axis === 1 ? 1 : 0, axis === 2 ? 1 : 0).applyQuaternion(Q); const ax = Math.abs(e.x) > Math.abs(e.y) ? (Math.abs(e.x) > Math.abs(e.z) ? 0 : 2) : (Math.abs(e.y) > Math.abs(e.z) ? 1 : 2);
    const col = new Float32Array(n * 3), am = new Float32Array(n * 2), [r, gg, b] = rgb(c), kk = m === WOOD ? ax : k ?? (m === KNIT ? 9 : m >= GLOW && m <= ALWAYS ? 1.6 : 0); for (let i = 0; i < n; i++) { col[i * 3] = r; col[i * 3 + 1] = gg; col[i * 3 + 2] = b; am[i * 2] = m; am[i * 2 + 1] = kk; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aM', new THREE.BufferAttribute(am, 2)); if (!g.attributes.aU) g.setAttribute('aU', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); if (o0.paint) o0.paint(g); this.g.push(g); return this; }
  box(w, h, d, o = {}) { const r = Math.min(o.r ?? .03, w / 2.01, h / 2.01, d / 2.01); return this.add(r > .004 ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d), o, w >= h && w >= d ? 0 : h >= d ? 1 : 2); }
  ball(r, o = {}) { const q = o.q ?? (r > .25 ? 18 : r > .08 ? 12 : 7); return this.add(new THREE.SphereGeometry(r, q, Math.ceil(q * .7)), o); }
  cyl(a, b, h, o = {}) { return this.add(new THREE.CylinderGeometry(a, b, h, o.q ?? 14, o.hs ?? 1, !!o.open), o); }
  cone(r, h, o = {}) { return this.add(new THREE.ConeGeometry(r, h, o.q ?? 12), o); }
  ring(r, t, o = {}) { return this.add(new THREE.TorusGeometry(r, t, 7, o.q ?? 22, o.arc ?? 6.2832), o); }
  spin(pts, o = {}) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), o.q ?? 20), o); }
  wire(pts, r, o = {}) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), o.seg ?? pts.length * 6, r, o.q ?? 6), o); }
  flat(pts, t, o = {}) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); return this.add(new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: !!o.bev, bevelSize: o.bev || 0, bevelThickness: o.bev || 0, bevelSegments: 2, curveSegments: 8 }), o); }
  // a stocking pulled over a path in the yz plane: P = [y, z, half width, half thickness], colour by distance along it
  loft(P, { n = 120, q = 40, col, stitch = 26, gauge = 3, ground = null, close = true, at = [0, 0, 0], sc = 1, rot = [0, 0, 0], x = null }) {
    const cur = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(0, p[0], p[1])), false, 'centripetal'), rad = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[2], p[3], 0)), false, 'centripetal'), pos = [], uv = [], cl = [], idx = []; let L = 0, last = null; const X = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i <= n; i++) { const t = i / n, c = cur.getPoint(t), T = cur.getTangent(t), B = new THREE.Vector3().crossVectors(X, T).normalize(), r = rad.getPoint(t); if (last) L += c.distanceTo(last); last = c; const k = rgb(col(L, t)), xo = x ? x(t) : 0; for (let j = 0; j <= q; j++) { const a = j / q * Math.PI * 2, y = c.y + Math.sin(a) * B.y * r.y, z = c.z + Math.sin(a) * B.z * r.y; pos.push(xo + Math.cos(a) * r.x, ground === null ? y : Math.max(ground, y), z); uv.push(j / q * stitch, L * gauge); cl.push(...k); if (i < n && j < q) { const m = i * (q + 1) + j; idx.push(m, m + q + 1, m + 1, m + 1, m + q + 1, m + q + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.setAttribute('aU', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('cc', new THREE.Float32BufferAttribute(cl, 3)); this.len = L;
    return this.add(g, { at, sc, rot, m: KNITUV, paint: h => { h.setAttribute('color', h.attributes.cc); h.deleteAttribute('cc'); } }); }
  geo() { const g = mergeGeometries(this.g); this.g = []; return g; }
  mesh(light) { return new THREE.Mesh(this.geo(), light.mat || light); }
}
export class Hoses { // rubber-hose arms, legs, tails and strings, all of a room in one draw
  constructor(light, max = 48) { const t = new THREE.CylinderGeometry(1, 1, 1, 9, 14, true); t.translate(0, .5, 0); const g = this.g = new THREE.InstancedBufferGeometry(); g.index = t.index; g.setAttribute('position', t.attributes.position); g.setAttribute('normal', t.attributes.normal); g.setAttribute('aM', new THREE.BufferAttribute(new Float32Array(t.attributes.position.count * 2), 2));
    this.a = ['iA', 'iB', 'iC', 'iK'].map(n => { const b = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; }); this.max = max; this.n = 0; this.mesh = new THREE.Mesh(g, light.hose); this.mesh.frustumCulled = false; }
  begin() { this.n = 0; }
  put(a, b, c, r0, r1, col, m = FELT) { const i = this.n; if (i >= this.max) return; this.n++; const A = this.a; A[0].setXYZW(i, a.x, a.y, a.z, r0); A[1].setXYZW(i, b.x, b.y, b.z, 0); A[2].setXYZW(i, c.x, c.y, c.z, r1); A[3].setXYZW(i, col.r, col.g, col.b, m); }
  end() { this.g.instanceCount = this.n; for (const b of this.a) b.needsUpdate = true; }
}
