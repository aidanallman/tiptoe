/* Tiptoe studio, MIT. Includes three.js, MIT, threejs.org */
var uf=0,th=1,ff=2;var ha=1,df=2,ur=3,es=0,Dn=1,xn=2,Ss=0,fr=1,ua=2,eh=3,nh=4,pf=5;var ws=100,mf=101,gf=102,xf=103,_f=104,yf=200,vf=201,bf=202,Mf=203,ih=204,sh=205,Sf=206,wf=207,Tf=208,Ef=209,Af=210,Rf=211,Cf=212,If=213,Pf=214,bo=0,Mo=1,So=2,js=3,wo=4,To=5,Eo=6,Ao=7,rh=0,Lf=1,Df=2,$n=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300,Bi=301,ns=302,fa=303,da=304,Ro=1e3,xi=1001,Co=1002,We=1003,sl=1004;var ph=1005;var gn=1006,Nf=1007;var Ts=1008;var Gn=1009,mh=1010,gh=1011,dr=1012,rl=1013,hi=1014,Un=1015,Vn=1016,al=1017,ol=1018,Es=1020,xh=35902,_h=35899,yh=1021,vh=1022,ui=1023,yi=1026,Si=1027,bh=1028,ll=1029,is=1030,cl=1031;var hl=1033,pa=33776,ma=33777,ga=33778,xa=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,xl=37496,_l=37488,yl=37489,_a=37490,vl=37491,bl=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,El=37813,Al=37814,Rl=37815,Cl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,Bl=36283,kl=36284,ya=36285,zl=36286;var Br=2300,Io=2301,_o=2302,qc=2303,Xc=2400,Yc=2401,Zc=2402;var Uf=3200;var Mh=0,Ff=1,ki="",kn="srgb",xs="srgb-linear",kr="linear",Re="srgb";var yo=7680;var Of=519,Bf=512,kf=513,zf=514,Sh=515,Hf=516,Gf=517,wh=518,Th=519,Vf=35044,Eh=35048;var Ah="300 es",Xn=2e3,zr=2001;function Dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Qs("canvas");return i.style.display="block",i}var Du={},tr=null;function Rh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=qf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=qf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Du||(Du[t]=!0,te(...i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yf={[bo]:bo,[So]:Eo,[wo]:wo,[js]:To,[Mo]:Mo,[Eo]:So,[Ao]:Ao,[To]:js},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,Po=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Fp(i,t){return(i%t+t)%t}function vc(i,t,e){return(1-e)*i+e*t}function Hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);g=Math.sin(g*v)/T,o=Math.sin(o*v)/T,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+_*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new N,Nu=new Nn,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],v=s[1],T=s[4],M=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*p+o*T+l*b,r[6]=a*g+o*M+l*x,r[1]=c*_+h*v+u*E,r[4]=c*p+h*T+u*b,r[7]=c*g+h*M+u*x,r[2]=f*_+d*v+m*E,r[5]=f*p+d*T+m*b,r[8]=f*g+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new ae,Uu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var xe=kp();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Qs("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Hp=0,wc=new N,En=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=gn,a=Ts,o=ui,l=Gn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=pr(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=dh;En.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(d+1)/2,E=(g+1)/2,b=(h+f)/4,x=(u+_)/4,y=(m+p)/4;return T>M&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Do{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,_,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),qi.crossVectors(n,On),qi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),qi.crossVectors(n,On)),qi.normalize(),Wa.crossVectors(On,qi),s[0]=qi.x,s[4]=Wa.x,s[8]=On.x,s[1]=qi.y,s[5]=Wa.y,s[9]=On.y,s[2]=qi.z,s[6]=Wa.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],T=n[7],M=n[11],E=n[15],b=s[0],x=s[4],y=s[8],C=s[12],A=s[1],D=s[5],B=s[9],P=s[13],z=s[2],H=s[6],$=s[10],G=s[14],tt=s[3],X=s[7],at=s[11],_t=s[15];return r[0]=a*b+o*A+l*z+c*tt,r[4]=a*x+o*D+l*H+c*X,r[8]=a*y+o*B+l*$+c*at,r[12]=a*C+o*P+l*G+c*_t,r[1]=h*b+u*A+f*z+d*tt,r[5]=h*x+u*D+f*H+d*X,r[9]=h*y+u*B+f*$+d*at,r[13]=h*C+u*P+f*G+d*_t,r[2]=m*b+_*A+p*z+g*tt,r[6]=m*x+_*D+p*H+g*X,r[10]=m*y+_*B+p*$+g*at,r[14]=m*C+_*P+p*G+g*_t,r[3]=v*b+T*A+M*z+E*tt,r[7]=v*x+T*D+M*H+E*X,r[11]=v*y+T*B+M*$+E*at,r[15]=v*C+T*P+M*G+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],v=l*d-c*f,T=o*d-c*u,M=o*f-l*u,E=a*d-c*h,b=a*f-l*h,x=a*u-o*h;return e*(_*v-p*T+g*M)-n*(m*v-p*E+g*b)+s*(m*T-_*E+g*x)-r*(m*M-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],v=e*o-n*a,T=e*l-s*a,M=e*c-r*a,E=n*l-s*o,b=n*c-r*o,x=s*c-r*l,y=h*_-u*m,C=h*p-f*m,A=h*g-d*m,D=u*p-f*_,B=u*g-d*_,P=f*g-d*p,z=v*P-T*B+M*D+E*A-b*C+x*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*P-l*B+c*D)*H,t[1]=(s*B-n*P-r*D)*H,t[2]=(_*x-p*b+g*E)*H,t[3]=(f*b-u*x-d*E)*H,t[4]=(l*A-a*P-c*C)*H,t[5]=(e*P-s*A+r*C)*H,t[6]=(p*M-m*x-g*T)*H,t[7]=(h*x-f*M+d*T)*H,t[8]=(a*B-o*A+c*y)*H,t[9]=(n*A-e*B-r*y)*H,t[10]=(m*b-_*M+g*v)*H,t[11]=(u*M-h*b-d*v)*H,t[12]=(o*C-a*D-l*y)*H,t[13]=(e*D-n*C+s*y)*H,t[14]=(_*T-m*E-p*v)*H,t[15]=(h*E-u*T+f*v)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,_=a*h,p=a*u,g=o*u,v=l*c,T=l*h,M=l*u,E=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(d+M)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(m+T)*x,s[9]=(p-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let c=1/a,h=1/o,u=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===zr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Xn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===zr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new N,ri=new Ce,Gp=new N(0,0,0),Vp=new N(1,1,1),qi=new N,Wa=new N,On=new N,Ou=new Ce,Bu=new Nn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,ku=new N,ks=new Nn,Ri=new Ce,qa=new N,Pr=new N,qp=new N,Xp=new Nn,zu=new N(1,0,0),Hu=new N(0,1,0),Gu=new N(0,0,1),Vu={type:"added"},Yp={type:"removed"},zs={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ec=!0,Ac=!0,bi=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Yn,n=new Nn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ae}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qa.copy(t):qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Pr,qa,this.up):Ri.lookAt(qa,Pr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ri),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),zs.child=t,this.dispatchEvent(zs),zs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=t}};bi.DEFAULT_UP=new N(0,1,0);var ve=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},us={h:0,s:0,l:0};function Rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Fp(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rc(a,r,t+1/3),this.g=Rc(a,r,t),this.b=Rc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return xe.workingToColorSpace(Tn.copy(this),t),Math.round(fe(Tn.r*255,0,255))*65536+Math.round(fe(Tn.g*255,0,255))*256+Math.round(fe(Tn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=kn){xe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(us),ai.s===0&&(ai.h=us.h),us.s===0&&(us.h=ai.h);let n=vc(ai.h,us.h,e),s=vc(ai.s,us.s,e),r=vc(ai.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ie;ie.NAMES=Zf;var $i=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new N,Ci=new N,Cc=new N,Ii=new N,Hs=new N,Gs=new N,Wu=new N,Ic=new N,Pc=new N,Lc=new N,Dc=new be,Nc=new be,Uc=new be,Vr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ci.subVectors(n,e),Cc.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(Ci),l=oi.dot(Cc),c=Ci.dot(Ci),h=Ci.dot(Cc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dc.setScalar(0),Nc.setScalar(0),Uc.setScalar(0),Dc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,n),Uc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Nc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ci.subVectors(t,e),oi.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),oi.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Gs.subVectors(r,n),Ic.subVectors(t,n);let l=Hs.dot(Ic),c=Gs.dot(Ic);if(l<=0&&c<=0)return e.copy(n);Pc.subVectors(t,s);let h=Hs.dot(Pc),u=Gs.dot(Pc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);Lc.subVectors(t,r);let d=Hs.dot(Lc),m=Gs.dot(Lc);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Gs,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Wu.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Wu,o);let g=1/(p+_+f);return a=_*g,o=f*g,e.copy(n).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),Ya.subVectors(this.max,Lr),Vs.subVectors(t.a,Lr),Ws.subVectors(t.b,Lr),qs.subVectors(t.c,Lr),!Fc($p,Vs,Ws,qs,Ya)))return!1;Xi.subVectors(Ws,Vs),Yi.subVectors(qs,Ws),fs.subVectors(Vs,qs);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return Fc(e,Vs,Ws,qs,Ya)?(Za.crossVectors(Xi,Yi),e=[Za.x,Za.y,Za.z],Fc(e,Vs,Ws,qs,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new N,new N,new N,new N,new N,new N,new N,new N],li=new N,Xa=new Ji,Vs=new N,Ws=new N,qs=new N,Xi=new N,Yi=new N,fs=new N,Lr=new N,Ya=new N,Za=new N,ds=new N,$p=[1,0,0,0,1,0,0,0,1];function Fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new N,$a=new pt,Jp=0,Ze=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.array)}};var ir=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kp=new Ji,Dr=new N,Oc=new N,rr=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Oc)),this.expandByPoint(Dr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,qn=new Ce,Bc=new bi,Xs=new N,Bn=new Ji,Nr=new Ji,mi=new N,Ja=new N,Ka=new N,an=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,Bn.min),Ka.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ja.addVectors(Bn.min,Nr.min),Ka.addVectors(Bn.max,Nr.max),Bn.expandByPoint(Ja),Bn.expandByPoint(Ka)):(Bn.expandByPoint(Nr.min),Bn.expandByPoint(Nr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mi.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),mi.add(Xs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let h=new N,u=new N,f=new N,d=new pt,m=new pt,_=new pt,p=new N,g=new N;function v(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(B),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(B),o[C].add(p),o[A].add(p),o[D].add(p),l[C].add(g),l[A].add(g),l[D].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,A=T.length;C<A;++C){let D=T[C],B=D.start,P=D.count;for(let z=B,H=Math.min(t.count,B+P);z<H;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new N,E=new N,b=new N,x=new N;function y(C){b.fromBufferAttribute(s,C),x.copy(b);let A=o[C];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let B=E.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,B)}for(let C=0,A=n.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Ze(f,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new N,Qp=new N,tm=new ae,ci=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,_s=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=fr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new N,zc=new N,ja=new N,Qa=new N,Uo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(ja,f),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,y,C,A,D,B,P,z,H,$,G,tt;if(M>=E&&M>=b?(C=l,B=u,H=m,tt=g,l>=0?(x=c,y=h,A=f,D=d,P=_,z=p,$=v,G=T):(x=h,y=c,A=d,D=f,P=p,z=_,$=T,G=v)):E>=b?(C=c,B=f,H=_,tt=v,c>=0?(x=h,y=l,A=d,D=u,P=p,z=m,$=T,G=g):(x=l,y=h,A=u,D=d,P=m,z=p,$=g,G=T)):(C=h,B=d,H=p,tt=T,h>=0?(x=l,y=c,A=u,D=f,P=m,z=_,$=g,G=v):(x=c,y=l,A=f,D=u,P=_,z=m,$=v,G=g)),C===0)return null;let X=x/C,at=y/C,_t=1/C,I=A-X*B,Q=D-at*B,O=P-X*H,J=z-at*H,V=$-X*tt,K=G-at*tt,lt=V*J-K*O,yt=I*K-Q*V,qt=O*Q-J*I;if(s){if(lt<0||yt<0||qt<0)return null}else if((lt<0||yt<0||qt<0)&&(lt>0||yt>0||qt>0))return null;let Ot=lt+yt+qt;if(Ot===0)return null;let At=_t*(lt*B+yt*H+qt*tt);return(Ot>0?At<0:At>0)?null:this.at(At/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fo=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new Ce,ps=new Uo,to=new rr,Xu=new N,eo=new N,no=new N,io=new N,Yu=new N,Zu=new N,$u=new N,so=new pt,ro=new pt,ao=new pt,Hc=new be,oo=new be,Ju=new N,lo=new N,Ie=class extends bi{constructor(t=new an,e=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){oo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Hc.fromBufferAttribute(a[c],e),o?oo.addScaledVector(Hc,u):oo.addScaledVector(Hc.sub(n),u))}n.add(oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(to.containsPoint(ps.origin)===!1&&(ps.intersectSphere(to,Xu)===null||ps.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,E=T;M<E;M+=3){let b=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=co(this,g,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);s=co(this,a,t,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,E=T;M<E;M+=3){let b=M,x=M+1,y=M+2;s=co(this,g,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=p,T=p+1,M=p+2;s=co(this,a,t,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function nm(i,t,e,n,s,r,a,o){let l;if(t.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,eo),i.getVertexAttribute("position",l,no),i.getVertexAttribute("position",c,io);let h=nm(i,t,e,n,eo,no,io,Ju);if(h){let u=new N;Vr.getBarycoord(Ju,eo,no,io,u),s&&(i.getVertexAttribute("uv",o,so),i.getVertexAttribute("uv",l,ro),i.getVertexAttribute("uv",c,ao),h.uv=new pt().addScaledVector(so,u.x).addScaledVector(ro,u.y).addScaledVector(ao,u.z)),r&&(i.getVertexAttribute("uv1",o,so),i.getVertexAttribute("uv1",l,ro),i.getVertexAttribute("uv1",c,ao),h.uv1=new pt().addScaledVector(so,u.x).addScaledVector(ro,u.y).addScaledVector(ao,u.z)),a&&(i.getVertexAttribute("normal",o,Yu),i.getVertexAttribute("normal",l,Zu),i.getVertexAttribute("normal",c,$u),h.normal=new N().addScaledVector(Yu,u.x).addScaledVector(Zu,u.y).addScaledVector($u,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Vr.getNormal(eo,no,io,f.normal),h.face=f,h.barycoord=u}return h}var Oo=class extends En{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ms=new rr,im=new pt(.5,.5),ho=new N,ys=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-m,E-v).normalize(),s[1].setComponents(c+a,d+h,g+m,E+v).normalize(),s[2].setComponents(c+o,d+u,g+_,E+T).normalize(),s[3].setComponents(c-o,d-u,g-_,E-T).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,g-p,E-M).normalize();else if(s[4].setComponents(c-l,d-f,g-p,E-M).normalize(),e===Xn)s[5].setComponents(c+l,d+f,g+p,E+M).normalize();else if(e===zr)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=im.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new Ce,Bo=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends En{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends En{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends En{constructor(t,e,n=hi,s,r,a,o=We,l=We,c,h=yi,u=1){if(h!==yi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Fi{constructor(t,e=hi,n=Bi,s,r,a=We,o=We,l,c=yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class i extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function m(_,p,g,v,T,M,E,b,x,y,C){let A=M/x,D=E/y,B=M/2,P=E/2,z=b/2,H=x+1,$=y+1,G=0,tt=0,X=new N;for(let at=0;at<$;at++){let _t=at*D-P;for(let I=0;I<H;I++){let Q=I*A-B;X[_]=Q*v,X[p]=_t*T,X[g]=z,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(I/x),u.push(1-at/y),G+=1}}for(let at=0;at<y;at++)for(let _t=0;_t<x;_t++){let I=f+_t+H*at,Q=f+_t+H*(at+1),O=f+(_t+1)+H*(at+1),J=f+(_t+1)+H*at;l.push(I,Q,J),l.push(Q,O,J),tt+=6}o.addGroup(d,tt,C),d+=tt,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Oi=class i extends an{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=n/2,g=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function v(){let M=new N,E=new N,b=0,x=(e-t)/n;for(let y=0;y<=r;y++){let C=[],A=y/r,D=A*(e-t)+t;for(let B=0;B<=s;B++){let P=B/s,z=P*l+o,H=Math.sin(z),$=Math.cos(z);E.x=D*H,E.y=-A*n+p,E.z=D*$,u.push(E.x,E.y,E.z),M.set(H,x,$).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-A),C.push(m++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let A=_[C][y],D=_[C+1][y],B=_[C+1][y+1],P=_[C][y+1];(t>0||C!==0)&&(h.push(A,D,P),b+=3),(e>0||C!==r-1)&&(h.push(D,B,P),b+=3)}c.addGroup(g,b,0),g+=b}function T(M){let E=m,b=new pt,x=new N,y=0,C=M===!0?t:e,A=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let D=m;for(let B=0;B<=s;B++){let z=B/s*l+o,H=Math.cos(z),$=Math.sin(z);x.x=C*$,x.y=p*A,x.z=C*H,u.push(x.x,x.y,x.z),f.push(0,A,0),b.x=H*.5+.5,b.y=$*.5*A+.5,d.push(b.x,b.y),m++}for(let B=0;B<s;B++){let P=E+B,z=D+B;M===!0?h.push(z,z+1,P):h.push(z+1,z,P),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class i extends Oi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ce;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ju=new N,Qu=new N,Gc=new Ih,Vc=new Ih,Wc=new Ih,Mi=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qu.subVectors(s[0],s[1]).add(s[0]),c=Qu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Gc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,p),Vc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,p),Wc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function sm(i,t){let e=1-i;return e*e*t}function rm(i,t){return 2*(1-i)*i*t}function am(i,t){return i*i*t}function Fr(i,t,e,n){return sm(i,t)+rm(i,e)+am(i,n)}function om(i,t){let e=1-i;return e*e*e*t}function lm(i,t){let e=1-i;return 3*e*e*i*t}function cm(i,t){return 3*(1-i)*i*i*t}function hm(i,t){return i*i*i*t}function Or(i,t,e,n,s){return om(i,t)+lm(i,e)+cm(i,n)+hm(i,s)}var Zr=class extends zn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends zn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y),Or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends zn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y),Fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(tf(o,l.x,c.x,h.x,u.x),tf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Mi,CubicBezierCurve:Zr,CubicBezierCurve3:zo,EllipseCurve:ar,LineCurve:$r,LineCurve3:Ho,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Kr,SplineCurve:jr}),Vo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zr(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ar(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},or=class extends Qr{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function um(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=$f(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ta(r,a,e,o,l,c,0),a}function $f(i,t,e,n,s){let r;if(s===Am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ef(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ef(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(na(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&bm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dm(i,n,s,r):fm(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=pm(vs(i),t),ta(i,t,e,n,s,r,2)):a===2&&mm(i,t,e,n,s,r):ta(vs(i),t,e,n,s,r,1);break}}}function fm(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ur(s,o,r,l,a,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),_=Math.max(o,l,c),p=Math.max(h,u,f),g=$c(d,m,t,e,n),v=$c(_,p,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=g&&M&&M.z<=v;){if(T.x>=d&&T.x<=_&&T.y>=m&&T.y<=p&&T!==s&&T!==a&&Ur(o,h,l,u,c,f,T.x,T.y)&&Ve(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ur(o,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=_&&T.y>=m&&T.y<=p&&T!==s&&T!==a&&Ur(o,h,l,u,c,f,T.x,T.y)&&Ve(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ur(o,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!lr(n,s)&&Kf(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function mm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wm(a,o)){let l=jf(a,o);a=vs(a,a.next),l=vs(l,l.next),ta(a,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=$f(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sm(c))}s.sort(xm);for(let r=0;r<s.length;r++)e=_m(s[r],e);return e}function xm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _m(i,t){let e=ym(i,t);if(!e)return t;let n=jf(e,i);return vs(n,n.next),vs(e,e.next)}function ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&vm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function vm(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function bm(i,t,e,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Jf(i,t,e,n,s,r,a,o)}function wm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tm(i,t)&&(ea(i,t)&&ea(t,i)&&Em(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||lr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function Kf(i,t,e,n){let s=fo(Ve(i,t,e)),r=fo(Ve(i,t,n)),a=fo(Ve(e,n,i)),o=fo(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||a===0&&uo(e,i,n)||o===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function Tm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Em(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jf(i,t){let e=Jc(i.i,i.x,i.y),n=Jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ef(i,t,e,n){let s=Jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kc=class{static triangulate(t,e,n=2){return um(t,e,n)}},gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nf(t),sf(n,t);let a=t.length;e.forEach(nf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,sf(n,e[l]);let o=Kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ia=class i extends an{constructor(t=new or([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Rm,T,M=!1,E,b,x,y;if(g){T=g.getSpacedPoints(h),M=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,nt),b=new N,x=new N,y=new N}f||(p=0,d=0,m=0,_=0);let C=o.extractPoints(c),A=C.shape,D=C.holes;!gs.isClockWise(A)&&(A=A.reverse());for(let nt=0,mt=D.length;nt<mt;nt++){let ct=D[nt];gs.isClockWise(ct)&&(D[nt]=ct.reverse())}function P(nt){let ct=10000000000000001e-36,Ct=nt[0];for(let xt=1;xt<=nt.length;xt++){let Zt=xt%nt.length,Z=nt[Zt],Nt=Z.x-Ct.x,Xt=Z.y-Ct.y,me=Nt*Nt+Xt*Xt,U=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(Ct.x),Math.abs(Ct.y)),we=ct*U*U;if(me<=we){nt.splice(Zt,1),xt--;continue}Ct=Z}}P(A),D.forEach(P);let z=D.length,H=A;for(let nt=0;nt<z;nt++){let mt=D[nt];A=A.concat(mt)}function $(nt,mt,ct){return mt||jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,ct)}let G=A.length;function tt(nt,mt,ct){let Ct,xt,Zt,Z=nt.x-mt.x,Nt=nt.y-mt.y,Xt=ct.x-nt.x,me=ct.y-nt.y,U=Z*Z+Nt*Nt,we=Z*me-Nt*Xt;if(Math.abs(we)>Number.EPSILON){let re=Math.sqrt(U),Te=Math.sqrt(Xt*Xt+me*me),vt=mt.x-Nt/re,Xe=mt.y+Z/re,Kt=ct.x-me/Te,se=ct.y+Xt/Te,R=((Kt-vt)*me-(se-Xe)*Xt)/(Z*me-Nt*Xt);Ct=vt+Z*R-nt.x,xt=Xe+Nt*R-nt.y;let S=Ct*Ct+xt*xt;if(S<=2)return new pt(Ct,xt);Zt=Math.sqrt(S/2)}else{let re=!1;Z>Number.EPSILON?Xt>Number.EPSILON&&(re=!0):Z<-Number.EPSILON?Xt<-Number.EPSILON&&(re=!0):Math.sign(Nt)===Math.sign(me)&&(re=!0),re?(Ct=-Nt,xt=Z,Zt=Math.sqrt(U)):(Ct=Z,xt=Nt,Zt=Math.sqrt(U/2))}return new pt(Ct/Zt,xt/Zt)}let X=[];for(let nt=0,mt=H.length,ct=mt-1,Ct=nt+1;nt<mt;nt++,ct++,Ct++)ct===mt&&(ct=0),Ct===mt&&(Ct=0),X[nt]=tt(H[nt],H[ct],H[Ct]);let at=[],_t,I=X.concat();for(let nt=0,mt=z;nt<mt;nt++){let ct=D[nt];_t=[];for(let Ct=0,xt=ct.length,Zt=xt-1,Z=Ct+1;Ct<xt;Ct++,Zt++,Z++)Zt===xt&&(Zt=0),Z===xt&&(Z=0),_t[Ct]=tt(ct[Ct],ct[Zt],ct[Z]);at.push(_t),I=I.concat(_t)}let Q;if(p===0)Q=gs.triangulateShape(H,D);else{let nt=[],mt=[];for(let ct=0;ct<p;ct++){let Ct=ct/p,xt=d*Math.cos(Ct*Math.PI/2),Zt=m*Math.sin(Ct*Math.PI/2)+_;for(let Z=0,Nt=H.length;Z<Nt;Z++){let Xt=$(H[Z],X[Z],Zt);yt(Xt.x,Xt.y,-xt),Ct===0&&nt.push(Xt)}for(let Z=0,Nt=z;Z<Nt;Z++){let Xt=D[Z];_t=at[Z];let me=[];for(let U=0,we=Xt.length;U<we;U++){let re=$(Xt[U],_t[U],Zt);yt(re.x,re.y,-xt),Ct===0&&me.push(re)}Ct===0&&mt.push(me)}}Q=gs.triangulateShape(nt,mt)}let O=Q.length,J=m+_;for(let nt=0;nt<G;nt++){let mt=f?$(A[nt],I[nt],J):A[nt];M?(x.copy(E.normals[0]).multiplyScalar(mt.x),b.copy(E.binormals[0]).multiplyScalar(mt.y),y.copy(T[0]).add(x).add(b),yt(y.x,y.y,y.z)):yt(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<G;mt++){let ct=f?$(A[mt],I[mt],J):A[mt];M?(x.copy(E.normals[nt]).multiplyScalar(ct.x),b.copy(E.binormals[nt]).multiplyScalar(ct.y),y.copy(T[nt]).add(x).add(b),yt(y.x,y.y,y.z)):yt(ct.x,ct.y,u/h*nt)}for(let nt=p-1;nt>=0;nt--){let mt=nt/p,ct=d*Math.cos(mt*Math.PI/2),Ct=m*Math.sin(mt*Math.PI/2)+_;for(let xt=0,Zt=H.length;xt<Zt;xt++){let Z=$(H[xt],X[xt],Ct);yt(Z.x,Z.y,u+ct)}for(let xt=0,Zt=D.length;xt<Zt;xt++){let Z=D[xt];_t=at[xt];for(let Nt=0,Xt=Z.length;Nt<Xt;Nt++){let me=$(Z[Nt],_t[Nt],Ct);M?yt(me.x,me.y+T[h-1].y,T[h-1].x+ct):yt(me.x,me.y,u+ct)}}}V(),K();function V(){let nt=s.length/3;if(f){let mt=0,ct=G*mt;for(let Ct=0;Ct<O;Ct++){let xt=Q[Ct];qt(xt[2]+ct,xt[1]+ct,xt[0]+ct)}mt=h+p*2,ct=G*mt;for(let Ct=0;Ct<O;Ct++){let xt=Q[Ct];qt(xt[0]+ct,xt[1]+ct,xt[2]+ct)}}else{for(let mt=0;mt<O;mt++){let ct=Q[mt];qt(ct[2],ct[1],ct[0])}for(let mt=0;mt<O;mt++){let ct=Q[mt];qt(ct[0]+G*h,ct[1]+G*h,ct[2]+G*h)}}n.addGroup(nt,s.length/3-nt,0)}function K(){let nt=s.length/3,mt=0;lt(H,mt),mt+=H.length;for(let ct=0,Ct=D.length;ct<Ct;ct++){let xt=D[ct];lt(xt,mt),mt+=xt.length}n.addGroup(nt,s.length/3-nt,1)}function lt(nt,mt){let ct=nt.length;for(;--ct>=0;){let Ct=ct,xt=ct-1;xt<0&&(xt=nt.length-1);for(let Zt=0,Z=h+p*2;Zt<Z;Zt++){let Nt=G*Zt,Xt=G*(Zt+1),me=mt+Ct+Nt,U=mt+xt+Nt,we=mt+xt+Xt,re=mt+Ct+Xt;Ot(me,U,we,re)}}}function yt(nt,mt,ct){l.push(nt),l.push(mt),l.push(ct)}function qt(nt,mt,ct){At(nt),At(mt),At(ct);let Ct=s.length/3,xt=v.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);Ut(xt[0]),Ut(xt[1]),Ut(xt[2])}function Ot(nt,mt,ct,Ct){At(nt),At(mt),At(Ct),At(mt),At(ct),At(Ct);let xt=s.length/3,Zt=v.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Ut(Zt[0]),Ut(Zt[1]),Ut(Zt[3]),Ut(Zt[1]),Ut(Zt[2]),Ut(Zt[3])}function At(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Ut(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Go[s.type]().fromJSON(s)),new i(n,t.options)}},Rm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-u),new pt(f,1-m),new pt(_,1-g)]:[new pt(o,1-l),new pt(h,1-u),new pt(d,1-m),new pt(p,1-g)]}};function Cm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sa=class i extends an{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,f=new pt,d=new N,m=new N,_=new N,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=e;v++){let T=n+v*h*s,M=Math.sin(T),E=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*E,a.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),o.push(f.x,f.y);let x=l[3*b+0]*M,y=l[3*b+1],C=l[3*b+0]*E;c.push(x,y,C)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let M=T+v*t.length,E=M,b=M+t.length,x=M+t.length+1,y=M+1;r.push(E,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var An=class i extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*f-a;for(let T=0;T<c;T++){let M=T*u-r;m.push(M,-v,0),_.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let T=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),b=v+1+c*g;d.push(T,M,b),d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var bs=class i extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],T=g/n,M=a+T*o,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let C=y/e,A=s+C*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(C+x,1-T),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let T=h[g][v+1],M=h[g][v],E=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(T,M,b),(g!==n-1||l<Math.PI)&&d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ra=class i extends an{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new N,d=new N,m=new N;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var aa=class i extends an{constructor(t=new Kr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new pt,h=new N,u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function _(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),v(),g()}function p(T){h=t.getPointAt(T/e,h);let M=a.normals[T],E=a.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,y=Math.sin(x),C=-Math.cos(x);l.x=C*M.x+y*E.x,l.y=C*M.y+y*E.y,l.z=C*M.z+y*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=e;T++)for(let M=1;M<=s;M++){let E=(s+1)*(T-1)+(M-1),b=(s+1)*T+(M-1),x=(s+1)*T+M,y=(s+1)*(T-1)+M;m.push(E,b,y),m.push(b,x,y)}}function v(){for(let T=0;T<=e;T++)for(let M=0;M<=s;M++)c.x=T/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rf(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Im(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Qf={clone:As,merge:Rn},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qo=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-n;break;case Zc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,l=2*n-e;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,T=(-1-d)*p+(1.5+d)*_+.5*m,M=d*p-d*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+T*a[l+E]+M*a[u+E];return r}},Zo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},$o=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=d*f+m*2,v=u[g],T=u[g+1],M=t*f+m*2,E=h[M],b=h[M+1],x=Nm(n,e,v,E,s);r[m]=td(x,_,T,b,p)}return r}};function td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=td(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),po(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;po(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;po(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Io;var ji=class extends Hn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Br;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="color";var jo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="number";var Qo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Hn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Br;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var vo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(lf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!lf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function lf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new el,cr=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,nl=class extends cr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=vo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Zs.get(a);u===void 0&&(u=[],Zs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Qs("img");function l(){h(),e&&e(this);let u=Zs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Zs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),vo.remove(`image:${t}`);let f=Zs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var la=class extends cr{constructor(t){super(t)}load(t,e,n,s){let r=new En,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var mo=new N,go=new Nn,gi=new N,ca=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mo,go,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mo,go,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new N,cf=new pt,hf=new pt,Pn=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ts=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ms=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,Js=1,hr=class extends bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn($s,Js,t,e);s.layers=this.layers,this.add(s);let r=new Pn($s,Js,t,e);r.layers=this.layers,this.add(r);let a=new Pn($s,Js,t,e);a.layers=this.layers,this.add(a);let o=new Pn($s,Js,t,e);o.layers=this.layers,this.add(o);let l=new Pn($s,Js,t,e);l.layers=this.layers,this.add(l);let c=new Pn($s,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},il=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Um=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Fm="[^"+Lh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Hm=new RegExp("^"+Om+Bm+km+zm+"$"),Gm=["material","materials","bones","map"],xo=["__proto__","constructor","prototype"],jc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(xo.includes(n)||xo.includes(e.objectIndex)||xo.includes(s)||xo.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=jc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);var Qc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Nh(i,t,e,n){let s=Vm(n);switch(e){case yh:return i*t;case bh:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:case _l:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case _a:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(i){switch(i){case Gn:case mh:return{byteLength:1,components:1};case dr:case gh:case Vn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case hi:case rl:case Un:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let _=f[d],p=f[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ANISOTROPY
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,$0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,w1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:f0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:y0,color_vertex:v0,common:b0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:E0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:V0,envmap_vertex:D0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:H0,lights_pars_begin:G0,lights_toon_fragment:W0,lights_toon_pars_fragment:q0,lights_phong_fragment:X0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:$0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:j0,lightprobes_pars_fragment:Q0,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:fg,morphtarget_pars_vertex:dg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:yg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:wg,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Ig,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Fg,skinbase_vertex:Og,skinning_pars_vertex:Bg,skinning_vertex:kg,skinnormal_vertex:zg,specularmap_fragment:Hg,specularmap_pars_fragment:Gg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Wg,transmission_fragment:qg,transmission_pars_fragment:Xg,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:$g,worldpos_vertex:Jg,background_vert:Kg,background_frag:jg,backgroundCube_vert:Qg,backgroundCube_frag:t1,cube_vert:e1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distance_vert:r1,distance_frag:a1,equirect_vert:o1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:u1,meshbasic_frag:f1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:v1,meshphysical_vert:b1,meshphysical_frag:M1,meshtoon_vert:S1,meshtoon_frag:w1,points_vert:T1,points_frag:E1,shadow_vert:A1,shadow_frag:R1,sprite_vert:C1,sprite_frag:I1},Ma=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ss});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=gn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ie(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,t,e){return new Ma(i,{minFilter:Ts,generateMipmaps:t,type:Vn,colorSpace:xs,depthBuffer:e})}function gr(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Dn,blending:Ss,depthTest:!1,depthWrite:!1})}function nd(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P1=256,sd=256,L1=512,Oh=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hl(6/r),16),P1),o=Math.min(2*a,sd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=D1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hl(s),sd),L1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function D1(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ti={basic:{uniforms:Rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Rn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Rn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Rn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Rn([Lt.points,Lt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Rn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Rn([Lt.common,Lt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Rn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Rn([Lt.sprite,Lt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Rn([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Rn([Lt.lights,Lt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ti.physical={uniforms:Rn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Gl={r:0,b:0,g:0},N1=new Ce,wd=new ae;wd.set(-1,0,0,0,1,0,0,0,1);function U1(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Bi||x===ns||x===fa||x===da)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(E):b=t.get(b)}return b}function p(E){let b=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Oh(i)),x.renderTarget=m.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(E){let b=!1,x=_(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ie(new Zn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:As(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wd),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Re,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new An(2,2),new Fe({name:"BackgroundMaterial",uniforms:As(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,b){E.getRGB(Gl,Ph(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:v,dispose:M}}function F1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,B,P,z,H){let $=!1,G=u(D,z,P,B);r!==G&&(r=G,c(r.object)),$=d(D,z,P,H),$&&m(D,z,P,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(D,B,P,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,B,P,z){let H=z.wireframe===!0,$=n[B.id];$===void 0&&($={},n[B.id]=$);let G=D.isInstancedMesh===!0?D.id:0,tt=$[G];tt===void 0&&(tt={},$[G]=tt);let X=tt[P.id];X===void 0&&(X={},tt[P.id]=X);let at=X[H];return at===void 0&&(at=f(l()),X[H]=at),at}function f(D){let B=[],P=[],z=[];for(let H=0;H<e;H++)B[H]=0,P[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:z,object:D,attributes:{},index:null}}function d(D,B,P,z){let H=r.attributes,$=B.attributes,G=0,tt=P.getAttributes();for(let X in tt)if(tt[X].location>=0){let _t=H[X],I=$[X];if(I===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),_t===void 0||_t.attribute!==I||I&&_t.data!==I.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function m(D,B,P,z){let H={},$=B.attributes,G=0,tt=P.getAttributes();for(let X in tt)if(tt[X].location>=0){let _t=$[X];_t===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor));let I={};I.attribute=_t,_t&&_t.data&&(I.data=_t.data),H[X]=I,G++}r.attributes=H,r.attributesNum=G,r.index=z}function _(){let D=r.newAttributes;for(let B=0,P=D.length;B<P;B++)D[B]=0}function p(D){g(D,0)}function g(D,B){let P=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;P[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),H[D]!==B&&(i.vertexAttribDivisor(D,B),H[D]=B)}function v(){let D=r.newAttributes,B=r.enabledAttributes;for(let P=0,z=B.length;P<z;P++)B[P]!==D[P]&&(i.disableVertexAttribArray(P),B[P]=0)}function T(D,B,P,z,H,$,G){G===!0?i.vertexAttribIPointer(D,B,P,H,$):i.vertexAttribPointer(D,B,P,z,H,$)}function M(D,B,P,z){_();let H=z.attributes,$=P.getAttributes(),G=B.defaultAttributeValues;for(let tt in $){let X=$[tt];if(X.location>=0){let at=H[tt];if(at===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(at=D.instanceColor)),at!==void 0){let _t=at.normalized,I=at.itemSize,Q=t.get(at);if(Q===void 0)continue;let O=Q.buffer,J=Q.type,V=Q.bytesPerElement,K=J===i.INT||J===i.UNSIGNED_INT||at.gpuType===rl;if(at.isInterleavedBufferAttribute){let lt=at.data,yt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,qt=at.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ot=0;Ot<X.locationSize;Ot++)g(X.location+Ot,lt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ot=0;Ot<X.locationSize;Ot++)p(X.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ot=0;Ot<X.locationSize;Ot++)T(X.location+Ot,I/X.locationSize,J,_t,yt*V,(qt+I/X.locationSize*Ot)*V,K)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt,at.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<X.locationSize;lt++)p(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let lt=0;lt<X.locationSize;lt++)T(X.location+lt,I/X.locationSize,J,_t,I*V,I/X.locationSize*lt*V,K)}}else if(G!==void 0){let _t=G[tt];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(X.location,_t);break;case 3:i.vertexAttrib3fv(X.location,_t);break;case 4:i.vertexAttrib4fv(X.location,_t);break;default:i.vertexAttrib1fv(X.location,_t)}}}}v()}function E(){C();for(let D in n){let B=n[D];for(let P in B){let z=B[P];for(let H in z){let $=z[H];for(let G in $)h($[G].object),delete $[G];delete z[H]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let P in B){let z=B[P];for(let H in z){let $=z[H];for(let G in $)h($[G].object),delete $[G];delete z[H]}}delete n[D.id]}function x(D){for(let B in n){let P=n[B];for(let z in P){let H=P[z];if(H[D.id]===void 0)continue;let $=H[D.id];for(let G in $)h($[G].object),delete $[G];delete H[D.id]}}}function y(D){for(let B in n){let P=n[B],z=D.isInstancedMesh===!0?D.id:0,H=P[z];if(H!==void 0){for(let $ in H){let G=H[$];for(let tt in G)h(G[tt].object),delete G[tt];delete H[$]}delete P[z],Object.keys(P).length===0&&delete n[B]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function O1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Un&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:b}}function k1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,T=v*4,M=g.clippingState||null;l.value=M,M=h(m,f,T,d);for(let E=0;E!==T;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,M=d;T!==_;++T,M+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var rd=256,z1=3,H1=20,Td=256,Ed=16,G1=3,V1=new N,W1=new ie,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=V1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(W1));let p=new hr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,Hl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ns?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-z1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=X1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-G1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function q1(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function X1(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function Y1(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function Z1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fa||d===da)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Ma(m.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===fa||d===da,_=d===Bi||d===ns;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Xl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Xl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===fa?f.mapping=Bi:d===da&&(f.mapping=ns),f}function l(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function $1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,T=p.count>=65535?sr:ir,M=new T(Math.ceil(v/3)*6,1),E=M.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,C=0;y<v;y+=3){let A=x[y+0],D=x[y+1],B=x[y+2];E[C++]=A,E[C++]=D,E[C++]=D,E[C++]=B,E[C++]=B,E[C++]=A}}else{g=p.version;for(let x=0,y=0;x<v;x+=3){let C=x+0,A=x+1,D=x+2;E[y++]=C,E[y++]=A,E[y++]=A,E[y++]=D,E[y++]=D,E[y++]=C}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function K1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q1(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*u),x=new Hr(b,M,E,u);x.type=Un,x.needsUpdate=!0;let y=T*4;for(let A=0;A<u;A++){let D=p[A],B=g[A],P=v[A],z=M*E*4*A;for(let H=0;H<D.count;H++){let $=H*y;d===!0&&(s.fromBufferAttribute(D,H),b[z+$+0]=s.x,b[z+$+1]=s.y,b[z+$+2]=s.z,b[z+$+3]=0),m===!0&&(s.fromBufferAttribute(B,H),b[z+$+4]=s.x,b[z+$+5]=s.y,b[z+$+6]=s.z,b[z+$+7]=0),_===!0&&(s.fromBufferAttribute(P,H),b[z+$+8]=s.x,b[z+$+9]=s.y,b[z+$+10]=s.z,b[z+$+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new pt(M,E)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ex={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function nx(i,t,e,n,s,r){let a=new Ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(h,u),d=new ts(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,T=[],M=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let y=0;y<T.length;y++){let C=T[y];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){T=b,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,y=a.height;T.length>0&&o===null&&(o=new Ln(x,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(x,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Fi(x,y),r===!0&&(c.format=Si,c.type=Es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let D=T[A];D.setSize&&D.setSize(x,y),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===$n&&T.length===0)return!1;if(v=x,x!==null){let y=x.width,C=x.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let C=a,A=o;for(let D=0;D<T.length;D++){let B=T[D];B.enabled!==!1&&(B.render(b,A,C,y),B.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,u.defines={},xe.getTransfer(m)===Re&&(u.defines.SRGB_TRANSFER="");let D=ex[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ad=new En,Rd=new Fi(1,1),Cd=new qr(1),Id=new Hr,Pd=new No,Ld=new Wr,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),ln(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),ln(e,n)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),ln(e,n)}}function hx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(Rd):r=Ad,e.setTexture2D(t||r,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(Cd):r=Ld,e.setTextureCube(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function Mx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return bx}}function Sx(i,t){i.uniform1fv(this.addr,t)}function wx(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Tx(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ex(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ax(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rx(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cx(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ix(i,t){i.uniform1iv(this.addr,t)}function Px(i,t){i.uniform2iv(this.addr,t)}function Lx(i,t){i.uniform3iv(this.addr,t)}function Dx(i,t){i.uniform4iv(this.addr,t)}function Nx(i,t){i.uniform1uiv(this.addr,t)}function Ux(i,t){i.uniform2uiv(this.addr,t)}function Fx(i,t){i.uniform3uiv(this.addr,t)}function Ox(i,t){i.uniform4uiv(this.addr,t)}function Bx(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$l(Rd):a=Ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function kx(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pd,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$l(Cd):a=Ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function Gx(i){switch(i){case 5126:return Sx;case 35664:return wx;case 35665:return Tx;case 35666:return Ex;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Hx}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function ud(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ud(e,c===void 0?new Bh(o,i,t):new kh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new zh(o),ud(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wx=37297,qx=0;function Xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dd=new ae;function Yx(i){xe._getMatrix(dd,xe.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xx(i.getShaderSource(t),o)}else return r}function Zx(i,t){let e=Yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $x={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function Jx(i,t){let e=$x[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new N;function Kx(){xe.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ba(i){return i!==""}function md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(e_,n_)}function n_(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(i_,s_)}function s_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r_={[ha]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function a_(i){return r_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o_={[ns]:"ENVMAP_MODE_REFRACTION"};function l_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c_={[rh]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function h_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c_[i.combine]||"ENVMAP_BLENDING_NONE"}function u_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l_(e),u=h_(e),f=jx(e),d=Qx(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(_=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?ue.tonemapping_pars_fragment:"",e.toneMapping!==$n?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=Hh(a),a=md(a,e),a=gd(a,e),o=Hh(o),o=md(o,e),o=gd(o,e),a=xd(a),o=xd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,T=g+p+o,M=fd(s,s.VERTEX_SHADER,v),E=fd(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",z=D.trim(),H=B.trim(),$=P.trim(),G=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let X=pd(s,M,"vertex"),at=pd(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+X+`
`+at)}else z!==""?te("WebGLProgram: Program Info Log:",z):(H===""||$==="")&&(tt=!1);tt&&(A.diagnostics={runnable:G,programLog:z,vertexShader:{log:H,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new mr(s,m),y=t_(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Wx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var f_=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}};function d_(i){return i===is||i===_a||i===ya}function p_(i,t,e,n,s,r){let a=new Gr,o=new Gh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,C,A,D,B){let P=A.fog,z=D.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||H,$),tt=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let at=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=at!==void 0?at.length:0,I=0;z.morphAttributes.position!==void 0&&(I=1),z.morphAttributes.normal!==void 0&&(I=2),z.morphAttributes.color!==void 0&&(I=3);let Q,O,J,V;if(tt){let Pt=Ti[tt];Q=Pt.vertexShader,O=Pt.fragmentShader}else{Q=x.vertexShader,O=x.fragmentShader;let Pt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,Pt,he),J=Pt.id,V=he.id}let K=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),yt=D.isInstancedMesh===!0,qt=D.isBatchedMesh===!0,Ot=!!x.map,At=!!x.matcap,Ut=!!G,nt=Ut&&G.isPMREMTexture===!0,mt=!!x.aoMap,ct=!!x.lightMap,Ct=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,Zt=!!x.displacementMap,Z=!!x.emissiveMap,Nt=!!x.metalnessMap,Xt=!!x.roughnessMap,me=x.anisotropy>0,U=x.clearcoat>0,we=x.diffuseRoughness>0,re=x.dispersion>0,Te=x.retroreflectivity>0,vt=x.iridescence>0,Xe=x.sheen>0,Kt=x.transmission>0,se=me&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,W=U&&!!x.clearcoatRoughnessMap,ht=we&&!!x.diffuseRoughnessMap,ot=vt&&!!x.iridescenceMap,bt=vt&&!!x.iridescenceThicknessMap,St=Xe&&!!x.sheenColorMap,it=Xe&&!!x.sheenRoughnessMap,st=!!x.specularMap,Mt=!!x.specularColorMap,kt=!!x.specularIntensityMap,L=Kt&&!!x.transmissionMap,et=Kt&&!!x.thicknessMap,ut=!!x.gradientMap,gt=!!x.alphaMap,Et=x.alphaTest>0,It=!!x.alphaHash,Qt=!!x.extensions,ft=$n;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ft=i.toneMapping);let le=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Wt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:O,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:V,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:qt,batchingColor:qt&&D._colorsTexture!==null,instancing:yt,instancingColor:yt&&D.instanceColor!==null,instancingMorph:yt&&D.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:At,envMap:Ut,envMapMode:Ut&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?le.length-1:null,envMapSize:nt?le[0].width:null,aoMap:mt,lightMap:ct,bumpMap:Ct,normalMap:xt,displacementMap:Zt,emissiveMap:Z,normalMapObjectSpace:xt&&x.normalMapType===Ff,normalMapTangentSpace:xt&&x.normalMapType===Mh,packedNormalMap:xt&&x.normalMapType===Mh&&d_(x.normalMap.format),metalnessMap:Nt,roughnessMap:Xt,anisotropy:me,anisotropyMap:se,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:we,diffuseRoughnessMap:ht,dispersion:re,retroreflection:Te,iridescence:vt,iridescenceMap:ot,iridescenceThicknessMap:bt,sheen:Xe,sheenColorMap:St,sheenRoughnessMap:it,specularMap:st,specularColorMap:Mt,specularIntensityMap:kt,transmission:Kt,transmissionMap:L,thicknessMap:et,gradientMap:ut,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:Et,alphaHash:It,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:mt&&d(x.aoMap.channel),lightMapUv:ct&&d(x.lightMap.channel),bumpMapUv:Ct&&d(x.bumpMap.channel),normalMapUv:xt&&d(x.normalMap.channel),displacementMapUv:Zt&&d(x.displacementMap.channel),emissiveMapUv:Z&&d(x.emissiveMap.channel),metalnessMapUv:Nt&&d(x.metalnessMap.channel),roughnessMapUv:Xt&&d(x.roughnessMap.channel),anisotropyMapUv:se&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:st&&d(x.specularMap.channel),specularColorMapUv:Mt&&d(x.specularColorMap.channel),specularIntensityMapUv:kt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:gt&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||me),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Ot||gt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:I,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Z&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=f[x.type],C;if(y){let A=Ti[y];C=Qf.clone(A.uniforms)}else C=x.uniforms;return C}function T(x,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new u_(i,y,x,s),c.push(C),h.set(y,C)),C}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:b}}function m_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,_,p,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=g),t++,v}function l(f,d,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let T=o(f,d,m,_,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(f,d,m,_,p,g){let v=o(f,d,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||g_),n.length>1&&n.sort(d||yd),s.length>1&&s.sort(d||yd)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function x_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vd,i.set(n,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function __(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new ie};break;case"SpotLight":e={position:new N,direction:new N,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v_=0;function b_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M_(i){let t=new __,e=y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ce,a=new Ce;function o(c){let h=0,u=0,f=0,d=0,m=0,_=0,p=0,g=0,v=0,T=0,M=0,E=0,b=0,x=0,y=0,C=0;c.sort(b_);for(let D=0,B=c.length;D<B;D++){let P=c[D],z=P.color,H=P.intensity,$=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(P.isSunLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,at=e.get(P);at.shadowIntensity=X.intensity,at.shadowBias=X.bias,at.shadowNormalBias=X.normalBias,at.shadowRadius=X.radius,at.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=at,n.sunShadowMap[m]=G;let _t=X.getViewportCount();for(let I=0;I<_t;I++)n.sunShadowMatrix[_+I]=X.getMatrix(I),n.sunShadowCascade[_+I]=X._cascadeData[I];_+=_t,m++}n.sun[d]=tt,d++}else if(P.isDirectionalLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,at=e.get(P);at.shadowIntensity=X.intensity,at.shadowBias=X.bias,at.shadowNormalBias=X.normalBias,at.shadowRadius=X.radius,at.shadowMapSize=X.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=tt,p++}else if(P.isSpotLight){let tt=t.get(P);tt.position.setFromMatrixPosition(P.matrixWorld),tt.color.copy(z).multiplyScalar(H),tt.distance=$,tt.coneCos=Math.cos(P.angle),tt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),tt.decay=P.decay,n.spot[v]=tt;let X=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,X.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let at=e.get(P);at.shadowIntensity=X.intensity,at.shadowBias=X.bias,at.shadowNormalBias=X.normalBias,at.shadowRadius=X.radius,at.shadowMapSize=X.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=G,x++}v++}else if(P.isRectAreaLight){let tt=t.get(P);tt.color.copy(z).multiplyScalar(H),tt.halfWidth.set(P.width*.5,0,0),tt.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=tt,T++}else if(P.isPointLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),tt.distance=P.distance,tt.decay=P.decay,P.castShadow){let X=P.shadow,at=e.get(P);at.shadowIntensity=X.intensity,at.shadowBias=X.bias,at.shadowNormalBias=X.normalBias,at.shadowRadius=X.radius,at.shadowMapSize=X.mapSize,at.shadowCameraNear=X.camera.near,at.shadowCameraFar=X.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=tt,g++}else if(P.isHemisphereLight){let tt=t.get(P);tt.skyColor.copy(P.color).multiplyScalar(H),tt.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[M]=tt,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=y,n.version=v_++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function bd(i){let t=new M_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bd(i),t.set(s,[o])):r>=a.length?(o=new bd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`,E_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],A_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Md=new Ce,va=new N,Fh=new N;function R_(i,t,e){let n=new ys,s=new pt,r=new pt,a=new be,o=new qo,l=new Xo,c={},h=e.maxTextureSize,u={[es]:Dn,[Dn]:es,[xn]:xn},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:w_,fragmentShader:T_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let g=this.type;this.render=function(b,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===df&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ss),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=b.length;z<H;z++){let $=b[z],G=$.shadow;if(G===void 0){te("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ur){if($.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ln(s.x,s.y,{format:is,type:Vn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Fi(s.x,s.y,Un),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=yi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We}else $.isPointLight?(G.map=new Ma(s.x),G.map.depthTexture=new qr(s.x,hi)):(G.map=new Ln(s.x,s.y),G.map.depthTexture=new Fi(s.x,s.y,hi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=yi,this.type===ha?(G.map.depthTexture.compareFunction=X?wh:Sh,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let at=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,y);let _t=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let I=0;I<at;I++){let Q=G.getCamera(I);if($.isPointLight){let O=G.camera,J=G.matrix,V=$.distance||O.far;V!==O.far&&(O.far=V,O.updateProjectionMatrix()),va.setFromMatrixPosition($.matrixWorld),O.position.copy(va),Fh.copy(O.position),Fh.add(E_[I]),O.up.copy(A_[I]),O.lookAt(Fh),O.updateMatrixWorld(),J.makeTranslation(-va.x,-va.y,-va.z),Md.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Md,O.coordinateSystem,O.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,I),i.clear();else{I===0&&(i.setRenderTarget(G.map),i.clear());let O=G.getViewport(I);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),B.viewport(a)}n=G.getFrustum(I),M(x,y,Q,$,_t,this.type)}G.isPointLightShadow!==!0&&this.type===ur&&v(G,y),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,D)};function v(b,x){let y=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ln(s.x,s.y,{format:is,type:Vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,d,_,null)}function T(b,x,y,C){let A=null,D=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)A=D;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=A.uuid,P=x.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let H=z[P];H===void 0&&(H=A.clone(),z[P]=H,x.addEventListener("dispose",E)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,C===ur?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=y}return A}function M(b,x,y,C,A,D){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let z=t.update(b),H=b.material;if(Array.isArray(H)){let $=z.groups;for(let G=0,tt=$.length;G<tt;G++){let X=$[G],at=H[X.materialIndex];if(at&&at.visible){let _t=T(b,at,C,D);b.onBeforeShadow(i,b,x,y,z,_t,X),i.renderBufferDirect(y,null,z,_t,b,X),b.onAfterShadow(i,b,x,y,z,_t,X)}}}else if(H.visible){let $=T(b,H,C,D);b.onBeforeShadow(i,b,x,y,z,$,null),i.renderBufferDirect(y,null,z,$,b,null),b.onAfterShadow(i,b,x,y,z,$,null)}}let P=b.children;for(let z=0,H=P.length;z<H;z++)M(P[z],x,y,C,A,D)}function E(b){b.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function C_(i,t){function e(){let L=!1,et=new be,ut=null,gt=new be(0,0,0,0);return{setMask:function(Et){ut!==Et&&!L&&(i.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){L=Et},setClear:function(Et,It,Qt,ft,le){le===!0&&(Et*=ft,It*=ft,Qt*=ft),et.set(Et,It,Qt,ft),gt.equals(et)===!1&&(i.clearColor(Et,It,Qt,ft),gt.copy(et))},reset:function(){L=!1,ut=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,ut=null,gt=null,Et=null;return{setReversed:function(It){if(et!==It){let Qt=t.get("EXT_clip_control");It?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),et=It;let ft=Et;Et=null,this.setClear(ft)}},getReversed:function(){return et},setTest:function(It){It?lt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(It){ut!==It&&!L&&(i.depthMask(It),ut=It)},setFunc:function(It){if(et&&(It=Yf[It]),gt!==It){switch(It){case bo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=It}},setLocked:function(It){L=It},setClear:function(It){Et!==It&&(Et=It,et&&(It=1-It),i.clearDepth(It))},reset:function(){L=!1,ut=null,gt=null,Et=null,et=!1}}}function s(){let L=!1,et=null,ut=null,gt=null,Et=null,It=null,Qt=null,ft=null,le=null;return{setTest:function(Wt){L||(Wt?lt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Wt){et!==Wt&&!L&&(i.stencilMask(Wt),et=Wt)},setFunc:function(Wt,Pt,he){(ut!==Wt||gt!==Pt||Et!==he)&&(i.stencilFunc(Wt,Pt,he),ut=Wt,gt=Pt,Et=he)},setOp:function(Wt,Pt,he){(It!==Wt||Qt!==Pt||ft!==he)&&(i.stencilOp(Wt,Pt,he),It=Wt,Qt=Pt,ft=he)},setLocked:function(Wt){L=Wt},setClear:function(Wt){le!==Wt&&(i.clearStencil(Wt),le=Wt)},reset:function(){L=!1,et=null,ut=null,gt=null,Et=null,It=null,Qt=null,ft=null,le=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,T=null,M=null,E=null,b=null,x=null,y=new ie(0,0,0),C=0,A=!1,D=null,B=null,P=null,z=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=tt>=2);let at=null,_t={},I=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),O=new be().fromArray(I),J=new be().fromArray(Q);function V(L,et,ut,gt){let Et=new Uint8Array(4),It=i.createTexture();i.bindTexture(L,It),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<ut;Qt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(et+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return It}let K={};K[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(js),xt(!1),Zt(th),lt(i.CULL_FACE),ct(Ss);function lt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function yt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function qt(L,et){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===et&&f[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),f[i.DRAW_FRAMEBUFFER]=et,f[i.READ_FRAMEBUFFER]=et,!0):f[L]===et?!1:(i.bindFramebuffer(L,et),f[L]=et,!0)}function Ot(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function At(L,et){let ut=m,gt=!1;if(L){ut=d.get(et),ut===void 0&&(ut=[],d.set(et,ut));let Et=L.textures;if(ut.length!==Et.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Qt=Et.length;It<Qt;It++)ut[It]=i.COLOR_ATTACHMENT0+It;ut.length=Et.length,gt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ut)}function Ut(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let nt={[ws]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};nt[xf]=i.MIN,nt[_f]=i.MAX;let mt={[yf]:i.ZERO,[vf]:i.ONE,[bf]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(L,et,ut,gt,Et,It,Qt,ft,le,Wt){if(L===Ss){p===!0&&(yt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),L!==pf){if(L!==g||Wt!==A){if((v!==ws||E!==ws)&&(i.blendEquation(i.FUNC_ADD),v=ws,E=ws),Wt)switch(L){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",L);break}else switch(L){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",L);break}T=null,M=null,b=null,x=null,y.set(0,0,0),C=0,g=L,A=Wt}return}Et=Et||et,It=It||ut,Qt=Qt||gt,(et!==v||Et!==E)&&(i.blendEquationSeparate(nt[et],nt[Et]),v=et,E=Et),(ut!==T||gt!==M||It!==b||Qt!==x)&&(i.blendFuncSeparate(mt[ut],mt[gt],mt[It],mt[Qt]),T=ut,M=gt,b=It,x=Qt),(ft.equals(y)===!1||le!==C)&&(i.blendColor(ft.r,ft.g,ft.b,le),y.copy(ft),C=le),g=L,A=!1}function Ct(L,et){L.side===xn?yt(i.CULL_FACE):lt(i.CULL_FACE);let ut=L.side===Dn;et&&(ut=!ut),xt(ut),L.blending===fr&&L.transparent===!1?ct(Ss):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;o.setTest(gt),gt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Zt(L){L!==uf?(lt(i.CULL_FACE),L!==B&&(L===th?i.cullFace(i.BACK):L===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),B=L}function Z(L){L!==P&&(G&&i.lineWidth(L),P=L)}function Nt(L,et,ut){L?(lt(i.POLYGON_OFFSET_FILL),(z!==et||H!==ut)&&(z=et,H=ut,a.getReversed()&&(et=-et,ut=-ut),i.polygonOffset(et,ut))):yt(i.POLYGON_OFFSET_FILL)}function Xt(L){L?lt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function me(L){L===void 0&&(L=i.TEXTURE0+$-1),at!==L&&(i.activeTexture(L),at=L)}function U(L,et,ut){ut===void 0&&(at===null?ut=i.TEXTURE0+$-1:ut=at);let gt=_t[ut];gt===void 0&&(gt={type:void 0,texture:void 0},_t[ut]=gt),(gt.type!==L||gt.texture!==et)&&(at!==ut&&(i.activeTexture(ut),at=ut),i.bindTexture(L,et||K[L]),gt.type=L,gt.texture=et)}function we(){let L=_t[at];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function vt(){try{i.texSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function ht(){try{i.texImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function ot(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function bt(L,et){u[L]!==et&&(i.pixelStorei(L,et),u[L]=et)}function St(L){O.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),O.copy(L))}function it(L){J.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),J.copy(L))}function st(L,et){let ut=c.get(et);ut===void 0&&(ut=new WeakMap,c.set(et,ut));let gt=ut.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(et,L.name),i.uniformBlockBinding(et,gt,gt),ut.set(L,gt))}function Mt(L,et,ut){let Et=c.get(et).get(L);l[Et]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ut),l[Et]=ut)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},at=null,_t={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,T=null,M=null,E=null,b=null,x=null,y=new ie(0,0,0),C=0,A=!1,D=null,B=null,P=null,z=null,H=null,O.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:yt,bindFramebuffer:qt,getBoundFramebuffer:Ot,drawBuffers:At,useProgram:Ut,setBlending:ct,setMaterial:Ct,setFlipSided:xt,setCullFace:Zt,setLineWidth:Z,setPolygonOffset:Nt,setScissorTest:Xt,activeTexture:me,bindTexture:U,unbindTexture:we,compressedTexImage2D:re,compressedTexImage3D:Te,texImage2D:W,texImage3D:ht,pixelStorei:bt,getParameter:ot,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:R,texStorage3D:S,texSubImage2D:vt,texSubImage3D:Xe,compressedTexSubImage2D:Kt,compressedTexSubImage3D:se,scissor:St,viewport:it,reset:kt}}function I_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):Qs("canvas")}function v(R,S,W){let ht=1,ot=se(R);if((ot.width>W||ot.height>W)&&(ht=W/Math.max(ot.width,ot.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let bt=Math.floor(ht*ot.width),St=Math.floor(ht*ot.height);f===void 0&&(f=g(bt,St));let it=S?g(bt,St):f;return it.width=bt,it.height=St,it.getContext("2d").drawImage(R,0,0,bt,St),te("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+bt+"x"+St+")."),it}else return"data"in R&&te("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function T(R){return R.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,W,ht,ot,bt=!1){if(R!==null){if(i[R]!==void 0)return i[R];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===i.RED&&(W===i.FLOAT&&(it=i.R32F),W===i.HALF_FLOAT&&(it=i.R16F),W===i.UNSIGNED_BYTE&&(it=i.R8),W===i.UNSIGNED_SHORT&&St&&(it=St.R16_EXT),W===i.SHORT&&St&&(it=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.R8UI),W===i.UNSIGNED_SHORT&&(it=i.R16UI),W===i.UNSIGNED_INT&&(it=i.R32UI),W===i.BYTE&&(it=i.R8I),W===i.SHORT&&(it=i.R16I),W===i.INT&&(it=i.R32I)),S===i.RG&&(W===i.FLOAT&&(it=i.RG32F),W===i.HALF_FLOAT&&(it=i.RG16F),W===i.UNSIGNED_BYTE&&(it=i.RG8),W===i.UNSIGNED_SHORT&&St&&(it=St.RG16_EXT),W===i.SHORT&&St&&(it=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RG8UI),W===i.UNSIGNED_SHORT&&(it=i.RG16UI),W===i.UNSIGNED_INT&&(it=i.RG32UI),W===i.BYTE&&(it=i.RG8I),W===i.SHORT&&(it=i.RG16I),W===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGB8UI),W===i.UNSIGNED_SHORT&&(it=i.RGB16UI),W===i.UNSIGNED_INT&&(it=i.RGB32UI),W===i.BYTE&&(it=i.RGB8I),W===i.SHORT&&(it=i.RGB16I),W===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),W===i.UNSIGNED_INT&&(it=i.RGBA32UI),W===i.BYTE&&(it=i.RGBA8I),W===i.SHORT&&(it=i.RGBA16I),W===i.INT&&(it=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&St&&(it=St.RGB16_EXT),W===i.SHORT&&St&&(it=St.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),S===i.RGBA){let st=bt?kr:xe.getTransfer(ot);W===i.FLOAT&&(it=i.RGBA32F),W===i.HALF_FLOAT&&(it=i.RGBA16F),W===i.UNSIGNED_BYTE&&(it=st===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&St&&(it=St.RGBA16_EXT),W===i.SHORT&&St&&(it=St.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(R,S){let W;return R?S===null||S===hi||S===Es?W=i.DEPTH24_STENCIL8:S===Un?W=i.DEPTH32F_STENCIL8:S===dr&&(W=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hi||S===Es?W=i.DEPTH_COMPONENT24:S===Un?W=i.DEPTH_COMPONENT32F:S===dr&&(W=i.DEPTH_COMPONENT16),W}function y(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==gn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),_.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function D(R){P(R.target)}function B(R){z(R.target)}function P(R){R.removeEventListener("dispose",D),A(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function z(R){R.removeEventListener("dispose",B),A(R),tt(R)}function H(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):P(S))}m.clear(),u.clear()}function $(R){let S=n.get(R);if(S.__webglInit===void 0)return;let W=R.source,ht=d.get(W);if(ht){let ot=ht[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&G(R),Object.keys(ht).length===0&&d.delete(W)}n.remove(R)}function G(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let W=R.source,ht=d.get(W);delete ht[S.__cacheKey],a.memory.textures--}function tt(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&P(W),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let bt=0;bt<S.__webglFramebuffer[ot].length;bt++)i.deleteFramebuffer(S.__webglFramebuffer[ot][bt]);else i.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[ot]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=R.textures;for(let ot=0,bt=ht.length;ot<bt;ot++){let St=n.get(ht[ot]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ht[ot])}n.remove(R)}let X=0;function at(){X=0}function _t(){return X}function I(R){X=R}function Q(){let R=X;return R>=s.maxTextures&&te("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function O(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function J(R,S){let W=n.get(R);if(R.isVideoTexture&&Xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ht=R.image;if(ht===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function V(R,S){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ct(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function K(R,S){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ct(W,R,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function lt(R,S){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Ct(W,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let yt={[Ro]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},qt={[We]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[ph]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Nf]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},Ot={[Bf]:i.NEVER,[Th]:i.ALWAYS,[kf]:i.LESS,[Sh]:i.LEQUAL,[zf]:i.EQUAL,[wh]:i.GEQUAL,[Hf]:i.GREATER,[Gf]:i.NOTEQUAL};function At(R,S){let W=S.magFilter,ht=S.minFilter;if(S.type===Un&&S.format!==yi&&S.format!==Si&&t.has("OES_texture_float_linear")===!1&&((W!==We||ht!==We&&ht!==sl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=We,ht=ht!==We&&ht!==gn&&S.mipmaps.length>0?sl:We),i.texParameteri(R,i.TEXTURE_WRAP_S,yt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,yt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,yt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,qt[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,qt[ht]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==ph&&S.minFilter!==Ts||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ut(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),C(S));let ht=S.source,ot=d.get(ht);ot===void 0&&(ot={},d.set(ht,ot));let bt=O(S);if(bt!==R.__cacheKey){ot[bt]===void 0&&(ot[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[bt].usedTimes++;let St=ot[R.__cacheKey];St!==void 0&&(ot[R.__cacheKey].usedTimes--,St.usedTimes===0&&G(S)),R.__cacheKey=bt,R.__webglTexture=ot[bt].texture}return W}function nt(R,S,W){return Math.floor(Math.floor(R/W)/S)}function mt(R,S,W,ht){let bt=R.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,ht,S.data);else{bt.sort((kt,L)=>kt.start-L.start);let St=0;for(let kt=1;kt<bt.length;kt++){let L=bt[St],et=bt[kt],ut=L.start+L.count,gt=nt(et.start,S.width,4),Et=nt(L.start,S.width,4);et.start<=ut+1&&gt===Et&&nt(et.start+et.count-1,S.width,4)===gt?L.count=Math.max(L.count,et.start+et.count-L.start):(++St,bt[St]=et)}bt.length=St+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let kt=0,L=bt.length;kt<L;kt++){let et=bt[kt],ut=Math.floor(et.start/4),gt=Math.ceil(et.count/4),Et=ut%S.width,It=Math.floor(ut/S.width),Qt=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Et,It,Qt,ft,W,ht,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function ct(R,S,W){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);let ot=Ut(R,S),bt=S.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+W);let St=n.get(bt);if(bt.version!==St.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=xe.getPrimaries(xe.workingColorSpace),le=S.colorSpace===ki?null:xe.getPrimaries(S.colorSpace),Wt=S.colorSpace===ki||ft===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let st=v(S.image,!1,s.maxTextureSize);st=Kt(S,st);let Mt=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),L=b(S.internalFormat,Mt,kt,S.normalized,S.colorSpace,S.isVideoTexture);At(ht,S);let et,ut=S.mipmaps,gt=S.isVideoTexture!==!0,Et=St.__version===void 0||ot===!0,It=bt.dataReady,Qt=y(S,st);if(S.isDepthTexture)L=x(S.format===Si,S.type),Et&&(gt?e.texStorage2D(i.TEXTURE_2D,1,L,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,L,st.width,st.height,0,Mt,kt,null));else if(S.isDataTexture)if(ut.length>0){gt&&Et&&e.texStorage2D(i.TEXTURE_2D,Qt,L,ut[0].width,ut[0].height);for(let ft=0,le=ut.length;ft<le;ft++)et=ut[ft],gt?It&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,Mt,kt,et.data):e.texImage2D(i.TEXTURE_2D,ft,L,et.width,et.height,0,Mt,kt,et.data);S.generateMipmaps=!1}else gt?(Et&&e.texStorage2D(i.TEXTURE_2D,Qt,L,st.width,st.height),It&&mt(S,st,Mt,kt)):e.texImage2D(i.TEXTURE_2D,0,L,st.width,st.height,0,Mt,kt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){gt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,L,ut[0].width,ut[0].height,st.depth);for(let ft=0,le=ut.length;ft<le;ft++)if(et=ut[ft],S.format!==ui)if(Mt!==null)if(gt){if(It)if(S.layerUpdates.size>0){let Wt=Nh(et.width,et.height,S.format,S.type);for(let Pt of S.layerUpdates){let he=et.data.subarray(Pt*Wt/et.data.BYTES_PER_ELEMENT,(Pt+1)*Wt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Pt,et.width,et.height,1,Mt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,st.depth,Mt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,L,et.width,et.height,st.depth,0,et.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,st.depth,Mt,kt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,L,et.width,et.height,st.depth,0,Mt,kt,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{gt&&Et&&e.texStorage2D(i.TEXTURE_2D,Qt,L,ut[0].width,ut[0].height);for(let ft=0,le=ut.length;ft<le;ft++)et=ut[ft],S.format!==ui?Mt!==null?gt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,L,et.width,et.height,0,et.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?It&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,Mt,kt,et.data):e.texImage2D(i.TEXTURE_2D,ft,L,et.width,et.height,0,Mt,kt,et.data)}else if(S.isDataArrayTexture)if(gt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,L,st.width,st.height,st.depth),It)if(S.layerUpdates.size>0){let ft=Nh(st.width,st.height,S.format,S.type);for(let le of S.layerUpdates){let Wt=st.data.subarray(le*ft/st.data.BYTES_PER_ELEMENT,(le+1)*ft/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,st.width,st.height,1,Mt,kt,Wt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,kt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,st.width,st.height,st.depth,0,Mt,kt,st.data);else if(S.isData3DTexture)gt?(Et&&e.texStorage3D(i.TEXTURE_3D,Qt,L,st.width,st.height,st.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,kt,st.data)):e.texImage3D(i.TEXTURE_3D,0,L,st.width,st.height,st.depth,0,Mt,kt,st.data);else if(S.isFramebufferTexture){if(Et)if(gt)e.texStorage2D(i.TEXTURE_2D,Qt,L,st.width,st.height);else{let ft=st.width,le=st.height;for(let Wt=0;Wt<Qt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,L,ft,le,0,Mt,kt,null),ft>>=1,le>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ft){ft.appendChild(st),u.add(S),ft.onpaint=he=>{let tn=he.changedElements;for(let ii of u)tn.includes(ii.image)&&(ii.needsUpdate=!0)},ft.requestPaint();return}let le;try{le=ft.getElementImageDefaultSize(st)}catch(he){if(he.name!=="InvalidStateError")throw he;ft.requestPaint();return}let Wt=Math.ceil(le.width),Pt=Math.ceil(le.height);if(Wt===0||Pt===0)return;(Et||R.__width!==Wt||R.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Wt,R.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Wt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&Et){let ft=se(ut[0]);e.texStorage2D(i.TEXTURE_2D,Qt,L,ft.width,ft.height)}for(let ft=0,le=ut.length;ft<le;ft++)et=ut[ft],gt?It&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt,kt,et):e.texImage2D(i.TEXTURE_2D,ft,L,Mt,kt,et);S.generateMipmaps=!1}else if(gt){if(Et){let ft=se(st);e.texStorage2D(i.TEXTURE_2D,Qt,L,ft.width,ft.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,kt,st)}else e.texImage2D(i.TEXTURE_2D,0,L,Mt,kt,st);T(S)&&S.mipmapsAutoUpdate===!0&&M(ht),St.__version=bt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ct(R,S,W){if(S.image.length!==6)return;let ht=Ut(R,S),ot=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let bt=n.get(ot);if(ot.version!==bt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let St=xe.getPrimaries(xe.workingColorSpace),it=S.colorSpace===ki?null:xe.getPrimaries(S.colorSpace),st=S.colorSpace===ki||St===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,kt=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!kt?L[Pt]=v(S.image[Pt],!0,s.maxCubemapSize):L[Pt]=kt?S.image[Pt].image:S.image[Pt],L[Pt]=Kt(S,L[Pt]);let et=L[0],ut=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),Et=b(S.internalFormat,ut,gt,S.normalized,S.colorSpace),It=S.isVideoTexture!==!0,Qt=bt.__version===void 0||ht===!0,ft=ot.dataReady,le=y(S,et);At(i.TEXTURE_CUBE_MAP,S);let Wt;if(S.isDepthTexture){if(Et=x(S.format===Si,S.type),Qt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,et.width,et.height,0,ut,gt,null)}else if(Mt){It&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Et,et.width,et.height);for(let Pt=0;Pt<6;Pt++){Wt=L[Pt].mipmaps;for(let he=0;he<Wt.length;he++){let tn=Wt[he];S.format!==ui?ut!==null?It?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he,0,0,tn.width,tn.height,ut,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he,Et,tn.width,tn.height,0,tn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he,0,0,tn.width,tn.height,ut,gt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he,Et,tn.width,tn.height,0,ut,gt,tn.data)}}}else{if(Wt=S.mipmaps,It&&Qt){Wt.length>0&&le++;let Pt=se(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Et,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(kt){It?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,L[Pt].width,L[Pt].height,ut,gt,L[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,L[Pt].width,L[Pt].height,0,ut,gt,L[Pt].data);for(let he=0;he<Wt.length;he++){let ii=Wt[he].image[Pt].image;It?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he+1,0,0,ii.width,ii.height,ut,gt,ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he+1,Et,ii.width,ii.height,0,ut,gt,ii.data)}}else{It?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ut,gt,L[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,ut,gt,L[Pt]);for(let he=0;he<Wt.length;he++){let tn=Wt[he];It?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he+1,0,0,ut,gt,tn.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,he+1,Et,ut,gt,tn.image[Pt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),bt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function xt(R,S,W,ht,ot,bt){let St=r.convert(W.format,W.colorSpace),it=r.convert(W.type),st=b(W.internalFormat,St,it,W.normalized,W.colorSpace),Mt=n.get(S),kt=n.get(W);if(kt.__renderTarget=S,!Mt.__hasExternalTextures){let L=Math.max(1,S.width>>bt),et=Math.max(1,S.height>>bt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,bt,st,L,et,S.depth,0,St,it,null):e.texImage2D(ot,bt,st,L,et,0,St,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ot,kt.__webglTexture,0,Te(S)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ot,kt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(R,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ht=S.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,bt=x(S.stencilBuffer,ot),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(S),bt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(S),bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let ht=S.textures;for(let ot=0;ot<ht.length;ot++){let bt=ht[ot],St=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),st=b(bt.internalFormat,St,it,bt.normalized,bt.colorSpace);vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(S),st,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(R,S,W){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(S.depthTexture);ot.__renderTarget=S;let bt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!ot.__webglTexture||bt.width!==S.width||bt.height!==S.height)&&(bt.width=S.width,bt.height=S.height,S.depthTexture.needsUpdate=!0),ht?lt(S.depthTexture,0):J(S.depthTexture,0);let St=ot.__webglTexture,it=Te(S),st=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Mt=S.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else if(S.depthTexture.format===Si)vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(R){let S=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=ht}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)Z(S.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Z(S.__webglFramebuffer[0],R,0):Z(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),Zt(S.__webglDepthbuffer[ht],R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,bt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zt(S.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(R,S,W){let ht=n.get(R);S!==void 0&&xt(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Nt(R)}function me(R){let S=R.texture,W=n.get(R),ht=n.get(S);R.addEventListener("dispose",B),C(R);let ot=R.textures,bt=R.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,a.memory.textures++),bt){W.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){W.__webglFramebuffer[it]=[];for(let st=0;st<S.mipmaps.length;st++)W.__webglFramebuffer[it][st]=i.createFramebuffer()}else W.__webglFramebuffer[it]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)W.__webglFramebuffer[it]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(St)for(let it=0,st=ot.length;it<st;it++){let Mt=n.get(ot[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&vt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let st=ot[it];W.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let Mt=r.convert(st.format,st.colorSpace),kt=r.convert(st.type),L=b(st.internalFormat,Mt,kt,st.normalized,st.colorSpace,R.isXRRenderTarget===!0),et=Te(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,W.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),At(i.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)xt(W.__webglFramebuffer[it][st],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else xt(W.__webglFramebuffer[it],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);T(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let it=0,st=ot.length;it<st;it++){let Mt=ot[it],kt=n.get(Mt),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,kt.__webglTexture),At(L,Mt),xt(W.__webglFramebuffer,R,Mt,i.COLOR_ATTACHMENT0+it,L,0),T(Mt)&&M(L)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ht.__webglTexture),At(it,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)xt(W.__webglFramebuffer[st],R,S,i.COLOR_ATTACHMENT0,it,st);else xt(W.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,it,0);T(S)?M(it):S.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Nt(R)}function U(R){let S=R.textures;for(let W=0,ht=S.length;W<ht;W++){let ot=S[W];if(T(ot)&&ot.mipmapsAutoUpdate===!0){let bt=E(R),St=n.get(ot).__webglTexture;e.bindTexture(bt,St),M(bt),e.unbindTexture()}}}let we=[];function re(R){if(R.samples>0){if(vt(R)===!1){let S=R.textures,W=R.width,ht=R.height,ot=i.COLOR_BUFFER_BIT,bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),it=S.length>1;if(it)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let kt=n.get(S[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,ot,i.NEAREST),l===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&we.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let kt=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Te(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xe(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Kt(R,S){let W=R.colorSpace,ht=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==xs&&W!==ki&&(xe.getTransfer(W)===Re?(ht!==ui||ot!==Gn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),S}function se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=at,this.getTextureUnits=_t,this.setTextureUnits=I,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=lt,this.rebindTextures=Xt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=vt,this.dispose=H}function P_(i,t){function e(n,s=ki){let r,a=xe.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===vh)return i.RGB;if(n===ui)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===is)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl||n===_l||n===yl||n===_a||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===kl||n===ya||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:L_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Wh,g={},v=e.getContextAttributes(),T=null,M=null,E=[],b=[],x=new pt,y=null,C=null,A=new Pn;A.viewport=new be;let D=new Pn;D.viewport=new be;let B=[A,D],P=new il,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=E[O];return J===void 0&&(J=new nr,E[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=E[O];return J===void 0&&(J=new nr,E[O]=J),J.getGripSpace()},this.getHand=function(O){let J=E[O];return J===void 0&&(J=new nr,E[O]=J),J.getHandSpace()};function $(O){let J=b.indexOf(O.inputSource);if(J===-1)return;let V=E[J];V!==void 0&&(V.update(O.inputSource,O.frame,c||a),V.dispatchEvent({type:O.type,data:O.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let O=0;O<E.length;O++){let J=b[O];J!==null&&(b[O]=null,E[O].disconnect(J))}z=null,H=null,p.reset();for(let O in g)delete g[O];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,M=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),C!==null){let O=C.camera;O.fov=C.fov,O.zoom=C.zoom,O.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,K=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=v.stencil?Si:yi,K=v.stencil?Es:hi);let yt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ln(f.textureWidth,f.textureHeight,{format:ui,type:Gn,depthTexture:new Fi(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ln(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(O){for(let J=0;J<O.removed.length;J++){let V=O.removed[J],K=b.indexOf(V);K>=0&&(b[K]=null,E[K].disconnect(V))}for(let J=0;J<O.added.length;J++){let V=O.added[J],K=b.indexOf(V);if(K===-1){for(let yt=0;yt<E.length;yt++)if(yt>=b.length){b.push(V),K=yt;break}else if(b[yt]===null){b[yt]=V,K=yt;break}if(K===-1)break}let lt=E[K];lt&&lt.connect(V)}}function X(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let J=O.near,V=O.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(V=p.depthFar)),P.near=D.near=A.near=J,P.far=D.far=A.far=V,(z!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,H=P.far),P.layers.mask=O.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let K=O.parent,lt=P.cameras;X(P,K);for(let yt=0;yt<lt.length;yt++)X(lt[yt],K);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&O.isPerspectiveCamera&&(C={camera:O,fov:O.fov,zoom:O.zoom}),at(O,P,K)};function at(O,J,V){V===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(V.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Po*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(O){return g[O]};let _t=null;function I(O,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let V=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let K=!1;V.length!==P.cameras.length&&(P.cameras.length=0,K=!0);for(let Ot=0;Ot<V.length;Ot++){let At=V[Ot],Ut=null;if(d!==null)Ut=d.getViewport(At);else{let mt=u.getViewSubImage(f,At);Ut=mt.viewport,Ot===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let nt=B[Ot];nt===void 0&&(nt=new Pn,nt.layers.enable(Ot),nt.viewport=new be,B[Ot]=nt),nt.matrix.fromArray(At.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(At.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Ot===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),K===!0&&P.cameras.push(nt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ot=u.getDepthInformation(V[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<V.length;Ot++){let At=V[Ot].camera;if(At){let Ut=g[At];Ut||(Ut=new Xr,g[At]=Ut);let nt=u.getCameraImage(At);Ut.sourceTexture=nt}}}}for(let V=0;V<E.length;V++){let K=b[V],lt=E[V];K!==null&&lt!==void 0&&lt.update(K,J,c||a)}_t&&_t(O,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let Q=new Sd;Q.setAnimationLoop(I),this.setAnimationLoop=function(O){_t=O},this.dispose=function(){}}},N_=new Ce,Dd=new ae;Dd.set(-1,0,0,0,1,0,0,0,1);function U_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ph(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Dn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Dn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),T=v.envMap,M=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F_(i,t,e,n){let s={},r={};function a(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=T.program;n.updateUBOMapping(v,E);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let T=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=M.length;b<x;b++){let y=M[b];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)h(y[C],b,C,E);else h(y,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,M,E){if(f(v,T,M,E)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let C=0;C<x.length;C++){let A=x[C],D=_(A,!0);u(A,v.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function f(v,T,M,E){let b=v.value,x=T+"_"+M;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let y=E[x],C=!1;for(let A=0;A<b.length;A++)d(b[A],y,A)===!0&&(C=!0);return C}return d(b,E,x)}function d(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let E=T[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let T=v.uniforms,M=0,E=16;for(let x=0,y=T.length;x<y;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,D=C.length;A<D;A++){let B=C[A],P=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(T[x])||Array.isArray(B.value),H=M;for(let G=0,tt=P.length;G<tt;G++){let X=P[G],at=_(X,z),_t=M%E,I=_t%at.boundary,Q=_t+I;M+=I,Q!==0&&E-Q<at.storage&&(M+=E-Q),G===0&&(H=M),M+=at.storage}let $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((M-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let b=M%E;return b>0&&(M+=E-b),v.__size=M,v.__cache={},this}function _(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):te("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function B_(){return wi===null&&(wi=new Oo(O_,16,16,is,Vn),wi.name="DFG_LUT",wi.minFilter=gn,wi.magFilter=gn,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Yl=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=d,p=new Set([hl,cl,ll]),g=new Set([Gn,hi,dr,Es,al,ol]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,B=null,P=null,z=null,H=null;this._outputColorSpace=kn;let $=0,G=0,tt=null,X=-1,at=null,_t=new be,I=new be,Q=null,O=new ie(0),J=0,V=e.width,K=e.height,lt=1,yt=null,qt=null,Ot=new be(0,0,V,K),At=new be(0,0,V,K),Ut=!1,nt=new ys,mt=new Bo,ct=!1,Ct=!1,xt=new Ce,Zt=new N,Z=new be,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function me(){return tt===null?lt:1}let U=n;function we(w,F){return e.getContext(w,F)}let re,Te,vt,Xe,Kt,se,R,S,W,ht,ot,bt,St,it,st,Mt,kt,L,et,ut,gt,Et,It;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),U===null){let F="webgl2";if(U=we(F,w),U===null)throw we(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(w){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),jt("WebGLRenderer: "+w.message),w}function Qt(){re=new $1(U),re.init(),gt=new P_(U,re),Te=new B1(U,re,t,gt),vt=new C_(U,re),Te.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),z=U.createFramebuffer(),H=U.createFramebuffer(),Xe=new j1(U),Kt=new m_,se=new I_(U,re,vt,Kt,Te,gt,Xe),R=new Z1(A),S=new Km(U),Et=new F1(U,S),W=new J1(U,S,Xe,Et),ht=new tx(U,W,S,Et,Xe),L=new Q1(U,Te,se),st=new k1(Kt),ot=new p_(A,R,re,Te,Et,st),bt=new U_(A,Kt),St=new x_,it=new S_(re),kt=new U1(A,R,vt,ht,m,l),Mt=new R_(A,ht,Te),It=new F_(U,Xe,Te,vt),et=new O1(U,re,Xe),ut=new K1(U,re,Xe),Xe.programs=ot.programs,A.capabilities=Te,A.extensions=re,A.properties=Kt,A.renderLists=St,A.shadowMap=Mt,A.state=vt,A.info=Xe}_!==Gn&&(C=new nx(_,e.width,e.height,o,s,r));let ft=new qh(A,U);this.xr=ft,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(w){w===void 0||w===lt||(lt=w,this.setSize(V,K,!1))},this.getSize=function(w){return w.set(V,K)},this.setSize=function(w,F,j=!0){if(ft.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,K=F,e.width=Math.floor(w*lt),e.height=Math.floor(F*lt),j===!0&&(e.style.width=w+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(V*lt,K*lt).floor()},this.setDrawingBufferSize=function(w,F,j){V=w,K=F,lt=j,e.width=Math.floor(w*j),e.height=Math.floor(F*j),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===Gn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_t)},this.getViewport=function(w){return w.copy(Ot)},this.setViewport=function(w,F,j,q){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,F,j,q),vt.viewport(_t.copy(Ot).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,F,j,q){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,F,j,q),vt.scissor(I.copy(At).multiplyScalar(me()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){vt.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){qt=w},this.getClearColor=function(w){return w.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,j=!0){let q=0;if(w){let Y=!1;if(tt!==null){let wt=tt.texture.format;Y=p.has(wt)}if(Y){let wt=tt.texture.type,zt=g.has(wt),Tt=kt.getClearColor(),Dt=kt.getClearAlpha(),Yt=Tt.r,ne=Tt.g,ge=Tt.b;zt?(v[0]=Yt,v[1]=ne,v[2]=ge,v[3]=Dt,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Yt,T[1]=ne,T[2]=ge,T[3]=Dt,U.clearBufferiv(U.COLOR,0,T))}else q|=U.COLOR_BUFFER_BIT}F&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),C!==null&&C.dispose(),kt.dispose(),St.dispose(),it.dispose(),se.dispose(),Kt.dispose(),R.dispose(),ht.dispose(),W.dispose(),Et.dispose(),It.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Su),ft.removeEventListener("sessionend",wu),ls.stop()};function le(w){w.preventDefault(),Rh("WebGLRenderer: Context Lost."),D=!0}function Wt(){Rh("WebGLRenderer: Context Restored."),D=!1;let w=Xe.autoReset,F=Mt.enabled,j=Mt.autoUpdate,q=Mt.needsUpdate,Y=Mt.type;Qt(),Xe.autoReset=w,Mt.enabled=F,Mt.autoUpdate=j,Mt.needsUpdate=q,Mt.type=Y}function Pt(w){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function he(w){let F=w.target;F.removeEventListener("dispose",he),tn(F)}function tn(w){ii(w),Kt.remove(w)}function ii(w){let F=Kt.get(w).programs;F!==void 0&&(F.forEach(function(j){ot.releaseProgram(j)}),(w.isShaderMaterial||w.isNodeMaterial)&&ot.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,j,q,Y,wt){F===null&&(F=Nt);let zt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Tt=Ip(w,F,j,q,Y);vt.setMaterial(q,zt);let Dt=j.index,Yt=1;if(q.wireframe===!0){if(Dt=W.getWireframeAttribute(j),Dt===void 0)return;Yt=2}let ne=j.drawRange,ge=j.attributes.position,Vt=ne.start*Yt,de=(ne.start+ne.count)*Yt;wt!==null&&(Vt=Math.max(Vt,wt.start*Yt),de=Math.min(de,(wt.start+wt.count)*Yt)),Dt!==null?(Vt=Math.max(Vt,0),de=Math.min(de,Dt.count)):ge!=null&&(Vt=Math.max(Vt,0),de=Math.min(de,ge.count));let Ye=de-Vt;if(Ye<0||Ye===1/0)return;Et.setup(Y,q,Tt,j,Dt);let Ue,Ne=et;if(Dt!==null&&(Ue=S.get(Dt),Ne=ut,Ne.setIndex(Ue)),Y.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*me()),Ne.setMode(U.LINES)):Ne.setMode(U.TRIANGLES);else if(Y.isLine){let Mn=q.linewidth;Mn===void 0&&(Mn=1),vt.setLineWidth(Mn*me()),Y.isLineSegments?Ne.setMode(U.LINES):Y.isLineLoop?Ne.setMode(U.LINE_LOOP):Ne.setMode(U.LINE_STRIP)}else Y.isPoints?Ne.setMode(U.POINTS):Y.isSprite&&Ne.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Mn=Y._multiDrawStarts,Ht=Y._multiDrawCounts,In=Y._multiDrawCount,Ee=Dt?S.get(Dt).bytesPerElement:1,cs=Kt.get(q).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)cs.setValue(U,"_gl_DrawID",Sn),Ne.render(Mn[Sn]/Ee,Ht[Sn])}else if(Y.isInstancedMesh)Ne.renderInstances(Vt,Ye,Y.count);else if(j.isInstancedBufferGeometry){let Mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,Mn);Ne.renderInstances(Vt,Ye,Ht)}else Ne.render(Vt,Ye)};function Mu(w,F,j,q){B!==null&&w.isNodeMaterial&&B.setObject(q,w),ct===!0&&st.setState(w,j,!1),w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=Dn,w.needsUpdate=!0,Ir(w,F,q),w.side=es,w.needsUpdate=!0,Ir(w,F,q),w.side=xn):Ir(w,F,q)}this.compile=function(w,F,j=null){j===null&&(j=w),B!==null&&B.renderStart(w,F,j),b=it.get(j),b.init(F),y.push(b),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==j&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Ct=this.localClippingEnabled,ct=st.init(this.clippingPlanes,Ct),ct===!0&&st.setGlobalState(this.clippingPlanes,F),B!==null&&Mt.render(b.state.shadowsArray,j,F);let q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let Tt=wt[zt];Mu(Tt,j,F,Y),q.add(Tt)}else Mu(wt,j,F,Y),q.add(wt)}),b=y.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(w,F,j=null){let q=this.compile(w,F,j);return new Promise(Y=>{function wt(){if(q.forEach(function(zt){let Dt=Kt.get(zt).currentProgram;(Dt===void 0||Dt.isReady())&&q.delete(zt)}),q.size===0){Y(w);return}setTimeout(wt,10)}re.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let xc=null;function Rp(w){xc&&xc(w)}function Su(){ls.stop()}function wu(){ls.start()}let ls=new Sd;ls.setAnimationLoop(Rp),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(w){xc=w,ft.setAnimationLoop(w),w===null?ls.stop():ls.start()},ft.addEventListener("sessionstart",Su),ft.addEventListener("sessionend",wu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(w,F);let j=ft.enabled===!0&&ft.isPresenting===!0,q=C!==null&&(tt===null||j)&&C.begin(A,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(F),F=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,tt),b=it.get(w,y.length),b.init(F),b.state.textureUnits=se.getTextureUnits(),y.push(b),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?mt.setFromArrayCamera(F):nt.setFromProjectionMatrix(xt,Xn,F.reversedDepth),Ct=this.localClippingEnabled,ct=st.init(this.clippingPlanes,Ct),E=St.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&_c(zt,F,-1/0,A.sortObjects)}_c(w,F,0,A.sortObjects),E.finish(),B!==null&&B.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(yt,qt),Xt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Xt&&kt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&st.beginShadows();let Y=b.state.shadowsArray;if(Mt.render(Y,w,F),ct===!0&&st.endShadows(),(q&&C.hasRenderPass())===!1){let zt=E.opaque,Tt=E.transmissive;if(b.setupLights(),F.isArrayCamera){let Dt=F.cameras;if(Tt.length>0)for(let Yt=0,ne=Dt.length;Yt<ne;Yt++){let ge=Dt[Yt];Eu(zt,Tt,w,ge)}Xt&&kt.render(w);for(let Yt=0,ne=Dt.length;Yt<ne;Yt++){let ge=Dt[Yt];Tu(E,w,ge,ge.viewport)}}else Tt.length>0&&Eu(zt,Tt,w,F),Xt&&kt.render(w),Tu(E,w,F)}tt!==null&&G===0&&(se.updateMultisampleRenderTarget(tt),se.updateRenderTargetMipmap(tt)),q&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),Et.resetDefaultState(),X=-1,at=null,y.pop(),y.length>0?(b=y[y.length-1],se.setTextureUnits(b.state.textureUnits),ct===!0&&st.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,B!==null&&B.renderEnd()};function _c(w,F,j,q){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let zt=F.isArrayCamera?mt:nt;if(!w.frustumCulled||w.intersectsFrustum(zt)){q&&Z.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let Tt=ht.update(w),Dt=w.material;Dt.visible&&E.push(w,Tt,Dt,j,Z.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let zt=F.isArrayCamera?mt:nt;if(!w.frustumCulled||w.intersectsFrustum(zt)){let Tt=ht.update(w),Dt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Z.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Z.copy(Tt.boundingSphere.center)),Z.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Dt)){let Yt=Tt.groups;for(let ne=0,ge=Yt.length;ne<ge;ne++){let Vt=Yt[ne],de=Dt[Vt.materialIndex];de&&de.visible&&E.push(w,Tt,de,j,Z.z,Vt,F)}}else Dt.visible&&E.push(w,Tt,Dt,j,Z.z,null,F)}}}let wt=w.children;for(let zt=0,Tt=wt.length;zt<Tt;zt++)_c(wt[zt],F,j,q)}function Tu(w,F,j,q){let{opaque:Y,transmissive:wt,transparent:zt}=w;b.setupLightsView(j),ct===!0&&st.setGlobalState(A.clippingPlanes,j),q&&vt.viewport(_t.copy(q)),Y.length>0&&Ga(Y,F,j),wt.length>0&&Ga(wt,F,j),zt.length>0&&Ga(zt,F,j),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Eu(w,F,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Vt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Ln(1,1,{generateMipmaps:!0,type:Vt?Vn:Gn,minFilter:Ts,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let wt=b.state.transmissionRenderTarget[q.id],zt=q.viewport||_t;wt.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let Tt=A.getRenderTarget(),Dt=A.getActiveCubeFace(),Yt=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(O),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),Xt&&kt.render(j);let ne=A.toneMapping;A.toneMapping=$n;let ge=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ct===!0&&st.setGlobalState(A.clippingPlanes,q),Ga(w,j,q),se.updateMultisampleRenderTarget(wt),se.updateRenderTargetMipmap(wt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let de=0,Ye=F.length;de<Ye;de++){let Ue=F[de],{object:Ne,geometry:Mn,material:Ht,group:In}=Ue;if(Ht.side===xn&&Ne.layers.test(q.layers)){let Ee=Ht.side;Ht.side=Dn,Ht.needsUpdate=!0,Au(Ne,j,q,Mn,Ht,In),Ht.side=Ee,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(se.updateMultisampleRenderTarget(wt),se.updateRenderTargetMipmap(wt))}A.setRenderTarget(Tt,Dt,Yt),A.setClearColor(O,J),ge!==void 0&&(q.viewport=ge),A.toneMapping=ne}function Ga(w,F,j){let q=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,wt=w.length;Y<wt;Y++){let zt=w[Y],{object:Tt,geometry:Dt,group:Yt}=zt,ne=zt.material;ne.allowOverride===!0&&q!==null&&(ne=q),Tt.layers.test(j.layers)&&Au(Tt,F,j,Dt,ne,Yt)}}function Au(w,F,j,q,Y,wt){B!==null&&Y.isNodeMaterial&&B.setObject(w,Y),w.onBeforeRender(A,F,j,q,Y,wt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,F,j,q,w,wt),Y.transparent===!0&&Y.side===xn&&Y.forceSinglePass===!1?(Y.side=Dn,Y.needsUpdate=!0,A.renderBufferDirect(j,F,q,Y,w,wt),Y.side=es,Y.needsUpdate=!0,A.renderBufferDirect(j,F,q,Y,w,wt),Y.side=xn):A.renderBufferDirect(j,F,q,Y,w,wt),w.onAfterRender(A,F,j,q,Y,wt)}function Ru(w){let F=0;for(let j of w)j.texture!==null&&F++;return F}function Ir(w,F,j){F.isScene!==!0&&(F=Nt);let q=Kt.get(w),Y=b.state.lights,wt=b.state.shadowsArray,zt=Y.state.version,Tt=ot.getParameters(w,Y.state,wt,F,j,b.state.lightProbeGridArray),Dt=ot.getProgramCacheKey(Tt),Yt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let ne=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=R.get(w.envMap||q.environment,ne),q.envMapRotation=q.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",he),Yt=new Map,q.programs=Yt,q.programVariants=new Map);let ge=Yt.get(Dt);if(ge!==void 0){if(q.currentProgram===ge&&q.lightsStateVersion===zt)return Iu(w,Tt),ge}else Tt.uniforms=ot.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,j,Tt),w.onBeforeCompile(Tt,A),ge=ot.acquireProgram(Tt,Dt),Yt.set(Dt,ge),q.uniforms=Tt.uniforms;let Vt=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=st.uniform),Iu(w,Tt),q.needsLights=Lp(w),q.lightsStateVersion=zt,q.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.sunLights.value=Y.state.sun,Vt.sunLightShadows.value=Y.state.sunShadow,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Vt.sunShadowCascade.value=Y.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Ru(b.state.lightProbeGridArray),q.currentProgram=ge,q.uniformsList=null,ge}function Cp(w,F,j,q,Y){let wt=Kt.get(w),zt=wt.currentProgram.id+","+q+","+Y,Tt=wt.programVariants.get(zt);return Tt===void 0?(Tt=Ir(w,F,j),wt.programVariants.set(zt,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=q,wt.toneMapping=Y),Tt}function Cu(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=mr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Iu(w,F){let j=Kt.get(w);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Ip(w,F,j,q,Y){F.isScene!==!0&&(F=Nt),se.resetTextureUnits();let wt=F.fog,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Tt=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:xe.workingColorSpace,Dt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Yt=R.get(q.envMap||zt,Dt),ne=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ge=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Ye=!!j.morphAttributes.color,Ue=$n;q.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ue=A.toneMapping);let Ne=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mn=Ne!==void 0?Ne.length:0,Ht=Kt.get(q),In=b.state.lights;if(ct===!0&&(Ct===!0||w!==at)){let Oe=w===at&&q.id===X;st.setState(q,w,Oe)}let Ee=!1,cs=!1;q.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==In.state.version||Y.isBatchedMesh&&Ht.batching===!1||!Y.isBatchedMesh&&Ht.batching===!0||Y.isBatchedMesh&&Ht.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ht.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ht.instancing===!1||!Y.isInstancedMesh&&Ht.instancing===!0||Y.isSkinnedMesh&&Ht.skinning===!1||!Y.isSkinnedMesh&&Ht.skinning===!0||Y.isInstancedMesh&&Ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ht.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ht.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ht.instancingMorph===!1&&Y.morphTexture!==null||Ht.envMap!==Yt||q.fog===!0&&Ht.fog!==wt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==st.numPlanes||Ht.numIntersection!==st.numIntersection)||Ht.vertexAlphas!==ne||Ht.vertexTangents!==ge||Ht.morphTargets!==Vt||Ht.morphNormals!==de||Ht.morphColors!==Ye||Ht.morphTargetsCount!==Mn||Ht.numLightProbeGrids!==Ru(b.state.lightProbeGridArray)?Ee=!0:(Ht.outputColorSpace!==Tt||Ht.toneMapping!==Ue)&&(cs=!0):(Ee=!0,Ht.__version=q.version);let Sn=Ht.currentProgram;(Ee===!0||cs===!0)&&(Sn=cs===!0?Cp(q,F,Y,Tt,Ue):Ir(q,F,Y),B&&q.isNodeMaterial&&B.onUpdateProgram(q,Sn,Ht));let Va=!1,Wi=!1,hs=!1,ye=Sn.getUniforms(),un=Ht.uniforms;if(vt.useProgram(Sn.program)&&(Va=!0,Wi=!0,hs=!0),q.id!==X&&(X=q.id,Wi=!0),Va||at!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ye.setValue(U,"projectionMatrix",w.projectionMatrix),ye.setValue(U,"viewMatrix",w.matrixWorldInverse);let rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(U,Zt.setFromMatrixPosition(w.matrixWorld)),Te.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ye.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),at!==w&&(at=w,Wi=!0,hs=!0)}if(Ht.needsLights&&(In.state.sunShadowMap.length>0&&ye.setValue(U,"sunShadowMap",In.state.sunShadowMap,se),In.state.directionalShadowMap.length>0&&ye.setValue(U,"directionalShadowMap",In.state.directionalShadowMap,se),In.state.spotShadowMap.length>0&&ye.setValue(U,"spotShadowMap",In.state.spotShadowMap,se),In.state.pointShadowMap.length>0&&ye.setValue(U,"pointShadowMap",In.state.pointShadowMap,se)),Y.isSkinnedMesh){ye.setOptional(U,Y,"bindMatrix"),ye.setOptional(U,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ye.setValue(U,"boneTexture",Oe.boneTexture,se))}Y.isBatchedMesh&&(ye.setOptional(U,Y,"batchingTexture"),ye.setValue(U,"batchingTexture",Y._matricesTexture,se),ye.setOptional(U,Y,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",Y._indirectTexture,se),ye.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",Y._colorsTexture,se));let si=j.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&L.update(Y,j,Sn),(Wi||Ht.receiveShadow!==Y.receiveShadow)&&(Ht.receiveShadow=Y.receiveShadow,ye.setValue(U,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=B_()),Wi){if(ye.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&Pp(un,hs),wt&&q.fog===!0&&bt.refreshFogUniforms(un,wt),bt.refreshMaterialUniforms(un,q,lt,K,b.state.transmissionRenderTarget[w.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Oe=M,rn=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Oe.textures[rn]=pi.texture,Oe.min[rn]=pi.boundingBox.min,Oe.max[rn]=pi.boundingBox.max,Oe.resolution[rn]=pi.resolution,Oe.intensity[rn]=pi.intensity,rn++);for(let pi in Oe)Oe[pi].length=rn;un.probesSH.value=Oe.textures,un.probesMin.value=Oe.min,un.probesMax.value=Oe.max,un.probesResolution.value=Oe.resolution,un.probesIntensity.value=Oe.intensity}mr.upload(U,Cu(Ht),un,se)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(mr.upload(U,Cu(Ht),un,se),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ye.setValue(U,"center",Y.center),ye.setValue(U,"modelViewMatrix",Y.modelViewMatrix),ye.setValue(U,"normalMatrix",Y.normalMatrix),ye.setValue(U,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Oe=q.uniformsGroups;for(let rn=0,pi=Oe.length;rn<pi;rn++){let Lu=Oe[rn];It.update(Lu,Sn),It.bind(Lu,Sn)}}return Sn}function Pp(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Lp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,F,j){let q=Kt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Kt.get(w.texture).__webglTexture=F,Kt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let j=Kt.get(w);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,j=0){tt=w,$=F,G=j;let q=null,Y=!1,wt=!1;if(w){let Tt=Kt.get(w);if(Tt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(U.FRAMEBUFFER,Tt.__webglFramebuffer),_t.copy(w.viewport),I.copy(w.scissor),Q=w.scissorTest,vt.viewport(_t),vt.scissor(I),vt.setScissorTest(Q),X=-1;return}else if(Tt.__webglFramebuffer===void 0)se.setupRenderTarget(w);else if(Tt.__hasExternalTextures)se.rebindTextures(w,Kt.get(w.texture).__webglTexture,Kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ne=w.depthTexture;if(Tt.__boundDepthTexture!==ne){if(ne!==null&&Kt.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(w)}}let Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(wt=!0);let Yt=Kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?q=Yt[F][j]:q=Yt[F],Y=!0):w.samples>0&&se.useMultisampledRTT(w)===!1?q=Kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[j]:q=Yt,_t.copy(w.viewport),I.copy(w.scissor),Q=w.scissorTest}else _t.copy(Ot).multiplyScalar(lt).round(),I.copy(At).multiplyScalar(lt).round(),Q=Ut;if(j!==0&&(q=P),vt.bindFramebuffer(U.FRAMEBUFFER,q)&&vt.drawBuffers(w,q),vt.viewport(_t),vt.scissor(I),vt.setScissorTest(Q),Y){let Tt=Kt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,j)}else if(wt){let Tt=F;for(let Dt=0;Dt<w.textures.length;Dt++){let Yt=Kt.get(w.textures[Dt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Dt,Yt.__webglTexture,j,Tt)}}else if(w!==null&&j!==0){let Tt=Kt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,j)}X=-1};function Pu(w){let F=Kt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Te.textureFormatReadable(w.format),F.__typeReadable=Te.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,j,q,Y,wt,zt,Tt=0){if(!(w&&w.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Yt=vt.getBoundFramebuffer(U.READ_FRAMEBUFFER);vt.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);try{let ne=w.textures[Tt],ge=ne.format,Vt=ne.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);let de=Pu(ne);if(de.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-q&&j>=0&&j<=w.height-Y&&U.readPixels(F,j,q,Y,gt.convert(ge),gt.convert(Vt),wt)}finally{vt.bindFramebuffer(U.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,F,j,q,Y,wt,zt,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(F>=0&&F<=w.width-q&&j>=0&&j<=w.height-Y){let Yt=vt.getBoundFramebuffer(U.READ_FRAMEBUFFER);vt.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);let ne=w.textures[Tt],ge=ne.format,Vt=ne.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);let de=Pu(ne);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),U.readPixels(F,j,q,Y,gt.convert(ge),gt.convert(Vt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(U.READ_FRAMEBUFFER,Yt);let Ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xf(U,Ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ye),U.deleteSync(Ue),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(w.image.width*q),wt=Math.floor(w.image.height*q),zt=F!==null?F.x:0,Tt=F!==null?F.y:0;se.setTexture2D(w,0),vt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,zt,Tt,Y,wt),vt.unbindTexture()},this.copyTextureToTexture=function(w,F,j=null,q=null,Y=0,wt=0){let zt,Tt,Dt,Yt,ne,ge,Vt,de,Ye,Ue=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(j!==null)zt=j.max.x-j.min.x,Tt=j.max.y-j.min.y,Dt=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,ne=j.min.y,ge=j.isBox3?j.min.z:0;else{let ye=Math.pow(2,-Y);zt=Math.floor(w.width*ye),Tt=Math.floor(w.height*ye),w.isDataArrayTexture?Dt=Ue.depth:w.isData3DTexture?Dt=Math.floor(Ue.depth*ye):Dt=1,Yt=0,ne=0,ge=0}q!==null?(Vt=q.x,de=q.y,Ye=q.z):(Vt=0,de=0,Ye=0);let Ne=gt.convert(F.format),Mn=gt.convert(F.type),Ht;F.isData3DTexture?(se.setTexture3D(F,0),Ht=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(se.setTexture2DArray(F,0),Ht=U.TEXTURE_2D_ARRAY):(se.setTexture2D(F,0),Ht=U.TEXTURE_2D),vt.activeTexture(U.TEXTURE0),vt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let In=vt.getParameter(U.UNPACK_ROW_LENGTH),Ee=vt.getParameter(U.UNPACK_IMAGE_HEIGHT),cs=vt.getParameter(U.UNPACK_SKIP_PIXELS),Sn=vt.getParameter(U.UNPACK_SKIP_ROWS),Va=vt.getParameter(U.UNPACK_SKIP_IMAGES);vt.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,Yt),vt.pixelStorei(U.UNPACK_SKIP_ROWS,ne),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,ge);let Wi=w.isDataArrayTexture||w.isData3DTexture,hs=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let ye=Kt.get(w),un=Kt.get(F),si=Kt.get(ye.__renderTarget),Oe=Kt.get(un.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,si.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let rn=0;rn<Dt;rn++)Wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.get(w).__webglTexture,Y,ge+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,wt,Ye+rn)),U.blitFramebuffer(Yt,ne,Yt+zt,ne+Tt,Vt,de,Vt+zt,de+Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Kt.has(w)){let ye=Kt.get(w),un=Kt.get(F);vt.bindFramebuffer(U.READ_FRAMEBUFFER,z),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let si=0;si<Dt;si++)Wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.__webglTexture,Y,ge+si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,Y),hs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,wt,Ye+si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,wt),Y!==0?U.blitFramebuffer(Yt,ne,Yt+zt,ne+Tt,Vt,de,Vt+zt,de+Tt,U.COLOR_BUFFER_BIT,U.NEAREST):hs?U.copyTexSubImage3D(Ht,wt,Vt,de,Ye+si,Yt,ne,zt,Tt):U.copyTexSubImage2D(Ht,wt,Vt,de,Yt,ne,zt,Tt);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ht,wt,Vt,de,Ye,zt,Tt,Dt,Ne,Mn,Ue.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,wt,Vt,de,Ye,Ue.width,Ue.height,Dt,Ne,Ue.data):U.texSubImage3D(Ht,wt,Vt,de,Ye,zt,Tt,Dt,Ne,Mn,Ue):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,wt,Vt,de,zt,Tt,Ne,Mn,Ue.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,wt,Vt,de,Ue.width,Ue.height,Ne,Ue.data):U.texSubImage2D(U.TEXTURE_2D,wt,Vt,de,zt,Tt,Ne,Mn,Ue);vt.pixelStorei(U.UNPACK_ROW_LENGTH,In),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,cs),vt.pixelStorei(U.UNPACK_SKIP_ROWS,Sn),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,Va),wt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ht),vt.unbindTexture()},this.initRenderTarget=function(w){Kt.get(w).__webglFramebuffer===void 0&&se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?se.setTextureCube(w,0):w.isData3DTexture?se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?se.setTexture2DArray(w,0):se.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){$=0,G=0,tt=null,vt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Sa=new N;function Jn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(t),Sa[n]=0,Sa.normalize();let c=.5*a/(a+o),h=1-Sa.angleTo(i)/l;return Math.sign(Sa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Jl=class i extends Zn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new N,p=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),d[v+0]=Jn(_,c,"z","y",r,n),d[v+1]=1-Jn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-Jn(_,c,"z","y",r,n),d[v+1]=1-Jn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-Jn(_,c,"x","z",r,t),d[v+1]=Jn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Jn(_,c,"x","z",r,t),d[v+1]=1-Jn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Jn(_,c,"x","y",r,t),d[v+1]=1-Jn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=Jn(_,c,"x","y",r,t),d[v+1]=1-Jn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ud(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let m=Nd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Nd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);o.setComponent(f+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var k_=new Float64Array(1),O2=new Int32Array(k_.buffer);var Cn=0,dt=1,k=2,ce=3,Ft=4,Pe=5,Kn=6,ee=7,Le=8,ke=9,z_=10,wa=3,Kl=14,Hd=`
float h1(vec3 p){ p=fract(p*.3183099+vec3(.1,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }`,Ta=Hd,Fd=`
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
  vC=mix(vC,uTint.rgb,uTint.a); vW=w.xyz; vR=(uRoomInv*w).xyz; vN=mat3(uRoomInv)*n; vec4 e=viewMatrix*w; vD=-e.z; gl_Position=projectionMatrix*e; }`,Od=`
precision highp float; varying vec2 vU; varying vec3 vO,vR,vN,vC; varying vec2 vM; varying float vD; varying vec3 vW;
uniform mat4 uRoomInv; uniform vec4 uL[${wa}]; uniform vec3 uLc[${wa}]; uniform vec4 uOc[${Kl}]; uniform vec3 uAmb,uAmbLo,uMoon,uMoonDir,uFogC; uniform vec4 uBox; uniform float uGlow,uFog,uTime,uWarm; ${Hd}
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
    for(int i=0;i<${Kl};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 d=s.xyz-P; float l=length(d); float o=max(0.,.25+.75*dot(N,d/l))*min(1.,s.w*s.w/(l*l)); ao*=1.-.75*o*smoothstep(s.w*.93,s.w*1.25,l); }
    if(uBox.w>.5){ vec3 b=uBox.xyz; float k=.42; ao*=1.-(.5-.5*N.x)*exp(-(b.x-P.x)/k)*.62; ao*=1.-(.5+.5*N.x)*exp(-(b.x+P.x)/k)*.62; ao*=1.-(.5-.5*N.y)*exp(-(b.y-P.y)/k)*.55; ao*=1.-(.5+.5*N.y)*exp(-max(P.y,0.)/k)*.4; ao*=1.-(.5+.5*N.z)*exp(-(b.z+P.z)/k)*.5; ao=max(ao,.06); }
    for(int j=0;j<${wa};j++){ vec3 lc=uLc[j]; if(lc.r+lc.g<=.001) continue; vec3 d=uL[j].xyz-P; float l=length(d); d/=l; float nd=max(0.,(dot(N,d)+wrap)/(1.+wrap)); float a=1./(1.+l*l*uL[j].w); float sh=1.;
      for(int i=0;i<${Kl};i++){ vec4 s=uOc[i]; if(s.w<=0.) continue; vec3 oc=s.xyz-P; float b=dot(oc,d); if(b<0.||b>l) continue; float q=sqrt(max(0.,dot(oc,oc)-b*b))-s.w; float o=1.-smoothstep(-.16*b-.02,.13*b+.03,q); sh*=1.-.8*o*smoothstep(s.w*.95,s.w*1.4,length(oc)); }
      float pool=mix(.42,1.,smoothstep(-.35,.45,d.y)); vec3 H=normalize(d+V); lit+=lc*a*pool*sh*(nd+spec*pow(max(dot(N,H),0.),shin)*2.); if(fuzz>0.) lit+=lc*a*sh*fuzz*.4*pow(clamp(1.-dot(N,V),0.,1.),3.); }
    float up=.5+.5*N.y; vec3 amb=mix(uAmbLo,uAmb,up); float md=max(0.,dot(N,uMoonDir)+.25)/1.25; vec3 rim=uMoon*pow(clamp(1.-dot(N,V),0.,1.),3.)*(.35+fuzz)*max(0.,.4+.6*N.y);
    gl_FragColor=vec4(c*(amb*ao+lit*mix(1.,ao,.55)+uMoon*md*ao)+rim*.25*mix(c,vec3(1.),.3)*ao,1.);
  }
  float f=uFog*(1.-exp(-max(-vW.z-3.,0.)*.04)); f=clamp(f+uFog*.5*exp(-max(vW.y+.4,0.)*1.3)*(.5+.5*vn(vec3(vW.x*.35+uTime*.12,vW.y,vW.z*.4))),0.,.93); gl_FragColor.rgb=mix(gl_FragColor.rgb,uFogC,f);
}`,_r={uTime:{value:0},uMoon:{value:new ie(.05,.085,.11)},uMoonDir:{value:new N(-.5,.6,.62).normalize()},uFogC:{value:new ie(.012,.035,.046)}},Rs=class{constructor({box:t,amb:e=[.03,.045,.06],ambLo:n=[.022,.024,.026],fog:s=0}={}){this.inv=new Ce,this.lamps=Array.from({length:wa},()=>new be(0,0,0,.3)),this.cols=Array.from({length:wa},()=>new ie(0,0,0)),this.occ=Array.from({length:Kl},()=>new be(0,0,0,0)),this.u={..._r,uRoomInv:{value:this.inv},uL:{value:this.lamps},uLc:{value:this.cols},uOc:{value:this.occ},uAmb:{value:new ie(...e)},uAmbLo:{value:new ie(...n)},uBox:{value:t?new be(...t,1):new be(0,0,0,0)},uGlow:{value:1},uFog:{value:s},uWarm:{value:0},uTint:{value:new be(0,0,0,0)}},this.mat=new Fe({vertexShader:Fd,fragmentShader:Od,uniforms:this.u,side:xn}),this.hose=new Fe({vertexShader:Fd,fragmentShader:Od,uniforms:this.u,defines:{HOSE:1},side:xn})}},Bd=i=>{let t=new ie(i);return[t.r,t.g,t.b]},kd=new Ce,Xh=new Nn,zd=new Yn,Me=class{constructor(){this.g=[],this.T=new Ce}in(t=[0,0,0],e=[0,0,0],n=1,s){let r=this.T.clone();return this.T.multiply(new Ce().compose(new N(...t),Xh.setFromEuler(zd.set(...e)).clone(),typeof n=="number"?new N(n,n,n):new N(...n))),s(this),this.T=r,this}add(t,e={},n=1){let{at:s=[0,0,0],rot:r=[0,0,0],sc:a=[1,1,1],c:o="#888",m:l=Cn,k:c,lump:h=0,lf:u=3,seed:f=0}=e,d=t.index?t.toNonIndexed():t;d.deleteAttribute("uv"),typeof a=="number"&&(a=[a,a,a]);let m=d.attributes.position,_=m.count;if(h){let y=d.attributes.normal;for(let C=0;C<_;C++){let A=m.getX(C),D=m.getY(C),B=m.getZ(C),P=h*(Math.sin(A*u*2.1+f)*Math.sin(D*u*1.7+f*2)+Math.sin(B*u*2.3+f*3+A*u));m.setXYZ(C,A+y.getX(C)*P,D+y.getY(C)*P,B+y.getZ(C)*P)}}kd.compose(new N(...s),Xh.setFromEuler(zd.set(...r)),new N(...a)),d.applyMatrix4(kd.premultiply(this.T));let p=new N(n===0?1:0,n===1?1:0,n===2?1:0).applyQuaternion(Xh),g=Math.abs(p.x)>Math.abs(p.y)?Math.abs(p.x)>Math.abs(p.z)?0:2:Math.abs(p.y)>Math.abs(p.z)?1:2,v=new Float32Array(_*3),T=new Float32Array(_*2),[M,E,b]=Bd(o),x=l===dt?g:c??(l===ce?9:l>=Kn&&l<=ee?1.6:0);for(let y=0;y<_;y++)v[y*3]=M,v[y*3+1]=E,v[y*3+2]=b,T[y*2]=l,T[y*2+1]=x;return d.setAttribute("color",new Ze(v,3)),d.setAttribute("aM",new Ze(T,2)),d.attributes.aU||d.setAttribute("aU",new Ze(new Float32Array(_*2),2)),e.paint&&e.paint(d),this.g.push(d),this}box(t,e,n,s={}){let r=Math.min(s.r??.03,t/2.01,e/2.01,n/2.01);return this.add(r>.004?new Jl(t,e,n,1,r):new Zn(t,e,n),s,t>=e&&t>=n?0:e>=n?1:2)}ball(t,e={}){let n=e.q??(t>.25?18:t>.08?12:7);return this.add(new bs(t,n,Math.ceil(n*.7)),e)}cyl(t,e,n,s={}){return this.add(new Oi(t,e,n,s.q??14,s.hs??1,!!s.open),s)}cone(t,e,n={}){return this.add(new Yr(t,e,n.q??12),n)}ring(t,e,n={}){return this.add(new ra(t,e,7,n.q??22,n.arc??6.2832),n)}spin(t,e={}){return this.add(new sa(t.map(n=>new pt(n[0],n[1])),e.q??20),e)}wire(t,e,n={}){return this.add(new aa(new Mi(t.map(s=>new N(...s))),n.seg??t.length*6,e,n.q??6),n)}flat(t,e,n={}){let s=new or(t.map(r=>new pt(r[0],r[1])));return this.add(new ia(s,{depth:e,bevelEnabled:!!n.bev,bevelSize:n.bev||0,bevelThickness:n.bev||0,bevelSegments:2,curveSegments:8}),n)}loft(t,{n:e=120,q:n=40,col:s,stitch:r=26,gauge:a=3,ground:o=null,close:l=!0,at:c=[0,0,0],sc:h=1,rot:u=[0,0,0],x:f=null}){let d=new Mi(t.map(x=>new N(0,x[0],x[1])),!1,"centripetal"),m=new Mi(t.map(x=>new N(x[2],x[3],0)),!1,"centripetal"),_=[],p=[],g=[],v=[],T=0,M=null,E=new N(1,0,0);for(let x=0;x<=e;x++){let y=x/e,C=d.getPoint(y),A=d.getTangent(y),D=new N().crossVectors(E,A).normalize(),B=m.getPoint(y);M&&(T+=C.distanceTo(M)),M=C;let P=Bd(s(T,y)),z=f?f(y):0;for(let H=0;H<=n;H++){let $=H/n*Math.PI*2,G=C.y+Math.sin($)*D.y*B.y,tt=C.z+Math.sin($)*D.z*B.y;if(_.push(z+Math.cos($)*B.x,o===null?G:Math.max(o,G),tt),p.push(H/n*r,T*a),g.push(...P),x<e&&H<n){let X=x*(n+1)+H;v.push(X,X+n+1,X+1,X+1,X+n+1,X+n+2)}}}let b=new an;return b.setAttribute("position",new _e(_,3)),b.setIndex(v),b.computeVertexNormals(),b.setAttribute("aU",new _e(p,2)),b.setAttribute("cc",new _e(g,3)),this.len=T,this.add(b,{at:c,sc:h,rot:u,m:z_,paint:x=>{x.setAttribute("color",x.attributes.cc),x.deleteAttribute("cc")}})}geo(){let t=Ud(this.g);return this.g=[],t}mesh(t){return new Ie(this.geo(),t.mat||t)}},Cs=class{constructor(t,e=48){let n=new Oi(1,1,1,9,14,!0);n.translate(0,.5,0);let s=this.g=new Ms;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("normal",n.attributes.normal),s.setAttribute("aM",new Ze(new Float32Array(n.attributes.position.count*2),2)),this.a=["iA","iB","iC","iK"].map(r=>{let a=new Ni(new Float32Array(e*4),4);return a.setUsage(Eh),s.setAttribute(r,a),a}),this.max=e,this.n=0,this.mesh=new Ie(s,t.hose),this.mesh.frustumCulled=!1}begin(){this.n=0}put(t,e,n,s,r,a,o=k){let l=this.n;if(l>=this.max)return;this.n++;let c=this.a;c[0].setXYZW(l,t.x,t.y,t.z,s),c[1].setXYZW(l,e.x,e.y,e.z,0),c[2].setXYZW(l,n.x,n.y,n.z,r),c[3].setXYZW(l,a.r,a.g,a.b,o)}end(){this.g.instanceCount=this.n;for(let t of this.a)t.needsUpdate=!0}};var Gd={a:[5,"4 4.2 2.6 5.1 .6 3.8 .5 1.2 1.9 -.1 3.5 1 4.1 3.4","4.2 5 4 1.4 4.3 .1 4.9 .2"],b:[5,".7 8.2 .6 4 .7 .1",".7 3.4 2.2 5.1 4.3 4.2 4.4 1.3 2.6 -.2 .7 .8"],c:[4.4,"4 4.3 2.4 5.2 .6 3.8 .5 1.2 2.2 -.2 4.1 .8"],d:[5,"4 3.6 2.4 5 .6 3.9 .4 1.3 1.9 -.1 3.6 .9 4.1 2.6","4.3 8.2 4.1 4 4.4 0"],e:[4.7,".6 2.5 .6 2.5 3.9 3 3.9 3 3.7 5 2 5.3 .5 3.6 .5 1.2 2.2 -.2 4.2 .8"],f:[3.8,"3.7 7.7 2.3 8.5 1.5 7 1.5 3 1.4 0",".2 4.7 3.2 4.9"],g:[5,"4 4.2 2.6 5.1 .6 3.9 .5 1.6 1.9 .4 3.5 1.4 4.1 3.6","4.2 5 4.2 1 4 -2.2 2.2 -3 .5 -2"],h:[5,".7 8.2 .6 4 .6 0",".7 3 2 5 3.8 4.8 4 2.6 4.1 0"],i:[1.9,".9 4.9 .8 2.4 .9 0",".9 6.9 1 7.1"],j:[2.6,"1.8 4.9 1.8 1 1.7 -2 .6 -2.9 -.3 -2.2","1.8 6.9 1.9 7.1"],k:[4.6,".7 8.2 .6 4 .7 0","3.9 4.9 .8 2.2 .8 2.2 4.2 0"],l:[2.1,".9 8.2 .8 4 .9 .7 1.7 .1"],m:[7.4,".7 4.9 .6 2 .6 0",".7 3.1 1.8 5 3.3 4.8 3.6 2.6 3.6 0","3.6 3.1 4.8 5 6.2 4.8 6.5 2.6 6.6 0"],n:[5,".7 4.9 .6 2 .6 0",".7 3 2 5 3.7 4.8 4.1 2.6 4.1 0"],o:[5,"2.6 5.1 .7 4.2 .4 1.5 2.1 -.2 4.2 .9 4.4 3.6 2.8 5.2 2.2 5"],p:[5,".7 4.9 .6 1 .7 -3",".7 3.4 2.2 5.1 4.3 4.2 4.4 1.3 2.6 -.2 .7 .9"],q:[5,"4 4.2 2.6 5.1 .6 3.9 .5 1.3 1.9 0 3.5 1 4.1 3.4","4.2 5 4.1 1 4.2 -3 5 -2.4"],r:[3.8,".7 4.9 .6 2 .6 0",".7 2.8 1.7 4.8 3.4 4.8"],s:[4.2,"3.6 4.5 2.2 5.2 .7 4.3 1.3 3 3.2 2.2 3.7 1 2.2 -.2 .4 .6"],t:[3.7,"1.6 7 1.4 3 1.6 .5 2.6 -.1 3.4 .5",".2 4.8 3.2 5"],u:[5,".7 4.9 .5 2 1.6 -.1 3.4 .7 4.1 2.8","4.2 4.9 4.1 2 4.4 0"],v:[4.6,".4 4.9 2.2 .1 2.2 .1 4.1 5"],w:[6.8,".4 4.9 1.9 .1 1.9 .1 3.3 4 3.3 4 4.8 .1 4.8 .1 6.3 5"],x:[4.5,".5 4.9 4 0","4 5 .4 0"],y:[4.7,".5 4.9 2.4 .9","4.3 5 2.6 .8 1.6 -2 .3 -2.9"],z:[4.5,".6 4.8 .6 4.8 3.9 4.9 3.9 4.9 .5 .1 .5 .1 4.1 .2"],A:[6.2,".3 0 2.9 8.2 2.9 8.2 5.7 0","1.4 2.7 4.8 2.9"],B:[5.6,".8 8 .7 4 .8 0",".8 8 3.5 8.3 4.5 6.6 3.2 4.5 1 4.3","1 4.3 4 4.3 5 2.3 3.6 .1 .8 0"],C:[5.8,"5.2 7.1 3.3 8.4 1 6.8 .5 3.6 1.4 .8 3.5 -.2 5.4 1.1"],D:[6.2,".9 8 .8 4 .8 0",".8 8 3.8 8 5.7 5.4 5.3 2 3 0 .8 0"],E:[5.2,"4.6 8 .9 8 .9 8 .8 4 .8 0 .8 0 4.7 .1",".9 4.2 4 4.3"],F:[5,"4.6 8 .9 8 .9 8 .8 4 .8 0",".9 4.1 3.9 4.2"],G:[6.2,"5.3 7.1 3.4 8.4 1 6.8 .5 3.4 1.6 .4 3.8 -.1 5.4 1.4 5.4 3.6 5.4 3.6 3.4 3.6"],H:[6,".8 8 .8 0","5.1 8.1 5.2 0",".8 4 5.1 4.3"],I:[2,"1 8 .9 4 1 0"],J:[4.6,"3.7 8 3.8 3 3 0 1.4 -.2 .3 1.4"],K:[5.6,".8 8 .8 0","4.8 8 .9 3.6 .9 3.6 5.2 0"],L:[4.8,".9 8 .8 0 .8 0 4.4 .1"],M:[7.4,".7 0 1.2 8 1.2 8 3.7 2.6 3.7 2.6 6.2 8.1 6.2 8.1 6.7 0"],N:[6.2,".8 0 .9 8 .9 8 5.1 .1 5.1 .1 5.3 8.1"],O:[6.6,"3.4 8.3 1 7 .5 3.6 1.8 .2 4.3 .1 6 3 5.6 6.8 3.6 8.4 2.8 8.1"],P:[5.4,".8 0 .8 8 .8 8 3.6 8.4 4.9 6.4 3.6 4 .9 3.7"],Q:[6.6,"3.4 8.3 1 7 .5 3.6 1.8 .2 4.3 .1 6 3 5.6 6.8 3.6 8.4 2.8 8.1","4 2 6.3 -.6"],R:[5.7,".8 0 .8 8 .8 8 3.6 8.4 4.8 6.4 3.6 4.2 .9 4 .9 4 2.4 4 5.2 0"],S:[5.2,"4.5 7.2 2.8 8.4 .9 7 1.4 4.9 3.9 3.7 4.6 1.7 2.8 -.2 .5 1"],T:[5.6,".3 8 5.3 8.1","2.8 8 2.7 0"],U:[6,".8 8 .7 3 2 0 4 -.1 5.2 2.6 5.3 8.1"],V:[5.8,".4 8 2.9 0 2.9 0 5.4 8.1"],W:[8.4,".4 8 2.2 0 2.2 0 4.2 6 4.2 6 6.2 0 6.2 0 8 8.1"],X:[5.6,".6 8 5 0","5 8.1 .4 0"],Y:[5.6,".4 8 2.8 4 2.8 4 5.2 8.1","2.8 4 2.7 0"],Z:[5.4,".6 8 .6 8 4.8 8.1 4.8 8.1 .5 0 .5 0 5 .1"],0:[5.4,"2.8 8.2 .8 6.6 .5 3 1.8 0 3.9 .2 4.9 3.4 4.4 7 2.9 8.3 2.3 8"],1:[3.4,".6 6.4 2.1 8.1 2.1 8.1 2 4 2 0"],2:[5.1,".7 6.6 2.2 8.4 4.2 7.2 3.4 4.4 .5 .1 .5 .1 4.7 .2"],3:[5,".7 7.4 2.6 8.4 4.1 6.6 2.2 4.5 2.2 4.5 4.5 3.6 4.3 .8 2.2 -.2 .5 1"],4:[5.4,"3.6 8 .4 2.7 .4 2.7 5 2.9","3.8 5 3.7 0"],5:[5,"4.3 8 1.1 8 1.1 8 .9 4.6 .9 4.6 3.4 5 4.5 2.8 3 0 .5 .7"],6:[5.1,"4 8 1.4 6 .5 2.6 1.8 0 4 .4 4.4 3 2.6 4.6 .8 3"],7:[5,".5 7.9 .5 7.9 4.6 8 4.6 8 1.8 0"],8:[5.2,"4.2 7 2.6 8.4 1 7 2 4.8 4.2 3 3.8 .5 2 -.1 .6 1.6 2.4 4.2 4.2 6 4.2 7.2"],9:[5.1,"4.3 6 2.8 8.3 .8 7 1 4.6 3 4.2 4.4 6","4.4 7 4.2 3 3 0"],".":[2,".8 .2 1 .3"],",":[2,"1 .4 .9 -.5 .3 -1.5"],"!":[2,"1 8 .9 5 .9 2.6",".9 .2 1 .3"],"?":[4.6,".6 6.8 2.2 8.4 4 7 3.4 5 2 3.8 2 2.6","2 .2 2.1 .3"],"'":[1.7,".9 8.2 .7 6.6"],'"':[3,".8 8.2 .7 6.6","2.1 8.2 2 6.6"],"-":[3.8,".6 3 3.2 3.2"],_:[5,".2 -.6 4.6 -.5"],":":[2,".9 .6 1 .7",".9 3.9 1 4"],";":[2,"1 .4 .9 -.5 .3 -1.5",".9 3.9 1 4"],"/":[4,".3 -.6 3.6 8.2"],"(":[2.8,"2.2 8.6 .8 5.6 .8 2 2.2 -1"],")":[2.8,".5 8.6 1.9 5.6 1.9 2 .5 -1"],"+":[4.8,"2.4 5.4 2.3 1",".4 3.2 4.3 3.3"],"=":[4.8,".5 4.2 4.2 4.3",".5 2 4.2 2.1"],"%":[6.4,"5.4 8 .8 0","1.6 7.8 .5 6.6 1.6 5.4 2.6 6.6 1.6 7.8","4.8 2.8 3.7 1.5 4.8 .2 5.9 1.5 4.8 2.8"],"&":[6,"5.4 0 1.4 5.8 2 8.2 3.6 7.4 3 5 .6 2.4 1.6 0 3.6 .2 5.2 3"]," ":[2.9]},Vd=new Map;function Wd(i){let t=Vd.get(i);if(t)return t;let e=Gd[i]||Gd["-"];return t={w:e[0],s:e.slice(1).map(n=>{let s=n.split(" ").map(Number),r=[];for(let a=0;a<s.length;a+=2)r.push([s[a],s[a+1]]);return r})},Vd.set(i,t),t}var qd=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u2026/g,"...").replace(/[^\x20-\x7e]/g,""),Xd=.55,_n=(i,t)=>{let e=0;for(let n of i)e+=Wd(n).w+Xd;return e*t/8},Ea=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)};function yn(i,t,e,n,s,{color:r="#2b2118",weight:a=1.12,seed:o=1,align:l="left",wobble:c=1}={}){let h=s/8;l==="center"?e-=_n(t,s)/2:l==="right"&&(e-=_n(t,s)),i.fillStyle=i.strokeStyle=r,i.lineCap=i.lineJoin="round";let u=0;for(let f of t){let d=Wd(f),m=o*31+u++*7,_=(Ea(m)-.5)*.5*c,p=(Ea(m+1)-.5)*.07*c,g=1+(Ea(m+2)-.5)*.07*c;d.s.forEach((v,T)=>{let M=v.map(([y,C],A)=>(y=y*g+(Ea(m+A*3+T*17)-.5)*.28*c,C=C*g+_+(Ea(m+A*5+T*13+2)-.5)*.28*c,[e+(y+C*(.05+p))*h,n-(C-y*p)*h])),E=[],b=(y,C)=>[(y[0]+C[0])/2,(y[1]+C[1])/2],x=M[0];E.push(x);for(let y=1;y<M.length-1;y++){let C=b(M[y],M[y+1]),A=M[y];for(let D=1;D<=6;D++){let B=D/6,P=1-B;E.push([P*P*x[0]+2*P*B*A[0]+B*B*C[0],P*P*x[1]+2*P*B*A[1]+B*B*C[1]])}x=C}E.push(M[M.length-1]);for(let y=1;y<E.length;y++){let C=E[y-1],A=E[y],D=Math.max(0,A[1]-C[1])/(Math.hypot(A[0]-C[0],A[1]-C[1])+1e-6),B=y/E.length;i.lineWidth=h*a*(.86+.26*D)*(.9+.2*Math.sin(B*3.14)),i.beginPath(),i.moveTo(C[0],C[1]),i.lineTo(A[0],A[1]),i.stroke()}}),e+=(d.w+Xd)*h}return e}function Yd(i,t,e){let n=[],s="";for(let r of i.split(/\s+/)){let a=s?s+" "+r:r;s&&_n(a,t)>e?(n.push(s),s=r):s=a}if(s&&n.push(s),n.length>1){let r=e*.5,a=e,o=n;for(let l=0;l<7;l++){let c=(r+a)/2,h=[];s="";for(let u of i.split(/\s+/)){let f=s?s+" "+u:u;s&&_n(f,t)>c?(h.push(s),s=u):s=f}h.push(s),h.length<=n.length?(o=h,a=c):r=c}return o}return n}var yr=(i=0,t=0,e=0)=>new N(i,t,e),jl=i=>new ie(i),{sin:$t,cos:cn,abs:Fn,max:fi,min:H_,PI:Je}=Math,oe=(i,t=0,e=1)=>H_(e,fi(t,i)),Gt=(i,t,e)=>i+(t-i)*e,Jt=i=>(i=oe(i),i*i*(3-2*i)),Rt=i=>{let t=$t(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Ql(i,t,e,n,{len:s=.2,w:r=.05,cols:a,m:o=k,from:l=-1,to:c=1,back:h=!1,droop:u=0,seed:f=1,q:d=4}){for(let m=0;m<t;m++){let _=Gt(l,c,(m+.5)/t),p=m*2.39996+Rt(m+f)*.5,g=Math.sqrt(1-_*_),v=cn(p)*g,T=$t(p)*g;if(h&&T>.25-_*.3)continue;let M=yr(v/e[0],_/e[1],T/e[2]).normalize();M.y-=u,M.normalize();let E=yr(v*e[0]+n[0],_*e[1]+n[1],T*e[2]+n[2]).addScaledVector(M,s*.3),b=new Yn().setFromQuaternion(new Nn().setFromUnitVectors(yr(0,1,0),M)),x=.75+Rt(m*3+f)*.5;i.cone(r*x,s*x,{at:E.toArray(),rot:[b.x,b.y,b.z],c:a[m%a.length],m:o,q:d})}}var Zd={juno:{hip:.92,hipW:.13,sh:[.27,.5],arm:.82,armR:[.065,.035],legR:[.035,.03],armC:"#7f96a6",legC:"#c98f55",hand:"wing",foot:"bird",neck:[0,.62,.08],neckLen:.62,eye:{r:.075,at:[.085,.1,.11]},tempo:.8,bounce:.6,body:i=>{i.ball(.4,{at:[0,.24,-.04],sc:[.82,1.12,.86],c:"#8ba1b0",m:k}),i.ball(.32,{at:[0,.22,.1],sc:[.72,1,.7],c:"#dcdcd0",m:k});for(let t=0;t<5;t++)i.box(.1,.03,.46,{at:[(t-2)*.07,.02-Fn(t-2)*.02,-.4],rot:[-.35,(t-2)*-.09,0],c:t%2?"#5d7383":"#6d8494",m:k});i.ring(.17,.075,{at:[0,.6,.05],rot:[1.45,0,0],c:"#7b3b5a",m:ce,k:8}),i.box(.13,.5,.06,{at:[.14,.36,.26],rot:[-.12,0,.16],c:"#7b3b5a",m:ce,k:9})},head:i=>{i.ball(.17,{at:[0,.1,0],sc:[.95,.92,1.15],c:"#e6e4d8",m:k}),i.cone(.062,.56,{at:[0,.06,.42],rot:[Je/2+.06,0,0],c:"#d79a4e",m:Cn,q:10});for(let t of[-1,1])i.wire([[t*.05,.2,-.08],[t*.07,.25,-.25],[t*.1,.16,-.48]],.022,{c:"#3a4a56",m:k});for(let t of[-1,1])i.ring(.098,.012,{at:[t*.085,.1,.175],c:"#c9a15a",m:Ft});i.box(.05,.012,.012,{at:[0,.11,.19],c:"#c9a15a",m:Ft})}},bramble:{hip:.3,hipW:.16,sh:[.32,.38],arm:.5,armR:[.07,.055],legR:[.09,.08],armC:"#d9b48a",legC:"#3f6f78",hand:"paw",handC:"#d9b48a",foot:"boot",footC:"#2f7f8c",neck:[0,.56,.1],eye:{r:.085,at:[.12,.17,.26]},tempo:1.3,bounce:1.4,body:i=>{i.ball(.4,{at:[0,.28,0],sc:[1,.98,.9],c:"#d9b48a",m:k}),i.ball(.41,{at:[0,.2,.02],sc:[1,.72,.92],c:"#3c7f89",m:k});for(let t of[-1,1])i.box(.07,.34,.04,{at:[t*.16,.43,.31],rot:[-.35,0,t*-.08],c:"#3c7f89",m:k}),i.ball(.032,{at:[t*.16,.32,.375],c:"#e2b45c",m:Ft});Ql(i,170,[.4,.42,.38],[0,.32,-.04],{len:.3,w:.042,cols:["#4a3226","#5d4130","#8a6848","#3a271e"],back:!0,from:-.5,to:.95})},head:i=>{i.ball(.3,{at:[0,.12,.06],sc:[1,.92,.95],c:"#e2c39c",m:k}),i.cone(.15,.3,{at:[0,.06,.38],rot:[Je/2,0,0],c:"#e2c39c",m:k,q:14}),i.ball(.065,{at:[0,.075,.53],c:"#1c1614",m:Cn});for(let t of[-1,1])i.ball(.085,{at:[t*.26,.26,.05],sc:[1,1,.5],c:"#b98a66",m:k});Ql(i,150,[.31,.31,.3],[0,.15,0],{len:.3,w:.042,cols:["#4a3226","#5d4130","#8a6848","#3a271e"],back:!0,from:-.6,to:1,seed:7})}},moss:{hip:.22,hipW:.22,sh:[.46,.72],arm:.85,armR:[.1,.085],legR:[.13,.12],armC:"#58783f",legC:"#46642f",hand:"paw",handC:"#6d8f4c",foot:"paw",footC:"#4d6c36",neck:[0,.8,.12],eye:{r:.12,at:[.15,.1,.37]},tempo:.65,bounce:.7,body:i=>{i.ball(.55,{at:[0,.5,0],sc:[1,1.1,.85],c:"#4c6b35",m:k}),Ql(i,210,[.54,.6,.46],[0,.5,0],{len:.3,w:.075,cols:["#5f8042","#4c6b35","#7b9a55","#3e5a2b","#8aa863"],droop:1.5,from:-.85,to:.95,q:5});for(let[t,e,n,s]of[[-.38,.75,.3,1],[-.46,.6,.2,.7],[.42,.35,.35,.8]])i.cyl(.02*s,.025*s,.1*s,{at:[t,e,n],c:"#eadfc4"}),i.ball(.07*s,{at:[t,e+.05*s,n],sc:[1,.6,1],c:"#c98a6a"})},head:i=>{i.ball(.46,{at:[0,.08,-.06],sc:[1,.95,.85],c:"#54753b",m:k}),Ql(i,130,[.45,.43,.38],[0,.1,-.06],{len:.27,w:.07,cols:["#6c8d4a","#54753b","#87a760","#47642f"],droop:1,from:-.2,to:1,seed:4,q:5}),i.ball(.1,{at:[0,-.03,.4],sc:[1.2,.85,.8],c:"#86a35c",m:k}),i.wire([[0,.45,0],[.02,.85,.02],[.12,1.02,.22],[.13,.93,.42]],.02,{c:"#3e5a2b",m:k}),i.ball(.095,{at:[.13,.86,.45],c:"#ffd58a",m:ee,k:3}),i.wire([[-.2,.42,.1],[-.24,.56,.12]],.012,{c:"#87a760"});for(let t=0;t<6;t++)i.ball(.035,{at:[-.24+cn(t*1.047)*.05,.58+$t(t*1.047)*.05,.13],sc:[1,1,.5],c:"#efe9d8"});i.ball(.03,{at:[-.24,.58,.15],c:"#e0ad4d"})}},tuck:{hip:.4,hipW:.18,sh:[.4,.52],arm:.9,armR:[.055,.05],legR:[.055,.05],armC:"#39332f",legC:"#39332f",hand:"paw",handC:"#463f3a",foot:"hoof",footC:"#231f1d",neck:[0,.74,.22],eye:{r:.078,at:[.115,.1,.2]},tempo:.9,bounce:.8,body:i=>{i.ball(.5,{at:[0,.36,0],c:"#e8dcc2",m:k});for(let t=0;t<64;t++){let e=1-2*(t+.5)/64,n=t*2.4,s=Math.sqrt(1-e*e);i.ball(.15+.05*Rt(t),{at:[cn(n)*s*.5,.38+e*.46,$t(n)*s*.44],c:["#efe5cf","#e4d6b8","#f4ecda"][t%3],m:k,q:9})}},head:i=>{i.ball(.2,{at:[0,.06,.06],sc:[.95,1.22,1],c:"#40393a",m:k}),i.ball(.14,{at:[0,-.09,.16],sc:[1,.85,.9],c:"#544a49",m:k}),i.ball(.028,{at:[-.04,-.07,.285],c:"#1a1615"}),i.ball(.028,{at:[.04,-.07,.285],c:"#1a1615"});for(let t of[-1,1])i.ball(.14,{at:[t*.3,.12,0],rot:[0,0,t*-.35],sc:[1.15,.42,.5],c:"#4a4142",m:k});for(let t=0;t<13;t++)i.ball(.1+.03*Rt(t),{at:[cn(t*2.4)*.15*Math.sqrt(t/13),.3+.05*Rt(t+5),$t(t*2.4)*.13*Math.sqrt(t/13)],c:["#efe5cf","#f4ecda"][t%2],m:k,q:9});for(let t of[-1,1])i.ring(.07,.01,{at:[t*.075,-0,.27],c:"#d6a85a",m:Ft})}},pip:{hip:.24,hipW:.11,sh:[.2,.3],arm:.52,armR:[.05,.04],legR:[.06,.05],armC:"#a59aa8",legC:"#a59aa8",hand:"paw",handC:"#e3b9ac",foot:"paw",footC:"#e3b9ac",neck:[0,.46,.02],eye:{r:.072,at:[.1,.13,.17]},tail:"#d9a99c",tempo:1.2,bounce:1.2,body:i=>{i.ball(.27,{at:[0,.2,0],sc:[1,1.12,.92],c:"#a59aa8",m:k}),i.ball(.2,{at:[0,.17,.1],sc:[.9,1.1,.8],c:"#e6dccf",m:k});for(let t of[-1,1])i.cone(.07,.15,{at:[t*.08,.42,.2],rot:[0,0,t*1.57],c:"#2f8f86",m:k});i.ball(.035,{at:[0,.42,.22],c:"#2f8f86",m:k})},head:i=>{i.ball(.21,{at:[0,.11,0],sc:[1.02,.92,1],c:"#b0a5b2",m:k}),i.cone(.12,.24,{at:[0,.06,.24],rot:[Je/2,0,0],c:"#b9aebb",m:k,q:12}),i.ball(.042,{at:[0,.075,.36],c:"#d98577"});for(let t of[-1,1]){i.ball(.27,{at:[t*.29,.36,-.04],sc:[1,1.05,.22],rot:[0,t*-.25,t*-.2],c:"#a59aa8",m:k}),i.ball(.21,{at:[t*.29,.36,.015],sc:[1,1.05,.16],rot:[0,t*-.25,t*-.2],c:"#e0b0a4",m:k});for(let e=0;e<3;e++)i.wire([[t*.05,.06,.3],[t*.2,.04+(e-1)*.06,.3],[t*.3,.02+(e-1)*.1,.26]],.005,{c:"#efe6da",q:3,seg:6})}}},wren:{hip:.24,hipW:.09,sh:[.25,.3],arm:.46,armR:[.07,.035],legR:[.022,.02],armC:"#7d5436",legC:"#c08a55",hand:"wing",foot:"bird",neck:[0,.36,.08],eye:{r:.075,at:[.115,.13,.2]},tempo:1.7,bounce:1.6,body:i=>{i.ball(.32,{at:[0,.2,0],sc:[1,.95,1.02],c:"#8a5d3c",m:k}),i.ball(.27,{at:[0,.16,.1],sc:[.95,.95,.85],c:"#e3cda4",m:k});for(let t=0;t<5;t++)i.box(.075,.42,.03,{at:[(t-2)*.05,.46,-.36+Fn(t-2)*.01],rot:[-.35,0,(t-2)*-.13],c:t%2?"#6b4529":"#9b6c47",m:k});i.ring(.31,.035,{at:[0,.1,0],rot:[Je/2,0,0],c:"#6a4a33",m:dt});for(let t of[-.5,.1,.7])i.box(.1,.13,.06,{at:[$t(t)*.34,.07,cn(t)*.34],rot:[0,t,0],c:"#8a6242",m:dt})},head:i=>{i.ball(.24,{at:[0,.1,0],c:"#8a5d3c",m:k}),i.ball(.17,{at:[0,.02,.1],sc:[1,.8,.8],c:"#e3cda4",m:k}),i.cone(.04,.22,{at:[0,.08,.32],rot:[Je/2,0,0],c:"#3a2f2a",q:8});for(let t of[-1,1])i.wire([[t*.07,.22,.2],[t*.16,.25,.12],[t*.22,.19,-.05]],.022,{c:"#f0dfba",m:k});i.ball(.2,{at:[0,.24,-.02],sc:[1,.6,1],c:"#b9904f",m:dt}),i.cyl(.225,.225,.025,{at:[0,.225,-.01],c:"#a37c40",m:dt}),i.cyl(.018,.024,.08,{at:[0,.38,-.02],c:"#6b4d2b",m:dt})}},fig:{hip:.3,hipW:.1,sh:[.25,.4],arm:.6,armR:[.045,.035],legR:[.035,.03],armC:"#6b4a78",legC:"#4d3557",hand:"paw",handC:"#8a6596",foot:"paw",footC:"#4d3557",neck:[0,.5,.04],eye:{r:.092,at:[.115,.13,.19]},tempo:1.1,bounce:1,upside:!0,body:i=>{i.ball(.3,{at:[0,.24,0],sc:[.95,1.1,.85],c:"#6b4a78",m:k}),i.ball(.2,{at:[0,.2,.12],sc:[.9,1.2,.7],c:"#b795bb",m:k});for(let t of[-1,1])i.flat([[0,.5],[t*.42,.62],[t*.66,.34],[t*.52,.22],[t*.46,-.02],[t*.3,.06],[t*.16,-.12],[0,0]],.015,{at:[0,0,-.2],rot:[0,t*.3,0],c:"#523861",m:k})},head:i=>{i.ball(.25,{at:[0,.12,0],c:"#745182",m:k}),i.ball(.1,{at:[0,.03,.19],sc:[1.1,.8,.9],c:"#a37faa",m:k}),i.ball(.03,{at:[0,.07,.28],c:"#2c1f33"});for(let t of[-1,1])i.cone(.13,.42,{at:[t*.19,.42,-.02],rot:[0,0,t*-.32],sc:[1,1,.5],c:"#6b4a78",m:k}),i.cone(.085,.32,{at:[t*.19,.4,.03],rot:[0,0,t*-.32],sc:[1,1,.3],c:"#c79ab8",m:k}),i.cone(.018,.05,{at:[t*.04,-.04,.25],rot:[Je,0,0],c:"#f4ecd8",q:6});i.ball(.17,{at:[.05,.34,.02],sc:[1.15,.38,1.1],rot:[0,0,-.2],c:"#39505c",m:k}),i.cyl(.01,.012,.06,{at:[.07,.42,.02],c:"#39505c"})}},octo:{hip:.34,hipW:.1,sh:[.27,.22],arm:.75,armR:[.08,.035],legR:[.09,.05],armC:"#cf7f6c",legC:"#c57362",hand:"none",foot:"none",neck:[0,.3,0],eye:{r:.1,at:[.13,.16,.32]},tempo:1,bounce:1.1,octo:!0,body:i=>{i.ball(.3,{at:[0,.1,0],sc:[1.05,.7,1],c:"#cf7f6c",m:k})},head:i=>{i.ball(.4,{at:[0,.28,-.02],sc:[1,1.12,.98],c:"#d98a76",m:k,lump:.012});for(let t=0;t<9;t++)i.ball(.05+.03*Rt(t),{at:[cn(t*2.4)*.3,.5+Rt(t*7)*.12,$t(t*2.4)*.28],sc:[1,.5,1],c:"#e8a793",m:k});i.ring(.05,.018,{at:[0,.03,.37],c:"#b5604f"}),i.cyl(.16,.24,.1,{at:[.1,.72,0],rot:[0,0,-.2],c:"#2e4d57",m:k}),i.cyl(.15,.15,.22,{at:[.13,.84,0],rot:[0,0,-.2],c:"#2e4d57",m:k})}},guinea:{hip:.2,hipW:.13,sh:[.26,.3],arm:.44,armR:[.065,.05],legR:[.075,.065],armC:"#c98f5b",legC:"#c98f5b",hand:"paw",handC:"#efdcc3",foot:"paw",footC:"#efdcc3",neck:[0,.44,.1],eye:{r:.08,at:[.14,.12,.19]},tempo:1.4,bounce:1.3,body:(i,t)=>{let[e,n]=t;i.ball(.34,{at:[0,.24,0],sc:[1,1,.95],c:e,m:k}),i.ball(.3,{at:[0,.2,.09],sc:[.9,1,.85],c:"#f0e2ca",m:k}),i.ball(.2,{at:[.18,.34,-.14],c:n,m:k})},head:(i,t)=>{let[e,n,s]=t;i.ball(.27,{at:[0,.1,.02],sc:[1,.9,1.05],c:e,m:k}),i.ball(.15,{at:[0,.03,.2],sc:[1.05,.85,.8],c:"#f0e2ca",m:k}),i.ball(.035,{at:[0,.08,.315],c:"#8a5448"}),i.box(.07,.07,.02,{at:[0,-.045,.31],c:"#fbf6ea"});for(let r of[-1,1])i.ball(.09,{at:[r*.26,.13,0],sc:[.6,1,1],c:n,m:k});i.ball(.26,{at:[0,.2,-.01],sc:[1,.8,1],c:s,m:Cn}),i.ring(.262,.02,{at:[0,.2,-.01],rot:[Je/2,0,0],c:"#e9e0cc"})}},otter:{hip:.34,hipW:.13,sh:[.25,.52],arm:.56,armR:[.075,.055],legR:[.085,.075],armC:"#76553f",legC:"#6a4b37",hand:"paw",handC:"#5f4331",foot:"paw",footC:"#5f4331",neck:[0,.72,.04],eye:{r:.074,at:[.115,.15,.2]},tail:"#6a4b37",tailR:.1,tempo:1.25,bounce:1.2,body:i=>{i.ball(.31,{at:[0,.3,0],sc:[.95,1.45,.9],c:"#76553f",m:k}),i.ball(.24,{at:[0,.3,.1],sc:[.9,1.5,.8],c:"#d9bd97",m:k});for(let t of[-1,1])i.box(.2,.5,.1,{at:[t*.2,.36,.2],rot:[0,t*.6,0],c:"#4d7c5a",m:k,r:.04});i.box(.1,.12,.05,{at:[.22,.24,.28],rot:[0,.6,0],c:"#3d6449",m:k}).cyl(.012,.012,.2,{at:[.2,.34,.3],rot:[0,0,.2],c:"#c9cfcc",m:Ft}).cyl(.022,.022,.1,{at:[.18,.43,.3],rot:[0,0,.2],c:"#c8543f"})},head:i=>{i.ball(.24,{at:[0,.12,0],sc:[1.08,.92,1],c:"#76553f",m:k}),i.ball(.14,{at:[0,.04,.18],sc:[1.35,.85,.8],c:"#d9bd97",m:k}),i.ball(.045,{at:[0,.1,.29],sc:[1.3,.9,.8],c:"#231a17"});for(let t of[-1,1]){i.ball(.07,{at:[t*.22,.25,-.02],c:"#5f4331",m:k});for(let e=0;e<3;e++)i.wire([[t*.08,.03,.27],[t*.24,.02+(e-1)*.04,.26],[t*.34,-.02+(e-1)*.08,.2]],.005,{c:"#efe6da",q:3,seg:6});i.ring(.075,.022,{at:[t*.085,.3,.15],rot:[-.6,0,0],c:"#b98f4b",m:Ft}).cyl(.07,.07,.015,{at:[t*.085,.3,.152],rot:[.97,0,0],c:"#7fc0b8",m:ee,k:.5})}i.ring(.235,.02,{at:[0,.25,-.02],rot:[Je/2-.35,0,0],c:"#3a2a22",m:k})}},frog:{guest:1,hip:.2,hipW:.17,sh:[.28,.3],arm:.52,armR:[.055,.05],legR:[.08,.06],hand:"paw",foot:"paw",neck:[0,.42,.06],eye:{r:.1,at:[.16,.3,.08]},tempo:1,bounce:1.7,hues:[["#6f9a4e","#e3dfae","#4f7a3a"],["#4f8f7c","#dfe5c6","#356b5c"],["#a89a4a","#efe3b4","#7d7234"]],body:(i,t)=>{i.ball(.34,{at:[0,.2,0],sc:[1,.95,.9],c:t[0],m:k}),i.ball(.27,{at:[0,.17,.11],sc:[.95,.95,.8],c:t[1],m:k})},head:(i,t)=>{i.ball(.3,{at:[0,.1,.02],sc:[1.15,.72,1],c:t[0],m:k}),i.ball(.24,{at:[0,.03,.11],sc:[1.22,.6,.85],c:t[1],m:k}),i.wire([[-.27,.1,.2],[0,.03,.34],[.27,.1,.2]],.014,{c:"#3a4a2c"});for(let e of[-1,1])i.ball(.115,{at:[e*.16,.28,.04],c:t[0],m:k})}},rabbit:{guest:1,hip:.28,hipW:.12,sh:[.23,.36],arm:.5,armR:[.055,.05],legR:[.07,.06],hand:"paw",foot:"paw",neck:[0,.54,.03],eye:{r:.075,at:[.11,.12,.17]},tempo:1.5,bounce:1.6,hues:[["#cbbba6","#f3ead9","#e0aa9f"],["#8c7a70","#e8dccb","#d59b8f"],["#e4dccd","#faf4e8","#e6b3a6"]],body:(i,t)=>{i.ball(.28,{at:[0,.24,0],sc:[1,1.2,.9],c:t[0],m:k}),i.ball(.2,{at:[0,.22,.12],sc:[.9,1.2,.8],c:t[1],m:k}),i.ball(.12,{at:[0,.1,-.28],c:t[1],m:k})},head:(i,t)=>{i.ball(.22,{at:[0,.1,0],c:t[0],m:k}),i.ball(.12,{at:[0,.03,.15],sc:[1.2,.85,.8],c:t[1],m:k}),i.ball(.03,{at:[0,.07,.25],c:t[2]});for(let e of[-1,1])i.ball(.3,{at:[e*.12,.52,-.02],rot:[0,0,e*-.18],sc:[.3,1.1,.2],c:t[0],m:k}),i.ball(.24,{at:[e*.12,.52,.025],rot:[0,0,e*-.18],sc:[.24,1.05,.14],c:t[2],m:k})}},mole:{guest:1,hip:.18,hipW:.13,sh:[.3,.38],arm:.4,armR:[.08,.07],legR:[.08,.07],hand:"paw",handC:"#e3b5a4",foot:"paw",footC:"#e3b5a4",neck:[0,.52,.06],eye:{r:.055,at:[.1,.14,.21]},tempo:.8,bounce:.8,hues:[["#4a474f","#5b5862","#7a4a5c"],["#5a4a44","#6d5b53","#3f6f78"],["#3e4b52","#50606a","#a5593f"]],body:(i,t)=>{i.ball(.36,{at:[0,.26,0],sc:[1,1.12,.92],c:t[0],m:k}),i.ball(.37,{at:[0,.2,.01],sc:[1,.8,.94],c:t[2],m:ce,k:10})},head:(i,t)=>{i.ball(.25,{at:[0,.1,0],c:t[0],m:k}),i.cone(.13,.3,{at:[0,.06,.27],rot:[Je/2,0,0],c:t[1],m:k}),i.ball(.06,{at:[0,.07,.42],c:"#e59a92"});for(let e of[-1,1])i.ring(.075,.012,{at:[e*.1,.14,.25],c:"#c9a15a",m:Ft})}},tortoise:{guest:1,hip:.2,hipW:.15,sh:[.27,.34],arm:.42,armR:[.06,.055],legR:[.085,.08],hand:"paw",foot:"paw",neck:[0,.42,.12],neckLen:.14,eye:{r:.068,at:[.1,.12,.14]},tempo:.55,bounce:.6,hues:[["#8d9a5c","#d9cf9a","#7a5a34"],["#7f8f78","#dcd7b8","#5b4a3f"],["#a39a62","#e4dbb0","#6b6a3a"]],body:(i,t)=>{i.ball(.28,{at:[0,.24,.06],sc:[1,1.15,.7],c:t[1],m:k}),i.ball(.38,{at:[0,.28,-.1],sc:[1,1.1,.8],c:t[2],m:dt});for(let e=0;e<7;e++)i.cyl(.11,.13,.05,{at:[e?cn(e*1.047)*.22:0,.3+(e?$t(e*1.047)*.24:0),-.4+(e?.06:0)],rot:[Je/2,0,0],c:"#a8844e",m:dt,q:6})},head:(i,t)=>{i.ball(.19,{at:[0,.1,.02],sc:[1,.92,1.15],c:t[0],m:k}),i.wire([[-.1,.03,.19],[0,.01,.23],[.1,.03,.19]],.01,{c:"#4a4a30"})}},puffin:{hip:.16,hipW:.1,sh:[.28,.46],arm:.42,armR:[.09,.04],legR:[.04,.035],armC:"#22262b",legC:"#d9793d",hand:"wing",foot:"bird",neck:[0,.7,.03],eye:{r:.062,at:[.12,.12,.17]},tempo:.7,bounce:.8,guest:1,body:i=>{i.ball(.36,{at:[0,.36,0],sc:[.95,1.2,.9],c:"#22262b",m:k}),i.ball(.3,{at:[0,.32,.1],sc:[.9,1.2,.85],c:"#f1ead8",m:k})},head:i=>{i.ball(.24,{at:[0,.1,0],c:"#22262b",m:k}),i.ball(.2,{at:[0,.09,.07],sc:[1.05,.95,.85],c:"#f1ead8",m:k}),i.cone(.13,.26,{at:[0,.07,.32],rot:[Je/2,0,0],sc:[1,.55,1],c:"#dd7a3b"}),i.ring(.1,.02,{at:[0,.07,.25],sc:[.6,1,1],c:"#ecc266"})}}},$d=[(i,t)=>{for(let e of[-1,1])for(let n=0;n<4;n++)i.cyl(.075,.075,.1,{at:[e*.23,t-.1-n*.12,-.04],rot:[0,0,1.57],c:"#efe8d8",m:k});for(let e=0;e<9;e++)i.ball(.1,{at:[(e%3-1)*.14,t-Fn(e%3-1)*.05,(Math.floor(e/3)-1.3)*.13],c:"#f5efe2",m:k,q:8})},(i,t)=>i.cyl(.27,.27,.025,{at:[0,t-.04,0],c:"#23272c",m:k,q:22}).cyl(.17,.16,.3,{at:[0,t+.11,0],c:"#23272c",m:k,q:20}).cyl(.172,.165,.06,{at:[0,t+.01,0],c:"#8f3d34",m:k,q:20}),(i,t)=>i.ball(.2,{at:[0,t-.03,0],sc:[1,.85,1],c:"#4b3a34",m:k}).ring(.21,.035,{at:[0,t-.05,0],rot:[Je/2,0,0],sc:[1.1,1,1],c:"#4b3a34",m:k}),(i,t)=>i.ball(.21,{at:[0,t-.05,-.02],sc:[1,.8,1],c:"#4d9a8f",m:ce,k:12}).ball(.075,{at:[0,t+.14,-.02],c:"#efe3c6",m:k}),(i,t)=>i.ball(.23,{at:[.05,t-.03,0],sc:[1.1,.35,1.1],rot:[0,0,-.25],c:"#7b3b5a",m:k}).cyl(.01,.012,.07,{at:[.07,t+.06,0],c:"#7b3b5a"}),(i,t)=>{i.ball(.03,{at:[.14,t-.03,.1],c:"#e0ad4d"});for(let e=0;e<6;e++)i.ball(.04,{at:[.14+cn(e*1.05)*.055,t-.03+$t(e*1.05)*.055,.09],c:"#e9e0f0"})},(i,t)=>i.cone(.24,.4,{at:[0,t+.1,0],rot:[0,0,-.12],c:"#c8543f",m:Pe}).ball(.05,{at:[.05,t+.3,0],c:"#efe3c6",m:k})],Jd=0,tc=["puffin","frog","rabbit","mole","tortoise","guinea"],Kd={puffin:.33,frog:.3,rabbit:.3,mole:.34,tortoise:.28,guinea:9},G_={otto:"otter",juno:"juno",bramble:"bramble",moss:"moss",tuck:"tuck",pip:"pip",wren:"wren",fig:"fig"},V_={interface:"octo",tester:"guinea",cinema:"rabbit"},W_=0,Yh=(i,t)=>G_[i]||(t==="judge"?tc[W_++%tc.length]:V_[t])||tc[(i.length+i.charCodeAt(0))%tc.length],q_=(i,t)=>i.hues&&i.hues[Math.floor(t*977)%i.hues.length],ec=class{constructor(t,e,n,s=1){let r=this.S={...Zd[t]},a=q_(Zd[t],s)||[["#c98f5b","#5b4030","#3f7d86"],["#6d5344","#e6d5ba","#a4506a"],["#d9bb8c","#8b5a3c","#5b8a55"],["#8d8078","#4b403c","#c27a45"]][Math.floor(s*97)%4];(r.hues||t==="guinea")&&(r.armC=r.legC=a[0],r.handC||=t==="frog"?a[2]:a[1],r.footC||=r.handC),this.hue=a,this.hoses=n,this.seed=s,this.light=e,this.species=t,this.root=new ve,this.body=new ve,this.head=new ve,this.root.add(this.body),this.body.add(this.head);let o=new Me;r.body(o,a),this.body.add(o.mesh(e)),r.head(o,a),r.guest&&Kd[t]&&$d[Jd=(Jd+3)%$d.length](o,Kd[t]),this.head.add(o.mesh(e)),this.eyes=[-1,1].map(f=>{let d=new ve,m=r.eye.r;d.position.set(f*r.eye.at[0],r.eye.at[1],r.eye.at[2]);let _=new Me().ball(m,{c:"#f7f0df",q:14}).mesh(e),p=new Me().ball(m*.56,{c:"#120e0d",q:10}).ball(m*.16,{at:[m*.22,m*.24,m*.46],c:"#fff6e0",m:ee,k:1.1,q:6}).mesh(e),g=new Me;g.add(new bs(m*1.09,14,7,0,Je*2,0,Je/2),{c:this.lidC(),m:k});let v=g.mesh(e);return d.add(_,p,v),this.head.add(d),{g:d,w:_,p,lid:v,s:f,r:m}});let l=r.handC||r.armC;this.hands=[-1,1].map(f=>{let d=new ve;if(o=new Me,r.hand==="paw")o.ball(r.armR[1]*1.55,{c:l,m:k}),o.ball(r.armR[1]*.7,{at:[f*-r.armR[1]*1.2,r.armR[1]*.7,.02],c:l,m:k});else if(r.hand==="wing")for(let m=0;m<3;m++)o.ball(.055,{at:[(m-1)*.04,.05-Fn(m-1)*.02,0],rot:[0,0,(m-1)*-.35],sc:[.55,1.7,.4],c:r.armC,m:k});else o.ball(r.armR[1]*1.02,{c:r.armC,m:k});return d.add(o.mesh(e)),this.root.add(d),d}),this.feet=r.foot==="none"?[]:[-1,1].map(f=>{o=new Me;let d=r.footC||r.legC;if(r.foot==="bird"){for(let _=-1;_<=1;_++)o.wire([[0,.02,0],[_*.07,.018,.15]],.014,{c:d});o.wire([[0,.02,0],[0,.018,-.07]],.013,{c:d})}else r.foot==="boot"?(o.ball(.12,{at:[0,.075,.05],sc:[.9,.65,1.3],c:d,m:Cn}),o.cyl(.1,.1,.14,{at:[0,.14,-.02],c:d,m:Cn})):r.foot==="hoof"?o.cyl(.05,.075,.1,{at:[0,.05,0],c:d}):o.ball(r.legR[1]*1.5,{at:[0,.05,.05],sc:[.95,.6,1.4],c:d,m:k});let m=o.mesh(e);return this.root.add(m),m}),o=new Me().cone(.17,.5,{at:[.05,.2,-.02],rot:[0,0,-.35],c:"#5c7f97",m:ce,k:7,q:14}).ring(.165,.045,{rot:[Je/2,0,0],c:"#dfe3dc",m:k}).ball(.065,{at:[.15,.46,-.02],c:"#dfe3dc",m:k}),this.cap=o.mesh(e);let c={juno:[0,.2,-.02],bramble:[0,.38,.05],moss:[-.1,.46,0],tuck:[0,.38,0],pip:[0,.27,0],wren:[0,.3,0],fig:[0,.33,0],octo:[0,.66,0],guinea:[0,.32,0],puffin:[0,.36,0],otter:[0,.32,0]}[t]||[0,.3,0];this.cap.position.set(...c),this.cap.scale.setScalar(t==="moss"?1.7:t==="octo"?1.5:1.05),this.head.add(this.cap),this.armC=jl(r.armC),this.legC=jl(r.legC),this.tailC=r.tail&&jl(r.tail);let h=r.sh[1]+r.hip,u=(f,d=90,m=14)=>({x:f,v:0,t:f,k:d,z:m});this.q={lx:u(-r.sh[0]),ly:u(h-r.arm*.8),lz:u(.1),rx:u(r.sh[0]),ry:u(h-r.arm*.8),rz:u(.1),hy:u(0,60,11),hp:u(0,60,11),hr:u(0,60,10),lean:u(0,50,9),roll:u(0,50,9),sq:u(0,160,11),dy:u(0,120,14),ex:u(0,200,24),ey:u(0,200,24),lid:u(0,200,24),up:u(0,40,11)},this.x=0,this.z=0,this.y=0,this.yaw=0,this.walk=0,this.walkA=0,this.blinkAt=1,this.wide=0,this.a=yr(),this.b=yr(),this.c=yr(),this.m=new Ce}lidC(){return{R:0,juno:"#b9b8ab",bramble:"#c79f74",moss:"#6c8d4a",tuck:"#5a4f50",pip:"#978c9b",wren:"#6d4a30",fig:"#8a6596",octo:"#c06f5d",guinea:"#a87447",puffin:"#cfc7b4",otter:"#5f4331"}[this.species]||this.hue[0]}move(t,e,n){t.add(this.root),this.root.traverse(s=>{s.isMesh&&s.material.uniforms&&s.material.uniforms.uRoomInv&&(s.material=e.mat)}),this.light=e,this.hoses=n}hand(t,e,n,s){let r=this.S,a=t?1:-1,o=t?"r":"l";this.q[o+"x"].t=a*r.sh[0]+e*r.arm,this.q[o+"y"].t=r.hip+r.sh[1]+n*r.arm+this.q.dy.t*.5,this.q[o+"z"].t=s*r.arm+.05}kick(t,e=0){this.q.sq.v+=t,this.q.dy.v+=e}update(t,e){let n=this.S,s=this.q;for(let b=fi(1,Math.ceil(t/.009)),x=t/b,y=0;y<b;y++)for(let C in s){let A=s[C];A.v+=((A.t-A.x)*A.k-A.v*A.z)*x,A.x+=A.v*x}let r=$t(e*1.7*n.tempo+this.seed*9)*.012,a=oe(s.sq.x+r,-.35,.4),o=oe(s.up.x);this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.yaw,0);let l=this.walkA,c=this.walk,h=Fn($t(c))*.11*l*n.bounce,u=o*Je,f=n.hip+s.dy.x+h;this.body.position.set(0,Gt(f,2.62-n.hip*.2,o),o*-.1),this.body.rotation.set(s.lean.x,0,s.roll.x+$t(c)*.1*l+u),this.body.scale.set(1-a*.55,1+a+(h-.05*l)*.8,1-a*.55),this.body.updateMatrix(),this.m.copy(this.body.matrix);let d=n.neckLen||0;this.head.position.set(n.neck[0],n.neck[1]+d+(d?-Fn(s.hp.x)*.3:0),n.neck[2]+(d?.06+s.hp.x*.45:0)),this.head.rotation.set(s.hp.x-s.lean.x*.6,s.hy.x,s.hr.x-s.roll.x*.5),this.head.scale.set(1+a*.2,1-a*.1,1+a*.2),e>this.blinkAt&&(this.blink=e,this.blinkAt=e+1.6+4*Rt(Math.floor(e*7)+this.seed*50));let m=this.blink?oe(1-Fn(e-this.blink-.07)/.07):0,_=oe(fi(s.lid.x,m)),p=this.wide;for(let b of this.eyes){b.lid.rotation.x=Gt(-1.05-p*.4,1.35,_);let x=oe(s.ex.x,-1,1)*.45,y=oe(s.ey.x,-1,1)*.4;b.p.position.set($t(x)*b.r*.72,$t(y)*b.r*.72,cn(x)*cn(y)*b.r*(.58+p*.16)),b.p.scale.setScalar((1-p*.2)*(_>.9?.4:1)),b.g.scale.setScalar(1+p*.16)}let g=this.hoses,v=this.root.scale.x,T=v===1?g:{put:(b,x,y,C,A,D,B)=>g.put(b,x,y,C*v,A*v,D,B)},M=this.root.matrix.compose(this.root.position,this.root.quaternion,this.root.scale),E=(b,x,y,C,A)=>(b.set(x,y,C),A&&b.applyMatrix4(A),b.applyMatrix4(M));if([-1,1].forEach((b,x)=>{let y=x?"r":"l",C=s[y+"x"].x,A=s[y+"y"].x+h,D=s[y+"z"].x;o>.01&&(C=Gt(C,b*.2,o),A=Gt(A,2.05,o),D=Gt(D,.25,o));let B=E(this.a,b*n.sh[0],n.sh[1],0,this.m).clone(),P=E(this.c,C,A,D).clone(),z=B.distanceTo(P),H=Math.sqrt(fi(0,n.arm*n.arm-z*z))*.75,$=B.clone().add(P).multiplyScalar(.5);$.y-=H*.8,$.x+=b*H*.55*cn(this.yaw),$.z-=H*.2,T.put(B,$,P,n.armR[0],n.armR[1],this.armC),this.hands[x].position.set(C,A,D)}),n.octo)for(let b=0;b<6;b++){let x=b/6*Je*2+.5,y=l*$t(c*2+b*2);T.put(E(this.a,cn(x)*.14,.02,$t(x)*.14,this.m).clone(),E(this.b,cn(x)*.42,.22+.05*$t(e*1.3+b)+y*.1,$t(x)*.38).clone(),E(this.c,cn(x)*.5+.05*$t(e+b*2),.05+fi(0,y)*.1,$t(x)*.42+.12).clone(),.085,.03,this.legC)}else[-1,1].forEach((b,x)=>{let y=c+(x?Je:0),C=b*(n.hipW+.02),A=fi(0,$t(y))*.16*l*n.bounce,D=cn(y)*.15*l,B=this.feet[x],P=Gt(A,2.72,o);B.position.set(C,P,D),B.rotation.x=fi(0,$t(y))*.5*l+o*Je;let z=E(this.a,b*n.hipW,.02,0,this.m).clone(),H=E(this.c,C,P+.05,D).clone(),$=z.distanceTo(H),G=fi(0,n.hip-$)*.8,tt=z.clone().add(H).multiplyScalar(.5);tt.z+=G+.02,tt.x+=b*G*.4,T.put(z,tt,H,n.legR[0],n.legR[1],this.legC)});if(n.neckLen){let b=E(this.a,0,n.neck[1]-.08,.02,this.m).clone(),x=E(this.c,this.head.position.x,this.head.position.y+.06,this.head.position.z,this.m).clone(),y=b.clone().lerp(x,.5);y.z-=.2,T.put(b,y,x,this.species==="juno"?.1:.11,this.species==="juno"?.07:.1,this.species==="juno"?jl("#d3d6cf"):this.armC)}if(this.tailC){let b=E(this.a,0,.05,-.2,this.m).clone(),x=E(this.c,.35+.1*$t(e*1.1),.1+.1*$t(e*1.7),-.5).clone(),y=E(this.b,.1,0,-.6).clone();T.put(b,y,x,n.tailR||.025,n.tailR?.05:.01,this.tailC)}}};function jd(i,t){let e={},n=(s,r)=>{if(t&&!t.includes(s))return;let a=new Me;r(a),e[s]=a.mesh(i),e[s].visible=!1};return n("hammer",s=>s.cyl(.018,.022,.4,{at:[0,.12,0],c:"#a9794a",m:dt}).box(.2,.09,.09,{at:[0,.33,0],c:"#8e9aa0",m:Ft})),n("brush",s=>s.cyl(.014,.018,.34,{at:[0,.08,.06],rot:[.7,0,0],c:"#c79a5e",m:dt}).cone(.03,.1,{at:[0,.24,.2],rot:[.7,0,0],c:"#ffd489",m:ee,k:1.2})),n("needle",s=>s.cyl(.012,.012,.62,{at:[0,.12,.1],rot:[.5,0,.5],c:"#d8c08c",m:dt}).ball(.03,{at:[.15,-.12,-.03],c:"#c8543f"})),n("bow",s=>s.cyl(.012,.012,1.05,{at:[.1,0,.03],rot:[0,0,1.57],c:"#6b3f26",m:dt}).box(1,.008,.02,{at:[.1,-.05,.03],c:"#efe6d2",m:Pe})),n("quill",s=>s.cyl(.008,.014,.4,{at:[.03,.16,0],rot:[.2,0,-.3],c:"#efe6d2"}).ball(.09,{at:[.09,.3,.04],rot:[.2,0,-.3],sc:[.4,1.6,.1],c:"#7b3b5a",m:k})),n("book",s=>{for(let r of[-1,1]){s.box(.27,.36,.03,{at:[r*.13,0,-.02],rot:[0,r*-.35,0],c:"#934f3c",m:k}),s.box(.25,.33,.035,{at:[r*.127,0,.015],rot:[0,r*-.35,0],c:"#f0e4c8",m:Pe});for(let a=0;a<5;a++)s.box(.17,.012,.004,{at:[r*.13,.11-a*.05,.042],rot:[0,r*-.35,0],c:"#94826a",m:Pe,r:0})}}),n("letter",s=>s.box(.3,.22,.012,{c:"#f3e9d0",m:Pe}).flat([[-.15,.11],[.15,.11],[0,-.02]],.004,{at:[0,0,.008],c:"#dccba4",m:Pe}).ball(.028,{at:[0,0,.014],sc:[1,1,.4],c:"#b4483a"})),n("cup",s=>s.cyl(.075,.055,.12,{at:[0,.05,.02],c:"#e6ead9",q:14}).ring(.035,.011,{at:[.095,.05,.02],c:"#e6ead9",q:12}).cyl(.066,.066,.01,{at:[0,.1,.02],c:"#6b3d20"})),n("lens",s=>s.ring(.12,.018,{at:[0,.24,.03],c:"#c9a15a",m:Ft}).cyl(.017,.02,.2,{at:[0,.04,.03],c:"#5a3a25",m:dt})),n("case",s=>s.box(.38,.27,.13,{at:[0,-.17,0],c:"#8a5a3a",m:k,r:.03}).box(.39,.03,.135,{at:[0,-.17,0],c:"#5f3d27"}).ring(.055,.014,{at:[0,-.03,0],c:"#5f3d27",q:12}).box(.03,.28,.137,{at:[-.1,-.17,0],c:"#c9a15a",m:Ft}).box(.03,.28,.137,{at:[.1,-.17,0],c:"#c9a15a",m:Ft})),n("pad",s=>s.box(.42,.25,.05,{c:"#b8413a",r:.03}).box(.425,.06,.052,{at:[0,.04,0],c:"#ecdfc2"}).box(.425,.04,.052,{at:[0,-.05,0],c:"#ecdfc2"}).box(.3,.18,.012,{at:[0,.015,-.028],c:"#9fd6da",m:ee,k:1.6,r:0}).ball(.022,{at:[-.17,-.05,-.03],c:"#e0b04e"}).ball(.022,{at:[.17,-.05,-.03],c:"#c8543f"})),n("driver",s=>s.cyl(.03,.026,.13,{at:[0,0,.02],rot:[1.2,0,0],c:"#c8543f"}).cyl(.01,.01,.22,{at:[0,.06,.17],rot:[1.2,0,0],c:"#c9cfcc",m:Ft})),n("parcel",s=>s.box(.42,.32,.34,{c:"#b98d5a",m:Pe,r:.03}).box(.43,.035,.35,{c:"#a8453a"}).box(.035,.33,.35,{c:"#a8453a"}).ring(.06,.018,{at:[-.06,.19,0],rot:[.3,.4,.5],c:"#a8453a",q:10}).ring(.06,.018,{at:[.06,.19,0],rot:[.3,-.4,-.5],c:"#a8453a",q:10})),e}var X_=i=>{let t=[[0,.1,-.2],[.42,.45,-.1],[.92,-.45,0],[1.42,.25,.05],[2.15,.1,-1.6]],e=[.45,.55,.5,1.15],n=0;for(;n<3&&i>t[n+1][0];)n++;let s=t[n],r=t[n+1],a=oe((i-s[0])/(r[0]-s[0]));return{x:Gt(s[1],r[1],a),y:Gt(s[2],r[2],a)+e[n]*4*a*(1-a),r:i*9}},nn=(i,t)=>$t(i*t*Je*2),Aa={rest(i,t){i.hand(0,-.18,-.82,.16),i.hand(1,.18,-.82,.16),i.q.hp.t=0,i.q.hr.t=.04*nn(t,.13),i.q.lean.t=0,i.q.dy.t=0,i.q.sq.t=0},hammer(i,t){let e=t*1.9%1,n=e<.55?Jt(e/.55):1-Jt((e-.55)/.16);return i.hand(1,.1,Gt(-.5,.62,n),Gt(.85,.35,n)),i.hand(0,.25,-.52,.78),i.q.lean.t=Gt(.34,-.06,n),i.q.hp.t=.3,i.q.ey.t=-.6,i.q.sq.t=Gt(-.1,.08,n),{hit:e>.7&&e<.76,tool:["hammer",1]}},paint(i,t){return i.hand(1,-.22+.12*cn(t*5),-.05+.13*$t(t*6.3),.85),i.hand(0,.28,-.3,.72),i.q.hp.t=.16,i.q.hr.t=.16*$t(t*.7),i.q.lean.t=.12,i.q.ey.t=-.4,{tool:["brush",1]}},knit(i,t){let e=nn(t,2.1);return i.hand(1,-.3+.06*e,-.34+.1*e,.74),i.hand(0,.3+.06*e,-.34-.1*e,.74),i.q.hp.t=.24+.03*e,i.q.hr.t=.1*$t(t*.8),i.q.lean.t=.06,i.q.sq.t=.02*e,i.q.ey.t=-.6,{tool:["needle",2]}},bow(i,t){let e=$t(t*2.6+.7*$t(t*.9));return i.hand(1,-.25+.42*e,-.52,.72),i.hand(0,.12,.42+.16*$t(t*1.3),.5),i.q.hr.t=.2*e,i.q.hp.t=-.05+.07*Fn(e),i.q.roll.t=-.09*e,i.q.lid.t=.6,i.q.sq.t=.05*cn(t*5.2),{tool:["bow",1],eyes:1}},quill(i,t){let e=t*.7%1;return i.hand(1,-.35+.5*e,-.3+.05*nn(t,4),.72),i.hand(0,.1,-.4,.7),i.q.hp.t=.38,i.q.hy.t=-.15+.3*e,i.q.lean.t=.16,i.q.ey.t=-.6,{tool:["quill",1]}},pin(i,t){let e=t*.55%1,n=Jt(oe(e*3));return i.hand(1,Gt(.05,.1,n),Gt(-.3,.55,n),Gt(.4,.72,n)),i.hand(0,-.2,-.5,.3),i.q.hp.t=-.1,i.q.hr.t=e>.5?.2:0,i.q.lean.t=-.03,{tool:["letter",1]}},crank(i,t){let e=t*6.5;return i.hand(1,.28+0*cn(e),-.18+.36*$t(e),.55+.3*cn(e)),i.hand(0,.1,-.4,.5),i.q.lean.t=.16+.1*$t(e),i.q.hp.t=0,i.q.sq.t=.07*$t(e),i.q.ey.t=.3,{}},look(i,t,e){let n=.06*$t(t*1.4);return i.hand(0,.2,.72+n,.52),i.hand(1,-.2,.72+n,.52),i.q.hp.t=-.38,i.q.hr.t=.22*$t(t*.9),i.q.ey.t=.8,i.q.lean.t=-.06,i.q.sq.t=.05,{tool:["picture",3]}},read(i,t){return i.hand(0,.22,-.32,.66),i.hand(1,-.22,-.32,.66),i.q.hp.t=.36,i.q.hy.t=.13*$t(t*2.2),i.q.ex.t=$t(t*2.2),i.q.ey.t=-.5,i.q.lean.t=-.02,{tool:["book",3]}},search(i,t){let e=nn(t,2.3);return i.hand(0,.2,-.75+.3*e,.55+.2*e),i.hand(1,-.2,-.75-.3*e,.55-.2*e),i.q.lean.t=.62,i.q.roll.t=.1*nn(t,1.15),i.q.hp.t=.25,i.q.ey.t=-.8,i.q.sq.t=.05*e,{}},think(i,t){let e=$t(t*.37+i.seed*9);return i.hand(1,-.35,-.02+.03*nn(t,.9),.42),i.hand(0,-.02,-.55,.22),i.q.hr.t=.2*e,i.q.hy.t=.35*$t(t*.23+i.seed*5),i.q.hp.t=-.14,i.q.ex.t=e,i.q.ey.t=.7,i.q.lean.t=-.04,i.q.roll.t=.04*e,i.q.sq.t=0,{}},throw(i,t,e){let n=e<.55?Jt(e/.55):1-Jt((e-.55)/.14)*2;return i.hand(1,.35,.1+.35*Fn(n),Gt(.9,-.45,oe(n*.5+.5))),i.hand(0,0,-.1,.7),i.q.lean.t=-.22*n,i.q.hp.t=-.1,{tool:e<.62?["letter",1]:null}},sip(i,t){let e=(t*.17+i.seed)%1,n=e>.72?$t((e-.72)/.28*Je):0;return i.hand(1,Gt(.02,-.34,n),Gt(-.45,.02,n),.5),i.hand(0,-.08,-.72,.2),i.q.hp.t=-.2*n,i.q.hy.t=.5*$t(t*.5),i.q.lean.t=0,i.q.ey.t=.2,i.q.lid.t=fi(i.q.lid.t,.22+n*.5),{tool:["cup",1]}},nap(i,t){let e=$t(t*1.1);return i.S.upside?(i.q.up.t=1,i.q.lid.t=1,i.q.sq.t=.05*e,i.q.hr.t=.1*$t(t*.5),{nap:1}):(i.q.dy.t=-i.S.hip*1.64,i.hand(0,.12,-.72,.4),i.hand(1,-.12,-.72,.4),i.q.dy.t=-i.S.hip*.82,i.q.lean.t=.1,i.q.roll.t=.1,i.q.hp.t=.5+.07*e,i.q.hr.t=.28,i.q.lid.t=1,i.q.sq.t=-.05+.06*e,{nap:1})},hold(i,t){return i.hand(0,-.12,-.28,.42),i.hand(1,.12,-.28,.42),i.q.hp.t=-.1,i.q.sq.t=-.14,i.q.lean.t=-.05,i.q.roll.t=0,i.q.lid.t=0,{wide:1}},tug(i,t){let e=fi(0,nn(t,.55));return i.hand(0,.14,-.35-.1*e,.8-.2*e),i.hand(1,-.14,-.35-.1*e,.8-.2*e),i.q.lean.t=-.42*e+.1,i.q.sq.t=-.12*e,i.q.hr.t=.2*nn(t,1.1)*e,i.q.hp.t=.1,i.q.lid.t=.5*e,{}},cheer(i,t,e){let n=Fn($t(e*7));return i.hand(0,-.28,.78+.1*n,.12),i.hand(1,.28,.78+.1*n,.12),i.q.dy.t=.34*n,i.q.hp.t=-.25,i.q.sq.t=.14*n-.05,i.q.lean.t=0,{happy:1}},bring(i,t){return i.hand(0,.02,-.18,.8),i.hand(1,-.02,-.18,.8),i.q.lean.t=-.16,i.q.hp.t=.02,i.q.sq.t=.03*nn(t,2),{gift:.3}},wave(i,t,e){let n=nn(t,2.3);return i.hand(1,.26+.26*n,.82,.12),i.hand(0,-.16,-.5,.2),i.q.hp.t=-.12,i.q.hr.t=.16*n,i.q.dy.t=.09*Fn(nn(t,1.15)),i.q.sq.t=.05*n,i.q.lean.t=-.05,{happy:1}},score(i,t){let e=Fn($t(t*3));return i.hand(0,.05,-.12,.78),i.hand(1,-.05,-.12,.78),i.q.lean.t=-.14,i.q.hp.t=-.1,i.q.dy.t=.07*e,i.q.sq.t=.07*e-.03,i.q.hr.t=.12*$t(t*1.7),{happy:1}},aloft(i,t){let e=Fn($t(t*3.4));return i.hand(0,.1,.84,.34),i.hand(1,-.1,.84,.34),i.q.hp.t=-.34,i.q.ey.t=.8,i.q.dy.t=.12*e,i.q.sq.t=.1*e-.04,i.q.hr.t=.12*$t(t*1.7),i.q.lean.t=-.06,{gift:.5,happy:1}},stretch(i,t,e){let n=Jt(oe(e/.9))*(1-Jt(oe((e-1.5)/.5)));return i.hand(0,-.4*n,Gt(-.7,.8,n),.1),i.hand(1,.4*n,Gt(-.7,.8,n),.1),i.q.lid.t=1-Jt(oe((e-1.2)/.6)),i.q.hp.t=-.45*n,i.q.sq.t=.2*n,i.q.lean.t=-.12*n,{}},play(i,t){let e=$t(t*1.3+i.seed*20),n=fi(0,$t(t*.43+i.seed*50)-.75)*4;return i.hand(0,.16+.1*e,-.3+.1*e+.3*n,.7),i.hand(1,-.16+.1*e,-.3-.1*e+.3*n,.7),i.q.roll.t=-.2*e,i.q.hr.t=-.16*e,i.q.hp.t=.24-.3*n,i.q.ey.t=-.6,i.q.lean.t=.08,i.q.dy.t=-.05+.12*n,i.q.sq.t=.05*nn(t,1.4)+.1*n,{tool:["pad",3],pad:e}},fix(i,t){let e=$t(t*8);return i.hand(1,-.12,-.24+.03*e,.82),i.hand(0,.26,-.36,.78),i.q.hp.t=.3,i.q.hr.t=.2*$t(t*1.1),i.q.lean.t=.2,i.q.ey.t=-.5,i.q.lid.t=.25,{tool:["driver",1],hit:Fn(e)>.97}},pull(i,t){let e=t*.75%1,n=e<.4?Jt(e/.4):1-Jt((e-.4)/.5);return i.hand(1,.05,Gt(.95,.3,n),.4),i.hand(0,-.1,Gt(.7,.05,n),.4),i.q.dy.t=-.16*n,i.q.sq.t=-.14*n,i.q.hp.t=-.35,i.q.ey.t=.8,{pulled:n}},bounce(i,t,e){return i.hand(0,-.25,.1+.3*nn(t,1),.1),i.hand(1,.25,.1-.3*nn(t,1),.1),i.q.hp.t=.12,i.q.ey.t=-.5,{}},fumble(i,t,e){let n=X_(e);if(e<2.15)return i.hand(0,oe(n.x-.22,-.6,.5),n.y,.72),i.hand(1,oe(n.x+.22,-.5,.6),n.y,.72),i.q.hy.t=-n.x*.6,i.q.roll.t=-n.x*.35,i.q.lean.t=.15+.25*oe((e-1.6)*3),i.q.ey.t=n.y>0?.8:-.6,{cup:n,wide:1};let s=e-2.15;return i.hand(0,.06,-.5,.5),i.hand(1,-.06,-.5,.5),i.q.hp.t=s<1?.4:-.02,i.q.ey.t=s<1?-.9:0,i.q.lean.t=s<1?.2:0,i.q.sq.t=-.1,i.q.lid.t=s>1.1?.42:0,i.q.hr.t=s>1.1?.14:0,{wide:s<1?1:.1,crash:1}},carry(i,t){return i.hand(0,.1,-.32,.62),i.hand(1,-.1,-.32,.62),i.q.lean.t=-.12,i.q.hp.t=0,{tool:["parcel",3]}},reach(i,t){return i.hand(0,.08,.1,.85),i.hand(1,-.08,.1,.85),i.q.hp.t=-.1,i.q.lean.t=.12,{}},oops(i,t,e){return i.hand(0,.34,.16,.3),i.hand(1,-.34,.16,.3),i.q.hr.t=.16*nn(t,2)*(e<1.4),i.q.hp.t=.2,i.q.sq.t=-.1,i.q.lid.t=0,{wide:.8}},talk(i,t){let e=nn(t,.8);return i.hand(1,.24,-.1+.26*e,.5),i.hand(0,-.1,-.5+.14*nn(t,1.1),.4),i.q.hp.t=-.05+.07*nn(t,1.9),i.q.hr.t=.1*nn(t,.6),i.q.sq.t=.04*nn(t,2.3),{}}};function Qd(i,t){let e=0,n=0;for(let s=0;s+2<i.length;s+=t){let r=i[s],a=i[s+1],o=i[s+2];e++,r>140&&o>140&&a<100&&Math.abs(r-o)<60&&Math.min(r,o)-a>70&&n++}return e?n/e:0}var Z_="varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",$_="varying vec2 u; uniform sampler2D m; uniform float k; uniform vec3 tint; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(pow(c.rgb,vec3(2.2))*k*tint,c.a); }",hn=(i,t,e,n=1)=>new Ie(new An(t,e),new Fe({transparent:!0,side:xn,uniforms:{m:{value:i},k:{value:n},tint:{value:new ie(1,1,1)}},vertexShader:Z_,fragmentShader:$_}));function jn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ui(n);return s.anisotropy=8,s}var Ei=(i,t,e,n="#e9d9b4",s=18,r=6)=>{i.fillStyle=n,i.beginPath(),i.roundRect(r,r,t-r*2,e-r*2,s),i.fill(),i.fillStyle="rgba(120,80,40,.12)";for(let a=0;a<46;a++)i.fillRect(r+Rt(a)*(t-r*2)*.8,r+Rt(a+60)*(e-r*2),t*.18*Rt(a+9),2)};function Zh(i,t,e){let s=_n(i,62),r=t?24:0,a=t?_n(t,62):0,o=Math.max(420,Math.ceil(s+a+r+70)),l=e?172:112,c=jn(o,l,u=>{Ei(u,o,l,"#efdcae",16,5);let f=(o-s-a-r)/2;yn(u,i,f,81,62,{color:"#a8332a",seed:3,weight:1.6}),t&&yn(u,t,f+s+r,81,62,{color:"#2e1c11",seed:8,weight:1.42}),e&&yn(u,e,o/2,146,44,{align:"center",color:"#2e1c11",seed:5,weight:1.36})}),h=hn(c,o/112*.4,l/112*.4,.5);return h.userData.w=o/112*.4,h}function ep(i){let t=jn(256,256,e=>{Ei(e,256,256,"#f4e8cb",26,8),yn(e,i,128,128+(i.length>3?40:52),i.length>3?84:i.length>2?100:120,{align:"center",color:"#a8332a",seed:i.length+4,weight:1.5})});return hn(t,.92,.92)}function np(i){let t=jn(256,84,e=>{Ei(e,256,84,"#f4e8cb",14,5);let n=Math.min(44,9020/_n(i,44));yn(e,i,128,57,n,{align:"center",color:"#3a2416",seed:i.length,weight:1.4})});return hn(t,.68,.223)}function ip(i,t){let e=jn(256,288,n=>{Ei(n,256,288,"#f4e8cb",26,8);let s=i.length>2?104:136;yn(n,i,128,172,s,{align:"center",color:"#a8332a",seed:i.length+4,weight:1.6}),t&&yn(n,t,128,254,Math.min(42,8400/_n(t,42)),{align:"center",color:"#3a2416",weight:1.4})});return hn(e,.8,.9)}var vr=new Map,sp=new la,Ra=window.STUDIO_BASE?new URL(window.STUDIO_BASE,location.href).href:new URL("..",import.meta.url).href,J_=i=>{let t=document.createElement("canvas");t.width=i.width,t.height=i.height;let e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0);let n=e.getImageData(0,0,t.width,t.height).data,s=0;for(let r=0;r<n.length;r+=40)s+=n[r]+n[r+1]+n[r+2];return Qd(n,4)<=4e-4?s/(n.length/40)/765:-1};function K_(i){let t=vr.get(i);if(!t&&(t={t:null,as:1.6,wait:[]},vr.set(i,t),sp.load(Ra+"shots/"+i,e=>{if(t.lum=J_(e.image),t.lum<0){t.wait=null,e.dispose();return}e.anisotropy=4,t.t=e,t.as=e.image.width/e.image.height,t.wait.forEach(n=>n(t)),t.wait=null},void 0,()=>vr.delete(i)),vr.size>60)){let e=vr.keys().next().value;vr.delete(e)}return t}var tp=new Map;function zi(i){let t=tp.get(i);return t||(t={t:null,as:16/9,done:null},t.done=sp.loadAsync(Ra+"best/"+i+".jpg").then(e=>(e.anisotropy=8,t.t=e,t.as=e.image.width/e.image.height,t)).catch(()=>t),tp.set(i,t)),t}var rp=()=>jn(360,260,(i,t,e)=>{i.fillStyle="#e8ecdf";for(let[n,s,r]of[[90,90,62],[165,66,60],[245,78,64],[300,128,52],[268,178,58],[185,190,62],[100,178,60],[56,134,48],[180,130,96]])i.beginPath(),i.arc(n,s,r,0,7),i.fill()}),Is=(i,t)=>{let e=K_(i);e.t?t(e):e.wait&&e.wait.push(t)};var j_=2.1,jh=2.9,fn=1.5,{sin:He,cos:rs,abs:$h,PI:vn,max:ap,min:Sr}=Math,nc=i=>new ie(i),Qh=[{id:"cinema",f:0,s:1,wall:"#5a3440",trim:"#8a5a4a",lamp:"#ffb878"},{id:"tester",f:0,s:-1,wall:"#5e6f62",trim:"#c9bc98",lamp:"#ffc98a"},{id:"studio",f:1,s:1,wall:"#3e6480",trim:"#a9b9b4",lamp:"#ffcf96"},{id:"interface",f:1,s:-1,wall:"#a98d72",trim:"#d8c7a2",lamp:"#ffc890"},{id:"gameplay",f:2,s:1,wall:"#a8674c",trim:"#d2a479",lamp:"#ffca85"},{id:"city",f:2,s:-1,wall:"#3c5a48",trim:"#7d9a72",lamp:"#ffcb80"},{id:"giant",f:3,s:1,wall:"#9a6a68",trim:"#cfa18c",lamp:"#ffc592"},{id:"sound",f:3,s:-1,wall:"#2d6468",trim:"#86a89a",lamp:"#ffc083"},{id:"director",f:4,s:-1,wall:"#5d4a63",trim:"#a08470",lamp:"#ffd09a",w:2.15,h:3.05}],br=(i,t,e,n,s,r,a="#8a6038")=>{i.box(n,.07,s,{at:[t,r-.035,e],c:a,m:dt,r:.025});for(let[o,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.cyl(.04,.03,r-.06,{at:[t+o*(n/2-.08),(r-.06)/2,e+l*(s/2-.08)],c:a,m:dt,q:8})},Ps=(i,t,e,n,s=1,r=0,a=Kn)=>{let o=.2*s*(1+.3*Rt(r)),l=.2*s*(1+.8*Rt(r+3)),c=.18*s,h=["#c4b79a","#8c9a94","#b98a6c","#7f8f9c","#a99c7e","#9a7a6a"][r%6];if(i.box(o,l,c,{at:[t,e+l/2,n],c:h,r:.012*s}),i.flat([[-o*.6,0],[o*.6,0],[0,o*.62]],c*1.15,{at:[t,e+l,n-c*.575],c:["#5a4a4f","#43565e","#6d4b40"][r%3],m:ke}),a)for(let u of[-1,1])i.box(o*.2,l*.26,.012,{at:[t+u*o*.22,e+l*.55,n+c/2+.003],c:"#ffc873",m:a,k:1.7,r:0});return l},Ca=(i,t,e,n,s=.3)=>i.box(n,.05,s,{at:[t,e,-fn+s/2],c:"#7a5433",m:dt,r:.015}).box(.04,.14,s*.7,{at:[t-n*.4,e-.09,-fn+s*.35],c:"#6a4628",m:dt}).box(.04,.14,s*.7,{at:[t+n*.4,e-.09,-fn+s*.35],c:"#6a4628",m:dt}),Mr=(i,t,e,n,s)=>s.forEach((r,a)=>i.cyl(n*(1-a*.2),n*(1-a*.2),.025,{at:[t,.012+a*.006,e],sc:[1,1,.62],c:r,m:k,q:26})),Jh=(i,t,e,n,s,r="#b8c0bd",a=6)=>{let o=[];for(let l=0;l<=a*10;l++){let c=l/10*2*vn;o.push([t+rs(c)*n,l/(a*10)*s,e+He(c)*n])}i.wire(o,n*.16,{c:r,m:Ft,seg:a*12,q:5})},ic=(i,t,e,n,s,r)=>{i.ball(s,{at:[t,e,n],c:r,m:ce,k:12});for(let a=0;a<3;a++)i.ring(s*.98,s*.07,{at:[t,e,n],rot:[a,a*1.3,.4],c:r,m:k,q:16})},Kh,wr=()=>{if(Kh)return Kh;let i=document.createElement("canvas");i.width=160,i.height=100;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,100);e.addColorStop(0,"#0d2433"),e.addColorStop(1,"#2a5566"),t.fillStyle=e,t.fillRect(0,0,160,100),t.fillStyle="#eceacf",t.beginPath(),t.arc(118,28,14,0,7),t.fill(),t.fillStyle="#0a1a25";for(let n=0;n<12;n++)t.fillRect(n*14,62-n*5%17,13,50);t.fillStyle="#ffc266";for(let n=0;n<12;n+=2)t.fillRect(n*14+4,74,4,6);return Kh=new Ui(i)},Q_={gameplay(i,t,e,n){t.th=.44,br(i,e(1.3),.3,1.3,1.15,.42),i.box(1.3,.12,1.15,{at:[e(1.3),.47,.3],c:"#94683d",m:dt}),i.box(1.16,.1,1.01,{at:[e(1.3),.5,.3],c:"#d9bd86",m:k}),t.pop=[];for(let s=0;s<9;s++){let r=new Me;Ps(r,0,0,0,1.05,s);let a=r.mesh(t.light);a.position.set(e(1.3)+(s%3-1)*.36,.55,.3+(Math.floor(s/3)-1)*.32),t.group.add(a),t.pop.push(a)}Jh(i,e(-.55),-1.1,.17,.75,"#c06a4a"),Jh(i,e(-.15),-1.2,.12,.5,"#5f9aa0",5),Jh(i,e(-.9),-1.25,.1,.95,"#d3b25d",8),Ca(i,e(.9),1.75,1.7);for(let s=0;s<4;s++)i.ball(.1+.03*(s%2),{at:[e(.3+s*.38),1.88,-1.32],c:["#c06a4a","#5f9aa0","#d3b25d","#7c5a86"][s],m:k});i.cone(.12,.24,{at:[e(1.62),1.9,-1.32],c:"#8a9f62",m:k});for(let s=0;s<6;s++){let r=e(1.75-s*.36),a=2.42+.14*He(s*1.4);i.ball(.085,{at:[r,a,-1.49],sc:[.8,1.25,.12],rot:[0,0,n*.9],c:"#efd3a8",m:Cn});for(let o=0;o<4;o++)i.ball(.022,{at:[r+n*(.09+.008*o),a+(o-1.5)*.045+.02,-1.49],sc:[1,1,.2],c:"#efd3a8"})}for(let s=0;s<4;s++)i.cyl(.24-.012*s,.27,.09,{at:[e(.45-s*.58),.045,1.02],c:["#8f9a93","#a3a594","#7f8d8b","#9c9c8d"][s],m:ke,q:9});t.dyn.push((s,r,a)=>{a&&a.hit&&(t.popT=s,t.popI=Math.floor(Rt(s)*9)),t.pop.forEach((o,l)=>{let c=s-(t.popT??-9)-$h(l-(t.popI||0))*.05,h=c>0&&c<1.4?Math.exp(-c*4)*rs(c*26)*.5:0;o.scale.set(1+h*.5,1-h,1+h*.5)})})},city(i,t,e,n){t.th=.62,br(i,e(1.35),.3,1.1,.9,.6,"#6d5a3a"),t.tiny=[];for(let r=0;r<3;r++)Ps(i,e(1+r*.36),.6,.08+.1*(r%2),1.35,r+2);{let r=new Me;Ps(r,0,0,0,1.7,4),t.model=r.mesh(t.light),t.model.position.set(e(1),.6,.5),t.group.add(t.model)}i.cyl(.06,.05,.1,{at:[e(1.75),.65,.6],c:"#7a8f94"}),i.cyl(.052,.052,.012,{at:[e(1.75),.7,.6],c:"#ffd489",m:Kn,k:1.2}),Ca(i,e(.95),1.55,1.9),Ca(i,e(.75),2.15,1.5);for(let r=0;r<7;r++)Ps(i,e(.15+r*.28),1.58,-1.32,1.1,r);for(let r=0;r<5;r++)Ps(i,e(.2+r*.29),2.18,-1.32,1,r+9);let s=[[1.75,2,.7,.15,"#ffc46b"],[.45,2.32,.85,.12,"#ffdc9a"],[-.35,2.12,-.5,.17,"#ffb25e"],[-1.05,2.35,.5,.11,"#ffe0a0"],[1.1,2.42,-.4,.1,"#ffd083"],[-1.6,1.85,-.95,.14,"#ffc06a"]];t.lampM=[];for(let[r,a,o,l,c]of s){let h=new Me;h.cyl(.006,.006,jh-a,{at:[e(r),(jh+a)/2,o],c:"#2b2a24",q:4}),h.ball(l,{at:[e(r),a,o],sc:[1,1.1,1],c,m:Kn,k:1.5});for(let f of[-1,0,1])h.ring(l*Math.sqrt(1-f*f*.3),.008,{at:[e(r),a+f*l*.6,o],rot:[vn/2,0,0],c:"#8a6a3a",q:14});h.cyl(l*.4,l*.4,.03,{at:[e(r),a+l*1.08,o],c:"#40382c"});let u=h.mesh(t.light);u.material=u.material.clone(),u.material.uniforms={...t.light.u,uGlow:{value:1}},t.group.add(u),t.lampM.push(u)}i.cyl(.012,.012,1.5,{at:[e(-.75),2.2,.35],c:"#cbb58a",m:k,q:5}),i.ball(.06,{at:[e(-.75),1.45,.35],c:"#c8543f",m:k}),t.dyn.push((r,a,o)=>t.lampM.forEach((l,c)=>{let h=o&&o.pulling?.5+.5*Math.sign(He(r*4.7-c*1.05)):1;l.material.uniforms.uGlow.value+=(t.light.u.uGlow.value*(.12+.95*h)-l.material.uniforms.uGlow.value)*Sr(1,a*14)}));for(let r=0;r<26;r++){let a=e(-1.95+.1*Rt(r)),o=2.8-r*.1,l=-1.35+.3*Rt(r+4);i.ball(.1,{at:[a+n*.06*He(r*2),o,l],rot:[Rt(r)*3,Rt(r+1)*3,.6],sc:[1.3,.2,.7],c:["#5f8042","#7b9a55","#48692f"][r%3],m:k,q:8})}for(let r=0;r<9;r++){let a=-1.1+r*.27;i.wire([[e(-1.35),.28,-.95],[e(-1.35)+He(a)*.28,.75,-.9+.1*(r%3)],[e(-1.35)+He(a)*.62,.72-$h(a)*.2,-.8+.16*(r%3)]],.022,{c:["#5f8042","#7b9a55"][r%2],m:k})}i.cyl(.2,.15,.3,{at:[e(-1.35),.15,-.95],c:"#a86a4a"}),Mr(i,e(-.1),.5,.8,["#4d6c36","#6d8f4c","#4d6c36"])},giant(i,t,e,n){t.th=0,i.box(.95,.3,.85,{at:[e(.75),.25,-.35],c:"#4f6d74",m:k,r:.1}),i.box(1,1.05,.25,{at:[e(.75),.72,-.8],rot:[-.12,0,0],c:"#56767d",m:k,r:.12});for(let r of[-1,1])i.box(.2,.4,.85,{at:[e(.75)+r*.5,.42,-.35],c:"#56767d",m:k,r:.09});let s=[["#b8413a",1.75,.22,.85,.24],["#ecdfc2",1.42,.17,1.05,.18],["#b8413a",1.05,.14,1.15,.15],["#ecdfc2",1.85,.15,.35,.16],["#d2a33c",1.6,.52,.8,.15]];for(let[r,a,o,l,c]of s)ic(i,e(a),o,l,c,r);i.cyl(.36,.28,.3,{at:[e(-1.6),.15,1],c:"#a27a4c",m:dt});for(let r=0;r<6;r++)ic(i,e(-1.6)+rs(r*1.05)*.19,.34+.06*(r%2),1+He(r*1.05)*.19,.14,["#b8413a","#ecdfc2","#d2a33c","#4a6a78","#b8413a","#ecdfc2"][r]);Ca(i,e(-.12),1.85,1);for(let r=0;r<4;r++)ic(i,e(-.47+r*.235),1.99,-1.33,.11,["#b8413a","#ecdfc2","#d2a33c","#4a6a78"][r]);i.ball(.32,{at:[e(1.1),2.05,-1.48],sc:[1,1.2,.12],c:"#d8b48c",m:k}),i.ball(.12,{at:[e(1.1),2,-1.42],c:"#cf9a78",m:k});for(let r of[-1,1])i.ball(.035,{at:[e(1.1)+r*.13,2.13,-1.43],c:"#2a211c"});i.ball(.34,{at:[e(1.1),2.33,-1.48],sc:[1,.5,.14],c:"#5a3a28",m:k}),i.ring(.44,.035,{at:[e(1.1),2.1,-1.47],sc:[1,1.15,1],c:"#b88a4c",m:dt});{let r=e(-.95),a=new Me;a.ring(.36,.035,{c:"#8a6038",m:dt,q:26}).ball(.05,{c:"#b98f4b",m:Ft});for(let o=0;o<8;o++)a.cyl(.012,.012,.7,{rot:[0,0,o*vn/8],c:"#a77c48",m:dt,q:5});t.wheel=a.mesh(t.light),t.wheel.position.set(r,.62,-.25),t.group.add(t.wheel),i.box(.9,.06,.2,{at:[r+n*-.1,.2,-.25],rot:[0,0,n*.1],c:"#6d4a2e",m:dt});for(let o of[-1,1])i.cyl(.025,.02,.62,{at:[r,.32,-.25+o*.1],c:"#6d4a2e",m:dt}).cyl(.02,.02,.24,{at:[r+o*.35,.1,-.25],c:"#6d4a2e",m:dt});ic(i,r-n*-.42,.42,-.25,.09,"#ecdfc2"),t.dyn.push((o,l,c)=>{t.wv=Gt(t.wv||0,c&&c.cranking?9:0,Sr(1,l*4)),t.wheel.rotation.z-=n*t.wv*l})}Mr(i,e(.3),.55,.95,["#7b3b5a","#cfa18c","#7b3b5a"])},sound(i,t,e,n){t.th=0;for(let[o,l]of[[1.35,6],[1.98,6]]){Ca(i,e(.65),o,2.3);for(let c=0;c<l;c++){let h=e(-.3+c*.38);i.cyl(.1,.1,.24,{at:[h,o+.145,-1.32],c:["#6fb3a6","#e0b36a","#8fa9c9","#c98f8a","#a8c27a","#b59acb"][(c+(o>1.5?2:0))%6],m:Kn,k:.75}),i.cyl(.085,.085,.05,{at:[h,o+.29,-1.32],c:"#b18a52",m:dt}),i.box(.1,.06,.01,{at:[h,o+.12,-1.215],c:"#f0e4c8",m:Pe})}}let s=e(-.75);br(i,s,-.95,.6,.55,.62),i.box(.42,.14,.4,{at:[s,.7,-.95],c:"#6b3f26",m:dt});{let o=new Me;o.spin([[.03,0],[.05,.15],[.09,.3],[.2,.45],[.4,.58]],{rot:[.95,0,0],c:"#cf9f4e",m:Ft,q:26}),t.horn=o.mesh(t.light),t.horn.position.set(s,.82,-1.1),t.group.add(t.horn),t.dyn.push((l,c,h)=>{let u=h&&h.cranking?1:0;t.horn.scale.setScalar(1+u*.13*He(l*13)),t.horn.rotation.z=u*.08*He(l*6.5)})}i.cyl(.15,.15,.015,{at:[s,.78,-.9],c:"#1b1b1d"});let r=new Me,a=[];r.ball(.4,{at:[0,.48,0],sc:[1,.95,.45],c:"#a5592f",m:dt}).ball(.3,{at:[0,.95,0],sc:[1,.85,.5],c:"#a5592f",m:dt}).cyl(.05,.06,1.05,{at:[0,1.6,.06],c:"#4a2a1c",m:dt}).ball(.09,{at:[0,2.15,.02],c:"#6b3a22",m:dt}).box(.12,.3,.03,{at:[0,.42,.2],c:"#2b1b14"}).box(.22,.04,.05,{at:[0,.66,.2],c:"#d9b27a",m:dt}).cyl(.02,.02,.16,{at:[0,.05,0],c:"#999",m:Ft});for(let o of[-1,1])r.box(.02,.2,.02,{at:[o*.2,.62,.17],rot:[0,0,o*.2],c:"#2b1b14"});for(let o=0;o<4;o++)r.cyl(.005,.005,1.62,{at:[(o-1.5)*.025,1.22,.15],rot:[-.05,0,0],c:"#f0e6cf",q:4});for(let o of[-1,1])r.ball(.035,{at:[o*.1,2.12,.02],c:"#d9b27a"});t.bass=r.mesh(t.light),t.bass.position.set(e(.85),0,.28),t.group.add(t.bass),t.dyn.push((o,l,c)=>{let h=c&&c.playing?1:0;t.bass.rotation.set(-.1,-n*.55,n*.12+h*.05*He(o*2.6),"YXZ"),t.bass.scale.set(1,1+h*.02*He(o*15),1)}),Mr(i,e(.3),.4,.95,["#1f4a4e","#c07a4a","#1f4a4e","#d9b27a"]),i.cyl(.2,.22,.3,{at:[e(.28),.15,.1],c:"#7a4a2c",m:dt})},studio(i,t,e,n){t.th=.5,br(i,e(1.3),.25,1.3,1,.48);{let s=new Me;s.box(.5,1.05,.3,{at:[0,.53,0],c:"#6a5a50",m:Le,r:.01});for(let r=0;r<4;r++)for(let a of[-1,1])s.box(.2,.19,.04,{at:[a*.12,.16+r*.25,.145],c:["#ffbf73","#f7a35e","#ffd08a","#8fc0a8"][(r*2+(a>0))%4],m:Kn,k:.9,r:0}),s.ball(.03,{at:[a*.12+.03,.1+r*.25,.17],c:"#33251f"});s.box(.26,.24,.28,{at:[.12,1.16,0],c:"#6a5a50",m:Le}),s.flat([[-.17,0],[.17,0],[0,.24]],.34,{at:[.12,1.27,-.17],c:"#43565e",m:ke}),t.model=s.mesh(t.light),t.model.position.set(e(1.35),.48,.15),t.model.rotation.y=n*.5,t.group.add(t.model)}i.box(1.5,.95,.02,{at:[e(.85),1.85,-1.485],c:"#27506e",m:Pe});for(let s=0;s<7;s++)i.box(s%2?.02:.5,s%2?.55:.02,.01,{at:[e(.85)+(s%2?(s-3)*.125:0),s%2?1.8:1.52+s*.1,-1.47],c:"#d5e4e6",m:Pe,r:0});i.flat([[-.3,0],[.3,0],[0,.22]],.01,{at:[e(.85),2.08,-1.475],c:"#4d7b98",m:Pe});{let s=new Me;s.cyl(.075,.075,1.9,{at:[0,1,0],c:"#b98f4b",m:Ft}).cyl(.1,.1,.1,{at:[0,.35,0],c:"#8b6632",m:Ft}).cyl(.055,.075,.28,{at:[0,.08,.12],rot:[vn/2,0,0],c:"#b98f4b",m:Ft}).box(.5,.05,.05,{at:[0,.04,0],c:"#5a3a25",m:dt}).ball(.11,{at:[0,.05,0],c:"#b98f4b",m:Ft}),t.scope=s.mesh(t.light),t.scope.position.set(e(-.75),1,.35),t.group.add(t.scope),t.dyn.push((r,a,o)=>{let l=o&&o.scoping?1:0;t.scopeY=Gt(t.scopeY??1.7,l?.62:1.55,1-Math.exp(-a*5)),t.scope.position.y=t.scopeY,t.scope.rotation.y=l?.5*He(r*.8):.1*He(r*.3)})}for(let s=0;s<5;s++)i.box(.05+.02*(s%2),.5+.1*(s%3),.05,{at:[e(1.85)+n*s*.09,.3,-1.3],rot:[.12,0,.05*s],c:["#c49a62","#a77c48","#d6b27c"][s%3],m:dt});i.cyl(.13,.1,.22,{at:[e(-.05),.11,-1.2],c:"#7f8d92",m:Ft});for(let s=0;s<4;s++)i.cyl(.014,.014,.4,{at:[e(-.05)+(s-1.5)*.05,.3,-1.2],rot:[0,0,(s-1.5)*.15],c:"#c49a62",m:dt});i.box(.55,.22,.5,{at:[e(.4),.11,.3],c:"#94683d",m:dt}),t.lift=.22;for(let s=0;s<14;s++)i.ring(.03,.012,{at:[e(.6+Rt(s)*1.2),.015,.85+Rt(s+3)*.5],rot:[vn/2+Rt(s),0,0],c:"#d6b27c",q:7})},interface(i,t,e,n){t.th=.5,br(i,e(1.3),.3,1.2,.9,.5,"#7a5a44");let s=(r,a,o)=>{r.box(.2,.22,.16,{at:[0,.24,0],c:a,m:Ft,r:.025}).box(.17,.14,.15,{at:[0,.43,0],c:"#c9cfcc",m:Ft,r:.025}).cyl(.008,.008,.09,{at:[0,.54,0],c:"#8b6632"}).ball(.022,{at:[0,.59,0],c:"#ffb46a",m:Kn,k:2.5});for(let l of[-1,1])r.ball(.027,{at:[l*.04,.44,.078],c:"#ffe0a0",m:Kn,k:2}).cyl(.018,.018,.16,{at:[l*.13,.23,.02],rot:[.4,0,0],c:"#8d989b",m:Ft}).box(.075,.13,.13,{at:[l*.055,.065,.015],c:l>0?"#b8352c":"#ecdfc2",m:k,r:.02});r.ring(.045,.012,{at:[0,.26,-.13],c:"#c9a15a",m:Ft,q:12})};t.bots=[],["#4d9a8f","#c8543f","#e0b04e","#7c6aa8","#5f9aa0"].forEach((r,a)=>{let o=new Me;s(o,r);let l=o.mesh(t.light);t.group.add(l),t.bots.push(l)});{let r=new Me;s(r,"#8d989b"),t.model=r.mesh(t.light),t.model.position.set(e(1),.5,.45),t.model.scale.setScalar(1.35),t.model.rotation.y=n*.5,t.group.add(t.model)}t.dyn.push((r,a,o)=>{let l=o&&(o.busy||o.cranking);t.bt=(t.bt||0)+a*(l?1:0),t.bots.forEach((c,h)=>{let u=(t.bt*.16+h*.2)%1,f=Gt(1.8,-1.75,u);c.position.set(e(f),l?$h(He(t.bt*7+h))*.05:0,.95+.22*(h%2)),c.rotation.set(0,n*(vn/2)*.8,l?.16*He(t.bt*7+h):0),c.scale.setScalar(1.05)})});for(let r=0;r<15;r++){let a=["#e07a56","#66b6a6","#f0c35e","#9a88c9","#e9e0c8"][Math.floor(Rt(r*5)*5)],o=e(.15+r%5*.36),l=1.42+Math.floor(r/5)*.4;i.box(.27,.27,.05,{at:[o,l,-1.47],c:"#6b4a34",m:dt}),i.ball(.09,{at:[o,l,-1.44],sc:[1,1,.5],c:a,m:r%2?Kn:Cn,k:1})}for(let r=0;r<5;r++)i.ring(.09+.03*(r%2),.025,{at:[e(1.75)-.02*r,.3+.1*r,-1.35],rot:[.2,.4*r,0],c:["#b98f4b","#8d989b"][r%2],m:Ft,q:14});i.box(.7,.32,.45,{at:[e(1.5),.16,-1.2],c:"#7a5433",m:dt}),Mr(i,e(-.2),.35,.85,["#6b4a34","#d9c9a5","#c8816a"])},cinema(i,t,e,n){t.th=0;for(let s=0;s<9;s++)i.cyl(.13,.16,2.75,{at:[e(1.95-s*.19),1.42,-1.36+.05*(s%2)],c:s%2?"#7c2f3a":"#69252f",m:k,q:9});i.box(1.95,.22,.2,{at:[e(1.12),2.72,-1.3],c:"#c39a52",m:k,r:.06});for(let s=0;s<9;s++)i.ball(.09,{at:[e(1.98-s*.19),2.58,-1.22],sc:[1,.8,.4],c:"#c39a52",m:k});{let s=new Me;for(let a=0;a<3;a++){let o=a*2.09+.5;s.wire([[0,.95,0],[rs(o)*.32,0,He(o)*.32]],.025,{c:"#8a6038",m:dt,seg:2})}s.box(.26,.3,.46,{at:[0,1.12,0],c:"#3a4348",m:Ft}).cyl(.08,.1,.2,{at:[0,1.12,.32],rot:[vn/2,0,0],c:"#b98f4b",m:Ft}).cyl(.07,.07,.02,{at:[0,1.12,.43],rot:[vn/2,0,0],c:"#86b0b4",m:Kn,k:.8});let r=s.mesh(t.light);r.position.set(e(.95),0,.4),r.rotation.y=-n*.75,t.group.add(r),t.cam=r,t.reels=[-.13,.13].map(a=>{let o=new Me;o.ring(.15,.025,{c:"#59656a",m:Ft}).ring(.05,.02,{c:"#59656a",m:Ft});for(let c=0;c<5;c++)o.box(.02,.2,.02,{at:[rs(c*1.257)*.08,He(c*1.257)*.08,0],rot:[0,0,c*1.257+vn/2],c:"#59656a",m:Ft});let l=o.mesh(t.light);return l.position.set(0,1.42,a),l.rotation.y=vn/2,r.add(l),l}),t.dyn.push((a,o,l)=>{let c=l&&l.busy?5:0;t.reels.forEach(h=>{h.rotation.z+=o*c})})}for(let s=0;s<4;s++)i.cyl(.24-.02*s,.24-.02*s,.06,{at:[e(1.75),.04+s*.075,1.05],c:s%2?"#8d989b":"#5f6c72",m:Ft});for(let s of[-1,1])i.cyl(.025,.02,1.75,{at:[e(-.42)+s*.3,.85,-.75],rot:[-.12,0,s*-.12],c:"#8a6038",m:dt});i.box(.8,.06,.12,{at:[e(-.42),.55,-.62],c:"#8a6038",m:dt}).box(.78,.95,.03,{at:[e(-.42),1.05,-.68],rot:[-.12,0,0],c:"#f0e4c8",m:Pe}).box(.52,.15,.05,{at:[e(-.42),1.36,-.66],rot:[-.12,0,0],c:"#b8352c",m:ce,k:10}),i.wire([[e(-.42),1.34,-.65],[e(-.42),.95,-.6],[e(-.42)+.02,.8,-.58],[e(-.42)+.2,.76,-.57]],.085,{c:"#ecdfc2",m:ce,k:10,q:10}).ball(.1,{at:[e(-.42)+.22,.76,-.57],c:"#b8352c",m:ce,k:10}).ball(.05,{at:[e(-.42)+.3,.78,-.55],c:"#e3ab84",m:k}),t.th=0,"TIPTOE".split("").forEach((s,r)=>{let a=.12+r*.34,o=2.5+.05*(r%2),l=["#b8352c","#ecdfc2","#d6a02e","#b8352c","#4d9a8f","#d6a02e"][r],c=(h,u,f,d,m=0)=>i.box(f,d,.07,{at:[a+h,o+u,-1.42],rot:[0,0,m],c:l,m:k,r:.02});s==="T"?(c(0,.1,.24,.07),c(0,-.03,.075,.3)):s==="I"?c(0,-.01,.08,.32):s==="P"?(c(-.06,-.01,.07,.32),i.ring(.065,.034,{at:[a+.035,o+.065,-1.42],c:l,m:k,q:16})):s==="O"?i.ring(.1,.04,{at:[a,o-.02,-1.42],sc:[1,1.25,1],c:l,m:k,q:20}):(c(-.07,-.01,.07,.32),c(.02,.12,.18,.06),c(.01,-.01,.14,.06),c(.02,-.14,.18,.06))}),Mr(i,e(0),.5,.9,["#4a2028","#c39a52","#4a2028"])},tester(i,t,e,n){t.th=0;for(let s=0;s<40;s++)(s+Math.floor(s/8))%2&&i.box(.52,.012,.6,{at:[-1.84+s%8*.525,.006,-1.2+Math.floor(s/8)*.6],c:"#3d4a48",r:0});i.box(4.1,.44,.72,{at:[0,.22,-.62],c:"#7a4a34",m:dt}).box(4.12,.05,.76,{at:[0,.45,-.62],c:"#a8784a",m:dt}).box(4.1,.03,.7,{at:[0,.48,-.62],c:"#7b3b5a",m:k}),i.box(2.5,1.5,.1,{at:[0,1.62,-1.42],c:"#6b4528",m:dt,r:.05}).box(2.72,.1,.2,{at:[0,.84,-1.38],c:"#6b4528",m:dt});for(let s of[-1,1])for(let r=0;r<3;r++)i.cyl(.1,.11,2.2,{at:[s*(1.5+r*.19),1.1,-1.34+.05*(r%2)],c:r%2?"#7c2f3a":"#69252f",m:k,q:9});i.box(2.9,.2,.18,{at:[0,2.44,-1.34],c:"#c39a52",m:k,r:.06});for(let s=0;s<11;s++)i.ball(.1,{at:[(s-5)*.27,2.32,-1.27],sc:[1,.8,.4],c:"#c39a52",m:k});t.screen=hn(wr(),2.3,1.3,.9),t.screen.position.set(0,1.62,-1.355),t.group.add(t.screen),i.cyl(.14,.12,.5,{at:[e(-1.8),.25,-1.1],c:"#7f8d92"});for(let s=0;s<3;s++)i.cyl(.016,.016,.85,{at:[e(-1.8)+(s-1)*.06,.55,-1.1],rot:[0,0,(s-1)*.14],c:["#c8543f","#4d9a8f","#e0b04e"][s]});i.wire([[-2.05,2.62,1.2],[0,2.42,1.25],[2.05,2.62,1.2]],.01,{c:"#2b241e",seg:16,q:4})},director(i,t,e,n){t.th=.95;let s=e(.95);i.ring(.72,.07,{at:[s,1.95,-1.46],c:"#a08470",m:dt,q:32}),i.cyl(.7,.7,.02,{at:[s,1.95,-1.49],rot:[vn/2,0,0],c:"#20485a",m:ee,k:1.1,q:32}),i.ball(.26,{at:[s+.2,2.15,-1.47],sc:[1,1,.05],c:"#dfe9e2",m:ee,k:1.5});for(let r=0;r<6;r++)i.box(.16,.2+.25*Rt(r),.012,{at:[s-.45+r*.18,1.42+.1*Rt(r),-1.475],c:"#0f2733",m:ee,k:1,r:0});i.box(1.42,.045,.05,{at:[s,1.95,-1.45],c:"#a08470",m:dt}),i.box(.045,1.42,.05,{at:[s,1.95,-1.45],c:"#a08470",m:dt}),i.box(1.65,1.05,.05,{at:[e(-1),1.75,-1.46],c:"#a87a4c",m:k}),i.box(1.75,.07,.08,{at:[e(-1),2.3,-1.45],c:"#6a4628",m:dt}),i.box(1.75,.07,.08,{at:[e(-1),1.2,-1.45],c:"#6a4628",m:dt}),t.cards=[];for(let r=0;r<18;r++){let a=new Me;a.box(.2,.15,.01,{c:["#f3e9d0","#e9cf9a","#c9d8cf","#e6b9a4"][r%4],m:Pe}).ball(.02,{at:[0,.055,.012],c:"#b4483a"});let o=a.mesh(t.light);o.position.set(e(-1)+n*((r%4-.35)*.235)+.05*(Rt(r)-.5),2.13-Math.floor(r/4)*.19,-1.42),o.rotation.z=(Rt(r+7)-.5)*.35,o.visible=!1,t.group.add(o),t.cards.push(o)}br(i,e(1.25),.25,1.1,.8,.92,"#6d4a2e");for(let r=0;r<5;r++)i.box(.34,.012,.26,{at:[e(1.15+.05*(r%2)),.93+r*.013,.25],rot:[0,r*.35,0],c:"#f0e4c8",m:Pe,r:0});i.cyl(.05,.07,.09,{at:[e(1.65),.97,.35],c:"#22343c"}),i.cyl(.11,.13,.02,{at:[e(1.55),.94,.02],c:"#c9a15a",m:Ft}),i.cone(.09,.13,{at:[e(1.55),1,.02],c:"#c9a15a",m:Ft});for(let r=0;r<12;r++)i.box(.28,.012,.2,{at:[e(.1+Rt(r)*1.6),.012+.003*r,.5+Rt(r+9)*.8],rot:[0,Rt(r+2)*3,0],c:"#e7dabb",m:Pe,r:0});Mr(i,e(-.6),.35,.95,["#4a3a55","#a9785a","#4a3a55"]);for(let r=0;r<7;r++)i.box(.09+.03*Rt(r),.34+.1*Rt(r+2),.26,{at:[e(-1.95)+n*-0+n*r*.115*1,.2,-1.25],c:["#7b3b5a","#3f6f78","#a8784a","#5b6f4a"][r%4],m:k})}},sc=class{constructor(t,e){Object.assign(this,t);let n=this.w=t.w||j_,s=this.h=t.h||jh,r=t.s;this.group=new ve,this.dyn=[],this.on=0,this.open=0,this.light=new Rs({box:[n,s,fn]}),this.hoses=new Cs(this.light,72),this.group.add(this.hoses.mesh),this.X=g=>-r*g,e.add(this.group);let a=new Me,o=this.X;a.box(n*2+.02,s,.1,{at:[0,s/2,-fn-.05],c:t.wall,r:0});let l=nc(t.wall).lerp(nc(t.trim),.28).getStyle(),c=13;for(let g=0;g<c;g++)t.id!=="studio"&&a.box(.045+.1*(t.f%2),s,.008,{at:[-n+(g+.5)*n*2/c,s/2,-fn+.002],c:l,r:0});a.box(n*2,.17,.05,{at:[0,.085,-fn+.02],c:t.trim}),a.box(n*2,.08,.06,{at:[0,s-.04,-fn+.02],c:t.trim});for(let g=0;g<9;g++)a.box(n*2/9-.012,.1,fn*2,{at:[-n+(g+.5)*n*2/9,-.05,0],c:["#7a5433","#855e3b","#6f4b2d"][g%3],m:dt,r:.008});a.box(n*2,.06,fn*2,{at:[0,s+.03,0],c:"#8d8271",r:0});for(let g=0;g<4;g++)a.box(.09,.1,fn*2,{at:[-n+(g+.5)*n/2,s-.04,0],c:"#5d4229",m:dt});let h=(g,v)=>{if(!v)a.box(.08,s,fn*2,{at:[g,s/2,0],c:t.wall,r:0});else{let[M,E,b,x]=v;a.box(.08,s,M+fn,{at:[g,s/2,(M-fn)/2],c:t.wall,r:0}),a.box(.08,s,fn-E,{at:[g,s/2,(E+fn)/2],c:t.wall,r:0}),a.box(.08,s-x,E-M,{at:[g,(s+x)/2,(M+E)/2],c:t.wall,r:0}),b>0&&a.box(.08,b,E-M,{at:[g,b/2,(M+E)/2],c:t.wall,r:0});for(let y of[M,E])a.box(.16,x-b,.08,{at:[g,(b+x)/2,y],c:t.trim});a.box(.16,.08,E-M+.16,{at:[g,x,(M+E)/2],c:t.trim}),b>0&&a.box(.2,.07,E-M+.2,{at:[g,b,(M+E)/2],c:t.trim})}};h(o(n+.04),t.id==="giant"?[.1,1.05,.95,2]:t.id==="tester"?[.2,1.1,0,2.05]:0),h(o(-n-.04),[-.35,.75,0,2]),Q_[t.id](a,this,o,r),this.static=a.mesh(this.light),this.group.add(this.static),this.lamp=new ve;let u=t.id==="director"?o(-.15):o(.35),f=t.id==="director"?.75:.62;this.lamp.position.set(u,s,.35),a.cyl(.008,.008,f,{at:[0,-f/2,0],c:"#241d18",q:5}),a.spin([[.05,.12],[.09,.1],[.24,-.06],[.25,-.075]],{at:[0,-f,0],c:["#3f7d86","#b5573f","#5b7a4a","#c9a15a","#7b3b5a"][(t.f*2+(r>0))%5],m:Cn,q:22}),a.ball(.085,{at:[0,-f-.06,0],c:"#ffe2ae",m:Kn,k:5}),this.lamp.add(a.mesh(this.light)),this.group.add(this.lamp);{let g=new Oi(.24,1.35,2.1,30,1,!0);this.cone=new Ie(g,new Fe({transparent:!0,depthWrite:!1,blending:ua,side:xn,uniforms:{k:{value:0},c:{value:nc(t.lamp)},uTime:this.light.u.uTime},vertexShader:"varying vec3 n,v; varying float y; varying vec3 w; void main(){ y=uv.y; n=normalMatrix*normal; vec4 e=modelViewMatrix*vec4(position,1.); v=-e.xyz; w=position; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec3 n,v; varying float y; varying vec3 w; uniform float k,uTime; uniform vec3 c; void main(){ float f=abs(dot(normalize(n),normalize(v))); float a=pow(clamp(f,0.,1.),2.2)*pow(clamp(y,0.,1.),1.6)*.085*k; gl_FragColor=vec4(c*a,1.); }"})),this.cone.position.y=-f-1.06,this.cone.renderOrder=4,this.lamp.add(this.cone)}if(this.drop=f,this.sway=0,this.swayV=0,this.gifts=[],t.id!=="tester"&&a.box(1,.07,.5,{at:[o(-1.5),.34,-1.18],c:"#7a5433",m:dt}).box(.07,.32,.42,{at:[o(-1.9),.16,-1.18],c:"#6a4628",m:dt}).box(.07,.32,.42,{at:[o(-1.1),.16,-1.18],c:"#6a4628",m:dt}),this.bench=a.g.length?a.mesh(this.light):null,this.bench&&this.group.add(this.bench),this.pics=[],t.id!=="tester")for(let[g,v,T]of t.id==="director"?[[-1.45,1.93,.72],[-1.45,1.47,.6]]:[[-1.42,1.98,1],[-1.42,1.28,.84]]){let M=new ve,E=hn(wr(),1,1,.85);a.box(1.07,1.07,.02,{at:[0,0,-.013],c:"#efe3c6",m:Pe,r:0}),M.add(a.mesh(this.light),E),a.ball(.03,{at:[0,0,.03],c:"#c8543f"});let b=a.mesh(this.light);M.position.set(o(g),v,t.id==="director"?-1.415:-1.46),M.rotation.z=(Rt(t.f*3+v)-.5)*.16,M.scale.set(T,T*.6,1),M.visible=!1,this.group.add(M,b),b.visible=!1,this.pics.push({g:M,m:E,w:T,y:v,pin:b})}a.box(.95,.2,.75,{at:[o(-.35),.1,-1],c:"#6d7f93",m:k,r:.09}).box(.5,.16,.34,{at:[o(-.35),.27,-1.18],rot:[.35,0,0],c:"#d9cdb2",m:k,r:.08}),this.bed=a.mesh(this.light),this.group.add(this.bed),this.bed.visible=t.id!=="gameplay"&&t.id!=="tester",a.cyl(.09,.065,.15,{c:"#dfe6dc",q:16}).ring(.045,.014,{at:[.115,0,0],c:"#dfe6dc",q:12}).ring(.09,.01,{at:[0,.072,0],rot:[vn/2,0,0],c:"#4f7fa0"}).cyl(.08,.08,.01,{at:[0,.06,0],c:"#6b3d20"}),this.cup=a.mesh(this.light),this.cup.visible=!1,this.group.add(this.cup),this.shards=[0,1,2,3,4,5,6].map(g=>{a.flat([[0,0],[.12,.015],[.07,.1]],.016,{c:g%3?"#dfe6dc":"#4f7fa0"});let v=a.mesh(this.light);return v.visible=!1,this.group.add(v),v}),a.cyl(.3,.3,.006,{c:"#5a3018",q:20}),this.tea=a.mesh(this.light),this.tea.visible=!1,this.group.add(this.tea),this.cupT=-99,this.cupAt=[0,0,0],a.box(n*2+.1,.16,.06,{at:[0,1.2,fn+.02],rot:[0,0,.32],c:"#8a7354",m:dt}).box(n*2+.1,.16,.06,{at:[0,1.35,fn+.06],rot:[0,0,-.28],c:"#7a6448",m:dt}),this.boards=a.mesh(this.light),this.group.add(this.boards);let d={gameplay:.35,city:.35,studio:.3,interface:.35,director:.3,giant:-.12,sound:.15,cinema:-.15,tester:.5}[t.id],m={gameplay:.35,city:.5,studio:.4,interface:.4,director:.42,giant:.75,sound:.28,cinema:.12,tester:-.2}[t.id],_=-r*{giant:.35,sound:.85,tester:0}[t.id]||-r*1.05,p=t.id==="cinema"?r*2.4:_;this.st={work:[o(m),d,t.id==="giant"?-r*.3:p],run:{giant:[o(-.95),.22,vn],sound:[o(-.72),-.4,vn],gameplay:[o(.45),1.02,0],city:[o(-.75),.1,0],studio:[o(.4),.3,-r*1.05],cinema:[o(.3),.1,-r*.4],interface:[o(.4),.35,-r*1.05],director:[o(-1.7),.5,0],tester:[0,.5,0]}[t.id],show:[o(-.45),.72,0],bed:[o(-.35),t.id==="gameplay"?.25:-.72,.15],dig:[o(-.05),.1,r*.5],lift:[o(-1.62),.4,r*vn/2*.8],wave:[o(-1.4),.75,r*.5],front:[o(-.2),.95,0],scope:[o(-.75),.02,0],pin:[o(-.85),-.85,vn]}}pin(t){if(!this.pics.length||this.askPin===t)return;this.askPin=t;let e=this.pinN=(this.pinN||0)+1;Is(t,n=>{this.hung=[...this.hung||[],{n:e,id:t,p:n}].sort((s,r)=>r.n-s.n).slice(0,2),this.lastPin=this.hung[0].id,this.hang()})}spare(t){!this.pics.length||t.every((e,n)=>e===(this.spares||[])[n])||(this.spares=t,this.hang())}hang(){let t=(e,n)=>{if(e.now===n)return;e.now=n,e.m.material.uniforms.m.value=n.t,e.m.material.uniforms.k.value=.85;let s=Math.min(e.w*.74,e.w/n.as),r=s*n.as;e.g.scale.set(r,s,1),e.g.visible=e.pin.visible=!0,e.pin.position.copy(e.g.position),e.pin.position.y+=s*.43,e.pop=1};[...(this.hung||[]).map(e=>e.p),...this.spares||[]].slice(0,2).forEach((e,n)=>t(this.pics[n],e))}give(t){if(this.gifts.push(t),this.gifts.length>3){let e=this.gifts.shift();e.parent&&e.parent.remove(e)}this.gifts.forEach((e,n)=>{e.userData.slot=[this.X(-1.82+n*.32),.39,-1.14]})}crash(t,e,n){this.cupT=t,this.cupAt=[e,0,n]}jolt(t){this.swayV+=t}update(t,e,n){this.group.updateWorldMatrix(!0,!1),this.light.inv.copy(this.group.matrixWorld).invert(),this.on+=((this.want??0)-this.on)*(1-Math.exp(-e*(this.want>this.on?7:2.4))),this.dimmed=Gt(this.dimmed??1,this.dim??1,1-Math.exp(-e*6));let s=this.on*this.dimmed;this.flick&&(s*=He(t*31)*He(t*17)>.55?.22:.8+.12*He(t*9));let r=this.boards.scale.y+=oe((this.open?.001:1)-this.boards.scale.y,-e*2.5,e*2.5);this.boards.visible=r>.01;let a=this.light,o=nc(this.lamp0||(this.lamp0=Qh.find(p=>p.id===this.id).lamp));this.swayV+=(-this.sway*14-this.swayV*.7)*e,this.sway+=this.swayV*e,this.lamp.rotation.z=this.sway+.012*He(t*.9+this.f);let l=this.lamp.rotation.z,c=this.drop+.16;a.lamps[0].set(this.lamp.position.x+He(l)*c,this.h-rs(l)*c,.5,.3),a.cols[0].copy(o).multiplyScalar(2.05*s);let h=this.X;a.lamps[1].set(h(1.5),1.6,.9,.9),a.cols[1].setRGB(1,.55,.3).multiplyScalar(.55*s),a.u.uGlow.value=.05+.95*s,this.cone.material.uniforms.k.value=s,this.cone.visible=s>.02,a.lamps[2].set(0,1.4,3.2,.1),a.cols[2].setRGB(.1,.17,.22).multiplyScalar(.75*(.35+.65*this.dimmed));let u=t-this.cupT,[f,,d]=this.cupAt;if(this.shards.forEach((p,g)=>{if(p.visible=u>0&&u<9,!p.visible)return;let v=1.5+Rt(g)*1.4,T=ap(.012,v*1.5*u-5*u*u),M=Sr(u,v*.32),E=Sr(1,(9-u)*2);p.position.set(f+rs(g*.9+.4)*M*.95,T,d+He(g*.9+.4)*M*.6),p.rotation.set(T>.02?u*11:vn/2,0,g*1.7),p.scale.setScalar(E*1.9)}),this.tea.visible=u>0&&u<9,this.tea.visible){let p=Jt(u*2.5)*Sr(1,(9-u)*2);this.tea.position.set(f,.02,d),this.tea.scale.set(p*1.25,1,p*.7)}for(let p of this.pics)p.m.material.uniforms.k.value=.06+.8*s;for(let p of this.gifts)if(p.userData.in){let[g,v,T]=p.userData.slot;p.position.lerp(new N(g,v,T),1-Math.exp(-e*6)),p.rotation.set(0,.3*this.s,0),p.scale.setScalar(.5)}for(let p of this.dyn)p(t,e,n);let m=a.occ,_=0;if(this.act)for(let p of this.act.slice(0,10)){if(_>10)break;let g=p.S,v=p.q.up.x>.5;if(this.act.length>3){let T=p.root.scale.x;m[_++].set(p.x,p.y+.32*T,p.z,.33*T);continue}m[_++].set(p.x,v?2.1:p.y+p.body.position.y+g.sh[1]*.55,p.z,ap(.24,g.sh[0]*1.02)),m[_++].set(p.x+He(p.yaw)*.1,v?1.75:p.y+p.body.position.y+p.head.position.y+.1,p.z+rs(p.yaw)*.1,.23),this.act.length<3&&m[_++].set(p.x,.1,p.z+.04,.17)}for(this.gifts.length&&m[_++].set(h(-1.5),.45,-1.15,.3),this.th&&m[_++].set(h(1.3),this.th*.45,.3,Sr(.42,this.th*.75)),this.bed.visible&&m[_++].set(h(-.35),.06,-1,.36),this.bass&&m[_++].set(h(.85),.5,.28,.33),this.id==="giant"&&m[_++].set(h(.75),.5,-.55,.55);_<m.length;)m[_++].w=0}};var{sin:ze,cos:Qn,abs:Tr,PI:qe,max:op,min:rc}=Math,Wn=(i,t,e)=>new N(i,t,e),Er=i=>new ie(i),dn=i=>.3+i*3.1,lp=[0,.1,-.12,.08,-.04],cp=[0,.009,-.013,.012,-.02];function tu(i){let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date(i)),e=n=>+t.find(s=>s.type===n).value;return e("hour")+e("minute")/60+e("second")/3600}function hp(i){let t=new Rs({amb:[.05,.078,.1],ambLo:[.018,.028,.036],fog:1}),e=new Rs({amb:[.04,.05,.06]}),n={night:t,shaft:e,rooms:{},floors:[]};t.lamps[0].set(-6.6,3.7,3.4,.16),t.cols[0].setRGB(1,.6,.27).multiplyScalar(2.6),t.lamps[1].set(8.1,3.7,.6,.14),t.cols[1].setRGB(1,.6,.27).multiplyScalar(2.6),t.lamps[2].set(-3.6,15.6,4.2,.09),t.cols[2].setRGB(1,.7,.42).multiplyScalar(2.3),e.lamps[0].set(0,3,2.6,.05),e.cols[0].setRGB(1,.66,.38).multiplyScalar(1.25),e.lamps[1].set(0,11,2.6,.05),e.cols[1].setRGB(1,.66,.38).multiplyScalar(1.25);let s=new Me;for(let I=0;I<5;I++){let Q=new ve;Q.position.set(lp[I],dn(I),0),Q.rotation.z=cp[I],i.add(Q),n.floors.push(Q);let O=I===4?.45:-5.05,J=5.05;if(s.box(10.5,.17,3.3,{at:[0,-.115,.02],c:"#b9a27a",m:dt,r:.03}),s.box(10.62,.09,.14,{at:[0,-.05,1.66],c:"#d3bd92",m:dt}),I<4)for(let V of[-1,1]){let K=V*5;if(I===3&&V<0)s.box(.26,2.9,1.6,{at:[K,1.45,-.75],c:"#7a5a4c",m:Le,r:0}).box(.26,2.9,.5,{at:[K,1.45,1.3],c:"#7a5a4c",m:Le,r:0}).box(.26,.95,1,{at:[K,.47,.55],c:"#7a5a4c",m:Le,r:0}).box(.26,.9,1,{at:[K,2.45,.55],c:"#7a5a4c",m:Le,r:0});else if(I===0&&V>0){s.box(.26,2.92,1.75,{at:[K,1.45,-.68],c:"#6f5348",m:Le,r:0}).box(.26,2.92,.42,{at:[K,1.45,1.33],c:"#6f5348",m:Le,r:0}).box(.26,.85,.95,{at:[K,2.5,.65],c:"#6f5348",m:Le,r:0}).box(.95,.1,1.25,{at:[K+.55,2.2,.65],rot:[0,0,-.16],c:"#8f3d34",m:k});for(let lt of[.17,1.13])s.box(.32,2.1,.08,{at:[K,1.02,lt],c:"#d3bd92",m:dt})}else s.box(.26,2.92,3.1,{at:[K,1.45,0],c:["#6f5348","#7a5a4c","#6a5550","#7a5a4c"][I],m:Le,r:0});s.box(.3,2.92,.05,{at:[K,1.45,1.57],c:"#cdb78e",m:dt})}if(s.box(10.2,2.95,.1,{at:[0,1.46,-1.68],c:"#4a3d3a",m:Le,r:0}),I===4){s.g.pop(),s.box(4.7,3.1,.1,{at:[2.66,1.5,-1.68],c:"#4a3d3a",m:Le,r:0});for(let V of[.42,4.92])s.box(.16,3.1,3.1,{at:[V,1.55,0],c:"#7a5a4c",m:Le,r:0}),s.box(.2,3.1,.05,{at:[V,1.55,1.57],c:"#cdb78e",m:dt})}Q.add(s.mesh(t));for(let V of Qh.filter(K=>K.f===I)){let K=new sc(V,Q);K.group.position.x=-V.s*2.66,n.rooms[V.id]=K}}let r=n.floors[4];{s.flat([[-2.75,0],[2.75,0],[.35,2.5]],3.1,{at:[2.66,3.15,-1.62],c:"#6a5550",m:Le});for(let V of[-1,1]){let K=V<0?Math.atan2(2.5,3.1):-Math.atan2(2.5,2.4),lt=V<0?3.98:3.47;for(let yt=0;yt<9;yt++){let qt=(yt+.5)/9,Ot=V<0?Gt(-2.95,.35,qt):Gt(2.95,.35,qt),At=qt*2.62-.06;for(let Ut=0;Ut<9;Ut++)s.box(lt/8,.06,.42,{at:[2.66+Ot,3.15+At+.07+.012*Rt(yt*9+Ut),-1.55+Ut*.4],rot:[.06*(Rt(yt+Ut*3)-.5),0,K+.06*(Rt(Ut+yt*5)-.5)],c:["#43565e","#4c616a","#3a4c55","#546a6f"][Math.floor(Rt(yt*3+Ut*7)*4)],m:ke,r:.02})}}let O=2.66+.2,J=3.15+1;s.ring(.76,.075,{at:[O,J,1.53],c:"#c9a15a",m:Ft,q:40}).cyl(.73,.73,.05,{at:[O,J,1.5],rot:[qe/2,0,0],c:"#ffe3ac",m:ee,k:1.05,q:40});for(let V=0;V<12;V++){let K=V*qe/6;s.box(.06,V%3?.09:.17,.03,{at:[O+ze(K)*.6,J+Qn(K)*.6,1.54],rot:[0,0,-K],c:"#2a211c",r:0})}n.gable=[O,J],s.box(.55,1.9,.55,{at:[2.66+1.75,3.15+1.7,-.4],rot:[0,0,-.07],c:"#7a5a4c",m:Le}).box(.68,.12,.68,{at:[2.66+1.82,3.15+2.66,-.4],rot:[0,0,-.07],c:"#a08470",m:ke}).cyl(.11,.13,.35,{at:[2.66+1.72,3.15+2.85,-.4],c:"#a5593f"}).cyl(.11,.13,.28,{at:[2.66+1.97,3.15+2.8,-.4],c:"#a5593f"});for(let V=0;V<12;V++)s.cyl(.035,.035,.55,{at:[-4.95+V*.47,.27,1.55],c:"#c9b587",m:dt,q:7});s.box(5.5,.07,.1,{at:[-2.3,.56,1.55],c:"#d3bd92",m:dt});for(let V of[-4.95,.15])s.cyl(.05,.06,4.3,{at:[V,2.15,-1.5],c:"#8a7354",m:dt});s.wire([[-4.95,4.2,-1.5],[-2.4,3.3,-1.45],[.15,4.2,-1.5]],.012,{c:"#2b241e",seg:24,q:4});for(let V=1;V<12;V++){let K=V/12,lt=Gt(-4.95,.15,K);s.ball(.085,{at:[lt,4.2-3.6*K*(1-K)-.1,-1.46],sc:[1,1.2,1],c:["#ffd28a","#ffb46a","#ffe0a8"][V%3],m:ee,k:3})}s.cyl(1.75,1.85,.16,{at:[-2.45,.08,-.1],sc:[1.36,1,.8],c:"#8a7354",m:dt,q:40}).cyl(1.68,1.68,.03,{at:[-2.45,.17,-.1],sc:[1.36,1,.8],c:"#5b6f62",m:k,q:40});for(let V of[-.36,.36])s.box(.09,2.1,.09,{at:[V,1.05,0],c:"#8a6038",m:dt});s.box(.95,.1,.12,{at:[0,2.1,0],c:"#8a6038",m:dt}).ring(.3,.05,{at:[0,1.85,.1],c:"#b98f4b",m:Ft}),r.add(s.mesh(t))}s.box(.9,12.7,.06,{at:[0,6.5,-1.4],c:"#40332f",m:Le,r:0});for(let I of[-.3,.3])s.cyl(.014,.014,14.4,{at:[I,7.4,.55],c:"#cbb58a",m:k,q:5});for(let I=0;I<4;I++)for(let Q of[-.44,.44])s.box(.05,2.9,.1,{at:[Q,dn(I)+1.45,1.52],c:"#a08a62",m:dt});i.add(s.mesh(e)),s.box(.8,.07,.8,{at:[0,.03,0],c:"#8a6038",m:dt});for(let I of[-.38,.38])s.box(.82,.16,.05,{at:[0,.12,I],c:"#b08a54",m:dt});for(let[I,Q]of[[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]])s.cyl(.016,.016,1.5,{at:[I*.6,.85,Q*.6],rot:[Q*-.62,0,I*.62],c:"#cbb58a",q:5});s.ring(.08,.025,{at:[0,1.58,0],c:"#b98f4b",m:Ft}),n.basket=s.mesh(e),n.basket.position.set(0,dn(4),.55),i.add(n.basket),s.box(60,.3,6,{at:[0,-.15,1.2],c:"#4b5c61",m:ke,r:0}).box(60,.16,.22,{at:[0,-.05,4.25],c:"#7f8d8b",m:ke});for(let I=0;I<560;I++){let Q=Math.floor(I/56);s.ball(.27,{at:[-15+I%56*.54+Q%2*.27,-.4,4.7+Q*.5],sc:[.95,.42,.86],c:["#3a4b52","#445860","#33434a","#4d6067"][Math.floor(Rt(I)*4)],m:ke,q:7})}s.box(60,.1,60,{at:[0,-.5,0],c:"#1d2b31",m:ke,r:0});let a=(I,Q)=>{s.cyl(.07,.11,3.2,{at:[I,1.6,Q],c:"#24363c",m:Ft}).cyl(.17,.2,.3,{at:[I,.15,Q],c:"#24363c",m:Ft}).cyl(.17,.1,.4,{at:[I,3.45,Q],c:"#ffc266",m:ee,k:3.4,q:6}).cone(.26,.22,{at:[I,3.77,Q],c:"#24363c",m:Ft,q:6}).ball(.05,{at:[I,3.93,Q],c:"#24363c"})};a(-6.6,3.2),a(8.1,-.4),a(-17,4),a(16,3.6),s.box(.55,1.05,.5,{at:[-7.9,.52,2.9],c:"#8f3d34",m:Cn,r:.08}).ball(.29,{at:[-7.9,1.05,2.9],sc:[1,.5,.9],c:"#8f3d34"}).box(.32,.05,.03,{at:[-7.9,.82,3.16],c:"#1a1512"});for(let I=0;I<2;I++)s.box(.9-I*.4,.14,1.3-I*.15,{at:[5.55-I*.2,.07+I*.13,.65],c:"#97948a",m:ke});s.box(.85,.03,.7,{at:[6.25,.02,.72],c:"#7a4a34",m:k}).box(.7,.032,.55,{at:[6.25,.022,.72],c:"#a87a4c",m:k}),i.add(s.mesh(t));let o=(I,Q,O,J,V)=>{let K=["#40565c","#4d5a58","#38505a","#55585a","#46534f"][V%5];s.box(O,J,2.6,{at:[I,J/2-.3,Q],rot:[0,0,(Rt(V)-.5)*.03],c:K,m:Le,r:0}),s.flat([[-O*.56,0],[O*.56,0],[O*(.1*(Rt(V+2)-.5)),O*(.45+.4*Rt(V+1))]],2.9,{at:[I,J-.32,Q-1.45],c:["#2a3c45","#32454c","#26363e"][V%3],m:ke}),Rt(V+4)>.4&&s.box(.5,1.3,.5,{at:[I+O*.28,J+O*.3,Q],c:K,m:Le});let lt=op(2,Math.floor(O/1.3)),yt=Math.floor(J/1.9);for(let qt=0;qt<lt;qt++)for(let Ot=0;Ot<yt;Ot++){let At=Rt(V*31+qt*7+Ot*13)>.9;s.box(.55,.85,.06,{at:[I+(qt-(lt-1)/2)*O/lt,1.1+Ot*1.8,Q+1.31],c:At?"#ffb95e":"#1a2b33",m:At?ee:Ft,k:1.3,r:0})}};[[-9.6,0,6.2,8.4],[10,-.4,6.6,9.6],[-16.4,-.6,6.6,11],[17,-1,6.4,7.6],[-23.5,0,6.8,8],[24,0,7,10]].forEach((I,Q)=>o(...I,Q));for(let I=0;I<17;I++)o(-34+I*4.3,-9-3*Rt(I),3.8+Rt(I+2),7+6.5*Rt(I+5),I+10);for(let I=0;I<24;I++)o(-52+I*4.5,-23-4*Rt(I),4+Rt(I+2),9+10*Rt(I+8),I+40);i.add(s.mesh(t));let l=n.clock=new ve;s.box(3,19,3,{at:[0,9.5,0],c:"#57686b",m:Le,r:.05}).box(3.5,.5,3.5,{at:[0,15.2,0],c:"#7f8d88",m:ke}).box(3.5,.4,3.5,{at:[0,19,0],c:"#7f8d88",m:ke}).cone(2.5,4.4,{at:[0,21.4,0],rot:[0,qe/4,0],c:"#2c4049",m:ke,q:4}).ball(.2,{at:[0,23.7,0],c:"#c9a15a",m:Ft}).ring(1.3,.13,{at:[0,17.1,1.55],c:"#c9a15a",m:Ft,q:40}).cyl(1.25,1.25,.06,{at:[0,17.1,1.52],rot:[qe/2,0,0],c:"#ffe3ac",m:ee,k:1.05,q:40});for(let I=0;I<12;I++){let Q=I*qe/6;s.box(.09,I%3?.16:.3,.04,{at:[ze(Q)*1.02,17.1+Qn(Q)*1.02,1.58],rot:[0,0,-Q],c:"#2a211c",r:0})}l.add(s.mesh(t));let c=(I,Q)=>{s.box(Q,I,.04,{at:[0,I*.42,0],c:"#2a211c",r:0});let O=s.mesh(t);return O.position.set(0,17.1,1.62),l.add(O),O};n.hh=[c(.72,.13)],n.mh=[c(1.05,.08)],i.add(l);{let[I,Q]=n.gable,O=(J,V)=>{s.box(V,J,.025,{at:[0,J*.42,0],c:"#2a211c",r:0});let K=s.mesh(t);return K.position.set(I,Q,1.57),r.add(K),K};n.hh.push(O(.42,.085)),n.mh.push(O(.62,.05)),s.ball(.05,{at:[I,Q,1.58],c:"#c9a15a",m:Ft}),r.add(s.mesh(t)),n.speed=J=>{if(n.speedL===J)return;n.speedL=J,n.speedM&&(r.remove(n.speedM),n.speedM.material.uniforms.m.value.dispose(),n.speedM.material.dispose());let V=jn(470,92,K=>{Ei(K,470,92,"#d8c08c",14,4),yn(K,J,235,64,44,{align:"center",color:"#4a2c1a",seed:J.length,weight:1.4})});n.speedM=hn(V,2.35,.46,.8),n.speedM.position.set(I,Q-1.03,1.66),n.speedM.rotation.z=-.03,r.add(n.speedM)}}{let I=n.board=new ve,Q=5.3,O=Q*9/16,J=-5.35;I.position.set(0,5.95,-1),I.rotation.z=.02,r.add(I);for(let At of[-4.9,-2.7,-.4,3.3,5])s.box(.13,At>1?2.6:6.2,.13,{at:[At,At>1?-.6:-2.8,-.22],c:"#6d4a2e",m:dt});s.box(11,O+.36,.12,{at:[0,O/2,-.1],c:"#6d4a2e",m:dt,r:.05}),s.box(Q+.12,O+.12,.06,{at:[J+.12+Q/2,O/2,-.04],c:"#1d1a18",r:0});let V=27;for(let At=0;At<V;At++)for(let Ut of[-.1,O+.1])s.ball(.062,{at:[-5.35+At*10.7/(V-1),Ut,.02],c:"#ffd28a",m:ee,k:2.6,q:8});I.add(s.mesh(t));let K=n.pic=hn(jn(800,450,At=>{At.fillStyle="#16303c",At.fillRect(0,0,800,450),yn(At,"No game yet",400,258,86,{align:"center",color:"#c9d6cf",weight:1.3,seed:6})}),Q,O,.66);K.position.set(J+.12+Q/2,O/2,.01),I.add(K);let lt=hn(K.material.uniforms.m.value,Q,O,.66);lt.position.copy(K.position),lt.position.z=.03,lt.visible=!1,I.add(lt),n.showPic=(At,Ut)=>{lt.material.uniforms.m.value=K.material.uniforms.m.value,lt.visible=!0,K.material.uniforms.m.value=At,n.picT=Ut},n.picU=At=>{let Ut=oe((At-(n.picT??-9))/.9);lt.visible=Ut<1,lt.position.y=O/2+Jt(Ut)*3.4,lt.rotation.z=-.35*Jt(Ut),lt.material.uniforms.k.value=.66*(1-Ut*Ut)},n.title=At=>{if(n.titleN===At)return;n.titleN=At,n.titleM&&(I.remove(n.titleM),n.titleM.material.uniforms.m.value.dispose(),n.titleM.material.dispose());let Ut=960,nt=Math.round(Ut*O/5.3),mt=jn(Ut,nt,ct=>{Ei(ct,Ut,nt,"#f0dfb6",26,6);let Ct=[[At===1?"This AI is":`These ${At} AIs`,122,"#a8332a"],[At===1?"making a game":"make a game",116,"#3a2416"],["about a giant",108,"#3a2416"]],xt=168;for(let[Zt,Z,Nt]of Ct){let Xt=Math.min(Z,Z*(Ut-110)/_n(Zt,Z));yn(ct,Zt,Ut/2,xt,Xt,{align:"center",color:Nt,weight:1.5,seed:Zt.length}),xt+=144}});n.titleM=hn(mt,5.3,O,.62),n.titleM.position.set(2.75,O/2,.02),I.add(n.titleM)};let yt=hn(jn(480,Math.round(480*O/5.3),(At,Ut,nt)=>Ei(At,Ut,nt,"#f0dfb6",13,3)),5.3,O,.62),qt=yt.material;qt.uniforms.a={value:0},qt.fragmentShader=qt.fragmentShader.replace("uniform float k;","uniform float k; uniform float a;").replace(",c.a);",",c.a*a);"),yt.position.set(2.75,O/2,.04),I.add(yt);let Ot=new N;n.titleFits=(At,Ut)=>{let nt=0;for(let[mt,ct]of[[-2.4,.2],[2.4,.2],[-2.4,O-.2],[2.4,O-.2]])I.localToWorld(Ot.set(2.75+mt,ct,0)).project(At),(Math.abs(Ot.x)>.98||Math.abs(Ot.y)>.98)&&(nt=1);qt.uniforms.a.value+=(nt-qt.uniforms.a.value)*Math.min(1,Ut*16),yt.visible=qt.uniforms.a.value>.02}}let h=n.sky=new Ie(new An(400,260),new Fe({depthWrite:!1,uniforms:{uTime:_r.uTime,uDawn:{value:0},uMoonP:{value:new pt(0,0)}},vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float uTime,uDawn; uniform vec2 uMoonP; ${Ta}
    void main(){ float h=clamp((p.y+20.)/110.,0.,1.); vec3 c=mix(vec3(.022,.075,.092),vec3(.004,.014,.028),smoothstep(0.,.75,h)); vec3 d=mix(mix(vec3(.78,.27,.1),vec3(.5,.24,.2),smoothstep(.12,.34,h)),vec3(.045,.16,.23),smoothstep(.3,.62,h)); c=mix(c,d,uDawn); vec2 q=p*.55; vec2 i=floor(q); float r=h1(vec3(i,1.)); vec2 o=vec2(h1(vec3(i,2.)),h1(vec3(i,3.)))*.7+.15; float st=smoothstep(.09*r+.03,0.,length(fract(q)-o))*step(.72,r); c+=st*vec3(.75,.85,.85)*(.6+.4*sin(uTime*(1.+r*2.)+r*50.))*(1.-uDawn)*h*1.4;
    vec2 m=p-uMoonP; float l=length(m); float disc=smoothstep(6.3,6.05,l); c+=vec3(.16,.24,.25)*exp(-l*.055)*.55*(1.-uDawn*.7); float cr=vn(vec3(m*.35,1.))*.6+vn(vec3(m*.9,4.))*.4; c=mix(c,vec3(.74,.8,.76)*(.45+.75*cr)*(1.-.35*smoothstep(2.4,6.2,l)),disc*(1.-uDawn*.85));
    float cl=vn(vec3(p.x*.03+uTime*.012,p.y*.09,uTime*.006))*.6+vn(vec3(p.x*.08+uTime*.02,p.y*.22,3.))*.4; cl=smoothstep(.5,.85,cl)*smoothstep(1.,.2,h); c=mix(c,mix(vec3(.05,.1,.12),vec3(.62,.25,.17),uDawn)+vec3(.12,.17,.17)*exp(-l*.05)*(1.-uDawn),cl*mix(.7,.45,uDawn)); gl_FragColor=vec4(c,1.); }`}));h.position.set(0,30,-90),h.renderOrder=-10,i.add(h);let u=n.mist=new ve;for(let[I,Q,O,J,V]of[[1.1,6.6,70,4.2,.34],[2.6,-4,80,7,.5],[5,-15,120,12,.55]]){let K=new Ie(new An(O,J),new Fe({transparent:!0,depthWrite:!1,uniforms:{uTime:_r.uTime,o:{value:V},s:{value:new pt(O,J)},d:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 u; uniform float uTime,o,d; uniform vec2 s; ${Ta} void main(){ vec2 p=u*s*.28; float n=vn(vec3(p.x+uTime*.16,p.y*1.6-uTime*.03,uTime*.05))*.6+vn(vec3(p.x*2.3-uTime*.1,p.y*3.,uTime*.08+5.))*.4; float a=smoothstep(.25,.8,n)*smoothstep(0.,.18,u.y)*smoothstep(1.,.35,u.y)*o; gl_FragColor=vec4(mix(vec3(.075,.13,.145),vec3(.3,.2,.19),d),a*(1.-.35*d)); }`}));K.position.set(0,I,Q),K.renderOrder=5,u.add(K)}i.add(u),n.outside=new Cs(t,110),i.add(n.outside.mesh),n.streetHoses=new Cs(t,110),i.add(n.streetHoses.mesh),n.sockLen=0,n.sockShow=0;let f=n.model=new ve;f.position.set(-2.45,.19,-.1),f.scale.setScalar(1.42),r.add(f);let d="#d6a02e",m="#33434f",_="#e3ab84",p=(I,Q,O)=>{for(let J=0;J<5;J++)s.cyl(.15,.15,.11,{at:[I,.16+J*.105,Q],c:J%2?"#ecdfc2":"#b8352c",m:ce,k:12});s.ball(.19,{at:[I,.13,Q+.13],sc:[.95,.7,1.7],rot:[0,O,0],c:"#b8352c",m:ce,k:12})},g=[];n.clay=g;let v=[()=>{p(-.3,.15,0),s.ball(.06,{at:[-.36,.15,.45],c:_,m:k})},()=>p(.32,-.12,.1),()=>{s.cyl(.19,.16,.62,{at:[-.24,.92,.1],rot:[.08,0,.1],c:m,m:k}).ring(.16,.04,{at:[-.28,.66,.13],rot:[qe/2,0,0],c:"#465a66",m:k})},()=>{s.cyl(.19,.16,.62,{at:[.24,.92,-.06],rot:[-.08,0,-.1],c:m,m:k}).ring(.16,.04,{at:[.28,.66,-.1],rot:[qe/2,0,0],c:"#465a66",m:k})},()=>{s.ball(.5,{at:[0,1.66,0],sc:[1.02,1.05,.82],c:d,m:ce,k:9}).cyl(.46,.5,.5,{at:[0,1.42,0],sc:[1,1,.82],c:d,m:ce,k:9,q:26}).ring(.46,.075,{at:[0,1.19,0],rot:[qe/2,0,0],sc:[1,.82,1],c:"#b98420",m:ce,k:9}).ring(.24,.075,{at:[0,2.16,.02],rot:[qe/2,0,0],c:"#c08a22",m:ce,k:9});for(let I of[-1,0,1])for(let Q of[0,1])s.wire(Array.from({length:9},(O,J)=>{let V=1.28+J*.095,K=I*.5+ze(J*1.57+Q*qe)*.07,lt=.5+.02*Qn(J*1.57+Q*qe)+(V>1.75?-.12*(V-1.75):0);return[ze(K)*lt*1.02,V,Qn(K)*lt*.84]}),.034,{c:"#e2b040",m:ce,k:12,q:6})},()=>{s.wire([[-.45,1.9,0],[-.85,1.6,.15],[-.8,1.95,.4]],.13,{c:d,m:ce,k:9,q:10}).ball(.14,{at:[-.8,2.06,.44],c:_,m:k})},()=>{s.wire([[.45,1.9,0],[.8,1.5,.1],[.75,1.2,.35]],.13,{c:d,m:ce,k:9,q:10}).ball(.14,{at:[.75,1.12,.42],c:_,m:k})},()=>{for(let I of[.66,.88])s.box(.16,.13,.34,{at:[I,.82,.45],rot:[.5,0,0],c:"#7a4a34",m:k,r:.05});s.cyl(.01,.01,.22,{at:[.76,.98,.44],c:"#efe6d2"})},()=>{s.ball(.5,{at:[0,2.62,.03],sc:[1,.95,.92],c:_,m:k,q:28}).ball(.3,{at:[0,2.42,.14],sc:[1.35,.8,1.05],c:_,m:k});for(let I of[-1,1])s.ball(.12,{at:[I*.5,2.58,0],sc:[.6,1,.9],c:"#dc9474",m:k}).ball(.135,{at:[I*.19,2.72,.39],sc:[1,1.08,.7],c:"#f7f0df"}).ball(.082,{at:[I*.165,2.69,.462],c:"#3a2a20"}).ball(.036,{at:[I*.16,2.7,.53],c:"#0f0b0a"}).ball(.015,{at:[I*.16+.025,2.735,.555],c:"#fff",m:ee,k:1.4,q:6}).wire([[I*.06,2.99,.5],[I*.17,2.945,.5],[I*.32,2.84,.42]],.032,{c:"#4a2f22",m:k});s.ball(.055,{at:[.01,2.32,.43],sc:[1.1,.85,.5],c:"#7a3f30"})},()=>s.ball(.17,{at:[0,2.56,.52],c:"#e58d6c",m:k}),()=>{for(let I=0;I<46;I++){let Q=I*2.4,O=.5*Math.sqrt(I/46),J=Qn(Q)*O,V=ze(Q)*O-.06;s.ball(.15,{at:[J,3.05-O*O*.75+.05*Rt(I)+(V>.12?.11:0),V>.12?V-.05:V],rot:[V*2,Q,J*-2],sc:[1.25,.6,.75],c:["#5a3a28","#6b4630","#4a2f22"][I%3],m:k,q:9})}},()=>{for(let[I,Q]of[[-.14,.05],[.18,-.05]])s.ball(.095,{at:[I,3.2,Q],c:"#7fa3b5",m:k}).cone(.02,.06,{at:[I,3.2,Q+.1],rot:[qe/2,0,0],c:"#e0a04e",q:6})}].map(I=>{I();let Q=s.mesh(t);Q.visible=!1,f.add(Q);let O=Q.geometry.clone(),J=O.attributes.color.array,V=O.attributes.aM.array,K=Er("#8d9a9c");for(let yt=0;yt<J.length;yt+=3)K.toArray(J,yt);for(let yt=0;yt<V.length;yt+=2)V[yt]=k;let lt=new Ie(O,t.mat);return lt.scale.setScalar(.985),f.add(lt),g.push([lt,Q]),Q});n.bits=[],n.giantN=0,n.pieces=[];let T=[[0,1,2,3],[4,5,6,8,9,10],[7,11]];n.nextGiant=()=>(T[n.giantN++]||[]).map(I=>v[I]),n.rail=new ve,n.rail.position.set(0,.6,1.5),r.add(n.rail);let M=[()=>{s.box(.3,.5,.3,{at:[0,.25,0],c:"#b9ae93"}).box(.24,.62,.24,{at:[-.2,.31,0],c:"#c4b79a"}).cone(.2,.42,{at:[-.2,.83,0],rot:[0,qe/4,0],c:"#43565e",m:ke,q:4}).box(.09,.16,.02,{at:[-.2,.4,.125],c:"#ffc873",m:ee,k:2,r:0})},()=>{s.box(.24,.8,.24,{at:[0,.4,0],c:"#a9a08c"}).cyl(.09,.09,.02,{at:[0,.66,.125],rot:[qe/2,0,0],c:"#ffe3ac",m:ee,k:1.7}).cone(.2,.28,{at:[0,.94,0],rot:[0,qe/4,0],c:"#5a4a4f",m:ke,q:4})},()=>{for(let I of[-1,1])s.box(.26,.16,.14,{at:[I*.145,.13,0],c:"#b8413a",r:.03}).box(.2,.07,.145,{at:[I*.145,.16,0],c:"#ffd48a",m:ee,k:2,r:.01});s.box(.7,.02,.2,{at:[0,.02,0],c:"#39474c"})},()=>{s.box(.75,.03,.3,{at:[0,.015,0],c:"#2f6a80",m:Ft}).ring(.17,.035,{at:[0,0,0],rot:[0,qe/2,0],arc:qe,c:"#b9ae93"}).box(.14,.05,.08,{at:[.24,.05,.03],c:"#8a5a3a",m:dt}).cone(.06,.13,{at:[.24,.14,.03],c:"#efe3c6"})},()=>{s.box(.5,.3,.32,{at:[0,.15,0],c:"#d9cdb2"}).flat([[-.33,0],[.33,0],[0,.32]],.38,{at:[0,.3,-.19],c:"#7a4a34",m:k}).box(.1,.18,.02,{at:[0,.09,.165],c:"#8f3d34"}).box(.1,.1,.02,{at:[.16,.18,.165],c:"#ffc873",m:ee,k:2.4,r:0})},()=>{s.cyl(.1,.15,.55,{at:[0,.27,0],c:"#d9cdb2"}).cone(.13,.16,{at:[0,.62,0],c:"#7a4a34"});for(let I=0;I<4;I++)s.box(.07,.3,.012,{at:[Qn(I*1.57+.4)*.17,.52+ze(I*1.57+.4)*.17,.14],rot:[0,0,I*1.57+.4-qe/2],c:"#efe3c6"})}],E=[[-1.35,.3],[1.38,.28],[-.75,.92],[.75,.95],[1.15,-.62],[-1.2,-.6]],b=0;n.cityBit=(I,Q)=>{let O,J,V=0;if(Q&&b<M.length)[O,J]=E[b],M[b++]();else{let lt=I*2.39996,yt=.68+1*Math.sqrt(I*7%72/72),qt=I%9;O=Qn(lt)*yt*1.3,J=ze(lt)*yt*.74,V=Math.floor(I/72)*.16,J>.15&&Tr(O)<.5&&(O+=O<0?-.45:.45),qt===4?s.cone(.11,.32,{at:[0,.2,0],c:"#5f8a5a",m:k}).cyl(.02,.02,.08,{at:[0,.04,0],c:"#6b4528"}):qt===7?s.cyl(.012,.016,.3,{at:[0,.15,0],c:"#24363c"}).ball(.045,{at:[0,.32,0],c:"#ffd28a",m:ee,k:3}):Ps(s,0,0,0,.95+.5*Rt(I),I,ee)}let K=s.mesh(t);return K.position.set(O,V,J),K.rotation.y=(Rt(I)-.5)*.8,K.visible=!1,f.add(K),K},n.balloonMesh=I=>(s.ball(.3,{at:[0,.95,0],sc:[1,1.18,1],c:I,m:Cn}).cone(.05,.07,{at:[0,.58,0],c:I}).cyl(.006,.006,.58,{at:[0,.3,0],c:"#efe6d2",q:4}),s.mesh(t)),n.plane=()=>{s.flat([[0,.3],[.17,-.16],[0,-.1],[-.17,-.16]],.008,{rot:[-qe/2,0,0],c:"#f7f0df",m:Pe}).flat([[0,0],[.42,0],[.42,-.09]],.008,{at:[0,0,.15],rot:[0,qe/2,0],c:"#d9cfb8",m:Pe});let I=s.mesh(t);return I.scale.setScalar(1.7),I};let x=n.foot=new ve,y="#a92b24",C="#eadfc4",A="#3d567c";s.loft([[19,-.35,2,2],[14,-.35,1.95,1.95],[9,-.3,1.95,1.95],[6.6,-.25,1.72,1.75],[4.6,-.1,1.68,1.8],[3.2,.15,1.9,2],[2.15,.8,2.15,2.05],[1.72,2.1,2.3,1.8],[1.55,3.6,2.42,1.62],[1.42,4.9,2.36,1.48],[1.34,5.8,2,1.32],[1.3,6.4,1.25,1],[1.3,6.72,.04,.04]],{n:260,q:64,stitch:46,gauge:1.55,ground:.02,col:I=>I<6.4?C:I>20.2?y:Math.floor((I-6.4)/1.06)%2?C:y}),s.loft([[42,-.35,3.4,3.4],[16,-.35,3.25,3.25],[12.9,-.35,3.15,3.15]],{n:40,q:60,stitch:50,gauge:.5,col:()=>A}),s.loft([[15.4,-.35,3.3,3.3],[15.2,-.35,3.62,3.62],[13.6,-.35,3.66,3.66],[12.5,-.35,3.6,3.6],[12.3,-.35,3.3,3.3],[12.4,-.35,2,2]],{n:40,q:60,stitch:50,gauge:.8,col:I=>I>1.15&&I<1.35?"#c9a15a":"#5874a0"}),x.add(s.mesh(t)),s.ball(1.08,{at:[0,0,.1],sc:[1,.95,1.2],c:"#e3a184",m:k,q:36}).ball(.6,{at:[0,.42,.98],rot:[.35,0,0],sc:[1,.8,.42],c:"#ffe3d3",m:Pe,q:24}).ring(1,.15,{at:[0,0,-.42],c:"#8f271f",m:ce,k:5,q:36});for(let I=0;I<7;I++){let Q=I*.9+.3;s.wire([[Qn(Q)*.98,ze(Q)*.95,-.35],[Qn(Q)*1.25,ze(Q)*1.2,-.05],[Qn(Q+.3)*1.35,ze(Q+.3)*1.15-.2,.3]],.035,{c:I%3?"#c23a30":C,m:k,q:5})}n.toe=s.mesh(t),n.toe.position.set(-.95,1.42,6.05),n.toe.rotation.y=-.12,x.add(n.toe),x.visible=!1,i.add(x),n.footT=-99,n.wakers=[[-8.6,4.7,1.32],[-10.6,2.9,1.32],[9.1,4.7,.92],[10.9,6.5,.92],[-14.9,6.5,.75],[16,2.9,.33],[-9.6,6.5,1.32],[12.1,2.9,.92]].map(([I,Q,O])=>{s.box(.58,.88,.07,{c:"#ffc268",m:ee,k:1.7,r:0}).ball(.15,{at:[0,-.12,.06],sc:[1,1.1,.2],c:"#20282b"});let J=s.mesh(t);return J.position.set(I,Q,O),J.visible=!1,i.add(J),J});let D=jn(64,64,I=>yn(I,"z",32,46,46,{align:"center",color:"#dcebe6",weight:1.5})),B=jn(64,64,I=>{I.fillStyle=I.strokeStyle="#ffe2a6",I.lineWidth=5,I.beginPath(),I.ellipse(22,48,11,8,-.4,0,7),I.fill(),I.beginPath(),I.moveTo(32,46),I.lineTo(34,12),I.quadraticCurveTo(50,20,48,34),I.stroke()}),P=[],z=(I,Q)=>(O,J)=>{let V=P.find(K=>!K.m.visible&&K.k===Q);if(!V){if(P.length>26)return;V={m:hn(I,.42,.42,1.1),k:Q},V.m.material.depthWrite=!1,V.m.renderOrder=7,i.add(V.m),P.push(V)}V.m.visible=!0,V.a=O.clone(),V.t=J,V.s=Rt(J)};n.zed=z(D,"z"),n.note=z(B,"n");let H=150,$=new Ms;{let I=new An(1,1);$.index=I.index,$.setAttribute("position",I.attributes.position)}let G=new Ni(new Float32Array(H*4),4),tt=new Ni(new Float32Array(H*4),4);$.setAttribute("a",G),$.setAttribute("c",tt);let X=new Ie($,new Fe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a,c; varying vec4 k; varying vec2 u; void main(){ u=position.xy*2.; k=c; vec4 e=viewMatrix*vec4(a.xyz,1.); e.xy+=position.xy*a.w; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec4 k; varying vec2 u; void main(){ float r=length(u); float a=smoothstep(1.,.2,r)*k.a; gl_FragColor=vec4(k.rgb*(1.1-.4*u.y*-1.*.5),a); }"}));X.frustumCulled=!1,X.renderOrder=6,i.add(X);let at=[];n.puff=(I,Q,O,J={})=>{at.length>=H&&at.shift(),at.push({x:I,y:Q,z:O,vx:J.vx||0,vy:J.vy??.5,vz:J.vz||0,s:J.s||.3,g:J.g??.5,a:J.a??.5,life:J.life||1.6,k:0,c:Er(J.c||"#7f929a")})};let _t=0;return n.update=(I,Q,O,J)=>{n.picU(I);for(let[Z,Nt]of n.clay)Z.visible=!Nt.visible;_r.uTime.value=I;let V=tu(n.testMs||O);n.hh.forEach(Z=>{Z.rotation.z=-V/12*2*qe}),n.mh.forEach(Z=>{Z.rotation.z=-(V%1)*2*qe});let K=V>4&&V<18?Jt((V-5.9)/1.7):V>=16.8&&V<18.5?1-Jt((V-16.8)/1.4):V>=18.5||V<4?0:1;n.dawn=K,h.material.uniforms.uDawn.value=K,u.children.forEach(Z=>{Z.material.uniforms.d.value=K}),t.u.uAmb.value.setRGB(Gt(.05,.2,K),Gt(.078,.19,K),Gt(.1,.21,K)),t.u.uAmbLo.value.setRGB(Gt(.018,.14,K),Gt(.028,.13,K),Gt(.036,.13,K)),_r.uFogC.value.setRGB(Gt(.018,.2,K),Gt(.05,.135,K),Gt(.064,.14,K)),t.cols[0].setRGB(1,.6,.27).multiplyScalar(2.6*(1-.7*K)*(.96+.04*ze(I*7))),n.sockShow+=(n.sockLen-n.sockShow)*(1-Math.exp(-Q*.8));let lt=Er("#b8352c"),yt=Er("#ecdfc2"),qt=n.outside;qt.begin();let Ot=Math.ceil(n.sockShow/.2),At=-5.05,Ut=dn(3)+1.18,nt=Ut-.1,mt=Z=>Z<.45?Wn(At+.12-Z*.9,Ut+.02+.07*ze(Z*7),.58):Z<nt?Wn(At-.3-.03*(Z-.45)+.028*Z*ze(I*.8+Z*.45)*(1-Z/nt),Ut-(Z-.45),.6+.02*Z*ze(I*.6+Z*.4)*(1-Z/nt)+Jt(Z/nt)*.9):Wn(At-.55-(Z-nt)*.8,.2,1.5+.55*ze((Z-nt)*1.5));for(let Z=0;Z<rc(Ot,104);Z++){let Nt=mt(Z*.2),Xt=mt(rc((Z+1.12)*.2,n.sockShow));qt.put(Nt,Nt.clone().lerp(Xt,.5),Xt,.215,.215,Z%2?yt:lt,ce)}if(Ot>2){let Z=mt(n.sockShow),Nt=n.sockShow>nt?Wn(-.35,0,.3):Wn(-.02,-.2,.46);qt.put(Z.clone(),Z.clone().addScaledVector(Nt,.4).add(Wn(0,-.04,0)),Z.clone().add(Nt),.235,.2,lt,ce)}qt.end();let ct=I-n.footT,Ct=n.foot;if(n.hush=0,n.shake=0,Ct.visible=ct>=0&&ct<10.5,Ct.visible){let Z=ct<2.5?1-Math.pow(ct/2.5,2.2):0,Nt=ct>7?Math.pow(Jt((ct-7)/3),1.2):0,Xt=ct-2.5,me=Xt>0?Math.exp(-Xt*3.2)*ze(Xt*13)*.05:0;Ct.position.set(J?-10.6:-3.1,34*op(Z,Nt),4.4),Ct.scale.set(1+me,1-me,1+me),Ct.rotation.set(-.3*Z+.22*Nt,J?.5:.42,0);let U=ct>3.6&&ct<6.4?Jt((ct-3.6)*2)*Jt((6.4-ct)*2):0;if(n.toe.rotation.x=-.42*Tr(ze(ct*5.2))*U,n.toe.rotation.z=.16*ze(ct*7)*U,n.toe.position.y=1.42+.14*Tr(ze(ct*5.2))*U,n.hush=Jt(ct*1.3)*(1-Jt((ct-9)/1.1)),n.shake=Xt>0?Math.exp(-Xt*2.1):0,Xt>0&&!n.landed){n.landed=1,n.boom=I;for(let we=0;we<40;we++){let re=we*.74;n.puff(Ct.position.x+1.2+Qn(re)*3,.3+.6*Rt(we),Ct.position.z+2+ze(re)*2.6,{vx:Qn(re)*4.2,vz:ze(re)*2,vy:.3,s:1.7,g:2.1,a:.3,life:3.4,c:"#6b858c"})}for(let we of Object.values(n.rooms)){we.jolt((Rt(we.f+we.s)-.5)*2+we.s*1.1);let re=we.group.getWorldPosition(Wn(0,0,0));for(let Te=0;Te<4;Te++)n.puff(re.x+(Te-1.5)*.9,re.y+2.75,1.2,{vy:-.75,vx:0,s:.1,g:.3,a:.4,life:1.7,c:"#d9cba8"})}}}else n.landed=0;let xt=n.boom===void 0?99:I-n.boom;for(let Z=0;Z<5;Z++){let Nt=xt-Z*.07,Xt=Nt>0&&Nt<4?Math.exp(-Nt*1.7)*ze(Nt*15-Z*.5):0;n.floors[Z].position.x=lp[Z]+Xt*.045*(Z+1),n.floors[Z].position.y=dn(Z)+Tr(Xt)*.05,n.floors[Z].rotation.z=cp[Z]+Xt*.006*(Z+1)}n.wakers.forEach((Z,Nt)=>{Z.visible=xt>.7+Nt*.33&&xt<5.2+Nt*.4});for(let Z of P)if(Z.m.visible){let Nt=(I-Z.t)/2.6;if(Nt>1||Nt<0){Z.m.visible=!1;continue}Z.m.position.set(Z.a.x+.3*Nt*(Z.s>.5?1:.4)+.12*ze(Nt*7+Z.s*9),Z.a.y+Nt*1.05,Z.a.z+.25),Z.m.rotation.z=.3*ze(Nt*5+Z.s*9),Z.m.scale.setScalar((.5+.7*Nt)*(1-Jt((Nt-.75)*4)))}_t+=Q,_t>.45&&(_t=0,n.puff(4.5,dn(4)+6.25,-.4,{vx:.22,vy:.55,s:.35,g:.55,a:.26,life:4.2,c:"#5d727a"}));let Zt=0;for(let Z of[...at]){if(Z.k+=Q,Z.k>Z.life){at.splice(at.indexOf(Z),1);continue}let Nt=Math.exp(-Q*1.4);Z.vx*=Nt,Z.vz*=Nt,Z.x+=Z.vx*Q,Z.y+=Z.vy*Q,Z.z+=Z.vz*Q;let Xt=Z.k/Z.life;G.setXYZW(Zt,Z.x,Z.y,Z.z,Z.s+Z.g*Z.k),tt.setXYZW(Zt,Z.c.r,Z.c.g,Z.c.b,Z.a*(1-Xt)*rc(1,Z.k*8)),Zt++}$.instanceCount=Zt,G.needsUpdate=tt.needsUpdate=!0},n.knit=I=>{let Q=Er("#b8352c"),O=Er("#ecdfc2"),J=n.rooms.giant,V=J.act&&J.act[0],K=J.hoses,lt=[Wn(-.75,V&&Tr(V.x+.75)<.3?.98:.56,V&&Tr(V.x+.75)<.3?.74:.2),Wn(-.95,.5,.92),Wn(-1.45,.17,.95),Wn(-1.78,.55,.72),Wn(-2,1.12,.6),Wn(-2.3,1.18,.58)],yt=new Mi(lt);for(let qt=0;qt<17;qt++){let Ot=yt.getPoint(qt/17),At=yt.getPoint(rc(1,(qt+1.12)/17)),Ut=.2+.02*ze(qt*2+I);K.put(Ot,Ot.clone().lerp(At,.5),At,Ut,Ut,qt%2?O:Q,ce)}},n.cat=()=>{let I=new ve;return I.userData.make=Q=>{let O="#4a4750",J="#6a6570",V="#e9dcc4";s.ball(.25,{at:[0,.2,-.02],sc:[1.05,.92,1.2],c:O,m:k}).ball(.15,{at:[0,.2,.2],sc:[1,1.1,.7],c:V,m:k}).ball(.19,{at:[0,.47,.14],sc:[1.12,.95,.95],c:O,m:k}).ball(.085,{at:[0,.41,.3],sc:[1.3,.8,.7],c:V,m:k}).ball(.022,{at:[0,.44,.365],c:"#d98577"});for(let K=0;K<4;K++)s.ring(.24-.012*K,.022,{at:[0,.22,-.24+K*.1],sc:[1.06,.92,1],c:J,m:k,q:18,arc:qe});for(let K of[-1,1]){s.cone(.075,.16,{at:[K*.12,.65,.11],rot:[0,0,K*-.2],c:O,m:k,q:8}).cone(.045,.1,{at:[K*.12,.645,.145],rot:[0,0,K*-.2],c:"#d9a99c",m:k,q:6}).ball(.052,{at:[K*.085,.5,.29],sc:[1,.85,.6],c:"#d8ef7c",m:ee,k:1.05}).box(.016,.062,.012,{at:[K*.085,.5,.325],c:"#101010",r:0}).ball(.06,{at:[K*.09,.05,.28],sc:[1,.7,1.2],c:V,m:k});for(let lt=0;lt<2;lt++)s.wire([[K*.07,.42,.34],[K*.2,.43-.03*lt,.33],[K*.3,.42-.06*lt,.28]],.005,{c:"#fff6e0",q:3,seg:5})}return s.wire([[0,.08,-.28],[.28,.06,-.3],[.4,.08,-.02],[.32,.07,.22]],.05,{c:O,m:k,q:8}).ball(.055,{at:[.31,.07,.24],c:V,m:k}),I.add(s.mesh(Q)),I},I},n}var rt=(i,t)=>[i,t],up={"giant-materials.js":rt("knitting his jumper and socks","his jumper and socks"),"giant-body.js":rt("shaping his arms and legs","his arms and legs"),"giant-face.js":rt("giving the giant a face","his face"),"giant-rig.js":rt("teaching the giant to walk","how he walks"),"giant-extras.js":rt("tying his shoes and combing his hair","his shoes and hair"),"giant.js":rt("putting the giant together","the giant"),"bake.mjs":rt("making the giant light enough for phones","the giant"),"sdf.mjs":rt("sculpting the giant","the giant"),"play.mjs":rt("teaching the giant to act","how the giant acts"),"common.js":rt("mixing colours for the giant","the giant"),"camera.js":rt("looking for his best side","how the giant looks on screen"),"foot.js":rt("measuring his feet","his feet")},iu={"sim.js":rt("working out how sneaking works","the rules of sneaking"),"route.js":rt("planning the giant's way home","the way home"),"map.js":rt("drawing the map of the city","the map of the city"),"geom.js":rt("measuring the streets","the streets"),"landing.js":rt("working out where a foot lands","where his foot lands"),"foot.js":rt("making his feet land where you aim","his feet"),"camera.js":rt("pointing the camera at the giant","the camera"),"input.js":rt("making it work with a finger","how you play it with a finger"),"greybox.js":rt("building a city out of grey boxes","the grey box city"),"population.mjs":rt("sending pretend players across town","pretend players"),"players.mjs":rt("sending pretend players across town","pretend players"),"frames.mjs":rt("taking pictures of every step","pictures of his steps"),"framing.mjs":rt("keeping the giant in the picture","the view of the giant"),"nights.mjs":rt("trying the snowy night","the snowy night"),"moments.mjs":rt("playing the best moments again","the best moments"),"sim.test.mjs":rt("checking that the rules are fair","the rules"),"input.test.mjs":rt("checking the buttons","the buttons"),"weather.js":rt("making it snow","the snow and the storm"),"world.js":rt("building the sleeping city","the sleeping city"),"ground.js":rt("laying wet cobblestones","the streets"),"life.js":rt("waking up the cats, dogs and trams","the cats and dogs"),"sky.js":rt("painting the moon and the sky","the moon and the sky"),"city.js":rt("building little houses","the little houses"),"home.js":rt("building the giant's front door","the giant's home"),"hills.js":rt("painting the hills","the hills"),"hero.js":rt("building the very first street","the first street"),"windows.js":rt("lighting the windows","the windows"),"flow.js":rt("filling the canal","the canal"),"terrain.js":rt("shaping the land","the land"),"arch.js":rt("building houses, one by one","the houses"),"kit.js":rt("cutting out doors and roofs","doors and roofs"),"bake.js":rt("building houses, one by one","the houses"),"parts.js":rt("cutting out doors and roofs","doors and roofs"),"parts2.js":rt("cutting out doors and roofs","doors and roofs"),"post.js":rt("adding mist and moonlight","the mist and moonlight"),"load.mjs":rt("making the game start faster","how fast the game starts"),"common.js":rt("mixing colours for the city","the colours"),"shots.mjs":rt("taking pictures of the city","pictures of the city"),"game-shots.mjs":rt("taking pictures of the city","pictures of the city"),"audio.js":rt("giving every step a sound","the sounds"),"engine.js":rt("giving every step a sound","the sounds"),"music.js":rt("writing the tune his feet play","the tune"),"breath.js":rt("recording the snoring","the snoring"),"bank.js":rt("packing up the sounds","the sounds"),"effects.py":rt("making thumps and yowls","thumps and yowls"),"instruments.py":rt("building a tiny orchestra","the orchestra"),"capture.mjs":rt("listening back","the sounds"),"audio-lab.js":rt("trying new sounds","new sounds"),"hud.js":rt("drawing the buttons","the buttons"),"css.js":rt("tidying up the letters","the letters"),"cinema.js":rt("filming the opening scene","the opening scene"),"mum-room.js":rt("making Mum, who waits up at home","Mum's room"),"MUM.md":rt("writing about the giant's mum","the page about Mum"),"note.js":rt("writing Mum's cross little note","Mum's note"),"curfew.js":rt("setting the giant's bedtime","his bedtime"),"hand.js":rt("drawing the hand that shows you how to play","the hand that shows you how"),"zs.js":rt("drawing sleepy little Zs","the sleepy Zs"),"wordmark.js":rt("drawing the name of the game","the name of the game"),"lines.js":rt("writing what sleepy neighbours mumble","what the neighbours mumble"),"bubbles.js":rt("writing what sleepy neighbours mumble","what the neighbours mumble"),"postcard.js":rt("making a postcard to send to friends","the postcard"),"hush.js":rt("drawing the hush after a quiet step","the hush"),"paper.js":rt("cutting out paper","the paper"),"ink.js":rt("mixing the ink","the ink"),"ui-icons.mjs":rt("drawing the little pictures","the little pictures"),"index.html":rt("building the front page","the front page"),"arcade.mjs":rt("building a place for judges to play","the place where judges play"),"play.mjs":rt("playing the game","the game"),"truth.mjs":rt("checking that the game never lies","whether the game tells the truth"),"truth-page.mjs":rt("checking that the game never lies","whether the game tells the truth"),"TRUTH.md":rt("writing down every lie the game told","the list of lies"),"memory.mjs":rt("checking the game does not get tired","whether the game gets tired"),"MEMORY.md":rt("writing down what makes the game tired","the list"),"lossy.mjs":rt("playing on a terrible phone line","the game on a bad phone line"),"LOADING.md":rt("writing down what can go wrong","the list"),"bots.mjs":rt("winding up robot players","the robot players"),"lib.mjs":rt("winding up robot players","the robot players"),"fetch.js":rt("making sure the game always opens","how the game opens"),"prove.mjs":rt("checking the robot players","the robot players"),"HOWTO.md":rt("writing the rules for the judges","the rules for the judges"),"DESIGN.md":rt("writing the big plan","the big plan"),"PROGRESS.md":rt("writing the diary of the night","the diary"),"release.mjs":rt("putting the game out for everyone","the finished game"),"publish.sh":rt("putting the game out for everyone","the finished game"),"walk.mjs":rt("walking the giant through town","the giant's walk"),"live.mjs":rt("trying the game on a phone","the game on a phone"),"tally.mjs":rt("counting the judges' points","the points"),"people.json":rt("inviting the judges","the guest list"),"BRIEF.md":rt("writing to the judges","the letter to the judges"),"serve.mjs":rt("opening the front door","the front door"),"events.jsonl":rt("reading the house diary","the house diary"),"stage.js":rt("teaching us all to walk about","this house"),"puppets.js":rt("sewing the animals you see","the animals"),"rooms.js":rt("decorating our rooms","our rooms"),"craft.js":rt("mixing paint for this house","the paint"),"story.js":rt("writing these words","these words"),"plain.js":rt("writing these words","these words"),"signs.js":rt("painting the signs","the signs"),"gifts.js":rt("wrapping presents","the presents"),"lettering.js":rt("drawing the alphabet","the alphabet")},eu={gameplay:rt("working out how sneaking works","the rules of sneaking"),city:rt("building the sleeping city","the city"),giant:rt("making the giant","the giant"),sound:rt("making music and noises","the music"),studio:rt("fixing up this house","this house"),cinema:rt("drawing the story","the story"),interface:rt("testing the game","the game"),tester:rt("playing the game","the game"),director:rt("planning what comes next","the plan")},ty=new Set(["world.js","main.js","bubbles.js","index.html","letters.html"]),fp={"weather.js":rt("making thunder roll","the thunder"),"city.js":rt("making the city snore","the sounds of the city"),"say.mjs":rt("writing a note","a note")},as=i=>/^panel-/.test(i)?"The judges":i==="judge"?"A judge":i?i[0].toUpperCase()+i.slice(1):"";function ey(i,t){let e=i.file;return t==="giant"&&up[e]?up[e]:t==="sound"&&fp[e]?fp[e]:t==="studio"&&(!iu[e]||ty.has(e))?eu.studio:iu[e]||eu[t]||eu.gameplay}function Ia(i,t,e){let n=e||as(i.who),[s,r]=ey(i,t),a=as(i.to).replace(/^(The|A) /,o=>o.toLowerCase());if(t==="tester")return{read:`${n}, an AI judge, reads the rules.`,search:`${n} looks around.`,write:`${n}, an AI judge, writes something down.`,edit:`${n}, an AI judge, writes something down.`,look:`${n}, an AI judge, takes a good look.`}[i.kind]||`${n}, an AI judge, plays the game.`;switch(i.kind){case"write":case"edit":return`${n} is ${s}.`;case"read":return`${n} is reading about ${r}.`;case"look":return t==="studio"?`${n} is checking how this house looks.`:`${n} is checking a picture of ${{sound:"a sound",giant:"the giant",city:"the city"}[t]||"the game"}.`;case"test":return`${n} makes sure nothing broke.`;case"run":return i.file&&iu[i.file]?`${n} is trying out ${r}.`:`${n} is trying something out.`;case"search":return`${n} is looking for something.`;case"commit":return`${n} puts a finished piece on the shelf.`;case"wait":return t==="director"?`${n} waits for news from the others.`:`${n} is waiting for a turn.`;case"message":return a?`${n} sends ${a} a note.`:`${n} sends a note.`;case"spawn":return a?/^panel-|judge/.test(i.to)?`${n} invites AI judges to play.`:`${n} asks ${a} to come and help.`:`${n} asks for help.`;case"error":return`Oops. ${n} has to try that again.`;case"start":return`${n} starts work.`;case"finish":return`${n} is going to bed.`}return""}var nu={"03:45:23 juno":"Juno opens the house. One giant, one city, one night.","03:48:09 juno":"The computer is puffing. Three work, three nap, then they swap.","03:48:23 moss":"Moss starts painting a night sky. The moon goes in first.","03:48:26 fig":"Fig sharpens pencils to draw the name of the game.","03:48:30 moss":"Moss takes a nap so the computer can breathe.","03:48:50 fig":"Fig puts the pencils down for now.","03:48:59 tuck":"Tuck starts making a giant. Bones first, then the nose.","03:49:03 bramble":"Bramble draws a sleeping city for the giant to cross.","03:49:15 pip":"Pip tunes up. The giant's feet will play the music.","03:49:50 pip":"Pip takes a nap so the computer can breathe.","03:50:14 wren":"Wren builds the house you are looking at.","03:50:53 wren":"Now everything you see here happens because an AI really did it.","03:51:03 bramble":"Bramble gives Moss a map of the whole city.","03:53:54 bramble":"Bramble gives Tuck the rules: how a giant sneaks.","03:58:58 moss":"Moss reads the map. Then the moon goes up.","03:59:53 bramble":"You can play it now! The giant is still an egg with legs.","04:01:58 tuck":"The giant stands up! But he has only one trouser leg.","04:03:27 bramble":"Bramble can sneak the giant all the way home.","04:03:28 bramble":"Bramble asks Moss for a real city and bigger cats.","04:04:28 pip":"Pip builds a tiny orchestra.","04:05:27 tuck":"Now the giant fits on a phone. Same enormous nose.","04:08:15 pip":"Pip has made every noise, from thump to yowl.","04:09:27 wren":"Wren turns on the lights in this house.","04:09:49 fig":"Fig turns a sock into the letter T.","04:10:35 tuck":"Tuck teaches the giant to hide by pretending to be a tree.","04:11:10 tuck":"Tuck asks Bramble to keep the giant's funny face in the picture.","04:16:05 moss":"Moss lights up the city. 3,257 little houses, all asleep.","04:16:43 tuck":"Tuck sees the giant standing in the city for the first time.","04:17:03 tuck":"Tuck asks Moss to keep the giant's big toe sharp.","04:17:29 moss":"Moss gives Bramble the finished city.","04:21:02 pip":"Pip's music is in the game. Do not step on the cat.","04:22:20 tuck":"The giant is in the game! He sneaks, winces and says sorry.","04:24:19 fig":"Fig has drawn the name: Tiptoe. One letter is a sock.","04:24:25 juno":"Juno walks the giant through the city. The big toe steals the show.","04:26:46 fig":"Fig is stuck. The giant's mum needs the family nose.","04:26:54 moss":"Moss gives Fig a square with puddles, a bicycle and a cat.","04:27:28 fig":"Oh no. The giant starts the game standing on ten houses.","04:30:55 moss":"Moss gives Fig a cottage as big as a mountain.","04:31:29 pip":"Pip gives Bramble all the sounds.","04:32:08 fig":"Fig's opening scene plays. A cat saw everything.","04:32:11 bramble":"Bramble wants his worried face back in the picture.","04:36:23 bramble":"Now you can always see the giant's face.","04:47:35 fig":"Mum is real now: rollers, blanket, the nose and the look.","04:55:49 bramble":"Bramble finished a new map with more cats and dogs.","05:00:06 moss":"Get caught, and every window in town lights up.","05:06:53 fig":"Fig finished the opening scene, and Mum with her note.","05:07:33 moss":"Moss finished the city. 3,200 houses, all asleep.","05:10:20 otto":"Otto builds robots that will play the game.","05:11:28 bramble":"Bramble asks Moss for bigger cats and dogs.","05:13:15 bramble":"Bramble asks Moss to move a fence. It hides his feet.","05:23:09 bramble":"Now you choose the way home, and the score is fair.","05:27:27 moss":"Moss wants smoother cats and prettier hills.","05:37:14 otto":"Otto's robot walked the giant home in 34 taps.","05:38:04 wren":"Wren adds a swing for presents, and a doormat for guests.","05:43:22 juno":"Juno's robot blocked everyone for 16 minutes. Sorry!","05:58:44 wren":"Wren has swept the doorstep. Forty AI judges are coming.","06:06:56 otto":"Otto finished a place where the AI judges can play.","06:19:03 moss>":"Moss tells Bramble that Mum's room now opens sooner.","06:19:03 moss":"Moss finished the hills. They have a windmill and sheep.","06:23:40 juno":"The game is out in the world! Anyone can play it.","06:34:25 bramble":"The judges say: nobody can see how loud a foot will be.","06:35:29 bramble":"Bramble tells Moss how loud each step will be.","06:40:21 bramble":"Bramble tells Moss how loud each step will be.","06:40:22 bramble":"Bramble gives Tuck new moves: a twitch and a stumble.","06:46:46 moss":"Moss draws a ring that shows how loud a step will be.","06:52:31 bramble":"Now the giant wobbles longer, and dogs own up to barking.","06:53:12 fig":"Fifteen judges loved Mum. Now Fig gives the giant a bedtime.","07:06:18 moss":"Moss tells Bramble: he can stand on four houses. Nobody wakes!","07:08:34 fig":"Mum has five faces now. Angry neighbours come round too.","07:08:39 fig":"Fig tells Moss that two clocks in the game do not agree.","07:11:37 moss":"Moss finished the glow around loud steps, and a sunrise.","07:12:10 bramble":"Bramble wants snow on night two and thunder on night three.","07:13:20 bramble>moss":"Bramble asks Moss to make it snow.","07:13:20 bramble>pip":"Bramble asks Pip for the sound of thunder.","07:13:20 bramble>fig":"Bramble tells Fig that there will be more nights.","07:18:01 fig":"Fig tells Bramble: Mum's note promises snow, then a storm.","07:19:09 fig":"Fig finished Mum's five faces. Wake nobody and she is sleepy.","07:22:29 otto":"Otto's lie detector caught the game telling two lies.","07:22:29 otto>juno":"Otto finished checking if the game tells the truth.","07:23:01 moss":"Moss starts on the snow, and then a storm.","07:27:47 bramble":"Bramble gives Moss two new nights to paint: snow and storm.","07:27:48 bramble>moss":"Bramble gives Moss better feet. They land where you see them.","07:27:48 bramble>pip":"Bramble gives Pip two new nights to fill with sound.","07:27:49 bramble":"Bramble gives Fig a way to start the next night.","07:30:45 bramble":"An old copy of the rules came back by accident. Fixed!","07:38:05 tuck":"The giant shivers in the snow now, and has proper ears.","07:38:47 pip":"Snow must hush, thunder must roll, and Mum must snore.","07:41:20 pip":"Pip tells Otto how the storm sounds will arrive.","07:43:09 pip":"The computer is full. Pip has to wait.","07:45:31 moss":"Moss finished the snow and the storm.","07:46:56 otto":"Otto made sure the game always opens.","07:47:24 pip":"Pip is back, packing thunder and one very sweet snore.","08:03:55 bramble":"Bramble finished three nights. Even the dog holds his breath.","08:15:13 moss>":"Moss tells Bramble that his hair still pokes out of the picture.","08:15:13 moss":"Moss makes the washing fly about in the storm.","08:16:54 kit":"Kit moves in to make a film. Every bit will be the real game.","08:17:33 wren":"Wren tells Juno: the big sign on the roof is up.","10:01:30 wren":"Wren shows Juno the house with one sign at a time.","10:19:39 wren":"Wren shows the hole and the mended wall from the same spot.","08:31:49 wren":"Now anyone can follow what happens in this house.","08:41:26 kit":"Kit finds a hole in the wall of Mum's house.","08:43:14 bramble":"Bramble wants a rule so simple that a four year old gets it.","08:48:20 kit":"Kit finished the first cut of the film. Every bit is the real game.","08:50:04 moss":"Moss goes to mend the hole in the wall.","09:06:09 fig":"Fig gives Mum more time in the game. She has earned it.","09:07:27 fig":"Fig tells Bramble that the Zs will not change colour.","09:22:51 moss":"Moss tells Tuck about a white line on the giant's hair.","09:22:52 moss>bramble":"Moss tells Bramble that a rule is broken.","09:22:52 moss":"Mum's wall is whole again, with a hall behind the door.","09:23:24 bramble":"Bramble thanks Fig. The Zs work again.","09:28:26 kit":"Kit goes back to the film. The cat needs a better moment.","09:28:34 fig>moss":"Fig gives Moss the colours of Mum's wallpaper.","09:28:34 fig>pip":'Fig asks Pip to move a little "oop".',"09:28:35 fig":"Mum looks at his socks. He looks at her. Nobody speaks.","09:29:08 pip":'Pip moves one little "oop" a bit later.',"09:30:14 pip":"Pip asks Bramble where the giant yawns.","09:31:37 bramble":"Hide as a statue three times, and pigeons move into his hair.","08:04:19 moss":"Moss lights up the wire he is about to trip on.","07:58:39 pip":"Pip tells Otto where the newest sounds are.","07:58:40 bramble":"Bramble asks Moss to light up the wires he might trip on.","08:00:17 pip":"Pip finished the thunder. If nobody wakes, Mum snores in tune."},ny={"05:43:22 juno":"cat","07:22:29 otto":1,"07:30:45 bramble":"cat","05:00:06 moss":1,"06:23:40 juno":1,"04:32:08 fig":1,"04:01:58 tuck":1,"07:43:09 pip":"cat"},dp=i=>i.type!=="handoff"&&ny[i.t.slice(11,19)+" "+i.who],iy=/[\/_=?{}()<>\[\]#]|\w\.\w|[a-z][A-Z]|\b(sim|state|event|events|commit|render|css|url|tests?|files?|cache|loader|seed|replay|params?|code|repo|build|script|frames?|fps|ms|bug|API|data|server|deploy|release|push|module|draw calls|triangles|units?)\b/i;function su(i){let t=i.t.slice(11,19)+" "+i.who,e=as(i.who),n=i.to?as(i.to).replace(/^(The|A) /,a=>a.toLowerCase()):"",s=nu[t+">"+(i.to||"")]||i.type==="handoff"&&nu[t+">"]||nu[t];if(s)return s;let r=(String(i.text||"").split(/(?<=[.!?])\s+(?=[A-Z0-9])/)[0]||"").replace(/[.:;,]$/,"");return r.length>8&&r.length<74&&!iy.test(r)?n?`${e} to ${n}: ${r}.`:`${e}: ${r}.`:{start:`${e} starts work.`,done:`${e} finished a new piece of the game.`,handoff:`${e} made something for ${n}.`,blocked:`${e} is stuck and needs help.`,unblocked:`${e} is not stuck any more!`,bye:`${e} is going to bed.`}[i.type]||""}var Ls=[["03:59:00","01","bramble","The game is only grey boxes."],["04:01:30","02","bramble","A foot! And a city of boxes."],["04:15:30","03","tuck","The giant has a face."],["04:16:40","04","moss","The glow shows where his foot will land."],["04:24:30","05","tuck","He carries his shoes. He is sneaking home."],["05:06:53","07","fig","Mum waits up, and she writes it all down."],["05:07:33","08","moss","Wake people up, and the whole town lights up."],["05:09:00","10","moss","Big feet, small street."],["05:23:09","09","moss","A canal to step over."],["06:19:03","11","moss","A whole city to tiptoe across."],["07:11:20","12","bramble","A dog barks. Hold still!"],["07:11:37","13","moss","Sunrise. He is almost home."],["07:19:09","14","fig","Mum catches him at the door."],["07:45:10","16","tuck","He leans into the storm."],["07:45:31","15","moss","Now it snows."],["07:49:30","17","bramble","You choose where he steps."],["08:41:26","hole","kit","",{off:1,ring:[.41,.53,.125]}],["09:00:02","gap","moss","",{off:1,ring:[.135,.545,.118]}],["09:22:52","mended","moss","",{off:1,ring:[.135,.545,.118,1]}],["09:22:53","18","moss","Mum's house is whole again."],["09:28:35","19","fig","Mum looks at his socks."],["09:31:37","20","bramble","Pigeons move into his hair."]].map(([i,t,e,n,s])=>({ms:Date.parse("2026-12-29T"+i+"Z"),f:t,who:e,cap:n,...s})),Pa=(i,t,e)=>{let n=null;for(let s of Ls)s.who===i&&s.ms<=t+1500&&(!e||Math.abs(s.ms-t)<1500)&&(!e||!n)&&(n=s);return n},pp={wall:{from:"08:35:46",keep:["08:50:04 moss","09:22:52 moss","10:07:16 panel-f"],away:["judge","panel-e","panel-h"],beats:[{to:"08:41:26",x:170,shot:"wide"},{to:"08:50:04",x:170,shot:"close",who:"kit",act:["talk","front"],say:"Kit finds a hole in the wall of Mum's house.",pics:["hole"]},{to:"09:00:02",x:400,shot:"close",who:"moss",act:["talk","front"],say:"Moss goes to mend it."},{to:"09:22:52",x:400,on:1,act:["work","work"],pics:["gap"]},{to:"09:23:02",x:3,on:1,act:["cheer","show"],say:"The wall is whole again!",pics:["mended"]},{to:"09:23:14",x:3,shot:"follow",say:"A tiny house for the roof."},{to:"09:41:00",x:400,shot:"board",say:"Now it is in the game."},{to:"10:07:16",x:400,shot:"hall",say:"Now AI judges play the game."},{to:"10:07:32",x:3,on:1,bare:1,say:"They give it points out of ten."},{to:"10:07:37",x:3,shot:"wide"}]}};var{sin:sy,cos:ry,PI:Ar}=Math,mp=(i,t,e,n)=>i.cyl(.23,.23,.4,{at:[0,.24,0],c:t,m:ee,k:e,q:22}).cyl(.17,.23,.07,{at:[0,.47,0],c:t,m:ee,k:e*.8,q:22}).cyl(.19,.19,.1,{at:[0,.55,0],c:n,m:n==="#b18a52"?dt:Ft,q:22}).ring(.23,.018,{at:[0,.05,0],rot:[Ar/2,0,0],c:"#dfeee6",q:24}).ring(.225,.014,{at:[0,.44,0],rot:[Ar/2,0,0],c:"#dfeee6",q:24}),gp={tuck(i){for(let t=0;t<6;t++)i.cyl(.165,.165,.105,{at:[0,.66-t*.1,-.06],c:t%2?"#b8352c":"#ecdfc2",m:ce,k:13,q:18});i.ball(.185,{at:[0,.15,-.03],c:"#ecdfc2",m:ce,k:13}).ball(.17,{at:[0,.13,.15],sc:[1,.85,1.1],c:"#b8352c",m:ce,k:13}).ball(.16,{at:[0,.125,.3],sc:[1,.85,1],c:"#ecdfc2",m:ce,k:13}).ball(.085,{at:[-.03,.14,.44],c:"#e3a184",m:k}).ring(.17,.035,{at:[0,.72,-.06],rot:[Ar/2,0,0],c:"#ecdfc2",m:ce,k:13})},moss(i){mp(i,"#c98a35",.75,"#8b6632");for(let[t,e,n,s]of[[.05,.22,.2,.075],[-.11,.34,.17,.05],[.13,.38,.16,.04],[-.06,.12,.2,.045]])i.ball(s,{at:[t,e,n],c:"#ffe3a0",m:ee,k:4})},pip(i){mp(i,"#3d8c86",.6,"#b18a52");let t=(e,n,s)=>{for(let[r,a,o,l]of[[0,.5,1,0],[0,0,1.3,.8],[0,-.5,1,0]])i.box(o*s,.26*s,.05,{at:[e+r*s,n+a*s,.235],rot:[0,0,l],c:"#f7f0df",m:ee,k:1.3,r:.008})};t(-.06,.19,.17),t(.09,.35,.1)},bramble(i){i.cyl(.36,.4,.16,{at:[0,.1,0],c:"#98a29a",m:ke,q:9}).cyl(.33,.36,.03,{at:[0,.19,0],c:"#b3b9ab",m:ke,q:9}),i.ball(.12,{at:[-.02,.2,.07],sc:[.85,.2,1.35],c:"#d08e4c"});for(let t=0;t<5;t++)i.ball(.037-.003*t,{at:[-.1+t*.045,.205,-.12+.015*t*t*.5],sc:[1,.5,1],c:"#d08e4c"});for(let t=0;t<6;t++)i.ball(.07,{at:[ry(t*1.4)*.37,.07,sy(t*1.4)*.37],sc:[1,.7,1],c:"#5f8042",m:k,q:7})},fig(i){i.box(.62,.17,.15,{at:[0,.66,0],c:"#d6a02e",m:k,r:.04}).box(.17,.4,.15,{at:[0,.45,0],c:"#d6a02e",m:k,r:.04});for(let t=0;t<3;t++)i.cyl(.125,.125,.08,{at:[0,.28-t*.075,0],c:t%2?"#ecdfc2":"#b8352c",m:ce,k:13});i.ball(.13,{at:[0,.1,.02],c:"#ecdfc2",m:ce,k:13}).ball(.12,{at:[0,.1,.16],sc:[1,.85,1.3],c:"#b8352c",m:ce,k:13}).ball(.055,{at:[0,.1,.3],c:"#e3a184",m:k})},juno(i){i.cyl(.11,.11,.72,{at:[0,.16,0],rot:[0,0,Ar/2],c:"#f0e4c8",m:Pe,q:18});for(let t of[-1,1])i.cyl(.13,.13,.04,{at:[t*.37,.16,0],rot:[0,0,Ar/2],c:"#a08470",m:dt,q:18}).ball(.05,{at:[t*.43,.16,0],c:"#c9a15a",m:Ft});i.cyl(.118,.118,.09,{at:[0,.16,0],rot:[0,0,Ar/2],c:"#7b3b5a",m:k,q:18}).ball(.22,{at:[0,.43,0],sc:[1,1,.35],c:"#e9efdf",m:ee,k:1.35}).ball(.045,{at:[-.07,.48,.07],sc:[1,1,.3],c:"#bfcabb",m:ee,k:1}).ball(.03,{at:[.08,.4,.075],sc:[1,1,.3],c:"#bfcabb",m:ee,k:1})},wren(i){i.box(.42,.6,.28,{at:[0,.3,0],c:"#7a5a4c",m:Le,r:.01});for(let t=0;t<3;t++)for(let e of[-1,1])i.box(.14,.14,.03,{at:[e*.1,.12+t*.19,.14],c:["#ffbf73","#f7a35e","#ffd08a"][t],m:ee,k:1.7,r:0});i.flat([[-.28,0],[.28,0],[.05,.26]],.34,{at:[0,.6,-.17],c:"#43565e",m:ke})},otto(i){i.box(.32,.32,.24,{at:[0,.34,0],c:"#4d9a8f",m:Ft,r:.04}).box(.27,.22,.23,{at:[0,.62,0],c:"#c9cfcc",m:Ft,r:.04}).cyl(.01,.01,.12,{at:[0,.78,0],c:"#8b6632"}).ball(.035,{at:[0,.85,0],c:"#ffb46a",m:ee,k:3});for(let t of[-1,1])i.ball(.045,{at:[t*.07,.64,.12],c:"#ffe0a0",m:ee,k:2.2}).box(.12,.2,.24,{at:[t*.09,.1,.03],c:t>0?"#b8352c":"#ecdfc2",m:k,r:.04}).cyl(.03,.03,.26,{at:[t*.21,.34,.03],rot:[.4,0,0],c:"#8d989b",m:Ft})},other(i){i.box(.6,.42,.05,{at:[0,.26,0],c:"#f3e9d0",m:Pe}).flat([[-.3,.21],[.3,.21],[0,-.05]],.01,{at:[0,.26,.027],c:"#dccba4",m:Pe}).ball(.06,{at:[0,.24,.045],sc:[1,1,.4],c:"#b4483a"})}},ru=(i,t)=>{let e=new Me;(gp[i]||gp.other)(e);let n=e.mesh(t);return n.scale.setScalar(1.6),n};var{sin:Ds,cos:Ns,PI:ti}=Math,os=(i,t="#8a6038")=>i.cyl(.3,.32,.06,{at:[0,.03,0],c:t,m:dt,q:24}),ay={cottage(i){i.box(.56,.3,.36,{at:[0,.21,0],c:"#c2a884",m:Le,r:.01}).box(.24,.42,.4,{at:[0,.27,.02],c:"#cdb48e",m:Le,r:.01}),i.flat([[-.4,0],[.4,0],[.26,.2],[-.26,.2]],.46,{at:[0,.35,-.23],c:"#b98a45",m:k}).flat([[-.2,0],[.2,0],[0,.3]],.5,{at:[0,.46,-.23],c:"#c99a50",m:k}),i.box(.13,.26,.03,{at:[0,.19,.225],c:"#2f7f78",m:dt}).ball(.012,{at:[.04,.19,.245],c:"#e0b04e"});for(let t of[-1,1])i.box(.1,.1,.02,{at:[t*.2,.25,.185],c:"#ffd48a",m:ee,k:2.2,r:0}).ball(.05,{at:[t*.2,.12,.21],c:t>0?"#c8413a":"#7a5aa8",m:k}).ball(.05,{at:[t*.13,.1,.22],c:"#5f8a4a",m:k});i.box(.09,.22,.09,{at:[-.22,.62,-.05],c:"#a5493a",m:Le}).box(.09,.2,.09,{at:[.24,.6,-.05],c:"#a5493a",m:Le}),i.cyl(.3,.34,.06,{at:[0,.03,.03],c:"#5b7a4a",m:k,q:24})},snow(i){os(i,"#5b4a63"),i.ball(.3,{at:[0,.36,0],c:"#8fc0d4",m:ee,k:.55}),i.box(.16,.16,.1,{at:[-.03,.3,.24],c:"#c4b79a"}).flat([[-.12,0],[.12,0],[0,.13]],.12,{at:[-.03,.38,.18],c:"#f4f8f6"}).box(.05,.05,.02,{at:[-.03,.3,.3],c:"#ffd48a",m:ee,k:2.4,r:0});for(let t=0;t<16;t++){let e=t*2.4,n=.25*Math.sqrt((t+1)/17);i.ball(.018,{at:[Ns(e)*n,.38+Ds(e)*n,.2+.08*(1-n*3)],c:"#ffffff",m:ee,k:1.6,q:6})}},mill(i){os(i,"#5b7a4a"),i.cyl(.12,.2,.5,{at:[0,.3,0],c:"#d9cdb2"}).cone(.16,.18,{at:[0,.63,0],c:"#7a4a34"});for(let t=0;t<4;t++){let e=t*ti/2+.4;i.box(.09,.36,.015,{at:[Ns(e)*.2,.55+Ds(e)*.2,.2],rot:[0,0,e-ti/2],c:"#efe3c6"})}},horn(i){os(i),i.box(.36,.16,.3,{at:[0,.14,0],c:"#6b3f26",m:dt}).cyl(.13,.13,.02,{at:[0,.23,.02],c:"#1b1b1d"}).spin([[.03,0],[.04,.1],[.08,.22],[.18,.34],[.32,.42]],{at:[-.04,.24,-.08],rot:[.85,0,0],c:"#e0b04e",m:Ft,q:26})},drum(i){os(i),i.cyl(.27,.27,.3,{at:[0,.24,0],c:"#b8352c",q:28}).cyl(.275,.275,.02,{at:[0,.4,0],c:"#f4ead2",m:Pe,q:28}).ring(.27,.02,{at:[0,.39,0],rot:[ti/2,0,0],c:"#e0b04e",m:Ft,q:28}).ring(.27,.02,{at:[0,.09,0],rot:[ti/2,0,0],c:"#e0b04e",m:Ft,q:28});for(let t=0;t<8;t++){let e=t*ti/4;i.box(.02,.3,.02,{at:[Ns(e)*.272,.24,Ds(e)*.272],rot:[0,-e,.25*(t%2?1:-1)],c:"#efe3c6"})}for(let t of[-1,1])i.cyl(.014,.014,.42,{at:[t*.1,.5,.05],rot:[.5,0,t*-.7],c:"#c49a62",m:dt}).ball(.035,{at:[t*-.03,.66,.15],c:"#efe3c6"})},bell(i){os(i);for(let t of[-1,1])i.box(.05,.7,.05,{at:[t*.26,.38,0],c:"#8a6038",m:dt});i.box(.62,.06,.06,{at:[0,.74,0],c:"#8a6038",m:dt}).spin([[.05,.24],[.11,.2],[.14,.06],[.22,-.08],[.23,-.1]],{at:[0,.44,0],c:"#e0b04e",m:Ft,q:26}).ball(.05,{at:[0,.33,0],c:"#8b6632",m:Ft})},mum(i){i.box(.5,.2,.36,{at:[0,.14,0],c:"#a8332a",m:k,r:.06}).box(.48,.52,.14,{at:[0,.36,-.15],c:"#b8413a",m:k,r:.08});for(let t of[-1,1])i.box(.11,.26,.36,{at:[t*.24,.24,0],c:"#b8413a",m:k,r:.05});i.ball(.17,{at:[0,.34,.03],sc:[1,1.05,.8],c:"#6d3a55",m:ce,k:12}).ball(.125,{at:[0,.56,.05],c:"#e3ab84",m:k}).ball(.045,{at:[0,.55,.18],c:"#d98a68",m:k});for(let t of[-1,1])i.ball(.02,{at:[t*.045,.595,.16],c:"#241a16"});for(let t=0;t<5;t++)i.cyl(.035,.035,.1,{at:[(t-2)*.058,.68-Math.abs(t-2)*.02,.04],rot:[0,0,ti/2],c:t%2?"#c98f8a":"#7a4a30",q:10});i.box(.3,.1,.3,{at:[0,.22,.1],rot:[.2,0,0],c:"#d6a02e",m:ce,k:10,r:.04})},letter(i){os(i),i.box(.44,.56,.02,{at:[0,.36,0],rot:[-.08,0,.05],c:"#f4ead2",m:Pe});for(let t=0;t<4;t++)i.box(.3-.05*(t%2),.025,.01,{at:[-.02,.5-t*.08,.02+t*.007],rot:[-.08,0,.05],c:t?"#3a4a66":"#b8352c",r:0});for(let t of[-1,1])i.ball(.035,{at:[t*.025+.1,.17,.045],c:"#c8332a"});i.cone(.05,.07,{at:[.1,.125,.045],rot:[ti,0,0],c:"#c8332a",q:12})},step(i){i.cyl(.34,.37,.14,{at:[0,.07,0],c:"#98a29a",m:ke,q:9}),i.box(.07,.62,.07,{at:[0,.42,-.16],c:"#8a6038",m:dt});for(let[t,e,n]of[[.66,1,"#efdcae"],[.5,-1,"#d6a02e"]])i.flat([[-.2,-.06],[.14,-.06],[.24,0],[.14,.06],[-.2,.06]].map(([s,r])=>[s*e,r]).sort(()=>0),.03,{at:[0,t,-.11],c:n,m:dt});i.ball(.1,{at:[0,.15,.1],sc:[.8,.2,1.4],c:"#ffe0a0",m:ee,k:1.7});for(let t=0;t<4;t++)i.ball(.03,{at:[-.07+t*.045,.155,-.05+.01*t*t],sc:[1,.5,1],c:"#ffe0a0",m:ee,k:1.7,q:8})},nest(i){os(i,"#6b4a34");for(let t=0;t<16;t++){let e=t*.8,n=.24+.03*(t%3);i.wire([[Ns(e)*n,.16+.03*(t%4),Ds(e)*n],[Ns(e+.5)*(n+.03),.2+.03*(t%3),Ds(e+.5)*(n+.03)],[Ns(e+1)*n,.15+.03*(t%4),Ds(e+1)*n]],.02,{c:["#a77c48","#8a6038","#c49a62"][t%3],m:dt,seg:5,q:5})}for(let[t,e,n]of[[-.1,.02,1],[.12,-.02,.85]])i.ball(.13*n,{at:[t,.32,e],c:"#8fa6b4",m:k}).ball(.085*n,{at:[t,.47*n+.04,e+.05],c:"#7d95a5",m:k}).cone(.02,.07,{at:[t,.47*n+.03,e+.14],rot:[ti/2,0,0],c:"#e0a04e",q:6}).ball(.015,{at:[t+.03,.49*n+.05,e+.12],c:"#15100e"})},camera(i){for(let t=0;t<3;t++){let e=t*2.09+.5;i.wire([[0,.36,0],[Ns(e)*.2,0,Ds(e)*.2]],.018,{c:"#8a6038",m:dt,seg:2})}i.box(.2,.2,.3,{at:[0,.46,0],c:"#3a4348",m:Ft}).cyl(.06,.08,.13,{at:[0,.46,.2],rot:[ti/2,0,0],c:"#b98f4b",m:Ft}).cyl(.055,.055,.02,{at:[0,.46,.27],rot:[ti/2,0,0],c:"#9ccfd4",m:ee,k:1.1});for(let t of[-.08,.08])i.ring(.1,.02,{at:[.1,.67,t],rot:[0,ti/2*.3,0],c:"#c8543f",m:Ft,q:20}).ring(.03,.015,{at:[.1,.67,t],rot:[0,ti/2*.3,0],c:"#c8543f",m:Ft,q:10})},robot(i){i.box(.3,.28,.2,{at:[0,.32,0],c:"#4d9a8f",m:Ft,r:.04}).box(.25,.2,.19,{at:[0,.58,0],c:"#c9cfcc",m:Ft,r:.04}).cyl(.01,.01,.1,{at:[0,.72,0],c:"#8b6632"}).ball(.032,{at:[0,.78,0],c:"#ffb46a",m:ee,k:3});for(let t of[-1,1])i.ball(.042,{at:[t*.06,.6,.1],c:"#ffe0a0",m:ee,k:2.2}).box(.11,.18,.2,{at:[t*.085,.09,.03],c:t>0?"#b8352c":"#ecdfc2",m:k,r:.04}).cyl(.028,.028,.24,{at:[t*.19,.32,.03],rot:[.4,0,0],c:"#8d989b",m:Ft})},sock(i){for(let t=0;t<6;t++)i.cyl(.13,.13,.08,{at:[0,.56-t*.075,-.05],c:t%2?"#b8352c":"#ecdfc2",m:ce,k:13,q:18});i.ball(.14,{at:[0,.13,-.02],c:"#ecdfc2",m:ce,k:13}).ball(.13,{at:[0,.11,.12],sc:[1,.85,1.2],c:"#b8352c",m:ce,k:13}).ball(.06,{at:[0,.11,.27],c:"#e3a184",m:k})},house(i){i.box(.4,.52,.26,{at:[0,.26,0],c:"#7a5a4c",m:Le,r:.01});for(let t=0;t<3;t++)for(let e of[-1,1])i.box(.13,.12,.03,{at:[e*.095,.1+t*.165,.13],c:["#ffbf73","#f7a35e","#ffd08a"][t],m:ee,k:1.7,r:0});i.flat([[-.26,0],[.26,0],[.05,.24]],.32,{at:[0,.52,-.16],c:"#43565e",m:ke})},globe(i){os(i),i.ball(.24,{at:[0,.4,0],c:"#3f7f98",m:Cn});for(let[t,e,n]of[[-.08,.48,.2],[.1,.38,.2],[-.02,.3,.2],[.12,.52,.13]])i.ball(.09,{at:[t,e,n*.85],sc:[1.1,.8,.5],c:"#7f9a55",m:k});i.ring(.29,.015,{at:[0,.4,0],rot:[0,.5,0],c:"#e0b04e",m:Ft,q:30}).cyl(.02,.04,.12,{at:[0,.12,0],c:"#e0b04e",m:Ft})}},oy={moss:["cottage","mill","snow"],pip:["horn","bell","drum"],fig:["letter","mum"],bramble:["step","nest"],kit:["camera"],otto:["robot"],wren:["house"],juno:["globe"],tuck:["sock"]},ly={"09:22:52 moss":"cottage","07:45:31 moss":"snow","06:19:03 moss":"mill","08:15:13 moss":"snow","05:07:33 moss":"cottage","09:28:35 fig":"mum","07:19:09 fig":"mum","05:06:53 fig":"mum","09:31:37 bramble":"nest","08:00:17 pip":"drum"},xp=(i,t,e,n)=>{let s=new Me,r=oy[i]||["house"];return ay[ly[t]||r[e%r.length]](s),s.mesh(n)},_p=["juno","wren","pip","moss","bramble","fig","kit","otto"];var{sin:Se,cos:au,abs:La,PI:bn,min:sn,max:Hi}=Math,ei=(i,t,e)=>new N(i,t,e),ou={juno:"director",bramble:"gameplay",moss:"city",tuck:"giant",pip:"sound",wren:"studio",fig:"cinema",otto:"interface"},lu={gameplay:"gameplay",city:"city",giant:"giant",sound:"sound",studio:"studio",cinema:"cinema",interface:"cinema",tester:"interface"},cy={director:"quill",gameplay:"hammer",city:"paint",giant:"knit",sound:"bow",studio:"hammer",interface:"fix",cinema:"paint",tester:"play"},hy={director:"pull",gameplay:"bounce",city:"pull",giant:"crank",sound:"crank",studio:"hammer",interface:"crank",cinema:"crank",tester:"play"},yp={write:["work",0],edit:["work",5],read:["read",5],look:["look",5.5],search:["search",4],run:["run",0],test:["run",0],wait:["sip",0],message:["throw",1.7],spawn:["throw",1.7],commit:["cheer",1.6],error:["fumble",5],start:["wave",2.6],finish:["talk",2.5]},uy={work:"work",run:"run",read:"show",look:"show",search:"dig",sip:"front",throw:"front",cheer:"show",fumble:"show",talk:"front",think:"show",nap:"bed",tug:"work",bring:"lift",reach:"lift",aloft:"show",wave:"show",stretch:"bed"};var vp=10*6e4,ac=[{z:.72,y:0},{z:-.5,y:.48}],fy=.74,dy=["pad","book","cup","case","letter","lens"],oc=class{constructor(t,e){this.scene=t,this.W=e,this.actors=new Map,this.fly=[],this.later=[],this.jobs=[],this.cues=[],this.city=0,this.live=!1,this.pins=0,this.lines=0,this.pieceN=0,this.scores=[],this.roles={},this.parties=[],this.rows=[null,null],this.street={id:"street",group:new ve,light:e.night,hoses:e.streetHoses,s:1,w:99,st:{},X:n=>n,jolt(){},act:[]},t.add(this.street.group)}isGuest(t,e){if(ou[t])return!1;if((e||this.roles[t])==="judge"||/^panel-/.test(t))return!0;if(this.actors.has(t))return!1;let n=lu[e||this.roles[t]]||"interface";return[...this.actors.values()].filter(s=>s.id===n).length>1}build(t,e,n,s,r,a){let o=new ec(s,n.light,n.hoses,r);n.group.add(o.root),(n.act||=[]).push(o);let l={who:t,id:e,room:n,p:o,n:0,beats:[],cur:null,asleep:!1,last:0,open:null,tools:jd(n.light,a),born:this.t||0,idle:Rt(r*99)*9};for(let c in l.tools)o.root.add(l.tools[c]);if(l.pic=new ve,l.picM=hn(wr(),1,1,.95),!a){l.needle2=l.tools.needle.clone(),o.root.add(l.needle2);let c=new Ie(new Zn(1.07,1.1,.03),n.light.mat),h=c.geometry.attributes.position.count;c.geometry.setAttribute("color",new Ze(new Float32Array(h*3).fill(.6),3)),c.geometry.setAttribute("aM",new Ze(new Float32Array(h*2).map((u,f)=>f%2?0:5),2)),c.geometry.setAttribute("aU",new Ze(new Float32Array(h*2),2)),c.position.z=-.022,l.pic.add(c,l.picM)}return l.pic.visible=!1,o.root.add(l.pic),l}actor(t,e){let n=this.actors.get(t);if(n)return n;e||=this.roles[t];let s=ou[t]||lu[e]||"interface",r=[...this.actors.values()].filter(c=>c.id===s).length,a=this.W.rooms[s],o=(.13+t.split("").reduce((c,h)=>c*31+h.charCodeAt(0),7)%997/997)%1;n=this.build(t,s,a,Yh(t,e),o),n.n=r;let l=a.st.lift;return n.p.x=l[0],n.p.z=l[1],n.p.yaw=-l[2],a.open=1,this.actors.set(t,n),n}party(t){if(t.src==="say"&&!this.parties.some(r=>r.who===t.who&&!r.over)){let r=this.parties.find(a=>!a.over&&a.who.startsWith(t.who));r&&(t={...t,who:r.who})}let e=this.parties.find(r=>r.who===t.who&&!r.over);if(this.past||=new Set,!e&&t.kind!=="start"&&this.past.has(t.who))return;this.past.add(t.who),(!e||t.kind==="start"&&e.last&&t.ms-e.last>1e3&&e.scored)&&(e={who:t.who,cast:t.cast||[/^panel-/.test(t.who)?"Judge":t.who[0].toUpperCase()+t.who.slice(1)],members:null,state:"come",turn:0,last:t.ms,born:this.t||0},this.parties.push(e),this.live&&(this.arrive(e),this.cue(7,{fixed:()=>ei(5,2,0),text:e.cast.length>1?"Five AI judges are here to play the game.":"An AI judge is here to play the game.",get over(){return e.inT&&e.inT+.7}},12,"door",t.who))),e.last=t.ms,t.cast&&!e.members&&(e.cast=t.cast);let n=this.live&&!this.mute;if(this.mute&&t.type==="done"&&e.members){e.over=1,e.state="out",e.row!==void 0&&(this.rows[e.row]=null);return}if(t.kind==="look"&&t.shot&&(e.frames||=[],Is(t.shot,r=>{r.as>1.7&&r.as<1.86&&r.lum>.16&&(e.frames.push(r),e.frames.length>10&&e.frames.shift())})),t.src==="say"){if(t.type==="done"){let r=[...String(t.text||"").matchAll(/([A-Z][A-Za-z'-]+)[\s:]+(\d{1,2}(?:\.\d+)?)(?![\d%])/g)].filter(l=>+l[2]<=10&&e.cast.includes(l[1])).map(l=>[l[1],l[2]]),a=/^\s*(\d{1,2}(?:\.\d+)?)\b[\s,:.-]*(.*)$/.exec(t.text||"");!r.length&&a&&+a[1]<=10&&(r.push([e.cast[0],a[1]]),e.quip=a[2]);let o=r.join("/");if(this.tallied||=new Set,r.length&&this.tallied.has(o))return;r.length?(this.tallied.add(o),e.scored=r,this.scores.push(...r.map(([l,c])=>({who:l,n:c}))),n?e.show=1:e.over=1):n&&e.members&&this.speak(e.members[0],t.text)}else n&&e.members&&this.speak(e.members[e.turn++%e.members.length],t.text);return}if(t.kind==="finish"){n?e.finished=this.t:e.over=1;return}if(t.kind==="look"&&t.shot&&(this.W.rooms.tester.showing=t.shot),!n||!e.members||!yp[t.kind]||["message","spawn","start","commit"].includes(t.kind))return;let s=e.members[e.turn++%e.members.length];s.beats=[{act:t.kind==="error"?"fumble":t.kind==="read"?"read":t.kind==="search"?"search":"play",dur:t.kind==="error"?5:4,cap:Ia(t,"tester",s.name0)}],t.kind==="error"&&(s.cur=null),this.cue(t.kind==="look"?4:2.2+Rt(t.ms%991),s,6,"hall",t.who)}speak(t,e){t.say={text:`${t.name0} has something to say.`,t0:this.t,dur:5.5},this.cue(6,t,6,"hall",t.who)}arrive(t,e){let n=t.cast.length;t.members=t.cast.map((r,a)=>{let o=r.split("").reduce((c,h)=>c*31+h.charCodeAt(0),11)%997/997,l=this.build(t.who+"/"+r,"tester",this.street,Yh(r,"judge"),o,dy);return l.guest=1,l.name0=r,l.i=a,l.p.root.scale.setScalar(n>1?fy:1),l.p.x=12.6+a*.75,l.p.z=.85+a%2*.22,l.tag=np(r),l.p.root.add(l.tag),l.tools.pad&&l.tools.pad.scale.setScalar(1.25),this.actors.set(l.who,l),l});let s=this.rows.indexOf(null);this.cut&&s>=0&&(this.rows[s]=t,t.row=s,t.state="in",this.W.rooms.tester.open=1,t.members.forEach((r,a)=>{this.into(r,this.W.rooms.tester),r.p.x=(a-(n-1)/2)*.82,r.p.z=ac[s].z,r.p.y=ac[s].z<-.12?ac[s].y:0}))}leave(t){let e=t.room.act;e.splice(e.indexOf(t.p),1),t.room.group.remove(t.p.root),t.p.root.traverse(n=>{n.isMesh&&n.geometry.dispose()}),this.actors.delete(t.who)}into(t,e){let n=t.room.act;n.splice(n.indexOf(t.p),1);let s=t.room.group.localToWorld(ei(t.p.x,0,t.p.z)),r=e.group.worldToLocal(s);t.p.move(e.group,e.light,e.hoses),t.card&&(t.card.visible=!1),t.p.x=r.x,t.p.z=r.z,t.p.y=r.y,(e.act||=[]).push(t.p),t.room=e}world(t,e=1){return t.room.group.localToWorld(ei(t.p.x,e,t.p.z))}hands(t,e=.25){let n=t.p.hands;t.p.root.updateMatrix();let s=n[0].position.clone().add(n[1].position).multiplyScalar(.5);return s.y+=e-.3,s.z+=.16,t.room.group.localToWorld(s.applyMatrix4(t.p.root.matrix))}cue(t,e,n,s,r){this.cut&&s==="follow"&&(this.flying=e),this.live&&!this.cut&&this.cues.push({score:t,at:e,dur:n,zoom:s,who:r,born:this.t})}get talking(){let t=0;for(let e of this.actors.values())e.say&&t++;return t}get busy(){return this.jobs.length+this.fly.length*.5+[...this.actors.values()].filter(t=>t.cur||t.beats.length).length*.34}event(t){t.role&&(this.roles[t.who]=t.role),t.kind==="spawn"&&t.to&&t.role&&(this.roles[t.to]=t.role);let e=t.src==="say";if(this.mute=e&&this.cut&&(t.type==="handoff"||!this.cut.has(t.t.slice(11,19)+" "+t.who)),this.isGuest(t.who,t.role)){this.away&&this.away.includes(t.who)&&this.live||this.party(t);return}if(t.kind==="finish"&&!this.actors.has(t.who))return;let n=this.actors.has(t.who),s=this.actor(t.who,t.role),r=this.live&&!this.mute;s.last=t.ms;let a=()=>{s.asleep&&(s.asleep=!1,s.cur=null,r&&!s.guest&&(s.beats=[{act:"stretch",dur:2.2,cap:`${as(s.who)} is back at work.`}],this.cue(4,s,5,"close",s.who)))};if(r&&!n&&!s.guest&&(s.beats.push({act:"wave",dur:2.6,cap:`${as(s.who)} starts work.`}),this.cue(6,s,6,"close",s.who)),e){t.type==="blocked"&&(s.blocked=1,this.calamity(s,1)),s.blocked&&(t.type==="unblocked"||t.type==="done")&&(s.blocked=0,this.calamity(s,0)),t.type==="bye"?s.asleep=!0:t.type!=="done"?a():s.asleep=!1,t.type==="done"&&!s.guest&&(this.pins++,this.finished(s,1,t)),t.type==="handoff"&&this.pins++;let c=t.type==="handoff"&&t.to&&this.actors.get(t.to),h=su(t);if(!r){c&&c!==s&&!c.guest&&!s.guest&&this.present(s,c);return}let u=dp(t),f=s.say&&s.say.big&&this.t-s.say.t0<s.say.dur?s.say:null;if(f&&!c)return;s.say={text:h,big:u,ms:t.ms,t0:this.t,dur:u?8.5:oe(2.6+h.length*.06,4.2,7)},c&&c!==s&&!c.guest&&!s.guest?(this.jobs.filter(d=>!d.plane).length>1?this.present(s,c):this.jobs.push({from:s,to:c,k:0,phase:0,waiting:1,say:s.say}),s.say=f):(s.beats=s.beats.slice(-1),s.beats.unshift({act:t.type==="done"?"cheer":t.type==="blocked"?"tug":"talk",dur:t.type==="done"?2.8:4,cap:null}),s.cur=null,u==="cat"&&(this.calamity(s,1),s.catOff=this.t+9),this.cue(u?9:t.type==="note"||t.type==="start"?6:8,s,u||t.type==="blocked"?8:6.5,"close",t.who));return}if((t.kind==="ok"||t.kind==="error")&&(s.open&&s.open.n===t.n&&(s.open.shut=!0,s.open=null),t.kind==="ok"))return;if(t.kind==="finish"){s.asleep=!0,r&&s.beats.push({act:"talk",dur:2.6,cap:Ia(t,s.id)});return}if(t.kind==="think"){a();return}if(a(),s.id==="giant"&&(t.kind==="write"||t.kind==="edit")&&(this.lines+=t.add||2,this.W.sockLen=1.4+17*(1-Math.exp(-this.lines/5200))),t.kind==="commit"&&!s.guest&&this.finished(s,0,t),t.kind==="look"&&t.shot&&s.room.pin(t.shot),!r)return;let o=yp[t.kind];if(!o)return;let l={act:o[0],kind:t.kind,dur:o[1]||(t.kind==="write"?oe(4+(t.add||0)/22,4.5,14):3),cap:Ia(t,s.id),shot:t.shot,n:t.n,born:this.t};if((t.kind==="run"||t.kind==="test"||t.kind==="wait")&&(l.hold=!0,s.open=l),t.kind==="error"?(s.beats.unshift(l),s.cur=null,this.cue(7,s,5.4,"close",s.who)):s.beats.push(l),s.beats.length>3&&s.beats.splice(0,s.beats.length-3),(t.kind==="message"||t.kind==="spawn")&&t.to&&!this.cut&&this.jobs.filter(c=>c.plane).length<4){let c=this.actors.get(t.to),h={plane:!0,from:s,name:t.to,role:t.role,to:c,k:0,wait:1.1,text:Ia(t,s.id)};this.jobs.push(h),this.cue(6,{job:h},6.5,"plane",s.who)}t.kind==="look"&&t.shot?this.cue(4.5,s,6.5,"close",s.who):t.kind==="write"&&t.add>60?this.cue(3.5,s,7,"close",s.who):t.kind==="test"?this.cue(3,s,6,"close",s.who):this.cue(1+Rt(t.ms%997),s,6,"close",s.who)}present(t,e){let n=ru(t.who,e.room.light);this.scene.add(n),e.room.group.attach(n),n.userData.in=1,e.room.give(n),n.position.set(...n.userData.slot)}finished(t,e,n){let s=this.W,r=[];if(e&&t.who==="tuck"&&(r=s.nextGiant()),!r.length&&e){let g=xp(t.who,n.t.slice(11,19)+" "+t.who,t.made=(t.made??-1)+1,s.night),v=_p.indexOf(t.who);g.position.set(-4.72+(v<0?7:v)*.655,0,0),g.rotation.y=.12,g.visible=!1,s.rail.add(g),r=[g],g.userData.show=()=>{t.onRail&&t.onRail!==g&&s.rail.remove(t.onRail),t.onRail=g}}if(!r.length){if(t.who!=="moss")return;r=[s.cityBit(this.city++,0)]}let a=()=>{for(let g of r)g.visible=!0,g.userData.show&&g.userData.show()};if(this.still||this.mute&&this.later.length){this.later.push(a);return}if(!this.live||this.mute||this.fly.length>4){a();return}let o=r[0],l=this.world(t,1.2),c=s.balloonMesh(["#c8543f","#4d9a8f","#e0b04e","#7c6aa8","#5f9aa0"][this.pieceN++%5]);this.scene.add(c),o.geometry.computeBoundingBox();let h=o.geometry.boundingBox,u=h.getCenter(ei()),f=h.getSize(ei()).length(),d=e?1.2/Hi(f,.3):1.5,m=new Ie(o.geometry,s.night.mat);m.scale.setScalar(d),m.position.copy(u).multiplyScalar(-d).add(ei(0,e?-.5:-.22,0)),c.add(m),c.scale.setScalar(.01),o.parent.updateWorldMatrix(!0,!1);let _=o.parent.localToWorld(o.position.clone().add(u)),p={b:c,m:o,mini:m,land:a,from:l.setZ(2.4),to:_,k:e?-2.9:0,dur:3+(_.y-l.y)*.13,big:e,S:e?1.3:.8};if(this.fly.push(p),e){let g=su(n);this.cue(7.5,{fixed:()=>c.position.clone(),text:g,f:p,get over(){return p.hit&&p.hit+3}},14,"follow")}}calamity(t,e){let n=t.room;!n.light||t.guest||(n.flick=!!e,e&&!t.cat&&(t.cat=this.W.cat(),t.cat.userData.make(n.light),n.group.add(t.cat)),t.cat&&(t.catT=this.live?this.t:-99,t.catOn=!!e))}flush(){for(let t of this.later.splice(0))t()}settle(t){this.live=!0;for(let e of[...this.actors.values()]){e.beats=[],t-e.last>vp&&(e.asleep=!0);let n=e.room.st[e.asleep?"bed":"show"];e.p.x=n[0],e.p.z=n[1]}this.W.sockShow=this.W.sockLen,this.parties=this.parties.filter(e=>!e.over&&t-e.last<20*6e4);for(let e of this.parties)this.arrive(e)}giftJob(t,e,n){let s=this.W,r=s.basket,a=dn(t.from.room.f),o=dn(t.to.room.f);t.k+=n;let l=this.near(t.from,"lift"),c=t.from.room.f===t.to.room.f;t.waiting&&(t.waiting=0,t.gift=ru(t.from.who,t.from.room.light),this.scene.add(t.gift),t.from.say={...t.say,t0:e},this.cue(10,{job:t},30,"gift",t.from.who),t.to.asleep&&(t.sleep=1));let h=t.gift,u=1.6,f=(p,g,v,T)=>h.position.set(Gt(p.x,g.x,Jt(v)),Gt(p.y,g.y,v)+T*4*v*(1-v),Gt(p.z,g.z,Jt(v))),d=()=>r.localToWorld(ei(0,.08,.12)),m=null,_=t.to.asleep;if(t.phase===0)m=a,t.from.force={act:l?"aloft":"bring",place:"lift"},h.position.copy(this.hands(t.from,l?.36:.1)),h.rotation.set(0,t.from.p.yaw+(l?.5*Se(e*2):0),.1*Se(e*5)),h.scale.setScalar(u*Jt(t.k*2.5)),l&&t.near===void 0&&(t.near=t.k),(l&&t.k-t.near>1.3&&(c||La(r.position.y-a)<.06)||t.k>9)&&(t.phase=1,t.k=0,t.a=h.position.clone());else if(t.phase===1)if(c){t.from.force={act:"throw",place:"lift"},t.to.force=_?null:{act:"reach",place:"lift"};let p=oe((t.k-.55)/1.15);t.k<.55?h.position.copy(this.hands(t.from,.4)):(t.b||=h.position.clone(),f(t.b,_?this.bedside(t.to):this.hands(t.to),p,1),h.rotation.z=p*bn*2*-t.from.room.s),p>=1&&(t.phase=4,t.k=0,this.catch(t))}else{m=a;let p=oe(t.k/.7);f(t.a,d(),p,.5),h.rotation.set(0,0,p*bn*2),p>=1&&(t.phase=2,t.k=0,s.basketV=-1.2,t.y0=r.position.y)}else if(t.phase===2){let p=La(t.from.room.f-t.to.room.f),g=oe(1.7+p*.85,2.4,5),v=oe((t.k-.9)/g),T=Gt(a,o,Jt(v));t.from.force=t.k<3.4?{act:"wave",place:"wave"}:null,t.k>.9&&(r.position.y=T,s.basketV=0),m=t.k>.9?null:a,t.moving=v>0&&v<1,t.to.force=_||t.k<.9?null:{act:"reach",place:"lift"},r.rotation.z=.11*Se(e*3.1)*(v<1?1:.4),h.position.copy(d()),h.rotation.set(0,.3*Se(e*.9),r.rotation.z),h.material=v<.5?t.from.room.light.mat:t.to.room.light.mat,v>=1&&(_||this.near(t.to,"lift")||t.k>g+5)&&(t.phase=3,t.k=0,t.a=h.position.clone(),t.to.p.kick(1.2))}else if(t.phase===3){m=o,t.to.force=_?null:{act:"reach",place:"lift"};let p=oe(t.k/.75);f(t.a,_?this.bedside(t.to):this.hands(t.to),p,.75),h.rotation.set(0,0,-p*bn*2*t.to.room.s),p>=1&&(t.phase=4,t.k=0,this.catch(t))}else t.phase===4?(m=o,_?t.k>2&&(t.phase=5,t.k=0):(t.to.force={act:"aloft",place:"show",cap:null},h.position.copy(this.hands(t.to,.36)),h.rotation.set(0,t.to.p.yaw+.7*Se(e*1.6),.08*Se(e*4)),h.scale.setScalar(u*1.1),t.k>3.3&&(t.phase=5,t.k=0))):(t.to.force=null,t.to.room.group.attach(h),h.userData.in=1,t.to.room.give(h),t.from.force=null,t.done=1);if(m!==null){let p=oe((m-r.position.y)*3.4,-5,5);s.basketV=Gt(s.basketV||0,p,sn(1,n*7)),r.position.y+=s.basketV*n}}catch(t){t.to.room.jolt(.9),t.to.asleep||t.to.p.kick(-3.2,-.6),t.gift.material=t.to.room.light.mat;let e=t.gift.position;for(let n=0;n<9;n++)this.W.puff(e.x,e.y,e.z+.2,{vx:au(n*.7)*1.5,vy:Se(n*.7)*1.1+.3,s:.1,g:.45,a:.35,life:.9,c:"#e9d5a4"})}bedside(t){let e=t.room.st.bed;return t.room.group.localToWorld(ei(e[0]+t.room.s*.8,.05,e[1]+.7))}update(t,e,n){this.t=t,this.now=n;let s=this.W,r=s.hush>.3;for(let l of Object.values(s.rooms))l.want=0,l.info=null,l.hoses.begin();s.streetHoses.begin(),s.knit(t);let a=this.jobs.find(l=>!l.plane);s.basket.rotation.z*=1-sn(1,e*2),a&&!(r&&a.phase!==1&&a.phase!==3)&&this.giftJob(a,t,e);for(let l of this.jobs.filter(c=>c.plane)){if(l.k+=e,l.k<l.wait)continue;l.m||(l.m=s.plane(),this.scene.add(l.m),l.a=this.world(l.from,1.6).setZ(2));let c=this.actors.get(l.name),h=c?c.id:ou[l.name]||(this.roles[l.name]==="judge"?"tester":lu[l.role]||"interface"),u=s.rooms[h],f=u.group.localToWorld(ei(c&&!c.guest?c.p.x:0,1.2,.9)),d=(l.k-l.wait)/4.2,m=l.a.x*f.x>0?2.4:1,_=g=>{let v=Jt(g);return ei(Gt(l.a.x,f.x,v)+Se(g*bn)*(l.a.x<0?1.1:-1.1)*m+.7*Se(g*bn*2),Gt(l.a.y,f.y,v)+Se(g*bn)*.7+.22*Se(g*14),Gt(l.a.z,f.z,v)+Se(g*bn)*2.4)};if(d>=1){this.scene.remove(l.m),l.done=1,u.jolt(.6),c&&!c.asleep&&!c.guest&&(c.beats.unshift({act:"read",dur:3,cap:`${as(c.who)} reads the note.`}),c.p.kick(-1.6));continue}let p=_(d);l.m.position.copy(p),l.m.lookAt(_(d+.02)),l.m.rotateZ(.5*Se(d*9)),l.puff=(l.puff||0)+e,l.puff>.11&&(l.puff=0,s.puff(p.x,p.y,p.z-.1,{vy:0,s:.07,g:.06,a:.5,life:1.5,c:"#e6dcc0"}))}this.jobs=this.jobs.filter(l=>!l.done);for(let l of this.fly){l.k+=e;let c=oe(l.k/l.dur),h=l.from.x<0?-1:1,u=1.55*l.S;if(c<1)l.b.position.set(Gt(l.from.x*(1-Jt(c*3.2)),l.to.x,Jt((c-.62)/.3))+.12*Se(l.k*1.3),Gt(l.from.y,l.to.y+u*(1-Jt((c-.86)/.14)),Jt((c-.1)*1.2)),2.6+Se(c*bn)*.9-(2.6-l.to.z)*Jt((c-.8)/.2)),l.b.rotation.z=.11*Se(l.k*1.7),l.b.scale.setScalar(Jt((l.k+(l.big?2.7:0))*2)*l.S);else{if(!l.hit){l.hit=t,l.land(),l.b.remove(l.mini),s.glee=t;for(let m=0;m<12;m++)s.puff(l.to.x,l.to.y,l.to.z+.5,{vx:au(m*.55)*1.7,vy:.2+Se(m*.55)*1.1,s:.2,g:.7,a:.4,life:1.2,c:"#e6d5a8"})}let f=t-l.hit;l.b.position.y+=e*(.8+f*2.4),l.b.position.x-=e*2.6*sn(1,f*1.4),l.b.rotation.z=.1*Se(l.k*1.7);let d=f>1.6?0:Math.exp(-f*4)*au(f*20)*.5;l.m.scale.set(1+d*.4,1-d,1+d*.4),f>4&&(l.done=1,this.scene.remove(l.b))}}this.fly=this.fly.filter(l=>!l.done),s.rooms.director.cards.forEach((l,c)=>{l.visible=c<this.pins});let o=s.rooms.tester;if(o.showing&&o.showing!==o.shown&&!(t-o.shownT<1.4)){o.shownT=t;let l=o.shown=o.showing;Is(l,c=>{if(!(c.as>1.6&&c.as<1.9)&&!(c.as>.44&&c.as<.58))return;o.screen.material.uniforms.m.value=c.t;let h=sn(2.3,1.3*c.as);o.screen.scale.set(h/2.3,sn(1,h/c.as/1.3),1)})}if(this.scores.length!==this.hung&&!(this.cut&&this.hungM&&o.focus)){this.hung=this.scores.length;for(let l of this.hungM||[])o.group.remove(l);this.hungM=this.scores.slice(-12).map((l,c)=>{let h=ep(l.n);h.scale.setScalar(.3);let u=-1.87+c*.34;return h.position.set(u,2.31+.045*La(u),1.24),h.rotation.z=(Rt(c+3)-.5)*.2,o.group.add(h),h})}for(let l of this.hungM||[])l.visible=o.focus!==!1;for(let l of[...this.actors.values()])l.guest||this.act(l,t,e,n,r);this.guests(t,e,n,r);for(let l of Object.values(s.rooms))l.hoses.end(),l.update(t,e,l.info);s.streetHoses.end()}dream(t,e,n,s){if(!t.dreamG){if(!e)return;let u=t.dreamG=new ve;this.cloud||=rp(),t.dreamC=hn(this.cloud,1.75,1.26,.62),t.dreamP=hn(wr(),1,1,.6),t.dreamP.position.z=.03,u.add(t.dreamC,t.dreamP);for(let[f,d,m]of[[.36,-.72,.3],[.52,-.95,.17]]){let _=hn(this.cloud,m,m*.8,.62);_.position.set(-t.room.s*f,d,.01),u.add(_)}t.room.group.add(u),t.dreamA=0}let r=(n+t.p.seed*23)%15,a=e&&r<10.5;if(a&&t.dreamA<.02){let u=Pa(t.who,this.now||0),f=d=>{if(!d.t)return;let m=Math.min(1.12/d.as,.72);t.dreamP.scale.set(m*d.as,m,1),t.dreamP.material.uniforms.m.value=d.t,t.dreamHas=1};if(u){let d=zi(u.f);f(d),d.t||d.done.then(f)}else t.room.lastPin&&Is(t.room.lastPin,d=>{d.as>1.2&&d.as<2&&f(d)})}t.dreamA+=((a&&t.dreamHas?1:0)-t.dreamA)*sn(1,s*4);let o=t.dreamG,l=t.dreamA;if(o.visible=l>.03,!o.visible)return;o.position.set(oe(t.p.x+t.room.s*.62,-t.room.w+.95,t.room.w-.95),2.02+.05*Se(n*.9+t.p.seed*9),1.05);let c=Jt(l)*(1+.02*Se(n*1.3));o.scale.setScalar(Hi(.01,c)),o.rotation.z=.03*Se(n*.7+t.p.seed*5);let h=t.room.dimmed??1;t.dreamC.material.uniforms.k.value=.55*h,t.dreamP.material.uniforms.k.value=.72*h}roomOf(t,e){let n=this.actors.get(e);return n&&n.room===t.room}near(t,e){let n=t.room.st[e];return Math.hypot(t.p.x-n[0],t.p.z-n[1])<.12}walk(t,e,n,s,r,a=1){let o=t.p,l=e-o.x,c=n-o.z,h=Math.hypot(l,c),u=1.9*(.6+.5*o.S.tempo)*a,f=h>.06&&!r&&o.q.up.x<.3;if(f){let d=sn(h,u*s);o.x+=l/h*d,o.z+=c/h*d,o.walk+=s*11*(.7+.4*o.S.tempo),o.walkA+=(1-o.walkA)*sn(1,s*9)}else o.walkA-=o.walkA*sn(1,s*9);return{d:h,yaw:f&&h>.3?Gt(Math.atan2(l,c),0,.3):null}}turn(t,e,n){let s=e-t.yaw;for(;s>bn;)s-=2*bn;for(;s<-bn;)s+=2*bn;t.yaw+=s*sn(1,n*7)}reset(t){let e=t.q;for(let n of["lid","up","dy","roll","lean","hy","hp","ex","ey","sq","hr"])e[n].t=0}guests(t,e,n,s){let r=this.W.rooms.tester,a=0;for(let o of this.parties){let l=o.members;if(!l)continue;let c=l.length;if(o.state==="come"){o.spot=a++;let h=this.rows.indexOf(null);o.spot===0&&h>=0&&l[0].there&&(this.rows[h]=o,o.row=h,o.state="in",r.open=1,r.jolt(.5))}if(o.state==="in"){if(o.show&&l.every(h=>h.there)){o.show=0,o.shown=t;for(let h of l){let u=o.scored.find(f=>f[0]===h.name0);u&&(h.card=ip(u[1],c>1?h.name0:""),h.card.visible=!1,h.p.root.add(h.card),h.raise=t+.5+h.i*(this.cut?.42:.55)),h.beats=[],h.cur=null}l[0].say={text:c>1?"The AI judges give the game points out of ten.":`${l[0].name0} gives the game ${o.scored[0][1]} out of ten.`,t0:t,dur:9},this.cue(9,l[0],9.5,"hall",o.who)}(o.shown&&t-o.shown>10||o.finished&&!o.show&&!o.shown&&t-o.finished>7||n-o.last>30*6e4)&&(o.state="out",this.rows[o.row]=null,o.over=1)}for(let h of[...l])this.guest(o,h,c,t,e,n,s);!o.inT&&o.state==="in"&&l.every(h=>h.room===r)&&(o.inT=t),l.length||(o.gone=1)}this.parties=this.parties.filter(o=>!o.gone)}guest(t,e,n,s,r,a,o){let l=e.p,c=this.W.rooms.tester,h=e.room===this.street,u="rest",f=0,d,m=0;if(e.last=t.last,e.there=!1,t.state==="come")d=this.walk(e,5.8+t.spot*3.6+e.i*.66,.8+e.i%2*.24,r,o,1.5),e.there=d.d<.1,f=d.yaw??-.7+.3*Se(s*.5+e.i);else if(t.state==="in"&&h)d=this.walk(e,5.2,.7,r,o,1.5),f=d.yaw??-1.4,m=l.x<5.9?.16:0,d.d<.12&&this.into(e,c);else if(t.state==="in"){c.want=1;let b=ac[t.row],x=n>1?(e.i-(n-1)/2)*.82:0;d=this.walk(e,x,b.z,r,o,1.4),e.there=d.d<.1,m=l.z<-.12?b.y:0,f=d.yaw??-x*.1;let y=e.cur;y&&(y.k+=r,y.k>y.dur&&(e.cur=null)),!e.cur&&e.beats.length&&e.there&&(e.cur=e.beats.shift(),e.cur.k=0),e.there&&(u=e.card&&s>e.raise?"score":t.shown?"cheer":e.cur?e.cur.act:"play"),e.capt=e.cur&&e.cur.k<3&&!t.shown?e.cur.cap:null}else if(!h)c.want=Hi(c.want,.9),e.card&&(e.card.visible=!1),e.capt=null,d=this.walk(e,2.6,.7,r,o,1.5),f=d.yaw??1,m=l.z<-.12?.48:0,d.d<.12&&this.into(e,this.street);else if(d=this.walk(e,14,1.8+e.i%2*.3,r,o,1.6),f=d.yaw??1.5,d.d<.2){this.leave(e),t.members.splice(t.members.indexOf(e),1);return}l.y+=(m-l.y)*sn(1,r*9),this.turn(l,f,r),this.reset(l),o&&(u="hold");let _=(Aa[u]||Aa.play)(l,s+l.seed*9,e.cur?e.cur.k:s-(t.shown||0)+e.i)||{};l.wide+=((_.wide||0)-l.wide)*sn(1,r*10);let p=!e.there&&!o||t.state==="come";p&&(l.hand(0,-.1,-.78,.1),l.q.roll.t=.06),l.cap.visible=!1,l.update(r,s),this.props(e,_,s,r);let g=e.tools.pad.visible;for(let b of["pad","cup","book","lens"]){let x=e.tools[b];x&&(x.userData.s=oe((x.userData.s??0)+(x.visible?1:-1)*r*6),x.visible=x.userData.s>.02,x.scale.setScalar(Hi(.02,Jt(x.userData.s))*(b==="pad"?1.25:1)))}_.crash&&e.cur&&!e.cur.broke&&(e.cur.broke=1,c.crash(s,l.x,sn(1.1,l.z+.4)));let v=e.tools.case;v.visible=p||t.row!==1,p?(v.position.copy(l.hands[0].position),v.rotation.set(0,bn/2*.8,.1*Se(l.walk))):(v.position.set(.42,.22,-.25),v.rotation.set(0,.5,0));let T=e.tagP||(e.tagP=new ve),M=!e.tagSeen,E=e.card&&u==="score";e.tag.visible=!E&&(n>1||e.there),g?(T.position.copy(e.tools.pad.position),T.position.z+=.13,T.position.y-=.05,T.rotation.copy(e.tools.pad.rotation),T.rotation.x=-.12):(T.position.set(0,l.S.hip+l.S.sh[1]*.55,.5),T.rotation.set(-.1,0,0),e.tag.visible&&=u!=="fumble"&&u!=="read");{e.tagSeen=1;let b=M?1:sn(1,r*9);e.tag.position.lerp(T.position,b);for(let x of["x","y","z"])e.tag.rotation[x]=Gt(e.tag.rotation[x],T.rotation[x],b)}if(e.tag.visible&&=c.focus!==!1,e.card&&(e.card.visible=E,E)){let b=Jt((s-e.raise)*3.5);e.card.position.copy(l.hands[0].position).add(l.hands[1].position).multiplyScalar(.5),e.card.position.z+=.14,e.card.position.y+=.2-.3*(1-b),e.card.rotation.set(-.08,0,.06*Se(s*2.1+e.i)),e.card.scale.setScalar(Hi(.01,b)*(1+.05*Se(s*5+e.i)))}}act(t,e,n,s,r){t.catOff&&e>t.catOff&&(t.catOff=0,t.blocked||this.calamity(t,0));let a=t.p,o=t.room,l=a.q;!t.asleep&&s-t.last>vp&&!(t.open&&t.cur===t.open)&&(t.asleep=!0);let c=!t.asleep||t.cur||t.beats.length||t.force;o.want=Hi(o.want,r?c?.8:.3:c?1:.68);let h=t.cur;if(h&&(h.k+=n,(h.hold?h.shut&&h.k>3||t.beats.length&&h.k>4||h.k>600:h.k>h.dur||t.beats.length&&h.act!=="fumble"&&h.k>Hi(2.2,h.dur*.5))&&(h=t.cur=null)),!h&&t.beats.length&&!t.force&&(h=t.cur=t.beats.shift(),h.k=0,h.act==="look")){let P=h.shot||o.lastPin;t.picM.material.uniforms.m.value=wr(),t.pic.scale.set(1.3,.8,1),t.lookPic=null,P&&Is(P,z=>{t.lookPic=z,t.pic.scale.set(...z.as>1.2?[1.5,1.5/z.as]:[1.15*z.as,1.15],1),t.picM.material.uniforms.m.value=z.t})}let u=t.who==="bramble"&&h&&h.act==="run",f=Math.floor((e+a.seed*40)/16),d=Rt(f*1.7+a.seed*31),m=t.force?t.force.act:h?h.act:t.asleep?r||d<.55?"nap":d<.8?"read":"sip":t.blocked?"tug":"think";t.blocked&&(m==="work"||m==="run")&&(m="tug");let _=t.force&&t.force.place||uy[m]||"show",p=Math.floor((e+t.idle)/7);if(m==="think"){let P=Rt(p+a.seed*9);t.id==="studio"&&P<.55?_="scope":P<.3?(m="sip",_="front"):P>.75&&(_="front")}t.id==="director"&&m==="work"&&h&&h.kind==="edit"&&(_="pin"),this.dream(t,m==="nap"&&!r,e,n),(t.room.hung||[]).length<2&&t.room.spare(Ls.filter(P=>P.ms<=this.now&&!P.off&&this.roomOf(t,P.who)).slice(-2).reverse().map(P=>zi(P.f)).filter(P=>P.t)),t.capt=h?h.cap:null,h&&h.cap&&h.kind&&h.kind!=="error"&&(t.lastCap=[h.cap,e]);let g=o.st[_],v=t.n?.75:0,T=oe(g[0]+(o.st.show[0]>0?-v:v),-o.w+.35,o.w-.35),M=g[1]+(t.n?.25:0),E=0;if(u&&!t.force&&!r){let P=h.k*1.15,z=Math.floor(P),H=P-z,$=[0,1,2,3,2,1],G=tt=>o.X(.45-$[tt%6]*.58);if((t.onStone||La(a.x-G(0))<.15)&&(t.onStone=1,a.x=Gt(G(z),G(z+1),Jt(H)),a.z=1.02,T=a.x,M=a.z,E=.09+4*H*(1-H)*.55,H<.12&&(l.sq.v-=n*40,!t.st0||t.st0!==z))){t.st0=z;let tt=this.world(t,.1);for(let X=0;X<4;X++)this.W.puff(tt.x,tt.y,tt.z,{vx:(X-1.5)*.7,vy:.15,s:.08,g:.4,a:.3,life:.7,c:"#d9c79c"})}}else t.onStone=0;let b=this.walk(t,T,M,n,r,t.force?1.5:1),x=b.d,y=b.yaw??g[2];b.yaw!==null&&!["bring","aloft"].includes(m)&&(m="rest"),this.turn(a,y,n);let C=E||(o.lift&&(_==="work"||_==="run"&&t.id==="studio")&&x<.3?o.lift:t.id==="giant"&&m==="work"&&x<.4?.2:0);E?a.y=E:a.y+=(C-a.y)*sn(1,n*9),this.reset(a);let A=m==="work"?_==="pin"?"pin":cy[t.id]:m==="run"?hy[t.id]:m;r&&!t.asleep&&(A="hold");let D=t.force&&m==="cheer"?e*.8:h?h.k:0,B=(Aa[A]||Aa.rest)(a,e+a.seed*3,D)||{};if(a.wide+=((B.wide||0)-a.wide)*sn(1,n*10),r&&!t.asleep&&(l.hy.t=oe(Math.atan2(-2.9-this.world(t).x,5)-a.yaw,-.9,.9),l.ex.t=-.6,l.ey.t=.3),A==="nap"&&!a.S.upside&&(a.y+=((o.bed.visible?.2:0)-a.y)*sn(1,n*6)),a.cap.visible=A==="nap",this.W.boom&&e-this.W.boom<.1&&(l.dy.v+=3.4*n*10,l.sq.v+=2),a.update(n,e),this.props(t,B,e,n),B.crash&&!h.broke&&(h.broke=1,o.crash(e,a.x+Se(a.yaw)*.5+.1,sn(1.12,a.z+.5)),o.jolt(.5)),t.id==="sound"&&(A==="bow"||A==="crank"&&m==="run")&&e-(t.noteT||0)>.55&&(t.noteT=e,this.W.note(this.world(t,1.7),e)),A==="nap"&&e-(t.zT||0)>1.5&&(t.zT=e,this.W.zed(t.room.group.localToWorld(ei(a.x+.25,a.S.upside?1.6:a.y+1.25,a.z+.3)),e)),t.cat){let P=oe((e-t.catT)*1.1),z=o.X,H=t.catOn,$=A==="tug"?Hi(0,Se((e+a.seed*3)*.55*bn*2)):0,G=z(t.id==="giant"?.75:t.id==="cinema"?-.42:1.2),tt=t.id==="giant"?.55:t.id==="cinema"?0:(o.th||0)+.03;if(t.cat.visible=H||e-t.catT<4,H){t.cat.position.set(G,tt+(1-Jt(P))*1.8,t.id==="cinema"?-.05:.42),t.cat.rotation.set(0,o.s*.35+.12*Se(e*.5),0);{let X=tt?1.55:2.1;t.cat.scale.set(X*(1-.16*$),X*(1+.5*$+.025*Se(e*1.6)),X)}}else{let X=(e-t.catT)/4;t.cat.position.set(Gt(G,z(-2.4),Jt(X)),tt*(1-Jt(X*5))+La(Se(e*7))*.04,.8),t.cat.rotation.y=o.s*bn/2,t.cat.scale.setScalar(1.75)}}(t.n===0||!o.info)&&(o.info={hit:B.hit&&!t.wasHit,playing:A==="bow",scoping:A==="think"&&_==="scope"&&x<.2,busy:m==="work",cranking:A==="crank"&&m==="run"&&x<.3,pulling:A==="pull"&&x<.3}),t.wasHit=B.hit,t.name=A}props(t,e,n,s){let r=t.p,a=r.hands,o=r.q;for(let c in t.tools)c!=="case"&&(t.tools[c].visible=!1);t.needle2&&(t.needle2.visible=!1),t.pic.visible=!1;let l=e.tool;if(l){let[c,h]=l;if(c==="picture"){t.pic.visible=!0,t.pic.position.copy(a[0].position).add(a[1].position).multiplyScalar(.5),t.pic.position.z+=.06;let u=r.S,f=r.y*0+r.body.position.y+u.neck[1]+(u.neckLen||0)+({moss:.5,juno:.3,rabbit:.8,pip:.62,fig:.66}[r.species]||.42)+t.pic.scale.y*.5;t.pic.position.y=Hi(t.pic.position.y+.1,sn(f,2.8-r.y-t.pic.scale.y*.5));for(let d of[0,1])o[d?"ry":"ly"].t=t.pic.position.y-t.pic.scale.y*.42,o[d?"rx":"lx"].t=(d?1:-1)*sn(t.pic.scale.x*.46,u.arm*1.05);t.pic.rotation.set(-.08,0,.06*Se(n*1.1))}else{let u=t.tools[c];if(!u)return;u.visible=!0,h===3?(u.position.copy(a[0].position).add(a[1].position).multiplyScalar(.5),u.position.z+=c==="parcel"?.08:.04,u.rotation.set(c==="book"?.7:c==="pad"?-.5:0,c==="book"?bn:0,c==="pad"?-.5*(e.pad||0):0)):(u.position.copy(a[1].position),u.rotation.set(c==="hammer"?1.3-(a[1].position.y-.5)*1.5:c==="driver"?n*0:0,0,c==="driver"?n*9:0),h===2&&(t.needle2.visible=!0,t.needle2.position.copy(a[0].position),t.needle2.rotation.set(0,bn,0)))}}if(e.cup){let c=t.tools.cup,h=e.cup;c.visible=!0,c.position.set(h.x*r.S.arm,r.S.hip+r.S.sh[1]+h.y*r.S.arm,.62*r.S.arm+.3),c.rotation.set(Se(h.r*.5)*.8,0,h.r*.7),c.scale.setScalar(2.1)}else t.tools.cup&&t.tools.cup.scale.setScalar(1);if(e.hit&&!t.wasHit){let c=r.root.localToWorld(a[1].position.clone().add(ei(0,-.05,.3)));for(let h=0;h<4;h++)this.W.puff(c.x+(Rt(h+n)-.5)*.2,c.y,c.z,{vx:Rt(h*3+n)-.5,vy:.5,s:.08,g:.4,a:.4,life:.7,c:"#e6d5a8"})}}};var lc=class{constructor(){this.ev=[],this.i=0,this.seen=new Set}add(t){let e=!1;for(let n of t){if(this.seen.has(n))continue;let s;try{s=JSON.parse(n)}catch{continue}if(this.seen.add(n),s.ms=Date.parse(s.t),!s.ms||!s.who)continue;let r=this.ev;r.length&&r[r.length-1].ms>s.ms&&(e=!0),r.push(s)}if(e){let n=this.ev.slice(0,this.i),s=this.ev.slice(this.i).sort((r,a)=>r.ms-a.ms);this.ev=this.i?n.concat(s):s}}get next(){return this.i<this.ev.length?this.ev[this.i].ms:null}take(t,e){for(;this.i<this.ev.length&&this.ev[this.i].ms<=t;)e(this.ev[this.i++])}async load(t){if(t&&!window.STUDIO_BASE)try{return await new Promise((e,n)=>{let s=new EventSource(new URL("../live",Ra)),r=!0;s.addEventListener("history",a=>{this.add(JSON.parse(a.data)),r&&(r=!1,e())}),s.addEventListener("more",a=>this.add(JSON.parse(a.data))),s.onerror=()=>{r&&(s.close(),n(new Error("no live feed")))}}),!0}catch{}for(let e of["events.jsonl","activity.jsonl"]){let n=await fetch(Ra+e);n.ok&&this.add((await n.text()).split(`
`).filter(Boolean))}return this.ev.sort((e,n)=>e.ms-n.ms),!1}};var py=/^(Juno|Bramble|Moss|Tuck|Pip|Wren|Fig|Otto|Kit)\b/,cc=(i,t)=>{let e=new Ui(i);e.minFilter=gn,e.generateMipmaps=!1;let n=new Ie(new An(i.width,i.height),new Fe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{m:{value:e},a:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float a; void main(){ vec4 c=texture2D(m,u); gl_FragColor=vec4(c.rgb,c.a*a); }"}));return n.position.z=t,n.renderOrder=t,n},Da=i=>{i.material.uniforms.m.value.dispose(),i.material.dispose(),i.geometry.dispose()},hc=class{constructor(){this.scene=new $i,this.cam=new ts(0,1,1,0,-10,10),this.old=[],this.pgOld=[],this.text="",this.t=0,this.since=0,this.hung=0}size(t,e){this.w=t,this.h=e,this.wide=t>e,this.cam.right=t,this.cam.top=e,this.cam.updateProjectionMatrix(),this.k=Math.min(t/1080,e/1080)*(t>e?.78:1),this.timeKey=null,this.pg&&(this.pgOld.push(this.pg),this.pg=null),this.m&&(this.old.push(this.m),this.m=null)}strip(t,e){let n=this.k,s=(e?50:57)*n,r=Yd(qd(t),s,(e?960:880)*n),a=s*1.62,o=52*n,l=(e?32:40)*n,c=Math.max(...r.map(p=>_n(p,s)))+o*2,h=(r.length-1)*a+s+l*2,u=18*n,f=document.createElement("canvas");f.width=Math.ceil(c+u*2),f.height=Math.ceil(h+u*2);let d=f.getContext("2d"),m=t.length,_=()=>{d.beginPath();let p=[],g=14;for(let v=0;v<=g;v++)p.push([u+c*v/g,u+Rt(v+m)*7*n]);for(let v=0;v<=5;v++)p.push([u+c-Rt(v+m+40)*9*n,u+h*(.06+.88*v/5)]);for(let v=0;v<=g;v++)p.push([u+c-c*v/g,u+h-Rt(v+m+80)*7*n]);for(let v=0;v<=5;v++)p.push([u+Rt(v+m+120)*9*n,u+h*(.94-.88*v/5)]);p.forEach((v,T)=>T?d.lineTo(...v):d.moveTo(...v)),d.closePath()};d.save(),d.shadowColor="rgba(2,8,12,.6)",d.shadowBlur=14*n,d.shadowOffsetY=6*n,d.fillStyle="#f3e7ca",_(),d.fill(),d.restore(),d.save(),_(),d.clip();for(let p=0;p<320;p++)d.fillStyle=p%2?"rgba(120,90,50,.045)":"rgba(255,255,255,.09)",d.fillRect(Rt(p)*f.width,Rt(p+500)*f.height,26*n*Rt(p+9),1.6*n);return d.restore(),r.forEach((p,g)=>{let v=u+l+s*.97+g*a,T=g?null:py.exec(p),M=f.width/2-_n(p,s)/2;T&&(yn(d,T[0],M,v,s,{color:"#b03226",weight:1.5,seed:3+m}),M+=_n(p,s)-_n(p.slice(T[0].length),s),p=p.slice(T[0].length)),yn(d,p,M,v,s,{color:"#2b2118",weight:1.34,seed:g+m})}),cc(f,3)}say(t,e,n){if(t===this.text)return;let s=this.text?Math.min(4.2,1.3+this.text.split(" ").length*.24):0;!e&&this.t-this.since<s||(this.text=t,this.since=this.t,this.m&&this.old.push(this.m),this.m=null,t&&(this.m=this.strip(t,n),this.m.userData.low=n,this.m.userData.t0=this.t+(this.old.length?.18:0),this.m.material.uniforms.a.value=0,this.scene.add(this.m)))}get age(){return this.t-this.since}tag(t,e,n){let s=this.k;if(this.timeKey!==t+s&&(!this.timeT||this.t-this.timeT>.2||n!==this.beat||t.split(", ")[1]!==this.said||this.timeT>this.t)){n!==this.beat&&t.split(", ")[1]!==this.said&&this.tm&&(this.old.push(this.tm),this.tm=null,this.tagT=this.t+.18),this.timeT=this.t,this.timeKey=t+s,this.said=t.split(", ")[1],this.beat=n;let a=this.tm,o=31*s,l=_n(t,o)+56*s,c=68*s,h=document.createElement("canvas");h.width=Math.ceil(l),h.height=Math.ceil(c);let u=h.getContext("2d");Ei(u,l,c,"#cdb582",14*s,3),yn(u,t,l/2,46*s,o,{align:"center",color:"#3a2416",weight:1.36,seed:4}),this.tm=cc(h,4),a&&(this.scene.remove(a),this.tm.material.uniforms.a.value=a.material.uniforms.a.value,Da(a)),this.scene.add(this.tm)}this.want=e}page(t,e){let n=this.k;if(!t){this.pg&&(this.pgOld.push(this.pg),this.pg=null);return}let s=t.p.as>=1.15?oe(t.p.as,1.3,1.85):.95,r=t.p.as>=1.15?930*n:600*n,a=r/s;if(!this.pg||this.pg.key!==t.key||Math.abs(this.pg.ta-s)>.3){this.pg&&this.pgOld.push(this.pg);let l=34*n,c=16*n,h=document.createElement("canvas");h.width=Math.ceil(r+l*2),h.height=Math.ceil(a+l*2);let u=h.getContext("2d");u.shadowColor="rgba(2,8,12,.65)",u.shadowBlur=22*n,u.shadowOffsetY=9*n,u.fillStyle="#f3e7ca",u.beginPath(),u.roundRect(l-c,l-c,r+c*2,a+c*2,10*n),u.fill();let f=new ve,d=cc(h,5),m=new Ie(new An(r,a),new Fe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},a:{value:1},c:{value:new pt(1,1)}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float a; uniform vec2 c; void main(){ vec2 q=(u-.5)*c+.5; q.y+=(1.-c.y)*.18; gl_FragColor=vec4(texture2D(m,q).rgb,a); }"}));m.renderOrder=6,f.add(d,m),this.scene.add(f),this.pg={key:t.key,ta:s,g:f,card:d,photo:m,t0:this.t,from:e||[this.w/2,this.h*.7],W:r,H:a}}let o=this.pg;if(o.tex!==t.p.t){o.tex=t.p.t,o.photo.material.uniforms.m.value=t.p.t,o.photo.material.uniforms.c.value.set(t.p.as>s?s/t.p.as:1,t.p.as>s?1:t.p.as/s),o.kick=this.t;let l=o.ring&&t.ring&&t.ring[3];if(l&&(o.ringEnd=this.t+1.5),o.ring&&!l&&(o.g.remove(o.ring),Da(o.ring),o.ring=null),t.ring&&!t.ring[3]){o.ringEnd=0;let c=Math.ceil(o.W*t.ring[2]*3),h=document.createElement("canvas");h.width=h.height=c;let u=h.getContext("2d");u.strokeStyle="#d8281c",u.lineCap="round",u.lineWidth=11*n,u.beginPath();for(let d=0;d<=60;d++){let m=d/60,_=-1.9+m*6.9,p=c*(.36+.035*Math.sin(_*2+1)+.03*m);u.lineTo(c/2+Math.cos(_)*p,c/2+Math.sin(_)*p*.92)}u.stroke();let f=cc(h,7);f.position.x=(t.ring[0]-.5)*o.W,f.position.y=(.5-t.ring[1])*o.H,o.ring=f,o.ringT=this.t,o.g.add(f)}}}update(t){this.t+=t,this.hung+=((this.want||0)-this.hung)*Math.min(1,t*6);let e=this.k;if(this.tm&&(this.tm.position.x=this.w/2,this.tm.position.y=this.h-(this.wide?60:118)*e+(1-Jt(this.hung))*60*e,this.tm.material.uniforms.a.value=oe(this.hung*1.2)*oe((this.t-(this.tagT||-9))/.25)),this.pg){let n=this.pg,s=oe((this.t-n.t0)/.55),r=Jt(s),a=Math.exp(-(this.t-n.kick)*9)*.025,o=this.w*(this.wide?.7:.5),l=this.h*(this.wide?.56:.385);if(n.g.position.set(n.from[0]+(o-n.from[0])*r,n.from[1]+(l-n.from[1])*r+Math.sin(s*3.14)*40*e,0),n.g.scale.setScalar(.1+.9*r+.04*Math.sin(s*3.14)+(s>=1?a:0)),n.g.rotation.z=-.35*(1-r)+.012*Math.sin(this.t*.8),n.card.material.uniforms.a.value=n.photo.material.uniforms.a.value=oe(s*4),n.ring){let c=Jt((this.t-n.ringT-.6)/.3);n.ring.material.uniforms.a.value=c*(n.ringEnd?oe((n.ringEnd-this.t)/.4):1),n.ring.scale.setScalar(1.9-.9*c+.05*Math.sin(this.t*5)*c)}}if(this.pgOld=this.pgOld.filter(n=>{n.out=(n.out||0)+t*4.5;let s=1-n.out;return n.g.position.y-=t*500*e,n.g.rotation.z-=t*.5,n.g.traverse(r=>{r.isMesh&&(r.material.uniforms.a.value=r===n.ring?Math.min(r.material.uniforms.a.value,Math.max(0,s)):Math.max(0,s))}),s>0?!0:(this.scene.remove(n.g),Da(n.card),n.photo.material.dispose(),n.photo.geometry.dispose(),n.ring&&Da(n.ring),!1)}),this.m){let n=this.h*(this.wide?.115:this.m.userData.low||.155),s=oe((this.t-this.m.userData.t0)/.38),r=.9+.1*Jt(s)+.035*Math.sin(s*3.14);this.m.position.x=this.w/2,this.m.position.y=n-(1-Jt(s))*60*e,this.m.rotation.z=-.012+.03*(1-Jt(s)),this.m.scale.setScalar(r),this.m.material.uniforms.a.value=s}this.old=this.old.filter(n=>{let s=n.material.uniforms.a;return s.value-=t*6,n.position.y+=t*60*e,s.value>0?!0:(this.scene.remove(n),Da(n),!1)})}};var mn=new URLSearchParams(location.search),za=mn.has("harness"),Cr=mn.has("replay")||!!window.STUDIO_BASE,xu=document.querySelector("canvas"),pn=new Yl({canvas:xu,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:za});pn.toneMapping=$n;pn.outputColorSpace=xs;pn.autoClear=!1;var _u=new $i,Ge=new Pn(24,1,1,400),De=hp(_u),pe=new oc(_u,De),di=new lc,Ai=new hc,bp={director:["Juno","plans it all"],gameplay:["Bramble","makes the rules"],city:["Moss","builds the city"],giant:["Tuck","makes the giant"],sound:["Pip","makes the music"],studio:["Wren","built this house"],cinema:["Fig","tells the story"],interface:["",""],tester:["AI judges","play here","please wipe your feet"]};function fu(i,t,e,n){let s=De.rooms[i];s.plate&&s.group.remove(s.plate);let r=Zh(t,e,n);r.position.set(0,s.f?-.13:.02,1.78),s.group.add(r),s.plate=r,s.mini&&s.group.remove(s.mini),s.mini=Zh(t),s.mini.position.copy(r.position),s.mini.scale.setScalar(1.55),s.group.add(s.mini)}for(let i in bp)fu(i,...bp[i]);var Ha=(i=0)=>new Ln(4,4,{type:Vn,samples:i}),uc=Ha(4),Fa=Ha(),Mp=Ha(),Oa=Ha(),du=Ha(),yu=new Ie(new An(2,2)),Sp=new $i,my=new ts(-1,1,1,-1,0,1);yu.frustumCulled=!1;Sp.add(yu);var vu=i=>new Fe({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},d:{value:new pt},t:{value:0},dawn:{value:0},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D a,b,c; uniform vec2 d; uniform float t,dawn,asp; ${Ta} void main(){${i}}`}),cu=vu("vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.)*d; s+=min(texture2D(a,u+o).rgb,vec3(6.)); } s*=.25; float l=max(s.r,max(s.g,s.b)); gl_FragColor=vec4(s*smoothstep(.45,1.5,l),1.);"),Gi=vu("vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)/14.); s+=texture2D(a,u+d*float(i)).rgb*k; w+=k; } gl_FragColor=vec4(s/w,1.);"),Rr=vu("float e=smoothstep(.36,.5,abs(u.y-.5)); vec3 s=texture2D(a,u).rgb; s=mix(s,texture2D(b,u).rgb*0.+s,0.); s+=texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.6; vec2 q=(u-.5); s*=1.-dot(q,q)*.62; s=s*1.12; s=(s*(2.51*s+.03))/(s*(2.43*s+.59)+.14); s=pow(clamp(s,0.,1.),vec3(1./2.2)); float l=dot(s,vec3(.3,.6,.1)); s=mix(s,s*vec3(.9,1.03,1.05),(1.-smoothstep(0.,.45,l))*(1.-dawn)); s+=(h1(vec3(gl_FragCoord.xy,floor(t*24.)))-.5)*.022; gl_FragColor=vec4(s,1.);"),Na=(i,t)=>{yu.material=i,pn.setRenderTarget(t),pn.render(Sp,my)},Ke,je;function wp(){let i=za?1:Math.min(devicePixelRatio,mn.has("q")?+mn.get("q"):1.5);Ke=Math.round(innerWidth*i),je=Math.round(innerHeight*i),pn.setPixelRatio(1),pn.setSize(Ke,je,!1),uc.setSize(Ke,je),Fa.setSize(Ke>>2,je>>2),Mp.setSize(Ke>>2,je>>2),Oa.setSize(Ke>>4,je>>4),du.setSize(Ke>>4,je>>4),Ge.aspect=Ke/je,Ge.updateProjectionMatrix(),Ai.size(Ke,je);let t=Ke>je;De.clock.position.set(t?-14:-4.6,t?-3:0,t?-7:-13),De.clock.visible=t,De.sky.material.uniforms.uMoonP.value.set(t?25:-8.2,t?6:-3.5),De.wide=t}addEventListener("resize",wp);wp();var Bt={x:0,y:9,h:21,vx:0,vy:0,vh:0,cut:0,shot:{type:"wide",t0:0,dur:6},n:0},Tp=()=>Ge.aspect<1?{x:0,y:9.95,h:pu(24.9,14/Ge.aspect)}:{x:0,y:10,h:24.4},pu=Math.max,hu;function gy(i,t){let e=Bt.shot,n=i-e.t0;pe.cues=pe.cues.filter(y=>!(y.at&&y.at.over&&i>y.at.over)&&i-y.born<(y.zoom==="follow"?9:y.zoom==="board"?25:7));let s=pe.cues.find(y=>y.zoom==="follow")||pe.cues.find(y=>y.zoom==="door")||pe.cues.find(y=>y.zoom==="board");if(De.hush>0&&e.type!=="sock")Bt.shot={type:"sock",t0:i,dur:9};else if(s&&n>(e.type==="follow"||e.type==="board"||e.type==="gift"||e.score>8.8?e.dur:s.zoom==="door"?2.4:3.6))Bt.shot={type:s.zoom,at:s.at,t0:i,dur:s.dur,score:8.8},pe.cues=pe.cues.filter(y=>y!==s);else if(n>e.dur||n>(e.type==="wide"||e.type==="roof"?3.4:4)&&e.type!=="sock"&&pe.cues.some(y=>y.score>(e.score||0)+2.5&&e.type!=="gift")){let y=(D,B)=>B==="hall"?"hall":D,C=D=>D.score-(y(D.at,D.zoom)===Bt.seen1?6:y(D.at,D.zoom)===Bt.seen2?3:0),A=pe.cues.sort((D,B)=>C(B)-C(D)||B.born-D.born)[0];Bt.n++,e.at&&e.at.who&&(Bt.seen2=Bt.seen1,Bt.seen1=y(e.at,e.type)),A&&C(A)>0&&(Bt.n%4||A.score>6)?(Bt.shot={type:A.zoom,at:A.at,t0:i,dur:pu(5,A.dur),score:A.score},pe.cues=pe.cues.filter(D=>D!==A&&D.at!==A.at)):Bt.n%3&&Bt.n>1&&(hu=[...pe.actors.values()].filter(D=>!D.guest&&!D.asleep&&D!==Bt.seen1&&D!==Bt.seen2)).length?Bt.shot={type:"close",at:hu[Math.floor(Rt(Bt.n*7.3)*hu.length)],t0:i,dur:4.5,score:0}:Bt.shot={type:Bt.n%6===3&&De.giantN>0?"roof":"wide",t0:i,dur:4,score:0}}let r=Bt.shot,a=Tp(),o=Ge.aspect<1,l={...a},c=7,h=r.at&&r.at.job;r.at&&r.at.over&&i>r.at.over&&(r.dur=0),h&&(h.done||n>45)&&(r.dur=Math.min(r.dur,n+.6));let u=r.at&&(r.at.fixed?r.at.fixed():h?null:r.at.room?r.at.room.group.getWorldPosition(new N):null),f=o?5.5/Ge.aspect:7.2,d=0,m=0,_=Bt.pg=(Bt.pg||0)+((Ai.pg?1:0)-(Bt.pg||0))*Math.min(1,t*5),p=o?5/Ge.aspect:7.2;if(r.type==="close"&&r.at)l={x:Gt(u.x,r.at.p.x+u.x,.16),y:u.y+1.42,h:p},d=o?Gt(.1,.205,_):.06,m=o?0:.2*_;else if(r.type==="door")l={x:o?4.5:5.2,y:1.5,h:f*1.15};else if(r.type==="hall")l={x:2.7,y:1.75,h:p},d=o?Gt(.1,.205,_):.06,m=o?0:.2*_;else if(r.type==="follow"){let y=Jt((u.y-dn(4)+1.5)/2.5);l={x:Gt(u.x*.6,o?-2.45:-1.4,y),y:Gt(u.y+.3,dn(4)+2.6,y),h:o?5.3/Ge.aspect:8.4}}else if(r.type==="gift"&&h.gift&&!h.done&&h.phase<5){let y=h.gift.position,C=h.from.room,A=h.to.room,D=C.f===A.f,B=P=>-P.s*2.35;l=D?{x:0,y:dn(C.f)+1.1,h:o?6.2/Ge.aspect:7.6}:h.phase<2?{x:B(C),y:dn(C.f)+1.2,h:o?5.7/Ge.aspect:7.4}:h.phase===2?{x:0,y:y.y+.5,h:o?5.7/Ge.aspect:7.4}:{x:B(A),y:dn(A.f)+1.2,h:o?5.7/Ge.aspect:7.4},d=o?.08:.05,Bt.keep=l}else if(r.type==="gift")l=Bt.keep||l;else if(r.type==="plane")if(h.m){let y=h.m.position;l={x:y.x*.75,y:y.y+.4,h:f*1.3},c=4.5,r.keep=l}else{let y=r.keep||h.from.room.group.getWorldPosition(new N);l={x:y.x,y:y.y+1.7,h:f}}else r.type==="sock"?l={x:a.x,y:a.y-.4,h:a.h*1.02}:r.type==="roof"?l={x:-2.2,y:dn(4)+3.1,h:f*1.1}:r.type==="board"?l={x:o?-2.66:-1.2,y:dn(4)+(o?4.45:3.95),h:o?6.6/Ge.aspect:12.2}:l.h*=1-.03*n/6;r.type!=="wide"&&r.type!=="sock"&&(l.y=pu(l.y,l.h*.5-(o?3.3:1.6)));for(let[y,C,A]of[["x","vx",l.x],["y","vy",l.y],["h","vh",l.h]])Bt[C]+=((A-Bt[y])*c-Bt[C]*2*Math.sqrt(c))*t,Bt[y]+=Bt[C]*t;let g=Bt.h/2/Math.tan(Ge.fov*Math.PI/360),v=.085*Math.sin(i*.13+1),T=.02+.035*Math.sin(i*.097),M=De.shake*.22;Ge.position.set(Bt.x+Math.sin(v)*g+M*Math.sin(i*41),Bt.y+Math.sin(T)*g+.1*Math.sin(i*.4)+M*Math.sin(i*53+1),Math.cos(v)*g+1),Ge.lookAt(Bt.x+M*Math.sin(i*37),Bt.y+M*Math.sin(i*47),0),Ge.updateMatrixWorld(),Bt.lift=(Bt.lift||0)+(d-(Bt.lift||0))*Math.min(1,t*4),Bt.side=(Bt.side||0)+(m-(Bt.side||0))*Math.min(1,t*4),Ge.setViewOffset(Ke,je,Bt.side*Ke,Bt.lift*je,Ke,je);let E=r.at&&r.at.job,b=r.type==="hall"||r.type==="door"?De.rooms.tester:r.type==="close"&&r.at?r.at.room:r.type==="gift"&&E?E.from.room.f===E.to.room.f?null:E.phase<2?E.from.room:E.phase>2?E.to.room:null:r.type==="plane"&&E&&!E.m?E.from.room:null,x=["wide","roof","board","follow","sock"].includes(r.type);for(let y in De.rooms){let C=De.rooms[y];C.focus=C===b||r.type==="wide";let A=C.open&&(y!=="tester"||pe.parties.length);C.plate.scale.setScalar(Math.min(1.36,4.5/C.plate.userData.w)),C.dim=x?1:b?C===b?1:.2:r.type==="gift"&&E&&E.from.room.f===E.to.room.f&&C.f===E.to.room.f?1:.4,C.plate.visible=!1,C.mini.visible=!!(!Qe&&r.type==="wide"&&Bt.h>17&&A)}}var xy=i=>{let t=tu(i),e=Math.floor(t*60+.01),n=Math.floor(e/60)%24;return`${n%12||12}:${String(e%60).padStart(2,"0")} ${n>=21||n<4?"at night":n<12?"in the morning":n<18?"in the afternoon":"in the evening"}`},mc=()=>[...pe.actors.values()].filter(i=>!i.guest);function _y(i,t){if(i.pics){let o=i.pics,l=Math.min(o.length-1,Math.floor((t-(i.p0??i.t0+.35))/(i.len-(i.p0?0:.35))*o.length));if(l<0)return null;let c=Ls.find(u=>u.f===o[l]),h=zi(o[l]);return h.t?{key:i,p:h,ring:c&&c.ring}:Bt.lastPage&&Bt.lastPage.key===i?Bt.lastPage:null}if(i.bare||Qe&&i.type!=="hall"||i.type!=="close"&&i.type!=="hall")return null;let e=i.at;if(i.type==="hall"||e&&e.guest){let o=pe.parties.find(l=>l.members&&l.frames&&l.frames.length&&l.members[0].room===De.rooms.tester);return!o||t-i.t0<=(Qe?1.5:.4)?null:((!i.pick||t-i.pickT>(Qe?.4:.8))&&(i.pick=o.frames[Qe?o.frames.length-1:Math.floor(t/.8)%o.frames.length],i.pickT=t),{key:i,p:i.pick})}if(!e)return null;let n=e.say&&t-e.say.t0<e.say.dur&&Pa(e.who,e.say.ms,!0);if(n){let o=zi(n.f);return o.t&&t-i.t0>.3?{key:n.f,p:o,ring:n.ring}:null}if(e.say)return null;let s=e.cur,r=e.lookPic;if(s&&s.act==="look"&&r&&(r.as>1.2&&r.as<1.95||r.as>.42&&r.as<.8))return s.k>.5?{key:s,p:r}:null;let a=s&&["write","edit","run","test"].includes(s.kind)&&Pa(e.who,Ae);if(a&&Ae-a.ms<50*6e4){let o=zi(a.f);return o.t&&s.k>.4?{key:a.f,p:o}:null}return null}function yy(i,t){let e=Bt.shot,n=e.at,s=n&&n.job,r=e.text||n&&n.text;!r&&s&&(r=s.plane?s.text:s.say&&s.say.text),!r&&n&&n.who&&(n.say&&i-n.say.t0<n.say.dur?r=n.say.text:(!n.guest&&e.intro===void 0?e.intro=i-(n.introT??-999)>100:e.intro&&i-e.t0<2.3)?(n.introT=i,r=`${n.who[0].toUpperCase()+n.who.slice(1)} ${vy[n.who]||"helps"}.`):r=n.capt||n.lastCap&&i-n.lastCap[1]<40&&n.lastCap[0]||(Ai.text&&Bt.toldA===n?Ai.text:n.asleep?`${n.name0||n.who[0].toUpperCase()+n.who.slice(1)} is resting.`:n.guest?`${n.name0}, an AI judge, plays the game.`:`${n.who[0].toUpperCase()+n.who.slice(1)} is thinking.`)),!r&&e.type==="roof"&&(r=ka?ka.cap:""),Bt.toldA=n;for(let l of pe.actors.values())l.say&&i-l.say.t0>l.say.dur&&(l.say=null);De.hush>.15&&(r=De.footT+2.6<i?"Shh! The giant is walking past.":"");let a=null;n&&n.p&&n.room&&(ni.set(n.p.x,n.p.y+1.2,n.p.z+.5),n.room.group.localToWorld(ni),ni.project(Ge),a=[(ni.x*.5+.5)*Ke,(ni.y*.5+.5)*je]);let o=De.hush>.15?null:_y(e,i);Bt.lastPage=o,Ai.page(o,a),Ai.say(r||"",e!==Bt.saidFor,e.type==="sock"?.066:e.type==="board"||e.type==="roof"?.09:0),Bt.saidFor=e,De.title(mc().length),De.titleFits(Ge,t),De.speedM.visible=e.type==="wide"&&Bt.h>14,Ai.tag(xy(Ae)+(Cr?Vi>1?`, sped up ${Vi} times`:", real speed":", live"),e.type!=="wide"&&Bt.h<17&&!(Ge.aspect>1&&Bt.y>dn(4)+2.2)?1:0,Fs),Ai.update(t)}var vy={juno:"plans it all",bramble:"makes the rules",moss:"builds the city",tuck:"makes the giant",pip:"makes the music",wren:"built this house",fig:"tells the story",kit:"makes the film",otto:"tests the game"},ka=null;function Ep(i,t,e){let n=null;for(let r of Ls)r.ms<=i&&!r.off&&(n=r);if(n===ka||(ka=n,!n))return;let s=r=>{r.t&&ka===n&&De.showPic(r.t,e?-9:t)};return e||pe.cue(8.5,{fixed:()=>ni,text:n.cap},5.2,"board"),zi(n.f).done.then(s)}var ni=new N;xu.style.cursor="pointer";xu.addEventListener("click",i=>{if(Qe)return;let t=null,e=.16*Math.min(Ke,je),n=i.clientX/innerWidth*Ke,s=i.clientY/innerHeight*je;for(let r of pe.actors.values()){ni.set(r.p.x,r.p.y+.8,r.p.z),r.room.group.localToWorld(ni),ni.project(Ge);let a=Math.hypot((ni.x*.5+.5)*Ke-n,(.5-ni.y*.5)*je-s);a<e&&(e=a,t=r)}Bt.shot=t?{type:t.guest?"hall":"close",at:t,t0:$e,dur:9,score:9.5}:{type:"wide",t0:$e,dur:5,score:0}});var fc=!!window.STUDIO_BASE&&!["from","last","whole","cut","speed"].some(i=>mn.has(i)),Qe=pp[fc?"wall":mn.get("cut")],dc=i=>Date.parse("2026-12-29T"+i+"Z"),Fs=-1,Us=0;function by(i){if(Fs<0||Ae>=Us-1&&Fs<Qe.beats.length-1){let t=Fs<0?dc(Qe.from):Us,e=Qe.beats[++Fs];if(Ae=Math.max(Ae,t),Us=dc(e.to),Vi=e.x,e.on||(pe.still=e.shot==="board"||e.shot==="follow"),e.on)Object.assign(Bt.shot,{bare:e.bare,pics:e.pics,p0:$e,len:(Us-t)/1e3/e.x}),e.say&&(Bt.shot.text=e.say),e.act&&(Bt.shot.at.force={act:e.act[0],place:e.act[1]});else{let n=e.shot==="follow"?pe.flying:e.shot==="board"?{fixed:()=>ni}:e.who&&pe.actors.get(e.who);for(let s of mc())s.force=null;e.act&&n&&(n.force={act:e.act[0],place:e.act[1]}),Bt.shot={type:e.shot,at:n,text:e.say,pics:e.pics,len:(Us-t)/1e3/e.x,t0:$e,dur:1e9,score:99}}}!pe.still&&Bt.y<6&&pe.flush(),Ae=Math.min(Us,Ae+i*1e3*Vi),Fs===Qe.beats.length-1&&(fc&&(Bt.shot.text="Now back to where the night began."),Ae>=Us-1&&!za&&(pc+=i,pc>(fc?1.6:6)&&(location.search=fc?"?whole=1":location.search)))}var Ba=[1,2,3,4,6,9,12,20,30,45,60,90,120,200,400,600,900],gc=Cr&&!(+mn.get("speed")>0),$e=0,Ae=0,Ua=gc?4:0,uu=0,Vi=gc?Ba[4]:+mn.get("speed"),pc=0,My=+(mn.get("sock")||150),mu=mn.has("sock")?My:75;function Sy(i){if(!gc||(uu+=i,uu<.16))return;uu=0;let t=di.next,e=t===null?0:t-Ae,n=pe.jobs.length||pe.talking||De.hush>.1,s=mc().length<6&&Ae<bu+9e5?60:n?3:e>45e3?e/1100:pe.busy>2.4?6:pe.busy>1?12:30,r=Ba.findIndex(a=>a>=s);r<0&&(r=Ba.length-1),Ua+=Math.sign(r-Ua)*(Math.abs(r-Ua)>4&&r<Ua?2:1),Vi=Ba[oe(Ua,0,Ba.length-1)]}function gu(i){if($e+=i,Qe?by(i):Sy(i),!Qe)if(Cr){let e=di.next,n=Ae+i*1e3*Vi;Ae=gc&&e!==null&&e>Ae&&n>e+1500?e:n,e===null&&(Ae=Math.min(Ae,Ap+6e4),pc+=i,pc>25&&!za&&(mn.has("whole")?location.search="":location.reload()))}else Ae=Date.now()-1500;De.speed(Cr?Vi>1?`sped up ${Vi}x`:"real speed":"live now"),Ep(Qe&&Fs<Qe.beats.length-1?Math.min(Ae,dc("09:23:25")):Ae,$e),di.take(Ae,e=>pe.event(e)),!Qe&&$e>mu&&(De.footT=$e,mu=$e+(mn.has("sock")?1e9:150)),De.update($e,i,Ae,Ge.aspect>1),pe.update($e,i,Ae);for(let e in De.rooms){let n=De.rooms[e];if(n.plate&&(n.plate.material.uniforms.k.value=.72,n.mini.material.uniforms.k.value=.45+.3*n.on),e==="interface"&&n.open&&!n.named){let s=[...pe.actors.values()].find(r=>r.room===n);s&&(n.named=1,fu(e,s.who[0].toUpperCase()+s.who.slice(1),"tests the game"))}if(e==="cinema"&&!n.pair){let s=mc().filter(r=>r.room===n);s.length>1&&(n.pair=1,fu(e,s.map(r=>r.who[0].toUpperCase()+r.who.slice(1)).join(" and "),"tell the story"))}}gy($e,i),yy($e,i),pn.setRenderTarget(uc),pn.clear(),pn.render(_u,Ge),cu.uniforms.a.value=uc.texture,cu.uniforms.d.value.set(1/Ke,1/je),Na(cu,Fa);let t=(e,n,s,r)=>{Gi.uniforms.a.value=e.texture,Gi.uniforms.d.value.set(1/s,0),Na(Gi,n),Gi.uniforms.a.value=n.texture,Gi.uniforms.d.value.set(0,1/r),Na(Gi,e)};t(Fa,Mp,Ke>>2,je>>2),Gi.uniforms.a.value=Fa.texture,Gi.uniforms.d.value.set(0,0),Na(Gi,Oa),t(Oa,du,Ke>>4,je>>4),t(Oa,du,Ke>>4,je>>4),Rr.uniforms.a.value=uc.texture,Rr.uniforms.b.value=Fa.texture,Rr.uniforms.c.value=Oa.texture,Rr.uniforms.t.value=$e,Rr.uniforms.dawn.value=De.dawn,Na(Rr,null),pn.render(Ai.scene,Ai.cam)}var wy=await di.load(!Cr),bu=di.ev[0]?.ms||Date.now(),Ap=di.ev[di.ev.length-1]?.ms||bu;Cr?Ae=Qe?dc(Qe.from):mn.has("from")?Date.parse(mn.get("from")):mn.has("last")?Ap-mn.get("last")*1e3:bu:Ae=Date.now()-1500;for(let i of di.ev)i.role&&(pe.roles[i.kind==="spawn"?i.to:i.who]||=i.role);di.take(Ae,i=>pe.event(i));pe.settle(Ae);await Ep(Ae,0,!0);Qe&&(pe.cut=new Set(Qe.keep),pe.away=Qe.away,await Promise.all([...Qe.beats.flatMap(i=>i.pics||[]),...Ls.map(i=>i.f)].map(i=>zi(i).done)));for(let i=0;i<40;i++)De.update($e,.03,Ae),pe.update($e,.03,Ae),$e+=.03;mu+=$e;Bt.shot.t0=$e;Object.assign(Bt,Tp());window.__studio={shot:i=>{Bt.shot={dur:1e9,score:99,...i,t0:$e}},skip:i=>{Ae=Date.parse(i)},stage:pe,story:di,W:De,C:Bt,step:(i=1/60,t=1)=>{for(let e=0;e<t;e++)gu(i);return $e},cost:()=>{pn.info.autoReset=!1,pn.info.reset(),gu(1/60);let i={calls:pn.info.render.calls,tris:pn.info.render.triangles};return pn.info.autoReset=!0,i},info:()=>({live:wy,t:$e,T:new Date(Ae).toISOString(),speed:Vi,shot:Bt.shot.type,events:di.ev.length,calls:pn.info.render.calls,tris:pn.info.render.triangles,actors:[...pe.actors.values()].map(i=>i.who+":"+i.name)})};document.body.dataset.ready=1;if(!za){let i=performance.now(),t=mn.has("fps")?1e3/mn.get("fps")-2:0,e=n=>{if(requestAnimationFrame(e),n-i<t)return;let s=Math.min(.05,(n-i)/1e3);i=n,gu(s)};requestAnimationFrame(e)}
