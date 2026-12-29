// The clearest thing on screen: the giant's own moon shadow where the foot will come down, with a bright edge.
// Clear: whole pale line. In the way: the line breaks into jittering coral dashes right there.
import * as THREE from 'three';
const MAX = 8;
export function createLanding({ scene, map, sim }) {
  const hits = Array.from({ length: MAX }, () => new THREE.Vector3(0, 0, -1));
  const u = { uGap: { value: 3 }, uFade: { value: 0 }, uTime: { value: 0 }, uSide: { value: 1 }, uBias: { value: 9 }, uClear: { value: 1 }, uHits: { value: hits }, uPulse: { value: 0 }, uNear: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: `varying vec2 q; uniform float uBias; void main(){ q=position.xz; vec4 v=modelViewMatrix*vec4(position,1.); vec4 c=projectionMatrix*v; v.xyz+=normalize(-v.xyz)*uBias; vec4 n=projectionMatrix*v; gl_Position=c; gl_Position.z=n.z/n.w*c.w; }`,
    fragmentShader: `varying vec2 q; uniform float uGap,uFade,uTime,uSide,uClear,uPulse,uNear; uniform vec3 uHits[${MAX}];
      float el(vec2 p, vec2 c, vec2 r){ p-=c; float k=length(p/r); return (k-1.)*min(r.x,r.y)*(k<.001?1.:length(p)/max(length(p/r)*min(r.x,r.y),.001)); }
      float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
      float foot(vec2 p){ p.x*=uSide; float d=el(p,vec2(-.3,-10.4),vec2(4.9,6.4)); d=smin(d,el(p,vec2(1.0,-1.),vec2(4.4,9.)),3.); d=smin(d,el(p,vec2(.1,7.4),vec2(6.9,6.4)),3.2);
        d=smin(d,length(p-vec2(-4.4,13.6))-3.1,.7); d=smin(d,length(p-vec2(-.4,14.6))-2.1,.55); d=smin(d,length(p-vec2(2.8,13.7))-1.8,.5); d=smin(d,length(p-vec2(5.2,12.1))-1.55,.5); d=smin(d,length(p-vec2(6.9,10.))-1.35,.5); return d; }
      void main(){ float d=foot(q); float bad=0.; for(int i=0;i<${MAX};i++){ if(uHits[i].z>0.) bad=max(bad,1.-smoothstep(uHits[i].z+1.,uHits[i].z+5.,length(q-uHits[i].xy))); }
        bad=max(bad,(1.-uClear)*.42); float ang=atan(q.y*.5,q.x)*9.; float jit=bad*(sin(uTime*21.+ang*2.)*.35);
        float ring=abs(d-uGap-jit), aa=fwidth(d)+.02, wide=mix(.52,.72,uNear)+bad*.28;
        float line=1.-smoothstep(wide-aa,wide+aa,ring);
        float dash=smoothstep(-.15,.15,sin(ang*2.6+uTime*5.)); line*=mix(1.,dash,smoothstep(.25,.6,bad));
        float fill=1.-smoothstep(-1.6,.5,d); float soft=exp(-max(d,0.)*.55)*.22;
        vec3 pale=vec3(.86,.94,1.), coral=vec3(1.,.36,.26); vec3 lc=mix(pale,coral,smoothstep(.2,.55,bad));
        float shade=max(fill*mix(.44,.74,uNear),soft); vec3 sc=mix(vec3(.004,.014,.028),coral*.55,fill*smoothstep(.45,.9,bad)*.5);
        float A=max(line,shade)*uFade; if(A<.004) discard; gl_FragColor=vec4(mix(sc,lc*(1.05+uPulse*.4),line),A); }` });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(30, 50).rotateX(-Math.PI / 2), mat); mesh.position.y = 0.12; mesh.renderOrder = 3; mesh.frustumCulled = false; scene.add(mesh);
  const byId = { building: map.buildings, bridge: new Map(map.bridges.map(b => [b.id, b])), boat: new Map(map.boats.map(b => [b.id, b])), wire: new Map(map.wires.map(w => [w.id, w])) };
  let t = 0;
  return { mesh, update(dt, s) {
    t += dt; u.uTime.value = t; const f = s.feet[s.active], on = s.up && s.phase === 'play' ? Math.min(1, s.airT * 4) : 0; u.uFade.value += (on - u.uFade.value) * (1 - Math.exp(-(on ? 12 : 9) * dt)); mesh.visible = u.uFade.value > 0.01; if (!mesh.visible) return;
    if (s.up) {
      mesh.position.x = s.drop.x; mesh.position.z = s.drop.z; mesh.rotation.y = s.drop.yaw; u.uSide.value = s.active === 0 ? 1 : -1;
      const k = Math.min(1, f.y / 22); u.uGap.value = 0.2 + k * 1.7; u.uNear.value = 1 - k; u.uBias.value = 2 + k * 9; u.uClear.value = s.clear;
      const c = Math.cos(s.drop.yaw), n = Math.sin(s.drop.yaw);
      for (let i = 0; i < MAX; i++) {
        const h = s.hits[i], v = hits[i]; if (!h) { v.z = -1; continue; } let x, z, r = 3;
        if (h.type === 'building') { const b = byId.building[h.id]; x = b.x; z = b.z; r = Math.min(6, (b.w + b.d) / 4); } else if (h.type === 'cat') { const q = s.cats.find(q => q.id === h.id); x = q.x; z = q.z; r = 3.2; } else if (h.type === 'tram') { const q = s.trams.find(q => q.id === h.id); x = Math.max(s.drop.x - 7, Math.min(s.drop.x + 7, q.x)); z = q.z; r = 6; }
        else { const q = byId[h.type].get(h.id); if (h.type === 'wire') { x = s.drop.x; const g = (x - q.ax) / (q.bx - q.ax || 1); z = q.az + (q.bz - q.az) * g; r = 3; } else { x = Math.max(s.drop.x - 7, Math.min(s.drop.x + 7, q.x)); z = q.z; r = 4; } }
        const dx = x - s.drop.x, dz = z - s.drop.z; v.set(dx * c - dz * n, dx * n + dz * c, r);
      }
    }
  }, dispose() { scene.remove(mesh); mesh.geometry.dispose(); mat.dispose(); } };
}
