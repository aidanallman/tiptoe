/* Tiptoe studio, MIT. Includes three.js, MIT, threejs.org */
var Ou=0,Fl=1,Bu=2;var Jr=1,ku=2,Ks=3,Xi=0,wn=1,cn=2,ms=0,Qs=1,$r=2,Ol=3,Bl=4,zu=5;var gs=100,Gu=101,Hu=102,Vu=103,Wu=104,qu=200,Xu=201,Yu=202,Zu=203,kl=204,zl=205,Ju=206,$u=207,Ku=208,Qu=209,ju=210,tf=211,ef=212,nf=213,sf=214,io=0,so=1,ro=2,Bs=3,ao=4,oo=5,co=6,lo=7,Gl=0,rf=1,af=2,Xn=0,Hl=1,Vl=2,Wl=3,ql=4,Xl=5,Yl=6,Zl=7;var Jl=300,Li=301,Yi=302,Kr=303,Qr=304,ho=1e3,di=1001,uo=1002,Oe=1003,Go=1004;var $l=1005;var nn=1006,of=1007;var xs=1008;var Bn=1009,Kl=1010,Ql=1011,js=1012,Ho=1013,ri=1014,An=1015,kn=1016,Vo=1017,Wo=1018,_s=1020,jl=35902,th=35899,eh=1021,nh=1022,ai=1023,mi=1026,yi=1027,ih=1028,qo=1029,Zi=1030,Xo=1031;var Yo=1033,jr=33776,ta=33777,ea=33778,na=33779,Zo=35840,Jo=35841,$o=35842,Ko=35843,Qo=36196,jo=37492,tc=37496,ec=37488,nc=37489,ia=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,cc=37812,lc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,vc=36494,yc=36495,bc=36283,Mc=36284,sa=36285,Sc=36286;var Sr=2300,fo=2301,to=2302,Al=2303,Rl=2400,Cl=2401,Il=2402;var cf=3200;var sh=0,lf=1,Di="",Un="srgb",ls="srgb-linear",wr="linear",ye="srgb";var eo=7680;var hf=519,uf=512,ff=513,df=514,rh=515,pf=516,mf=517,ah=518,oh=519,gf=35044,ch=35048;var lh="300 es",Vn=2e3,Er=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=ks("canvas");return i.style.display="block",i}var au={},zs=null;function hh(...i){let t="THREE."+i.shift();zs?zs("log",t,...i):console.log(t,...i)}function _f(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=_f(i);let t="THREE."+i.shift();if(zs)zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=_f(i);let t="THREE."+i.shift();if(zs)zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in au||(au[t]=!0,Xt(...i))}function vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yf={[io]:io,[ro]:co,[ao]:ao,[Bs]:oo,[so]:so,[co]:ro,[lo]:lo,[oo]:Bs},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,po=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function ip(i,t){return(i%t+t)%t}function nl(i,t,e){return(1-e)*i+e*t}function wc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||c!==u||l!==d||h!==m){let g=c*u+l*d+h*m+f*_;g<0&&(u=-u,d=-d,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+_*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-o*d,t[e+2]=l*m+h*d+o*u-c*f,t[e+3]=h*m-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new U,ou=new Tn,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],E=s[4],M=s[7],T=s[2],y=s[5],x=s[8];return r[0]=a*_+o*v+c*T,r[3]=a*g+o*E+c*y,r[6]=a*p+o*M+c*x,r[1]=l*_+h*v+f*T,r[4]=l*g+h*E+f*y,r[7]=l*p+h*M+f*x,r[2]=u*_+d*v+m*T,r[5]=u*g+d*E+m*y,r[8]=u*p+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Kt,cu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var fe=ap();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=ks("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var cp=0,al=new U,_n=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=nn,a=xs,o=ai,c=Bn,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=tr(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Jl;_n.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(d+1)/2,T=(p+1)/2,y=(h+u)/4,x=(f+_)/4,b=(m+g)/4;return E>M&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Tr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=l*h,_=l*f;e[0]=u+_*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=l*h,_=l*f;e[0]=u-_*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,_=o*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,hp)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(n,Dn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(n,Dn)),Fi.normalize(),Aa.crossVectors(Dn,Fi),s[0]=Fi.x,s[4]=Aa.x,s[8]=Dn.x,s[1]=Fi.y,s[5]=Aa.y,s[9]=Dn.y,s[2]=Fi.z,s[6]=Aa.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],E=n[7],M=n[11],T=n[15],y=s[0],x=s[4],b=s[8],I=s[12],C=s[1],L=s[5],B=s[9],D=s[13],k=s[2],G=s[6],J=s[10],H=s[14],et=s[3],$=s[7],A=s[11],W=s[15];return r[0]=a*y+o*C+c*k+l*et,r[4]=a*x+o*L+c*G+l*$,r[8]=a*b+o*B+c*J+l*A,r[12]=a*I+o*D+c*H+l*W,r[1]=h*y+f*C+u*k+d*et,r[5]=h*x+f*L+u*G+d*$,r[9]=h*b+f*B+u*J+d*A,r[13]=h*I+f*D+u*H+d*W,r[2]=m*y+_*C+g*k+p*et,r[6]=m*x+_*L+g*G+p*$,r[10]=m*b+_*B+g*J+p*A,r[14]=m*I+_*D+g*H+p*W,r[3]=v*y+E*C+M*k+T*et,r[7]=v*x+E*L+M*G+T*$,r[11]=v*b+E*B+M*J+T*A,r[15]=v*I+E*D+M*H+T*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=c*d-l*u,E=o*d-l*f,M=o*u-c*f,T=a*d-l*h,y=a*u-c*h,x=a*f-o*h;return e*(_*v-g*E+p*M)-n*(m*v-g*T+p*y)+s*(m*E-_*T+p*x)-r*(m*M-_*y+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*o-n*a,E=e*c-s*a,M=e*l-r*a,T=n*c-s*o,y=n*l-r*o,x=s*l-r*c,b=h*_-f*m,I=h*g-u*m,C=h*p-d*m,L=f*g-u*_,B=f*p-d*_,D=u*p-d*g,k=v*D-E*B+M*L+T*C-y*I+x*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return t[0]=(o*D-c*B+l*L)*G,t[1]=(s*B-n*D-r*L)*G,t[2]=(_*x-g*y+p*T)*G,t[3]=(u*y-f*x-d*T)*G,t[4]=(c*C-a*D-l*I)*G,t[5]=(e*D-s*C+r*I)*G,t[6]=(g*M-m*x-p*E)*G,t[7]=(h*x-u*M+d*E)*G,t[8]=(a*B-o*C+l*b)*G,t[9]=(n*C-e*B-r*b)*G,t[10]=(m*y-_*M+p*v)*G,t[11]=(f*M-h*y-d*v)*G,t[12]=(o*I-a*L-c*b)*G,t[13]=(e*L-n*I+s*b)*G,t[14]=(_*E-m*T-g*v)*G,t[15]=(h*T-f*E+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,_=a*h,g=a*f,p=o*f,v=c*l,E=c*h,M=c*f,T=n.x,y=n.y,x=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+M)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(u+p))*y,s[6]=(g+v)*y,s[7]=0,s[8]=(m+E)*x,s[9]=(g-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),c=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let l=1/a,h=1/o,f=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Er)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===Vn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Er)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new U,ti=new be,lp=new U(0,0,0),hp=new U(1,1,1),Fi=new U,Aa=new U,Dn=new U,hu=new be,uu=new Tn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},up=0,fu=new U,Es=new Tn,Si=new be,Ra=new U,gr=new U,fp=new U,dp=new Tn,du=new U(1,0,0),pu=new U(0,1,0),mu=new U(0,0,1),gu={type:"added"},pp={type:"removed"},Ts={type:"childadded",child:null},ol={type:"childremoved",child:null},cl=!0,ll=!0,xi=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Wn,n=new Tn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Kt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=cl,this.matrixWorldAutoUpdate=ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(gr,Ra,this.up):Si.lookAt(Ra,gr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(Si),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll=t}};xi.DEFAULT_UP=new U(0,1,0);var Ae=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},is={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ip(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hl(a,r,t+1/3),this.g=hl(a,r,t),this.b=hl(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return fe.workingToColorSpace(xn.copy(this),t),Math.round(re(xn.r*255,0,255))*65536+Math.round(re(xn.g*255,0,255))*256+Math.round(re(xn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Un){fe.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(is),ei.s===0&&(ei.h=is.h),is.s===0&&(is.h=ei.h);let n=nl(ei.h,is.h,e),s=nl(ei.s,is.s,e),r=nl(ei.l,is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Zt;Zt.NAMES=bf;var zi=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new U,wi=new U,ul=new U,Ei=new U,As=new U,Rs=new U,xu=new U,fl=new U,dl=new U,pl=new U,ml=new _e,gl=new _e,xl=new _e,Rr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),wi.subVectors(n,e),ul.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(wi),c=ni.dot(ul),l=wi.dot(wi),h=wi.dot(ul),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),wi.subVectors(t,e),ni.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ni.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Rs.subVectors(r,n),fl.subVectors(t,n);let c=As.dot(fl),l=Rs.dot(fl);if(c<=0&&l<=0)return e.copy(n);dl.subVectors(t,s);let h=As.dot(dl),f=Rs.dot(dl);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(As,a);pl.subVectors(t,r);let d=As.dot(pl),m=Rs.dot(pl);if(m>=0&&d<=m)return e.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Rs,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return xu.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(xu,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xr),Ia.subVectors(this.max,xr),Cs.subVectors(t.a,xr),Is.subVectors(t.b,xr),Ps.subVectors(t.c,xr),!_l(gp,Cs,Is,Ps,Ia)))return!1;Oi.subVectors(Is,Cs),Bi.subVectors(Ps,Is),ss.subVectors(Cs,Ps);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];return _l(e,Cs,Is,Ps,Ia)?(Pa.crossVectors(Oi,Bi),e=[Pa.x,Pa.y,Pa.z],_l(e,Cs,Is,Ps,Ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Ca=new Gi,Cs=new U,Is=new U,Ps=new U,Oi=new U,Bi=new U,ss=new U,xr=new U,Ia=new U,Pa=new U,rs=new U,gp=[1,0,0,0,1,0,0,0,1];function _l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ze=new U,La=new dt,xp=0,Ve=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.array)}};var Vs=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},_p=new Gi,_r=new U,vl=new U,qs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(vl)),this.expandByPoint(_r.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vp=0,Hn=new be,yl=new xi,Ls=new U,Nn=new Gi,vr=new Gi,ui=new U,Da=new U,Na=new U,Ke=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?Ws:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Nn.min),Na.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Nn.min,vr.min),Na.addVectors(Nn.max,vr.max),Nn.expandByPoint(Da),Nn.expandByPoint(Na)):(Nn.expandByPoint(vr.min),Nn.expandByPoint(vr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ui.fromBufferAttribute(o,l),c&&(Ls.fromBufferAttribute(t,l),ui.add(Ls)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;let h=new U,f=new U,u=new U,d=new dt,m=new dt,_=new dt,g=new U,p=new U;function v(I,C,L){l[I]=l[C]=l[L]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(B),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(B),o[I].add(g),o[C].add(g),o[L].add(g),c[I].add(p),c[C].add(p),c[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,C=E.length;I<C;++I){let L=E[I],B=L.start,D=L.count;for(let k=B,G=Math.min(t.count,B+D);k<G;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new U,T=new U,y=new U,x=new U;function b(I){y.fromBufferAttribute(s,I),x.copy(y);let C=o[I];M.copy(C),M.sub(y.multiplyScalar(y.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,C);let B=T.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,C=n.count;I<C;++I)l[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new Ve(u,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bl=new U,yp=new U,bp=new Kt,si=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bl.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mp=0,hs=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Qs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new U,Ml=new U,Ua=new U,Fa=new U,_o=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ml.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),c=-Fa.dot(Ua),l=Fa.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ml).addScaledVector(Ua,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(c),T=Math.abs(l),y=Math.abs(h),x,b,I,C,L,B,D,k,G,J,H,et;if(M>=T&&M>=y?(I=c,B=f,G=m,et=p,c>=0?(x=l,b=h,C=u,L=d,D=_,k=g,J=v,H=E):(x=h,b=l,C=d,L=u,D=g,k=_,J=E,H=v)):T>=y?(I=l,B=u,G=_,et=v,l>=0?(x=h,b=c,C=d,L=f,D=g,k=m,J=E,H=p):(x=c,b=h,C=f,L=d,D=m,k=g,J=p,H=E)):(I=h,B=d,G=g,et=E,h>=0?(x=c,b=l,C=f,L=u,D=m,k=_,J=p,H=v):(x=l,b=c,C=u,L=f,D=_,k=m,J=v,H=p)),I===0)return null;let $=x/I,A=b/I,W=1/I,it=C-$*B,rt=L-A*B,N=D-$*G,Y=k-A*G,ht=J-$*et,It=H-A*et,lt=ht*Y-It*N,Lt=it*It-rt*ht,le=N*rt-Y*it;if(s){if(lt<0||Lt<0||le<0)return null}else if((lt<0||Lt<0||le<0)&&(lt>0||Lt>0||le>0))return null;let Dt=lt+Lt+le;if(Dt===0)return null;let Jt=W*(lt*B+Lt*G+le*et);return(Dt>0?Jt<0:Jt>0)?null:this.at(Jt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vo=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new be,as=new _o,Oa=new qs,vu=new U,Ba=new U,ka=new U,za=new U,yu=new U,bu=new U,Mu=new U,Ga=new dt,Ha=new dt,Va=new dt,Sl=new _e,Wa=new _e,Su=new U,qa=new U,Se=class extends xi{constructor(t=new Ke,e=new vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Wa.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Sl.fromBufferAttribute(a[l],e),o?Wa.addScaledVector(Sl,f):Wa.addScaledVector(Sl.sub(n),f))}n.add(Wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Oa.containsPoint(as.origin)===!1&&(as.intersectSphere(Oa,vu)===null||as.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),as.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,T=E;M<T;M+=3){let y=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Xa(this,p,t,n,l,h,f,y,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=Xa(this,a,t,n,l,h,f,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,T=E;M<T;M+=3){let y=M,x=M+1,b=M+2;s=Xa(this,p,t,n,l,h,f,y,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=g,E=g+1,M=g+2;s=Xa(this,a,t,n,l,h,f,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Sp(i,t,e,n,s,r,a,o){let c;if(t.side===wn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qa);return l<e.near||l>e.far?null:{distance:l,point:qa.clone(),object:i}}function Xa(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ba),i.getVertexAttribute("position",c,ka),i.getVertexAttribute("position",l,za);let h=Sp(i,t,e,n,Ba,ka,za,Su);if(h){let f=new U;Rr.getBarycoord(Su,Ba,ka,za,f),s&&(i.getVertexAttribute("uv",o,Ga),i.getVertexAttribute("uv",c,Ha),i.getVertexAttribute("uv",l,Va),h.uv=new dt().addScaledVector(Ga,f.x).addScaledVector(Ha,f.y).addScaledVector(Va,f.z)),r&&(i.getVertexAttribute("uv1",o,Ga),i.getVertexAttribute("uv1",c,Ha),i.getVertexAttribute("uv1",l,Va),h.uv1=new dt().addScaledVector(Ga,f.x).addScaledVector(Ha,f.y).addScaledVector(Va,f.z)),a&&(i.getVertexAttribute("normal",o,yu),i.getVertexAttribute("normal",c,bu),i.getVertexAttribute("normal",l,Mu),h.normal=new U().addScaledVector(yu,f.x).addScaledVector(bu,f.y).addScaledVector(Mu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};Rr.getNormal(Ba,ka,za,u.normal),h.face=u,h.barycoord=f}return h}var yo=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Oe,h=Oe,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var os=new qs,wp=new dt(.5,.5),Ya=new U,us=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,p-m,T-v).normalize(),s[1].setComponents(l+a,d+h,p+m,T+v).normalize(),s[2].setComponents(l+o,d+f,p+_,T+E).normalize(),s[3].setComponents(l-o,d-f,p-_,T-E).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,d-u,p-g,T-M).normalize();else if(s[4].setComponents(l-c,d-u,p-g,T-M).normalize(),e===Vn)s[5].setComponents(l+c,d+u,p+g,T+M).normalize();else if(e===Er)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=wp.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new be,bo=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Cr=class extends _n{constructor(t=[],e=Li,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends _n{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends _n{constructor(t,e,n=ri,s,r,a,o=Oe,c=Oe,l,h=mi,f=1){if(h!==mi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends Ii{constructor(t,e=ri,n=Li,s,r,a=Oe,o=Oe,c,l=mi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2));function m(_,g,p,v,E,M,T,y,x,b,I){let C=M/x,L=T/b,B=M/2,D=T/2,k=y/2,G=x+1,J=b+1,H=0,et=0,$=new U;for(let A=0;A<J;A++){let W=A*L-D;for(let it=0;it<G;it++){let rt=it*C-B;$[_]=rt*v,$[g]=W*E,$[p]=k,l.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[p]=y>0?1:-1,h.push($.x,$.y,$.z),f.push(it/x),f.push(1-A/b),H+=1}}for(let A=0;A<b;A++)for(let W=0;W<x;W++){let it=u+W+G*A,rt=u+W+G*(A+1),N=u+(W+1)+G*(A+1),Y=u+(W+1)+G*A;c.push(it,rt,Y),c.push(rt,N,Y),et+=6}o.addGroup(d,et,I),d+=et,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pi=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],g=n/2,p=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function v(){let M=new U,T=new U,y=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,L=C*(e-t)+t;for(let B=0;B<=s;B++){let D=B/s,k=D*c+o,G=Math.sin(k),J=Math.cos(k);T.x=L*G,T.y=-C*n+g,T.z=L*J,f.push(T.x,T.y,T.z),M.set(G,x,J).normalize(),u.push(M.x,M.y,M.z),d.push(D,1-C),I.push(m++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=_[I][b],L=_[I+1][b],B=_[I+1][b+1],D=_[I][b+1];(t>0||I!==0)&&(h.push(C,L,D),y+=3),(e>0||I!==r-1)&&(h.push(L,B,D),y+=3)}l.addGroup(p,y,0),p+=y}function E(M){let T=m,y=new dt,x=new U,b=0,I=M===!0?t:e,C=M===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*C,0),u.push(0,C,0),d.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let k=B/s*c+o,G=Math.cos(k),J=Math.sin(k);x.x=I*J,x.y=g*C,x.z=I*G,f.push(x.x,x.y,x.z),u.push(0,C,0),y.x=G*.5+.5,y.y=J*.5*C+.5,d.push(y.x,y.y),m++}for(let B=0;B<s;B++){let D=T+B,k=L+B;M===!0?h.push(k,k+1,D):h.push(k+1,k,D),b+=3}l.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class i extends Pi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new be;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mo=class extends Xs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Eu=new U,Tu=new U,wl=new fh,El=new fh,Tl=new fh,vi=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Tu.subVectors(s[0],s[1]).add(s[0]),l=Tu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),wl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,_,g),El.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,_,g),Tl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),El.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Tl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(wl.calc(c),El.calc(c),Tl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Au(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Ep(i,t){let e=1-i;return e*e*t}function Tp(i,t){return 2*(1-i)*i*t}function Ap(i,t){return i*i*t}function br(i,t,e,n){return Ep(i,t)+Tp(i,e)+Ap(i,n)}function Rp(i,t){let e=1-i;return e*e*e*t}function Cp(i,t){let e=1-i;return 3*e*e*i*t}function Ip(i,t){return 3*(1-i)*i*i*t}function Pp(i,t){return i*i*i*t}function Mr(i,t,e,n,s){return Rp(i,t)+Cp(i,e)+Ip(i,n)+Pp(i,s)}var Dr=class extends Fn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,s.x,r.x,a.x,o.x),Mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},So=class extends Fn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,s.x,r.x,a.x,o.x),Mr(t,s.y,r.y,a.y,o.y),Mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends Fn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends Fn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends Fn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends Fn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y),br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Au(o,c.x,l.x,h.x,f.x),Au(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Eo=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:vi,CubicBezierCurve:Dr,CubicBezierCurve3:So,EllipseCurve:Xs,LineCurve:Nr,LineCurve3:wo,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Fr,SplineCurve:Or}),To=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Eo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Br=class extends To{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Nr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ur(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Or(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Xs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ys=class extends Br{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Br().fromJSON(s))}return this}};function Lp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Op(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return kr(r,a,e,o,c,l,0),a}function Mf(i,t,e,n,s){let r;if(s===Zp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ru(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ru(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(Gr(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Np(i,n,s,r):Dp(i)){t.push(c.i,i.i,l.i),Gr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Up(fs(i),t),kr(i,t,e,n,s,r,2)):a===2&&Fp(i,t,e,n,s,r):kr(fs(i),t,e,n,s,r,1);break}}}function Dp(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&yr(s,o,r,c,a,l,m.x,m.y)&&Fe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Np(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Fe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),m=Math.min(h,f,u),_=Math.max(o,c,l),g=Math.max(h,f,u),p=Pl(d,m,t,e,n),v=Pl(_,g,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=p&&M&&M.z<=v;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&yr(o,h,c,f,l,u,E.x,E.y)&&Fe(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&yr(o,h,c,f,l,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&yr(o,h,c,f,l,u,E.x,E.y)&&Fe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&yr(o,h,c,f,l,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Up(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&wf(n,e,e.next,s)&&zr(n,s)&&zr(s,n)&&(t.push(n.i,e.i,s.i),Gr(e),Gr(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function Fp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qp(a,o)){let c=Ef(a,o);a=fs(a,a.next),c=fs(c,c.next),kr(a,t,e,n,s,r,0),kr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Op(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Mf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Wp(l))}s.sort(Bp);for(let r=0;r<s.length;r++)e=kp(s[r],e);return e}function Bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kp(i,t){let e=zp(i,t);if(!e)return t;let n=Ef(e,i);return fs(n,n.next),fs(e,e.next)}function zp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Sf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);zr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Gp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Gp(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Hp(i,t,e,n){let s=i;do s.z===0&&(s.z=Pl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Pl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Sf(i,t,e,n,s,r,a,o)}function qp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xp(i,t)&&(zr(i,t)&&zr(t,i)&&Yp(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Zs(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function wf(i,t,e,n){let s=Ja(Fe(i,t,e)),r=Ja(Fe(i,t,n)),a=Ja(Fe(e,n,i)),o=Ja(Fe(e,n,t));return!!(s!==r&&a!==o||s===0&&Za(i,e,t)||r===0&&Za(i,n,t)||a===0&&Za(e,i,n)||o===0&&Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function Xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Yp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ef(i,t){let e=Ll(i.i,i.x,i.y),n=Ll(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(i,t,e,n){let s=Ll(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(t,e,n=2){return Lp(t,e,n)}},cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cu(t),Iu(n,t);let a=t.length;e.forEach(Cu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Iu(n,e[c]);let o=Dl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Cu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hr=class i extends Ke{constructor(t=new Ys([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Jp,E,M=!1,T,y,x,b;if(p){E=p.getSpacedPoints(h),M=!0,u=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,Q),y=new U,x=new U,b=new U}u||(g=0,d=0,m=0,_=0);let I=o.extractPoints(l),C=I.shape,L=I.holes;!cs.isClockWise(C)&&(C=C.reverse());for(let Q=0,ut=L.length;Q<ut;Q++){let ft=L[Q];cs.isClockWise(ft)&&(L[Q]=ft.reverse())}function D(Q){let ft=10000000000000001e-36,Pt=Q[0];for(let V=1;V<=Q.length;V++){let At=V%Q.length,Rt=Q[At],jt=Rt.x-Pt.x,ne=Rt.y-Pt.y,Qt=jt*jt+ne*ne,F=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Ne=ft*F*F;if(Qt<=Ne){Q.splice(At,1),V--;continue}Pt=Rt}}D(C),L.forEach(D);let k=L.length,G=C;for(let Q=0;Q<k;Q++){let ut=L[Q];C=C.concat(ut)}function J(Q,ut,ft){return ut||Wt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,ft)}let H=C.length;function et(Q,ut,ft){let Pt,V,At,Rt=Q.x-ut.x,jt=Q.y-ut.y,ne=ft.x-Q.x,Qt=ft.y-Q.y,F=Rt*Rt+jt*jt,Ne=Rt*Qt-jt*ne;if(Math.abs(Ne)>Number.EPSILON){let oe=Math.sqrt(F),Ee=Math.sqrt(ne*ne+Qt*Qt),mt=ut.x-jt/oe,Ge=ut.y+Rt/oe,Vt=ft.x-Qt/Ee,$t=ft.y+ne/Ee,R=((Vt-mt)*Qt-($t-Ge)*ne)/(Rt*Qt-jt*ne);Pt=mt+Rt*R-Q.x,V=Ge+jt*R-Q.y;let S=Pt*Pt+V*V;if(S<=2)return new dt(Pt,V);At=Math.sqrt(S/2)}else{let oe=!1;Rt>Number.EPSILON?ne>Number.EPSILON&&(oe=!0):Rt<-Number.EPSILON?ne<-Number.EPSILON&&(oe=!0):Math.sign(jt)===Math.sign(Qt)&&(oe=!0),oe?(Pt=-jt,V=Rt,At=Math.sqrt(F)):(Pt=Rt,V=jt,At=Math.sqrt(F/2))}return new dt(Pt/At,V/At)}let $=[];for(let Q=0,ut=G.length,ft=ut-1,Pt=Q+1;Q<ut;Q++,ft++,Pt++)ft===ut&&(ft=0),Pt===ut&&(Pt=0),$[Q]=et(G[Q],G[ft],G[Pt]);let A=[],W,it=$.concat();for(let Q=0,ut=k;Q<ut;Q++){let ft=L[Q];W=[];for(let Pt=0,V=ft.length,At=V-1,Rt=Pt+1;Pt<V;Pt++,At++,Rt++)At===V&&(At=0),Rt===V&&(Rt=0),W[Pt]=et(ft[Pt],ft[At],ft[Rt]);A.push(W),it=it.concat(W)}let rt;if(g===0)rt=cs.triangulateShape(G,L);else{let Q=[],ut=[];for(let ft=0;ft<g;ft++){let Pt=ft/g,V=d*Math.cos(Pt*Math.PI/2),At=m*Math.sin(Pt*Math.PI/2)+_;for(let Rt=0,jt=G.length;Rt<jt;Rt++){let ne=J(G[Rt],$[Rt],At);Lt(ne.x,ne.y,-V),Pt===0&&Q.push(ne)}for(let Rt=0,jt=k;Rt<jt;Rt++){let ne=L[Rt];W=A[Rt];let Qt=[];for(let F=0,Ne=ne.length;F<Ne;F++){let oe=J(ne[F],W[F],At);Lt(oe.x,oe.y,-V),Pt===0&&Qt.push(oe)}Pt===0&&ut.push(Qt)}}rt=cs.triangulateShape(Q,ut)}let N=rt.length,Y=m+_;for(let Q=0;Q<H;Q++){let ut=u?J(C[Q],it[Q],Y):C[Q];M?(x.copy(T.normals[0]).multiplyScalar(ut.x),y.copy(T.binormals[0]).multiplyScalar(ut.y),b.copy(E[0]).add(x).add(y),Lt(b.x,b.y,b.z)):Lt(ut.x,ut.y,0)}for(let Q=1;Q<=h;Q++)for(let ut=0;ut<H;ut++){let ft=u?J(C[ut],it[ut],Y):C[ut];M?(x.copy(T.normals[Q]).multiplyScalar(ft.x),y.copy(T.binormals[Q]).multiplyScalar(ft.y),b.copy(E[Q]).add(x).add(y),Lt(b.x,b.y,b.z)):Lt(ft.x,ft.y,f/h*Q)}for(let Q=g-1;Q>=0;Q--){let ut=Q/g,ft=d*Math.cos(ut*Math.PI/2),Pt=m*Math.sin(ut*Math.PI/2)+_;for(let V=0,At=G.length;V<At;V++){let Rt=J(G[V],$[V],Pt);Lt(Rt.x,Rt.y,f+ft)}for(let V=0,At=L.length;V<At;V++){let Rt=L[V];W=A[V];for(let jt=0,ne=Rt.length;jt<ne;jt++){let Qt=J(Rt[jt],W[jt],Pt);M?Lt(Qt.x,Qt.y+E[h-1].y,E[h-1].x+ft):Lt(Qt.x,Qt.y,f+ft)}}}ht(),It();function ht(){let Q=s.length/3;if(u){let ut=0,ft=H*ut;for(let Pt=0;Pt<N;Pt++){let V=rt[Pt];le(V[2]+ft,V[1]+ft,V[0]+ft)}ut=h+g*2,ft=H*ut;for(let Pt=0;Pt<N;Pt++){let V=rt[Pt];le(V[0]+ft,V[1]+ft,V[2]+ft)}}else{for(let ut=0;ut<N;ut++){let ft=rt[ut];le(ft[2],ft[1],ft[0])}for(let ut=0;ut<N;ut++){let ft=rt[ut];le(ft[0]+H*h,ft[1]+H*h,ft[2]+H*h)}}n.addGroup(Q,s.length/3-Q,0)}function It(){let Q=s.length/3,ut=0;lt(G,ut),ut+=G.length;for(let ft=0,Pt=L.length;ft<Pt;ft++){let V=L[ft];lt(V,ut),ut+=V.length}n.addGroup(Q,s.length/3-Q,1)}function lt(Q,ut){let ft=Q.length;for(;--ft>=0;){let Pt=ft,V=ft-1;V<0&&(V=Q.length-1);for(let At=0,Rt=h+g*2;At<Rt;At++){let jt=H*At,ne=H*(At+1),Qt=ut+Pt+jt,F=ut+V+jt,Ne=ut+V+ne,oe=ut+Pt+ne;Dt(Qt,F,Ne,oe)}}}function Lt(Q,ut,ft){c.push(Q),c.push(ut),c.push(ft)}function le(Q,ut,ft){Jt(Q),Jt(ut),Jt(ft);let Pt=s.length/3,V=v.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);ae(V[0]),ae(V[1]),ae(V[2])}function Dt(Q,ut,ft,Pt){Jt(Q),Jt(ut),Jt(Pt),Jt(ut),Jt(ft),Jt(Pt);let V=s.length/3,At=v.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);ae(At[0]),ae(At[1]),ae(At[3]),ae(At[1]),ae(At[2]),ae(At[3])}function Jt(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function ae(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $p(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eo[s.type]().fromJSON(s)),new i(n,t.options)}},Jp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-f),new dt(u,1-m),new dt(_,1-p)]:[new dt(o,1-c),new dt(h,1-f),new dt(d,1-m),new dt(g,1-p)]}};function $p(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vr=class i extends Ke{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new U,u=new dt,d=new U,m=new U,_=new U,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=e;v++){let E=n+v*h*s,M=Math.sin(E),T=Math.cos(E);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*M,f.y=t[y].y,f.z=t[y].x*T,a.push(f.x,f.y,f.z),u.x=v/e,u.y=y/(t.length-1),o.push(u.x,u.y);let x=c[3*y+0]*M,b=c[3*y+1],I=c[3*y+0]*T;l.push(x,b,I)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let M=E+v*t.length,T=M,y=M+t.length,x=M+t.length+1,b=M+1;r.push(T,y,b),r.push(x,b,y)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var vn=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let E=0;E<l;E++){let M=E*f-r;m.push(M,-v,0),_.push(0,0,1),g.push(E/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let E=v+l*p,M=v+l*(p+1),T=v+1+l*(p+1),y=v+1+l*p;d.push(E,M,y),d.push(M,T,y)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new U,u=new U,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],E=p/n,M=a+E*o,T=t*Math.cos(M),y=Math.sqrt(t*t-T*T),x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;f.x=-y*Math.cos(C),f.y=T,f.z=y*Math.sin(C),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(I+x,1-E),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let E=h[p][v+1],M=h[p][v],T=h[p+1][v],y=h[p+1][v+1];(p!==0||a>0)&&d.push(E,M,y),(p!==n-1||c<Math.PI)&&d.push(M,T,y)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new U,d=new U,m=new U;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,M=(s+1)*_+g;c.push(p,v,M),c.push(v,E,M)}this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qr=class i extends Ke{constructor(t=new Fr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new dt,h=new U,f=[],u=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function _(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),v(),p()}function g(E){h=t.getPointAt(E/e,h);let M=a.normals[E],T=a.binormals[E];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);c.x=I*M.x+b*T.x,c.y=I*M.y+b*T.y,c.z=I*M.z+b*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let T=(s+1)*(E-1)+(M-1),y=(s+1)*E+(M-1),x=(s+1)*E+M,b=(s+1)*(E-1)+M;m.push(T,y,b),m.push(y,x,b)}}function v(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)l.x=E/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Tf={clone:vs,merge:yn},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ao=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ro=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,o=2*e-n;break;case Il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:a=t,c=2*n-e;break;case Il:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,E=(-1-d)*g+(1.5+d)*_+.5*m,M=d*g-d*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+v*a[l+T]+E*a[c+T]+M*a[f+T];return r}},Po=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Lo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Do=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let _=a[l+m],g=a[c+m],p=d*u+m*2,v=f[p],E=f[p+1],M=t*u+m*2,T=h[M],y=h[M+1],x=em(n,e,v,T,s);r[m]=Af(x,_,E,y,g)}return r}};function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function em(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=tm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Do(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Wt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&np(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Wt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=fo;var Vi=class extends On{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Sr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="color";var Uo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="number";var Fo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xr=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends On{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Sr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="vector";var no={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new Bo,Js=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=new WeakMap,ko=class extends Js{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=no.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ns.get(a);f===void 0&&(f=[],Ns.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=ks("img");function c(){h(),e&&e(this);let f=Ns.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ns.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),no.remove(`image:${t}`);let u=Ns.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Ns.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Yr=class extends Js{constructor(t){super(t)}load(t,e,n,s){let r=new _n,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ka=new U,Qa=new Tn,fi=new U,Zr=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,Qa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,Qa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new U,Uu=new dt,Fu=new dt,Mn=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Fu),e.subVectors(Fu,Uu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qi=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ps=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Us=-90,Fs=1,$s=class extends xi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let c=new Mn(Us,Fs,t,e);c.layers=this.layers,this.add(c);let l=new Mn(Us,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",nm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",im="[^"+ph.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",mh),rm=/(WCOD+)?/.source.replace("WCOD",im),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),cm=new RegExp("^"+sm+rm+am+om+"$"),lm=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],Nl=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(e.objectIndex)||ja.includes(s)||ja.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Nl;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function gh(i,t,e,n){let s=hm(n);switch(e){case eh:return i*t;case ih:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case nh:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Yo:return i*t*4/s.components*s.byteLength;case jr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case Qo:case jo:case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:case ia:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(i){switch(i){case Bn:case Kl:return{byteLength:1,components:1};case js:case Ql:case kn:return{byteLength:2,components:1};case Vo:case Wo:return{byteLength:2,components:4};case ri:case Ho:case An:return{byteLength:4,components:1};case jl:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $f(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _m(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let _=u[d],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ANISOTROPY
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,x0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:bm,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:Em,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Im,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Om,color_fragment:Bm,color_pars_fragment:km,color_pars_vertex:zm,color_vertex:Gm,common:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:qm,emissivemap_fragment:Xm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:$m,envmap_common_pars_fragment:Km,envmap_pars_fragment:Qm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:c0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:v0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:I0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:k0,normal_vertex:z0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:q0,opaque_fragment:X0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:$0,dithering_pars_fragment:K0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:cg,specularmap_pars_fragment:lg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:_g,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:bg,cube_vert:Mg,cube_frag:Sg,depth_vert:wg,depth_frag:Eg,distance_vert:Tg,distance_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Ig,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ug,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:kg,meshphong_vert:zg,meshphong_frag:Gg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Wg,meshtoon_frag:qg,points_vert:Xg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:$g,sprite_frag:Kg},oa=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:ms});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=nn),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Se(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(i,t,e){return new oa(i,{minFilter:xs,generateMipmaps:t,type:kn,colorSpace:ls,depthBuffer:e})}function nr(i,t,e){return new Ce({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:wn,blending:ms,depthTest:!1,depthWrite:!1})}function Cf(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qg=256,Pf=256,jg=512,vh=class{constructor(t){this._cubeMapGenerator=new Ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wc(6/r),16),Qg),o=Math.min(2*a,Pf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rc(a,!1,!1),n.texture.minFilter=nn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Li||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(s),Pf),jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t1(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Mi={basic:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:yn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:yn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:yn([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:yn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:yn([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:yn([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:yn([Et.common,Et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:yn([Et.lights,Et.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Mi.physical={uniforms:yn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ec={r:0,b:0,g:0},e1=new be,Kf=new Kt;Kf.set(-1,0,0,0,1,0,0,0,1);function n1(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function _(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Li||x===Yi||x===Kr||x===Qr)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(T):y=t.get(y)}return y}function g(T){let y=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==b){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new vh(i)),x.renderTarget=m.fromTexture(y,b,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(T){let y=!1,x=_(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,y){let x=_(y);x&&x.isCubeTexture?(l===void 0&&(l=new Se(new qn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:vs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kf),l.material.toneMapped=fe.getTransfer(x.colorSpace)!==ye,(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Se(new vn(2,2),new Ce({name:"BackgroundMaterial",uniforms:vs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,y){T.getRGB(Ec,dh(i)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,y,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:p,addToRenderList:v,dispose:M}}function i1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,B,D,k,G){let J=!1,H=f(L,k,D,B);r!==H&&(r=H,l(r.object)),J=d(L,k,D,G),J&&m(L,k,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(L,B,D,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,B,D,k){let G=k.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let H=L.isInstancedMesh===!0?L.id:0,et=J[H];et===void 0&&(et={},J[H]=et);let $=et[D.id];$===void 0&&($={},et[D.id]=$);let A=$[G];return A===void 0&&(A=u(c()),$[G]=A),A}function u(L){let B=[],D=[],k=[];for(let G=0;G<e;G++)B[G]=0,D[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function d(L,B,D,k){let G=r.attributes,J=B.attributes,H=0,et=D.getAttributes();for(let $ in et)if(et[$].location>=0){let W=G[$],it=J[$];if(it===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),W===void 0||W.attribute!==it||it&&W.data!==it.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(L,B,D,k){let G={},J=B.attributes,H=0,et=D.getAttributes();for(let $ in et)if(et[$].location>=0){let W=J[$];W===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let it={};it.attribute=W,W&&W.data&&(it.data=W.data),G[$]=it,H++}r.attributes=G,r.attributesNum=H,r.index=k}function _(){let L=r.newAttributes;for(let B=0,D=L.length;B<D;B++)L[B]=0}function g(L){p(L,0)}function p(L,B){let D=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),G[L]!==B&&(i.vertexAttribDivisor(L,B),G[L]=B)}function v(){let L=r.newAttributes,B=r.enabledAttributes;for(let D=0,k=B.length;D<k;D++)B[D]!==L[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function E(L,B,D,k,G,J,H){H===!0?i.vertexAttribIPointer(L,B,D,G,J):i.vertexAttribPointer(L,B,D,k,G,J)}function M(L,B,D,k){_();let G=k.attributes,J=D.getAttributes(),H=B.defaultAttributeValues;for(let et in J){let $=J[et];if($.location>=0){let A=G[et];if(A===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(A=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(A=L.instanceColor)),A!==void 0){let W=A.normalized,it=A.itemSize,rt=t.get(A);if(rt===void 0)continue;let N=rt.buffer,Y=rt.type,ht=rt.bytesPerElement,It=Y===i.INT||Y===i.UNSIGNED_INT||A.gpuType===Ho;if(A.isInterleavedBufferAttribute){let lt=A.data,Lt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,le=A.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Dt=0;Dt<$.locationSize;Dt++)p($.location+Dt,lt.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<$.locationSize;Dt++)g($.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Dt=0;Dt<$.locationSize;Dt++)E($.location+Dt,it/$.locationSize,Y,W,Lt*ht,(le+it/$.locationSize*Dt)*ht,It)}else{if(A.isInstancedBufferAttribute){for(let lt=0;lt<$.locationSize;lt++)p($.location+lt,A.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let lt=0;lt<$.locationSize;lt++)g($.location+lt);i.bindBuffer(i.ARRAY_BUFFER,N);for(let lt=0;lt<$.locationSize;lt++)E($.location+lt,it/$.locationSize,Y,W,it*ht,it/$.locationSize*lt*ht,It)}}else if(H!==void 0){let W=H[et];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv($.location,W);break;case 3:i.vertexAttrib3fv($.location,W);break;case 4:i.vertexAttrib4fv($.location,W);break;default:i.vertexAttrib1fv($.location,W)}}}}v()}function T(){I();for(let L in n){let B=n[L];for(let D in B){let k=B[D];for(let G in k){let J=k[G];for(let H in J)h(J[H].object),delete J[H];delete k[G]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let D in B){let k=B[D];for(let G in k){let J=k[G];for(let H in J)h(J[H].object),delete J[H];delete k[G]}}delete n[L.id]}function x(L){for(let B in n){let D=n[B];for(let k in D){let G=D[k];if(G[L.id]===void 0)continue;let J=G[L.id];for(let H in J)h(J[H].object),delete J[H];delete G[L.id]}}}function b(L){for(let B in n){let D=n[B],k=L.isInstancedMesh===!0?L.id:0,G=D[k];if(G!==void 0){for(let J in G){let H=G[J];for(let et in H)h(H[et].object),delete H[et];delete G[J]}delete D[k],Object.keys(D).length===0&&delete n[B]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function s1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==An&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:y}}function a1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new si,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,E=v*4,M=p.clippingState||null;c.value=M,M=h(m,u,E,d);for(let T=0;T!==E;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,M=d;E!==_;++E,M+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Lf=256,o1=3,c1=20,Qf=256,jf=16,l1=3,h1=new U,u1=new Zt,Cc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=h1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(u1));let g=new $s(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lf,wc(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Yi?this._setSize(t.image.length===0?Lf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rc(t,!1,!1),n=Math.log2(t)-o1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f1(),this._integrationMaterial=d1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-l1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function f1(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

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
	`)}function d1(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function p1(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c1}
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
	`)}function m1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Kr||d===Qr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new oa(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Kr||d===Qr,_=d===Li||d===Yi;if(m||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Cc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Cc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Kr?u.mapping=Li:d===Qr&&(u.mapping=Yi),u}function c(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function g1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function x1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,E=g.count>=65535?Ws:Vs,M=new E(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){let x=_.array;p=_.version;for(let b=0,I=0;b<v;b+=3){let C=x[b+0],L=x[b+1],B=x[b+2];T[I++]=C,T[I++]=L,T[I++]=L,T[I++]=B,T[I++]=B,T[I++]=C}}else{p=g.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,C=x+1,L=x+2;T[b++]=I,T[b++]=C,T[b++]=C,T[b++]=L,T[b++]=L,T[b++]=I}}M.version=p;let y=r.get(m);y&&t.remove(y),r.set(m,M)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function _1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function v1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*T*4*f),x=new Tr(y,M,T,f);x.type=An,x.needsUpdate=!0;let b=E*4;for(let C=0;C<f;C++){let L=g[C],B=p[C],D=v[C],k=M*T*4*C;for(let G=0;G<L.count;G++){let J=G*b;d===!0&&(s.fromBufferAttribute(L,G),y[k+J+0]=s.x,y[k+J+1]=s.y,y[k+J+2]=s.z,y[k+J+3]=0),m===!0&&(s.fromBufferAttribute(B,G),y[k+J+4]=s.x,y[k+J+5]=s.y,y[k+J+6]=s.z,y[k+J+7]=0),_===!0&&(s.fromBufferAttribute(D,G),y[k+J+8]=s.x,y[k+J+9]=s.y,y[k+J+10]=s.z,y[k+J+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new dt(M,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var M1={[Hl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function S1(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ke;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let f=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,f),d=new qi(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,E=[],M=!1,T=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),c!==null&&c.setSize(y,x);for(let b=0;b<E.length;b++){let I=E[b];I.setSize&&I.setSize(y,x)}},this.setEffects=function(y){E=y,M=E.length>0&&E[0].isRenderPass===!0;let x=a.width,b=a.height;E.length>0&&o===null&&(o=new Sn(x,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(x,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ii(x,b),r===!0&&(l.format=yi,l.type=_s)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<E.length;C++){let L=E[C];L.setSize&&L.setSize(x,b),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(y,x){if(g||y.toneMapping===Xn&&E.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return M===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Xn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=p,g=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let I=a,C=o;for(let L=0;L<E.length;L++){let B=E[L];B.enabled!==!1&&(B.render(y,C,I,b),B.needsSwap!==!1&&(I=C,C=C===o?c:o))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,f.defines={},fe.getTransfer(m)===ye&&(f.defines.SRGB_TRANSFER="");let L=M1[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(v),y.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var td=new _n,ed=new Ii(1,1),nd=new Ir(1),id=new Tr,sd=new xo,rd=new Cr,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pc(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),je(e,n)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),je(e,n)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),je(e,n)}}function P1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Lc(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lc(ed):r=td,e.setTexture2D(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function G1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lc(nd):r=rd,e.setTextureCube(t||r,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function V1(i){switch(i){case 5126:return w1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return H1}}function W1(i,t){i.uniform1fv(this.addr,t)}function q1(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function X1(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Y1(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Z1(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J1(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $1(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function Q1(i,t){i.uniform2iv(this.addr,t)}function j1(i,t){i.uniform3iv(this.addr,t)}function tx(i,t){i.uniform4iv(this.addr,t)}function ex(i,t){i.uniform1uiv(this.addr,t)}function nx(i,t){i.uniform2uiv(this.addr,t)}function ix(i,t){i.uniform3uiv(this.addr,t)}function sx(i,t){i.uniform4uiv(this.addr,t)}function rx(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lc(ed):a=td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ax(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function ox(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lc(nd):a=rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function cx(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function lx(i){switch(i){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return Y1;case 35674:return Z1;case 35675:return J1;case 35676:return $1;case 5124:case 35670:return K1;case 35667:case 35671:return Q1;case 35668:case 35672:return j1;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return cx}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V1(e.type)}},bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,t){i.seq.push(t),i.map[t.id]=t}function hx(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bf(e,l===void 0?new yh(o,i,t):new bh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Mh(o),Bf(e,f)),e=f}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);hx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ux=37297,fx=0;function dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zf=new Kt;function px(i){fe._getMatrix(zf,fe.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(i.getShaderSource(t),o)}else return r}function mx(i,t){let e=px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[Hl]:"Linear",[Vl]:"Reinhard",[Wl]:"Cineon",[ql]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[Xl]:"Custom"};function xx(i,t){let e=gx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new U;function _x(){fe.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function yx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function aa(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(Mx,Sx)}function Sx(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(wx,Ex)}function Ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tx={[Jr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Ax(i){return Tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[Yi]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function Px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ax(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(e),f=Px(e),u=vx(e),d=yx(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),g.length>0&&(g+=`
`)):(_=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),g=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?se.tonemapping_pars_fragment:"",e.toneMapping!==Xn?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),a=Sh(a),a=Hf(a,e),a=Vf(a,e),o=Sh(o),o=Hf(o,e),o=Vf(o,e),a=Wf(a),o=Wf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+a,E=p+g+o,M=kf(s,s.VERTEX_SHADER,v),T=kf(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(T)||"",k=L.trim(),G=B.trim(),J=D.trim(),H=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let $=Gf(s,M,"vertex"),A=Gf(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+$+`
`+A)}else k!==""?Xt("WebGLProgram: Program Info Log:",k):(G===""||J==="")&&(et=!1);et&&(C.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:J,prefix:g}})}s.deleteShader(M),s.deleteShader(T),x=new er(s,m),b=bx(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,ux)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var Dx=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Nx(i){return i===Zi||i===ia||i===sa}function Ux(i,t,e,n,s,r){let a=new Ar,o=new wh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,I,C,L,B){let D=C.fog,k=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,J),et=u[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let A=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,W=A!==void 0?A.length:0,it=0;k.morphAttributes.position!==void 0&&(it=1),k.morphAttributes.normal!==void 0&&(it=2),k.morphAttributes.color!==void 0&&(it=3);let rt,N,Y,ht;if(et){let wt=Mi[et];rt=wt.vertexShader,N=wt.fragmentShader}else{rt=x.vertexShader,N=x.fragmentShader;let wt=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,wt,ie),Y=wt.id,ht=ie.id}let It=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Lt=L.isInstancedMesh===!0,le=L.isBatchedMesh===!0,Dt=!!x.map,Jt=!!x.matcap,ae=!!H,Q=ae&&H.isPMREMTexture===!0,ut=!!x.aoMap,ft=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,V=!!x.normalMap,At=!!x.displacementMap,Rt=!!x.emissiveMap,jt=!!x.metalnessMap,ne=!!x.roughnessMap,Qt=x.anisotropy>0,F=x.clearcoat>0,Ne=x.diffuseRoughness>0,oe=x.dispersion>0,Ee=x.retroreflectivity>0,mt=x.iridescence>0,Ge=x.sheen>0,Vt=x.transmission>0,$t=Qt&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,q=F&&!!x.clearcoatRoughnessMap,at=Ne&&!!x.diffuseRoughnessMap,st=mt&&!!x.iridescenceMap,gt=mt&&!!x.iridescenceThicknessMap,_t=Ge&&!!x.sheenColorMap,tt=Ge&&!!x.sheenRoughnessMap,nt=!!x.specularMap,xt=!!x.specularColorMap,Nt=!!x.specularIntensityMap,P=Vt&&!!x.transmissionMap,j=Vt&&!!x.thicknessMap,ot=!!x.gradientMap,pt=!!x.alphaMap,Mt=x.alphaTest>0,St=!!x.alphaHash,qt=!!x.extensions,ct=Xn;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ee=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Bt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:rt,fragmentShader:N,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:le,batchingColor:le&&L._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&L.instanceColor!==null,instancingMorph:Lt&&L.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:Jt,envMap:ae,envMapMode:ae&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?ee.length-1:null,envMapSize:Q?ee[0].width:null,aoMap:ut,lightMap:ft,bumpMap:Pt,normalMap:V,displacementMap:At,emissiveMap:Rt,normalMapObjectSpace:V&&x.normalMapType===lf,normalMapTangentSpace:V&&x.normalMapType===sh,packedNormalMap:V&&x.normalMapType===sh&&Nx(x.normalMap.format),metalnessMap:jt,roughnessMap:ne,anisotropy:Qt,anisotropyMap:$t,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Ne,diffuseRoughnessMap:at,dispersion:oe,retroreflection:Ee,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:gt,sheen:Ge,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:xt,specularIntensityMap:Nt,transmission:Vt,transmissionMap:P,thicknessMap:j,gradientMap:ot,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:Mt,alphaHash:St,combine:x.combine,mapUv:Dt&&d(x.map.channel),aoMapUv:ut&&d(x.aoMap.channel),lightMapUv:ft&&d(x.lightMap.channel),bumpMapUv:Pt&&d(x.bumpMap.channel),normalMapUv:V&&d(x.normalMap.channel),displacementMapUv:At&&d(x.displacementMap.channel),emissiveMapUv:Rt&&d(x.emissiveMap.channel),metalnessMapUv:jt&&d(x.metalnessMap.channel),roughnessMapUv:ne&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:xt&&d(x.specularColorMap.channel),specularIntensityMapUv:Nt&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:pt&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(V||Qt),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Dt||pt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&V===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],I;if(b){let C=Mi[b];I=Tf.clone(C.uniforms)}else I=x.uniforms;return I}function E(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Lx(i,b,x,s),l.push(I),h.set(b,I)),I}function M(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:y}}function Fx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,_,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function c(u,d,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let E=o(u,d,m,_,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function l(u,d,m,_,g,p){let v=o(u,d,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||Ox),n.length>1&&n.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yf,i.set(n,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gx=0;function Hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vx(i){let t=new kx,e=zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new be,a=new be;function o(l){let h=0,f=0,u=0,d=0,m=0,_=0,g=0,p=0,v=0,E=0,M=0,T=0,y=0,x=0,b=0,I=0;l.sort(Hx);for(let L=0,B=l.length;L<B;L++){let D=l[L],k=D.color,G=D.intensity,J=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zi?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*G,f+=k.g*G,u+=k.b*G;else if(D.isSunLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,A=e.get(D);A.shadowIntensity=$.intensity,A.shadowBias=$.bias,A.shadowNormalBias=$.normalBias,A.shadowRadius=$.radius,A.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=A,n.sunShadowMap[m]=H;let W=$.getViewportCount();for(let it=0;it<W;it++)n.sunShadowMatrix[_+it]=$.getMatrix(it),n.sunShadowCascade[_+it]=$._cascadeData[it];_+=W,m++}n.sun[d]=et,d++}else if(D.isDirectionalLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,A=e.get(D);A.shadowIntensity=$.intensity,A.shadowBias=$.bias,A.shadowNormalBias=$.normalBias,A.shadowRadius=$.radius,A.shadowMapSize=$.mapSize,n.directionalShadow[g]=A,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=et,g++}else if(D.isSpotLight){let et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(k).multiplyScalar(G),et.distance=J,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[v]=et;let $=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,$.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=$.matrix,D.castShadow){let A=e.get(D);A.shadowIntensity=$.intensity,A.shadowBias=$.bias,A.shadowNormalBias=$.normalBias,A.shadowRadius=$.radius,A.shadowMapSize=$.mapSize,n.spotShadow[v]=A,n.spotShadowMap[v]=H,x++}v++}else if(D.isRectAreaLight){let et=t.get(D);et.color.copy(k).multiplyScalar(G),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=et,E++}else if(D.isPointLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){let $=D.shadow,A=e.get(D);A.shadowIntensity=$.intensity,A.shadowBias=$.bias,A.shadowNormalBias=$.normalBias,A.shadowRadius=$.radius,A.shadowMapSize=$.mapSize,A.shadowCameraNear=$.camera.near,A.shadowCameraFar=$.camera.far,n.pointShadow[p]=A,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=D.shadow.matrix,y++}n.point[p]=et,p++}else if(D.isHemisphereLight){let et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(G),et.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[M]=et,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==T||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=g,C.pointLength=p,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=T,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=b,n.version=Gx++)}function c(l,h){let f=0,u=0,d=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let M=l[v];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Zf(i){let t=new Vx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Wx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zf(i),t.set(s,[o])):r>=a.length?(o=new Zf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Zx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Jf=new be,ra=new U,_h=new U;function Jx(i,t,e){let n=new us,s=new dt,r=new dt,a=new _e,o=new Ro,c=new Co,l={},h=e.maxTextureSize,f={[Xi]:wn,[wn]:Xi,[cn]:cn},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:qx,fragmentShader:Xx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let p=this.type;this.render=function(y,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===ku&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ms),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=y.length;k<G;k++){let J=y[k],H=J.shadow;if(H===void 0){Xt("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ks){if(J.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(s.x,s.y,{format:Zi,type:kn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Ii(s.x,s.y,An),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=mi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe}else J.isPointLight?(H.map=new oa(s.x),H.map.depthTexture=new Ir(s.x,ri)):(H.map=new Sn(s.x,s.y),H.map.depthTexture=new Ii(s.x,s.y,ri)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=mi,this.type===Jr?(H.map.depthTexture.compareFunction=$?ah:rh,H.map.depthTexture.minFilter=nn,H.map.depthTexture.magFilter=nn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let A=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,b);let W=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let it=0;it<A;it++){let rt=H.getCamera(it);if(J.isPointLight){let N=H.camera,Y=H.matrix,ht=J.distance||N.far;ht!==N.far&&(N.far=ht,N.updateProjectionMatrix()),ra.setFromMatrixPosition(J.matrixWorld),N.position.copy(ra),_h.copy(N.position),_h.add(Yx[it]),N.up.copy(Zx[it]),N.lookAt(_h),N.updateMatrixWorld(),Y.makeTranslation(-ra.x,-ra.y,-ra.z),Jf.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Jf,N.coordinateSystem,N.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,it),i.clear();else{it===0&&(i.setRenderTarget(H.map),i.clear());let N=H.getViewport(it);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),B.viewport(a)}n=H.getFrustum(it),M(x,b,rt,J,W,this.type)}H.isPointLightShadow!==!0&&this.type===Ks&&v(H,b),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,L)};function v(y,x){let b=t.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Sn(s.x,s.y,{format:Zi,type:kn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function E(y,x,b,I){let C=null,L=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=C.uuid,D=x.uuid,k=l[B];k===void 0&&(k={},l[B]=k);let G=k[D];G===void 0&&(G=C.clone(),k[D]=G,x.addEventListener("dispose",T)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Ks?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=b}return C}function M(y,x,b,I,C,L){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Ks)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let k=t.update(y),G=y.material;if(Array.isArray(G)){let J=k.groups;for(let H=0,et=J.length;H<et;H++){let $=J[H],A=G[$.materialIndex];if(A&&A.visible){let W=E(y,A,I,L);y.onBeforeShadow(i,y,x,b,k,W,$),i.renderBufferDirect(b,null,k,W,y,$),y.onAfterShadow(i,y,x,b,k,W,$)}}}else if(G.visible){let J=E(y,G,I,L);y.onBeforeShadow(i,y,x,b,k,J,null),i.renderBufferDirect(b,null,k,J,y,null),y.onAfterShadow(i,y,x,b,k,J,null)}}let D=y.children;for(let k=0,G=D.length;k<G;k++)M(D[k],x,b,I,C,L)}function T(y){y.target.removeEventListener("dispose",T);for(let b in l){let I=l[b],C=y.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function $x(i,t){function e(){let P=!1,j=new _e,ot=null,pt=new _e(0,0,0,0);return{setMask:function(Mt){ot!==Mt&&!P&&(i.colorMask(Mt,Mt,Mt,Mt),ot=Mt)},setLocked:function(Mt){P=Mt},setClear:function(Mt,St,qt,ct,ee){ee===!0&&(Mt*=ct,St*=ct,qt*=ct),j.set(Mt,St,qt,ct),pt.equals(j)===!1&&(i.clearColor(Mt,St,qt,ct),pt.copy(j))},reset:function(){P=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ot=null,pt=null,Mt=null;return{setReversed:function(St){if(j!==St){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),j=St;let ct=Mt;Mt=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(St){St?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(St){ot!==St&&!P&&(i.depthMask(St),ot=St)},setFunc:function(St){if(j&&(St=yf[St]),pt!==St){switch(St){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=St}},setLocked:function(St){P=St},setClear:function(St){Mt!==St&&(Mt=St,j&&(St=1-St),i.clearDepth(St))},reset:function(){P=!1,ot=null,pt=null,Mt=null,j=!1}}}function s(){let P=!1,j=null,ot=null,pt=null,Mt=null,St=null,qt=null,ct=null,ee=null;return{setTest:function(Bt){P||(Bt?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Bt){j!==Bt&&!P&&(i.stencilMask(Bt),j=Bt)},setFunc:function(Bt,wt,ie){(ot!==Bt||pt!==wt||Mt!==ie)&&(i.stencilFunc(Bt,wt,ie),ot=Bt,pt=wt,Mt=ie)},setOp:function(Bt,wt,ie){(St!==Bt||qt!==wt||ct!==ie)&&(i.stencilOp(Bt,wt,ie),St=Bt,qt=wt,ct=ie)},setLocked:function(Bt){P=Bt},setClear:function(Bt){ee!==Bt&&(i.clearStencil(Bt),ee=Bt)},reset:function(){P=!1,j=null,ot=null,pt=null,Mt=null,St=null,qt=null,ct=null,ee=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,E=null,M=null,T=null,y=null,x=null,b=new Zt(0,0,0),I=0,C=!1,L=null,B=null,D=null,k=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec($)[1]),H=et>=1):$.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=et>=2);let A=null,W={},it=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),N=new _e().fromArray(it),Y=new _e().fromArray(rt);function ht(P,j,ot,pt){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(P,St),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<ot;qt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(j+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let It={};It[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Bs),V(!1),At(Fl),lt(i.CULL_FACE),ft(ms);function lt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Lt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function le(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function Dt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Jt(P,j){let ot=m,pt=!1;if(P){ot=d.get(j),ot===void 0&&(ot=[],d.set(j,ot));let Mt=P.textures;if(ot.length!==Mt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let St=0,qt=Mt.length;St<qt;St++)ot[St]=i.COLOR_ATTACHMENT0+St;ot.length=Mt.length,pt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ot)}function ae(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let Q={[gs]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};Q[Vu]=i.MIN,Q[Wu]=i.MAX;let ut={[qu]:i.ZERO,[Xu]:i.ONE,[Yu]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,j,ot,pt,Mt,St,qt,ct,ee,Bt){if(P===ms){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),P!==zu){if(P!==p||Bt!==C){if((v!==gs||T!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,T=gs),Bt)switch(P){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",P);break}E=null,M=null,y=null,x=null,b.set(0,0,0),I=0,p=P,C=Bt}return}Mt=Mt||j,St=St||ot,qt=qt||pt,(j!==v||Mt!==T)&&(i.blendEquationSeparate(Q[j],Q[Mt]),v=j,T=Mt),(ot!==E||pt!==M||St!==y||qt!==x)&&(i.blendFuncSeparate(ut[ot],ut[pt],ut[St],ut[qt]),E=ot,M=pt,y=St,x=qt),(ct.equals(b)===!1||ee!==I)&&(i.blendColor(ct.r,ct.g,ct.b,ee),b.copy(ct),I=ee),p=P,C=!1}function Pt(P,j){P.side===cn?Lt(i.CULL_FACE):lt(i.CULL_FACE);let ot=P.side===wn;j&&(ot=!ot),V(ot),P.blending===Qs&&P.transparent===!1?ft(ms):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pt=P.stencilWrite;o.setTest(pt),pt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),jt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function At(P){P!==Ou?(lt(i.CULL_FACE),P!==B&&(P===Fl?i.cullFace(i.BACK):P===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),B=P}function Rt(P){P!==D&&(H&&i.lineWidth(P),D=P)}function jt(P,j,ot){P?(lt(i.POLYGON_OFFSET_FILL),(k!==j||G!==ot)&&(k=j,G=ot,a.getReversed()&&(j=-j,ot=-ot),i.polygonOffset(j,ot))):Lt(i.POLYGON_OFFSET_FILL)}function ne(P){P?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Qt(P){P===void 0&&(P=i.TEXTURE0+J-1),A!==P&&(i.activeTexture(P),A=P)}function F(P,j,ot){ot===void 0&&(A===null?ot=i.TEXTURE0+J-1:ot=A);let pt=W[ot];pt===void 0&&(pt={type:void 0,texture:void 0},W[ot]=pt),(pt.type!==P||pt.texture!==j)&&(A!==ot&&(i.activeTexture(ot),A=ot),i.bindTexture(P,j||It[P]),pt.type=P,pt.texture=j)}function Ne(){let P=W[A];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function mt(){try{i.texSubImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function at(){try{i.texImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function st(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function gt(P,j){f[P]!==j&&(i.pixelStorei(P,j),f[P]=j)}function _t(P){N.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),N.copy(P))}function tt(P){Y.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function nt(P,j){let ot=l.get(j);ot===void 0&&(ot=new WeakMap,l.set(j,ot));let pt=ot.get(P);pt===void 0&&(pt=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,pt,pt),ot.set(P,pt))}function xt(P,j,ot){let Mt=l.get(j).get(P);c[Mt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,ot),c[Mt]=ot)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},A=null,W={},u={},c={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,E=null,M=null,T=null,y=null,x=null,b=new Zt(0,0,0),I=0,C=!1,L=null,B=null,D=null,k=null,G=null,N.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:le,getBoundFramebuffer:Dt,drawBuffers:Jt,useProgram:ae,setBlending:ft,setMaterial:Pt,setFlipSided:V,setCullFace:At,setLineWidth:Rt,setPolygonOffset:jt,setScissorTest:ne,activeTexture:Qt,bindTexture:F,unbindTexture:Ne,compressedTexImage2D:oe,compressedTexImage3D:Ee,texImage2D:q,texImage3D:at,pixelStorei:gt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:xt,texStorage2D:R,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Ge,compressedTexSubImage2D:Vt,compressedTexSubImage3D:$t,scissor:_t,viewport:tt,reset:Nt}}function Kx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return g?new OffscreenCanvas(R,S):ks("canvas")}function v(R,S,q){let at=1,st=$t(R);if((st.width>q||st.height>q)&&(at=q/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let gt=Math.floor(at*st.width),_t=Math.floor(at*st.height);u===void 0&&(u=p(gt,_t));let tt=S?p(gt,_t):u;return tt.width=gt,tt.height=_t,tt.getContext("2d").drawImage(R,0,0,gt,_t),Xt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+gt+"x"+_t+")."),tt}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function E(R){return R.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,q,at,st,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;at&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),q===i.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),S===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),q===i.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),q===i.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),S===i.RGBA){let nt=gt?wr:fe.getTransfer(st);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=nt===ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),q===i.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,S){let q;return R?S===null||S===ri||S===_s?q=i.DEPTH24_STENCIL8:S===An?q=i.DEPTH32F_STENCIL8:S===js&&(q=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ri||S===_s?q=i.DEPTH_COMPONENT24:S===An?q=i.DEPTH_COMPONENT32F:S===js&&(q=i.DEPTH_COMPONENT16),q}function b(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oe&&R.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),_.register(R,S,S)}function C(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function L(R){D(R.target)}function B(R){k(R.target)}function D(R){R.removeEventListener("dispose",L),C(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function k(R){R.removeEventListener("dispose",B),C(R),et(R)}function G(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):D(S))}m.clear(),f.clear()}function J(R){let S=n.get(R);if(S.__webglInit===void 0)return;let q=R.source,at=d.get(q);if(at){let st=at[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&H(R),Object.keys(at).length===0&&d.delete(q)}n.remove(R)}function H(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let q=R.source,at=d.get(q);delete at[S.__cacheKey],a.memory.textures--}function et(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&D(q),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let gt=0;gt<S.__webglFramebuffer[st].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[st][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=R.textures;for(let st=0,gt=at.length;st<gt;st++){let _t=n.get(at[st]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(at[st])}n.remove(R)}let $=0;function A(){$=0}function W(){return $}function it(R){$=R}function rt(){let R=$;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function N(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){let q=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let at=R.image;if(at===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,R,S);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function ht(R,S){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){ft(q,R,S);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function It(R,S){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){ft(q,R,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function lt(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Pt(q,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let Lt={[ho]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},le={[Oe]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[$l]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[of]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},Dt={[uf]:i.NEVER,[oh]:i.ALWAYS,[ff]:i.LESS,[rh]:i.LEQUAL,[df]:i.EQUAL,[ah]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function Jt(R,S){let q=S.magFilter,at=S.minFilter;if(S.type===An&&S.format!==mi&&S.format!==yi&&t.has("OES_texture_float_linear")===!1&&((q!==Oe||at!==Oe&&at!==Go)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Oe,at=at!==Oe&&at!==nn&&S.mipmaps.length>0?Go:Oe),i.texParameteri(R,i.TEXTURE_WRAP_S,Lt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Lt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Lt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,le[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,le[at]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Oe||S.minFilter!==$l&&S.minFilter!==xs||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ae(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),I(S));let at=S.source,st=d.get(at);st===void 0&&(st={},d.set(at,st));let gt=N(S);if(gt!==R.__cacheKey){st[gt]===void 0&&(st[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),st[gt].usedTimes++;let _t=st[R.__cacheKey];_t!==void 0&&(st[R.__cacheKey].usedTimes--,_t.usedTimes===0&&H(S)),R.__cacheKey=gt,R.__webglTexture=st[gt].texture}return q}function Q(R,S,q){return Math.floor(Math.floor(R/q)/S)}function ut(R,S,q,at){let gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,at,S.data);else{gt.sort((Nt,P)=>Nt.start-P.start);let _t=0;for(let Nt=1;Nt<gt.length;Nt++){let P=gt[_t],j=gt[Nt],ot=P.start+P.count,pt=Q(j.start,S.width,4),Mt=Q(P.start,S.width,4);j.start<=ot+1&&pt===Mt&&Q(j.start+j.count-1,S.width,4)===pt?P.count=Math.max(P.count,j.start+j.count-P.start):(++_t,gt[_t]=j)}gt.length=_t+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Nt=0,P=gt.length;Nt<P;Nt++){let j=gt[Nt],ot=Math.floor(j.start/4),pt=Math.ceil(j.count/4),Mt=ot%S.width,St=Math.floor(ot/S.width),qt=pt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,qt,ct,q,at,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ft(R,S,q){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let st=ae(R,S),gt=S.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+q);let _t=n.get(gt);if(gt.version!==_t.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ct=fe.getPrimaries(fe.workingColorSpace),ee=S.colorSpace===Di?null:fe.getPrimaries(S.colorSpace),Bt=S.colorSpace===Di||ct===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=v(S.image,!1,s.maxTextureSize);nt=Vt(S,nt);let xt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),P=y(S.internalFormat,xt,Nt,S.normalized,S.colorSpace,S.isVideoTexture);Jt(at,S);let j,ot=S.mipmaps,pt=S.isVideoTexture!==!0,Mt=_t.__version===void 0||st===!0,St=gt.dataReady,qt=b(S,nt);if(S.isDepthTexture)P=x(S.format===yi,S.type),Mt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,P,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,P,nt.width,nt.height,0,xt,Nt,null));else if(S.isDataTexture)if(ot.length>0){pt&&Mt&&e.texStorage2D(i.TEXTURE_2D,qt,P,ot[0].width,ot[0].height);for(let ct=0,ee=ot.length;ct<ee;ct++)j=ot[ct],pt?St&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,xt,Nt,j.data):e.texImage2D(i.TEXTURE_2D,ct,P,j.width,j.height,0,xt,Nt,j.data);S.generateMipmaps=!1}else pt?(Mt&&e.texStorage2D(i.TEXTURE_2D,qt,P,nt.width,nt.height),St&&ut(S,nt,xt,Nt)):e.texImage2D(i.TEXTURE_2D,0,P,nt.width,nt.height,0,xt,Nt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,P,ot[0].width,ot[0].height,nt.depth);for(let ct=0,ee=ot.length;ct<ee;ct++)if(j=ot[ct],S.format!==ai)if(xt!==null)if(pt){if(St)if(S.layerUpdates.size>0){let Bt=gh(j.width,j.height,S.format,S.type);for(let wt of S.layerUpdates){let ie=j.data.subarray(wt*Bt/j.data.BYTES_PER_ELEMENT,(wt+1)*Bt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,wt,j.width,j.height,1,xt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,xt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,P,j.width,j.height,nt.depth,0,j.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,xt,Nt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,P,j.width,j.height,nt.depth,0,xt,Nt,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pt&&Mt&&e.texStorage2D(i.TEXTURE_2D,qt,P,ot[0].width,ot[0].height);for(let ct=0,ee=ot.length;ct<ee;ct++)j=ot[ct],S.format!==ai?xt!==null?pt?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,xt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,P,j.width,j.height,0,j.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?St&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,xt,Nt,j.data):e.texImage2D(i.TEXTURE_2D,ct,P,j.width,j.height,0,xt,Nt,j.data)}else if(S.isDataArrayTexture)if(pt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,P,nt.width,nt.height,nt.depth),St)if(S.layerUpdates.size>0){let ct=gh(nt.width,nt.height,S.format,S.type);for(let ee of S.layerUpdates){let Bt=nt.data.subarray(ee*ct/nt.data.BYTES_PER_ELEMENT,(ee+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,nt.width,nt.height,1,xt,Nt,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Nt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,nt.width,nt.height,nt.depth,0,xt,Nt,nt.data);else if(S.isData3DTexture)pt?(Mt&&e.texStorage3D(i.TEXTURE_3D,qt,P,nt.width,nt.height,nt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Nt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,P,nt.width,nt.height,nt.depth,0,xt,Nt,nt.data);else if(S.isFramebufferTexture){if(Mt)if(pt)e.texStorage2D(i.TEXTURE_2D,qt,P,nt.width,nt.height);else{let ct=nt.width,ee=nt.height;for(let Bt=0;Bt<qt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,P,ct,ee,0,xt,Nt,null),ct>>=1,ee>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),f.add(S),ct.onpaint=ie=>{let Ye=ie.changedElements;for(let Qn of f)Ye.includes(Qn.image)&&(Qn.needsUpdate=!0)},ct.requestPaint();return}let ee;try{ee=ct.getElementImageDefaultSize(nt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ct.requestPaint();return}let Bt=Math.ceil(ee.width),wt=Math.ceil(ee.height);if(Bt===0||wt===0)return;(Mt||R.__width!==Bt||R.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Bt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(pt&&Mt){let ct=$t(ot[0]);e.texStorage2D(i.TEXTURE_2D,qt,P,ct.width,ct.height)}for(let ct=0,ee=ot.length;ct<ee;ct++)j=ot[ct],pt?St&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt,Nt,j):e.texImage2D(i.TEXTURE_2D,ct,P,xt,Nt,j);S.generateMipmaps=!1}else if(pt){if(Mt){let ct=$t(nt);e.texStorage2D(i.TEXTURE_2D,qt,P,ct.width,ct.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Nt,nt)}else e.texImage2D(i.TEXTURE_2D,0,P,xt,Nt,nt);E(S)&&S.mipmapsAutoUpdate===!0&&M(at),_t.__version=gt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Pt(R,S,q){if(S.image.length!==6)return;let at=ae(R,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let gt=n.get(st);if(st.version!==gt.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let _t=fe.getPrimaries(fe.workingColorSpace),tt=S.colorSpace===Di?null:fe.getPrimaries(S.colorSpace),nt=S.colorSpace===Di||_t===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,Nt=S.image[0]&&S.image[0].isDataTexture,P=[];for(let wt=0;wt<6;wt++)!xt&&!Nt?P[wt]=v(S.image[wt],!0,s.maxCubemapSize):P[wt]=Nt?S.image[wt].image:S.image[wt],P[wt]=Vt(S,P[wt]);let j=P[0],ot=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),Mt=y(S.internalFormat,ot,pt,S.normalized,S.colorSpace),St=S.isVideoTexture!==!0,qt=gt.__version===void 0||at===!0,ct=st.dataReady,ee=b(S,j);Jt(i.TEXTURE_CUBE_MAP,S);let Bt;if(S.isDepthTexture){if(Mt=x(S.format===yi,S.type),qt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,j.width,j.height,0,ot,pt,null)}else if(xt){St&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Mt,j.width,j.height);for(let wt=0;wt<6;wt++){Bt=P[wt].mipmaps;for(let ie=0;ie<Bt.length;ie++){let Ye=Bt[ie];S.format!==ai?ot!==null?St?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,Ye.width,Ye.height,ot,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,Ye.width,Ye.height,0,Ye.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,Ye.width,Ye.height,ot,pt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,Ye.width,Ye.height,0,ot,pt,Ye.data)}}}else{if(Bt=S.mipmaps,St&&qt){Bt.length>0&&ee++;let wt=$t(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Nt){St?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,P[wt].width,P[wt].height,ot,pt,P[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,P[wt].width,P[wt].height,0,ot,pt,P[wt].data);for(let ie=0;ie<Bt.length;ie++){let Qn=Bt[ie].image[wt].image;St?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,Qn.width,Qn.height,ot,pt,Qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,Qn.width,Qn.height,0,ot,pt,Qn.data)}}else{St?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ot,pt,P[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,ot,pt,P[wt]);for(let ie=0;ie<Bt.length;ie++){let Ye=Bt[ie];St?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,ot,pt,Ye.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,ot,pt,Ye.image[wt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=st.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function V(R,S,q,at,st,gt){let _t=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),nt=y(q.internalFormat,_t,tt,q.normalized,q.colorSpace),xt=n.get(S),Nt=n.get(q);if(Nt.__renderTarget=S,!xt.__hasExternalTextures){let P=Math.max(1,S.width>>gt),j=Math.max(1,S.height>>gt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,gt,nt,P,j,S.depth,0,_t,tt,null):e.texImage2D(st,gt,nt,P,j,0,_t,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,Nt.__webglTexture,0,Ee(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,Nt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(R,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let at=S.depthTexture,st=at&&at.isDepthTexture?at.type:null,gt=x(S.stencilBuffer,st),_t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(S),gt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,R)}else{let at=S.textures;for(let st=0;st<at.length;st++){let gt=at[st],_t=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),nt=y(gt.internalFormat,_t,tt,gt.normalized,gt.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(S),nt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(S),nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(R,S,q){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let gt=at?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),at?lt(S.depthTexture,0):Y(S.depthTexture,0);let _t=st.__webglTexture,tt=Ee(S),nt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,xt=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===mi)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,_t,0);else if(S.depthTexture.format===yi)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){let S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=at}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)Rt(S.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Rt(S.__webglFramebuffer[0],R,0):Rt(S.__webglFramebuffer,R,0);else if(q){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),At(S.__webglDepthbuffer[at],R,!1);else{let st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),At(S.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(R,S,q){let at=n.get(R);S!==void 0&&V(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&jt(R)}function Qt(R){let S=R.texture,q=n.get(R),at=n.get(S);R.addEventListener("dispose",B),I(R);let st=R.textures,gt=R.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,a.memory.textures++),gt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let nt=0;nt<S.mipmaps.length;nt++)q.__webglFramebuffer[tt][nt]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(_t)for(let tt=0,nt=st.length;tt<nt;tt++){let xt=n.get(st[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let nt=st[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let xt=r.convert(nt.format,nt.colorSpace),Nt=r.convert(nt.type),P=y(nt.internalFormat,xt,Nt,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),j=Ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),At(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)V(q.__webglFramebuffer[tt][nt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else V(q.__webglFramebuffer[tt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,nt=st.length;tt<nt;tt++){let xt=st[tt],Nt=n.get(xt),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Nt.__webglTexture),Jt(P,xt),V(q.__webglFramebuffer,R,xt,i.COLOR_ATTACHMENT0+tt,P,0),E(xt)&&M(P)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),Jt(tt,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)V(q.__webglFramebuffer[nt],R,S,i.COLOR_ATTACHMENT0,tt,nt);else V(q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,tt,0);E(S)?M(tt):S.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&jt(R)}function F(R){let S=R.textures;for(let q=0,at=S.length;q<at;q++){let st=S[q];if(E(st)&&st.mipmapsAutoUpdate===!0){let gt=T(R),_t=n.get(st).__webglTexture;e.bindTexture(gt,_t),M(gt),e.unbindTexture()}}}let Ne=[];function oe(R){if(R.samples>0){if(mt(R)===!1){let S=R.textures,q=R.width,at=R.height,st=i.COLOR_BUFFER_BIT,gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(R),tt=S.length>1;if(tt)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Nt=n.get(S[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,q,at,0,0,q,at,st,i.NEAREST),c===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ne.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Nt=n.get(S[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ge(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Vt(R,S){let q=R.colorSpace,at=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==ls&&q!==Di&&(fe.getTransfer(q)===ye?(at!==ai||st!==Bn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",q)),S}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=rt,this.resetTextureUnits=A,this.getTextureUnits=W,this.setTextureUnits=it,this.setTexture2D=Y,this.setTexture2DArray=ht,this.setTexture3D=It,this.setTextureCube=lt,this.rebindTextures=ne,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=mt,this.dispose=G}function Qx(i,t){function e(n,s=Di){let r,a=fe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===nh)return i.RGB;if(n===ai)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===jr||n===ta||n===ea||n===na)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===jo||n===tc||n===ec||n===nc||n===ia||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===jo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Mc||n===sa||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:jx,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new Th,p={},v=e.getContextAttributes(),E=null,M=null,T=[],y=[],x=new dt,b=null,I=null,C=new Mn;C.viewport=new _e;let L=new Mn;L.viewport=new _e;let B=[C,L],D=new zo,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Y=T[N];return Y===void 0&&(Y=new Hs,T[N]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(N){let Y=T[N];return Y===void 0&&(Y=new Hs,T[N]=Y),Y.getGripSpace()},this.getHand=function(N){let Y=T[N];return Y===void 0&&(Y=new Hs,T[N]=Y),Y.getHandSpace()};function J(N){let Y=y.indexOf(N.inputSource);if(Y===-1)return;let ht=T[Y];ht!==void 0&&(ht.update(N.inputSource,N.frame,l||a),ht.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let N=0;N<T.length;N++){let Y=y[N];Y!==null&&(y[N]=null,T[N].disconnect(Y))}k=null,G=null,g.reset();for(let N in p)delete p[N];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,M=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let N=I.camera;N.fov=I.fov,N.zoom=I.zoom,N.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,It=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?yi:mi,It=v.stencil?_s:ri);let Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Sn(u.textureWidth,u.textureHeight,{format:ai,type:Bn,depthTexture:new Ii(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Sn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(N){for(let Y=0;Y<N.removed.length;Y++){let ht=N.removed[Y],It=y.indexOf(ht);It>=0&&(y[It]=null,T[It].disconnect(ht))}for(let Y=0;Y<N.added.length;Y++){let ht=N.added[Y],It=y.indexOf(ht);if(It===-1){for(let Lt=0;Lt<T.length;Lt++)if(Lt>=y.length){y.push(ht),It=Lt;break}else if(y[Lt]===null){y[Lt]=ht,It=Lt;break}if(It===-1)break}let lt=T[It];lt&&lt.connect(ht)}}function $(N,Y){Y===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Y.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let Y=N.near,ht=N.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),D.near=L.near=C.near=Y,D.far=L.far=C.far=ht,(k!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,G=D.far),D.layers.mask=N.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let It=N.parent,lt=D.cameras;$(D,It);for(let Lt=0;Lt<lt.length;Lt++)$(lt[Lt],It);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&N.isPerspectiveCamera&&(I={camera:N,fov:N.fov,zoom:N.zoom}),A(N,D,It)};function A(N,Y,ht){ht===null?N.matrix.copy(Y.matrixWorld):(N.matrix.copy(ht.matrixWorld),N.matrix.invert(),N.matrix.multiply(Y.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Y.projectionMatrix),N.projectionMatrixInverse.copy(Y.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=po*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(N){c=N,u!==null&&(u.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(N){return p[N]};let W=null;function it(N,Y){if(h=Y.getViewerPose(l||a),m=Y,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;ht.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let Dt=0;Dt<ht.length;Dt++){let Jt=ht[Dt],ae=null;if(d!==null)ae=d.getViewport(Jt);else{let ut=f.getViewSubImage(u,Jt);ae=ut.viewport,Dt===0&&(t.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(M))}let Q=B[Dt];Q===void 0&&(Q=new Mn,Q.layers.enable(Dt),Q.viewport=new _e,B[Dt]=Q),Q.matrix.fromArray(Jt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Jt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ae.x,ae.y,ae.width,ae.height),Dt===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(Q)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Dt=f.getDepthInformation(ht[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Dt=0;Dt<ht.length;Dt++){let Jt=ht[Dt].camera;if(Jt){let ae=p[Jt];ae||(ae=new Pr,p[Jt]=ae);let Q=f.getCameraImage(Jt);ae.sourceTexture=Q}}}}for(let ht=0;ht<T.length;ht++){let It=y[ht],lt=T[ht];It!==null&&lt!==void 0&&lt.update(It,Y,l||a)}W&&W(N,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let rt=new $f;rt.setAnimationLoop(it),this.setAnimationLoop=function(N){W=N},this.dispose=function(){}}},e_=new be,ad=new Kt;ad.set(-1,0,0,0,1,0,0,0,1);function n_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===wn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===wn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),E=v.envMap,M=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ad),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,t,e,n){let s={},r={};function a(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,E){let M=s[v.id];M===void 0&&(m(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",g));let T=E.program;n.updateUBOMapping(v,T);let y=t.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let E=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,x=M.length;y<x;y++){let b=M[y];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],y,I,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,M,T){if(u(v,E,M,T)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let C=x[I],L=_(C,!0);f(C,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,T){let y=v.value,x=E+"_"+M;if(Array.isArray(y)){T[x]===void 0&&(T[x]=[]);let b=T[x],I=!1;for(let C=0;C<y.length;C++)d(y[C],b,C)===!0&&(I=!0);return I}return d(y,T,x)}function d(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let T=E[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let E=v.uniforms,M=0,T=16;for(let x=0,b=E.length;x<b;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,L=I.length;C<L;C++){let B=I[C],D=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(E[x])||Array.isArray(B.value),G=M;for(let H=0,et=D.length;H<et;H++){let $=D[H],A=_($,k),W=M%T,it=W%A.boundary,rt=W+it;M+=it,rt!==0&&T-rt<A.storage&&(M+=T-rt),H===0&&(G=M),M+=A.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((M-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let y=M%T;return y>0&&(M+=T-y),v.__size=M,v.__cache={},this}function _(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function r_(){return bi===null&&(bi=new yo(s_,16,16,Zi,kn),bi.name="DFG_LUT",bi.minFilter=nn,bi.magFilter=nn,bi.wrapS=di,bi.wrapT=di,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Ic=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=d,g=new Set([Yo,Xo,qo]),p=new Set([Bn,ri,js,_s,Vo,Wo]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,B=null,D=null,k=null,G=null;this._outputColorSpace=Un;let J=0,H=0,et=null,$=-1,A=null,W=new _e,it=new _e,rt=null,N=new Zt(0),Y=0,ht=e.width,It=e.height,lt=1,Lt=null,le=null,Dt=new _e(0,0,ht,It),Jt=new _e(0,0,ht,It),ae=!1,Q=new us,ut=new bo,ft=!1,Pt=!1,V=new be,At=new U,Rt=new _e,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Qt(){return et===null?lt:1}let F=n;function Ne(w,O){return e.getContext(w,O)}let oe,Ee,mt,Ge,Vt,$t,R,S,q,at,st,gt,_t,tt,nt,xt,Nt,P,j,ot,pt,Mt,St;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let O="webgl2";if(F=Ne(O,w),F===null)throw Ne(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(w){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Wt("WebGLRenderer: "+w.message),w}function qt(){oe=new g1(F),oe.init(),pt=new Qx(F,oe),Ee=new r1(F,oe,t,pt),mt=new $x(F,oe),Ee.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),D=F.createFramebuffer(),k=F.createFramebuffer(),G=F.createFramebuffer(),Ge=new v1(F),Vt=new Fx,$t=new Kx(F,oe,mt,Vt,Ee,pt,Ge),R=new m1(C),S=new _m(F),Mt=new i1(F,S),q=new x1(F,S,Ge,Mt),at=new b1(F,q,S,Mt,Ge),P=new y1(F,Ee,$t),nt=new a1(Vt),st=new Ux(C,R,oe,Ee,Mt,nt),gt=new n_(C,Vt),_t=new Bx,tt=new Wx(oe),Nt=new n1(C,R,mt,at,m,c),xt=new Jx(C,at,Ee),St=new i_(F,Ge,Ee,mt),j=new s1(F,oe,Ge),ot=new _1(F,oe,Ge),Ge.programs=st.programs,C.capabilities=Ee,C.extensions=oe,C.properties=Vt,C.renderLists=_t,C.shadowMap=xt,C.state=mt,C.info=Ge}_!==Bn&&(I=new S1(_,e.width,e.height,o,s,r));let ct=new Ah(C,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(w){w===void 0||w===lt||(lt=w,this.setSize(ht,It,!1))},this.getSize=function(w){return w.set(ht,It)},this.setSize=function(w,O,K=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,It=O,e.width=Math.floor(w*lt),e.height=Math.floor(O*lt),K===!0&&(e.style.width=w+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(ht*lt,It*lt).floor()},this.setDrawingBufferSize=function(w,O,K){ht=w,It=O,lt=K,e.width=Math.floor(w*K),e.height=Math.floor(O*K),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===Bn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(Dt)},this.setViewport=function(w,O,K,X){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,O,K,X),mt.viewport(W.copy(Dt).multiplyScalar(Qt()).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,O,K,X){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,O,K,X),mt.scissor(it.copy(Jt).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){mt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,K=!0){let X=0;if(w){let Z=!1;if(et!==null){let vt=et.texture.format;Z=g.has(vt)}if(Z){let vt=et.texture.type,Ut=p.has(vt),yt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),zt=yt.r,Yt=yt.g,ue=yt.b;Ut?(v[0]=zt,v[1]=Yt,v[2]=ue,v[3]=Ct,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=zt,E[1]=Yt,E[2]=ue,E[3]=Ct,F.clearBufferiv(F.COLOR,0,E))}else X|=F.COLOR_BUFFER_BIT}O&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),Nt.dispose(),_t.dispose(),tt.dispose(),$t.dispose(),Vt.dispose(),R.dispose(),at.dispose(),q.dispose(),Mt.dispose(),St.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",$h),ct.removeEventListener("sessionend",Kh),ts.stop()};function ee(w){w.preventDefault(),hh("WebGLRenderer: Context Lost."),L=!0}function Bt(){hh("WebGLRenderer: Context Restored."),L=!1;let w=Ge.autoReset,O=xt.enabled,K=xt.autoUpdate,X=xt.needsUpdate,Z=xt.type;qt(),Ge.autoReset=w,xt.enabled=O,xt.autoUpdate=K,xt.needsUpdate=X,xt.type=Z}function wt(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){let O=w.target;O.removeEventListener("dispose",ie),Ye(O)}function Ye(w){Qn(w),Vt.remove(w)}function Qn(w){let O=Vt.get(w).programs;O!==void 0&&(O.forEach(function(K){st.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,K,X,Z,vt){O===null&&(O=jt);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,yt=Kd(w,O,K,X,Z);mt.setMaterial(X,Ut);let Ct=K.index,zt=1;if(X.wireframe===!0){if(Ct=q.getWireframeAttribute(K),Ct===void 0)return;zt=2}let Yt=K.drawRange,ue=K.attributes.position,Ot=Yt.start*zt,ce=(Yt.start+Yt.count)*zt;vt!==null&&(Ot=Math.max(Ot,vt.start*zt),ce=Math.min(ce,(vt.start+vt.count)*zt)),Ct!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,Ct.count)):ue!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,ue.count));let He=ce-Ot;if(He<0||He===1/0)return;Mt.setup(Z,X,yt,K,Ct);let Re,Te=j;if(Ct!==null&&(Re=S.get(Ct),Te=ot,Te.setIndex(Re)),Z.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*Qt()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(Z.isLine){let pn=X.linewidth;pn===void 0&&(pn=1),mt.setLineWidth(pn*Qt()),Z.isLineSegments?Te.setMode(F.LINES):Z.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else Z.isPoints?Te.setMode(F.POINTS):Z.isSprite&&Te.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Te.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let pn=Z._multiDrawStarts,Ft=Z._multiDrawCounts,bn=Z._multiDrawCount,ve=Ct?S.get(Ct).bytesPerElement:1,es=Vt.get(X).currentProgram.getUniforms();for(let mn=0;mn<bn;mn++)es.setValue(F,"_gl_DrawID",mn),Te.render(pn[mn]/ve,Ft[mn])}else if(Z.isInstancedMesh)Te.renderInstances(Ot,He,Z.count);else if(K.isInstancedBufferGeometry){let pn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,pn);Te.renderInstances(Ot,He,Ft)}else Te.render(Ot,He)};function Jh(w,O,K,X){B!==null&&w.isNodeMaterial&&B.setObject(X,w),ft===!0&&nt.setState(w,K,!1),w.transparent===!0&&w.side===cn&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,mr(w,O,X),w.side=Xi,w.needsUpdate=!0,mr(w,O,X),w.side=cn):mr(w,O,X)}this.compile=function(w,O,K=null){K===null&&(K=w),B!==null&&B.renderStart(w,O,K),y=tt.get(K),y.init(O),b.push(y),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),w!==K&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),Pt=this.localClippingEnabled,ft=nt.init(this.clippingPlanes,Pt),ft===!0&&nt.setGlobalState(this.clippingPlanes,O),B!==null&&xt.render(y.state.shadowsArray,K,O);let X=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let yt=vt[Ut];Jh(yt,K,O,Z),X.add(yt)}else Jh(vt,K,O,Z),X.add(vt)}),y=b.pop(),B!==null&&B.renderEnd(),X},this.compileAsync=function(w,O,K=null){let X=this.compile(w,O,K);return new Promise(Z=>{function vt(){if(X.forEach(function(Ut){let Ct=Vt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Ut)}),X.size===0){Z(w);return}setTimeout(vt,10)}oe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let jc=null;function Jd(w){jc&&jc(w)}function $h(){ts.stop()}function Kh(){ts.start()}let ts=new $f;ts.setAnimationLoop(Jd),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(w){jc=w,ct.setAnimationLoop(w),w===null?ts.stop():ts.start()},ct.addEventListener("sessionstart",$h),ct.addEventListener("sessionend",Kh),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(w,O);let K=ct.enabled===!0&&ct.isPresenting===!0,X=I!==null&&(et===null||K)&&I.begin(C,et);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,et),y=tt.get(w,b.length),y.init(O),y.state.textureUnits=$t.getTextureUnits(),b.push(y),V.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):Q.setFromProjectionMatrix(V,Vn,O.reversedDepth),Pt=this.localClippingEnabled,ft=nt.init(this.clippingPlanes,Pt),T=_t.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&tl(Ut,O,-1/0,C.sortObjects)}tl(w,O,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(y.state.lightsArray),C.sortObjects===!0&&T.sort(Lt,le),ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ne&&Nt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&nt.beginShadows();let Z=y.state.shadowsArray;if(xt.render(Z,w,O),ft===!0&&nt.endShadows(),(X&&I.hasRenderPass())===!1){let Ut=T.opaque,yt=T.transmissive;if(y.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(yt.length>0)for(let zt=0,Yt=Ct.length;zt<Yt;zt++){let ue=Ct[zt];jh(Ut,yt,w,ue)}ne&&Nt.render(w);for(let zt=0,Yt=Ct.length;zt<Yt;zt++){let ue=Ct[zt];Qh(T,w,ue,ue.viewport)}}else yt.length>0&&jh(Ut,yt,w,O),ne&&Nt.render(w),Qh(T,w,O)}et!==null&&H===0&&($t.updateMultisampleRenderTarget(et),$t.updateRenderTargetMipmap(et)),X&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),Mt.resetDefaultState(),$=-1,A=null,b.pop(),b.length>0?(y=b[b.length-1],$t.setTextureUnits(y.state.textureUnits),ft===!0&&nt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function tl(w,O,K,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Ut=O.isArrayCamera?ut:Q;if(!w.frustumCulled||w.intersectsFrustum(Ut)){X&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(V);let yt=at.update(w),Ct=w.material;Ct.visible&&T.push(w,yt,Ct,K,Rt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=O.isArrayCamera?ut:Q;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let yt=at.update(w),Ct=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Rt.copy(yt.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(V)),Array.isArray(Ct)){let zt=yt.groups;for(let Yt=0,ue=zt.length;Yt<ue;Yt++){let Ot=zt[Yt],ce=Ct[Ot.materialIndex];ce&&ce.visible&&T.push(w,yt,ce,K,Rt.z,Ot,O)}}else Ct.visible&&T.push(w,yt,Ct,K,Rt.z,null,O)}}}let vt=w.children;for(let Ut=0,yt=vt.length;Ut<yt;Ut++)tl(vt[Ut],O,K,X)}function Qh(w,O,K,X){let{opaque:Z,transmissive:vt,transparent:Ut}=w;y.setupLightsView(K),ft===!0&&nt.setGlobalState(C.clippingPlanes,K),X&&mt.viewport(W.copy(X)),Z.length>0&&Ea(Z,O,K),vt.length>0&&Ea(vt,O,K),Ut.length>0&&Ea(Ut,O,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function jh(w,O,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let Ot=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Sn(1,1,{generateMipmaps:!0,type:Ot?kn:Bn,minFilter:xs,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let vt=y.state.transmissionRenderTarget[X.id],Ut=X.viewport||W;vt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(N),Y=C.getClearAlpha(),Y<1&&C.setClearColor(16777215,.5),C.clear(),ne&&Nt.render(K);let Yt=C.toneMapping;C.toneMapping=Xn;let ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),ft===!0&&nt.setGlobalState(C.clippingPlanes,X),Ea(w,K,X),$t.updateMultisampleRenderTarget(vt),$t.updateRenderTargetMipmap(vt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,He=O.length;ce<He;ce++){let Re=O[ce],{object:Te,geometry:pn,material:Ft,group:bn}=Re;if(Ft.side===cn&&Te.layers.test(X.layers)){let ve=Ft.side;Ft.side=wn,Ft.needsUpdate=!0,tu(Te,K,X,pn,Ft,bn),Ft.side=ve,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&($t.updateMultisampleRenderTarget(vt),$t.updateRenderTargetMipmap(vt))}C.setRenderTarget(yt,Ct,zt),C.setClearColor(N,Y),ue!==void 0&&(X.viewport=ue),C.toneMapping=Yt}function Ea(w,O,K){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,vt=w.length;Z<vt;Z++){let Ut=w[Z],{object:yt,geometry:Ct,group:zt}=Ut,Yt=Ut.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),yt.layers.test(K.layers)&&tu(yt,O,K,Ct,Yt,zt)}}function tu(w,O,K,X,Z,vt){B!==null&&Z.isNodeMaterial&&B.setObject(w,Z),w.onBeforeRender(C,O,K,X,Z,vt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(C,O,K,X,w,vt),Z.transparent===!0&&Z.side===cn&&Z.forceSinglePass===!1?(Z.side=wn,Z.needsUpdate=!0,C.renderBufferDirect(K,O,X,Z,w,vt),Z.side=Xi,Z.needsUpdate=!0,C.renderBufferDirect(K,O,X,Z,w,vt),Z.side=cn):C.renderBufferDirect(K,O,X,Z,w,vt),w.onAfterRender(C,O,K,X,Z,vt)}function eu(w){let O=0;for(let K of w)K.texture!==null&&O++;return O}function mr(w,O,K){O.isScene!==!0&&(O=jt);let X=Vt.get(w),Z=y.state.lights,vt=y.state.shadowsArray,Ut=Z.state.version,yt=st.getParameters(w,Z.state,vt,O,K,y.state.lightProbeGridArray),Ct=st.getProgramCacheKey(yt),zt=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=R.get(w.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",ie),zt=new Map,X.programs=zt,X.programVariants=new Map);let ue=zt.get(Ct);if(ue!==void 0){if(X.currentProgram===ue&&X.lightsStateVersion===Ut)return iu(w,yt),ue}else yt.uniforms=st.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,K,yt),w.onBeforeCompile(yt,C),ue=st.acquireProgram(yt,Ct),zt.set(Ct,ue),X.uniforms=yt.uniforms;let Ot=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=nt.uniform),iu(w,yt),X.needsLights=jd(w),X.lightsStateVersion=Ut,X.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.sunLights.value=Z.state.sun,Ot.sunLightShadows.value=Z.state.sunShadow,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ot.sunShadowCascade.value=Z.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=eu(y.state.lightProbeGridArray),X.currentProgram=ue,X.uniformsList=null,ue}function $d(w,O,K,X,Z){let vt=Vt.get(w),Ut=vt.currentProgram.id+","+X+","+Z,yt=vt.programVariants.get(Ut);return yt===void 0?(yt=mr(w,O,K),vt.programVariants.set(Ut,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=X,vt.toneMapping=Z),yt}function nu(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=er.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function iu(w,O){let K=Vt.get(w);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Kd(w,O,K,X,Z){O.isScene!==!0&&(O=jt),$t.resetTextureUnits();let vt=O.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,yt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:fe.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=R.get(X.envMap||Ut,Ct),Yt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!K.morphAttributes.position,ce=!!K.morphAttributes.normal,He=!!K.morphAttributes.color,Re=Xn;X.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pn=Te!==void 0?Te.length:0,Ft=Vt.get(X),bn=y.state.lights;if(ft===!0&&(Pt===!0||w!==A)){let Pe=w===A&&X.id===$;nt.setState(X,w,Pe)}let ve=!1,es=!1;X.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==bn.state.version||Z.isBatchedMesh&&Ft.batching===!1||!Z.isBatchedMesh&&Ft.batching===!0||Z.isBatchedMesh&&Ft.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ft.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ft.instancing===!1||!Z.isInstancedMesh&&Ft.instancing===!0||Z.isSkinnedMesh&&Ft.skinning===!1||!Z.isSkinnedMesh&&Ft.skinning===!0||Z.isInstancedMesh&&Ft.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ft.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ft.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ft.instancingMorph===!1&&Z.morphTexture!==null||Ft.envMap!==zt||X.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==nt.numPlanes||Ft.numIntersection!==nt.numIntersection)||Ft.vertexAlphas!==Yt||Ft.vertexTangents!==ue||Ft.morphTargets!==Ot||Ft.morphNormals!==ce||Ft.morphColors!==He||Ft.morphTargetsCount!==pn||Ft.numLightProbeGrids!==eu(y.state.lightProbeGridArray)?ve=!0:(Ft.outputColorSpace!==yt||Ft.toneMapping!==Re)&&(es=!0):(ve=!0,Ft.__version=X.version);let mn=Ft.currentProgram;(ve===!0||es===!0)&&(mn=es===!0?$d(X,O,Z,yt,Re):mr(X,O,Z),B&&X.isNodeMaterial&&B.onUpdateProgram(X,mn,Ft));let Ta=!1,Ui=!1,ns=!1,xe=mn.getUniforms(),en=Ft.uniforms;if(mt.useProgram(mn.program)&&(Ta=!0,Ui=!0,ns=!0),X.id!==$&&($=X.id,Ui=!0),Ta||A!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xe.setValue(F,"projectionMatrix",w.projectionMatrix),xe.setValue(F,"viewMatrix",w.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(F,At.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),A!==w&&(A=w,Ui=!0,ns=!0)}if(Ft.needsLights&&(bn.state.sunShadowMap.length>0&&xe.setValue(F,"sunShadowMap",bn.state.sunShadowMap,$t),bn.state.directionalShadowMap.length>0&&xe.setValue(F,"directionalShadowMap",bn.state.directionalShadowMap,$t),bn.state.spotShadowMap.length>0&&xe.setValue(F,"spotShadowMap",bn.state.spotShadowMap,$t),bn.state.pointShadowMap.length>0&&xe.setValue(F,"pointShadowMap",bn.state.pointShadowMap,$t)),Z.isSkinnedMesh){xe.setOptional(F,Z,"bindMatrix"),xe.setOptional(F,Z,"bindMatrixInverse");let Pe=Z.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(F,"boneTexture",Pe.boneTexture,$t))}Z.isBatchedMesh&&(xe.setOptional(F,Z,"batchingTexture"),xe.setValue(F,"batchingTexture",Z._matricesTexture,$t),xe.setOptional(F,Z,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",Z._indirectTexture,$t),xe.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",Z._colorsTexture,$t));let jn=K.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&P.update(Z,K,mn),(Ui||Ft.receiveShadow!==Z.receiveShadow)&&(Ft.receiveShadow=Z.receiveShadow,xe.setValue(F,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=r_()),Ui){if(xe.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&Qd(en,ns),vt&&X.fog===!0&&gt.refreshFogUniforms(en,vt),gt.refreshMaterialUniforms(en,X,lt,It,y.state.transmissionRenderTarget[w.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Pe=M,$e=0;for(let hi of y.state.lightProbeGridArray)hi.texture!==null&&(Pe.textures[$e]=hi.texture,Pe.min[$e]=hi.boundingBox.min,Pe.max[$e]=hi.boundingBox.max,Pe.resolution[$e]=hi.resolution,Pe.intensity[$e]=hi.intensity,$e++);for(let hi in Pe)Pe[hi].length=$e;en.probesSH.value=Pe.textures,en.probesMin.value=Pe.min,en.probesMax.value=Pe.max,en.probesResolution.value=Pe.resolution,en.probesIntensity.value=Pe.intensity}er.upload(F,nu(Ft),en,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(er.upload(F,nu(Ft),en,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(F,"center",Z.center),xe.setValue(F,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(F,"normalMatrix",Z.normalMatrix),xe.setValue(F,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Pe=X.uniformsGroups;for(let $e=0,hi=Pe.length;$e<hi;$e++){let ru=Pe[$e];St.update(ru,mn),St.bind(ru,mn)}}return mn}function Qd(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(w,O,K){let X=Vt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Vt.get(w.texture).__webglTexture=O,Vt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let K=Vt.get(w);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,K=0){et=w,J=O,H=K;let X=null,Z=!1,vt=!1;if(w){let yt=Vt.get(w);if(yt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,yt.__webglFramebuffer),W.copy(w.viewport),it.copy(w.scissor),rt=w.scissorTest,mt.viewport(W),mt.scissor(it),mt.setScissorTest(rt),$=-1;return}else if(yt.__webglFramebuffer===void 0)$t.setupRenderTarget(w);else if(yt.__hasExternalTextures)$t.rebindTextures(w,Vt.get(w.texture).__webglTexture,Vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&Vt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(vt=!0);let zt=Vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?X=zt[O][K]:X=zt[O],Z=!0):w.samples>0&&$t.useMultisampledRTT(w)===!1?X=Vt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[K]:X=zt,W.copy(w.viewport),it.copy(w.scissor),rt=w.scissorTest}else W.copy(Dt).multiplyScalar(lt).round(),it.copy(Jt).multiplyScalar(lt).round(),rt=ae;if(K!==0&&(X=D),mt.bindFramebuffer(F.FRAMEBUFFER,X)&&mt.drawBuffers(w,X),mt.viewport(W),mt.scissor(it),mt.setScissorTest(rt),Z){let yt=Vt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,K)}else if(vt){let yt=O;for(let Ct=0;Ct<w.textures.length;Ct++){let zt=Vt.get(w.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,K,yt)}}else if(w!==null&&K!==0){let yt=Vt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,K)}$=-1};function su(w){let O=Vt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ee.textureFormatReadable(w.format),O.__typeReadable=Ee.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,K,X,Z,vt,Ut,yt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let zt=mt.getBoundFramebuffer(F.READ_FRAMEBUFFER);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);try{let Yt=w.textures[yt],ue=Yt.format,Ot=Yt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let ce=su(Yt);if(ce.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&K>=0&&K<=w.height-Z&&F.readPixels(O,K,X,Z,pt.convert(ue),pt.convert(Ot),vt)}finally{mt.bindFramebuffer(F.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,O,K,X,Z,vt,Ut,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(O>=0&&O<=w.width-X&&K>=0&&K<=w.height-Z){let zt=mt.getBoundFramebuffer(F.READ_FRAMEBUFFER);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let Yt=w.textures[yt],ue=Yt.format,Ot=Yt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let ce=su(Yt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,He),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),F.readPixels(O,K,X,Z,pt.convert(ue),pt.convert(Ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(F.READ_FRAMEBUFFER,zt);let Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vf(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,He),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(He),F.deleteSync(Re),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,K=0){let X=Math.pow(2,-K),Z=Math.floor(w.image.width*X),vt=Math.floor(w.image.height*X),Ut=O!==null?O.x:0,yt=O!==null?O.y:0;$t.setTexture2D(w,0),mt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Ut,yt,Z,vt),mt.unbindTexture()},this.copyTextureToTexture=function(w,O,K=null,X=null,Z=0,vt=0){let Ut,yt,Ct,zt,Yt,ue,Ot,ce,He,Re=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(K!==null)Ut=K.max.x-K.min.x,yt=K.max.y-K.min.y,Ct=K.isBox3?K.max.z-K.min.z:1,zt=K.min.x,Yt=K.min.y,ue=K.isBox3?K.min.z:0;else{let xe=Math.pow(2,-Z);Ut=Math.floor(w.width*xe),yt=Math.floor(w.height*xe),w.isDataArrayTexture?Ct=Re.depth:w.isData3DTexture?Ct=Math.floor(Re.depth*xe):Ct=1,zt=0,Yt=0,ue=0}X!==null?(Ot=X.x,ce=X.y,He=X.z):(Ot=0,ce=0,He=0);let Te=pt.convert(O.format),pn=pt.convert(O.type),Ft;O.isData3DTexture?($t.setTexture3D(O,0),Ft=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($t.setTexture2DArray(O,0),Ft=F.TEXTURE_2D_ARRAY):($t.setTexture2D(O,0),Ft=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let bn=mt.getParameter(F.UNPACK_ROW_LENGTH),ve=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),es=mt.getParameter(F.UNPACK_SKIP_PIXELS),mn=mt.getParameter(F.UNPACK_SKIP_ROWS),Ta=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,Re.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,ue);let Ui=w.isDataArrayTexture||w.isData3DTexture,ns=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let xe=Vt.get(w),en=Vt.get(O),jn=Vt.get(xe.__renderTarget),Pe=Vt.get(en.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,jn.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Ct;$e++)Ui&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.get(w).__webglTexture,Z,ue+$e),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.get(O).__webglTexture,vt,He+$e)),F.blitFramebuffer(zt,Yt,zt+Ut,Yt+yt,Ot,ce,Ot+Ut,ce+yt,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Vt.has(w)){let xe=Vt.get(w),en=Vt.get(O);mt.bindFramebuffer(F.READ_FRAMEBUFFER,k),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let jn=0;jn<Ct;jn++)Ui?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,Z,ue+jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,Z),ns?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,vt,He+jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,vt),Z!==0?F.blitFramebuffer(zt,Yt,zt+Ut,Yt+yt,Ot,ce,Ot+Ut,ce+yt,F.COLOR_BUFFER_BIT,F.NEAREST):ns?F.copyTexSubImage3D(Ft,vt,Ot,ce,He+jn,zt,Yt,Ut,yt):F.copyTexSubImage2D(Ft,vt,Ot,ce,zt,Yt,Ut,yt);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ns?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ft,vt,Ot,ce,He,Ut,yt,Ct,Te,pn,Re.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ft,vt,Ot,ce,He,Re.width,Re.height,Ct,Te,Re.data):F.texSubImage3D(Ft,vt,Ot,ce,He,Ut,yt,Ct,Te,pn,Re):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,vt,Ot,ce,Ut,yt,Te,pn,Re.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,vt,Ot,ce,Re.width,Re.height,Te,Re.data):F.texSubImage2D(F.TEXTURE_2D,vt,Ot,ce,Ut,yt,Te,pn,Re);mt.pixelStorei(F.UNPACK_ROW_LENGTH,bn),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,es),mt.pixelStorei(F.UNPACK_SKIP_ROWS,mn),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ta),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ft),mt.unbindTexture()},this.initRenderTarget=function(w){Vt.get(w).__webglFramebuffer===void 0&&$t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){J=0,H=0,et=null,mt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ca=new U;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ca.copy(t),ca[n]=0,ca.normalize();let l=.5*a/(a+o),h=1-ca.angleTo(i)/c;return Math.sign(ca[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Dc=class i extends qn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,_=new U,g=.5/a;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*r,f[p+1]=h.y*Math.sign(c.y)+l.y*r,f[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[v+0]=Yn(_,l,"z","y",r,n),d[v+1]=1-Yn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-Yn(_,l,"z","y",r,n),d[v+1]=1-Yn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-Yn(_,l,"x","z",r,t),d[v+1]=Yn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Yn(_,l,"x","z",r,t),d[v+1]=1-Yn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Yn(_,l,"x","y",r,t),d[v+1]=1-Yn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=Yn(_,l,"x","y",r,t),d[v+1]=1-Yn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function cd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ke;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=od(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let m=od(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function od(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let _=h.getComponent(u,m);o.setComponent(u+f,m,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var a_=new Float64Array(1),$b=new Int32Array(a_.buffer);var Rn=0,bt=1,z=2,pe=3,Gt=4,Ie=5,Zn=6,he=7,Be=8,We=9,o_=10,la=3,Nc=14,pd=`
float h1(vec3 p){ p=fract(p*.3183099+vec3(.1,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }`,ha=pd,ld=`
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
  vC=mix(vC,uTint.rgb,uTint.a); vW=w.xyz; vR=(uRoomInv*w).xyz; vN=mat3(uRoomInv)*n; vec4 e=viewMatrix*w; vD=-e.z; gl_Position=projectionMatrix*e; }`,hd=`
precision highp float; varying vec2 vU; varying vec3 vO,vR,vN,vC; varying vec2 vM; varying float vD; varying vec3 vW;
uniform mat4 uRoomInv; uniform vec4 uL[${la}]; uniform vec3 uLc[${la}]; uniform vec4 uOc[${Nc}]; uniform vec3 uAmb,uAmbLo,uMoon,uMoonDir,uFogC; uniform vec4 uBox; uniform float uGlow,uFog,uTime,uWarm; ${pd}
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
    for(int i=0;i<${Nc};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 d=s.xyz-P; float l=length(d); float o=max(0.,.25+.75*dot(N,d/l))*min(1.,s.w*s.w/(l*l)); ao*=1.-.75*o*smoothstep(s.w*.93,s.w*1.25,l); }
    if(uBox.w>.5){ vec3 b=uBox.xyz; float k=.42; ao*=1.-(.5-.5*N.x)*exp(-(b.x-P.x)/k)*.62; ao*=1.-(.5+.5*N.x)*exp(-(b.x+P.x)/k)*.62; ao*=1.-(.5-.5*N.y)*exp(-(b.y-P.y)/k)*.55; ao*=1.-(.5+.5*N.y)*exp(-max(P.y,0.)/k)*.4; ao*=1.-(.5+.5*N.z)*exp(-(b.z+P.z)/k)*.5; ao=max(ao,.06); }
    for(int j=0;j<${la};j++){ vec3 lc=uLc[j]; if(lc.r+lc.g<=.001) continue; vec3 d=uL[j].xyz-P; float l=length(d); d/=l; float nd=max(0.,(dot(N,d)+wrap)/(1.+wrap)); float a=1./(1.+l*l*uL[j].w); float sh=1.;
      for(int i=0;i<${Nc};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 oc=s.xyz-P; float b=dot(oc,d); if(b<0.||b>l) continue; float q=sqrt(max(0.,dot(oc,oc)-b*b))-s.w; float o=1.-smoothstep(-.16*b-.02,.13*b+.03,q); sh*=1.-.8*o*smoothstep(s.w*.95,s.w*1.4,length(oc)); }
      float pool=mix(.42,1.,smoothstep(-.35,.45,d.y)); vec3 H=normalize(d+V); lit+=lc*a*pool*sh*(nd+spec*pow(max(dot(N,H),0.),shin)*2.); if(fuzz>0.) lit+=lc*a*sh*fuzz*.4*pow(clamp(1.-dot(N,V),0.,1.),3.); }
    float up=.5+.5*N.y; vec3 amb=mix(uAmbLo,uAmb,up); float md=max(0.,dot(N,uMoonDir)+.25)/1.25; vec3 rim=uMoon*pow(clamp(1.-dot(N,V),0.,1.),3.)*(.35+fuzz)*max(0.,.4+.6*N.y);
    gl_FragColor=vec4(c*(amb*ao+lit*mix(1.,ao,.55)+uMoon*md*ao)+rim*.25*mix(c,vec3(1.),.3)*ao,1.);
  }
  float f=uFog*(1.-exp(-max(-vW.z-3.,0.)*.04)); f=clamp(f+uFog*.5*exp(-max(vW.y+.4,0.)*1.3)*(.5+.5*vn(vec3(vW.x*.35+uTime*.12,vW.y,vW.z*.4))),0.,.93); gl_FragColor.rgb=mix(gl_FragColor.rgb,uFogC,f);
}`,sr={uTime:{value:0},uMoon:{value:new Zt(.05,.085,.11)},uMoonDir:{value:new U(-.5,.6,.62).normalize()},uFogC:{value:new Zt(.012,.035,.046)}},ys=class{constructor({box:t,amb:e=[.03,.045,.06],ambLo:n=[.022,.024,.026],fog:s=0}={}){this.inv=new be,this.lamps=Array.from({length:la},()=>new _e(0,0,0,.3)),this.cols=Array.from({length:la},()=>new Zt(0,0,0)),this.occ=Array.from({length:Nc},()=>new _e(0,0,0,0)),this.u={...sr,uRoomInv:{value:this.inv},uL:{value:this.lamps},uLc:{value:this.cols},uOc:{value:this.occ},uAmb:{value:new Zt(...e)},uAmbLo:{value:new Zt(...n)},uBox:{value:t?new _e(...t,1):new _e(0,0,0,0)},uGlow:{value:1},uFog:{value:s},uWarm:{value:0},uTint:{value:new _e(0,0,0,0)}},this.mat=new Ce({vertexShader:ld,fragmentShader:hd,uniforms:this.u,side:cn}),this.hose=new Ce({vertexShader:ld,fragmentShader:hd,uniforms:this.u,defines:{HOSE:1},side:cn})}},ud=i=>{let t=new Zt(i);return[t.r,t.g,t.b]},fd=new be,Rh=new Tn,dd=new Wn,Me=class{constructor(){this.g=[],this.T=new be}in(t=[0,0,0],e=[0,0,0],n=1,s){let r=this.T.clone();return this.T.multiply(new be().compose(new U(...t),Rh.setFromEuler(dd.set(...e)).clone(),typeof n=="number"?new U(n,n,n):new U(...n))),s(this),this.T=r,this}add(t,e={},n=1){let{at:s=[0,0,0],rot:r=[0,0,0],sc:a=[1,1,1],c:o="#888",m:c=Rn,k:l,lump:h=0,lf:f=3,seed:u=0}=e,d=t.index?t.toNonIndexed():t;d.deleteAttribute("uv"),typeof a=="number"&&(a=[a,a,a]);let m=d.attributes.position,_=m.count;if(h){let b=d.attributes.normal;for(let I=0;I<_;I++){let C=m.getX(I),L=m.getY(I),B=m.getZ(I),D=h*(Math.sin(C*f*2.1+u)*Math.sin(L*f*1.7+u*2)+Math.sin(B*f*2.3+u*3+C*f));m.setXYZ(I,C+b.getX(I)*D,L+b.getY(I)*D,B+b.getZ(I)*D)}}fd.compose(new U(...s),Rh.setFromEuler(dd.set(...r)),new U(...a)),d.applyMatrix4(fd.premultiply(this.T));let g=new U(n===0?1:0,n===1?1:0,n===2?1:0).applyQuaternion(Rh),p=Math.abs(g.x)>Math.abs(g.y)?Math.abs(g.x)>Math.abs(g.z)?0:2:Math.abs(g.y)>Math.abs(g.z)?1:2,v=new Float32Array(_*3),E=new Float32Array(_*2),[M,T,y]=ud(o),x=c===bt?p:l??(c===pe?9:c>=Zn&&c<=he?1.6:0);for(let b=0;b<_;b++)v[b*3]=M,v[b*3+1]=T,v[b*3+2]=y,E[b*2]=c,E[b*2+1]=x;return d.setAttribute("color",new Ve(v,3)),d.setAttribute("aM",new Ve(E,2)),d.attributes.aU||d.setAttribute("aU",new Ve(new Float32Array(_*2),2)),e.paint&&e.paint(d),this.g.push(d),this}box(t,e,n,s={}){let r=Math.min(s.r??.03,t/2.01,e/2.01,n/2.01);return this.add(r>.004?new Dc(t,e,n,1,r):new qn(t,e,n),s,t>=e&&t>=n?0:e>=n?1:2)}ball(t,e={}){let n=e.q??(t>.25?18:t>.08?12:7);return this.add(new ds(t,n,Math.ceil(n*.7)),e)}cyl(t,e,n,s={}){return this.add(new Pi(t,e,n,s.q??14,s.hs??1,!!s.open),s)}cone(t,e,n={}){return this.add(new Lr(t,e,n.q??12),n)}ring(t,e,n={}){return this.add(new Wr(t,e,7,n.q??22,n.arc??6.2832),n)}spin(t,e={}){return this.add(new Vr(t.map(n=>new dt(n[0],n[1])),e.q??20),e)}wire(t,e,n={}){return this.add(new qr(new vi(t.map(s=>new U(...s))),n.seg??t.length*6,e,n.q??6),n)}flat(t,e,n={}){let s=new Ys(t.map(r=>new dt(r[0],r[1])));return this.add(new Hr(s,{depth:e,bevelEnabled:!!n.bev,bevelSize:n.bev||0,bevelThickness:n.bev||0,bevelSegments:2,curveSegments:8}),n)}loft(t,{n:e=120,q:n=40,col:s,stitch:r=26,gauge:a=3,ground:o=null,close:c=!0,at:l=[0,0,0],sc:h=1,rot:f=[0,0,0],x:u=null}){let d=new vi(t.map(x=>new U(0,x[0],x[1])),!1,"centripetal"),m=new vi(t.map(x=>new U(x[2],x[3],0)),!1,"centripetal"),_=[],g=[],p=[],v=[],E=0,M=null,T=new U(1,0,0);for(let x=0;x<=e;x++){let b=x/e,I=d.getPoint(b),C=d.getTangent(b),L=new U().crossVectors(T,C).normalize(),B=m.getPoint(b);M&&(E+=I.distanceTo(M)),M=I;let D=ud(s(E,b)),k=u?u(b):0;for(let G=0;G<=n;G++){let J=G/n*Math.PI*2,H=I.y+Math.sin(J)*L.y*B.y,et=I.z+Math.sin(J)*L.z*B.y;if(_.push(k+Math.cos(J)*B.x,o===null?H:Math.max(o,H),et),g.push(G/n*r,E*a),p.push(...D),x<e&&G<n){let $=x*(n+1)+G;v.push($,$+n+1,$+1,$+1,$+n+1,$+n+2)}}}let y=new Ke;return y.setAttribute("position",new ge(_,3)),y.setIndex(v),y.computeVertexNormals(),y.setAttribute("aU",new ge(g,2)),y.setAttribute("cc",new ge(p,3)),this.len=E,this.add(y,{at:l,sc:h,rot:f,m:o_,paint:x=>{x.setAttribute("color",x.attributes.cc),x.deleteAttribute("cc")}})}geo(){let t=cd(this.g);return this.g=[],t}mesh(t){return new Se(this.geo(),t.mat||t)}},bs=class{constructor(t,e=48){let n=new Pi(1,1,1,9,14,!0);n.translate(0,.5,0);let s=this.g=new ps;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("normal",n.attributes.normal),s.setAttribute("aM",new Ve(new Float32Array(n.attributes.position.count*2),2)),this.a=["iA","iB","iC","iK"].map(r=>{let a=new Ci(new Float32Array(e*4),4);return a.setUsage(ch),s.setAttribute(r,a),a}),this.max=e,this.n=0,this.mesh=new Se(s,t.hose),this.mesh.frustumCulled=!1}begin(){this.n=0}put(t,e,n,s,r,a,o=z){let c=this.n;if(c>=this.max)return;this.n++;let l=this.a;l[0].setXYZW(c,t.x,t.y,t.z,s),l[1].setXYZW(c,e.x,e.y,e.z,0),l[2].setXYZW(c,n.x,n.y,n.z,r),l[3].setXYZW(c,a.r,a.g,a.b,o)}end(){this.g.instanceCount=this.n;for(let t of this.a)t.needsUpdate=!0}};var md={a:[5,"4 4.2 2.6 5.1 .6 3.8 .5 1.2 1.9 -.1 3.5 1 4.1 3.4","4.2 5 4 1.4 4.3 .1 4.9 .2"],b:[5,".7 8.2 .6 4 .7 .1",".7 3.4 2.2 5.1 4.3 4.2 4.4 1.3 2.6 -.2 .7 .8"],c:[4.4,"4 4.3 2.4 5.2 .6 3.8 .5 1.2 2.2 -.2 4.1 .8"],d:[5,"4 3.6 2.4 5 .6 3.9 .4 1.3 1.9 -.1 3.6 .9 4.1 2.6","4.3 8.2 4.1 4 4.4 0"],e:[4.7,".6 2.5 .6 2.5 3.9 3 3.9 3 3.7 5 2 5.3 .5 3.6 .5 1.2 2.2 -.2 4.2 .8"],f:[3.8,"3.7 7.7 2.3 8.5 1.5 7 1.5 3 1.4 0",".2 4.7 3.2 4.9"],g:[5,"4 4.2 2.6 5.1 .6 3.9 .5 1.6 1.9 .4 3.5 1.4 4.1 3.6","4.2 5 4.2 1 4 -2.2 2.2 -3 .5 -2"],h:[5,".7 8.2 .6 4 .6 0",".7 3 2 5 3.8 4.8 4 2.6 4.1 0"],i:[1.9,".9 4.9 .8 2.4 .9 0",".9 6.9 1 7.1"],j:[2.6,"1.8 4.9 1.8 1 1.7 -2 .6 -2.9 -.3 -2.2","1.8 6.9 1.9 7.1"],k:[4.6,".7 8.2 .6 4 .7 0","3.9 4.9 .8 2.2 .8 2.2 4.2 0"],l:[2.1,".9 8.2 .8 4 .9 .7 1.7 .1"],m:[7.4,".7 4.9 .6 2 .6 0",".7 3.1 1.8 5 3.3 4.8 3.6 2.6 3.6 0","3.6 3.1 4.8 5 6.2 4.8 6.5 2.6 6.6 0"],n:[5,".7 4.9 .6 2 .6 0",".7 3 2 5 3.7 4.8 4.1 2.6 4.1 0"],o:[5,"2.6 5.1 .7 4.2 .4 1.5 2.1 -.2 4.2 .9 4.4 3.6 2.8 5.2 2.2 5"],p:[5,".7 4.9 .6 1 .7 -3",".7 3.4 2.2 5.1 4.3 4.2 4.4 1.3 2.6 -.2 .7 .9"],q:[5,"4 4.2 2.6 5.1 .6 3.9 .5 1.3 1.9 0 3.5 1 4.1 3.4","4.2 5 4.1 1 4.2 -3 5 -2.4"],r:[3.8,".7 4.9 .6 2 .6 0",".7 2.8 1.7 4.8 3.4 4.8"],s:[4.2,"3.6 4.5 2.2 5.2 .7 4.3 1.3 3 3.2 2.2 3.7 1 2.2 -.2 .4 .6"],t:[3.7,"1.6 7 1.4 3 1.6 .5 2.6 -.1 3.4 .5",".2 4.8 3.2 5"],u:[5,".7 4.9 .5 2 1.6 -.1 3.4 .7 4.1 2.8","4.2 4.9 4.1 2 4.4 0"],v:[4.6,".4 4.9 2.2 .1 2.2 .1 4.1 5"],w:[6.8,".4 4.9 1.9 .1 1.9 .1 3.3 4 3.3 4 4.8 .1 4.8 .1 6.3 5"],x:[4.5,".5 4.9 4 0","4 5 .4 0"],y:[4.7,".5 4.9 2.4 .9","4.3 5 2.6 .8 1.6 -2 .3 -2.9"],z:[4.5,".6 4.8 .6 4.8 3.9 4.9 3.9 4.9 .5 .1 .5 .1 4.1 .2"],A:[6.2,".3 0 2.9 8.2 2.9 8.2 5.7 0","1.4 2.7 4.8 2.9"],B:[5.6,".8 8 .7 4 .8 0",".8 8 3.5 8.3 4.5 6.6 3.2 4.5 1 4.3","1 4.3 4 4.3 5 2.3 3.6 .1 .8 0"],C:[5.8,"5.2 7.1 3.3 8.4 1 6.8 .5 3.6 1.4 .8 3.5 -.2 5.4 1.1"],D:[6.2,".9 8 .8 4 .8 0",".8 8 3.8 8 5.7 5.4 5.3 2 3 0 .8 0"],E:[5.2,"4.6 8 .9 8 .9 8 .8 4 .8 0 .8 0 4.7 .1",".9 4.2 4 4.3"],F:[5,"4.6 8 .9 8 .9 8 .8 4 .8 0",".9 4.1 3.9 4.2"],G:[6.2,"5.3 7.1 3.4 8.4 1 6.8 .5 3.4 1.6 .4 3.8 -.1 5.4 1.4 5.4 3.6 5.4 3.6 3.4 3.6"],H:[6,".8 8 .8 0","5.1 8.1 5.2 0",".8 4 5.1 4.3"],I:[2,"1 8 .9 4 1 0"],J:[4.6,"3.7 8 3.8 3 3 0 1.4 -.2 .3 1.4"],K:[5.6,".8 8 .8 0","4.8 8 .9 3.6 .9 3.6 5.2 0"],L:[4.8,".9 8 .8 0 .8 0 4.4 .1"],M:[7.4,".7 0 1.2 8 1.2 8 3.7 2.6 3.7 2.6 6.2 8.1 6.2 8.1 6.7 0"],N:[6.2,".8 0 .9 8 .9 8 5.1 .1 5.1 .1 5.3 8.1"],O:[6.6,"3.4 8.3 1 7 .5 3.6 1.8 .2 4.3 .1 6 3 5.6 6.8 3.6 8.4 2.8 8.1"],P:[5.4,".8 0 .8 8 .8 8 3.6 8.4 4.9 6.4 3.6 4 .9 3.7"],Q:[6.6,"3.4 8.3 1 7 .5 3.6 1.8 .2 4.3 .1 6 3 5.6 6.8 3.6 8.4 2.8 8.1","4 2 6.3 -.6"],R:[5.7,".8 0 .8 8 .8 8 3.6 8.4 4.8 6.4 3.6 4.2 .9 4 .9 4 2.4 4 5.2 0"],S:[5.2,"4.5 7.2 2.8 8.4 .9 7 1.4 4.9 3.9 3.7 4.6 1.7 2.8 -.2 .5 1"],T:[5.6,".3 8 5.3 8.1","2.8 8 2.7 0"],U:[6,".8 8 .7 3 2 0 4 -.1 5.2 2.6 5.3 8.1"],V:[5.8,".4 8 2.9 0 2.9 0 5.4 8.1"],W:[8.4,".4 8 2.2 0 2.2 0 4.2 6 4.2 6 6.2 0 6.2 0 8 8.1"],X:[5.6,".6 8 5 0","5 8.1 .4 0"],Y:[5.6,".4 8 2.8 4 2.8 4 5.2 8.1","2.8 4 2.7 0"],Z:[5.4,".6 8 .6 8 4.8 8.1 4.8 8.1 .5 0 .5 0 5 .1"],0:[5.4,"2.8 8.2 .8 6.6 .5 3 1.8 0 3.9 .2 4.9 3.4 4.4 7 2.9 8.3 2.3 8"],1:[3.4,".6 6.4 2.1 8.1 2.1 8.1 2 4 2 0"],2:[5.1,".7 6.6 2.2 8.4 4.2 7.2 3.4 4.4 .5 .1 .5 .1 4.7 .2"],3:[5,".7 7.4 2.6 8.4 4.1 6.6 2.2 4.5 2.2 4.5 4.5 3.6 4.3 .8 2.2 -.2 .5 1"],4:[5.4,"3.6 8 .4 2.7 .4 2.7 5 2.9","3.8 5 3.7 0"],5:[5,"4.3 8 1.1 8 1.1 8 .9 4.6 .9 4.6 3.4 5 4.5 2.8 3 0 .5 .7"],6:[5.1,"4 8 1.4 6 .5 2.6 1.8 0 4 .4 4.4 3 2.6 4.6 .8 3"],7:[5,".5 7.9 .5 7.9 4.6 8 4.6 8 1.8 0"],8:[5.2,"4.2 7 2.6 8.4 1 7 2 4.8 4.2 3 3.8 .5 2 -.1 .6 1.6 2.4 4.2 4.2 6 4.2 7.2"],9:[5.1,"4.3 6 2.8 8.3 .8 7 1 4.6 3 4.2 4.4 6","4.4 7 4.2 3 3 0"],".":[2,".8 .2 1 .3"],",":[2,"1 .4 .9 -.5 .3 -1.5"],"!":[2,"1 8 .9 5 .9 2.6",".9 .2 1 .3"],"?":[4.6,".6 6.8 2.2 8.4 4 7 3.4 5 2 3.8 2 2.6","2 .2 2.1 .3"],"'":[1.7,".9 8.2 .7 6.6"],'"':[3,".8 8.2 .7 6.6","2.1 8.2 2 6.6"],"-":[3.8,".6 3 3.2 3.2"],_:[5,".2 -.6 4.6 -.5"],":":[2,".9 .6 1 .7",".9 3.9 1 4"],";":[2,"1 .4 .9 -.5 .3 -1.5",".9 3.9 1 4"],"/":[4,".3 -.6 3.6 8.2"],"(":[2.8,"2.2 8.6 .8 5.6 .8 2 2.2 -1"],")":[2.8,".5 8.6 1.9 5.6 1.9 2 .5 -1"],"+":[4.8,"2.4 5.4 2.3 1",".4 3.2 4.3 3.3"],"=":[4.8,".5 4.2 4.2 4.3",".5 2 4.2 2.1"],"%":[6.4,"5.4 8 .8 0","1.6 7.8 .5 6.6 1.6 5.4 2.6 6.6 1.6 7.8","4.8 2.8 3.7 1.5 4.8 .2 5.9 1.5 4.8 2.8"],"&":[6,"5.4 0 1.4 5.8 2 8.2 3.6 7.4 3 5 .6 2.4 1.6 0 3.6 .2 5.2 3"]," ":[2.9]},gd=new Map;function xd(i){let t=gd.get(i);if(t)return t;let e=md[i]||md["-"];return t={w:e[0],s:e.slice(1).map(n=>{let s=n.split(" ").map(Number),r=[];for(let a=0;a<s.length;a+=2)r.push([s[a],s[a+1]]);return r})},gd.set(i,t),t}var Ch=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u2026/g,"...").replace(/[^\x20-\x7e]/g,""),_d=.55,zn=(i,t)=>{let e=0;for(let n of i)e+=xd(n).w+_d;return e*t/8},ua=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)};function Cn(i,t,e,n,s,{color:r="#2b2118",weight:a=1.12,seed:o=1,align:c="left",wobble:l=1}={}){let h=s/8;c==="center"?e-=zn(t,s)/2:c==="right"&&(e-=zn(t,s)),i.fillStyle=i.strokeStyle=r,i.lineCap=i.lineJoin="round";let f=0;for(let u of t){let d=xd(u),m=o*31+f++*7,_=(ua(m)-.5)*.5*l,g=(ua(m+1)-.5)*.07*l,p=1+(ua(m+2)-.5)*.07*l;d.s.forEach((v,E)=>{let M=v.map(([b,I],C)=>(b=b*p+(ua(m+C*3+E*17)-.5)*.28*l,I=I*p+_+(ua(m+C*5+E*13+2)-.5)*.28*l,[e+(b+I*(.05+g))*h,n-(I-b*g)*h])),T=[],y=(b,I)=>[(b[0]+I[0])/2,(b[1]+I[1])/2],x=M[0];T.push(x);for(let b=1;b<M.length-1;b++){let I=y(M[b],M[b+1]),C=M[b];for(let L=1;L<=6;L++){let B=L/6,D=1-B;T.push([D*D*x[0]+2*D*B*C[0]+B*B*I[0],D*D*x[1]+2*D*B*C[1]+B*B*I[1]])}x=I}T.push(M[M.length-1]);for(let b=1;b<T.length;b++){let I=T[b-1],C=T[b],L=Math.max(0,C[1]-I[1])/(Math.hypot(C[0]-I[0],C[1]-I[1])+1e-6),B=b/T.length;i.lineWidth=h*a*(.86+.26*L)*(.9+.2*Math.sin(B*3.14)),i.beginPath(),i.moveTo(I[0],I[1]),i.lineTo(C[0],C[1]),i.stroke()}}),e+=(d.w+_d)*h}return e}function vd(i,t,e){let n=[],s="";for(let r of i.split(/\s+/)){let a=s?s+" "+r:r;s&&zn(a,t)>e?(n.push(s),s=r):s=a}if(s&&n.push(s),n.length>1){let r=e*.5,a=e,o=n;for(let c=0;c<7;c++){let l=(r+a)/2,h=[];s="";for(let f of i.split(/\s+/)){let u=s?s+" "+f:f;s&&zn(u,t)>l?(h.push(s),s=f):s=u}h.push(s),h.length<=n.length?(o=h,a=l):r=l}return o}return n}var rr=(i=0,t=0,e=0)=>new U(i,t,e),Uc=i=>new Zt(i),{sin:Ht,cos:tn,abs:In,max:oi,min:c_,PI:Xe}=Math,me=(i,t=0,e=1)=>c_(e,oi(t,i)),kt=(i,t,e)=>i+(t-i)*e,te=i=>(i=me(i),i*i*(3-2*i)),Tt=i=>{let t=Ht(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Fc(i,t,e,n,{len:s=.2,w:r=.05,cols:a,m:o=z,from:c=-1,to:l=1,back:h=!1,droop:f=0,seed:u=1,q:d=4}){for(let m=0;m<t;m++){let _=kt(c,l,(m+.5)/t),g=m*2.39996+Tt(m+u)*.5,p=Math.sqrt(1-_*_),v=tn(g)*p,E=Ht(g)*p;if(h&&E>.25-_*.3)continue;let M=rr(v/e[0],_/e[1],E/e[2]).normalize();M.y-=f,M.normalize();let T=rr(v*e[0]+n[0],_*e[1]+n[1],E*e[2]+n[2]).addScaledVector(M,s*.3),y=new Wn().setFromQuaternion(new Tn().setFromUnitVectors(rr(0,1,0),M)),x=.75+Tt(m*3+u)*.5;i.cone(r*x,s*x,{at:T.toArray(),rot:[y.x,y.y,y.z],c:a[m%a.length],m:o,q:d})}}var yd={juno:{hip:.92,hipW:.13,sh:[.27,.5],arm:.82,armR:[.065,.035],legR:[.035,.03],armC:"#7f96a6",legC:"#c98f55",hand:"wing",foot:"bird",neck:[0,.62,.08],neckLen:.62,eye:{r:.075,at:[.085,.1,.11]},tempo:.8,bounce:.6,body:i=>{i.ball(.4,{at:[0,.24,-.04],sc:[.82,1.12,.86],c:"#8ba1b0",m:z}),i.ball(.32,{at:[0,.22,.1],sc:[.72,1,.7],c:"#dcdcd0",m:z});for(let t=0;t<5;t++)i.box(.1,.03,.46,{at:[(t-2)*.07,.02-In(t-2)*.02,-.4],rot:[-.35,(t-2)*-.09,0],c:t%2?"#5d7383":"#6d8494",m:z});i.ring(.17,.075,{at:[0,.6,.05],rot:[1.45,0,0],c:"#7b3b5a",m:pe,k:8}),i.box(.13,.5,.06,{at:[.14,.36,.26],rot:[-.12,0,.16],c:"#7b3b5a",m:pe,k:9})},head:i=>{i.ball(.17,{at:[0,.1,0],sc:[.95,.92,1.15],c:"#e6e4d8",m:z}),i.cone(.062,.56,{at:[0,.06,.42],rot:[Xe/2+.06,0,0],c:"#d79a4e",m:Rn,q:10});for(let t of[-1,1])i.wire([[t*.05,.2,-.08],[t*.07,.25,-.25],[t*.1,.16,-.48]],.022,{c:"#3a4a56",m:z});for(let t of[-1,1])i.ring(.098,.012,{at:[t*.085,.1,.175],c:"#c9a15a",m:Gt});i.box(.05,.012,.012,{at:[0,.11,.19],c:"#c9a15a",m:Gt})}},bramble:{hip:.3,hipW:.16,sh:[.32,.38],arm:.5,armR:[.07,.055],legR:[.09,.08],armC:"#d9b48a",legC:"#3f6f78",hand:"paw",handC:"#d9b48a",foot:"boot",footC:"#2f7f8c",neck:[0,.56,.1],eye:{r:.085,at:[.12,.17,.26]},tempo:1.3,bounce:1.4,body:i=>{i.ball(.4,{at:[0,.28,0],sc:[1,.98,.9],c:"#d9b48a",m:z}),i.ball(.41,{at:[0,.2,.02],sc:[1,.72,.92],c:"#3c7f89",m:z});for(let t of[-1,1])i.box(.07,.34,.04,{at:[t*.16,.43,.31],rot:[-.35,0,t*-.08],c:"#3c7f89",m:z}),i.ball(.032,{at:[t*.16,.32,.375],c:"#e2b45c",m:Gt});Fc(i,170,[.4,.42,.38],[0,.32,-.04],{len:.3,w:.042,cols:["#4a3226","#5d4130","#8a6848","#3a271e"],back:!0,from:-.5,to:.95})},head:i=>{i.ball(.3,{at:[0,.12,.06],sc:[1,.92,.95],c:"#e2c39c",m:z}),i.cone(.15,.3,{at:[0,.06,.38],rot:[Xe/2,0,0],c:"#e2c39c",m:z,q:14}),i.ball(.065,{at:[0,.075,.53],c:"#1c1614",m:Rn});for(let t of[-1,1])i.ball(.085,{at:[t*.26,.26,.05],sc:[1,1,.5],c:"#b98a66",m:z});Fc(i,150,[.31,.31,.3],[0,.15,0],{len:.3,w:.042,cols:["#4a3226","#5d4130","#8a6848","#3a271e"],back:!0,from:-.6,to:1,seed:7})}},moss:{hip:.22,hipW:.22,sh:[.46,.72],arm:.85,armR:[.1,.085],legR:[.13,.12],armC:"#58783f",legC:"#46642f",hand:"paw",handC:"#6d8f4c",foot:"paw",footC:"#4d6c36",neck:[0,.8,.12],eye:{r:.12,at:[.15,.1,.37]},tempo:.65,bounce:.7,body:i=>{i.ball(.55,{at:[0,.5,0],sc:[1,1.1,.85],c:"#4c6b35",m:z}),Fc(i,210,[.54,.6,.46],[0,.5,0],{len:.3,w:.075,cols:["#5f8042","#4c6b35","#7b9a55","#3e5a2b","#8aa863"],droop:1.5,from:-.85,to:.95,q:5});for(let[t,e,n,s]of[[-.38,.75,.3,1],[-.46,.6,.2,.7],[.42,.35,.35,.8]])i.cyl(.02*s,.025*s,.1*s,{at:[t,e,n],c:"#eadfc4"}),i.ball(.07*s,{at:[t,e+.05*s,n],sc:[1,.6,1],c:"#c98a6a"})},head:i=>{i.ball(.46,{at:[0,.08,-.06],sc:[1,.95,.85],c:"#54753b",m:z}),Fc(i,130,[.45,.43,.38],[0,.1,-.06],{len:.27,w:.07,cols:["#6c8d4a","#54753b","#87a760","#47642f"],droop:1,from:-.2,to:1,seed:4,q:5}),i.ball(.1,{at:[0,-.03,.4],sc:[1.2,.85,.8],c:"#86a35c",m:z}),i.wire([[0,.45,0],[.02,.85,.02],[.12,1.02,.22],[.13,.93,.42]],.02,{c:"#3e5a2b",m:z}),i.ball(.095,{at:[.13,.86,.45],c:"#ffd58a",m:he,k:3}),i.wire([[-.2,.42,.1],[-.24,.56,.12]],.012,{c:"#87a760"});for(let t=0;t<6;t++)i.ball(.035,{at:[-.24+tn(t*1.047)*.05,.58+Ht(t*1.047)*.05,.13],sc:[1,1,.5],c:"#efe9d8"});i.ball(.03,{at:[-.24,.58,.15],c:"#e0ad4d"})}},tuck:{hip:.4,hipW:.18,sh:[.4,.52],arm:.9,armR:[.055,.05],legR:[.055,.05],armC:"#39332f",legC:"#39332f",hand:"paw",handC:"#463f3a",foot:"hoof",footC:"#231f1d",neck:[0,.74,.22],eye:{r:.078,at:[.115,.1,.2]},tempo:.9,bounce:.8,body:i=>{i.ball(.5,{at:[0,.36,0],c:"#e8dcc2",m:z});for(let t=0;t<64;t++){let e=1-2*(t+.5)/64,n=t*2.4,s=Math.sqrt(1-e*e);i.ball(.15+.05*Tt(t),{at:[tn(n)*s*.5,.38+e*.46,Ht(n)*s*.44],c:["#efe5cf","#e4d6b8","#f4ecda"][t%3],m:z,q:9})}},head:i=>{i.ball(.2,{at:[0,.06,.06],sc:[.95,1.22,1],c:"#40393a",m:z}),i.ball(.14,{at:[0,-.09,.16],sc:[1,.85,.9],c:"#544a49",m:z}),i.ball(.028,{at:[-.04,-.07,.285],c:"#1a1615"}),i.ball(.028,{at:[.04,-.07,.285],c:"#1a1615"});for(let t of[-1,1])i.ball(.14,{at:[t*.3,.12,0],rot:[0,0,t*-.35],sc:[1.15,.42,.5],c:"#4a4142",m:z});for(let t=0;t<13;t++)i.ball(.1+.03*Tt(t),{at:[tn(t*2.4)*.15*Math.sqrt(t/13),.3+.05*Tt(t+5),Ht(t*2.4)*.13*Math.sqrt(t/13)],c:["#efe5cf","#f4ecda"][t%2],m:z,q:9});for(let t of[-1,1])i.ring(.07,.01,{at:[t*.075,-0,.27],c:"#d6a85a",m:Gt})}},pip:{hip:.24,hipW:.11,sh:[.2,.3],arm:.52,armR:[.05,.04],legR:[.06,.05],armC:"#a59aa8",legC:"#a59aa8",hand:"paw",handC:"#e3b9ac",foot:"paw",footC:"#e3b9ac",neck:[0,.46,.02],eye:{r:.072,at:[.1,.13,.17]},tail:"#d9a99c",tempo:1.2,bounce:1.2,body:i=>{i.ball(.27,{at:[0,.2,0],sc:[1,1.12,.92],c:"#a59aa8",m:z}),i.ball(.2,{at:[0,.17,.1],sc:[.9,1.1,.8],c:"#e6dccf",m:z});for(let t of[-1,1])i.cone(.07,.15,{at:[t*.08,.42,.2],rot:[0,0,t*1.57],c:"#2f8f86",m:z});i.ball(.035,{at:[0,.42,.22],c:"#2f8f86",m:z})},head:i=>{i.ball(.21,{at:[0,.11,0],sc:[1.02,.92,1],c:"#b0a5b2",m:z}),i.cone(.12,.24,{at:[0,.06,.24],rot:[Xe/2,0,0],c:"#b9aebb",m:z,q:12}),i.ball(.042,{at:[0,.075,.36],c:"#d98577"});for(let t of[-1,1]){i.ball(.27,{at:[t*.29,.36,-.04],sc:[1,1.05,.22],rot:[0,t*-.25,t*-.2],c:"#a59aa8",m:z}),i.ball(.21,{at:[t*.29,.36,.015],sc:[1,1.05,.16],rot:[0,t*-.25,t*-.2],c:"#e0b0a4",m:z});for(let e=0;e<3;e++)i.wire([[t*.05,.06,.3],[t*.2,.04+(e-1)*.06,.3],[t*.3,.02+(e-1)*.1,.26]],.005,{c:"#efe6da",q:3,seg:6})}}},wren:{hip:.24,hipW:.09,sh:[.25,.3],arm:.46,armR:[.07,.035],legR:[.022,.02],armC:"#7d5436",legC:"#c08a55",hand:"wing",foot:"bird",neck:[0,.36,.08],eye:{r:.075,at:[.115,.13,.2]},tempo:1.7,bounce:1.6,body:i=>{i.ball(.32,{at:[0,.2,0],sc:[1,.95,1.02],c:"#8a5d3c",m:z}),i.ball(.27,{at:[0,.16,.1],sc:[.95,.95,.85],c:"#e3cda4",m:z});for(let t=0;t<5;t++)i.box(.075,.42,.03,{at:[(t-2)*.05,.46,-.36+In(t-2)*.01],rot:[-.35,0,(t-2)*-.13],c:t%2?"#6b4529":"#9b6c47",m:z});i.ring(.31,.035,{at:[0,.1,0],rot:[Xe/2,0,0],c:"#6a4a33",m:bt});for(let t of[-.5,.1,.7])i.box(.1,.13,.06,{at:[Ht(t)*.34,.07,tn(t)*.34],rot:[0,t,0],c:"#8a6242",m:bt})},head:i=>{i.ball(.24,{at:[0,.1,0],c:"#8a5d3c",m:z}),i.ball(.17,{at:[0,.02,.1],sc:[1,.8,.8],c:"#e3cda4",m:z}),i.cone(.04,.22,{at:[0,.08,.32],rot:[Xe/2,0,0],c:"#3a2f2a",q:8});for(let t of[-1,1])i.wire([[t*.07,.22,.2],[t*.16,.25,.12],[t*.22,.19,-.05]],.022,{c:"#f0dfba",m:z});i.ball(.2,{at:[0,.24,-.02],sc:[1,.6,1],c:"#b9904f",m:bt}),i.cyl(.225,.225,.025,{at:[0,.225,-.01],c:"#a37c40",m:bt}),i.cyl(.018,.024,.08,{at:[0,.38,-.02],c:"#6b4d2b",m:bt})}},fig:{hip:.3,hipW:.1,sh:[.25,.4],arm:.6,armR:[.045,.035],legR:[.035,.03],armC:"#6b4a78",legC:"#4d3557",hand:"paw",handC:"#8a6596",foot:"paw",footC:"#4d3557",neck:[0,.5,.04],eye:{r:.092,at:[.115,.13,.19]},tempo:1.1,bounce:1,upside:!0,body:i=>{i.ball(.3,{at:[0,.24,0],sc:[.95,1.1,.85],c:"#6b4a78",m:z}),i.ball(.2,{at:[0,.2,.12],sc:[.9,1.2,.7],c:"#b795bb",m:z});for(let t of[-1,1])i.flat([[0,.5],[t*.42,.62],[t*.66,.34],[t*.52,.22],[t*.46,-.02],[t*.3,.06],[t*.16,-.12],[0,0]],.015,{at:[0,0,-.2],rot:[0,t*.3,0],c:"#523861",m:z})},head:i=>{i.ball(.25,{at:[0,.12,0],c:"#745182",m:z}),i.ball(.1,{at:[0,.03,.19],sc:[1.1,.8,.9],c:"#a37faa",m:z}),i.ball(.03,{at:[0,.07,.28],c:"#2c1f33"});for(let t of[-1,1])i.cone(.13,.42,{at:[t*.19,.42,-.02],rot:[0,0,t*-.32],sc:[1,1,.5],c:"#6b4a78",m:z}),i.cone(.085,.32,{at:[t*.19,.4,.03],rot:[0,0,t*-.32],sc:[1,1,.3],c:"#c79ab8",m:z}),i.cone(.018,.05,{at:[t*.04,-.04,.25],rot:[Xe,0,0],c:"#f4ecd8",q:6});i.ball(.17,{at:[.05,.34,.02],sc:[1.15,.38,1.1],rot:[0,0,-.2],c:"#39505c",m:z}),i.cyl(.01,.012,.06,{at:[.07,.42,.02],c:"#39505c"})}},octo:{hip:.34,hipW:.1,sh:[.27,.22],arm:.75,armR:[.08,.035],legR:[.09,.05],armC:"#cf7f6c",legC:"#c57362",hand:"none",foot:"none",neck:[0,.3,0],eye:{r:.1,at:[.13,.16,.32]},tempo:1,bounce:1.1,octo:!0,body:i=>{i.ball(.3,{at:[0,.1,0],sc:[1.05,.7,1],c:"#cf7f6c",m:z})},head:i=>{i.ball(.4,{at:[0,.28,-.02],sc:[1,1.12,.98],c:"#d98a76",m:z,lump:.012});for(let t=0;t<9;t++)i.ball(.05+.03*Tt(t),{at:[tn(t*2.4)*.3,.5+Tt(t*7)*.12,Ht(t*2.4)*.28],sc:[1,.5,1],c:"#e8a793",m:z});i.ring(.05,.018,{at:[0,.03,.37],c:"#b5604f"}),i.cyl(.16,.24,.1,{at:[.1,.72,0],rot:[0,0,-.2],c:"#2e4d57",m:z}),i.cyl(.15,.15,.22,{at:[.13,.84,0],rot:[0,0,-.2],c:"#2e4d57",m:z})}},guinea:{hip:.2,hipW:.13,sh:[.26,.3],arm:.44,armR:[.065,.05],legR:[.075,.065],armC:"#c98f5b",legC:"#c98f5b",hand:"paw",handC:"#efdcc3",foot:"paw",footC:"#efdcc3",neck:[0,.44,.1],eye:{r:.08,at:[.14,.12,.19]},tempo:1.4,bounce:1.3,body:(i,t)=>{let[e,n]=t;i.ball(.34,{at:[0,.24,0],sc:[1,1,.95],c:e,m:z}),i.ball(.3,{at:[0,.2,.09],sc:[.9,1,.85],c:"#f0e2ca",m:z}),i.ball(.2,{at:[.18,.34,-.14],c:n,m:z})},head:(i,t)=>{let[e,n,s]=t;i.ball(.27,{at:[0,.1,.02],sc:[1,.9,1.05],c:e,m:z}),i.ball(.15,{at:[0,.03,.2],sc:[1.05,.85,.8],c:"#f0e2ca",m:z}),i.ball(.035,{at:[0,.08,.315],c:"#8a5448"}),i.box(.07,.07,.02,{at:[0,-.045,.31],c:"#fbf6ea"});for(let r of[-1,1])i.ball(.09,{at:[r*.26,.13,0],sc:[.6,1,1],c:n,m:z});i.ball(.26,{at:[0,.2,-.01],sc:[1,.8,1],c:s,m:Rn}),i.ring(.262,.02,{at:[0,.2,-.01],rot:[Xe/2,0,0],c:"#e9e0cc"})}},otter:{hip:.34,hipW:.13,sh:[.25,.52],arm:.56,armR:[.075,.055],legR:[.085,.075],armC:"#76553f",legC:"#6a4b37",hand:"paw",handC:"#5f4331",foot:"paw",footC:"#5f4331",neck:[0,.72,.04],eye:{r:.074,at:[.115,.15,.2]},tail:"#6a4b37",tailR:.1,tempo:1.25,bounce:1.2,body:i=>{i.ball(.31,{at:[0,.3,0],sc:[.95,1.45,.9],c:"#76553f",m:z}),i.ball(.24,{at:[0,.3,.1],sc:[.9,1.5,.8],c:"#d9bd97",m:z});for(let t of[-1,1])i.box(.2,.5,.1,{at:[t*.2,.36,.2],rot:[0,t*.6,0],c:"#4d7c5a",m:z,r:.04});i.box(.1,.12,.05,{at:[.22,.24,.28],rot:[0,.6,0],c:"#3d6449",m:z}).cyl(.012,.012,.2,{at:[.2,.34,.3],rot:[0,0,.2],c:"#c9cfcc",m:Gt}).cyl(.022,.022,.1,{at:[.18,.43,.3],rot:[0,0,.2],c:"#c8543f"})},head:i=>{i.ball(.24,{at:[0,.12,0],sc:[1.08,.92,1],c:"#76553f",m:z}),i.ball(.14,{at:[0,.04,.18],sc:[1.35,.85,.8],c:"#d9bd97",m:z}),i.ball(.045,{at:[0,.1,.29],sc:[1.3,.9,.8],c:"#231a17"});for(let t of[-1,1]){i.ball(.07,{at:[t*.22,.25,-.02],c:"#5f4331",m:z});for(let e=0;e<3;e++)i.wire([[t*.08,.03,.27],[t*.24,.02+(e-1)*.04,.26],[t*.34,-.02+(e-1)*.08,.2]],.005,{c:"#efe6da",q:3,seg:6});i.ring(.075,.022,{at:[t*.085,.3,.15],rot:[-.6,0,0],c:"#b98f4b",m:Gt}).cyl(.07,.07,.015,{at:[t*.085,.3,.152],rot:[.97,0,0],c:"#7fc0b8",m:he,k:.5})}i.ring(.235,.02,{at:[0,.25,-.02],rot:[Xe/2-.35,0,0],c:"#3a2a22",m:z})}},frog:{guest:1,hip:.2,hipW:.17,sh:[.28,.3],arm:.52,armR:[.055,.05],legR:[.08,.06],hand:"paw",foot:"paw",neck:[0,.42,.06],eye:{r:.1,at:[.16,.3,.08]},tempo:1,bounce:1.7,hues:[["#6f9a4e","#e3dfae","#4f7a3a"],["#4f8f7c","#dfe5c6","#356b5c"],["#a89a4a","#efe3b4","#7d7234"]],body:(i,t)=>{i.ball(.34,{at:[0,.2,0],sc:[1,.95,.9],c:t[0],m:z}),i.ball(.27,{at:[0,.17,.11],sc:[.95,.95,.8],c:t[1],m:z})},head:(i,t)=>{i.ball(.3,{at:[0,.1,.02],sc:[1.15,.72,1],c:t[0],m:z}),i.ball(.24,{at:[0,.03,.11],sc:[1.22,.6,.85],c:t[1],m:z}),i.wire([[-.27,.1,.2],[0,.03,.34],[.27,.1,.2]],.014,{c:"#3a4a2c"});for(let e of[-1,1])i.ball(.115,{at:[e*.16,.28,.04],c:t[0],m:z})}},rabbit:{guest:1,hip:.28,hipW:.12,sh:[.23,.36],arm:.5,armR:[.055,.05],legR:[.07,.06],hand:"paw",foot:"paw",neck:[0,.54,.03],eye:{r:.075,at:[.11,.12,.17]},tempo:1.5,bounce:1.6,hues:[["#cbbba6","#f3ead9","#e0aa9f"],["#8c7a70","#e8dccb","#d59b8f"],["#e4dccd","#faf4e8","#e6b3a6"]],body:(i,t)=>{i.ball(.28,{at:[0,.24,0],sc:[1,1.2,.9],c:t[0],m:z}),i.ball(.2,{at:[0,.22,.12],sc:[.9,1.2,.8],c:t[1],m:z}),i.ball(.12,{at:[0,.1,-.28],c:t[1],m:z})},head:(i,t)=>{i.ball(.22,{at:[0,.1,0],c:t[0],m:z}),i.ball(.12,{at:[0,.03,.15],sc:[1.2,.85,.8],c:t[1],m:z}),i.ball(.03,{at:[0,.07,.25],c:t[2]});for(let e of[-1,1])i.ball(.3,{at:[e*.12,.52,-.02],rot:[0,0,e*-.18],sc:[.3,1.1,.2],c:t[0],m:z}),i.ball(.24,{at:[e*.12,.52,.025],rot:[0,0,e*-.18],sc:[.24,1.05,.14],c:t[2],m:z})}},mole:{guest:1,hip:.18,hipW:.13,sh:[.3,.38],arm:.4,armR:[.08,.07],legR:[.08,.07],hand:"paw",handC:"#e3b5a4",foot:"paw",footC:"#e3b5a4",neck:[0,.52,.06],eye:{r:.055,at:[.1,.14,.21]},tempo:.8,bounce:.8,hues:[["#4a474f","#5b5862","#7a4a5c"],["#5a4a44","#6d5b53","#3f6f78"],["#3e4b52","#50606a","#a5593f"]],body:(i,t)=>{i.ball(.36,{at:[0,.26,0],sc:[1,1.12,.92],c:t[0],m:z}),i.ball(.37,{at:[0,.2,.01],sc:[1,.8,.94],c:t[2],m:pe,k:10})},head:(i,t)=>{i.ball(.25,{at:[0,.1,0],c:t[0],m:z}),i.cone(.13,.3,{at:[0,.06,.27],rot:[Xe/2,0,0],c:t[1],m:z}),i.ball(.06,{at:[0,.07,.42],c:"#e59a92"});for(let e of[-1,1])i.ring(.075,.012,{at:[e*.1,.14,.25],c:"#c9a15a",m:Gt})}},tortoise:{guest:1,hip:.2,hipW:.15,sh:[.27,.34],arm:.42,armR:[.06,.055],legR:[.085,.08],hand:"paw",foot:"paw",neck:[0,.42,.12],neckLen:.14,eye:{r:.068,at:[.1,.12,.14]},tempo:.55,bounce:.6,hues:[["#8d9a5c","#d9cf9a","#7a5a34"],["#7f8f78","#dcd7b8","#5b4a3f"],["#a39a62","#e4dbb0","#6b6a3a"]],body:(i,t)=>{i.ball(.28,{at:[0,.24,.06],sc:[1,1.15,.7],c:t[1],m:z}),i.ball(.38,{at:[0,.28,-.1],sc:[1,1.1,.8],c:t[2],m:bt});for(let e=0;e<7;e++)i.cyl(.11,.13,.05,{at:[e?tn(e*1.047)*.22:0,.3+(e?Ht(e*1.047)*.24:0),-.4+(e?.06:0)],rot:[Xe/2,0,0],c:"#a8844e",m:bt,q:6})},head:(i,t)=>{i.ball(.19,{at:[0,.1,.02],sc:[1,.92,1.15],c:t[0],m:z}),i.wire([[-.1,.03,.19],[0,.01,.23],[.1,.03,.19]],.01,{c:"#4a4a30"})}},puffin:{hip:.16,hipW:.1,sh:[.28,.46],arm:.42,armR:[.09,.04],legR:[.04,.035],armC:"#22262b",legC:"#d9793d",hand:"wing",foot:"bird",neck:[0,.7,.03],eye:{r:.062,at:[.12,.12,.17]},tempo:.7,bounce:.8,guest:1,body:i=>{i.ball(.36,{at:[0,.36,0],sc:[.95,1.2,.9],c:"#22262b",m:z}),i.ball(.3,{at:[0,.32,.1],sc:[.9,1.2,.85],c:"#f1ead8",m:z})},head:i=>{i.ball(.24,{at:[0,.1,0],c:"#22262b",m:z}),i.ball(.2,{at:[0,.09,.07],sc:[1.05,.95,.85],c:"#f1ead8",m:z}),i.cone(.13,.26,{at:[0,.07,.32],rot:[Xe/2,0,0],sc:[1,.55,1],c:"#dd7a3b"}),i.ring(.1,.02,{at:[0,.07,.25],sc:[.6,1,1],c:"#ecc266"})}}},bd=[(i,t)=>{for(let e of[-1,1])for(let n=0;n<4;n++)i.cyl(.075,.075,.1,{at:[e*.23,t-.1-n*.12,-.04],rot:[0,0,1.57],c:"#efe8d8",m:z});for(let e=0;e<9;e++)i.ball(.1,{at:[(e%3-1)*.14,t-In(e%3-1)*.05,(Math.floor(e/3)-1.3)*.13],c:"#f5efe2",m:z,q:8})},(i,t)=>i.cyl(.27,.27,.025,{at:[0,t-.04,0],c:"#23272c",m:z,q:22}).cyl(.17,.16,.3,{at:[0,t+.11,0],c:"#23272c",m:z,q:20}).cyl(.172,.165,.06,{at:[0,t+.01,0],c:"#8f3d34",m:z,q:20}),(i,t)=>i.ball(.2,{at:[0,t-.03,0],sc:[1,.85,1],c:"#4b3a34",m:z}).ring(.21,.035,{at:[0,t-.05,0],rot:[Xe/2,0,0],sc:[1.1,1,1],c:"#4b3a34",m:z}),(i,t)=>i.ball(.21,{at:[0,t-.05,-.02],sc:[1,.8,1],c:"#4d9a8f",m:pe,k:12}).ball(.075,{at:[0,t+.14,-.02],c:"#efe3c6",m:z}),(i,t)=>i.ball(.23,{at:[.05,t-.03,0],sc:[1.1,.35,1.1],rot:[0,0,-.25],c:"#7b3b5a",m:z}).cyl(.01,.012,.07,{at:[.07,t+.06,0],c:"#7b3b5a"}),(i,t)=>{i.ball(.03,{at:[.14,t-.03,.1],c:"#e0ad4d"});for(let e=0;e<6;e++)i.ball(.04,{at:[.14+tn(e*1.05)*.055,t-.03+Ht(e*1.05)*.055,.09],c:"#e9e0f0"})},(i,t)=>i.cone(.24,.4,{at:[0,t+.1,0],rot:[0,0,-.12],c:"#c8543f",m:Ie}).ball(.05,{at:[.05,t+.3,0],c:"#efe3c6",m:z})],Md=0,Oc=["puffin","frog","rabbit","mole","tortoise","guinea"],Sd={puffin:.33,frog:.3,rabbit:.3,mole:.34,tortoise:.28,guinea:9},l_={otto:"otter",juno:"juno",bramble:"bramble",moss:"moss",tuck:"tuck",pip:"pip",wren:"wren",fig:"fig"},h_={interface:"octo",tester:"guinea",cinema:"rabbit"},u_=0,Ih=(i,t)=>l_[i]||(t==="judge"?Oc[u_++%Oc.length]:h_[t])||Oc[(i.length+i.charCodeAt(0))%Oc.length],f_=(i,t)=>i.hues&&i.hues[Math.floor(t*977)%i.hues.length],Bc=class{constructor(t,e,n,s=1){let r=this.S={...yd[t]},a=f_(yd[t],s)||[["#c98f5b","#5b4030","#3f7d86"],["#6d5344","#e6d5ba","#a4506a"],["#d9bb8c","#8b5a3c","#5b8a55"],["#8d8078","#4b403c","#c27a45"]][Math.floor(s*97)%4];(r.hues||t==="guinea")&&(r.armC=r.legC=a[0],r.handC||=t==="frog"?a[2]:a[1],r.footC||=r.handC),this.hue=a,this.hoses=n,this.seed=s,this.light=e,this.species=t,this.root=new Ae,this.body=new Ae,this.head=new Ae,this.root.add(this.body),this.body.add(this.head);let o=new Me;r.body(o,a),this.body.add(o.mesh(e)),r.head(o,a),r.guest&&Sd[t]&&bd[Md=(Md+3)%bd.length](o,Sd[t]),this.head.add(o.mesh(e)),this.eyes=[-1,1].map(u=>{let d=new Ae,m=r.eye.r;d.position.set(u*r.eye.at[0],r.eye.at[1],r.eye.at[2]);let _=new Me().ball(m,{c:"#f7f0df",q:14}).mesh(e),g=new Me().ball(m*.56,{c:"#120e0d",q:10}).ball(m*.16,{at:[m*.22,m*.24,m*.46],c:"#fff6e0",m:he,k:1.1,q:6}).mesh(e),p=new Me;p.add(new ds(m*1.09,14,7,0,Xe*2,0,Xe/2),{c:this.lidC(),m:z});let v=p.mesh(e);return d.add(_,g,v),this.head.add(d),{g:d,w:_,p:g,lid:v,s:u,r:m}});let c=r.handC||r.armC;this.hands=[-1,1].map(u=>{let d=new Ae;if(o=new Me,r.hand==="paw")o.ball(r.armR[1]*1.55,{c,m:z}),o.ball(r.armR[1]*.7,{at:[u*-r.armR[1]*1.2,r.armR[1]*.7,.02],c,m:z});else if(r.hand==="wing")for(let m=0;m<3;m++)o.ball(.055,{at:[(m-1)*.04,.05-In(m-1)*.02,0],rot:[0,0,(m-1)*-.35],sc:[.55,1.7,.4],c:r.armC,m:z});else o.ball(r.armR[1]*1.02,{c:r.armC,m:z});return d.add(o.mesh(e)),this.root.add(d),d}),this.feet=r.foot==="none"?[]:[-1,1].map(u=>{o=new Me;let d=r.footC||r.legC;if(r.foot==="bird"){for(let _=-1;_<=1;_++)o.wire([[0,.02,0],[_*.07,.018,.15]],.014,{c:d});o.wire([[0,.02,0],[0,.018,-.07]],.013,{c:d})}else r.foot==="boot"?(o.ball(.12,{at:[0,.075,.05],sc:[.9,.65,1.3],c:d,m:Rn}),o.cyl(.1,.1,.14,{at:[0,.14,-.02],c:d,m:Rn})):r.foot==="hoof"?o.cyl(.05,.075,.1,{at:[0,.05,0],c:d}):o.ball(r.legR[1]*1.5,{at:[0,.05,.05],sc:[.95,.6,1.4],c:d,m:z});let m=o.mesh(e);return this.root.add(m),m}),o=new Me().cone(.17,.5,{at:[.05,.2,-.02],rot:[0,0,-.35],c:"#5c7f97",m:pe,k:7,q:14}).ring(.165,.045,{rot:[Xe/2,0,0],c:"#dfe3dc",m:z}).ball(.065,{at:[.15,.46,-.02],c:"#dfe3dc",m:z}),this.cap=o.mesh(e);let l={juno:[0,.2,-.02],bramble:[0,.38,.05],moss:[-.1,.46,0],tuck:[0,.38,0],pip:[0,.27,0],wren:[0,.3,0],fig:[0,.33,0],octo:[0,.66,0],guinea:[0,.32,0],puffin:[0,.36,0],otter:[0,.32,0]}[t]||[0,.3,0];this.cap.position.set(...l),this.cap.scale.setScalar(t==="moss"?1.7:t==="octo"?1.5:1.05),this.head.add(this.cap),this.armC=Uc(r.armC),this.legC=Uc(r.legC),this.tailC=r.tail&&Uc(r.tail);let h=r.sh[1]+r.hip,f=(u,d=90,m=14)=>({x:u,v:0,t:u,k:d,z:m});this.q={lx:f(-r.sh[0]),ly:f(h-r.arm*.8),lz:f(.1),rx:f(r.sh[0]),ry:f(h-r.arm*.8),rz:f(.1),hy:f(0,60,11),hp:f(0,60,11),hr:f(0,60,10),lean:f(0,50,9),roll:f(0,50,9),sq:f(0,160,11),dy:f(0,120,14),ex:f(0,200,24),ey:f(0,200,24),lid:f(0,200,24),up:f(0,40,11)},this.x=0,this.z=0,this.y=0,this.yaw=0,this.walk=0,this.walkA=0,this.blinkAt=1,this.wide=0,this.a=rr(),this.b=rr(),this.c=rr(),this.m=new be}lidC(){return{R:0,juno:"#b9b8ab",bramble:"#c79f74",moss:"#6c8d4a",tuck:"#5a4f50",pip:"#978c9b",wren:"#6d4a30",fig:"#8a6596",octo:"#c06f5d",guinea:"#a87447",puffin:"#cfc7b4",otter:"#5f4331"}[this.species]||this.hue[0]}move(t,e,n){t.add(this.root),this.root.traverse(s=>{s.isMesh&&s.material.uniforms&&s.material.uniforms.uRoomInv&&(s.material=e.mat)}),this.light=e,this.hoses=n}hand(t,e,n,s){let r=this.S,a=t?1:-1,o=t?"r":"l";this.q[o+"x"].t=a*r.sh[0]+e*r.arm,this.q[o+"y"].t=r.hip+r.sh[1]+n*r.arm+this.q.dy.t*.5,this.q[o+"z"].t=s*r.arm+.05}kick(t,e=0){this.q.sq.v+=t,this.q.dy.v+=e}update(t,e){let n=this.S,s=this.q;for(let y=oi(1,Math.ceil(t/.009)),x=t/y,b=0;b<y;b++)for(let I in s){let C=s[I];C.v+=((C.t-C.x)*C.k-C.v*C.z)*x,C.x+=C.v*x}let r=Ht(e*1.7*n.tempo+this.seed*9)*.012,a=me(s.sq.x+r,-.35,.4),o=me(s.up.x);this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.yaw,0);let c=this.walkA,l=this.walk,h=In(Ht(l))*.11*c*n.bounce,f=o*Xe,u=n.hip+s.dy.x+h;this.body.position.set(0,kt(u,2.62-n.hip*.2,o),o*-.1),this.body.rotation.set(s.lean.x,0,s.roll.x+Ht(l)*.1*c+f),this.body.scale.set(1-a*.55,1+a+(h-.05*c)*.8,1-a*.55),this.body.updateMatrix(),this.m.copy(this.body.matrix);let d=n.neckLen||0;this.head.position.set(n.neck[0],n.neck[1]+d+(d?-In(s.hp.x)*.3:0),n.neck[2]+(d?.06+s.hp.x*.45:0)),this.head.rotation.set(s.hp.x-s.lean.x*.6,s.hy.x,s.hr.x-s.roll.x*.5),this.head.scale.set(1+a*.2,1-a*.1,1+a*.2),e>this.blinkAt&&(this.blink=e,this.blinkAt=e+1.6+4*Tt(Math.floor(e*7)+this.seed*50));let m=this.blink?me(1-In(e-this.blink-.07)/.07):0,_=me(oi(s.lid.x,m)),g=this.wide;for(let y of this.eyes){y.lid.rotation.x=kt(-1.05-g*.4,1.35,_);let x=me(s.ex.x,-1,1)*.45,b=me(s.ey.x,-1,1)*.4;y.p.position.set(Ht(x)*y.r*.72,Ht(b)*y.r*.72,tn(x)*tn(b)*y.r*(.58+g*.16)),y.p.scale.setScalar((1-g*.2)*(_>.9?.4:1)),y.g.scale.setScalar(1+g*.16)}let p=this.hoses,v=this.root.scale.x,E=v===1?p:{put:(y,x,b,I,C,L,B)=>p.put(y,x,b,I*v,C*v,L,B)},M=this.root.matrix.compose(this.root.position,this.root.quaternion,this.root.scale),T=(y,x,b,I,C)=>(y.set(x,b,I),C&&y.applyMatrix4(C),y.applyMatrix4(M));if([-1,1].forEach((y,x)=>{let b=x?"r":"l",I=s[b+"x"].x,C=s[b+"y"].x+h,L=s[b+"z"].x;o>.01&&(I=kt(I,y*.2,o),C=kt(C,2.05,o),L=kt(L,.25,o));let B=T(this.a,y*n.sh[0],n.sh[1],0,this.m).clone(),D=T(this.c,I,C,L).clone(),k=B.distanceTo(D),G=Math.sqrt(oi(0,n.arm*n.arm-k*k))*.75,J=B.clone().add(D).multiplyScalar(.5);J.y-=G*.8,J.x+=y*G*.55*tn(this.yaw),J.z-=G*.2,E.put(B,J,D,n.armR[0],n.armR[1],this.armC),this.hands[x].position.set(I,C,L)}),n.octo)for(let y=0;y<6;y++){let x=y/6*Xe*2+.5,b=c*Ht(l*2+y*2);E.put(T(this.a,tn(x)*.14,.02,Ht(x)*.14,this.m).clone(),T(this.b,tn(x)*.42,.22+.05*Ht(e*1.3+y)+b*.1,Ht(x)*.38).clone(),T(this.c,tn(x)*.5+.05*Ht(e+y*2),.05+oi(0,b)*.1,Ht(x)*.42+.12).clone(),.085,.03,this.legC)}else[-1,1].forEach((y,x)=>{let b=l+(x?Xe:0),I=y*(n.hipW+.02),C=oi(0,Ht(b))*.16*c*n.bounce,L=tn(b)*.15*c,B=this.feet[x],D=kt(C,2.72,o);B.position.set(I,D,L),B.rotation.x=oi(0,Ht(b))*.5*c+o*Xe;let k=T(this.a,y*n.hipW,.02,0,this.m).clone(),G=T(this.c,I,D+.05,L).clone(),J=k.distanceTo(G),H=oi(0,n.hip-J)*.8,et=k.clone().add(G).multiplyScalar(.5);et.z+=H+.02,et.x+=y*H*.4,E.put(k,et,G,n.legR[0],n.legR[1],this.legC)});if(n.neckLen){let y=T(this.a,0,n.neck[1]-.08,.02,this.m).clone(),x=T(this.c,this.head.position.x,this.head.position.y+.06,this.head.position.z,this.m).clone(),b=y.clone().lerp(x,.5);b.z-=.2,E.put(y,b,x,this.species==="juno"?.1:.11,this.species==="juno"?.07:.1,this.species==="juno"?Uc("#d3d6cf"):this.armC)}if(this.tailC){let y=T(this.a,0,.05,-.2,this.m).clone(),x=T(this.c,.35+.1*Ht(e*1.1),.1+.1*Ht(e*1.7),-.5).clone(),b=T(this.b,.1,0,-.6).clone();E.put(y,b,x,n.tailR||.025,n.tailR?.05:.01,this.tailC)}}};function wd(i,t){let e={},n=(s,r)=>{if(t&&!t.includes(s))return;let a=new Me;r(a),e[s]=a.mesh(i),e[s].visible=!1};return n("hammer",s=>s.cyl(.018,.022,.4,{at:[0,.12,0],c:"#a9794a",m:bt}).box(.2,.09,.09,{at:[0,.33,0],c:"#8e9aa0",m:Gt})),n("brush",s=>s.cyl(.014,.018,.34,{at:[0,.08,.06],rot:[.7,0,0],c:"#c79a5e",m:bt}).cone(.03,.1,{at:[0,.24,.2],rot:[.7,0,0],c:"#ffd489",m:he,k:1.2})),n("needle",s=>s.cyl(.012,.012,.62,{at:[0,.12,.1],rot:[.5,0,.5],c:"#d8c08c",m:bt}).ball(.03,{at:[.15,-.12,-.03],c:"#c8543f"})),n("bow",s=>s.cyl(.012,.012,1.05,{at:[.1,0,.03],rot:[0,0,1.57],c:"#6b3f26",m:bt}).box(1,.008,.02,{at:[.1,-.05,.03],c:"#efe6d2",m:Ie})),n("quill",s=>s.cyl(.008,.014,.4,{at:[.03,.16,0],rot:[.2,0,-.3],c:"#efe6d2"}).ball(.09,{at:[.09,.3,.04],rot:[.2,0,-.3],sc:[.4,1.6,.1],c:"#7b3b5a",m:z})),n("book",s=>{for(let r of[-1,1]){s.box(.27,.36,.03,{at:[r*.13,0,-.02],rot:[0,r*-.35,0],c:"#934f3c",m:z}),s.box(.25,.33,.035,{at:[r*.127,0,.015],rot:[0,r*-.35,0],c:"#f0e4c8",m:Ie});for(let a=0;a<5;a++)s.box(.17,.012,.004,{at:[r*.13,.11-a*.05,.042],rot:[0,r*-.35,0],c:"#94826a",m:Ie,r:0})}}),n("letter",s=>s.box(.3,.22,.012,{c:"#f3e9d0",m:Ie}).flat([[-.15,.11],[.15,.11],[0,-.02]],.004,{at:[0,0,.008],c:"#dccba4",m:Ie}).ball(.028,{at:[0,0,.014],sc:[1,1,.4],c:"#b4483a"})),n("cup",s=>s.cyl(.075,.055,.12,{at:[0,.05,.02],c:"#e6ead9",q:14}).ring(.035,.011,{at:[.095,.05,.02],c:"#e6ead9",q:12}).cyl(.066,.066,.01,{at:[0,.1,.02],c:"#6b3d20"})),n("lens",s=>s.ring(.12,.018,{at:[0,.24,.03],c:"#c9a15a",m:Gt}).cyl(.017,.02,.2,{at:[0,.04,.03],c:"#5a3a25",m:bt})),n("case",s=>s.box(.38,.27,.13,{at:[0,-.17,0],c:"#8a5a3a",m:z,r:.03}).box(.39,.03,.135,{at:[0,-.17,0],c:"#5f3d27"}).ring(.055,.014,{at:[0,-.03,0],c:"#5f3d27",q:12}).box(.03,.28,.137,{at:[-.1,-.17,0],c:"#c9a15a",m:Gt}).box(.03,.28,.137,{at:[.1,-.17,0],c:"#c9a15a",m:Gt})),n("pad",s=>s.box(.42,.25,.05,{c:"#b8413a",r:.03}).box(.425,.06,.052,{at:[0,.04,0],c:"#ecdfc2"}).box(.425,.04,.052,{at:[0,-.05,0],c:"#ecdfc2"}).box(.3,.18,.012,{at:[0,.015,-.028],c:"#9fd6da",m:he,k:1.6,r:0}).ball(.022,{at:[-.17,-.05,-.03],c:"#e0b04e"}).ball(.022,{at:[.17,-.05,-.03],c:"#c8543f"})),n("driver",s=>s.cyl(.03,.026,.13,{at:[0,0,.02],rot:[1.2,0,0],c:"#c8543f"}).cyl(.01,.01,.22,{at:[0,.06,.17],rot:[1.2,0,0],c:"#c9cfcc",m:Gt})),n("parcel",s=>s.box(.42,.32,.34,{c:"#b98d5a",m:Ie,r:.03}).box(.43,.035,.35,{c:"#a8453a"}).box(.035,.33,.35,{c:"#a8453a"}).ring(.06,.018,{at:[-.06,.19,0],rot:[.3,.4,.5],c:"#a8453a",q:10}).ring(.06,.018,{at:[.06,.19,0],rot:[.3,-.4,-.5],c:"#a8453a",q:10})),e}var d_=i=>{let t=[[0,.1,-.2],[.42,.45,-.1],[.92,-.45,0],[1.42,.25,.05],[2.15,.1,-1.6]],e=[.45,.55,.5,1.15],n=0;for(;n<3&&i>t[n+1][0];)n++;let s=t[n],r=t[n+1],a=me((i-s[0])/(r[0]-s[0]));return{x:kt(s[1],r[1],a),y:kt(s[2],r[2],a)+e[n]*4*a*(1-a),r:i*9}},Je=(i,t)=>Ht(i*t*Xe*2),fa={rest(i,t){i.hand(0,-.18,-.82,.16),i.hand(1,.18,-.82,.16),i.q.hp.t=0,i.q.hr.t=.04*Je(t,.13),i.q.lean.t=0,i.q.dy.t=0,i.q.sq.t=0},hammer(i,t){let e=t*1.9%1,n=e<.55?te(e/.55):1-te((e-.55)/.16);return i.hand(1,.1,kt(-.5,.62,n),kt(.85,.35,n)),i.hand(0,.25,-.52,.78),i.q.lean.t=kt(.34,-.06,n),i.q.hp.t=.3,i.q.ey.t=-.6,i.q.sq.t=kt(-.1,.08,n),{hit:e>.7&&e<.76,tool:["hammer",1]}},paint(i,t){return i.hand(1,-.22+.12*tn(t*5),-.05+.13*Ht(t*6.3),.85),i.hand(0,.28,-.3,.72),i.q.hp.t=.16,i.q.hr.t=.16*Ht(t*.7),i.q.lean.t=.12,i.q.ey.t=-.4,{tool:["brush",1]}},knit(i,t){let e=Je(t,2.1);return i.hand(1,-.3+.06*e,-.34+.1*e,.74),i.hand(0,.3+.06*e,-.34-.1*e,.74),i.q.hp.t=.24+.03*e,i.q.hr.t=.1*Ht(t*.8),i.q.lean.t=.06,i.q.sq.t=.02*e,i.q.ey.t=-.6,{tool:["needle",2]}},bow(i,t){let e=Ht(t*2.6+.7*Ht(t*.9));return i.hand(1,-.25+.42*e,-.52,.72),i.hand(0,.12,.42+.16*Ht(t*1.3),.5),i.q.hr.t=.2*e,i.q.hp.t=-.05+.07*In(e),i.q.roll.t=-.09*e,i.q.lid.t=.6,i.q.sq.t=.05*tn(t*5.2),{tool:["bow",1],eyes:1}},quill(i,t){let e=t*.7%1;return i.hand(1,-.35+.5*e,-.3+.05*Je(t,4),.72),i.hand(0,.1,-.4,.7),i.q.hp.t=.38,i.q.hy.t=-.15+.3*e,i.q.lean.t=.16,i.q.ey.t=-.6,{tool:["quill",1]}},pin(i,t){let e=t*.55%1,n=te(me(e*3));return i.hand(1,kt(.05,.1,n),kt(-.3,.55,n),kt(.4,.72,n)),i.hand(0,-.2,-.5,.3),i.q.hp.t=-.1,i.q.hr.t=e>.5?.2:0,i.q.lean.t=-.03,{tool:["letter",1]}},crank(i,t){let e=t*6.5;return i.hand(1,.28+0*tn(e),-.18+.36*Ht(e),.55+.3*tn(e)),i.hand(0,.1,-.4,.5),i.q.lean.t=.16+.1*Ht(e),i.q.hp.t=0,i.q.sq.t=.07*Ht(e),i.q.ey.t=.3,{}},look(i,t,e){let n=.06*Ht(t*1.4);return i.hand(0,.2,.72+n,.52),i.hand(1,-.2,.72+n,.52),i.q.hp.t=-.38,i.q.hr.t=.22*Ht(t*.9),i.q.ey.t=.8,i.q.lean.t=-.06,i.q.sq.t=.05,{tool:["picture",3]}},read(i,t){return i.hand(0,.22,-.32,.66),i.hand(1,-.22,-.32,.66),i.q.hp.t=.36,i.q.hy.t=.13*Ht(t*2.2),i.q.ex.t=Ht(t*2.2),i.q.ey.t=-.5,i.q.lean.t=-.02,{tool:["book",3]}},search(i,t){let e=Je(t,2.3);return i.hand(0,.2,-.75+.3*e,.55+.2*e),i.hand(1,-.2,-.75-.3*e,.55-.2*e),i.q.lean.t=.62,i.q.roll.t=.1*Je(t,1.15),i.q.hp.t=.25,i.q.ey.t=-.8,i.q.sq.t=.05*e,{}},think(i,t){let e=Ht(t*.37+i.seed*9);return i.hand(1,-.35,-.02+.03*Je(t,.9),.42),i.hand(0,-.02,-.55,.22),i.q.hr.t=.2*e,i.q.hy.t=.35*Ht(t*.23+i.seed*5),i.q.hp.t=-.14,i.q.ex.t=e,i.q.ey.t=.7,i.q.lean.t=-.04,i.q.roll.t=.04*e,i.q.sq.t=0,{}},throw(i,t,e){let n=e<.55?te(e/.55):1-te((e-.55)/.14)*2;return i.hand(1,.35,.1+.35*In(n),kt(.9,-.45,me(n*.5+.5))),i.hand(0,0,-.1,.7),i.q.lean.t=-.22*n,i.q.hp.t=-.1,{tool:e<.62?["letter",1]:null}},sip(i,t){let e=(t*.17+i.seed)%1,n=e>.72?Ht((e-.72)/.28*Xe):0;return i.hand(1,kt(.02,-.34,n),kt(-.45,.02,n),.5),i.hand(0,-.08,-.72,.2),i.q.hp.t=-.2*n,i.q.hy.t=.5*Ht(t*.5),i.q.lean.t=0,i.q.ey.t=.2,i.q.lid.t=oi(i.q.lid.t,.22+n*.5),{tool:["cup",1]}},nap(i,t){let e=Ht(t*1.1);return i.S.upside?(i.q.up.t=1,i.q.lid.t=1,i.q.sq.t=.05*e,i.q.hr.t=.1*Ht(t*.5),{nap:1}):(i.q.dy.t=-i.S.hip*1.64,i.hand(0,.12,-.72,.4),i.hand(1,-.12,-.72,.4),i.q.dy.t=-i.S.hip*.82,i.q.lean.t=.1,i.q.roll.t=.1,i.q.hp.t=.5+.07*e,i.q.hr.t=.28,i.q.lid.t=1,i.q.sq.t=-.05+.06*e,{nap:1})},hold(i,t){return i.hand(0,-.12,-.28,.42),i.hand(1,.12,-.28,.42),i.q.hp.t=-.1,i.q.sq.t=-.14,i.q.lean.t=-.05,i.q.roll.t=0,i.q.lid.t=0,{wide:1}},tug(i,t){let e=oi(0,Je(t,.55));return i.hand(0,.14,-.35-.1*e,.8-.2*e),i.hand(1,-.14,-.35-.1*e,.8-.2*e),i.q.lean.t=-.42*e+.1,i.q.sq.t=-.12*e,i.q.hr.t=.2*Je(t,1.1)*e,i.q.hp.t=.1,i.q.lid.t=.5*e,{}},cheer(i,t,e){let n=In(Ht(e*7));return i.hand(0,-.28,.78+.1*n,.12),i.hand(1,.28,.78+.1*n,.12),i.q.dy.t=.34*n,i.q.hp.t=-.25,i.q.sq.t=.14*n-.05,i.q.lean.t=0,{happy:1}},bring(i,t){return i.hand(0,.02,-.18,.8),i.hand(1,-.02,-.18,.8),i.q.lean.t=-.16,i.q.hp.t=.02,i.q.sq.t=.03*Je(t,2),{gift:.3}},wave(i,t,e){let n=Je(t,2.3);return i.hand(1,.26+.26*n,.82,.12),i.hand(0,-.16,-.5,.2),i.q.hp.t=-.12,i.q.hr.t=.16*n,i.q.dy.t=.09*In(Je(t,1.15)),i.q.sq.t=.05*n,i.q.lean.t=-.05,{happy:1}},score(i,t){let e=In(Ht(t*3));return i.hand(0,.05,-.12,.78),i.hand(1,-.05,-.12,.78),i.q.lean.t=-.14,i.q.hp.t=-.1,i.q.dy.t=.07*e,i.q.sq.t=.07*e-.03,i.q.hr.t=.12*Ht(t*1.7),{happy:1}},aloft(i,t){let e=In(Ht(t*3.4));return i.hand(0,.1,.84,.34),i.hand(1,-.1,.84,.34),i.q.hp.t=-.34,i.q.ey.t=.8,i.q.dy.t=.12*e,i.q.sq.t=.1*e-.04,i.q.hr.t=.12*Ht(t*1.7),i.q.lean.t=-.06,{gift:.5,happy:1}},stretch(i,t,e){let n=te(me(e/.9))*(1-te(me((e-1.5)/.5)));return i.hand(0,-.4*n,kt(-.7,.8,n),.1),i.hand(1,.4*n,kt(-.7,.8,n),.1),i.q.lid.t=1-te(me((e-1.2)/.6)),i.q.hp.t=-.45*n,i.q.sq.t=.2*n,i.q.lean.t=-.12*n,{}},play(i,t){let e=Ht(t*1.3+i.seed*20),n=oi(0,Ht(t*.43+i.seed*50)-.75)*4;return i.hand(0,.16+.1*e,-.3+.1*e+.3*n,.7),i.hand(1,-.16+.1*e,-.3-.1*e+.3*n,.7),i.q.roll.t=-.2*e,i.q.hr.t=-.16*e,i.q.hp.t=.24-.3*n,i.q.ey.t=-.6,i.q.lean.t=.08,i.q.dy.t=-.05+.12*n,i.q.sq.t=.05*Je(t,1.4)+.1*n,{tool:["pad",3],pad:e}},fix(i,t){let e=Ht(t*8);return i.hand(1,-.12,-.24+.03*e,.82),i.hand(0,.26,-.36,.78),i.q.hp.t=.3,i.q.hr.t=.2*Ht(t*1.1),i.q.lean.t=.2,i.q.ey.t=-.5,i.q.lid.t=.25,{tool:["driver",1],hit:In(e)>.97}},pull(i,t){let e=t*.75%1,n=e<.4?te(e/.4):1-te((e-.4)/.5);return i.hand(1,.05,kt(.95,.3,n),.4),i.hand(0,-.1,kt(.7,.05,n),.4),i.q.dy.t=-.16*n,i.q.sq.t=-.14*n,i.q.hp.t=-.35,i.q.ey.t=.8,{pulled:n}},bounce(i,t,e){return i.hand(0,-.25,.1+.3*Je(t,1),.1),i.hand(1,.25,.1-.3*Je(t,1),.1),i.q.hp.t=.12,i.q.ey.t=-.5,{}},fumble(i,t,e){let n=d_(e);if(e<2.15)return i.hand(0,me(n.x-.22,-.6,.5),n.y,.72),i.hand(1,me(n.x+.22,-.5,.6),n.y,.72),i.q.hy.t=-n.x*.6,i.q.roll.t=-n.x*.35,i.q.lean.t=.15+.25*me((e-1.6)*3),i.q.ey.t=n.y>0?.8:-.6,{cup:n,wide:1};let s=e-2.15;return i.hand(0,.06,-.5,.5),i.hand(1,-.06,-.5,.5),i.q.hp.t=s<1?.4:-.02,i.q.ey.t=s<1?-.9:0,i.q.lean.t=s<1?.2:0,i.q.sq.t=-.1,i.q.lid.t=s>1.1?.42:0,i.q.hr.t=s>1.1?.14:0,{wide:s<1?1:.1,crash:1}},carry(i,t){return i.hand(0,.1,-.32,.62),i.hand(1,-.1,-.32,.62),i.q.lean.t=-.12,i.q.hp.t=0,{tool:["parcel",3]}},reach(i,t){return i.hand(0,.08,.1,.85),i.hand(1,-.08,.1,.85),i.q.hp.t=-.1,i.q.lean.t=.12,{}},oops(i,t,e){return i.hand(0,.34,.16,.3),i.hand(1,-.34,.16,.3),i.q.hr.t=.16*Je(t,2)*(e<1.4),i.q.hp.t=.2,i.q.sq.t=-.1,i.q.lid.t=0,{wide:.8}},talk(i,t){let e=Je(t,.8);return i.hand(1,.24,-.1+.26*e,.5),i.hand(0,-.1,-.5+.14*Je(t,1.1),.4),i.q.hp.t=-.05+.07*Je(t,1.9),i.q.hr.t=.1*Je(t,.6),i.q.sq.t=.04*Je(t,2.3),{}}};var p_="varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",m_="varying vec2 u; uniform sampler2D m; uniform float k; uniform vec3 tint; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(pow(c.rgb,vec3(2.2))*k*tint,c.a); }",Jn=(i,t,e,n=1)=>new Se(new vn(t,e),new Ce({transparent:!0,side:cn,uniforms:{m:{value:i},k:{value:n},tint:{value:new Zt(1,1,1)}},vertexShader:p_,fragmentShader:m_}));function $i(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new _i(n);return s.anisotropy=8,s}var or=(i,t,e,n="#e9d9b4",s=18,r=6)=>{i.fillStyle=n,i.beginPath(),i.roundRect(r,r,t-r*2,e-r*2,s),i.fill(),i.fillStyle="rgba(120,80,40,.12)";for(let a=0;a<46;a++)i.fillRect(r+Tt(a)*(t-r*2)*.8,r+Tt(a+60)*(e-r*2),t*.18*Tt(a+9),2)};function Ed(i,t){let s=zn(i,46),r=t?zn(t,28)+26:0,a=Math.max(300,Math.ceil(s+r+80)),o=$i(a,104,l=>{or(l,a,104);let h=(a-s-r)/2;Cn(l,i,h,74,46,{color:"#3a2416",seed:3,weight:1.25}),t&&Cn(l,t,h+s+26,71,28,{color:"#8a5230",seed:8})}),c=Jn(o,a/104*.36,.36);return c.userData.w=a,c}function Td(i){let t=$i(256,256,e=>{or(e,256,256,"#f4e8cb",26,8),Cn(e,i,128,128+(i.length>3?40:52),i.length>3?84:i.length>2?100:120,{align:"center",color:"#a8332a",seed:i.length+4,weight:1.5})});return Jn(t,.92,.92)}function Ad(i){let t=$i(256,84,e=>{or(e,256,84,"#f4e8cb",14,5);let n=Math.min(44,9020/zn(i,44));Cn(e,i,128,57,n,{align:"center",color:"#3a2416",seed:i.length,weight:1.4})});return Jn(t,.68,.223)}function Rd(i,t){let e=$i(256,288,n=>{or(n,256,288,"#f4e8cb",26,8);let s=i.length>2?104:136;Cn(n,i,128,172,s,{align:"center",color:"#a8332a",seed:i.length+4,weight:1.6}),t&&Cn(n,t,128,254,Math.min(42,8400/zn(t,42)),{align:"center",color:"#3a2416",weight:1.4})});return Jn(e,.8,.9)}var ar=new Map,g_=new Yr,kc=window.STUDIO_BASE?new URL(window.STUDIO_BASE,location.href).href:new URL("..",import.meta.url).href;function x_(i){let t=ar.get(i);if(!t&&(t={t:null,as:1.6,wait:[]},ar.set(i,t),g_.load(kc+"shots/"+i,e=>{e.anisotropy=4,t.t=e,t.as=e.image.width/e.image.height,t.wait.forEach(n=>n(t)),t.wait=null},void 0,()=>ar.delete(i)),ar.size>60)){let e=ar.keys().next().value;ar.delete(e)}return t}var da=(i,t)=>{let e=x_(i);e.t?t(e):e.wait&&e.wait.push(t)};var __=2.1,Nh=2.9,sn=1.5,{sin:Ue,cos:Ki,abs:Ph,PI:ln,max:Cd,min:hr}=Math,zc=i=>new Zt(i),Uh=[{id:"cinema",f:0,s:1,wall:"#5a3440",trim:"#8a5a4a",lamp:"#ffb878"},{id:"tester",f:0,s:-1,wall:"#5e6f62",trim:"#c9bc98",lamp:"#ffc98a"},{id:"studio",f:1,s:1,wall:"#3e6480",trim:"#a9b9b4",lamp:"#ffcf96"},{id:"interface",f:1,s:-1,wall:"#a98d72",trim:"#d8c7a2",lamp:"#ffc890"},{id:"gameplay",f:2,s:1,wall:"#a8674c",trim:"#d2a479",lamp:"#ffca85"},{id:"city",f:2,s:-1,wall:"#3c5a48",trim:"#7d9a72",lamp:"#ffcb80"},{id:"giant",f:3,s:1,wall:"#9a6a68",trim:"#cfa18c",lamp:"#ffc592"},{id:"sound",f:3,s:-1,wall:"#2d6468",trim:"#86a89a",lamp:"#ffc083"},{id:"director",f:4,s:-1,wall:"#5d4a63",trim:"#a08470",lamp:"#ffd09a",w:2.15,h:3.05}],cr=(i,t,e,n,s,r,a="#8a6038")=>{i.box(n,.07,s,{at:[t,r-.035,e],c:a,m:bt,r:.025});for(let[o,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.cyl(.04,.03,r-.06,{at:[t+o*(n/2-.08),(r-.06)/2,e+c*(s/2-.08)],c:a,m:bt,q:8})},Ms=(i,t,e,n,s=1,r=0,a=Zn)=>{let o=.2*s*(1+.3*Tt(r)),c=.2*s*(1+.8*Tt(r+3)),l=.18*s,h=["#c4b79a","#8c9a94","#b98a6c","#7f8f9c","#a99c7e","#9a7a6a"][r%6];if(i.box(o,c,l,{at:[t,e+c/2,n],c:h,r:.012*s}),i.flat([[-o*.6,0],[o*.6,0],[0,o*.62]],l*1.15,{at:[t,e+c,n-l*.575],c:["#5a4a4f","#43565e","#6d4b40"][r%3],m:We}),a)for(let f of[-1,1])i.box(o*.2,c*.26,.012,{at:[t+f*o*.22,e+c*.55,n+l/2+.003],c:"#ffc873",m:a,k:1.7,r:0});return c},pa=(i,t,e,n,s=.3)=>i.box(n,.05,s,{at:[t,e,-sn+s/2],c:"#7a5433",m:bt,r:.015}).box(.04,.14,s*.7,{at:[t-n*.4,e-.09,-sn+s*.35],c:"#6a4628",m:bt}).box(.04,.14,s*.7,{at:[t+n*.4,e-.09,-sn+s*.35],c:"#6a4628",m:bt}),lr=(i,t,e,n,s)=>s.forEach((r,a)=>i.cyl(n*(1-a*.2),n*(1-a*.2),.025,{at:[t,.012+a*.006,e],sc:[1,1,.62],c:r,m:z,q:26})),Lh=(i,t,e,n,s,r="#b8c0bd",a=6)=>{let o=[];for(let c=0;c<=a*10;c++){let l=c/10*2*ln;o.push([t+Ki(l)*n,c/(a*10)*s,e+Ue(l)*n])}i.wire(o,n*.16,{c:r,m:Gt,seg:a*12,q:5})},Gc=(i,t,e,n,s,r)=>{i.ball(s,{at:[t,e,n],c:r,m:pe,k:12});for(let a=0;a<3;a++)i.ring(s*.98,s*.07,{at:[t,e,n],rot:[a,a*1.3,.4],c:r,m:z,q:16})},Dh,ma=()=>{if(Dh)return Dh;let i=document.createElement("canvas");i.width=160,i.height=100;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,100);e.addColorStop(0,"#0d2433"),e.addColorStop(1,"#2a5566"),t.fillStyle=e,t.fillRect(0,0,160,100),t.fillStyle="#eceacf",t.beginPath(),t.arc(118,28,14,0,7),t.fill(),t.fillStyle="#0a1a25";for(let n=0;n<12;n++)t.fillRect(n*14,62-n*5%17,13,50);t.fillStyle="#ffc266";for(let n=0;n<12;n+=2)t.fillRect(n*14+4,74,4,6);return Dh=new _i(i)},v_={gameplay(i,t,e,n){t.th=.44,cr(i,e(1.3),.3,1.3,1.15,.42),i.box(1.3,.12,1.15,{at:[e(1.3),.47,.3],c:"#94683d",m:bt}),i.box(1.16,.1,1.01,{at:[e(1.3),.5,.3],c:"#d9bd86",m:z}),t.pop=[];for(let s=0;s<9;s++){let r=new Me;Ms(r,0,0,0,1.05,s);let a=r.mesh(t.light);a.position.set(e(1.3)+(s%3-1)*.36,.55,.3+(Math.floor(s/3)-1)*.32),t.group.add(a),t.pop.push(a)}Lh(i,e(-.55),-1.1,.17,.75,"#c06a4a"),Lh(i,e(-.15),-1.2,.12,.5,"#5f9aa0",5),Lh(i,e(-.9),-1.25,.1,.95,"#d3b25d",8),pa(i,e(.9),1.75,1.7);for(let s=0;s<4;s++)i.ball(.1+.03*(s%2),{at:[e(.3+s*.38),1.88,-1.32],c:["#c06a4a","#5f9aa0","#d3b25d","#7c5a86"][s],m:z});i.cone(.12,.24,{at:[e(1.62),1.9,-1.32],c:"#8a9f62",m:z});for(let s=0;s<6;s++){let r=e(1.75-s*.36),a=2.42+.14*Ue(s*1.4);i.ball(.085,{at:[r,a,-1.49],sc:[.8,1.25,.12],rot:[0,0,n*.9],c:"#efd3a8",m:Rn});for(let o=0;o<4;o++)i.ball(.022,{at:[r+n*(.09+.008*o),a+(o-1.5)*.045+.02,-1.49],sc:[1,1,.2],c:"#efd3a8"})}for(let s=0;s<4;s++)i.cyl(.24-.012*s,.27,.09,{at:[e(.45-s*.58),.045,1.02],c:["#8f9a93","#a3a594","#7f8d8b","#9c9c8d"][s],m:We,q:9});t.dyn.push((s,r,a)=>{a&&a.hit&&(t.popT=s,t.popI=Math.floor(Tt(s)*9)),t.pop.forEach((o,c)=>{let l=s-(t.popT??-9)-Ph(c-(t.popI||0))*.05,h=l>0&&l<1.4?Math.exp(-l*4)*Ki(l*26)*.5:0;o.scale.set(1+h*.5,1-h,1+h*.5)})})},city(i,t,e,n){t.th=.62,cr(i,e(1.35),.3,1.1,.9,.6,"#6d5a3a"),t.tiny=[];for(let r=0;r<3;r++)Ms(i,e(1+r*.36),.6,.08+.1*(r%2),1.35,r+2);{let r=new Me;Ms(r,0,0,0,1.7,4),t.model=r.mesh(t.light),t.model.position.set(e(1),.6,.5),t.group.add(t.model)}i.cyl(.06,.05,.1,{at:[e(1.75),.65,.6],c:"#7a8f94"}),i.cyl(.052,.052,.012,{at:[e(1.75),.7,.6],c:"#ffd489",m:Zn,k:1.2}),pa(i,e(.95),1.55,1.9),pa(i,e(.75),2.15,1.5);for(let r=0;r<7;r++)Ms(i,e(.15+r*.28),1.58,-1.32,1.1,r);for(let r=0;r<5;r++)Ms(i,e(.2+r*.29),2.18,-1.32,1,r+9);let s=[[1.75,2,.7,.15,"#ffc46b"],[.45,2.32,.85,.12,"#ffdc9a"],[-.35,2.12,-.5,.17,"#ffb25e"],[-1.05,2.35,.5,.11,"#ffe0a0"],[1.1,2.42,-.4,.1,"#ffd083"],[-1.6,1.85,-.95,.14,"#ffc06a"]];t.lampM=[];for(let[r,a,o,c,l]of s){let h=new Me;h.cyl(.006,.006,Nh-a,{at:[e(r),(Nh+a)/2,o],c:"#2b2a24",q:4}),h.ball(c,{at:[e(r),a,o],sc:[1,1.1,1],c:l,m:Zn,k:1.5});for(let u of[-1,0,1])h.ring(c*Math.sqrt(1-u*u*.3),.008,{at:[e(r),a+u*c*.6,o],rot:[ln/2,0,0],c:"#8a6a3a",q:14});h.cyl(c*.4,c*.4,.03,{at:[e(r),a+c*1.08,o],c:"#40382c"});let f=h.mesh(t.light);f.material=f.material.clone(),f.material.uniforms={...t.light.u,uGlow:{value:1}},t.group.add(f),t.lampM.push(f)}i.cyl(.012,.012,1.5,{at:[e(-.75),2.2,.35],c:"#cbb58a",m:z,q:5}),i.ball(.06,{at:[e(-.75),1.45,.35],c:"#c8543f",m:z}),t.dyn.push((r,a,o)=>t.lampM.forEach((c,l)=>{let h=o&&o.pulling?.5+.5*Math.sign(Ue(r*4.7-l*1.05)):1;c.material.uniforms.uGlow.value+=(t.light.u.uGlow.value*(.12+.95*h)-c.material.uniforms.uGlow.value)*hr(1,a*14)}));for(let r=0;r<26;r++){let a=e(-1.95+.1*Tt(r)),o=2.8-r*.1,c=-1.35+.3*Tt(r+4);i.ball(.1,{at:[a+n*.06*Ue(r*2),o,c],rot:[Tt(r)*3,Tt(r+1)*3,.6],sc:[1.3,.2,.7],c:["#5f8042","#7b9a55","#48692f"][r%3],m:z,q:8})}for(let r=0;r<9;r++){let a=-1.1+r*.27;i.wire([[e(-1.35),.28,-.95],[e(-1.35)+Ue(a)*.28,.75,-.9+.1*(r%3)],[e(-1.35)+Ue(a)*.62,.72-Ph(a)*.2,-.8+.16*(r%3)]],.022,{c:["#5f8042","#7b9a55"][r%2],m:z})}i.cyl(.2,.15,.3,{at:[e(-1.35),.15,-.95],c:"#a86a4a"}),lr(i,e(-.1),.5,.8,["#4d6c36","#6d8f4c","#4d6c36"])},giant(i,t,e,n){t.th=0,i.box(.95,.3,.85,{at:[e(.75),.25,-.35],c:"#4f6d74",m:z,r:.1}),i.box(1,1.05,.25,{at:[e(.75),.72,-.8],rot:[-.12,0,0],c:"#56767d",m:z,r:.12});for(let r of[-1,1])i.box(.2,.4,.85,{at:[e(.75)+r*.5,.42,-.35],c:"#56767d",m:z,r:.09});let s=[["#b8413a",1.75,.22,.85,.24],["#ecdfc2",1.42,.17,1.05,.18],["#b8413a",1.05,.14,1.15,.15],["#ecdfc2",1.85,.15,.35,.16],["#d2a33c",1.6,.52,.8,.15]];for(let[r,a,o,c,l]of s)Gc(i,e(a),o,c,l,r);i.cyl(.36,.28,.3,{at:[e(-1.6),.15,1],c:"#a27a4c",m:bt});for(let r=0;r<6;r++)Gc(i,e(-1.6)+Ki(r*1.05)*.19,.34+.06*(r%2),1+Ue(r*1.05)*.19,.14,["#b8413a","#ecdfc2","#d2a33c","#4a6a78","#b8413a","#ecdfc2"][r]);pa(i,e(-.12),1.85,1);for(let r=0;r<4;r++)Gc(i,e(-.47+r*.235),1.99,-1.33,.11,["#b8413a","#ecdfc2","#d2a33c","#4a6a78"][r]);i.ball(.32,{at:[e(1.1),2.05,-1.48],sc:[1,1.2,.12],c:"#d8b48c",m:z}),i.ball(.12,{at:[e(1.1),2,-1.42],c:"#cf9a78",m:z});for(let r of[-1,1])i.ball(.035,{at:[e(1.1)+r*.13,2.13,-1.43],c:"#2a211c"});i.ball(.34,{at:[e(1.1),2.33,-1.48],sc:[1,.5,.14],c:"#5a3a28",m:z}),i.ring(.44,.035,{at:[e(1.1),2.1,-1.47],sc:[1,1.15,1],c:"#b88a4c",m:bt});{let r=e(-.95),a=new Me;a.ring(.36,.035,{c:"#8a6038",m:bt,q:26}).ball(.05,{c:"#b98f4b",m:Gt});for(let o=0;o<8;o++)a.cyl(.012,.012,.7,{rot:[0,0,o*ln/8],c:"#a77c48",m:bt,q:5});t.wheel=a.mesh(t.light),t.wheel.position.set(r,.62,-.25),t.group.add(t.wheel),i.box(.9,.06,.2,{at:[r+n*-.1,.2,-.25],rot:[0,0,n*.1],c:"#6d4a2e",m:bt});for(let o of[-1,1])i.cyl(.025,.02,.62,{at:[r,.32,-.25+o*.1],c:"#6d4a2e",m:bt}).cyl(.02,.02,.24,{at:[r+o*.35,.1,-.25],c:"#6d4a2e",m:bt});Gc(i,r-n*-.42,.42,-.25,.09,"#ecdfc2"),t.dyn.push((o,c,l)=>{t.wv=kt(t.wv||0,l&&l.cranking?9:0,hr(1,c*4)),t.wheel.rotation.z-=n*t.wv*c})}lr(i,e(.3),.55,.95,["#7b3b5a","#cfa18c","#7b3b5a"])},sound(i,t,e,n){t.th=0;for(let[o,c]of[[1.35,6],[1.98,6]]){pa(i,e(.65),o,2.3);for(let l=0;l<c;l++){let h=e(-.3+l*.38);i.cyl(.1,.1,.24,{at:[h,o+.145,-1.32],c:["#6fb3a6","#e0b36a","#8fa9c9","#c98f8a","#a8c27a","#b59acb"][(l+(o>1.5?2:0))%6],m:Zn,k:.75}),i.cyl(.085,.085,.05,{at:[h,o+.29,-1.32],c:"#b18a52",m:bt}),i.box(.1,.06,.01,{at:[h,o+.12,-1.215],c:"#f0e4c8",m:Ie})}}let s=e(-.75);cr(i,s,-.95,.6,.55,.62),i.box(.42,.14,.4,{at:[s,.7,-.95],c:"#6b3f26",m:bt});{let o=new Me;o.spin([[.03,0],[.05,.15],[.09,.3],[.2,.45],[.4,.58]],{rot:[.95,0,0],c:"#cf9f4e",m:Gt,q:26}),t.horn=o.mesh(t.light),t.horn.position.set(s,.82,-1.1),t.group.add(t.horn),t.dyn.push((c,l,h)=>{let f=h&&h.cranking?1:0;t.horn.scale.setScalar(1+f*.13*Ue(c*13)),t.horn.rotation.z=f*.08*Ue(c*6.5)})}i.cyl(.15,.15,.015,{at:[s,.78,-.9],c:"#1b1b1d"});let r=new Me,a=[];r.ball(.4,{at:[0,.48,0],sc:[1,.95,.45],c:"#a5592f",m:bt}).ball(.3,{at:[0,.95,0],sc:[1,.85,.5],c:"#a5592f",m:bt}).cyl(.05,.06,1.05,{at:[0,1.6,.06],c:"#4a2a1c",m:bt}).ball(.09,{at:[0,2.15,.02],c:"#6b3a22",m:bt}).box(.12,.3,.03,{at:[0,.42,.2],c:"#2b1b14"}).box(.22,.04,.05,{at:[0,.66,.2],c:"#d9b27a",m:bt}).cyl(.02,.02,.16,{at:[0,.05,0],c:"#999",m:Gt});for(let o of[-1,1])r.box(.02,.2,.02,{at:[o*.2,.62,.17],rot:[0,0,o*.2],c:"#2b1b14"});for(let o=0;o<4;o++)r.cyl(.005,.005,1.62,{at:[(o-1.5)*.025,1.22,.15],rot:[-.05,0,0],c:"#f0e6cf",q:4});for(let o of[-1,1])r.ball(.035,{at:[o*.1,2.12,.02],c:"#d9b27a"});t.bass=r.mesh(t.light),t.bass.position.set(e(.85),0,.28),t.group.add(t.bass),t.dyn.push((o,c,l)=>{let h=l&&l.playing?1:0;t.bass.rotation.set(-.1,-n*.55,n*.12+h*.05*Ue(o*2.6),"YXZ"),t.bass.scale.set(1,1+h*.02*Ue(o*15),1)}),lr(i,e(.3),.4,.95,["#1f4a4e","#c07a4a","#1f4a4e","#d9b27a"]),i.cyl(.2,.22,.3,{at:[e(.28),.15,.1],c:"#7a4a2c",m:bt})},studio(i,t,e,n){t.th=.5,cr(i,e(1.3),.25,1.3,1,.48);{let s=new Me;s.box(.5,1.05,.3,{at:[0,.53,0],c:"#6a5a50",m:Be,r:.01});for(let r=0;r<4;r++)for(let a of[-1,1])s.box(.2,.19,.04,{at:[a*.12,.16+r*.25,.145],c:["#ffbf73","#f7a35e","#ffd08a","#8fc0a8"][(r*2+(a>0))%4],m:Zn,k:.9,r:0}),s.ball(.03,{at:[a*.12+.03,.1+r*.25,.17],c:"#33251f"});s.box(.26,.24,.28,{at:[.12,1.16,0],c:"#6a5a50",m:Be}),s.flat([[-.17,0],[.17,0],[0,.24]],.34,{at:[.12,1.27,-.17],c:"#43565e",m:We}),t.model=s.mesh(t.light),t.model.position.set(e(1.35),.48,.15),t.model.rotation.y=n*.5,t.group.add(t.model)}i.box(1.5,.95,.02,{at:[e(.85),1.85,-1.485],c:"#27506e",m:Ie});for(let s=0;s<7;s++)i.box(s%2?.02:.5,s%2?.55:.02,.01,{at:[e(.85)+(s%2?(s-3)*.125:0),s%2?1.8:1.52+s*.1,-1.47],c:"#d5e4e6",m:Ie,r:0});i.flat([[-.3,0],[.3,0],[0,.22]],.01,{at:[e(.85),2.08,-1.475],c:"#4d7b98",m:Ie});{let s=new Me;s.cyl(.075,.075,1.9,{at:[0,1,0],c:"#b98f4b",m:Gt}).cyl(.1,.1,.1,{at:[0,.35,0],c:"#8b6632",m:Gt}).cyl(.055,.075,.28,{at:[0,.08,.12],rot:[ln/2,0,0],c:"#b98f4b",m:Gt}).box(.5,.05,.05,{at:[0,.04,0],c:"#5a3a25",m:bt}).ball(.11,{at:[0,.05,0],c:"#b98f4b",m:Gt}),t.scope=s.mesh(t.light),t.scope.position.set(e(-.75),1,.35),t.group.add(t.scope),t.dyn.push((r,a,o)=>{let c=o&&o.scoping?1:0;t.scopeY=kt(t.scopeY??1.7,c?.62:1.55,1-Math.exp(-a*5)),t.scope.position.y=t.scopeY,t.scope.rotation.y=c?.5*Ue(r*.8):.1*Ue(r*.3)})}for(let s=0;s<5;s++)i.box(.05+.02*(s%2),.5+.1*(s%3),.05,{at:[e(1.85)+n*s*.09,.3,-1.3],rot:[.12,0,.05*s],c:["#c49a62","#a77c48","#d6b27c"][s%3],m:bt});i.cyl(.13,.1,.22,{at:[e(-.05),.11,-1.2],c:"#7f8d92",m:Gt});for(let s=0;s<4;s++)i.cyl(.014,.014,.4,{at:[e(-.05)+(s-1.5)*.05,.3,-1.2],rot:[0,0,(s-1.5)*.15],c:"#c49a62",m:bt});i.box(.55,.22,.5,{at:[e(.4),.11,.3],c:"#94683d",m:bt}),t.lift=.22;for(let s=0;s<14;s++)i.ring(.03,.012,{at:[e(.6+Tt(s)*1.2),.015,.85+Tt(s+3)*.5],rot:[ln/2+Tt(s),0,0],c:"#d6b27c",q:7})},interface(i,t,e,n){t.th=.5,cr(i,e(1.3),.3,1.2,.9,.5,"#7a5a44");let s=(r,a,o)=>{r.box(.2,.22,.16,{at:[0,.24,0],c:a,m:Gt,r:.025}).box(.17,.14,.15,{at:[0,.43,0],c:"#c9cfcc",m:Gt,r:.025}).cyl(.008,.008,.09,{at:[0,.54,0],c:"#8b6632"}).ball(.022,{at:[0,.59,0],c:"#ffb46a",m:Zn,k:2.5});for(let c of[-1,1])r.ball(.027,{at:[c*.04,.44,.078],c:"#ffe0a0",m:Zn,k:2}).cyl(.018,.018,.16,{at:[c*.13,.23,.02],rot:[.4,0,0],c:"#8d989b",m:Gt}).box(.075,.13,.13,{at:[c*.055,.065,.015],c:c>0?"#b8352c":"#ecdfc2",m:z,r:.02});r.ring(.045,.012,{at:[0,.26,-.13],c:"#c9a15a",m:Gt,q:12})};t.bots=[],["#4d9a8f","#c8543f","#e0b04e","#7c6aa8","#5f9aa0"].forEach((r,a)=>{let o=new Me;s(o,r);let c=o.mesh(t.light);t.group.add(c),t.bots.push(c)});{let r=new Me;s(r,"#8d989b"),t.model=r.mesh(t.light),t.model.position.set(e(1),.5,.45),t.model.scale.setScalar(1.35),t.model.rotation.y=n*.5,t.group.add(t.model)}t.dyn.push((r,a,o)=>{let c=o&&(o.busy||o.cranking);t.bt=(t.bt||0)+a*(c?1:0),t.bots.forEach((l,h)=>{let f=(t.bt*.16+h*.2)%1,u=kt(1.8,-1.75,f);l.position.set(e(u),c?Ph(Ue(t.bt*7+h))*.05:0,.95+.22*(h%2)),l.rotation.set(0,n*(ln/2)*.8,c?.16*Ue(t.bt*7+h):0),l.scale.setScalar(1.05)})});for(let r=0;r<15;r++){let a=["#e07a56","#66b6a6","#f0c35e","#9a88c9","#e9e0c8"][Math.floor(Tt(r*5)*5)],o=e(.15+r%5*.36),c=1.42+Math.floor(r/5)*.4;i.box(.27,.27,.05,{at:[o,c,-1.47],c:"#6b4a34",m:bt}),i.ball(.09,{at:[o,c,-1.44],sc:[1,1,.5],c:a,m:r%2?Zn:Rn,k:1})}for(let r=0;r<5;r++)i.ring(.09+.03*(r%2),.025,{at:[e(1.75)-.02*r,.3+.1*r,-1.35],rot:[.2,.4*r,0],c:["#b98f4b","#8d989b"][r%2],m:Gt,q:14});i.box(.7,.32,.45,{at:[e(1.5),.16,-1.2],c:"#7a5433",m:bt}),lr(i,e(-.2),.35,.85,["#6b4a34","#d9c9a5","#c8816a"])},cinema(i,t,e,n){t.th=0;for(let s=0;s<9;s++)i.cyl(.13,.16,2.75,{at:[e(1.95-s*.19),1.42,-1.36+.05*(s%2)],c:s%2?"#7c2f3a":"#69252f",m:z,q:9});i.box(1.95,.22,.2,{at:[e(1.12),2.72,-1.3],c:"#c39a52",m:z,r:.06});for(let s=0;s<9;s++)i.ball(.09,{at:[e(1.98-s*.19),2.58,-1.22],sc:[1,.8,.4],c:"#c39a52",m:z});{let s=new Me;for(let a=0;a<3;a++){let o=a*2.09+.5;s.wire([[0,.95,0],[Ki(o)*.32,0,Ue(o)*.32]],.025,{c:"#8a6038",m:bt,seg:2})}s.box(.26,.3,.46,{at:[0,1.12,0],c:"#3a4348",m:Gt}).cyl(.08,.1,.2,{at:[0,1.12,.32],rot:[ln/2,0,0],c:"#b98f4b",m:Gt}).cyl(.07,.07,.02,{at:[0,1.12,.43],rot:[ln/2,0,0],c:"#86b0b4",m:Zn,k:.8});let r=s.mesh(t.light);r.position.set(e(.95),0,.4),r.rotation.y=-n*.75,t.group.add(r),t.cam=r,t.reels=[-.13,.13].map(a=>{let o=new Me;o.ring(.15,.025,{c:"#59656a",m:Gt}).ring(.05,.02,{c:"#59656a",m:Gt});for(let l=0;l<5;l++)o.box(.02,.2,.02,{at:[Ki(l*1.257)*.08,Ue(l*1.257)*.08,0],rot:[0,0,l*1.257+ln/2],c:"#59656a",m:Gt});let c=o.mesh(t.light);return c.position.set(0,1.42,a),c.rotation.y=ln/2,r.add(c),c}),t.dyn.push((a,o,c)=>{let l=c&&c.busy?5:0;t.reels.forEach(h=>{h.rotation.z+=o*l})})}for(let s=0;s<4;s++)i.cyl(.24-.02*s,.24-.02*s,.06,{at:[e(1.75),.04+s*.075,1.05],c:s%2?"#8d989b":"#5f6c72",m:Gt});for(let s of[-1,1])i.cyl(.025,.02,1.75,{at:[e(-.42)+s*.3,.85,-.75],rot:[-.12,0,s*-.12],c:"#8a6038",m:bt});i.box(.8,.06,.12,{at:[e(-.42),.55,-.62],c:"#8a6038",m:bt}).box(.78,.95,.03,{at:[e(-.42),1.05,-.68],rot:[-.12,0,0],c:"#f0e4c8",m:Ie}).box(.52,.15,.05,{at:[e(-.42),1.36,-.66],rot:[-.12,0,0],c:"#b8352c",m:pe,k:10}),i.wire([[e(-.42),1.34,-.65],[e(-.42),.95,-.6],[e(-.42)+.02,.8,-.58],[e(-.42)+.2,.76,-.57]],.085,{c:"#ecdfc2",m:pe,k:10,q:10}).ball(.1,{at:[e(-.42)+.22,.76,-.57],c:"#b8352c",m:pe,k:10}).ball(.05,{at:[e(-.42)+.3,.78,-.55],c:"#e3ab84",m:z}),t.th=0,"TIPTOE".split("").forEach((s,r)=>{let a=.12+r*.34,o=2.5+.05*(r%2),c=["#b8352c","#ecdfc2","#d6a02e","#b8352c","#4d9a8f","#d6a02e"][r],l=(h,f,u,d,m=0)=>i.box(u,d,.07,{at:[a+h,o+f,-1.42],rot:[0,0,m],c,m:z,r:.02});s==="T"?(l(0,.1,.24,.07),l(0,-.03,.075,.3)):s==="I"?l(0,-.01,.08,.32):s==="P"?(l(-.06,-.01,.07,.32),i.ring(.065,.034,{at:[a+.035,o+.065,-1.42],c,m:z,q:16})):s==="O"?i.ring(.1,.04,{at:[a,o-.02,-1.42],sc:[1,1.25,1],c,m:z,q:20}):(l(-.07,-.01,.07,.32),l(.02,.12,.18,.06),l(.01,-.01,.14,.06),l(.02,-.14,.18,.06))}),lr(i,e(0),.5,.9,["#4a2028","#c39a52","#4a2028"])},tester(i,t,e,n){t.th=0;for(let s=0;s<40;s++)(s+Math.floor(s/8))%2&&i.box(.52,.012,.6,{at:[-1.84+s%8*.525,.006,-1.2+Math.floor(s/8)*.6],c:"#3d4a48",r:0});i.box(4.1,.44,.72,{at:[0,.22,-.62],c:"#7a4a34",m:bt}).box(4.12,.05,.76,{at:[0,.45,-.62],c:"#a8784a",m:bt}).box(4.1,.03,.7,{at:[0,.48,-.62],c:"#7b3b5a",m:z}),i.box(2.5,1.5,.1,{at:[0,1.62,-1.42],c:"#6b4528",m:bt,r:.05}).box(2.72,.1,.2,{at:[0,.84,-1.38],c:"#6b4528",m:bt});for(let s of[-1,1])for(let r=0;r<3;r++)i.cyl(.1,.11,2.2,{at:[s*(1.5+r*.19),1.1,-1.34+.05*(r%2)],c:r%2?"#7c2f3a":"#69252f",m:z,q:9});i.box(2.9,.2,.18,{at:[0,2.44,-1.34],c:"#c39a52",m:z,r:.06});for(let s=0;s<11;s++)i.ball(.1,{at:[(s-5)*.27,2.32,-1.27],sc:[1,.8,.4],c:"#c39a52",m:z});t.screen=Jn(ma(),2.3,1.3,.9),t.screen.position.set(0,1.62,-1.355),t.group.add(t.screen),i.cyl(.14,.12,.5,{at:[e(-1.8),.25,-1.1],c:"#7f8d92"});for(let s=0;s<3;s++)i.cyl(.016,.016,.85,{at:[e(-1.8)+(s-1)*.06,.55,-1.1],rot:[0,0,(s-1)*.14],c:["#c8543f","#4d9a8f","#e0b04e"][s]});i.wire([[-2.05,2.62,1.2],[0,2.42,1.25],[2.05,2.62,1.2]],.01,{c:"#2b241e",seg:16,q:4})},director(i,t,e,n){t.th=.95;let s=e(.95);i.ring(.72,.07,{at:[s,1.95,-1.46],c:"#a08470",m:bt,q:32}),i.cyl(.7,.7,.02,{at:[s,1.95,-1.49],rot:[ln/2,0,0],c:"#20485a",m:he,k:1.1,q:32}),i.ball(.26,{at:[s+.2,2.15,-1.47],sc:[1,1,.05],c:"#dfe9e2",m:he,k:1.5});for(let r=0;r<6;r++)i.box(.16,.2+.25*Tt(r),.012,{at:[s-.45+r*.18,1.42+.1*Tt(r),-1.475],c:"#0f2733",m:he,k:1,r:0});i.box(1.42,.045,.05,{at:[s,1.95,-1.45],c:"#a08470",m:bt}),i.box(.045,1.42,.05,{at:[s,1.95,-1.45],c:"#a08470",m:bt}),i.box(1.65,1.05,.05,{at:[e(-1),1.75,-1.46],c:"#a87a4c",m:z}),i.box(1.75,.07,.08,{at:[e(-1),2.3,-1.45],c:"#6a4628",m:bt}),i.box(1.75,.07,.08,{at:[e(-1),1.2,-1.45],c:"#6a4628",m:bt}),t.cards=[];for(let r=0;r<18;r++){let a=new Me;a.box(.2,.15,.01,{c:["#f3e9d0","#e9cf9a","#c9d8cf","#e6b9a4"][r%4],m:Ie}).ball(.02,{at:[0,.055,.012],c:"#b4483a"});let o=a.mesh(t.light);o.position.set(e(-1)+n*((r%4-.35)*.235)+.05*(Tt(r)-.5),2.13-Math.floor(r/4)*.19,-1.42),o.rotation.z=(Tt(r+7)-.5)*.35,o.visible=!1,t.group.add(o),t.cards.push(o)}cr(i,e(1.25),.25,1.1,.8,.92,"#6d4a2e");for(let r=0;r<5;r++)i.box(.34,.012,.26,{at:[e(1.15+.05*(r%2)),.93+r*.013,.25],rot:[0,r*.35,0],c:"#f0e4c8",m:Ie,r:0});i.cyl(.05,.07,.09,{at:[e(1.65),.97,.35],c:"#22343c"}),i.cyl(.11,.13,.02,{at:[e(1.55),.94,.02],c:"#c9a15a",m:Gt}),i.cone(.09,.13,{at:[e(1.55),1,.02],c:"#c9a15a",m:Gt});for(let r=0;r<12;r++)i.box(.28,.012,.2,{at:[e(.1+Tt(r)*1.6),.012+.003*r,.5+Tt(r+9)*.8],rot:[0,Tt(r+2)*3,0],c:"#e7dabb",m:Ie,r:0});lr(i,e(-.6),.35,.95,["#4a3a55","#a9785a","#4a3a55"]);for(let r=0;r<7;r++)i.box(.09+.03*Tt(r),.34+.1*Tt(r+2),.26,{at:[e(-1.95)+n*-0+n*r*.115*1,.2,-1.25],c:["#7b3b5a","#3f6f78","#a8784a","#5b6f4a"][r%4],m:z})}},Hc=class{constructor(t,e){Object.assign(this,t);let n=this.w=t.w||__,s=this.h=t.h||Nh,r=t.s;this.group=new Ae,this.dyn=[],this.on=0,this.open=0,this.light=new ys({box:[n,s,sn]}),this.hoses=new bs(this.light,72),this.group.add(this.hoses.mesh),this.X=p=>-r*p,e.add(this.group);let a=new Me,o=this.X;a.box(n*2+.02,s,.1,{at:[0,s/2,-sn-.05],c:t.wall,r:0});let c=zc(t.wall).lerp(zc(t.trim),.28).getStyle(),l=13;for(let p=0;p<l;p++)t.id!=="studio"&&a.box(.045+.1*(t.f%2),s,.008,{at:[-n+(p+.5)*n*2/l,s/2,-sn+.002],c,r:0});a.box(n*2,.17,.05,{at:[0,.085,-sn+.02],c:t.trim}),a.box(n*2,.08,.06,{at:[0,s-.04,-sn+.02],c:t.trim});for(let p=0;p<9;p++)a.box(n*2/9-.012,.1,sn*2,{at:[-n+(p+.5)*n*2/9,-.05,0],c:["#7a5433","#855e3b","#6f4b2d"][p%3],m:bt,r:.008});a.box(n*2,.06,sn*2,{at:[0,s+.03,0],c:"#8d8271",r:0});for(let p=0;p<4;p++)a.box(.09,.1,sn*2,{at:[-n+(p+.5)*n/2,s-.04,0],c:"#5d4229",m:bt});let h=(p,v)=>{if(!v)a.box(.08,s,sn*2,{at:[p,s/2,0],c:t.wall,r:0});else{let[M,T,y,x]=v;a.box(.08,s,M+sn,{at:[p,s/2,(M-sn)/2],c:t.wall,r:0}),a.box(.08,s,sn-T,{at:[p,s/2,(T+sn)/2],c:t.wall,r:0}),a.box(.08,s-x,T-M,{at:[p,(s+x)/2,(M+T)/2],c:t.wall,r:0}),y>0&&a.box(.08,y,T-M,{at:[p,y/2,(M+T)/2],c:t.wall,r:0});for(let b of[M,T])a.box(.16,x-y,.08,{at:[p,(y+x)/2,b],c:t.trim});a.box(.16,.08,T-M+.16,{at:[p,x,(M+T)/2],c:t.trim}),y>0&&a.box(.2,.07,T-M+.2,{at:[p,y,(M+T)/2],c:t.trim})}};h(o(n+.04),t.id==="giant"?[.1,1.05,.95,2]:t.id==="tester"?[.2,1.1,0,2.05]:0),h(o(-n-.04),[-.35,.75,0,2]),v_[t.id](a,this,o,r),this.static=a.mesh(this.light),this.group.add(this.static),this.lamp=new Ae;let f=t.id==="director"?o(-.15):o(.35),u=t.id==="director"?.75:.62;this.lamp.position.set(f,s,.35),a.cyl(.008,.008,u,{at:[0,-u/2,0],c:"#241d18",q:5}),a.spin([[.05,.12],[.09,.1],[.24,-.06],[.25,-.075]],{at:[0,-u,0],c:["#3f7d86","#b5573f","#5b7a4a","#c9a15a","#7b3b5a"][(t.f*2+(r>0))%5],m:Rn,q:22}),a.ball(.085,{at:[0,-u-.06,0],c:"#ffe2ae",m:Zn,k:5}),this.lamp.add(a.mesh(this.light)),this.group.add(this.lamp);{let p=new Pi(.24,1.35,2.1,30,1,!0);this.cone=new Se(p,new Ce({transparent:!0,depthWrite:!1,blending:$r,side:cn,uniforms:{k:{value:0},c:{value:zc(t.lamp)},uTime:this.light.u.uTime},vertexShader:"varying vec3 n,v; varying float y; varying vec3 w; void main(){ y=uv.y; n=normalMatrix*normal; vec4 e=modelViewMatrix*vec4(position,1.); v=-e.xyz; w=position; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec3 n,v; varying float y; varying vec3 w; uniform float k,uTime; uniform vec3 c; void main(){ float f=abs(dot(normalize(n),normalize(v))); float a=pow(clamp(f,0.,1.),2.2)*pow(clamp(y,0.,1.),1.6)*.085*k; gl_FragColor=vec4(c*a,1.); }"})),this.cone.position.y=-u-1.06,this.cone.renderOrder=4,this.lamp.add(this.cone)}if(this.drop=u,this.sway=0,this.swayV=0,this.gifts=[],t.id!=="tester"&&a.box(1,.07,.5,{at:[o(-1.5),.34,-1.18],c:"#7a5433",m:bt}).box(.07,.32,.42,{at:[o(-1.9),.16,-1.18],c:"#6a4628",m:bt}).box(.07,.32,.42,{at:[o(-1.1),.16,-1.18],c:"#6a4628",m:bt}),this.bench=a.g.length?a.mesh(this.light):null,this.bench&&this.group.add(this.bench),this.pics=[],t.id!=="tester")for(let[p,v,E]of t.id==="director"?[[-1.45,1.93,.72],[-1.45,1.47,.6]]:[[-1.42,1.98,1],[-1.42,1.28,.84]]){let M=new Ae,T=Jn(ma(),1,1,.85);a.box(1.07,1.07,.02,{at:[0,0,-.013],c:"#efe3c6",m:Ie,r:0}),M.add(a.mesh(this.light),T),a.ball(.03,{at:[0,0,.03],c:"#c8543f"});let y=a.mesh(this.light);M.position.set(o(p),v,t.id==="director"?-1.415:-1.46),M.rotation.z=(Tt(t.f*3+v)-.5)*.16,M.scale.set(E,E*.6,1),M.visible=!1,this.group.add(M,y),y.visible=!1,this.pics.push({g:M,m:T,w:E,y:v,pin:y})}a.box(.95,.2,.75,{at:[o(-.35),.1,-1],c:"#6d7f93",m:z,r:.09}).box(.5,.16,.34,{at:[o(-.35),.27,-1.18],rot:[.35,0,0],c:"#d9cdb2",m:z,r:.08}),this.bed=a.mesh(this.light),this.group.add(this.bed),this.bed.visible=t.id!=="gameplay"&&t.id!=="tester",a.cyl(.09,.065,.15,{c:"#dfe6dc",q:16}).ring(.045,.014,{at:[.115,0,0],c:"#dfe6dc",q:12}).ring(.09,.01,{at:[0,.072,0],rot:[ln/2,0,0],c:"#4f7fa0"}).cyl(.08,.08,.01,{at:[0,.06,0],c:"#6b3d20"}),this.cup=a.mesh(this.light),this.cup.visible=!1,this.group.add(this.cup),this.shards=[0,1,2,3,4,5,6].map(p=>{a.flat([[0,0],[.12,.015],[.07,.1]],.016,{c:p%3?"#dfe6dc":"#4f7fa0"});let v=a.mesh(this.light);return v.visible=!1,this.group.add(v),v}),a.cyl(.3,.3,.006,{c:"#5a3018",q:20}),this.tea=a.mesh(this.light),this.tea.visible=!1,this.group.add(this.tea),this.cupT=-99,this.cupAt=[0,0,0],a.box(n*2+.1,.16,.06,{at:[0,1.2,sn+.02],rot:[0,0,.32],c:"#8a7354",m:bt}).box(n*2+.1,.16,.06,{at:[0,1.35,sn+.06],rot:[0,0,-.28],c:"#7a6448",m:bt}),this.boards=a.mesh(this.light),this.group.add(this.boards);let d={gameplay:.35,city:.35,studio:.3,interface:.35,director:.3,giant:-.12,sound:.15,cinema:-.15,tester:.5}[t.id],m={gameplay:.35,city:.5,studio:.4,interface:.4,director:.42,giant:.75,sound:.28,cinema:.12,tester:-.2}[t.id],_=-r*{giant:.35,sound:.85,tester:0}[t.id]||-r*1.05,g=t.id==="cinema"?r*2.4:_;this.st={work:[o(m),d,t.id==="giant"?-r*.3:g],run:{giant:[o(-.95),.22,ln],sound:[o(-.72),-.4,ln],gameplay:[o(.45),1.02,0],city:[o(-.75),.1,0],studio:[o(.4),.3,-r*1.05],cinema:[o(.3),.1,-r*.4],interface:[o(.4),.35,-r*1.05],director:[o(-1.7),.5,0],tester:[0,.5,0]}[t.id],show:[o(-.45),.72,0],bed:[o(-.35),t.id==="gameplay"?.25:-.72,.15],dig:[o(-.05),.1,r*.5],lift:[o(-1.62),.4,r*ln/2*.8],wave:[o(-1.4),.75,r*.5],front:[o(-.2),.95,0],scope:[o(-.75),.02,0],pin:[o(-.85),-.85,ln]}}pin(t){if(!this.pics.length||this.lastPin===t)return;let e=this.lastPin;this.lastPin=t;let n=(s,r)=>da(r,a=>{s.m.material.uniforms.m.value=a.t,s.m.material.uniforms.k.value=.85;let o=Math.min(s.w*.74,s.w/a.as),c=o*a.as;s.g.scale.set(c,o,1),s.g.visible=s.pin.visible=!0,s.pin.position.copy(s.g.position),s.pin.position.y+=o*.43,s.pop=1});e&&n(this.pics[1],e),n(this.pics[0],t)}give(t){if(this.gifts.push(t),this.gifts.length>3){let e=this.gifts.shift();e.parent&&e.parent.remove(e)}this.gifts.forEach((e,n)=>{e.userData.slot=[this.X(-1.82+n*.32),.39,-1.14]})}crash(t,e,n){this.cupT=t,this.cupAt=[e,0,n]}jolt(t){this.swayV+=t}update(t,e,n){this.group.updateWorldMatrix(!0,!1),this.light.inv.copy(this.group.matrixWorld).invert(),this.on+=((this.want??0)-this.on)*(1-Math.exp(-e*(this.want>this.on?7:2.4)));let s=this.on;this.flick&&(s*=Ue(t*31)*Ue(t*17)>.55?.22:.8+.12*Ue(t*9)),this.boards.visible=!this.open;let r=this.light,a=zc(this.lamp0||(this.lamp0=Uh.find(_=>_.id===this.id).lamp));this.swayV+=(-this.sway*14-this.swayV*.7)*e,this.sway+=this.swayV*e,this.lamp.rotation.z=this.sway+.012*Ue(t*.9+this.f);let o=this.lamp.rotation.z,c=this.drop+.16;r.lamps[0].set(this.lamp.position.x+Ue(o)*c,this.h-Ki(o)*c,.5,.3),r.cols[0].copy(a).multiplyScalar(2.05*s);let l=this.X;r.lamps[1].set(l(1.5),1.6,.9,.9),r.cols[1].setRGB(1,.55,.3).multiplyScalar(.55*s),r.u.uGlow.value=.05+.95*s,this.cone.material.uniforms.k.value=s,this.cone.visible=s>.02,r.lamps[2].set(0,1.4,3.2,.1),r.cols[2].setRGB(.1,.17,.22).multiplyScalar(.75);let h=t-this.cupT,[f,,u]=this.cupAt;if(this.shards.forEach((_,g)=>{if(_.visible=h>0&&h<9,!_.visible)return;let p=1.5+Tt(g)*1.4,v=Cd(.012,p*1.5*h-5*h*h),E=hr(h,p*.32),M=hr(1,(9-h)*2);_.position.set(f+Ki(g*.9+.4)*E*.95,v,u+Ue(g*.9+.4)*E*.6),_.rotation.set(v>.02?h*11:ln/2,0,g*1.7),_.scale.setScalar(M*1.9)}),this.tea.visible=h>0&&h<9,this.tea.visible){let _=te(h*2.5)*hr(1,(9-h)*2);this.tea.position.set(f,.02,u),this.tea.scale.set(_*1.25,1,_*.7)}for(let _ of this.pics)_.m.material.uniforms.k.value=.06+.8*s;for(let _ of this.gifts)if(_.userData.in){let[g,p,v]=_.userData.slot;_.position.lerp(new U(g,p,v),1-Math.exp(-e*6)),_.rotation.set(0,.3*this.s,0),_.scale.setScalar(.5)}for(let _ of this.dyn)_(t,e,n);let d=r.occ,m=0;if(this.act)for(let _ of this.act.slice(0,10)){if(m>10)break;let g=_.S,p=_.q.up.x>.5;if(this.act.length>3){let v=_.root.scale.x;d[m++].set(_.x,_.y+.32*v,_.z,.33*v);continue}d[m++].set(_.x,p?2.1:_.y+_.body.position.y+g.sh[1]*.55,_.z,Cd(.24,g.sh[0]*1.02)),d[m++].set(_.x+Ue(_.yaw)*.1,p?1.75:_.y+_.body.position.y+_.head.position.y+.1,_.z+Ki(_.yaw)*.1,.23),this.act.length<3&&d[m++].set(_.x,.1,_.z+.04,.17)}for(this.gifts.length&&d[m++].set(l(-1.5),.45,-1.15,.3),this.th&&d[m++].set(l(1.3),this.th*.45,.3,hr(.42,this.th*.75)),this.bed.visible&&d[m++].set(l(-.35),.06,-1,.36),this.bass&&d[m++].set(l(.85),.5,.28,.33),this.id==="giant"&&d[m++].set(l(.75),.5,-.55,.55);m<d.length;)d[m++].w=0}};var{sin:De,cos:$n,abs:ur,PI:ke,max:Id,min:Vc}=Math,Gn=(i,t,e)=>new U(i,t,e),ga=i=>new Zt(i),ci=i=>.3+i*3.1,Pd=[0,.1,-.12,.08,-.04],Ld=[0,.009,-.013,.012,-.02];function y_(i){let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date(i)),e=n=>+t.find(s=>s.type===n).value;return e("hour")+e("minute")/60+e("second")/3600}function Dd(i){let t=new ys({amb:[.05,.078,.1],ambLo:[.018,.028,.036],fog:1}),e=new ys({amb:[.04,.05,.06]}),n={night:t,shaft:e,rooms:{},floors:[]};t.lamps[0].set(-6.6,3.7,3.4,.16),t.cols[0].setRGB(1,.6,.27).multiplyScalar(2.6),t.lamps[1].set(8.1,3.7,.6,.14),t.cols[1].setRGB(1,.6,.27).multiplyScalar(2.6),t.lamps[2].set(-3.6,15.6,4.2,.09),t.cols[2].setRGB(1,.7,.42).multiplyScalar(2.3),e.lamps[0].set(0,3,2.6,.05),e.cols[0].setRGB(1,.66,.38).multiplyScalar(1.25),e.lamps[1].set(0,11,2.6,.05),e.cols[1].setRGB(1,.66,.38).multiplyScalar(1.25);let s=new Me;for(let A=0;A<5;A++){let W=new Ae;W.position.set(Pd[A],ci(A),0),W.rotation.z=Ld[A],i.add(W),n.floors.push(W);let it=A===4?.45:-5.05,rt=5.05;if(s.box(10.5,.17,3.3,{at:[0,-.115,.02],c:"#b9a27a",m:bt,r:.03}),s.box(10.62,.09,.14,{at:[0,-.05,1.66],c:"#d3bd92",m:bt}),A<4)for(let N of[-1,1]){let Y=N*5;if(A===3&&N<0)s.box(.26,2.9,1.6,{at:[Y,1.45,-.75],c:"#7a5a4c",m:Be,r:0}).box(.26,2.9,.5,{at:[Y,1.45,1.3],c:"#7a5a4c",m:Be,r:0}).box(.26,.95,1,{at:[Y,.47,.55],c:"#7a5a4c",m:Be,r:0}).box(.26,.9,1,{at:[Y,2.45,.55],c:"#7a5a4c",m:Be,r:0});else if(A===0&&N>0){s.box(.26,2.92,1.75,{at:[Y,1.45,-.68],c:"#6f5348",m:Be,r:0}).box(.26,2.92,.42,{at:[Y,1.45,1.33],c:"#6f5348",m:Be,r:0}).box(.26,.85,.95,{at:[Y,2.5,.65],c:"#6f5348",m:Be,r:0}).box(.95,.1,1.25,{at:[Y+.55,2.2,.65],rot:[0,0,-.16],c:"#8f3d34",m:z});for(let ht of[.17,1.13])s.box(.32,2.1,.08,{at:[Y,1.02,ht],c:"#d3bd92",m:bt})}else s.box(.26,2.92,3.1,{at:[Y,1.45,0],c:["#6f5348","#7a5a4c","#6a5550","#7a5a4c"][A],m:Be,r:0});s.box(.3,2.92,.05,{at:[Y,1.45,1.57],c:"#cdb78e",m:bt})}if(s.box(10.2,2.95,.1,{at:[0,1.46,-1.68],c:"#4a3d3a",m:Be,r:0}),A===4){s.g.pop(),s.box(4.7,3.1,.1,{at:[2.66,1.5,-1.68],c:"#4a3d3a",m:Be,r:0});for(let N of[.42,4.92])s.box(.16,3.1,3.1,{at:[N,1.55,0],c:"#7a5a4c",m:Be,r:0}),s.box(.2,3.1,.05,{at:[N,1.55,1.57],c:"#cdb78e",m:bt})}W.add(s.mesh(t));for(let N of Uh.filter(Y=>Y.f===A)){let Y=new Hc(N,W);Y.group.position.x=-N.s*2.66,n.rooms[N.id]=Y}}let r=n.floors[4];{s.flat([[-2.75,0],[2.75,0],[.35,2.5]],3.1,{at:[2.66,3.15,-1.62],c:"#6a5550",m:Be});for(let N of[-1,1]){let Y=N<0?Math.atan2(2.5,3.1):-Math.atan2(2.5,2.4),ht=N<0?3.98:3.47;for(let It=0;It<9;It++){let lt=(It+.5)/9,Lt=N<0?kt(-2.95,.35,lt):kt(2.95,.35,lt),le=lt*2.62-.06;for(let Dt=0;Dt<9;Dt++)s.box(ht/8,.06,.42,{at:[2.66+Lt,3.15+le+.07+.012*Tt(It*9+Dt),-1.55+Dt*.4],rot:[.06*(Tt(It+Dt*3)-.5),0,Y+.06*(Tt(Dt+It*5)-.5)],c:["#43565e","#4c616a","#3a4c55","#546a6f"][Math.floor(Tt(It*3+Dt*7)*4)],m:We,r:.02})}}let it=2.66+.2,rt=3.15+1;s.ring(.76,.075,{at:[it,rt,1.53],c:"#c9a15a",m:Gt,q:40}).cyl(.73,.73,.05,{at:[it,rt,1.5],rot:[ke/2,0,0],c:"#ffe3ac",m:he,k:1.05,q:40});for(let N=0;N<12;N++){let Y=N*ke/6;s.box(.06,N%3?.09:.17,.03,{at:[it+De(Y)*.6,rt+$n(Y)*.6,1.54],rot:[0,0,-Y],c:"#2a211c",r:0})}n.gable=[it,rt],s.box(.55,1.9,.55,{at:[2.66+1.75,3.15+1.7,-.4],rot:[0,0,-.07],c:"#7a5a4c",m:Be}).box(.68,.12,.68,{at:[2.66+1.82,3.15+2.66,-.4],rot:[0,0,-.07],c:"#a08470",m:We}).cyl(.11,.13,.35,{at:[2.66+1.72,3.15+2.85,-.4],c:"#a5593f"}).cyl(.11,.13,.28,{at:[2.66+1.97,3.15+2.8,-.4],c:"#a5593f"});for(let N=0;N<12;N++)s.cyl(.035,.035,.55,{at:[-4.95+N*.47,.27,1.55],c:"#c9b587",m:bt,q:7});s.box(5.5,.07,.1,{at:[-2.3,.56,1.55],c:"#d3bd92",m:bt});for(let N of[-4.95,.15])s.cyl(.05,.06,4.3,{at:[N,2.15,-1.5],c:"#8a7354",m:bt});s.wire([[-4.95,4.2,-1.5],[-2.4,3.3,-1.45],[.15,4.2,-1.5]],.012,{c:"#2b241e",seg:24,q:4});for(let N=1;N<12;N++){let Y=N/12,ht=kt(-4.95,.15,Y);s.ball(.085,{at:[ht,4.2-3.6*Y*(1-Y)-.1,-1.46],sc:[1,1.2,1],c:["#ffd28a","#ffb46a","#ffe0a8"][N%3],m:he,k:3})}s.cyl(1.75,1.85,.16,{at:[-2.45,.08,-.1],sc:[1.36,1,.8],c:"#8a7354",m:bt,q:40}).cyl(1.68,1.68,.03,{at:[-2.45,.17,-.1],sc:[1.36,1,.8],c:"#5b6f62",m:z,q:40});for(let N of[-.36,.36])s.box(.09,2.1,.09,{at:[N,1.05,0],c:"#8a6038",m:bt});s.box(.95,.1,.12,{at:[0,2.1,0],c:"#8a6038",m:bt}).ring(.3,.05,{at:[0,1.85,.1],c:"#b98f4b",m:Gt}),r.add(s.mesh(t))}s.box(.9,12.7,.06,{at:[0,6.5,-1.4],c:"#40332f",m:Be,r:0});for(let A of[-.3,.3])s.cyl(.014,.014,14.4,{at:[A,7.4,.55],c:"#cbb58a",m:z,q:5});for(let A=0;A<4;A++)for(let W of[-.44,.44])s.box(.05,2.9,.1,{at:[W,ci(A)+1.45,1.52],c:"#a08a62",m:bt});i.add(s.mesh(e)),s.box(.8,.07,.8,{at:[0,.03,0],c:"#8a6038",m:bt});for(let A of[-.38,.38])s.box(.82,.16,.05,{at:[0,.12,A],c:"#b08a54",m:bt});for(let[A,W]of[[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]])s.cyl(.016,.016,1.5,{at:[A*.6,.85,W*.6],rot:[W*-.62,0,A*.62],c:"#cbb58a",q:5});s.ring(.08,.025,{at:[0,1.58,0],c:"#b98f4b",m:Gt}),n.basket=s.mesh(e),n.basket.position.set(0,ci(4),.55),i.add(n.basket),s.box(60,.3,6,{at:[0,-.15,1.2],c:"#4b5c61",m:We,r:0}).box(60,.16,.22,{at:[0,-.05,4.25],c:"#7f8d8b",m:We});for(let A=0;A<560;A++){let W=Math.floor(A/56);s.ball(.27,{at:[-15+A%56*.54+W%2*.27,-.4,4.7+W*.5],sc:[.95,.42,.86],c:["#3a4b52","#445860","#33434a","#4d6067"][Math.floor(Tt(A)*4)],m:We,q:7})}s.box(60,.1,60,{at:[0,-.5,0],c:"#1d2b31",m:We,r:0});let a=(A,W)=>{s.cyl(.07,.11,3.2,{at:[A,1.6,W],c:"#24363c",m:Gt}).cyl(.17,.2,.3,{at:[A,.15,W],c:"#24363c",m:Gt}).cyl(.17,.1,.4,{at:[A,3.45,W],c:"#ffc266",m:he,k:3.4,q:6}).cone(.26,.22,{at:[A,3.77,W],c:"#24363c",m:Gt,q:6}).ball(.05,{at:[A,3.93,W],c:"#24363c"})};a(-6.6,3.2),a(8.1,-.4),a(-17,4),a(16,3.6),s.box(.55,1.05,.5,{at:[-7.9,.52,2.9],c:"#8f3d34",m:Rn,r:.08}).ball(.29,{at:[-7.9,1.05,2.9],sc:[1,.5,.9],c:"#8f3d34"}).box(.32,.05,.03,{at:[-7.9,.82,3.16],c:"#1a1512"});for(let A=0;A<2;A++)s.box(.9-A*.4,.14,1.3-A*.15,{at:[5.55-A*.2,.07+A*.13,.65],c:"#97948a",m:We});s.box(.85,.03,.7,{at:[6.25,.02,.72],c:"#7a4a34",m:z}).box(.7,.032,.55,{at:[6.25,.022,.72],c:"#a87a4c",m:z}),i.add(s.mesh(t));let o=(A,W,it,rt,N)=>{let Y=["#40565c","#4d5a58","#38505a","#55585a","#46534f"][N%5];s.box(it,rt,2.6,{at:[A,rt/2-.3,W],rot:[0,0,(Tt(N)-.5)*.03],c:Y,m:Be,r:0}),s.flat([[-it*.56,0],[it*.56,0],[it*(.1*(Tt(N+2)-.5)),it*(.45+.4*Tt(N+1))]],2.9,{at:[A,rt-.32,W-1.45],c:["#2a3c45","#32454c","#26363e"][N%3],m:We}),Tt(N+4)>.4&&s.box(.5,1.3,.5,{at:[A+it*.28,rt+it*.3,W],c:Y,m:Be});let ht=Id(2,Math.floor(it/1.3)),It=Math.floor(rt/1.9);for(let lt=0;lt<ht;lt++)for(let Lt=0;Lt<It;Lt++){let le=Tt(N*31+lt*7+Lt*13)>.9;s.box(.55,.85,.06,{at:[A+(lt-(ht-1)/2)*it/ht,1.1+Lt*1.8,W+1.31],c:le?"#ffb95e":"#1a2b33",m:le?he:Gt,k:1.3,r:0})}};[[-9.6,0,6.2,8.4],[10,-.4,6.6,9.6],[-16.4,-.6,6.6,11],[17,-1,6.4,7.6],[-23.5,0,6.8,8],[24,0,7,10]].forEach((A,W)=>o(...A,W));for(let A=0;A<17;A++)o(-34+A*4.3,-9-3*Tt(A),3.8+Tt(A+2),7+6.5*Tt(A+5),A+10);for(let A=0;A<24;A++)o(-52+A*4.5,-23-4*Tt(A),4+Tt(A+2),9+10*Tt(A+8),A+40);i.add(s.mesh(t));let c=n.clock=new Ae;s.box(3,19,3,{at:[0,9.5,0],c:"#57686b",m:Be,r:.05}).box(3.5,.5,3.5,{at:[0,15.2,0],c:"#7f8d88",m:We}).box(3.5,.4,3.5,{at:[0,19,0],c:"#7f8d88",m:We}).cone(2.5,4.4,{at:[0,21.4,0],rot:[0,ke/4,0],c:"#2c4049",m:We,q:4}).ball(.2,{at:[0,23.7,0],c:"#c9a15a",m:Gt}).ring(1.3,.13,{at:[0,17.1,1.55],c:"#c9a15a",m:Gt,q:40}).cyl(1.25,1.25,.06,{at:[0,17.1,1.52],rot:[ke/2,0,0],c:"#ffe3ac",m:he,k:1.05,q:40});for(let A=0;A<12;A++){let W=A*ke/6;s.box(.09,A%3?.16:.3,.04,{at:[De(W)*1.02,17.1+$n(W)*1.02,1.58],rot:[0,0,-W],c:"#2a211c",r:0})}c.add(s.mesh(t));let l=(A,W)=>{s.box(W,A,.04,{at:[0,A*.42,0],c:"#2a211c",r:0});let it=s.mesh(t);return it.position.set(0,17.1,1.62),c.add(it),it};n.hh=[l(.72,.13)],n.mh=[l(1.05,.08)],i.add(c);{let[A,W]=n.gable,it=(rt,N)=>{s.box(N,rt,.025,{at:[0,rt*.42,0],c:"#2a211c",r:0});let Y=s.mesh(t);return Y.position.set(A,W,1.57),r.add(Y),Y};n.hh.push(it(.42,.085)),n.mh.push(it(.62,.05)),s.ball(.05,{at:[A,W,1.58],c:"#c9a15a",m:Gt}),r.add(s.mesh(t)),n.speed=rt=>{if(n.speedL===rt)return;n.speedL=rt,n.speedM&&(r.remove(n.speedM),n.speedM.material.uniforms.m.value.dispose(),n.speedM.material.dispose());let N=$i(220,84,Y=>{or(Y,220,84,"#d8c08c",14,4),Cn(Y,rt,110,60,40,{align:"center",color:"#4a2c1a",seed:rt.length,weight:1.35})});n.speedM=Jn(N,.98,.374,.8),n.speedM.position.set(A,W-1,1.62),n.speedM.rotation.z=-.03,r.add(n.speedM)}}let h=n.sky=new Se(new vn(400,260),new Ce({depthWrite:!1,uniforms:{uTime:sr.uTime,uDawn:{value:0},uMoonP:{value:new dt(0,0)}},vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float uTime,uDawn; uniform vec2 uMoonP; ${ha}
    void main(){ float h=clamp((p.y+20.)/110.,0.,1.); vec3 c=mix(vec3(.022,.075,.092),vec3(.004,.014,.028),smoothstep(0.,.75,h)); vec3 d=mix(mix(vec3(.78,.27,.1),vec3(.5,.24,.2),smoothstep(.12,.34,h)),vec3(.045,.16,.23),smoothstep(.3,.62,h)); c=mix(c,d,uDawn); vec2 q=p*.55; vec2 i=floor(q); float r=h1(vec3(i,1.)); vec2 o=vec2(h1(vec3(i,2.)),h1(vec3(i,3.)))*.7+.15; float st=smoothstep(.09*r+.03,0.,length(fract(q)-o))*step(.72,r); c+=st*vec3(.75,.85,.85)*(.6+.4*sin(uTime*(1.+r*2.)+r*50.))*(1.-uDawn)*h*1.4;
    vec2 m=p-uMoonP; float l=length(m); float disc=smoothstep(6.3,6.05,l); c+=vec3(.16,.24,.25)*exp(-l*.055)*.55*(1.-uDawn*.7); float cr=vn(vec3(m*.35,1.))*.6+vn(vec3(m*.9,4.))*.4; c=mix(c,vec3(.74,.8,.76)*(.45+.75*cr)*(1.-.35*smoothstep(2.4,6.2,l)),disc*(1.-uDawn*.85));
    float cl=vn(vec3(p.x*.03+uTime*.012,p.y*.09,uTime*.006))*.6+vn(vec3(p.x*.08+uTime*.02,p.y*.22,3.))*.4; cl=smoothstep(.5,.85,cl)*smoothstep(1.,.2,h); c=mix(c,mix(vec3(.05,.1,.12),vec3(.62,.25,.17),uDawn)+vec3(.12,.17,.17)*exp(-l*.05)*(1.-uDawn),cl*mix(.7,.45,uDawn)); gl_FragColor=vec4(c,1.); }`}));h.position.set(0,30,-90),h.renderOrder=-10,i.add(h);let f=n.mist=new Ae;for(let[A,W,it,rt,N]of[[1.1,6.6,70,4.2,.34],[2.6,-4,80,7,.5],[5,-15,120,12,.55]]){let Y=new Se(new vn(it,rt),new Ce({transparent:!0,depthWrite:!1,uniforms:{uTime:sr.uTime,o:{value:N},s:{value:new dt(it,rt)},d:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 u; uniform float uTime,o,d; uniform vec2 s; ${ha} void main(){ vec2 p=u*s*.28; float n=vn(vec3(p.x+uTime*.16,p.y*1.6-uTime*.03,uTime*.05))*.6+vn(vec3(p.x*2.3-uTime*.1,p.y*3.,uTime*.08+5.))*.4; float a=smoothstep(.25,.8,n)*smoothstep(0.,.18,u.y)*smoothstep(1.,.35,u.y)*o; gl_FragColor=vec4(mix(vec3(.075,.13,.145),vec3(.3,.2,.19),d),a*(1.-.35*d)); }`}));Y.position.set(0,A,W),Y.renderOrder=5,f.add(Y)}i.add(f),n.outside=new bs(t,110),i.add(n.outside.mesh),n.streetHoses=new bs(t,110),i.add(n.streetHoses.mesh),n.sockLen=0,n.sockShow=0;let u=n.model=new Ae;u.position.set(-2.45,.19,-.1),u.scale.setScalar(1.42),r.add(u);let d="#d6a02e",m="#33434f",_="#e3ab84",g=(A,W,it)=>{for(let rt=0;rt<5;rt++)s.cyl(.15,.15,.11,{at:[A,.16+rt*.105,W],c:rt%2?"#ecdfc2":"#b8352c",m:pe,k:12});s.ball(.19,{at:[A,.13,W+.13],sc:[.95,.7,1.7],rot:[0,it,0],c:"#b8352c",m:pe,k:12})},p=[()=>{g(-.3,.15,0),s.ball(.06,{at:[-.36,.15,.45],c:_,m:z})},()=>g(.32,-.12,.1),()=>{s.cyl(.19,.16,.62,{at:[-.24,.92,.1],rot:[.08,0,.1],c:m,m:z}).ring(.16,.04,{at:[-.28,.66,.13],rot:[ke/2,0,0],c:"#465a66",m:z})},()=>{s.cyl(.19,.16,.62,{at:[.24,.92,-.06],rot:[-.08,0,-.1],c:m,m:z}).ring(.16,.04,{at:[.28,.66,-.1],rot:[ke/2,0,0],c:"#465a66",m:z})},()=>{s.ball(.5,{at:[0,1.66,0],sc:[1.02,1.05,.82],c:d,m:pe,k:9}).cyl(.46,.5,.5,{at:[0,1.42,0],sc:[1,1,.82],c:d,m:pe,k:9,q:26}).ring(.46,.075,{at:[0,1.19,0],rot:[ke/2,0,0],sc:[1,.82,1],c:"#b98420",m:pe,k:9}).ring(.24,.075,{at:[0,2.16,.02],rot:[ke/2,0,0],c:"#c08a22",m:pe,k:9});for(let A of[-1,0,1])for(let W of[0,1])s.wire(Array.from({length:9},(it,rt)=>{let N=1.28+rt*.095,Y=A*.5+De(rt*1.57+W*ke)*.07,ht=.5+.02*$n(rt*1.57+W*ke)+(N>1.75?-.12*(N-1.75):0);return[De(Y)*ht*1.02,N,$n(Y)*ht*.84]}),.034,{c:"#e2b040",m:pe,k:12,q:6})},()=>{s.wire([[-.45,1.9,0],[-.85,1.6,.15],[-.8,1.95,.4]],.13,{c:d,m:pe,k:9,q:10}).ball(.14,{at:[-.8,2.06,.44],c:_,m:z})},()=>{s.wire([[.45,1.9,0],[.8,1.5,.1],[.75,1.2,.35]],.13,{c:d,m:pe,k:9,q:10}).ball(.14,{at:[.75,1.12,.42],c:_,m:z})},()=>{for(let A of[.66,.88])s.box(.16,.13,.34,{at:[A,.82,.45],rot:[.5,0,0],c:"#7a4a34",m:z,r:.05});s.cyl(.01,.01,.22,{at:[.76,.98,.44],c:"#efe6d2"})},()=>{s.ball(.5,{at:[0,2.62,.03],sc:[1,.95,.92],c:_,m:z,q:28}).ball(.3,{at:[0,2.42,.14],sc:[1.35,.8,1.05],c:_,m:z});for(let A of[-1,1])s.ball(.12,{at:[A*.5,2.58,0],sc:[.6,1,.9],c:"#dc9474",m:z}).ball(.135,{at:[A*.19,2.72,.39],sc:[1,1.08,.7],c:"#f7f0df"}).ball(.082,{at:[A*.165,2.69,.462],c:"#3a2a20"}).ball(.036,{at:[A*.16,2.7,.53],c:"#0f0b0a"}).ball(.015,{at:[A*.16+.025,2.735,.555],c:"#fff",m:he,k:1.4,q:6}).wire([[A*.06,2.99,.5],[A*.17,2.945,.5],[A*.32,2.84,.42]],.032,{c:"#4a2f22",m:z});s.ball(.055,{at:[.01,2.32,.43],sc:[1.1,.85,.5],c:"#7a3f30"})},()=>s.ball(.17,{at:[0,2.56,.52],c:"#e58d6c",m:z}),()=>{for(let A=0;A<46;A++){let W=A*2.4,it=.5*Math.sqrt(A/46),rt=$n(W)*it,N=De(W)*it-.06;s.ball(.15,{at:[rt,3.05-it*it*.75+.05*Tt(A)+(N>.12?.11:0),N>.12?N-.05:N],rot:[N*2,W,rt*-2],sc:[1.25,.6,.75],c:["#5a3a28","#6b4630","#4a2f22"][A%3],m:z,q:9})}},()=>{for(let[A,W]of[[-.14,.05],[.18,-.05]])s.ball(.095,{at:[A,3.2,W],c:"#7fa3b5",m:z}).cone(.02,.06,{at:[A,3.2,W+.1],rot:[ke/2,0,0],c:"#e0a04e",q:6})}].map(A=>{A();let W=s.mesh(t);return W.visible=!1,u.add(W),W});n.bits=[],n.giantN=0,n.pieces=[],n.nextGiant=()=>n.giantN<p.length?p[n.giantN++]:null;let v=[()=>{s.box(.3,.5,.3,{at:[0,.25,0],c:"#b9ae93"}).box(.24,.62,.24,{at:[-.2,.31,0],c:"#c4b79a"}).cone(.2,.42,{at:[-.2,.83,0],rot:[0,ke/4,0],c:"#43565e",m:We,q:4}).box(.09,.16,.02,{at:[-.2,.4,.125],c:"#ffc873",m:he,k:2,r:0})},()=>{s.box(.24,.8,.24,{at:[0,.4,0],c:"#a9a08c"}).cyl(.09,.09,.02,{at:[0,.66,.125],rot:[ke/2,0,0],c:"#ffe3ac",m:he,k:1.7}).cone(.2,.28,{at:[0,.94,0],rot:[0,ke/4,0],c:"#5a4a4f",m:We,q:4})},()=>{for(let A of[-1,1])s.box(.26,.16,.14,{at:[A*.145,.13,0],c:"#b8413a",r:.03}).box(.2,.07,.145,{at:[A*.145,.16,0],c:"#ffd48a",m:he,k:2,r:.01});s.box(.7,.02,.2,{at:[0,.02,0],c:"#39474c"})},()=>{s.box(.75,.03,.3,{at:[0,.015,0],c:"#2f6a80",m:Gt}).ring(.17,.035,{at:[0,0,0],rot:[0,ke/2,0],arc:ke,c:"#b9ae93"}).box(.14,.05,.08,{at:[.24,.05,.03],c:"#8a5a3a",m:bt}).cone(.06,.13,{at:[.24,.14,.03],c:"#efe3c6"})},()=>{s.box(.5,.3,.32,{at:[0,.15,0],c:"#d9cdb2"}).flat([[-.33,0],[.33,0],[0,.32]],.38,{at:[0,.3,-.19],c:"#7a4a34",m:z}).box(.1,.18,.02,{at:[0,.09,.165],c:"#8f3d34"}).box(.1,.1,.02,{at:[.16,.18,.165],c:"#ffc873",m:he,k:2.4,r:0})},()=>{s.cyl(.1,.15,.55,{at:[0,.27,0],c:"#d9cdb2"}).cone(.13,.16,{at:[0,.62,0],c:"#7a4a34"});for(let A=0;A<4;A++)s.box(.07,.3,.012,{at:[$n(A*1.57+.4)*.17,.52+De(A*1.57+.4)*.17,.14],rot:[0,0,A*1.57+.4-ke/2],c:"#efe3c6"})}],E=[[-1.35,.3],[1.38,.28],[-.75,.92],[.75,.95],[1.15,-.62],[-1.2,-.6]],M=0;n.cityBit=(A,W)=>{let it,rt,N=0;if(W&&M<v.length)[it,rt]=E[M],v[M++]();else{let ht=A*2.39996,It=.68+1*Math.sqrt(A*7%72/72),lt=A%9;it=$n(ht)*It*1.3,rt=De(ht)*It*.74,N=Math.floor(A/72)*.16,rt>.15&&ur(it)<.5&&(it+=it<0?-.45:.45),lt===4?s.cone(.11,.32,{at:[0,.2,0],c:"#5f8a5a",m:z}).cyl(.02,.02,.08,{at:[0,.04,0],c:"#6b4528"}):lt===7?s.cyl(.012,.016,.3,{at:[0,.15,0],c:"#24363c"}).ball(.045,{at:[0,.32,0],c:"#ffd28a",m:he,k:3}):Ms(s,0,0,0,.95+.5*Tt(A),A,he)}let Y=s.mesh(t);return Y.position.set(it,N,rt),Y.rotation.y=(Tt(A)-.5)*.8,Y.visible=!1,u.add(Y),Y},n.balloonMesh=A=>(s.ball(.3,{at:[0,.95,0],sc:[1,1.18,1],c:A,m:Rn}).cone(.05,.07,{at:[0,.58,0],c:A}).cyl(.006,.006,.58,{at:[0,.3,0],c:"#efe6d2",q:4}),s.mesh(t)),n.plane=()=>{s.flat([[0,.3],[.17,-.16],[0,-.1],[-.17,-.16]],.008,{rot:[-ke/2,0,0],c:"#f7f0df",m:Ie}).flat([[0,0],[.42,0],[.42,-.09]],.008,{at:[0,0,.15],rot:[0,ke/2,0],c:"#d9cfb8",m:Ie});let A=s.mesh(t);return A.scale.setScalar(1.7),A};let T=n.foot=new Ae,y="#a92b24",x="#eadfc4",b="#3d567c";s.loft([[19,-.35,2,2],[14,-.35,1.95,1.95],[9,-.3,1.95,1.95],[6.6,-.25,1.72,1.75],[4.6,-.1,1.68,1.8],[3.2,.15,1.9,2],[2.15,.8,2.15,2.05],[1.72,2.1,2.3,1.8],[1.55,3.6,2.42,1.62],[1.42,4.9,2.36,1.48],[1.34,5.8,2,1.32],[1.3,6.4,1.25,1],[1.3,6.72,.04,.04]],{n:260,q:64,stitch:46,gauge:1.55,ground:.02,col:A=>A<6.4?x:A>20.2?y:Math.floor((A-6.4)/1.06)%2?x:y}),s.loft([[42,-.35,3.4,3.4],[16,-.35,3.25,3.25],[12.9,-.35,3.15,3.15]],{n:40,q:60,stitch:50,gauge:.5,col:()=>b}),s.loft([[15.4,-.35,3.3,3.3],[15.2,-.35,3.62,3.62],[13.6,-.35,3.66,3.66],[12.5,-.35,3.6,3.6],[12.3,-.35,3.3,3.3],[12.4,-.35,2,2]],{n:40,q:60,stitch:50,gauge:.8,col:A=>A>1.15&&A<1.35?"#c9a15a":"#5874a0"}),T.add(s.mesh(t)),s.ball(1.08,{at:[0,0,.1],sc:[1,.95,1.2],c:"#e3a184",m:z,q:36}).ball(.6,{at:[0,.42,.98],rot:[.35,0,0],sc:[1,.8,.42],c:"#ffe3d3",m:Ie,q:24}).ring(1,.15,{at:[0,0,-.42],c:"#8f271f",m:pe,k:5,q:36});for(let A=0;A<7;A++){let W=A*.9+.3;s.wire([[$n(W)*.98,De(W)*.95,-.35],[$n(W)*1.25,De(W)*1.2,-.05],[$n(W+.3)*1.35,De(W+.3)*1.15-.2,.3]],.035,{c:A%3?"#c23a30":x,m:z,q:5})}n.toe=s.mesh(t),n.toe.position.set(-.95,1.42,6.05),n.toe.rotation.y=-.12,T.add(n.toe),T.visible=!1,i.add(T),n.footT=-99,n.wakers=[[-8.6,4.7,1.32],[-10.6,2.9,1.32],[9.1,4.7,.92],[10.9,6.5,.92],[-14.9,6.5,.75],[16,2.9,.33],[-9.6,6.5,1.32],[12.1,2.9,.92]].map(([A,W,it])=>{s.box(.58,.88,.07,{c:"#ffc268",m:he,k:1.7,r:0}).ball(.15,{at:[0,-.12,.06],sc:[1,1.1,.2],c:"#20282b"});let rt=s.mesh(t);return rt.position.set(A,W,it),rt.visible=!1,i.add(rt),rt});let I=$i(64,64,A=>Cn(A,"z",32,46,46,{align:"center",color:"#dcebe6",weight:1.5})),C=$i(64,64,A=>{A.fillStyle=A.strokeStyle="#ffe2a6",A.lineWidth=5,A.beginPath(),A.ellipse(22,48,11,8,-.4,0,7),A.fill(),A.beginPath(),A.moveTo(32,46),A.lineTo(34,12),A.quadraticCurveTo(50,20,48,34),A.stroke()}),L=[],B=(A,W)=>(it,rt)=>{let N=L.find(Y=>!Y.m.visible&&Y.k===W);if(!N){if(L.length>26)return;N={m:Jn(A,.42,.42,1.1),k:W},N.m.material.depthWrite=!1,N.m.renderOrder=7,i.add(N.m),L.push(N)}N.m.visible=!0,N.a=it.clone(),N.t=rt,N.s=Tt(rt)};n.zed=B(I,"z"),n.note=B(C,"n");let D=150,k=new ps;{let A=new vn(1,1);k.index=A.index,k.setAttribute("position",A.attributes.position)}let G=new Ci(new Float32Array(D*4),4),J=new Ci(new Float32Array(D*4),4);k.setAttribute("a",G),k.setAttribute("c",J);let H=new Se(k,new Ce({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a,c; varying vec4 k; varying vec2 u; void main(){ u=position.xy*2.; k=c; vec4 e=viewMatrix*vec4(a.xyz,1.); e.xy+=position.xy*a.w; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec4 k; varying vec2 u; void main(){ float r=length(u); float a=smoothstep(1.,.2,r)*k.a; gl_FragColor=vec4(k.rgb*(1.1-.4*u.y*-1.*.5),a); }"}));H.frustumCulled=!1,H.renderOrder=6,i.add(H);let et=[];n.puff=(A,W,it,rt={})=>{et.length>=D&&et.shift(),et.push({x:A,y:W,z:it,vx:rt.vx||0,vy:rt.vy??.5,vz:rt.vz||0,s:rt.s||.3,g:rt.g??.5,a:rt.a??.5,life:rt.life||1.6,k:0,c:ga(rt.c||"#7f929a")})};let $=0;return n.update=(A,W,it,rt)=>{sr.uTime.value=A;let N=y_(n.testMs||it);n.hh.forEach(V=>{V.rotation.z=-N/12*2*ke}),n.mh.forEach(V=>{V.rotation.z=-(N%1)*2*ke});let Y=N>4&&N<18?te((N-5.9)/1.7):N>=16.8&&N<18.5?1-te((N-16.8)/1.4):N>=18.5||N<4?0:1;n.dawn=Y,h.material.uniforms.uDawn.value=Y,f.children.forEach(V=>{V.material.uniforms.d.value=Y}),t.u.uAmb.value.setRGB(kt(.05,.2,Y),kt(.078,.19,Y),kt(.1,.21,Y)),t.u.uAmbLo.value.setRGB(kt(.018,.14,Y),kt(.028,.13,Y),kt(.036,.13,Y)),sr.uFogC.value.setRGB(kt(.018,.2,Y),kt(.05,.135,Y),kt(.064,.14,Y)),t.cols[0].setRGB(1,.6,.27).multiplyScalar(2.6*(1-.7*Y)*(.96+.04*De(A*7))),n.sockShow+=(n.sockLen-n.sockShow)*(1-Math.exp(-W*.8));let ht=ga("#b8352c"),It=ga("#ecdfc2"),lt=n.outside;lt.begin();let Lt=Math.ceil(n.sockShow/.2),le=-5.05,Dt=ci(3)+1.18,Jt=Dt-.1,ae=V=>V<.45?Gn(le+.12-V*.9,Dt+.02+.07*De(V*7),.58):V<Jt?Gn(le-.3-.03*(V-.45)+.028*V*De(A*.8+V*.45)*(1-V/Jt),Dt-(V-.45),.6+.02*V*De(A*.6+V*.4)*(1-V/Jt)+te(V/Jt)*.9):Gn(le-.55-(V-Jt)*.8,.2,1.5+.55*De((V-Jt)*1.5));for(let V=0;V<Vc(Lt,104);V++){let At=ae(V*.2),Rt=ae(Vc((V+1.12)*.2,n.sockShow));lt.put(At,At.clone().lerp(Rt,.5),Rt,.215,.215,V%2?It:ht,pe)}if(Lt>2){let V=ae(n.sockShow),At=n.sockShow>Jt?Gn(-.35,0,.3):Gn(-.02,-.2,.46);lt.put(V.clone(),V.clone().addScaledVector(At,.4).add(Gn(0,-.04,0)),V.clone().add(At),.235,.2,ht,pe)}lt.end();let Q=A-n.footT,ut=n.foot;if(n.hush=0,n.shake=0,ut.visible=Q>=0&&Q<10.5,ut.visible){let V=Q<2.5?1-Math.pow(Q/2.5,2.2):0,At=Q>7?Math.pow(te((Q-7)/3),1.2):0,Rt=Q-2.5,jt=Rt>0?Math.exp(-Rt*3.2)*De(Rt*13)*.05:0;ut.position.set(rt?-10.6:-3.1,34*Id(V,At),4.4),ut.scale.set(1+jt,1-jt,1+jt),ut.rotation.set(-.3*V+.22*At,rt?.5:.42,0);let ne=Q>3.6&&Q<6.4?te((Q-3.6)*2)*te((6.4-Q)*2):0;if(n.toe.rotation.x=-.42*ur(De(Q*5.2))*ne,n.toe.rotation.z=.16*De(Q*7)*ne,n.toe.position.y=1.42+.14*ur(De(Q*5.2))*ne,n.hush=te(Q*1.3)*(1-te((Q-9)/1.1)),n.shake=Rt>0?Math.exp(-Rt*2.1):0,Rt>0&&!n.landed){n.landed=1,n.boom=A;for(let Qt=0;Qt<40;Qt++){let F=Qt*.74;n.puff(ut.position.x+1.2+$n(F)*3,.3+.6*Tt(Qt),ut.position.z+2+De(F)*2.6,{vx:$n(F)*4.2,vz:De(F)*2,vy:.3,s:1.7,g:2.1,a:.3,life:3.4,c:"#6b858c"})}for(let Qt of Object.values(n.rooms)){Qt.jolt((Tt(Qt.f+Qt.s)-.5)*2+Qt.s*1.1);let F=Qt.group.getWorldPosition(Gn(0,0,0));for(let Ne=0;Ne<4;Ne++)n.puff(F.x+(Ne-1.5)*.9,F.y+2.75,1.2,{vy:-.75,vx:0,s:.1,g:.3,a:.4,life:1.7,c:"#d9cba8"})}}}else n.landed=0;let ft=n.boom===void 0?99:A-n.boom;for(let V=0;V<5;V++){let At=ft-V*.07,Rt=At>0&&At<4?Math.exp(-At*1.7)*De(At*15-V*.5):0;n.floors[V].position.x=Pd[V]+Rt*.045*(V+1),n.floors[V].position.y=ci(V)+ur(Rt)*.05,n.floors[V].rotation.z=Ld[V]+Rt*.006*(V+1)}n.wakers.forEach((V,At)=>{V.visible=ft>.7+At*.33&&ft<5.2+At*.4});for(let V of L)if(V.m.visible){let At=(A-V.t)/2.6;if(At>1||At<0){V.m.visible=!1;continue}V.m.position.set(V.a.x+.3*At*(V.s>.5?1:.4)+.12*De(At*7+V.s*9),V.a.y+At*1.05,V.a.z+.25),V.m.rotation.z=.3*De(At*5+V.s*9),V.m.scale.setScalar((.5+.7*At)*(1-te((At-.75)*4)))}$+=W,$>.45&&($=0,n.puff(4.5,ci(4)+6.25,-.4,{vx:.22,vy:.55,s:.35,g:.55,a:.26,life:4.2,c:"#5d727a"}));let Pt=0;for(let V of[...et]){if(V.k+=W,V.k>V.life){et.splice(et.indexOf(V),1);continue}let At=Math.exp(-W*1.4);V.vx*=At,V.vz*=At,V.x+=V.vx*W,V.y+=V.vy*W,V.z+=V.vz*W;let Rt=V.k/V.life;G.setXYZW(Pt,V.x,V.y,V.z,V.s+V.g*V.k),J.setXYZW(Pt,V.c.r,V.c.g,V.c.b,V.a*(1-Rt)*Vc(1,V.k*8)),Pt++}k.instanceCount=Pt,G.needsUpdate=J.needsUpdate=!0},n.knit=A=>{let W=ga("#b8352c"),it=ga("#ecdfc2"),rt=n.rooms.giant,N=rt.act&&rt.act[0],Y=rt.hoses,ht=[Gn(-.75,N&&ur(N.x+.75)<.3?.98:.56,N&&ur(N.x+.75)<.3?.74:.2),Gn(-.95,.5,.92),Gn(-1.45,.17,.95),Gn(-1.78,.55,.72),Gn(-2,1.12,.6),Gn(-2.3,1.18,.58)],It=new vi(ht);for(let lt=0;lt<17;lt++){let Lt=It.getPoint(lt/17),le=It.getPoint(Vc(1,(lt+1.12)/17)),Dt=.2+.02*De(lt*2+A);Y.put(Lt,Lt.clone().lerp(le,.5),le,Dt,Dt,lt%2?it:W,pe)}},n.cat=()=>{let A=new Ae;return A.userData.make=W=>{let it="#4a4750",rt="#6a6570",N="#e9dcc4";s.ball(.25,{at:[0,.2,-.02],sc:[1.05,.92,1.2],c:it,m:z}).ball(.15,{at:[0,.2,.2],sc:[1,1.1,.7],c:N,m:z}).ball(.19,{at:[0,.47,.14],sc:[1.12,.95,.95],c:it,m:z}).ball(.085,{at:[0,.41,.3],sc:[1.3,.8,.7],c:N,m:z}).ball(.022,{at:[0,.44,.365],c:"#d98577"});for(let Y=0;Y<4;Y++)s.ring(.24-.012*Y,.022,{at:[0,.22,-.24+Y*.1],sc:[1.06,.92,1],c:rt,m:z,q:18,arc:ke});for(let Y of[-1,1]){s.cone(.075,.16,{at:[Y*.12,.65,.11],rot:[0,0,Y*-.2],c:it,m:z,q:8}).cone(.045,.1,{at:[Y*.12,.645,.145],rot:[0,0,Y*-.2],c:"#d9a99c",m:z,q:6}).ball(.052,{at:[Y*.085,.5,.29],sc:[1,.85,.6],c:"#d8ef7c",m:he,k:1.05}).box(.016,.062,.012,{at:[Y*.085,.5,.325],c:"#101010",r:0}).ball(.06,{at:[Y*.09,.05,.28],sc:[1,.7,1.2],c:N,m:z});for(let ht=0;ht<2;ht++)s.wire([[Y*.07,.42,.34],[Y*.2,.43-.03*ht,.33],[Y*.3,.42-.06*ht,.28]],.005,{c:"#fff6e0",q:3,seg:5})}return s.wire([[0,.08,-.28],[.28,.06,-.3],[.4,.08,-.02],[.32,.07,.22]],.05,{c:it,m:z,q:8}).ball(.055,{at:[.31,.07,.24],c:N,m:z}),A.add(s.mesh(W)),A},A},n}function Xc(i){i=String(i||"").replace(/(?:[\w.-]+\/)+([\w.-]+)/g,"$1").replace(/\s+/g," ").trim();let t=i.split(/(?<=[.!?])\s+(?=[A-Z0-9])/),e=t[0];if(e.length<34&&t[1]&&(e+" "+t[1]).length<=82&&(e+=" "+t[1]),e=e.replace(/[:]$/,""),e.length>82){let n=Math.max(...[", ","; ",": "," and "," but ",". "].map(s=>e.lastIndexOf(s,80)));e=(n>28?e.slice(0,n):e.slice(0,e.lastIndexOf(" ",78))).replace(/[,;:.]$/,"")+"..."}return e.replace(/[,;:]$/,"")}var qc=class{constructor(){this.ev=[],this.i=0,this.seen=new Set}add(t){let e=!1;for(let n of t){if(this.seen.has(n))continue;let s;try{s=JSON.parse(n)}catch{continue}if(this.seen.add(n),s.ms=Date.parse(s.t),!s.ms||!s.who)continue;let r=this.ev;r.length&&r[r.length-1].ms>s.ms&&(e=!0),r.push(s)}if(e){let n=this.ev.slice(0,this.i),s=this.ev.slice(this.i).sort((r,a)=>r.ms-a.ms);this.ev=this.i?n.concat(s):s}}get next(){return this.i<this.ev.length?this.ev[this.i].ms:null}take(t,e){for(;this.i<this.ev.length&&this.ev[this.i].ms<=t;)e(this.ev[this.i++])}async load(t){if(t&&!window.STUDIO_BASE)try{return await new Promise((e,n)=>{let s=new EventSource(new URL("../live",kc)),r=!0;s.addEventListener("history",a=>{this.add(JSON.parse(a.data)),r&&(r=!1,e())}),s.addEventListener("more",a=>this.add(JSON.parse(a.data))),s.onerror=()=>{r&&(s.close(),n(new Error("no live feed")))}}),!0}catch{}for(let e of["events.jsonl","activity.jsonl"]){let n=await fetch(kc+e);n.ok&&this.add((await n.text()).split(`
`).filter(Boolean))}return this.ev.sort((e,n)=>e.ms-n.ms),!1}},b_={"DESIGN.md":"the big plan","PROGRESS.md":"the progress notes","package.json":"the recipe","MUM.md":"the note about Mum"},Wc=i=>b_[i.file]||i.file,Nd=i=>i[0].toUpperCase()+i.slice(1),M_={giant:"rows knitted",sound:"lines scored",city:"lines painted",gameplay:"lines hammered in",studio:"lines nailed on",director:"lines penned",cinema:"lines drawn",interface:"cogs turned"};function Yc(i,t){if(t==="tester"){let e={run:"Having a go",test:"Having a go",look:"Looking closely",read:"Reading the rules",write:"Making notes",edit:"Making notes",search:"What does this do?"}[i.kind];if(e)return[e,""]}switch(i.kind){case"write":return i.file?[`Making ${Wc(i)}`,i.add>9?`${i.add} ${M_[t]||"new lines"}`:""]:["Writing it down",""];case"edit":return t==="tester"?["Making notes",""]:[i.file?`Fixing ${Wc(i)}`:"Fixing a bit",""];case"read":return[i.file?`Reading ${Wc(i)}`:"Reading up",""];case"look":return["Checking the picture",""];case"test":return["Running the tests",""];case"run":return[i.file?`Trying ${Wc(i)}`:"Trying something",""];case"search":return["Where did I put it?",""];case"commit":return["That one is a keeper",""];case"wait":return["Waiting my turn",""];case"message":return[i.to?`Note for ${Nd(i.to)}`:"Sending a note",""];case"spawn":return[i.to?`Come in, ${Nd(i.to)}!`:"We need a hand",""];case"error":return["Oops",""];case"start":return["Hello!",""];case"finish":return["Off to bed",""]}return["",""]}var{sin:S_,cos:w_,PI:fr}=Math,Ud=(i,t,e,n)=>i.cyl(.23,.23,.4,{at:[0,.24,0],c:t,m:he,k:e,q:22}).cyl(.17,.23,.07,{at:[0,.47,0],c:t,m:he,k:e*.8,q:22}).cyl(.19,.19,.1,{at:[0,.55,0],c:n,m:n==="#b18a52"?bt:Gt,q:22}).ring(.23,.018,{at:[0,.05,0],rot:[fr/2,0,0],c:"#dfeee6",q:24}).ring(.225,.014,{at:[0,.44,0],rot:[fr/2,0,0],c:"#dfeee6",q:24}),Fd={tuck(i){for(let t=0;t<6;t++)i.cyl(.165,.165,.105,{at:[0,.66-t*.1,-.06],c:t%2?"#b8352c":"#ecdfc2",m:pe,k:13,q:18});i.ball(.185,{at:[0,.15,-.03],c:"#ecdfc2",m:pe,k:13}).ball(.17,{at:[0,.13,.15],sc:[1,.85,1.1],c:"#b8352c",m:pe,k:13}).ball(.16,{at:[0,.125,.3],sc:[1,.85,1],c:"#ecdfc2",m:pe,k:13}).ball(.085,{at:[-.03,.14,.44],c:"#e3a184",m:z}).ring(.17,.035,{at:[0,.72,-.06],rot:[fr/2,0,0],c:"#ecdfc2",m:pe,k:13})},moss(i){Ud(i,"#c98a35",.75,"#8b6632");for(let[t,e,n,s]of[[.05,.22,.2,.075],[-.11,.34,.17,.05],[.13,.38,.16,.04],[-.06,.12,.2,.045]])i.ball(s,{at:[t,e,n],c:"#ffe3a0",m:he,k:4})},pip(i){Ud(i,"#3d8c86",.6,"#b18a52");let t=(e,n,s)=>{for(let[r,a,o,c]of[[0,.5,1,0],[0,0,1.3,.8],[0,-.5,1,0]])i.box(o*s,.26*s,.05,{at:[e+r*s,n+a*s,.235],rot:[0,0,c],c:"#f7f0df",m:he,k:1.3,r:.008})};t(-.06,.19,.17),t(.09,.35,.1)},bramble(i){i.cyl(.36,.4,.16,{at:[0,.1,0],c:"#98a29a",m:We,q:9}).cyl(.33,.36,.03,{at:[0,.19,0],c:"#b3b9ab",m:We,q:9}),i.ball(.12,{at:[-.02,.2,.07],sc:[.85,.2,1.35],c:"#d08e4c"});for(let t=0;t<5;t++)i.ball(.037-.003*t,{at:[-.1+t*.045,.205,-.12+.015*t*t*.5],sc:[1,.5,1],c:"#d08e4c"});for(let t=0;t<6;t++)i.ball(.07,{at:[w_(t*1.4)*.37,.07,S_(t*1.4)*.37],sc:[1,.7,1],c:"#5f8042",m:z,q:7})},fig(i){i.box(.62,.17,.15,{at:[0,.66,0],c:"#d6a02e",m:z,r:.04}).box(.17,.4,.15,{at:[0,.45,0],c:"#d6a02e",m:z,r:.04});for(let t=0;t<3;t++)i.cyl(.125,.125,.08,{at:[0,.28-t*.075,0],c:t%2?"#ecdfc2":"#b8352c",m:pe,k:13});i.ball(.13,{at:[0,.1,.02],c:"#ecdfc2",m:pe,k:13}).ball(.12,{at:[0,.1,.16],sc:[1,.85,1.3],c:"#b8352c",m:pe,k:13}).ball(.055,{at:[0,.1,.3],c:"#e3a184",m:z})},juno(i){i.cyl(.11,.11,.72,{at:[0,.16,0],rot:[0,0,fr/2],c:"#f0e4c8",m:Ie,q:18});for(let t of[-1,1])i.cyl(.13,.13,.04,{at:[t*.37,.16,0],rot:[0,0,fr/2],c:"#a08470",m:bt,q:18}).ball(.05,{at:[t*.43,.16,0],c:"#c9a15a",m:Gt});i.cyl(.118,.118,.09,{at:[0,.16,0],rot:[0,0,fr/2],c:"#7b3b5a",m:z,q:18}).ball(.22,{at:[0,.43,0],sc:[1,1,.35],c:"#e9efdf",m:he,k:1.35}).ball(.045,{at:[-.07,.48,.07],sc:[1,1,.3],c:"#bfcabb",m:he,k:1}).ball(.03,{at:[.08,.4,.075],sc:[1,1,.3],c:"#bfcabb",m:he,k:1})},wren(i){i.box(.42,.6,.28,{at:[0,.3,0],c:"#7a5a4c",m:Be,r:.01});for(let t=0;t<3;t++)for(let e of[-1,1])i.box(.14,.14,.03,{at:[e*.1,.12+t*.19,.14],c:["#ffbf73","#f7a35e","#ffd08a"][t],m:he,k:1.7,r:0});i.flat([[-.28,0],[.28,0],[.05,.26]],.34,{at:[0,.6,-.17],c:"#43565e",m:We})},otto(i){i.box(.32,.32,.24,{at:[0,.34,0],c:"#4d9a8f",m:Gt,r:.04}).box(.27,.22,.23,{at:[0,.62,0],c:"#c9cfcc",m:Gt,r:.04}).cyl(.01,.01,.12,{at:[0,.78,0],c:"#8b6632"}).ball(.035,{at:[0,.85,0],c:"#ffb46a",m:he,k:3});for(let t of[-1,1])i.ball(.045,{at:[t*.07,.64,.12],c:"#ffe0a0",m:he,k:2.2}).box(.12,.2,.24,{at:[t*.09,.1,.03],c:t>0?"#b8352c":"#ecdfc2",m:z,r:.04}).cyl(.03,.03,.26,{at:[t*.21,.34,.03],rot:[.4,0,0],c:"#8d989b",m:Gt})},other(i){i.box(.6,.42,.05,{at:[0,.26,0],c:"#f3e9d0",m:Ie}).flat([[-.3,.21],[.3,.21],[0,-.05]],.01,{at:[0,.26,.027],c:"#dccba4",m:Ie}).ball(.06,{at:[0,.24,.045],sc:[1,1,.4],c:"#b4483a"})}},Fh=(i,t)=>{let e=new Me;(Fd[i]||Fd.other)(e);let n=e.mesh(t);return n.scale.setScalar(1.6),n};var{sin:we,cos:Oh,abs:xa,PI:rn,min:hn,max:Qi}=Math,Kn=(i,t,e)=>new U(i,t,e),Bh={juno:"director",bramble:"gameplay",moss:"city",tuck:"giant",pip:"sound",wren:"studio",fig:"cinema",otto:"interface"},kh={gameplay:"gameplay",city:"city",giant:"giant",sound:"sound",studio:"studio",cinema:"cinema",interface:"cinema",tester:"interface"},E_={director:"quill",gameplay:"hammer",city:"paint",giant:"knit",sound:"bow",studio:"hammer",interface:"fix",cinema:"paint",tester:"play"},T_={director:"pull",gameplay:"bounce",city:"pull",giant:"crank",sound:"crank",studio:"hammer",interface:"crank",cinema:"crank",tester:"play"},Od={write:["work",0],edit:["work",5],read:["read",5],look:["look",5.5],search:["search",4],run:["run",0],test:["run",0],wait:["sip",0],message:["throw",1.7],spawn:["throw",1.7],commit:["cheer",1.6],error:["fumble",5],start:["wave",2.6],finish:["talk",2.5]},A_={work:"work",run:"run",read:"show",look:"show",search:"dig",sip:"front",throw:"front",cheer:"show",fumble:"show",talk:"front",think:"show",nap:"bed",tug:"work",bring:"lift",reach:"lift",aloft:"show",wave:"show",stretch:"bed"},Bd=10*6e4,R_=[{z:.72,y:0},{z:-.5,y:.48}],C_=.74,I_=["pad","book","cup","case","letter","lens"],Zc=class{constructor(t,e){this.scene=t,this.W=e,this.actors=new Map,this.fly=[],this.jobs=[],this.cues=[],this.city=0,this.live=!1,this.pins=0,this.lines=0,this.pieceN=0,this.scores=[],this.roles={},this.parties=[],this.rows=[null,null],this.street={id:"street",group:new Ae,light:e.night,hoses:e.streetHoses,s:1,w:99,st:{},X:n=>n,jolt(){},act:[]},t.add(this.street.group)}isGuest(t,e){if(Bh[t])return!1;if((e||this.roles[t])==="judge"||/^panel-/.test(t))return!0;if(this.actors.has(t))return!1;let n=kh[e||this.roles[t]]||"interface";return[...this.actors.values()].filter(s=>s.id===n).length>1}build(t,e,n,s,r,a){let o=new Bc(s,n.light,n.hoses,r);n.group.add(o.root),(n.act||=[]).push(o);let c={who:t,id:e,room:n,p:o,n:0,beats:[],cur:null,asleep:!1,last:0,open:null,tools:wd(n.light,a),born:this.t||0,idle:Tt(r*99)*9};for(let l in c.tools)o.root.add(c.tools[l]);if(c.pic=new Ae,c.picM=Jn(ma(),1,1,.95),!a){c.needle2=c.tools.needle.clone(),o.root.add(c.needle2);let l=new Se(new qn(1.07,1.1,.03),n.light.mat),h=l.geometry.attributes.position.count;l.geometry.setAttribute("color",new Ve(new Float32Array(h*3).fill(.6),3)),l.geometry.setAttribute("aM",new Ve(new Float32Array(h*2).map((f,u)=>u%2?0:5),2)),l.geometry.setAttribute("aU",new Ve(new Float32Array(h*2),2)),l.position.z=-.022,c.pic.add(l,c.picM)}return c.pic.visible=!1,o.root.add(c.pic),c}actor(t,e){let n=this.actors.get(t);if(n)return n;e||=this.roles[t];let s=Bh[t]||kh[e]||"interface",r=[...this.actors.values()].filter(l=>l.id===s).length,a=this.W.rooms[s],o=(.13+t.split("").reduce((l,h)=>l*31+h.charCodeAt(0),7)%997/997)%1;n=this.build(t,s,a,Ih(t,e),o),n.n=r;let c=a.st.lift;return n.p.x=c[0],n.p.z=c[1],n.p.yaw=-c[2],a.open=1,this.actors.set(t,n),n}party(t){let e=this.parties.find(r=>r.who===t.who&&!r.over);if(this.past||=new Set,!e&&t.kind!=="start"&&this.past.has(t.who))return;this.past.add(t.who),(!e||t.kind==="start"&&e.last&&t.ms-e.last>1e3&&e.scored)&&(e={who:t.who,cast:t.cast||[/^panel-/.test(t.who)?"Judge":t.who[0].toUpperCase()+t.who.slice(1)],members:null,state:"come",turn:0,last:t.ms,born:this.t||0},this.parties.push(e),this.live&&(this.arrive(e),this.cue(7,{fixed:()=>Kn(5,2,0)},8.5,"door",t.who))),e.last=t.ms,t.cast&&!e.members&&(e.cast=t.cast);let n=this.live;if(t.src==="say"){if(t.type==="done"){let r=[...String(t.text||"").matchAll(/([A-Z][A-Za-z'-]+)[\s:]+(\d{1,2}(?:\.\d+)?)(?![\d%])/g)].filter(o=>+o[2]<=10&&e.cast.includes(o[1])).map(o=>[o[1],o[2]]),a=/^\s*(\d{1,2}(?:\.\d+)?)\b[\s,:.-]*(.*)$/.exec(t.text||"");!r.length&&a&&+a[1]<=10&&(r.push([e.cast[0],a[1]]),e.quip=a[2]),r.length?(e.scored=r,this.scores.push(...r.map(([o,c])=>({who:o,n:c}))),n?e.show=1:e.over=1):n&&e.members&&this.speak(e.members[0],t.text)}else n&&e.members&&this.speak(e.members[e.turn++%e.members.length],t.text);return}if(t.kind==="finish"){n?e.finished=this.t:e.over=1;return}if(t.kind==="look"&&t.shot&&(this.W.rooms.tester.showing=t.shot),!n||!e.members||!Od[t.kind]||["message","spawn","start","commit"].includes(t.kind))return;let s=e.members[e.turn++%e.members.length];s.beats=[{act:t.kind==="error"?"fumble":t.kind==="read"?"read":t.kind==="search"?"search":"play",dur:t.kind==="error"?5:4,cap:Yc(t,"tester")}],t.kind==="error"&&(s.cur=null),this.cue(t.kind==="look"?4:2.2+Tt(t.ms%991),s,6,"hall",t.who)}speak(t,e){t.say={text:Xc(e),t0:this.t,dur:5.5},this.cue(6,t,6,"hall",t.who)}arrive(t,e){let n=t.cast.length;t.members=t.cast.map((s,r)=>{let a=s.split("").reduce((c,l)=>c*31+l.charCodeAt(0),11)%997/997,o=this.build(t.who+"/"+s,"tester",this.street,Ih(s,"judge"),a,I_);return o.guest=1,o.name0=s,o.i=r,o.p.root.scale.setScalar(n>1?C_:1),o.p.x=10.2+r*.75,o.p.z=.85+r%2*.22,o.tag=Ad(s),o.p.root.add(o.tag),o.tools.pad&&o.tools.pad.scale.setScalar(1.25),this.actors.set(o.who,o),o})}leave(t){let e=t.room.act;e.splice(e.indexOf(t.p),1),t.room.group.remove(t.p.root),t.p.root.traverse(n=>{n.isMesh&&n.geometry.dispose()}),this.actors.delete(t.who)}into(t,e){let n=t.room.act;n.splice(n.indexOf(t.p),1);let s=t.room.group.localToWorld(Kn(t.p.x,0,t.p.z)),r=e.group.worldToLocal(s);t.p.move(e.group,e.light,e.hoses),t.card&&(t.card.visible=!1),t.p.x=r.x,t.p.z=r.z,t.p.y=r.y,(e.act||=[]).push(t.p),t.room=e}world(t,e=1){return t.room.group.localToWorld(Kn(t.p.x,e,t.p.z))}hands(t,e=.25){let n=t.p.hands;t.p.root.updateMatrix();let s=n[0].position.clone().add(n[1].position).multiplyScalar(.5);return s.y+=e-.3,s.z+=.16,t.room.group.localToWorld(s.applyMatrix4(t.p.root.matrix))}cue(t,e,n,s,r){this.live&&this.cues.push({score:t,at:e,dur:n,zoom:s,who:r,born:this.t})}get talking(){let t=0;for(let e of this.actors.values())e.say&&t++;return t}get busy(){return this.jobs.length+this.fly.length*.5+[...this.actors.values()].filter(t=>t.cur||t.beats.length).length*.34}event(t){if(t.role&&(this.roles[t.who]=t.role),t.kind==="spawn"&&t.to&&t.role&&(this.roles[t.to]=t.role),this.isGuest(t.who,t.role)){this.party(t);return}let e=t.src==="say";if(t.kind==="finish"&&!this.actors.has(t.who))return;let n=this.actors.has(t.who),s=this.actor(t.who,t.role),r=this.live;s.last=t.ms;let a=()=>{s.asleep&&(s.asleep=!1,s.cur=null,r&&!s.guest&&(s.beats=[{act:"stretch",dur:2.2,cap:["Back to it",""]}],this.cue(4,s,5,"close",s.who)))};if(r&&!n&&!s.guest&&(s.beats.push({act:"wave",dur:2.6,cap:["Hello!",""]}),this.cue(6,s,6,"close",s.who)),e){t.type==="blocked"&&(s.blocked=1,this.calamity(s,1)),s.blocked&&(t.type==="unblocked"||t.type==="done")&&(s.blocked=0,this.calamity(s,0)),t.type==="bye"?s.asleep=!0:t.type!=="done"?a():s.asleep=!1,t.type==="done"&&!s.guest&&(this.pins++,this.finished(s,1)),t.type==="handoff"&&this.pins++;let l=t.type==="handoff"&&t.to&&this.actors.get(t.to),h=Xc(t.text);if(!r){l&&l!==s&&!l.guest&&!s.guest&&this.present(s,l);return}s.say={text:h,sub:l?"for "+t.to[0].toUpperCase()+t.to.slice(1):"",t0:this.t,dur:me(2.4+h.length*.05,3.6,6.2)},l&&l!==s&&!l.guest&&!s.guest?(this.jobs.filter(f=>!f.plane).length>3?this.present(s,l):this.jobs.push({from:s,to:l,k:0,phase:0,waiting:1,say:s.say}),s.say=null):(s.beats=s.beats.slice(-1),s.beats.unshift({act:t.type==="done"?"cheer":t.type==="blocked"?"tug":"talk",dur:t.type==="done"?2.8:4,cap:null}),s.cur=null,this.cue(t.type==="note"||t.type==="start"?6:8,s,t.type==="blocked"?8:6.5,"close",t.who));return}if((t.kind==="ok"||t.kind==="error")&&(s.open&&s.open.n===t.n&&(s.open.shut=!0,s.open=null),t.kind==="ok"))return;if(t.kind==="finish"){s.asleep=!0,r&&s.beats.push({act:"talk",dur:2.6,cap:Yc(t,s.id)});return}if(t.kind==="think"){a();return}if(a(),s.id==="giant"&&(t.kind==="write"||t.kind==="edit")&&(this.lines+=t.add||2,this.W.sockLen=1.4+17*(1-Math.exp(-this.lines/5200))),t.kind==="commit"&&!s.guest&&this.finished(s,0),t.kind==="look"&&t.shot&&s.room.pin(t.shot),!r)return;let o=Od[t.kind];if(!o)return;let c={act:o[0],kind:t.kind,dur:o[1]||(t.kind==="write"?me(4+(t.add||0)/22,4.5,14):3),cap:Yc(t,s.id),shot:t.shot,n:t.n,born:this.t};if((t.kind==="run"||t.kind==="test"||t.kind==="wait")&&(c.hold=!0,s.open=c),t.kind==="error"?(s.beats.unshift(c),s.cur=null,this.cue(7,s,5.4,"close",s.who)):s.beats.push(c),s.beats.length>3&&s.beats.splice(0,s.beats.length-3),(t.kind==="message"||t.kind==="spawn")&&t.to&&this.jobs.filter(l=>l.plane).length<4){let l=this.actors.get(t.to),h={plane:!0,from:s,name:t.to,role:t.role,to:l,k:0,wait:1.1};this.jobs.push(h),this.cue(6,{job:h},6.5,"plane",s.who)}t.kind==="look"&&t.shot?this.cue(4.5,s,6.5,"close",s.who):t.kind==="write"&&t.add>60?this.cue(3.5,s,7,"close",s.who):t.kind==="test"?this.cue(3,s,6,"close",s.who):this.cue(1+Tt(t.ms%997),s,6,"close",s.who)}present(t,e){let n=Fh(t.who,e.room.light);this.scene.add(n),e.room.group.attach(n),n.userData.in=1,e.room.give(n),n.position.set(...n.userData.slot)}finished(t,e){let n=this.W,s=e?n.nextGiant():null;if(s||(s=n.cityBit(this.city++,e)),!this.live||this.fly.length>4){s.visible=!0;return}let r=this.world(t,1.6),a=n.balloonMesh(["#c8543f","#4d9a8f","#e0b04e","#7c6aa8","#5f9aa0"][this.pieceN++%5]);this.scene.add(a),s.geometry.computeBoundingBox();let o=s.geometry.boundingBox,c=o.getCenter(Kn()),l=o.getSize(Kn()).length(),h=e?1.15/Qi(l,.3):1.9,f=new Se(s.geometry,n.night.mat);f.scale.setScalar(h),f.position.copy(c).multiplyScalar(-h).add(Kn(0,e?-.42:-.22,0)),a.add(f),a.scale.setScalar(.01);let u=s.parent.localToWorld(s.position.clone().add(c));this.fly.push({b:a,m:s,from:r.setZ(2.6),to:u,k:0,dur:5.2+(u.y-r.y)*.2,big:e,S:e?1.35:1}),e&&this.cue(7,{fixed:()=>a.position.clone()},7.5,"follow")}calamity(t,e){let n=t.room;!n.light||t.guest||(n.flick=!!e,e&&!t.cat&&(t.cat=this.W.cat(),t.cat.userData.make(n.light),n.group.add(t.cat)),t.cat&&(t.catT=this.live?this.t:-99,t.catOn=!!e))}settle(t){this.live=!0;for(let e of[...this.actors.values()]){e.beats=[],t-e.last>Bd&&(e.asleep=!0);let n=e.room.st[e.asleep?"bed":"show"];e.p.x=n[0],e.p.z=n[1]}this.W.sockShow=this.W.sockLen,this.parties=this.parties.filter(e=>!e.over&&t-e.last<20*6e4);for(let e of this.parties)this.arrive(e)}giftJob(t,e,n){let s=this.W,r=s.basket,a=ci(t.from.room.f),o=ci(t.to.room.f);t.k+=n;let c=this.near(t.from,"lift"),l=t.from.room.f===t.to.room.f;t.waiting&&(t.waiting=0,t.gift=Fh(t.from.who,t.from.room.light),this.scene.add(t.gift),t.from.say={...t.say,t0:e},this.cue(10,{job:t},30,"gift",t.from.who),t.to.asleep&&(t.sleep=1));let h=t.gift,f=1.6,u=(g,p,v,E)=>h.position.set(kt(g.x,p.x,te(v)),kt(g.y,p.y,v)+E*4*v*(1-v),kt(g.z,p.z,te(v))),d=()=>r.localToWorld(Kn(0,.08,.12)),m=null,_=t.to.asleep;if(t.phase===0)m=a,t.from.force={act:c?"aloft":"bring",place:"lift"},h.position.copy(this.hands(t.from,c?.36:.1)),h.rotation.set(0,t.from.p.yaw+(c?.5*we(e*2):0),.1*we(e*5)),h.scale.setScalar(f*te(t.k*2.5)),c&&t.near===void 0&&(t.near=t.k),(c&&t.k-t.near>1.3&&(l||xa(r.position.y-a)<.06)||t.k>9)&&(t.phase=1,t.k=0,t.a=h.position.clone());else if(t.phase===1)if(l){t.from.force={act:"throw",place:"lift"},t.to.force=_?null:{act:"reach",place:"lift"};let g=me((t.k-.55)/1.15);t.k<.55?h.position.copy(this.hands(t.from,.4)):(t.b||=h.position.clone(),u(t.b,_?this.bedside(t.to):this.hands(t.to),g,1),h.rotation.z=g*rn*2*-t.from.room.s),g>=1&&(t.phase=4,t.k=0,this.catch(t))}else{m=a;let g=me(t.k/.7);u(t.a,d(),g,.5),h.rotation.set(0,0,g*rn*2),g>=1&&(t.phase=2,t.k=0,s.basketV=-1.2,t.y0=r.position.y)}else if(t.phase===2){let g=xa(t.from.room.f-t.to.room.f),p=me(1.7+g*.85,2.4,5),v=me((t.k-.9)/p),E=kt(a,o,te(v));t.from.force=t.k<3.4?{act:"wave",place:"wave"}:null,t.k>.9&&(r.position.y=E,s.basketV=0),m=t.k>.9?null:a,t.moving=v>0&&v<1,t.to.force=_||t.k<.9?null:{act:"reach",place:"lift"},r.rotation.z=.11*we(e*3.1)*(v<1?1:.4),h.position.copy(d()),h.rotation.set(0,.3*we(e*.9),r.rotation.z),h.material=v<.5?t.from.room.light.mat:t.to.room.light.mat,v>=1&&(_||this.near(t.to,"lift")||t.k>p+5)&&(t.phase=3,t.k=0,t.a=h.position.clone(),t.to.p.kick(1.2))}else if(t.phase===3){m=o,t.to.force=_?null:{act:"reach",place:"lift"};let g=me(t.k/.75);u(t.a,_?this.bedside(t.to):this.hands(t.to),g,.75),h.rotation.set(0,0,-g*rn*2*t.to.room.s),g>=1&&(t.phase=4,t.k=0,this.catch(t))}else t.phase===4?(m=o,_?t.k>2&&(t.phase=5,t.k=0):(t.to.force={act:"aloft",place:"show",cap:null},h.position.copy(this.hands(t.to,.36)),h.rotation.set(0,t.to.p.yaw+.7*we(e*1.6),.08*we(e*4)),h.scale.setScalar(f*1.1),t.said||(t.said=1,t.to.capt2=[t.from.who==="tuck"?"A sock!":["For me?","Oh, lovely","Just what I needed","Got it!"][Math.floor(Tt(e)*4)],""]),t.k>3.3&&(t.phase=5,t.k=0,t.to.capt2=null))):(t.to.force=null,t.to.room.group.attach(h),h.userData.in=1,t.to.room.give(h),t.from.force=null,t.done=1);if(m!==null){let g=me((m-r.position.y)*3.4,-5,5);s.basketV=kt(s.basketV||0,g,hn(1,n*7)),r.position.y+=s.basketV*n}}catch(t){t.to.room.jolt(.9),t.to.asleep||t.to.p.kick(-3.2,-.6),t.gift.material=t.to.room.light.mat;let e=t.gift.position;for(let n=0;n<9;n++)this.W.puff(e.x,e.y,e.z+.2,{vx:Oh(n*.7)*1.5,vy:we(n*.7)*1.1+.3,s:.1,g:.45,a:.35,life:.9,c:"#e9d5a4"})}bedside(t){let e=t.room.st.bed;return t.room.group.localToWorld(Kn(e[0]+t.room.s*.8,.05,e[1]+.7))}update(t,e,n){this.t=t;let s=this.W,r=s.hush>.3;for(let c of Object.values(s.rooms))c.want=0,c.info=null,c.hoses.begin();s.streetHoses.begin(),s.knit(t);let a=this.jobs.find(c=>!c.plane);s.basket.rotation.z*=1-hn(1,e*2),a&&!(r&&a.phase!==1&&a.phase!==3)&&this.giftJob(a,t,e);for(let c of this.jobs.filter(l=>l.plane)){if(c.k+=e,c.k<c.wait)continue;c.m||(c.m=s.plane(),this.scene.add(c.m),c.a=this.world(c.from,1.6).setZ(2));let l=this.actors.get(c.name),h=l?l.id:Bh[c.name]||(this.roles[c.name]==="judge"?"tester":kh[c.role]||"interface"),f=s.rooms[h],u=f.group.localToWorld(Kn(l&&!l.guest?l.p.x:0,1.2,.9)),d=(c.k-c.wait)/4.2,m=c.a.x*u.x>0?2.4:1,_=p=>{let v=te(p);return Kn(kt(c.a.x,u.x,v)+we(p*rn)*(c.a.x<0?1.1:-1.1)*m+.7*we(p*rn*2),kt(c.a.y,u.y,v)+we(p*rn)*.7+.22*we(p*14),kt(c.a.z,u.z,v)+we(p*rn)*2.4)};if(d>=1){this.scene.remove(c.m),c.done=1,f.jolt(.6),l&&!l.asleep&&!l.guest&&(l.beats.unshift({act:"read",dur:3,cap:["Ooh, a note",""]}),l.p.kick(-1.6));continue}let g=_(d);c.m.position.copy(g),c.m.lookAt(_(d+.02)),c.m.rotateZ(.5*we(d*9)),c.puff=(c.puff||0)+e,c.puff>.11&&(c.puff=0,s.puff(g.x,g.y,g.z-.1,{vy:0,s:.07,g:.06,a:.5,life:1.5,c:"#e6dcc0"}))}this.jobs=this.jobs.filter(c=>!c.done);for(let c of this.fly){c.k+=e;let l=me(c.k/c.dur),h=c.from.x<0?-1:1,f=1.55*c.S;if(l<1)c.b.position.set(kt(c.from.x,c.to.x,te(l*1.1-.1))+we(l*rn)*.7*h+.15*we(c.k*1.3),kt(c.from.y,c.to.y+f*(1-te((l-.86)/.14)),te(l*1.12)),2.6+we(l*rn)*.9-(2.6-c.to.z)*te((l-.8)/.2)),c.b.rotation.z=.11*we(c.k*1.7),c.b.scale.setScalar(te(c.k*2)*c.S);else{if(!c.hit){c.hit=t,c.m.visible=!0,this.scene.remove(c.b),s.glee=t;for(let m=0;m<12;m++)s.puff(c.to.x,c.to.y,c.to.z+.5,{vx:Oh(m*.55)*1.7,vy:.2+we(m*.55)*1.1,s:.2,g:.7,a:.4,life:1.2,c:"#e6d5a8"})}let u=t-c.hit,d=Math.exp(-u*4)*Oh(u*20)*.5;c.m.scale.set(1+d*.4,1-d,1+d*.4),u>1.6&&(c.m.scale.setScalar(1),c.done=1)}}this.fly=this.fly.filter(c=>!c.done),s.rooms.director.cards.forEach((c,l)=>{c.visible=l<this.pins});let o=s.rooms.tester;if(o.showing&&o.showing!==o.shown){let c=o.shown=o.showing;da(c,l=>{o.screen.material.uniforms.m.value=l.t;let h=hn(2.3,1.3*l.as);o.screen.scale.set(h/2.3,hn(1,h/l.as/1.3),1)})}if(this.scores.length!==this.hung){this.hung=this.scores.length;for(let c of this.hungM||[])o.group.remove(c);this.hungM=this.scores.slice(-12).map((c,l)=>{let h=Td(c.n);h.scale.setScalar(.3);let f=-1.87+l*.34;return h.position.set(f,2.31+.045*xa(f),1.24),h.rotation.z=(Tt(l+3)-.5)*.2,o.group.add(h),h})}for(let c of[...this.actors.values()])c.guest||this.act(c,t,e,n,r);this.guests(t,e,n,r);for(let c of Object.values(s.rooms))c.hoses.end(),c.update(t,e,c.info);s.streetHoses.end()}near(t,e){let n=t.room.st[e];return Math.hypot(t.p.x-n[0],t.p.z-n[1])<.12}walk(t,e,n,s,r,a=1){let o=t.p,c=e-o.x,l=n-o.z,h=Math.hypot(c,l),f=1.9*(.6+.5*o.S.tempo)*a,u=h>.06&&!r&&o.q.up.x<.3;if(u){let d=hn(h,f*s);o.x+=c/h*d,o.z+=l/h*d,o.walk+=s*11*(.7+.4*o.S.tempo),o.walkA+=(1-o.walkA)*hn(1,s*9)}else o.walkA-=o.walkA*hn(1,s*9);return{d:h,yaw:u&&h>.3?kt(Math.atan2(c,l),0,.3):null}}turn(t,e,n){let s=e-t.yaw;for(;s>rn;)s-=2*rn;for(;s<-rn;)s+=2*rn;t.yaw+=s*hn(1,n*7)}reset(t){let e=t.q;for(let n of["lid","up","dy","roll","lean","hy","hp","ex","ey","sq","hr"])e[n].t=0}guests(t,e,n,s){let r=this.W.rooms.tester,a=0;for(let o of this.parties){let c=o.members;if(!c)continue;let l=c.length;if(o.state==="come"){o.spot=a++;let h=this.rows.indexOf(null);o.spot===0&&h>=0&&c[0].there&&(this.rows[h]=o,o.row=h,o.state="in",r.open=1,r.jolt(.5))}if(o.state==="in"){if(o.show&&c.every(h=>h.there)){o.show=0,o.shown=t;for(let h of c){let f=o.scored.find(u=>u[0]===h.name0);f&&(h.card=Rd(f[1],l>1?h.name0:""),h.card.visible=!1,h.p.root.add(h.card),h.raise=t+.5+h.i*.55),h.beats=[],h.cur=null}o.quip&&(c[0].say={text:Xc(o.quip),t0:t+.5,dur:6}),this.cue(9,c[0],9.5,"hall",o.who)}(o.shown&&t-o.shown>10||o.finished&&!o.show&&!o.shown&&t-o.finished>7||n-o.last>30*6e4)&&(o.state="out",this.rows[o.row]=null,o.over=1)}for(let h of[...c])this.guest(o,h,l,t,e,n,s);c.length||(o.gone=1)}this.parties=this.parties.filter(o=>!o.gone)}guest(t,e,n,s,r,a,o){let c=e.p,l=this.W.rooms.tester,h=e.room===this.street,f="rest",u=0,d,m=0;if(e.last=t.last,e.there=!1,t.state==="come")d=this.walk(e,5.8+t.spot*3.6+e.i*.66,.8+e.i%2*.24,r,o,1.5),e.there=d.d<.1,u=d.yaw??-.7+.3*we(s*.5+e.i);else if(t.state==="in"&&h)d=this.walk(e,5.2,.7,r,o,1.5),u=d.yaw??-1.4,m=c.x<5.9?.16:0,d.d<.12&&this.into(e,l);else if(t.state==="in"){l.want=1;let M=R_[t.row],T=n>1?(e.i-(n-1)/2)*.82:0;d=this.walk(e,T,M.z,r,o,1.4),e.there=d.d<.1,m=c.z<-.12?M.y:0,u=d.yaw??-T*.1;let y=e.cur;y&&(y.k+=r,y.k>y.dur&&(e.cur=null)),!e.cur&&e.beats.length&&e.there&&(e.cur=e.beats.shift(),e.cur.k=0),e.there&&(f=e.card&&s>e.raise?"score":t.shown?"cheer":e.cur?e.cur.act:"play"),e.capt=e.cur&&e.cur.k<3&&!t.shown?e.cur.cap:null}else if(!h)l.want=Qi(l.want,.9),e.card&&(e.card.visible=!1),e.capt=null,d=this.walk(e,2.6,.7,r,o,1.5),u=d.yaw??1,m=c.z<-.12?.48:0,d.d<.12&&this.into(e,this.street);else if(d=this.walk(e,14,1.8+e.i%2*.3,r,o,1.6),u=d.yaw??1.5,d.d<.2){this.leave(e),t.members.splice(t.members.indexOf(e),1);return}c.y+=(m-c.y)*hn(1,r*9),this.turn(c,u,r),this.reset(c),o&&(f="hold");let _=(fa[f]||fa.play)(c,s+c.seed*9,e.cur?e.cur.k:s-(t.shown||0)+e.i)||{};c.wide+=((_.wide||0)-c.wide)*hn(1,r*10);let g=!e.there&&!o||t.state==="come";g&&(c.hand(0,-.1,-.78,.1),c.q.roll.t=.06),c.cap.visible=!1,c.update(r,s),this.props(e,_,s,r),_.crash&&e.cur&&!e.cur.broke&&(e.cur.broke=1,l.crash(s,c.x,hn(1.1,c.z+.4)));let p=e.tools.case;p.visible=g||t.row!==1,g?(p.position.copy(c.hands[0].position),p.rotation.set(0,rn/2*.8,.1*we(c.walk))):(p.position.set(.42,.22,-.25),p.rotation.set(0,.5,0));let v=e.tools.pad.visible,E=e.card&&f==="score";if(e.tag.visible=!E&&(n>1||e.there),v?(e.tag.position.copy(e.tools.pad.position),e.tag.position.z+=.13,e.tag.position.y-=.05,e.tag.rotation.copy(e.tools.pad.rotation),e.tag.rotation.x=-.12):(e.tag.position.set(0,c.S.hip+c.S.sh[1]*.55,.5),e.tag.rotation.set(-.1,0,0),e.tag.visible&&=f!=="fumble"&&f!=="read"),e.card&&(e.card.visible=E,E)){let M=te((s-e.raise)*3.5);e.card.position.copy(c.hands[0].position).add(c.hands[1].position).multiplyScalar(.5),e.card.position.z+=.14,e.card.position.y+=.2-.3*(1-M),e.card.rotation.set(-.08,0,.06*we(s*2.1+e.i)),e.card.scale.setScalar(Qi(.01,M)*(1+.05*we(s*5+e.i)))}}act(t,e,n,s,r){let a=t.p,o=t.room,c=a.q;!t.asleep&&s-t.last>Bd&&!(t.open&&t.cur===t.open)&&(t.asleep=!0);let l=!t.asleep||t.cur||t.beats.length||t.force;o.want=Qi(o.want,r?l?.8:0:l?1:0),t.who==="juno"&&(o.want=Qi(o.want,.45));let h=t.cur;if(h&&(h.k+=n,(h.hold?h.shut&&h.k>3||t.beats.length&&h.k>4||h.k>600:h.k>h.dur||t.beats.length&&h.act!=="fumble"&&h.k>Qi(2.2,h.dur*.5))&&(h=t.cur=null)),!h&&t.beats.length&&!t.force&&(h=t.cur=t.beats.shift(),h.k=0,h.act==="look")){let L=h.shot||o.lastPin;t.picM.material.uniforms.m.value=ma(),t.pic.scale.set(1.3,.8,1),L&&da(L,B=>{t.pic.scale.set(...B.as>1.2?[1.5,1.5/B.as]:[1.15*B.as,1.15],1),t.picM.material.uniforms.m.value=B.t})}let f=t.who==="bramble"&&h&&h.act==="run",u=t.force?t.force.act:h?h.act:t.asleep?"nap":t.blocked?"tug":"think";t.blocked&&(u==="work"||u==="run")&&(u="tug");let d=t.force&&t.force.place||A_[u]||"show",m=Math.floor((e+t.idle)/7);if(u==="think"){let L=Tt(m+a.seed*9);t.id==="studio"&&L<.55?d="scope":L<.3?(u="sip",d="front"):L>.75&&(d="front")}t.id==="director"&&u==="work"&&h&&h.kind==="edit"&&(d="pin"),t.capt=t.capt2||(t.force?t.force.cap:h?h.cap:null);let _=o.st[d],g=t.n?.75:0,p=me(_[0]+(o.st.show[0]>0?-g:g),-o.w+.35,o.w-.35),v=_[1]+(t.n?.25:0),E=0;if(f&&!t.force&&!r){let L=h.k*1.15,B=Math.floor(L),D=L-B,k=[0,1,2,3,2,1],G=J=>o.X(.45-k[J%6]*.58);if((t.onStone||xa(a.x-G(0))<.15)&&(t.onStone=1,a.x=kt(G(B),G(B+1),te(D)),a.z=1.02,p=a.x,v=a.z,E=.09+4*D*(1-D)*.55,D<.12&&(c.sq.v-=n*40,!t.st0||t.st0!==B))){t.st0=B;let J=this.world(t,.1);for(let H=0;H<4;H++)this.W.puff(J.x,J.y,J.z,{vx:(H-1.5)*.7,vy:.15,s:.08,g:.4,a:.3,life:.7,c:"#d9c79c"})}}else t.onStone=0;let M=this.walk(t,p,v,n,r,t.force?1.5:1),T=M.d,y=M.yaw??_[2];M.yaw!==null&&!["bring","aloft"].includes(u)&&(u="rest"),this.turn(a,y,n);let x=E||(o.lift&&(d==="work"||d==="run"&&t.id==="studio")&&T<.3?o.lift:t.id==="giant"&&u==="work"&&T<.4?.2:0);E?a.y=E:a.y+=(x-a.y)*hn(1,n*9),this.reset(a);let b=u==="work"?d==="pin"?"pin":E_[t.id]:u==="run"?T_[t.id]:u;r&&!t.asleep&&(b="hold");let I=h?h.k:0,C=(fa[b]||fa.rest)(a,e+a.seed*3,I)||{};if(a.wide+=((C.wide||0)-a.wide)*hn(1,n*10),r&&!t.asleep&&(c.hy.t=me(Math.atan2(-2.9-this.world(t).x,5)-a.yaw,-.9,.9),c.ex.t=-.6,c.ey.t=.3),b==="nap"&&!a.S.upside&&(a.y+=((o.bed.visible?.2:0)-a.y)*hn(1,n*6)),a.cap.visible=b==="nap",this.W.boom&&e-this.W.boom<.1&&(c.dy.v+=3.4*n*10,c.sq.v+=2),a.update(n,e),this.props(t,C,e,n),C.crash&&!h.broke&&(h.broke=1,o.crash(e,a.x+we(a.yaw)*.5+.1,hn(1.12,a.z+.5)),o.jolt(.5)),t.id==="sound"&&(b==="bow"||b==="crank"&&u==="run")&&e-(t.noteT||0)>.55&&(t.noteT=e,this.W.note(this.world(t,1.7),e)),b==="nap"&&e-(t.zT||0)>1.5&&(t.zT=e,this.W.zed(t.room.group.localToWorld(Kn(a.x+.25,a.S.upside?1.6:a.y+1.25,a.z+.3)),e)),t.cat){let L=me((e-t.catT)*1.1),B=o.X,D=t.catOn,k=b==="tug"?Qi(0,we((e+a.seed*3)*.55*rn*2)):0,G=B(t.id==="giant"?.75:t.id==="cinema"?-.42:1.2),J=t.id==="giant"?.55:t.id==="cinema"?0:(o.th||0)+.03;if(t.cat.visible=D||e-t.catT<4,D){t.cat.position.set(G,J+(1-te(L))*1.8,t.id==="cinema"?-.05:.42),t.cat.rotation.set(0,o.s*.35+.12*we(e*.5),0);{let H=J?1.55:2.1;t.cat.scale.set(H*(1-.16*k),H*(1+.5*k+.025*we(e*1.6)),H)}}else{let H=(e-t.catT)/4;t.cat.position.set(kt(G,B(-2.4),te(H)),J*(1-te(H*5))+xa(we(e*7))*.04,.8),t.cat.rotation.y=o.s*rn/2,t.cat.scale.setScalar(1.75)}}(t.n===0||!o.info)&&(o.info={hit:C.hit&&!t.wasHit,playing:b==="bow",scoping:b==="think"&&d==="scope"&&T<.2,busy:u==="work",cranking:b==="crank"&&u==="run"&&T<.3,pulling:b==="pull"&&T<.3}),t.wasHit=C.hit,t.name=b}props(t,e,n,s){let r=t.p,a=r.hands,o=r.q;for(let l in t.tools)l!=="case"&&(t.tools[l].visible=!1);t.needle2&&(t.needle2.visible=!1),t.pic.visible=!1;let c=e.tool;if(c){let[l,h]=c;if(l==="picture"){t.pic.visible=!0,t.pic.position.copy(a[0].position).add(a[1].position).multiplyScalar(.5),t.pic.position.z+=.06;let f=r.S,u=r.y*0+r.body.position.y+f.neck[1]+(f.neckLen||0)+({moss:.5,juno:.3,rabbit:.8,pip:.62,fig:.66}[r.species]||.42)+t.pic.scale.y*.5;t.pic.position.y=Qi(t.pic.position.y+.1,hn(u,2.8-r.y-t.pic.scale.y*.5));for(let d of[0,1])o[d?"ry":"ly"].t=t.pic.position.y-t.pic.scale.y*.42,o[d?"rx":"lx"].t=(d?1:-1)*hn(t.pic.scale.x*.46,f.arm*1.05);t.pic.rotation.set(-.08,0,.06*we(n*1.1))}else{let f=t.tools[l];if(!f)return;f.visible=!0,h===3?(f.position.copy(a[0].position).add(a[1].position).multiplyScalar(.5),f.position.z+=l==="parcel"?.08:.04,f.rotation.set(l==="book"?.7:l==="pad"?-.5:0,l==="book"?rn:0,l==="pad"?-.5*(e.pad||0):0)):(f.position.copy(a[1].position),f.rotation.set(l==="hammer"?1.3-(a[1].position.y-.5)*1.5:l==="driver"?n*0:0,0,l==="driver"?n*9:0),h===2&&(t.needle2.visible=!0,t.needle2.position.copy(a[0].position),t.needle2.rotation.set(0,rn,0)))}}if(e.cup){let l=t.tools.cup,h=e.cup;l.visible=!0,l.position.set(h.x*r.S.arm,r.S.hip+r.S.sh[1]+h.y*r.S.arm,.62*r.S.arm+.3),l.rotation.set(we(h.r*.5)*.8,0,h.r*.7),l.scale.setScalar(2.1)}else t.tools.cup&&t.tools.cup.scale.setScalar(1);if(e.hit&&!t.wasHit){let l=r.root.localToWorld(a[1].position.clone().add(Kn(0,-.05,.3)));for(let h=0;h<4;h++)this.W.puff(l.x+(Tt(h+n)-.5)*.2,l.y,l.z,{vx:Tt(h*3+n)-.5,vy:.5,s:.08,g:.4,a:.4,life:.7,c:"#e6d5a8"})}}};var Jc=class{constructor(){this.scene=new zi,this.cam=new qi(0,1,1,0,-10,10),this.pool=new Map}size(t,e){this.w=t,this.h=e,this.cam.right=t,this.cam.top=e,this.cam.updateProjectionMatrix(),this.k=Math.min(t/1080,e/1080)*(t>e?.86:1)}paper(t,e,n){let s=this.k,r=(n?33:30)*s,a=r*1.75,o=30*s,c=24*s,l=r*.72,h=Math.max(...t.map(v=>zn(v,r)),e?zn(e,l):0)+o*2,f=t.length*a+c*2-(a-r)+(e?l*1.9:0),u=14*s,d=34*s,m=document.createElement("canvas");m.width=Math.ceil(h+u*2),m.height=Math.ceil(f+u*2+d);let _=m.getContext("2d"),g=t[0].length+(e||"").length,p=()=>{_.beginPath();let v=[],E=9;for(let y=0;y<E;y++)v.push([u+h*y/E,u]);for(let y=0;y<4;y++)v.push([u+h,u+f*y/4]);for(let y=0;y<E;y++)v.push([u+h-h*y/E,u+f]);for(let y=0;y<4;y++)v.push([u,u+f-f*y/4]);let M=15*s,T=v.map(([y,x],b)=>{let I=u+h/2,C=u+f/2,L=[0,E,E+4,2*E+4].includes(b);return[y+(Tt(b+g)-.5)*5*s+(L?Math.sign(I-y)*M*.45:0),x+(Tt(b*3+g)-.5)*5*s+(L?Math.sign(C-x)*M*.45:0)]});_.moveTo((T[T.length-1][0]+T[0][0])/2,(T[T.length-1][1]+T[0][1])/2),T.forEach((y,x)=>{let b=T[(x+1)%T.length];_.quadraticCurveTo(y[0],y[1],(y[0]+b[0])/2,(y[1]+b[1])/2)}),_.closePath(),_.moveTo(u+h*.5-17*s,u+f-5*s),_.quadraticCurveTo(u+h*.5-4*s,u+f+d*.5,u+h*.5-3*s,u+f+d*.92),_.quadraticCurveTo(u+h*.5+12*s,u+f+d*.4,u+h*.5+19*s,u+f-5*s)};_.save(),_.shadowColor="rgba(3,10,14,.55)",_.shadowBlur=10*s,_.shadowOffsetY=5*s,_.fillStyle="#efe3c6",p(),_.fill(),_.restore(),_.save(),p(),_.clip();for(let v=0;v<260;v++)_.fillStyle=v%2?"rgba(120,90,50,.05)":"rgba(255,255,255,.09)",_.fillRect(Tt(v)*m.width,Tt(v+500)*m.height,16*s*Tt(v+9),1.4*s);return _.restore(),t.forEach((v,E)=>Cn(_,v,m.width/2,u+c+r+E*a,r,{align:"center",seed:E+g})),e&&Cn(_,e,m.width/2,u+c+r+t.length*a-a*.05-r*.1,l,{align:"center",seed:5+g,color:"#8a4a2c"}),m}show(t,e,n,s,r,a,o){let c=this.pool.get(t),l=e+"|"+n+"|"+s+this.k;if(!c||c.key!==l){c&&this.drop(t);let h=this.paper(vd(Ch(e),(s?33:30)*this.k,520*this.k),Ch(n),s),f=new _i(h);f.minFilter=nn,f.generateMipmaps=!1;let u=new Se(new vn(1,1),new Ce({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{m:{value:f},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float a; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(c.rgb,c.a*a); }"}));c={key:l,m:u,w:h.width,h:h.height,a:0,t:f},this.scene.add(u),this.pool.set(t,c)}c.live=!0,c.want=o,c.px=r,c.py=a}tag(t,e){let n=this.k;if(!this.tg||this.tgKey!==t+n){this.tg&&(this.scene.remove(this.tg),this.tg.material.uniforms.m.value.dispose());let s=document.createElement("canvas"),r=26*n;s.width=Math.ceil(zn(t,r)+44*n),s.height=Math.ceil(56*n);let a=s.getContext("2d");a.fillStyle="#d8c08c",a.beginPath(),a.roundRect(3,3,s.width-6,s.height-6,12*n),a.fill(),Cn(a,t,s.width/2,41*n,r,{align:"center",color:"#4a2c1a",weight:1.35});let o=new _i(s);o.minFilter=nn,o.generateMipmaps=!1,this.tg=new Se(new vn(s.width,s.height),new Ce({transparent:!0,depthTest:!1,uniforms:{m:{value:o},a:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float a; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(c.rgb*.92,c.a*a); }"})),this.scene.add(this.tg),this.tgKey=t+n,this.tw=s.width,this.tgA??=0}this.tgA+=(e-this.tgA)*.15,this.tg.material.uniforms.a.value=this.tgA*.9,this.tg.position.set(this.w-this.tw/2-34*n,74*n,0)}covers(t,e){for(let n of this.pool.values())if(n.a>.1&&Math.abs(n.m.position.x-t)<n.w/2+30*this.k&&Math.abs(n.m.position.y-e)<n.h/2+10*this.k)return!0;return!1}drop(t){let e=this.pool.get(t);this.scene.remove(e.m),e.t.dispose(),e.m.material.dispose(),this.pool.delete(t)}update(t){let e=[];for(let[n,s]of[...this.pool]){if(s.a+=((s.live?s.want:0)-s.a)*Math.min(1,t*9),!s.live&&s.a<.03){this.drop(n);continue}let r=.7+.3*te(s.a)+.05*Math.sin(s.a*3.14),a=me(s.px,s.w/2+6,this.w-s.w/2-6),o=me(s.py+s.h/2,s.h/2+10,this.h-s.h/2-12);for(let c of e)Math.abs(c.x-a)<(c.w+s.w)/2-10&&Math.abs(c.y-o)<(c.h+s.h)/2-14&&(o=o>=c.y?Math.min(c.y+(c.h+s.h)/2,this.h-s.h/2):c.y-(c.h+s.h)/2);e.push({x:a,y:o,w:s.w,h:s.h}),s.m.position.set(a,o,0),s.m.scale.set(s.w*r,s.h*r,1),s.m.material.uniforms.a.value=me(s.a*1.4),s.live=!1}}};var En=new URLSearchParams(location.search),Kc=En.has("harness"),pr=En.has("replay")||!!window.STUDIO_BASE,P_=document.querySelector("canvas"),on=new Ic({canvas:P_,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Kc});on.toneMapping=Xn;on.outputColorSpace=ls;on.autoClear=!1;var Xh=new zi,Ln=new Mn(24,1,1,400),ze=Dd(Xh),qe=new Zc(Xh,ze),li=new qc,ji=new Jc,kd={director:["Juno","directs"],gameplay:["Bramble","how it plays"],city:["Moss","city and light"],giant:["Tuck","the giant"],sound:["Pip","sound"],studio:["Wren","this house"],cinema:["Fig","letters and film"],interface:["To let",""],tester:["AI judges,","please wipe your feet"]};function Gd(i,t,e){let n=ze.rooms[i];n.plate&&n.group.remove(n.plate);let s=Ed(t,e);s.position.set(0,n.f?-.13:.02,1.78),n.group.add(s),n.plate=s}for(let i in kd)Gd(i,...kd[i]);var wa=(i=0)=>new Sn(4,4,{type:kn,samples:i}),$c=wa(4),ya=wa(),Hd=wa(),ba=wa(),Vh=wa(),Yh=new Se(new vn(2,2)),Vd=new zi,L_=new qi(-1,1,1,-1,0,1);Yh.frustumCulled=!1;Vd.add(Yh);var Zh=i=>new Ce({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},d:{value:new dt},t:{value:0},dawn:{value:0},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D a,b,c; uniform vec2 d; uniform float t,dawn,asp; ${ha} void main(){${i}}`}),zh=Zh("vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.)*d; s+=min(texture2D(a,u+o).rgb,vec3(6.)); } s*=.25; float l=max(s.r,max(s.g,s.b)); gl_FragColor=vec4(s*smoothstep(.45,1.5,l),1.);"),Ni=Zh("vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)/14.); s+=texture2D(a,u+d*float(i)).rgb*k; w+=k; } gl_FragColor=vec4(s/w,1.);"),dr=Zh("float e=smoothstep(.36,.5,abs(u.y-.5)); vec3 s=texture2D(a,u).rgb; s=mix(s,texture2D(b,u).rgb*0.+s,0.); s+=texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.6; vec2 q=(u-.5); s*=1.-dot(q,q)*.62; s=s*1.12; s=(s*(2.51*s+.03))/(s*(2.43*s+.59)+.14); s=pow(clamp(s,0.,1.),vec3(1./2.2)); float l=dot(s,vec3(.3,.6,.1)); s=mix(s,s*vec3(.9,1.03,1.05),(1.-smoothstep(0.,.45,l))*(1.-dawn)); s+=(h1(vec3(gl_FragCoord.xy,floor(t*24.)))-.5)*.022; gl_FragColor=vec4(s,1.);"),_a=(i,t)=>{Yh.material=i,on.setRenderTarget(t),on.render(Vd,L_)},un,fn;function Wd(){let i=Kc?1:Math.min(devicePixelRatio,En.has("q")?+En.get("q"):1.5);un=Math.round(innerWidth*i),fn=Math.round(innerHeight*i),on.setPixelRatio(1),on.setSize(un,fn,!1),$c.setSize(un,fn),ya.setSize(un>>2,fn>>2),Hd.setSize(un>>2,fn>>2),ba.setSize(un>>4,fn>>4),Vh.setSize(un>>4,fn>>4),Ln.aspect=un/fn,Ln.updateProjectionMatrix(),ji.size(un,fn);let t=un>fn;ze.clock.position.set(t?-14:-4.6,t?-3:0,t?-7:-13),ze.clock.visible=t,ze.sky.material.uniforms.uMoonP.value.set(t?25:-8.2,t?6:-3.5),ze.wide=t}addEventListener("resize",Wd);Wd();var de={x:0,y:9,h:21,vx:0,vy:0,vh:0,cut:0,shot:{type:"wide",t0:0,dur:6},n:0},qd=()=>Ln.aspect<1?{x:0,y:9,h:Xd(21.4,11.9/Ln.aspect)}:{x:-3.6,y:9.1,h:21.4},Xd=Math.max,Gh;function D_(i,t){let e=de.shot,n=i-e.t0;if(qe.cues=qe.cues.filter(p=>i-p.born<7),ze.hush>0&&e.type!=="sock")de.shot={type:"sock",t0:i,dur:9};else if(n>e.dur||n>(e.type==="wide"||e.type==="roof"?1.3:3.2)&&e.type!=="sock"&&qe.cues.some(p=>p.score>(e.score||0)+2.5&&e.type!=="gift")){let p=qe.cues.sort((v,E)=>E.score-v.score||E.born-v.born)[0];de.n++,p&&(de.n%4||p.score>6)?(de.shot={type:p.zoom,at:p.at,t0:i,dur:p.dur,score:p.score},qe.cues=qe.cues.filter(v=>v!==p&&v.at!==p.at)):de.n%3&&de.n>1&&(Gh=[...qe.actors.values()].filter(v=>!v.guest&&!v.asleep&&v!==e.at)).length?de.shot={type:"close",at:Gh[Math.floor(Tt(de.n*7.3)*Gh.length)],t0:i,dur:4.5,score:0}:de.shot={type:de.n%6===3&&ze.giantN>0?"roof":"wide",t0:i,dur:4,score:0}}let s=de.shot,r=qd(),a=Ln.aspect<1,o={...r},c=3.1,l=s.at&&s.at.job;l&&(l.done||n>45)&&(s.dur=Math.min(s.dur,n+.6));let h=s.at&&(s.at.fixed?s.at.fixed():l?null:s.at.room?s.at.room.group.getWorldPosition(new U):null),f=a?5.5/Ln.aspect:7.2;if(s.type==="close")o={x:kt(h.x,s.at.p.x+h.x,.35),y:h.y+1.7,h:f*(s.score>6?.94:1)};else if(s.type==="door")o={x:a?5.4:5.2,y:2.5,h:f*1.15};else if(s.type==="hall")o={x:2.7,y:1.75,h:f*.9};else if(s.type==="follow")o={x:kt(h.x,-1.6,.35),y:h.y+.9,h:f*1.12},c=5;else if(s.type==="gift"&&l.gift){let p=l.gift.position,v=l.phase===2;o={x:v?0:kt(p.x,0,a?.3:.5),y:p.y+(v?.7:.5),h:f*(v?1.02:.92)},c=v?6:3.6,de.keep=o}else if(s.type==="gift")o=de.keep||o;else if(s.type==="plane")if(l.m){let p=l.m.position;o={x:p.x*.75,y:p.y+.4,h:f*1.3},c=4.5,s.keep=o}else{let p=s.keep||l.from.room.group.getWorldPosition(new U);o={x:p.x,y:p.y+1.7,h:f}}else s.type==="sock"?o={x:r.x,y:r.y-.4,h:r.h*1.02}:s.type==="roof"?o={x:-2.2,y:ci(4)+3.1,h:f*1.1}:o.h*=1-.03*n/6;s.type!=="wide"&&s.type!=="sock"&&(o.y=Xd(o.y,o.h*.5-1.2));for(let[p,v,E]of[["x","vx",o.x],["y","vy",o.y],["h","vh",o.h]])de[v]+=((E-de[p])*c-de[v]*2*Math.sqrt(c))*t,de[p]+=de[v]*t;let u=de.h/2/Math.tan(Ln.fov*Math.PI/360),d=.085*Math.sin(i*.13+1),m=.02+.035*Math.sin(i*.097),_=ze.shake*.22;Ln.position.set(de.x+Math.sin(d)*u+_*Math.sin(i*41),de.y+Math.sin(m)*u+.1*Math.sin(i*.4)+_*Math.sin(i*53+1),Math.cos(d)*u+1),Ln.lookAt(de.x+_*Math.sin(i*37),de.y+_*Math.sin(i*47),0),Ln.updateMatrixWorld();let g=1+.75*te((de.h-11)/8);for(let p in ze.rooms)ze.rooms[p].plate.scale.setScalar(Math.min(g,4.6/(ze.rooms[p].plate.userData.w/104*.36)))}var Pn=new U;function N_(i,t){let e=[];for(let s of qe.actors.values()){let r=s.say&&i-s.say.t0<s.say.dur?s.say:s.say=null;if(!r&&!(s.capt&&s.capt[0]))continue;let a=de.shot.type==="gift"&&de.shot.at.job;if(a&&s!==a.from&&s!==a.to)continue;qe.world(s,0);let o=s.p,c=o.y+o.body.position.y+o.head.position.y+(s.pic.visible||s.card&&s.card.visible?.62:s.name==="aloft"?1.75:.62);Pn.set(o.x,s.name==="aloft"?c:Math.min(c,2.75),o.z),s.room.group.localToWorld(Pn);let l=Pn.y;Pn.project(Ln);let h=(Pn.x*.5+.5)*un,f=(Pn.y*.5+.5)*fn;if(h<-40||h>un+40||f<0||f>fn*1.02)continue;let u=de.shot.at&&de.shot.at.job,d=de.shot.at===s||u&&(u.from===s||u.to===s)?5:0;e.push({a:s,s:r,X:h,Y:f,pr:d+(r?3:0)-Math.hypot(Pn.x,Pn.y)+(s.cur?1/(1+s.cur.k):0)})}e.sort((s,r)=>r.pr-s.pr);let n=ze.hush>.2?0:de.h>16||e.some(s=>s.s)?2:3;e.slice(0,n).forEach(({a:s,s:r,X:a,Y:o})=>r?ji.show(s.who,r.text,r.sub||"",!0,a,o,1):ji.show(s.who,s.capt[0],s.capt[1],!1,a,o,1)),pr&&(Pn.set(0,0,0),ze.speedM.getWorldPosition(Pn).project(Ln),ji.tag(Sa+"x",Math.abs(Pn.x)<.95&&Math.abs(Pn.y)<.97&&!ji.covers((Pn.x*.5+.5)*un,(Pn.y*.5+.5)*fn)?0:1)),ji.update(t)}var Ma=[1,2,3,4,6,9,12,20,30,45,60,90,120,200,400,600,900],Qc=pr&&!(+En.get("speed")>0),dn=0,an=0,va=Qc?4:0,Hh=0,Sa=Qc?Ma[4]:+En.get("speed"),zd=0,U_=+(En.get("sock")||150),Wh=En.has("sock")?U_:75;function F_(i){if(!Qc||(Hh+=i,Hh<.16))return;Hh=0;let t=li.next,e=t===null?0:t-an,n=qe.jobs.length||qe.talking||ze.hush>.1,s=n?3:e>45e3?e/1100:qe.busy>2.4?6:qe.busy>1?12:30,r=Ma.findIndex(a=>a>=s);r<0&&(r=Ma.length-1),va+=Math.sign(r-va)*(Math.abs(r-va)>4&&r<va?2:1),Sa=Ma[me(va,0,Ma.length-1)]}function qh(i){if(dn+=i,F_(i),pr){let e=li.next,n=an+i*1e3*Sa;an=Qc&&e!==null&&e>an&&n>e+1500?e:n,e===null&&(an=Math.min(an,Zd+6e4),zd+=i,zd>25&&!Kc&&location.reload())}else an=Date.now()-1500;ze.speed(pr?Sa+"x":"live"),li.take(an,e=>qe.event(e)),dn>Wh&&(ze.footT=dn,Wh=dn+(En.has("sock")?1e9:150)),ze.update(dn,i,an,Ln.aspect>1),qe.update(dn,i,an);for(let e in ze.rooms){let n=ze.rooms[e];if(n.plate&&(n.plate.material.uniforms.k.value=.25+.5*n.on),e==="interface"&&n.open&&!n.named){let s=[...qe.actors.values()].find(r=>r.room===n);s&&(n.named=1,Gd(e,s.who[0].toUpperCase()+s.who.slice(1),"robot players"))}}D_(dn,i),N_(dn,i),on.setRenderTarget($c),on.clear(),on.render(Xh,Ln),zh.uniforms.a.value=$c.texture,zh.uniforms.d.value.set(1/un,1/fn),_a(zh,ya);let t=(e,n,s,r)=>{Ni.uniforms.a.value=e.texture,Ni.uniforms.d.value.set(1/s,0),_a(Ni,n),Ni.uniforms.a.value=n.texture,Ni.uniforms.d.value.set(0,1/r),_a(Ni,e)};t(ya,Hd,un>>2,fn>>2),Ni.uniforms.a.value=ya.texture,Ni.uniforms.d.value.set(0,0),_a(Ni,ba),t(ba,Vh,un>>4,fn>>4),t(ba,Vh,un>>4,fn>>4),dr.uniforms.a.value=$c.texture,dr.uniforms.b.value=ya.texture,dr.uniforms.c.value=ba.texture,dr.uniforms.t.value=dn,dr.uniforms.dawn.value=ze.dawn,_a(dr,null),on.render(ji.scene,ji.cam)}var O_=await li.load(!pr),Yd=li.ev[0]?.ms||Date.now(),Zd=li.ev[li.ev.length-1]?.ms||Yd;pr?an=En.has("from")?Date.parse(En.get("from")):En.has("last")?Zd-En.get("last")*1e3:Yd:an=Date.now()-1500;for(let i of li.ev)i.role&&(qe.roles[i.kind==="spawn"?i.to:i.who]||=i.role);li.take(an,i=>qe.event(i));qe.settle(an);for(let i=0;i<40;i++)ze.update(dn,.03,an),qe.update(dn,.03,an),dn+=.03;Wh+=dn;de.shot.t0=dn;Object.assign(de,qd());window.__studio={shot:i=>{de.shot={dur:1e9,score:99,...i,t0:dn}},skip:i=>{an=Date.parse(i)},stage:qe,story:li,W:ze,C:de,step:(i=1/60,t=1)=>{for(let e=0;e<t;e++)qh(i);return dn},cost:()=>{on.info.autoReset=!1,on.info.reset(),qh(1/60);let i={calls:on.info.render.calls,tris:on.info.render.triangles};return on.info.autoReset=!0,i},info:()=>({live:O_,t:dn,T:new Date(an).toISOString(),speed:Sa,shot:de.shot.type,events:li.ev.length,calls:on.info.render.calls,tris:on.info.render.triangles,actors:[...qe.actors.values()].map(i=>i.who+":"+i.name)})};document.body.dataset.ready=1;if(!Kc){let i=performance.now(),t=En.has("fps")?1e3/En.get("fps")-2:0,e=n=>{if(requestAnimationFrame(e),n-i<t)return;let s=Math.min(.05,(n-i)/1e3);i=n,qh(s)};requestAnimationFrame(e)}
