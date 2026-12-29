/* Tiptoe studio, MIT. Includes three.js, MIT, threejs.org */
var af=0,Jc=1,of=2;var oa=1,lf=2,lr=3,ji=0,Pn=1,mn=2,Ms=0,cr=1,la=2,Kc=3,jc=4,cf=5;var Ss=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Qc=204,th=205,_f=206,yf=207,vf=208,bf=209,Mf=210,Sf=211,wf=212,Tf=213,Ef=214,yo=0,vo=1,bo=2,$s=3,Mo=4,So=5,wo=6,To=7,eh=0,Af=1,Rf=2,Zn=0,nh=1,ih=2,sh=3,rh=4,ah=5,oh=6,lh=7;var ch=300,Fi=301,Qi=302,ca=303,ha=304,Eo=1e3,xi=1001,Ao=1002,Ve=1003,nl=1004;var hh=1005;var pn=1006,Cf=1007;var ws=1008;var Gn=1009,uh=1010,fh=1011,hr=1012,il=1013,oi=1014,Nn=1015,Hn=1016,sl=1017,rl=1018,Ts=1020,dh=35902,ph=35899,mh=1021,gh=1022,li=1023,yi=1026,Si=1027,xh=1028,al=1029,ts=1030,ol=1031;var ll=1033,ua=33776,fa=33777,da=33778,pa=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,ma=37490,_l=37491,yl=37808,vl=37809,bl=37810,Ml=37811,Sl=37812,wl=37813,Tl=37814,El=37815,Al=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,ga=36285,Bl=36286;var Ur=2300,Ro=2301,go=2302,Gc=2303,Hc=2400,Vc=2401,Wc=2402;var If=3200;var _h=0,Pf=1,Oi="",Bn="srgb",gs="srgb-linear",Fr="linear",Te="srgb";var xo=7680;var Lf=519,Df=512,Nf=513,Uf=514,yh=515,Ff=516,Of=517,vh=518,bh=519,Bf=35044,Mh=35048;var Sh="300 es",qn=2e3,Or=2001;function Ip(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pp.Float16Array=Float16Array);function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){let i=Js("canvas");return i.style.display="block",i}var Ru={},Ks=null;function wh(...i){let t="THREE."+i.shift();Ks?Ks("log",t,...i):console.log(t,...i)}function zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=zf(i);let t="THREE."+i.shift();if(Ks)Ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=zf(i);let t="THREE."+i.shift();if(Ks)Ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Ru||(Ru[t]=!0,Kt(...i))}function Gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hf={[yo]:yo,[bo]:wo,[Mo]:Mo,[$s]:So,[vo]:vo,[wo]:bo,[To]:To,[So]:$s},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Co=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Dp(i,t){return(i%t+t)%t}function gc(i,t,e){return(1-e)*i+e*t}function kl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new N,Cu=new Dn,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],T=s[4],M=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*g+o*T+l*b,r[6]=a*m+o*M+l*x,r[1]=c*_+h*v+u*E,r[4]=c*g+h*T+u*b,r[7]=c*m+h*M+u*x,r[2]=d*_+f*v+p*E,r[5]=d*g+f*T+p*b,r[8]=d*m+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_c=new ne,Iu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var ge=Fp();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=Js("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Bp=0,vc=new N,Sn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=pn,a=ws,o=li,l=Gn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ur(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Eo:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Eo:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=ch;Sn.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(f+1)/2,E=(m+1)/2,b=(h+d)/4,x=(u+_)/4,y=(p+g)/4;return T>M&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Br=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,zp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Hi.crossVectors(n,Fn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Hi.crossVectors(n,Fn)),Hi.normalize(),Ha.crossVectors(Fn,Hi),s[0]=Hi.x,s[4]=Ha.x,s[8]=Fn.x,s[1]=Hi.y,s[5]=Ha.y,s[9]=Fn.y,s[2]=Hi.z,s[6]=Ha.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],T=n[7],M=n[11],E=n[15],b=s[0],x=s[4],y=s[8],I=s[12],A=s[1],D=s[5],O=s[9],L=s[13],z=s[2],G=s[6],J=s[10],V=s[14],Q=s[3],Y=s[7],lt=s[11],C=s[15];return r[0]=a*b+o*A+l*z+c*Q,r[4]=a*x+o*D+l*G+c*Y,r[8]=a*y+o*O+l*J+c*lt,r[12]=a*I+o*L+l*V+c*C,r[1]=h*b+u*A+d*z+f*Q,r[5]=h*x+u*D+d*G+f*Y,r[9]=h*y+u*O+d*J+f*lt,r[13]=h*I+u*L+d*V+f*C,r[2]=p*b+_*A+g*z+m*Q,r[6]=p*x+_*D+g*G+m*Y,r[10]=p*y+_*O+g*J+m*lt,r[14]=p*I+_*L+g*V+m*C,r[3]=v*b+T*A+M*z+E*Q,r[7]=v*x+T*D+M*G+E*Y,r[11]=v*y+T*O+M*J+E*lt,r[15]=v*I+T*L+M*V+E*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=l*f-c*d,T=o*f-c*u,M=o*d-l*u,E=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return e*(_*v-g*T+m*M)-n*(p*v-g*E+m*b)+s*(p*T-_*E+m*x)-r*(p*M-_*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*o-n*a,T=e*l-s*a,M=e*c-r*a,E=n*l-s*o,b=n*c-r*o,x=s*c-r*l,y=h*_-u*p,I=h*g-d*p,A=h*m-f*p,D=u*g-d*_,O=u*m-f*_,L=d*m-f*g,z=v*L-T*O+M*D+E*A-b*I+x*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return t[0]=(o*L-l*O+c*D)*G,t[1]=(s*O-n*L-r*D)*G,t[2]=(_*x-g*b+m*E)*G,t[3]=(d*b-u*x-f*E)*G,t[4]=(l*A-a*L-c*I)*G,t[5]=(e*L-s*A+r*I)*G,t[6]=(g*M-p*x-m*T)*G,t[7]=(h*x-d*M+f*T)*G,t[8]=(a*O-o*A+c*y)*G,t[9]=(n*A-e*O-r*y)*G,t[10]=(p*b-_*M+m*v)*G,t[11]=(u*M-h*b-f*v)*G,t[12]=(o*I-a*D-l*y)*G,t[13]=(e*D-n*I+s*y)*G,t[14]=(_*T-p*E-g*v)*G,t[15]=(h*E-u*T+d*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=l*c,T=l*h,M=l*u,E=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*E,s[1]=(f+M)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+m))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Or)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Or)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new N,ni=new Ee,kp=new N(0,0,0),zp=new N(1,1,1),Hi=new N,Ha=new N,Fn=new N,Lu=new Ee,Du=new Dn,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Nu=new N,Fs=new Dn,Ei=new Ee,Va=new N,Rr=new N,Hp=new N,Vp=new Dn,Uu=new N(1,0,0),Fu=new N(0,1,0),Ou=new N(0,0,1),Bu={type:"added"},Wp={type:"removed"},Os={type:"childadded",child:null},bc={type:"childremoved",child:null},Mc=!0,Sc=!0,bi=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Xn,n=new Dn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ne}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Nu.copy(t).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Rr,Va,this.up):Ei.lookAt(Va,Rr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),Os.child=t,this.dispatchEvent(Os),Os.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};bi.DEFAULT_UP=new N(0,1,0);var ve=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},hs={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Dp(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return ge.workingToColorSpace(Mn.copy(this),t),Math.round(ue(Mn.r*255,0,255))*65536+Math.round(ue(Mn.g*255,0,255))*256+Math.round(ue(Mn.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Bn){ge.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(hs),ii.s===0&&(ii.h=hs.h),hs.s===0&&(hs.h=ii.h);let n=gc(ii.h,hs.h,e),s=gc(ii.s,hs.s,e),r=gc(ii.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new te;te.NAMES=Vf;var Xi=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new N,Ai=new N,Tc=new N,Ri=new N,Bs=new N,ks=new N,ku=new N,Ec=new N,Ac=new N,Rc=new N,Cc=new be,Ic=new be,Pc=new be,zr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ai.subVectors(n,e),Tc.subVectors(t,e);let a=si.dot(si),o=si.dot(Ai),l=si.dot(Tc),c=Ai.dot(Ai),h=Ai.dot(Tc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ai.subVectors(t,e),si.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),si.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),ks.subVectors(r,n),Ec.subVectors(t,n);let l=Bs.dot(Ec),c=ks.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=Bs.dot(Ac),u=ks.dot(Ac);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Bs,a);Rc.subVectors(t,r);let f=Bs.dot(Rc),p=ks.dot(Rc);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ks,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return ku.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(ku,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(Bs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Cr),qa.subVectors(this.max,Cr),zs.subVectors(t.a,Cr),Gs.subVectors(t.b,Cr),Hs.subVectors(t.c,Cr),!Lc(Xp,zs,Gs,Hs,qa)))return!1;Vi.subVectors(Gs,zs),Wi.subVectors(Hs,Gs),us.subVectors(zs,Hs);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-us.z,us.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,us.z,0,-us.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-us.y,us.x,0];return Lc(e,zs,Gs,Hs,qa)?(Xa.crossVectors(Vi,Wi),e=[Xa.x,Xa.y,Xa.z],Lc(e,zs,Gs,Hs,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new N,new N,new N,new N,new N,new N,new N,new N],ri=new N,Wa=new Yi,zs=new N,Gs=new N,Hs=new N,Vi=new N,Wi=new N,us=new N,Cr=new N,qa=new N,Xa=new N,fs=new N,Xp=[1,0,0,0,1,0,0,0,1];function Lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ke=new N,Ya=new xt,Yp=0,Ye=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.array)}};var tr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zp=new Yi,Ir=new N,Dc=new N,nr=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Dc)),this.expandByPoint(Ir.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$p=0,Wn=new Ee,Nc=new bi,Vs=new N,On=new Yi,Pr=new Yi,mi=new N,Za=new N,$a=new N,tn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ip(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,On.min),$a.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(On.min,Pr.min),$a.addVectors(On.max,Pr.max),On.expandByPoint(Za),On.expandByPoint($a)):(On.expandByPoint(Pr.min),On.expandByPoint(Pr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mi.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),mi.add(Vs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,u=new N,d=new N,f=new xt,p=new xt,_=new xt,g=new N,m=new N;function v(I,A,D){c[I]=c[A]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(O),o[I].add(g),o[A].add(g),o[D].add(g),l[I].add(m),l[A].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,A=T.length;I<A;++I){let D=T[I],O=D.start,L=D.count;for(let z=O,G=Math.min(t.count,O+L);z<G;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new N,E=new N,b=new N,x=new N;function y(I){b.fromBufferAttribute(s,I),x.copy(b);let A=o[I];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let O=E.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,A=n.count;I<A;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ye(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new N,Jp=new N,Kp=new ne,ai=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,xs=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=cr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new N,Fc=new N,Ja=new N,Ka=new N,Do=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(Ja,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,y,I,A,D,O,L,z,G,J,V,Q;if(M>=E&&M>=b?(I=l,O=u,G=p,Q=m,l>=0?(x=c,y=h,A=d,D=f,L=_,z=g,J=v,V=T):(x=h,y=c,A=f,D=d,L=g,z=_,J=T,V=v)):E>=b?(I=c,O=d,G=_,Q=v,c>=0?(x=h,y=l,A=f,D=u,L=g,z=p,J=T,V=m):(x=l,y=h,A=u,D=f,L=p,z=g,J=m,V=T)):(I=h,O=f,G=g,Q=T,h>=0?(x=l,y=c,A=u,D=d,L=p,z=_,J=m,V=v):(x=c,y=l,A=d,D=u,L=_,z=p,J=v,V=m)),I===0)return null;let Y=x/I,lt=y/I,C=1/I,W=A-Y*O,ot=D-lt*O,B=L-Y*G,H=z-lt*G,Z=J-Y*Q,pt=V-lt*Q,it=Z*H-pt*B,gt=W*pt-ot*Z,re=B*ot-H*W;if(s){if(it<0||gt<0||re<0)return null}else if((it<0||gt<0||re<0)&&(it>0||gt>0||re>0))return null;let Ut=it+gt+re;if(Ut===0)return null;let Vt=C*(it*O+gt*G+re*Q);return(Ut>0?Vt<0:Vt>0)?null:this.at(Vt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},No=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zu=new Ee,ds=new Do,ja=new nr,Gu=new N,Qa=new N,to=new N,eo=new N,Hu=new N,Vu=new N,Wu=new N,no=new xt,io=new xt,so=new xt,Oc=new be,ro=new be,qu=new N,ao=new N,Ae=class extends bi{constructor(t=new tn,e=new No){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Oc.fromBufferAttribute(a[c],e),o?ro.addScaledVector(Oc,u):ro.addScaledVector(Oc.sub(n),u))}n.add(ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(ja.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ja,Gu)===null||ds.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(zu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,E=T;M<E;M+=3){let b=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=oo(this,m,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),T=o.getX(g+1),M=o.getX(g+2);s=oo(this,a,t,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,E=T;M<E;M+=3){let b=M,x=M+1,y=M+2;s=oo(this,m,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,T=g+1,M=g+2;s=oo(this,a,t,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qp(i,t,e,n,s,r,a,o){let l;if(t.side===Pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",l,to),i.getVertexAttribute("position",c,eo);let h=Qp(i,t,e,n,Qa,to,eo,qu);if(h){let u=new N;zr.getBarycoord(qu,Qa,to,eo,u),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",c,so),h.uv=new xt().addScaledVector(no,u.x).addScaledVector(io,u.y).addScaledVector(so,u.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",c,so),h.uv1=new xt().addScaledVector(no,u.x).addScaledVector(io,u.y).addScaledVector(so,u.z)),a&&(i.getVertexAttribute("normal",o,Hu),i.getVertexAttribute("normal",l,Vu),i.getVertexAttribute("normal",c,Wu),h.normal=new N().addScaledVector(Hu,u.x).addScaledVector(Vu,u.y).addScaledVector(Wu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};zr.getNormal(Qa,to,eo,d.normal),h.face=d,h.barycoord=u}return h}var Uo=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ve,h=Ve,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ps=new nr,tm=new xt(.5,.5),lo=new N,_s=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-p,E-v).normalize(),s[1].setComponents(c+a,f+h,m+p,E+v).normalize(),s[2].setComponents(c+o,f+u,m+_,E+T).normalize(),s[3].setComponents(c-o,f-u,m-_,E-T).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,E-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,E-M).normalize(),e===qn)s[5].setComponents(c+l,f+d,m+g,E+M).normalize();else if(e===Or)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=tm.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xu=new Ee,Fo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(Xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Gr=class extends Sn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Sn{constructor(t,e,n=oi,s,r,a,o=Ve,l=Ve,c,h=yi,u=1){if(h!==yi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends Ni{constructor(t,e=oi,n=Fi,s,r,a=Ve,o=Ve,l,c=yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function p(_,g,m,v,T,M,E,b,x,y,I){let A=M/x,D=E/y,O=M/2,L=E/2,z=b/2,G=x+1,J=y+1,V=0,Q=0,Y=new N;for(let lt=0;lt<J;lt++){let C=lt*D-L;for(let W=0;W<G;W++){let ot=W*A-O;Y[_]=ot*v,Y[g]=C*T,Y[m]=z,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[m]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(W/x),u.push(1-lt/y),V+=1}}for(let lt=0;lt<y;lt++)for(let C=0;C<x;C++){let W=d+C+G*lt,ot=d+C+G*(lt+1),B=d+(C+1)+G*(lt+1),H=d+(C+1)+G*lt;l.push(W,ot,H),l.push(ot,B,H),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ui=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function v(){let M=new N,E=new N,b=0,x=(e-t)/n;for(let y=0;y<=r;y++){let I=[],A=y/r,D=A*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,z=L*l+o,G=Math.sin(z),J=Math.cos(z);E.x=D*G,E.y=-A*n+g,E.z=D*J,u.push(E.x,E.y,E.z),M.set(G,x,J).normalize(),d.push(M.x,M.y,M.z),f.push(L,1-A),I.push(p++)}_.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let A=_[I][y],D=_[I+1][y],O=_[I+1][y+1],L=_[I][y+1];(t>0||I!==0)&&(h.push(A,D,L),b+=3),(e>0||I!==r-1)&&(h.push(D,O,L),b+=3)}c.addGroup(m,b,0),m+=b}function T(M){let E=p,b=new xt,x=new N,y=0,I=M===!0?t:e,A=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let z=O/s*l+o,G=Math.cos(z),J=Math.sin(z);x.x=I*J,x.y=g*A,x.z=I*G,u.push(x.x,x.y,x.z),d.push(0,A,0),b.x=G*.5+.5,b.y=J*.5*A+.5,f.push(b.x,b.y),p++}for(let O=0;O<s;O++){let L=E+O,z=D+O;M===!0?h.push(z,z+1,L):h.push(z+1,z,L),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class i extends Ui{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oo=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Yu=new N,Zu=new N,Bc=new Eh,kc=new Eh,zc=new Eh,Mi=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Zu.subVectors(s[0],s[1]).add(s[0]),c=Zu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Bc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),kc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),zc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bc.calc(l),kc.calc(l),zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function em(i,t){let e=1-i;return e*e*t}function nm(i,t){return 2*(1-i)*i*t}function im(i,t){return i*i*t}function Dr(i,t,e,n){return em(i,t)+nm(i,e)+im(i,n)}function sm(i,t){let e=1-i;return e*e*e*t}function rm(i,t){let e=1-i;return 3*e*e*i*t}function am(i,t){return 3*(1-i)*i*i*t}function om(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return sm(i,t)+rm(i,e)+am(i,n)+om(i,s)}var qr=class extends kn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends kn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends kn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends kn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends kn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends kn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($u(o,l.x,c.x,h.x,u.x),$u(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Mi,CubicBezierCurve:qr,CubicBezierCurve3:Bo,EllipseCurve:ir,LineCurve:Xr,LineCurve3:ko,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:$r}),Go=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends Go{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new qr(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sr=class extends Jr{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}};function lm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=dm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Kr(r,a,e,o,l,c,0),a}function Wf(i,t,e,n,s){let r;if(s===wm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ju(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ju(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(Qr(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||He(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&_m(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hm(i,n,s,r):cm(i)){t.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=um(ys(i),t),Kr(i,t,e,n,s,r,2)):a===2&&fm(i,t,e,n,s,r):Kr(ys(i),t,e,n,s,r,1);break}}}function cm(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Lr(s,o,r,l,a,c,p.x,p.y)&&He(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=qc(f,p,t,e,n),v=qc(_,g,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=m&&M&&M.z<=v;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Lr(o,h,l,u,c,d,T.x,T.y)&&He(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Lr(o,h,l,u,c,d,M.x,M.y)&&He(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Lr(o,h,l,u,c,d,T.x,T.y)&&He(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Lr(o,h,l,u,c,d,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function um(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Xf(n,e,e.next,s)&&jr(n,s)&&jr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function fm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bm(a,o)){let l=Yf(a,o);a=ys(a,a.next),l=ys(l,l.next),Kr(a,t,e,n,s,r,0),Kr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vm(c))}s.sort(pm);for(let r=0;r<s.length;r++)e=mm(s[r],e);return e}function pm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mm(i,t){let e=gm(i,t);if(!e)return t;let n=Yf(e,i);return ys(n,n.next),ys(e,e.next)}function gm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);jr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xm(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function _m(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ym(s)}function ym(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Lr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&qf(i,t,e,n,s,r,a,o)}function bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mm(i,t)&&(jr(i,t)&&jr(t,i)&&Sm(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||rr(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Xf(i,t,e,n){let s=ho(He(i,t,e)),r=ho(He(i,t,n)),a=ho(He(e,n,i)),o=ho(He(e,n,t));return!!(s!==r&&a!==o||s===0&&co(i,e,t)||r===0&&co(i,n,t)||a===0&&co(e,i,n)||o===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function Mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jr(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function Sm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){let e=Xc(i.i,i.x,i.y),n=Xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=Xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yc=class{static triangulate(t,e,n=2){return lm(t,e,n)}},ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),ju(n,t);let a=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ju(n,e[l]);let o=Yc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ta=class i extends tn{constructor(t=new sr([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Tm,T,M=!1,E,b,x,y;if(m){T=m.getSpacedPoints(h),M=!0,d=!1;let rt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,rt),b=new N,x=new N,y=new N}d||(g=0,f=0,p=0,_=0);let I=o.extractPoints(c),A=I.shape,D=I.holes;!ms.isClockWise(A)&&(A=A.reverse());for(let rt=0,ct=D.length;rt<ct;rt++){let dt=D[rt];ms.isClockWise(dt)&&(D[rt]=dt.reverse())}function L(rt){let dt=10000000000000001e-36,Dt=rt[0];for(let vt=1;vt<=rt.length;vt++){let j=vt%rt.length,yt=rt[j],Wt=yt.x-Dt.x,oe=yt.y-Dt.y,pe=Wt*Wt+oe*oe,U=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Ie=dt*U*U;if(pe<=Ie){rt.splice(j,1),vt--;continue}Dt=yt}}L(A),D.forEach(L);let z=D.length,G=A;for(let rt=0;rt<z;rt++){let ct=D[rt];A=A.concat(ct)}function J(rt,ct,dt){return ct||$t("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ct,dt)}let V=A.length;function Q(rt,ct,dt){let Dt,vt,j,yt=rt.x-ct.x,Wt=rt.y-ct.y,oe=dt.x-rt.x,pe=dt.y-rt.y,U=yt*yt+Wt*Wt,Ie=yt*pe-Wt*oe;if(Math.abs(Ie)>Number.EPSILON){let se=Math.sqrt(U),Le=Math.sqrt(oe*oe+pe*pe),bt=ct.x-Wt/se,qe=ct.y+yt/se,Yt=dt.x-pe/Le,ee=dt.y+oe/Le,R=((Yt-bt)*pe-(ee-qe)*oe)/(yt*pe-Wt*oe);Dt=bt+yt*R-rt.x,vt=qe+Wt*R-rt.y;let S=Dt*Dt+vt*vt;if(S<=2)return new xt(Dt,vt);j=Math.sqrt(S/2)}else{let se=!1;yt>Number.EPSILON?oe>Number.EPSILON&&(se=!0):yt<-Number.EPSILON?oe<-Number.EPSILON&&(se=!0):Math.sign(Wt)===Math.sign(pe)&&(se=!0),se?(Dt=-Wt,vt=yt,j=Math.sqrt(U)):(Dt=yt,vt=Wt,j=Math.sqrt(U/2))}return new xt(Dt/j,vt/j)}let Y=[];for(let rt=0,ct=G.length,dt=ct-1,Dt=rt+1;rt<ct;rt++,dt++,Dt++)dt===ct&&(dt=0),Dt===ct&&(Dt=0),Y[rt]=Q(G[rt],G[dt],G[Dt]);let lt=[],C,W=Y.concat();for(let rt=0,ct=z;rt<ct;rt++){let dt=D[rt];C=[];for(let Dt=0,vt=dt.length,j=vt-1,yt=Dt+1;Dt<vt;Dt++,j++,yt++)j===vt&&(j=0),yt===vt&&(yt=0),C[Dt]=Q(dt[Dt],dt[j],dt[yt]);lt.push(C),W=W.concat(C)}let ot;if(g===0)ot=ms.triangulateShape(G,D);else{let rt=[],ct=[];for(let dt=0;dt<g;dt++){let Dt=dt/g,vt=f*Math.cos(Dt*Math.PI/2),j=p*Math.sin(Dt*Math.PI/2)+_;for(let yt=0,Wt=G.length;yt<Wt;yt++){let oe=J(G[yt],Y[yt],j);gt(oe.x,oe.y,-vt),Dt===0&&rt.push(oe)}for(let yt=0,Wt=z;yt<Wt;yt++){let oe=D[yt];C=lt[yt];let pe=[];for(let U=0,Ie=oe.length;U<Ie;U++){let se=J(oe[U],C[U],j);gt(se.x,se.y,-vt),Dt===0&&pe.push(se)}Dt===0&&ct.push(pe)}}ot=ms.triangulateShape(rt,ct)}let B=ot.length,H=p+_;for(let rt=0;rt<V;rt++){let ct=d?J(A[rt],W[rt],H):A[rt];M?(x.copy(E.normals[0]).multiplyScalar(ct.x),b.copy(E.binormals[0]).multiplyScalar(ct.y),y.copy(T[0]).add(x).add(b),gt(y.x,y.y,y.z)):gt(ct.x,ct.y,0)}for(let rt=1;rt<=h;rt++)for(let ct=0;ct<V;ct++){let dt=d?J(A[ct],W[ct],H):A[ct];M?(x.copy(E.normals[rt]).multiplyScalar(dt.x),b.copy(E.binormals[rt]).multiplyScalar(dt.y),y.copy(T[rt]).add(x).add(b),gt(y.x,y.y,y.z)):gt(dt.x,dt.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){let ct=rt/g,dt=f*Math.cos(ct*Math.PI/2),Dt=p*Math.sin(ct*Math.PI/2)+_;for(let vt=0,j=G.length;vt<j;vt++){let yt=J(G[vt],Y[vt],Dt);gt(yt.x,yt.y,u+dt)}for(let vt=0,j=D.length;vt<j;vt++){let yt=D[vt];C=lt[vt];for(let Wt=0,oe=yt.length;Wt<oe;Wt++){let pe=J(yt[Wt],C[Wt],Dt);M?gt(pe.x,pe.y+T[h-1].y,T[h-1].x+dt):gt(pe.x,pe.y,u+dt)}}}Z(),pt();function Z(){let rt=s.length/3;if(d){let ct=0,dt=V*ct;for(let Dt=0;Dt<B;Dt++){let vt=ot[Dt];re(vt[2]+dt,vt[1]+dt,vt[0]+dt)}ct=h+g*2,dt=V*ct;for(let Dt=0;Dt<B;Dt++){let vt=ot[Dt];re(vt[0]+dt,vt[1]+dt,vt[2]+dt)}}else{for(let ct=0;ct<B;ct++){let dt=ot[ct];re(dt[2],dt[1],dt[0])}for(let ct=0;ct<B;ct++){let dt=ot[ct];re(dt[0]+V*h,dt[1]+V*h,dt[2]+V*h)}}n.addGroup(rt,s.length/3-rt,0)}function pt(){let rt=s.length/3,ct=0;it(G,ct),ct+=G.length;for(let dt=0,Dt=D.length;dt<Dt;dt++){let vt=D[dt];it(vt,ct),ct+=vt.length}n.addGroup(rt,s.length/3-rt,1)}function it(rt,ct){let dt=rt.length;for(;--dt>=0;){let Dt=dt,vt=dt-1;vt<0&&(vt=rt.length-1);for(let j=0,yt=h+g*2;j<yt;j++){let Wt=V*j,oe=V*(j+1),pe=ct+Dt+Wt,U=ct+vt+Wt,Ie=ct+vt+oe,se=ct+Dt+oe;Ut(pe,U,Ie,se)}}}function gt(rt,ct,dt){l.push(rt),l.push(ct),l.push(dt)}function re(rt,ct,dt){Vt(rt),Vt(ct),Vt(dt);let Dt=s.length/3,vt=v.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);ie(vt[0]),ie(vt[1]),ie(vt[2])}function Ut(rt,ct,dt,Dt){Vt(rt),Vt(ct),Vt(Dt),Vt(ct),Vt(dt),Vt(Dt);let vt=s.length/3,j=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ie(j[0]),ie(j[1]),ie(j[3]),ie(j[1]),ie(j[2]),ie(j[3])}function Vt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ie(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Em(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zo[s.type]().fromJSON(s)),new i(n,t.options)}},Tm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-u),new xt(d,1-p),new xt(_,1-m)]:[new xt(o,1-l),new xt(h,1-u),new xt(f,1-p),new xt(g,1-m)]}};function Em(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ea=class i extends tn{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new xt,f=new N,p=new N,_=new N,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=e;v++){let T=n+v*h*s,M=Math.sin(T),E=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*E,a.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),o.push(d.x,d.y);let x=l[3*b+0]*M,y=l[3*b+1],I=l[3*b+0]*E;c.push(x,y,I)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let M=T+v*t.length,E=M,b=M+t.length,x=M+t.length+1,y=M+1;r.push(E,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var wn=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let T=0;T<c;T++){let M=T*u-r;p.push(M,-v,0),_.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),b=v+1+c*m;f.push(T,M,b),f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vs=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],T=m/n,M=a+T*o,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let I=y/e,A=s+I*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(I+x,1-T),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let T=h[m][v+1],M=h[m][v],E=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&f.push(T,M,b),(m!==n-1||l<Math.PI)&&f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var na=class i extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,p=new N;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ia=class i extends tn{constructor(t=new Zr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new xt,h=new N,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function _(){for(let T=0;T<e;T++)g(T);g(r===!1?e:0),v(),m()}function g(T){h=t.getPointAt(T/e,h);let M=a.normals[T],E=a.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,y=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+y*E.x,l.y=I*M.y+y*E.y,l.z=I*M.z+y*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let M=1;M<=s;M++){let E=(s+1)*(T-1)+(M-1),b=(s+1)*T+(M-1),x=(s+1)*T+M,y=(s+1)*(T-1)+M;p.push(E,b,y),p.push(b,x,y)}}function v(){for(let T=0;T<=e;T++)for(let M=0;M<=s;M++)c.x=T/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qu(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Zf={clone:Es,merge:Tn},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vo=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-n;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,l=2*n-e;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*_+.5*p,M=f*g-f*_;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+T*a[l+E]+M*a[u+E];return r}},Xo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Yo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],T=u[m+1],M=t*d+p*2,E=h[M],b=h[M+1],x=Pm(n,e,v,E,s);r[p]=$f(x,_,T,b,g)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Im(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$f(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Im(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uo(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uo(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uo(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ro;var $i=class extends zn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ur;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Jo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="number";var Ko=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends zn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ur;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="vector";var _o={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Qo,ar=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,tl=class extends ar{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=_o.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=qs.get(a);u===void 0&&(u=[],qs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Js("img");function l(){h(),e&&e(this);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),_o.remove(`image:${t}`);let d=qs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}qs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_o.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ra=class extends ar{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,a=new tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var fo=new N,po=new Dn,gi=new N,aa=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fo,po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new N,sf=new xt,rf=new xt,Cn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ki=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var bs=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xs=-90,Ys=1,or=class extends bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Xs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Xs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new Cn(Xs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new Cn(Xs,Ys,t,e);o.layers=this.layers,this.add(o);let l=new Cn(Xs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Xs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},el=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",Lm=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",Dm="[^"+Rh.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",Ch),Um=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Bm=new RegExp("^"+Nm+Um+Fm+Om+"$"),km=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],Zc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){let e=Bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(e.objectIndex)||mo.includes(s)||mo.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Zc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var $c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ih(i,t,e,n){let s=zm(n);switch(e){case mh:return i*t;case xh:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case gh:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case dl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case ma:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case Gn:case uh:return{byteLength:1,components:1};case hr:case fh:case Hn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case oi:case il:case Nn:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _d(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,l0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,c0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,X0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Y0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,e1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,i1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,d1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,m1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,S1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:$m,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:d0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:_0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:b0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:w0,colorspace_pars_fragment:T0,envmap_fragment:E0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:N0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:G0,lights_toon_pars_fragment:H0,lights_phong_fragment:V0,lights_phong_pars_fragment:W0,lights_physical_fragment:q0,lights_physical_pars_fragment:X0,lights_fragment_begin:Y0,lights_fragment_maps:Z0,lights_fragment_end:$0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:bg,opaque_fragment:Mg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Eg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:kg,tonemapping_fragment:zg,tonemapping_pars_fragment:Gg,transmission_fragment:Hg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:qg,uv_vertex:Xg,worldpos_vertex:Yg,background_vert:Zg,background_frag:$g,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:t1,depth_frag:e1,distance_vert:n1,distance_frag:i1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:a1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:h1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:x1,meshphysical_vert:_1,meshphysical_frag:y1,meshtoon_vert:v1,meshtoon_frag:b1,points_vert:M1,points_frag:S1,shadow_vert:w1,shadow_frag:T1,sprite_vert:E1,sprite_frag:A1},ya=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Yn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ms});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===ws&&(e.minFilter=pn),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new Ae(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,t,e){return new ya(i,{minFilter:ws,generateMipmaps:t,type:Hn,colorSpace:gs,depthBuffer:e})}function dr(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Pn,blending:Ms,depthTest:!1,depthWrite:!1})}function Kf(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jf(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R1=256,Qf=256,C1=512,Dh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kl(6/r),16),R1),o=Math.min(2*a,Qf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vl(a,!1,!1),n.texture.minFilter=pn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=I1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(kl(s),Qf),C1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function I1(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ti={basic:{uniforms:Tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Tn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Tn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Tn([Pt.points,Pt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Tn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Tn([Pt.common,Pt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Tn([Pt.sprite,Pt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Tn([Pt.common,Pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Tn([Pt.lights,Pt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ti.physical={uniforms:Tn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var zl={r:0,b:0,g:0},P1=new Ee,yd=new ne;yd.set(-1,0,0,0,1,0,0,0,1);function L1(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Fi||x===Qi||x===ca||x===ha)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(E):b=t.get(b)}return b}function g(E){let b=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Dh(i)),x.renderTarget=p.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(E){let b=!1,x=_(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ae(new Yn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Es(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ae(new wn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Es(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,b){E.getRGB(zl,Ah(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:m,addToRenderList:v,dispose:M}}function D1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,L,z,G){let J=!1,V=u(D,z,L,O);r!==V&&(r=V,c(r.object)),J=f(D,z,L,G),J&&p(D,z,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(D,O,L,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,O,L,z){let G=z.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let V=D.isInstancedMesh===!0?D.id:0,Q=J[V];Q===void 0&&(Q={},J[V]=Q);let Y=Q[L.id];Y===void 0&&(Y={},Q[L.id]=Y);let lt=Y[G];return lt===void 0&&(lt=d(l()),Y[G]=lt),lt}function d(D){let O=[],L=[],z=[];for(let G=0;G<e;G++)O[G]=0,L[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:z,object:D,attributes:{},index:null}}function f(D,O,L,z){let G=r.attributes,J=O.attributes,V=0,Q=L.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let C=G[Y],W=J[Y];if(W===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),C===void 0||C.attribute!==W||W&&C.data!==W.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(D,O,L,z){let G={},J=O.attributes,V=0,Q=L.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let C=J[Y];C===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(C=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(C=D.instanceColor));let W={};W.attribute=C,C&&C.data&&(W.data=C.data),G[Y]=W,V++}r.attributes=G,r.attributesNum=V,r.index=z}function _(){let D=r.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let L=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;L[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),G[D]!==O&&(i.vertexAttribDivisor(D,O),G[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let L=0,z=O.length;L<z;L++)O[L]!==D[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function T(D,O,L,z,G,J,V){V===!0?i.vertexAttribIPointer(D,O,L,G,J):i.vertexAttribPointer(D,O,L,z,G,J)}function M(D,O,L,z){_();let G=z.attributes,J=L.getAttributes(),V=O.defaultAttributeValues;for(let Q in J){let Y=J[Q];if(Y.location>=0){let lt=G[Q];if(lt===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor)),lt!==void 0){let C=lt.normalized,W=lt.itemSize,ot=t.get(lt);if(ot===void 0)continue;let B=ot.buffer,H=ot.type,Z=ot.bytesPerElement,pt=H===i.INT||H===i.UNSIGNED_INT||lt.gpuType===il;if(lt.isInterleavedBufferAttribute){let it=lt.data,gt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,re=lt.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Ut=0;Ut<Y.locationSize;Ut++)m(Y.location+Ut,it.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ut=0;Ut<Y.locationSize;Ut++)g(Y.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ut=0;Ut<Y.locationSize;Ut++)T(Y.location+Ut,W/Y.locationSize,H,C,gt*Z,(re+W/Y.locationSize*Ut)*Z,pt)}else{if(lt.isInstancedBufferAttribute){for(let it=0;it<Y.locationSize;it++)m(Y.location+it,lt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let it=0;it<Y.locationSize;it++)g(Y.location+it);i.bindBuffer(i.ARRAY_BUFFER,B);for(let it=0;it<Y.locationSize;it++)T(Y.location+it,W/Y.locationSize,H,C,W*Z,W/Y.locationSize*it*Z,pt)}}else if(V!==void 0){let C=V[Q];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(Y.location,C);break;case 3:i.vertexAttrib3fv(Y.location,C);break;case 4:i.vertexAttrib4fv(Y.location,C);break;default:i.vertexAttrib1fv(Y.location,C)}}}}v()}function E(){I();for(let D in n){let O=n[D];for(let L in O){let z=O[L];for(let G in z){let J=z[G];for(let V in J)h(J[V].object),delete J[V];delete z[G]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let L in O){let z=O[L];for(let G in z){let J=z[G];for(let V in J)h(J[V].object),delete J[V];delete z[G]}}delete n[D.id]}function x(D){for(let O in n){let L=n[O];for(let z in L){let G=L[z];if(G[D.id]===void 0)continue;let J=G[D.id];for(let V in J)h(J[V].object),delete J[V];delete G[D.id]}}}function y(D){for(let O in n){let L=n[O],z=D.isInstancedMesh===!0?D.id:0,G=L[z];if(G!==void 0){for(let J in G){let V=G[J];for(let Q in V)h(V[Q].object),delete V[Q];delete G[J]}delete L[z],Object.keys(L).length===0&&delete n[O]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function N1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Nn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:b}}function F1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ai,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,T=v*4,M=m.clippingState||null;l.value=M,M=h(p,d,T,f);for(let E=0;E!==T;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,M=f;T!==_;++T,M+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var td=256,O1=3,B1=20,vd=256,bd=16,k1=3,z1=new N,G1=new te,Wl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=z1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(G1));let g=new or(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(td,kl(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===Qi?this._setSize(t.image.length===0?td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-O1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=V1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-k1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function H1(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function V1(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function W1(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function q1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ca||f===ha)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new ya(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ca||f===ha,_=f===Fi||f===Qi;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Wl(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Wl(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ca?d.mapping=Fi:f===ha&&(d.mapping=Qi),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function X1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function Y1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,T=g.count>=65535?er:tr,M=new T(Math.ceil(v/3)*6,1),E=M.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,I=0;y<v;y+=3){let A=x[y+0],D=x[y+1],O=x[y+2];E[I++]=A,E[I++]=D,E[I++]=D,E[I++]=O,E[I++]=O,E[I++]=A}}else{m=g.version;for(let x=0,y=0;x<v;x+=3){let I=x+0,A=x+1,D=x+2;E[y++]=I,E[y++]=A,E[y++]=A,E[y++]=D,E[y++]=D,E[y++]=I}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Z1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*u),x=new Br(b,M,E,u);x.type=Nn,x.needsUpdate=!0;let y=T*4;for(let A=0;A<u;A++){let D=g[A],O=m[A],L=v[A],z=M*E*4*A;for(let G=0;G<D.count;G++){let J=G*y;f===!0&&(s.fromBufferAttribute(D,G),b[z+J+0]=s.x,b[z+J+1]=s.y,b[z+J+2]=s.z,b[z+J+3]=0),p===!0&&(s.fromBufferAttribute(O,G),b[z+J+4]=s.x,b[z+J+5]=s.y,b[z+J+6]=s.z,b[z+J+7]=0),_===!0&&(s.fromBufferAttribute(L,G),b[z+J+8]=s.x,b[z+J+9]=s.y,b[z+J+10]=s.z,b[z+J+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new xt(M,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var j1={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function Q1(i,t,e,n,s,r){let a=new In(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(h,u),f=new Ki(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,T=[],M=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let y=0;y<T.length;y++){let I=T[y];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,y=a.height;T.length>0&&o===null&&(o=new In(x,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new In(x,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ni(x,y),r===!0&&(c.format=Si,c.type=Ts)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<T.length;A++){let D=T[A];D.setSize&&D.setSize(x,y),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===Zn&&T.length===0)return!1;if(v=x,x!==null){let y=x.width,I=x.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Zn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let I=a,A=o;for(let D=0;D<T.length;D++){let O=T[D];O.enabled!==!1&&(O.render(b,A,I,y),O.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},ge.getTransfer(p)===Te&&(u.defines.SRGB_TRANSFER="");let D=j1[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Md=new Sn,Sd=new Ni(1,1),wd=new Hr(1),Td=new Br,Ed=new Lo,Ad=new Gr,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),nn(e,n)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),nn(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),nn(e,n)}}function ox(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(Sd):r=Md,e.setTexture2D(t||r,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(wd):r=Ad,e.setTextureCube(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Td,s)}function yx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function vx(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function Mx(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Sx(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function wx(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tx(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ex(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ax(i,t){i.uniform1iv(this.addr,t)}function Rx(i,t){i.uniform2iv(this.addr,t)}function Cx(i,t){i.uniform3iv(this.addr,t)}function Ix(i,t){i.uniform4iv(this.addr,t)}function Px(i,t){i.uniform1uiv(this.addr,t)}function Lx(i,t){i.uniform2uiv(this.addr,t)}function Dx(i,t){i.uniform3uiv(this.addr,t)}function Nx(i,t){i.uniform4uiv(this.addr,t)}function Ux(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Sd):a=Md;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(wd):a=Ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function kx(i){switch(i){case 5126:return vx;case 35664:return bx;case 35665:return Mx;case 35666:return Sx;case 35674:return wx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function zx(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(e,c===void 0?new Nh(o,i,t):new Uh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Fh(o),ad(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Hx=0;function Vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ld=new ne;function Wx(i){ge._getMatrix(ld,ge.workingColorSpace,i);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vx(i.getShaderSource(t),o)}else return r}function qx(i,t){let e=Wx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xx={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[rh]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function Yx(i,t){let e=Xx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new N;function Zx(){ge.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(jx,Qx)}function Qx(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(t_,e_)}function e_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var n_={[oa]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function i_(i){return n_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[Qi]:"ENVMAP_MODE_REFRACTION"};function r_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[eh]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a_[i.combine]||"ENVMAP_BLENDING_NONE"}function l_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=r_(e),u=o_(e),d=$x(e),f=Jx(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(_=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=Oh(a),a=hd(a,e),a=ud(a,e),o=Oh(o),o=hd(o,e),o=ud(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,T=m+g+o,M=od(s,s.VERTEX_SHADER,v),E=od(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",z=D.trim(),G=O.trim(),J=L.trim(),V=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let Y=cd(s,M,"vertex"),lt=cd(s,E,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+Y+`
`+lt)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):(G===""||J==="")&&(Q=!1);Q&&(A.diagnostics={runnable:V,programLog:z,vertexShader:{log:G,prefix:_},fragmentShader:{log:J,prefix:g}})}s.deleteShader(M),s.deleteShader(E),x=new fr(s,p),y=Kx(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Gx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var c_=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}};function h_(i){return i===ts||i===ma||i===ga}function u_(i,t,e,n,s,r){let a=new kr,o=new Bh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,I,A,D,O){let L=A.fog,z=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||G,J),Q=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,C=lt!==void 0?lt.length:0,W=0;z.morphAttributes.position!==void 0&&(W=1),z.morphAttributes.normal!==void 0&&(W=2),z.morphAttributes.color!==void 0&&(W=3);let ot,B,H,Z;if(Q){let It=Ti[Q];ot=It.vertexShader,B=It.fragmentShader}else{ot=x.vertexShader,B=x.fragmentShader;let It=o.getVertexShaderStage(x),le=o.getFragmentShaderStage(x);o.update(x,It,le),H=It.id,Z=le.id}let pt=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),gt=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,Ut=!!x.map,Vt=!!x.matcap,ie=!!V,rt=ie&&V.isPMREMTexture===!0,ct=!!x.aoMap,dt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,j=!!x.displacementMap,yt=!!x.emissiveMap,Wt=!!x.metalnessMap,oe=!!x.roughnessMap,pe=x.anisotropy>0,U=x.clearcoat>0,Ie=x.diffuseRoughness>0,se=x.dispersion>0,Le=x.retroreflectivity>0,bt=x.iridescence>0,qe=x.sheen>0,Yt=x.transmission>0,ee=pe&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,q=U&&!!x.clearcoatRoughnessMap,ht=Ie&&!!x.diffuseRoughnessMap,at=bt&&!!x.iridescenceMap,Mt=bt&&!!x.iridescenceThicknessMap,wt=qe&&!!x.sheenColorMap,et=qe&&!!x.sheenRoughnessMap,nt=!!x.specularMap,St=!!x.specularColorMap,Ft=!!x.specularIntensityMap,P=Yt&&!!x.transmissionMap,tt=Yt&&!!x.thicknessMap,ut=!!x.gradientMap,_t=!!x.alphaMap,At=x.alphaTest>0,Ct=!!x.alphaHash,Jt=!!x.extensions,ft=Zn;x.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ae=rt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ht={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:B,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:gt,instancingColor:gt&&D.instanceColor!==null,instancingMorph:gt&&D.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:Vt,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:rt,envMapMaxLod:rt?ae.length-1:null,envMapSize:rt?ae[0].width:null,aoMap:ct,lightMap:dt,bumpMap:Dt,normalMap:vt,displacementMap:j,emissiveMap:yt,normalMapObjectSpace:vt&&x.normalMapType===Pf,normalMapTangentSpace:vt&&x.normalMapType===_h,packedNormalMap:vt&&x.normalMapType===_h&&h_(x.normalMap.format),metalnessMap:Wt,roughnessMap:oe,anisotropy:pe,anisotropyMap:ee,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Ie,diffuseRoughnessMap:ht,dispersion:se,retroreflection:Le,iridescence:bt,iridescenceMap:at,iridescenceThicknessMap:Mt,sheen:qe,sheenColorMap:wt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:St,specularIntensityMap:Ft,transmission:Yt,transmissionMap:P,thicknessMap:tt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===cr&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:At,alphaHash:Ct,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:ct&&f(x.aoMap.channel),lightMapUv:dt&&f(x.lightMap.channel),bumpMapUv:Dt&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:j&&f(x.displacementMap.channel),emissiveMapUv:yt&&f(x.emissiveMap.channel),metalnessMapUv:Wt&&f(x.metalnessMap.channel),roughnessMapUv:oe&&f(x.roughnessMap.channel),anisotropyMapUv:ee&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:nt&&f(x.specularMap.channel),specularColorMapUv:St&&f(x.specularColorMap.channel),specularIntensityMapUv:Ft&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:tt&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(vt||pe),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Ut||_t),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:W,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:yt&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=d[x.type],I;if(y){let A=Ti[y];I=Zf.clone(A.uniforms)}else I=x.uniforms;return I}function T(x,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new l_(i,y,x,s),c.push(I),h.set(y,I)),I}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:b}}function f_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function l(d,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let T=o(d,f,p,_,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(d,f,p,_,g,m){let v=o(d,f,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||d_),n.length>1&&n.sort(f||pd),s.length>1&&s.sort(f||pd)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function p_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new md,i.set(n,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new te};break;case"SpotLight":e={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function g_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x_=0;function __(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y_(i){let t=new m_,e=g_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ee,a=new Ee;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,v=0,T=0,M=0,E=0,b=0,x=0,y=0,I=0;c.sort(__);for(let D=0,O=c.length;D<O;D++){let L=c[D],z=L.color,G=L.intensity,J=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ts?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*G,u+=z.g*G,d+=z.b*G;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,lt=e.get(L);lt.shadowIntensity=Y.intensity,lt.shadowBias=Y.bias,lt.shadowNormalBias=Y.normalBias,lt.shadowRadius=Y.radius,lt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=V;let C=Y.getViewportCount();for(let W=0;W<C;W++)n.sunShadowMatrix[_+W]=Y.getMatrix(W),n.sunShadowCascade[_+W]=Y._cascadeData[W];_+=C,p++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,lt=e.get(L);lt.shadowIntensity=Y.intensity,lt.shadowBias=Y.bias,lt.shadowNormalBias=Y.normalBias,lt.shadowRadius=Y.radius,lt.shadowMapSize=Y.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=L.shadow.matrix,E++}n.directional[g]=Q,g++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(z).multiplyScalar(G),Q.distance=J,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[v]=Q;let Y=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,Y.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[v]=Y.matrix,L.castShadow){let lt=e.get(L);lt.shadowIntensity=Y.intensity,lt.shadowBias=Y.bias,lt.shadowNormalBias=Y.normalBias,lt.shadowRadius=Y.radius,lt.shadowMapSize=Y.mapSize,n.spotShadow[v]=lt,n.spotShadowMap[v]=V,x++}v++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(z).multiplyScalar(G),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=Q,T++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let Y=L.shadow,lt=e.get(L);lt.shadowIntensity=Y.intensity,lt.shadowBias=Y.bias,lt.shadowNormalBias=Y.normalBias,lt.shadowRadius=Y.radius,lt.shadowMapSize=Y.mapSize,lt.shadowCameraNear=Y.camera.near,lt.shadowCameraFar=Y.camera.far,n.pointShadow[m]=lt,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=Q,m++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(G),Q.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[M]=Q,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=y,n.version=x_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function gd(i){let t=new y_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function v_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gd(i),t.set(s,[o])):r>=a.length?(o=new gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],w_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],xd=new Ee,xa=new N,Lh=new N;function T_(i,t,e){let n=new _s,s=new xt,r=new xt,a=new be,o=new Vo,l=new Wo,c={},h=e.maxTextureSize,u={[ji]:Pn,[Pn]:ji,[mn]:mn},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:b_,fragmentShader:M_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new tn;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(b,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===lf&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=b.length;z<G;z++){let J=b[z],V=J.shadow;if(V===void 0){Kt("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===lr){if(J.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new In(s.x,s.y,{format:ts,type:Hn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Ni(s.x,s.y,Nn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve}else J.isPointLight?(V.map=new ya(s.x),V.map.depthTexture=new Hr(s.x,oi)):(V.map=new In(s.x,s.y),V.map.depthTexture=new Ni(s.x,s.y,oi)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=yi,this.type===oa?(V.map.depthTexture.compareFunction=Y?vh:yh,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let lt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,y);let C=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let W=0;W<lt;W++){let ot=V.getCamera(W);if(J.isPointLight){let B=V.camera,H=V.matrix,Z=J.distance||B.far;Z!==B.far&&(B.far=Z,B.updateProjectionMatrix()),xa.setFromMatrixPosition(J.matrixWorld),B.position.copy(xa),Lh.copy(B.position),Lh.add(S_[W]),B.up.copy(w_[W]),B.lookAt(Lh),B.updateMatrixWorld(),H.makeTranslation(-xa.x,-xa.y,-xa.z),xd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V._frustum.setFromProjectionMatrix(xd,B.coordinateSystem,B.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,W),i.clear();else{W===0&&(i.setRenderTarget(V.map),i.clear());let B=V.getViewport(W);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(a)}n=V.getFrustum(W),M(x,y,ot,J,C,this.type)}V.isPointLightShadow!==!0&&this.type===lr&&v(V,y),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,A,D)};function v(b,x){let y=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new In(s.x,s.y,{format:ts,type:Hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(b,x,y,I){let A=null,D=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)A=D;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,L=x.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let G=z[L];G===void 0&&(G=A.clone(),z[L]=G,x.addEventListener("dispose",E)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,I===lr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=y}return A}function M(b,x,y,I,A,D){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===lr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let z=t.update(b),G=b.material;if(Array.isArray(G)){let J=z.groups;for(let V=0,Q=J.length;V<Q;V++){let Y=J[V],lt=G[Y.materialIndex];if(lt&&lt.visible){let C=T(b,lt,I,D);b.onBeforeShadow(i,b,x,y,z,C,Y),i.renderBufferDirect(y,null,z,C,b,Y),b.onAfterShadow(i,b,x,y,z,C,Y)}}}else if(G.visible){let J=T(b,G,I,D);b.onBeforeShadow(i,b,x,y,z,J,null),i.renderBufferDirect(y,null,z,J,b,null),b.onAfterShadow(i,b,x,y,z,J,null)}}let L=b.children;for(let z=0,G=L.length;z<G;z++)M(L[z],x,y,I,A,D)}function E(b){b.target.removeEventListener("dispose",E);for(let y in c){let I=c[y],A=b.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function E_(i,t){function e(){let P=!1,tt=new be,ut=null,_t=new be(0,0,0,0);return{setMask:function(At){ut!==At&&!P&&(i.colorMask(At,At,At,At),ut=At)},setLocked:function(At){P=At},setClear:function(At,Ct,Jt,ft,ae){ae===!0&&(At*=ft,Ct*=ft,Jt*=ft),tt.set(At,Ct,Jt,ft),_t.equals(tt)===!1&&(i.clearColor(At,Ct,Jt,ft),_t.copy(tt))},reset:function(){P=!1,ut=null,_t.set(-1,0,0,0)}}}function n(){let P=!1,tt=!1,ut=null,_t=null,At=null;return{setReversed:function(Ct){if(tt!==Ct){let Jt=t.get("EXT_clip_control");Ct?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),tt=Ct;let ft=At;At=null,this.setClear(ft)}},getReversed:function(){return tt},setTest:function(Ct){Ct?it(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!P&&(i.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if(tt&&(Ct=Hf[Ct]),_t!==Ct){switch(Ct){case yo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ct}},setLocked:function(Ct){P=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,tt&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){P=!1,ut=null,_t=null,At=null,tt=!1}}}function s(){let P=!1,tt=null,ut=null,_t=null,At=null,Ct=null,Jt=null,ft=null,ae=null;return{setTest:function(Ht){P||(Ht?it(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Ht){tt!==Ht&&!P&&(i.stencilMask(Ht),tt=Ht)},setFunc:function(Ht,It,le){(ut!==Ht||_t!==It||At!==le)&&(i.stencilFunc(Ht,It,le),ut=Ht,_t=It,At=le)},setOp:function(Ht,It,le){(Ct!==Ht||Jt!==It||ft!==le)&&(i.stencilOp(Ht,It,le),Ct=Ht,Jt=It,ft=le)},setLocked:function(Ht){P=Ht},setClear:function(Ht){ae!==Ht&&(i.clearStencil(Ht),ae=Ht)},reset:function(){P=!1,tt=null,ut=null,_t=null,At=null,Ct=null,Jt=null,ft=null,ae=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,T=null,M=null,E=null,b=null,x=null,y=new te(0,0,0),I=0,A=!1,D=null,O=null,L=null,z=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=Q>=2);let lt=null,C={},W=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),B=new be().fromArray(W),H=new be().fromArray(ot);function Z(P,tt,ut,_t){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(P,Ct),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ut;Jt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(tt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let pt={};pt[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc($s),vt(!1),j(Jc),it(i.CULL_FACE),dt(Ms);function it(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function gt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function re(P,tt){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[P]===tt?!1:(i.bindFramebuffer(P,tt),d[P]=tt,!0)}function Ut(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function Vt(P,tt){let ut=p,_t=!1;if(P){ut=f.get(tt),ut===void 0&&(ut=[],f.set(tt,ut));let At=P.textures;if(ut.length!==At.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Jt=At.length;Ct<Jt;Ct++)ut[Ct]=i.COLOR_ATTACHMENT0+Ct;ut.length=At.length,_t=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ut)}function ie(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let rt={[Ss]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};rt[ff]=i.MIN,rt[df]=i.MAX;let ct={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(P,tt,ut,_t,At,Ct,Jt,ft,ae,Ht){if(P===Ms){g===!0&&(gt(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),P!==cf){if(P!==m||Ht!==A){if((v!==Ss||E!==Ss)&&(i.blendEquation(i.FUNC_ADD),v=Ss,E=Ss),Ht)switch(P){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}T=null,M=null,b=null,x=null,y.set(0,0,0),I=0,m=P,A=Ht}return}At=At||tt,Ct=Ct||ut,Jt=Jt||_t,(tt!==v||At!==E)&&(i.blendEquationSeparate(rt[tt],rt[At]),v=tt,E=At),(ut!==T||_t!==M||Ct!==b||Jt!==x)&&(i.blendFuncSeparate(ct[ut],ct[_t],ct[Ct],ct[Jt]),T=ut,M=_t,b=Ct,x=Jt),(ft.equals(y)===!1||ae!==I)&&(i.blendColor(ft.r,ft.g,ft.b,ae),y.copy(ft),I=ae),m=P,A=!1}function Dt(P,tt){P.side===mn?gt(i.CULL_FACE):it(i.CULL_FACE);let ut=P.side===Pn;tt&&(ut=!ut),vt(ut),P.blending===cr&&P.transparent===!1?dt(Ms):dt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let _t=P.stencilWrite;o.setTest(_t),_t&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Wt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function j(P){P!==af?(it(i.CULL_FACE),P!==O&&(P===Jc?i.cullFace(i.BACK):P===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),O=P}function yt(P){P!==L&&(V&&i.lineWidth(P),L=P)}function Wt(P,tt,ut){P?(it(i.POLYGON_OFFSET_FILL),(z!==tt||G!==ut)&&(z=tt,G=ut,a.getReversed()&&(tt=-tt,ut=-ut),i.polygonOffset(tt,ut))):gt(i.POLYGON_OFFSET_FILL)}function oe(P){P?it(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function pe(P){P===void 0&&(P=i.TEXTURE0+J-1),lt!==P&&(i.activeTexture(P),lt=P)}function U(P,tt,ut){ut===void 0&&(lt===null?ut=i.TEXTURE0+J-1:ut=lt);let _t=C[ut];_t===void 0&&(_t={type:void 0,texture:void 0},C[ut]=_t),(_t.type!==P||_t.texture!==tt)&&(lt!==ut&&(i.activeTexture(ut),lt=ut),i.bindTexture(P,tt||pt[P]),_t.type=P,_t.texture=tt)}function Ie(){let P=C[lt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function bt(){try{i.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function qe(){try{i.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function ht(){try{i.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function at(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function Mt(P,tt){u[P]!==tt&&(i.pixelStorei(P,tt),u[P]=tt)}function wt(P){B.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),B.copy(P))}function et(P){H.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),H.copy(P))}function nt(P,tt){let ut=c.get(tt);ut===void 0&&(ut=new WeakMap,c.set(tt,ut));let _t=ut.get(P);_t===void 0&&(_t=i.getUniformBlockIndex(tt,P.name),i.uniformBlockBinding(tt,_t,_t),ut.set(P,_t))}function St(P,tt,ut){let At=c.get(tt).get(P);l[At]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ut),l[At]=ut)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},lt=null,C={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,T=null,M=null,E=null,b=null,x=null,y=new te(0,0,0),I=0,A=!1,D=null,O=null,L=null,z=null,G=null,B.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:gt,bindFramebuffer:re,getBoundFramebuffer:Ut,drawBuffers:Vt,useProgram:ie,setBlending:dt,setMaterial:Dt,setFlipSided:vt,setCullFace:j,setLineWidth:yt,setPolygonOffset:Wt,setScissorTest:oe,activeTexture:pe,bindTexture:U,unbindTexture:Ie,compressedTexImage2D:se,compressedTexImage3D:Le,texImage2D:q,texImage3D:ht,pixelStorei:Mt,getParameter:at,updateUBOMapping:nt,uniformBlockBinding:St,texStorage2D:R,texStorage3D:S,texSubImage2D:bt,texSubImage3D:qe,compressedTexSubImage2D:Yt,compressedTexSubImage3D:ee,scissor:wt,viewport:et,reset:Ft}}function A_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):Js("canvas")}function v(R,S,q){let ht=1,at=ee(R);if((at.width>q||at.height>q)&&(ht=q/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Mt=Math.floor(ht*at.width),wt=Math.floor(ht*at.height);d===void 0&&(d=m(Mt,wt));let et=S?m(Mt,wt):d;return et.width=Mt,et.height=wt,et.getContext("2d").drawImage(R,0,0,Mt,wt),Kt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Mt+"x"+wt+")."),et}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function T(R){return R.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,q,ht,at,Mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let wt;ht&&(wt=t.get("EXT_texture_norm16"),wt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&wt&&(et=wt.R16_EXT),q===i.SHORT&&wt&&(et=wt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),S===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&wt&&(et=wt.RG16_EXT),q===i.SHORT&&wt&&(et=wt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&wt&&(et=wt.RGB16_EXT),q===i.SHORT&&wt&&(et=wt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),S===i.RGBA){let nt=Mt?Fr:ge.getTransfer(at);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=nt===Te?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&wt&&(et=wt.RGBA16_EXT),q===i.SHORT&&wt&&(et=wt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(R,S){let q;return R?S===null||S===oi||S===Ts?q=i.DEPTH24_STENCIL8:S===Nn?q=i.DEPTH32F_STENCIL8:S===hr&&(q=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oi||S===Ts?q=i.DEPTH_COMPONENT24:S===Nn?q=i.DEPTH_COMPONENT32F:S===hr&&(q=i.DEPTH_COMPONENT16),q}function y(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),_.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function D(R){L(R.target)}function O(R){z(R.target)}function L(R){R.removeEventListener("dispose",D),A(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function z(R){R.removeEventListener("dispose",O),A(R),Q(R)}function G(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):L(S))}p.clear(),u.clear()}function J(R){let S=n.get(R);if(S.__webglInit===void 0)return;let q=R.source,ht=f.get(q);if(ht){let at=ht[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&V(R),Object.keys(ht).length===0&&f.delete(q)}n.remove(R)}function V(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let q=R.source,ht=f.get(q);delete ht[S.__cacheKey],a.memory.textures--}function Q(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&L(q),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let Mt=0;Mt<S.__webglFramebuffer[at].length;Mt++)i.deleteFramebuffer(S.__webglFramebuffer[at][Mt]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=R.textures;for(let at=0,Mt=ht.length;at<Mt;at++){let wt=n.get(ht[at]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(ht[at])}n.remove(R)}let Y=0;function lt(){Y=0}function C(){return Y}function W(R){Y=R}function ot(){let R=Y;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function B(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function H(R,S){let q=n.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ht=R.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(q,R,S);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function Z(R,S){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){dt(q,R,S);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function pt(R,S){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){dt(q,R,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function it(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Dt(q,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let gt={[Eo]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},re={[Ve]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[hh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Cf]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Ut={[Df]:i.NEVER,[bh]:i.ALWAYS,[Nf]:i.LESS,[yh]:i.LEQUAL,[Uf]:i.EQUAL,[vh]:i.GEQUAL,[Ff]:i.GREATER,[Of]:i.NOTEQUAL};function Vt(R,S){let q=S.magFilter,ht=S.minFilter;if(S.type===Nn&&S.format!==yi&&S.format!==Si&&t.has("OES_texture_float_linear")===!1&&((q!==Ve||ht!==Ve&&ht!==nl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ve,ht=ht!==Ve&&ht!==pn&&S.mipmaps.length>0?nl:Ve),i.texParameteri(R,i.TEXTURE_WRAP_S,gt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,gt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,gt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,re[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,re[ht]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ve||S.minFilter!==hh&&S.minFilter!==ws||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),I(S));let ht=S.source,at=f.get(ht);at===void 0&&(at={},f.set(ht,at));let Mt=B(S);if(Mt!==R.__cacheKey){at[Mt]===void 0&&(at[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[Mt].usedTimes++;let wt=at[R.__cacheKey];wt!==void 0&&(at[R.__cacheKey].usedTimes--,wt.usedTimes===0&&V(S)),R.__cacheKey=Mt,R.__webglTexture=at[Mt].texture}return q}function rt(R,S,q){return Math.floor(Math.floor(R/q)/S)}function ct(R,S,q,ht){let Mt=R.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,ht,S.data);else{Mt.sort((Ft,P)=>Ft.start-P.start);let wt=0;for(let Ft=1;Ft<Mt.length;Ft++){let P=Mt[wt],tt=Mt[Ft],ut=P.start+P.count,_t=rt(tt.start,S.width,4),At=rt(P.start,S.width,4);tt.start<=ut+1&&_t===At&&rt(tt.start+tt.count-1,S.width,4)===_t?P.count=Math.max(P.count,tt.start+tt.count-P.start):(++wt,Mt[wt]=tt)}Mt.length=wt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ft=0,P=Mt.length;Ft<P;Ft++){let tt=Mt[Ft],ut=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),At=ut%S.width,Ct=Math.floor(ut/S.width),Jt=_t,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,At,Ct,Jt,ft,q,ht,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function dt(R,S,q){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);let at=ie(R,S),Mt=S.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+q);let wt=n.get(Mt);if(Mt.version!==wt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=ge.getPrimaries(ge.workingColorSpace),ae=S.colorSpace===Oi?null:ge.getPrimaries(S.colorSpace),Ht=S.colorSpace===Oi||ft===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=v(S.image,!1,s.maxTextureSize);nt=Yt(S,nt);let St=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),P=b(S.internalFormat,St,Ft,S.normalized,S.colorSpace,S.isVideoTexture);Vt(ht,S);let tt,ut=S.mipmaps,_t=S.isVideoTexture!==!0,At=wt.__version===void 0||at===!0,Ct=Mt.dataReady,Jt=y(S,nt);if(S.isDepthTexture)P=x(S.format===Si,S.type),At&&(_t?e.texStorage2D(i.TEXTURE_2D,1,P,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,P,nt.width,nt.height,0,St,Ft,null));else if(S.isDataTexture)if(ut.length>0){_t&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,P,ut[0].width,ut[0].height);for(let ft=0,ae=ut.length;ft<ae;ft++)tt=ut[ft],_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,St,Ft,tt.data):e.texImage2D(i.TEXTURE_2D,ft,P,tt.width,tt.height,0,St,Ft,tt.data);S.generateMipmaps=!1}else _t?(At&&e.texStorage2D(i.TEXTURE_2D,Jt,P,nt.width,nt.height),Ct&&ct(S,nt,St,Ft)):e.texImage2D(i.TEXTURE_2D,0,P,nt.width,nt.height,0,St,Ft,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,P,ut[0].width,ut[0].height,nt.depth);for(let ft=0,ae=ut.length;ft<ae;ft++)if(tt=ut[ft],S.format!==li)if(St!==null)if(_t){if(Ct)if(S.layerUpdates.size>0){let Ht=Ih(tt.width,tt.height,S.format,S.type);for(let It of S.layerUpdates){let le=tt.data.subarray(It*Ht/tt.data.BYTES_PER_ELEMENT,(It+1)*Ht/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,It,tt.width,tt.height,1,St,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,nt.depth,St,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,P,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,nt.depth,St,Ft,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,P,tt.width,tt.height,nt.depth,0,St,Ft,tt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_t&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,P,ut[0].width,ut[0].height);for(let ft=0,ae=ut.length;ft<ae;ft++)tt=ut[ft],S.format!==li?St!==null?_t?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,St,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,P,tt.width,tt.height,0,tt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,St,Ft,tt.data):e.texImage2D(i.TEXTURE_2D,ft,P,tt.width,tt.height,0,St,Ft,tt.data)}else if(S.isDataArrayTexture)if(_t){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,P,nt.width,nt.height,nt.depth),Ct)if(S.layerUpdates.size>0){let ft=Ih(nt.width,nt.height,S.format,S.type);for(let ae of S.layerUpdates){let Ht=nt.data.subarray(ae*ft/nt.data.BYTES_PER_ELEMENT,(ae+1)*ft/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,nt.width,nt.height,1,St,Ft,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,Ft,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,nt.width,nt.height,nt.depth,0,St,Ft,nt.data);else if(S.isData3DTexture)_t?(At&&e.texStorage3D(i.TEXTURE_3D,Jt,P,nt.width,nt.height,nt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,Ft,nt.data)):e.texImage3D(i.TEXTURE_3D,0,P,nt.width,nt.height,nt.depth,0,St,Ft,nt.data);else if(S.isFramebufferTexture){if(At)if(_t)e.texStorage2D(i.TEXTURE_2D,Jt,P,nt.width,nt.height);else{let ft=nt.width,ae=nt.height;for(let Ht=0;Ht<Jt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,P,ft,ae,0,St,Ft,null),ft>>=1,ae>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ft){ft.appendChild(nt),u.add(S),ft.onpaint=le=>{let Je=le.changedElements;for(let ti of u)Je.includes(ti.image)&&(ti.needsUpdate=!0)},ft.requestPaint();return}let ae;try{ae=ft.getElementImageDefaultSize(nt)}catch(le){if(le.name!=="InvalidStateError")throw le;ft.requestPaint();return}let Ht=Math.ceil(ae.width),It=Math.ceil(ae.height);if(Ht===0||It===0)return;(At||R.__width!==Ht||R.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,It,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ht,R.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Ht,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(_t&&At){let ft=ee(ut[0]);e.texStorage2D(i.TEXTURE_2D,Jt,P,ft.width,ft.height)}for(let ft=0,ae=ut.length;ft<ae;ft++)tt=ut[ft],_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,St,Ft,tt):e.texImage2D(i.TEXTURE_2D,ft,P,St,Ft,tt);S.generateMipmaps=!1}else if(_t){if(At){let ft=ee(nt);e.texStorage2D(i.TEXTURE_2D,Jt,P,ft.width,ft.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ft,nt)}else e.texImage2D(i.TEXTURE_2D,0,P,St,Ft,nt);T(S)&&S.mipmapsAutoUpdate===!0&&M(ht),wt.__version=Mt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Dt(R,S,q){if(S.image.length!==6)return;let ht=ie(R,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let Mt=n.get(at);if(at.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let wt=ge.getPrimaries(ge.workingColorSpace),et=S.colorSpace===Oi?null:ge.getPrimaries(S.colorSpace),nt=S.colorSpace===Oi||wt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,Ft=S.image[0]&&S.image[0].isDataTexture,P=[];for(let It=0;It<6;It++)!St&&!Ft?P[It]=v(S.image[It],!0,s.maxCubemapSize):P[It]=Ft?S.image[It].image:S.image[It],P[It]=Yt(S,P[It]);let tt=P[0],ut=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),At=b(S.internalFormat,ut,_t,S.normalized,S.colorSpace),Ct=S.isVideoTexture!==!0,Jt=Mt.__version===void 0||ht===!0,ft=at.dataReady,ae=y(S,tt);Vt(i.TEXTURE_CUBE_MAP,S);let Ht;if(S.isDepthTexture){if(At=x(S.format===Si,S.type),Jt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,tt.width,tt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,At,tt.width,tt.height,0,ut,_t,null)}else if(St){Ct&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,tt.width,tt.height);for(let It=0;It<6;It++){Ht=P[It].mipmaps;for(let le=0;le<Ht.length;le++){let Je=Ht[le];S.format!==li?ut!==null?Ct?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Je.width,Je.height,ut,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,At,Je.width,Je.height,0,Je.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Je.width,Je.height,ut,_t,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,At,Je.width,Je.height,0,ut,_t,Je.data)}}}else{if(Ht=S.mipmaps,Ct&&Jt){Ht.length>0&&ae++;let It=ee(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,It.width,It.height)}for(let It=0;It<6;It++)if(Ft){Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,P[It].width,P[It].height,ut,_t,P[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,At,P[It].width,P[It].height,0,ut,_t,P[It].data);for(let le=0;le<Ht.length;le++){let ti=Ht[le].image[It].image;Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,ti.width,ti.height,ut,_t,ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,At,ti.width,ti.height,0,ut,_t,ti.data)}}else{Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ut,_t,P[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,At,ut,_t,P[It]);for(let le=0;le<Ht.length;le++){let Je=Ht[le];Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,ut,_t,Je.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,At,ut,_t,Je.image[It])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Mt.__version=at.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,q,ht,at,Mt){let wt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),nt=b(q.internalFormat,wt,et,q.normalized,q.colorSpace),St=n.get(S),Ft=n.get(q);if(Ft.__renderTarget=S,!St.__hasExternalTextures){let P=Math.max(1,S.width>>Mt),tt=Math.max(1,S.height>>Mt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Mt,nt,P,tt,S.depth,0,wt,et,null):e.texImage2D(at,Mt,nt,P,tt,0,wt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,Ft.__webglTexture,0,Le(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,Ft.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(R,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ht=S.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,Mt=x(S.stencilBuffer,at),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(S),Mt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(S),Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let ht=S.textures;for(let at=0;at<ht.length;at++){let Mt=ht[at],wt=r.convert(Mt.format,Mt.colorSpace),et=r.convert(Mt.type),nt=b(Mt.internalFormat,wt,et,Mt.normalized,Mt.colorSpace);bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(S),nt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(S),nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(R,S,q){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(S.depthTexture);at.__renderTarget=S;let Mt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!at.__webglTexture||Mt.width!==S.width||Mt.height!==S.height)&&(Mt.width=S.width,Mt.height=S.height,S.depthTexture.needsUpdate=!0),ht?it(S.depthTexture,0):H(S.depthTexture,0);let wt=at.__webglTexture,et=Le(S),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,St=S.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,wt,0);else if(S.depthTexture.format===Si)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(R){let S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=ht}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ht=0;ht<6;ht++)yt(S.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?yt(S.__webglFramebuffer[0],R,0):yt(S.__webglFramebuffer,R,0);else if(q){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),j(S.__webglDepthbuffer[ht],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),j(S.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,S,q){let ht=n.get(R);S!==void 0&&vt(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Wt(R)}function pe(R){let S=R.texture,q=n.get(R),ht=n.get(S);R.addEventListener("dispose",O),I(R);let at=R.textures,Mt=R.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,a.memory.textures++),Mt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let nt=0;nt<S.mipmaps.length;nt++)q.__webglFramebuffer[et][nt]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(wt)for(let et=0,nt=at.length;et<nt;et++){let St=n.get(at[et]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&bt(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<at.length;et++){let nt=at[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let St=r.convert(nt.format,nt.colorSpace),Ft=r.convert(nt.type),P=b(nt.internalFormat,St,Ft,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),tt=Le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),j(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)vt(q.__webglFramebuffer[et][nt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else vt(q.__webglFramebuffer[et],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);T(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let et=0,nt=at.length;et<nt;et++){let St=at[et],Ft=n.get(St),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ft.__webglTexture),Vt(P,St),vt(q.__webglFramebuffer,R,St,i.COLOR_ATTACHMENT0+et,P,0),T(St)&&M(P)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),Vt(et,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)vt(q.__webglFramebuffer[nt],R,S,i.COLOR_ATTACHMENT0,et,nt);else vt(q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,et,0);T(S)?M(et):S.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Wt(R)}function U(R){let S=R.textures;for(let q=0,ht=S.length;q<ht;q++){let at=S[q];if(T(at)&&at.mipmapsAutoUpdate===!0){let Mt=E(R),wt=n.get(at).__webglTexture;e.bindTexture(Mt,wt),M(Mt),e.unbindTexture()}}}let Ie=[];function se(R){if(R.samples>0){if(bt(R)===!1){let S=R.textures,q=R.width,ht=R.height,at=i.COLOR_BUFFER_BIT,Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),et=S.length>1;if(et)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Ft=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,q,ht,0,0,q,ht,at,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ie.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Ft=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Le(R){return Math.min(s.maxSamples,R.samples)}function bt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qe(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Yt(R,S){let q=R.colorSpace,ht=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==gs&&q!==Oi&&(ge.getTransfer(q)===Te?(ht!==li||at!==Gn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),S}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=lt,this.getTextureUnits=C,this.setTextureUnits=W,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=pt,this.setTextureCube=it,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=bt,this.dispose=G}function R_(i,t){function e(n,s=Oi){let r,a=ge.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===li)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===al)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===ma||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===vl||n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===ga||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:C_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new zh,m={},v=e.getContextAttributes(),T=null,M=null,E=[],b=[],x=new xt,y=null,I=null,A=new Cn;A.viewport=new be;let D=new Cn;D.viewport=new be;let O=[A,D],L=new el,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let H=E[B];return H===void 0&&(H=new Qs,E[B]=H),H.getTargetRaySpace()},this.getControllerGrip=function(B){let H=E[B];return H===void 0&&(H=new Qs,E[B]=H),H.getGripSpace()},this.getHand=function(B){let H=E[B];return H===void 0&&(H=new Qs,E[B]=H),H.getHandSpace()};function J(B){let H=b.indexOf(B.inputSource);if(H===-1)return;let Z=E[H];Z!==void 0&&(Z.update(B.inputSource,B.frame,c||a),Z.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let B=0;B<E.length;B++){let H=b[B];H!==null&&(b[B]=null,E[B].disconnect(H))}z=null,G=null,g.reset();for(let B in m)delete m[B];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,pt=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?Si:yi,pt=v.stencil?Ts:oi);let gt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new In(d.textureWidth,d.textureHeight,{format:li,type:Gn,depthTexture:new Ni(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new In(f.framebufferWidth,f.framebufferHeight,{format:li,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(B){for(let H=0;H<B.removed.length;H++){let Z=B.removed[H],pt=b.indexOf(Z);pt>=0&&(b[pt]=null,E[pt].disconnect(Z))}for(let H=0;H<B.added.length;H++){let Z=B.added[H],pt=b.indexOf(Z);if(pt===-1){for(let gt=0;gt<E.length;gt++)if(gt>=b.length){b.push(Z),pt=gt;break}else if(b[gt]===null){b[gt]=Z,pt=gt;break}if(pt===-1)break}let it=E[pt];it&&it.connect(Z)}}function Y(B,H){H===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(H.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let H=B.near,Z=B.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),L.near=D.near=A.near=H,L.far=D.far=A.far=Z,(z!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,G=L.far),L.layers.mask=B.layers.mask|6,A.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let pt=B.parent,it=L.cameras;Y(L,pt);for(let gt=0;gt<it.length;gt++)Y(it[gt],pt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),lt(B,L,pt)};function lt(B,H,Z){Z===null?B.matrix.copy(H.matrixWorld):(B.matrix.copy(Z.matrixWorld),B.matrix.invert(),B.matrix.multiply(H.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Co*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(B){return m[B]};let C=null;function W(B,H){if(h=H.getViewerPose(c||a),p=H,h!==null){let Z=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let pt=!1;Z.length!==L.cameras.length&&(L.cameras.length=0,pt=!0);for(let Ut=0;Ut<Z.length;Ut++){let Vt=Z[Ut],ie=null;if(f!==null)ie=f.getViewport(Vt);else{let ct=u.getViewSubImage(d,Vt);ie=ct.viewport,Ut===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let rt=O[Ut];rt===void 0&&(rt=new Cn,rt.layers.enable(Ut),rt.viewport=new be,O[Ut]=rt),rt.matrix.fromArray(Vt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Vt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ut===0&&(L.matrix.copy(rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pt===!0&&L.cameras.push(rt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ut=u.getDepthInformation(Z[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(it&&it.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<Z.length;Ut++){let Vt=Z[Ut].camera;if(Vt){let ie=m[Vt];ie||(ie=new Vr,m[Vt]=ie);let rt=u.getCameraImage(Vt);ie.sourceTexture=rt}}}}for(let Z=0;Z<E.length;Z++){let pt=b[Z],it=E[Z];pt!==null&&it!==void 0&&it.update(pt,H,c||a)}C&&C(B,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),p=null}let ot=new _d;ot.setAnimationLoop(W),this.setAnimationLoop=function(B){C=B},this.dispose=function(){}}},P_=new Ee,Rd=new ne;Rd.set(-1,0,0,0,1,0,0,0,1);function L_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ah(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),T=v.envMap,M=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,t,e,n){let s={},r={};function a(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let E=T.program;n.updateUBOMapping(v,E);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let T=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=M.length;b<x;b++){let y=M[b];if(Array.isArray(y))for(let I=0,A=y.length;I<A;I++)h(y[I],b,I,E);else h(y,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,M,E){if(d(v,T,M,E)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){let A=x[I],D=_(A,!0);u(A,v.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function d(v,T,M,E){let b=v.value,x=T+"_"+M;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let y=E[x],I=!1;for(let A=0;A<b.length;A++)f(b[A],y,A)===!0&&(I=!0);return I}return f(b,E,x)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let E=T[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let T=v.uniforms,M=0,E=16;for(let x=0,y=T.length;x<y;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,D=I.length;A<D;A++){let O=I[A],L=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(T[x])||Array.isArray(O.value),G=M;for(let V=0,Q=L.length;V<Q;V++){let Y=L[V],lt=_(Y,z),C=M%E,W=C%lt.boundary,ot=C+W;M+=W,ot!==0&&E-ot<lt.storage&&(M+=E-ot),V===0&&(G=M),M+=lt.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((M-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let b=M%E;return b>0&&(M+=E-b),v.__size=M,v.__cache={},this}function _(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let T=v.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function U_(){return wi===null&&(wi=new Uo(N_,16,16,ts,Hn),wi.name="DFG_LUT",wi.minFilter=pn,wi.magFilter=pn,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var ql=class{constructor(t={}){let{canvas:e=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([ll,ol,al]),m=new Set([Gn,oi,hr,Ts,sl,rl]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,O=null,L=null,z=null,G=null;this._outputColorSpace=Bn;let J=0,V=0,Q=null,Y=-1,lt=null,C=new be,W=new be,ot=null,B=new te(0),H=0,Z=e.width,pt=e.height,it=1,gt=null,re=null,Ut=new be(0,0,Z,pt),Vt=new be(0,0,Z,pt),ie=!1,rt=new _s,ct=new Fo,dt=!1,Dt=!1,vt=new Ee,j=new N,yt=new be,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function pe(){return Q===null?it:1}let U=n;function Ie(w,F){return e.getContext(w,F)}let se,Le,bt,qe,Yt,ee,R,S,q,ht,at,Mt,wt,et,nt,St,Ft,P,tt,ut,_t,At,Ct;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){let F="webgl2";if(U=Ie(F,w),U===null)throw Ie(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",It,!1),$t("WebGLRenderer: "+w.message),w}function Jt(){se=new X1(U),se.init(),_t=new R_(U,se),Le=new U1(U,se,t,_t),bt=new E_(U,se),Le.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),L=U.createFramebuffer(),z=U.createFramebuffer(),G=U.createFramebuffer(),qe=new $1(U),Yt=new f_,ee=new A_(U,se,bt,Yt,Le,_t,qe),R=new q1(A),S=new Zm(U),At=new D1(U,S),q=new Y1(U,S,qe,At),ht=new K1(U,q,S,At,qe),P=new J1(U,Le,ee),nt=new F1(Yt),at=new u_(A,R,se,Le,At,nt),Mt=new L_(A,Yt),wt=new p_,et=new v_(se),Ft=new L1(A,R,bt,ht,p,l),St=new T_(A,ht,Le),Ct=new D_(U,qe,Le,bt),tt=new N1(U,se,qe),ut=new Z1(U,se,qe),qe.programs=at.programs,A.capabilities=Le,A.extensions=se,A.properties=Yt,A.renderLists=wt,A.shadowMap=St,A.state=bt,A.info=qe}_!==Gn&&(I=new Q1(_,e.width,e.height,o,s,r));let ft=new Gh(A,U);this.xr=ft,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(w){w===void 0||w===it||(it=w,this.setSize(Z,pt,!1))},this.getSize=function(w){return w.set(Z,pt)},this.setSize=function(w,F,K=!0){if(ft.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=w,pt=F,e.width=Math.floor(w*it),e.height=Math.floor(F*it),K===!0&&(e.style.width=w+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Z*it,pt*it).floor()},this.setDrawingBufferSize=function(w,F,K){Z=w,pt=F,it=K,e.width=Math.floor(w*K),e.height=Math.floor(F*K),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===Gn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,F,K,X){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,F,K,X),bt.viewport(C.copy(Ut).multiplyScalar(pe()).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,F,K,X){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,F,K,X),bt.scissor(W.copy(Vt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){bt.setScissorTest(ie=w)},this.setOpaqueSort=function(w){gt=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,K=!0){let X=0;if(w){let $=!1;if(Q!==null){let Tt=Q.texture.format;$=g.has(Tt)}if($){let Tt=Q.texture.type,Ot=m.has(Tt),Et=Ft.getClearColor(),Lt=Ft.getClearAlpha(),qt=Et.r,Qt=Et.g,me=Et.b;Ot?(v[0]=qt,v[1]=Qt,v[2]=me,v[3]=Lt,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=qt,T[1]=Qt,T[2]=me,T[3]=Lt,U.clearBufferiv(U.COLOR,0,T))}else X|=U.COLOR_BUFFER_BIT}F&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),Ft.dispose(),wt.dispose(),et.dispose(),ee.dispose(),Yt.dispose(),R.dispose(),ht.dispose(),q.dispose(),At.dispose(),Ct.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",_u),ft.removeEventListener("sessionend",yu),os.stop()};function ae(w){w.preventDefault(),wh("WebGLRenderer: Context Lost."),D=!0}function Ht(){wh("WebGLRenderer: Context Restored."),D=!1;let w=qe.autoReset,F=St.enabled,K=St.autoUpdate,X=St.needsUpdate,$=St.type;Jt(),qe.autoReset=w,St.enabled=F,St.autoUpdate=K,St.needsUpdate=X,St.type=$}function It(w){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let F=w.target;F.removeEventListener("dispose",le),Je(F)}function Je(w){ti(w),Yt.remove(w)}function ti(w){let F=Yt.get(w).programs;F!==void 0&&(F.forEach(function(K){at.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,K,X,$,Tt){F===null&&(F=Wt);let Ot=$.isMesh&&$.matrixWorld.determinantAffine()<0,Et=Ap(w,F,K,X,$);bt.setMaterial(X,Ot);let Lt=K.index,qt=1;if(X.wireframe===!0){if(Lt=q.getWireframeAttribute(K),Lt===void 0)return;qt=2}let Qt=K.drawRange,me=K.attributes.position,Gt=Qt.start*qt,fe=(Qt.start+Qt.count)*qt;Tt!==null&&(Gt=Math.max(Gt,Tt.start*qt),fe=Math.min(fe,(Tt.start+Tt.count)*qt)),Lt!==null?(Gt=Math.max(Gt,0),fe=Math.min(fe,Lt.count)):me!=null&&(Gt=Math.max(Gt,0),fe=Math.min(fe,me.count));let Xe=fe-Gt;if(Xe<0||Xe===1/0)return;At.setup($,X,Et,K,Lt);let Ue,De=tt;if(Lt!==null&&(Ue=S.get(Lt),De=ut,De.setIndex(Ue)),$.isMesh)X.wireframe===!0?(bt.setLineWidth(X.wireframeLinewidth*pe()),De.setMode(U.LINES)):De.setMode(U.TRIANGLES);else if($.isLine){let yn=X.linewidth;yn===void 0&&(yn=1),bt.setLineWidth(yn*pe()),$.isLineSegments?De.setMode(U.LINES):$.isLineLoop?De.setMode(U.LINE_LOOP):De.setMode(U.LINE_STRIP)}else $.isPoints?De.setMode(U.POINTS):$.isSprite&&De.setMode(U.TRIANGLES);if($.isBatchedMesh)if(se.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let yn=$._multiDrawStarts,Bt=$._multiDrawCounts,Rn=$._multiDrawCount,Se=Lt?S.get(Lt).bytesPerElement:1,ls=Yt.get(X).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)ls.setValue(U,"_gl_DrawID",vn),De.render(yn[vn]/Se,Bt[vn])}else if($.isInstancedMesh)De.renderInstances(Gt,Xe,$.count);else if(K.isInstancedBufferGeometry){let yn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bt=Math.min(K.instanceCount,yn);De.renderInstances(Gt,Xe,Bt)}else De.render(Gt,Xe)};function xu(w,F,K,X){O!==null&&w.isNodeMaterial&&O.setObject(X,w),dt===!0&&nt.setState(w,K,!1),w.transparent===!0&&w.side===mn&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,Ar(w,F,X),w.side=ji,w.needsUpdate=!0,Ar(w,F,X),w.side=mn):Ar(w,F,X)}this.compile=function(w,F,K=null){K===null&&(K=w),O!==null&&O.renderStart(w,F,K),b=et.get(K),b.init(F),y.push(b),K.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),w!==K&&w.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Dt=this.localClippingEnabled,dt=nt.init(this.clippingPlanes,Dt),dt===!0&&nt.setGlobalState(this.clippingPlanes,F),O!==null&&St.render(b.state.shadowsArray,K,F);let X=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let Et=Tt[Ot];xu(Et,K,F,$),X.add(Et)}else xu(Tt,K,F,$),X.add(Tt)}),b=y.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(w,F,K=null){let X=this.compile(w,F,K);return new Promise($=>{function Tt(){if(X.forEach(function(Ot){let Lt=Yt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&X.delete(Ot)}),X.size===0){$(w);return}setTimeout(Tt,10)}se.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let dc=null;function Tp(w){dc&&dc(w)}function _u(){os.stop()}function yu(){os.start()}let os=new _d;os.setAnimationLoop(Tp),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(w){dc=w,ft.setAnimationLoop(w),w===null?os.stop():os.start()},ft.addEventListener("sessionstart",_u),ft.addEventListener("sessionend",yu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,F);let K=ft.enabled===!0&&ft.isPresenting===!0,X=I!==null&&(Q===null||K)&&I.begin(A,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(F),F=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,Q),b=et.get(w,y.length),b.init(F),b.state.textureUnits=ee.getTextureUnits(),y.push(b),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ct.setFromArrayCamera(F):rt.setFromProjectionMatrix(vt,qn,F.reversedDepth),Dt=this.localClippingEnabled,dt=nt.init(this.clippingPlanes,Dt),E=wt.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ot=A.xr.getDepthSensingMesh();Ot!==null&&pc(Ot,F,-1/0,A.sortObjects)}pc(w,F,0,A.sortObjects),E.finish(),O!==null&&O.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(gt,re),oe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,oe&&Ft.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),dt===!0&&nt.beginShadows();let $=b.state.shadowsArray;if(St.render($,w,F),dt===!0&&nt.endShadows(),(X&&I.hasRenderPass())===!1){let Ot=E.opaque,Et=E.transmissive;if(b.setupLights(),F.isArrayCamera){let Lt=F.cameras;if(Et.length>0)for(let qt=0,Qt=Lt.length;qt<Qt;qt++){let me=Lt[qt];bu(Ot,Et,w,me)}oe&&Ft.render(w);for(let qt=0,Qt=Lt.length;qt<Qt;qt++){let me=Lt[qt];vu(E,w,me,me.viewport)}}else Et.length>0&&bu(Ot,Et,w,F),oe&&Ft.render(w),vu(E,w,F)}Q!==null&&V===0&&(ee.updateMultisampleRenderTarget(Q),ee.updateRenderTargetMipmap(Q)),X&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),At.resetDefaultState(),Y=-1,lt=null,y.pop(),y.length>0?(b=y[y.length-1],ee.setTextureUnits(b.state.textureUnits),dt===!0&&nt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function pc(w,F,K,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ot=F.isArrayCamera?ct:rt;if(!w.frustumCulled||w.intersectsFrustum(Ot)){X&&yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let Et=ht.update(w),Lt=w.material;Lt.visible&&E.push(w,Et,Lt,K,yt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ot=F.isArrayCamera?ct:rt;if(!w.frustumCulled||w.intersectsFrustum(Ot)){let Et=ht.update(w),Lt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),yt.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),yt.copy(Et.boundingSphere.center)),yt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(Lt)){let qt=Et.groups;for(let Qt=0,me=qt.length;Qt<me;Qt++){let Gt=qt[Qt],fe=Lt[Gt.materialIndex];fe&&fe.visible&&E.push(w,Et,fe,K,yt.z,Gt,F)}}else Lt.visible&&E.push(w,Et,Lt,K,yt.z,null,F)}}}let Tt=w.children;for(let Ot=0,Et=Tt.length;Ot<Et;Ot++)pc(Tt[Ot],F,K,X)}function vu(w,F,K,X){let{opaque:$,transmissive:Tt,transparent:Ot}=w;b.setupLightsView(K),dt===!0&&nt.setGlobalState(A.clippingPlanes,K),X&&bt.viewport(C.copy(X)),$.length>0&&za($,F,K),Tt.length>0&&za(Tt,F,K),Ot.length>0&&za(Ot,F,K),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function bu(w,F,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Gt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new In(1,1,{generateMipmaps:!0,type:Gt?Hn:Gn,minFilter:ws,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Tt=b.state.transmissionRenderTarget[X.id],Ot=X.viewport||C;Tt.setSize(Ot.z*A.transmissionResolutionScale,Ot.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Lt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(B),H=A.getClearAlpha(),H<1&&A.setClearColor(16777215,.5),A.clear(),oe&&Ft.render(K);let Qt=A.toneMapping;A.toneMapping=Zn;let me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),dt===!0&&nt.setGlobalState(A.clippingPlanes,X),za(w,K,X),ee.updateMultisampleRenderTarget(Tt),ee.updateRenderTargetMipmap(Tt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let fe=0,Xe=F.length;fe<Xe;fe++){let Ue=F[fe],{object:De,geometry:yn,material:Bt,group:Rn}=Ue;if(Bt.side===mn&&De.layers.test(X.layers)){let Se=Bt.side;Bt.side=Pn,Bt.needsUpdate=!0,Mu(De,K,X,yn,Bt,Rn),Bt.side=Se,Bt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ee.updateMultisampleRenderTarget(Tt),ee.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Et,Lt,qt),A.setClearColor(B,H),me!==void 0&&(X.viewport=me),A.toneMapping=Qt}function za(w,F,K){let X=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Tt=w.length;$<Tt;$++){let Ot=w[$],{object:Et,geometry:Lt,group:qt}=Ot,Qt=Ot.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),Et.layers.test(K.layers)&&Mu(Et,F,K,Lt,Qt,qt)}}function Mu(w,F,K,X,$,Tt){O!==null&&$.isNodeMaterial&&O.setObject(w,$),w.onBeforeRender(A,F,K,X,$,Tt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(A,F,K,X,w,Tt),$.transparent===!0&&$.side===mn&&$.forceSinglePass===!1?($.side=Pn,$.needsUpdate=!0,A.renderBufferDirect(K,F,X,$,w,Tt),$.side=ji,$.needsUpdate=!0,A.renderBufferDirect(K,F,X,$,w,Tt),$.side=mn):A.renderBufferDirect(K,F,X,$,w,Tt),w.onAfterRender(A,F,K,X,$,Tt)}function Su(w){let F=0;for(let K of w)K.texture!==null&&F++;return F}function Ar(w,F,K){F.isScene!==!0&&(F=Wt);let X=Yt.get(w),$=b.state.lights,Tt=b.state.shadowsArray,Ot=$.state.version,Et=at.getParameters(w,$.state,Tt,F,K,b.state.lightProbeGridArray),Lt=at.getProgramCacheKey(Et),qt=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=R.get(w.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",le),qt=new Map,X.programs=qt,X.programVariants=new Map);let me=qt.get(Lt);if(me!==void 0){if(X.currentProgram===me&&X.lightsStateVersion===Ot)return Tu(w,Et),me}else Et.uniforms=at.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,K,Et),w.onBeforeCompile(Et,A),me=at.acquireProgram(Et,Lt),qt.set(Lt,me),X.uniforms=Et.uniforms;let Gt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=nt.uniform),Tu(w,Et),X.needsLights=Cp(w),X.lightsStateVersion=Ot,X.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.sunLights.value=$.state.sun,Gt.sunLightShadows.value=$.state.sunShadow,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.sunShadowMatrix.value=$.state.sunShadowMatrix,Gt.sunShadowCascade.value=$.state.sunShadowCascade,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Su(b.state.lightProbeGridArray),X.currentProgram=me,X.uniformsList=null,me}function Ep(w,F,K,X,$){let Tt=Yt.get(w),Ot=Tt.currentProgram.id+","+X+","+$,Et=Tt.programVariants.get(Ot);return Et===void 0?(Et=Ar(w,F,K),Tt.programVariants.set(Ot,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=X,Tt.toneMapping=$),Et}function wu(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Tu(w,F){let K=Yt.get(w);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Ap(w,F,K,X,$){F.isScene!==!0&&(F=Wt),ee.resetTextureUnits();let Tt=F.fog,Ot=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Et=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ge.workingColorSpace,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qt=R.get(X.envMap||Ot,Lt),Qt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,me=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!K.morphAttributes.position,fe=!!K.morphAttributes.normal,Xe=!!K.morphAttributes.color,Ue=Zn;X.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ue=A.toneMapping);let De=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,yn=De!==void 0?De.length:0,Bt=Yt.get(X),Rn=b.state.lights;if(dt===!0&&(Dt===!0||w!==lt)){let Oe=w===lt&&X.id===Y;nt.setState(X,w,Oe)}let Se=!1,ls=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Rn.state.version||$.isBatchedMesh&&Bt.batching===!1||!$.isBatchedMesh&&Bt.batching===!0||$.isBatchedMesh&&Bt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Bt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Bt.instancing===!1||!$.isInstancedMesh&&Bt.instancing===!0||$.isSkinnedMesh&&Bt.skinning===!1||!$.isSkinnedMesh&&Bt.skinning===!0||$.isInstancedMesh&&Bt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Bt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Bt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Bt.instancingMorph===!1&&$.morphTexture!==null||Bt.envMap!==qt||X.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==me||Bt.morphTargets!==Gt||Bt.morphNormals!==fe||Bt.morphColors!==Xe||Bt.morphTargetsCount!==yn||Bt.numLightProbeGrids!==Su(b.state.lightProbeGridArray)?Se=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==Ue)&&(ls=!0):(Se=!0,Bt.__version=X.version);let vn=Bt.currentProgram;(Se===!0||ls===!0)&&(vn=ls===!0?Ep(X,F,$,Et,Ue):Ar(X,F,$),O&&X.isNodeMaterial&&O.onUpdateProgram(X,vn,Bt));let Ga=!1,Gi=!1,cs=!1,_e=vn.getUniforms(),an=Bt.uniforms;if(bt.useProgram(vn.program)&&(Ga=!0,Gi=!0,cs=!0),X.id!==Y&&(Y=X.id,Gi=!0),Ga||lt!==w){bt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(U,"projectionMatrix",w.projectionMatrix),_e.setValue(U,"viewMatrix",w.matrixWorldInverse);let Qe=_e.map.cameraPosition;Qe!==void 0&&Qe.setValue(U,j.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&_e.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),lt!==w&&(lt=w,Gi=!0,cs=!0)}if(Bt.needsLights&&(Rn.state.sunShadowMap.length>0&&_e.setValue(U,"sunShadowMap",Rn.state.sunShadowMap,ee),Rn.state.directionalShadowMap.length>0&&_e.setValue(U,"directionalShadowMap",Rn.state.directionalShadowMap,ee),Rn.state.spotShadowMap.length>0&&_e.setValue(U,"spotShadowMap",Rn.state.spotShadowMap,ee),Rn.state.pointShadowMap.length>0&&_e.setValue(U,"pointShadowMap",Rn.state.pointShadowMap,ee)),$.isSkinnedMesh){_e.setOptional(U,$,"bindMatrix"),_e.setOptional(U,$,"bindMatrixInverse");let Oe=$.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(U,"boneTexture",Oe.boneTexture,ee))}$.isBatchedMesh&&(_e.setOptional(U,$,"batchingTexture"),_e.setValue(U,"batchingTexture",$._matricesTexture,ee),_e.setOptional(U,$,"batchingIdTexture"),_e.setValue(U,"batchingIdTexture",$._indirectTexture,ee),_e.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&_e.setValue(U,"batchingColorTexture",$._colorsTexture,ee));let ei=K.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&P.update($,K,vn),(Gi||Bt.receiveShadow!==$.receiveShadow)&&(Bt.receiveShadow=$.receiveShadow,_e.setValue(U,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=U_()),Gi){if(_e.setValue(U,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&Rp(an,cs),Tt&&X.fog===!0&&Mt.refreshFogUniforms(an,Tt),Mt.refreshMaterialUniforms(an,X,it,pt,b.state.transmissionRenderTarget[w.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Oe=M,Qe=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Oe.textures[Qe]=pi.texture,Oe.min[Qe]=pi.boundingBox.min,Oe.max[Qe]=pi.boundingBox.max,Oe.resolution[Qe]=pi.resolution,Oe.intensity[Qe]=pi.intensity,Qe++);for(let pi in Oe)Oe[pi].length=Qe;an.probesSH.value=Oe.textures,an.probesMin.value=Oe.min,an.probesMax.value=Oe.max,an.probesResolution.value=Oe.resolution,an.probesIntensity.value=Oe.intensity}fr.upload(U,wu(Bt),an,ee)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(fr.upload(U,wu(Bt),an,ee),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(U,"center",$.center),_e.setValue(U,"modelViewMatrix",$.modelViewMatrix),_e.setValue(U,"normalMatrix",$.normalMatrix),_e.setValue(U,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let Oe=X.uniformsGroups;for(let Qe=0,pi=Oe.length;Qe<pi;Qe++){let Au=Oe[Qe];Ct.update(Au,vn),Ct.bind(Au,vn)}}return vn}function Rp(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Cp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,F,K){let X=Yt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Yt.get(w.texture).__webglTexture=F,Yt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let K=Yt.get(w);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,K=0){Q=w,J=F,V=K;let X=null,$=!1,Tt=!1;if(w){let Et=Yt.get(w);if(Et.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),C.copy(w.viewport),W.copy(w.scissor),ot=w.scissorTest,bt.viewport(C),bt.scissor(W),bt.setScissorTest(ot),Y=-1;return}else if(Et.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(Et.__hasExternalTextures)ee.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Yt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let qt=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?X=qt[F][K]:X=qt[F],$=!0):w.samples>0&&ee.useMultisampledRTT(w)===!1?X=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?X=qt[K]:X=qt,C.copy(w.viewport),W.copy(w.scissor),ot=w.scissorTest}else C.copy(Ut).multiplyScalar(it).round(),W.copy(Vt).multiplyScalar(it).round(),ot=ie;if(K!==0&&(X=L),bt.bindFramebuffer(U.FRAMEBUFFER,X)&&bt.drawBuffers(w,X),bt.viewport(C),bt.scissor(W),bt.setScissorTest(ot),$){let Et=Yt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,K)}else if(Tt){let Et=F;for(let Lt=0;Lt<w.textures.length;Lt++){let qt=Yt.get(w.textures[Lt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,K,Et)}}else if(w!==null&&K!==0){let Et=Yt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,K)}Y=-1};function Eu(w){let F=Yt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Le.textureFormatReadable(w.format),F.__typeReadable=Le.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,K,X,$,Tt,Ot,Et=0){if(!(w&&w.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=bt.getBoundFramebuffer(U.READ_FRAMEBUFFER);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);try{let Qt=w.textures[Et],me=Qt.format,Gt=Qt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let fe=Eu(Qt);if(fe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&K>=0&&K<=w.height-$&&U.readPixels(F,K,X,$,_t.convert(me),_t.convert(Gt),Tt)}finally{bt.bindFramebuffer(U.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,F,K,X,$,Tt,Ot,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(F>=0&&F<=w.width-X&&K>=0&&K<=w.height-$){let qt=bt.getBoundFramebuffer(U.READ_FRAMEBUFFER);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);let Qt=w.textures[Et],me=Qt.format,Gt=Qt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let fe=Eu(Qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels(F,K,X,$,_t.convert(me),_t.convert(Gt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(U.READ_FRAMEBUFFER,qt);let Ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Gf(U,Ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Xe),U.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,K=0){let X=Math.pow(2,-K),$=Math.floor(w.image.width*X),Tt=Math.floor(w.image.height*X),Ot=F!==null?F.x:0,Et=F!==null?F.y:0;ee.setTexture2D(w,0),bt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Ot,Et,$,Tt),bt.unbindTexture()},this.copyTextureToTexture=function(w,F,K=null,X=null,$=0,Tt=0){let Ot,Et,Lt,qt,Qt,me,Gt,fe,Xe,Ue=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(K!==null)Ot=K.max.x-K.min.x,Et=K.max.y-K.min.y,Lt=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,Qt=K.min.y,me=K.isBox3?K.min.z:0;else{let _e=Math.pow(2,-$);Ot=Math.floor(w.width*_e),Et=Math.floor(w.height*_e),w.isDataArrayTexture?Lt=Ue.depth:w.isData3DTexture?Lt=Math.floor(Ue.depth*_e):Lt=1,qt=0,Qt=0,me=0}X!==null?(Gt=X.x,fe=X.y,Xe=X.z):(Gt=0,fe=0,Xe=0);let De=_t.convert(F.format),yn=_t.convert(F.type),Bt;F.isData3DTexture?(ee.setTexture3D(F,0),Bt=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ee.setTexture2DArray(F,0),Bt=U.TEXTURE_2D_ARRAY):(ee.setTexture2D(F,0),Bt=U.TEXTURE_2D),bt.activeTexture(U.TEXTURE0),bt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),bt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),bt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Rn=bt.getParameter(U.UNPACK_ROW_LENGTH),Se=bt.getParameter(U.UNPACK_IMAGE_HEIGHT),ls=bt.getParameter(U.UNPACK_SKIP_PIXELS),vn=bt.getParameter(U.UNPACK_SKIP_ROWS),Ga=bt.getParameter(U.UNPACK_SKIP_IMAGES);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),bt.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,me);let Gi=w.isDataArrayTexture||w.isData3DTexture,cs=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let _e=Yt.get(w),an=Yt.get(F),ei=Yt.get(_e.__renderTarget),Oe=Yt.get(an.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Qe=0;Qe<Lt;Qe++)Gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,$,me+Qe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(F).__webglTexture,Tt,Xe+Qe)),U.blitFramebuffer(qt,Qt,qt+Ot,Qt+Et,Gt,fe,Gt+Ot,fe+Et,U.DEPTH_BUFFER_BIT,U.NEAREST);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Yt.has(w)){let _e=Yt.get(w),an=Yt.get(F);bt.bindFramebuffer(U.READ_FRAMEBUFFER,z),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let ei=0;ei<Lt;ei++)Gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.__webglTexture,$,me+ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,$),cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,Tt,Xe+ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,Tt),$!==0?U.blitFramebuffer(qt,Qt,qt+Ot,Qt+Et,Gt,fe,Gt+Ot,fe+Et,U.COLOR_BUFFER_BIT,U.NEAREST):cs?U.copyTexSubImage3D(Bt,Tt,Gt,fe,Xe+ei,qt,Qt,Ot,Et):U.copyTexSubImage2D(Bt,Tt,Gt,fe,qt,Qt,Ot,Et);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else cs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Bt,Tt,Gt,fe,Xe,Ot,Et,Lt,De,yn,Ue.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,Tt,Gt,fe,Xe,Ue.width,Ue.height,Lt,De,Ue.data):U.texSubImage3D(Bt,Tt,Gt,fe,Xe,Ot,Et,Lt,De,yn,Ue):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Tt,Gt,fe,Ot,Et,De,yn,Ue.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Tt,Gt,fe,Ue.width,Ue.height,De,Ue.data):U.texSubImage2D(U.TEXTURE_2D,Tt,Gt,fe,Ot,Et,De,yn,Ue);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Rn),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,ls),bt.pixelStorei(U.UNPACK_SKIP_ROWS,vn),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ga),Tt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Bt),bt.unbindTexture()},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){J=0,V=0,Q=null,bt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var va=new N;function $n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;va.copy(t),va[n]=0,va.normalize();let c=.5*a/(a+o),h=1-va.angleTo(i)/l;return Math.sign(va[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Zl=class i extends Yn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new N,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[v+0]=$n(_,c,"z","y",r,n),f[v+1]=1-$n(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-$n(_,c,"z","y",r,n),f[v+1]=1-$n(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-$n(_,c,"x","z",r,t),f[v+1]=$n(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-$n(_,c,"x","z",r,t),f[v+1]=1-$n(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-$n(_,c,"x","y",r,t),f[v+1]=1-$n(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=$n(_,c,"x","y",r,t),f[v+1]=1-$n(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Id(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=Cd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Cd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var F_=new Float64Array(1),L2=new Int32Array(F_.buffer);var En=0,mt=1,k=2,de=3,Nt=4,Re=5,Jn=6,jt=7,Ce=8,ke=9,O_=10,ba=3,$l=14,Fd=`
float h1(vec3 p){ p=fract(p*.3183099+vec3(.1,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }`,Ma=Fd,Pd=`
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
  vC=mix(vC,uTint.rgb,uTint.a); vW=w.xyz; vR=(uRoomInv*w).xyz; vN=mat3(uRoomInv)*n; vec4 e=viewMatrix*w; vD=-e.z; gl_Position=projectionMatrix*e; }`,Ld=`
precision highp float; varying vec2 vU; varying vec3 vO,vR,vN,vC; varying vec2 vM; varying float vD; varying vec3 vW;
uniform mat4 uRoomInv; uniform vec4 uL[${ba}]; uniform vec3 uLc[${ba}]; uniform vec4 uOc[${$l}]; uniform vec3 uAmb,uAmbLo,uMoon,uMoonDir,uFogC; uniform vec4 uBox; uniform float uGlow,uFog,uTime,uWarm; ${Fd}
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
    for(int i=0;i<${$l};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 d=s.xyz-P; float l=length(d); float o=max(0.,.25+.75*dot(N,d/l))*min(1.,s.w*s.w/(l*l)); ao*=1.-.75*o*smoothstep(s.w*.93,s.w*1.25,l); }
    if(uBox.w>.5){ vec3 b=uBox.xyz; float k=.42; ao*=1.-(.5-.5*N.x)*exp(-(b.x-P.x)/k)*.62; ao*=1.-(.5+.5*N.x)*exp(-(b.x+P.x)/k)*.62; ao*=1.-(.5-.5*N.y)*exp(-(b.y-P.y)/k)*.55; ao*=1.-(.5+.5*N.y)*exp(-max(P.y,0.)/k)*.4; ao*=1.-(.5+.5*N.z)*exp(-(b.z+P.z)/k)*.5; ao=max(ao,.06); }
    for(int j=0;j<${ba};j++){ vec3 lc=uLc[j]; if(lc.r+lc.g<=.001) continue; vec3 d=uL[j].xyz-P; float l=length(d); d/=l; float nd=max(0.,(dot(N,d)+wrap)/(1.+wrap)); float a=1./(1.+l*l*uL[j].w); float sh=1.;
      for(int i=0;i<${$l};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 oc=s.xyz-P; float b=dot(oc,d); if(b<0.||b>l) continue; float q=sqrt(max(0.,dot(oc,oc)-b*b))-s.w; float o=1.-smoothstep(-.16*b-.02,.13*b+.03,q); sh*=1.-.8*o*smoothstep(s.w*.95,s.w*1.4,length(oc)); }
      float pool=mix(.42,1.,smoothstep(-.35,.45,d.y)); vec3 H=normalize(d+V); lit+=lc*a*pool*sh*(nd+spec*pow(max(dot(N,H),0.),shin)*2.); if(fuzz>0.) lit+=lc*a*sh*fuzz*.4*pow(clamp(1.-dot(N,V),0.,1.),3.); }
    float up=.5+.5*N.y; vec3 amb=mix(uAmbLo,uAmb,up); float md=max(0.,dot(N,uMoonDir)+.25)/1.25; vec3 rim=uMoon*pow(clamp(1.-dot(N,V),0.,1.),3.)*(.35+fuzz)*max(0.,.4+.6*N.y);
    gl_FragColor=vec4(c*(amb*ao+lit*mix(1.,ao,.55)+uMoon*md*ao)+rim*.25*mix(c,vec3(1.),.3)*ao,1.);
  }
  float f=uFog*(1.-exp(-max(-vW.z-3.,0.)*.04)); f=clamp(f+uFog*.5*exp(-max(vW.y+.4,0.)*1.3)*(.5+.5*vn(vec3(vW.x*.35+uTime*.12,vW.y,vW.z*.4))),0.,.93); gl_FragColor.rgb=mix(gl_FragColor.rgb,uFogC,f);
}`,mr={uTime:{value:0},uMoon:{value:new te(.05,.085,.11)},uMoonDir:{value:new N(-.5,.6,.62).normalize()},uFogC:{value:new te(.012,.035,.046)}},As=class{constructor({box:t,amb:e=[.03,.045,.06],ambLo:n=[.022,.024,.026],fog:s=0}={}){this.inv=new Ee,this.lamps=Array.from({length:ba},()=>new be(0,0,0,.3)),this.cols=Array.from({length:ba},()=>new te(0,0,0)),this.occ=Array.from({length:$l},()=>new be(0,0,0,0)),this.u={...mr,uRoomInv:{value:this.inv},uL:{value:this.lamps},uLc:{value:this.cols},uOc:{value:this.occ},uAmb:{value:new te(...e)},uAmbLo:{value:new te(...n)},uBox:{value:t?new be(...t,1):new be(0,0,0,0)},uGlow:{value:1},uFog:{value:s},uWarm:{value:0},uTint:{value:new be(0,0,0,0)}},this.mat=new Fe({vertexShader:Pd,fragmentShader:Ld,uniforms:this.u,side:mn}),this.hose=new Fe({vertexShader:Pd,fragmentShader:Ld,uniforms:this.u,defines:{HOSE:1},side:mn})}},Dd=i=>{let t=new te(i);return[t.r,t.g,t.b]},Nd=new Ee,Hh=new Dn,Ud=new Xn,Me=class{constructor(){this.g=[],this.T=new Ee}in(t=[0,0,0],e=[0,0,0],n=1,s){let r=this.T.clone();return this.T.multiply(new Ee().compose(new N(...t),Hh.setFromEuler(Ud.set(...e)).clone(),typeof n=="number"?new N(n,n,n):new N(...n))),s(this),this.T=r,this}add(t,e={},n=1){let{at:s=[0,0,0],rot:r=[0,0,0],sc:a=[1,1,1],c:o="#888",m:l=En,k:c,lump:h=0,lf:u=3,seed:d=0}=e,f=t.index?t.toNonIndexed():t;f.deleteAttribute("uv"),typeof a=="number"&&(a=[a,a,a]);let p=f.attributes.position,_=p.count;if(h){let y=f.attributes.normal;for(let I=0;I<_;I++){let A=p.getX(I),D=p.getY(I),O=p.getZ(I),L=h*(Math.sin(A*u*2.1+d)*Math.sin(D*u*1.7+d*2)+Math.sin(O*u*2.3+d*3+A*u));p.setXYZ(I,A+y.getX(I)*L,D+y.getY(I)*L,O+y.getZ(I)*L)}}Nd.compose(new N(...s),Hh.setFromEuler(Ud.set(...r)),new N(...a)),f.applyMatrix4(Nd.premultiply(this.T));let g=new N(n===0?1:0,n===1?1:0,n===2?1:0).applyQuaternion(Hh),m=Math.abs(g.x)>Math.abs(g.y)?Math.abs(g.x)>Math.abs(g.z)?0:2:Math.abs(g.y)>Math.abs(g.z)?1:2,v=new Float32Array(_*3),T=new Float32Array(_*2),[M,E,b]=Dd(o),x=l===mt?m:c??(l===de?9:l>=Jn&&l<=jt?1.6:0);for(let y=0;y<_;y++)v[y*3]=M,v[y*3+1]=E,v[y*3+2]=b,T[y*2]=l,T[y*2+1]=x;return f.setAttribute("color",new Ye(v,3)),f.setAttribute("aM",new Ye(T,2)),f.attributes.aU||f.setAttribute("aU",new Ye(new Float32Array(_*2),2)),e.paint&&e.paint(f),this.g.push(f),this}box(t,e,n,s={}){let r=Math.min(s.r??.03,t/2.01,e/2.01,n/2.01);return this.add(r>.004?new Zl(t,e,n,1,r):new Yn(t,e,n),s,t>=e&&t>=n?0:e>=n?1:2)}ball(t,e={}){let n=e.q??(t>.25?18:t>.08?12:7);return this.add(new vs(t,n,Math.ceil(n*.7)),e)}cyl(t,e,n,s={}){return this.add(new Ui(t,e,n,s.q??14,s.hs??1,!!s.open),s)}cone(t,e,n={}){return this.add(new Wr(t,e,n.q??12),n)}ring(t,e,n={}){return this.add(new na(t,e,7,n.q??22,n.arc??6.2832),n)}spin(t,e={}){return this.add(new ea(t.map(n=>new xt(n[0],n[1])),e.q??20),e)}wire(t,e,n={}){return this.add(new ia(new Mi(t.map(s=>new N(...s))),n.seg??t.length*6,e,n.q??6),n)}flat(t,e,n={}){let s=new sr(t.map(r=>new xt(r[0],r[1])));return this.add(new ta(s,{depth:e,bevelEnabled:!!n.bev,bevelSize:n.bev||0,bevelThickness:n.bev||0,bevelSegments:2,curveSegments:8}),n)}loft(t,{n:e=120,q:n=40,col:s,stitch:r=26,gauge:a=3,ground:o=null,close:l=!0,at:c=[0,0,0],sc:h=1,rot:u=[0,0,0],x:d=null}){let f=new Mi(t.map(x=>new N(0,x[0],x[1])),!1,"centripetal"),p=new Mi(t.map(x=>new N(x[2],x[3],0)),!1,"centripetal"),_=[],g=[],m=[],v=[],T=0,M=null,E=new N(1,0,0);for(let x=0;x<=e;x++){let y=x/e,I=f.getPoint(y),A=f.getTangent(y),D=new N().crossVectors(E,A).normalize(),O=p.getPoint(y);M&&(T+=I.distanceTo(M)),M=I;let L=Dd(s(T,y)),z=d?d(y):0;for(let G=0;G<=n;G++){let J=G/n*Math.PI*2,V=I.y+Math.sin(J)*D.y*O.y,Q=I.z+Math.sin(J)*D.z*O.y;if(_.push(z+Math.cos(J)*O.x,o===null?V:Math.max(o,V),Q),g.push(G/n*r,T*a),m.push(...L),x<e&&G<n){let Y=x*(n+1)+G;v.push(Y,Y+n+1,Y+1,Y+1,Y+n+1,Y+n+2)}}}let b=new tn;return b.setAttribute("position",new xe(_,3)),b.setIndex(v),b.computeVertexNormals(),b.setAttribute("aU",new xe(g,2)),b.setAttribute("cc",new xe(m,3)),this.len=T,this.add(b,{at:c,sc:h,rot:u,m:O_,paint:x=>{x.setAttribute("color",x.attributes.cc),x.deleteAttribute("cc")}})}geo(){let t=Id(this.g);return this.g=[],t}mesh(t){return new Ae(this.geo(),t.mat||t)}},Rs=class{constructor(t,e=48){let n=new Ui(1,1,1,9,14,!0);n.translate(0,.5,0);let s=this.g=new bs;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("normal",n.attributes.normal),s.setAttribute("aM",new Ye(new Float32Array(n.attributes.position.count*2),2)),this.a=["iA","iB","iC","iK"].map(r=>{let a=new Li(new Float32Array(e*4),4);return a.setUsage(Mh),s.setAttribute(r,a),a}),this.max=e,this.n=0,this.mesh=new Ae(s,t.hose),this.mesh.frustumCulled=!1}begin(){this.n=0}put(t,e,n,s,r,a,o=k){let l=this.n;if(l>=this.max)return;this.n++;let c=this.a;c[0].setXYZW(l,t.x,t.y,t.z,s),c[1].setXYZW(l,e.x,e.y,e.z,0),c[2].setXYZW(l,n.x,n.y,n.z,r),c[3].setXYZW(l,a.r,a.g,a.b,o)}end(){this.g.instanceCount=this.n;for(let t of this.a)t.needsUpdate=!0}};var Od={a:[5,"4 4.2 2.6 5.1 .6 3.8 .5 1.2 1.9 -.1 3.5 1 4.1 3.4","4.2 5 4 1.4 4.3 .1 4.9 .2"],b:[5,".7 8.2 .6 4 .7 .1",".7 3.4 2.2 5.1 4.3 4.2 4.4 1.3 2.6 -.2 .7 .8"],c:[4.4,"4 4.3 2.4 5.2 .6 3.8 .5 1.2 2.2 -.2 4.1 .8"],d:[5,"4 3.6 2.4 5 .6 3.9 .4 1.3 1.9 -.1 3.6 .9 4.1 2.6","4.3 8.2 4.1 4 4.4 0"],e:[4.7,".6 2.5 .6 2.5 3.9 3 3.9 3 3.7 5 2 5.3 .5 3.6 .5 1.2 2.2 -.2 4.2 .8"],f:[3.8,"3.7 7.7 2.3 8.5 1.5 7 1.5 3 1.4 0",".2 4.7 3.2 4.9"],g:[5,"4 4.2 2.6 5.1 .6 3.9 .5 1.6 1.9 .4 3.5 1.4 4.1 3.6","4.2 5 4.2 1 4 -2.2 2.2 -3 .5 -2"],h:[5,".7 8.2 .6 4 .6 0",".7 3 2 5 3.8 4.8 4 2.6 4.1 0"],i:[1.9,".9 4.9 .8 2.4 .9 0",".9 6.9 1 7.1"],j:[2.6,"1.8 4.9 1.8 1 1.7 -2 .6 -2.9 -.3 -2.2","1.8 6.9 1.9 7.1"],k:[4.6,".7 8.2 .6 4 .7 0","3.9 4.9 .8 2.2 .8 2.2 4.2 0"],l:[2.1,".9 8.2 .8 4 .9 .7 1.7 .1"],m:[7.4,".7 4.9 .6 2 .6 0",".7 3.1 1.8 5 3.3 4.8 3.6 2.6 3.6 0","3.6 3.1 4.8 5 6.2 4.8 6.5 2.6 6.6 0"],n:[5,".7 4.9 .6 2 .6 0",".7 3 2 5 3.7 4.8 4.1 2.6 4.1 0"],o:[5,"2.6 5.1 .7 4.2 .4 1.5 2.1 -.2 4.2 .9 4.4 3.6 2.8 5.2 2.2 5"],p:[5,".7 4.9 .6 1 .7 -3",".7 3.4 2.2 5.1 4.3 4.2 4.4 1.3 2.6 -.2 .7 .9"],q:[5,"4 4.2 2.6 5.1 .6 3.9 .5 1.3 1.9 0 3.5 1 4.1 3.4","4.2 5 4.1 1 4.2 -3 5 -2.4"],r:[3.8,".7 4.9 .6 2 .6 0",".7 2.8 1.7 4.8 3.4 4.8"],s:[4.2,"3.6 4.5 2.2 5.2 .7 4.3 1.3 3 3.2 2.2 3.7 1 2.2 -.2 .4 .6"],t:[3.7,"1.6 7 1.4 3 1.6 .5 2.6 -.1 3.4 .5",".2 4.8 3.2 5"],u:[5,".7 4.9 .5 2 1.6 -.1 3.4 .7 4.1 2.8","4.2 4.9 4.1 2 4.4 0"],v:[4.6,".4 4.9 2.2 .1 2.2 .1 4.1 5"],w:[6.8,".4 4.9 1.9 .1 1.9 .1 3.3 4 3.3 4 4.8 .1 4.8 .1 6.3 5"],x:[4.5,".5 4.9 4 0","4 5 .4 0"],y:[4.7,".5 4.9 2.4 .9","4.3 5 2.6 .8 1.6 -2 .3 -2.9"],z:[4.5,".6 4.8 .6 4.8 3.9 4.9 3.9 4.9 .5 .1 .5 .1 4.1 .2"],A:[6.2,".3 0 2.9 8.2 2.9 8.2 5.7 0","1.4 2.7 4.8 2.9"],B:[5.6,".8 8 .7 4 .8 0",".8 8 3.5 8.3 4.5 6.6 3.2 4.5 1 4.3","1 4.3 4 4.3 5 2.3 3.6 .1 .8 0"],C:[5.8,"5.2 7.1 3.3 8.4 1 6.8 .5 3.6 1.4 .8 3.5 -.2 5.4 1.1"],D:[6.2,".9 8 .8 4 .8 0",".8 8 3.8 8 5.7 5.4 5.3 2 3 0 .8 0"],E:[5.2,"4.6 8 .9 8 .9 8 .8 4 .8 0 .8 0 4.7 .1",".9 4.2 4 4.3"],F:[5,"4.6 8 .9 8 .9 8 .8 4 .8 0",".9 4.1 3.9 4.2"],G:[6.2,"5.3 7.1 3.4 8.4 1 6.8 .5 3.4 1.6 .4 3.8 -.1 5.4 1.4 5.4 3.6 5.4 3.6 3.4 3.6"],H:[6,".8 8 .8 0","5.1 8.1 5.2 0",".8 4 5.1 4.3"],I:[2,"1 8 .9 4 1 0"],J:[4.6,"3.7 8 3.8 3 3 0 1.4 -.2 .3 1.4"],K:[5.6,".8 8 .8 0","4.8 8 .9 3.6 .9 3.6 5.2 0"],L:[4.8,".9 8 .8 0 .8 0 4.4 .1"],M:[7.4,".7 0 1.2 8 1.2 8 3.7 2.6 3.7 2.6 6.2 8.1 6.2 8.1 6.7 0"],N:[6.2,".8 0 .9 8 .9 8 5.1 .1 5.1 .1 5.3 8.1"],O:[6.6,"3.4 8.3 1 7 .5 3.6 1.8 .2 4.3 .1 6 3 5.6 6.8 3.6 8.4 2.8 8.1"],P:[5.4,".8 0 .8 8 .8 8 3.6 8.4 4.9 6.4 3.6 4 .9 3.7"],Q:[6.6,"3.4 8.3 1 7 .5 3.6 1.8 .2 4.3 .1 6 3 5.6 6.8 3.6 8.4 2.8 8.1","4 2 6.3 -.6"],R:[5.7,".8 0 .8 8 .8 8 3.6 8.4 4.8 6.4 3.6 4.2 .9 4 .9 4 2.4 4 5.2 0"],S:[5.2,"4.5 7.2 2.8 8.4 .9 7 1.4 4.9 3.9 3.7 4.6 1.7 2.8 -.2 .5 1"],T:[5.6,".3 8 5.3 8.1","2.8 8 2.7 0"],U:[6,".8 8 .7 3 2 0 4 -.1 5.2 2.6 5.3 8.1"],V:[5.8,".4 8 2.9 0 2.9 0 5.4 8.1"],W:[8.4,".4 8 2.2 0 2.2 0 4.2 6 4.2 6 6.2 0 6.2 0 8 8.1"],X:[5.6,".6 8 5 0","5 8.1 .4 0"],Y:[5.6,".4 8 2.8 4 2.8 4 5.2 8.1","2.8 4 2.7 0"],Z:[5.4,".6 8 .6 8 4.8 8.1 4.8 8.1 .5 0 .5 0 5 .1"],0:[5.4,"2.8 8.2 .8 6.6 .5 3 1.8 0 3.9 .2 4.9 3.4 4.4 7 2.9 8.3 2.3 8"],1:[3.4,".6 6.4 2.1 8.1 2.1 8.1 2 4 2 0"],2:[5.1,".7 6.6 2.2 8.4 4.2 7.2 3.4 4.4 .5 .1 .5 .1 4.7 .2"],3:[5,".7 7.4 2.6 8.4 4.1 6.6 2.2 4.5 2.2 4.5 4.5 3.6 4.3 .8 2.2 -.2 .5 1"],4:[5.4,"3.6 8 .4 2.7 .4 2.7 5 2.9","3.8 5 3.7 0"],5:[5,"4.3 8 1.1 8 1.1 8 .9 4.6 .9 4.6 3.4 5 4.5 2.8 3 0 .5 .7"],6:[5.1,"4 8 1.4 6 .5 2.6 1.8 0 4 .4 4.4 3 2.6 4.6 .8 3"],7:[5,".5 7.9 .5 7.9 4.6 8 4.6 8 1.8 0"],8:[5.2,"4.2 7 2.6 8.4 1 7 2 4.8 4.2 3 3.8 .5 2 -.1 .6 1.6 2.4 4.2 4.2 6 4.2 7.2"],9:[5.1,"4.3 6 2.8 8.3 .8 7 1 4.6 3 4.2 4.4 6","4.4 7 4.2 3 3 0"],".":[2,".8 .2 1 .3"],",":[2,"1 .4 .9 -.5 .3 -1.5"],"!":[2,"1 8 .9 5 .9 2.6",".9 .2 1 .3"],"?":[4.6,".6 6.8 2.2 8.4 4 7 3.4 5 2 3.8 2 2.6","2 .2 2.1 .3"],"'":[1.7,".9 8.2 .7 6.6"],'"':[3,".8 8.2 .7 6.6","2.1 8.2 2 6.6"],"-":[3.8,".6 3 3.2 3.2"],_:[5,".2 -.6 4.6 -.5"],":":[2,".9 .6 1 .7",".9 3.9 1 4"],";":[2,"1 .4 .9 -.5 .3 -1.5",".9 3.9 1 4"],"/":[4,".3 -.6 3.6 8.2"],"(":[2.8,"2.2 8.6 .8 5.6 .8 2 2.2 -1"],")":[2.8,".5 8.6 1.9 5.6 1.9 2 .5 -1"],"+":[4.8,"2.4 5.4 2.3 1",".4 3.2 4.3 3.3"],"=":[4.8,".5 4.2 4.2 4.3",".5 2 4.2 2.1"],"%":[6.4,"5.4 8 .8 0","1.6 7.8 .5 6.6 1.6 5.4 2.6 6.6 1.6 7.8","4.8 2.8 3.7 1.5 4.8 .2 5.9 1.5 4.8 2.8"],"&":[6,"5.4 0 1.4 5.8 2 8.2 3.6 7.4 3 5 .6 2.4 1.6 0 3.6 .2 5.2 3"]," ":[2.9]},Bd=new Map;function kd(i){let t=Bd.get(i);if(t)return t;let e=Od[i]||Od["-"];return t={w:e[0],s:e.slice(1).map(n=>{let s=n.split(" ").map(Number),r=[];for(let a=0;a<s.length;a+=2)r.push([s[a],s[a+1]]);return r})},Bd.set(i,t),t}var zd=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u2026/g,"...").replace(/[^\x20-\x7e]/g,""),Gd=.55,Ln=(i,t)=>{let e=0;for(let n of i)e+=kd(n).w+Gd;return e*t/8},Sa=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)};function gn(i,t,e,n,s,{color:r="#2b2118",weight:a=1.12,seed:o=1,align:l="left",wobble:c=1}={}){let h=s/8;l==="center"?e-=Ln(t,s)/2:l==="right"&&(e-=Ln(t,s)),i.fillStyle=i.strokeStyle=r,i.lineCap=i.lineJoin="round";let u=0;for(let d of t){let f=kd(d),p=o*31+u++*7,_=(Sa(p)-.5)*.5*c,g=(Sa(p+1)-.5)*.07*c,m=1+(Sa(p+2)-.5)*.07*c;f.s.forEach((v,T)=>{let M=v.map(([y,I],A)=>(y=y*m+(Sa(p+A*3+T*17)-.5)*.28*c,I=I*m+_+(Sa(p+A*5+T*13+2)-.5)*.28*c,[e+(y+I*(.05+g))*h,n-(I-y*g)*h])),E=[],b=(y,I)=>[(y[0]+I[0])/2,(y[1]+I[1])/2],x=M[0];E.push(x);for(let y=1;y<M.length-1;y++){let I=b(M[y],M[y+1]),A=M[y];for(let D=1;D<=6;D++){let O=D/6,L=1-O;E.push([L*L*x[0]+2*L*O*A[0]+O*O*I[0],L*L*x[1]+2*L*O*A[1]+O*O*I[1]])}x=I}E.push(M[M.length-1]);for(let y=1;y<E.length;y++){let I=E[y-1],A=E[y],D=Math.max(0,A[1]-I[1])/(Math.hypot(A[0]-I[0],A[1]-I[1])+1e-6),O=y/E.length;i.lineWidth=h*a*(.86+.26*D)*(.9+.2*Math.sin(O*3.14)),i.beginPath(),i.moveTo(I[0],I[1]),i.lineTo(A[0],A[1]),i.stroke()}}),e+=(f.w+Gd)*h}return e}function Hd(i,t,e){let n=[],s="";for(let r of i.split(/\s+/)){let a=s?s+" "+r:r;s&&Ln(a,t)>e?(n.push(s),s=r):s=a}if(s&&n.push(s),n.length>1){let r=e*.5,a=e,o=n;for(let l=0;l<7;l++){let c=(r+a)/2,h=[];s="";for(let u of i.split(/\s+/)){let d=s?s+" "+u:u;s&&Ln(d,t)>c?(h.push(s),s=u):s=d}h.push(s),h.length<=n.length?(o=h,a=c):r=c}return o}return n}var gr=(i=0,t=0,e=0)=>new N(i,t,e),Jl=i=>new te(i),{sin:Xt,cos:sn,abs:Un,max:ci,min:B_,PI:$e}=Math,he=(i,t=0,e=1)=>B_(e,ci(t,i)),kt=(i,t,e)=>i+(t-i)*e,Zt=i=>(i=he(i),i*i*(3-2*i)),Rt=i=>{let t=Xt(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Kl(i,t,e,n,{len:s=.2,w:r=.05,cols:a,m:o=k,from:l=-1,to:c=1,back:h=!1,droop:u=0,seed:d=1,q:f=4}){for(let p=0;p<t;p++){let _=kt(l,c,(p+.5)/t),g=p*2.39996+Rt(p+d)*.5,m=Math.sqrt(1-_*_),v=sn(g)*m,T=Xt(g)*m;if(h&&T>.25-_*.3)continue;let M=gr(v/e[0],_/e[1],T/e[2]).normalize();M.y-=u,M.normalize();let E=gr(v*e[0]+n[0],_*e[1]+n[1],T*e[2]+n[2]).addScaledVector(M,s*.3),b=new Xn().setFromQuaternion(new Dn().setFromUnitVectors(gr(0,1,0),M)),x=.75+Rt(p*3+d)*.5;i.cone(r*x,s*x,{at:E.toArray(),rot:[b.x,b.y,b.z],c:a[p%a.length],m:o,q:f})}}var Vd={juno:{hip:.92,hipW:.13,sh:[.27,.5],arm:.82,armR:[.065,.035],legR:[.035,.03],armC:"#7f96a6",legC:"#c98f55",hand:"wing",foot:"bird",neck:[0,.62,.08],neckLen:.62,eye:{r:.075,at:[.085,.1,.11]},tempo:.8,bounce:.6,body:i=>{i.ball(.4,{at:[0,.24,-.04],sc:[.82,1.12,.86],c:"#8ba1b0",m:k}),i.ball(.32,{at:[0,.22,.1],sc:[.72,1,.7],c:"#dcdcd0",m:k});for(let t=0;t<5;t++)i.box(.1,.03,.46,{at:[(t-2)*.07,.02-Un(t-2)*.02,-.4],rot:[-.35,(t-2)*-.09,0],c:t%2?"#5d7383":"#6d8494",m:k});i.ring(.17,.075,{at:[0,.6,.05],rot:[1.45,0,0],c:"#7b3b5a",m:de,k:8}),i.box(.13,.5,.06,{at:[.14,.36,.26],rot:[-.12,0,.16],c:"#7b3b5a",m:de,k:9})},head:i=>{i.ball(.17,{at:[0,.1,0],sc:[.95,.92,1.15],c:"#e6e4d8",m:k}),i.cone(.062,.56,{at:[0,.06,.42],rot:[$e/2+.06,0,0],c:"#d79a4e",m:En,q:10});for(let t of[-1,1])i.wire([[t*.05,.2,-.08],[t*.07,.25,-.25],[t*.1,.16,-.48]],.022,{c:"#3a4a56",m:k});for(let t of[-1,1])i.ring(.098,.012,{at:[t*.085,.1,.175],c:"#c9a15a",m:Nt});i.box(.05,.012,.012,{at:[0,.11,.19],c:"#c9a15a",m:Nt})}},bramble:{hip:.3,hipW:.16,sh:[.32,.38],arm:.5,armR:[.07,.055],legR:[.09,.08],armC:"#d9b48a",legC:"#3f6f78",hand:"paw",handC:"#d9b48a",foot:"boot",footC:"#2f7f8c",neck:[0,.56,.1],eye:{r:.085,at:[.12,.17,.26]},tempo:1.3,bounce:1.4,body:i=>{i.ball(.4,{at:[0,.28,0],sc:[1,.98,.9],c:"#d9b48a",m:k}),i.ball(.41,{at:[0,.2,.02],sc:[1,.72,.92],c:"#3c7f89",m:k});for(let t of[-1,1])i.box(.07,.34,.04,{at:[t*.16,.43,.31],rot:[-.35,0,t*-.08],c:"#3c7f89",m:k}),i.ball(.032,{at:[t*.16,.32,.375],c:"#e2b45c",m:Nt});Kl(i,170,[.4,.42,.38],[0,.32,-.04],{len:.3,w:.042,cols:["#4a3226","#5d4130","#8a6848","#3a271e"],back:!0,from:-.5,to:.95})},head:i=>{i.ball(.3,{at:[0,.12,.06],sc:[1,.92,.95],c:"#e2c39c",m:k}),i.cone(.15,.3,{at:[0,.06,.38],rot:[$e/2,0,0],c:"#e2c39c",m:k,q:14}),i.ball(.065,{at:[0,.075,.53],c:"#1c1614",m:En});for(let t of[-1,1])i.ball(.085,{at:[t*.26,.26,.05],sc:[1,1,.5],c:"#b98a66",m:k});Kl(i,150,[.31,.31,.3],[0,.15,0],{len:.3,w:.042,cols:["#4a3226","#5d4130","#8a6848","#3a271e"],back:!0,from:-.6,to:1,seed:7})}},moss:{hip:.22,hipW:.22,sh:[.46,.72],arm:.85,armR:[.1,.085],legR:[.13,.12],armC:"#58783f",legC:"#46642f",hand:"paw",handC:"#6d8f4c",foot:"paw",footC:"#4d6c36",neck:[0,.8,.12],eye:{r:.12,at:[.15,.1,.37]},tempo:.65,bounce:.7,body:i=>{i.ball(.55,{at:[0,.5,0],sc:[1,1.1,.85],c:"#4c6b35",m:k}),Kl(i,210,[.54,.6,.46],[0,.5,0],{len:.3,w:.075,cols:["#5f8042","#4c6b35","#7b9a55","#3e5a2b","#8aa863"],droop:1.5,from:-.85,to:.95,q:5});for(let[t,e,n,s]of[[-.38,.75,.3,1],[-.46,.6,.2,.7],[.42,.35,.35,.8]])i.cyl(.02*s,.025*s,.1*s,{at:[t,e,n],c:"#eadfc4"}),i.ball(.07*s,{at:[t,e+.05*s,n],sc:[1,.6,1],c:"#c98a6a"})},head:i=>{i.ball(.46,{at:[0,.08,-.06],sc:[1,.95,.85],c:"#54753b",m:k}),Kl(i,130,[.45,.43,.38],[0,.1,-.06],{len:.27,w:.07,cols:["#6c8d4a","#54753b","#87a760","#47642f"],droop:1,from:-.2,to:1,seed:4,q:5}),i.ball(.1,{at:[0,-.03,.4],sc:[1.2,.85,.8],c:"#86a35c",m:k}),i.wire([[0,.45,0],[.02,.85,.02],[.12,1.02,.22],[.13,.93,.42]],.02,{c:"#3e5a2b",m:k}),i.ball(.095,{at:[.13,.86,.45],c:"#ffd58a",m:jt,k:3}),i.wire([[-.2,.42,.1],[-.24,.56,.12]],.012,{c:"#87a760"});for(let t=0;t<6;t++)i.ball(.035,{at:[-.24+sn(t*1.047)*.05,.58+Xt(t*1.047)*.05,.13],sc:[1,1,.5],c:"#efe9d8"});i.ball(.03,{at:[-.24,.58,.15],c:"#e0ad4d"})}},tuck:{hip:.4,hipW:.18,sh:[.4,.52],arm:.9,armR:[.055,.05],legR:[.055,.05],armC:"#39332f",legC:"#39332f",hand:"paw",handC:"#463f3a",foot:"hoof",footC:"#231f1d",neck:[0,.74,.22],eye:{r:.078,at:[.115,.1,.2]},tempo:.9,bounce:.8,body:i=>{i.ball(.5,{at:[0,.36,0],c:"#e8dcc2",m:k});for(let t=0;t<64;t++){let e=1-2*(t+.5)/64,n=t*2.4,s=Math.sqrt(1-e*e);i.ball(.15+.05*Rt(t),{at:[sn(n)*s*.5,.38+e*.46,Xt(n)*s*.44],c:["#efe5cf","#e4d6b8","#f4ecda"][t%3],m:k,q:9})}},head:i=>{i.ball(.2,{at:[0,.06,.06],sc:[.95,1.22,1],c:"#40393a",m:k}),i.ball(.14,{at:[0,-.09,.16],sc:[1,.85,.9],c:"#544a49",m:k}),i.ball(.028,{at:[-.04,-.07,.285],c:"#1a1615"}),i.ball(.028,{at:[.04,-.07,.285],c:"#1a1615"});for(let t of[-1,1])i.ball(.14,{at:[t*.3,.12,0],rot:[0,0,t*-.35],sc:[1.15,.42,.5],c:"#4a4142",m:k});for(let t=0;t<13;t++)i.ball(.1+.03*Rt(t),{at:[sn(t*2.4)*.15*Math.sqrt(t/13),.3+.05*Rt(t+5),Xt(t*2.4)*.13*Math.sqrt(t/13)],c:["#efe5cf","#f4ecda"][t%2],m:k,q:9});for(let t of[-1,1])i.ring(.07,.01,{at:[t*.075,-0,.27],c:"#d6a85a",m:Nt})}},pip:{hip:.24,hipW:.11,sh:[.2,.3],arm:.52,armR:[.05,.04],legR:[.06,.05],armC:"#a59aa8",legC:"#a59aa8",hand:"paw",handC:"#e3b9ac",foot:"paw",footC:"#e3b9ac",neck:[0,.46,.02],eye:{r:.072,at:[.1,.13,.17]},tail:"#d9a99c",tempo:1.2,bounce:1.2,body:i=>{i.ball(.27,{at:[0,.2,0],sc:[1,1.12,.92],c:"#a59aa8",m:k}),i.ball(.2,{at:[0,.17,.1],sc:[.9,1.1,.8],c:"#e6dccf",m:k});for(let t of[-1,1])i.cone(.07,.15,{at:[t*.08,.42,.2],rot:[0,0,t*1.57],c:"#2f8f86",m:k});i.ball(.035,{at:[0,.42,.22],c:"#2f8f86",m:k})},head:i=>{i.ball(.21,{at:[0,.11,0],sc:[1.02,.92,1],c:"#b0a5b2",m:k}),i.cone(.12,.24,{at:[0,.06,.24],rot:[$e/2,0,0],c:"#b9aebb",m:k,q:12}),i.ball(.042,{at:[0,.075,.36],c:"#d98577"});for(let t of[-1,1]){i.ball(.27,{at:[t*.29,.36,-.04],sc:[1,1.05,.22],rot:[0,t*-.25,t*-.2],c:"#a59aa8",m:k}),i.ball(.21,{at:[t*.29,.36,.015],sc:[1,1.05,.16],rot:[0,t*-.25,t*-.2],c:"#e0b0a4",m:k});for(let e=0;e<3;e++)i.wire([[t*.05,.06,.3],[t*.2,.04+(e-1)*.06,.3],[t*.3,.02+(e-1)*.1,.26]],.005,{c:"#efe6da",q:3,seg:6})}}},wren:{hip:.24,hipW:.09,sh:[.25,.3],arm:.46,armR:[.07,.035],legR:[.022,.02],armC:"#7d5436",legC:"#c08a55",hand:"wing",foot:"bird",neck:[0,.36,.08],eye:{r:.075,at:[.115,.13,.2]},tempo:1.7,bounce:1.6,body:i=>{i.ball(.32,{at:[0,.2,0],sc:[1,.95,1.02],c:"#8a5d3c",m:k}),i.ball(.27,{at:[0,.16,.1],sc:[.95,.95,.85],c:"#e3cda4",m:k});for(let t=0;t<5;t++)i.box(.075,.42,.03,{at:[(t-2)*.05,.46,-.36+Un(t-2)*.01],rot:[-.35,0,(t-2)*-.13],c:t%2?"#6b4529":"#9b6c47",m:k});i.ring(.31,.035,{at:[0,.1,0],rot:[$e/2,0,0],c:"#6a4a33",m:mt});for(let t of[-.5,.1,.7])i.box(.1,.13,.06,{at:[Xt(t)*.34,.07,sn(t)*.34],rot:[0,t,0],c:"#8a6242",m:mt})},head:i=>{i.ball(.24,{at:[0,.1,0],c:"#8a5d3c",m:k}),i.ball(.17,{at:[0,.02,.1],sc:[1,.8,.8],c:"#e3cda4",m:k}),i.cone(.04,.22,{at:[0,.08,.32],rot:[$e/2,0,0],c:"#3a2f2a",q:8});for(let t of[-1,1])i.wire([[t*.07,.22,.2],[t*.16,.25,.12],[t*.22,.19,-.05]],.022,{c:"#f0dfba",m:k});i.ball(.2,{at:[0,.24,-.02],sc:[1,.6,1],c:"#b9904f",m:mt}),i.cyl(.225,.225,.025,{at:[0,.225,-.01],c:"#a37c40",m:mt}),i.cyl(.018,.024,.08,{at:[0,.38,-.02],c:"#6b4d2b",m:mt})}},fig:{hip:.3,hipW:.1,sh:[.25,.4],arm:.6,armR:[.045,.035],legR:[.035,.03],armC:"#6b4a78",legC:"#4d3557",hand:"paw",handC:"#8a6596",foot:"paw",footC:"#4d3557",neck:[0,.5,.04],eye:{r:.092,at:[.115,.13,.19]},tempo:1.1,bounce:1,upside:!0,body:i=>{i.ball(.3,{at:[0,.24,0],sc:[.95,1.1,.85],c:"#6b4a78",m:k}),i.ball(.2,{at:[0,.2,.12],sc:[.9,1.2,.7],c:"#b795bb",m:k});for(let t of[-1,1])i.flat([[0,.5],[t*.42,.62],[t*.66,.34],[t*.52,.22],[t*.46,-.02],[t*.3,.06],[t*.16,-.12],[0,0]],.015,{at:[0,0,-.2],rot:[0,t*.3,0],c:"#523861",m:k})},head:i=>{i.ball(.25,{at:[0,.12,0],c:"#745182",m:k}),i.ball(.1,{at:[0,.03,.19],sc:[1.1,.8,.9],c:"#a37faa",m:k}),i.ball(.03,{at:[0,.07,.28],c:"#2c1f33"});for(let t of[-1,1])i.cone(.13,.42,{at:[t*.19,.42,-.02],rot:[0,0,t*-.32],sc:[1,1,.5],c:"#6b4a78",m:k}),i.cone(.085,.32,{at:[t*.19,.4,.03],rot:[0,0,t*-.32],sc:[1,1,.3],c:"#c79ab8",m:k}),i.cone(.018,.05,{at:[t*.04,-.04,.25],rot:[$e,0,0],c:"#f4ecd8",q:6});i.ball(.17,{at:[.05,.34,.02],sc:[1.15,.38,1.1],rot:[0,0,-.2],c:"#39505c",m:k}),i.cyl(.01,.012,.06,{at:[.07,.42,.02],c:"#39505c"})}},octo:{hip:.34,hipW:.1,sh:[.27,.22],arm:.75,armR:[.08,.035],legR:[.09,.05],armC:"#cf7f6c",legC:"#c57362",hand:"none",foot:"none",neck:[0,.3,0],eye:{r:.1,at:[.13,.16,.32]},tempo:1,bounce:1.1,octo:!0,body:i=>{i.ball(.3,{at:[0,.1,0],sc:[1.05,.7,1],c:"#cf7f6c",m:k})},head:i=>{i.ball(.4,{at:[0,.28,-.02],sc:[1,1.12,.98],c:"#d98a76",m:k,lump:.012});for(let t=0;t<9;t++)i.ball(.05+.03*Rt(t),{at:[sn(t*2.4)*.3,.5+Rt(t*7)*.12,Xt(t*2.4)*.28],sc:[1,.5,1],c:"#e8a793",m:k});i.ring(.05,.018,{at:[0,.03,.37],c:"#b5604f"}),i.cyl(.16,.24,.1,{at:[.1,.72,0],rot:[0,0,-.2],c:"#2e4d57",m:k}),i.cyl(.15,.15,.22,{at:[.13,.84,0],rot:[0,0,-.2],c:"#2e4d57",m:k})}},guinea:{hip:.2,hipW:.13,sh:[.26,.3],arm:.44,armR:[.065,.05],legR:[.075,.065],armC:"#c98f5b",legC:"#c98f5b",hand:"paw",handC:"#efdcc3",foot:"paw",footC:"#efdcc3",neck:[0,.44,.1],eye:{r:.08,at:[.14,.12,.19]},tempo:1.4,bounce:1.3,body:(i,t)=>{let[e,n]=t;i.ball(.34,{at:[0,.24,0],sc:[1,1,.95],c:e,m:k}),i.ball(.3,{at:[0,.2,.09],sc:[.9,1,.85],c:"#f0e2ca",m:k}),i.ball(.2,{at:[.18,.34,-.14],c:n,m:k})},head:(i,t)=>{let[e,n,s]=t;i.ball(.27,{at:[0,.1,.02],sc:[1,.9,1.05],c:e,m:k}),i.ball(.15,{at:[0,.03,.2],sc:[1.05,.85,.8],c:"#f0e2ca",m:k}),i.ball(.035,{at:[0,.08,.315],c:"#8a5448"}),i.box(.07,.07,.02,{at:[0,-.045,.31],c:"#fbf6ea"});for(let r of[-1,1])i.ball(.09,{at:[r*.26,.13,0],sc:[.6,1,1],c:n,m:k});i.ball(.26,{at:[0,.2,-.01],sc:[1,.8,1],c:s,m:En}),i.ring(.262,.02,{at:[0,.2,-.01],rot:[$e/2,0,0],c:"#e9e0cc"})}},otter:{hip:.34,hipW:.13,sh:[.25,.52],arm:.56,armR:[.075,.055],legR:[.085,.075],armC:"#76553f",legC:"#6a4b37",hand:"paw",handC:"#5f4331",foot:"paw",footC:"#5f4331",neck:[0,.72,.04],eye:{r:.074,at:[.115,.15,.2]},tail:"#6a4b37",tailR:.1,tempo:1.25,bounce:1.2,body:i=>{i.ball(.31,{at:[0,.3,0],sc:[.95,1.45,.9],c:"#76553f",m:k}),i.ball(.24,{at:[0,.3,.1],sc:[.9,1.5,.8],c:"#d9bd97",m:k});for(let t of[-1,1])i.box(.2,.5,.1,{at:[t*.2,.36,.2],rot:[0,t*.6,0],c:"#4d7c5a",m:k,r:.04});i.box(.1,.12,.05,{at:[.22,.24,.28],rot:[0,.6,0],c:"#3d6449",m:k}).cyl(.012,.012,.2,{at:[.2,.34,.3],rot:[0,0,.2],c:"#c9cfcc",m:Nt}).cyl(.022,.022,.1,{at:[.18,.43,.3],rot:[0,0,.2],c:"#c8543f"})},head:i=>{i.ball(.24,{at:[0,.12,0],sc:[1.08,.92,1],c:"#76553f",m:k}),i.ball(.14,{at:[0,.04,.18],sc:[1.35,.85,.8],c:"#d9bd97",m:k}),i.ball(.045,{at:[0,.1,.29],sc:[1.3,.9,.8],c:"#231a17"});for(let t of[-1,1]){i.ball(.07,{at:[t*.22,.25,-.02],c:"#5f4331",m:k});for(let e=0;e<3;e++)i.wire([[t*.08,.03,.27],[t*.24,.02+(e-1)*.04,.26],[t*.34,-.02+(e-1)*.08,.2]],.005,{c:"#efe6da",q:3,seg:6});i.ring(.075,.022,{at:[t*.085,.3,.15],rot:[-.6,0,0],c:"#b98f4b",m:Nt}).cyl(.07,.07,.015,{at:[t*.085,.3,.152],rot:[.97,0,0],c:"#7fc0b8",m:jt,k:.5})}i.ring(.235,.02,{at:[0,.25,-.02],rot:[$e/2-.35,0,0],c:"#3a2a22",m:k})}},frog:{guest:1,hip:.2,hipW:.17,sh:[.28,.3],arm:.52,armR:[.055,.05],legR:[.08,.06],hand:"paw",foot:"paw",neck:[0,.42,.06],eye:{r:.1,at:[.16,.3,.08]},tempo:1,bounce:1.7,hues:[["#6f9a4e","#e3dfae","#4f7a3a"],["#4f8f7c","#dfe5c6","#356b5c"],["#a89a4a","#efe3b4","#7d7234"]],body:(i,t)=>{i.ball(.34,{at:[0,.2,0],sc:[1,.95,.9],c:t[0],m:k}),i.ball(.27,{at:[0,.17,.11],sc:[.95,.95,.8],c:t[1],m:k})},head:(i,t)=>{i.ball(.3,{at:[0,.1,.02],sc:[1.15,.72,1],c:t[0],m:k}),i.ball(.24,{at:[0,.03,.11],sc:[1.22,.6,.85],c:t[1],m:k}),i.wire([[-.27,.1,.2],[0,.03,.34],[.27,.1,.2]],.014,{c:"#3a4a2c"});for(let e of[-1,1])i.ball(.115,{at:[e*.16,.28,.04],c:t[0],m:k})}},rabbit:{guest:1,hip:.28,hipW:.12,sh:[.23,.36],arm:.5,armR:[.055,.05],legR:[.07,.06],hand:"paw",foot:"paw",neck:[0,.54,.03],eye:{r:.075,at:[.11,.12,.17]},tempo:1.5,bounce:1.6,hues:[["#cbbba6","#f3ead9","#e0aa9f"],["#8c7a70","#e8dccb","#d59b8f"],["#e4dccd","#faf4e8","#e6b3a6"]],body:(i,t)=>{i.ball(.28,{at:[0,.24,0],sc:[1,1.2,.9],c:t[0],m:k}),i.ball(.2,{at:[0,.22,.12],sc:[.9,1.2,.8],c:t[1],m:k}),i.ball(.12,{at:[0,.1,-.28],c:t[1],m:k})},head:(i,t)=>{i.ball(.22,{at:[0,.1,0],c:t[0],m:k}),i.ball(.12,{at:[0,.03,.15],sc:[1.2,.85,.8],c:t[1],m:k}),i.ball(.03,{at:[0,.07,.25],c:t[2]});for(let e of[-1,1])i.ball(.3,{at:[e*.12,.52,-.02],rot:[0,0,e*-.18],sc:[.3,1.1,.2],c:t[0],m:k}),i.ball(.24,{at:[e*.12,.52,.025],rot:[0,0,e*-.18],sc:[.24,1.05,.14],c:t[2],m:k})}},mole:{guest:1,hip:.18,hipW:.13,sh:[.3,.38],arm:.4,armR:[.08,.07],legR:[.08,.07],hand:"paw",handC:"#e3b5a4",foot:"paw",footC:"#e3b5a4",neck:[0,.52,.06],eye:{r:.055,at:[.1,.14,.21]},tempo:.8,bounce:.8,hues:[["#4a474f","#5b5862","#7a4a5c"],["#5a4a44","#6d5b53","#3f6f78"],["#3e4b52","#50606a","#a5593f"]],body:(i,t)=>{i.ball(.36,{at:[0,.26,0],sc:[1,1.12,.92],c:t[0],m:k}),i.ball(.37,{at:[0,.2,.01],sc:[1,.8,.94],c:t[2],m:de,k:10})},head:(i,t)=>{i.ball(.25,{at:[0,.1,0],c:t[0],m:k}),i.cone(.13,.3,{at:[0,.06,.27],rot:[$e/2,0,0],c:t[1],m:k}),i.ball(.06,{at:[0,.07,.42],c:"#e59a92"});for(let e of[-1,1])i.ring(.075,.012,{at:[e*.1,.14,.25],c:"#c9a15a",m:Nt})}},tortoise:{guest:1,hip:.2,hipW:.15,sh:[.27,.34],arm:.42,armR:[.06,.055],legR:[.085,.08],hand:"paw",foot:"paw",neck:[0,.42,.12],neckLen:.14,eye:{r:.068,at:[.1,.12,.14]},tempo:.55,bounce:.6,hues:[["#8d9a5c","#d9cf9a","#7a5a34"],["#7f8f78","#dcd7b8","#5b4a3f"],["#a39a62","#e4dbb0","#6b6a3a"]],body:(i,t)=>{i.ball(.28,{at:[0,.24,.06],sc:[1,1.15,.7],c:t[1],m:k}),i.ball(.38,{at:[0,.28,-.1],sc:[1,1.1,.8],c:t[2],m:mt});for(let e=0;e<7;e++)i.cyl(.11,.13,.05,{at:[e?sn(e*1.047)*.22:0,.3+(e?Xt(e*1.047)*.24:0),-.4+(e?.06:0)],rot:[$e/2,0,0],c:"#a8844e",m:mt,q:6})},head:(i,t)=>{i.ball(.19,{at:[0,.1,.02],sc:[1,.92,1.15],c:t[0],m:k}),i.wire([[-.1,.03,.19],[0,.01,.23],[.1,.03,.19]],.01,{c:"#4a4a30"})}},puffin:{hip:.16,hipW:.1,sh:[.28,.46],arm:.42,armR:[.09,.04],legR:[.04,.035],armC:"#22262b",legC:"#d9793d",hand:"wing",foot:"bird",neck:[0,.7,.03],eye:{r:.062,at:[.12,.12,.17]},tempo:.7,bounce:.8,guest:1,body:i=>{i.ball(.36,{at:[0,.36,0],sc:[.95,1.2,.9],c:"#22262b",m:k}),i.ball(.3,{at:[0,.32,.1],sc:[.9,1.2,.85],c:"#f1ead8",m:k})},head:i=>{i.ball(.24,{at:[0,.1,0],c:"#22262b",m:k}),i.ball(.2,{at:[0,.09,.07],sc:[1.05,.95,.85],c:"#f1ead8",m:k}),i.cone(.13,.26,{at:[0,.07,.32],rot:[$e/2,0,0],sc:[1,.55,1],c:"#dd7a3b"}),i.ring(.1,.02,{at:[0,.07,.25],sc:[.6,1,1],c:"#ecc266"})}}},Wd=[(i,t)=>{for(let e of[-1,1])for(let n=0;n<4;n++)i.cyl(.075,.075,.1,{at:[e*.23,t-.1-n*.12,-.04],rot:[0,0,1.57],c:"#efe8d8",m:k});for(let e=0;e<9;e++)i.ball(.1,{at:[(e%3-1)*.14,t-Un(e%3-1)*.05,(Math.floor(e/3)-1.3)*.13],c:"#f5efe2",m:k,q:8})},(i,t)=>i.cyl(.27,.27,.025,{at:[0,t-.04,0],c:"#23272c",m:k,q:22}).cyl(.17,.16,.3,{at:[0,t+.11,0],c:"#23272c",m:k,q:20}).cyl(.172,.165,.06,{at:[0,t+.01,0],c:"#8f3d34",m:k,q:20}),(i,t)=>i.ball(.2,{at:[0,t-.03,0],sc:[1,.85,1],c:"#4b3a34",m:k}).ring(.21,.035,{at:[0,t-.05,0],rot:[$e/2,0,0],sc:[1.1,1,1],c:"#4b3a34",m:k}),(i,t)=>i.ball(.21,{at:[0,t-.05,-.02],sc:[1,.8,1],c:"#4d9a8f",m:de,k:12}).ball(.075,{at:[0,t+.14,-.02],c:"#efe3c6",m:k}),(i,t)=>i.ball(.23,{at:[.05,t-.03,0],sc:[1.1,.35,1.1],rot:[0,0,-.25],c:"#7b3b5a",m:k}).cyl(.01,.012,.07,{at:[.07,t+.06,0],c:"#7b3b5a"}),(i,t)=>{i.ball(.03,{at:[.14,t-.03,.1],c:"#e0ad4d"});for(let e=0;e<6;e++)i.ball(.04,{at:[.14+sn(e*1.05)*.055,t-.03+Xt(e*1.05)*.055,.09],c:"#e9e0f0"})},(i,t)=>i.cone(.24,.4,{at:[0,t+.1,0],rot:[0,0,-.12],c:"#c8543f",m:Re}).ball(.05,{at:[.05,t+.3,0],c:"#efe3c6",m:k})],qd=0,jl=["puffin","frog","rabbit","mole","tortoise","guinea"],Xd={puffin:.33,frog:.3,rabbit:.3,mole:.34,tortoise:.28,guinea:9},k_={otto:"otter",juno:"juno",bramble:"bramble",moss:"moss",tuck:"tuck",pip:"pip",wren:"wren",fig:"fig"},z_={interface:"octo",tester:"guinea",cinema:"rabbit"},G_=0,Vh=(i,t)=>k_[i]||(t==="judge"?jl[G_++%jl.length]:z_[t])||jl[(i.length+i.charCodeAt(0))%jl.length],H_=(i,t)=>i.hues&&i.hues[Math.floor(t*977)%i.hues.length],Ql=class{constructor(t,e,n,s=1){let r=this.S={...Vd[t]},a=H_(Vd[t],s)||[["#c98f5b","#5b4030","#3f7d86"],["#6d5344","#e6d5ba","#a4506a"],["#d9bb8c","#8b5a3c","#5b8a55"],["#8d8078","#4b403c","#c27a45"]][Math.floor(s*97)%4];(r.hues||t==="guinea")&&(r.armC=r.legC=a[0],r.handC||=t==="frog"?a[2]:a[1],r.footC||=r.handC),this.hue=a,this.hoses=n,this.seed=s,this.light=e,this.species=t,this.root=new ve,this.body=new ve,this.head=new ve,this.root.add(this.body),this.body.add(this.head);let o=new Me;r.body(o,a),this.body.add(o.mesh(e)),r.head(o,a),r.guest&&Xd[t]&&Wd[qd=(qd+3)%Wd.length](o,Xd[t]),this.head.add(o.mesh(e)),this.eyes=[-1,1].map(d=>{let f=new ve,p=r.eye.r;f.position.set(d*r.eye.at[0],r.eye.at[1],r.eye.at[2]);let _=new Me().ball(p,{c:"#f7f0df",q:14}).mesh(e),g=new Me().ball(p*.56,{c:"#120e0d",q:10}).ball(p*.16,{at:[p*.22,p*.24,p*.46],c:"#fff6e0",m:jt,k:1.1,q:6}).mesh(e),m=new Me;m.add(new vs(p*1.09,14,7,0,$e*2,0,$e/2),{c:this.lidC(),m:k});let v=m.mesh(e);return f.add(_,g,v),this.head.add(f),{g:f,w:_,p:g,lid:v,s:d,r:p}});let l=r.handC||r.armC;this.hands=[-1,1].map(d=>{let f=new ve;if(o=new Me,r.hand==="paw")o.ball(r.armR[1]*1.55,{c:l,m:k}),o.ball(r.armR[1]*.7,{at:[d*-r.armR[1]*1.2,r.armR[1]*.7,.02],c:l,m:k});else if(r.hand==="wing")for(let p=0;p<3;p++)o.ball(.055,{at:[(p-1)*.04,.05-Un(p-1)*.02,0],rot:[0,0,(p-1)*-.35],sc:[.55,1.7,.4],c:r.armC,m:k});else o.ball(r.armR[1]*1.02,{c:r.armC,m:k});return f.add(o.mesh(e)),this.root.add(f),f}),this.feet=r.foot==="none"?[]:[-1,1].map(d=>{o=new Me;let f=r.footC||r.legC;if(r.foot==="bird"){for(let _=-1;_<=1;_++)o.wire([[0,.02,0],[_*.07,.018,.15]],.014,{c:f});o.wire([[0,.02,0],[0,.018,-.07]],.013,{c:f})}else r.foot==="boot"?(o.ball(.12,{at:[0,.075,.05],sc:[.9,.65,1.3],c:f,m:En}),o.cyl(.1,.1,.14,{at:[0,.14,-.02],c:f,m:En})):r.foot==="hoof"?o.cyl(.05,.075,.1,{at:[0,.05,0],c:f}):o.ball(r.legR[1]*1.5,{at:[0,.05,.05],sc:[.95,.6,1.4],c:f,m:k});let p=o.mesh(e);return this.root.add(p),p}),o=new Me().cone(.17,.5,{at:[.05,.2,-.02],rot:[0,0,-.35],c:"#5c7f97",m:de,k:7,q:14}).ring(.165,.045,{rot:[$e/2,0,0],c:"#dfe3dc",m:k}).ball(.065,{at:[.15,.46,-.02],c:"#dfe3dc",m:k}),this.cap=o.mesh(e);let c={juno:[0,.2,-.02],bramble:[0,.38,.05],moss:[-.1,.46,0],tuck:[0,.38,0],pip:[0,.27,0],wren:[0,.3,0],fig:[0,.33,0],octo:[0,.66,0],guinea:[0,.32,0],puffin:[0,.36,0],otter:[0,.32,0]}[t]||[0,.3,0];this.cap.position.set(...c),this.cap.scale.setScalar(t==="moss"?1.7:t==="octo"?1.5:1.05),this.head.add(this.cap),this.armC=Jl(r.armC),this.legC=Jl(r.legC),this.tailC=r.tail&&Jl(r.tail);let h=r.sh[1]+r.hip,u=(d,f=90,p=14)=>({x:d,v:0,t:d,k:f,z:p});this.q={lx:u(-r.sh[0]),ly:u(h-r.arm*.8),lz:u(.1),rx:u(r.sh[0]),ry:u(h-r.arm*.8),rz:u(.1),hy:u(0,60,11),hp:u(0,60,11),hr:u(0,60,10),lean:u(0,50,9),roll:u(0,50,9),sq:u(0,160,11),dy:u(0,120,14),ex:u(0,200,24),ey:u(0,200,24),lid:u(0,200,24),up:u(0,40,11)},this.x=0,this.z=0,this.y=0,this.yaw=0,this.walk=0,this.walkA=0,this.blinkAt=1,this.wide=0,this.a=gr(),this.b=gr(),this.c=gr(),this.m=new Ee}lidC(){return{R:0,juno:"#b9b8ab",bramble:"#c79f74",moss:"#6c8d4a",tuck:"#5a4f50",pip:"#978c9b",wren:"#6d4a30",fig:"#8a6596",octo:"#c06f5d",guinea:"#a87447",puffin:"#cfc7b4",otter:"#5f4331"}[this.species]||this.hue[0]}move(t,e,n){t.add(this.root),this.root.traverse(s=>{s.isMesh&&s.material.uniforms&&s.material.uniforms.uRoomInv&&(s.material=e.mat)}),this.light=e,this.hoses=n}hand(t,e,n,s){let r=this.S,a=t?1:-1,o=t?"r":"l";this.q[o+"x"].t=a*r.sh[0]+e*r.arm,this.q[o+"y"].t=r.hip+r.sh[1]+n*r.arm+this.q.dy.t*.5,this.q[o+"z"].t=s*r.arm+.05}kick(t,e=0){this.q.sq.v+=t,this.q.dy.v+=e}update(t,e){let n=this.S,s=this.q;for(let b=ci(1,Math.ceil(t/.009)),x=t/b,y=0;y<b;y++)for(let I in s){let A=s[I];A.v+=((A.t-A.x)*A.k-A.v*A.z)*x,A.x+=A.v*x}let r=Xt(e*1.7*n.tempo+this.seed*9)*.012,a=he(s.sq.x+r,-.35,.4),o=he(s.up.x);this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.yaw,0);let l=this.walkA,c=this.walk,h=Un(Xt(c))*.11*l*n.bounce,u=o*$e,d=n.hip+s.dy.x+h;this.body.position.set(0,kt(d,2.62-n.hip*.2,o),o*-.1),this.body.rotation.set(s.lean.x,0,s.roll.x+Xt(c)*.1*l+u),this.body.scale.set(1-a*.55,1+a+(h-.05*l)*.8,1-a*.55),this.body.updateMatrix(),this.m.copy(this.body.matrix);let f=n.neckLen||0;this.head.position.set(n.neck[0],n.neck[1]+f+(f?-Un(s.hp.x)*.3:0),n.neck[2]+(f?.06+s.hp.x*.45:0)),this.head.rotation.set(s.hp.x-s.lean.x*.6,s.hy.x,s.hr.x-s.roll.x*.5),this.head.scale.set(1+a*.2,1-a*.1,1+a*.2),e>this.blinkAt&&(this.blink=e,this.blinkAt=e+1.6+4*Rt(Math.floor(e*7)+this.seed*50));let p=this.blink?he(1-Un(e-this.blink-.07)/.07):0,_=he(ci(s.lid.x,p)),g=this.wide;for(let b of this.eyes){b.lid.rotation.x=kt(-1.05-g*.4,1.35,_);let x=he(s.ex.x,-1,1)*.45,y=he(s.ey.x,-1,1)*.4;b.p.position.set(Xt(x)*b.r*.72,Xt(y)*b.r*.72,sn(x)*sn(y)*b.r*(.58+g*.16)),b.p.scale.setScalar((1-g*.2)*(_>.9?.4:1)),b.g.scale.setScalar(1+g*.16)}let m=this.hoses,v=this.root.scale.x,T=v===1?m:{put:(b,x,y,I,A,D,O)=>m.put(b,x,y,I*v,A*v,D,O)},M=this.root.matrix.compose(this.root.position,this.root.quaternion,this.root.scale),E=(b,x,y,I,A)=>(b.set(x,y,I),A&&b.applyMatrix4(A),b.applyMatrix4(M));if([-1,1].forEach((b,x)=>{let y=x?"r":"l",I=s[y+"x"].x,A=s[y+"y"].x+h,D=s[y+"z"].x;o>.01&&(I=kt(I,b*.2,o),A=kt(A,2.05,o),D=kt(D,.25,o));let O=E(this.a,b*n.sh[0],n.sh[1],0,this.m).clone(),L=E(this.c,I,A,D).clone(),z=O.distanceTo(L),G=Math.sqrt(ci(0,n.arm*n.arm-z*z))*.75,J=O.clone().add(L).multiplyScalar(.5);J.y-=G*.8,J.x+=b*G*.55*sn(this.yaw),J.z-=G*.2,T.put(O,J,L,n.armR[0],n.armR[1],this.armC),this.hands[x].position.set(I,A,D)}),n.octo)for(let b=0;b<6;b++){let x=b/6*$e*2+.5,y=l*Xt(c*2+b*2);T.put(E(this.a,sn(x)*.14,.02,Xt(x)*.14,this.m).clone(),E(this.b,sn(x)*.42,.22+.05*Xt(e*1.3+b)+y*.1,Xt(x)*.38).clone(),E(this.c,sn(x)*.5+.05*Xt(e+b*2),.05+ci(0,y)*.1,Xt(x)*.42+.12).clone(),.085,.03,this.legC)}else[-1,1].forEach((b,x)=>{let y=c+(x?$e:0),I=b*(n.hipW+.02),A=ci(0,Xt(y))*.16*l*n.bounce,D=sn(y)*.15*l,O=this.feet[x],L=kt(A,2.72,o);O.position.set(I,L,D),O.rotation.x=ci(0,Xt(y))*.5*l+o*$e;let z=E(this.a,b*n.hipW,.02,0,this.m).clone(),G=E(this.c,I,L+.05,D).clone(),J=z.distanceTo(G),V=ci(0,n.hip-J)*.8,Q=z.clone().add(G).multiplyScalar(.5);Q.z+=V+.02,Q.x+=b*V*.4,T.put(z,Q,G,n.legR[0],n.legR[1],this.legC)});if(n.neckLen){let b=E(this.a,0,n.neck[1]-.08,.02,this.m).clone(),x=E(this.c,this.head.position.x,this.head.position.y+.06,this.head.position.z,this.m).clone(),y=b.clone().lerp(x,.5);y.z-=.2,T.put(b,y,x,this.species==="juno"?.1:.11,this.species==="juno"?.07:.1,this.species==="juno"?Jl("#d3d6cf"):this.armC)}if(this.tailC){let b=E(this.a,0,.05,-.2,this.m).clone(),x=E(this.c,.35+.1*Xt(e*1.1),.1+.1*Xt(e*1.7),-.5).clone(),y=E(this.b,.1,0,-.6).clone();T.put(b,y,x,n.tailR||.025,n.tailR?.05:.01,this.tailC)}}};function Yd(i,t){let e={},n=(s,r)=>{if(t&&!t.includes(s))return;let a=new Me;r(a),e[s]=a.mesh(i),e[s].visible=!1};return n("hammer",s=>s.cyl(.018,.022,.4,{at:[0,.12,0],c:"#a9794a",m:mt}).box(.2,.09,.09,{at:[0,.33,0],c:"#8e9aa0",m:Nt})),n("brush",s=>s.cyl(.014,.018,.34,{at:[0,.08,.06],rot:[.7,0,0],c:"#c79a5e",m:mt}).cone(.03,.1,{at:[0,.24,.2],rot:[.7,0,0],c:"#ffd489",m:jt,k:1.2})),n("needle",s=>s.cyl(.012,.012,.62,{at:[0,.12,.1],rot:[.5,0,.5],c:"#d8c08c",m:mt}).ball(.03,{at:[.15,-.12,-.03],c:"#c8543f"})),n("bow",s=>s.cyl(.012,.012,1.05,{at:[.1,0,.03],rot:[0,0,1.57],c:"#6b3f26",m:mt}).box(1,.008,.02,{at:[.1,-.05,.03],c:"#efe6d2",m:Re})),n("quill",s=>s.cyl(.008,.014,.4,{at:[.03,.16,0],rot:[.2,0,-.3],c:"#efe6d2"}).ball(.09,{at:[.09,.3,.04],rot:[.2,0,-.3],sc:[.4,1.6,.1],c:"#7b3b5a",m:k})),n("book",s=>{for(let r of[-1,1]){s.box(.27,.36,.03,{at:[r*.13,0,-.02],rot:[0,r*-.35,0],c:"#934f3c",m:k}),s.box(.25,.33,.035,{at:[r*.127,0,.015],rot:[0,r*-.35,0],c:"#f0e4c8",m:Re});for(let a=0;a<5;a++)s.box(.17,.012,.004,{at:[r*.13,.11-a*.05,.042],rot:[0,r*-.35,0],c:"#94826a",m:Re,r:0})}}),n("letter",s=>s.box(.3,.22,.012,{c:"#f3e9d0",m:Re}).flat([[-.15,.11],[.15,.11],[0,-.02]],.004,{at:[0,0,.008],c:"#dccba4",m:Re}).ball(.028,{at:[0,0,.014],sc:[1,1,.4],c:"#b4483a"})),n("cup",s=>s.cyl(.075,.055,.12,{at:[0,.05,.02],c:"#e6ead9",q:14}).ring(.035,.011,{at:[.095,.05,.02],c:"#e6ead9",q:12}).cyl(.066,.066,.01,{at:[0,.1,.02],c:"#6b3d20"})),n("lens",s=>s.ring(.12,.018,{at:[0,.24,.03],c:"#c9a15a",m:Nt}).cyl(.017,.02,.2,{at:[0,.04,.03],c:"#5a3a25",m:mt})),n("case",s=>s.box(.38,.27,.13,{at:[0,-.17,0],c:"#8a5a3a",m:k,r:.03}).box(.39,.03,.135,{at:[0,-.17,0],c:"#5f3d27"}).ring(.055,.014,{at:[0,-.03,0],c:"#5f3d27",q:12}).box(.03,.28,.137,{at:[-.1,-.17,0],c:"#c9a15a",m:Nt}).box(.03,.28,.137,{at:[.1,-.17,0],c:"#c9a15a",m:Nt})),n("pad",s=>s.box(.42,.25,.05,{c:"#b8413a",r:.03}).box(.425,.06,.052,{at:[0,.04,0],c:"#ecdfc2"}).box(.425,.04,.052,{at:[0,-.05,0],c:"#ecdfc2"}).box(.3,.18,.012,{at:[0,.015,-.028],c:"#9fd6da",m:jt,k:1.6,r:0}).ball(.022,{at:[-.17,-.05,-.03],c:"#e0b04e"}).ball(.022,{at:[.17,-.05,-.03],c:"#c8543f"})),n("driver",s=>s.cyl(.03,.026,.13,{at:[0,0,.02],rot:[1.2,0,0],c:"#c8543f"}).cyl(.01,.01,.22,{at:[0,.06,.17],rot:[1.2,0,0],c:"#c9cfcc",m:Nt})),n("parcel",s=>s.box(.42,.32,.34,{c:"#b98d5a",m:Re,r:.03}).box(.43,.035,.35,{c:"#a8453a"}).box(.035,.33,.35,{c:"#a8453a"}).ring(.06,.018,{at:[-.06,.19,0],rot:[.3,.4,.5],c:"#a8453a",q:10}).ring(.06,.018,{at:[.06,.19,0],rot:[.3,-.4,-.5],c:"#a8453a",q:10})),e}var V_=i=>{let t=[[0,.1,-.2],[.42,.45,-.1],[.92,-.45,0],[1.42,.25,.05],[2.15,.1,-1.6]],e=[.45,.55,.5,1.15],n=0;for(;n<3&&i>t[n+1][0];)n++;let s=t[n],r=t[n+1],a=he((i-s[0])/(r[0]-s[0]));return{x:kt(s[1],r[1],a),y:kt(s[2],r[2],a)+e[n]*4*a*(1-a),r:i*9}},je=(i,t)=>Xt(i*t*$e*2),wa={rest(i,t){i.hand(0,-.18,-.82,.16),i.hand(1,.18,-.82,.16),i.q.hp.t=0,i.q.hr.t=.04*je(t,.13),i.q.lean.t=0,i.q.dy.t=0,i.q.sq.t=0},hammer(i,t){let e=t*1.9%1,n=e<.55?Zt(e/.55):1-Zt((e-.55)/.16);return i.hand(1,.1,kt(-.5,.62,n),kt(.85,.35,n)),i.hand(0,.25,-.52,.78),i.q.lean.t=kt(.34,-.06,n),i.q.hp.t=.3,i.q.ey.t=-.6,i.q.sq.t=kt(-.1,.08,n),{hit:e>.7&&e<.76,tool:["hammer",1]}},paint(i,t){return i.hand(1,-.22+.12*sn(t*5),-.05+.13*Xt(t*6.3),.85),i.hand(0,.28,-.3,.72),i.q.hp.t=.16,i.q.hr.t=.16*Xt(t*.7),i.q.lean.t=.12,i.q.ey.t=-.4,{tool:["brush",1]}},knit(i,t){let e=je(t,2.1);return i.hand(1,-.3+.06*e,-.34+.1*e,.74),i.hand(0,.3+.06*e,-.34-.1*e,.74),i.q.hp.t=.24+.03*e,i.q.hr.t=.1*Xt(t*.8),i.q.lean.t=.06,i.q.sq.t=.02*e,i.q.ey.t=-.6,{tool:["needle",2]}},bow(i,t){let e=Xt(t*2.6+.7*Xt(t*.9));return i.hand(1,-.25+.42*e,-.52,.72),i.hand(0,.12,.42+.16*Xt(t*1.3),.5),i.q.hr.t=.2*e,i.q.hp.t=-.05+.07*Un(e),i.q.roll.t=-.09*e,i.q.lid.t=.6,i.q.sq.t=.05*sn(t*5.2),{tool:["bow",1],eyes:1}},quill(i,t){let e=t*.7%1;return i.hand(1,-.35+.5*e,-.3+.05*je(t,4),.72),i.hand(0,.1,-.4,.7),i.q.hp.t=.38,i.q.hy.t=-.15+.3*e,i.q.lean.t=.16,i.q.ey.t=-.6,{tool:["quill",1]}},pin(i,t){let e=t*.55%1,n=Zt(he(e*3));return i.hand(1,kt(.05,.1,n),kt(-.3,.55,n),kt(.4,.72,n)),i.hand(0,-.2,-.5,.3),i.q.hp.t=-.1,i.q.hr.t=e>.5?.2:0,i.q.lean.t=-.03,{tool:["letter",1]}},crank(i,t){let e=t*6.5;return i.hand(1,.28+0*sn(e),-.18+.36*Xt(e),.55+.3*sn(e)),i.hand(0,.1,-.4,.5),i.q.lean.t=.16+.1*Xt(e),i.q.hp.t=0,i.q.sq.t=.07*Xt(e),i.q.ey.t=.3,{}},look(i,t,e){let n=.06*Xt(t*1.4);return i.hand(0,.2,.72+n,.52),i.hand(1,-.2,.72+n,.52),i.q.hp.t=-.38,i.q.hr.t=.22*Xt(t*.9),i.q.ey.t=.8,i.q.lean.t=-.06,i.q.sq.t=.05,{tool:["picture",3]}},read(i,t){return i.hand(0,.22,-.32,.66),i.hand(1,-.22,-.32,.66),i.q.hp.t=.36,i.q.hy.t=.13*Xt(t*2.2),i.q.ex.t=Xt(t*2.2),i.q.ey.t=-.5,i.q.lean.t=-.02,{tool:["book",3]}},search(i,t){let e=je(t,2.3);return i.hand(0,.2,-.75+.3*e,.55+.2*e),i.hand(1,-.2,-.75-.3*e,.55-.2*e),i.q.lean.t=.62,i.q.roll.t=.1*je(t,1.15),i.q.hp.t=.25,i.q.ey.t=-.8,i.q.sq.t=.05*e,{}},think(i,t){let e=Xt(t*.37+i.seed*9);return i.hand(1,-.35,-.02+.03*je(t,.9),.42),i.hand(0,-.02,-.55,.22),i.q.hr.t=.2*e,i.q.hy.t=.35*Xt(t*.23+i.seed*5),i.q.hp.t=-.14,i.q.ex.t=e,i.q.ey.t=.7,i.q.lean.t=-.04,i.q.roll.t=.04*e,i.q.sq.t=0,{}},throw(i,t,e){let n=e<.55?Zt(e/.55):1-Zt((e-.55)/.14)*2;return i.hand(1,.35,.1+.35*Un(n),kt(.9,-.45,he(n*.5+.5))),i.hand(0,0,-.1,.7),i.q.lean.t=-.22*n,i.q.hp.t=-.1,{tool:e<.62?["letter",1]:null}},sip(i,t){let e=(t*.17+i.seed)%1,n=e>.72?Xt((e-.72)/.28*$e):0;return i.hand(1,kt(.02,-.34,n),kt(-.45,.02,n),.5),i.hand(0,-.08,-.72,.2),i.q.hp.t=-.2*n,i.q.hy.t=.5*Xt(t*.5),i.q.lean.t=0,i.q.ey.t=.2,i.q.lid.t=ci(i.q.lid.t,.22+n*.5),{tool:["cup",1]}},nap(i,t){let e=Xt(t*1.1);return i.S.upside?(i.q.up.t=1,i.q.lid.t=1,i.q.sq.t=.05*e,i.q.hr.t=.1*Xt(t*.5),{nap:1}):(i.q.dy.t=-i.S.hip*1.64,i.hand(0,.12,-.72,.4),i.hand(1,-.12,-.72,.4),i.q.dy.t=-i.S.hip*.82,i.q.lean.t=.1,i.q.roll.t=.1,i.q.hp.t=.5+.07*e,i.q.hr.t=.28,i.q.lid.t=1,i.q.sq.t=-.05+.06*e,{nap:1})},hold(i,t){return i.hand(0,-.12,-.28,.42),i.hand(1,.12,-.28,.42),i.q.hp.t=-.1,i.q.sq.t=-.14,i.q.lean.t=-.05,i.q.roll.t=0,i.q.lid.t=0,{wide:1}},tug(i,t){let e=ci(0,je(t,.55));return i.hand(0,.14,-.35-.1*e,.8-.2*e),i.hand(1,-.14,-.35-.1*e,.8-.2*e),i.q.lean.t=-.42*e+.1,i.q.sq.t=-.12*e,i.q.hr.t=.2*je(t,1.1)*e,i.q.hp.t=.1,i.q.lid.t=.5*e,{}},cheer(i,t,e){let n=Un(Xt(e*7));return i.hand(0,-.28,.78+.1*n,.12),i.hand(1,.28,.78+.1*n,.12),i.q.dy.t=.34*n,i.q.hp.t=-.25,i.q.sq.t=.14*n-.05,i.q.lean.t=0,{happy:1}},bring(i,t){return i.hand(0,.02,-.18,.8),i.hand(1,-.02,-.18,.8),i.q.lean.t=-.16,i.q.hp.t=.02,i.q.sq.t=.03*je(t,2),{gift:.3}},wave(i,t,e){let n=je(t,2.3);return i.hand(1,.26+.26*n,.82,.12),i.hand(0,-.16,-.5,.2),i.q.hp.t=-.12,i.q.hr.t=.16*n,i.q.dy.t=.09*Un(je(t,1.15)),i.q.sq.t=.05*n,i.q.lean.t=-.05,{happy:1}},score(i,t){let e=Un(Xt(t*3));return i.hand(0,.05,-.12,.78),i.hand(1,-.05,-.12,.78),i.q.lean.t=-.14,i.q.hp.t=-.1,i.q.dy.t=.07*e,i.q.sq.t=.07*e-.03,i.q.hr.t=.12*Xt(t*1.7),{happy:1}},aloft(i,t){let e=Un(Xt(t*3.4));return i.hand(0,.1,.84,.34),i.hand(1,-.1,.84,.34),i.q.hp.t=-.34,i.q.ey.t=.8,i.q.dy.t=.12*e,i.q.sq.t=.1*e-.04,i.q.hr.t=.12*Xt(t*1.7),i.q.lean.t=-.06,{gift:.5,happy:1}},stretch(i,t,e){let n=Zt(he(e/.9))*(1-Zt(he((e-1.5)/.5)));return i.hand(0,-.4*n,kt(-.7,.8,n),.1),i.hand(1,.4*n,kt(-.7,.8,n),.1),i.q.lid.t=1-Zt(he((e-1.2)/.6)),i.q.hp.t=-.45*n,i.q.sq.t=.2*n,i.q.lean.t=-.12*n,{}},play(i,t){let e=Xt(t*1.3+i.seed*20),n=ci(0,Xt(t*.43+i.seed*50)-.75)*4;return i.hand(0,.16+.1*e,-.3+.1*e+.3*n,.7),i.hand(1,-.16+.1*e,-.3-.1*e+.3*n,.7),i.q.roll.t=-.2*e,i.q.hr.t=-.16*e,i.q.hp.t=.24-.3*n,i.q.ey.t=-.6,i.q.lean.t=.08,i.q.dy.t=-.05+.12*n,i.q.sq.t=.05*je(t,1.4)+.1*n,{tool:["pad",3],pad:e}},fix(i,t){let e=Xt(t*8);return i.hand(1,-.12,-.24+.03*e,.82),i.hand(0,.26,-.36,.78),i.q.hp.t=.3,i.q.hr.t=.2*Xt(t*1.1),i.q.lean.t=.2,i.q.ey.t=-.5,i.q.lid.t=.25,{tool:["driver",1],hit:Un(e)>.97}},pull(i,t){let e=t*.75%1,n=e<.4?Zt(e/.4):1-Zt((e-.4)/.5);return i.hand(1,.05,kt(.95,.3,n),.4),i.hand(0,-.1,kt(.7,.05,n),.4),i.q.dy.t=-.16*n,i.q.sq.t=-.14*n,i.q.hp.t=-.35,i.q.ey.t=.8,{pulled:n}},bounce(i,t,e){return i.hand(0,-.25,.1+.3*je(t,1),.1),i.hand(1,.25,.1-.3*je(t,1),.1),i.q.hp.t=.12,i.q.ey.t=-.5,{}},fumble(i,t,e){let n=V_(e);if(e<2.15)return i.hand(0,he(n.x-.22,-.6,.5),n.y,.72),i.hand(1,he(n.x+.22,-.5,.6),n.y,.72),i.q.hy.t=-n.x*.6,i.q.roll.t=-n.x*.35,i.q.lean.t=.15+.25*he((e-1.6)*3),i.q.ey.t=n.y>0?.8:-.6,{cup:n,wide:1};let s=e-2.15;return i.hand(0,.06,-.5,.5),i.hand(1,-.06,-.5,.5),i.q.hp.t=s<1?.4:-.02,i.q.ey.t=s<1?-.9:0,i.q.lean.t=s<1?.2:0,i.q.sq.t=-.1,i.q.lid.t=s>1.1?.42:0,i.q.hr.t=s>1.1?.14:0,{wide:s<1?1:.1,crash:1}},carry(i,t){return i.hand(0,.1,-.32,.62),i.hand(1,-.1,-.32,.62),i.q.lean.t=-.12,i.q.hp.t=0,{tool:["parcel",3]}},reach(i,t){return i.hand(0,.08,.1,.85),i.hand(1,-.08,.1,.85),i.q.hp.t=-.1,i.q.lean.t=.12,{}},oops(i,t,e){return i.hand(0,.34,.16,.3),i.hand(1,-.34,.16,.3),i.q.hr.t=.16*je(t,2)*(e<1.4),i.q.hp.t=.2,i.q.sq.t=-.1,i.q.lid.t=0,{wide:.8}},talk(i,t){let e=je(t,.8);return i.hand(1,.24,-.1+.26*e,.5),i.hand(0,-.1,-.5+.14*je(t,1.1),.4),i.q.hp.t=-.05+.07*je(t,1.9),i.q.hr.t=.1*je(t,.6),i.q.sq.t=.04*je(t,2.3),{}}};var W_="varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",q_="varying vec2 u; uniform sampler2D m; uniform float k; uniform vec3 tint; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(pow(c.rgb,vec3(2.2))*k*tint,c.a); }",on=(i,t,e,n=1)=>new Ae(new wn(t,e),new Fe({transparent:!0,side:mn,uniforms:{m:{value:i},k:{value:n},tint:{value:new te(1,1,1)}},vertexShader:W_,fragmentShader:q_}));function hi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Di(n);return s.anisotropy=8,s}var Bi=(i,t,e,n="#e9d9b4",s=18,r=6)=>{i.fillStyle=n,i.beginPath(),i.roundRect(r,r,t-r*2,e-r*2,s),i.fill(),i.fillStyle="rgba(120,80,40,.12)";for(let a=0;a<46;a++)i.fillRect(r+Rt(a)*(t-r*2)*.8,r+Rt(a+60)*(e-r*2),t*.18*Rt(a+9),2)};function Wh(i,t,e){let s=Ln(i,62),r=t?24:0,a=t?Ln(t,62):0,o=Math.max(420,Math.ceil(s+a+r+70)),l=e?172:112,c=hi(o,l,u=>{Bi(u,o,l,"#efdcae",16,5);let d=(o-s-a-r)/2;gn(u,i,d,81,62,{color:"#a8332a",seed:3,weight:1.6}),t&&gn(u,t,d+s+r,81,62,{color:"#2e1c11",seed:8,weight:1.42}),e&&gn(u,e,o/2,146,44,{align:"center",color:"#2e1c11",seed:5,weight:1.36})}),h=on(c,o/112*.4,l/112*.4,.5);return h.userData.w=o/112*.4,h}function $d(i){let t=hi(256,256,e=>{Bi(e,256,256,"#f4e8cb",26,8),gn(e,i,128,128+(i.length>3?40:52),i.length>3?84:i.length>2?100:120,{align:"center",color:"#a8332a",seed:i.length+4,weight:1.5})});return on(t,.92,.92)}function Jd(i){let t=hi(256,84,e=>{Bi(e,256,84,"#f4e8cb",14,5);let n=Math.min(44,9020/Ln(i,44));gn(e,i,128,57,n,{align:"center",color:"#3a2416",seed:i.length,weight:1.4})});return on(t,.68,.223)}function Kd(i,t){let e=hi(256,288,n=>{Bi(n,256,288,"#f4e8cb",26,8);let s=i.length>2?104:136;gn(n,i,128,172,s,{align:"center",color:"#a8332a",seed:i.length+4,weight:1.6}),t&&gn(n,t,128,254,Math.min(42,8400/Ln(t,42)),{align:"center",color:"#3a2416",weight:1.4})});return on(e,.8,.9)}var xr=new Map,jd=new ra,Ta=window.STUDIO_BASE?new URL(window.STUDIO_BASE,location.href).href:new URL("..",import.meta.url).href;function X_(i){let t=xr.get(i);if(!t&&(t={t:null,as:1.6,wait:[]},xr.set(i,t),jd.load(Ta+"shots/"+i,e=>{e.anisotropy=4,t.t=e,t.as=e.image.width/e.image.height,t.wait.forEach(n=>n(t)),t.wait=null},void 0,()=>xr.delete(i)),xr.size>60)){let e=xr.keys().next().value;xr.delete(e)}return t}var Zd=new Map;function ns(i){let t=Zd.get(i);return t||(t={t:null,as:16/9,done:null},t.done=jd.loadAsync(Ta+"best/"+i+".jpg").then(e=>(e.anisotropy=8,t.t=e,t.as=e.image.width/e.image.height,t)).catch(()=>t),Zd.set(i,t)),t}var Qd=()=>hi(360,260,(i,t,e)=>{i.fillStyle="#e8ecdf";for(let[n,s,r]of[[90,90,62],[165,66,60],[245,78,64],[300,128,52],[268,178,58],[185,190,62],[100,178,60],[56,134,48],[180,130,96]])i.beginPath(),i.arc(n,s,r,0,7),i.fill()}),Cs=(i,t)=>{let e=X_(i);e.t?t(e):e.wait&&e.wait.push(t)};var Y_=2.1,Zh=2.9,ln=1.5,{sin:Ge,cos:is,abs:qh,PI:xn,max:tp,min:vr}=Math,tc=i=>new te(i),$h=[{id:"cinema",f:0,s:1,wall:"#5a3440",trim:"#8a5a4a",lamp:"#ffb878"},{id:"tester",f:0,s:-1,wall:"#5e6f62",trim:"#c9bc98",lamp:"#ffc98a"},{id:"studio",f:1,s:1,wall:"#3e6480",trim:"#a9b9b4",lamp:"#ffcf96"},{id:"interface",f:1,s:-1,wall:"#a98d72",trim:"#d8c7a2",lamp:"#ffc890"},{id:"gameplay",f:2,s:1,wall:"#a8674c",trim:"#d2a479",lamp:"#ffca85"},{id:"city",f:2,s:-1,wall:"#3c5a48",trim:"#7d9a72",lamp:"#ffcb80"},{id:"giant",f:3,s:1,wall:"#9a6a68",trim:"#cfa18c",lamp:"#ffc592"},{id:"sound",f:3,s:-1,wall:"#2d6468",trim:"#86a89a",lamp:"#ffc083"},{id:"director",f:4,s:-1,wall:"#5d4a63",trim:"#a08470",lamp:"#ffd09a",w:2.15,h:3.05}],_r=(i,t,e,n,s,r,a="#8a6038")=>{i.box(n,.07,s,{at:[t,r-.035,e],c:a,m:mt,r:.025});for(let[o,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.cyl(.04,.03,r-.06,{at:[t+o*(n/2-.08),(r-.06)/2,e+l*(s/2-.08)],c:a,m:mt,q:8})},Is=(i,t,e,n,s=1,r=0,a=Jn)=>{let o=.2*s*(1+.3*Rt(r)),l=.2*s*(1+.8*Rt(r+3)),c=.18*s,h=["#c4b79a","#8c9a94","#b98a6c","#7f8f9c","#a99c7e","#9a7a6a"][r%6];if(i.box(o,l,c,{at:[t,e+l/2,n],c:h,r:.012*s}),i.flat([[-o*.6,0],[o*.6,0],[0,o*.62]],c*1.15,{at:[t,e+l,n-c*.575],c:["#5a4a4f","#43565e","#6d4b40"][r%3],m:ke}),a)for(let u of[-1,1])i.box(o*.2,l*.26,.012,{at:[t+u*o*.22,e+l*.55,n+c/2+.003],c:"#ffc873",m:a,k:1.7,r:0});return l},Ea=(i,t,e,n,s=.3)=>i.box(n,.05,s,{at:[t,e,-ln+s/2],c:"#7a5433",m:mt,r:.015}).box(.04,.14,s*.7,{at:[t-n*.4,e-.09,-ln+s*.35],c:"#6a4628",m:mt}).box(.04,.14,s*.7,{at:[t+n*.4,e-.09,-ln+s*.35],c:"#6a4628",m:mt}),yr=(i,t,e,n,s)=>s.forEach((r,a)=>i.cyl(n*(1-a*.2),n*(1-a*.2),.025,{at:[t,.012+a*.006,e],sc:[1,1,.62],c:r,m:k,q:26})),Xh=(i,t,e,n,s,r="#b8c0bd",a=6)=>{let o=[];for(let l=0;l<=a*10;l++){let c=l/10*2*xn;o.push([t+is(c)*n,l/(a*10)*s,e+Ge(c)*n])}i.wire(o,n*.16,{c:r,m:Nt,seg:a*12,q:5})},ec=(i,t,e,n,s,r)=>{i.ball(s,{at:[t,e,n],c:r,m:de,k:12});for(let a=0;a<3;a++)i.ring(s*.98,s*.07,{at:[t,e,n],rot:[a,a*1.3,.4],c:r,m:k,q:16})},Yh,br=()=>{if(Yh)return Yh;let i=document.createElement("canvas");i.width=160,i.height=100;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,100);e.addColorStop(0,"#0d2433"),e.addColorStop(1,"#2a5566"),t.fillStyle=e,t.fillRect(0,0,160,100),t.fillStyle="#eceacf",t.beginPath(),t.arc(118,28,14,0,7),t.fill(),t.fillStyle="#0a1a25";for(let n=0;n<12;n++)t.fillRect(n*14,62-n*5%17,13,50);t.fillStyle="#ffc266";for(let n=0;n<12;n+=2)t.fillRect(n*14+4,74,4,6);return Yh=new Di(i)},Z_={gameplay(i,t,e,n){t.th=.44,_r(i,e(1.3),.3,1.3,1.15,.42),i.box(1.3,.12,1.15,{at:[e(1.3),.47,.3],c:"#94683d",m:mt}),i.box(1.16,.1,1.01,{at:[e(1.3),.5,.3],c:"#d9bd86",m:k}),t.pop=[];for(let s=0;s<9;s++){let r=new Me;Is(r,0,0,0,1.05,s);let a=r.mesh(t.light);a.position.set(e(1.3)+(s%3-1)*.36,.55,.3+(Math.floor(s/3)-1)*.32),t.group.add(a),t.pop.push(a)}Xh(i,e(-.55),-1.1,.17,.75,"#c06a4a"),Xh(i,e(-.15),-1.2,.12,.5,"#5f9aa0",5),Xh(i,e(-.9),-1.25,.1,.95,"#d3b25d",8),Ea(i,e(.9),1.75,1.7);for(let s=0;s<4;s++)i.ball(.1+.03*(s%2),{at:[e(.3+s*.38),1.88,-1.32],c:["#c06a4a","#5f9aa0","#d3b25d","#7c5a86"][s],m:k});i.cone(.12,.24,{at:[e(1.62),1.9,-1.32],c:"#8a9f62",m:k});for(let s=0;s<6;s++){let r=e(1.75-s*.36),a=2.42+.14*Ge(s*1.4);i.ball(.085,{at:[r,a,-1.49],sc:[.8,1.25,.12],rot:[0,0,n*.9],c:"#efd3a8",m:En});for(let o=0;o<4;o++)i.ball(.022,{at:[r+n*(.09+.008*o),a+(o-1.5)*.045+.02,-1.49],sc:[1,1,.2],c:"#efd3a8"})}for(let s=0;s<4;s++)i.cyl(.24-.012*s,.27,.09,{at:[e(.45-s*.58),.045,1.02],c:["#8f9a93","#a3a594","#7f8d8b","#9c9c8d"][s],m:ke,q:9});t.dyn.push((s,r,a)=>{a&&a.hit&&(t.popT=s,t.popI=Math.floor(Rt(s)*9)),t.pop.forEach((o,l)=>{let c=s-(t.popT??-9)-qh(l-(t.popI||0))*.05,h=c>0&&c<1.4?Math.exp(-c*4)*is(c*26)*.5:0;o.scale.set(1+h*.5,1-h,1+h*.5)})})},city(i,t,e,n){t.th=.62,_r(i,e(1.35),.3,1.1,.9,.6,"#6d5a3a"),t.tiny=[];for(let r=0;r<3;r++)Is(i,e(1+r*.36),.6,.08+.1*(r%2),1.35,r+2);{let r=new Me;Is(r,0,0,0,1.7,4),t.model=r.mesh(t.light),t.model.position.set(e(1),.6,.5),t.group.add(t.model)}i.cyl(.06,.05,.1,{at:[e(1.75),.65,.6],c:"#7a8f94"}),i.cyl(.052,.052,.012,{at:[e(1.75),.7,.6],c:"#ffd489",m:Jn,k:1.2}),Ea(i,e(.95),1.55,1.9),Ea(i,e(.75),2.15,1.5);for(let r=0;r<7;r++)Is(i,e(.15+r*.28),1.58,-1.32,1.1,r);for(let r=0;r<5;r++)Is(i,e(.2+r*.29),2.18,-1.32,1,r+9);let s=[[1.75,2,.7,.15,"#ffc46b"],[.45,2.32,.85,.12,"#ffdc9a"],[-.35,2.12,-.5,.17,"#ffb25e"],[-1.05,2.35,.5,.11,"#ffe0a0"],[1.1,2.42,-.4,.1,"#ffd083"],[-1.6,1.85,-.95,.14,"#ffc06a"]];t.lampM=[];for(let[r,a,o,l,c]of s){let h=new Me;h.cyl(.006,.006,Zh-a,{at:[e(r),(Zh+a)/2,o],c:"#2b2a24",q:4}),h.ball(l,{at:[e(r),a,o],sc:[1,1.1,1],c,m:Jn,k:1.5});for(let d of[-1,0,1])h.ring(l*Math.sqrt(1-d*d*.3),.008,{at:[e(r),a+d*l*.6,o],rot:[xn/2,0,0],c:"#8a6a3a",q:14});h.cyl(l*.4,l*.4,.03,{at:[e(r),a+l*1.08,o],c:"#40382c"});let u=h.mesh(t.light);u.material=u.material.clone(),u.material.uniforms={...t.light.u,uGlow:{value:1}},t.group.add(u),t.lampM.push(u)}i.cyl(.012,.012,1.5,{at:[e(-.75),2.2,.35],c:"#cbb58a",m:k,q:5}),i.ball(.06,{at:[e(-.75),1.45,.35],c:"#c8543f",m:k}),t.dyn.push((r,a,o)=>t.lampM.forEach((l,c)=>{let h=o&&o.pulling?.5+.5*Math.sign(Ge(r*4.7-c*1.05)):1;l.material.uniforms.uGlow.value+=(t.light.u.uGlow.value*(.12+.95*h)-l.material.uniforms.uGlow.value)*vr(1,a*14)}));for(let r=0;r<26;r++){let a=e(-1.95+.1*Rt(r)),o=2.8-r*.1,l=-1.35+.3*Rt(r+4);i.ball(.1,{at:[a+n*.06*Ge(r*2),o,l],rot:[Rt(r)*3,Rt(r+1)*3,.6],sc:[1.3,.2,.7],c:["#5f8042","#7b9a55","#48692f"][r%3],m:k,q:8})}for(let r=0;r<9;r++){let a=-1.1+r*.27;i.wire([[e(-1.35),.28,-.95],[e(-1.35)+Ge(a)*.28,.75,-.9+.1*(r%3)],[e(-1.35)+Ge(a)*.62,.72-qh(a)*.2,-.8+.16*(r%3)]],.022,{c:["#5f8042","#7b9a55"][r%2],m:k})}i.cyl(.2,.15,.3,{at:[e(-1.35),.15,-.95],c:"#a86a4a"}),yr(i,e(-.1),.5,.8,["#4d6c36","#6d8f4c","#4d6c36"])},giant(i,t,e,n){t.th=0,i.box(.95,.3,.85,{at:[e(.75),.25,-.35],c:"#4f6d74",m:k,r:.1}),i.box(1,1.05,.25,{at:[e(.75),.72,-.8],rot:[-.12,0,0],c:"#56767d",m:k,r:.12});for(let r of[-1,1])i.box(.2,.4,.85,{at:[e(.75)+r*.5,.42,-.35],c:"#56767d",m:k,r:.09});let s=[["#b8413a",1.75,.22,.85,.24],["#ecdfc2",1.42,.17,1.05,.18],["#b8413a",1.05,.14,1.15,.15],["#ecdfc2",1.85,.15,.35,.16],["#d2a33c",1.6,.52,.8,.15]];for(let[r,a,o,l,c]of s)ec(i,e(a),o,l,c,r);i.cyl(.36,.28,.3,{at:[e(-1.6),.15,1],c:"#a27a4c",m:mt});for(let r=0;r<6;r++)ec(i,e(-1.6)+is(r*1.05)*.19,.34+.06*(r%2),1+Ge(r*1.05)*.19,.14,["#b8413a","#ecdfc2","#d2a33c","#4a6a78","#b8413a","#ecdfc2"][r]);Ea(i,e(-.12),1.85,1);for(let r=0;r<4;r++)ec(i,e(-.47+r*.235),1.99,-1.33,.11,["#b8413a","#ecdfc2","#d2a33c","#4a6a78"][r]);i.ball(.32,{at:[e(1.1),2.05,-1.48],sc:[1,1.2,.12],c:"#d8b48c",m:k}),i.ball(.12,{at:[e(1.1),2,-1.42],c:"#cf9a78",m:k});for(let r of[-1,1])i.ball(.035,{at:[e(1.1)+r*.13,2.13,-1.43],c:"#2a211c"});i.ball(.34,{at:[e(1.1),2.33,-1.48],sc:[1,.5,.14],c:"#5a3a28",m:k}),i.ring(.44,.035,{at:[e(1.1),2.1,-1.47],sc:[1,1.15,1],c:"#b88a4c",m:mt});{let r=e(-.95),a=new Me;a.ring(.36,.035,{c:"#8a6038",m:mt,q:26}).ball(.05,{c:"#b98f4b",m:Nt});for(let o=0;o<8;o++)a.cyl(.012,.012,.7,{rot:[0,0,o*xn/8],c:"#a77c48",m:mt,q:5});t.wheel=a.mesh(t.light),t.wheel.position.set(r,.62,-.25),t.group.add(t.wheel),i.box(.9,.06,.2,{at:[r+n*-.1,.2,-.25],rot:[0,0,n*.1],c:"#6d4a2e",m:mt});for(let o of[-1,1])i.cyl(.025,.02,.62,{at:[r,.32,-.25+o*.1],c:"#6d4a2e",m:mt}).cyl(.02,.02,.24,{at:[r+o*.35,.1,-.25],c:"#6d4a2e",m:mt});ec(i,r-n*-.42,.42,-.25,.09,"#ecdfc2"),t.dyn.push((o,l,c)=>{t.wv=kt(t.wv||0,c&&c.cranking?9:0,vr(1,l*4)),t.wheel.rotation.z-=n*t.wv*l})}yr(i,e(.3),.55,.95,["#7b3b5a","#cfa18c","#7b3b5a"])},sound(i,t,e,n){t.th=0;for(let[o,l]of[[1.35,6],[1.98,6]]){Ea(i,e(.65),o,2.3);for(let c=0;c<l;c++){let h=e(-.3+c*.38);i.cyl(.1,.1,.24,{at:[h,o+.145,-1.32],c:["#6fb3a6","#e0b36a","#8fa9c9","#c98f8a","#a8c27a","#b59acb"][(c+(o>1.5?2:0))%6],m:Jn,k:.75}),i.cyl(.085,.085,.05,{at:[h,o+.29,-1.32],c:"#b18a52",m:mt}),i.box(.1,.06,.01,{at:[h,o+.12,-1.215],c:"#f0e4c8",m:Re})}}let s=e(-.75);_r(i,s,-.95,.6,.55,.62),i.box(.42,.14,.4,{at:[s,.7,-.95],c:"#6b3f26",m:mt});{let o=new Me;o.spin([[.03,0],[.05,.15],[.09,.3],[.2,.45],[.4,.58]],{rot:[.95,0,0],c:"#cf9f4e",m:Nt,q:26}),t.horn=o.mesh(t.light),t.horn.position.set(s,.82,-1.1),t.group.add(t.horn),t.dyn.push((l,c,h)=>{let u=h&&h.cranking?1:0;t.horn.scale.setScalar(1+u*.13*Ge(l*13)),t.horn.rotation.z=u*.08*Ge(l*6.5)})}i.cyl(.15,.15,.015,{at:[s,.78,-.9],c:"#1b1b1d"});let r=new Me,a=[];r.ball(.4,{at:[0,.48,0],sc:[1,.95,.45],c:"#a5592f",m:mt}).ball(.3,{at:[0,.95,0],sc:[1,.85,.5],c:"#a5592f",m:mt}).cyl(.05,.06,1.05,{at:[0,1.6,.06],c:"#4a2a1c",m:mt}).ball(.09,{at:[0,2.15,.02],c:"#6b3a22",m:mt}).box(.12,.3,.03,{at:[0,.42,.2],c:"#2b1b14"}).box(.22,.04,.05,{at:[0,.66,.2],c:"#d9b27a",m:mt}).cyl(.02,.02,.16,{at:[0,.05,0],c:"#999",m:Nt});for(let o of[-1,1])r.box(.02,.2,.02,{at:[o*.2,.62,.17],rot:[0,0,o*.2],c:"#2b1b14"});for(let o=0;o<4;o++)r.cyl(.005,.005,1.62,{at:[(o-1.5)*.025,1.22,.15],rot:[-.05,0,0],c:"#f0e6cf",q:4});for(let o of[-1,1])r.ball(.035,{at:[o*.1,2.12,.02],c:"#d9b27a"});t.bass=r.mesh(t.light),t.bass.position.set(e(.85),0,.28),t.group.add(t.bass),t.dyn.push((o,l,c)=>{let h=c&&c.playing?1:0;t.bass.rotation.set(-.1,-n*.55,n*.12+h*.05*Ge(o*2.6),"YXZ"),t.bass.scale.set(1,1+h*.02*Ge(o*15),1)}),yr(i,e(.3),.4,.95,["#1f4a4e","#c07a4a","#1f4a4e","#d9b27a"]),i.cyl(.2,.22,.3,{at:[e(.28),.15,.1],c:"#7a4a2c",m:mt})},studio(i,t,e,n){t.th=.5,_r(i,e(1.3),.25,1.3,1,.48);{let s=new Me;s.box(.5,1.05,.3,{at:[0,.53,0],c:"#6a5a50",m:Ce,r:.01});for(let r=0;r<4;r++)for(let a of[-1,1])s.box(.2,.19,.04,{at:[a*.12,.16+r*.25,.145],c:["#ffbf73","#f7a35e","#ffd08a","#8fc0a8"][(r*2+(a>0))%4],m:Jn,k:.9,r:0}),s.ball(.03,{at:[a*.12+.03,.1+r*.25,.17],c:"#33251f"});s.box(.26,.24,.28,{at:[.12,1.16,0],c:"#6a5a50",m:Ce}),s.flat([[-.17,0],[.17,0],[0,.24]],.34,{at:[.12,1.27,-.17],c:"#43565e",m:ke}),t.model=s.mesh(t.light),t.model.position.set(e(1.35),.48,.15),t.model.rotation.y=n*.5,t.group.add(t.model)}i.box(1.5,.95,.02,{at:[e(.85),1.85,-1.485],c:"#27506e",m:Re});for(let s=0;s<7;s++)i.box(s%2?.02:.5,s%2?.55:.02,.01,{at:[e(.85)+(s%2?(s-3)*.125:0),s%2?1.8:1.52+s*.1,-1.47],c:"#d5e4e6",m:Re,r:0});i.flat([[-.3,0],[.3,0],[0,.22]],.01,{at:[e(.85),2.08,-1.475],c:"#4d7b98",m:Re});{let s=new Me;s.cyl(.075,.075,1.9,{at:[0,1,0],c:"#b98f4b",m:Nt}).cyl(.1,.1,.1,{at:[0,.35,0],c:"#8b6632",m:Nt}).cyl(.055,.075,.28,{at:[0,.08,.12],rot:[xn/2,0,0],c:"#b98f4b",m:Nt}).box(.5,.05,.05,{at:[0,.04,0],c:"#5a3a25",m:mt}).ball(.11,{at:[0,.05,0],c:"#b98f4b",m:Nt}),t.scope=s.mesh(t.light),t.scope.position.set(e(-.75),1,.35),t.group.add(t.scope),t.dyn.push((r,a,o)=>{let l=o&&o.scoping?1:0;t.scopeY=kt(t.scopeY??1.7,l?.62:1.55,1-Math.exp(-a*5)),t.scope.position.y=t.scopeY,t.scope.rotation.y=l?.5*Ge(r*.8):.1*Ge(r*.3)})}for(let s=0;s<5;s++)i.box(.05+.02*(s%2),.5+.1*(s%3),.05,{at:[e(1.85)+n*s*.09,.3,-1.3],rot:[.12,0,.05*s],c:["#c49a62","#a77c48","#d6b27c"][s%3],m:mt});i.cyl(.13,.1,.22,{at:[e(-.05),.11,-1.2],c:"#7f8d92",m:Nt});for(let s=0;s<4;s++)i.cyl(.014,.014,.4,{at:[e(-.05)+(s-1.5)*.05,.3,-1.2],rot:[0,0,(s-1.5)*.15],c:"#c49a62",m:mt});i.box(.55,.22,.5,{at:[e(.4),.11,.3],c:"#94683d",m:mt}),t.lift=.22;for(let s=0;s<14;s++)i.ring(.03,.012,{at:[e(.6+Rt(s)*1.2),.015,.85+Rt(s+3)*.5],rot:[xn/2+Rt(s),0,0],c:"#d6b27c",q:7})},interface(i,t,e,n){t.th=.5,_r(i,e(1.3),.3,1.2,.9,.5,"#7a5a44");let s=(r,a,o)=>{r.box(.2,.22,.16,{at:[0,.24,0],c:a,m:Nt,r:.025}).box(.17,.14,.15,{at:[0,.43,0],c:"#c9cfcc",m:Nt,r:.025}).cyl(.008,.008,.09,{at:[0,.54,0],c:"#8b6632"}).ball(.022,{at:[0,.59,0],c:"#ffb46a",m:Jn,k:2.5});for(let l of[-1,1])r.ball(.027,{at:[l*.04,.44,.078],c:"#ffe0a0",m:Jn,k:2}).cyl(.018,.018,.16,{at:[l*.13,.23,.02],rot:[.4,0,0],c:"#8d989b",m:Nt}).box(.075,.13,.13,{at:[l*.055,.065,.015],c:l>0?"#b8352c":"#ecdfc2",m:k,r:.02});r.ring(.045,.012,{at:[0,.26,-.13],c:"#c9a15a",m:Nt,q:12})};t.bots=[],["#4d9a8f","#c8543f","#e0b04e","#7c6aa8","#5f9aa0"].forEach((r,a)=>{let o=new Me;s(o,r);let l=o.mesh(t.light);t.group.add(l),t.bots.push(l)});{let r=new Me;s(r,"#8d989b"),t.model=r.mesh(t.light),t.model.position.set(e(1),.5,.45),t.model.scale.setScalar(1.35),t.model.rotation.y=n*.5,t.group.add(t.model)}t.dyn.push((r,a,o)=>{let l=o&&(o.busy||o.cranking);t.bt=(t.bt||0)+a*(l?1:0),t.bots.forEach((c,h)=>{let u=(t.bt*.16+h*.2)%1,d=kt(1.8,-1.75,u);c.position.set(e(d),l?qh(Ge(t.bt*7+h))*.05:0,.95+.22*(h%2)),c.rotation.set(0,n*(xn/2)*.8,l?.16*Ge(t.bt*7+h):0),c.scale.setScalar(1.05)})});for(let r=0;r<15;r++){let a=["#e07a56","#66b6a6","#f0c35e","#9a88c9","#e9e0c8"][Math.floor(Rt(r*5)*5)],o=e(.15+r%5*.36),l=1.42+Math.floor(r/5)*.4;i.box(.27,.27,.05,{at:[o,l,-1.47],c:"#6b4a34",m:mt}),i.ball(.09,{at:[o,l,-1.44],sc:[1,1,.5],c:a,m:r%2?Jn:En,k:1})}for(let r=0;r<5;r++)i.ring(.09+.03*(r%2),.025,{at:[e(1.75)-.02*r,.3+.1*r,-1.35],rot:[.2,.4*r,0],c:["#b98f4b","#8d989b"][r%2],m:Nt,q:14});i.box(.7,.32,.45,{at:[e(1.5),.16,-1.2],c:"#7a5433",m:mt}),yr(i,e(-.2),.35,.85,["#6b4a34","#d9c9a5","#c8816a"])},cinema(i,t,e,n){t.th=0;for(let s=0;s<9;s++)i.cyl(.13,.16,2.75,{at:[e(1.95-s*.19),1.42,-1.36+.05*(s%2)],c:s%2?"#7c2f3a":"#69252f",m:k,q:9});i.box(1.95,.22,.2,{at:[e(1.12),2.72,-1.3],c:"#c39a52",m:k,r:.06});for(let s=0;s<9;s++)i.ball(.09,{at:[e(1.98-s*.19),2.58,-1.22],sc:[1,.8,.4],c:"#c39a52",m:k});{let s=new Me;for(let a=0;a<3;a++){let o=a*2.09+.5;s.wire([[0,.95,0],[is(o)*.32,0,Ge(o)*.32]],.025,{c:"#8a6038",m:mt,seg:2})}s.box(.26,.3,.46,{at:[0,1.12,0],c:"#3a4348",m:Nt}).cyl(.08,.1,.2,{at:[0,1.12,.32],rot:[xn/2,0,0],c:"#b98f4b",m:Nt}).cyl(.07,.07,.02,{at:[0,1.12,.43],rot:[xn/2,0,0],c:"#86b0b4",m:Jn,k:.8});let r=s.mesh(t.light);r.position.set(e(.95),0,.4),r.rotation.y=-n*.75,t.group.add(r),t.cam=r,t.reels=[-.13,.13].map(a=>{let o=new Me;o.ring(.15,.025,{c:"#59656a",m:Nt}).ring(.05,.02,{c:"#59656a",m:Nt});for(let c=0;c<5;c++)o.box(.02,.2,.02,{at:[is(c*1.257)*.08,Ge(c*1.257)*.08,0],rot:[0,0,c*1.257+xn/2],c:"#59656a",m:Nt});let l=o.mesh(t.light);return l.position.set(0,1.42,a),l.rotation.y=xn/2,r.add(l),l}),t.dyn.push((a,o,l)=>{let c=l&&l.busy?5:0;t.reels.forEach(h=>{h.rotation.z+=o*c})})}for(let s=0;s<4;s++)i.cyl(.24-.02*s,.24-.02*s,.06,{at:[e(1.75),.04+s*.075,1.05],c:s%2?"#8d989b":"#5f6c72",m:Nt});for(let s of[-1,1])i.cyl(.025,.02,1.75,{at:[e(-.42)+s*.3,.85,-.75],rot:[-.12,0,s*-.12],c:"#8a6038",m:mt});i.box(.8,.06,.12,{at:[e(-.42),.55,-.62],c:"#8a6038",m:mt}).box(.78,.95,.03,{at:[e(-.42),1.05,-.68],rot:[-.12,0,0],c:"#f0e4c8",m:Re}).box(.52,.15,.05,{at:[e(-.42),1.36,-.66],rot:[-.12,0,0],c:"#b8352c",m:de,k:10}),i.wire([[e(-.42),1.34,-.65],[e(-.42),.95,-.6],[e(-.42)+.02,.8,-.58],[e(-.42)+.2,.76,-.57]],.085,{c:"#ecdfc2",m:de,k:10,q:10}).ball(.1,{at:[e(-.42)+.22,.76,-.57],c:"#b8352c",m:de,k:10}).ball(.05,{at:[e(-.42)+.3,.78,-.55],c:"#e3ab84",m:k}),t.th=0,"TIPTOE".split("").forEach((s,r)=>{let a=.12+r*.34,o=2.5+.05*(r%2),l=["#b8352c","#ecdfc2","#d6a02e","#b8352c","#4d9a8f","#d6a02e"][r],c=(h,u,d,f,p=0)=>i.box(d,f,.07,{at:[a+h,o+u,-1.42],rot:[0,0,p],c:l,m:k,r:.02});s==="T"?(c(0,.1,.24,.07),c(0,-.03,.075,.3)):s==="I"?c(0,-.01,.08,.32):s==="P"?(c(-.06,-.01,.07,.32),i.ring(.065,.034,{at:[a+.035,o+.065,-1.42],c:l,m:k,q:16})):s==="O"?i.ring(.1,.04,{at:[a,o-.02,-1.42],sc:[1,1.25,1],c:l,m:k,q:20}):(c(-.07,-.01,.07,.32),c(.02,.12,.18,.06),c(.01,-.01,.14,.06),c(.02,-.14,.18,.06))}),yr(i,e(0),.5,.9,["#4a2028","#c39a52","#4a2028"])},tester(i,t,e,n){t.th=0;for(let s=0;s<40;s++)(s+Math.floor(s/8))%2&&i.box(.52,.012,.6,{at:[-1.84+s%8*.525,.006,-1.2+Math.floor(s/8)*.6],c:"#3d4a48",r:0});i.box(4.1,.44,.72,{at:[0,.22,-.62],c:"#7a4a34",m:mt}).box(4.12,.05,.76,{at:[0,.45,-.62],c:"#a8784a",m:mt}).box(4.1,.03,.7,{at:[0,.48,-.62],c:"#7b3b5a",m:k}),i.box(2.5,1.5,.1,{at:[0,1.62,-1.42],c:"#6b4528",m:mt,r:.05}).box(2.72,.1,.2,{at:[0,.84,-1.38],c:"#6b4528",m:mt});for(let s of[-1,1])for(let r=0;r<3;r++)i.cyl(.1,.11,2.2,{at:[s*(1.5+r*.19),1.1,-1.34+.05*(r%2)],c:r%2?"#7c2f3a":"#69252f",m:k,q:9});i.box(2.9,.2,.18,{at:[0,2.44,-1.34],c:"#c39a52",m:k,r:.06});for(let s=0;s<11;s++)i.ball(.1,{at:[(s-5)*.27,2.32,-1.27],sc:[1,.8,.4],c:"#c39a52",m:k});t.screen=on(br(),2.3,1.3,.9),t.screen.position.set(0,1.62,-1.355),t.group.add(t.screen),i.cyl(.14,.12,.5,{at:[e(-1.8),.25,-1.1],c:"#7f8d92"});for(let s=0;s<3;s++)i.cyl(.016,.016,.85,{at:[e(-1.8)+(s-1)*.06,.55,-1.1],rot:[0,0,(s-1)*.14],c:["#c8543f","#4d9a8f","#e0b04e"][s]});i.wire([[-2.05,2.62,1.2],[0,2.42,1.25],[2.05,2.62,1.2]],.01,{c:"#2b241e",seg:16,q:4})},director(i,t,e,n){t.th=.95;let s=e(.95);i.ring(.72,.07,{at:[s,1.95,-1.46],c:"#a08470",m:mt,q:32}),i.cyl(.7,.7,.02,{at:[s,1.95,-1.49],rot:[xn/2,0,0],c:"#20485a",m:jt,k:1.1,q:32}),i.ball(.26,{at:[s+.2,2.15,-1.47],sc:[1,1,.05],c:"#dfe9e2",m:jt,k:1.5});for(let r=0;r<6;r++)i.box(.16,.2+.25*Rt(r),.012,{at:[s-.45+r*.18,1.42+.1*Rt(r),-1.475],c:"#0f2733",m:jt,k:1,r:0});i.box(1.42,.045,.05,{at:[s,1.95,-1.45],c:"#a08470",m:mt}),i.box(.045,1.42,.05,{at:[s,1.95,-1.45],c:"#a08470",m:mt}),i.box(1.65,1.05,.05,{at:[e(-1),1.75,-1.46],c:"#a87a4c",m:k}),i.box(1.75,.07,.08,{at:[e(-1),2.3,-1.45],c:"#6a4628",m:mt}),i.box(1.75,.07,.08,{at:[e(-1),1.2,-1.45],c:"#6a4628",m:mt}),t.cards=[];for(let r=0;r<18;r++){let a=new Me;a.box(.2,.15,.01,{c:["#f3e9d0","#e9cf9a","#c9d8cf","#e6b9a4"][r%4],m:Re}).ball(.02,{at:[0,.055,.012],c:"#b4483a"});let o=a.mesh(t.light);o.position.set(e(-1)+n*((r%4-.35)*.235)+.05*(Rt(r)-.5),2.13-Math.floor(r/4)*.19,-1.42),o.rotation.z=(Rt(r+7)-.5)*.35,o.visible=!1,t.group.add(o),t.cards.push(o)}_r(i,e(1.25),.25,1.1,.8,.92,"#6d4a2e");for(let r=0;r<5;r++)i.box(.34,.012,.26,{at:[e(1.15+.05*(r%2)),.93+r*.013,.25],rot:[0,r*.35,0],c:"#f0e4c8",m:Re,r:0});i.cyl(.05,.07,.09,{at:[e(1.65),.97,.35],c:"#22343c"}),i.cyl(.11,.13,.02,{at:[e(1.55),.94,.02],c:"#c9a15a",m:Nt}),i.cone(.09,.13,{at:[e(1.55),1,.02],c:"#c9a15a",m:Nt});for(let r=0;r<12;r++)i.box(.28,.012,.2,{at:[e(.1+Rt(r)*1.6),.012+.003*r,.5+Rt(r+9)*.8],rot:[0,Rt(r+2)*3,0],c:"#e7dabb",m:Re,r:0});yr(i,e(-.6),.35,.95,["#4a3a55","#a9785a","#4a3a55"]);for(let r=0;r<7;r++)i.box(.09+.03*Rt(r),.34+.1*Rt(r+2),.26,{at:[e(-1.95)+n*-0+n*r*.115*1,.2,-1.25],c:["#7b3b5a","#3f6f78","#a8784a","#5b6f4a"][r%4],m:k})}},nc=class{constructor(t,e){Object.assign(this,t);let n=this.w=t.w||Y_,s=this.h=t.h||Zh,r=t.s;this.group=new ve,this.dyn=[],this.on=0,this.open=0,this.light=new As({box:[n,s,ln]}),this.hoses=new Rs(this.light,72),this.group.add(this.hoses.mesh),this.X=m=>-r*m,e.add(this.group);let a=new Me,o=this.X;a.box(n*2+.02,s,.1,{at:[0,s/2,-ln-.05],c:t.wall,r:0});let l=tc(t.wall).lerp(tc(t.trim),.28).getStyle(),c=13;for(let m=0;m<c;m++)t.id!=="studio"&&a.box(.045+.1*(t.f%2),s,.008,{at:[-n+(m+.5)*n*2/c,s/2,-ln+.002],c:l,r:0});a.box(n*2,.17,.05,{at:[0,.085,-ln+.02],c:t.trim}),a.box(n*2,.08,.06,{at:[0,s-.04,-ln+.02],c:t.trim});for(let m=0;m<9;m++)a.box(n*2/9-.012,.1,ln*2,{at:[-n+(m+.5)*n*2/9,-.05,0],c:["#7a5433","#855e3b","#6f4b2d"][m%3],m:mt,r:.008});a.box(n*2,.06,ln*2,{at:[0,s+.03,0],c:"#8d8271",r:0});for(let m=0;m<4;m++)a.box(.09,.1,ln*2,{at:[-n+(m+.5)*n/2,s-.04,0],c:"#5d4229",m:mt});let h=(m,v)=>{if(!v)a.box(.08,s,ln*2,{at:[m,s/2,0],c:t.wall,r:0});else{let[M,E,b,x]=v;a.box(.08,s,M+ln,{at:[m,s/2,(M-ln)/2],c:t.wall,r:0}),a.box(.08,s,ln-E,{at:[m,s/2,(E+ln)/2],c:t.wall,r:0}),a.box(.08,s-x,E-M,{at:[m,(s+x)/2,(M+E)/2],c:t.wall,r:0}),b>0&&a.box(.08,b,E-M,{at:[m,b/2,(M+E)/2],c:t.wall,r:0});for(let y of[M,E])a.box(.16,x-b,.08,{at:[m,(b+x)/2,y],c:t.trim});a.box(.16,.08,E-M+.16,{at:[m,x,(M+E)/2],c:t.trim}),b>0&&a.box(.2,.07,E-M+.2,{at:[m,b,(M+E)/2],c:t.trim})}};h(o(n+.04),t.id==="giant"?[.1,1.05,.95,2]:t.id==="tester"?[.2,1.1,0,2.05]:0),h(o(-n-.04),[-.35,.75,0,2]),Z_[t.id](a,this,o,r),this.static=a.mesh(this.light),this.group.add(this.static),this.lamp=new ve;let u=t.id==="director"?o(-.15):o(.35),d=t.id==="director"?.75:.62;this.lamp.position.set(u,s,.35),a.cyl(.008,.008,d,{at:[0,-d/2,0],c:"#241d18",q:5}),a.spin([[.05,.12],[.09,.1],[.24,-.06],[.25,-.075]],{at:[0,-d,0],c:["#3f7d86","#b5573f","#5b7a4a","#c9a15a","#7b3b5a"][(t.f*2+(r>0))%5],m:En,q:22}),a.ball(.085,{at:[0,-d-.06,0],c:"#ffe2ae",m:Jn,k:5}),this.lamp.add(a.mesh(this.light)),this.group.add(this.lamp);{let m=new Ui(.24,1.35,2.1,30,1,!0);this.cone=new Ae(m,new Fe({transparent:!0,depthWrite:!1,blending:la,side:mn,uniforms:{k:{value:0},c:{value:tc(t.lamp)},uTime:this.light.u.uTime},vertexShader:"varying vec3 n,v; varying float y; varying vec3 w; void main(){ y=uv.y; n=normalMatrix*normal; vec4 e=modelViewMatrix*vec4(position,1.); v=-e.xyz; w=position; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec3 n,v; varying float y; varying vec3 w; uniform float k,uTime; uniform vec3 c; void main(){ float f=abs(dot(normalize(n),normalize(v))); float a=pow(clamp(f,0.,1.),2.2)*pow(clamp(y,0.,1.),1.6)*.085*k; gl_FragColor=vec4(c*a,1.); }"})),this.cone.position.y=-d-1.06,this.cone.renderOrder=4,this.lamp.add(this.cone)}if(this.drop=d,this.sway=0,this.swayV=0,this.gifts=[],t.id!=="tester"&&a.box(1,.07,.5,{at:[o(-1.5),.34,-1.18],c:"#7a5433",m:mt}).box(.07,.32,.42,{at:[o(-1.9),.16,-1.18],c:"#6a4628",m:mt}).box(.07,.32,.42,{at:[o(-1.1),.16,-1.18],c:"#6a4628",m:mt}),this.bench=a.g.length?a.mesh(this.light):null,this.bench&&this.group.add(this.bench),this.pics=[],t.id!=="tester")for(let[m,v,T]of t.id==="director"?[[-1.45,1.93,.72],[-1.45,1.47,.6]]:[[-1.42,1.98,1],[-1.42,1.28,.84]]){let M=new ve,E=on(br(),1,1,.85);a.box(1.07,1.07,.02,{at:[0,0,-.013],c:"#efe3c6",m:Re,r:0}),M.add(a.mesh(this.light),E),a.ball(.03,{at:[0,0,.03],c:"#c8543f"});let b=a.mesh(this.light);M.position.set(o(m),v,t.id==="director"?-1.415:-1.46),M.rotation.z=(Rt(t.f*3+v)-.5)*.16,M.scale.set(T,T*.6,1),M.visible=!1,this.group.add(M,b),b.visible=!1,this.pics.push({g:M,m:E,w:T,y:v,pin:b})}a.box(.95,.2,.75,{at:[o(-.35),.1,-1],c:"#6d7f93",m:k,r:.09}).box(.5,.16,.34,{at:[o(-.35),.27,-1.18],rot:[.35,0,0],c:"#d9cdb2",m:k,r:.08}),this.bed=a.mesh(this.light),this.group.add(this.bed),this.bed.visible=t.id!=="gameplay"&&t.id!=="tester",a.cyl(.09,.065,.15,{c:"#dfe6dc",q:16}).ring(.045,.014,{at:[.115,0,0],c:"#dfe6dc",q:12}).ring(.09,.01,{at:[0,.072,0],rot:[xn/2,0,0],c:"#4f7fa0"}).cyl(.08,.08,.01,{at:[0,.06,0],c:"#6b3d20"}),this.cup=a.mesh(this.light),this.cup.visible=!1,this.group.add(this.cup),this.shards=[0,1,2,3,4,5,6].map(m=>{a.flat([[0,0],[.12,.015],[.07,.1]],.016,{c:m%3?"#dfe6dc":"#4f7fa0"});let v=a.mesh(this.light);return v.visible=!1,this.group.add(v),v}),a.cyl(.3,.3,.006,{c:"#5a3018",q:20}),this.tea=a.mesh(this.light),this.tea.visible=!1,this.group.add(this.tea),this.cupT=-99,this.cupAt=[0,0,0],a.box(n*2+.1,.16,.06,{at:[0,1.2,ln+.02],rot:[0,0,.32],c:"#8a7354",m:mt}).box(n*2+.1,.16,.06,{at:[0,1.35,ln+.06],rot:[0,0,-.28],c:"#7a6448",m:mt}),this.boards=a.mesh(this.light),this.group.add(this.boards);let f={gameplay:.35,city:.35,studio:.3,interface:.35,director:.3,giant:-.12,sound:.15,cinema:-.15,tester:.5}[t.id],p={gameplay:.35,city:.5,studio:.4,interface:.4,director:.42,giant:.75,sound:.28,cinema:.12,tester:-.2}[t.id],_=-r*{giant:.35,sound:.85,tester:0}[t.id]||-r*1.05,g=t.id==="cinema"?r*2.4:_;this.st={work:[o(p),f,t.id==="giant"?-r*.3:g],run:{giant:[o(-.95),.22,xn],sound:[o(-.72),-.4,xn],gameplay:[o(.45),1.02,0],city:[o(-.75),.1,0],studio:[o(.4),.3,-r*1.05],cinema:[o(.3),.1,-r*.4],interface:[o(.4),.35,-r*1.05],director:[o(-1.7),.5,0],tester:[0,.5,0]}[t.id],show:[o(-.45),.72,0],bed:[o(-.35),t.id==="gameplay"?.25:-.72,.15],dig:[o(-.05),.1,r*.5],lift:[o(-1.62),.4,r*xn/2*.8],wave:[o(-1.4),.75,r*.5],front:[o(-.2),.95,0],scope:[o(-.75),.02,0],pin:[o(-.85),-.85,xn]}}pin(t){if(!this.pics.length||this.lastPin===t)return;let e=this.lastPin;this.lastPin=t;let n=(s,r)=>Cs(r,a=>{s.m.material.uniforms.m.value=a.t,s.m.material.uniforms.k.value=.85;let o=Math.min(s.w*.74,s.w/a.as),l=o*a.as;s.g.scale.set(l,o,1),s.g.visible=s.pin.visible=!0,s.pin.position.copy(s.g.position),s.pin.position.y+=o*.43,s.pop=1});e&&n(this.pics[1],e),n(this.pics[0],t)}give(t){if(this.gifts.push(t),this.gifts.length>3){let e=this.gifts.shift();e.parent&&e.parent.remove(e)}this.gifts.forEach((e,n)=>{e.userData.slot=[this.X(-1.82+n*.32),.39,-1.14]})}crash(t,e,n){this.cupT=t,this.cupAt=[e,0,n]}jolt(t){this.swayV+=t}update(t,e,n){this.group.updateWorldMatrix(!0,!1),this.light.inv.copy(this.group.matrixWorld).invert(),this.on+=((this.want??0)-this.on)*(1-Math.exp(-e*(this.want>this.on?7:2.4))),this.dimmed=kt(this.dimmed??1,this.dim??1,1-Math.exp(-e*6));let s=this.on*this.dimmed;this.flick&&(s*=Ge(t*31)*Ge(t*17)>.55?.22:.8+.12*Ge(t*9)),this.boards.visible=!this.open;let r=this.light,a=tc(this.lamp0||(this.lamp0=$h.find(_=>_.id===this.id).lamp));this.swayV+=(-this.sway*14-this.swayV*.7)*e,this.sway+=this.swayV*e,this.lamp.rotation.z=this.sway+.012*Ge(t*.9+this.f);let o=this.lamp.rotation.z,l=this.drop+.16;r.lamps[0].set(this.lamp.position.x+Ge(o)*l,this.h-is(o)*l,.5,.3),r.cols[0].copy(a).multiplyScalar(2.05*s);let c=this.X;r.lamps[1].set(c(1.5),1.6,.9,.9),r.cols[1].setRGB(1,.55,.3).multiplyScalar(.55*s),r.u.uGlow.value=.05+.95*s,this.cone.material.uniforms.k.value=s,this.cone.visible=s>.02,r.lamps[2].set(0,1.4,3.2,.1),r.cols[2].setRGB(.1,.17,.22).multiplyScalar(.75*(.35+.65*this.dimmed));let h=t-this.cupT,[u,,d]=this.cupAt;if(this.shards.forEach((_,g)=>{if(_.visible=h>0&&h<9,!_.visible)return;let m=1.5+Rt(g)*1.4,v=tp(.012,m*1.5*h-5*h*h),T=vr(h,m*.32),M=vr(1,(9-h)*2);_.position.set(u+is(g*.9+.4)*T*.95,v,d+Ge(g*.9+.4)*T*.6),_.rotation.set(v>.02?h*11:xn/2,0,g*1.7),_.scale.setScalar(M*1.9)}),this.tea.visible=h>0&&h<9,this.tea.visible){let _=Zt(h*2.5)*vr(1,(9-h)*2);this.tea.position.set(u,.02,d),this.tea.scale.set(_*1.25,1,_*.7)}for(let _ of this.pics)_.m.material.uniforms.k.value=.06+.8*s;for(let _ of this.gifts)if(_.userData.in){let[g,m,v]=_.userData.slot;_.position.lerp(new N(g,m,v),1-Math.exp(-e*6)),_.rotation.set(0,.3*this.s,0),_.scale.setScalar(.5)}for(let _ of this.dyn)_(t,e,n);let f=r.occ,p=0;if(this.act)for(let _ of this.act.slice(0,10)){if(p>10)break;let g=_.S,m=_.q.up.x>.5;if(this.act.length>3){let v=_.root.scale.x;f[p++].set(_.x,_.y+.32*v,_.z,.33*v);continue}f[p++].set(_.x,m?2.1:_.y+_.body.position.y+g.sh[1]*.55,_.z,tp(.24,g.sh[0]*1.02)),f[p++].set(_.x+Ge(_.yaw)*.1,m?1.75:_.y+_.body.position.y+_.head.position.y+.1,_.z+is(_.yaw)*.1,.23),this.act.length<3&&f[p++].set(_.x,.1,_.z+.04,.17)}for(this.gifts.length&&f[p++].set(c(-1.5),.45,-1.15,.3),this.th&&f[p++].set(c(1.3),this.th*.45,.3,vr(.42,this.th*.75)),this.bed.visible&&f[p++].set(c(-.35),.06,-1,.36),this.bass&&f[p++].set(c(.85),.5,.28,.33),this.id==="giant"&&f[p++].set(c(.75),.5,-.55,.55);p<f.length;)f[p++].w=0}};var{sin:ze,cos:Kn,abs:Mr,PI:We,max:ep,min:ic}=Math,Vn=(i,t,e)=>new N(i,t,e),Sr=i=>new te(i),cn=i=>.3+i*3.1,np=[0,.1,-.12,.08,-.04],ip=[0,.009,-.013,.012,-.02];function Jh(i){let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date(i)),e=n=>+t.find(s=>s.type===n).value;return e("hour")+e("minute")/60+e("second")/3600}function sp(i){let t=new As({amb:[.05,.078,.1],ambLo:[.018,.028,.036],fog:1}),e=new As({amb:[.04,.05,.06]}),n={night:t,shaft:e,rooms:{},floors:[]};t.lamps[0].set(-6.6,3.7,3.4,.16),t.cols[0].setRGB(1,.6,.27).multiplyScalar(2.6),t.lamps[1].set(8.1,3.7,.6,.14),t.cols[1].setRGB(1,.6,.27).multiplyScalar(2.6),t.lamps[2].set(-3.6,15.6,4.2,.09),t.cols[2].setRGB(1,.7,.42).multiplyScalar(2.3),e.lamps[0].set(0,3,2.6,.05),e.cols[0].setRGB(1,.66,.38).multiplyScalar(1.25),e.lamps[1].set(0,11,2.6,.05),e.cols[1].setRGB(1,.66,.38).multiplyScalar(1.25);let s=new Me;for(let C=0;C<5;C++){let W=new ve;W.position.set(np[C],cn(C),0),W.rotation.z=ip[C],i.add(W),n.floors.push(W);let ot=C===4?.45:-5.05,B=5.05;if(s.box(10.5,.17,3.3,{at:[0,-.115,.02],c:"#b9a27a",m:mt,r:.03}),s.box(10.62,.09,.14,{at:[0,-.05,1.66],c:"#d3bd92",m:mt}),C<4)for(let H of[-1,1]){let Z=H*5;if(C===3&&H<0)s.box(.26,2.9,1.6,{at:[Z,1.45,-.75],c:"#7a5a4c",m:Ce,r:0}).box(.26,2.9,.5,{at:[Z,1.45,1.3],c:"#7a5a4c",m:Ce,r:0}).box(.26,.95,1,{at:[Z,.47,.55],c:"#7a5a4c",m:Ce,r:0}).box(.26,.9,1,{at:[Z,2.45,.55],c:"#7a5a4c",m:Ce,r:0});else if(C===0&&H>0){s.box(.26,2.92,1.75,{at:[Z,1.45,-.68],c:"#6f5348",m:Ce,r:0}).box(.26,2.92,.42,{at:[Z,1.45,1.33],c:"#6f5348",m:Ce,r:0}).box(.26,.85,.95,{at:[Z,2.5,.65],c:"#6f5348",m:Ce,r:0}).box(.95,.1,1.25,{at:[Z+.55,2.2,.65],rot:[0,0,-.16],c:"#8f3d34",m:k});for(let pt of[.17,1.13])s.box(.32,2.1,.08,{at:[Z,1.02,pt],c:"#d3bd92",m:mt})}else s.box(.26,2.92,3.1,{at:[Z,1.45,0],c:["#6f5348","#7a5a4c","#6a5550","#7a5a4c"][C],m:Ce,r:0});s.box(.3,2.92,.05,{at:[Z,1.45,1.57],c:"#cdb78e",m:mt})}if(s.box(10.2,2.95,.1,{at:[0,1.46,-1.68],c:"#4a3d3a",m:Ce,r:0}),C===4){s.g.pop(),s.box(4.7,3.1,.1,{at:[2.66,1.5,-1.68],c:"#4a3d3a",m:Ce,r:0});for(let H of[.42,4.92])s.box(.16,3.1,3.1,{at:[H,1.55,0],c:"#7a5a4c",m:Ce,r:0}),s.box(.2,3.1,.05,{at:[H,1.55,1.57],c:"#cdb78e",m:mt})}W.add(s.mesh(t));for(let H of $h.filter(Z=>Z.f===C)){let Z=new nc(H,W);Z.group.position.x=-H.s*2.66,n.rooms[H.id]=Z}}let r=n.floors[4];{s.flat([[-2.75,0],[2.75,0],[.35,2.5]],3.1,{at:[2.66,3.15,-1.62],c:"#6a5550",m:Ce});for(let H of[-1,1]){let Z=H<0?Math.atan2(2.5,3.1):-Math.atan2(2.5,2.4),pt=H<0?3.98:3.47;for(let it=0;it<9;it++){let gt=(it+.5)/9,re=H<0?kt(-2.95,.35,gt):kt(2.95,.35,gt),Ut=gt*2.62-.06;for(let Vt=0;Vt<9;Vt++)s.box(pt/8,.06,.42,{at:[2.66+re,3.15+Ut+.07+.012*Rt(it*9+Vt),-1.55+Vt*.4],rot:[.06*(Rt(it+Vt*3)-.5),0,Z+.06*(Rt(Vt+it*5)-.5)],c:["#43565e","#4c616a","#3a4c55","#546a6f"][Math.floor(Rt(it*3+Vt*7)*4)],m:ke,r:.02})}}let ot=2.66+.2,B=3.15+1;s.ring(.76,.075,{at:[ot,B,1.53],c:"#c9a15a",m:Nt,q:40}).cyl(.73,.73,.05,{at:[ot,B,1.5],rot:[We/2,0,0],c:"#ffe3ac",m:jt,k:1.05,q:40});for(let H=0;H<12;H++){let Z=H*We/6;s.box(.06,H%3?.09:.17,.03,{at:[ot+ze(Z)*.6,B+Kn(Z)*.6,1.54],rot:[0,0,-Z],c:"#2a211c",r:0})}n.gable=[ot,B],s.box(.55,1.9,.55,{at:[2.66+1.75,3.15+1.7,-.4],rot:[0,0,-.07],c:"#7a5a4c",m:Ce}).box(.68,.12,.68,{at:[2.66+1.82,3.15+2.66,-.4],rot:[0,0,-.07],c:"#a08470",m:ke}).cyl(.11,.13,.35,{at:[2.66+1.72,3.15+2.85,-.4],c:"#a5593f"}).cyl(.11,.13,.28,{at:[2.66+1.97,3.15+2.8,-.4],c:"#a5593f"});for(let H=0;H<12;H++)s.cyl(.035,.035,.55,{at:[-4.95+H*.47,.27,1.55],c:"#c9b587",m:mt,q:7});s.box(5.5,.07,.1,{at:[-2.3,.56,1.55],c:"#d3bd92",m:mt});for(let H of[-4.95,.15])s.cyl(.05,.06,4.3,{at:[H,2.15,-1.5],c:"#8a7354",m:mt});s.wire([[-4.95,4.2,-1.5],[-2.4,3.3,-1.45],[.15,4.2,-1.5]],.012,{c:"#2b241e",seg:24,q:4});for(let H=1;H<12;H++){let Z=H/12,pt=kt(-4.95,.15,Z);s.ball(.085,{at:[pt,4.2-3.6*Z*(1-Z)-.1,-1.46],sc:[1,1.2,1],c:["#ffd28a","#ffb46a","#ffe0a8"][H%3],m:jt,k:3})}s.cyl(1.75,1.85,.16,{at:[-2.45,.08,-.1],sc:[1.36,1,.8],c:"#8a7354",m:mt,q:40}).cyl(1.68,1.68,.03,{at:[-2.45,.17,-.1],sc:[1.36,1,.8],c:"#5b6f62",m:k,q:40});for(let H of[-.36,.36])s.box(.09,2.1,.09,{at:[H,1.05,0],c:"#8a6038",m:mt});s.box(.95,.1,.12,{at:[0,2.1,0],c:"#8a6038",m:mt}).ring(.3,.05,{at:[0,1.85,.1],c:"#b98f4b",m:Nt}),r.add(s.mesh(t))}s.box(.9,12.7,.06,{at:[0,6.5,-1.4],c:"#40332f",m:Ce,r:0});for(let C of[-.3,.3])s.cyl(.014,.014,14.4,{at:[C,7.4,.55],c:"#cbb58a",m:k,q:5});for(let C=0;C<4;C++)for(let W of[-.44,.44])s.box(.05,2.9,.1,{at:[W,cn(C)+1.45,1.52],c:"#a08a62",m:mt});i.add(s.mesh(e)),s.box(.8,.07,.8,{at:[0,.03,0],c:"#8a6038",m:mt});for(let C of[-.38,.38])s.box(.82,.16,.05,{at:[0,.12,C],c:"#b08a54",m:mt});for(let[C,W]of[[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]])s.cyl(.016,.016,1.5,{at:[C*.6,.85,W*.6],rot:[W*-.62,0,C*.62],c:"#cbb58a",q:5});s.ring(.08,.025,{at:[0,1.58,0],c:"#b98f4b",m:Nt}),n.basket=s.mesh(e),n.basket.position.set(0,cn(4),.55),i.add(n.basket),s.box(60,.3,6,{at:[0,-.15,1.2],c:"#4b5c61",m:ke,r:0}).box(60,.16,.22,{at:[0,-.05,4.25],c:"#7f8d8b",m:ke});for(let C=0;C<560;C++){let W=Math.floor(C/56);s.ball(.27,{at:[-15+C%56*.54+W%2*.27,-.4,4.7+W*.5],sc:[.95,.42,.86],c:["#3a4b52","#445860","#33434a","#4d6067"][Math.floor(Rt(C)*4)],m:ke,q:7})}s.box(60,.1,60,{at:[0,-.5,0],c:"#1d2b31",m:ke,r:0});let a=(C,W)=>{s.cyl(.07,.11,3.2,{at:[C,1.6,W],c:"#24363c",m:Nt}).cyl(.17,.2,.3,{at:[C,.15,W],c:"#24363c",m:Nt}).cyl(.17,.1,.4,{at:[C,3.45,W],c:"#ffc266",m:jt,k:3.4,q:6}).cone(.26,.22,{at:[C,3.77,W],c:"#24363c",m:Nt,q:6}).ball(.05,{at:[C,3.93,W],c:"#24363c"})};a(-6.6,3.2),a(8.1,-.4),a(-17,4),a(16,3.6),s.box(.55,1.05,.5,{at:[-7.9,.52,2.9],c:"#8f3d34",m:En,r:.08}).ball(.29,{at:[-7.9,1.05,2.9],sc:[1,.5,.9],c:"#8f3d34"}).box(.32,.05,.03,{at:[-7.9,.82,3.16],c:"#1a1512"});for(let C=0;C<2;C++)s.box(.9-C*.4,.14,1.3-C*.15,{at:[5.55-C*.2,.07+C*.13,.65],c:"#97948a",m:ke});s.box(.85,.03,.7,{at:[6.25,.02,.72],c:"#7a4a34",m:k}).box(.7,.032,.55,{at:[6.25,.022,.72],c:"#a87a4c",m:k}),i.add(s.mesh(t));let o=(C,W,ot,B,H)=>{let Z=["#40565c","#4d5a58","#38505a","#55585a","#46534f"][H%5];s.box(ot,B,2.6,{at:[C,B/2-.3,W],rot:[0,0,(Rt(H)-.5)*.03],c:Z,m:Ce,r:0}),s.flat([[-ot*.56,0],[ot*.56,0],[ot*(.1*(Rt(H+2)-.5)),ot*(.45+.4*Rt(H+1))]],2.9,{at:[C,B-.32,W-1.45],c:["#2a3c45","#32454c","#26363e"][H%3],m:ke}),Rt(H+4)>.4&&s.box(.5,1.3,.5,{at:[C+ot*.28,B+ot*.3,W],c:Z,m:Ce});let pt=ep(2,Math.floor(ot/1.3)),it=Math.floor(B/1.9);for(let gt=0;gt<pt;gt++)for(let re=0;re<it;re++){let Ut=Rt(H*31+gt*7+re*13)>.9;s.box(.55,.85,.06,{at:[C+(gt-(pt-1)/2)*ot/pt,1.1+re*1.8,W+1.31],c:Ut?"#ffb95e":"#1a2b33",m:Ut?jt:Nt,k:1.3,r:0})}};[[-9.6,0,6.2,8.4],[10,-.4,6.6,9.6],[-16.4,-.6,6.6,11],[17,-1,6.4,7.6],[-23.5,0,6.8,8],[24,0,7,10]].forEach((C,W)=>o(...C,W));for(let C=0;C<17;C++)o(-34+C*4.3,-9-3*Rt(C),3.8+Rt(C+2),7+6.5*Rt(C+5),C+10);for(let C=0;C<24;C++)o(-52+C*4.5,-23-4*Rt(C),4+Rt(C+2),9+10*Rt(C+8),C+40);i.add(s.mesh(t));let l=n.clock=new ve;s.box(3,19,3,{at:[0,9.5,0],c:"#57686b",m:Ce,r:.05}).box(3.5,.5,3.5,{at:[0,15.2,0],c:"#7f8d88",m:ke}).box(3.5,.4,3.5,{at:[0,19,0],c:"#7f8d88",m:ke}).cone(2.5,4.4,{at:[0,21.4,0],rot:[0,We/4,0],c:"#2c4049",m:ke,q:4}).ball(.2,{at:[0,23.7,0],c:"#c9a15a",m:Nt}).ring(1.3,.13,{at:[0,17.1,1.55],c:"#c9a15a",m:Nt,q:40}).cyl(1.25,1.25,.06,{at:[0,17.1,1.52],rot:[We/2,0,0],c:"#ffe3ac",m:jt,k:1.05,q:40});for(let C=0;C<12;C++){let W=C*We/6;s.box(.09,C%3?.16:.3,.04,{at:[ze(W)*1.02,17.1+Kn(W)*1.02,1.58],rot:[0,0,-W],c:"#2a211c",r:0})}l.add(s.mesh(t));let c=(C,W)=>{s.box(W,C,.04,{at:[0,C*.42,0],c:"#2a211c",r:0});let ot=s.mesh(t);return ot.position.set(0,17.1,1.62),l.add(ot),ot};n.hh=[c(.72,.13)],n.mh=[c(1.05,.08)],i.add(l);{let[C,W]=n.gable,ot=(B,H)=>{s.box(H,B,.025,{at:[0,B*.42,0],c:"#2a211c",r:0});let Z=s.mesh(t);return Z.position.set(C,W,1.57),r.add(Z),Z};n.hh.push(ot(.42,.085)),n.mh.push(ot(.62,.05)),s.ball(.05,{at:[C,W,1.58],c:"#c9a15a",m:Nt}),r.add(s.mesh(t)),n.speed=B=>{if(n.speedL===B)return;n.speedL=B,n.speedM&&(r.remove(n.speedM),n.speedM.material.uniforms.m.value.dispose(),n.speedM.material.dispose());let H=hi(470,92,Z=>{Bi(Z,470,92,"#d8c08c",14,4),gn(Z,B,235,64,44,{align:"center",color:"#4a2c1a",seed:B.length,weight:1.4})});n.speedM=on(H,2.35,.46,.8),n.speedM.position.set(C,W-1.03,1.66),n.speedM.rotation.z=-.03,r.add(n.speedM)}}{let C=n.board=new ve,W=5.3,ot=W*9/16,B=-5.35;C.position.set(0,5.95,-1),C.rotation.z=.02,r.add(C);for(let it of[-4.9,-2.7,-.4,3.3,5])s.box(.13,it>1?2.6:6.2,.13,{at:[it,it>1?-.6:-2.8,-.22],c:"#6d4a2e",m:mt});s.box(11,ot+.36,.12,{at:[0,ot/2,-.1],c:"#6d4a2e",m:mt,r:.05}),s.box(W+.12,ot+.12,.06,{at:[B+.12+W/2,ot/2,-.04],c:"#1d1a18",r:0});let H=27;for(let it=0;it<H;it++)for(let gt of[-.1,ot+.1])s.ball(.062,{at:[-5.35+it*10.7/(H-1),gt,.02],c:"#ffd28a",m:jt,k:2.6,q:8});C.add(s.mesh(t));let Z=n.pic=on(hi(800,450,it=>{it.fillStyle="#16303c",it.fillRect(0,0,800,450),gn(it,"No game yet",400,258,86,{align:"center",color:"#c9d6cf",weight:1.3,seed:6})}),W,ot,.66);Z.position.set(B+.12+W/2,ot/2,.01),C.add(Z);let pt=on(Z.material.uniforms.m.value,W,ot,.66);pt.position.copy(Z.position),pt.position.z=.03,pt.visible=!1,C.add(pt),n.showPic=(it,gt)=>{pt.material.uniforms.m.value=Z.material.uniforms.m.value,pt.visible=!0,Z.material.uniforms.m.value=it,n.picT=gt},n.picU=it=>{let gt=he((it-(n.picT??-9))/.9);pt.visible=gt<1,pt.position.y=ot/2+Zt(gt)*3.4,pt.rotation.z=-.35*Zt(gt),pt.material.uniforms.k.value=.66*(1-gt*gt)},n.title=it=>{if(n.titleN===it)return;n.titleN=it,n.titleM&&(C.remove(n.titleM),n.titleM.material.uniforms.m.value.dispose(),n.titleM.material.dispose());let gt=960,re=Math.round(gt*ot/5.3),Ut=hi(gt,re,Vt=>{Bi(Vt,gt,re,"#f0dfb6",26,6);let ie=[[it===1?"This AI is":`These ${it} AIs`,122,"#a8332a"],[it===1?"making a game":"make a game",116,"#3a2416"],["about a giant",108,"#3a2416"]],rt=168;for(let[ct,dt,Dt]of ie)gn(Vt,ct,gt/2,rt,dt,{align:"center",color:Dt,weight:1.5,seed:ct.length}),rt+=144});n.titleM=on(Ut,5.3,ot,.62),n.titleM.position.set(2.75,ot/2,.02),C.add(n.titleM)}}let h=n.sky=new Ae(new wn(400,260),new Fe({depthWrite:!1,uniforms:{uTime:mr.uTime,uDawn:{value:0},uMoonP:{value:new xt(0,0)}},vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float uTime,uDawn; uniform vec2 uMoonP; ${Ma}
    void main(){ float h=clamp((p.y+20.)/110.,0.,1.); vec3 c=mix(vec3(.022,.075,.092),vec3(.004,.014,.028),smoothstep(0.,.75,h)); vec3 d=mix(mix(vec3(.78,.27,.1),vec3(.5,.24,.2),smoothstep(.12,.34,h)),vec3(.045,.16,.23),smoothstep(.3,.62,h)); c=mix(c,d,uDawn); vec2 q=p*.55; vec2 i=floor(q); float r=h1(vec3(i,1.)); vec2 o=vec2(h1(vec3(i,2.)),h1(vec3(i,3.)))*.7+.15; float st=smoothstep(.09*r+.03,0.,length(fract(q)-o))*step(.72,r); c+=st*vec3(.75,.85,.85)*(.6+.4*sin(uTime*(1.+r*2.)+r*50.))*(1.-uDawn)*h*1.4;
    vec2 m=p-uMoonP; float l=length(m); float disc=smoothstep(6.3,6.05,l); c+=vec3(.16,.24,.25)*exp(-l*.055)*.55*(1.-uDawn*.7); float cr=vn(vec3(m*.35,1.))*.6+vn(vec3(m*.9,4.))*.4; c=mix(c,vec3(.74,.8,.76)*(.45+.75*cr)*(1.-.35*smoothstep(2.4,6.2,l)),disc*(1.-uDawn*.85));
    float cl=vn(vec3(p.x*.03+uTime*.012,p.y*.09,uTime*.006))*.6+vn(vec3(p.x*.08+uTime*.02,p.y*.22,3.))*.4; cl=smoothstep(.5,.85,cl)*smoothstep(1.,.2,h); c=mix(c,mix(vec3(.05,.1,.12),vec3(.62,.25,.17),uDawn)+vec3(.12,.17,.17)*exp(-l*.05)*(1.-uDawn),cl*mix(.7,.45,uDawn)); gl_FragColor=vec4(c,1.); }`}));h.position.set(0,30,-90),h.renderOrder=-10,i.add(h);let u=n.mist=new ve;for(let[C,W,ot,B,H]of[[1.1,6.6,70,4.2,.34],[2.6,-4,80,7,.5],[5,-15,120,12,.55]]){let Z=new Ae(new wn(ot,B),new Fe({transparent:!0,depthWrite:!1,uniforms:{uTime:mr.uTime,o:{value:H},s:{value:new xt(ot,B)},d:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 u; uniform float uTime,o,d; uniform vec2 s; ${Ma} void main(){ vec2 p=u*s*.28; float n=vn(vec3(p.x+uTime*.16,p.y*1.6-uTime*.03,uTime*.05))*.6+vn(vec3(p.x*2.3-uTime*.1,p.y*3.,uTime*.08+5.))*.4; float a=smoothstep(.25,.8,n)*smoothstep(0.,.18,u.y)*smoothstep(1.,.35,u.y)*o; gl_FragColor=vec4(mix(vec3(.075,.13,.145),vec3(.3,.2,.19),d),a*(1.-.35*d)); }`}));Z.position.set(0,C,W),Z.renderOrder=5,u.add(Z)}i.add(u),n.outside=new Rs(t,110),i.add(n.outside.mesh),n.streetHoses=new Rs(t,110),i.add(n.streetHoses.mesh),n.sockLen=0,n.sockShow=0;let d=n.model=new ve;d.position.set(-2.45,.19,-.1),d.scale.setScalar(1.42),r.add(d);let f="#d6a02e",p="#33434f",_="#e3ab84",g=(C,W,ot)=>{for(let B=0;B<5;B++)s.cyl(.15,.15,.11,{at:[C,.16+B*.105,W],c:B%2?"#ecdfc2":"#b8352c",m:de,k:12});s.ball(.19,{at:[C,.13,W+.13],sc:[.95,.7,1.7],rot:[0,ot,0],c:"#b8352c",m:de,k:12})},m=[];n.clay=m;let v=[()=>{g(-.3,.15,0),s.ball(.06,{at:[-.36,.15,.45],c:_,m:k})},()=>g(.32,-.12,.1),()=>{s.cyl(.19,.16,.62,{at:[-.24,.92,.1],rot:[.08,0,.1],c:p,m:k}).ring(.16,.04,{at:[-.28,.66,.13],rot:[We/2,0,0],c:"#465a66",m:k})},()=>{s.cyl(.19,.16,.62,{at:[.24,.92,-.06],rot:[-.08,0,-.1],c:p,m:k}).ring(.16,.04,{at:[.28,.66,-.1],rot:[We/2,0,0],c:"#465a66",m:k})},()=>{s.ball(.5,{at:[0,1.66,0],sc:[1.02,1.05,.82],c:f,m:de,k:9}).cyl(.46,.5,.5,{at:[0,1.42,0],sc:[1,1,.82],c:f,m:de,k:9,q:26}).ring(.46,.075,{at:[0,1.19,0],rot:[We/2,0,0],sc:[1,.82,1],c:"#b98420",m:de,k:9}).ring(.24,.075,{at:[0,2.16,.02],rot:[We/2,0,0],c:"#c08a22",m:de,k:9});for(let C of[-1,0,1])for(let W of[0,1])s.wire(Array.from({length:9},(ot,B)=>{let H=1.28+B*.095,Z=C*.5+ze(B*1.57+W*We)*.07,pt=.5+.02*Kn(B*1.57+W*We)+(H>1.75?-.12*(H-1.75):0);return[ze(Z)*pt*1.02,H,Kn(Z)*pt*.84]}),.034,{c:"#e2b040",m:de,k:12,q:6})},()=>{s.wire([[-.45,1.9,0],[-.85,1.6,.15],[-.8,1.95,.4]],.13,{c:f,m:de,k:9,q:10}).ball(.14,{at:[-.8,2.06,.44],c:_,m:k})},()=>{s.wire([[.45,1.9,0],[.8,1.5,.1],[.75,1.2,.35]],.13,{c:f,m:de,k:9,q:10}).ball(.14,{at:[.75,1.12,.42],c:_,m:k})},()=>{for(let C of[.66,.88])s.box(.16,.13,.34,{at:[C,.82,.45],rot:[.5,0,0],c:"#7a4a34",m:k,r:.05});s.cyl(.01,.01,.22,{at:[.76,.98,.44],c:"#efe6d2"})},()=>{s.ball(.5,{at:[0,2.62,.03],sc:[1,.95,.92],c:_,m:k,q:28}).ball(.3,{at:[0,2.42,.14],sc:[1.35,.8,1.05],c:_,m:k});for(let C of[-1,1])s.ball(.12,{at:[C*.5,2.58,0],sc:[.6,1,.9],c:"#dc9474",m:k}).ball(.135,{at:[C*.19,2.72,.39],sc:[1,1.08,.7],c:"#f7f0df"}).ball(.082,{at:[C*.165,2.69,.462],c:"#3a2a20"}).ball(.036,{at:[C*.16,2.7,.53],c:"#0f0b0a"}).ball(.015,{at:[C*.16+.025,2.735,.555],c:"#fff",m:jt,k:1.4,q:6}).wire([[C*.06,2.99,.5],[C*.17,2.945,.5],[C*.32,2.84,.42]],.032,{c:"#4a2f22",m:k});s.ball(.055,{at:[.01,2.32,.43],sc:[1.1,.85,.5],c:"#7a3f30"})},()=>s.ball(.17,{at:[0,2.56,.52],c:"#e58d6c",m:k}),()=>{for(let C=0;C<46;C++){let W=C*2.4,ot=.5*Math.sqrt(C/46),B=Kn(W)*ot,H=ze(W)*ot-.06;s.ball(.15,{at:[B,3.05-ot*ot*.75+.05*Rt(C)+(H>.12?.11:0),H>.12?H-.05:H],rot:[H*2,W,B*-2],sc:[1.25,.6,.75],c:["#5a3a28","#6b4630","#4a2f22"][C%3],m:k,q:9})}},()=>{for(let[C,W]of[[-.14,.05],[.18,-.05]])s.ball(.095,{at:[C,3.2,W],c:"#7fa3b5",m:k}).cone(.02,.06,{at:[C,3.2,W+.1],rot:[We/2,0,0],c:"#e0a04e",q:6})}].map(C=>{C();let W=s.mesh(t);W.visible=!1,d.add(W);let ot=W.geometry.clone(),B=ot.attributes.color.array,H=ot.attributes.aM.array,Z=Sr("#8d9a9c");for(let it=0;it<B.length;it+=3)Z.toArray(B,it);for(let it=0;it<H.length;it+=2)H[it]=k;let pt=new Ae(ot,t.mat);return pt.scale.setScalar(.985),d.add(pt),m.push([pt,W]),W});n.bits=[],n.giantN=0,n.pieces=[],n.nextGiant=()=>{let C=v.slice(n.giantN,n.giantN+4);return n.giantN+=C.length,C},n.rail=new ve,n.rail.position.set(0,.6,1.5),r.add(n.rail);let T=[()=>{s.box(.3,.5,.3,{at:[0,.25,0],c:"#b9ae93"}).box(.24,.62,.24,{at:[-.2,.31,0],c:"#c4b79a"}).cone(.2,.42,{at:[-.2,.83,0],rot:[0,We/4,0],c:"#43565e",m:ke,q:4}).box(.09,.16,.02,{at:[-.2,.4,.125],c:"#ffc873",m:jt,k:2,r:0})},()=>{s.box(.24,.8,.24,{at:[0,.4,0],c:"#a9a08c"}).cyl(.09,.09,.02,{at:[0,.66,.125],rot:[We/2,0,0],c:"#ffe3ac",m:jt,k:1.7}).cone(.2,.28,{at:[0,.94,0],rot:[0,We/4,0],c:"#5a4a4f",m:ke,q:4})},()=>{for(let C of[-1,1])s.box(.26,.16,.14,{at:[C*.145,.13,0],c:"#b8413a",r:.03}).box(.2,.07,.145,{at:[C*.145,.16,0],c:"#ffd48a",m:jt,k:2,r:.01});s.box(.7,.02,.2,{at:[0,.02,0],c:"#39474c"})},()=>{s.box(.75,.03,.3,{at:[0,.015,0],c:"#2f6a80",m:Nt}).ring(.17,.035,{at:[0,0,0],rot:[0,We/2,0],arc:We,c:"#b9ae93"}).box(.14,.05,.08,{at:[.24,.05,.03],c:"#8a5a3a",m:mt}).cone(.06,.13,{at:[.24,.14,.03],c:"#efe3c6"})},()=>{s.box(.5,.3,.32,{at:[0,.15,0],c:"#d9cdb2"}).flat([[-.33,0],[.33,0],[0,.32]],.38,{at:[0,.3,-.19],c:"#7a4a34",m:k}).box(.1,.18,.02,{at:[0,.09,.165],c:"#8f3d34"}).box(.1,.1,.02,{at:[.16,.18,.165],c:"#ffc873",m:jt,k:2.4,r:0})},()=>{s.cyl(.1,.15,.55,{at:[0,.27,0],c:"#d9cdb2"}).cone(.13,.16,{at:[0,.62,0],c:"#7a4a34"});for(let C=0;C<4;C++)s.box(.07,.3,.012,{at:[Kn(C*1.57+.4)*.17,.52+ze(C*1.57+.4)*.17,.14],rot:[0,0,C*1.57+.4-We/2],c:"#efe3c6"})}],M=[[-1.35,.3],[1.38,.28],[-.75,.92],[.75,.95],[1.15,-.62],[-1.2,-.6]],E=0;n.cityBit=(C,W)=>{let ot,B,H=0;if(W&&E<T.length)[ot,B]=M[E],T[E++]();else{let pt=C*2.39996,it=.68+1*Math.sqrt(C*7%72/72),gt=C%9;ot=Kn(pt)*it*1.3,B=ze(pt)*it*.74,H=Math.floor(C/72)*.16,B>.15&&Mr(ot)<.5&&(ot+=ot<0?-.45:.45),gt===4?s.cone(.11,.32,{at:[0,.2,0],c:"#5f8a5a",m:k}).cyl(.02,.02,.08,{at:[0,.04,0],c:"#6b4528"}):gt===7?s.cyl(.012,.016,.3,{at:[0,.15,0],c:"#24363c"}).ball(.045,{at:[0,.32,0],c:"#ffd28a",m:jt,k:3}):Is(s,0,0,0,.95+.5*Rt(C),C,jt)}let Z=s.mesh(t);return Z.position.set(ot,H,B),Z.rotation.y=(Rt(C)-.5)*.8,Z.visible=!1,d.add(Z),Z},n.balloonMesh=C=>(s.ball(.3,{at:[0,.95,0],sc:[1,1.18,1],c:C,m:En}).cone(.05,.07,{at:[0,.58,0],c:C}).cyl(.006,.006,.58,{at:[0,.3,0],c:"#efe6d2",q:4}),s.mesh(t)),n.plane=()=>{s.flat([[0,.3],[.17,-.16],[0,-.1],[-.17,-.16]],.008,{rot:[-We/2,0,0],c:"#f7f0df",m:Re}).flat([[0,0],[.42,0],[.42,-.09]],.008,{at:[0,0,.15],rot:[0,We/2,0],c:"#d9cfb8",m:Re});let C=s.mesh(t);return C.scale.setScalar(1.7),C};let b=n.foot=new ve,x="#a92b24",y="#eadfc4",I="#3d567c";s.loft([[19,-.35,2,2],[14,-.35,1.95,1.95],[9,-.3,1.95,1.95],[6.6,-.25,1.72,1.75],[4.6,-.1,1.68,1.8],[3.2,.15,1.9,2],[2.15,.8,2.15,2.05],[1.72,2.1,2.3,1.8],[1.55,3.6,2.42,1.62],[1.42,4.9,2.36,1.48],[1.34,5.8,2,1.32],[1.3,6.4,1.25,1],[1.3,6.72,.04,.04]],{n:260,q:64,stitch:46,gauge:1.55,ground:.02,col:C=>C<6.4?y:C>20.2?x:Math.floor((C-6.4)/1.06)%2?y:x}),s.loft([[42,-.35,3.4,3.4],[16,-.35,3.25,3.25],[12.9,-.35,3.15,3.15]],{n:40,q:60,stitch:50,gauge:.5,col:()=>I}),s.loft([[15.4,-.35,3.3,3.3],[15.2,-.35,3.62,3.62],[13.6,-.35,3.66,3.66],[12.5,-.35,3.6,3.6],[12.3,-.35,3.3,3.3],[12.4,-.35,2,2]],{n:40,q:60,stitch:50,gauge:.8,col:C=>C>1.15&&C<1.35?"#c9a15a":"#5874a0"}),b.add(s.mesh(t)),s.ball(1.08,{at:[0,0,.1],sc:[1,.95,1.2],c:"#e3a184",m:k,q:36}).ball(.6,{at:[0,.42,.98],rot:[.35,0,0],sc:[1,.8,.42],c:"#ffe3d3",m:Re,q:24}).ring(1,.15,{at:[0,0,-.42],c:"#8f271f",m:de,k:5,q:36});for(let C=0;C<7;C++){let W=C*.9+.3;s.wire([[Kn(W)*.98,ze(W)*.95,-.35],[Kn(W)*1.25,ze(W)*1.2,-.05],[Kn(W+.3)*1.35,ze(W+.3)*1.15-.2,.3]],.035,{c:C%3?"#c23a30":y,m:k,q:5})}n.toe=s.mesh(t),n.toe.position.set(-.95,1.42,6.05),n.toe.rotation.y=-.12,b.add(n.toe),b.visible=!1,i.add(b),n.footT=-99,n.wakers=[[-8.6,4.7,1.32],[-10.6,2.9,1.32],[9.1,4.7,.92],[10.9,6.5,.92],[-14.9,6.5,.75],[16,2.9,.33],[-9.6,6.5,1.32],[12.1,2.9,.92]].map(([C,W,ot])=>{s.box(.58,.88,.07,{c:"#ffc268",m:jt,k:1.7,r:0}).ball(.15,{at:[0,-.12,.06],sc:[1,1.1,.2],c:"#20282b"});let B=s.mesh(t);return B.position.set(C,W,ot),B.visible=!1,i.add(B),B});let A=hi(64,64,C=>gn(C,"z",32,46,46,{align:"center",color:"#dcebe6",weight:1.5})),D=hi(64,64,C=>{C.fillStyle=C.strokeStyle="#ffe2a6",C.lineWidth=5,C.beginPath(),C.ellipse(22,48,11,8,-.4,0,7),C.fill(),C.beginPath(),C.moveTo(32,46),C.lineTo(34,12),C.quadraticCurveTo(50,20,48,34),C.stroke()}),O=[],L=(C,W)=>(ot,B)=>{let H=O.find(Z=>!Z.m.visible&&Z.k===W);if(!H){if(O.length>26)return;H={m:on(C,.42,.42,1.1),k:W},H.m.material.depthWrite=!1,H.m.renderOrder=7,i.add(H.m),O.push(H)}H.m.visible=!0,H.a=ot.clone(),H.t=B,H.s=Rt(B)};n.zed=L(A,"z"),n.note=L(D,"n");let z=150,G=new bs;{let C=new wn(1,1);G.index=C.index,G.setAttribute("position",C.attributes.position)}let J=new Li(new Float32Array(z*4),4),V=new Li(new Float32Array(z*4),4);G.setAttribute("a",J),G.setAttribute("c",V);let Q=new Ae(G,new Fe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a,c; varying vec4 k; varying vec2 u; void main(){ u=position.xy*2.; k=c; vec4 e=viewMatrix*vec4(a.xyz,1.); e.xy+=position.xy*a.w; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec4 k; varying vec2 u; void main(){ float r=length(u); float a=smoothstep(1.,.2,r)*k.a; gl_FragColor=vec4(k.rgb*(1.1-.4*u.y*-1.*.5),a); }"}));Q.frustumCulled=!1,Q.renderOrder=6,i.add(Q);let Y=[];n.puff=(C,W,ot,B={})=>{Y.length>=z&&Y.shift(),Y.push({x:C,y:W,z:ot,vx:B.vx||0,vy:B.vy??.5,vz:B.vz||0,s:B.s||.3,g:B.g??.5,a:B.a??.5,life:B.life||1.6,k:0,c:Sr(B.c||"#7f929a")})};let lt=0;return n.update=(C,W,ot,B)=>{n.picU(C);for(let[j,yt]of n.clay)j.visible=!yt.visible;mr.uTime.value=C;let H=Jh(n.testMs||ot);n.hh.forEach(j=>{j.rotation.z=-H/12*2*We}),n.mh.forEach(j=>{j.rotation.z=-(H%1)*2*We});let Z=H>4&&H<18?Zt((H-5.9)/1.7):H>=16.8&&H<18.5?1-Zt((H-16.8)/1.4):H>=18.5||H<4?0:1;n.dawn=Z,h.material.uniforms.uDawn.value=Z,u.children.forEach(j=>{j.material.uniforms.d.value=Z}),t.u.uAmb.value.setRGB(kt(.05,.2,Z),kt(.078,.19,Z),kt(.1,.21,Z)),t.u.uAmbLo.value.setRGB(kt(.018,.14,Z),kt(.028,.13,Z),kt(.036,.13,Z)),mr.uFogC.value.setRGB(kt(.018,.2,Z),kt(.05,.135,Z),kt(.064,.14,Z)),t.cols[0].setRGB(1,.6,.27).multiplyScalar(2.6*(1-.7*Z)*(.96+.04*ze(C*7))),n.sockShow+=(n.sockLen-n.sockShow)*(1-Math.exp(-W*.8));let pt=Sr("#b8352c"),it=Sr("#ecdfc2"),gt=n.outside;gt.begin();let re=Math.ceil(n.sockShow/.2),Ut=-5.05,Vt=cn(3)+1.18,ie=Vt-.1,rt=j=>j<.45?Vn(Ut+.12-j*.9,Vt+.02+.07*ze(j*7),.58):j<ie?Vn(Ut-.3-.03*(j-.45)+.028*j*ze(C*.8+j*.45)*(1-j/ie),Vt-(j-.45),.6+.02*j*ze(C*.6+j*.4)*(1-j/ie)+Zt(j/ie)*.9):Vn(Ut-.55-(j-ie)*.8,.2,1.5+.55*ze((j-ie)*1.5));for(let j=0;j<ic(re,104);j++){let yt=rt(j*.2),Wt=rt(ic((j+1.12)*.2,n.sockShow));gt.put(yt,yt.clone().lerp(Wt,.5),Wt,.215,.215,j%2?it:pt,de)}if(re>2){let j=rt(n.sockShow),yt=n.sockShow>ie?Vn(-.35,0,.3):Vn(-.02,-.2,.46);gt.put(j.clone(),j.clone().addScaledVector(yt,.4).add(Vn(0,-.04,0)),j.clone().add(yt),.235,.2,pt,de)}gt.end();let ct=C-n.footT,dt=n.foot;if(n.hush=0,n.shake=0,dt.visible=ct>=0&&ct<10.5,dt.visible){let j=ct<2.5?1-Math.pow(ct/2.5,2.2):0,yt=ct>7?Math.pow(Zt((ct-7)/3),1.2):0,Wt=ct-2.5,oe=Wt>0?Math.exp(-Wt*3.2)*ze(Wt*13)*.05:0;dt.position.set(B?-10.6:-3.1,34*ep(j,yt),4.4),dt.scale.set(1+oe,1-oe,1+oe),dt.rotation.set(-.3*j+.22*yt,B?.5:.42,0);let pe=ct>3.6&&ct<6.4?Zt((ct-3.6)*2)*Zt((6.4-ct)*2):0;if(n.toe.rotation.x=-.42*Mr(ze(ct*5.2))*pe,n.toe.rotation.z=.16*ze(ct*7)*pe,n.toe.position.y=1.42+.14*Mr(ze(ct*5.2))*pe,n.hush=Zt(ct*1.3)*(1-Zt((ct-9)/1.1)),n.shake=Wt>0?Math.exp(-Wt*2.1):0,Wt>0&&!n.landed){n.landed=1,n.boom=C;for(let U=0;U<40;U++){let Ie=U*.74;n.puff(dt.position.x+1.2+Kn(Ie)*3,.3+.6*Rt(U),dt.position.z+2+ze(Ie)*2.6,{vx:Kn(Ie)*4.2,vz:ze(Ie)*2,vy:.3,s:1.7,g:2.1,a:.3,life:3.4,c:"#6b858c"})}for(let U of Object.values(n.rooms)){U.jolt((Rt(U.f+U.s)-.5)*2+U.s*1.1);let Ie=U.group.getWorldPosition(Vn(0,0,0));for(let se=0;se<4;se++)n.puff(Ie.x+(se-1.5)*.9,Ie.y+2.75,1.2,{vy:-.75,vx:0,s:.1,g:.3,a:.4,life:1.7,c:"#d9cba8"})}}}else n.landed=0;let Dt=n.boom===void 0?99:C-n.boom;for(let j=0;j<5;j++){let yt=Dt-j*.07,Wt=yt>0&&yt<4?Math.exp(-yt*1.7)*ze(yt*15-j*.5):0;n.floors[j].position.x=np[j]+Wt*.045*(j+1),n.floors[j].position.y=cn(j)+Mr(Wt)*.05,n.floors[j].rotation.z=ip[j]+Wt*.006*(j+1)}n.wakers.forEach((j,yt)=>{j.visible=Dt>.7+yt*.33&&Dt<5.2+yt*.4});for(let j of O)if(j.m.visible){let yt=(C-j.t)/2.6;if(yt>1||yt<0){j.m.visible=!1;continue}j.m.position.set(j.a.x+.3*yt*(j.s>.5?1:.4)+.12*ze(yt*7+j.s*9),j.a.y+yt*1.05,j.a.z+.25),j.m.rotation.z=.3*ze(yt*5+j.s*9),j.m.scale.setScalar((.5+.7*yt)*(1-Zt((yt-.75)*4)))}lt+=W,lt>.45&&(lt=0,n.puff(4.5,cn(4)+6.25,-.4,{vx:.22,vy:.55,s:.35,g:.55,a:.26,life:4.2,c:"#5d727a"}));let vt=0;for(let j of[...Y]){if(j.k+=W,j.k>j.life){Y.splice(Y.indexOf(j),1);continue}let yt=Math.exp(-W*1.4);j.vx*=yt,j.vz*=yt,j.x+=j.vx*W,j.y+=j.vy*W,j.z+=j.vz*W;let Wt=j.k/j.life;J.setXYZW(vt,j.x,j.y,j.z,j.s+j.g*j.k),V.setXYZW(vt,j.c.r,j.c.g,j.c.b,j.a*(1-Wt)*ic(1,j.k*8)),vt++}G.instanceCount=vt,J.needsUpdate=V.needsUpdate=!0},n.knit=C=>{let W=Sr("#b8352c"),ot=Sr("#ecdfc2"),B=n.rooms.giant,H=B.act&&B.act[0],Z=B.hoses,pt=[Vn(-.75,H&&Mr(H.x+.75)<.3?.98:.56,H&&Mr(H.x+.75)<.3?.74:.2),Vn(-.95,.5,.92),Vn(-1.45,.17,.95),Vn(-1.78,.55,.72),Vn(-2,1.12,.6),Vn(-2.3,1.18,.58)],it=new Mi(pt);for(let gt=0;gt<17;gt++){let re=it.getPoint(gt/17),Ut=it.getPoint(ic(1,(gt+1.12)/17)),Vt=.2+.02*ze(gt*2+C);Z.put(re,re.clone().lerp(Ut,.5),Ut,Vt,Vt,gt%2?ot:W,de)}},n.cat=()=>{let C=new ve;return C.userData.make=W=>{let ot="#4a4750",B="#6a6570",H="#e9dcc4";s.ball(.25,{at:[0,.2,-.02],sc:[1.05,.92,1.2],c:ot,m:k}).ball(.15,{at:[0,.2,.2],sc:[1,1.1,.7],c:H,m:k}).ball(.19,{at:[0,.47,.14],sc:[1.12,.95,.95],c:ot,m:k}).ball(.085,{at:[0,.41,.3],sc:[1.3,.8,.7],c:H,m:k}).ball(.022,{at:[0,.44,.365],c:"#d98577"});for(let Z=0;Z<4;Z++)s.ring(.24-.012*Z,.022,{at:[0,.22,-.24+Z*.1],sc:[1.06,.92,1],c:B,m:k,q:18,arc:We});for(let Z of[-1,1]){s.cone(.075,.16,{at:[Z*.12,.65,.11],rot:[0,0,Z*-.2],c:ot,m:k,q:8}).cone(.045,.1,{at:[Z*.12,.645,.145],rot:[0,0,Z*-.2],c:"#d9a99c",m:k,q:6}).ball(.052,{at:[Z*.085,.5,.29],sc:[1,.85,.6],c:"#d8ef7c",m:jt,k:1.05}).box(.016,.062,.012,{at:[Z*.085,.5,.325],c:"#101010",r:0}).ball(.06,{at:[Z*.09,.05,.28],sc:[1,.7,1.2],c:H,m:k});for(let pt=0;pt<2;pt++)s.wire([[Z*.07,.42,.34],[Z*.2,.43-.03*pt,.33],[Z*.3,.42-.06*pt,.28]],.005,{c:"#fff6e0",q:3,seg:5})}return s.wire([[0,.08,-.28],[.28,.06,-.3],[.4,.08,-.02],[.32,.07,.22]],.05,{c:ot,m:k,q:8}).ball(.055,{at:[.31,.07,.24],c:H,m:k}),C.add(s.mesh(W)),C},C},n}var st=(i,t)=>[i,t],rp={"giant-materials.js":st("knitting his jumper and socks","his jumper and socks"),"giant-body.js":st("shaping his arms and legs","his arms and legs"),"giant-face.js":st("giving the giant a face","his face"),"giant-rig.js":st("teaching the giant to walk","how he walks"),"giant-extras.js":st("tying his shoes and combing his hair","his shoes and hair"),"giant.js":st("putting the giant together","the giant"),"bake.mjs":st("making the giant light enough for phones","the giant"),"sdf.mjs":st("sculpting the giant","the giant"),"play.mjs":st("teaching the giant to act","how the giant acts"),"common.js":st("mixing colours for the giant","the giant"),"camera.js":st("looking for his best side","how the giant looks on screen"),"foot.js":st("measuring his feet","his feet")},Qh={"sim.js":st("working out how sneaking works","the rules of sneaking"),"route.js":st("planning the giant's way home","the way home"),"map.js":st("drawing the map of the city","the map of the city"),"geom.js":st("measuring the streets","the streets"),"landing.js":st("working out where a foot lands","where his foot lands"),"foot.js":st("making his feet land where you aim","his feet"),"camera.js":st("pointing the camera at the giant","the camera"),"input.js":st("making it work with a finger","how you play it with a finger"),"greybox.js":st("building a city out of grey boxes","the grey box city"),"population.mjs":st("sending pretend players across town","pretend players"),"players.mjs":st("sending pretend players across town","pretend players"),"frames.mjs":st("taking pictures of every step","pictures of his steps"),"framing.mjs":st("keeping the giant in the picture","the view of the giant"),"nights.mjs":st("trying the snowy night","the snowy night"),"moments.mjs":st("playing the best moments again","the best moments"),"sim.test.mjs":st("checking that the rules are fair","the rules"),"input.test.mjs":st("checking the buttons","the buttons"),"weather.js":st("making it snow","the snow and the storm"),"world.js":st("building the sleeping city","the sleeping city"),"ground.js":st("laying wet cobblestones","the streets"),"life.js":st("waking up the cats, dogs and trams","the cats and dogs"),"sky.js":st("painting the moon and the sky","the moon and the sky"),"city.js":st("building little houses","the little houses"),"home.js":st("building the giant's front door","the giant's home"),"hills.js":st("painting the hills","the hills"),"hero.js":st("building the very first street","the first street"),"windows.js":st("lighting the windows","the windows"),"flow.js":st("filling the canal","the canal"),"terrain.js":st("shaping the land","the land"),"arch.js":st("building houses, one by one","the houses"),"kit.js":st("cutting out doors and roofs","doors and roofs"),"bake.js":st("building houses, one by one","the houses"),"parts.js":st("cutting out doors and roofs","doors and roofs"),"parts2.js":st("cutting out doors and roofs","doors and roofs"),"post.js":st("adding mist and moonlight","the mist and moonlight"),"load.mjs":st("making the game start faster","how fast the game starts"),"common.js":st("mixing colours for the city","the colours"),"shots.mjs":st("taking pictures of the city","pictures of the city"),"game-shots.mjs":st("taking pictures of the city","pictures of the city"),"audio.js":st("giving every step a sound","the sounds"),"engine.js":st("giving every step a sound","the sounds"),"music.js":st("writing the tune his feet play","the tune"),"breath.js":st("recording the snoring","the snoring"),"bank.js":st("packing up the sounds","the sounds"),"effects.py":st("making thumps and yowls","thumps and yowls"),"instruments.py":st("building a tiny orchestra","the orchestra"),"capture.mjs":st("listening back","the sounds"),"audio-lab.js":st("trying new sounds","new sounds"),"hud.js":st("drawing the buttons","the buttons"),"css.js":st("tidying up the letters","the letters"),"cinema.js":st("filming the opening scene","the opening scene"),"mum-room.js":st("making Mum, who waits up at home","Mum's room"),"MUM.md":st("writing about the giant's mum","the page about Mum"),"note.js":st("writing Mum's cross little note","Mum's note"),"curfew.js":st("setting the giant's bedtime","his bedtime"),"hand.js":st("drawing the hand that shows you how to play","the hand that shows you how"),"zs.js":st("drawing sleepy little Zs","the sleepy Zs"),"wordmark.js":st("drawing the name of the game","the name of the game"),"lines.js":st("writing what sleepy neighbours mumble","what the neighbours mumble"),"bubbles.js":st("writing what sleepy neighbours mumble","what the neighbours mumble"),"postcard.js":st("making a postcard to send to friends","the postcard"),"hush.js":st("drawing the hush after a quiet step","the hush"),"paper.js":st("cutting out paper","the paper"),"ink.js":st("mixing the ink","the ink"),"ui-icons.mjs":st("drawing the little pictures","the little pictures"),"index.html":st("building the front page","the front page"),"arcade.mjs":st("building a place for judges to play","the place where judges play"),"play.mjs":st("playing the game","the game"),"truth.mjs":st("checking that the game never lies","whether the game tells the truth"),"truth-page.mjs":st("checking that the game never lies","whether the game tells the truth"),"TRUTH.md":st("writing down every lie the game told","the list of lies"),"memory.mjs":st("checking the game does not get tired","whether the game gets tired"),"MEMORY.md":st("writing down what makes the game tired","the list"),"lossy.mjs":st("playing on a terrible phone line","the game on a bad phone line"),"LOADING.md":st("writing down what can go wrong","the list"),"bots.mjs":st("winding up robot players","the robot players"),"lib.mjs":st("winding up robot players","the robot players"),"fetch.js":st("making sure the game always opens","how the game opens"),"prove.mjs":st("checking the robot players","the robot players"),"HOWTO.md":st("writing the rules for the judges","the rules for the judges"),"DESIGN.md":st("writing the big plan","the big plan"),"PROGRESS.md":st("writing the diary of the night","the diary"),"release.mjs":st("putting the game out for everyone","the finished game"),"publish.sh":st("putting the game out for everyone","the finished game"),"walk.mjs":st("walking the giant through town","the giant's walk"),"live.mjs":st("trying the game on a phone","the game on a phone"),"tally.mjs":st("counting the judges' points","the points"),"people.json":st("inviting the judges","the guest list"),"BRIEF.md":st("writing to the judges","the letter to the judges"),"serve.mjs":st("opening the front door","the front door"),"events.jsonl":st("reading the house diary","the house diary"),"stage.js":st("teaching us all to walk about","this house"),"puppets.js":st("sewing the animals you see","the animals"),"rooms.js":st("decorating our rooms","our rooms"),"craft.js":st("mixing paint for this house","the paint"),"story.js":st("writing these words","these words"),"plain.js":st("writing these words","these words"),"signs.js":st("painting the signs","the signs"),"gifts.js":st("wrapping presents","the presents"),"lettering.js":st("drawing the alphabet","the alphabet")},Kh={gameplay:st("working out how sneaking works","the rules of sneaking"),city:st("building the sleeping city","the city"),giant:st("making the giant","the giant"),sound:st("making music and noises","the music"),studio:st("fixing up this house","this house"),cinema:st("drawing the story","the story"),interface:st("testing the game","the game"),tester:st("playing the game","the game"),director:st("planning what comes next","the plan")},$_=new Set(["world.js","main.js","bubbles.js","index.html","letters.html"]),ap={"weather.js":st("making thunder roll","the thunder"),"city.js":st("making the city snore","the sounds of the city"),"say.mjs":st("writing a note","a note")},ss=i=>/^panel-/.test(i)?"The judges":i==="judge"?"A judge":i?i[0].toUpperCase()+i.slice(1):"";function J_(i,t){let e=i.file;return t==="giant"&&rp[e]?rp[e]:t==="sound"&&ap[e]?ap[e]:t==="studio"&&(!Qh[e]||$_.has(e))?Kh.studio:Qh[e]||Kh[t]||Kh.gameplay}function Aa(i,t,e){let n=e||ss(i.who),[s,r]=J_(i,t),a=ss(i.to).replace(/^(The|A) /,o=>o.toLowerCase());if(t==="tester")return{read:`${n}, an AI judge, reads the rules.`,search:`${n} looks around.`,write:`${n}, an AI judge, writes something down.`,edit:`${n}, an AI judge, writes something down.`,look:`${n}, an AI judge, takes a good look.`}[i.kind]||`${n}, an AI judge, plays the game.`;switch(i.kind){case"write":case"edit":return`${n} is ${s}.`;case"read":return`${n} is reading about ${r}.`;case"look":return t==="studio"?`${n} is checking how this house looks.`:`${n} is checking a picture of ${{sound:"a sound",giant:"the giant",city:"the city"}[t]||"the game"}.`;case"test":return`${n} makes sure nothing broke.`;case"run":return i.file&&Qh[i.file]?`${n} is trying out ${r}.`:`${n} is trying something out.`;case"search":return`${n} is looking for something.`;case"commit":return`${n} puts a finished piece on the shelf.`;case"wait":return t==="director"?`${n} waits for news from the others.`:`${n} is waiting for a turn.`;case"message":return a?`${n} sends ${a} a note.`:`${n} sends a note.`;case"spawn":return a?/^panel-|judge/.test(i.to)?`${n} invites AI judges to play.`:`${n} asks ${a} to come and help.`:`${n} asks for help.`;case"error":return`Oops. ${n} has to try that again.`;case"start":return`${n} starts work.`;case"finish":return`${n} is going to bed.`}return""}var jh={"03:45:23 juno":"Juno opens the house. One giant, one city, one night.","03:48:09 juno":"The computer is puffing. Three work, three nap, then they swap.","03:48:23 moss":"Moss starts painting a night sky. The moon goes in first.","03:48:26 fig":"Fig sharpens pencils to draw the name of the game.","03:48:30 moss":"Moss takes a nap so the computer can breathe.","03:48:50 fig":"Fig puts the pencils down for now.","03:48:59 tuck":"Tuck starts making a giant. Bones first, then the nose.","03:49:03 bramble":"Bramble draws a sleeping city for the giant to cross.","03:49:15 pip":"Pip tunes up. The giant's feet will play the music.","03:49:50 pip":"Pip takes a nap so the computer can breathe.","03:50:14 wren":"Wren builds the house you are looking at.","03:50:53 wren":"Now everything you see here happens because an AI really did it.","03:51:03 bramble":"Bramble gives Moss a map of the whole city.","03:53:54 bramble":"Bramble gives Tuck the rules: how a giant sneaks.","03:58:58 moss":"Moss reads the map. Then the moon goes up.","03:59:53 bramble":"You can play it now! The giant is still an egg with legs.","04:01:58 tuck":"The giant stands up! But he has only one trouser leg.","04:03:27 bramble":"Bramble can sneak the giant all the way home.","04:03:28 bramble":"Bramble asks Moss for a real city and bigger cats.","04:04:28 pip":"Pip builds a tiny orchestra.","04:05:27 tuck":"Now the giant fits on a phone. Same enormous nose.","04:08:15 pip":"Pip has made every noise, from thump to yowl.","04:09:27 wren":"Wren turns on the lights in this house.","04:09:49 fig":"Fig turns a sock into the letter T.","04:10:35 tuck":"Tuck teaches the giant to hide by pretending to be a tree.","04:11:10 tuck":"Tuck asks Bramble to keep the giant's funny face in the picture.","04:16:05 moss":"Moss lights up the city. 3,257 little houses, all asleep.","04:16:43 tuck":"Tuck sees the giant standing in the city for the first time.","04:17:03 tuck":"Tuck asks Moss to keep the giant's big toe sharp.","04:17:29 moss":"Moss gives Bramble the finished city.","04:21:02 pip":"Pip's music is in the game. Do not step on the cat.","04:22:20 tuck":"The giant is in the game! He sneaks, winces and says sorry.","04:24:19 fig":"Fig has drawn the name: Tiptoe. One letter is a sock.","04:24:25 juno":"Juno walks the giant through the city. The big toe steals the show.","04:26:46 fig":"Fig is stuck. The giant's mum needs the family nose.","04:26:54 moss":"Moss gives Fig a square with puddles, a bicycle and a cat.","04:27:28 fig":"Oh no. The giant starts the game standing on ten houses.","04:30:55 moss":"Moss gives Fig a cottage as big as a mountain.","04:31:29 pip":"Pip gives Bramble all the sounds.","04:32:08 fig":"Fig's opening scene plays. A cat saw everything.","04:32:11 bramble":"Bramble wants his worried face back in the picture.","04:36:23 bramble":"Now you can always see the giant's face.","04:47:35 fig":"Mum is real now: rollers, blanket, the nose and the look.","04:55:49 bramble":"Bramble finished a new map with more cats and dogs.","05:00:06 moss":"Get caught, and every window in town lights up.","05:06:53 fig":"Fig finished the opening scene, and Mum with her note.","05:07:33 moss":"Moss finished the city. 3,200 houses, all asleep.","05:10:20 otto":"Otto builds robots that will play the game.","05:11:28 bramble":"Bramble asks Moss for bigger cats and dogs.","05:13:15 bramble":"Bramble asks Moss to move a fence. It hides his feet.","05:23:09 bramble":"Now you choose the way home, and the score is fair.","05:27:27 moss":"Moss wants smoother cats and prettier hills.","05:37:14 otto":"Otto's robot walked the giant home in 34 taps.","05:38:04 wren":"Wren adds a swing for presents, and a doormat for guests.","05:43:22 juno":"Juno's robot blocked everyone for 16 minutes. Sorry!","05:58:44 wren":"Wren has swept the doorstep. Forty AI judges are coming.","06:06:56 otto":"Otto finished a place where the AI judges can play.","06:19:03 moss>":"Moss tells Bramble that Mum's room now opens sooner.","06:19:03 moss":"Moss finished the hills. They have a windmill and sheep.","06:23:40 juno":"The game is out in the world! Anyone can play it.","06:34:25 bramble":"The judges say: nobody can see how loud a foot will be.","06:35:29 bramble":"Bramble tells Moss how loud each step will be.","06:40:21 bramble":"Bramble tells Moss how loud each step will be.","06:40:22 bramble":"Bramble gives Tuck new moves: a twitch and a stumble.","06:46:46 moss":"Moss draws a ring that shows how loud a step will be.","06:52:31 bramble":"Now the giant wobbles longer, and dogs own up to barking.","06:53:12 fig":"Fifteen judges loved Mum. Now Fig gives the giant a bedtime.","07:06:18 moss":"Moss tells Bramble: he can stand on four houses. Nobody wakes!","07:08:34 fig":"Mum has five faces now. Angry neighbours come round too.","07:08:39 fig":"Fig tells Moss that two clocks in the game do not agree.","07:11:37 moss":"Moss finished the glow around loud steps, and a sunrise.","07:12:10 bramble":"Bramble wants snow on night two and thunder on night three.","07:13:20 bramble>moss":"Bramble asks Moss to make it snow.","07:13:20 bramble>pip":"Bramble asks Pip for the sound of thunder.","07:13:20 bramble>fig":"Bramble tells Fig that there will be more nights.","07:18:01 fig":"Fig tells Bramble: Mum's note promises snow, then a storm.","07:19:09 fig":"Fig finished Mum's five faces. Wake nobody and she is sleepy.","07:22:29 otto":"Otto's lie detector caught the game telling two lies.","07:22:29 otto>juno":"Otto finished checking if the game tells the truth.","07:23:01 moss":"Moss starts on the snow, and then a storm.","07:27:47 bramble":"Bramble gives Moss two new nights to paint: snow and storm.","07:27:48 bramble>moss":"Bramble gives Moss better feet. They land where you see them.","07:27:48 bramble>pip":"Bramble gives Pip two new nights to fill with sound.","07:27:49 bramble":"Bramble gives Fig a way to start the next night.","07:30:45 bramble":"An old copy of the rules came back by accident. Fixed!","07:38:05 tuck":"The giant shivers in the snow now, and has proper ears.","07:38:47 pip":"Snow must hush, thunder must roll, and Mum must snore.","07:41:20 pip":"Pip tells Otto how the storm sounds will arrive.","07:43:09 pip":"The computer is full. Pip has to wait.","07:45:31 moss":"Moss finished the snow and the storm.","07:46:56 otto":"Otto made sure the game always opens.","07:47:24 pip":"Pip is back, packing thunder and one very sweet snore.","08:03:55 bramble":"Bramble finished three nights. Even the dog holds his breath.","08:15:13 moss>":"Moss tells Bramble that his hair still pokes out of the picture.","08:15:13 moss":"Moss makes the washing fly about in the storm.","08:16:54 kit":"Kit moves in to make a film. Every bit will be the real game.","08:17:33 wren":"Wren tells Juno: the big sign on the roof is up.","08:31:49 wren":"Now anyone can follow what happens in this house.","08:41:26 kit":"Kit finds a hole in the wall of Mum's house.","08:43:14 bramble":"Bramble wants a rule so simple that a four year old gets it.","08:48:20 kit":"Kit finished the first cut of the film. Every bit is the real game.","08:50:04 moss":"Moss goes to mend the hole in the wall.","09:06:09 fig":"Fig gives Mum more time in the game. She has earned it.","09:07:27 fig":"Fig tells Bramble that the Zs will not change colour.","09:22:51 moss":"Moss tells Tuck about a white line on the giant's hair.","09:22:52 moss>bramble":"Moss tells Bramble that a rule is broken.","09:22:52 moss":"Mum's wall is whole again, with a hall behind the door.","09:23:24 bramble":"Bramble thanks Fig. The Zs work again.","09:28:26 kit":"Kit goes back to the film. The cat needs a better moment.","09:28:34 fig>moss":"Fig gives Moss the colours of Mum's wallpaper.","09:28:34 fig>pip":'Fig asks Pip to move a little "oop".',"09:28:35 fig":"Mum looks at his socks. He looks at her. Nobody speaks.","09:29:08 pip":'Pip moves one little "oop" a bit later.',"09:30:14 pip":"Pip asks Bramble where the giant yawns.","09:31:37 bramble":"Hide as a statue three times, and pigeons move into his hair.","08:04:19 moss":"Moss lights up the wire he is about to trip on.","07:58:39 pip":"Pip tells Otto where the newest sounds are.","07:58:40 bramble":"Bramble asks Moss to light up the wires he might trip on.","08:00:17 pip":"Pip finished the thunder. If nobody wakes, Mum snores in tune."},K_={"05:43:22 juno":"cat","07:22:29 otto":1,"07:30:45 bramble":"cat","05:00:06 moss":1,"06:23:40 juno":1,"04:32:08 fig":1,"04:01:58 tuck":1,"07:43:09 pip":"cat"},op=i=>i.type!=="handoff"&&K_[i.t.slice(11,19)+" "+i.who],j_=/[\/_=?{}()<>\[\]#]|\w\.\w|[a-z][A-Z]|\b(sim|state|event|events|commit|render|css|url|tests?|files?|cache|loader|seed|replay|params?|code|repo|build|script|frames?|fps|ms|bug|API|data|server|deploy|release|push|module|draw calls|triangles|units?)\b/i;function tu(i){let t=i.t.slice(11,19)+" "+i.who,e=ss(i.who),n=i.to?ss(i.to).replace(/^(The|A) /,a=>a.toLowerCase()):"",s=jh[t+">"+(i.to||"")]||i.type==="handoff"&&jh[t+">"]||jh[t];if(s)return s;let r=(String(i.text||"").split(/(?<=[.!?])\s+(?=[A-Z0-9])/)[0]||"").replace(/[.:;,]$/,"");return r.length>8&&r.length<74&&!j_.test(r)?n?`${e} to ${n}: ${r}.`:`${e}: ${r}.`:{start:`${e} starts work.`,done:`${e} finished a new piece of the game.`,handoff:`${e} made something for ${n}.`,blocked:`${e} is stuck and needs help.`,unblocked:`${e} is not stuck any more!`,bye:`${e} is going to bed.`}[i.type]||""}var Ra=[["03:59:00","01","bramble","The game is only grey boxes."],["04:01:30","02","bramble","A foot! And a city of boxes."],["04:15:30","03","tuck","The giant has a face."],["04:16:40","04","moss","The glow shows where his foot will land."],["04:24:30","05","tuck","He carries his shoes. He is sneaking home."],["05:06:53","07","fig","Mum waits up, and she writes it all down."],["05:07:33","08","moss","Wake people up, and the whole town lights up."],["05:09:00","10","moss","Big feet, small street."],["05:23:09","09","moss","A canal to step over."],["06:19:03","11","moss","A whole city to tiptoe across."],["07:11:20","12","bramble","A dog barks. Hold still!"],["07:11:37","13","moss","Sunrise. He is almost home."],["07:19:09","14","fig","Mum catches him at the door."],["07:45:10","16","tuck","He leans into the storm."],["07:45:31","15","moss","Now it snows."],["07:49:30","17","bramble","You choose where he steps."],["08:41:26","hole","kit","",{off:1,ring:[.505,.885,.085]}],["09:22:52","mended","moss","",{off:1}],["09:22:53","18","moss","Mum's house is whole again."],["09:28:35","19","fig","Mum looks at his socks."],["09:31:37","20","bramble","Pigeons move into his hair."]].map(([i,t,e,n,s])=>({ms:Date.parse("2026-12-29T"+i+"Z"),f:t,who:e,cap:n,...s})),Ca=(i,t,e)=>{let n=null;for(let s of Ra)s.who===i&&s.ms<=t+1500&&(!e||Math.abs(s.ms-t)<1500)&&(!e||!n)&&(n=s);return n},lp={wall:{from:"08:41:08",keep:["08:41:26 kit","08:50:04 moss","09:22:52 moss"],beats:[{to:"08:41:26",x:6,shot:"wide"},{to:"08:43:56",x:30,shot:"close",who:"kit",say:"Kit finds a hole in the wall of Mum's house.",pics:["hole"]},{to:"08:50:04",x:120,shot:"hall",say:"AI judges are still playing."},{to:"08:51:34",x:30,shot:"close",who:"moss",say:"Moss goes to mend it.",pics:["w1"]},{to:"09:22:52",x:450,shot:"close",who:"moss",say:"Moss works and works.",pics:["w2","w3","w4"]},{to:"09:23:02",x:3,shot:"close",who:"moss",say:"The wall is whole again!",pics:["mended"]},{to:"09:23:16",x:3,shot:"follow",say:"A tiny house for the roof."},{to:"09:23:25",x:3,shot:"board",say:"Now it is in the game."},{to:"09:23:31",x:3,shot:"wide"}]}};var{sin:Q_,cos:ty,PI:wr}=Math,cp=(i,t,e,n)=>i.cyl(.23,.23,.4,{at:[0,.24,0],c:t,m:jt,k:e,q:22}).cyl(.17,.23,.07,{at:[0,.47,0],c:t,m:jt,k:e*.8,q:22}).cyl(.19,.19,.1,{at:[0,.55,0],c:n,m:n==="#b18a52"?mt:Nt,q:22}).ring(.23,.018,{at:[0,.05,0],rot:[wr/2,0,0],c:"#dfeee6",q:24}).ring(.225,.014,{at:[0,.44,0],rot:[wr/2,0,0],c:"#dfeee6",q:24}),hp={tuck(i){for(let t=0;t<6;t++)i.cyl(.165,.165,.105,{at:[0,.66-t*.1,-.06],c:t%2?"#b8352c":"#ecdfc2",m:de,k:13,q:18});i.ball(.185,{at:[0,.15,-.03],c:"#ecdfc2",m:de,k:13}).ball(.17,{at:[0,.13,.15],sc:[1,.85,1.1],c:"#b8352c",m:de,k:13}).ball(.16,{at:[0,.125,.3],sc:[1,.85,1],c:"#ecdfc2",m:de,k:13}).ball(.085,{at:[-.03,.14,.44],c:"#e3a184",m:k}).ring(.17,.035,{at:[0,.72,-.06],rot:[wr/2,0,0],c:"#ecdfc2",m:de,k:13})},moss(i){cp(i,"#c98a35",.75,"#8b6632");for(let[t,e,n,s]of[[.05,.22,.2,.075],[-.11,.34,.17,.05],[.13,.38,.16,.04],[-.06,.12,.2,.045]])i.ball(s,{at:[t,e,n],c:"#ffe3a0",m:jt,k:4})},pip(i){cp(i,"#3d8c86",.6,"#b18a52");let t=(e,n,s)=>{for(let[r,a,o,l]of[[0,.5,1,0],[0,0,1.3,.8],[0,-.5,1,0]])i.box(o*s,.26*s,.05,{at:[e+r*s,n+a*s,.235],rot:[0,0,l],c:"#f7f0df",m:jt,k:1.3,r:.008})};t(-.06,.19,.17),t(.09,.35,.1)},bramble(i){i.cyl(.36,.4,.16,{at:[0,.1,0],c:"#98a29a",m:ke,q:9}).cyl(.33,.36,.03,{at:[0,.19,0],c:"#b3b9ab",m:ke,q:9}),i.ball(.12,{at:[-.02,.2,.07],sc:[.85,.2,1.35],c:"#d08e4c"});for(let t=0;t<5;t++)i.ball(.037-.003*t,{at:[-.1+t*.045,.205,-.12+.015*t*t*.5],sc:[1,.5,1],c:"#d08e4c"});for(let t=0;t<6;t++)i.ball(.07,{at:[ty(t*1.4)*.37,.07,Q_(t*1.4)*.37],sc:[1,.7,1],c:"#5f8042",m:k,q:7})},fig(i){i.box(.62,.17,.15,{at:[0,.66,0],c:"#d6a02e",m:k,r:.04}).box(.17,.4,.15,{at:[0,.45,0],c:"#d6a02e",m:k,r:.04});for(let t=0;t<3;t++)i.cyl(.125,.125,.08,{at:[0,.28-t*.075,0],c:t%2?"#ecdfc2":"#b8352c",m:de,k:13});i.ball(.13,{at:[0,.1,.02],c:"#ecdfc2",m:de,k:13}).ball(.12,{at:[0,.1,.16],sc:[1,.85,1.3],c:"#b8352c",m:de,k:13}).ball(.055,{at:[0,.1,.3],c:"#e3a184",m:k})},juno(i){i.cyl(.11,.11,.72,{at:[0,.16,0],rot:[0,0,wr/2],c:"#f0e4c8",m:Re,q:18});for(let t of[-1,1])i.cyl(.13,.13,.04,{at:[t*.37,.16,0],rot:[0,0,wr/2],c:"#a08470",m:mt,q:18}).ball(.05,{at:[t*.43,.16,0],c:"#c9a15a",m:Nt});i.cyl(.118,.118,.09,{at:[0,.16,0],rot:[0,0,wr/2],c:"#7b3b5a",m:k,q:18}).ball(.22,{at:[0,.43,0],sc:[1,1,.35],c:"#e9efdf",m:jt,k:1.35}).ball(.045,{at:[-.07,.48,.07],sc:[1,1,.3],c:"#bfcabb",m:jt,k:1}).ball(.03,{at:[.08,.4,.075],sc:[1,1,.3],c:"#bfcabb",m:jt,k:1})},wren(i){i.box(.42,.6,.28,{at:[0,.3,0],c:"#7a5a4c",m:Ce,r:.01});for(let t=0;t<3;t++)for(let e of[-1,1])i.box(.14,.14,.03,{at:[e*.1,.12+t*.19,.14],c:["#ffbf73","#f7a35e","#ffd08a"][t],m:jt,k:1.7,r:0});i.flat([[-.28,0],[.28,0],[.05,.26]],.34,{at:[0,.6,-.17],c:"#43565e",m:ke})},otto(i){i.box(.32,.32,.24,{at:[0,.34,0],c:"#4d9a8f",m:Nt,r:.04}).box(.27,.22,.23,{at:[0,.62,0],c:"#c9cfcc",m:Nt,r:.04}).cyl(.01,.01,.12,{at:[0,.78,0],c:"#8b6632"}).ball(.035,{at:[0,.85,0],c:"#ffb46a",m:jt,k:3});for(let t of[-1,1])i.ball(.045,{at:[t*.07,.64,.12],c:"#ffe0a0",m:jt,k:2.2}).box(.12,.2,.24,{at:[t*.09,.1,.03],c:t>0?"#b8352c":"#ecdfc2",m:k,r:.04}).cyl(.03,.03,.26,{at:[t*.21,.34,.03],rot:[.4,0,0],c:"#8d989b",m:Nt})},other(i){i.box(.6,.42,.05,{at:[0,.26,0],c:"#f3e9d0",m:Re}).flat([[-.3,.21],[.3,.21],[0,-.05]],.01,{at:[0,.26,.027],c:"#dccba4",m:Re}).ball(.06,{at:[0,.24,.045],sc:[1,1,.4],c:"#b4483a"})}},eu=(i,t)=>{let e=new Me;(hp[i]||hp.other)(e);let n=e.mesh(t);return n.scale.setScalar(1.6),n};var{sin:Ps,cos:Ls,PI:jn}=Math,rs=(i,t="#8a6038")=>i.cyl(.3,.32,.06,{at:[0,.03,0],c:t,m:mt,q:24}),ey={cottage(i){i.box(.56,.3,.36,{at:[0,.21,0],c:"#c2a884",m:Ce,r:.01}).box(.24,.42,.4,{at:[0,.27,.02],c:"#cdb48e",m:Ce,r:.01}),i.flat([[-.4,0],[.4,0],[.26,.2],[-.26,.2]],.46,{at:[0,.35,-.23],c:"#b98a45",m:k}).flat([[-.2,0],[.2,0],[0,.3]],.5,{at:[0,.46,-.23],c:"#c99a50",m:k}),i.box(.13,.26,.03,{at:[0,.19,.225],c:"#2f7f78",m:mt}).ball(.012,{at:[.04,.19,.245],c:"#e0b04e"});for(let t of[-1,1])i.box(.1,.1,.02,{at:[t*.2,.25,.185],c:"#ffd48a",m:jt,k:2.2,r:0}).ball(.05,{at:[t*.2,.12,.21],c:t>0?"#c8413a":"#7a5aa8",m:k}).ball(.05,{at:[t*.13,.1,.22],c:"#5f8a4a",m:k});i.box(.09,.22,.09,{at:[-.22,.62,-.05],c:"#a5493a",m:Ce}).box(.09,.2,.09,{at:[.24,.6,-.05],c:"#a5493a",m:Ce}),i.cyl(.3,.34,.06,{at:[0,.03,.03],c:"#5b7a4a",m:k,q:24})},snow(i){rs(i,"#5b4a63"),i.ball(.3,{at:[0,.36,0],c:"#8fc0d4",m:jt,k:.55}),i.box(.16,.16,.1,{at:[-.03,.3,.24],c:"#c4b79a"}).flat([[-.12,0],[.12,0],[0,.13]],.12,{at:[-.03,.38,.18],c:"#f4f8f6"}).box(.05,.05,.02,{at:[-.03,.3,.3],c:"#ffd48a",m:jt,k:2.4,r:0});for(let t=0;t<16;t++){let e=t*2.4,n=.25*Math.sqrt((t+1)/17);i.ball(.018,{at:[Ls(e)*n,.38+Ps(e)*n,.2+.08*(1-n*3)],c:"#ffffff",m:jt,k:1.6,q:6})}},mill(i){rs(i,"#5b7a4a"),i.cyl(.12,.2,.5,{at:[0,.3,0],c:"#d9cdb2"}).cone(.16,.18,{at:[0,.63,0],c:"#7a4a34"});for(let t=0;t<4;t++){let e=t*jn/2+.4;i.box(.09,.36,.015,{at:[Ls(e)*.2,.55+Ps(e)*.2,.2],rot:[0,0,e-jn/2],c:"#efe3c6"})}},horn(i){rs(i),i.box(.36,.16,.3,{at:[0,.14,0],c:"#6b3f26",m:mt}).cyl(.13,.13,.02,{at:[0,.23,.02],c:"#1b1b1d"}).spin([[.03,0],[.04,.1],[.08,.22],[.18,.34],[.32,.42]],{at:[-.04,.24,-.08],rot:[.85,0,0],c:"#e0b04e",m:Nt,q:26})},drum(i){rs(i),i.cyl(.27,.27,.3,{at:[0,.24,0],c:"#b8352c",q:28}).cyl(.275,.275,.02,{at:[0,.4,0],c:"#f4ead2",m:Re,q:28}).ring(.27,.02,{at:[0,.39,0],rot:[jn/2,0,0],c:"#e0b04e",m:Nt,q:28}).ring(.27,.02,{at:[0,.09,0],rot:[jn/2,0,0],c:"#e0b04e",m:Nt,q:28});for(let t=0;t<8;t++){let e=t*jn/4;i.box(.02,.3,.02,{at:[Ls(e)*.272,.24,Ps(e)*.272],rot:[0,-e,.25*(t%2?1:-1)],c:"#efe3c6"})}for(let t of[-1,1])i.cyl(.014,.014,.42,{at:[t*.1,.5,.05],rot:[.5,0,t*-.7],c:"#c49a62",m:mt}).ball(.035,{at:[t*-.03,.66,.15],c:"#efe3c6"})},bell(i){rs(i);for(let t of[-1,1])i.box(.05,.7,.05,{at:[t*.26,.38,0],c:"#8a6038",m:mt});i.box(.62,.06,.06,{at:[0,.74,0],c:"#8a6038",m:mt}).spin([[.05,.24],[.11,.2],[.14,.06],[.22,-.08],[.23,-.1]],{at:[0,.44,0],c:"#e0b04e",m:Nt,q:26}).ball(.05,{at:[0,.33,0],c:"#8b6632",m:Nt})},mum(i){i.box(.5,.2,.36,{at:[0,.14,0],c:"#a8332a",m:k,r:.06}).box(.48,.52,.14,{at:[0,.36,-.15],c:"#b8413a",m:k,r:.08});for(let t of[-1,1])i.box(.11,.26,.36,{at:[t*.24,.24,0],c:"#b8413a",m:k,r:.05});i.ball(.17,{at:[0,.34,.03],sc:[1,1.05,.8],c:"#6d3a55",m:de,k:12}).ball(.125,{at:[0,.56,.05],c:"#e3ab84",m:k}).ball(.045,{at:[0,.55,.18],c:"#d98a68",m:k});for(let t of[-1,1])i.ball(.02,{at:[t*.045,.595,.16],c:"#241a16"});for(let t=0;t<5;t++)i.cyl(.035,.035,.1,{at:[(t-2)*.058,.68-Math.abs(t-2)*.02,.04],rot:[0,0,jn/2],c:t%2?"#c98f8a":"#7a4a30",q:10});i.box(.3,.1,.3,{at:[0,.22,.1],rot:[.2,0,0],c:"#d6a02e",m:de,k:10,r:.04})},letter(i){rs(i),i.box(.44,.56,.02,{at:[0,.36,0],rot:[-.08,0,.05],c:"#f4ead2",m:Re});for(let t=0;t<4;t++)i.box(.3-.05*(t%2),.025,.01,{at:[-.02,.5-t*.08,.02+t*.007],rot:[-.08,0,.05],c:t?"#3a4a66":"#b8352c",r:0});for(let t of[-1,1])i.ball(.035,{at:[t*.025+.1,.17,.045],c:"#c8332a"});i.cone(.05,.07,{at:[.1,.125,.045],rot:[jn,0,0],c:"#c8332a",q:12})},step(i){i.cyl(.34,.37,.14,{at:[0,.07,0],c:"#98a29a",m:ke,q:9}),i.box(.07,.62,.07,{at:[0,.42,-.16],c:"#8a6038",m:mt});for(let[t,e,n]of[[.66,1,"#efdcae"],[.5,-1,"#d6a02e"]])i.flat([[-.2,-.06],[.14,-.06],[.24,0],[.14,.06],[-.2,.06]].map(([s,r])=>[s*e,r]).sort(()=>0),.03,{at:[0,t,-.11],c:n,m:mt});i.ball(.1,{at:[0,.15,.1],sc:[.8,.2,1.4],c:"#ffe0a0",m:jt,k:1.7});for(let t=0;t<4;t++)i.ball(.03,{at:[-.07+t*.045,.155,-.05+.01*t*t],sc:[1,.5,1],c:"#ffe0a0",m:jt,k:1.7,q:8})},nest(i){rs(i,"#6b4a34");for(let t=0;t<16;t++){let e=t*.8,n=.24+.03*(t%3);i.wire([[Ls(e)*n,.16+.03*(t%4),Ps(e)*n],[Ls(e+.5)*(n+.03),.2+.03*(t%3),Ps(e+.5)*(n+.03)],[Ls(e+1)*n,.15+.03*(t%4),Ps(e+1)*n]],.02,{c:["#a77c48","#8a6038","#c49a62"][t%3],m:mt,seg:5,q:5})}for(let[t,e,n]of[[-.1,.02,1],[.12,-.02,.85]])i.ball(.13*n,{at:[t,.32,e],c:"#8fa6b4",m:k}).ball(.085*n,{at:[t,.47*n+.04,e+.05],c:"#7d95a5",m:k}).cone(.02,.07,{at:[t,.47*n+.03,e+.14],rot:[jn/2,0,0],c:"#e0a04e",q:6}).ball(.015,{at:[t+.03,.49*n+.05,e+.12],c:"#15100e"})},camera(i){for(let t=0;t<3;t++){let e=t*2.09+.5;i.wire([[0,.36,0],[Ls(e)*.2,0,Ps(e)*.2]],.018,{c:"#8a6038",m:mt,seg:2})}i.box(.2,.2,.3,{at:[0,.46,0],c:"#3a4348",m:Nt}).cyl(.06,.08,.13,{at:[0,.46,.2],rot:[jn/2,0,0],c:"#b98f4b",m:Nt}).cyl(.055,.055,.02,{at:[0,.46,.27],rot:[jn/2,0,0],c:"#9ccfd4",m:jt,k:1.1});for(let t of[-.08,.08])i.ring(.1,.02,{at:[.1,.67,t],rot:[0,jn/2*.3,0],c:"#c8543f",m:Nt,q:20}).ring(.03,.015,{at:[.1,.67,t],rot:[0,jn/2*.3,0],c:"#c8543f",m:Nt,q:10})},robot(i){i.box(.3,.28,.2,{at:[0,.32,0],c:"#4d9a8f",m:Nt,r:.04}).box(.25,.2,.19,{at:[0,.58,0],c:"#c9cfcc",m:Nt,r:.04}).cyl(.01,.01,.1,{at:[0,.72,0],c:"#8b6632"}).ball(.032,{at:[0,.78,0],c:"#ffb46a",m:jt,k:3});for(let t of[-1,1])i.ball(.042,{at:[t*.06,.6,.1],c:"#ffe0a0",m:jt,k:2.2}).box(.11,.18,.2,{at:[t*.085,.09,.03],c:t>0?"#b8352c":"#ecdfc2",m:k,r:.04}).cyl(.028,.028,.24,{at:[t*.19,.32,.03],rot:[.4,0,0],c:"#8d989b",m:Nt})},house(i){i.box(.4,.52,.26,{at:[0,.26,0],c:"#7a5a4c",m:Ce,r:.01});for(let t=0;t<3;t++)for(let e of[-1,1])i.box(.13,.12,.03,{at:[e*.095,.1+t*.165,.13],c:["#ffbf73","#f7a35e","#ffd08a"][t],m:jt,k:1.7,r:0});i.flat([[-.26,0],[.26,0],[.05,.24]],.32,{at:[0,.52,-.16],c:"#43565e",m:ke})},globe(i){rs(i),i.ball(.24,{at:[0,.4,0],c:"#3f7f98",m:En});for(let[t,e,n]of[[-.08,.48,.2],[.1,.38,.2],[-.02,.3,.2],[.12,.52,.13]])i.ball(.09,{at:[t,e,n*.85],sc:[1.1,.8,.5],c:"#7f9a55",m:k});i.ring(.29,.015,{at:[0,.4,0],rot:[0,.5,0],c:"#e0b04e",m:Nt,q:30}).cyl(.02,.04,.12,{at:[0,.12,0],c:"#e0b04e",m:Nt})}},ny={moss:["cottage","mill","snow"],pip:["horn","bell","drum"],fig:["letter","mum"],bramble:["step","nest"],kit:["camera"],otto:["robot"],wren:["house"],juno:["globe"]},iy={"09:22:52 moss":"cottage","07:45:31 moss":"snow","06:19:03 moss":"mill","08:15:13 moss":"snow","05:07:33 moss":"cottage","09:28:35 fig":"mum","07:19:09 fig":"mum","05:06:53 fig":"mum","09:31:37 bramble":"nest","08:00:17 pip":"drum"},up=(i,t,e,n)=>{let s=new Me,r=ny[i]||["house"];return ey[iy[t]||r[e%r.length]](s),s.mesh(n)},fp=["juno","wren","pip","moss","bramble","fig","kit","otto"];var{sin:we,cos:nu,abs:Ia,PI:_n,min:hn,max:as}=Math,Qn=(i,t,e)=>new N(i,t,e),iu={juno:"director",bramble:"gameplay",moss:"city",tuck:"giant",pip:"sound",wren:"studio",fig:"cinema",otto:"interface"},su={gameplay:"gameplay",city:"city",giant:"giant",sound:"sound",studio:"studio",cinema:"cinema",interface:"cinema",tester:"interface"},sy={director:"quill",gameplay:"hammer",city:"paint",giant:"knit",sound:"bow",studio:"hammer",interface:"fix",cinema:"paint",tester:"play"},ry={director:"pull",gameplay:"bounce",city:"pull",giant:"crank",sound:"crank",studio:"hammer",interface:"crank",cinema:"crank",tester:"play"},dp={write:["work",0],edit:["work",5],read:["read",5],look:["look",5.5],search:["search",4],run:["run",0],test:["run",0],wait:["sip",0],message:["throw",1.7],spawn:["throw",1.7],commit:["cheer",1.6],error:["fumble",5],start:["wave",2.6],finish:["talk",2.5]},ay={work:"work",run:"run",read:"show",look:"show",search:"dig",sip:"front",throw:"front",cheer:"show",fumble:"show",talk:"front",think:"show",nap:"bed",tug:"work",bring:"lift",reach:"lift",aloft:"show",wave:"show",stretch:"bed"};var pp=10*6e4,sc=[{z:.72,y:0},{z:-.5,y:.48}],oy=.74,ly=["pad","book","cup","case","letter","lens"],rc=class{constructor(t,e){this.scene=t,this.W=e,this.actors=new Map,this.fly=[],this.jobs=[],this.cues=[],this.city=0,this.live=!1,this.pins=0,this.lines=0,this.pieceN=0,this.scores=[],this.roles={},this.parties=[],this.rows=[null,null],this.street={id:"street",group:new ve,light:e.night,hoses:e.streetHoses,s:1,w:99,st:{},X:n=>n,jolt(){},act:[]},t.add(this.street.group)}isGuest(t,e){if(iu[t])return!1;if((e||this.roles[t])==="judge"||/^panel-/.test(t))return!0;if(this.actors.has(t))return!1;let n=su[e||this.roles[t]]||"interface";return[...this.actors.values()].filter(s=>s.id===n).length>1}build(t,e,n,s,r,a){let o=new Ql(s,n.light,n.hoses,r);n.group.add(o.root),(n.act||=[]).push(o);let l={who:t,id:e,room:n,p:o,n:0,beats:[],cur:null,asleep:!1,last:0,open:null,tools:Yd(n.light,a),born:this.t||0,idle:Rt(r*99)*9};for(let c in l.tools)o.root.add(l.tools[c]);if(l.pic=new ve,l.picM=on(br(),1,1,.95),!a){l.needle2=l.tools.needle.clone(),o.root.add(l.needle2);let c=new Ae(new Yn(1.07,1.1,.03),n.light.mat),h=c.geometry.attributes.position.count;c.geometry.setAttribute("color",new Ye(new Float32Array(h*3).fill(.6),3)),c.geometry.setAttribute("aM",new Ye(new Float32Array(h*2).map((u,d)=>d%2?0:5),2)),c.geometry.setAttribute("aU",new Ye(new Float32Array(h*2),2)),c.position.z=-.022,l.pic.add(c,l.picM)}return l.pic.visible=!1,o.root.add(l.pic),l}actor(t,e){let n=this.actors.get(t);if(n)return n;e||=this.roles[t];let s=iu[t]||su[e]||"interface",r=[...this.actors.values()].filter(c=>c.id===s).length,a=this.W.rooms[s],o=(.13+t.split("").reduce((c,h)=>c*31+h.charCodeAt(0),7)%997/997)%1;n=this.build(t,s,a,Vh(t,e),o),n.n=r;let l=a.st.lift;return n.p.x=l[0],n.p.z=l[1],n.p.yaw=-l[2],a.open=1,this.actors.set(t,n),n}party(t){if(t.src==="say"&&!this.parties.some(r=>r.who===t.who&&!r.over)){let r=this.parties.find(a=>!a.over&&a.who.startsWith(t.who));r&&(t={...t,who:r.who})}let e=this.parties.find(r=>r.who===t.who&&!r.over);if(this.past||=new Set,!e&&t.kind!=="start"&&this.past.has(t.who))return;this.past.add(t.who),(!e||t.kind==="start"&&e.last&&t.ms-e.last>1e3&&e.scored)&&(e={who:t.who,cast:t.cast||[/^panel-/.test(t.who)?"Judge":t.who[0].toUpperCase()+t.who.slice(1)],members:null,state:"come",turn:0,last:t.ms,born:this.t||0},this.parties.push(e),this.live&&(this.arrive(e),this.cue(7,{fixed:()=>Qn(5,2,0),text:e.cast.length>1?"Five AI judges are here to play the game.":"An AI judge is here to play the game.",get over(){return e.inT&&e.inT+.7}},12,"door",t.who))),e.last=t.ms,t.cast&&!e.members&&(e.cast=t.cast);let n=this.live&&!this.mute;if(this.mute&&t.type==="done"&&e.members){e.over=1,e.state="out",e.row!==void 0&&(this.rows[e.row]=null);return}if(t.kind==="look"&&t.shot&&(e.frames||=[],Cs(t.shot,r=>{r.as>1.7&&r.as<1.86&&(e.frames.push(r),e.frames.length>10&&e.frames.shift())})),t.src==="say"){if(t.type==="done"){let r=[...String(t.text||"").matchAll(/([A-Z][A-Za-z'-]+)[\s:]+(\d{1,2}(?:\.\d+)?)(?![\d%])/g)].filter(l=>+l[2]<=10&&e.cast.includes(l[1])).map(l=>[l[1],l[2]]),a=/^\s*(\d{1,2}(?:\.\d+)?)\b[\s,:.-]*(.*)$/.exec(t.text||"");!r.length&&a&&+a[1]<=10&&(r.push([e.cast[0],a[1]]),e.quip=a[2]);let o=r.join("/");if(this.tallied||=new Set,r.length&&this.tallied.has(o))return;r.length?(this.tallied.add(o),e.scored=r,this.scores.push(...r.map(([l,c])=>({who:l,n:c}))),n?e.show=1:e.over=1):n&&e.members&&this.speak(e.members[0],t.text)}else n&&e.members&&this.speak(e.members[e.turn++%e.members.length],t.text);return}if(t.kind==="finish"){n?e.finished=this.t:e.over=1;return}if(t.kind==="look"&&t.shot&&(this.W.rooms.tester.showing=t.shot),!n||!e.members||!dp[t.kind]||["message","spawn","start","commit"].includes(t.kind))return;let s=e.members[e.turn++%e.members.length];s.beats=[{act:t.kind==="error"?"fumble":t.kind==="read"?"read":t.kind==="search"?"search":"play",dur:t.kind==="error"?5:4,cap:Aa(t,"tester",s.name0)}],t.kind==="error"&&(s.cur=null),this.cue(t.kind==="look"?4:2.2+Rt(t.ms%991),s,6,"hall",t.who)}speak(t,e){t.say={text:`${t.name0} has something to say.`,t0:this.t,dur:5.5},this.cue(6,t,6,"hall",t.who)}arrive(t,e){let n=t.cast.length;t.members=t.cast.map((r,a)=>{let o=r.split("").reduce((c,h)=>c*31+h.charCodeAt(0),11)%997/997,l=this.build(t.who+"/"+r,"tester",this.street,Vh(r,"judge"),o,ly);return l.guest=1,l.name0=r,l.i=a,l.p.root.scale.setScalar(n>1?oy:1),l.p.x=12.6+a*.75,l.p.z=.85+a%2*.22,l.tag=Jd(r),l.p.root.add(l.tag),l.tools.pad&&l.tools.pad.scale.setScalar(1.25),this.actors.set(l.who,l),l});let s=this.rows.indexOf(null);this.cut&&s>=0&&(this.rows[s]=t,t.row=s,t.state="in",this.W.rooms.tester.open=1,t.members.forEach((r,a)=>{this.into(r,this.W.rooms.tester),r.p.x=(a-(n-1)/2)*.82,r.p.z=sc[s].z,r.p.y=sc[s].z<-.12?sc[s].y:0}))}leave(t){let e=t.room.act;e.splice(e.indexOf(t.p),1),t.room.group.remove(t.p.root),t.p.root.traverse(n=>{n.isMesh&&n.geometry.dispose()}),this.actors.delete(t.who)}into(t,e){let n=t.room.act;n.splice(n.indexOf(t.p),1);let s=t.room.group.localToWorld(Qn(t.p.x,0,t.p.z)),r=e.group.worldToLocal(s);t.p.move(e.group,e.light,e.hoses),t.card&&(t.card.visible=!1),t.p.x=r.x,t.p.z=r.z,t.p.y=r.y,(e.act||=[]).push(t.p),t.room=e}world(t,e=1){return t.room.group.localToWorld(Qn(t.p.x,e,t.p.z))}hands(t,e=.25){let n=t.p.hands;t.p.root.updateMatrix();let s=n[0].position.clone().add(n[1].position).multiplyScalar(.5);return s.y+=e-.3,s.z+=.16,t.room.group.localToWorld(s.applyMatrix4(t.p.root.matrix))}cue(t,e,n,s,r){this.cut&&s==="follow"&&(this.flying=e),this.live&&!this.cut&&this.cues.push({score:t,at:e,dur:n,zoom:s,who:r,born:this.t})}get talking(){let t=0;for(let e of this.actors.values())e.say&&t++;return t}get busy(){return this.jobs.length+this.fly.length*.5+[...this.actors.values()].filter(t=>t.cur||t.beats.length).length*.34}event(t){t.role&&(this.roles[t.who]=t.role),t.kind==="spawn"&&t.to&&t.role&&(this.roles[t.to]=t.role);let e=t.src==="say";if(this.mute=e&&this.cut&&(t.type==="handoff"||!this.cut.has(t.t.slice(11,19)+" "+t.who)),this.isGuest(t.who,t.role)){this.party(t);return}if(t.kind==="finish"&&!this.actors.has(t.who))return;let n=this.actors.has(t.who),s=this.actor(t.who,t.role),r=this.live&&!this.mute;s.last=t.ms;let a=()=>{s.asleep&&(s.asleep=!1,s.cur=null,r&&!s.guest&&(s.beats=[{act:"stretch",dur:2.2,cap:`${ss(s.who)} is back at work.`}],this.cue(4,s,5,"close",s.who)))};if(r&&!n&&!s.guest&&(s.beats.push({act:"wave",dur:2.6,cap:`${ss(s.who)} starts work.`}),this.cue(6,s,6,"close",s.who)),e){t.type==="blocked"&&(s.blocked=1,this.calamity(s,1)),s.blocked&&(t.type==="unblocked"||t.type==="done")&&(s.blocked=0,this.calamity(s,0)),t.type==="bye"?s.asleep=!0:t.type!=="done"?a():s.asleep=!1,t.type==="done"&&!s.guest&&(this.pins++,this.finished(s,1,t)),t.type==="handoff"&&this.pins++;let c=t.type==="handoff"&&t.to&&this.actors.get(t.to),h=tu(t);if(!r){c&&c!==s&&!c.guest&&!s.guest&&this.present(s,c);return}let u=op(t),d=s.say&&s.say.big&&this.t-s.say.t0<s.say.dur?s.say:null;if(d&&!c)return;s.say={text:h,big:u,ms:t.ms,t0:this.t,dur:u?8.5:he(2.6+h.length*.06,4.2,7)},c&&c!==s&&!c.guest&&!s.guest?(this.jobs.filter(f=>!f.plane).length>3?this.present(s,c):this.jobs.push({from:s,to:c,k:0,phase:0,waiting:1,say:s.say}),s.say=d):(s.beats=s.beats.slice(-1),s.beats.unshift({act:t.type==="done"?"cheer":t.type==="blocked"?"tug":"talk",dur:t.type==="done"?2.8:4,cap:null}),s.cur=null,u==="cat"&&(this.calamity(s,1),s.catOff=this.t+9),this.cue(u?9:t.type==="note"||t.type==="start"?6:8,s,u||t.type==="blocked"?8:6.5,"close",t.who));return}if((t.kind==="ok"||t.kind==="error")&&(s.open&&s.open.n===t.n&&(s.open.shut=!0,s.open=null),t.kind==="ok"))return;if(t.kind==="finish"){s.asleep=!0,r&&s.beats.push({act:"talk",dur:2.6,cap:Aa(t,s.id)});return}if(t.kind==="think"){a();return}if(a(),s.id==="giant"&&(t.kind==="write"||t.kind==="edit")&&(this.lines+=t.add||2,this.W.sockLen=1.4+17*(1-Math.exp(-this.lines/5200))),t.kind==="commit"&&!s.guest&&this.finished(s,0,t),t.kind==="look"&&t.shot&&s.room.pin(t.shot),!r)return;let o=dp[t.kind];if(!o)return;let l={act:o[0],kind:t.kind,dur:o[1]||(t.kind==="write"?he(4+(t.add||0)/22,4.5,14):3),cap:Aa(t,s.id),shot:t.shot,n:t.n,born:this.t};if((t.kind==="run"||t.kind==="test"||t.kind==="wait")&&(l.hold=!0,s.open=l),t.kind==="error"?(s.beats.unshift(l),s.cur=null,this.cue(7,s,5.4,"close",s.who)):s.beats.push(l),s.beats.length>3&&s.beats.splice(0,s.beats.length-3),(t.kind==="message"||t.kind==="spawn")&&t.to&&this.jobs.filter(c=>c.plane).length<4){let c=this.actors.get(t.to),h={plane:!0,from:s,name:t.to,role:t.role,to:c,k:0,wait:1.1,text:Aa(t,s.id)};this.jobs.push(h),this.cue(6,{job:h},6.5,"plane",s.who)}t.kind==="look"&&t.shot?this.cue(4.5,s,6.5,"close",s.who):t.kind==="write"&&t.add>60?this.cue(3.5,s,7,"close",s.who):t.kind==="test"?this.cue(3,s,6,"close",s.who):this.cue(1+Rt(t.ms%997),s,6,"close",s.who)}present(t,e){let n=eu(t.who,e.room.light);this.scene.add(n),e.room.group.attach(n),n.userData.in=1,e.room.give(n),n.position.set(...n.userData.slot)}finished(t,e,n){let s=this.W,r=[];if(e&&t.who==="tuck"&&(r=s.nextGiant()),!r.length&&e){let m=up(t.who,n.t.slice(11,19)+" "+t.who,t.made=(t.made??-1)+1,s.night),v=fp.indexOf(t.who);m.position.set(-4.72+(v<0?7:v)*.655,0,0),m.rotation.y=.12,m.visible=!1,s.rail.add(m),r=[m],m.userData.show=()=>{t.onRail&&t.onRail!==m&&s.rail.remove(t.onRail),t.onRail=m}}if(!r.length){if(t.who!=="moss")return;r=[s.cityBit(this.city++,0)]}let a=()=>{for(let m of r)m.visible=!0,m.userData.show&&m.userData.show()};if(!this.live||this.mute||this.fly.length>4){a();return}let o=r[0],l=this.world(t,1.2),c=s.balloonMesh(["#c8543f","#4d9a8f","#e0b04e","#7c6aa8","#5f9aa0"][this.pieceN++%5]);this.scene.add(c),o.geometry.computeBoundingBox();let h=o.geometry.boundingBox,u=h.getCenter(Qn()),d=h.getSize(Qn()).length(),f=e?1.2/as(d,.3):1.5,p=new Ae(o.geometry,s.night.mat);p.scale.setScalar(f),p.position.copy(u).multiplyScalar(-f).add(Qn(0,e?-.5:-.22,0)),c.add(p),c.scale.setScalar(.01),o.parent.updateWorldMatrix(!0,!1);let _=o.parent.localToWorld(o.position.clone().add(u)),g={b:c,m:o,land:a,from:l.setZ(2.4),to:_,k:e?-2.9:0,dur:3+(_.y-l.y)*.13,big:e,S:e?1.3:.8};if(this.fly.push(g),e){let m=tu(n);this.cue(7.5,{fixed:()=>c.position.clone(),text:m,f:g,get over(){return g.hit&&g.hit+3}},14,"follow")}}calamity(t,e){let n=t.room;!n.light||t.guest||(n.flick=!!e,e&&!t.cat&&(t.cat=this.W.cat(),t.cat.userData.make(n.light),n.group.add(t.cat)),t.cat&&(t.catT=this.live?this.t:-99,t.catOn=!!e))}settle(t){this.live=!0;for(let e of[...this.actors.values()]){e.beats=[],t-e.last>pp&&(e.asleep=!0);let n=e.room.st[e.asleep?"bed":"show"];e.p.x=n[0],e.p.z=n[1]}this.W.sockShow=this.W.sockLen,this.parties=this.parties.filter(e=>!e.over&&t-e.last<20*6e4);for(let e of this.parties)this.arrive(e)}giftJob(t,e,n){let s=this.W,r=s.basket,a=cn(t.from.room.f),o=cn(t.to.room.f);t.k+=n;let l=this.near(t.from,"lift"),c=t.from.room.f===t.to.room.f;t.waiting&&(t.waiting=0,t.gift=eu(t.from.who,t.from.room.light),this.scene.add(t.gift),t.from.say={...t.say,t0:e},this.cue(10,{job:t},30,"gift",t.from.who),t.to.asleep&&(t.sleep=1));let h=t.gift,u=1.6,d=(g,m,v,T)=>h.position.set(kt(g.x,m.x,Zt(v)),kt(g.y,m.y,v)+T*4*v*(1-v),kt(g.z,m.z,Zt(v))),f=()=>r.localToWorld(Qn(0,.08,.12)),p=null,_=t.to.asleep;if(t.phase===0)p=a,t.from.force={act:l?"aloft":"bring",place:"lift"},h.position.copy(this.hands(t.from,l?.36:.1)),h.rotation.set(0,t.from.p.yaw+(l?.5*we(e*2):0),.1*we(e*5)),h.scale.setScalar(u*Zt(t.k*2.5)),l&&t.near===void 0&&(t.near=t.k),(l&&t.k-t.near>1.3&&(c||Ia(r.position.y-a)<.06)||t.k>9)&&(t.phase=1,t.k=0,t.a=h.position.clone());else if(t.phase===1)if(c){t.from.force={act:"throw",place:"lift"},t.to.force=_?null:{act:"reach",place:"lift"};let g=he((t.k-.55)/1.15);t.k<.55?h.position.copy(this.hands(t.from,.4)):(t.b||=h.position.clone(),d(t.b,_?this.bedside(t.to):this.hands(t.to),g,1),h.rotation.z=g*_n*2*-t.from.room.s),g>=1&&(t.phase=4,t.k=0,this.catch(t))}else{p=a;let g=he(t.k/.7);d(t.a,f(),g,.5),h.rotation.set(0,0,g*_n*2),g>=1&&(t.phase=2,t.k=0,s.basketV=-1.2,t.y0=r.position.y)}else if(t.phase===2){let g=Ia(t.from.room.f-t.to.room.f),m=he(1.7+g*.85,2.4,5),v=he((t.k-.9)/m),T=kt(a,o,Zt(v));t.from.force=t.k<3.4?{act:"wave",place:"wave"}:null,t.k>.9&&(r.position.y=T,s.basketV=0),p=t.k>.9?null:a,t.moving=v>0&&v<1,t.to.force=_||t.k<.9?null:{act:"reach",place:"lift"},r.rotation.z=.11*we(e*3.1)*(v<1?1:.4),h.position.copy(f()),h.rotation.set(0,.3*we(e*.9),r.rotation.z),h.material=v<.5?t.from.room.light.mat:t.to.room.light.mat,v>=1&&(_||this.near(t.to,"lift")||t.k>m+5)&&(t.phase=3,t.k=0,t.a=h.position.clone(),t.to.p.kick(1.2))}else if(t.phase===3){p=o,t.to.force=_?null:{act:"reach",place:"lift"};let g=he(t.k/.75);d(t.a,_?this.bedside(t.to):this.hands(t.to),g,.75),h.rotation.set(0,0,-g*_n*2*t.to.room.s),g>=1&&(t.phase=4,t.k=0,this.catch(t))}else t.phase===4?(p=o,_?t.k>2&&(t.phase=5,t.k=0):(t.to.force={act:"aloft",place:"show",cap:null},h.position.copy(this.hands(t.to,.36)),h.rotation.set(0,t.to.p.yaw+.7*we(e*1.6),.08*we(e*4)),h.scale.setScalar(u*1.1),t.k>3.3&&(t.phase=5,t.k=0))):(t.to.force=null,t.to.room.group.attach(h),h.userData.in=1,t.to.room.give(h),t.from.force=null,t.done=1);if(p!==null){let g=he((p-r.position.y)*3.4,-5,5);s.basketV=kt(s.basketV||0,g,hn(1,n*7)),r.position.y+=s.basketV*n}}catch(t){t.to.room.jolt(.9),t.to.asleep||t.to.p.kick(-3.2,-.6),t.gift.material=t.to.room.light.mat;let e=t.gift.position;for(let n=0;n<9;n++)this.W.puff(e.x,e.y,e.z+.2,{vx:nu(n*.7)*1.5,vy:we(n*.7)*1.1+.3,s:.1,g:.45,a:.35,life:.9,c:"#e9d5a4"})}bedside(t){let e=t.room.st.bed;return t.room.group.localToWorld(Qn(e[0]+t.room.s*.8,.05,e[1]+.7))}update(t,e,n){this.t=t,this.now=n;let s=this.W,r=s.hush>.3;for(let l of Object.values(s.rooms))l.want=0,l.info=null,l.hoses.begin();s.streetHoses.begin(),s.knit(t);let a=this.jobs.find(l=>!l.plane);s.basket.rotation.z*=1-hn(1,e*2),a&&!(r&&a.phase!==1&&a.phase!==3)&&this.giftJob(a,t,e);for(let l of this.jobs.filter(c=>c.plane)){if(l.k+=e,l.k<l.wait)continue;l.m||(l.m=s.plane(),this.scene.add(l.m),l.a=this.world(l.from,1.6).setZ(2));let c=this.actors.get(l.name),h=c?c.id:iu[l.name]||(this.roles[l.name]==="judge"?"tester":su[l.role]||"interface"),u=s.rooms[h],d=u.group.localToWorld(Qn(c&&!c.guest?c.p.x:0,1.2,.9)),f=(l.k-l.wait)/4.2,p=l.a.x*d.x>0?2.4:1,_=m=>{let v=Zt(m);return Qn(kt(l.a.x,d.x,v)+we(m*_n)*(l.a.x<0?1.1:-1.1)*p+.7*we(m*_n*2),kt(l.a.y,d.y,v)+we(m*_n)*.7+.22*we(m*14),kt(l.a.z,d.z,v)+we(m*_n)*2.4)};if(f>=1){this.scene.remove(l.m),l.done=1,u.jolt(.6),c&&!c.asleep&&!c.guest&&(c.beats.unshift({act:"read",dur:3,cap:`${ss(c.who)} reads the note.`}),c.p.kick(-1.6));continue}let g=_(f);l.m.position.copy(g),l.m.lookAt(_(f+.02)),l.m.rotateZ(.5*we(f*9)),l.puff=(l.puff||0)+e,l.puff>.11&&(l.puff=0,s.puff(g.x,g.y,g.z-.1,{vy:0,s:.07,g:.06,a:.5,life:1.5,c:"#e6dcc0"}))}this.jobs=this.jobs.filter(l=>!l.done);for(let l of this.fly){l.k+=e;let c=he(l.k/l.dur),h=l.from.x<0?-1:1,u=1.55*l.S;if(c<1)l.b.position.set(kt(l.from.x*(1-Zt(c*3.2)),l.to.x,Zt((c-.62)/.3))+.12*we(l.k*1.3),kt(l.from.y,l.to.y+u*(1-Zt((c-.86)/.14)),Zt((c-.1)*1.2)),2.6+we(c*_n)*.9-(2.6-l.to.z)*Zt((c-.8)/.2)),l.b.rotation.z=.11*we(l.k*1.7),l.b.scale.setScalar(Zt((l.k+(l.big?2.7:0))*2)*l.S);else{if(!l.hit){l.hit=t,l.land(),this.scene.remove(l.b),s.glee=t;for(let p=0;p<12;p++)s.puff(l.to.x,l.to.y,l.to.z+.5,{vx:nu(p*.55)*1.7,vy:.2+we(p*.55)*1.1,s:.2,g:.7,a:.4,life:1.2,c:"#e6d5a8"})}let d=t-l.hit,f=Math.exp(-d*4)*nu(d*20)*.5;l.m.scale.set(1+f*.4,1-f,1+f*.4),d>1.6&&(l.m.scale.setScalar(1),l.done=1)}}this.fly=this.fly.filter(l=>!l.done),s.rooms.director.cards.forEach((l,c)=>{l.visible=c<this.pins});let o=s.rooms.tester;if(o.showing&&o.showing!==o.shown){let l=o.shown=o.showing;Cs(l,c=>{o.screen.material.uniforms.m.value=c.t;let h=hn(2.3,1.3*c.as);o.screen.scale.set(h/2.3,hn(1,h/c.as/1.3),1)})}if(this.scores.length!==this.hung){this.hung=this.scores.length;for(let l of this.hungM||[])o.group.remove(l);this.hungM=this.scores.slice(-12).map((l,c)=>{let h=$d(l.n);h.scale.setScalar(.3);let u=-1.87+c*.34;return h.position.set(u,2.31+.045*Ia(u),1.24),h.rotation.z=(Rt(c+3)-.5)*.2,o.group.add(h),h})}for(let l of[...this.actors.values()])l.guest||this.act(l,t,e,n,r);this.guests(t,e,n,r);for(let l of Object.values(s.rooms))l.hoses.end(),l.update(t,e,l.info);s.streetHoses.end()}dream(t,e,n,s){if(!t.dreamG){if(!e)return;let u=t.dreamG=new ve;this.cloud||=Qd(),t.dreamC=on(this.cloud,1.75,1.26,.62),t.dreamP=on(br(),1,1,.6),t.dreamP.position.z=.03,u.add(t.dreamC,t.dreamP);for(let[d,f,p]of[[.36,-.72,.3],[.52,-.95,.17]]){let _=on(this.cloud,p,p*.8,.62);_.position.set(-t.room.s*d,f,.01),u.add(_)}t.room.group.add(u),t.dreamA=0}let r=(n+t.p.seed*23)%15,a=e&&r<10.5;if(a&&t.dreamA<.02){let u=Ca(t.who,this.now||0),d=f=>{if(!f.t)return;let p=Math.min(1.12/f.as,.72);t.dreamP.scale.set(p*f.as,p,1),t.dreamP.material.uniforms.m.value=f.t,t.dreamHas=1};if(u){let f=ns(u.f);d(f),f.t||f.done.then(d)}else t.room.lastPin&&Cs(t.room.lastPin,f=>{f.as>1.2&&f.as<2&&d(f)})}t.dreamA+=((a&&t.dreamHas?1:0)-t.dreamA)*hn(1,s*4);let o=t.dreamG,l=t.dreamA;if(o.visible=l>.03,!o.visible)return;o.position.set(he(t.p.x+t.room.s*.62,-t.room.w+.95,t.room.w-.95),2.02+.05*we(n*.9+t.p.seed*9),1.05);let c=Zt(l)*(1+.02*we(n*1.3));o.scale.setScalar(as(.01,c)),o.rotation.z=.03*we(n*.7+t.p.seed*5);let h=t.room.dimmed??1;t.dreamC.material.uniforms.k.value=.55*h,t.dreamP.material.uniforms.k.value=.72*h}near(t,e){let n=t.room.st[e];return Math.hypot(t.p.x-n[0],t.p.z-n[1])<.12}walk(t,e,n,s,r,a=1){let o=t.p,l=e-o.x,c=n-o.z,h=Math.hypot(l,c),u=1.9*(.6+.5*o.S.tempo)*a,d=h>.06&&!r&&o.q.up.x<.3;if(d){let f=hn(h,u*s);o.x+=l/h*f,o.z+=c/h*f,o.walk+=s*11*(.7+.4*o.S.tempo),o.walkA+=(1-o.walkA)*hn(1,s*9)}else o.walkA-=o.walkA*hn(1,s*9);return{d:h,yaw:d&&h>.3?kt(Math.atan2(l,c),0,.3):null}}turn(t,e,n){let s=e-t.yaw;for(;s>_n;)s-=2*_n;for(;s<-_n;)s+=2*_n;t.yaw+=s*hn(1,n*7)}reset(t){let e=t.q;for(let n of["lid","up","dy","roll","lean","hy","hp","ex","ey","sq","hr"])e[n].t=0}guests(t,e,n,s){let r=this.W.rooms.tester,a=0;for(let o of this.parties){let l=o.members;if(!l)continue;let c=l.length;if(o.state==="come"){o.spot=a++;let h=this.rows.indexOf(null);o.spot===0&&h>=0&&l[0].there&&(this.rows[h]=o,o.row=h,o.state="in",r.open=1,r.jolt(.5))}if(o.state==="in"){if(o.show&&l.every(h=>h.there)){o.show=0,o.shown=t;for(let h of l){let u=o.scored.find(d=>d[0]===h.name0);u&&(h.card=Kd(u[1],c>1?h.name0:""),h.card.visible=!1,h.p.root.add(h.card),h.raise=t+.5+h.i*.55),h.beats=[],h.cur=null}l[0].say={text:c>1?"The AI judges give the game points out of ten.":`${l[0].name0} gives the game ${o.scored[0][1]} out of ten.`,t0:t,dur:9},this.cue(9,l[0],9.5,"hall",o.who)}(o.shown&&t-o.shown>10||o.finished&&!o.show&&!o.shown&&t-o.finished>7||n-o.last>30*6e4)&&(o.state="out",this.rows[o.row]=null,o.over=1)}for(let h of[...l])this.guest(o,h,c,t,e,n,s);!o.inT&&o.state==="in"&&l.every(h=>h.room===r)&&(o.inT=t),l.length||(o.gone=1)}this.parties=this.parties.filter(o=>!o.gone)}guest(t,e,n,s,r,a,o){let l=e.p,c=this.W.rooms.tester,h=e.room===this.street,u="rest",d=0,f,p=0;if(e.last=t.last,e.there=!1,t.state==="come")f=this.walk(e,5.8+t.spot*3.6+e.i*.66,.8+e.i%2*.24,r,o,1.5),e.there=f.d<.1,d=f.yaw??-.7+.3*we(s*.5+e.i);else if(t.state==="in"&&h)f=this.walk(e,5.2,.7,r,o,1.5),d=f.yaw??-1.4,p=l.x<5.9?.16:0,f.d<.12&&this.into(e,c);else if(t.state==="in"){c.want=1;let M=sc[t.row],E=n>1?(e.i-(n-1)/2)*.82:0;f=this.walk(e,E,M.z,r,o,1.4),e.there=f.d<.1,p=l.z<-.12?M.y:0,d=f.yaw??-E*.1;let b=e.cur;b&&(b.k+=r,b.k>b.dur&&(e.cur=null)),!e.cur&&e.beats.length&&e.there&&(e.cur=e.beats.shift(),e.cur.k=0),e.there&&(u=e.card&&s>e.raise?"score":t.shown?"cheer":e.cur?e.cur.act:"play"),e.capt=e.cur&&e.cur.k<3&&!t.shown?e.cur.cap:null}else if(!h)c.want=as(c.want,.9),e.card&&(e.card.visible=!1),e.capt=null,f=this.walk(e,2.6,.7,r,o,1.5),d=f.yaw??1,p=l.z<-.12?.48:0,f.d<.12&&this.into(e,this.street);else if(f=this.walk(e,14,1.8+e.i%2*.3,r,o,1.6),d=f.yaw??1.5,f.d<.2){this.leave(e),t.members.splice(t.members.indexOf(e),1);return}l.y+=(p-l.y)*hn(1,r*9),this.turn(l,d,r),this.reset(l),o&&(u="hold");let _=(wa[u]||wa.play)(l,s+l.seed*9,e.cur?e.cur.k:s-(t.shown||0)+e.i)||{};l.wide+=((_.wide||0)-l.wide)*hn(1,r*10);let g=!e.there&&!o||t.state==="come";g&&(l.hand(0,-.1,-.78,.1),l.q.roll.t=.06),l.cap.visible=!1,l.update(r,s),this.props(e,_,s,r),_.crash&&e.cur&&!e.cur.broke&&(e.cur.broke=1,c.crash(s,l.x,hn(1.1,l.z+.4)));let m=e.tools.case;m.visible=g||t.row!==1,g?(m.position.copy(l.hands[0].position),m.rotation.set(0,_n/2*.8,.1*we(l.walk))):(m.position.set(.42,.22,-.25),m.rotation.set(0,.5,0));let v=e.tools.pad.visible,T=e.card&&u==="score";if(e.tag.visible=!T&&(n>1||e.there),v?(e.tag.position.copy(e.tools.pad.position),e.tag.position.z+=.13,e.tag.position.y-=.05,e.tag.rotation.copy(e.tools.pad.rotation),e.tag.rotation.x=-.12):(e.tag.position.set(0,l.S.hip+l.S.sh[1]*.55,.5),e.tag.rotation.set(-.1,0,0),e.tag.visible&&=u!=="fumble"&&u!=="read"),e.card&&(e.card.visible=T,T)){let M=Zt((s-e.raise)*3.5);e.card.position.copy(l.hands[0].position).add(l.hands[1].position).multiplyScalar(.5),e.card.position.z+=.14,e.card.position.y+=.2-.3*(1-M),e.card.rotation.set(-.08,0,.06*we(s*2.1+e.i)),e.card.scale.setScalar(as(.01,M)*(1+.05*we(s*5+e.i)))}}act(t,e,n,s,r){t.catOff&&e>t.catOff&&(t.catOff=0,t.blocked||this.calamity(t,0));let a=t.p,o=t.room,l=a.q;!t.asleep&&s-t.last>pp&&!(t.open&&t.cur===t.open)&&(t.asleep=!0);let c=!t.asleep||t.cur||t.beats.length||t.force;o.want=as(o.want,r?c?.8:.3:c?1:.68);let h=t.cur;if(h&&(h.k+=n,(h.hold?h.shut&&h.k>3||t.beats.length&&h.k>4||h.k>600:h.k>h.dur||t.beats.length&&h.act!=="fumble"&&h.k>as(2.2,h.dur*.5))&&(h=t.cur=null)),!h&&t.beats.length&&!t.force&&(h=t.cur=t.beats.shift(),h.k=0,h.act==="look")){let L=h.shot||o.lastPin;t.picM.material.uniforms.m.value=br(),t.pic.scale.set(1.3,.8,1),t.lookPic=null,L&&Cs(L,z=>{t.lookPic=z,t.pic.scale.set(...z.as>1.2?[1.5,1.5/z.as]:[1.15*z.as,1.15],1),t.picM.material.uniforms.m.value=z.t})}let u=t.who==="bramble"&&h&&h.act==="run",d=Math.floor((e+a.seed*40)/16),f=Rt(d*1.7+a.seed*31),p=t.force?t.force.act:h?h.act:t.asleep?r||f<.55?"nap":f<.8?"read":"sip":t.blocked?"tug":"think";t.blocked&&(p==="work"||p==="run")&&(p="tug");let _=t.force&&t.force.place||ay[p]||"show",g=Math.floor((e+t.idle)/7);if(p==="think"){let L=Rt(g+a.seed*9);t.id==="studio"&&L<.55?_="scope":L<.3?(p="sip",_="front"):L>.75&&(_="front")}t.id==="director"&&p==="work"&&h&&h.kind==="edit"&&(_="pin"),this.dream(t,p==="nap"&&!r,e,n),t.capt=h?h.cap:null,h&&h.cap&&h.kind&&h.kind!=="error"&&(t.lastCap=[h.cap,e]);let m=o.st[_],v=t.n?.75:0,T=he(m[0]+(o.st.show[0]>0?-v:v),-o.w+.35,o.w-.35),M=m[1]+(t.n?.25:0),E=0;if(u&&!t.force&&!r){let L=h.k*1.15,z=Math.floor(L),G=L-z,J=[0,1,2,3,2,1],V=Q=>o.X(.45-J[Q%6]*.58);if((t.onStone||Ia(a.x-V(0))<.15)&&(t.onStone=1,a.x=kt(V(z),V(z+1),Zt(G)),a.z=1.02,T=a.x,M=a.z,E=.09+4*G*(1-G)*.55,G<.12&&(l.sq.v-=n*40,!t.st0||t.st0!==z))){t.st0=z;let Q=this.world(t,.1);for(let Y=0;Y<4;Y++)this.W.puff(Q.x,Q.y,Q.z,{vx:(Y-1.5)*.7,vy:.15,s:.08,g:.4,a:.3,life:.7,c:"#d9c79c"})}}else t.onStone=0;let b=this.walk(t,T,M,n,r,t.force?1.5:1),x=b.d,y=b.yaw??m[2];b.yaw!==null&&!["bring","aloft"].includes(p)&&(p="rest"),this.turn(a,y,n);let I=E||(o.lift&&(_==="work"||_==="run"&&t.id==="studio")&&x<.3?o.lift:t.id==="giant"&&p==="work"&&x<.4?.2:0);E?a.y=E:a.y+=(I-a.y)*hn(1,n*9),this.reset(a);let A=p==="work"?_==="pin"?"pin":sy[t.id]:p==="run"?ry[t.id]:p;r&&!t.asleep&&(A="hold");let D=h?h.k:0,O=(wa[A]||wa.rest)(a,e+a.seed*3,D)||{};if(a.wide+=((O.wide||0)-a.wide)*hn(1,n*10),r&&!t.asleep&&(l.hy.t=he(Math.atan2(-2.9-this.world(t).x,5)-a.yaw,-.9,.9),l.ex.t=-.6,l.ey.t=.3),A==="nap"&&!a.S.upside&&(a.y+=((o.bed.visible?.2:0)-a.y)*hn(1,n*6)),a.cap.visible=A==="nap",this.W.boom&&e-this.W.boom<.1&&(l.dy.v+=3.4*n*10,l.sq.v+=2),a.update(n,e),this.props(t,O,e,n),O.crash&&!h.broke&&(h.broke=1,o.crash(e,a.x+we(a.yaw)*.5+.1,hn(1.12,a.z+.5)),o.jolt(.5)),t.id==="sound"&&(A==="bow"||A==="crank"&&p==="run")&&e-(t.noteT||0)>.55&&(t.noteT=e,this.W.note(this.world(t,1.7),e)),A==="nap"&&e-(t.zT||0)>1.5&&(t.zT=e,this.W.zed(t.room.group.localToWorld(Qn(a.x+.25,a.S.upside?1.6:a.y+1.25,a.z+.3)),e)),t.cat){let L=he((e-t.catT)*1.1),z=o.X,G=t.catOn,J=A==="tug"?as(0,we((e+a.seed*3)*.55*_n*2)):0,V=z(t.id==="giant"?.75:t.id==="cinema"?-.42:1.2),Q=t.id==="giant"?.55:t.id==="cinema"?0:(o.th||0)+.03;if(t.cat.visible=G||e-t.catT<4,G){t.cat.position.set(V,Q+(1-Zt(L))*1.8,t.id==="cinema"?-.05:.42),t.cat.rotation.set(0,o.s*.35+.12*we(e*.5),0);{let Y=Q?1.55:2.1;t.cat.scale.set(Y*(1-.16*J),Y*(1+.5*J+.025*we(e*1.6)),Y)}}else{let Y=(e-t.catT)/4;t.cat.position.set(kt(V,z(-2.4),Zt(Y)),Q*(1-Zt(Y*5))+Ia(we(e*7))*.04,.8),t.cat.rotation.y=o.s*_n/2,t.cat.scale.setScalar(1.75)}}(t.n===0||!o.info)&&(o.info={hit:O.hit&&!t.wasHit,playing:A==="bow",scoping:A==="think"&&_==="scope"&&x<.2,busy:p==="work",cranking:A==="crank"&&p==="run"&&x<.3,pulling:A==="pull"&&x<.3}),t.wasHit=O.hit,t.name=A}props(t,e,n,s){let r=t.p,a=r.hands,o=r.q;for(let c in t.tools)c!=="case"&&(t.tools[c].visible=!1);t.needle2&&(t.needle2.visible=!1),t.pic.visible=!1;let l=e.tool;if(l){let[c,h]=l;if(c==="picture"){t.pic.visible=!0,t.pic.position.copy(a[0].position).add(a[1].position).multiplyScalar(.5),t.pic.position.z+=.06;let u=r.S,d=r.y*0+r.body.position.y+u.neck[1]+(u.neckLen||0)+({moss:.5,juno:.3,rabbit:.8,pip:.62,fig:.66}[r.species]||.42)+t.pic.scale.y*.5;t.pic.position.y=as(t.pic.position.y+.1,hn(d,2.8-r.y-t.pic.scale.y*.5));for(let f of[0,1])o[f?"ry":"ly"].t=t.pic.position.y-t.pic.scale.y*.42,o[f?"rx":"lx"].t=(f?1:-1)*hn(t.pic.scale.x*.46,u.arm*1.05);t.pic.rotation.set(-.08,0,.06*we(n*1.1))}else{let u=t.tools[c];if(!u)return;u.visible=!0,h===3?(u.position.copy(a[0].position).add(a[1].position).multiplyScalar(.5),u.position.z+=c==="parcel"?.08:.04,u.rotation.set(c==="book"?.7:c==="pad"?-.5:0,c==="book"?_n:0,c==="pad"?-.5*(e.pad||0):0)):(u.position.copy(a[1].position),u.rotation.set(c==="hammer"?1.3-(a[1].position.y-.5)*1.5:c==="driver"?n*0:0,0,c==="driver"?n*9:0),h===2&&(t.needle2.visible=!0,t.needle2.position.copy(a[0].position),t.needle2.rotation.set(0,_n,0)))}}if(e.cup){let c=t.tools.cup,h=e.cup;c.visible=!0,c.position.set(h.x*r.S.arm,r.S.hip+r.S.sh[1]+h.y*r.S.arm,.62*r.S.arm+.3),c.rotation.set(we(h.r*.5)*.8,0,h.r*.7),c.scale.setScalar(2.1)}else t.tools.cup&&t.tools.cup.scale.setScalar(1);if(e.hit&&!t.wasHit){let c=r.root.localToWorld(a[1].position.clone().add(Qn(0,-.05,.3)));for(let h=0;h<4;h++)this.W.puff(c.x+(Rt(h+n)-.5)*.2,c.y,c.z,{vx:Rt(h*3+n)-.5,vy:.5,s:.08,g:.4,a:.4,life:.7,c:"#e6d5a8"})}}};var ac=class{constructor(){this.ev=[],this.i=0,this.seen=new Set}add(t){let e=!1;for(let n of t){if(this.seen.has(n))continue;let s;try{s=JSON.parse(n)}catch{continue}if(this.seen.add(n),s.ms=Date.parse(s.t),!s.ms||!s.who)continue;let r=this.ev;r.length&&r[r.length-1].ms>s.ms&&(e=!0),r.push(s)}if(e){let n=this.ev.slice(0,this.i),s=this.ev.slice(this.i).sort((r,a)=>r.ms-a.ms);this.ev=this.i?n.concat(s):s}}get next(){return this.i<this.ev.length?this.ev[this.i].ms:null}take(t,e){for(;this.i<this.ev.length&&this.ev[this.i].ms<=t;)e(this.ev[this.i++])}async load(t){if(t&&!window.STUDIO_BASE)try{return await new Promise((e,n)=>{let s=new EventSource(new URL("../live",Ta)),r=!0;s.addEventListener("history",a=>{this.add(JSON.parse(a.data)),r&&(r=!1,e())}),s.addEventListener("more",a=>this.add(JSON.parse(a.data))),s.onerror=()=>{r&&(s.close(),n(new Error("no live feed")))}}),!0}catch{}for(let e of["events.jsonl","activity.jsonl"]){let n=await fetch(Ta+e);n.ok&&this.add((await n.text()).split(`
`).filter(Boolean))}return this.ev.sort((e,n)=>e.ms-n.ms),!1}};var cy=/^(Juno|Bramble|Moss|Tuck|Pip|Wren|Fig|Otto|Kit)\b/,oc=(i,t)=>{let e=new Di(i);e.minFilter=pn,e.generateMipmaps=!1;let n=new Ae(new wn(i.width,i.height),new Fe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{m:{value:e},a:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float a; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(c.rgb,c.a*a); }"}));return n.position.z=t,n.renderOrder=t,n},Pa=i=>{i.material.uniforms.m.value.dispose(),i.material.dispose(),i.geometry.dispose()},lc=class{constructor(){this.scene=new Xi,this.cam=new Ki(0,1,1,0,-10,10),this.old=[],this.pgOld=[],this.text="",this.t=0,this.since=0,this.hung=0}size(t,e){this.w=t,this.h=e,this.wide=t>e,this.cam.right=t,this.cam.top=e,this.cam.updateProjectionMatrix(),this.k=Math.min(t/1080,e/1080)*(t>e?.78:1),this.timeKey=null,this.pg&&(this.pgOld.push(this.pg),this.pg=null),this.m&&(this.old.push(this.m),this.m=null)}strip(t,e){let n=this.k,s=(e?50:57)*n,r=Hd(zd(t),s,(e?960:880)*n),a=s*1.62,o=52*n,l=(e?32:40)*n,c=Math.max(...r.map(g=>Ln(g,s)))+o*2,h=(r.length-1)*a+s+l*2,u=18*n,d=document.createElement("canvas");d.width=Math.ceil(c+u*2),d.height=Math.ceil(h+u*2);let f=d.getContext("2d"),p=t.length,_=()=>{f.beginPath();let g=[],m=14;for(let v=0;v<=m;v++)g.push([u+c*v/m,u+Rt(v+p)*7*n]);for(let v=0;v<=5;v++)g.push([u+c-Rt(v+p+40)*9*n,u+h*(.06+.88*v/5)]);for(let v=0;v<=m;v++)g.push([u+c-c*v/m,u+h-Rt(v+p+80)*7*n]);for(let v=0;v<=5;v++)g.push([u+Rt(v+p+120)*9*n,u+h*(.94-.88*v/5)]);g.forEach((v,T)=>T?f.lineTo(...v):f.moveTo(...v)),f.closePath()};f.save(),f.shadowColor="rgba(2,8,12,.6)",f.shadowBlur=14*n,f.shadowOffsetY=6*n,f.fillStyle="#f3e7ca",_(),f.fill(),f.restore(),f.save(),_(),f.clip();for(let g=0;g<320;g++)f.fillStyle=g%2?"rgba(120,90,50,.045)":"rgba(255,255,255,.09)",f.fillRect(Rt(g)*d.width,Rt(g+500)*d.height,26*n*Rt(g+9),1.6*n);return f.restore(),r.forEach((g,m)=>{let v=u+l+s*.97+m*a,T=m?null:cy.exec(g),M=d.width/2-Ln(g,s)/2;T&&(gn(f,T[0],M,v,s,{color:"#b03226",weight:1.5,seed:3+p}),M+=Ln(g,s)-Ln(g.slice(T[0].length),s),g=g.slice(T[0].length)),gn(f,g,M,v,s,{color:"#2b2118",weight:1.34,seed:m+p})}),oc(d,3)}say(t,e,n){if(t===this.text)return;let s=this.text?Math.min(4.2,1.3+this.text.split(" ").length*.24):0;!e&&this.t-this.since<s||(this.text=t,this.since=this.t,this.m&&this.old.push(this.m),this.m=null,t&&(this.m=this.strip(t,n),this.m.userData.low=n,this.m.userData.t0=this.t,this.scene.add(this.m)))}get age(){return this.t-this.since}tag(t,e){let n=this.k;if(this.timeKey!==t+n&&(!this.timeT||this.t-this.timeT>.4||this.timeT>this.t)){this.timeT=this.t,this.timeKey=t+n;let s=this.tm,r=31*n,a=Ln(t,r)+56*n,o=68*n,l=document.createElement("canvas");l.width=Math.ceil(a),l.height=Math.ceil(o);let c=l.getContext("2d");Bi(c,a,o,"#cdb582",14*n,3),gn(c,t,a/2,46*n,r,{align:"center",color:"#3a2416",weight:1.36,seed:4}),this.tm=oc(l,4),s&&(this.scene.remove(s),this.tm.material.uniforms.a.value=s.material.uniforms.a.value,Pa(s)),this.scene.add(this.tm)}this.want=e}page(t,e){let n=this.k;if(!t){this.pg&&(this.pgOld.push(this.pg),this.pg=null);return}let s=t.p.as>=1.15?he(t.p.as,1.3,1.85):.95,r=t.p.as>=1.15?930*n:600*n,a=r/s;if(!this.pg||this.pg.key!==t.key||Math.abs(this.pg.ta-s)>.3){this.pg&&this.pgOld.push(this.pg);let l=34*n,c=16*n,h=document.createElement("canvas");h.width=Math.ceil(r+l*2),h.height=Math.ceil(a+l*2);let u=h.getContext("2d");u.shadowColor="rgba(2,8,12,.65)",u.shadowBlur=22*n,u.shadowOffsetY=9*n,u.fillStyle="#f3e7ca",u.beginPath(),u.roundRect(l-c,l-c,r+c*2,a+c*2,10*n),u.fill();let d=new ve,f=oc(h,5),p=new Ae(new wn(r,a),new Fe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},a:{value:1},c:{value:new xt(1,1)}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float a; uniform vec2 c; void main(){ vec2 q=(u-.5)*c+.5; q.y+=(1.-c.y)*.18; gl_FragColor=vec4(texture2D(m,q).rgb,a); }"}));p.renderOrder=6,d.add(f,p),this.scene.add(d),this.pg={key:t.key,ta:s,g:d,card:f,photo:p,t0:this.t,from:e||[this.w/2,this.h*.7],W:r,H:a}}let o=this.pg;if(o.tex!==t.p.t&&(o.tex=t.p.t,o.photo.material.uniforms.m.value=t.p.t,o.photo.material.uniforms.c.value.set(t.p.as>s?s/t.p.as:1,t.p.as>s?1:t.p.as/s),o.kick=this.t,o.ring&&(o.g.remove(o.ring),Pa(o.ring),o.ring=null),t.ring)){let l=Math.ceil(o.W*t.ring[2]*3),c=document.createElement("canvas");c.width=c.height=l;let h=c.getContext("2d");h.strokeStyle="#d8281c",h.lineCap="round",h.lineWidth=11*n,h.beginPath();for(let d=0;d<=60;d++){let f=d/60,p=-1.9+f*6.9,_=l*(.36+.035*Math.sin(p*2+1)+.03*f);h.lineTo(l/2+Math.cos(p)*_,l/2+Math.sin(p)*_*.92)}h.stroke();let u=oc(c,7);u.position.x=(t.ring[0]-.5)*o.W,u.position.y=(.5-t.ring[1])*o.H,o.ring=u,o.ringT=this.t,o.g.add(u)}}update(t){this.t+=t,this.hung+=((this.want||0)-this.hung)*Math.min(1,t*6);let e=this.k;if(this.tm&&(this.tm.position.x=this.w/2,this.tm.position.y=this.h-(this.wide?60:118)*e+(1-Zt(this.hung))*60*e,this.tm.material.uniforms.a.value=he(this.hung*1.2)),this.pg){let n=this.pg,s=he((this.t-n.t0)/.55),r=Zt(s),a=Math.exp(-(this.t-n.kick)*9)*.025,o=this.w*(this.wide?.7:.5),l=this.h*(this.wide?.56:.385);if(n.g.position.set(n.from[0]+(o-n.from[0])*r,n.from[1]+(l-n.from[1])*r+Math.sin(s*3.14)*40*e,0),n.g.scale.setScalar(.1+.9*r+.04*Math.sin(s*3.14)+(s>=1?a:0)),n.g.rotation.z=-.35*(1-r)+.012*Math.sin(this.t*.8),n.card.material.uniforms.a.value=n.photo.material.uniforms.a.value=he(s*4),n.ring){let c=Zt((this.t-n.ringT-.75)/.3);n.ring.material.uniforms.a.value=c,n.ring.scale.setScalar(1.9-.9*c+.05*Math.sin(this.t*5)*c)}}if(this.pgOld=this.pgOld.filter(n=>{n.out=(n.out||0)+t*4.5;let s=1-n.out;return n.g.position.y-=t*500*e,n.g.rotation.z-=t*.5,n.g.traverse(r=>{r.isMesh&&(r.material.uniforms.a.value=Math.max(0,s))}),s>0?!0:(this.scene.remove(n.g),Pa(n.card),n.photo.material.dispose(),n.photo.geometry.dispose(),n.ring&&Pa(n.ring),!1)}),this.m){let n=this.h*(this.wide?.115:this.m.userData.low||.155),s=he((this.t-this.m.userData.t0)/.38),r=.9+.1*Zt(s)+.035*Math.sin(s*3.14);this.m.position.x=this.w/2,this.m.position.y=n-(1-Zt(s))*60*e,this.m.rotation.z=-.012+.03*(1-Zt(s)),this.m.scale.setScalar(r),this.m.material.uniforms.a.value=s}this.old=this.old.filter(n=>{let s=n.material.uniforms.a;return s.value-=t*6,n.position.y+=t*60*e,s.value>0?!0:(this.scene.remove(n),Pa(n),!1)})}};var An=new URLSearchParams(location.search),uc=An.has("harness"),Er=An.has("replay")||!!window.STUDIO_BASE,hy=document.querySelector("canvas"),dn=new ql({canvas:hy,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:uc});dn.toneMapping=Zn;dn.outputColorSpace=gs;dn.autoClear=!1;var pu=new Xi,Ze=new Cn(24,1,1,400),Ne=sp(pu),ye=new rc(pu,Ne),di=new ac,ui=new lc,mp={director:["Juno","plans it all"],gameplay:["Bramble","makes the rules"],city:["Moss","builds the city"],giant:["Tuck","makes the giant"],sound:["Pip","makes the music"],studio:["Wren","built this house"],cinema:["Fig","tells the story"],interface:["",""],tester:["AI judges","play here","please wipe your feet"]};function lu(i,t,e,n){let s=Ne.rooms[i];s.plate&&s.group.remove(s.plate);let r=Wh(t,e,n);r.position.set(0,s.f?-.13:.02,1.78),s.group.add(r),s.plate=r,s.mini&&s.group.remove(s.mini),s.mini=Wh(t),s.mini.position.copy(r.position),s.mini.scale.setScalar(1.55),s.group.add(s.mini)}for(let i in mp)lu(i,...mp[i]);var ka=(i=0)=>new In(4,4,{type:Hn,samples:i}),hc=ka(4),Ua=ka(),xp=ka(),Fa=ka(),cu=ka(),mu=new Ae(new wn(2,2)),_p=new Xi,uy=new Ki(-1,1,1,-1,0,1);mu.frustumCulled=!1;_p.add(mu);var gu=i=>new Fe({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},d:{value:new xt},t:{value:0},dawn:{value:0},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D a,b,c; uniform vec2 d; uniform float t,dawn,asp; ${Ma} void main(){${i}}`}),ru=gu("vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.)*d; s+=min(texture2D(a,u+o).rgb,vec3(6.)); } s*=.25; float l=max(s.r,max(s.g,s.b)); gl_FragColor=vec4(s*smoothstep(.45,1.5,l),1.);"),ki=gu("vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)/14.); s+=texture2D(a,u+d*float(i)).rgb*k; w+=k; } gl_FragColor=vec4(s/w,1.);"),Tr=gu("float e=smoothstep(.36,.5,abs(u.y-.5)); vec3 s=texture2D(a,u).rgb; s=mix(s,texture2D(b,u).rgb*0.+s,0.); s+=texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.6; vec2 q=(u-.5); s*=1.-dot(q,q)*.62; s=s*1.12; s=(s*(2.51*s+.03))/(s*(2.43*s+.59)+.14); s=pow(clamp(s,0.,1.),vec3(1./2.2)); float l=dot(s,vec3(.3,.6,.1)); s=mix(s,s*vec3(.9,1.03,1.05),(1.-smoothstep(0.,.45,l))*(1.-dawn)); s+=(h1(vec3(gl_FragCoord.xy,floor(t*24.)))-.5)*.022; gl_FragColor=vec4(s,1.);"),La=(i,t)=>{mu.material=i,dn.setRenderTarget(t),dn.render(_p,uy)},un,fn;function yp(){let i=uc?1:Math.min(devicePixelRatio,An.has("q")?+An.get("q"):1.5);un=Math.round(innerWidth*i),fn=Math.round(innerHeight*i),dn.setPixelRatio(1),dn.setSize(un,fn,!1),hc.setSize(un,fn),Ua.setSize(un>>2,fn>>2),xp.setSize(un>>2,fn>>2),Fa.setSize(un>>4,fn>>4),cu.setSize(un>>4,fn>>4),Ze.aspect=un/fn,Ze.updateProjectionMatrix(),ui.size(un,fn);let t=un>fn;Ne.clock.position.set(t?-14:-4.6,t?-3:0,t?-7:-13),Ne.clock.visible=t,Ne.sky.material.uniforms.uMoonP.value.set(t?25:-8.2,t?6:-3.5),Ne.wide=t}addEventListener("resize",yp);yp();var zt={x:0,y:9,h:21,vx:0,vy:0,vh:0,cut:0,shot:{type:"wide",t0:0,dur:6},n:0},vp=()=>Ze.aspect<1?{x:0,y:9.95,h:hu(24.9,14/Ze.aspect)}:{x:0,y:10,h:24.4},hu=Math.max,au;function fy(i,t){let e=zt.shot,n=i-e.t0;ye.cues=ye.cues.filter(y=>!(y.at&&y.at.over&&i>y.at.over)&&i-y.born<(y.zoom==="follow"?9:y.zoom==="board"?25:7));let s=ye.cues.find(y=>y.zoom==="follow")||ye.cues.find(y=>y.zoom==="door")||ye.cues.find(y=>y.zoom==="board");if(Ne.hush>0&&e.type!=="sock")zt.shot={type:"sock",t0:i,dur:9};else if(s&&n>(e.type==="follow"||e.type==="board"||e.type==="gift"||e.score>8.8?e.dur:s.zoom==="door"?2.4:3.6))zt.shot={type:s.zoom,at:s.at,t0:i,dur:s.dur,score:8.8},ye.cues=ye.cues.filter(y=>y!==s);else if(n>e.dur||n>(e.type==="wide"||e.type==="roof"?3.4:4)&&e.type!=="sock"&&ye.cues.some(y=>y.score>(e.score||0)+2.5&&e.type!=="gift")){let y=(D,O)=>O==="hall"?"hall":D,I=D=>D.score-(y(D.at,D.zoom)===zt.seen1?6:y(D.at,D.zoom)===zt.seen2?3:0),A=ye.cues.sort((D,O)=>I(O)-I(D)||O.born-D.born)[0];zt.n++,e.at&&e.at.who&&(zt.seen2=zt.seen1,zt.seen1=y(e.at,e.type)),A&&I(A)>0&&(zt.n%4||A.score>6)?(zt.shot={type:A.zoom,at:A.at,t0:i,dur:hu(5,A.dur),score:A.score},ye.cues=ye.cues.filter(D=>D!==A&&D.at!==A.at)):zt.n%3&&zt.n>1&&(au=[...ye.actors.values()].filter(D=>!D.guest&&!D.asleep&&D!==zt.seen1&&D!==zt.seen2)).length?zt.shot={type:"close",at:au[Math.floor(Rt(zt.n*7.3)*au.length)],t0:i,dur:4.5,score:0}:zt.shot={type:zt.n%6===3&&Ne.giantN>0?"roof":"wide",t0:i,dur:4,score:0}}let r=zt.shot,a=vp(),o=Ze.aspect<1,l={...a},c=7,h=r.at&&r.at.job;r.at&&r.at.over&&i>r.at.over&&(r.dur=0),h&&(h.done||n>45)&&(r.dur=Math.min(r.dur,n+.6));let u=r.at&&(r.at.fixed?r.at.fixed():h?null:r.at.room?r.at.room.group.getWorldPosition(new N):null),d=o?5.5/Ze.aspect:7.2,f=0,p=0,_=zt.pg=(zt.pg||0)+((ui.pg?1:0)-(zt.pg||0))*Math.min(1,t*5),g=o?5/Ze.aspect:7.2;if(r.type==="close"&&r.at)l={x:kt(u.x,r.at.p.x+u.x,.16),y:u.y+1.42,h:g},f=o?kt(.1,.205,_):.06,p=o?0:.2*_;else if(r.type==="door")l={x:o?4.5:5.2,y:1.5,h:d*1.15};else if(r.type==="hall")l={x:2.7,y:1.75,h:g},f=o?kt(.1,.205,_):.06,p=o?0:.2*_;else if(r.type==="follow"){let y=Zt((u.y-cn(4)+1.5)/2.5);l={x:kt(u.x*.6,o?-2.45:-1.4,y),y:kt(u.y+.3,cn(4)+2.6,y),h:o?5.3/Ze.aspect:8.4}}else if(r.type==="gift"&&h.gift&&!h.done&&h.phase<5){let y=h.gift.position,I=h.from.room,A=h.to.room,D=I.f===A.f,O=L=>-L.s*2.35;l=D?{x:0,y:cn(I.f)+1.1,h:o?9.8/Ze.aspect:7.6}:h.phase<2?{x:O(I),y:cn(I.f)+1.2,h:o?5.7/Ze.aspect:7.4}:h.phase===2?{x:0,y:y.y+.5,h:o?5.7/Ze.aspect:7.4}:{x:O(A),y:cn(A.f)+1.2,h:o?5.7/Ze.aspect:7.4},f=o?.08:.05,zt.keep=l}else if(r.type==="gift")l=zt.keep||l;else if(r.type==="plane")if(h.m){let y=h.m.position;l={x:y.x*.75,y:y.y+.4,h:d*1.3},c=4.5,r.keep=l}else{let y=r.keep||h.from.room.group.getWorldPosition(new N);l={x:y.x,y:y.y+1.7,h:d}}else r.type==="sock"?l={x:a.x,y:a.y-.4,h:a.h*1.02}:r.type==="roof"?l={x:-2.2,y:cn(4)+3.1,h:d*1.1}:r.type==="board"?l={x:o?-2.66:-1.2,y:cn(4)+(o?5.15:5.2),h:o?5.75/Ze.aspect:10.4}:l.h*=1-.03*n/6;r.type!=="wide"&&r.type!=="sock"&&(l.y=hu(l.y,l.h*.5-(o?3.3:1.6)));for(let[y,I,A]of[["x","vx",l.x],["y","vy",l.y],["h","vh",l.h]])zt[I]+=((A-zt[y])*c-zt[I]*2*Math.sqrt(c))*t,zt[y]+=zt[I]*t;let m=zt.h/2/Math.tan(Ze.fov*Math.PI/360),v=.085*Math.sin(i*.13+1),T=.02+.035*Math.sin(i*.097),M=Ne.shake*.22;Ze.position.set(zt.x+Math.sin(v)*m+M*Math.sin(i*41),zt.y+Math.sin(T)*m+.1*Math.sin(i*.4)+M*Math.sin(i*53+1),Math.cos(v)*m+1),Ze.lookAt(zt.x+M*Math.sin(i*37),zt.y+M*Math.sin(i*47),0),Ze.updateMatrixWorld(),zt.lift=(zt.lift||0)+(f-(zt.lift||0))*Math.min(1,t*4),zt.side=(zt.side||0)+(p-(zt.side||0))*Math.min(1,t*4),Ze.setViewOffset(un,fn,zt.side*un,zt.lift*fn,un,fn);let E=r.at&&r.at.job,b=r.type==="hall"||r.type==="door"?Ne.rooms.tester:r.type==="close"&&r.at?r.at.room:r.type==="gift"&&E?E.phase<2?E.from.room:E.phase>2?E.to.room:null:r.type==="plane"&&E&&!E.m?E.from.room:null,x=["wide","roof","board","follow","sock"].includes(r.type);for(let y in Ne.rooms){let I=Ne.rooms[y],A=I.open&&(y!=="tester"||ye.parties.length);I.plate.scale.setScalar(Math.min(1.36,4.5/I.plate.userData.w)),I.dim=x?1:b?I===b?1:.2:.5,I.plate.visible=I===b&&!x&&_<.25&&!(r.pics&&!ui.pg),I.mini.visible=!!(r.type==="wide"&&zt.h>17&&A)}}var dy=i=>{let t=Jh(i),e=Math.floor(t*60+.01),n=Math.floor(e/60)%24;return`${n%12||12}:${String(e%60).padStart(2,"0")} ${n>=21||n<4?"at night":n<12?"in the morning":n<18?"in the afternoon":"in the evening"}`},bp=()=>[...ye.actors.values()].filter(i=>!i.guest);function py(i,t){if(i.pics){let o=i.pics,l=Math.min(o.length-1,Math.floor((t-i.t0-.35)/(i.len-.35)*o.length));if(l<0)return null;let c=Ra.find(u=>u.f===o[l]),h=ns(o[l]);return h.t?{key:i,p:h,ring:c&&c.ring}:zt.lastPage&&zt.lastPage.key===i?zt.lastPage:null}if(i.type!=="close"&&i.type!=="hall")return null;let e=i.at;if(i.type==="hall"||e&&e.guest){let o=ye.parties.find(l=>l.members&&l.frames&&l.frames.length&&l.members[0].room===Ne.rooms.tester);return o&&t-i.t0>.4?{key:i,p:o.frames[Math.floor(t/.8)%o.frames.length]}:null}if(!e)return null;let n=e.say&&t-e.say.t0<e.say.dur&&Ca(e.who,e.say.ms,!0);if(n){let o=ns(n.f);return o.t&&t-i.t0>.3?{key:n.f,p:o,ring:n.ring}:null}if(e.say)return null;let s=e.cur,r=e.lookPic;if(s&&s.act==="look"&&r&&(r.as>1.2&&r.as<1.95||r.as>.42&&r.as<.8))return s.k>.5?{key:s,p:r}:null;let a=s&&["write","edit","run","test"].includes(s.kind)&&Ca(e.who,Pe);if(a&&Pe-a.ms<50*6e4){let o=ns(a.f);return o.t&&s.k>.4?{key:a.f,p:o}:null}return null}function my(i,t){let e=zt.shot,n=e.at,s=n&&n.job,r=e.text||n&&n.text;!r&&s&&(r=s.plane?s.text:s.say&&s.say.text),!r&&n&&n.who&&(n.say&&i-n.say.t0<n.say.dur?r=n.say.text:r=n.capt||n.lastCap&&i-n.lastCap[1]<40&&n.lastCap[0]||(ui.text&&zt.toldA===n?ui.text:n.asleep?`${n.name0||n.who[0].toUpperCase()+n.who.slice(1)} is resting.`:n.guest?`${n.name0}, an AI judge, plays the game.`:`${n.who[0].toUpperCase()+n.who.slice(1)} is thinking.`)),!r&&e.type==="roof"&&(r=Ba?Ba.cap:""),zt.toldA=n;for(let l of ye.actors.values())l.say&&i-l.say.t0>l.say.dur&&(l.say=null);Ne.hush>.15&&(r=Ne.footT+2.6<i?"Shh! The giant is walking past.":"");let a=null;n&&n.p&&n.room&&(Ds.set(n.p.x,n.p.y+1.2,n.p.z+.5),n.room.group.localToWorld(Ds),Ds.project(Ze),a=[(Ds.x*.5+.5)*un,(Ds.y*.5+.5)*fn]);let o=Ne.hush>.15?null:py(e,i);zt.lastPage=o,ui.page(o,a),ui.say(r||"",e!==zt.saidFor,e.type==="sock"?.066:e.type==="board"||e.type==="roof"?.09:0),zt.saidFor=e,Ne.title(bp().length),ui.tag(dy(Pe)+(Er?zi>1?`, sped up ${zi} times`:", real speed":", live"),e.type!=="wide"&&zt.h<17&&!(Ze.aspect>1&&zt.y>cn(4)+2.2)?1:0),ui.update(t)}var Ba=null;function Mp(i,t,e){let n=null;for(let r of Ra)r.ms<=i&&!r.off&&(n=r);if(n===Ba||(Ba=n,!n))return;let s=r=>{r.t&&Ba===n&&Ne.showPic(r.t,e?-9:t)};return e||ye.cue(8.5,{fixed:()=>Ds,text:n.cap},5.2,"board"),ns(n.f).done.then(s)}var Ds=new N,fi=lp[An.get("cut")],uu=i=>Date.parse("2026-12-29T"+i+"Z"),cc=-1,Da=0;function gy(i){if(cc<0||Pe>=Da-1&&cc<fi.beats.length-1){let t=cc<0?uu(fi.from):Da,e=fi.beats[++cc];Pe=Math.max(Pe,t),Da=uu(e.to),zi=e.x;let n=e.shot==="follow"?ye.flying:e.shot==="board"?{fixed:()=>Ds}:e.who&&ye.actors.get(e.who);zt.shot={type:e.shot,at:n,text:e.say,pics:e.pics,len:(Da-t)/1e3/e.x,t0:rn,dur:1e9,score:99}}Pe=Math.min(Da,Pe+i*1e3*zi)}var Oa=[1,2,3,4,6,9,12,20,30,45,60,90,120,200,400,600,900],fc=Er&&!(+An.get("speed")>0),rn=0,Pe=0,Na=fc?4:0,ou=0,zi=fc?Oa[4]:+An.get("speed"),gp=0,xy=+(An.get("sock")||150),fu=An.has("sock")?xy:75;function _y(i){if(!fc||(ou+=i,ou<.16))return;ou=0;let t=di.next,e=t===null?0:t-Pe,n=ye.jobs.length||ye.talking||Ne.hush>.1,s=n?3:e>45e3?e/1100:ye.busy>2.4?6:ye.busy>1?12:30,r=Oa.findIndex(a=>a>=s);r<0&&(r=Oa.length-1),Na+=Math.sign(r-Na)*(Math.abs(r-Na)>4&&r<Na?2:1),zi=Oa[he(Na,0,Oa.length-1)]}function du(i){if(rn+=i,fi?gy(i):_y(i),!fi)if(Er){let e=di.next,n=Pe+i*1e3*zi;Pe=fc&&e!==null&&e>Pe&&n>e+1500?e:n,e===null&&(Pe=Math.min(Pe,wp+6e4),gp+=i,gp>25&&!uc&&location.reload())}else Pe=Date.now()-1500;Ne.speed(Er?zi>1?`sped up ${zi}x`:"real speed":"live now"),Mp(Pe,rn),di.take(Pe,e=>ye.event(e)),!fi&&rn>fu&&(Ne.footT=rn,fu=rn+(An.has("sock")?1e9:150)),Ne.update(rn,i,Pe,Ze.aspect>1),ye.update(rn,i,Pe);for(let e in Ne.rooms){let n=Ne.rooms[e];if(n.plate&&(n.plate.material.uniforms.k.value=.72,n.mini.material.uniforms.k.value=.45+.3*n.on),e==="interface"&&n.open&&!n.named){let s=[...ye.actors.values()].find(r=>r.room===n);s&&(n.named=1,lu(e,s.who[0].toUpperCase()+s.who.slice(1),"tests the game"))}if(e==="cinema"&&!n.pair){let s=bp().filter(r=>r.room===n);s.length>1&&(n.pair=1,lu(e,s.map(r=>r.who[0].toUpperCase()+r.who.slice(1)).join(" and "),"tell the story"))}}fy(rn,i),my(rn,i),dn.setRenderTarget(hc),dn.clear(),dn.render(pu,Ze),ru.uniforms.a.value=hc.texture,ru.uniforms.d.value.set(1/un,1/fn),La(ru,Ua);let t=(e,n,s,r)=>{ki.uniforms.a.value=e.texture,ki.uniforms.d.value.set(1/s,0),La(ki,n),ki.uniforms.a.value=n.texture,ki.uniforms.d.value.set(0,1/r),La(ki,e)};t(Ua,xp,un>>2,fn>>2),ki.uniforms.a.value=Ua.texture,ki.uniforms.d.value.set(0,0),La(ki,Fa),t(Fa,cu,un>>4,fn>>4),t(Fa,cu,un>>4,fn>>4),Tr.uniforms.a.value=hc.texture,Tr.uniforms.b.value=Ua.texture,Tr.uniforms.c.value=Fa.texture,Tr.uniforms.t.value=rn,Tr.uniforms.dawn.value=Ne.dawn,La(Tr,null),dn.render(ui.scene,ui.cam)}var yy=await di.load(!Er),Sp=di.ev[0]?.ms||Date.now(),wp=di.ev[di.ev.length-1]?.ms||Sp;Er?Pe=fi?uu(fi.from):An.has("from")?Date.parse(An.get("from")):An.has("last")?wp-An.get("last")*1e3:Sp:Pe=Date.now()-1500;for(let i of di.ev)i.role&&(ye.roles[i.kind==="spawn"?i.to:i.who]||=i.role);di.take(Pe,i=>ye.event(i));ye.settle(Pe);await Mp(Pe,0,!0);fi&&(ye.cut=new Set(fi.keep),await Promise.all([...fi.beats.flatMap(i=>i.pics||[]),...Ra.slice(-9).map(i=>i.f)].map(i=>ns(i).done)));for(let i=0;i<40;i++)Ne.update(rn,.03,Pe),ye.update(rn,.03,Pe),rn+=.03;fu+=rn;zt.shot.t0=rn;Object.assign(zt,vp());window.__studio={shot:i=>{zt.shot={dur:1e9,score:99,...i,t0:rn}},skip:i=>{Pe=Date.parse(i)},stage:ye,story:di,W:Ne,C:zt,step:(i=1/60,t=1)=>{for(let e=0;e<t;e++)du(i);return rn},cost:()=>{dn.info.autoReset=!1,dn.info.reset(),du(1/60);let i={calls:dn.info.render.calls,tris:dn.info.render.triangles};return dn.info.autoReset=!0,i},info:()=>({live:yy,t:rn,T:new Date(Pe).toISOString(),speed:zi,shot:zt.shot.type,events:di.ev.length,calls:dn.info.render.calls,tris:dn.info.render.triangles,actors:[...ye.actors.values()].map(i=>i.who+":"+i.name)})};document.body.dataset.ready=1;if(!uc){let i=performance.now(),t=An.has("fps")?1e3/An.get("fps")-2:0,e=n=>{if(requestAnimationFrame(e),n-i<t)return;let s=Math.min(.05,(n-i)/1e3);i=n,du(s)};requestAnimationFrame(e)}
