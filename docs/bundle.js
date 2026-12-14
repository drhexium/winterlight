(()=>{var Cd=0,Mh=1,Pd=2;var Do=1,Id=2,Ir=3,bs=0,On=1,wn=2,Ws=0,Lr=1,bh=2,Sh=3,wh=4,Ld=5;var Xs=100,Dd=101,Nd=102,Ud=103,Fd=104,Od=200,Bd=201,kd=202,zd=203,Eh=204,Th=205,Hd=206,Gd=207,Vd=208,Wd=209,Xd=210,qd=211,Yd=212,Zd=213,Jd=214,Ua=0,Fa=1,Oa=2,xr=3,Ba=4,ka=5,za=6,Ha=7,Ah=0,$d=1,Kd=2,Oi=0,Rh=1,Ch=2,Ph=3,Ih=4,Lh=5,Dh=6,Nh=7;var Uh=300,qs=301,Dr=302,ml=303,gl=304,vr=1e3,Ni=1001,Ga=1002,en=1003,jd=1004;var No=1005;var mn=1006,xl=1007;var Ei=1008;var In=1009,Fh=1010,Oh=1011,Nr=1012,vl=1013,Ti=1014,qn=1015,Bn=1016,_l=1017,yl=1018,Ys=1020,Bh=35902,kh=35899,zh=1021,Hh=1022,oi=1023,es=1026,ss=1027,Ur=1028,Ml=1029,Ss=1030,bl=1031;var Sl=1033,Uo=33776,Fo=33777,Oo=33778,Bo=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,ko=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,kl=37813,zl=37814,Hl=37815,Gl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Jl=36494,$l=36495,Kl=36283,jl=36284,zo=36285,Ql=36286;var ho=2300,Va=2301,Da=2302,hh=2303,uh=2400,dh=2401,fh=2402;var Qd=3200;var Gh=0,tf=1,rs="",ii="srgb",Fs="srgb-linear",uo="linear",Ye="srgb";var Na=7680;var ef=519,nf=512,sf=513,rf=514,Vh=515,of=516,af=517,Wh=518,Xh=519,lf=35044,tc=35048;var qh="300 es",di=2e3,fo=2001;function b0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){let n=po("canvas");return n.style.display="block",n}var Ku={},_r=null;function Yh(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function hf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=hf(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ge(...n){n=hf(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ro(...n){let t=n.join(" ");t in Ku||(Ku[t]=!0,ue(...n))}function uf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var df={[Ua]:Ua,[Oa]:za,[Ba]:Ba,[xr]:ka,[Fa]:Fa,[za]:Oa,[Ha]:Ha,[ka]:xr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,oo=Math.PI/180,yr=180/Math.PI;function Zs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Zh(n,t){return(n%t+t)%t}function w0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function E0(n,t,e){return n!==t?(e-n)/(t-n):0}function ao(n,t,e){return(1-e)*n+e*t}function T0(n,t,e,i){return ao(n,t,1-Math.exp(-e*i))}function A0(n,t=1){return t-Math.abs(Zh(n,t*2)-t)}function R0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function C0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function P0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function I0(n,t){return n+Math.random()*(t-n)}function L0(n){return n*(.5-Math.random())}function D0(n){n!==void 0&&(ju=n);let t=ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N0(n){return n*oo}function U0(n){return n*yr}function F0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function O0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function B0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),p=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),h=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*p,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*p,a*c);break;case"ZXZ":n.set(l*p,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*h,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*h,a*c);break;case"ZYZ":n.set(l*h,l*f,a*u,a*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(n,t){if(t.constructor===Float32Array)return n;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function pf(n,t){if(t.constructor===Float32Array)return n;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ws={DEG2RAD:oo,RAD2DEG:yr,generateUUID:Zs,clamp:Ce,euclideanModulo:Zh,mapLinear:w0,inverseLerp:E0,lerp:ao,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:P0,randFloat:I0,randFloatSpread:L0,seededRandom:D0,degToRad:N0,radToDeg:U0,isPowerOfTwo:F0,ceilPowerOfTwo:O0,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:B0,normalize:pf,denormalize:ff},nu=class nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var Bt=nu,Fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],d=r[o+0],f=r[o+1],h=r[o+2],_=r[o+3];if(p!==_||l!==d||c!==f||u!==h){let g=l*d+c*f+u*h+p*_;g<0&&(d=-d,f=-f,h=-h,_=-_,g=-g);let x=1-a;if(g<.9995){let S=Math.acos(g),A=Math.sin(S);x=Math.sin(x*S)/A,a=Math.sin(a*S)/A,l=l*x+d*a,c=c*x+f*a,u=u*x+h*a,p=p*x+_*a}else{l=l*x+d*a,c=c*x+f*a,u=u*x+h*a,p=p*x+_*a;let S=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=S,c*=S,u*=S,p*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[o],d=r[o+1],f=r[o+2],h=r[o+3];return t[e]=a*h+u*p+l*f-c*d,t[e+1]=l*h+u*d+c*p-a*f,t[e+2]=c*h+u*f+a*d-l*p,t[e+3]=u*h-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),p=a(r/2),d=l(i/2),f=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=d*u*p+c*f*h,this._y=c*f*p-d*u*h,this._z=c*u*h+d*f*p,this._w=c*u*p-d*f*h;break;case"YXZ":this._x=d*u*p+c*f*h,this._y=c*f*p-d*u*h,this._z=c*u*h-d*f*p,this._w=c*u*p+d*f*h;break;case"ZXY":this._x=d*u*p-c*f*h,this._y=c*f*p+d*u*h,this._z=c*u*h+d*f*p,this._w=c*u*p-d*f*h;break;case"ZYX":this._x=d*u*p-c*f*h,this._y=c*f*p+d*u*h,this._z=c*u*h-d*f*p,this._w=c*u*p+d*f*h;break;case"YZX":this._x=d*u*p+c*f*h,this._y=c*f*p+d*u*h,this._z=c*u*h-d*f*p,this._w=c*u*p-d*f*h;break;case"XZY":this._x=d*u*p-c*f*h,this._y=c*f*p-d*u*h,this._z=c*u*h+d*f*p,this._w=c*u*p+d*f*h;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],p=e[10],d=i+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*u,this.y=i+l*u+a*c-r*p,this.z=s+l*p+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var V=iu,Gc=new V,Qu=new Fn,su=class su{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],p=i[7],d=i[2],f=i[5],h=i[8],_=s[0],g=s[3],x=s[6],S=s[1],A=s[4],w=s[7],M=s[2],y=s[5],v=s[8];return r[0]=o*_+a*S+l*M,r[3]=o*g+a*A+l*y,r[6]=o*x+a*w+l*v,r[1]=c*_+u*S+p*M,r[4]=c*g+u*A+p*y,r[7]=c*x+u*w+p*v,r[2]=d*_+f*S+h*M,r[5]=d*g+f*A+h*y,r[8]=d*x+f*w+h*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=u*o-a*c,d=a*l-u*r,f=c*r-o*l,h=e*p+i*d+s*f;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return t[0]=p*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var Se=su,Vc=new Se,td=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:t,whitePoint:i,transfer:uo,toXYZ:td,fromXYZ:ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:i,transfer:Ye,toXYZ:td,fromXYZ:ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var Ne=k0();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=po("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ts(e[i]/255)*255):e[i]=ts(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},z0=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var H0=0,Xc=new V,Vn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=mn,o=Ei,a=oi,l=In,c=n.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Zs(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Uh;Vn.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],d=l[1],f=l[5],h=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-_)<.01&&Math.abs(h-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+_)<.1&&Math.abs(h+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(f+1)/2,M=(x+1)/2,y=(u+d)/4,v=(p+_)/4,b=(h+g)/4;return A>w&&A>M?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=v/i):w>M?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=v/r,s=b/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-h)*(g-h)+(p-_)*(p-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-h)/S,this.y=(p-_)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var tn=ru,Xa=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mo=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var br=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pl=class pl{constructor(t,e,i,s,r,o,a,l,c,u,p,d,f,h,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,p,d,f,h,_,g)}set(t,e,i,s,r,o,a,l,c,u,p,d,f,h,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=p,x[14]=d,x[3]=f,x[7]=h,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*p,h=a*u,_=a*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=f+h*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=h+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*p,h=c*u,_=c*p;e[0]=d+_*a,e[4]=h*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=f*a-h,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*p,h=c*u,_=c*p;e[0]=d-_*a,e[4]=-o*p,e[8]=h+f*a,e[1]=f+h*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*p,h=a*u,_=a*p;e[0]=l*u,e[4]=h*c-f,e[8]=d*c+_,e[1]=l*p,e[5]=_*c+d,e[9]=f*c-h,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,h=a*l,_=a*c;e[0]=l*u,e[4]=_-d*p,e[8]=h*p+f,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*p+h,e[10]=d-_*p}else if(t.order==="XZY"){let d=o*l,f=o*c,h=a*l,_=a*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=d*p+_,e[5]=o*u,e[9]=f*p-h,e[2]=h*p-f,e[6]=a*u,e[10]=_*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,V0)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),us.crossVectors(i,ei),us.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),us.crossVectors(i,ei)),us.normalize(),la.crossVectors(ei,us),s[0]=us.x,s[4]=la.x,s[8]=ei.x,s[1]=us.y,s[5]=la.y,s[9]=ei.y,s[2]=us.z,s[6]=la.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],p=i[5],d=i[9],f=i[13],h=i[2],_=i[6],g=i[10],x=i[14],S=i[3],A=i[7],w=i[11],M=i[15],y=s[0],v=s[4],b=s[8],I=s[12],E=s[1],P=s[5],O=s[9],B=s[13],L=s[2],q=s[6],W=s[10],G=s[14],it=s[3],K=s[7],st=s[11],at=s[15];return r[0]=o*y+a*E+l*L+c*it,r[4]=o*v+a*P+l*q+c*K,r[8]=o*b+a*O+l*W+c*st,r[12]=o*I+a*B+l*G+c*at,r[1]=u*y+p*E+d*L+f*it,r[5]=u*v+p*P+d*q+f*K,r[9]=u*b+p*O+d*W+f*st,r[13]=u*I+p*B+d*G+f*at,r[2]=h*y+_*E+g*L+x*it,r[6]=h*v+_*P+g*q+x*K,r[10]=h*b+_*O+g*W+x*st,r[14]=h*I+_*B+g*G+x*at,r[3]=S*y+A*E+w*L+M*it,r[7]=S*v+A*P+w*q+M*K,r[11]=S*b+A*O+w*W+M*st,r[15]=S*I+A*B+w*G+M*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],p=t[6],d=t[10],f=t[14],h=t[3],_=t[7],g=t[11],x=t[15],S=l*f-c*d,A=a*f-c*p,w=a*d-l*p,M=o*f-c*u,y=o*d-l*u,v=o*p-a*u;return e*(_*S-g*A+x*w)-i*(h*S-g*M+x*y)+s*(h*A-_*M+x*v)-r*(h*w-_*y+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=t[9],d=t[10],f=t[11],h=t[12],_=t[13],g=t[14],x=t[15],S=e*a-i*o,A=e*l-s*o,w=e*c-r*o,M=i*l-s*a,y=i*c-r*a,v=s*c-r*l,b=u*_-p*h,I=u*g-d*h,E=u*x-f*h,P=p*g-d*_,O=p*x-f*_,B=d*x-f*g,L=S*B-A*O+w*P+M*E-y*I+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/L;return t[0]=(a*B-l*O+c*P)*q,t[1]=(s*O-i*B-r*P)*q,t[2]=(_*v-g*y+x*M)*q,t[3]=(d*y-p*v-f*M)*q,t[4]=(l*E-o*B-c*I)*q,t[5]=(e*B-s*E+r*I)*q,t[6]=(g*w-h*v-x*A)*q,t[7]=(u*v-d*w+f*A)*q,t[8]=(o*O-a*E+c*b)*q,t[9]=(i*E-e*O-r*b)*q,t[10]=(h*y-_*w+x*S)*q,t[11]=(p*w-u*y-f*S)*q,t[12]=(a*I-o*P-l*b)*q,t[13]=(e*P-i*I+s*b)*q,t[14]=(_*A-h*M-g*S)*q,t[15]=(u*M-p*A+d*S)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,p=a+a,d=r*c,f=r*u,h=r*p,_=o*u,g=o*p,x=a*p,S=l*c,A=l*u,w=l*p,M=i.x,y=i.y,v=i.z;return s[0]=(1-(_+x))*M,s[1]=(f+w)*M,s[2]=(h-A)*M,s[3]=0,s[4]=(f-w)*y,s[5]=(1-(d+x))*y,s[6]=(g+S)*y,s[7]=0,s[8]=(h+A)*v,s[9]=(g-S)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ir.set(s[0],s[1],s[2]).length(),a=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,u=1/a,p=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=p,yi.elements[9]*=p,yi.elements[10]*=p,e.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=di,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),h,_;if(l)h=r/(o-r),_=o*r/(o-r);else if(a===di)h=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fo)h=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=di,l=!1){let c=this.elements,u=2/(e-t),p=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),h,_;if(l)h=1/(o-r),_=o/(o-r);else if(a===di)h=-2/(o-r),_=-(o+r)/(o-r);else if(a===fo)h=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};pl.prototype.isMatrix4=!0;var we=pl,ir=new V,yi=new we,G0=new V(0,0,0),V0=new V(1,1,1),us=new V,la=new V,ei=new V,nd=new we,id=new Fn,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return id.setFromEuler(this),this.setFromQuaternion(id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W0=0,sd=new V,sr=new Fn,Ji=new we,ca=new V,jr=new V,X0=new V,q0=new Fn,rd=new V(1,0,0),od=new V(0,1,0),ad=new V(0,0,1),ld={type:"added"},Y0={type:"removed"},rr={type:"childadded",child:null},qc={type:"childremoved",child:null},xn=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Fi,i=new Fn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Se}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(rd,t)}rotateY(t){return this.rotateOnAxis(od,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return sd.copy(t).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rd,t)}translateY(t){return this.translateOnAxis(od,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ca.copy(t):ca.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(jr,ca,this.up):Ji.lookAt(ca,jr,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Ji),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),rr.child=t,this.dispatchEvent(rr),rr.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y0),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,X0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),h=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),h.length>0&&(i.nodes=h)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new V(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,h=.005;c.inputState.pinching&&d>f+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Yc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=Zh(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yc(o,r,t+1/3),this.g=Yc(o,r,t),this.b=Yc(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let i=mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return Ne.workingToColorSpace(Cn.copy(this),t),Math.round(Ce(Cn.r*255,0,255))*65536+Math.round(Ce(Cn.g*255,0,255))*256+Math.round(Ce(Cn.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=ii){Ne.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ha);let i=ao(ds.h,ha.h,e),s=ao(ds.s,ha.s,e),r=ao(ds.l,ha.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Be;Be.NAMES=mf;var wr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new V,$i=new V,Zc=new V,Ki=new V,or=new V,ar=new V,cd=new V,Jc=new V,$c=new V,Kc=new V,jc=new tn,Qc=new tn,th=new tn,gs=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),$i.subVectors(i,e),Zc.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot($i),l=Mi.dot(Zc),c=$i.dot($i),u=$i.dot(Zc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*u)*d,h=(o*u-a*l)*d;return r.set(1-f-h,h,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return jc.setScalar(0),Qc.setScalar(0),th.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,i),th.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),$i.subVectors(t,e),Mi.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Mi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,i),ar.subVectors(r,i),Jc.subVectors(t,i);let l=or.dot(Jc),c=ar.dot(Jc);if(l<=0&&c<=0)return e.copy(i);$c.subVectors(t,s);let u=or.dot($c),p=ar.dot($c);if(u>=0&&p<=u)return e.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(or,o);Kc.subVectors(t,r);let f=or.dot(Kc),h=ar.dot(Kc);if(h>=0&&f<=h)return e.copy(r);let _=f*c-l*h;if(_<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(ar,a);let g=u*h-f*p;if(g<=0&&p-u>=0&&f-h>=0)return cd.subVectors(r,s),a=(p-u)/(p-u+(f-h)),e.copy(s).addScaledVector(cd,a);let x=1/(g+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),da.subVectors(this.max,Qr),lr.subVectors(t.a,Qr),cr.subVectors(t.b,Qr),hr.subVectors(t.c,Qr),fs.subVectors(cr,lr),ps.subVectors(hr,cr),Is.subVectors(lr,hr);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Is.z,Is.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Is.z,0,-Is.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Is.y,Is.x,0];return!eh(e,lr,cr,hr,da)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,lr,cr,hr,da))?!1:(fa.crossVectors(fs,ps),e=[fa.x,fa.y,fa.z],eh(e,lr,cr,hr,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new V,new V,new V,new V,new V,new V,new V,new V],bi=new V,ua=new Wn,lr=new V,cr=new V,hr=new V,fs=new V,ps=new V,Is=new V,Qr=new V,da=new V,fa=new V,Ls=new V;function eh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new V,pa=new Bt,J0=0,hn=class extends Ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var xo=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vo=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ze=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},$0=new Wn,to=new V,nh=new V,Pn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(nh)),this.expandByPoint(to.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K0=0,ui=new we,ih=new xn,ur=new V,ni=new Wn,eo=new Wn,bn=new V,an=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b0(t)?vo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ni.min,eo.min),ni.expandByPoint(bn),bn.addVectors(ni.max,eo.max),ni.expandByPoint(bn)):(ni.expandByPoint(eo.min),ni.expandByPoint(eo.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bn.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(t,c),bn.add(ur)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new V,l[I]=new V;let u=new V,p=new V,d=new V,f=new Bt,h=new Bt,_=new Bt,g=new V,x=new V;function S(I,E,P){c[I]=c[E]=c[P]=1,u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,E),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,I),h.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),p.sub(u),d.sub(u),h.sub(f),_.sub(f);let O=1/(h.x*_.y-_.x*h.y);isFinite(O)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(O),x.copy(d).multiplyScalar(h.x).addScaledVector(p,-_.x).multiplyScalar(O),a[I].add(g),a[E].add(g),a[P].add(g),l[I].add(x),l[E].add(x),l[P].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,E=A.length;I<E;++I){let P=A[I],O=P.start,B=P.count;for(let L=O,q=O+B;L<q;L+=3)S(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new V,M=new V,y=new V,v=new V;function b(I){y.fromBufferAttribute(s,I),v.copy(y);let E=a[I];w.copy(E),w.sub(y.multiplyScalar(y.dot(E))).normalize(),M.crossVectors(v,E);let O=M.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,O)}for(let I=0,E=i.count;I<E;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,p=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let h=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,p=a.normalized,d=new c.constructor(l.length*u),f=0,h=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let x=0;x<u;x++)d[h++]=c[f++]}return new hn(d,u,p)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,p=c.length;u<p;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new V,j0=new V,Q0=new Se,Si=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sh.subVectors(i,e).cross(j0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tm=0,xs=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Lr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Th,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new V,rh=new V,ma=new V,ga=new V,_o=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rh.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),u=Math.abs(1-o*o),p,d,f,h;if(u>0)if(p=o*l-a,d=o*a-l,h=r*u,p>=0)if(d>=-h)if(d<=h){let _=1/u;p*=_,d*=_,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-h?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=h?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(rh).addScaledVector(ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=t.x-o.x,d=t.y-o.y,f=t.z-o.z,h=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=i.x-o.x,S=i.y-o.y,A=i.z-o.z,w=Math.abs(l),M=Math.abs(c),y=Math.abs(u),v,b,I,E,P,O,B,L,q,W,G,it;if(w>=M&&w>=y?(I=l,O=p,q=h,it=x,l>=0?(v=c,b=u,E=d,P=f,B=_,L=g,W=S,G=A):(v=u,b=c,E=f,P=d,B=g,L=_,W=A,G=S)):M>=y?(I=c,O=d,q=_,it=S,c>=0?(v=u,b=l,E=f,P=p,B=g,L=h,W=A,G=x):(v=l,b=u,E=p,P=f,B=h,L=g,W=x,G=A)):(I=u,O=f,q=g,it=A,u>=0?(v=l,b=c,E=p,P=d,B=h,L=_,W=x,G=S):(v=c,b=l,E=d,P=p,B=_,L=h,W=S,G=x)),I===0)return null;let K=v/I,st=b/I,at=1/I,Tt=E-K*O,Zt=P-st*O,rt=B-K*q,yt=L-st*q,Mt=W-K*it,Xt=G-st*it,pt=Mt*yt-Xt*rt,Kt=Tt*Xt-Zt*Mt,ie=rt*Zt-yt*Tt;if(s){if(pt<0||Kt<0||ie<0)return null}else if((pt<0||Kt<0||ie<0)&&(pt>0||Kt>0||ie>0))return null;let Qt=pt+Kt+ie;if(Qt===0)return null;let fe=at*(pt*O+Kt*q+ie*it);return(Qt>0?fe<0:fe>0)?null:this.at(fe/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qa=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hd=new we,Ds=new _o,xa=new Pn,ud=new V,va=new V,_a=new V,ya=new V,oh=new V,Ma=new V,dd=new V,ba=new V,Pe=class extends xn{constructor(t=new an,e=new qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],p=r[l];u!==0&&(oh.fromBufferAttribute(p,t),o?Ma.addScaledVector(oh,u):Ma.addScaledVector(oh.sub(e),u))}e.add(Ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(xa.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(xa,ud)===null||Ds.origin.distanceToSquared(ud)>(t.far-t.near)**2))&&(hd.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(hd),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,_=d.length;h<_;h++){let g=d[h],x=o[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=S,M=A;w<M;w+=3){let y=a.getX(w),v=a.getX(w+1),b=a.getX(w+2);s=Sa(this,x,t,i,c,u,p,y,v,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let h=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=h,x=_;g<x;g+=3){let S=a.getX(g),A=a.getX(g+1),w=a.getX(g+2);s=Sa(this,o,t,i,c,u,p,S,A,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,_=d.length;h<_;h++){let g=d[h],x=o[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=S,M=A;w<M;w+=3){let y=w,v=w+1,b=w+2;s=Sa(this,x,t,i,c,u,p,y,v,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let h=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=h,x=_;g<x;g+=3){let S=g,A=g+1,w=g+2;s=Sa(this,o,t,i,c,u,p,S,A,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function em(n,t,e,i,s,r,o,a){let l;if(t.side===On?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bs,a),l===null)return null;ba.copy(a),ba.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:n}}function Sa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,va),n.getVertexPosition(l,_a),n.getVertexPosition(c,ya);let u=em(n,t,e,i,va,_a,ya,dd);if(u){let p=new V;gs.getBarycoord(dd,va,_a,ya,p),s&&(u.uv=gs.getInterpolatedAttribute(s,a,l,c,p,new Bt)),r&&(u.uv1=gs.getInterpolatedAttribute(r,a,l,c,p,new Bt)),o&&(u.normal=gs.getInterpolatedAttribute(o,a,l,c,p,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};gs.getNormal(va,_a,ya,d.normal),u.face=d,u.barycoord=p}return u}var ns=class extends Vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=en,u=en,p,d){super(null,o,a,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new we,fd=new we,wa=[],pd=new Wn,nm=new we,no=new Pe,io=new Pn,Xn=class extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),pd.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),io.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),fd.multiplyMatrices(i,dr),no.matrixWorld=fd,no.raycast(t,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,Ur,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new Pn,im=new Bt(.5,.5),Ea=new V,Bs=class{constructor(t=new Si,e=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],f=r[7],h=r[8],_=r[9],g=r[10],x=r[11],S=r[12],A=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-o,f-u,x-h,M-S).normalize(),s[1].setComponents(c+o,f+u,x+h,M+S).normalize(),s[2].setComponents(c+a,f+p,x+_,M+A).normalize(),s[3].setComponents(c-a,f-p,x-_,M-A).normalize(),i)s[4].setComponents(l,d,g,w).normalize(),s[5].setComponents(c-l,f-d,x-g,M-w).normalize();else if(s[4].setComponents(c-l,f-d,x-g,M-w).normalize(),e===di)s[5].setComponents(c+l,f+d,x+g,M+w).normalize();else if(e===fo)s[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=im.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new we,Ya=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bs),i[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Za=class extends xs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new we,ph=new _o,Ta=new Pn,Aa=new V,ks=class extends xn{constructor(t=new an,e=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;gd.copy(s).invert(),ph.copy(t.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let h=d,_=f;h<_;h++){let g=c.getX(h);Aa.fromBufferAttribute(p,g),xd(Aa,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let h=d,_=f;h<_;h++)Aa.fromBufferAttribute(p,h),xd(Aa,h,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xd(n,t,e,i,s,r,o){let a=ph.distanceSqToPoint(n);if(a<e){let l=new V;ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends Vn{constructor(t=[],e=qs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var is=class extends Vn{constructor(t,e,i=Ti,s,r,o,a=en,l=en,c,u=es,p=1){if(u!==es&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends is{constructor(t,e=Ti,i=qs,s,r,o=en,a=en,l,c=es){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bo=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vs=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],p=[],d=0,f=0;h("z","y","x",-1,-1,i,e,t,o,r,0),h("z","y","x",1,-1,i,e,-t,o,r,1),h("x","z","y",1,1,t,i,e,s,o,2),h("x","z","y",1,-1,t,i,-e,s,o,3),h("x","y","z",1,-1,t,e,i,s,r,4),h("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function h(_,g,x,S,A,w,M,y,v,b,I){let E=w/v,P=M/b,O=w/2,B=M/2,L=y/2,q=v+1,W=b+1,G=0,it=0,K=new V;for(let st=0;st<W;st++){let at=st*P-B;for(let Tt=0;Tt<q;Tt++){let Zt=Tt*E-O;K[_]=Zt*S,K[g]=at*A,K[x]=L,c.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[x]=y>0?1:-1,u.push(K.x,K.y,K.z),p.push(Tt/v),p.push(1-st/b),G+=1}}for(let st=0;st<b;st++)for(let at=0;at<v;at++){let Tt=d+at+q*st,Zt=d+at+q*(st+1),rt=d+(at+1)+q*(st+1),yt=d+(at+1)+q*st;l.push(Tt,Zt,yt),l.push(Zt,rt,yt),it+=6}a.addGroup(f,it,I),f+=it,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zs=class n extends an{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],d=[],f=[],h=0,_=[],g=i/2,x=0;S(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function S(){let w=new V,M=new V,y=0,v=(e-t)/i;for(let b=0;b<=r;b++){let I=[],E=b/r,P=E*(e-t)+t;for(let O=0;O<=s;O++){let B=O/s,L=B*l+a,q=Math.sin(L),W=Math.cos(L);M.x=P*q,M.y=-E*i+g,M.z=P*W,p.push(M.x,M.y,M.z),w.set(q,v,W).normalize(),d.push(w.x,w.y,w.z),f.push(B,1-E),I.push(h++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let E=_[I][b],P=_[I+1][b],O=_[I+1][b+1],B=_[I][b+1];(t>0||I!==0)&&(u.push(E,P,B),y+=3),(e>0||I!==r-1)&&(u.push(P,O,B),y+=3)}c.addGroup(x,y,0),x+=y}function A(w){let M=h,y=new Bt,v=new V,b=0,I=w===!0?t:e,E=w===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),h++;let P=h;for(let O=0;O<=s;O++){let L=O/s*l+a,q=Math.cos(L),W=Math.sin(L);v.x=I*W,v.y=g*E,v.z=I*q,p.push(v.x,v.y,v.z),d.push(0,E,0),y.x=q*.5+.5,y.y=W*.5*E+.5,f.push(y.x,y.y),h++}for(let O=0;O<s;O++){let B=M+O,L=P+O;w===!0?u.push(L,L+1,B):u.push(L+1,L,B),b+=3}c.addGroup(x,b,w===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new we;for(let f=0;f<=t;f++){let h=f/t;s[f]=this.getTangentAt(h,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let h=Math.acos(Ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,h))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],f*h)),o[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*p+this.aX,c=d*p+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends Er{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,p){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+p)+(l-a)/p;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var vd=new V,_d=new V,ah=new Kh,lh=new Kh,ch=new Kh,Tr=class extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),c=_d);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),h<1e-4&&(h=_),g<1e-4&&(g=_),ah.initNonuniformCatmullRom(c.x,p.x,d.x,u.x,h,_,g),lh.initNonuniformCatmullRom(c.y,p.y,d.y,u.y,h,_,g),ch.initNonuniformCatmullRom(c.z,p.z,d.z,u.z,h,_,g)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,p.x,d.x,u.x,this.tension),lh.initCatmullRom(c.y,p.y,d.y,u.y,this.tension),ch.initCatmullRom(c.z,p.z,d.z,u.z,this.tension));return i.set(ah.calc(l),lh.calc(l),ch.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function sm(n,t){let e=1-n;return e*e*t}function rm(n,t){return 2*(1-n)*n*t}function om(n,t){return n*n*t}function lo(n,t,e,i){return sm(n,t)+rm(n,e)+om(n,i)}function am(n,t){let e=1-n;return e*e*e*t}function lm(n,t){let e=1-n;return 3*e*e*n*t}function cm(n,t){return 3*(1-n)*n*n*t}function hm(n,t){return n*n*n*t}function co(n,t,e,i,s){return am(n,t)+lm(n,e)+cm(n,i)+hm(n,s)}var So=class extends si{constructor(t=new Bt,e=new Bt,i=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends si{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y),co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends si{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends si{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends si{constructor(t=new Bt,e=new Bt,i=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends si{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y),lo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return i.set(yd(a,l.x,c.x,u.x,p.x),yd(a,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Tr,CubicBezierCurve:So,CubicBezierCurve3:$a,EllipseCurve:Er,LineCurve:wo,LineCurve3:Ka,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:ja,SplineCurve:To}),Qa=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ao=class extends Qa{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wo(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Eo(this.currentPoint.clone(),new Bt(t,e),new Bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new So(this.currentPoint.clone(),new Bt(t,e),new Bt(i,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new To(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Er(t,e,i,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hs=class extends Ao{constructor(t){super(t),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ao().fromJSON(s))}return this}};function um(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=gf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=gm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,p=l;for(let d=e;d<s;d+=e){let f=n[d],h=n[d+1];f<a&&(a=f),h<l&&(l=h),f>u&&(u=f),h>p&&(p=h)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return Ro(r,o,e,a,l,c,0),o}function gf(n,t,e,i,s){let r;if(s===Am(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Md(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Md(o/i|0,n[o],n[o+1],r);return r&&Ar(r,r.next)&&(Po(r),r=r.next),r}function Gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||cn(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Mm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?fm(n,i,s,r):dm(n)){t.push(l.i,n.i,c.i),Po(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=pm(Gs(n),t),Ro(n,t,e,i,s,r,2)):o===2&&mm(n,t,e,i,s,r):Ro(Gs(n),t,e,i,s,r,1);break}}}function dm(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),h=i.next;for(;h!==t;){if(h.x>=u&&h.x<=d&&h.y>=p&&h.y<=f&&so(s,a,r,l,o,c,h.x,h.y)&&cn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function fm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),h=Math.min(u,p,d),_=Math.max(a,l,c),g=Math.max(u,p,d),x=gh(f,h,t,e,i),S=gh(_,g,t,e,i),A=n.prevZ,w=n.nextZ;for(;A&&A.z>=x&&w&&w.z<=S;){if(A.x>=f&&A.x<=_&&A.y>=h&&A.y<=g&&A!==s&&A!==o&&so(a,u,l,p,c,d,A.x,A.y)&&cn(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=f&&w.x<=_&&w.y>=h&&w.y<=g&&w!==s&&w!==o&&so(a,u,l,p,c,d,w.x,w.y)&&cn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=x;){if(A.x>=f&&A.x<=_&&A.y>=h&&A.y<=g&&A!==s&&A!==o&&so(a,u,l,p,c,d,A.x,A.y)&&cn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=S;){if(w.x>=f&&w.x<=_&&w.y>=h&&w.y<=g&&w!==s&&w!==o&&so(a,u,l,p,c,d,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function pm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&vf(i,e,e.next,s)&&Co(i,s)&&Co(s,i)&&(t.push(i.i,e.i,s.i),Po(e),Po(e.next),e=n=s),e=e.next}while(e!==n);return Gs(e)}function mm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wm(o,a)){let l=_f(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Ro(o,t,e,i,s,r,0),Ro(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=gf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Sm(c))}s.sort(xm);for(let r=0;r<s.length;r++)e=vm(s[r],e);return e}function xm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vm(n,t){let e=_m(n,t);if(!e)return t;let i=_f(e,n);return Gs(i,i.next),Gs(e,e.next)}function _m(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&xf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);Co(e,n)&&(p<u||p===u&&(e.x>o.x||e.x===o.x&&ym(o,e)))&&(o=e,u=p)}e=e.next}while(e!==a);return o}function ym(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function Mm(n,t,e,i){let s=n;do s.z===0&&(s.z=gh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bm(s)}function bm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function gh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function xf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function so(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&xf(n,t,e,i,s,r,o,a)}function wm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Em(n,t)&&(Co(n,t)&&Co(t,n)&&Tm(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||Ar(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function vf(n,t,e,i){let s=Ca(cn(n,t,e)),r=Ca(cn(n,t,i)),o=Ca(cn(e,i,n)),a=Ca(cn(e,i,t));return!!(s!==r&&o!==a||s===0&&Ra(n,e,t)||r===0&&Ra(n,i,t)||o===0&&Ra(e,n,i)||a===0&&Ra(e,t,i))}function Ra(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ca(n){return n>0?1:n<0?-1:0}function Em(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Co(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function Tm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _f(n,t){let e=xh(n.i,n.x,n.y),i=xh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Md(n,t,e,i){let s=xh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var vh=class{static triangulate(t,e,i=2){return um(t,e,i)}},Us=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];bd(t),Sd(i,t);let o=t.length;e.forEach(bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sd(i,e[l]);let a=vh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rr=class n extends an{constructor(t=new Hs([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Rm,A,w=!1,M,y,v,b;if(x){A=x.getSpacedPoints(u),w=!0,d=!1;let dt=x.isCatmullRomCurve3?x.closed:!1;M=x.computeFrenetFrames(u,dt),y=new V,v=new V,b=new V}d||(g=0,f=0,h=0,_=0);let I=a.extractPoints(c),E=I.shape,P=I.holes;if(!Us.isClockWise(E)){E=E.reverse();for(let dt=0,vt=P.length;dt<vt;dt++){let wt=P[dt];Us.isClockWise(wt)&&(P[dt]=wt.reverse())}}function B(dt){let wt=10000000000000001e-36,Wt=dt[0];for(let Ft=1;Ft<=dt.length;Ft++){let me=Ft%dt.length,se=dt[me],Te=se.x-Wt.x,Ae=se.y-Wt.y,Le=Te*Te+Ae*Ae,$=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(Wt.x),Math.abs(Wt.y)),je=wt*$*$;if(Le<=je){dt.splice(me,1),Ft--;continue}Wt=se}}B(E),P.forEach(B);let L=P.length,q=E;for(let dt=0;dt<L;dt++){let vt=P[dt];E=E.concat(vt)}function W(dt,vt,wt){return vt||ge("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(vt,wt)}let G=E.length;function it(dt,vt,wt){let Wt,Ft,me,se=dt.x-vt.x,Te=dt.y-vt.y,Ae=wt.x-dt.x,Le=wt.y-dt.y,$=se*se+Te*Te,je=se*Le-Te*Ae;if(Math.abs(je)>Number.EPSILON){let _e=Math.sqrt($),De=Math.sqrt(Ae*Ae+Le*Le),At=vt.x-Te/_e,Qe=vt.y+se/_e,oe=wt.x-Le/De,he=wt.y+Ae/De,N=((oe-At)*Le-(he-Qe)*Ae)/(se*Le-Te*Ae);Wt=At+se*N-dt.x,Ft=Qe+Te*N-dt.y;let R=Wt*Wt+Ft*Ft;if(R<=2)return new Bt(Wt,Ft);me=Math.sqrt(R/2)}else{let _e=!1;se>Number.EPSILON?Ae>Number.EPSILON&&(_e=!0):se<-Number.EPSILON?Ae<-Number.EPSILON&&(_e=!0):Math.sign(Te)===Math.sign(Le)&&(_e=!0),_e?(Wt=-Te,Ft=se,me=Math.sqrt($)):(Wt=se,Ft=Te,me=Math.sqrt($/2))}return new Bt(Wt/me,Ft/me)}let K=[];for(let dt=0,vt=q.length,wt=vt-1,Wt=dt+1;dt<vt;dt++,wt++,Wt++)wt===vt&&(wt=0),Wt===vt&&(Wt=0),K[dt]=it(q[dt],q[wt],q[Wt]);let st=[],at,Tt=K.concat();for(let dt=0,vt=L;dt<vt;dt++){let wt=P[dt];at=[];for(let Wt=0,Ft=wt.length,me=Ft-1,se=Wt+1;Wt<Ft;Wt++,me++,se++)me===Ft&&(me=0),se===Ft&&(se=0),at[Wt]=it(wt[Wt],wt[me],wt[se]);st.push(at),Tt=Tt.concat(at)}let Zt;if(g===0)Zt=Us.triangulateShape(q,P);else{let dt=[],vt=[];for(let wt=0;wt<g;wt++){let Wt=wt/g,Ft=f*Math.cos(Wt*Math.PI/2),me=h*Math.sin(Wt*Math.PI/2)+_;for(let se=0,Te=q.length;se<Te;se++){let Ae=W(q[se],K[se],me);Kt(Ae.x,Ae.y,-Ft),Wt===0&&dt.push(Ae)}for(let se=0,Te=L;se<Te;se++){let Ae=P[se];at=st[se];let Le=[];for(let $=0,je=Ae.length;$<je;$++){let _e=W(Ae[$],at[$],me);Kt(_e.x,_e.y,-Ft),Wt===0&&Le.push(_e)}Wt===0&&vt.push(Le)}}Zt=Us.triangulateShape(dt,vt)}let rt=Zt.length,yt=h+_;for(let dt=0;dt<G;dt++){let vt=d?W(E[dt],Tt[dt],yt):E[dt];w?(v.copy(M.normals[0]).multiplyScalar(vt.x),y.copy(M.binormals[0]).multiplyScalar(vt.y),b.copy(A[0]).add(v).add(y),Kt(b.x,b.y,b.z)):Kt(vt.x,vt.y,0)}for(let dt=1;dt<=u;dt++)for(let vt=0;vt<G;vt++){let wt=d?W(E[vt],Tt[vt],yt):E[vt];w?(v.copy(M.normals[dt]).multiplyScalar(wt.x),y.copy(M.binormals[dt]).multiplyScalar(wt.y),b.copy(A[dt]).add(v).add(y),Kt(b.x,b.y,b.z)):Kt(wt.x,wt.y,p/u*dt)}for(let dt=g-1;dt>=0;dt--){let vt=dt/g,wt=f*Math.cos(vt*Math.PI/2),Wt=h*Math.sin(vt*Math.PI/2)+_;for(let Ft=0,me=q.length;Ft<me;Ft++){let se=W(q[Ft],K[Ft],Wt);Kt(se.x,se.y,p+wt)}for(let Ft=0,me=P.length;Ft<me;Ft++){let se=P[Ft];at=st[Ft];for(let Te=0,Ae=se.length;Te<Ae;Te++){let Le=W(se[Te],at[Te],Wt);w?Kt(Le.x,Le.y+A[u-1].y,A[u-1].x+wt):Kt(Le.x,Le.y,p+wt)}}}Mt(),Xt();function Mt(){let dt=s.length/3;if(d){let vt=0,wt=G*vt;for(let Wt=0;Wt<rt;Wt++){let Ft=Zt[Wt];ie(Ft[2]+wt,Ft[1]+wt,Ft[0]+wt)}vt=u+g*2,wt=G*vt;for(let Wt=0;Wt<rt;Wt++){let Ft=Zt[Wt];ie(Ft[0]+wt,Ft[1]+wt,Ft[2]+wt)}}else{for(let vt=0;vt<rt;vt++){let wt=Zt[vt];ie(wt[2],wt[1],wt[0])}for(let vt=0;vt<rt;vt++){let wt=Zt[vt];ie(wt[0]+G*u,wt[1]+G*u,wt[2]+G*u)}}i.addGroup(dt,s.length/3-dt,0)}function Xt(){let dt=s.length/3,vt=0;pt(q,vt),vt+=q.length;for(let wt=0,Wt=P.length;wt<Wt;wt++){let Ft=P[wt];pt(Ft,vt),vt+=Ft.length}i.addGroup(dt,s.length/3-dt,1)}function pt(dt,vt){let wt=dt.length;for(;--wt>=0;){let Wt=wt,Ft=wt-1;Ft<0&&(Ft=dt.length-1);for(let me=0,se=u+g*2;me<se;me++){let Te=G*me,Ae=G*(me+1),Le=vt+Wt+Te,$=vt+Ft+Te,je=vt+Ft+Ae,_e=vt+Wt+Ae;Qt(Le,$,je,_e)}}}function Kt(dt,vt,wt){l.push(dt),l.push(vt),l.push(wt)}function ie(dt,vt,wt){fe(dt),fe(vt),fe(wt);let Wt=s.length/3,Ft=S.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);ve(Ft[0]),ve(Ft[1]),ve(Ft[2])}function Qt(dt,vt,wt,Wt){fe(dt),fe(vt),fe(Wt),fe(vt),fe(wt),fe(Wt);let Ft=s.length/3,me=S.generateSideWallUV(i,s,Ft-6,Ft-3,Ft-2,Ft-1);ve(me[0]),ve(me[1]),ve(me[3]),ve(me[1]),ve(me[2]),ve(me[3])}function fe(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function ve(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mh[s.type]().fromJSON(s)),new n(i,t.options)}},Rm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Bt(r,o),new Bt(a,l),new Bt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],d=t[s*3],f=t[s*3+1],h=t[s*3+2],_=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Bt(o,1-l),new Bt(c,1-p),new Bt(d,1-h),new Bt(_,1-x)]:[new Bt(a,1-l),new Bt(u,1-p),new Bt(f,1-h),new Bt(g,1-x)]}};function Cm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wi=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,p=t/a,d=e/l,f=[],h=[],_=[],g=[];for(let x=0;x<u;x++){let S=x*d-o;for(let A=0;A<c;A++){let w=A*p-r;h.push(w,-S,0),_.push(0,0,1),g.push(A/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<a;S++){let A=S+c*x,w=S+c*(x+1),M=S+1+c*(x+1),y=S+1+c*x;f.push(A,w,y),f.push(w,M,y)}this.setIndex(f),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Io=class n extends an{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],p=new V,d=new V,f=[],h=[],_=[],g=[];for(let x=0;x<=i;x++){let S=[],A=x/i,w=o+A*a,M=t*Math.cos(w),y=Math.sqrt(t*t-M*M),v=0;x===0&&o===0?v=.5/e:x===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let I=b/e,E=s+I*r;p.x=-y*Math.cos(E),p.y=M,p.z=y*Math.sin(E),h.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),g.push(I+v,1-A),S.push(c++)}u.push(S)}for(let x=0;x<i;x++)for(let S=0;S<e;S++){let A=u[x][S+1],w=u[x][S],M=u[x+1][S],y=u[x+1][S+1];(x!==0||o>0)&&f.push(A,w,y),(x!==i-1||l<Math.PI)&&f.push(w,M,y)}this.setIndex(f),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(wd(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=Js(n[e]);for(let s in i)t[s]=i[s]}return t}function wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var yf={clone:Js,merge:Ln},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var el=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends _s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=t,a=2*e-i;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=t,l=2*i-e;break;case fh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,h=(i-e)/(s-e),_=h*h,g=_*h,x=-d*g+2*d*_-d*h,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*h+1,A=(-1-f)*g+(1.5+f)*_+.5*h,w=f*g-f*_;for(let M=0;M!==a;++M)r[M]=x*o[u+M]+S*o[c+M]+A*o[l+M]+w*o[p+M];return r}},sl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),p=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*u;return r}},rl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ol=class extends _s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let h=(i-e)/(s-e),_=1-h;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*h;return r}let d=a*2,f=t-1;for(let h=0;h!==a;++h){let _=o[c+h],g=o[l+h],x=f*d+h*2,S=p[x],A=p[x+1],w=t*d+h*2,M=u[w],y=u[w+1],v=Nm(i,e,S,M,s);r[h]=Mf(v,_,A,y,g)}return r}};function Mf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Dm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Nm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Mf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Dm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pa(t.settings)&&(i.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Pa(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Pa(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ge("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&S0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,f=p+i;for(let h=0;h!==i;++h){let _=e[p+h];if(_!==e[d+h]||_!==e[f+h]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Td(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Va;var ys=class extends ri{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ho;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="color";var ll=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="number";var cl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ri{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ho;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],h=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new ul,dl=class{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new V,La=new Fn,Di=new V,Vs=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ia,La,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new V,Ad=new Bt,Rd=new Bt,Un=class extends Vs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Rd),e.subVectors(Rd,Ad)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cr=class extends Vs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pr=-90,mr=1,Pr=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Un(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new Un(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new Un(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new Un(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new Un(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,d,f),t.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},fl=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",Um=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",Fm="[^"+Qh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",tu),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Hm=new RegExp("^"+Om+Bm+km+zm+"$"),Gm=["material","materials","bones","map"],_h=class{constructor(t,e,i){let s=i||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},on=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=_h;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y2=new Float32Array(1);var ou=class ou{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ou.prototype.isMatrix2=!0;var yh=ou;function eu(n,t,e,i){let s=Vm(i);switch(e){case zh:return n*t;case Ur:return n*t/s.components*s.byteLength;case Ml:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case bl:return n*t*2/s.components*s.byteLength;case Hh:return n*t*3/s.components*s.byteLength;case oi:return n*t*4/s.components*s.byteLength;case Sl:return n*t*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(n,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(n,8)*Math.max(t,8)/2;case Rl:case Cl:case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pl:case ko:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zo:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(n){switch(n){case In:case Fh:return{byteLength:1,components:1};case Nr:case Oh:case Bn:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case Ti:case vl:case qn:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xm(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,u);else{p.sort((f,h)=>f.start-h.start);let d=0;for(let f=1;f<p.length;f++){let h=p[d],_=p[f];_.start<=h.start+h.count+1?h.count=Math.max(h.count,_.start+_.count-h.start):(++d,p[d]=_)}p.length=d+1;for(let f=0,h=p.length;f<h;f++){let _=p[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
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
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,l1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,vx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:Jm,alphatest_fragment:$m,alphatest_pars_fragment:Km,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:tg,batching_vertex:eg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:vg,emissivemap_fragment:_g,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:kg,lights_phong_fragment:zg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:t1,map_particle_pars_fragment:e1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:l1,normal_fragment_begin:c1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:d1,normal_vertex:f1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:v1,opaque_fragment:_1,packing:y1,premultiplied_alpha_fragment:M1,project_vertex:b1,dithering_fragment:S1,dithering_pars_fragment:w1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:R1,shadowmap_vertex:C1,shadowmask_pars_fragment:P1,skinbase_vertex:I1,skinning_pars_vertex:L1,skinning_vertex:D1,skinnormal_vertex:N1,specularmap_fragment:U1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:k1,transmission_pars_fragment:z1,uv_pars_fragment:H1,uv_pars_vertex:G1,uv_vertex:V1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:J1,cube_frag:$1,depth_vert:K1,depth_frag:j1,distance_vert:Q1,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:vx,points_vert:_x,points_frag:yx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:wx},Yt={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ki={basic:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Ln([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Ln([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Be(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Ln([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Ln([Yt.points,Yt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Ln([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Ln([Yt.common,Yt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Ln([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Ln([Yt.sprite,Yt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Ln([Yt.common,Yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Ln([Yt.lights,Yt.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};ki.physical={uniforms:Ln([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var ec={r:0,b:0,g:0},Ex=new we,Xf=new Se;Xf.set(-1,0,0,0,1,0,0,0,1);function Tx(n,t,e,i,s,r){let o=new Be(0),a=s===!0?0:1,l,c,u=null,p=0,d=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let w=S.backgroundBlurriness>0;A=t.get(A,w)}return A}function h(S){let A=!1,w=f(S);w===null?g(o,a):w&&w.isColor&&(g(w,1),A=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,A){let w=f(A);w&&w.isCubeTexture?(c===void 0&&(c=new Pe(new vs(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Js(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(A.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=Ne.getTransfer(w.colorSpace)!==Ye,(u!==w||p!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,p=w.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Pe(new wi(2,2),new nn({name:"BackgroundMaterial",uniforms:Js(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(w.colorSpace)!==Ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,p=w.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,A){S.getRGB(ec,jh(n)),e.buffers.color.setClear(ec.r,ec.g,ec.b,A,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,A=1){o.set(S),a=A,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,g(o,a)},render:h,addToRenderList:_,dispose:x}}function Ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(P,O,B,L,q){let W=!1,G=p(P,L,B,O);r!==G&&(r=G,c(r.object)),W=f(P,L,B,q),W&&h(P,L,B,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,w(P,O,B,L),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function p(P,O,B,L){let q=L.wireframe===!0,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let G=P.isInstancedMesh===!0?P.id:0,it=W[G];it===void 0&&(it={},W[G]=it);let K=it[B.id];K===void 0&&(K={},it[B.id]=K);let st=K[q];return st===void 0&&(st=d(l()),K[q]=st),st}function d(P){let O=[],B=[],L=[];for(let q=0;q<e;q++)O[q]=0,B[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,O,B,L){let q=r.attributes,W=O.attributes,G=0,it=B.getAttributes();for(let K in it)if(it[K].location>=0){let at=q[K],Tt=W[K];if(Tt===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Tt=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Tt=P.instanceColor)),at===void 0||at.attribute!==Tt||Tt&&at.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function h(P,O,B,L){let q={},W=O.attributes,G=0,it=B.getAttributes();for(let K in it)if(it[K].location>=0){let at=W[K];at===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(at=P.instanceColor));let Tt={};Tt.attribute=at,at&&at.data&&(Tt.data=at.data),q[K]=Tt,G++}r.attributes=q,r.attributesNum=G,r.index=L}function _(){let P=r.newAttributes;for(let O=0,B=P.length;O<B;O++)P[O]=0}function g(P){x(P,0)}function x(P,O){let B=r.newAttributes,L=r.enabledAttributes,q=r.attributeDivisors;B[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),q[P]!==O&&(n.vertexAttribDivisor(P,O),q[P]=O)}function S(){let P=r.newAttributes,O=r.enabledAttributes;for(let B=0,L=O.length;B<L;B++)O[B]!==P[B]&&(n.disableVertexAttribArray(B),O[B]=0)}function A(P,O,B,L,q,W,G){G===!0?n.vertexAttribIPointer(P,O,B,q,W):n.vertexAttribPointer(P,O,B,L,q,W)}function w(P,O,B,L){_();let q=L.attributes,W=B.getAttributes(),G=O.defaultAttributeValues;for(let it in W){let K=W[it];if(K.location>=0){let st=q[it];if(st===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),st!==void 0){let at=st.normalized,Tt=st.itemSize,Zt=t.get(st);if(Zt===void 0)continue;let rt=Zt.buffer,yt=Zt.type,Mt=Zt.bytesPerElement,Xt=yt===n.INT||yt===n.UNSIGNED_INT||st.gpuType===vl;if(st.isInterleavedBufferAttribute){let pt=st.data,Kt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ie=st.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Qt=0;Qt<K.locationSize;Qt++)x(K.location+Qt,pt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Qt=0;Qt<K.locationSize;Qt++)g(K.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Qt=0;Qt<K.locationSize;Qt++)A(K.location+Qt,Tt/K.locationSize,yt,at,Kt*Mt,(ie+Tt/K.locationSize*Qt)*Mt,Xt)}else{if(st.isInstancedBufferAttribute){for(let pt=0;pt<K.locationSize;pt++)x(K.location+pt,st.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<K.locationSize;pt++)g(K.location+pt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let pt=0;pt<K.locationSize;pt++)A(K.location+pt,Tt/K.locationSize,yt,at,Tt*Mt,Tt/K.locationSize*pt*Mt,Xt)}}else if(G!==void 0){let at=G[it];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(K.location,at);break;case 3:n.vertexAttrib3fv(K.location,at);break;case 4:n.vertexAttrib4fv(K.location,at);break;default:n.vertexAttrib1fv(K.location,at)}}}}S()}function M(){I();for(let P in i){let O=i[P];for(let B in O){let L=O[B];for(let q in L){let W=L[q];for(let G in W)u(W[G].object),delete W[G];delete L[q]}}delete i[P]}}function y(P){if(i[P.id]===void 0)return;let O=i[P.id];for(let B in O){let L=O[B];for(let q in L){let W=L[q];for(let G in W)u(W[G].object),delete W[G];delete L[q]}}delete i[P.id]}function v(P){for(let O in i){let B=i[O];for(let L in B){let q=B[L];if(q[P.id]===void 0)continue;let W=q[P.id];for(let G in W)u(W[G].object),delete W[G];delete q[P.id]}}}function b(P){for(let O in i){let B=i[O],L=P.isInstancedMesh===!0?P.id:0,q=B[L];if(q!==void 0){for(let W in q){let G=q[W];for(let it in G)u(G[it].object),delete G[it];delete q[W]}delete B[L],Object.keys(B).length===0&&delete i[O]}}}function I(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Rx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==oi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==In&&v!==qn&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:w,maxSamples:M,samples:y}}function Px(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Si,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||i!==0||s;return s=d,i=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,f){let h=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,x=n.get(p);if(!s||h===null||h.length===0||r&&!g)r?u(null):c();else{let S=r?0:i,A=S*4,w=x.clippingState||null;l.value=w,w=u(h,d,A,f);for(let M=0;M!==A;++M)w[M]=e[M];x.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,d,f,h){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=l.value,h!==!0||g===null){let x=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,w=f;A!==_;++A,w+=4)o.copy(p[A]).applyMatrix4(S,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Vo=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Ws});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=mn),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Sf=256,Ix=3,Lx=20,qf=256,Yf=16,Dx=3,Nx=new V,Ux=new Be,ic=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Pe(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Nx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,h=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ux));let g=new Pr(i,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=h,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sf,Jh(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===Dr?this._setSize(t.image.length===0?Sf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wf(t,!1,!1),i=Math.log2(t)-Ix;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Ox());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Dx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Bx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function wf(n,t,e){return new Vo(n,{minFilter:Ei,generateMipmaps:t,type:Bn,colorSpace:Fs,depthBuffer:e})}function Wo(n,t,e){return new nn({name:n,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:On,blending:Ws,depthTest:!1,depthWrite:!1})}function Fx(){return Wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Ox(){return Wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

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
	`)}function Bx(){return Wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lx}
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
	`)}function Ef(){return Wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tf(){return Wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ml||f===gl)if(t.has(d)){let h=t.get(d).texture;return a(h,d.mapping)}else{let h=d.image;if(h&&h.height>0){let _=new Vo(h.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,h=f===ml||f===gl,_=f===qs||f===Dr;if(h||_){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new ic(n)),g=h?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return h&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new ic(n)),g=h?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===ml?d.mapping=qs:f===gl&&(d.mapping=Dr),d}function l(d){let f=0,h=6;for(let _=0;_<h;_++)d[_]!==void 0&&f++;return f===h}function c(d){let f=d.target;f.removeEventListener("dispose",c);let h=t.get(f);h!==void 0&&(t.delete(f),h.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function zx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ro("WebGLRenderer: "+i+" extension not supported."),s}}}function Hx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let _=r.get(h);_&&(t.remove(_),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(h){let _=h.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function p(h){let _=h.index,g=h.attributes.position,x=0;if(g===void 0)return;let S=_!==null?_.array.length:g.array.length/3-1,A=g.count>=65535?vo:xo,w=new A(Math.ceil(S/3)*6,1),M=w.array;if(_!==null){let v=_.array;x=_.version;for(let b=0,I=0;b<S;b+=3){let E=v[b+0],P=v[b+1],O=v[b+2];M[I++]=E,M[I++]=P,M[I++]=P,M[I++]=O,M[I++]=O,M[I++]=E}}else{x=g.version;for(let v=0,b=0;v<S;v+=3){let I=v+0,E=v+1,P=v+2;M[b++]=I,M[b++]=E,M[b++]=E,M[b++]=P,M[b++]=P,M[b++]=I}}w.version=x;let y=r.get(h);y&&t.remove(y),r.set(h,w)}function d(h){let _=r.get(h);if(_){let g=h.index;g!==null&&_.version<g.version&&p(h)}else p(h);return r.get(h)}function f(){for(let h in s){let _=s[h].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Gx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*o,f),e.update(d,i,f))}function u(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Vx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wx(n,t,e){let i=new WeakMap,s=new tn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==p){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,h=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],A=0;f===!0&&(A=1),h===!0&&(A=2),_===!0&&(A=3);let w=a.attributes.position.count*A,M=1;w>t.maxTextureSize&&(M=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*M*4*p),v=new mo(y,w,M,p);v.type=qn,v.needsUpdate=!0;let b=A*4;for(let E=0;E<p;E++){let P=g[E],O=x[E],B=S[E],L=w*M*4*E;for(let q=0;q<P.count;q++){let W=q*b;f===!0&&(s.fromBufferAttribute(P,q),y[L+W+0]=s.x,y[L+W+1]=s.y,y[L+W+2]=s.z,y[L+W+3]=0),h===!0&&(s.fromBufferAttribute(O,q),y[L+W+4]=s.x,y[L+W+5]=s.y,y[L+W+6]=s.z,y[L+W+7]=0),_===!0&&(s.fromBufferAttribute(B,q),y[L+W+8]=s.x,y[L+W+9]=s.y,y[L+W+10]=s.z,y[L+W+11]=B.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new Bt(w,M)},i.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let h=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xx(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var qx={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function Yx(n,t,e,i,s,r){let o=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new an;u.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let p=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(u,p),f=new Cr(-1,1,1,-1,0,1),h=null,_=null,g=!1,x,S=null,A=[],w=!1;this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),l!==null&&l.setSize(M,y);for(let v=0;v<A.length;v++){let b=A[v];b.setSize&&b.setSize(M,y)}},this.setEffects=function(M){A=M,w=A.length>0&&A[0].isRenderPass===!0;let y=o.width,v=o.height;A.length>0&&a===null&&(a=new gn(y,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(y,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new is(y,v),r===!0&&(c.format=ss,c.type=Ys)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<A.length;I++){let E=A[I];E.setSize&&E.setSize(y,v),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,y){if(g||M.toneMapping===Oi&&A.length===0)return!1;if(S=y,y!==null){let v=y.width,b=y.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return w===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return w},this.end=function(M,y){M.toneMapping=x,g=!0;let v=o,b=a;for(let I=0;I<A.length;I++){let E=A[I];E.enabled!==!1&&(E.render(M,b,v,y),E.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(h!==M.outputColorSpace||_!==M.toneMapping){h=M.outputColorSpace,_=M.toneMapping,p.defines={},Ne.getTransfer(h)===Ye&&(p.defines.SRGB_TRANSFER="");let I=qx[_];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(S),M.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var Zf=new Vn,Jf=new is(1,1),$f=new Mo(1),Kf=new mo,jf=new br,Qf=new yo,Af=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rc(n,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function jx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;If.set(i),n.uniformMatrix2fv(this.addr,!1,If),_n(e,i)}}function Qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Pf.set(i),n.uniformMatrix3fv(this.addr,!1,Pf),_n(e,i)}}function tv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Cf.set(i),n.uniformMatrix4fv(this.addr,!1,Cf),_n(e,i)}}function ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function oc(n){return n.version===0&&(n.compareFunction=Xh,n.needsUpdate=!0),n}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oc(Jf):r=Zf,e.setTexture2D(t||r,s)}function hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jf,s)}function uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oc($f):r=Qf,e.setTextureCube(t||r,s)}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kf,s)}function fv(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return $x;case 35666:return Kx;case 35674:return jx;case 35675:return Qx;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return ov;case 36295:return av;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(n,t){n.uniform1fv(this.addr,t)}function mv(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function gv(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function xv(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function vv(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _v(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yv(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mv(n,t){n.uniform1iv(this.addr,t)}function bv(n,t){n.uniform2iv(this.addr,t)}function Sv(n,t){n.uniform3iv(this.addr,t)}function wv(n,t){n.uniform4iv(this.addr,t)}function Ev(n,t){n.uniform1uiv(this.addr,t)}function Tv(n,t){n.uniform2uiv(this.addr,t)}function Av(n,t){n.uniform3uiv(this.addr,t)}function Rv(n,t){n.uniform4uiv(this.addr,t)}function Cv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=oc(Jf):o=Zf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Pv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function Iv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oc($f):o=Qf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Lv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kf,r[o])}function Dv(n){switch(n){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return vv;case 35675:return _v;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}},hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},au=/(\w+)(\])?(\[|\.)?/g;function Lf(n,t){n.seq.push(t),n.map[t.id]=t}function Nv(n,t,e){let i=n.name,s=i.length;for(au.lastIndex=0;;){let r=au.exec(i),o=au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lf(e,c===void 0?new cu(a,n,t):new hu(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new uu(a),Lf(e,p)),e=p}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Nv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Df(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Uv=37297,Fv=0;function Ov(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Nf=new Se;function Bv(n){Ne._getMatrix(Nf,Ne.workingColorSpace,n);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case uo:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ov(n.getShaderSource(t),a)}else return r}function kv(n,t){let e=Bv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Nh]:"Neutral",[Lh]:"Custom"};function Hv(n,t){let e=zv[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new V;function Gv(){Ne.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Wv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Go(n){return n!==""}function Ff(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Of(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(qv,Yv)}function Yv(n,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(n){return n.replace(Zv,Jv)}function Jv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $v={[Do]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Kv(n){return $v[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jv={[Dr]:"ENVMAP_MODE_REFRACTION"};function Qv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function e_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":t_[n.combine]||"ENVMAP_BLENDING_NONE"}function n_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Kv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Qv(e),p=e_(e),d=Vv(e),f=Wv(r),h=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Go).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Go).join(`
`),g.length>0&&(g+=`
`)):(_=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),g=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),o=du(o),o=Ff(o,e),o=Of(o,e),a=du(a),a=Ff(a,e),a=Of(a,e),o=Bf(o),a=Bf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+_+o,A=x+g+a,w=Df(s,s.VERTEX_SHADER,S),M=Df(s,s.FRAGMENT_SHADER,A);s.attachShader(h,w),s.attachShader(h,M),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function y(E){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(h)||"",O=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(M)||"",L=P.trim(),q=O.trim(),W=B.trim(),G=!0,it=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,h,w,M);else{let K=Uf(s,w,"vertex"),st=Uf(s,M,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+K+`
`+st)}else L!==""?ue("WebGLProgram: Program Info Log:",L):(q===""||W==="")&&(it=!1);it&&(E.diagnostics={runnable:G,programLog:L,vertexShader:{log:q,prefix:_},fragmentShader:{log:W,prefix:g}})}s.deleteShader(w),s.deleteShader(M),v=new Fr(s,h),b=Xv(s,h)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(h,Uv)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=w,this.fragmentShader=M,this}var i_=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function s_(n){return n===Ss||n===ko||n===zo}function r_(n,t,e,i,s,r){let o=new go,a=new fu,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,b,I,E,P,O){let B=E.fog,L=P.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||q,W),it=d[v.type],K=i.precision;v.precision!==null&&(K=i.getMaxPrecision(v.precision),K!==v.precision&&ue("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));let st=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=st!==void 0?st.length:0,Tt=0;L.morphAttributes.position!==void 0&&(Tt=1),L.morphAttributes.normal!==void 0&&(Tt=2),L.morphAttributes.color!==void 0&&(Tt=3);let Zt,rt,yt,Mt;if(it){let Gt=ki[it];Zt=Gt.vertexShader,rt=Gt.fragmentShader}else{Zt=v.vertexShader,rt=v.fragmentShader;let Gt=a.getVertexShaderStage(v),He=a.getFragmentShaderStage(v);a.update(v,Gt,He),yt=Gt.id,Mt=He.id}let Xt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Kt=P.isInstancedMesh===!0,ie=P.isBatchedMesh===!0,Qt=!!v.map,fe=!!v.matcap,ve=!!G,dt=ve&&G.isPMREMTexture===!0,vt=!!v.aoMap,wt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,Ft=!!v.normalMap,me=!!v.displacementMap,se=!!v.emissiveMap,Te=!!v.metalnessMap,Ae=!!v.roughnessMap,Le=v.anisotropy>0,$=v.clearcoat>0,je=v.diffuseRoughness>0,_e=v.dispersion>0,De=v.retroreflectivity>0,At=v.iridescence>0,Qe=v.sheen>0,oe=v.transmission>0,he=Le&&!!v.anisotropyMap,N=$&&!!v.clearcoatMap,R=$&&!!v.clearcoatNormalMap,tt=$&&!!v.clearcoatRoughnessMap,bt=je&&!!v.diffuseRoughnessMap,mt=At&&!!v.iridescenceMap,Pt=At&&!!v.iridescenceThicknessMap,kt=Qe&&!!v.sheenColorMap,ht=Qe&&!!v.sheenRoughnessMap,ut=!!v.specularMap,Nt=!!v.specularColorMap,z=!!v.specularIntensityMap,ft=oe&&!!v.transmissionMap,lt=oe&&!!v.thicknessMap,Lt=!!v.gradientMap,Rt=!!v.alphaMap,It=v.alphaTest>0,te=!!v.alphaHash,Ee=!!v.extensions,St=Oi;v.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(St=n.toneMapping);let Vt=dt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ye={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Zt,fragmentShader:rt,defines:v.defines,customVertexShaderID:yt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:ie,batchingColor:ie&&P._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&P.instanceColor!==null,instancingMorph:Kt&&P.morphTexture!==null,outputColorSpace:Xt===null?n.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:fe,envMap:ve,envMapMode:ve&&G.mapping,envMapPMREM:dt,envMapMaxLod:dt?Vt.length-1:null,envMapSize:dt?Vt[0].width:null,aoMap:vt,lightMap:wt,bumpMap:Wt,normalMap:Ft,displacementMap:me,emissiveMap:se,normalMapObjectSpace:Ft&&v.normalMapType===tf,normalMapTangentSpace:Ft&&v.normalMapType===Gh,packedNormalMap:Ft&&v.normalMapType===Gh&&s_(v.normalMap.format),metalnessMap:Te,roughnessMap:Ae,anisotropy:Le,anisotropyMap:he,clearcoat:$,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:tt,diffuseRoughness:je,diffuseRoughnessMap:bt,dispersion:_e,retroreflection:De,iridescence:At,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:Qe,sheenColorMap:kt,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Nt,specularIntensityMap:z,transmission:oe,transmissionMap:ft,thicknessMap:lt,gradientMap:Lt,opaque:v.transparent===!1&&v.blending===Lr&&v.alphaToCoverage===!1,alphaMap:Rt,alphaTest:It,alphaHash:te,combine:v.combine,mapUv:Qt&&f(v.map.channel),aoMapUv:vt&&f(v.aoMap.channel),lightMapUv:wt&&f(v.lightMap.channel),bumpMapUv:Wt&&f(v.bumpMap.channel),normalMapUv:Ft&&f(v.normalMap.channel),displacementMapUv:me&&f(v.displacementMap.channel),emissiveMapUv:se&&f(v.emissiveMap.channel),metalnessMapUv:Te&&f(v.metalnessMap.channel),roughnessMapUv:Ae&&f(v.roughnessMap.channel),anisotropyMapUv:he&&f(v.anisotropyMap.channel),clearcoatMapUv:N&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ht&&f(v.sheenRoughnessMap.channel),specularMapUv:ut&&f(v.specularMap.channel),specularColorMapUv:Nt&&f(v.specularColorMap.channel),specularIntensityMapUv:z&&f(v.specularIntensityMap.channel),transmissionMapUv:ft&&f(v.transmissionMap.channel),thicknessMapUv:lt&&f(v.thicknessMap.channel),alphaMapUv:Rt&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ft||Le),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Qt||Rt),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ft===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:St,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Ne.getTransfer(v.map.colorSpace)===Ye,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(v.emissiveMap.colorSpace)===Ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ee&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&v.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(g(b,v),x(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let b=d[v.type],I;if(b){let E=ki[b];I=yf.clone(E.uniforms)}else I=v.uniforms;return I}function A(v,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new n_(n,b,v,s),c.push(I),u.set(b,I)),I}function w(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function y(){a.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:y}}function o_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function a_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,h,_,g,x){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:h,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:x},n[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=h,S.materialVariant=o(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=g,S.group=x),t++,S}function l(d,f,h,_,g,x,S){S.reversedDepth===!0&&(g=-g);let A=a(d,f,h,_,g,x);h.transmission>0?i.push(A):h.transparent===!0?s.push(A):e.push(A)}function c(d,f,h,_,g,x){let S=a(d,f,h,_,g,x);h.transmission>0?i.unshift(S):h.transparent===!0?s.unshift(S):e.unshift(S)}function u(d,f){e.length>1&&e.sort(d||a_),i.length>1&&i.sort(f||zf),s.length>1&&s.sort(f||zf)}function p(){for(let d=t,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function l_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hf,n.set(i,[o])):s>=r.length?(o=new Hf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function c_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Be};break;case"SpotLight":e={position:new V,direction:new V,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":e={color:new Be,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function h_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var u_=0;function d_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f_(n){let t=new c_,e=h_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new we,o=new we;function a(c){let u=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,h=0,_=0,g=0,x=0,S=0,A=0,w=0,M=0,y=0,v=0,b=0,I=0,E=0;c.sort(d_);for(let O=0,B=c.length;O<B;O++){let L=c[O],q=L.color,W=L.intensity,G=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=q.r*W,p+=q.g*W,d+=q.b*W;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],W);E++}else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,at=e.get(L);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[h]=at,i.sunShadowMap[h]=it;let Tt=st.getViewportCount();for(let Zt=0;Zt<Tt;Zt++)i.sunShadowMatrix[_+Zt]=st.getMatrix(Zt),i.sunShadowCascade[_+Zt]=st._cascadeData[Zt];_+=Tt,h++}i.sun[f]=K,f++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,at=e.get(L);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,i.directionalShadow[g]=at,i.directionalShadowMap[g]=it,i.directionalShadowMatrix[g]=L.shadow.matrix,M++}i.directional[g]=K,g++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(q).multiplyScalar(W),K.distance=G,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[S]=K;let st=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,st.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[S]=st.matrix,L.castShadow){let at=e.get(L);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,i.spotShadow[S]=at,i.spotShadowMap[S]=it,v++}S++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(q).multiplyScalar(W),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=K,A++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let st=L.shadow,at=e.get(L);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,at.shadowCameraNear=st.camera.near,at.shadowCameraFar=st.camera.far,i.pointShadow[x]=at,i.pointShadowMap[x]=it,i.pointShadowMatrix[x]=L.shadow.matrix,y++}i.point[x]=K,x++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(W),K.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[w]=K,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==S||P.rectAreaLength!==A||P.hemiLength!==w||P.numSunShadows!==h||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==b||P.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=A,i.point.length=x,i.hemi.length=w,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=E,P.sunLength=f,P.directionalLength=g,P.pointLength=x,P.spotLength=S,P.rectAreaLength=A,P.hemiLength=w,P.numSunShadows=h,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=b,P.numLightProbes=E,i.version=u_++)}function l(c,u){let p=0,d=0,f=0,h=0,_=0,g=0,x=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let w=c[S];if(w.isSunLight){let M=i.sun[p];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(x),p++}else if(w.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(w.isSpotLight){let M=i.spot[h];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),h++}else if(w.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(x),f++}else if(w.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Gf(n){let t=new f_(n),e=[],i=[],s=[];function r(p){u.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function p_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gf(n),t.set(s,[a])):r>=o.length?(a=new Gf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],v_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Vf=new we,Ho=new V,lu=new V;function __(n,t,e){let i=new Bs,s=new Bt,r=new Bt,o=new tn,a=new el,l=new nl,c={},u=e.maxTextureSize,p={[bs]:On,[On]:bs,[wn]:wn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let h=new an;h.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pe(h,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let x=this.type;this.render=function(y,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Id&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let I=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=x!==this.type;B&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(q=>q.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,q=y.length;L<q;L++){let W=y[L],G=W.shadow;if(G===void 0){ue("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ir){if(W.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(s.x,s.y,{format:Ss,type:Bn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new is(s.x,s.y,qn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=es,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en}else W.isPointLight?(G.map=new Vo(s.x),G.map.depthTexture=new Mo(s.x,Ti)):(G.map=new gn(s.x,s.y),G.map.depthTexture=new is(s.x,s.y,Ti)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=es,this.type===Do?(G.map.depthTexture.compareFunction=K?Wh:Vh,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let st=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,b);let at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Tt=0;Tt<st;Tt++){let Zt=G.getCamera(Tt);if(W.isPointLight){let rt=G.camera,yt=G.matrix,Mt=W.distance||rt.far;Mt!==rt.far&&(rt.far=Mt,rt.updateProjectionMatrix()),Ho.setFromMatrixPosition(W.matrixWorld),rt.position.copy(Ho),lu.copy(rt.position),lu.add(x_[Tt]),rt.up.copy(v_[Tt]),rt.lookAt(lu),rt.updateMatrixWorld(),yt.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Vf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Vf,rt.coordinateSystem,rt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(G.map),n.clear());let rt=G.getViewport(Tt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),O.viewport(o)}i=G.getFrustum(Tt),w(v,b,Zt,W,at,this.type)}G.isPointLightShadow!==!0&&this.type===Ir&&S(G,b),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(I,E,P)};function S(y,v){let b=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new gn(s.x,s.y,{format:Ss,type:Bn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(v,null,b,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(v,null,b,f,_,null)}function A(y,v,b,I){let E=null,P=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)E=P;else if(E=b.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=E.uuid,B=v.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let q=L[B];q===void 0&&(q=E.clone(),L[B]=q,v.addEventListener("dispose",M)),E=q}if(E.visible=v.visible,E.wireframe=v.wireframe,I===Ir?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:p[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=n.properties.get(E);O.light=b}return E}function w(y,v,b,I,E,P){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===Ir)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let L=t.update(y),q=y.material;if(Array.isArray(q)){let W=L.groups;for(let G=0,it=W.length;G<it;G++){let K=W[G],st=q[K.materialIndex];if(st&&st.visible){let at=A(y,st,I,P);y.onBeforeShadow(n,y,v,b,L,at,K),n.renderBufferDirect(b,null,L,at,y,K),y.onAfterShadow(n,y,v,b,L,at,K)}}}else if(q.visible){let W=A(y,q,I,P);y.onBeforeShadow(n,y,v,b,L,W,null),n.renderBufferDirect(b,null,L,W,y,null),y.onAfterShadow(n,y,v,b,L,W,null)}}let B=y.children;for(let L=0,q=B.length;L<q;L++)w(B[L],v,b,I,E,P)}function M(y){y.target.removeEventListener("dispose",M);for(let b in c){let I=c[b],E=y.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function y_(n,t){function e(){let z=!1,ft=new tn,lt=null,Lt=new tn(0,0,0,0);return{setMask:function(Rt){lt!==Rt&&!z&&(n.colorMask(Rt,Rt,Rt,Rt),lt=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,It,te,Ee,St){St===!0&&(Rt*=Ee,It*=Ee,te*=Ee),ft.set(Rt,It,te,Ee),Lt.equals(ft)===!1&&(n.clearColor(Rt,It,te,Ee),Lt.copy(ft))},reset:function(){z=!1,lt=null,Lt.set(-1,0,0,0)}}}function i(){let z=!1,ft=!1,lt=null,Lt=null,Rt=null;return{setReversed:function(It){if(ft!==It){let te=t.get("EXT_clip_control");It?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ft=It;let Ee=Rt;Rt=null,this.setClear(Ee)}},getReversed:function(){return ft},setTest:function(It){It?pt(n.DEPTH_TEST):Kt(n.DEPTH_TEST)},setMask:function(It){lt!==It&&!z&&(n.depthMask(It),lt=It)},setFunc:function(It){if(ft&&(It=df[It]),Lt!==It){switch(It){case Ua:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=It}},setLocked:function(It){z=It},setClear:function(It){Rt!==It&&(Rt=It,ft&&(It=1-It),n.clearDepth(It))},reset:function(){z=!1,lt=null,Lt=null,Rt=null,ft=!1}}}function s(){let z=!1,ft=null,lt=null,Lt=null,Rt=null,It=null,te=null,Ee=null,St=null;return{setTest:function(Vt){z||(Vt?pt(n.STENCIL_TEST):Kt(n.STENCIL_TEST))},setMask:function(Vt){ft!==Vt&&!z&&(n.stencilMask(Vt),ft=Vt)},setFunc:function(Vt,ye,Gt){(lt!==Vt||Lt!==ye||Rt!==Gt)&&(n.stencilFunc(Vt,ye,Gt),lt=Vt,Lt=ye,Rt=Gt)},setOp:function(Vt,ye,Gt){(It!==Vt||te!==ye||Ee!==Gt)&&(n.stencilOp(Vt,ye,Gt),It=Vt,te=ye,Ee=Gt)},setLocked:function(Vt){z=Vt},setClear:function(Vt){St!==Vt&&(n.clearStencil(Vt),St=Vt)},reset:function(){z=!1,ft=null,lt=null,Lt=null,Rt=null,It=null,te=null,Ee=null,St=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},p={},d={},f=new WeakMap,h=[],_=null,g=!1,x=null,S=null,A=null,w=null,M=null,y=null,v=null,b=new Be(0,0,0),I=0,E=!1,P=null,O=null,B=null,L=null,q=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=it>=2);let st=null,at={},Tt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),rt=new tn().fromArray(Tt),yt=new tn().fromArray(Zt);function Mt(z,ft,lt,Lt){let Rt=new Uint8Array(4),It=n.createTexture();n.bindTexture(z,It),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<lt;te++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(ft+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return It}let Xt={};Xt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Xt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(xr),Wt(!1),Ft(Mh),pt(n.CULL_FACE),vt(Ws);function pt(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Kt(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ie(z,ft){return d[z]!==ft?(n.bindFramebuffer(z,ft),d[z]=ft,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Qt(z,ft){let lt=h,Lt=!1;if(z){lt=f.get(ft),lt===void 0&&(lt=[],f.set(ft,lt));let Rt=z.textures;if(lt.length!==Rt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let It=0,te=Rt.length;It<te;It++)lt[It]=n.COLOR_ATTACHMENT0+It;lt.length=Rt.length,Lt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(lt)}function fe(z){return _!==z?(n.useProgram(z),_=z,!0):!1}let ve={[Xs]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};ve[Ud]=n.MIN,ve[Fd]=n.MAX;let dt={[Od]:n.ZERO,[Bd]:n.ONE,[kd]:n.SRC_COLOR,[Eh]:n.SRC_ALPHA,[Xd]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[qd]:n.CONSTANT_COLOR,[Yd]:n.ONE_MINUS_CONSTANT_COLOR,[Zd]:n.CONSTANT_ALPHA,[Jd]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(z,ft,lt,Lt,Rt,It,te,Ee,St,Vt){if(z===Ws){g===!0&&(Kt(n.BLEND),g=!1);return}if(g===!1&&(pt(n.BLEND),g=!0),z!==Ld){if(z!==x||Vt!==E){if((S!==Xs||M!==Xs)&&(n.blendEquation(n.FUNC_ADD),S=Xs,M=Xs),Vt)switch(z){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ge("WebGLState: Invalid blending: ",z);break}else switch(z){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sh:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",z);break}A=null,w=null,y=null,v=null,b.set(0,0,0),I=0,x=z,E=Vt}return}Rt=Rt||ft,It=It||lt,te=te||Lt,(ft!==S||Rt!==M)&&(n.blendEquationSeparate(ve[ft],ve[Rt]),S=ft,M=Rt),(lt!==A||Lt!==w||It!==y||te!==v)&&(n.blendFuncSeparate(dt[lt],dt[Lt],dt[It],dt[te]),A=lt,w=Lt,y=It,v=te),(Ee.equals(b)===!1||St!==I)&&(n.blendColor(Ee.r,Ee.g,Ee.b,St),b.copy(Ee),I=St),x=z,E=!1}function wt(z,ft){z.side===wn?Kt(n.CULL_FACE):pt(n.CULL_FACE);let lt=z.side===On;ft&&(lt=!lt),Wt(lt),z.blending===Lr&&z.transparent===!1?vt(Ws):vt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Lt=z.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(z){P!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),P=z)}function Ft(z){z!==Cd?(pt(n.CULL_FACE),z!==O&&(z===Mh?n.cullFace(n.BACK):z===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Kt(n.CULL_FACE),O=z}function me(z){z!==B&&(G&&n.lineWidth(z),B=z)}function se(z,ft,lt){z?(pt(n.POLYGON_OFFSET_FILL),(L!==ft||q!==lt)&&(L=ft,q=lt,o.getReversed()&&(ft=-ft,lt=-lt),n.polygonOffset(ft,lt))):Kt(n.POLYGON_OFFSET_FILL)}function Te(z){z?pt(n.SCISSOR_TEST):Kt(n.SCISSOR_TEST)}function Ae(z){z===void 0&&(z=n.TEXTURE0+W-1),st!==z&&(n.activeTexture(z),st=z)}function Le(z,ft,lt){lt===void 0&&(st===null?lt=n.TEXTURE0+W-1:lt=st);let Lt=at[lt];Lt===void 0&&(Lt={type:void 0,texture:void 0},at[lt]=Lt),(Lt.type!==z||Lt.texture!==ft)&&(st!==lt&&(n.activeTexture(lt),st=lt),n.bindTexture(z,ft||Xt[z]),Lt.type=z,Lt.texture=ft)}function $(){let z=at[st];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function De(){try{n.texSubImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function At(){try{n.texSubImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function he(){try{n.texStorage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function N(){try{n.texStorage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function R(){try{n.texImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function tt(){try{n.texImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function bt(z){return p[z]!==void 0?p[z]:n.getParameter(z)}function mt(z,ft){p[z]!==ft&&(n.pixelStorei(z,ft),p[z]=ft)}function Pt(z){rt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),rt.copy(z))}function kt(z){yt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),yt.copy(z))}function ht(z,ft){let lt=c.get(ft);lt===void 0&&(lt=new WeakMap,c.set(ft,lt));let Lt=lt.get(z);Lt===void 0&&(Lt=n.getUniformBlockIndex(ft,z.name),n.uniformBlockBinding(ft,Lt,Lt),lt.set(z,Lt))}function ut(z,ft,lt){let Rt=c.get(ft).get(z);l[Rt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,lt),l[Rt]=lt)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},st=null,at={},d={},l={},f=new WeakMap,h=[],_=null,g=!1,x=null,S=null,A=null,w=null,M=null,y=null,v=null,b=new Be(0,0,0),I=0,E=!1,P=null,O=null,B=null,L=null,q=null,rt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Kt,bindFramebuffer:ie,drawBuffers:Qt,useProgram:fe,setBlending:vt,setMaterial:wt,setFlipSided:Wt,setCullFace:Ft,setLineWidth:me,setPolygonOffset:se,setScissorTest:Te,activeTexture:Ae,bindTexture:Le,unbindTexture:$,compressedTexImage2D:je,compressedTexImage3D:_e,texImage2D:R,texImage3D:tt,pixelStorei:mt,getParameter:bt,updateUBOMapping:ht,uniformBlockBinding:ut,texStorage2D:he,texStorage3D:N,texSubImage2D:De,texSubImage3D:At,compressedTexSubImage2D:Qe,compressedTexSubImage3D:oe,scissor:Pt,viewport:kt,reset:Nt}}function M_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap,p=new Set,d,f=new WeakMap,h=new Set,_=new FinalizationRegistry(N=>h.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return g?new OffscreenCanvas(N,R):po("canvas")}function S(N,R,tt){let bt=1,mt=he(N);if((mt.width>tt||mt.height>tt)&&(bt=tt/Math.max(mt.width,mt.height)),bt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Pt=Math.floor(bt*mt.width),kt=Math.floor(bt*mt.height);d===void 0&&(d=x(Pt,kt));let ht=R?x(Pt,kt):d;return ht.width=Pt,ht.height=kt,ht.getContext("2d").drawImage(N,0,0,Pt,kt),ue("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Pt+"x"+kt+")."),ht}else return"data"in N&&ue("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),N;return N}function A(N){return N.generateMipmaps}function w(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,R,tt,bt,mt,Pt=!1){if(N!==null){if(n[N]!==void 0)return n[N];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let kt;bt&&(kt=t.get("EXT_texture_norm16"),kt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=R;if(R===n.RED&&(tt===n.FLOAT&&(ht=n.R32F),tt===n.HALF_FLOAT&&(ht=n.R16F),tt===n.UNSIGNED_BYTE&&(ht=n.R8),tt===n.UNSIGNED_SHORT&&kt&&(ht=kt.R16_EXT),tt===n.SHORT&&kt&&(ht=kt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.R8UI),tt===n.UNSIGNED_SHORT&&(ht=n.R16UI),tt===n.UNSIGNED_INT&&(ht=n.R32UI),tt===n.BYTE&&(ht=n.R8I),tt===n.SHORT&&(ht=n.R16I),tt===n.INT&&(ht=n.R32I)),R===n.RG&&(tt===n.FLOAT&&(ht=n.RG32F),tt===n.HALF_FLOAT&&(ht=n.RG16F),tt===n.UNSIGNED_BYTE&&(ht=n.RG8),tt===n.UNSIGNED_SHORT&&kt&&(ht=kt.RG16_EXT),tt===n.SHORT&&kt&&(ht=kt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RG8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RG16UI),tt===n.UNSIGNED_INT&&(ht=n.RG32UI),tt===n.BYTE&&(ht=n.RG8I),tt===n.SHORT&&(ht=n.RG16I),tt===n.INT&&(ht=n.RG32I)),R===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),tt===n.UNSIGNED_INT&&(ht=n.RGB32UI),tt===n.BYTE&&(ht=n.RGB8I),tt===n.SHORT&&(ht=n.RGB16I),tt===n.INT&&(ht=n.RGB32I)),R===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),tt===n.UNSIGNED_INT&&(ht=n.RGBA32UI),tt===n.BYTE&&(ht=n.RGBA8I),tt===n.SHORT&&(ht=n.RGBA16I),tt===n.INT&&(ht=n.RGBA32I)),R===n.RGB&&(tt===n.UNSIGNED_SHORT&&kt&&(ht=kt.RGB16_EXT),tt===n.SHORT&&kt&&(ht=kt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),R===n.RGBA){let ut=Pt?uo:Ne.getTransfer(mt);tt===n.FLOAT&&(ht=n.RGBA32F),tt===n.HALF_FLOAT&&(ht=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(ht=ut===Ye?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&kt&&(ht=kt.RGBA16_EXT),tt===n.SHORT&&kt&&(ht=kt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(N,R){let tt;return N?R===null||R===Ti||R===Ys?tt=n.DEPTH24_STENCIL8:R===qn?tt=n.DEPTH32F_STENCIL8:R===Nr&&(tt=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ti||R===Ys?tt=n.DEPTH_COMPONENT24:R===qn?tt=n.DEPTH_COMPONENT32F:R===Nr&&(tt=n.DEPTH_COMPONENT16),tt}function b(N,R){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==en&&N.minFilter!==mn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function I(N){let R=new WeakRef(N);i.get(N).__ref=R,h.add(R),_.register(N,R,R)}function E(N){let R=i.get(N).__ref;R!==void 0&&(h.delete(R),_.unregister(R))}function P(N){B(N.target)}function O(N){L(N.target)}function B(N){N.removeEventListener("dispose",P),E(N),W(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&p.delete(N)}function L(N){N.removeEventListener("dispose",O),E(N),it(N)}function q(){for(let N of h){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):B(R))}h.clear(),p.clear()}function W(N){let R=i.get(N);if(R.__webglInit===void 0)return;let tt=N.source,bt=f.get(tt);if(bt){let mt=bt[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&G(N),Object.keys(bt).length===0&&f.delete(tt)}i.remove(N)}function G(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let tt=N.source,bt=f.get(tt);delete bt[R.__cacheKey],o.memory.textures--}function it(N){let R=i.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let tt=N.depthTexture;if(tt&&tt.renderTarget===N&&B(tt),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(R.__webglFramebuffer[mt]))for(let Pt=0;Pt<R.__webglFramebuffer[mt].length;Pt++)n.deleteFramebuffer(R.__webglFramebuffer[mt][Pt]);else n.deleteFramebuffer(R.__webglFramebuffer[mt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[mt])}else{if(Array.isArray(R.__webglFramebuffer))for(let mt=0;mt<R.__webglFramebuffer.length;mt++)n.deleteFramebuffer(R.__webglFramebuffer[mt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let mt=0;mt<R.__webglColorRenderbuffer.length;mt++)R.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[mt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let bt=N.textures;for(let mt=0,Pt=bt.length;mt<Pt;mt++){let kt=i.get(bt[mt]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),o.memory.textures--),i.remove(bt[mt])}i.remove(N)}let K=0;function st(){K=0}function at(){return K}function Tt(N){K=N}function Zt(){let N=K;return N>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,N}function rt(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function yt(N,R){let tt=i.get(N);if(N.isVideoTexture&&Qe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&tt.__version!==N.version){let bt=N.image;if(bt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(tt,N,R);return}}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+R)}function Mt(N,R){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){wt(tt,N,R);return}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+R)}function Xt(N,R){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){wt(tt,N,R);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+R)}function pt(N,R){let tt=i.get(N);if(N.version>0&&tt.__version!==N.version){Wt(tt,N,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+R)}let Kt={[vr]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},ie={[en]:n.NEAREST,[jd]:n.NEAREST_MIPMAP_NEAREST,[No]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Qt={[nf]:n.NEVER,[Xh]:n.ALWAYS,[sf]:n.LESS,[Vh]:n.LEQUAL,[rf]:n.EQUAL,[Wh]:n.GEQUAL,[of]:n.GREATER,[af]:n.NOTEQUAL};function fe(N,R){if(R.type===qn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===mn||R.magFilter===xl||R.magFilter===No||R.magFilter===Ei||R.minFilter===mn||R.minFilter===xl||R.minFilter===No||R.minFilter===Ei)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Kt[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Kt[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Kt[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ie[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ie[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Qt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==No&&R.minFilter!==Ei||R.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ve(N,R){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",P),I(R));let bt=R.source,mt=f.get(bt);mt===void 0&&(mt={},f.set(bt,mt));let Pt=rt(R);if(Pt!==N.__cacheKey){mt[Pt]===void 0&&(mt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),mt[Pt].usedTimes++;let kt=mt[N.__cacheKey];kt!==void 0&&(mt[N.__cacheKey].usedTimes--,kt.usedTimes===0&&G(R)),N.__cacheKey=Pt,N.__webglTexture=mt[Pt].texture}return tt}function dt(N,R,tt){return Math.floor(Math.floor(N/tt)/R)}function vt(N,R,tt,bt){let Pt=N.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,tt,bt,R.data);else{Pt.sort((z,ft)=>z.start-ft.start);let kt=0;for(let z=1;z<Pt.length;z++){let ft=Pt[kt],lt=Pt[z],Lt=ft.start+ft.count,Rt=dt(lt.start,R.width,4),It=dt(ft.start,R.width,4);lt.start<=Lt+1&&Rt===It&&dt(lt.start+lt.count-1,R.width,4)===Rt?ft.count=Math.max(ft.count,lt.start+lt.count-ft.start):(++kt,Pt[kt]=lt)}Pt.length=kt+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let z=0,ft=Pt.length;z<ft;z++){let lt=Pt[z],Lt=Math.floor(lt.start/4),Rt=Math.ceil(lt.count/4),It=Lt%R.width,te=Math.floor(Lt/R.width),Ee=Rt,St=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,te),e.texSubImage2D(n.TEXTURE_2D,0,It,te,Ee,St,tt,bt,R.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function wt(N,R,tt){let bt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(bt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(bt=n.TEXTURE_3D);let mt=ve(N,R),Pt=R.source;e.bindTexture(bt,N.__webglTexture,n.TEXTURE0+tt);let kt=i.get(Pt);if(Pt.version!==kt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let St=Ne.getPrimaries(Ne.workingColorSpace),Vt=R.colorSpace===rs?null:Ne.getPrimaries(R.colorSpace),ye=R.colorSpace===rs||St===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ut=S(R.image,!1,s.maxTextureSize);ut=oe(R,ut);let Nt=r.convert(R.format,R.colorSpace),z=r.convert(R.type),ft=y(R.internalFormat,Nt,z,R.normalized,R.colorSpace,R.isVideoTexture);fe(bt,R);let lt,Lt=R.mipmaps,Rt=R.isVideoTexture!==!0,It=kt.__version===void 0||mt===!0,te=Pt.dataReady,Ee=b(R,ut);if(R.isDepthTexture)ft=v(R.format===ss,R.type),It&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,ft,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Nt,z,null));else if(R.isDataTexture)if(Lt.length>0){Rt&&It&&e.texStorage2D(n.TEXTURE_2D,Ee,ft,Lt[0].width,Lt[0].height);for(let St=0,Vt=Lt.length;St<Vt;St++)lt=Lt[St],Rt?te&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,lt.width,lt.height,Nt,z,lt.data):e.texImage2D(n.TEXTURE_2D,St,ft,lt.width,lt.height,0,Nt,z,lt.data);R.generateMipmaps=!1}else Rt?(It&&e.texStorage2D(n.TEXTURE_2D,Ee,ft,ut.width,ut.height),te&&vt(R,ut,Nt,z)):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Nt,z,ut.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Rt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,ft,Lt[0].width,Lt[0].height,ut.depth);for(let St=0,Vt=Lt.length;St<Vt;St++)if(lt=Lt[St],R.format!==oi)if(Nt!==null)if(Rt){if(te)if(R.layerUpdates.size>0){let ye=eu(lt.width,lt.height,R.format,R.type);for(let Gt of R.layerUpdates){let He=lt.data.subarray(Gt*ye/lt.data.BYTES_PER_ELEMENT,(Gt+1)*ye/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,Gt,lt.width,lt.height,1,Nt,He)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,lt.width,lt.height,ut.depth,Nt,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,ft,lt.width,lt.height,ut.depth,0,lt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?te&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,lt.width,lt.height,ut.depth,Nt,z,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,ft,lt.width,lt.height,ut.depth,0,Nt,z,lt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Rt&&It&&e.texStorage2D(n.TEXTURE_2D,Ee,ft,Lt[0].width,Lt[0].height);for(let St=0,Vt=Lt.length;St<Vt;St++)lt=Lt[St],R.format!==oi?Nt!==null?Rt?te&&e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,lt.width,lt.height,Nt,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,St,ft,lt.width,lt.height,0,lt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?te&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,lt.width,lt.height,Nt,z,lt.data):e.texImage2D(n.TEXTURE_2D,St,ft,lt.width,lt.height,0,Nt,z,lt.data)}else if(R.isDataArrayTexture)if(Rt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,ft,ut.width,ut.height,ut.depth),te)if(R.layerUpdates.size>0){let St=eu(ut.width,ut.height,R.format,R.type);for(let Vt of R.layerUpdates){let ye=ut.data.subarray(Vt*St/ut.data.BYTES_PER_ELEMENT,(Vt+1)*St/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Vt,ut.width,ut.height,1,Nt,z,ye)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Nt,z,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,ut.width,ut.height,ut.depth,0,Nt,z,ut.data);else if(R.isData3DTexture)Rt?(It&&e.texStorage3D(n.TEXTURE_3D,Ee,ft,ut.width,ut.height,ut.depth),te&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Nt,z,ut.data)):e.texImage3D(n.TEXTURE_3D,0,ft,ut.width,ut.height,ut.depth,0,Nt,z,ut.data);else if(R.isFramebufferTexture){if(It)if(Rt)e.texStorage2D(n.TEXTURE_2D,Ee,ft,ut.width,ut.height);else{let St=ut.width,Vt=ut.height;for(let ye=0;ye<Ee;ye++)e.texImage2D(n.TEXTURE_2D,ye,ft,St,Vt,0,Nt,z,null),St>>=1,Vt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let St=n.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),ut.parentNode!==St){St.appendChild(ut),p.add(R),St.onpaint=Vt=>{let ye=Vt.changedElements;for(let Gt of p)ye.includes(Gt.image)&&(Gt.needsUpdate=!0)},St.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let ye=n.RGBA,Gt=n.RGBA,He=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,Gt,He,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Rt&&It){let St=he(Lt[0]);e.texStorage2D(n.TEXTURE_2D,Ee,ft,St.width,St.height)}for(let St=0,Vt=Lt.length;St<Vt;St++)lt=Lt[St],Rt?te&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,Nt,z,lt):e.texImage2D(n.TEXTURE_2D,St,ft,Nt,z,lt);R.generateMipmaps=!1}else if(Rt){if(It){let St=he(ut);e.texStorage2D(n.TEXTURE_2D,Ee,ft,St.width,St.height)}te&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,z,ut)}else e.texImage2D(n.TEXTURE_2D,0,ft,Nt,z,ut);A(R)&&R.mipmapsAutoUpdate===!0&&w(bt),kt.__version=Pt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Wt(N,R,tt){if(R.image.length!==6)return;let bt=ve(N,R),mt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+tt);let Pt=i.get(mt);if(mt.version!==Pt.__version||bt===!0){e.activeTexture(n.TEXTURE0+tt);let kt=Ne.getPrimaries(Ne.workingColorSpace),ht=R.colorSpace===rs?null:Ne.getPrimaries(R.colorSpace),ut=R.colorSpace===rs||kt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Nt=R.isCompressedTexture||R.image[0].isCompressedTexture,z=R.image[0]&&R.image[0].isDataTexture,ft=[];for(let Gt=0;Gt<6;Gt++)!Nt&&!z?ft[Gt]=S(R.image[Gt],!0,s.maxCubemapSize):ft[Gt]=z?R.image[Gt].image:R.image[Gt],ft[Gt]=oe(R,ft[Gt]);let lt=ft[0],Lt=r.convert(R.format,R.colorSpace),Rt=r.convert(R.type),It=y(R.internalFormat,Lt,Rt,R.normalized,R.colorSpace),te=R.isVideoTexture!==!0,Ee=Pt.__version===void 0||bt===!0,St=mt.dataReady,Vt=b(R,lt);fe(n.TEXTURE_CUBE_MAP,R);let ye;if(R.isDepthTexture){if(It=v(R.format===ss,R.type),Ee)if(te)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,lt.width,lt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,lt.width,lt.height,0,Lt,Rt,null)}else if(Nt){te&&Ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,It,lt.width,lt.height);for(let Gt=0;Gt<6;Gt++){ye=ft[Gt].mipmaps;for(let He=0;He<ye.length;He++){let Ve=ye[He];R.format!==oi?Lt!==null?te?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,0,0,Ve.width,Ve.height,Lt,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,It,Ve.width,Ve.height,0,Ve.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,0,0,Ve.width,Ve.height,Lt,Rt,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,It,Ve.width,Ve.height,0,Lt,Rt,Ve.data)}}}else{if(ye=R.mipmaps,te&&Ee){ye.length>0&&Vt++;let Gt=he(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,It,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(z){te?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,ft[Gt].width,ft[Gt].height,Lt,Rt,ft[Gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,ft[Gt].width,ft[Gt].height,0,Lt,Rt,ft[Gt].data);for(let He=0;He<ye.length;He++){let vi=ye[He].image[Gt].image;te?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,0,0,vi.width,vi.height,Lt,Rt,vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,It,vi.width,vi.height,0,Lt,Rt,vi.data)}}else{te?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Lt,Rt,ft[Gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,Lt,Rt,ft[Gt]);for(let He=0;He<ye.length;He++){let Ve=ye[He];te?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,0,0,Lt,Rt,Ve.image[Gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,It,Lt,Rt,Ve.image[Gt])}}}A(R)&&R.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Pt.__version=mt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Ft(N,R,tt,bt,mt,Pt){let kt=r.convert(tt.format,tt.colorSpace),ht=r.convert(tt.type),ut=y(tt.internalFormat,kt,ht,tt.normalized,tt.colorSpace),Nt=i.get(R),z=i.get(tt);if(z.__renderTarget=R,!Nt.__hasExternalTextures){let ft=Math.max(1,R.width>>Pt),lt=Math.max(1,R.height>>Pt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Pt,ut,ft,lt,R.depth,0,kt,ht,null):e.texImage2D(mt,Pt,ut,ft,lt,0,kt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),At(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,mt,z.__webglTexture,0,De(R)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,bt,mt,z.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(N,R,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let bt=R.depthTexture,mt=bt&&bt.isDepthTexture?bt.type:null,Pt=v(R.stencilBuffer,mt),kt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(R),Pt,R.width,R.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(R),Pt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,N)}else{let bt=R.textures;for(let mt=0;mt<bt.length;mt++){let Pt=bt[mt],kt=r.convert(Pt.format,Pt.colorSpace),ht=r.convert(Pt.type),ut=y(Pt.internalFormat,kt,ht,Pt.normalized,Pt.colorSpace);At(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(R),ut,R.width,R.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(R),ut,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ut,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(N,R,tt){let bt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(R.depthTexture);mt.__renderTarget=R;let Pt=bt?R.depthTexture.image[0]:R.depthTexture.image;(!mt.__webglTexture||Pt.width!==R.width||Pt.height!==R.height)&&(Pt.width=R.width,Pt.height=R.height,R.depthTexture.needsUpdate=!0),bt?pt(R.depthTexture,0):yt(R.depthTexture,0);let kt=mt.__webglTexture,ht=De(R),ut=bt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Nt=R.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===es)At(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,ut,kt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,ut,kt,0);else if(R.depthTexture.format===ss)At(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,ut,kt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,ut,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(N){let R=i.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let bt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),bt){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,bt.removeEventListener("dispose",mt)};bt.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=bt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(tt)for(let bt=0;bt<6;bt++)se(R.__webglFramebuffer[bt],N,bt);else N.texture.mipmaps.length>0?se(R.__webglFramebuffer[0],N,0):se(R.__webglFramebuffer,N,0);else if(tt){R.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[bt]),R.__webglDepthbuffer[bt]===void 0)R.__webglDepthbuffer[bt]=n.createRenderbuffer(),me(R.__webglDepthbuffer[bt],N,!1);else{let mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer[bt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Pt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),me(R.__webglDepthbuffer,N,!1);else{let mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(N,R,tt){let bt=i.get(N);R!==void 0&&Ft(bt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Te(N)}function Le(N){let R=N.texture,tt=i.get(N),bt=i.get(R);N.addEventListener("dispose",O),I(N);let mt=N.textures,Pt=N.isWebGLCubeRenderTarget===!0,kt=mt.length>1;if(kt||(bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture()),bt.__version=R.version,o.memory.textures++),Pt){tt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(R.mipmaps.length>0){tt.__webglFramebuffer[ht]=[];for(let ut=0;ut<R.mipmaps.length;ut++)tt.__webglFramebuffer[ht][ut]=n.createFramebuffer()}else tt.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(R.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ht=0;ht<R.mipmaps.length;ht++)tt.__webglFramebuffer[ht]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(kt)for(let ht=0,ut=mt.length;ht<ut;ht++){let Nt=i.get(mt[ht]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&At(N)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let ut=mt[ht];tt.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let Nt=r.convert(ut.format,ut.colorSpace),z=r.convert(ut.type),ft=y(ut.internalFormat,Nt,z,ut.normalized,ut.colorSpace,N.isXRRenderTarget===!0),lt=De(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,ft,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),me(tt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),fe(n.TEXTURE_CUBE_MAP,R);for(let ht=0;ht<6;ht++)if(R.mipmaps.length>0)for(let ut=0;ut<R.mipmaps.length;ut++)Ft(tt.__webglFramebuffer[ht][ut],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else Ft(tt.__webglFramebuffer[ht],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);A(R)?w(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let ht=0,ut=mt.length;ht<ut;ht++){let Nt=mt[ht],z=i.get(Nt),ft=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ft=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,z.__webglTexture),fe(ft,Nt),Ft(tt.__webglFramebuffer,N,Nt,n.COLOR_ATTACHMENT0+ht,ft,0),A(Nt)&&w(ft)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ht=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,bt.__webglTexture),fe(ht,R),R.mipmaps.length>0)for(let ut=0;ut<R.mipmaps.length;ut++)Ft(tt.__webglFramebuffer[ut],N,R,n.COLOR_ATTACHMENT0,ht,ut);else Ft(tt.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,ht,0);A(R)?w(ht):R.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Te(N)}function $(N){let R=N.textures;for(let tt=0,bt=R.length;tt<bt;tt++){let mt=R[tt];if(A(mt)&&mt.mipmapsAutoUpdate===!0){let Pt=M(N),kt=i.get(mt).__webglTexture;e.bindTexture(Pt,kt),w(Pt),e.unbindTexture()}}}let je=[];function _e(N){if(N.samples>0){if(At(N)===!1){let R=N.textures,tt=N.width,bt=N.height,mt=n.COLOR_BUFFER_BIT,Pt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(N),ht=R.length>1;if(ht)for(let Nt=0;Nt<R.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Nt=0;Nt<R.length;Nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Nt]);let z=i.get(R[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,tt,bt,0,0,tt,bt,mt,n.NEAREST),l===!0&&(je.length=0,je.push(n.COLOR_ATTACHMENT0+Nt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&je.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Nt=0;Nt<R.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Nt]);let z=i.get(R[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,z,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function De(N){return Math.min(s.maxSamples,N.samples)}function At(N){let R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Qe(N){let R=o.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function oe(N,R){let tt=N.colorSpace,bt=N.format,mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==Fs&&tt!==rs&&(Ne.getTransfer(tt)===Ye?(bt!==oi||mt!==In)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",tt)),R}function he(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=st,this.getTextureUnits=at,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=Mt,this.setTexture3D=Xt,this.setTextureCube=pt,this.rebindTextures=Ae,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=At,this.dispose=q}function b_(n,t){function e(i,s=rs){let r,o=Ne.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===zh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===oi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===Ur)return n.RED;if(i===Ml)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===Uo||i===Fo||i===Oo||i===Bo)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===El||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===ko||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rl||i===Cl)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Il)return r.COMPRESSED_R11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ko)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Jl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===jl||i===zo||i===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new nn({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Ui{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,d=null,f=null,h=null,_=typeof XRWebGLBinding<"u",g=new mu,x={},S=e.getContextAttributes(),A=null,w=null,M=[],y=[],v=new Bt,b=null,I=null,E=new Un;E.viewport=new tn;let P=new Un;P.viewport=new tn;let O=[E,P],B=new fl,L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let yt=M[rt];return yt===void 0&&(yt=new Sr,M[rt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(rt){let yt=M[rt];return yt===void 0&&(yt=new Sr,M[rt]=yt),yt.getGripSpace()},this.getHand=function(rt){let yt=M[rt];return yt===void 0&&(yt=new Sr,M[rt]=yt),yt.getHandSpace()};function W(rt){let yt=y.indexOf(rt.inputSource);if(yt===-1)return;let Mt=M[yt];Mt!==void 0&&(Mt.update(rt.inputSource,rt.frame,c||o),Mt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let rt=0;rt<M.length;rt++){let yt=y[rt];yt!==null&&(y[rt]=null,M[rt].disconnect(yt))}L=null,q=null,g.reset();for(let rt in x)delete x[rt];if(t.setRenderTarget(A),f=null,d=null,p=null,s=null,w=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),I!==null){let rt=I.camera;rt.fov=I.fov,rt.zoom=I.zoom,rt.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Xt=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=S.stencil?ss:es,Xt=S.stencil?Ys:Ti);let Kt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new gn(d.textureWidth,d.textureHeight,{format:oi,type:In,depthTexture:new is(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new gn(f.framebufferWidth,f.framebufferHeight,{format:oi,type:In,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(rt){for(let yt=0;yt<rt.removed.length;yt++){let Mt=rt.removed[yt],Xt=y.indexOf(Mt);Xt>=0&&(y[Xt]=null,M[Xt].disconnect(Mt))}for(let yt=0;yt<rt.added.length;yt++){let Mt=rt.added[yt],Xt=y.indexOf(Mt);if(Xt===-1){for(let Kt=0;Kt<M.length;Kt++)if(Kt>=y.length){y.push(Mt),Xt=Kt;break}else if(y[Kt]===null){y[Kt]=Mt,Xt=Kt;break}if(Xt===-1)break}let pt=M[Xt];pt&&pt.connect(Mt)}}function K(rt,yt){yt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(yt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let yt=rt.near,Mt=rt.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),B.near=P.near=E.near=yt,B.far=P.far=E.far=Mt,(L!==B.near||q!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,q=B.far),B.layers.mask=rt.layers.mask|6,E.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let Xt=rt.parent,pt=B.cameras;K(B,Xt);for(let Kt=0;Kt<pt.length;Kt++)K(pt[Kt],Xt);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&rt.isPerspectiveCamera&&(I={camera:rt,fov:rt.fov,zoom:rt.zoom}),st(rt,B,Xt)};function st(rt,yt,Mt){Mt===null?rt.matrix.copy(yt.matrixWorld):(rt.matrix.copy(Mt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(yt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(yt.projectionMatrix),rt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=yr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(rt){l=rt,d!==null&&(d.fixedFoveation=rt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(rt){return x[rt]};let at=null;function Tt(rt,yt){if(u=yt.getViewerPose(c||o),h=yt,u!==null){let Mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Xt=!1;Mt.length!==B.cameras.length&&(B.cameras.length=0,Xt=!0);for(let Qt=0;Qt<Mt.length;Qt++){let fe=Mt[Qt],ve=null;if(f!==null)ve=f.getViewport(fe);else{let vt=p.getViewSubImage(d,fe);ve=vt.viewport,Qt===0&&(t.setRenderTargetTextures(w,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(w))}let dt=O[Qt];dt===void 0&&(dt=new Un,dt.layers.enable(Qt),dt.viewport=new tn,O[Qt]=dt),dt.matrix.fromArray(fe.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(fe.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ve.x,ve.y,ve.width,ve.height),Qt===0&&(B.matrix.copy(dt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Xt===!0&&B.cameras.push(dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Qt=p.getDepthInformation(Mt[0]);Qt&&Qt.isValid&&Qt.texture&&g.init(Qt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),p=i.getBinding();for(let Qt=0;Qt<Mt.length;Qt++){let fe=Mt[Qt].camera;if(fe){let ve=x[fe];ve||(ve=new bo,x[fe]=ve);let dt=p.getCameraImage(fe);ve.sourceTexture=dt}}}}for(let Mt=0;Mt<M.length;Mt++){let Xt=y[Mt],pt=M[Mt];Xt!==null&&pt!==void 0&&pt.update(Xt,yt,c||o)}at&&at(rt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),h=null}let Zt=new Wf;Zt.setAnimationLoop(Tt),this.setAnimationLoop=function(rt){at=rt},this.dispose=function(){}}},E_=new we,tp=new Se;tp.set(-1,0,0,0,1,0,0,0,1);function T_(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,jh(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,A,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),p(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),h(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,S,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===On&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===On&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=t.get(x),A=S.envMap,w=S.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=A*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function p(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let S=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A_(n,t,e,i){let s={},r={};function o(S,A){let w=A.program;i.uniformBlockBinding(S,w,s[S.id])}function a(S,A){let w=s[S.id];w===void 0&&(h(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",g));let M=A.program;i.updateUBOMapping(S,M);let y=t.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let A=n.createBuffer(),w=S.__size,M=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],w=S.uniforms,M=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,v=w.length;y<v;y++){let b=w[y];if(Array.isArray(b))for(let I=0,E=b.length;I<E;I++)u(b[I],y,I,M);else u(b,y,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,w,M){if(d(S,A,w,M)===!0){let y=S.__offset,v=S.value;if(Array.isArray(v)){let b=0;for(let I=0;I<v.length;I++){let E=v[I],P=_(E,!0);p(E,S.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function p(S,A,w){typeof S=="number"||typeof S=="boolean"?A[w]=S:S.isMatrix3?(A[w]=S.elements[0],A[w+1]=S.elements[1],A[w+2]=S.elements[2],A[w+3]=0,A[w+4]=S.elements[3],A[w+5]=S.elements[4],A[w+6]=S.elements[5],A[w+7]=0,A[w+8]=S.elements[6],A[w+9]=S.elements[7],A[w+10]=S.elements[8],A[w+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-w),w):S.toArray(A,w)}function d(S,A,w,M){let y=S.value,v=A+"_"+w;if(Array.isArray(y)){M[v]===void 0&&(M[v]=[]);let b=M[v],I=!1;for(let E=0;E<y.length;E++)f(y[E],b,E)===!0&&(I=!0);return I}return f(y,M,v)}function f(S,A,w){if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:ArrayBuffer.isView(S)?A[w]=S.slice():A[w]=S.clone(),!0;{let M=A[w];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return A[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function h(S){let A=S.uniforms,w=0,M=16;for(let v=0,b=A.length;v<b;v++){let I=Array.isArray(A[v])?A[v]:[A[v]];for(let E=0,P=I.length;E<P;E++){let O=I[E],B=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(A[v])||Array.isArray(O.value),q=w;for(let G=0,it=B.length;G<it;G++){let K=B[G],st=_(K,L),at=w%M,Tt=at%st.boundary,Zt=at+Tt;w+=Tt,Zt!==0&&M-Zt<st.storage&&(w+=M-Zt),G===0&&(q=w),w+=st.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((w-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let y=w%M;return y>0&&(w+=M-y),S.__size=w,S.__cache={},this}function _(S,A){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(S){let A=S.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:x}}var R_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function C_(){return Bi===null&&(Bi=new ns(R_,16,16,Ss,Bn),Bi.name="DFG_LUT",Bi.minFilter=mn,Bi.magFilter=mn,Bi.wrapS=Ni,Bi.wrapT=Ni,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var sc=class{constructor(t={}){let{canvas:e=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let _=f,g=new Set([Sl,bl,Ml]),x=new Set([In,Ti,Nr,Ys,_l,yl]),S=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},M=null,y=null,v=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,O=null,B=null,L=null,q=null;this._outputColorSpace=ii;let W=0,G=0,it=null,K=-1,st=null,at=new tn,Tt=new tn,Zt=null,rt=new Be(0),yt=0,Mt=e.width,Xt=e.height,pt=1,Kt=null,ie=null,Qt=new tn(0,0,Mt,Xt),fe=new tn(0,0,Mt,Xt),ve=!1,dt=new Bs,vt=new Ya,wt=!1,Wt=!1,Ft=new we,me=new V,se=new tn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Le(){return it===null?pt:1}let $=i;function je(C,Y){return e.getContext(C,Y)}let _e,De,At,Qe,oe,he,N,R,tt,bt,mt,Pt,kt,ht,ut,Nt,z,ft,lt,Lt,Rt,It,te;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),$===null){let Y="webgl2";if($=je(Y,C),$===null)throw je(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(C){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),ge("WebGLRenderer: "+C.message),C}function Ee(){_e=new zx($),_e.init(),Rt=new b_($,_e),De=new Cx($,_e,t,Rt),At=new y_($,_e),De.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),B=$.createFramebuffer(),L=$.createFramebuffer(),q=$.createFramebuffer(),Qe=new Vx($),oe=new o_,he=new M_($,_e,At,oe,De,Rt,Qe),N=new kx(E),R=new Xm($),It=new Ax($,R),tt=new Hx($,R,Qe,It),bt=new Xx($,tt,R,It,Qe),ft=new Wx($,De,he),ut=new Px(oe),mt=new r_(E,N,_e,De,It,ut),Pt=new T_(E,oe),kt=new l_,ht=new p_(_e),z=new Tx(E,N,At,bt,h,l),Nt=new __(E,bt,De),te=new A_($,Qe,De,At),lt=new Rx($,_e,Qe),Lt=new Gx($,_e,Qe),Qe.programs=mt.programs,E.capabilities=De,E.extensions=_e,E.properties=oe,E.renderLists=kt,E.shadowMap=Nt,E.state=At,E.info=Qe}_!==In&&(I=new Yx(_,e.width,e.height,a,s,r));let St=new gu(E,$);this.xr=St,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(C){C!==void 0&&(pt=C,this.setSize(Mt,Xt,!1))},this.getSize=function(C){return C.set(Mt,Xt)},this.setSize=function(C,Y,ot=!0){if(St.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=C,Xt=Y,e.width=Math.floor(C*pt),e.height=Math.floor(Y*pt),ot===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(Mt*pt,Xt*pt).floor()},this.setDrawingBufferSize=function(C,Y,ot){Mt=C,Xt=Y,pt=ot,e.width=Math.floor(C*ot),e.height=Math.floor(Y*ot),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(_===In){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(at)},this.getViewport=function(C){return C.copy(Qt)},this.setViewport=function(C,Y,ot,Q){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,Y,ot,Q),At.viewport(at.copy(Qt).multiplyScalar(Le()).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,Y,ot,Q){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,Y,ot,Q),At.scissor(Tt.copy(fe).multiplyScalar(Le()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(C){At.setScissorTest(ve=C)},this.setOpaqueSort=function(C){Kt=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ot=!0){let Q=0;if(C){let et=!1;if(it!==null){let Dt=it.texture.format;et=g.has(Dt)}if(et){let Dt=it.texture.type,$t=x.has(Dt),Ut=z.getClearColor(),qt=z.getClearAlpha(),ne=Ut.r,be=Ut.g,D=Ut.b;$t?(S[0]=ne,S[1]=be,S[2]=D,S[3]=qt,$.clearBufferuiv($.COLOR,0,S)):(A[0]=ne,A[1]=be,A[2]=D,A[3]=qt,$.clearBufferiv($.COLOR,0,A))}else Q|=$.COLOR_BUFFER_BIT}Y&&(Q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(Q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&$.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),z.dispose(),kt.dispose(),ht.dispose(),he.dispose(),oe.dispose(),N.dispose(),bt.dispose(),tt.dispose(),It.dispose(),te.dispose(),mt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Pi),St.removeEventListener("sessionend",Xi),Ii.stop()};function Vt(C){C.preventDefault(),Yh("WebGLRenderer: Context Lost."),P=!0}function ye(){Yh("WebGLRenderer: Context Restored."),P=!1;let C=Qe.autoReset,Y=Nt.enabled,ot=Nt.autoUpdate,Q=Nt.needsUpdate,et=Nt.type;Ee(),Qe.autoReset=C,Nt.enabled=Y,Nt.autoUpdate=ot,Nt.needsUpdate=Q,Nt.type=et}function Gt(C){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function He(C){let Y=C.target;Y.removeEventListener("dispose",He),Ve(Y)}function Ve(C){vi(C),oe.remove(C)}function vi(C){let Y=oe.get(C).programs;Y!==void 0&&(Y.forEach(function(ot){mt.releaseProgram(ot)}),C.isShaderMaterial&&mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ot,Q,et,Dt){Y===null&&(Y=Te);let $t=et.isMesh&&et.matrixWorld.determinantAffine()<0,Ut=Gn(C,Y,ot,Q,et);At.setMaterial(Q,$t);let qt=ot.index,ne=1;if(Q.wireframe===!0){if(qt=tt.getWireframeAttribute(ot),qt===void 0)return;ne=2}let be=ot.drawRange,D=ot.attributes.position,U=be.start*ne,X=(be.start+be.count)*ne;Dt!==null&&(U=Math.max(U,Dt.start*ne),X=Math.min(X,(Dt.start+Dt.count)*ne)),qt!==null?(U=Math.max(U,0),X=Math.min(X,qt.count)):D!=null&&(U=Math.max(U,0),X=Math.min(X,D.count));let k=X-U;if(k<0||k===1/0)return;It.setup(et,Q,Ut,ot,qt);let T,J=lt;if(qt!==null&&(T=R.get(qt),J=Lt,J.setIndex(T)),et.isMesh)Q.wireframe===!0?(At.setLineWidth(Q.wireframeLinewidth*Le()),J.setMode($.LINES)):J.setMode($.TRIANGLES);else if(et.isLine){let j=Q.linewidth;j===void 0&&(j=1),At.setLineWidth(j*Le()),et.isLineSegments?J.setMode($.LINES):et.isLineLoop?J.setMode($.LINE_LOOP):J.setMode($.LINE_STRIP)}else et.isPoints?J.setMode($.POINTS):et.isSprite&&J.setMode($.TRIANGLES);if(et.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))J.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let j=et._multiDrawStarts,Z=et._multiDrawCounts,ct=et._multiDrawCount,nt=qt?R.get(qt).bytesPerElement:1,xt=oe.get(Q).currentProgram.getUniforms();for(let Ct=0;Ct<ct;Ct++)xt.setValue($,"_gl_DrawID",Ct),J.render(j[Ct]/nt,Z[Ct])}else if(et.isInstancedMesh)J.renderInstances(U,k,et.count);else if(ot.isInstancedBufferGeometry){let j=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Z=Math.min(ot.instanceCount,j);J.renderInstances(U,k,Z)}else J.render(U,k)};function Xr(C,Y,ot,Q){O!==null&&C.isNodeMaterial&&O.setObject(Q,C),wt===!0&&ut.setState(C,ot,!1),C.transparent===!0&&C.side===wn&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,Yi(C,Y,Q),C.side=bs,C.needsUpdate=!0,Yi(C,Y,Q),C.side=wn):Yi(C,Y,Q)}this.compile=function(C,Y,ot=null){ot===null&&(ot=C),O!==null&&O.renderStart(C,Y,ot),y=ht.get(ot),y.init(Y),b.push(y),ot.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),C!==ot&&C.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Wt=this.localClippingEnabled,wt=ut.init(this.clippingPlanes,Wt),wt===!0&&ut.setGlobalState(this.clippingPlanes,Y),O!==null&&Nt.render(y.state.shadowsArray,ot,Y);let Q=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Dt=et.material;if(Dt)if(Array.isArray(Dt))for(let $t=0;$t<Dt.length;$t++){let Ut=Dt[$t];Xr(Ut,ot,Y,et),Q.add(Ut)}else Xr(Dt,ot,Y,et),Q.add(Dt)}),y=b.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(C,Y,ot=null){let Q=this.compile(C,Y,ot);return new Promise(et=>{function Dt(){if(Q.forEach(function($t){let qt=oe.get($t).currentProgram;(qt===void 0||qt.isReady())&&Q.delete($t)}),Q.size===0){et(C);return}setTimeout(Dt,10)}_e.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Cs=null;function Me(C){Cs&&Cs(C)}function Pi(){Ii.stop()}function Xi(){Ii.start()}let Ii=new Wf;Ii.setAnimationLoop(Me),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(C){Cs=C,St.setAnimationLoop(C),C===null?Ii.stop():Ii.start()},St.addEventListener("sessionstart",Pi),St.addEventListener("sessionend",Xi),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(C,Y);let ot=St.enabled===!0&&St.isPresenting===!0,Q=I!==null&&(it===null||ot)&&I.begin(E,it);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(Y),Y=St.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,Y,it),y=ht.get(C,b.length),y.init(Y),y.state.textureUnits=he.getTextureUnits(),b.push(y),Ft.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?vt.setFromArrayCamera(Y):dt.setFromProjectionMatrix(Ft,di,Y.reversedDepth),Wt=this.localClippingEnabled,wt=ut.init(this.clippingPlanes,Wt),M=kt.get(C,v.length),M.init(),v.push(M),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let $t=E.xr.getDepthSensingMesh();$t!==null&&qi($t,Y,-1/0,E.sortObjects)}qi(C,Y,0,E.sortObjects),M.finish(),O!==null&&O.updateLights(y.state.lightsArray),E.sortObjects===!0&&M.sort(Kt,ie),Ae=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Ae&&z.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),wt===!0&&ut.beginShadows();let et=y.state.shadowsArray;if(Nt.render(et,C,Y),wt===!0&&ut.endShadows(),(Q&&I.hasRenderPass())===!1){let $t=M.opaque,Ut=M.transmissive;if(y.setupLights(),Y.isArrayCamera){let qt=Y.cameras;if(Ut.length>0)for(let ne=0,be=qt.length;ne<be;ne++){let D=qt[ne];cs($t,Ut,C,D)}Ae&&z.render(C);for(let ne=0,be=qt.length;ne<be;ne++){let D=qt[ne];qr(M,C,D,D.viewport)}}else Ut.length>0&&cs($t,Ut,C,Y),Ae&&z.render(C),qr(M,C,Y)}it!==null&&G===0&&(he.updateMultisampleRenderTarget(it),he.updateRenderTargetMipmap(it)),Q&&I.end(E),C.isScene===!0&&C.onAfterRender(E,C,Y),It.resetDefaultState(),K=-1,st=null,b.pop(),b.length>0?(y=b[b.length-1],he.setTextureUnits(y.state.textureUnits),wt===!0&&ut.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,O!==null&&O.renderEnd()};function qi(C,Y,ot,Q){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let $t=Y.isArrayCamera?vt:dt;if(!C.frustumCulled||C.intersectsFrustum($t)){Q&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ft);let Ut=bt.update(C),qt=C.material;qt.visible&&M.push(C,Ut,qt,ot,se.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let $t=Y.isArrayCamera?vt:dt;if(!C.frustumCulled||C.intersectsFrustum($t)){let Ut=bt.update(C),qt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),se.copy(Ut.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(Ft)),Array.isArray(qt)){let ne=Ut.groups;for(let be=0,D=ne.length;be<D;be++){let U=ne[be],X=qt[U.materialIndex];X&&X.visible&&M.push(C,Ut,X,ot,se.z,U,Y)}}else qt.visible&&M.push(C,Ut,qt,ot,se.z,null,Y)}}}let Dt=C.children;for(let $t=0,Ut=Dt.length;$t<Ut;$t++)qi(Dt[$t],Y,ot,Q)}function qr(C,Y,ot,Q){let{opaque:et,transmissive:Dt,transparent:$t}=C;y.setupLightsView(ot),wt===!0&&ut.setGlobalState(E.clippingPlanes,ot),Q&&At.viewport(at.copy(Q)),et.length>0&&hs(et,Y,ot),Dt.length>0&&hs(Dt,Y,ot),$t.length>0&&hs($t,Y,ot),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function cs(C,Y,ot,Q){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Q.id]===void 0){let U=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Q.id]=new gn(1,1,{generateMipmaps:!0,type:U?Bn:In,minFilter:Ei,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Dt=y.state.transmissionRenderTarget[Q.id],$t=Q.viewport||at;Dt.setSize($t.z*E.transmissionResolutionScale,$t.w*E.transmissionResolutionScale);let Ut=E.getRenderTarget(),qt=E.getActiveCubeFace(),ne=E.getActiveMipmapLevel();E.setRenderTarget(Dt),E.getClearColor(rt),yt=E.getClearAlpha(),yt<1&&E.setClearColor(16777215,.5),E.clear(),Ae&&z.render(ot);let be=E.toneMapping;E.toneMapping=Oi;let D=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),y.setupLightsView(Q),wt===!0&&ut.setGlobalState(E.clippingPlanes,Q),hs(C,ot,Q),he.updateMultisampleRenderTarget(Dt),he.updateRenderTargetMipmap(Dt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let U=!1;for(let X=0,k=Y.length;X<k;X++){let T=Y[X],{object:J,geometry:j,material:Z,group:ct}=T;if(Z.side===wn&&J.layers.test(Q.layers)){let nt=Z.side;Z.side=On,Z.needsUpdate=!0,Yr(J,ot,Q,j,Z,ct),Z.side=nt,Z.needsUpdate=!0,U=!0}}U===!0&&(he.updateMultisampleRenderTarget(Dt),he.updateRenderTargetMipmap(Dt))}E.setRenderTarget(Ut,qt,ne),E.setClearColor(rt,yt),D!==void 0&&(Q.viewport=D),E.toneMapping=be}function hs(C,Y,ot){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let et=0,Dt=C.length;et<Dt;et++){let $t=C[et],{object:Ut,geometry:qt,group:ne}=$t,be=$t.material;be.allowOverride===!0&&Q!==null&&(be=Q),Ut.layers.test(ot.layers)&&Yr(Ut,Y,ot,qt,be,ne)}}function Yr(C,Y,ot,Q,et,Dt){O!==null&&et.isNodeMaterial&&O.setObject(C,et),C.onBeforeRender(E,Y,ot,Q,et,Dt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(E,Y,ot,Q,C,Dt),et.transparent===!0&&et.side===wn&&et.forceSinglePass===!1?(et.side=On,et.needsUpdate=!0,E.renderBufferDirect(ot,Y,Q,et,C,Dt),et.side=bs,et.needsUpdate=!0,E.renderBufferDirect(ot,Y,Q,et,C,Dt),et.side=wn):E.renderBufferDirect(ot,Y,Q,et,C,Dt),C.onAfterRender(E,Y,ot,Q,et,Dt)}function Ps(C){let Y=0;for(let ot of C)ot.texture!==null&&Y++;return Y}function Yi(C,Y,ot){Y.isScene!==!0&&(Y=Te);let Q=oe.get(C),et=y.state.lights,Dt=y.state.shadowsArray,$t=et.state.version,Ut=mt.getParameters(C,et.state,Dt,Y,ot,y.state.lightProbeGridArray),qt=mt.getProgramCacheKey(Ut),ne=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;let be=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=N.get(C.envMap||Q.environment,be),Q.envMapRotation=Q.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",He),ne=new Map,Q.programs=ne,Q.programVariants=new Map);let D=ne.get(qt);if(D!==void 0){if(Q.currentProgram===D&&Q.lightsStateVersion===$t)return Li(C,Ut),D}else Ut.uniforms=mt.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,ot,Ut),C.onBeforeCompile(Ut,E),D=mt.acquireProgram(Ut,qt),ne.set(qt,D),Q.uniforms=Ut.uniforms;let U=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(U.clippingPlanes=ut.uniform),Li(C,Ut),Q.needsLights=Hc(C),Q.lightsStateVersion=$t,Q.needsLights&&(U.ambientLightColor.value=et.state.ambient,U.lightProbe.value=et.state.probe,U.sunLights.value=et.state.sun,U.sunLightShadows.value=et.state.sunShadow,U.directionalLights.value=et.state.directional,U.directionalLightShadows.value=et.state.directionalShadow,U.spotLights.value=et.state.spot,U.spotLightShadows.value=et.state.spotShadow,U.rectAreaLights.value=et.state.rectArea,U.ltc_1.value=et.state.rectAreaLTC1,U.ltc_2.value=et.state.rectAreaLTC2,U.pointLights.value=et.state.point,U.pointLightShadows.value=et.state.pointShadow,U.hemisphereLights.value=et.state.hemi,U.sunShadowMatrix.value=et.state.sunShadowMatrix,U.sunShadowCascade.value=et.state.sunShadowCascade,U.directionalShadowMatrix.value=et.state.directionalShadowMatrix,U.spotLightMatrix.value=et.state.spotLightMatrix,U.spotLightMap.value=et.state.spotLightMap,U.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Ps(y.state.lightProbeGridArray),Q.currentProgram=D,Q.uniformsList=null,D}function Zr(C,Y,ot,Q,et){let Dt=oe.get(C),$t=Dt.currentProgram.id+","+Q+","+et,Ut=Dt.programVariants.get($t);return Ut===void 0?(Ut=Yi(C,Y,ot),Dt.programVariants.set($t,Ut)):(Dt.currentProgram=Ut,Dt.uniformsList=null,Dt.outputColorSpace=Q,Dt.toneMapping=et),Ut}function er(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Fr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Li(C,Y){let ot=oe.get(C);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Gn(C,Y,ot,Q,et){Y.isScene!==!0&&(Y=Te),he.resetTextureUnits();let Dt=Y.fog,$t=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,Ut=it===null?E.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ne.workingColorSpace,qt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ne=N.get(Q.envMap||$t,qt),be=Q.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,D=!!ot.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),U=!!ot.morphAttributes.position,X=!!ot.morphAttributes.normal,k=!!ot.morphAttributes.color,T=Oi;Q.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(T=E.toneMapping);let J=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,j=J!==void 0?J.length:0,Z=oe.get(Q),ct=y.state.lights;if(wt===!0&&(Wt===!0||C!==st)){let Ht=C===st&&Q.id===K;ut.setState(Q,C,Ht)}let nt=!1,xt=!1;Q.version===Z.__version?Z.needsLights&&Z.lightsStateVersion!==ct.state.version||et.isBatchedMesh&&Z.batching===!1||!et.isBatchedMesh&&Z.batching===!0||et.isBatchedMesh&&Z.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Z.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Z.instancing===!1||!et.isInstancedMesh&&Z.instancing===!0||et.isSkinnedMesh&&Z.skinning===!1||!et.isSkinnedMesh&&Z.skinning===!0||et.isInstancedMesh&&Z.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Z.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Z.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Z.instancingMorph===!1&&et.morphTexture!==null||Z.envMap!==ne||Q.fog===!0&&Z.fog!==Dt||Z.numClippingPlanes!==void 0&&(Z.numClippingPlanes!==ut.numPlanes||Z.numIntersection!==ut.numIntersection)||Z.vertexAlphas!==be||Z.vertexTangents!==D||Z.morphTargets!==U||Z.morphNormals!==X||Z.morphColors!==k||Z.morphTargetsCount!==j||Z.numLightProbeGrids!==Ps(y.state.lightProbeGridArray)?nt=!0:(Z.outputColorSpace!==Ut||Z.toneMapping!==T)&&(xt=!0):(nt=!0,Z.__version=Q.version);let Ct=Z.currentProgram;(nt===!0||xt===!0)&&(Ct=xt===!0?Zr(Q,Y,et,Ut,T):Yi(Q,Y,et),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,Ct,Z));let Ot=!1,jt=!1,le=!1,zt=Ct.getUniforms(),ae=Z.uniforms;if(At.useProgram(Ct.program)&&(Ot=!0,jt=!0,le=!0),Q.id!==K&&(K=Q.id,jt=!0),Ot||st!==C){At.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),zt.setValue($,"projectionMatrix",C.projectionMatrix),zt.setValue($,"viewMatrix",C.matrixWorldInverse);let ce=zt.map.cameraPosition;ce!==void 0&&ce.setValue($,me.setFromMatrixPosition(C.matrixWorld)),De.logarithmicDepthBuffer&&zt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&zt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),st!==C&&(st=C,jt=!0,le=!0)}if(Z.needsLights&&(ct.state.sunShadowMap.length>0&&zt.setValue($,"sunShadowMap",ct.state.sunShadowMap,he),ct.state.directionalShadowMap.length>0&&zt.setValue($,"directionalShadowMap",ct.state.directionalShadowMap,he),ct.state.spotShadowMap.length>0&&zt.setValue($,"spotShadowMap",ct.state.spotShadowMap,he),ct.state.pointShadowMap.length>0&&zt.setValue($,"pointShadowMap",ct.state.pointShadowMap,he)),et.isSkinnedMesh){zt.setOptional($,et,"bindMatrix"),zt.setOptional($,et,"bindMatrixInverse");let Ht=et.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),zt.setValue($,"boneTexture",Ht.boneTexture,he))}et.isBatchedMesh&&(zt.setOptional($,et,"batchingTexture"),zt.setValue($,"batchingTexture",et._matricesTexture,he),zt.setOptional($,et,"batchingIdTexture"),zt.setValue($,"batchingIdTexture",et._indirectTexture,he),zt.setOptional($,et,"batchingColorTexture"),et._colorsTexture!==null&&zt.setValue($,"batchingColorTexture",et._colorsTexture,he));let ee=ot.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ft.update(et,ot,Ct),(jt||Z.receiveShadow!==et.receiveShadow)&&(Z.receiveShadow=et.receiveShadow,zt.setValue($,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(ae.envMapIntensity.value=Y.environmentIntensity),ae.dfgLUT!==void 0&&(ae.dfgLUT.value=C_()),jt){if(zt.setValue($,"toneMappingExposure",E.toneMappingExposure),Z.needsLights&&pn(ae,le),Dt&&Q.fog===!0&&Pt.refreshFogUniforms(ae,Dt),Pt.refreshMaterialUniforms(ae,Q,pt,Xt,y.state.transmissionRenderTarget[C.id]),Z.needsLights&&Z.numLightProbeGrids>0){let Ht=w,ce=0;for(let Jt of y.state.lightProbeGridArray)Jt.texture!==null&&(Ht.textures[ce]=Jt.texture,Ht.min[ce]=Jt.boundingBox.min,Ht.max[ce]=Jt.boundingBox.max,Ht.resolution[ce]=Jt.resolution,ce++);for(let Jt in Ht)Ht[Jt].length=ce;ae.probesSH.value=Ht.textures,ae.probesMin.value=Ht.min,ae.probesMax.value=Ht.max,ae.probesResolution.value=Ht.resolution}Fr.upload($,er(Z),ae,he)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Fr.upload($,er(Z),ae,he),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&zt.setValue($,"center",et.center),zt.setValue($,"modelViewMatrix",et.modelViewMatrix),zt.setValue($,"normalMatrix",et.normalMatrix),zt.setValue($,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let Ht=Q.uniformsGroups;for(let ce=0,Jt=Ht.length;ce<Jt;ce++){let Fe=Ht[ce];te.update(Fe,Ct),te.bind(Fe,Ct)}}return Ct}function pn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Hc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(C,Y,ot){let Q=oe.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),oe.get(C.texture).__webglTexture=Y,oe.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ot,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let ot=oe.get(C);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ot=0){it=C,W=Y,G=ot;let Q=null,et=!1,Dt=!1;if(C){let Ut=oe.get(C);if(Ut.__useDefaultFramebuffer!==void 0){At.bindFramebuffer($.FRAMEBUFFER,Ut.__webglFramebuffer),at.copy(C.viewport),Tt.copy(C.scissor),Zt=C.scissorTest,At.viewport(at),At.scissor(Tt),At.setScissorTest(Zt),K=-1;return}else if(Ut.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(Ut.__hasExternalTextures)he.rebindTextures(C,oe.get(C.texture).__webglTexture,oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let be=C.depthTexture;if(Ut.__boundDepthTexture!==be){if(be!==null&&oe.has(be)&&(C.width!==be.image.width||C.height!==be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}let qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Dt=!0);let ne=oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[Y])?Q=ne[Y][ot]:Q=ne[Y],et=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?Q=oe.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?Q=ne[ot]:Q=ne,at.copy(C.viewport),Tt.copy(C.scissor),Zt=C.scissorTest}else at.copy(Qt).multiplyScalar(pt).floor(),Tt.copy(fe).multiplyScalar(pt).floor(),Zt=ve;if(ot!==0&&(Q=B),At.bindFramebuffer($.FRAMEBUFFER,Q)&&At.drawBuffers(C,Q),At.viewport(at),At.scissor(Tt),At.setScissorTest(Zt),et){let Ut=oe.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,ot)}else if(Dt){let Ut=Y;for(let qt=0;qt<C.textures.length;qt++){let ne=oe.get(C.textures[qt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+qt,ne.__webglTexture,ot,Ut)}}else if(C!==null&&ot!==0){let Ut=oe.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ut.__webglTexture,ot)}K=-1};function Jr(C){let Y=oe.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=De.textureFormatReadable(C.format),Y.__typeReadable=De.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,ot,Q,et,Dt,$t,Ut=0){if(!(C&&C.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$t!==void 0&&(qt=qt[$t],Array.isArray(qt)&&(qt=qt[0])),qt){At.bindFramebuffer($.FRAMEBUFFER,qt);try{let ne=C.textures[Ut],be=ne.format,D=ne.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ut);let U=Jr(ne);if(U.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(U.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-Q&&ot>=0&&ot<=C.height-et&&$.readPixels(Y,ot,Q,et,Rt.convert(be),Rt.convert(D),Dt)}finally{let ne=it!==null?oe.get(it).__webglFramebuffer:null;At.bindFramebuffer($.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ot,Q,et,Dt,$t,Ut=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$t!==void 0&&(qt=qt[$t],Array.isArray(qt)&&(qt=qt[0])),qt)if(Y>=0&&Y<=C.width-Q&&ot>=0&&ot<=C.height-et){At.bindFramebuffer($.FRAMEBUFFER,qt);let ne=C.textures[Ut],be=ne.format,D=ne.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ut);let U=Jr(ne);if(U.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(U.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let X=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,X),$.bufferData($.PIXEL_PACK_BUFFER,Dt.byteLength,$.STREAM_READ),$.readPixels(Y,ot,Q,et,Rt.convert(be),Rt.convert(D),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let k=it!==null?oe.get(it).__webglFramebuffer:null;At.bindFramebuffer($.FRAMEBUFFER,k);let T=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await uf($,T,4),$.bindBuffer($.PIXEL_PACK_BUFFER,X),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Dt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(X),$.deleteSync(T),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ot=0){let Q=Math.pow(2,-ot),et=Math.floor(C.image.width*Q),Dt=Math.floor(C.image.height*Q),$t=Y!==null?Y.x:0,Ut=Y!==null?Y.y:0;he.setTexture2D(C,0),$.copyTexSubImage2D($.TEXTURE_2D,ot,0,0,$t,Ut,et,Dt),At.unbindTexture()},this.copyTextureToTexture=function(C,Y,ot=null,Q=null,et=0,Dt=0){let $t,Ut,qt,ne,be,D,U,X,k,T=C.isCompressedTexture?C.mipmaps[Dt]:C.image;if(ot!==null)$t=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,qt=ot.isBox3?ot.max.z-ot.min.z:1,ne=ot.min.x,be=ot.min.y,D=ot.isBox3?ot.min.z:0;else{let zt=Math.pow(2,-et);$t=Math.floor(T.width*zt),Ut=Math.floor(T.height*zt),C.isDataArrayTexture?qt=T.depth:C.isData3DTexture?qt=Math.floor(T.depth*zt):qt=1,ne=0,be=0,D=0}Q!==null?(U=Q.x,X=Q.y,k=Q.z):(U=0,X=0,k=0);let J=Rt.convert(Y.format),j=Rt.convert(Y.type),Z;Y.isData3DTexture?(he.setTexture3D(Y,0),Z=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(he.setTexture2DArray(Y,0),Z=$.TEXTURE_2D_ARRAY):(he.setTexture2D(Y,0),Z=$.TEXTURE_2D),At.activeTexture($.TEXTURE0),At.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),At.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),At.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);let ct=At.getParameter($.UNPACK_ROW_LENGTH),nt=At.getParameter($.UNPACK_IMAGE_HEIGHT),xt=At.getParameter($.UNPACK_SKIP_PIXELS),Ct=At.getParameter($.UNPACK_SKIP_ROWS),Ot=At.getParameter($.UNPACK_SKIP_IMAGES);At.pixelStorei($.UNPACK_ROW_LENGTH,T.width),At.pixelStorei($.UNPACK_IMAGE_HEIGHT,T.height),At.pixelStorei($.UNPACK_SKIP_PIXELS,ne),At.pixelStorei($.UNPACK_SKIP_ROWS,be),At.pixelStorei($.UNPACK_SKIP_IMAGES,D);let jt=C.isDataArrayTexture||C.isData3DTexture,le=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let zt=oe.get(C),ae=oe.get(Y),ee=oe.get(zt.__renderTarget),Ht=oe.get(ae.__renderTarget);At.bindFramebuffer($.READ_FRAMEBUFFER,ee.__webglFramebuffer),At.bindFramebuffer($.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let ce=0;ce<qt;ce++)jt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(C).__webglTexture,et,D+ce),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(Y).__webglTexture,Dt,k+ce)),$.blitFramebuffer(ne,be,ne+$t,be+Ut,U,X,U+$t,X+Ut,$.DEPTH_BUFFER_BIT,$.NEAREST);At.bindFramebuffer($.READ_FRAMEBUFFER,null),At.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||oe.has(C)){let zt=oe.get(C),ae=oe.get(Y);At.bindFramebuffer($.READ_FRAMEBUFFER,L),At.bindFramebuffer($.DRAW_FRAMEBUFFER,q);for(let ee=0;ee<qt;ee++)jt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,zt.__webglTexture,et,D+ee):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,zt.__webglTexture,et),le?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ae.__webglTexture,Dt,k+ee):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ae.__webglTexture,Dt),et!==0?$.blitFramebuffer(ne,be,ne+$t,be+Ut,U,X,U+$t,X+Ut,$.COLOR_BUFFER_BIT,$.NEAREST):le?$.copyTexSubImage3D(Z,Dt,U,X,k+ee,ne,be,$t,Ut):$.copyTexSubImage2D(Z,Dt,U,X,ne,be,$t,Ut);At.bindFramebuffer($.READ_FRAMEBUFFER,null),At.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else le?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(Z,Dt,U,X,k,$t,Ut,qt,J,j,T.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(Z,Dt,U,X,k,$t,Ut,qt,J,T.data):$.texSubImage3D(Z,Dt,U,X,k,$t,Ut,qt,J,j,T):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Dt,U,X,$t,Ut,J,j,T.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Dt,U,X,T.width,T.height,J,T.data):$.texSubImage2D($.TEXTURE_2D,Dt,U,X,$t,Ut,J,j,T);At.pixelStorei($.UNPACK_ROW_LENGTH,ct),At.pixelStorei($.UNPACK_IMAGE_HEIGHT,nt),At.pixelStorei($.UNPACK_SKIP_PIXELS,xt),At.pixelStorei($.UNPACK_SKIP_ROWS,Ct),At.pixelStorei($.UNPACK_SKIP_IMAGES,Ot),Dt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(Z),At.unbindTexture()},this.initRenderTarget=function(C){oe.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),At.unbindTexture()},this.resetState=function(){W=0,G=0,it=null,At.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var zn=Math.PI/180,sp=26*zn,zb=Math.sin(sp),Hb=Math.cos(sp),P_=n=>{let t=parseInt(n.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},os=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ze=os(2026),Ue=(n,t)=>n+(t-n)*ze(),xu=62,Yn={names:[],ramps:[],noise:[],emis:[],flick:[],kind:[]};function re(n,t,e={}){let i=Yn.names.indexOf(n);if(i>=0)return i;let s=t.map(P_),r=[],o=Math.max(1,s.length-1);for(let a=0;a<xu;a++){let l=a/(xu-1)*o,c=Math.min(s.length-1,Math.floor(l)),u=Math.min(s.length-1,c+1),p=l-c,d=p*p*(3-2*p);r.push([s[c][0]*(1-d)+s[u][0]*d,s[c][1]*(1-d)+s[u][1]*d,s[c][2]*(1-d)+s[u][2]*d])}return Yn.names.push(n),Yn.ramps.push(r),Yn.noise.push(e.noise??.03),Yn.emis.push(e.emis?typeof e.emis=="number"?e.emis:1:0),Yn.flick.push(e.flick??0),Yn.kind.push(e.kind??(e.streak?5:0)),Yn.names.length-1}var Oe=(n,t,e=0,i=1)=>re(n,[t,t],{emis:i,flick:e,noise:0});function vu(){let n=Math.max(1,Yn.names.length),t=64,e=new Float32Array(t*n*4);for(let s=0;s<n;s++){for(let r=0;r<xu;r++)e.set([...Yn.ramps[s][r],1],(s*t+r)*4);e.set([Yn.noise[s],Yn.emis[s],Yn.flick[s],Yn.kind[s]],(s*t+62)*4)}let i=new ns(e,t,n,oi,qn);return i.minFilter=i.magFilter=en,i.needsUpdate=!0,i}var I_=16,rp=256,lc=new Map;function cc(n={}){let t=I_++;return lc.set(t,n),t}function Zn(n,t=1){return n*rp+(t&255)}function op(n){return Math.floor(n/rp)}var We=class{constructor(){this.indices=[],this.p=[],this.n=[],this.m=[],this.i=[]}add(t,e,i){t.attributes.normal||t.computeVertexNormals();let s=t,r=this.m.length,o=s.index?.count??s.attributes.position.count;for(let u=0;u<o;u++)this.indices.push(r+(s.index?s.index.getX(u):u));let a=s.attributes.position,l=s.attributes.normal,c=a.count;for(let u=0;u<c;u++)this.p.push(a.getX(u),a.getY(u),a.getZ(u)),this.n.push(l.getX(u),l.getY(u),l.getZ(u)),this.m.push(e),this.i.push(i);t.dispose?.()}geometry(){let t=new an;return t.setAttribute("position",new Ze(this.p,3)),t.setAttribute("normal",new Ze(this.n,3)),t.setAttribute("aMat",new Ze(this.m,1)),t.setAttribute("aId",new Ze(this.i,1)),this.indices.length&&t.setIndex(this.indices),t.computeBoundingSphere(),t}},kn=class{constructor(t,e,i,s={},r=null){this.b=t,this.T=e,this.tag=i,this.info=s,this.objId=r!==null?r:cc({...s,tag:i}),this.keys=new Map,this.nextSub=1}id(t){let e=t||"x";if(!this.keys.has(e)){let i=Math.min(255,this.nextSub++);this.keys.set(e,Zn(this.objId,i))}return this.keys.get(e)}add(t,e,i,s=null){t.applyMatrix4(this.T),this.b.add(t,e,s!==null?s:this.id(i))}},ep=new we,np=new Fn,ip=new Fi,L_=new V,D_=new V,N_=new V(0,0,1);function hc(n){n.attributes.uv&&n.deleteAttribute("uv"),n.attributes.uv1&&n.deleteAttribute("uv1")}function uc(n,t,e,i){return ip.set(e[0],e[1],e[2],"XYZ"),np.setFromEuler(ip),ep.compose(D_.set(t[0],t[1],t[2]),np,L_.set(i[0],i[1],i[2])),n.applyMatrix4(ep),hc(n),n}var F=(n,t,e=[0,0,0])=>uc(new vs(1,1,1),n,e,t);function gt(n,t,e=14,i=[1,1,1],s=[0,0,0]){let r=new Io(1,e,Math.max(8,Math.round(e*.7)));return r.rotateX(Math.PI/2),uc(r,n,s,[t*i[0],t*i[1],t*i[2]])}function _t(n,t,e,i,s=14,r=[0,0,0]){let o=new zs(e,t,i,s,1);if(o.rotateX(Math.PI/2),o=uc(o,n,r,[1,1,1]),s<=8){let a=o.toNonIndexed();return o.dispose(),a.computeVertexNormals(),a}return o}function Et(n,t,e,i,s=8){let r=new V(...n),o=new V(...t),a=o.clone().sub(r),l=a.length()||.001,c=new zs(i,e,l,s,1);c.rotateX(Math.PI/2);let u=a.normalize(),p=new Fn;return u.z<-.9999?p.setFromAxisAngle(new V(1,0,0),Math.PI):p.setFromUnitVectors(N_,u),c.applyMatrix4(new we().compose(r.add(o).multiplyScalar(.5),p,new V(1,1,1))),hc(c),c}function En(n,t,e){let i=new Hs(n.map(r=>new Bt(r[0],r[1]))),s=new Rr(i,{depth:e-t,bevelEnabled:!1});return s.rotateX(Math.PI/2),s.translate(0,e,0),hc(s),s}function ap(n,t,e){let i=new Hs(n.map(r=>new Bt(r[0],r[1]))),s=new Rr(i,{depth:e-t,bevelEnabled:!1});return s.applyMatrix4(new we().set(0,0,1,t,1,0,0,0,0,1,0,0,0,0,0,1)),hc(s),s}function Jn(n,t,e,i,s,r=0){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=-a/l,u=o/l;u<0&&(c=-c,u=-u);let p=[n[0]+c*r,n[1]+u*r],d=[t[0]+c*r,t[1]+u*r],f=[d[0]-c*s,d[1]-u*s],h=[p[0]-c*s,p[1]-u*s];return En([p,d,f,h],e,i)}function lp(n,t,e,i=9.5,s=4,r=3.2){let o=[],a=[];for(let d=0;d<10;d++){let f=d/10*Math.PI*2+Math.PI/2,h=d%2===0?i:s;a.push([n+Math.cos(f)*h,t,e+Math.sin(f)*h])}let l=[n,t-r,e],c=[n,t+r,e],u=(d,f,h)=>{o.push(d[0],d[1],d[2],f[0],f[1],f[2],h[0],h[1],h[2])};for(let d=0;d<10;d++){let f=a[d],h=a[(d+1)%10];u(l,f,h),u(c,h,f)}let p=new an;return p.setAttribute("position",new Ze(o,3)),p.computeVertexNormals(),p}function Es(n,t,e,i=56,s=.8){let r=new zs(1,1,s,i);return r.rotateX(Math.PI/2),uc(r,n,[0,0,0],[t,e,1])}function cp(n,t,e,i,s,r,o,a,l=64,c=null,u=.22){let p=[0,.25,.5,.78,1],d=[0,.72,1,.62,-.15],f=p.length,h=[],_=[];for(let x=0;x<=l;x++){let S=x/l*Math.PI*2,A=Math.cos(S),w=Math.sin(S),M=1;if(c!==null){let v=Math.abs((S-c+Math.PI*3)%(Math.PI*2)-Math.PI);M=de(u*.45,u*1.35,v)}let y=a*(.9+.1*Math.sin(S*5+.7))*(.12+.88*M);for(let v=0;v<f;v++){let b=p[v],I=i+(r-i)*b,E=s+(o-s)*b;h.push(n+A*I,t+w*E,e+d[v]*y)}}for(let x=0;x<l;x++)for(let S=0;S<f-1;S++){let A=x*f+S,w=(x+1)*f+S,M=(x+1)*f+(S+1),y=x*f+(S+1);_.push(A,y,M,A,M,w)}let g=new an;return g.setAttribute("position",new Ze(h,3)),g.setIndex(_),g.computeVertexNormals(),g}var ac=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function hp(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(ac(e,i)*(1-o)+ac(e+1,i)*o)*(1-a)+(ac(e,i+1)*(1-o)+ac(e+1,i+1)*o)*a}function $s(n,t,e=4){let i=.5,s=0,r=1;for(let o=0;o<e;o++)s+=i*hp(n*r,t*r),r*=2,i*=.5;return s}function dc(n,t,e=4){let i=.5,s=0,r=1,o=1;for(let a=0;a<e;a++){let l=1-Math.abs(2*hp(n*r,t*r)-1);l=l*l*o,o=Math.min(1,Math.max(.25,l*1.8)),s+=i*l,r*=2.05,i*=.5}return s}var de=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function up(n,t,e){let i=os(815),s=new br(Uint8Array.from({length:32768},()=>i()*256),32,32,32);s.format=Ur,s.wrapS=s.wrapT=s.wrapR=vr,s.minFilter=s.magFilter=mn,s.needsUpdate=!0;let r={field:{value:s},time:{value:0},gust:t.uniforms.uWindSway,power:{value:1}},o=new nn({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
 varying vec3 local;
 void main(){
 vec3 slice=vec3(position.xy,(float(gl_InstanceID)-10.5)*.8);
 local=transpose(mat3(viewMatrix))*slice+vec3(0.,0.,10.);
 gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(slice,0.));
 }`,fragmentShader:`
 varying vec3 local;
 uniform highp sampler3D field;
 uniform float time, gust, power;
 void main(){
 vec3 p=local;
 if(p.z<.45||p.z>20.)discard;
 float h=p.z/17.;
 p.x-=gust*h*h*3.;
 vec3 uv=vec3(p.xy*.31,p.z*.165-time*2.)/32.;
 vec2 bend=vec2(texture(field,uv*.63).r,texture(field,uv*.63+.32).r)-.5;
 p.xy+=bend*(1.8+3.6*h);
 uv.xy=p.xy*.011;
 float n=texture(field,uv).r-.5;
 float detail=texture(field,uv*2.35+vec3(.17,0.,time*.027)).r-.5;

 // Separate jets emerge through gaps in the fuel and merge as they rise.
 vec2 q=p.xy+vec2(n,detail)*(1.4+2.*h);
 float core=length(q)*.23;
 vec2 side=abs(q)-vec2(3.35-h,1.15);
 float edge=length(side)*.31+.31*h;
 float front=length(vec2(q.x-.6,abs(q.y)-3.4))*.35+.48*h;
 float heat=1.1-min(core,min(front,edge))-.95*h/power+n*.82+detail*.48;
 float opacity=smoothstep(.19,.49,heat)*.68*(1.-smoothstep(15.,20.,p.z));
 vec3 c=mix(vec3(1.25,.04,.003),vec3(2.3,.57,.021),smoothstep(.2,.62,heat));
 c=mix(c,vec3(3.,2.05,.64),smoothstep(.45,.88,heat));
 gl_FragColor=vec4(c,opacity);
 }`}),a=new Xn(new wi(23,26),o,22);a.position.set(0,e,10),a.layers.set(1),a.frustumCulled=!1,n.add(a);let l=new We;l.add(gt([0,0,0],.15,6,[1,1,2]),Oe("embers","#ffad36",15,1.8),1);let c=new Xn(l.geometry(),t,48),u=new xn;return c.position.y=e,c.frustumCulled=!1,n.add(c),p=>{let d=r.gust.value;r.time.value=p;let f=1+.054*Math.sin(10.3*p)+.039*Math.sin(16.8*p)+.092*Math.cos(4.5*p);r.power.value=t.uniforms.uFlick.value[15]=f;for(let h=0;h<c.count;h++){let _=(h*.618+p*(.24+.09*Math.sin(h*31)))%1,g=h*53+p*1.2;u.position.set((2+_*6)*Math.cos(g)+_*_*12*d,(3+_*4)*Math.sin(g),4+_*(24+11*Math.sin(h))),u.scale.setScalar(Math.sin(_*Math.PI)*(.92+.4*Math.sin(h*7+p*8))),u.rotation.y=.3*d,u.updateMatrix(),c.setMatrixAt(h,u.matrix)}c.instanceMatrix.needsUpdate=!0}}var m={},fc=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),r=o=>Math.round((i>>o&255)*(1-e)+(s>>o&255)*e);return"#"+(1<<24|r(16)<<16|r(8)<<8|r(0)).toString(16).slice(1)},U_=n=>[fc(n,"#0d1138",.55),fc(n,"#1d2258",.26),n,fc(n,"#fff3de",.26),fc(n,"#ffffff",.46)],sn=(n,t)=>re("c"+n,U_(n),t),F_=["#2d3d82","#526ac2","#88a1ea","#c2d3fa","#eaf1ff","#ffffff"];function O_(){m.snow=re("snow",F_,{noise:.04}),m.roofSnow=re("roofSnow",["#2a397a","#4e66bc","#849de6","#bfd1f8","#e8f0ff","#fdfeff"],{noise:.06,kind:9}),m.snowrim=re("snowrim",["#3c4e9a","#6880d4","#a4b9f4","#dce7ff","#fcfdff"],{noise:.04}),m.ground=re("ground",["#233070","#4256ad","#6e85d8","#a2b7f2","#d6e2fc","#f4f8ff"],{noise:.07}),m.drift=re("drift",["#364892","#6279cc","#9cb2f0","#d6e3ff","#fafcff"],{noise:.05}),m.roof=re("roof",["#1c244e","#303d76","#4a5ca0","#6c80c6"],{noise:.08,kind:10}),m.slate=re("slate",["#121a44","#222e68","#384a8e","#556cb6"],{noise:.07,kind:10}),m.shingleWood=re("shingleWood",["#20130b","#3b2415","#5a3822","#7c5033","#9a6846"],{noise:.07,kind:10}),m.plaster=re("plaster",["#625080","#9282a8","#c8b6c4","#eedcd6","#fbf2ea"],{noise:.05}),m.timber=re("timber",["#1e110a","#3b2214","#5c3822","#7e5032"],{noise:.05,kind:3}),m.brick=re("brick",["#542430","#8a3c3e","#bc5a42","#dc7e54","#f2a672"],{noise:.08,kind:1}),m.stone=re("stone",["#3a3c62","#5c608a","#868ab0","#b2b6d6"],{noise:.08,kind:2}),m.stonel=re("stonel",["#5c4c62","#8c746c","#bc9e8a","#e0c4a8","#f4dec2"],{noise:.08,kind:2}),m.wood=re("wood",["#2c1a0e","#4e301c","#724828","#96643a","#b6804e"],{noise:.06,kind:3}),m.woodd=re("woodd",["#1a0f08","#301d11","#4c301c","#684428"],{noise:.05,kind:3}),m.dark=re("dark",["#06081e","#101330","#1c2046"],{noise:.02}),m.iron=re("iron",["#0f1124","#222540","#3a3f5e","#606686"],{noise:.03}),m.green=re("green",["#072620","#104836","#1e724a","#349c60"],{noise:.07}),m.pine=re("pine",["#051913","#0b3123","#154e36","#246d4a","#398960"],{noise:.09,kind:6}),m.spruceA=re("spruceA",["#041510","#092b1f","#134732","#226545","#37835c"],{noise:.09,kind:6}),m.spruceB=re("spruceB",["#05181b","#0b2f31","#164d4b","#266d66","#3d8b80"],{noise:.09,kind:6}),m.spruceC=re("spruceC",["#06170f","#0e2f1d","#1b4b2f","#2d6a42","#438858"],{noise:.09,kind:6}),m.spruceDark=re("spruceDark",["#030f0b","#062017","#0e3726","#195038","#2a6b4d"],{noise:.1,kind:6}),m.pineOlive=re("pineOlive",["#08160b","#132d17","#234925","#386836","#50874b"],{noise:.1,kind:6}),m.firBlue=re("firBlue",["#05161c","#0b2c36","#164854","#266874","#3d8996"],{noise:.09,kind:6}),m.larchWinter=re("larchWinter",["#23160d","#432b19","#6b4528","#94643c","#ba8656"],{noise:.08,kind:3}),m.fir=m.spruceA,m.birch=re("birch",["#4c4a5e","#807e92","#bab8c8","#e2e0ea","#f8f8fc"],{noise:.08,kind:3}),m.red=re("red",["#420c1e","#841628","#c22230","#ea423e","#ff7c5e"],{noise:.03}),m.redS=re("redS",["#601222","#aa1e2e","#e23840","#ff6a58"],{noise:.02}),m.burgundy=re("burgundy",["#320a1c","#68142e","#9c2242","#cc3e5a"],{noise:.03}),m.cream=re("cream",["#70608e","#b0a0b8","#e0d4da","#fff8f2"],{noise:.03}),m.orange=re("orange",["#4e1c10","#923e16","#d4701e","#f6aa3e","#ffd676"],{noise:.05}),m.gold=re("goldm",["#603e10","#a4701e","#e0a632","#ffde66"],{noise:.02}),m.copper=re("copper",["#482014","#823c22","#be6236","#e68e54"],{noise:.04}),m.skin=re("skin",["#a4604c","#d28a68","#f0b692","#ffd8ba"],{noise:.01}),m.blush=re("blush",["#9c404a","#dc6a74","#ff9ea4"],{noise:.01}),m.ice=re("icesurf",["#122c88","#1c44b2","#2c64d8","#4c88f0","#7ebaff"],{noise:.04,kind:4}),m.iceline=Oe("iceline","#d4ecff",0,.78),m.icicle=Oe("icicle","#9cedff",0,.9),m.cobA=re("cobA",["#604268","#926c8c","#c098ac","#e6c0c0"],{noise:.12,kind:2}),m.cobB=re("cobB",["#424482","#6466a8","#8c8ec8","#b8bae6"],{noise:.12,kind:2}),m.cobbleStreet=re("cobStreet",["#2e3358","#48507d","#6c75a6","#959ec9","#bcc4e6"],{noise:.1,kind:7}),m.cobbleAlley=re("cobAlley",["#242748","#3b4069","#59608f","#8088b5"],{noise:.11,kind:7}),m.larch=re("larch",["#28150b","#472815","#6e4222","#945d33","#b87a49"],{noise:.07,kind:8}),m.ochre=re("ochre",["#5e4538","#947052","#c8a074","#ebd0a4","#faebd0"],{noise:.05}),m.sageWall=re("sageW",["#3a4c56","#5e767c","#88a4a2","#b8d0c8","#dcece4"],{noise:.05}),m.roseWall=re("roseW",["#5e3a4c","#925e6e","#c48c96","#e6b8bc","#f8dce0"],{noise:.05}),m.terracotta=re("terracotta",["#321214","#5c201e","#8e362c","#bd523e","#dc7458"],{noise:.07,kind:10}),m.lamp=Oe("lamp","#ffe46c",12,1.26),m.festoon=Oe("festoon","#ffd658",14,1.2),m.gstar=Oe("gstar","#ffe84c",11,1.34),m.gold1=Oe("gold1","#ffd640",9,1.22),m.gold2=Oe("gold2","#fff4b0",10,1.18),m.fairyR=Oe("fairyR","#ff664c",9,1.18),m.gem1=Oe("gem1","#98dcff",9,1.08),m.gem2=Oe("gem2","#f0a6ff",10,1.08),m.flake=Oe("flake","#f6faff",10,1.04),m.chalk=Oe("chalk","#e4eefa",0,.88),m.warm=Oe("warm","#bc5e20",7,1.05),m.warm2=Oe("warm2","#e88c36",7,1.14),m.ember=Oe("ember","#ff6822",7,1.25),m.candle=Oe("candle","#ffe26a",7,1.2),m.face=Oe("face","#faeca8",13,1.1),m.bell=re("bellm",["#745012","#b88220","#f0c43e","#fff28c"],{noise:.02}),m.stain1=Oe("stain1","#ffba34",13,1.16),m.stain2=Oe("stain2","#ea4232",13,1.12),m.stain3=Oe("stain3","#46aaf2",13,1.12),m.dog=re("dog",["#804612","#b26216","#e0902e","#f6b856"],{noise:.02}),m.dogw=re("dogw",["#9090ae","#cacae2","#f0f0ff","#ffffff"],{noise:.02}),m.coal=re("coal",["#08081e","#14142e","#242444"],{noise:.02}),m.carrot=re("carrot",["#842e0a","#ca6012","#f69222","#ffba56"],{noise:.02}),m.foam=re("foam",["#90807e","#d0c0ac","#f8eee0","#ffffff"],{noise:.02}),m.mug=re("mug",["#2e160a","#522c12","#92562a","#d08a4e"],{noise:.02}),m.gblue=re("gblue",["#1e2e82","#304cbc","#5078e8","#90b4ff"],{noise:.02}),m.gpur=re("gpur",["#401c62","#7230a0","#a858d2","#de98f6"],{noise:.02})}O_();var Br=n=>Oe("glowwin"+n,"#ffc234",n,1.24),B_=n=>Oe("glowwinC"+n,"#ffea8c",n,1.34),Yo=n=>Oe("glowbulb"+n,"#ffd650",n,1.22),k_=n=>Oe("glowbulbB"+n,"#fff6ae",n,1.2);function As(n,t,e,i,s,r="front",o="wreath"){let l=r==="left"||r==="right",c=r==="front"||r==="left"?-1:1;for(let d=0;d<12;d++){let f=d/12*Math.PI*2,h=l?[t,e+Math.cos(f)*s,i+Math.sin(f)*s]:[t+Math.cos(f)*s,e,i+Math.sin(f)*s];n.add(gt(h,s*.34,8),m.green,o)}let u=l?[t+c*.6,e,i-s*.92]:[t,e+c*.6,i-s*.92],p=l?[.8,s*1.05,s*.62]:[s*1.05,.8,s*.62];n.add(F(u,p),m.redS,o)}function xe(n,t,e,i,s,r,o,a,l={}){let{planter:c=!0,shutters:u=!1}=l,p=t==="left"||t==="right",d=t==="front"||t==="left"?-1:1,f=(_,g,x)=>p?[e+d*g,_,x]:[_,e+d*g,x],h=(_,g,x)=>p?[g,_,x]:[_,g,x];if(n.add(F(f(i,.55,s),h(r+2.6,1.4,o+2.6)),m.timber,"win"),n.add(F(f(i,1.05,s),h(r,.7,o)),Br(a),"win"),n.add(F(f(i,1.25,s-o*.06),h(r*.66,.5,o*.66)),B_(a),"win"),n.add(F(f(i,1.5,s),h(.85,.6,o+.2)),m.timber,"win"),n.add(F(f(i,1.5,s),h(r+.2,.6,.85)),m.timber,"win"),n.add(F(f(i,1.4,s+o/2+1.4),h(r+2.8,1.6,.95)),m.snowrim,"rsnow"),u)for(let _ of[-1,1])n.add(F(f(i+_*(r/2+2.2),.9,s),h(2.2,.9,o+1.2)),m.green,"shut");if(c){n.add(F(f(i,2.1,s-o/2-1.5),h(r+1.8,2.2,1.7)),m.wood,"plant"),n.add(F(f(i,2.1,s-o/2-.5),h(r+1.6,2.3,.85)),m.snowrim,"rsnow");for(let _=0;_<3;_++)n.add(gt(f(i-r/3+_*r/3,2.5,s-o/2-.3),1.1,8),m.green,"plant");n.add(gt(f(i+(ze()-.5)*r*.5,3.2,s-o/2-.1),.5,6),m.redS,"plant")}}function Xo(n,t,e){t.forEach((i,s)=>{n.add(gt(i,.88,8),s%3===0?k_(e):Yo(e),"bulbs")})}function dp(n,t={}){let e=t.hw??25,i=t.d??34,s=i/2,r=t.wh??33,o=t.rise??23,a=!!t.brick,l=t.gi??1,c=4.6,u=4.2,p=a?m.brick:m.plaster,d=3.2,f=d+r,h=f+o,_=o/e,g=L=>h-Math.abs(L)*_;if(n.add(F([0,0,d/2],[2*e+2.4,i+2.4,d]),m.stone,"found"),n.add(En([[-e,d],[e,d],[e,f],[0,h-.4],[-e,f]],-s,s),p,"wall"),a)for(let L of[-1,1])for(let q of[-1,1])n.add(F([L*e,q*s,d+r/2],[2.4,2.4,r]),m.stone,"quoin");else{for(let L of[-s,s]){let q=L<0?-1:1,W=L+q*.45;for(let G of[-e,-e*.5,0,e*.5,e]){let it=G===0?h-d-.8:Math.abs(G)<e?g(G)-d-.6:r;n.add(F([G,W,d+it/2],[1.7,.9,it]),m.timber,"beam")}for(let G of[d+.5,d+r*.5,f-.5])n.add(F([0,W,G],[2*e+.8,.9,1.7]),m.timber,"beam");for(let G of[-1,1])n.add(Et([G*e*.5,W,d+r*.5],[G*e,W,f],.78,.78,6),m.timber,"beam"),n.add(Et([G*e*.5,W,d+r*.5],[G*e*.14,W,d+.8],.78,.78,6),m.timber,"beam")}for(let L of[-e,e]){let q=L<0?-1:1,W=L+q*.45;for(let G of[-s,-s*.33,s*.33,s])n.add(F([W,G,d+r/2],[.9,1.7,r]),m.timber,"beam");for(let G of[d+.5,d+r*.5,f-.5])n.add(F([W,0,G],[.9,i+.8,1.7]),m.timber,"beam");for(let G of[-1,1])n.add(Et([W,G*s*.33,d+r*.5],[W,G*s,f],.75,.75,6),m.timber,"beam")}}let x=7.4,S=9;n.add(F([0,-s-1.5,1],[10.6,3.2,2]),m.stone,"found"),n.add(F([0,-s-.5,d+7.6],[8.8,1.4,15.2]),m.woodd,"door"),n.add(F([0,-s-1.3,d+7.4],[6.6,.7,13.4]),m.wood,"door"),n.add(gt([2,-s-1.9,d+6.8],.65,8),m.gold,"door"),n.add(F([0,-s-2.3,d+15.8],[10.8,3.8,1.3]),m.woodd,"door"),n.add(F([0,-s-2.3,d+16.9],[11.2,4.2,1.2]),m.snowrim,"rsnow"),As(n,0,-s-2,d+10.6,2.4,"front","wreath"),n.add(F([-5.8,-s-1.8,d+12.2],[1.5,1.5,2.4]),Yo(l),"bulbs");for(let L of[-e*.62,e*.62])xe(n,"front",-s,L,d+9.4,x,S,l,{planter:!0,shutters:a});for(let L of[-e*.46,e*.46])xe(n,"front",-s,L,d+24.4,x*.88,S*.86,l,{planter:!a,shutters:a});xe(n,"front",-s,0,f+o*.38,6.8,8.2,l,{planter:!1});for(let L of[-e*.54,e*.54])xe(n,"back",s,L,d+9.4,x,S,l,{planter:!0,shutters:a}),xe(n,"back",s,L,d+24.4,x*.86,S*.84,l,{planter:!1,shutters:a});xe(n,"back",s,0,f+o*.38,6.4,7.6,l,{planter:!1});for(let[L,q]of[["left",-e],["right",e]])for(let W of[-s*.48,s*.48])xe(n,L,q,W,d+9.4,6.6,8.6,l,{planter:!0,shutters:a}),xe(n,L,q,W,d+24.4,6.2,8,l,{planter:!1,shutters:a});let A=a?m.terracotta:l%2===0?m.slate:m.shingleWood,w=e+c,M=g(w),y=-s-u,v=s+u,b=Math.max(e*.65,w-1.5),I=g(b);for(let L of[-1,1]){n.add(Jn([0,h+.6],[L*w,M+.6],y,v,2.5,0),A,"roof"),n.add(Jn([0,h+.65],[L*b,I+.65],y+1,v-1,1.85,1.65),m.roofSnow,"rsnow");let q=L*w*.75,W=g(Math.abs(q))+2.35;n.add(F([q,0,W],[1.05,v-y-3.2,1.15]),m.timber,"beam")}if(n.add(_t([0,0,h+1.95],1.4,1.4,v-y-1.8,10,[Math.PI/2,0,0]),m.roofSnow,"rsnow"),i>=31){let L=t.chimLeft?1:-1,q=L*e*.46,W=g(Math.abs(q))+1.4;n.add(F([q+L*1.4,-s*.12,W],[e*.48,6.4,5.4]),p,"wall"),n.add(F([q+L*(e*.24+1.55),-s*.12,W+.2],[.7,3,3.4]),Br(l),"win");for(let G of[-1,1])n.add(F([q+L*1.6,-s*.12+G*2,W+3.4],[e*.56,4.4,.9],[-G*.48,0,0]),A,"roof"),n.add(F([q+L*1.5,-s*.12+G*1.85,W+4],[e*.48,3.6,.65],[-G*.48,0,0]),m.roofSnow,"rsnow")}for(let[L,q]of[[y-.5,-1],[v+.5,1]]){let W=[];for(let G of[-1,1])for(let it=0;it<=6;it++){let K=G*w*it/6;W.push([K,L,g(K)+.2])}q<0?Xo(n,W,t.bulbGi??6):Xo(n,W.filter((G,it)=>it%2===0),t.bulbGi??6)}for(let L of[-1,1])for(let q=0;q<7;q++)if(ze()<.72){let W=-s+q*i/6;n.add(Et([L*w,W,M-.8],[L*w,W,M-Ue(3,7.2)],.52,.05,6),m.icicle,"ice")}let E=e*(t.chimLeft?-.44:.44),P=s*.25,O=h+12.5,B=g(E)-4;return n.add(F([E,P,(B+O)/2],[7.2,7.2,O-B]),m.brick,"chim"),n.add(F([E,P,O-.5],[8.6,8.6,1.5]),m.stone,"chim"),n.add(F([E,P,O+.45],[5.2,5.2,.8]),m.dark,"chim"),n.add(F([E,P,O+.8],[8.8,8.8,1.2]),m.snowrim,"rsnow"),{chimney:[E,P,O+2.4],hw:e,hd:s,zR:h}}var qo=[{name:"Gl\xFChwein & Spiced Cider",stripeA:"red",stripeB:"cream",msg:"Steaming Gl\xFChwein & spiced hot cider!"},{name:"Raclette & Fondue Hut",stripeA:"burgundy",stripeB:"gold",msg:"Melted alpine Raclette over warm bread!"},{name:"Bratwurst & Pretzel Grill",stripeA:"red",stripeB:"cream",msg:"Sizzling N\xFCrnberg sausages & warm pretzels!"},{name:"Roasted Chestnuts",stripeA:"burgundy",stripeB:"gold",msg:"Hot roasted chestnuts in paper cones!"},{name:"Lebkuchen Gingerbread",stripeA:"burgundy",stripeB:"cream",msg:"Warm honey Lebkuchen & frosted hearts!"},{name:"Stollen & Marzipan",stripeA:"red",stripeB:"cream",msg:"Dresdner Christstollen & almond marzipan!"},{name:"Candied Almonds & Cr\xEApes",stripeA:"green",stripeB:"cream",msg:"Cinnamon roasted almonds & sweet cr\xEApes!"},{name:"Hot Spiced Apple Punch",stripeA:"red",stripeB:"gold",msg:"Cinnamon apple Kinderpunsch & cloves!"},{name:"Hand-Carved Wooden Toys",stripeA:"green",stripeB:"cream",msg:"Erzgebirge wooden trains & rocking horses!"},{name:"Nutcrackers & Music Boxes",stripeA:"burgundy",stripeB:"cream",msg:"Hand-painted nutcrackers & Swiss music boxes!"},{name:"Beeswax Candles & Lanterns",stripeA:"green",stripeB:"gold",msg:"Golden beeswax candles & brass star lanterns!"},{name:"Alpine Wool & Mittens",stripeA:"red",stripeB:"cream",msg:"Hand-knitted wool scarves, hats & mittens!"},{name:"Blown Glass Baubles",stripeA:"green",stripeB:"cream",msg:"Hand-blown silvered glass tree ornaments!"},{name:"Pine Wreaths & Mistletoe",stripeA:"green",stripeB:"gold",msg:"Fresh fir Advent wreaths & red ribbons!"},{name:"Church-Steps Choir Cocoa",stripeA:"burgundy",stripeB:"cream",msg:"Whipped-cream hot cocoa by the church steps!"},{name:"Rinkside Waffles & Cocoa",stripeA:"red",stripeB:"cream",msg:"Crisp Belgian waffles & hot chocolate by the ice!"}];function fp(n,t={}){let s=t.gi??7,r=t.theme??0,o=qo[r%qo.length],a=Yo(s),l=23;n.add(F([0,0,.8],[32+2.2,16+2.2,1.6]),m.woodd,"base"),n.add(F([0,0,.45],[32+3.4,16+3.4,.9]),m.snowrim,"rsnow");for(let y of[-1,1]){for(let v of[-1,1])n.add(F([y*15,v*7,1.4+l/2],[2.1,2.1,l]),m.wood,"post");n.add(F([y*(16-.9),.5,6.2],[1.4,16-2.4,9.6]),m.woodd,"wall"),n.add(F([y*(16-.9),0,l+.6],[1.8,16,1.8]),m.wood,"post"),n.add(Et([y*(16-1.4),-7,l-5],[y*10,-7,l+.4],.7,.7,6),m.wood,"post")}n.add(F([0,-7,l+.6],[32,1.8,1.8]),m.wood,"post"),n.add(F([0,7,l+.6],[32,1.8,1.8]),m.wood,"post"),n.add(F([0,8-.9,1.4+l/2],[30,1.6,l]),m.wood,"wall"),n.add(F([0,6,l*.58],[32-4.4,.9,l*.5]),m.warm,"back"),n.add(F([0,8-2.4,l*.6],[32-8.8,.7,l*.34]),m.warm2,"back");for(let y of[-10,0,10])n.add(F([y,8+.1,1.4+l/2],[1.4,.8,l]),m.woodd,"post");n.add(F([0,8+.1,12],[32-1.5,.8,1.4]),m.woodd,"post"),xe(n,"back",8+.1,0,16.5,7,6,s,{planter:!1,shutters:!0});for(let y=0;y<4;y++)n.add(_t([-8+y%2*2.2,8+2.2,2.4+Math.floor(y/2)*1.8],1.1,1.1,5.2,10,[0,Math.PI/2,0]),m.wood,"goods");n.add(F([8.5,8+2.4,4],[5.4,4.2,5.4]),m.wood,"goods"),n.add(F([8.5,8+2.4,7],[5.6,4.4,.8]),m.snowrim,"rsnow"),n.add(F([0,-8+2.6,6],[32-1.6,5,9.4]),m.wood,"counter"),n.add(F([0,-8+2.6,11.1],[32,5.8,1.2]),m.cream,"counter");let c=null;if(r===0){n.add(_t([-6.5,-8+2.6,14.2],3.8,3.4,4.6,14),m.copper,"goods"),n.add(_t([-6.5,-8+2.6,16.5],3.1,3.1,.6,14),m.ember,"goods");for(let y=0;y<5;y++){let v=0+y*3;n.add(_t([v,-8+2.4,13.3],1.1,1.2,2.6,10),y%2?m.redS:m.mug,"goods"),n.add(_t([v,-8+2.4,14.7],1,1,.6,10),m.foam,"goods")}for(let y of[-8,0,8])n.add(_t([y,8-3.6,14.2],2.6,2.6,5,12,[Math.PI/2,0,0]),m.wood,"goods");c=[-6.5,-8+2.6,17.5]}else if(r===1){for(let y of[-9.5,0,9.5])n.add(gt([y-1,-8-1.4,l-6.8],1.45,10),m.orange,"heart"),n.add(gt([y+1,-8-1.4,l-6.8],1.45,10),m.orange,"heart"),n.add(Et([y,-8-1.4,l-9.8],[y,-8-1.4,l-6.4],.12,2.2,6),m.orange,"heart"),n.add(gt([y,-8-2.2,l-7.3],.6,6),m.cream,"heart");for(let y=0;y<5;y++){let v=-10+y*5;n.add(F([v,-8+2.6,13.4],[3.4,3,2.8]),m.orange,"goods"),n.add(F([v,-8+2.6,15],[3.6,3.2,.9]),m.cream,"goods"),n.add(gt([v,-8+2.6,15.8],.65,6),m.redS,"goods")}}else if(r===2){let y=[m.redS,m.gold1,m.gblue,m.gpur,m.green,m.gold];for(let v=0;v<5;v++){let b=-10+v*5;n.add(F([b,-8+2.6,13.6],[3.2,3,3.2]),y[v%y.length],"goods"),n.add(F([b,-8+2.6,13.6],[3.4,.7,3.4]),m.gold,"goods")}for(let v of[-1,1]){let b=v*12;n.add(_t([b,-8+2.2,13.8],1.2,1.2,3.8,10),m.redS,"goods"),n.add(gt([b,-8+2.2,16.4],1.2,10),m.skin,"goods"),n.add(_t([b,-8+2.2,18],1.1,1.3,1.8,10),m.dark,"goods")}for(let v=0;v<5;v++){let b=-10+v*5;n.add(gt([b,-8-1.2,l-6.8],1.35,10),[m.redS,m.gold1,m.gem1,m.gem2,m.redS][v],"heart")}}else if(r===3){for(let y of[-9,0,9])As(n,y,8-2.6,15.6,3.2,"front","wreath");for(let y=0;y<6;y++){let v=-10+y*4,b=2.4+y%3*1.1;n.add(_t([v,-8+2.6,11.9+b/2],.9,.9,b,10),y%2?m.cream:m.redS,"goods"),n.add(gt([v,-8+2.6,12.4+b],.62,6),m.candle,"bulbs")}}else{n.add(_t([-6,-8+2.6,13.9],3.2,4,3.8,12),m.iron,"goods"),n.add(gt([-6,-8+2.6,16],3,10,[1,1,.5]),m.ember,"bulbs");for(let y=0;y<4;y++){let v=1.2+y*3.6;n.add(_t([v,-8+2.6,13.2],1.5,1.8,2.6,10),m.wood,"goods"),n.add(gt([v,-8+2.6,14.7],1.5,8,[1,1,.6]),m.orange,"goods")}c=[-6,-8+2.6,17.2]}let u=m[o.stripeA]??m.red,p=m[o.stripeB]??m.cream,d=8,f=32/d;for(let y=0;y<d;y++){let v=-16+f*(y+.5);n.add(F([v,-8-1.6,l-1.2],[f+.1,5.4,1.1],[.42,0,0]),y%2?p:u,"awn")}let h=l+1.4,_=8.4,g=h+_,x=3.2,S=3.2,A=_/16,w=16+x,M=g-w*A;n.add(En([[-16,h],[16,h],[0,g-.4]],-8,8),m.woodd,"wall");for(let y of[-1,1])n.add(Jn([0,g+.4],[y*w,M+.4],-8-S,8+S,2,0),m.roof,"roof"),n.add(Jn([0,g+.4],[y*(w+.4),M+.1],-8-S-.3,8+S+.3,1.8,1.7),m.snow,"rsnow");n.add(_t([0,0,g+1.8],1.6,1.6,(8+S)*2+.6,10,[Math.PI/2,0,0]),m.snowrim,"rsnow");for(let y=0;y<=12;y++){let v=-16+y*16*2/12,b=Math.sin(y/12*Math.PI*3)*.8;n.add(gt([v,-12,l-2.8+b],1.55,8,[1.2,.9,.9]),m.green,"garl"),y%2===0&&n.add(gt([v,-8-4.7,l-3.8+b],.8,6),a,"bulbs")}return n.add(F([-1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,.45]),m.redS,"bow"),n.add(F([1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,-.45]),m.redS,"bow"),n.add(gt([0,-8-4.8,l-2.6],1,8),m.redS,"bow"),n.add(F([-16-1.4,-8+.5,l-4.2],[2,2,3]),m.lamp,"lantern"),n.add(F([-16-1.4,-8+.5,l-2.4],[2.4,2.4,.7]),m.iron,"lantern"),n.add(F([16+3.8,-8-.5,6.8],[5.8,1.2,10.6],[0,0,.14]),m.dark,"board"),n.add(F([16+3.8,-8-1.2,8.4],[4,.4,.55],[0,0,.14]),m.chalk,"board"),n.add(F([16+3.8,-8-1.2,6.5],[3,.4,.55],[0,0,.14]),m.chalk,"board"),{steam:c,topL:[-16,-8,h],topR:[16,-8,h]}}function pp(n){n.add(F([0,0,2],[26+3.6,26+3.6,4]),m.stone,"foot"),n.add(F([0,0,4+56/2],[26,26,56]),m.stonel,"tower");for(let S of[22,37,58.5])n.add(F([0,0,S],[26+2.2,26+2.2,1.8]),m.stone,"course");for(let S of[-1,1])for(let A of[-1,1])n.add(F([S*13,A*13,60/2],[3,3,58]),m.stone,"quoin");let r=47.5,o=(S,A,w)=>{n.add(_t(S,7.6,7.6,1.6,24,A),m.gold,"clock");let M=A[0]!==0?[S[0],S[1]-.6,S[2]]:[S[0]+(S[0]<0?-.6:.6),S[1],S[2]];if(n.add(_t(M,6.5,6.5,1.2,24,A),m.face,"clock"),w)for(let y=0;y<12;y++){let v=y/12*Math.PI*2,b=y%3===0?5.1:5.3,I=y%3===0?.85:.48;n.add(F([Math.sin(v)*b,M[1]-.7,r+Math.cos(v)*b],[I,.4,I]),m.dark,"clock")}};o([0,-13-.7,r],[Math.PI/2,0,0],!0),o([-13-.7,0,r],[0,Math.PI/2,0],!1),o([13+.7,0,r],[0,Math.PI/2,0],!1);for(let S of[-1,1])n.add(F([S*(13+1.9),0,r+1.6],[.4,.8,3.8]),m.dark,"clock"),n.add(F([S*(13+1.9),1.3,r],[.4,3,.8]),m.dark,"clock");n.add(F([0,-15,1.2],[13,4.4,2.4]),m.stone,"foot"),n.add(F([0,-13-.5,13.5],[10.4,1.8,19.4]),m.stone,"door"),n.add(En([[-5.2,23.2],[5.2,23.2],[0,29.8]],-13-1.4,-13+.4),m.stone,"door"),n.add(F([0,-13-1.1,11.8],[7.2,.9,15]),m.woodd,"door"),As(n,0,-13-1.8,14.8,2.5,"front","wreath");for(let S of[-1,1])n.add(F([S*7.8,-13-1.6,16],[2,2,3.2]),m.lamp,"lantern"),n.add(F([S*7.8,-13-1.6,17.9],[2.5,2.5,.8]),m.iron,"lantern");n.add(_t([0,-13-.7,33.2],4.2,4.2,1.2,18,[Math.PI/2,0,0]),m.stone,"stain"),n.add(_t([0,-13-1.1,33.2],3.3,3.3,.9,18,[Math.PI/2,0,0]),m.stain1,"stain"),n.add(_t([0,-13-1.4,33.2],1.6,1.6,.7,14,[Math.PI/2,0,0]),m.stain2,"stain"),n.add(F([0,0,60+.8],[26+1.4,26+1.4,1.6]),m.stone,"course");for(let S of[-1,1])for(let A of[-1,1])n.add(F([S*11,A*11,60+21/2],[4,4,21]),m.stonel,"belfry"),n.add(F([S*(13-4.2),A*(13-1.8),81-2.8],[2.4,3.4,2.6]),m.stone,"belfry"),n.add(F([S*(13-1.8),A*(13-4.2),81-2.8],[3.4,2.4,2.6]),m.stone,"belfry");n.add(F([0,-13+1.8,80],[26,3.4,2]),m.stone,"course"),n.add(F([0,13-1.8,80],[26,3.4,2]),m.stone,"course"),n.add(F([-13+1.8,0,80],[3.4,26,2]),m.stone,"course"),n.add(F([13-1.8,0,80],[3.4,26,2]),m.stone,"course"),n.add(F([0,0,81-2.6],[22,2,2]),m.woodd,"belfry"),n.add(gt([0,0,81-1.5],1.5,8),m.face,"lantern"),n.add(F([0,0,81+1.4],[26+3.4,26+3.4,2.8]),m.stone,"cornice"),n.add(F([0,0,81+3.2],[26+3.6,26+3.6,1.4]),m.snowrim,"rsnow"),n.add(F([0,0,81+5.6],[26-1.2,26-1.2,5.2]),m.stonel,"bellcap");let a=81+8.2,l=52;n.add(_t([0,0,a+l/2],13*1.34,.45,l,4,[0,0,Math.PI/4]),m.slate,"spire"),n.add(_t([0,0,a+4.8],13*1.39,13*1.13,9.6,4,[0,0,Math.PI/4]),m.snow,"rsnow"),n.add(_t([0,0,a+l-5.5],4.2,.52,11,4,[0,0,Math.PI/4]),m.snowrim,"rsnow");for(let[S,A]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let w=S*11.4,M=A*(13-1.6);n.add(Et([w,M,a],[w,M,a+8.5],1.8,.2,6),m.slate,"pin"),n.add(gt([w,M,a+9],1,8),m.gold,"pin")}let c=a+l;n.add(F([0,0,c+4.4],[1.4,1.4,8.8]),m.gstar,"cross"),n.add(F([0,0,c+6.6],[5.8,1.4,1.4]),m.gstar,"cross");let u=16.5,p=12,d=63,f=32,h=20;n.add(F([0,(p+d)/2,2],[u*2+2.4,d-p+2.4,4]),m.stone,"foot"),n.add(En([[-u,4],[u,4],[u,4+f],[0,4+f+h-.5],[-u,4+f]],p,d),m.stonel,"nave");for(let S of[-1,1]){for(let A=0;A<3;A++){let w=p+10+A*15;n.add(F([S*(u+.5),w,18.5],[1.2,5,14.5]),m.stain1+A%3,"stain"),n.add(F([S*(u+1.1),w,18.5],[.5,.85,14.5]),m.woodd,"stain"),n.add(F([S*(u+1.1),w,22],[.5,5.2,.85]),m.woodd,"stain")}for(let A=0;A<4;A++){let w=p+3+A*14.5;n.add(F([S*(u+1.4),w,16.5],[2.8,2.8,26]),m.stone,"butt"),n.add(F([S*(u+1.4),w,30.2],[3,3,1.2]),m.snowrim,"rsnow")}}let _=h/u,g=u+3.8,x=4+f+h-g*_;for(let S of[-1,1])n.add(Jn([0,4+f+h+.4],[S*g,x+.4],p-.5,d+3.2,2.4,0),m.slate,"roof"),n.add(Jn([0,4+f+h+.4],[S*(g+.4),x+.1],p-.5,d+3.6,2,1.9),m.snow,"rsnow");return n.add(_t([0,(p+d)/2+1.5,4+f+h+2],1.8,1.8,d-p+4.4,12,[Math.PI/2,0,0]),m.snowrim,"rsnow"),n.add(_t([0,d+2,4+(f-4)/2],13.5,13.5,f-4,14),m.stonel,"apse"),n.add(Et([0,d+2,4+f-4],[0,d+2,4+f+12],15.2,.4,14),m.slate,"roof"),n.add(Et([0,d+2,4+f-1.2],[0,d+2,4+f+12.6],12.6,.5,14),m.snow,"rsnow"),n.add(F([0,d+15.4,18.5],[4.6,1.2,12.5]),m.stain1,"stain"),{bellLocal:[0,0,81-3.6],clockLocal:[0,-13-2.15,r],spireTop:[0,0,c+6]}}function _u(n,t={}){let e=t.H??130,i=t.R??34,s=t.tiers??9,r=!!t.xmas,o=t.seed??3,a=(h=>()=>(h=h*16807%2147483647,h/2147483647))(o*977+13),l=e*.09,c=h=>i*(1-h*.86)+2.2;n.add(_t([0,0,l*.65],i*.11,i*.16,l*1.6,12),m.wood,"trunk");let u=[];for(let h=0;h<s;h++){let _=h/(s-1),g=l+_*e*.8,x=c(_),S=e*(r?.112:.132)*(1-_*.25),A=Math.round((r?10:8)+(1-_)*6),w=r?m.pine:h%2===0?m.spruceA:m.pine;n.add(Et([0,0,g-S*.82],[0,0,g+S*.7],x*(r?.8:.62),x*.18,12),w,"foliage");for(let M=0;M<A;M++){let y=M/A*Math.PI*2+h*.68+(a()-.5)*.24,v=x*(.9+a()*.18),b=[Math.cos(y)*v,Math.sin(y)*v,g-S*(.82+a()*.24)],I=[Math.cos(y)*x*.12,Math.sin(y)*x*.12,g+2],E=Math.max(1.9,x*(r?.22:.18));if(n.add(Et(I,b,E,E*(r?.24:.12),7),w,"foliage"),r)n.add(gt(b,E*.28,7,[1.1,1.1,.65]),w,"foliage");else for(let P of[-1,1]){let O=y+P*.34,B=[I[0]*.42+b[0]*.58,I[1]*.42+b[1]*.58,I[2]*.42+b[2]*.58],L=[B[0]+Math.cos(O)*v*.26,B[1]+Math.sin(O)*v*.26,b[2]-.6];n.add(Et(B,L,E*.52,E*.09,6),w,"foliage")}if(r?a()<.66:a()<.86){let P=[I[0]*.34+b[0]*.66,I[1]*.34+b[1]*.66,I[2]*.34+b[2]*.66+E*.46];n.add(gt(P,E*(r?.52:.58),9,[1.55,.88,.4],[0,.36,y]),m.snow,"rsnow")}u.push([b[0]*.89,b[1]*.89,b[2]+.7,y,_])}}if(n.add(Et([0,0,l+e*.74],[0,0,l+e*.99],5.2,.6,10),m.pine,"foliage"),n.add(Et([0,0,l+e*.85],[0,0,l+e*1],2.9,.4,10),m.snow,"rsnow"),!r){for(let h=0;h<8;h++){let _=u[Math.floor(a()*u.length)];n.add(gt([_[0],_[1],_[2]-1.8],1.5,8,[1,1,1.45]),m.wood,"cone")}return{top:l+e}}let p=190;for(let h=0;h<p;h++){let _=.04+h/p*.88,g=_*Math.PI*2*5.2,x=l+_*e*.78-2,S=c(_)*.91,A=-Math.abs(Math.sin(_*Math.PI*16))*1.1;n.add(gt([Math.cos(g)*S,Math.sin(g)*S,x+A],.92,8),h%4===0?m.gold2:m.gold1,"garland")}let d=[m.redS,m.gold1,m.gem1,m.gem2,m.redS,m.gstar,m.flake];for(let h=0;h<84;h++){let _=u[Math.floor(a()*u.length)],g=Math.hypot(_[0],_[1])+.6;n.add(gt([Math.cos(_[3])*g,Math.sin(_[3])*g,_[2]-.4],2.15,10),d[h%d.length],"bauble")}for(let h=0;h<76;h++){let _=u[Math.floor(a()*u.length)],g=_[3]+(a()-.5)*.22,x=Math.hypot(_[0],_[1])+.5,S=h%5===0?m.fairyR:h%2===0?m.gold1:m.gold2;n.add(gt([Math.cos(g)*x,Math.sin(g)*x,_[2]+.5],1,8),S,"bulbs")}for(let h=0;h<12;h++){let _=.14+h/12*.68,g=h*2.39996,x=c(_)*.93,S=l+_*e*.78-1.5,A=Math.cos(g)*x,w=Math.sin(g)*x;n.add(F([A,w,S],[4,1.4,2.2],[0,0,g+Math.PI/2]),m.redS,"bow"),n.add(gt([A,w,S],1.1,8),m.gold1,"bow")}let f=l+e;return n.add(_t([0,0,f+1.5],.9,.9,4,10),m.gold,"star"),n.add(lp(0,0,f+8.5,10.2,4.2,3.6),m.gstar,"star"),{top:f,starZ:f+9,surf:u}}function mp(n){let t=[m.redS,m.green,m.gblue,m.gpur,m.gold,m.orange];[[-26,-16,9.2,.3],[-10,-24,11,-.2],[10,-25,10,.5],[26,-15,10.6,.1],[29,8,8.6,.6],[14,24,9.4,-.3],[-12,24,9,.4],[-28,10,8.8,-.5],[-20,-30,7.6,.2],[20,-29,7.8,-.4]].forEach(([i,s,r,o],a)=>{let l=t[a%t.length],c=a%2===0?m.gold:m.cream,u=r/2;n.add(F([i,s,u],[r,r,r],[0,0,o]),l,"gift"+a),n.add(F([i,s,r-.3],[r+.8,r+.8,1.4],[0,0,o]),l,"gift"+a),n.add(F([i,s,u+.1],[r+.4,1.4,r+.5],[0,0,o]),c,"gift"+a),n.add(F([i,s,u+.1],[1.4,r+.4,r+.5],[0,0,o]),c,"gift"+a),n.add(gt([i-1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a),n.add(gt([i+1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a)})}function fi(n,t,e,i=7,s=6){let r=s+1,o=Zn(6,1),a=l=>[t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l,t[2]+(e[2]-t[2])*l-4*i*l*(1-l)];for(let l=0;l<r;l++){let c=a(l/r),u=a((l+1)/r);n.add(Et(c,u,.16,.16,5),m.iron,"wire",o),l>0&&n.add(gt([c[0],c[1],c[2]-.95],1.15,8),l%3?m.festoon:m.gold2,"bulbs")}}function gp(n){let o=27.349999999999998;n.add(gt([0,0,7.92],9,22,[1.02,1.02,.9]),m.snow,"body"),n.add(gt([0,0,19.18],6.5,20,[1,1,.96]),m.snow,"body"),n.add(gt([0,0,o],4.8,18),m.snow,"body"),n.add(_t([0,0,o+4.8*.8],5.8,5.8,.7,18,[.06,.1,0]),m.coal,"hat"),n.add(_t([.3,-.2,o+4.8*.8+4.3],3.3,3.6,8.2,16,[.06,.1,0]),m.coal,"hat"),n.add(_t([.1,-.1,o+4.8*.8+1.5],3.6,3.6,1.5,16,[.06,.1,0]),m.redS,"hat"),n.add(gt([2.8,-2.5,o+4.8*.8+1.8],.9,8),m.green,"hat"),n.add(gt([3.3,-2.9,o+4.8*.8+2.1],.55,6),m.redS,"hat"),n.add(Et([0,-4.8*.88,o-.3],[-.8,-4.8*.88-4.4,o-.9],1.15,.12,10),m.carrot,"nose");for(let a of[-1,1])n.add(gt([a*1.9,-4.8*.88,o+1.2],.58,8),m.coal,"face"),n.add(gt([a*2.5,-4.8*.82,o-.4],.75,8,[1.1,.5,.8]),m.blush,"body");for(let a=0;a<5;a++){let l=a/4-.5;n.add(gt([l*4,-4.8*.85,o-1.5+l*l*2.2],.42,6),m.coal,"face")}n.add(_t([0,0,19.18+6.5*.78],6.5*.86,6.5*.88,2.5,18),m.redS,"scarf"),n.add(_t([0,0,19.18+6.5*.78],6.5*.9,6.5*.9,.7,18),m.cream,"scarf"),n.add(Et([1.9,-6.5*.78,19.18+6.5*.65],[2.7,-6.5*.96,19.18-1.4],1.35,1.15,8),m.redS,"scarf");for(let a=0;a<3;a++)n.add(gt([0,-6.5*.97,19.18+1.2-a*2.4],.68,8),m.coal,"btn");for(let a of[-1,1])n.add(Et([a*6.5*.82,0,19.18+1],[a*(6.5+6.2),-.6,19.18+4.4],.55,.36,6),m.wood,"arm"),n.add(Et([a*(6.5+3.8),-.4,19.18+3.5],[a*(6.5+6.4),-.6,19.18+7.4],.32,.2,6),m.wood,"arm"),n.add(Et([a*(6.5+6.2),-.6,19.18+4.4],[a*(6.5+8.4),-.6,19.18+5.6],.32,.2,6),m.wood,"arm");return n.add(F([6.5+6.4,-1,19.18+2.2],[2.4,2.4,3.2]),m.lamp,"lantern"),n.add(F([6.5+6.4,-1,19.18+4],[2.8,2.8,.7]),m.iron,"lantern"),{top:o+9}}function xp(n){return n.add(_t([0,0,1.2],3.1,2.3,2.4,12),m.iron,"lamp"),n.add(_t([0,0,17.5],.95,.78,32.5,10),m.iron,"lamp"),n.add(F([0,0,32.2],[6.4,.85,.85]),m.iron,"lamp"),n.add(_t([0,0,34],2.9,2.9,1.2,10),m.iron,"lamp"),n.add(F([0,0,37.5],[4.2,4.2,6]),m.lamp,"lantern"),n.add(_t([0,0,41.4],3.3,.5,3,10),m.iron,"lamp"),n.add(gt([0,0,43.1],1.4,8,[1,1,.7]),m.snow,"rsnow"),As(n,0,-1.6,24.5,3,"front","wreath"),{top:[0,0,35.5]}}function pc(n){n.add(_t([0,0,6],5.2,5.2,12,16),m.wood,"barrel"),n.add(_t([0,0,2.6],5.5,5.5,.9,16),m.iron,"barrel"),n.add(_t([0,0,9.4],5.5,5.5,.9,16),m.iron,"barrel"),n.add(_t([0,0,12.2],4.8,4.8,.6,16),m.snow,"rsnow"),n.add(gt([0,0,13.3],3.8,12,[1,1,.48]),m.snow,"rsnow"),n.add(gt([0,0,14.3],2.4,10,[1,1,.7]),m.orange,"barrel")}function Zo(n){n.add(F([0,0,6.2],[20,5.2,1.4]),m.wood,"bench"),n.add(F([0,2.3,10.6],[20,1.2,5.8]),m.wood,"bench");for(let t of[-1,1])n.add(F([t*8.6,0,3.1],[1.6,4.4,6.2]),m.iron,"bench"),n.add(F([t*8.6,2.3,8.2],[1.6,1.4,10.6]),m.iron,"bench");n.add(F([0,0,7.2],[18.2,4.4,1]),m.snowrim,"rsnow"),n.add(F([0,2.3,13.8],[19.4,1.8,1.1]),m.snow,"rsnow")}function vp(n,t=18){for(let i of[-1,1])n.add(F([i*(t/2),0,24/2],[2.4,2.4,24]),m.wood,"post"),n.add(Et([i*(t/2-.8),0,24-5.5],[i*(t/2-4.8),0,24-.6],.7,.7,6),m.wood,"post"),n.add(F([i*(t/2),0,24+2.6],[2.4,2.4,3.4]),m.lamp,"lantern"),n.add(F([i*(t/2),0,24+4.7],[3,3,.9]),m.iron,"lantern");n.add(F([0,0,24],[t+4.4,2.8,2.2]),m.wood,"post"),n.add(F([0,0,24+1.6],[t+4.8,3.2,1.5]),m.snowrim,"rsnow");for(let i of[-1.5,1.5]){for(let s=0;s<=8;s++){let r=-t/2+s*t/8,o=Math.sin(s/8*Math.PI)*1.4;n.add(gt([r,i,24-1.4-o],1.6,8,[1.2,.9,.9]),m.green,"garl"),s%2===0&&n.add(gt([r,i*1.4,24-2.3-o],.82,6),m.festoon,"bulbs")}n.add(F([0,i*1.35,23],[3.6,1,2.2]),m.redS,"bow")}}function kr(n,t=0,e=!1){let i=new n,s=(h=>()=>(h=h*16807%2147483647,h/2147483647))(t*1777+53);if(t===2){i.add(Et([0,0,0],[.025,-.015,.34],.052,.033,7),m.wood,1),i.add(Et([.025,-.015,.32],[-.02,.02,.88],.032,.01,6),m.wood,1),i.add(Et([.01,-.005,.54],[.11,-.06,.84],.02,.007,5),m.wood,1);let h=6;for(let _=0;_<h;_++){let g=_/(h-1),x=.28+g*.58,S=(.31*(1-g*.58)+.04)*(.88+s()*.24),A=.02*Math.sin(_*1.9),w=-.015*Math.cos(_*1.6);i.add(Et([A,w,x-.05],[A,w,x+.08],S*.58,S*.16,7),m.pineOlive,1);let M=5+_%2;for(let y=0;y<M;y++){if(_<3&&y===1&&s()<.45)continue;let v=y/M*Math.PI*2+_*1.2+(s()-.5)*.45,b=S*(.8+s()*.34),I=.06*(1-g*.5),E=[A+Math.cos(v)*.025,w+Math.sin(v)*.025,x+.02],P=[A+Math.cos(v)*b*.55,w+Math.sin(v)*b*.55,x-I*.5],O=[A+Math.cos(v)*b,w+Math.sin(v)*b,x-I+.025],B=Math.max(.028,S*.24);if(e){i.add(Et(E,O,B*.92,.012,3),m.pineOlive,1),s()<.52&&i.add(Et([P[0],P[1],P[2]+B*.6],O,B*.54,.008,3),m.roofSnow,1);continue}i.add(Et(E,P,B*.72,B*.95,6),m.pineOlive,1),i.add(Et(P,O,B*.95,.01,6),m.pineOlive,1),s()<.52&&i.add(Et([P[0]*.85,P[1]*.85,P[2]+B*.42],[O[0]*.92,O[1]*.92,O[2]+.018],B*.58,.008,5),m.roofSnow,1)}}return i.add(Et([-.02,.02,.82],[-.025,.025,.99],.085,.01,7),m.pineOlive,1),i.add(Et([.09,-.05,.76],[.12,-.07,.91],.068,.01,6),m.pineOlive,1),i.add(Et([-.02,.02,.89],[-.025,.025,.99],.048,.008,6),m.roofSnow,1),i.geometry()}let r=t===0,o=t===1,a=r?m.spruceDark:o?m.firBlue:m.spruceC,l=r?8:o?7:5,c=r?.23:o?.28:.39,u=r?.17:o?.12:.07,p=r?.7:o?.72:.76,d=r?.48:o?.94:.68,f=o?.72:.48;i.add(Et([0,0,0],[0,0,.9],r?.044:.05,.011,7),m.woodd,1);for(let h=0;h<l;h++){let _=h/(l-1),g=u+_*p,x=r?Math.pow(1-_*.82,1.12):1-_*.76,S=c*x+.022,A=(r?.155:.12)*(1-_*.35);i.add(Et([0,0,g-A*.75],[0,0,g+.085],S*.74,S*.18,7),a,1),o&&_>.25&&i.add(Et([0,0,g-A*.35],[0,0,g+.1],S*.68,S*.16,7),m.roofSnow,1);let w=Math.round((r?6:5)+(1-_)*3);for(let M=0;M<w;M++){let y=M/w*Math.PI*2+h*.92+(s()-.5)*.38,v=S*(.82+s()*.3),b=[Math.cos(y)*v,Math.sin(y)*v,g-A*(.7+s()*.38)],I=[Math.cos(y)*S*.12,Math.sin(y)*S*.12,g+.025],E=Math.max(.03,S*.26);if(i.add(Et(I,b,E,E*.36,e?3:6),a,1),s()<d){let P=[I[0]*.3+b[0]*.7,I[1]*.3+b[1]*.7,I[2]*.3+b[2]*.7+E*.52];if(e){i.add(Et(P,b,E*f,.009,3),m.roofSnow,1);continue}i.add(gt(P,E*f,6,[1.42,.92,o?.56:.4],[0,.32,y]),m.roofSnow,1)}}}return i.add(Et([0,0,.8],[0,0,1.03],.068,.007,7),a,1),(o||!r)&&i.add(Et([0,0,.86],[0,0,1.02],o?.056:.038,.007,6),m.roofSnow,1),i.geometry()}function yu(n,t=!1){let e=new n,i=[[[0,0,0],[.03,-.02,.48],[.09,-.05,.98],.038],[[-.03,.02,0],[-.08,.06,.42],[-.19,.13,.86],.03],[[.02,.03,0],[.07,.09,.38],[.16,.18,.78],.026]];for(let[r,o,a,l]of i){e.add(Et(r,o,l,l*.66,7),m.birch,1),e.add(Et(o,a,l*.64,l*.2,6),m.birch,1);for(let c of t?[]:[.28,.58,.85]){let u=r[0]+(o[0]-r[0])*c,p=r[1]+(o[1]-r[1])*c,d=r[2]+(o[2]-r[2])*c;e.add(_t([u,p,d],l*(1-c*.28)*1.03,l*(1-c*.28)*1.02,.022,7),m.woodd,1)}}let s=[[[.03,-.02,.48],[.24,.09,.76]],[[.06,-.03,.65],[-.07,-.22,.9]],[[.07,-.04,.75],[.22,-.14,.96]],[[-.08,.06,.44],[-.26,.18,.74]],[[-.13,.09,.64],[-.04,.25,.85]],[[.07,.09,.4],[.24,.22,.68]]];for(let[r,o]of s){e.add(Et(r,o,.016,.006,5),m.birch,1);let a=[(r[0]+o[0])*.5,(r[1]+o[1])*.5,(r[2]+o[2])*.5+.016];t||e.add(gt(a,.038,6,[1.6,.9,.45]),m.roofSnow,1)}return e.geometry()}function Mu(n,t=!1){let e=new n,i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(9137);e.add(Et([0,0,0],[.01,-.01,.96],.046,.009,7),m.woodd,1);let s=6;for(let r=0;r<s;r++){let o=r/(s-1),a=.22+o*.66,l=.27*(1-o*.7)+.03,c=5;for(let u=0;u<c;u++){let p=u/c*Math.PI*2+r*1.05+(i()-.5)*.4,d=l*(.8+i()*.35),f=[Math.cos(p)*d,Math.sin(p)*d,a+.02-.05*(1-o)];e.add(Et([0,0,a],f,.019,.006,5),m.larchWinter,1);let h=[f[0]*.76,f[1]*.76,f[2]+.012];if(t){e.add(Et(h,[...f.slice(0,2),f[2]+.025],l*.23,.014,4),i()<.58?m.roofSnow:m.larchWinter,1);continue}e.add(gt(h,Math.max(.036,l*.22),6,[1.45,.95,.36],[0,.1,p]),m.larchWinter,1),i()<.58&&e.add(gt([h[0],h[1],h[2]+.018],Math.max(.028,l*.17),5,[1.3,.85,.28],[0,.1,p]),m.roofSnow,1)}}return e.geometry()}function _p(n){let t=new n,e=[[[0,0,.24],.52,[1.3,.92,.74],[.14,-.18,.4]],[[.42,.22,.16],.36,[1.15,1.05,.64],[-.16,.22,1.3]],[[-.38,.24,.14],.31,[1.22,.88,.58],[.2,.12,2.4]]];for(let[i,s,r,o]of e)t.add(gt(i,s,6,r,o),m.stone,1),t.add(gt([i[0]-.03,i[1]-.02,i[2]+s*r[2]*.54],s*.86,7,[r[0]*.94,r[1]*.94,.36],o),m.roofSnow,1);return t.geometry()}function yp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*733+19);[[0,0,3.2*t,5.4*t,[1.25,.95,.72]],[4.4*t,2.2*t,2.1*t,3.6*t,[1.1,1.2,.68]],[-3.6*t,2.6*t,1.8*t,3*t,[1.2,.9,.62]]].forEach(([r,o,a,l,c])=>{let u=[i()*.3,i()*.3,i()*3.14];n.add(gt([r,o,a*.55],l,7,c,u),m.stone,"rock"),n.add(gt([r-.3*t,o-.2*t,a*.55+l*c[2]*.52],l*.84,8,[c[0]*.96,c[1]*.96,.38],u),m.snow,"rsnow")})}function bu(n,t){for(let e=0;e<t.length;e++){let[i,s,r]=t[e];if(n.add(_t([i,s,r+3.8],1,.88,8,7),m.wood,"fence"),n.add(gt([i,s,r+8],1.25,7,[1.08,1.08,.58]),m.snowrim,"rsnow"),e<t.length-1){let[o,a,l]=t[e+1];for(let c of[2.7,5.6])n.add(Et([i,s,r+c],[o,a,l+c],.56,.52,6),m.wood,"fence"),n.add(Et([i,s,r+c+.5],[o,a,l+c+.5],.46,.44,6),m.snow,"rsnow")}}}function Mp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*613+7),s=e%2===0?m.spruceA:m.spruceC;for(let r=0;r<7;r++){let o=r/7*Math.PI*2+i()*.4,a=(5.5+i()*3)*t,l=[Math.cos(o)*a,Math.sin(o)*a,(2.2+i()*2.2)*t];n.add(Et([0,0,.8*t],l,2.2*t,.45*t,6),s,"shrub"),i()<.78&&n.add(gt([l[0]*.65,l[1]*.65,l[2]*.75+1*t],1.65*t,7,[1.4,.9,.42],[0,.2,o]),m.snow,"rsnow")}}function bp(n){n.add(_t([0,0,11.5],1.25,1.05,23,8),m.wood,"post"),n.add(gt([0,0,23.3],1.45,8,[1.1,1.1,.6]),m.snowrim,"rsnow"),n.add(F([3.8,0,19.2],[8.2,1,2.5],[0,0,.18]),m.woodd,"board"),n.add(F([3.8,0,20.6],[8,1.1,.55],[0,0,.18]),m.snow,"rsnow"),n.add(F([-3.5,0,16],[7.6,1,2.4],[0,0,-.25]),m.wood,"board"),n.add(F([-3.5,0,17.4],[7.4,1.1,.55],[0,0,-.25]),m.snow,"rsnow"),n.add(F([3.4,0,21.8],[6.8,.6,.6]),m.iron,"arm"),n.add(_t([6.2,0,20.5],.22,.22,2.2,6),m.iron,"arm"),n.add(F([6.2,0,18.2],[2.6,2.6,3.2]),m.lamp,"bulb"),n.add(_t([6.2,0,20.1],1.8,.5,1,8),m.iron,"cap")}function as(n,t,e,i,s,r,o,a=m.roof,l=!0,c=2.6,u={}){let p=r+o,d=u.gi??2,f=u.wallMat??m.plaster;if(l){let h=i+c,_=p-h/i*o,g=e-s-c*.85,x=e+s+c*.85,S=x-g,A=Math.min(1.5,h*.11),w=Math.min(1.05,S*.045),M=Math.max(i*.6,h-A),y=p-M/i*o;for(let v of[-1,1])if(n.add(Jn([t,p+.5],[t+v*h,_+.5],g,x,2.1,0),a,"roof"),n.add(Jn([t,p+.55],[t+v*M,y+.55],g+w,x-w,1.58,1.45),m.roofSnow,"rsnow"),u.snowGuard!==!1&&S>=18){let b=t+v*h*.74,I=p-h*.74/i*o+2.05;n.add(F([b,e,I],[.95,S-3,1.05]),m.timber,"beam")}if(n.add(_t([t,e,p+1.65],1.25,1.25,Math.max(2,S-w*1.8),10,[Math.PI/2,0,0]),m.roofSnow,"rsnow"),u.dormer){let v=Array.isArray(u.dormer)?u.dormer:[u.dormer];for(let b of v){let I=t+b*i*.48,E=p-.48*o+1.25;n.add(F([I+b*1.2,e,E],[i*.46,5.8,5]),f,"wall"),n.add(F([I+b*(i*.23+1.35),e,E+.15],[.65,2.8,3.1]),Br(d),"win");for(let P of[-1,1])n.add(F([I+b*1.35,e+P*1.8,E+3.1],[i*.54,4.1,.85],[-P*.48,0,0]),a,"roof"),n.add(F([I+b*1.25,e+P*1.65,E+3.65],[i*.46,3.3,.6],[-P*.48,0,0]),m.roofSnow,"rsnow")}}}else{let h=s+c,_=p-h/s*o,g=t-i-c*.85,S=t+i+c*.85-g,A=Math.atan2(p-_,h),w=Math.hypot(h,p-_),M=Math.min(1.5,w*.11),y=Math.min(1.05,S*.045),v=Math.max(4,w-M);for(let b of[-1,1]){let I=e+b*h*.5,E=(p+_)*.5+1,P=M*.5,O=I-b*Math.cos(A)*P,B=E+Math.sin(A)*P+1.28;if(n.add(F([t,I,E],[S,w,2],[-b*A,0,0]),a,"roof"),n.add(F([t,O,B],[Math.max(2,S-y*2),v,1.48],[-b*A,0,0]),m.roofSnow,"rsnow"),u.snowGuard!==!1&&S>=18){let L=e+b*h*.74,q=p-h*.74/s*o+2.15;n.add(F([t,L,q],[S-3,.95,1.05]),m.timber,"beam")}}if(n.add(_t([t,e,p+1.75],1.25,1.25,Math.max(2,S-y*1.8),10,[0,Math.PI/2,0]),m.roofSnow,"rsnow"),u.dormerFront){let b=e-s*.48,I=p-.48*o+1.3;n.add(F([t,b-1.1,I],[5.8,s*.46,5]),f,"wall"),n.add(F([t,b-(s*.23+1.25),I+.15],[2.8,.65,3.1]),Br(d),"win");for(let E of[-1,1])n.add(F([t+E*1.8,b-1.25,I+3.1],[4.1,s*.54,.85],[0,E*.48,0]),a,"roof"),n.add(F([t+E*1.65,b-1.15,I+3.65],[3.3,s*.46,.6],[0,E*.48,0]),m.roofSnow,"rsnow")}}}function Ts(n,t,e,i,s,r=m.brick){return n.add(F([t,e,(i+s)/2],[5.4,5.4,s-i]),r,"chim"),n.add(F([t,e,s-.4],[6.6,6.6,1.2]),m.stone,"chim"),n.add(F([t,e,s+.55],[6.8,6.8,.9]),m.snowrim,"rsnow"),[t,e,s+1.8]}function Sp(n,t,e,i,s,r=m.red,o=m.cream){let a=Math.max(4,Math.round(s/3.4)),l=s/a;for(let c=0;c<a;c++){let u=t-s/2+l*(c+.5);n.add(F([u,e-1.8,i],[l+.08,3.8,.85],[.38,0,0]),c%2?o:r,"awn")}}function wp(n,t={}){let e=(t.w??50)/2,i=(t.d??44)/2,s=t.gi??1,r=13,o=35,a=21,l=o+a;n.add(F([0,2.2,r/2],[e*2-1.2,i*2-4.8,r]),m.stonel,"base"),n.add(F([0,-i+3.8,r/2],[e*2-4,1.6,r-1]),m.woodd,"arcade");let c=5;for(let h=0;h<c;h++){let _=-e+2.2+h*(e*2-4.4)/(c-1);if(n.add(F([_,-i+1.4,r/2],[3.6,3.2,r]),m.stone,"pier"),h<c-1){let g=_+(e*2-4.4)/((c-1)*2);n.add(F([g,-i+1.4,r-1.6],[(e*2-4.4)/(c-1),3.2,3.2]),m.stone,"arch"),n.add(gt([g,-i+2.4,r-3.6],.85,8),Yo(6),"bulbs")}}n.add(F([0,-i+3,6.4],[7.2,1.2,11.8]),m.wood,"door"),As(n,0,-i+.1,11.4,2.5,"front","wreath"),n.add(F([0,0,(r+o)/2],[e*2,i*2,o-r]),m.ochre,"wall"),n.add(F([0,0,r+.6],[e*2+1.4,i*2+1.4,1.5]),m.stone,"cornice"),n.add(F([0,0,o-.6],[e*2+1.4,i*2+1.4,1.5]),m.stone,"cornice");for(let h of[-1,1])for(let _ of[-1,1])n.add(F([h*(e-1),_*(i-1),(r+o)/2],[2.4,2.4,o-r]),m.stone,"quoin");for(let h of[-e*.64,-e*.22,e*.22,e*.64])xe(n,"front",-i,h,19.5,5.4,7.6,s,{planter:!0,shutters:!1}),xe(n,"front",-i,h,29.5,5,6.8,s,{planter:!1,shutters:!0}),xe(n,"back",i,h,19.5,5.2,7.2,s,{planter:!1,shutters:!1}),xe(n,"back",i,h,29.5,4.8,6.6,s,{planter:!1,shutters:!1});for(let[h,_]of[["left",-e],["right",e]])for(let g of[-i*.52,0,i*.52])xe(n,h,_,g,19.5,5.2,7.2,s,{planter:!1,shutters:!0}),xe(n,h,_,g,29.5,4.8,6.6,s,{planter:!1,shutters:!1});n.add(En([[-e,o],[e,o],[0,l]],-i+.5,i-.5),m.ochre,"gable"),as(n,0,0,e,i-1.2,o,a,m.terracotta,!0,2.2,{dormer:[-1,1],wallMat:m.ochre,gi:s});for(let h of[-1,1]){let _=h*(i+.4),g=6;for(let x=0;x<g;x++){let S=x/g,A=e*2*(1-S*.82),w=o+S*a,M=a/g+1.2;n.add(F([0,_,w+M*.45],[A,2.2,M]),m.ochre,"step"),n.add(F([0,_,w+M+.1],[A+1.4,2.8,1]),m.stone,"step"),n.add(F([0,_,w+M+.85],[A+1.5,3,.85]),m.snowrim,"rsnow")}xe(n,h<0?"front":"back",h*(i+1.2),0,o+7.5,5.4,6.6,s,{planter:!1})}n.add(_t([0,-i-1.8,o+15.2],3.2,3.2,1,14,[Math.PI/2,0,0]),m.gold,"crest"),n.add(_t([0,-i-2.1,o+15.2],2.5,2.5,.8,14,[Math.PI/2,0,0]),m.face,"crest");let u=-e-.5,p=-i-.5;n.add(Et([u,p,11.5],[u,p,16.5],.8,4.6,8),m.stone,"turret"),n.add(_t([u,p,28.5],4.5,4.5,24,8),m.ochre,"turret");for(let h of[-.8,-1.57,-2.35])n.add(F([u+Math.cos(h)*4.4,p+Math.sin(h)*4.4,26],[1.8,1.8,5.4],[0,0,h]),Br(s),"win");n.add(Et([u,p,40.5],[u,p,54],5.3,.4,8),m.slate,"spire"),n.add(Et([u,p,42.5],[u,p,53.5],4.1,.4,8),m.snow,"rsnow"),n.add(gt([u,p,54.8],1,8),m.gold,"spire"),n.add(_t([0,0,l+4],3.8,3.8,7.5,8),m.woodd,"cupola"),n.add(_t([0,0,l+5.2],2.6,2.6,4.2,8),m.lamp,"lantern"),n.add(Et([0,0,l+7.8],[0,0,l+16.5],4.6,.35,8),m.slate,"spire"),n.add(gt([0,0,l+17.2],.95,8),m.gold,"spire");let d=[];for(let h=0;h<=10;h++)d.push([-e+h*e*2/10,-i-.9,r+.6]);return Xo(n,d,6),{chimney:Ts(n,e*.52,i*.35,o+4,l+9)}}function Ep(n){n.add(_t([0,0,1.1],11.2+1.8,11.2+1.2,2.2,8),m.stone,"base"),n.add(_t([0,0,2.5],11.2,11.2,.9,8),m.stonel,"base");let e=12.2;for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8,o=Math.cos(r)*(11.2-1.1),a=Math.sin(r)*(11.2-1.1);n.add(_t([o,a,2.9+e/2],.62,.56,e,8),m.iron,"post");let l=(s+1)/8*Math.PI*2+Math.PI/8,c=Math.cos(l)*(11.2-1.1),u=Math.sin(l)*(11.2-1.1);s!==6&&(n.add(Et([o,a,5.8],[c,u,5.8],.36,.36,6),m.iron,"rail"),n.add(Et([o,a,6.2],[c,u,6.2],.3,.3,6),m.snowrim,"rsnow")),n.add(gt([(o+c)/2,(a+u)/2,2.9+e-.5],1.35,7,[1.3,1,.8]),m.green,"garl"),n.add(gt([o*1.03,a*1.03,2.9+e-1.2],.78,7),Yo(14),"bulbs")}let i=2.9+e;return n.add(_t([0,0,i+3.4],11.2+2.4,3.2,6.8,8,[0,0,Math.PI/8]),m.slate,"roof"),n.add(_t([0,0,i+4],11.2+1.5,2.9,5.8,8,[0,0,Math.PI/8]),m.snow,"rsnow"),n.add(_t([0,0,i+8.85],3.5,.3,4.7,8,[0,0,Math.PI/8]),m.slate,"roof"),n.add(gt([0,0,i+11.8],.95,8),m.gold,"finial"),n.add(gt([0,0,i-.8],1.5,8),m.lamp,"lantern"),{}}function Tp(n,t={}){let e=(t.w??32)/2,i=(t.d??44)/2,s=t.gi??3,r=12.5,o=26.5,a=16.5;n.add(F([0,0,r/2],[e*2,i*2,r]),m.stone,"base"),n.add(F([0,0,(r+o)/2],[e*2+.8,i*2+.8,o-r]),m.plaster,"wall");for(let c of[-1,1]){for(let u of[-e,0,e])n.add(F([u,c*(i+.5),(r+o)/2],[1.4,.8,o-r]),m.timber,"beam");n.add(F([0,c*(i+.5),r+.4],[e*2+1.2,.9,1.4]),m.timber,"beam")}n.add(En([[-e-.4,o],[e+.4,o],[0,o+a]],-i-.4,i+.4),m.larch,"gable"),as(n,0,0,e+.4,i+.4,o,a,m.shingleWood,!0,2.8,{dormer:-1,wallMat:m.larch,gi:s}),n.add(F([0,-i-.5,6.2],[6.6,1.2,12]),m.woodd,"door"),n.add(F([0,-i-2.6,o+a*.52],[2,5.2,1.6]),m.timber,"beam");for(let c of[-1,1])xe(n,"front",-i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0}),xe(n,"back",i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0});for(let c of[-i*.48,i*.48])xe(n,"left",-e,c,19.2,5,6.2,s,{planter:!0,shutters:!0}),xe(n,"right",e,c,19.2,5,6.2,s,{planter:!1,shutters:!1});return n.add(F([e+4.5,8,11.5],[9.5,16,2.2],[-.08,0,0]),m.woodd,"flume"),n.add(F([e+4.5,8,12.3],[8,15.6,1],[-.08,0,0]),m.ice,"ice"),{chimney:Ts(n,-e*.48,i*.3,o+3,o+a+7),wheelLocal:[e+4.2,-2,7.6]}}function Ap(n,t){let e=new n,i=Zn(t,230),s=9.2;e.add(_t([0,0,0],1.3,1.3,6.4,8,[0,0,Math.PI/2]),m.timber,i);for(let r of[-2,2])for(let a=0;a<12;a++){let l=a/12*Math.PI*2,c=(a+1)/12*Math.PI*2;e.add(Et([r,Math.cos(l)*s,Math.sin(l)*s],[r,Math.cos(c)*s,Math.sin(c)*s],.72,.72,6),m.wood,i),a%2===0&&e.add(Et([r,0,0],[r,Math.cos(l)*s,Math.sin(l)*s],.52,.52,5),m.woodd,i)}for(let r=0;r<12;r++){let o=r/12*Math.PI*2,a=Math.cos(o)*(s-.3),l=Math.sin(o)*(s-.3);e.add(F([0,a,l],[4.6,2.2,.65],[o,0,0]),m.wood,i),r%2===0&&e.add(_t([0,a*1.03,l*1.03],.38,.08,2.6,5,[o,0,0]),m.icicle,i)}return e.geometry()}function mc(n,t=30,e=24){n.add(F([0,0,.6],[t,e,2.4]),m.stone,"deck"),n.add(F([0,0,1.9],[t-3.6,e+1,.45]),m.cobbleStreet,"cob");for(let i of[-1,1]){let s=i*(t/2-1.3);n.add(F([s,0,3.8],[2.6,e,4.6]),m.stone,"parapet"),n.add(F([s,0,6.4],[3,e+.6,.9]),m.snowrim,"rsnow");for(let r of[-1,1]){let o=r*(e/2-1.2);n.add(F([s,o,4.8],[3.4,3.4,6.6]),m.stonel,"pier"),n.add(F([s,o,9.8],[2.1,2.1,3]),m.lamp,"lantern"),n.add(_t([s,o,11.7],1.6,.4,1,6),m.iron,"cap")}}return{}}function Rp(n,t={}){let e=t.w??72,i=t.d??26,s=i/2,r=t.units??3,o=e/r,a=!!t.shops,l=t.gi??1,c=t.seed??1,u=[m.ochre,m.plaster,m.roseWall,m.sageWall,m.brick],p=[m.terracotta,m.slate,m.shingleWood,m.roof],d=[],f=[];for(let h=0;h<r;h++){let _=-e/2+o*(h+.5),g=o/2-.15,x=(l-1+h)%5+1,S=u[(c+h*2)%u.length],A=p[(c+h)%p.length],w=(a?25.5:22.5)+(h+c)%3*2.8,M=14.5+(h*2+c)%3*2.4,y=2.2,v=y+w,b=(h+c)%2===0;n.add(F([_,0,y/2],[o+.4,i+1.4,y]),m.stone,"found");let I=a?12:0;if(b?(n.add(En([[_-g,y],[_+g,y],[_+g,v],[_,v+M-.3],[_-g,v]],-s+I,s),S,"wall"),as(n,_,0,g,s,v,M,A,!0,1.4),xe(n,"front",-s,_,v+M*.38,4.4,5.4,x,{planter:!1}),xe(n,"back",s,_,v+M*.38,4.2,5.2,x,{planter:!1,shutters:!0})):(n.add(F([_,I/2,y+w/2],[g*2,i-I,w]),S,"wall"),as(n,_,0,g,s,v,M*.85,A,!1,1.8,{dormerFront:!0,wallMat:S,gi:x})),S===m.plaster||S===m.ochre)for(let E of[-1,1]){if(a&&E<0)continue;let P=E*(s+.35);for(let O of[_-g+.6,_,_+g-.6])n.add(F([O,P,y+w/2],[1.1,.7,w]),m.timber,"beam");n.add(F([_,P,y+w*.52],[g*2,.7,1.2]),m.timber,"beam")}else for(let E of[-1,1])for(let P of[-1,1])n.add(F([_+E*(g-.7),P*(s-.4),y+w/2],[1.6,1.4,w]),m.stonel,"quoin");if(a){let E=_-g*.38,P=-s;f.push(E);for(let[O,B]of[[_-g,E-4.2],[E+4.2,_+g]])n.add(F([(O+B)/2,P+6,y+8.6],[B-O,12,17.2]),S,"wall");n.add(F([_,P+6,(v+y+17.2)/2],[g*2,12,w-17.2]),S,"wall");for(let O of[-1,1])n.add(F([E+O*4.55,P-.35,y+8.6],[.7,1,17.2]),m.timber,"trim");n.add(F([E,P-.35,y+17.55],[10.4,1.2,.85]),m.timber,"trim"),n.add(F([E,P+11.85,y+8.6],[8.4,.4,17.2]),m.lamp,"interior"),n.add(F([E,P-1.6,0],[10,3.8,2.4]),m.stonel,"step"),xe(n,"front",P,_+g*.52,y+6.8,o*.33,7.6,x,{planter:!1,shutters:!1}),Sp(n,_+g*.52,P,y+11.6,o*.46,h%2?m.green:m.red,m.cream)}else{n.add(F([_,-s-.4,y+5.6],[5.4,1.1,11]),m.woodd,"door"),As(n,_,-s-1.1,y+8.4,1.8,"front","wreath");for(let E of[-1,1])xe(n,"front",-s,_+E*g*.54,y+6.8,4.2,5.6,x,{planter:!0,shutters:!0})}n.add(F([_-g*.35,s+.4,y+5.2],[4.6,1,10.2]),m.woodd,"door"),xe(n,"back",s,_+g*.32,y+6.8,4.6,5.6,x,{planter:!0,shutters:!0});for(let E of[-1,1])xe(n,"front",-s,_+E*g*.48,y+(a?21.5:17.5),4.4,5.8,x,{planter:!a,shutters:h%2===0}),xe(n,"back",s,_+E*g*.46,y+17.2,4.4,5.6,x,{planter:h%2===1,shutters:!0});if(h===0)for(let E of[-s*.42,s*.42])xe(n,"left",_-g,E,y+7.2,4.2,5.4,x,{planter:!1,shutters:!0}),xe(n,"left",_-g,E,y+17.2,4.2,5.4,x,{planter:!0,shutters:!0});if(h===r-1)for(let E of[-s*.42,s*.42])xe(n,"right",_+g,E,y+7.2,4.2,5.4,x,{planter:!1,shutters:!0}),xe(n,"right",_+g,E,y+17.2,4.2,5.4,x,{planter:!0,shutters:!0});(h+c)%2===0&&d.push(Ts(n,_+g*.35,s*.25,v+2,v+M+6))}return{chimneys:d,entrances:f}}function Cp(n,t={}){let e=t.vw??48,i=t.vd??54,s=e/2,r=i/2,o=t.shape??"L_NW",a=!!t.isInn,l=!!t.isShop,c=t.gi??2,u=a?m.plaster:t.wallMat??m.ochre,p=a?m.roof:m.terracotta,d=a?27.5:24.5,f=a?16.5:14.5,h=2.4,_=h+d,g=e*.54,x=i*.52,S=o==="L_NW"||o==="L_SW"||o==="L_NE",A=o==="L_NW"||o==="L_NE",w=S?s-g/2:-s+g/2,M=A?r-x/2:-r+x/2;n.add(F([w,0,h/2],[g+1.2,i+1.2,h]),m.stone,"found"),n.add(En([[w-g/2,h],[w+g/2,h],[w+g/2,_],[w,_+f],[w-g/2,_]],-r,r),u,"wall"),as(n,w,0,g/2,r,_,f,p,!0,2.2,{dormer:S?1:-1,wallMat:u,gi:c}),n.add(F([0,M,h/2],[e+1.2,x+1.2,h]),m.stone,"found"),n.add(F([0,M,h+d/2],[e,x,d]),u,"wall"),as(n,0,M,s,x/2,_,f*.92,p,!1,2.2,{dormerFront:!A,wallMat:u,gi:c});let y=S?"right":"left",v=S?s:-s,b=A?"back":"front",I=A?r:-r;if(a){let L=v+(S?2.4:-2.4);n.add(F([L,0,h+14.2],[4.6,i-4,1.2]),m.wood,"balc"),n.add(F([v+(S?4.4:-4.4),0,h+17],[.8,i-4,4.4]),m.woodd,"balc"),n.add(F([v+(S?4.4:-4.4),0,h+19.5],[1.1,i-3.6,.8]),m.snowrim,"rsnow");let q=A?1:-1;n.add(F([0,I+q*.45,h+5.8],[6.4,1.1,11.6]),m.woodd,"door"),As(n,0,I+q*1.1,h+9.2,2.1,A?"back":"front","wreath");let W=w+(S?-g/2:g/2),G=S?-1:1;n.add(F([W+G*.45,-M*.45,h+5.6],[1.1,6,11.2]),m.woodd,"door"),n.add(F([W+G*3.2,-M*.45,h+22.5],[5.8,.6,.6]),m.iron,"sign"),n.add(_t([W+G*5.2,-M*.45,h+20],2.2,2.2,.8,10,[Math.PI/2,0,0]),m.gold,"sign")}for(let L of[-r*.62,-r*.2,r*.22,r*.62])xe(n,y,v,L,h+8,5.4,6.8,c,{planter:!l,shutters:!l}),xe(n,y,v,L,h+19.2,5,6.2,c,{planter:!a,shutters:!0});for(let L of a?[-s*.58,s*.58]:[-s*.55,0,s*.55])xe(n,b,I,L,h+8,5.4,6.8,c,{planter:!1,shutters:!0});for(let L of[-s*.55,0,s*.55])xe(n,b,I,L,h+19.2,5,6.2,c,{planter:!0,shutters:!0});let E=A?"front":"back",P=S?"left":"right";for(let L of[-1,1])xe(n,E,-I,w+L*g*.26,h+8,4.8,6.2,c,{planter:!0,shutters:!0}),xe(n,E,-I,w+L*g*.26,h+19.2,4.6,5.8,c,{planter:!1,shutters:!0});xe(n,E,-I,w,_+f*.36,4.6,5.6,c,{planter:!1}),n.add(F([w,-I+(A?-.4:.4),_-.4],[g+.6,.8,1.3]),m.timber,"beam");for(let L of[-1,1])xe(n,P,-v,M+L*x*.26,h+8,4.8,6.2,c,{planter:!1,shutters:!0}),xe(n,P,-v,M+L*x*.26,h+19.2,4.6,5.8,c,{planter:!0,shutters:!0});if(l){let L=A?1:-1;Sp(n,w,I*(A?-1:1),h+12.2,g*.72,m.burgundy,m.cream);let q=v,W=I;n.add(_t([q,W,h+d*.62],3.8,3.8,d*.88,8),u,"turret"),n.add(Et([q,W,_+1.5],[q,W,_+12],4.5,.35,8),m.slate,"spire"),n.add(Et([q,W,_+3],[q,W,_+11.8],3.5,.35,8),m.snow,"rsnow"),L&&n.add(gt([q,W,_+12.6],.8,6),m.gold,"spire")}let O=Ts(n,w,0,_+3,_+f+7),B=Ts(n,-w*.4,M,_+3,_+f+5.5);return{chimneys:[O,B]}}function Su(n,t={}){let e=(t.w??38)/2,i=(t.d??34)/2,s=t.gi??4,r=10.5,o=22.5,a=10.5;n.add(F([0,0,r/2],[e*2,i*2,r]),m.plaster,"base"),n.add(F([0,0,(r+o)/2],[e*2+1,i*2+1,o-r]),m.larch,"wall"),n.add(En([[-e-.5,o],[e+.5,o],[0,o+a]],-i-.5,i+.5),m.larch,"gable"),as(n,0,0,e+.5,i+.5,o,a,m.shingleWood,!0,4.2,{snowGuard:!0});for(let u of[-.55,0,.55])n.add(F([u*e,0,o+(1-Math.abs(u))*a-.8],[1.5,i*2+7.6,1.5]),m.timber,"beam");n.add(F([0,-i-2.4,r+.5],[e*1.78,4.4,1.1]),m.wood,"balc"),n.add(F([0,-i-4.3,r+2.8],[e*1.78,.75,3.8]),m.woodd,"balc"),n.add(F([0,-i-4.3,r+5],[e*1.82,1,.75]),m.snowrim,"rsnow");let l=[];for(let u=0;u<=6;u++)l.push([-e*.84+u*e*1.68/6,-i-4.8,r+3.6]);Xo(n,l,6),n.add(F([0,-i-.4,5.2],[5.4,1,10]),m.woodd,"door");for(let u of[-1,1])xe(n,"front",-i,u*e*.54,5.6,4.4,5,s,{planter:!1,shutters:!0}),xe(n,"front",-i-.5,u*e*.46,16.5,4.8,5.6,s,{planter:!1,shutters:!0}),xe(n,"back",i,u*e*.5,16.5,4.4,5.2,s,{planter:!1,shutters:!0});for(let[u,p]of[["left",-e],["right",e]])for(let d of[-i*.45,i*.45])xe(n,u,p,d,16,4.4,5.2,s,{planter:!0,shutters:!0});return n.add(F([e+1.8,0,3.6],[3.2,i*1.1,7]),m.wood,"logs"),n.add(F([e+2,0,7.6],[3.8,i*1.18,.9],[0,.25,0]),m.snowrim,"rsnow"),{chimney:Ts(n,e*.38,i*.25,o+2,o+a+6.5,m.stone)}}function Pp(n,t={}){let e=(t.w??40)/2,i=(t.d??50)/2,s=t.gi??5;n.add(F([-e*.22,0,11.5],[e*1.56,i*2,23]),m.stone,"wall"),n.add(En([[-e,23],[e*.56,23],[-e*.22,36]],-i,i),m.brick,"gable"),as(n,-e*.22,0,e*.78,i,23,13,m.terracotta,!0,2.2),n.add(F([e*.78,-i*.2,13.5],[e*.52,i*1.4,1.4],[0,.24,0]),m.woodd,"roof"),n.add(F([e*.78,-i*.2,14.5],[e*.54,i*1.42,1],[0,.24,0]),m.snow,"rsnow");for(let o of[-.8,.4])n.add(F([e-1.2,o*i,6.4],[1.6,1.6,12.8]),m.timber,"post");n.add(F([e*.58,-i*.25,3.6],[4.8,6.4,7.2]),m.brick,"hearth"),n.add(gt([e*.64,-i*.25,6.2],2.2,8,[.8,1.1,.6]),m.ember,"fire"),n.add(F([e*.82,-i*.25,2.2],[2.4,3.8,4.2]),m.iron,"anvil");for(let o of[-i*.5,i*.5])xe(n,"left",-e,o,13,5,6.2,s,{planter:!1,shutters:!0});return{chimney:Ts(n,e*.42,-i*.25,14,41.5,m.brick)}}function Ip(n,t={}){let e=(t.w??48)/2,i=(t.d??24)/2,s=t.gi??3;n.add(F([0,0,1.2],[e*2+2,i*2+4,2.4]),m.woodd,"deck"),n.add(F([0,1.2,10.5],[e*2-2,i*2-2.4,18.5]),m.larch,"wall"),as(n,0,1.2,e-1,i-1.2,19.5,10.5,m.roof,!1,3.2),n.add(F([0,-i+2,7.4],[5.8,1.2,10.6]),m.wood,"door"),As(n,0,-i+1.1,10.5,2.2,"front","wreath");for(let a of[-1,1])xe(n,"front",-i+2.4,a*e*.52,9.2,7.2,6.2,s,{planter:!0,shutters:!1});let r=[];for(let a=0;a<=8;a++)r.push([-e+a*e*2/8,-i-1.2,18.2]);return Xo(n,r,6),{chimney:Ts(n,-e*.5,2.5,19.5,34,m.stone)}}function Lp(n,t=10,e=10){n.add(F([0,0,4.2],[t,e,8.4]),m.woodd,"shed"),n.add(F([0,0,9.2],[t+1.8,e+1.8,1.2],[.22,0,0]),m.wood,"roof"),n.add(F([0,0,10.1],[t+2,e+2,.95],[.22,0,0]),m.snow,"rsnow")}function Dp(n){return n.add(_t([0,0,10.5],.58,.48,21,7),m.iron,"lamp"),n.add(F([0,0,22.4],[2.8,2.8,3.8]),m.lamp,"lantern"),n.add(_t([0,0,24.8],2.1,.4,1.4,7),m.iron,"cap"),n.add(gt([0,0,25.6],.9,6,[1,1,.6]),m.snow,"rsnow"),{top:[0,0,22]}}function Np(n,t={}){let e=(t.w??24)/2,i=t.gi??2,s=30,r=43,o=63;n.add(F([0,0,1.8],[e*2+2.2,e*2+2.2,3.6]),m.stonel,"base"),n.add(F([0,0,s/2],[e*2,e*2,s]),m.stone,"tower");for(let c of[14,28.8])n.add(F([0,0,c],[e*2+1.2,e*2+1.2,1.3]),m.stonel,"course");n.add(F([0,-e-.4,5.4],[5.2,1,10.2]),m.woodd,"door");for(let c of[-1,1])n.add(F([0,c*(e+.3),19.5],[1.8,.8,5.6]),Br(i),"win"),n.add(_t([0,c*(e+.7),24.8],2.8,2.8,.8,12,[Math.PI/2,0,0]),m.gold,"clock"),n.add(_t([0,c*(e+.9),24.8],2.2,2.2,.6,12,[Math.PI/2,0,0]),m.face,"clock");let a=e+1.6;n.add(F([0,0,s+.6],[a*2+.8,a*2+.8,1.3]),m.timber,"beam"),n.add(F([0,0,(s+r)/2],[a*2,a*2,r-s]),m.plaster,"wall");for(let c of[-1,1]){for(let u of[-a,0,a])n.add(F([u,c*(a+.3),(s+r)/2],[1.2,.7,r-s]),m.timber,"beam");for(let u of[-1,1])xe(n,c<0?"front":"back",c*a,u*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0}),xe(n,u<0?"left":"right",u*a,c*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0})}let l=(a+2.2)*Math.SQRT2;return n.add(_t([0,0,(r-.4+o)/2],l,.5,o-r+.4,4,[0,0,Math.PI/4]),m.slate,"roof"),n.add(_t([0,0,r+2.3],l*1.035,l*.77,5.2,4,[0,0,Math.PI/4]),m.snow,"rsnow"),n.add(_t([0,0,o-2.8],l*.31,.56,5.6,4,[0,0,Math.PI/4]),m.snowrim,"rsnow"),n.add(_t([0,0,o+2.4],.35,.35,4.8,6),m.iron,"spire"),n.add(gt([0,0,o+5],1.1,8),m.gold,"spire"),{}}var xc=[{name:"Low-end",shadow:512,taps:3,fps:30,blur:1,pose:12,radius:280},{name:"Economy",shadow:1024,taps:5,fps:30,blur:2,pose:15,radius:355},{name:"Balanced",shadow:1536,taps:8,fps:60,blur:2,pose:24,radius:450},{name:"Ultra",shadow:2048,taps:12,fps:60,blur:3,pose:60,radius:1/0}],wu=n=>Number.isFinite(+n)?Math.max(0,Math.min(3,Math.round(+n))):2,gc=class{constructor(){this.reset()}reset(){this.limit=3,this.retry=24e3,this.lastUp=-1/0,this.restart()}restart(){this.start=null,this.frames=0,this.good=0}sample(t,e,i){if(this.start===null){this.start=t+2e3;return}if(t<this.start)return;this.frames++;let s=t-this.start;if(s<4e3)return;let r=1e3*this.frames/s;this.start=t,this.frames=0,r<e*.85&&i>0?(this.retry=t-this.lastUp<14e3?Math.min(24e4,this.retry*2):24e3,this.limit=i-1,this.restart()):r>=e*.97&&this.limit<3?(this.good+=s,this.good>=this.retry&&(this.limit++,this.lastUp=t,this.restart())):this.good=0}};function Up(n){let t=new Uint8Array(65536);for(let i=0;i<32;i++)for(let s=0;s<32;s++){let r=(i*32+s)*64;for(let o=0;o<n.uNLP.value;o++){let a=n.uLP.value[o];Math.max(Math.abs(s*32-496-a.x),Math.abs(i*32-496-a.y))<=a.w*1.17+16&&(t[r++]=o+1)}}let e=new ns(t,512,32);return e.needsUpdate=!0,e}function zr(n,t,e){let i=t.geometry,s=i.attributes.position,r=i.index?.array,o=new Map;for(let a=0;a<(r?.length??s.count);a+=3){let l=r?r[a]:a,c=r?r[a+1]:a+1,u=r?r[a+2]:a+2,p=Math.floor(s.getX(l)/e)+","+Math.floor(s.getY(l)/e);o.has(p)||o.set(p,[]),o.get(p).push(l,c,u)}for(let a of o.values()){let l=new an;for(let[d,f]of Object.entries(i.attributes))l.setAttribute(d,f);l.setIndex(a);let c=new Wn,u=new V;for(let d of a)c.expandByPoint(u.fromBufferAttribute(s,d));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new Pn);let p=new Pe(l,t.material);p.layers.enable(2),p.matrixAutoUpdate=!1,n.add(p)}}function yn(n){return 29*de(23,111,n)+48*de(235,445,n)-19*(1-de(-230,-65,n))}function Fp(n,t,e,i){let s=os(351),r=[],o=[],a=[];for(let p of[e[0][0],e[1].at(-1)])for(let d=0;d<13;d++){let f=p.x+(s()-.5)*53,h=p.y+(s()-.5)*30,_=i(f,h),g=9+s()*12;t.add(gt([f,h,_-3],g,8,[1.15,.88,1.3]),m.stone,"cliff"),t.add(gt([f,h,_+g*.86],g,8,[1,.83,.4]),m.snow,"cap")}for(let p of e){let d=0;for(let f=0;f<p.length;f++){let h=p[f],_=p[Math.max(0,f-1)],g=p[Math.min(p.length-1,f+1)];f&&(d+=h.distanceTo(_));let x=Math.atan2(g.y-_.y,g.x-_.x),S=-Math.sin(x),A=Math.cos(x),w=Math.min(Math.abs(h.y+96),Math.abs(h.y-96),Math.abs(h.y+238)),M=8.6+1.65*Math.sin(d*.098)+.48*Math.sin(d*.21),y=i(h.x,h.y)-.78,v=1+.38*de(240,370,Math.abs(h.y)),b=r.length/3;for(let I of[-1,1]){let E=h.x+I*S*M,P=h.y+I*A*M;if(r.push(h.x+I*S*(M+2.6)*v,h.y+I*A*(M+2.6)*v,y),o.push(I,d),s()<.21||w<9||f<2||f>p.length-3)continue;let O=Math.min(i(E,P),y+1.6),B=1.2+s()*2.45;t.add(gt([E,P,O-.64],B,7,[1.15,.85,.66],[0,0,x]),f%3?m.stone:m.stonel,"boulder"),t.add(gt([E,P,O+B*.39],B,7,[1.18,.92,.35],[0,0,x]),m.snowrim,"bank"),f%11===2&&t.add(gt([E-I*S*2,P-I*A*2,y],1.6,6,[1.25,.78,.5],[0,0,x]),m.stone,"rock")}f&&a.push(b-2,b-1,b,b,b-1,b+1)}}let l=new an;l.setAttribute("position",new Ze(r,3)),l.setAttribute("uv",new Ze(o,2)),l.setIndex(a);let c=new nn({side:wn,uniforms:{time:{value:0},day:{value:0},lamps:{value:1}},vertexShader:`
      varying vec2 flow;
      varying vec3 world;
      void main(){
        flow=uv;
        world=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 flow;
      varying vec3 world;
      uniform float time,day,lamps;
      float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float x=flow.x,s=flow.y;
        float edge=abs(x);
        float speed=4.2;
        float ripple=noise(vec2(x*4.3,s*.54-time*2.7));
        float rolls=noise(vec2(x*2.+ripple*.33,s*.155-time*.86));
        float glint=noise(vec2(x*6.+rolls,s*.91-time*3.1));
        vec3 col=mix(vec3(.015,.056,.146),vec3(.135,.29,.43),rolls*.76+ripple*.24);
        float shallows=smoothstep(.15,.83,edge+.22*(rolls-.5));
        col+=vec3(.01,.079,.049)*shallows;
        col+=vec3(.075,.2,.205)*day;
        float sky=noise(vec2(7.*x+ripple,s*.064-time*.33));
        col+=vec3(.14,.21,.31)*smoothstep(.38,.93,sky)*(.2+.8*glint);
        col+=vec3(.25,.39,.5)*smoothstep(.71,.95,glint)*(.5+.5*rolls);
        float ledge=edge+.22*noise(vec2(x*6.,s*.28));
        float foam=noise(vec2(x*14.+rolls,(s-speed*time)*.39+edge*1.7));
        col=mix(col,vec3(.37,.54,.67),smoothstep(.66,.98,ledge)*smoothstep(.28,.82,foam));
        float bridge=min(length(world.xy-vec2(-46.,-96.)),length(world.xy-vec2(-114.,96.)));
        bridge=min(bridge,length(world.xy-vec2(-12.,-238.)));
        float sparkle=exp(-abs(x-.52*(ripple-.5))*3.2);
        col+=vec3(1.,.52,.185)*exp(-abs(bridge-14.)*.075)*(.28+glint)*sparkle*lamps*(1.-day*.82);
        col*=.52+.48*smoothstep(7.,13.,bridge);
        float sluice=min(length(world.xy-vec2(-48.,-65.)),length(world.xy-vec2(-104.,16.)));
        col*=.32+.68*smoothstep(2.,11.,sluice);
        gl_FragColor=vec4(col,1.);
      }`}),u=new Pe(l,c);return u.layers.set(1),n.add(u),(p,d,f)=>{c.uniforms.time.value=p,c.uniforms.day.value=d,c.uniforms.lamps.value=f}}var Jo={people:[36,48],cats:[5,9],dogs:[4,9]};function Eu(n,t){let[e,i]=Jo[n];return t==null||!Number.isFinite(+t)?e:Math.max(0,Math.min(i,Math.round(+t)))}function Op(n,t,e,i,s,r){let o=new We,a=(c,u,p)=>o.add(F(c,u),p,Zn(e,96));a([4.2,0,8.6],[8.35,.56,17.1],m.woodd),a([4.2,-.33,4],[6.5,.18,6],m.wood);for(let c of[2.6,5.8])for(let u of[10.1,13.7])a([c,-.32,u],[2.65,.16,3],m.festoon);o.add(gt([7.4,-.68,7.6],.52,8),m.gold,Zn(e,96));let l=new Pe(o.geometry(),t);return l.position.set(i-4.2,s,r),n.add(l),{x:i,y:s,z:r,leaf:l}}function Bp(n){n.visit={t:0,x:n.x,y:n.y,end:8.5+3*ze(),yaw:n.yaw},n.movable=!1,n.vx=n.vy=n.wait=0}function kp(n,t,e,i){let s=n.visit,r=n.door,o=n.p.group;s.t+=e*.73;let a=s.t>s.end/2,l=Math.max(0,Math.min(s.t,s.end-s.t)),c=de(.78,1.49,l)*(1-de(2.46,3.23,l));r.leaf.rotation.z=c*1.52,o.visible=l<3.25;let u=n.x,p=n.y;n.x=s.x+(r.x-s.x)*de(0,.82,l);let d=Math.min(1,l/.83);n.y=s.y+(r.y-4.2-s.y)*d+11.1*Math.min(1,Math.max(0,(l-1.28)/1.3));let f=de(-6,-1.2,n.y-r.y);n.yaw=a?0:s.yaw+Math.atan2(Math.sin(Math.PI-s.yaw),Math.cos(Math.PI-s.yaw))*de(0,.52,l),o.rotation.z=n.yaw,o.position.set(n.x,n.y,i(n.x,n.y)*(1-f)+r.z*f);let h=Math.hypot(n.x-u,n.y-p)/e;if(n.p.tick(t,e,h>1,h*n.cad),!a){let _=de(.48,.84,l)*(1-de(1.05,1.48,l)),g=n.p.arms[0];g.shoulder.rotation.x+=(-1.38-g.shoulder.rotation.x)*_,g.elbow.rotation.x+=(-.31-g.elbow.rotation.x)*_}s.t>=s.end&&(n.visit=null,n.movable=!0,n.progT=n.spdS=0)}var $o=[[[-18,14],[10,56],[17,-26]],[[4,-22],[27,-70],[86,-35]],[[19,-154],[-10,-185],[29,-90]],[[19,-92],[-23,-96],[-87,-69]],[[98,-124],[130,-96],[113,-163]],[[98,-60],[85,14],[141,-12]],[[50,-126],[25,-145],[22,-94]],[[66,-126],[90,-98],[86,-161]],[[143,50],[120,90],[85,51]],[[-80,-116],[-72,-96],[-120,-73]],[[56,126],[28,94],[-17,60]],[[72,12],[107,45],[116,-44]],[[-73,38],[-14,57],[-22,95]],[[185,-96],[137,-104],[140,-34]],[[-9,-219],[7,-162],[56,-174]],[[-149,9],[-151,78],[-135,102]]];var z_=(n,t)=>new Pe(n.geometry(),t),$n=(n,t,e,i)=>{let s=new We,r=Zn(t,e);return i((o,a)=>s.add(o,a,r)),z_(s,n)},{atan2:Ko,sin:Ie,cos:Tn,PI:Kn,max:ls}=Math;function Hp(n,t,e,i){let o=Math.min(12.8,Math.hypot(t,e)),a=Math.acos(Math.max(-1,Math.min(1,(o*o-6.6*6.6-6.2*6.2)/(2*6.6*6.2)))),l=Ko(t,e)-Ko(6.2*Ie(a),6.6+6.2*Tn(a));n.hip.rotation.x=l,n.knee.rotation.x=a,n.ankle.rotation.x=i-l-a}function jo(n,t){let e=(t.H??17)/34,i=cc({kind:t.skater?"skater":"person",label:t.skater?"Ice Skater":"Villager"}),s=sn(t.coat),r=sn(t.scarf),o=sn(t.hat),a=sn(t.hair),l=sn(t.pants??"#28366e"),c=new ke,u=new ke;c.add(u),c.scale.setScalar(e);let p=14.2,d=6.6,f=6.2,h=[-1,1].map((b,I)=>{let E=new ke;E.position.set(b*2.15,0,p),E.add($n(n,i,2+I,B=>{B(gt([0,0,0],2.15,10),l),B(Et([0,0,0],[0,0,-d],2.25,1.92,10),l),B(gt([0,0,-d],1.88,10),l)}));let P=new ke;P.position.set(0,0,-d),P.add($n(n,i,2+I,B=>{B(Et([0,0,0],[0,0,-f],1.88,1.62,10),l)}));let O=new ke;return O.position.set(0,0,-f),O.add($n(n,i,2+I,B=>{let L=t.skater?m.cream:m.iron;B(_t([0,-.2,-.4],1.68,1.72,1.8,10),L),B(gt([0,-1.15,-1.1],2.05,10,[.92,1.38,.68]),L),t.skater&&B(F([0,-1.15,-2.55],[.55,6.4,.85]),m.iceline)})),P.add(O),E.add(P),u.add(E),{hip:E,knee:P,ankle:O}}),_=new ke;_.position.set(0,0,p);let g=t.long!==!1,x=g?5.45:4.85;_.add($n(n,i,1,b=>{b(Et([0,0,g?-1.15:-.2],[0,0,11.8],x,4.35,14),s),b(gt([0,0,11.3],4.45,12,[1.14,.95,.56]),s),g&&b(_t([0,0,-1],5.58,5.42,1.15,14),m.foam),b(_t([0,0,12.7],4.45,4.45,2.6,14),r),b(Et([1.75,-3.65,12],[2.45,-4.65,5],1.22,1.02,8),r)})),u.add(_);let S=new ke;S.position.set(0,0,14.2),S.add($n(n,i,1,b=>{b(gt([0,0,3.2],4.45,16),m.skin);for(let I of[-1,1])b(gt([I*1.55,-4.12,3.5],.52,8),m.dark),b(gt([I*2.32,-3.72,2.2],.62,8,[1.1,.5,.8]),m.blush);b(gt([0,1.15,4.5],4.68,14,[1,.92,.72]),a),t.beard&&(b(gt([0,-2.14,1.34],3.54,12,[1.02,.66,.68]),a),b(gt([0,-4.29,2.52],.72,8,[.96,.81,.82]),m.skin),b(gt([0,-4.42,1.44],.84,8,[1.08,.22,.29]),m.woodd)),t.camper&&t.hatKind!=="cap"?(b(gt([0,.52,6],4.81,14,[1,1,.84]),o),b(_t([0,.14,4.99],5.02,5.04,1.9,18),r)):t.hatKind==="cap"?(b(gt([0,.55,5.4],4.68,14,[1,1,.68]),o),b(gt([0,-3.3,4.4],2.75,10,[1.15,.65,.22]),o)):(b(gt([0,.45,5.7],4.88,14,[1,1,.8]),o),b(_t([0,.25,4.5],5,5,1.62,14),m.foam),b(gt([0,.45,10.5],1.65,10),m.foam))})),_.add(S);let A=4.9,w=4.6,M=[-1,1].map((b,I)=>{let E=new ke;E.position.set(b*4.85,0,10.8),E.add($n(n,i,4+I,B=>{B(gt([0,0,0],1.82,10),s),B(Et([0,0,0],[b*.25,0,-A],1.82,1.56,10),s),B(gt([b*.25,0,-A],1.52,10),s)}));let P=new ke;P.position.set(b*.25,0,-A);let O=(t.mug||t.lantern)&&b>0;return P.add($n(n,i,4+I,B=>{B(Et([0,0,0],[b*.15,0,-w],1.54,1.36,10),s),B(gt([b*.18,0,-w-.55],1.44,10),r),O&&t.mug?(B(_t([b*.15,-1.75,-w-.4],1.32,1.42,3.1,12,[.95,0,0]),m.mug),B(_t([b*.15,-2.55,-w+.15],1.38,1.38,.65,12,[.95,0,0]),m.foam)):O&&t.lantern&&(B(_t([b*.2,-.4,-w-1.6],.2,.2,1.6,6,[.55,0,0]),m.iron),B(F([b*.2,-1.2,-w-3.4],[2.4,2.4,3.4],[.55,0,0]),m.lamp),B(_t([b*.2,-.7,-w-1.7],1.65,.5,1,8,[.55,0,0]),m.iron))})),E.add(P),_.add(E),{shoulder:E,elbow:P}}),y={t0:ze()*12,wave:0,spin:0,blend:null,idleSeed:ze()*20};return c.userData={objId:i,react(){y.wave=1.45,t.skater&&(y.spin=1)}},{group:c,tick:(b,I,E,P=1)=>{let O=E?1:0;y.blend===null?y.blend=O:y.blend+=(O-y.blend)*Math.min(1,I*8.5);let B=y.blend,L=1-B,q=E?Math.min(1.6,P):0,W=t.H<13?ws.smoothstep(q,.9,1.22):0;y.run=(y.run||0)+(W-(y.run||0))*Math.min(1,I*7);let G=y.run,it=.72+.32*q+.27*G;y.ph=((y.ph??y.t0)+I*it)%1;let K=y.ph,st=K*2*Kn,at=.62-.2*G,Tt=Math.min(11,q*10.5/Math.sqrt(16/(t.H??17))/e/it*at),Zt=Ie(b*.85+y.idleSeed),rt=Tn(2*st-.75),yt=(.51-.25*rt)*B+.79*L+G*(.38-.63*rt);u.position.z=yt,u.position.x=-Ie(st-.37)*.48*B+Zt*.24*L,u.rotation.z=-Tn(st-.38)*.052*B;for(let pt=0;pt<2;pt++){let Kt=h[pt],ie=(K+pt*.5)%1,Qt=Math.max(0,(ie-at)/(1-at)),fe=Ie(Kn*Qt),dt=(ie<at?ie/at-.5:.5-Qt*Qt*(3-2*Qt))*Tt*B,vt=(.2*Ie(2*Kn*Qt)+.08*fe)*B;Hp(Kt,dt,p+yt-2.49-fe*(.96+2.6*G)*B,vt),Kt.hip.rotation.y=(pt===0?1:-1)*.025}_.position.z=p+Ie(b*1.7+y.t0)*.12*L,_.rotation.z=Tn(st-.38)*.092*B+Ie(b*.65+y.idleSeed)*.08*L,_.rotation.x=(.055+.16*G)*B+Ie(b*1.5+y.t0)*.018*L;let Mt=Ie(b*.52+y.idleSeed*1.3)*.28+Ie(b*1.15+y.t0)*.1,Xt=Ie(b*.8+y.t0)*.07;S.rotation.z=Mt*(.35*B+1*L),S.rotation.x=Xt;for(let pt=0;pt<2;pt++){let Kt=pt===0?-1:1,ie=(pt===0?-1:1)*Tn(st-.32),Qt=-(.13+.14*q+.18*G)*ie+.06,fe=-.19-.11*ls(0,ie)-.79*G;if((t.mug||t.lantern)&&Kt>0)if(t.mug){let dt=Ie(b*.62+y.idleSeed),vt=L*ls(0,(dt-.62)/.38),wt=vt*vt*(3-2*vt);M[pt].shoulder.rotation.x=-.32-.34*wt+Qt*.15*B,M[pt].shoulder.rotation.z=-.16*wt,M[pt].shoulder.rotation.y=-.14,M[pt].elbow.rotation.x=-.92-.58*wt,wt>.05&&(S.rotation.x+=.18*wt)}else M[pt].shoulder.rotation.x=-.38+Ie(st)*.1*B,M[pt].shoulder.rotation.y=-.16,M[pt].shoulder.rotation.z=0,M[pt].elbow.rotation.x=-.62+Tn(st)*.1*B;else{let dt=.5+.5*Ie(b*1.9+y.idleSeed+pt*1.7),vt=.35+.65*ls(0,Ie(b*.48+y.idleSeed*.7)),wt=-.16-.24*dt*vt,Wt=-.34-.54*dt*vt;M[pt].shoulder.rotation.x=Qt*B+wt*L,M[pt].shoulder.rotation.y=-Kt*(.14+.05*Math.abs(ie)*B+.06*dt*L),M[pt].shoulder.rotation.z=Kt*(.08*vt*L),M[pt].elbow.rotation.x=fe*B+Wt*L}}if(y.wave>0){y.wave=ls(0,y.wave-I*.72);let pt=Math.min(1,y.wave*2.2);M[1].shoulder.rotation.x=M[1].shoulder.rotation.x*(1-pt)+-2.35*pt,M[1].shoulder.rotation.y=M[1].shoulder.rotation.y*(1-pt)+(-.35+Ie(b*15)*.28)*pt,M[1].elbow.rotation.x=M[1].elbow.rotation.x*(1-pt)+(-.45+Tn(b*15)*.35)*pt,u.position.z+=Math.abs(Ie(b*10))*1.1*pt}},objId:i,legs:h,arms:M,pelvis:u,chest:_,head:S,st:y}}function Gp(n,t){let e=t.H??16,i=jo(n,{...t,skater:!0,H:e,long:!1,speed:6}),{group:s,legs:r,arms:o,pelvis:a,chest:l,head:c,st:u}=i,p=1+.07*Ie(t.ph*2+t.ph),d=t.cx+Tn(t.ph)*t.ax*p,f=t.cy+Ie(t.ph)*t.ay*p,h=-Ie(t.ph)*t.ax*t.dir,_=Tn(t.ph)*t.ay*t.dir,g=Math.hypot(h,_)||1,x=Math.max(10.5,Math.min(18.5,Math.hypot(t.ax,t.ay)*.72*t.sp)),S=h/g*x,A=_/g*x,w={x:d,y:f,vx:S,vy:A,yaw:Ko(S,-A),baseSpeed:x,stridePh:t.ph*2,o:t,scale:e/34};s.position.set(d,f,.55),s.rotation.z=w.yaw,i.sk=w;let M=.5+.5*Tn(t.ph*2.35),y=new V,v=0;return i.applySkatePose=(b,I)=>{s.position.set(w.x,w.y,.55);let E=0,P=0;u.spin>0&&(u.spin=ls(0,u.spin-I*.85),P=Math.sin(u.spin*Kn),E=(1-u.spin)*Kn*4),s.rotation.z=w.yaw+E;let O=Math.hypot(w.vx,w.vy),B=Math.min(1.2,O/w.baseSpeed),L=Ie(b*.72+t.ph*3);w.stridePh+=I*(1.55+.45*M+.66*B+.12*L);let q=w.stridePh,W=Ie(q)*(1-P),G=Math.abs(W);v+=(w.turnBank-v)*(1-Math.exp(-I*4));let it=(.85+.9*M+.35*L+.55*(1-G))*(1-.65*P);a.position.set(-1.36*W,0,1.5-it),a.rotation.set(0,0,.065*W);let K=(.16+.14*M+.046*L+.045*(1-G))*(1-.72*P);l.rotation.set(K,.17*v-.065*W,.13*W),c.rotation.set(-K*.74+.035*Ie(b*.9+t.ph),-.085*v,v*.32-.11*W);for(let st=0;st<2;st++){let at=st===0?-1:1,Tt=r[st],Zt=o[st],rt=ls(0,at*W),yt=rt*(.5-.5*at*Tn(q)),Mt=rt*(.73+.27*at*Tn(q)),Xt=at*(.04+Mt*(.36+.12*M));Tt.hip.rotation.y=-Xt,Tt.hip.rotation.z=at*(.06+.28*Mt),Tt.ankle.rotation.y=Xt;let pt=-.7+Mt*4.6+yt*1.35,Kt=14.2+a.position.z-2.98-1.6*yt;Hp(Tt,pt,Kt,.27*yt);let ie=.26+.56*(1-M)+.095*L+.12*G;Zt.shoulder.rotation.set(-.22-K-.36*at*W-.28*P,-at*ie*(1-.8*P),.1*W),Zt.elbow.rotation.x=-.26-.32*M-.17*ls(0,at*W)-.68*P;let Qt=st===0?t.leftEmitter:t.rightEmitter;Qt&&(Tt.ankle.localToWorld(y.set(0,-1.15,-2.975)),Qt.step(y.x,y.y,b,y.z<.81&&P<.55,1-.34*rt))}},i}function zp(n){let t=n%(Kn*2);return t>Kn&&(t-=Kn*2),t<-Kn&&(t+=Kn*2),t}function Vp(n,t,e,i){let s=Math.min(.05,Math.max(.001,e)),r=Math.max(10,i.ax-5.6),o=Math.max(8,i.ay-5.6),a=10.8,l=22,c=n.map(p=>{let{sk:d}=p,{o:f}=d,_=Ko((d.y-f.cy)/f.ay,(d.x-f.cx)/f.ax)+.38*f.dir,g=1+.07*Ie(_*2+f.ph),x=f.cx+Tn(_)*f.ax*g,S=f.cy+Ie(_)*f.ay*g,A=x-d.x,w=S-d.y,M=Math.hypot(A,w)||1,y=A/M*d.baseSpeed,v=w/M*d.baseSpeed,b=-v/d.baseSpeed,I=y/d.baseSpeed,E=-Tn(d.stridePh)*1.25;y+=b*E,v+=I*E;for(let W of n){if(W===p)continue;let G=d.x-W.sk.x,it=d.y-W.sk.y,K=Math.hypot(G,it)||.001,st=y-W.sk.vx,at=v-W.sk.vy,Tt=st*st+at*at,Zt=Tt>.01?Math.max(0,Math.min(1.25,-(G*st+it*at)/Tt)):0,rt=G+st*Zt,yt=it+at*Zt,Mt=Math.hypot(rt,yt)||.001;if(Mt<l){let Xt=(l-Mt)/(l-a),pt=Math.min(2.5,Xt*Xt);y+=(rt/Mt*.74+-it/K*.66)*d.baseSpeed*pt,v+=(yt/Mt*.74+G/K*.66)*d.baseSpeed*pt}if(K<15){let Xt=(15-K)/4.2*d.baseSpeed*1.35;y+=G/K*Xt,v+=it/K*Xt}}let P=(d.x-i.cx)/r,O=(d.y-i.cy)/o,B=Math.hypot(P,O);if(B>.82){let W=P/(r*r),G=O/(o*o),it=Math.hypot(W,G)||1,K=(B-.82)/.18*d.baseSpeed*1.9;y-=W/it*K,v-=G/it*K}let L=Math.hypot(y,v)||1,q=Math.max(d.baseSpeed*.45,Math.min(d.baseSpeed*1.32,L));return[y/L*q,v/L*q]}),u=Math.min(1,s*5.2);n.forEach((p,d)=>{let{sk:f}=p;f.vx+=(c[d][0]-f.vx)*u,f.vy+=(c[d][1]-f.vy)*u,f.x+=f.vx*s,f.y+=f.vy*s});for(let p=0;p<3;p++)for(let d=0;d<n.length;d++){let f=n[d].sk;for(let x=d+1;x<n.length;x++){let S=n[x].sk,A=f.x-S.x,w=f.y-S.y,M=Math.hypot(A,w);if(M<a){M<.001&&(A=1,w=0,M=1);let y=A/M,v=w/M,b=(a-M)*.52;f.x+=y*b,f.y+=v*b,S.x-=y*b,S.y-=v*b;let I=(f.vx-S.vx)*y+(f.vy-S.vy)*v;I<0&&(f.vx-=y*I*.5,f.vy-=v*I*.5,S.vx+=y*I*.5,S.vy+=v*I*.5)}}let h=(f.x-i.cx)/r,_=(f.y-i.cy)/o,g=Math.hypot(h,_);if(g>1){f.x=i.cx+h/g*r,f.y=i.cy+_/g*o;let x=h/(r*r),S=_/(o*o),A=Math.hypot(x,S)||1,w=x/A,M=S/A,y=f.vx*w+f.vy*M;y>0&&(f.vx-=w*y,f.vy-=M*y)}}for(let p of n){let{sk:d}=p;if(Math.hypot(d.vx,d.vy)>.4){let f=Ko(d.vx,-d.vy),h=zp(f-d.yaw);d.yaw=zp(d.yaw+h*Math.min(1,s*9)),d.turnBank=Math.max(-1.2,Math.min(1.2,h*4.5))}else d.turnBank=0;p.applySkatePose(t,s)}}function vc(n,t,e){let i=cc({kind:t?"cat":"dog",label:t?"Village cat":"Village dog"}),s=[m.dog,m.iron,m.wood,m.cream,m.orange,m.stone][(e+(t?4:0))%6],r=new ke,o=new ke;r.add(o),o.add($n(n,i,1,g=>{g(gt([0,0,6.4],4.2,14,[t?.58:.78,1.62,t?.57:.76]),s),g(gt([0,-2.2,5.5],3.2,12,[t?.62:.84,1.35,t?.46:.62]),m.dogw),g(_t([0,-5.2,7.5],t?2.45:3.1,t?2.45:3.1,1.3,12,[Kn/2,0,0]),m.redS),g(gt([0,-6.4,6.1],.9,8),m.gold1)}));let a=new ke;a.position.set(0,-5.6,8.2),a.add($n(n,i,1,g=>{g(gt([0,-1.6,1.4],3.5,14),s),g(gt([0,t?-4.3:-4.4,.3],t?1.13:1.8,10,[.88,1.25,.72]),m.dogw),g(gt([0,t?-5.25:-6.2,.7],t?.5:.82,8),m.dark);for(let x of[-1,1])g(Et([x*1.8,-.8,3.2],[x*2.3,-.7,t?6.8:6.6],1.3,t?.08:.35,8),s),g(gt([x*1.5,-4.4,2.2],.55,8),t?m.gold:m.dark)})),o.add(a);let l=[[-2,-4,0],[2,-4,Kn],[-2,4,Kn],[2,4,0]].map(([g,x,S],A)=>{let w=new ke;w.position.set(g,x,4.4),w.add($n(n,i,2+A,y=>{y(gt([0,0,0],1.15,8),s),y(Et([0,0,0],[0,0,-2.2],1.15,.98,8),s)}));let M=new ke;return M.position.set(0,0,-2.2),M.add($n(n,i,2+A,y=>{y(Et([0,0,0],[0,0,-2.1],.98,.85,8),m.dogw),y(gt([0,-.3,-2.1],.95,8,[.95,1.25,.65]),m.dogw)})),w.add(M),o.add(w),{upper:w,paw:M,phaseOff:S+(t&&x>0?Kn/2:0),isFront:x<0}}),c=new ke;c.position.set(0,6.4,8.2);let u=new ke;t?(c.add($n(n,i,6,g=>g(Et([0,0,0],[0,2,6],.94,.83,8),s))),u.position.set(0,2,6),u.add($n(n,i,6,g=>{g(Et([0,0,0],[0,-1,3],.84,.77,8),s),g(Et([0,-1,3],[0,-3.4,3.8],.77,.52,8),m.dogw)})),c.add(u)):c.add($n(n,i,6,g=>g(Et([0,0,0],[0,2.8,3.2],1.45,.65,8),s))),o.add(c),r.scale.setScalar((t?.42:.58)+.028*(e%4));let p=null,d=1.15+e*2.39,f=d,h=0;return{group:r,tick:(g,x,S=.016,A=1,w=!1)=>{h+=(Number(w)-h)*Math.min(1,S*5),g+=d;let M=x?1:0;p===null?p=M:p+=(M-p)*Math.min(1,S*10),f+=S*(t?5.4:5.8)*(x?Math.max(.45,Math.min(1.6,A)):1);let y=f;for(let b of l){let I=y+b.phaseOff,E=Ie(I),P=Tn(I);b.upper.rotation.x=-(t?.42:.46)*E*p+(b.isFront?.3:-1.22)*h;let O=b.isFront?1:-.7;b.paw.rotation.x=ls(0,P)*.59*O*p+(b.isFront?0:1.75)*h}o.position.z=-1.83*h+Math.abs(Ie(y))*(t?.18:.28)*p+Ie(g*2.4)*.12*(1-p),o.rotation.x=-.35*h+Tn(y)*.033*p;let v=ls(0,Ie(g*1.5))*(1-p);a.rotation.x=.33*h+(t?.32:.93)*v+Ie(y*2)*.05*p,a.rotation.z=Ie(g*1.9)*.24*(1-p)+Ie(y)*.06*p,a.rotation.y=Ie(g*1.1)*.14*(1-p),c.rotation.z=t?Ie(g*2)*.37:Ie(g*6)*(.51-.34*h),c.rotation.y=t?.26*Tn(g*2.4):0,u.rotation.x=.42*Ie(2.6*g),u.rotation.z=.64*Ie(g*2-.8),c.rotation.x=.12*Ie(g*3)-h*(t?.82:.35)},objId:i}}var Tu=`
attribute float aMat;
attribute float aId;
uniform float uTime;
uniform float uWindSway;
varying vec3 vN;
varying vec3 vW;
varying float vClipZ;
varying vec2 vInstVar;
flat varying float vM;
flat varying float vId;
void main() {
  vec3 pos = position;
  vec3 nrm = normal;
  float idv = aId;
  vInstVar = vec2(0.5, 0.5);
  #ifdef USE_INSTANCING
    vec3 iOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
    pos = (instanceMatrix * vec4(pos, 1.0)).xyz;
    nrm = mat3(instanceMatrix) * nrm;
    // Gentle realistic wind sway on instanced forest trees, increasing toward the crown
    float hNorm = clamp((pos.z - iOrigin.z) / 28.0, 0.0, 1.5);
    float sway = hNorm * hNorm * uWindSway;
    float ph = iOrigin.x * 0.037 + iOrigin.y * 0.029;
    pos.x += sin(uTime * 1.35 + ph) * 0.65 * sway + sin(uTime * 2.7 + ph * 1.7) * 0.20 * sway;
    pos.y += cos(uTime * 1.15 + ph * 1.3) * 0.35 * sway;
  #endif
  #ifdef USE_INSTANCING_COLOR
    idv += instanceColor.r;
    if (instanceColor.g + instanceColor.b > 0.001) {
      vInstVar = instanceColor.gb;
    }
  #endif
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * nrm);
  vM = aMat;
  vId = idv;
  gl_Position = projectionMatrix * viewMatrix * wp;
  vClipZ = gl_Position.z / gl_Position.w * 0.5 + 0.5;
}`,H_=`
varying float vClipZ;
void main() {
  float d = clamp(vClipZ, 0.0, 1.0);
  float hi = floor(d * 255.0) / 255.0;
  float lo = fract(d * 255.0);
  gl_FragColor = vec4(hi, lo, 0.0, 1.0);
}`,G_=`
uniform sampler2D uRamps;
uniform sampler2D uShadowTex, uMovingShadow, uGrid;
uniform int uTaps, uCamp;
uniform mat4 uShadowVP;
uniform vec3 uL1, uL2, uC1, uC2, uAmb, uCamPos;
uniform float uDay, uDusk, uDawn, uTime;
uniform float uShadowStr, uPoolGain, uWinEmis, uLampEmis, uSkyGain;
uniform float uFlick[16];
uniform vec4 uLP[64];
uniform float uLPGrp[64];
uniform float uNLP;
uniform vec2 uPondC;
varying vec3 vN;
varying vec3 vW;
varying vec2 vInstVar;
flat varying float vM;
flat varying float vId;

float h3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

/* Smooth trilinearly-interpolated 3D value noise */
float snoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = h3(i + vec3(0.0, 0.0, 0.0));
  float n100 = h3(i + vec3(1.0, 0.0, 0.0));
  float n010 = h3(i + vec3(0.0, 1.0, 0.0));
  float n110 = h3(i + vec3(1.0, 1.0, 0.0));
  float n001 = h3(i + vec3(0.0, 0.0, 1.0));
  float n101 = h3(i + vec3(1.0, 0.0, 1.0));
  float n011 = h3(i + vec3(0.0, 1.0, 1.0));
  float n111 = h3(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);
  return mix(mix(nx00, nx10, u.y), mix(nx01, nx11, u.y), u.z);
}

float unpackShadow(vec2 uv) {
  vec4 c = textureLod(uShadowTex, uv, 0.0);
  return c.r + c.g / 255.0;
}

/* 12-tap Vogel disk soft PCF directional shadow with smooth edge fade outside village box */
float sampleShadow(vec3 wp, vec3 n) {
  vec4 sc = uShadowVP * vec4(wp + n * 1.25 + uL1 * 0.80, 1.0);
  vec3 sp = sc.xyz / sc.w * 0.5 + 0.5;
  vec2 edge = smoothstep(0.0, 0.08, sp.xy) * (1.0 - smoothstep(0.92, 1.0, sp.xy));
  float fade = edge.x * edge.y * (1.0 - smoothstep(0.95, 0.998, sp.z));
  if (fade <= 0.001) return 1.0;

  float lit = 0.0;
  float rad = max(2.0/2048.0,1.15/float(textureSize(uShadowTex,0).x));
  for (int i = 0; i < uTaps; i++) {
    float fi = float(i);
    float r = sqrt((fi + 0.5) / float(uTaps)) * rad;
    float a = fi * 2.399963;
    vec2 off = vec2(cos(a), sin(a)) * r;
    float sd = unpackShadow(sp.xy + off);
    lit += step(sp.z - 0.0020, sd);
  }
  vec2 moving=textureLod(uMovingShadow,sp.xy,0.).rg;
  float actor=step(sp.z-.002,moving.x+moving.y/255.);
  return mix(1.,min(lit/float(uTaps),actor),fade);
}

vec3 sampleRamp(int mi, float lum) {
  float rf = clamp(lum, 0.0, 1.0) * 61.0;
  int i0 = int(floor(rf));
  int i1 = min(i0 + 1, 61);
  vec3 c0 = texelFetch(uRamps, ivec2(i0, mi), 0).rgb;
  vec3 c1 = texelFetch(uRamps, ivec2(i1, mi), 0).rgb;
  return mix(c0, c1, fract(rf));
}

void main() {
  int mi = int(vM + 0.5);
  vec4 prm = texelFetch(uRamps, ivec2(62, mi), 0);

  // HDR Emissive surfaces (windows, fairy lights, lanterns, topper star, stained glass)
  if (prm.y > 0.5) {
    vec3 c = texelFetch(uRamps, ivec2(30, mi), 0).rgb;
    int fg = int(prm.z + 0.5);
    float s = fg > 0 ? uFlick[fg] : 1.0;
    float isWin = ((fg >= 1 && fg <= 5) || fg == 13) ? 1.0 : 0.0;
    float eGain = mix(uLampEmis, uWinEmis, isWin);
    float warmth = 0.92 + 0.14 * snoise3(vW * 0.32 + vec3(0.0, 0.0, uTime * 0.45));
    if(uCamp==1 && fg>0&&fg<5){
      float fold=.90+.08*sin(vW.x*1.35+sin(vW.z*.38));
      s*=fold*(.98-.48*smoothstep(3.,16.,vW.z));
    }
    float boost = mix(prm.y * 1.12, 0.72, uDay) * eGain;
    if(fg==9 || fg==10) {
      float cluster=floor(vW.z*0.25)+floor(vW.x*0.14);
      s*=0.86+0.34*pow(0.5+0.5*cos(cluster*4.85+uTime*2.7),3.0);
    }
    gl_FragColor = vec4(c * s * warmth * boost * mix(vec3(1.48,0.82,0.54),vec3(1.0),uDay), 1.0);
    return;
  }

  vec3 n = normalize(vN);
  vec3 V = normalize(uCamPos - vW);
  int mk = int(prm.w + 0.5);

  // Soft PCF directional shadow with controllable shadow depth
  float sh = sampleShadow(vW, n);
  float shDepth = clamp(uShadowStr * mix(0.50, 0.58, uDay), 0.0, 0.92);
  float shadowFactor = mix(1.0 - shDepth, 1.0, sh);

  float ndl = dot(n, uL1);
  float d1 = max(ndl, 0.0) * sh;
  float d2 = max(dot(n, uL2), 0.0);
  float up = n.z * 0.5 + 0.5;

  // Subsurface wrap lighting on snow & evergreen foliage for realistic winter softness
  float wrap = (mk == 0 || mk == 6 || mk == 9) ? max(0.0, (ndl + 0.26) / 1.26) * 0.14 * sh : 0.0;
  vec3 lt = uAmb * (0.38 + 0.62 * up) * mix(0.76, 1.0, sh) + uC1 * (d1 + wrap) + uC2 * d2;
  float lum = dot(lt, vec3(0.30, 0.52, 0.18)) * mix(0.72, 0.82, uDay) * mix(0.84, 1.0, shadowFactor);

  // Soft ground-contact ambient occlusion near z = 0 on vertical walls & tree trunks
  float wallContact = (1.0 - abs(n.z)) * (1.0 - smoothstep(0.0, 6.5, vW.z));
  lum -= wallContact * 0.12;

  float nSmooth = (snoise3(vW * 0.22) - 0.5) * prm.x;
  if (mk == 1) {
    // Coursed brickwork
    float row = floor(vW.z * 0.55);
    float u = (abs(n.x) > 0.5 ? vW.y : vW.x) * 0.28 + mod(row, 2.0) * 0.5;
    vec2 f = fract(vec2(u, vW.z * 0.55));
    float mortar = smoothstep(0.08, 0.16, f.x) * smoothstep(0.08, 0.16, 1.0 - f.x)
                 * smoothstep(0.10, 0.20, f.y) * smoothstep(0.10, 0.20, 1.0 - f.y);
    float brickVar = (h3(vec3(floor(u), row, floor((abs(n.x) > 0.5 ? vW.x : vW.y) * 0.2))) - 0.5) * 0.12;
    lum += mix(-0.12, brickVar, mortar);
  } else if (mk == 2) {
    // Natural stone ashlar masonry
    float row = floor(vW.z * 0.34);
    float u = (abs(n.x) > 0.5 ? vW.y : vW.x) * 0.20 + mod(row, 2.0) * 0.5;
    vec2 f = fract(vec2(u, vW.z * 0.34));
    float mortar = smoothstep(0.06, 0.14, f.x) * smoothstep(0.06, 0.14, 1.0 - f.x)
                 * smoothstep(0.08, 0.16, f.y) * smoothstep(0.08, 0.16, 1.0 - f.y);
    float stoneVar = (h3(vec3(floor(u), row, 3.0)) - 0.5) * 0.10;
    lum += mix(-0.10, stoneVar, mortar) + nSmooth * 0.4;
  } else if (mk == 3) {
    // Smooth wood plank grain
    float grain = sin((vW.x + vW.y) * 0.65 + snoise3(vW * 0.35) * 3.0) * 0.035;
    lum += grain + nSmooth * 0.35;
  } else if (mk == 5) {
    // Realistic Alpine Granite & Wind-Packed Snow Ridges
    float ridgeNoise = snoise3(vW * vec3(0.018, 0.018, 0.038)) * 0.14 + snoise3(vW * 0.08) * 0.06;
    float sunSlope = dot(n, uL1);
    lum = clamp(lum * mix(0.68, 1.12, smoothstep(-0.25, 0.60, sunSlope)) + ridgeNoise - 0.06, 0.03, 0.98);
  } else if (mk == 6) {
    // Boreal Spruce, Fir & Pine Needles: micro-needle texture + per-instance age/exposure variation
    float micro = (snoise3(vW * 0.85) - 0.5) * 0.11;
    float treeVar = (snoise3(vW * 0.035) - 0.5) * 0.14 + (vInstVar.x - 0.5) * 0.24;
    lum += micro + treeVar;
  } else if (mk == 7) {
    // 24-bit European Staggered Granite & Porphyry Cobblestone Street Paving with Snow-Dusted Seams
    float row = floor(vW.y * 0.42);
    float colU = vW.x * 0.34 + mod(row, 2.0) * 0.5 + sin(row * 0.7) * 0.15;
    vec2 f = fract(vec2(colU, vW.y * 0.42));
    float seam = smoothstep(0.07, 0.18, f.x) * smoothstep(0.07, 0.18, 1.0 - f.x)
               * smoothstep(0.08, 0.20, f.y) * smoothstep(0.08, 0.20, 1.0 - f.y);
    float cobHash = h3(vec3(floor(colU), row, 7.0));
    lum += mix(0.08, (cobHash - 0.5) * 0.16, seam) + nSmooth * 0.25;
  } else if (mk == 8) {
    // Horizontal Alpine Larch-Plank Chalet Siding
    float plank = fract(vW.z * 0.48);
    float groove = smoothstep(0.0, 0.12, plank) * smoothstep(0.0, 0.10, 1.0 - plank);
    float grain = sin((vW.x + vW.y) * 0.45 + snoise3(vW * 0.30) * 2.5) * 0.03;
    lum += mix(-0.11, grain, groove) + nSmooth * 0.30;
  } else if (mk == 9) {
    // Sculpted Wind-Drifted Roof Snow with clear directional gable slope contrast
    float bHash = h3(vec3(floor(vId / 256.0), 17.3, 9.1));
    float drift1 = snoise3(vW * vec3(0.07, 0.07, 0.10) + bHash * 19.0);
    float drift2 = snoise3(vW * 0.24 + bHash * 7.0);
    lum = lum * mix(0.80, 1.08, smoothstep(-0.35, 0.65, ndl)) + (drift1 - 0.5) * 0.14 + (drift2 - 0.5) * 0.06;
  } else if (mk == 10) {
    // Scalloped European Clay Barrel-Tiles, Slate Shingles & Wood Shakes
    float bHash = h3(vec3(floor(vId / 256.0), 13.7, 5.3));
    float cRow = floor(vW.z * 0.82);
    float along = (abs(n.x) > abs(n.y) ? vW.y : vW.x) * 0.54 + mod(cRow, 2.0) * 0.5;
    vec2 tf = fract(vec2(along, vW.z * 0.82));
    float arch = 0.16 * sin(tf.x * 3.14159);
    float overlap = smoothstep(0.04, 0.22, tf.y - arch);
    float sideSeam = smoothstep(0.05, 0.15, tf.x) * smoothstep(0.05, 0.15, 1.0 - tf.x);
    float tileVar = (h3(vec3(floor(along), cRow, bHash * 29.0)) - 0.5) * 0.16;
    lum += mix(-0.16, tileVar, overlap * sideSeam) + (1.0 - tf.y) * 0.05;
  } else {
    lum += nSmooth * 0.50 + (snoise3(vW * 0.05) - 0.5) * prm.x * 0.45;
  }

  vec3 col = sampleRamp(mi, lum);

  // Warm porphyry vs cool blue-granite per-cobblestone hue variation + snowy frost in seams
  if (mk == 7) {
    float row = floor(vW.y * 0.42);
    float colU = vW.x * 0.34 + mod(row, 2.0) * 0.5 + sin(row * 0.7) * 0.15;
    vec2 f = fract(vec2(colU, vW.y * 0.42));
    float seam = smoothstep(0.07, 0.18, f.x) * smoothstep(0.07, 0.18, 1.0 - f.x)
               * smoothstep(0.08, 0.20, f.y) * smoothstep(0.08, 0.20, 1.0 - f.y);
    float hueH = h3(vec3(floor(colU) + 11.0, row + 5.0, 13.0));
    vec3 stoneTint = mix(vec3(1.08, 0.95, 0.94), vec3(0.92, 0.97, 1.08), hueH);
    vec3 snowSeam = mix(vec3(0.46, 0.56, 0.88), vec3(0.86, 0.91, 0.99), uDay);
    float dust = snoise3(vec3(vW.xy*0.046,5.1))*0.6+snoise3(vec3(vW.xy*0.14,1.0))*0.4;
    float cover=smoothstep(0.24,0.7,dust);
    col=mix(col*stoneTint,snowSeam,0.22+0.65*cover+0.12*(1.0-seam));
  }

  // Per-pixel Alpine Granite Cliffs, Stratified Couloirs & Wind-Packed Snowfields (eliminates mesh triangle sawtooths!)
  if (mk == 5) {
    float strata = snoise3(vec3(vW.xy * 0.015, vW.z * 0.058)) * 0.62 + snoise3(vW * 0.048) * 0.38;
    float couloir = snoise3(vec3(vW.xy * 0.0055 + 4.2, vW.z * 0.014));
    float altSnow = smoothstep(55.0, 175.0, vW.z) * 0.06;
    float slopeVal = n.z + (strata - 0.5) * 0.24 + (couloir - 0.5) * 0.14 + altSnow;
    float rockAmt = 1.0 - smoothstep(0.70, 0.89, slopeVal);
    float rLit = clamp(lum * 1.12 + (strata - 0.5) * 0.22, 0.0, 1.0);
    vec3 rockDark = mix(vec3(0.08, 0.12, 0.25), vec3(0.16, 0.21, 0.34), uDay);
    vec3 rockMid  = mix(vec3(0.19, 0.26, 0.46), vec3(0.36, 0.43, 0.58), uDay);
    vec3 rockHi   = mix(vec3(0.36, 0.46, 0.70), vec3(0.58, 0.65, 0.78), uDay);
    vec3 rockCol  = rLit < 0.5 ? mix(rockDark, rockMid, rLit * 2.0) : mix(rockMid, rockHi, (rLit - 0.5) * 2.0);
    col = mix(col, rockCol, rockAmt * 0.94);
  }

  // Roof Snow & Shingle Realism: wind-scoured patches, underlying tile ribs & per-building material personality
  if (mk == 9) {
    float bHash = h3(vec3(floor(vId / 256.0), 17.3, 9.1));
    float steep = 1.0 - smoothstep(0.52, 0.85, n.z);
    float windField = snoise3(vW * 0.082 + vec3(bHash * 23.0, bHash * 11.0, 0.0)) * 0.64
                    + snoise3(vW * 0.23 + bHash * 5.0) * 0.36;
    float cRow = floor(vW.z * 0.82);
    float along = (abs(n.x) > abs(n.y) ? vW.y : vW.x) * 0.54 + mod(cRow, 2.0) * 0.5;
    vec2 tf = fract(vec2(along, vW.z * 0.82));
    float arch = 0.15 * sin(tf.x * 3.14159);
    float tileRib = smoothstep(0.03, 0.24, tf.y - arch) * smoothstep(0.05, 0.16, tf.x) * smoothstep(0.05, 0.16, 1.0 - tf.x);

    float scourThresh = mix(0.67, 0.35, steep) + (bHash - 0.5) * 0.28;
    float barePatch = smoothstep(scourThresh, scourThresh + 0.19, windField) * (0.30 + 0.70 * steep);
    float thinCrust = smoothstep(scourThresh - 0.22, scourThresh + 0.05, windField);

    float rKind = fract(bHash * 5.71);
    vec3 subDark = rKind < 0.42 ? vec3(0.28, 0.11, 0.10) : (rKind < 0.76 ? vec3(0.11, 0.15, 0.28) : vec3(0.20, 0.12, 0.08));
    vec3 subLit  = rKind < 0.42 ? vec3(0.66, 0.28, 0.21) : (rKind < 0.76 ? vec3(0.28, 0.36, 0.56) : vec3(0.45, 0.30, 0.19));
    vec3 tileCol = mix(subDark, subLit, clamp(lum * 1.15, 0.0, 1.0)) * mix(0.74, 1.06, tileRib);

    col *= mix(1.0, mix(0.90, 1.02, tileRib), thinCrust * 0.58);
    col = mix(col, tileCol, clamp(barePatch * 0.88, 0.0, 0.88));
  } else if (mk == 10) {
    float cRow = floor(vW.z * 0.82);
    float along = (abs(n.x) > abs(n.y) ? vW.y : vW.x) * 0.54 + mod(cRow, 2.0) * 0.5;
    vec2 tf = fract(vec2(along, vW.z * 0.82));
    float frostCrevice = (1.0 - smoothstep(0.04, 0.24, tf.y)) * smoothstep(0.25, 0.85, n.z) * 0.34;
    vec3 frostTint = mix(vec3(0.42, 0.54, 0.86), vec3(0.86, 0.91, 0.99), uDay);
    col = mix(col, frostTint, frostCrevice);
  }

  // Boreal forest organic hue richness (per-instance olive pine / dark hunter spruce / frosty blue fir + needle frost)
  if (mk == 6) {
    float hueMix = clamp(vInstVar.y * 0.72 + snoise3(vW * 0.026) * 0.28, 0.0, 1.0);
    vec3 warmOlive = vec3(1.10, 1.02, 0.80);
    vec3 deepSpruce = vec3(0.92, 1.02, 0.93);
    vec3 blueFir = vec3(0.84, 0.99, 1.15);
    vec3 specTint = hueMix < 0.5 ? mix(warmOlive, deepSpruce, hueMix * 2.0) : mix(deepSpruce, blueFir, (hueMix - 0.5) * 2.0);
    col *= specTint * mix(0.84, 1.14, vInstVar.x);

    // Natural rime frost dusting on upper outer needles (stronger at higher alpine elevation & blue-fir variants)
    float altFrost = smoothstep(22.0, 95.0, vW.z) * 0.22 + smoothstep(0.55, 0.98, vInstVar.y) * 0.20;
    float upperBough = smoothstep(0.32, 0.88, n.z) * smoothstep(0.35, 0.78, snoise3(vW * 0.45));
    vec3 rimeCol = mix(vec3(0.36, 0.48, 0.80), vec3(0.84, 0.90, 0.98), uDay);
    col = mix(col, rimeCol, clamp(upperBough * altFrost, 0.0, 0.52));

    float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * max(0.0, n.z) * 0.12;
    col += mix(vec3(0.11, 0.18, 0.32), vec3(0.24, 0.30, 0.26), uDay) * rim * sh;
  }

  // Subtle physical Blinn-Phong specular sheen on snow crystals, baubles, brass & timber
  vec3 H = normalize(uL1 + V);
  float specBase = max(dot(n, H), 0.0);
  if (mk == 0 && n.z > 0.35) {
    // Delicate fresh-snow micro-sparkle sheen
    float snowSpec = pow(specBase, 28.0) * 0.10 * sh;
    col += uC1 * snowSpec;
  } else if (mk == 3 || mk == 7 || mk == 8) {
    col += uC1 * pow(specBase, 22.0) * 0.07 * sh;
  }

  // Realistic Frozen Pond & Canal Ice: Fresnel sky reflection, specular sun/moon glint & warm lantern streaks
  if (mk == 4) {
    vec2 pd = (vW.xy - uPondC) / vec2(52.0, 38.0);
    float pr = clamp(length(pd), 0.0, 1.0);
    float frostRim = smoothstep(0.55, 1.0, pr);
    float fresnel = pow(1.0 - max(dot(n, V), 0.0), 3.5);
    vec3 skyRefl = mix(vec3(0.18, 0.28, 0.62), vec3(0.68, 0.84, 0.98), uDay);
    skyRefl = mix(skyRefl, vec3(0.82, 0.48, 0.44), uDusk * 0.65);
    float iceSpec = pow(specBase, 64.0) * 0.35 * sh;
    float iceTex = 0.04 * (snoise3(vW * 0.18) - 0.5);
    col = mix(col * vec3(0.86, 0.95, 1.06), vec3(0.76, 0.88, 0.99), frostRim * 0.55);
    col = mix(col, skyRefl, clamp(fresnel * 0.48, 0.0, 0.45)) + uC1 * iceSpec + iceTex;
  }

  // Physically-inspired warm inverse-square light pools spilling onto snow, walls, trees & reflecting on ice
  // Separate blue hour values for the valley, snowy escarpments and pine silhouettes.
  float distant = smoothstep(218.0,625.0,length(vW.xy));
  float blueHour=(1.0-uDay)*(1.0-0.8*max(uDusk,uDawn));
  vec3 moonlight=col*vec3(0.52,0.74,0.80)+vec3(0.012,0.035,0.059);
  moonlight=mix(moonlight,vec3(0.047,0.13,0.226)+moonlight*0.32,distant);
  col=mix(col,moonlight,blueHour);
  float pool = 0.0;
  float iceRefl = 0.0;
  vec2 toC=mk==4?normalize(uCamPos.xy-vW.xy+vec2(.001)):vec2(0.);
  float nightW = (1.0 - uDay * 0.88) + uDusk * 0.32;
  if (max(abs(vW.x), abs(vW.y)) < 435.0 && nightW > 0.02) {
    ivec2 tile=ivec2(floor(vW.xy/32.0))+16;
    ivec4 ids=ivec4(0);
    for (int slot=0;slot<64;slot++) {
      if((slot&3)==0)ids=ivec4(texelFetch(uGrid,ivec2(tile.x*16+(slot>>2),tile.y),0)*255.+.5);
      int i=ids[slot&3]-1;
      if(i<0)break;
      vec4 L = uLP[i];
      vec2 dxy = abs(vW.xy - L.xy);
      if (max(dxy.x, dxy.y) > L.w * 1.17) continue;
      int lg = int(uLPGrp[i] + 0.5);
      float isWinPool = ((lg >= 1 && lg <= 5) || lg == 13) ? 1.0 : 0.0;
      float srcScale = mix(uLampEmis, uWinEmis, isWinPool);
      float lf = (lg > 0 ? clamp((uFlick[lg] - 0.15) / 0.85, 0.0, 1.25) : 1.0) * srcScale;
      float d2L = dot(dxy, dxy) / (L.w * L.w);
      if (d2L < 1.35) {
        float atten = 1.0 / (1.0 + d2L * 3.2) - 1.0 / (1.0 + 1.35 * 3.2);
        atten = max(0.0, atten) * 1.25;
        float zFade = 1.0 - smoothstep(12.0, 48.0, abs(vW.z - L.z));
        float flk = 0.93 + 0.07 * sin(uTime * 2.1 + float(i) * 1.9);
        pool += atten * lf * zFade * flk;
        if (mk == 4) {
          // Elongated specular reflection streak on pond ice toward camera
          vec2 toL = normalize(L.xy - vW.xy + vec2(0.001));

          float align = max(0.0, dot(-toL, toC));
          iceRefl += atten * lf * (0.5 + 1.2 * (uTaps==3?align*align*align*align:pow(align, 6.0)));
        }
      }
    }
  }
  float surfCatch = mk == 4 ? 0.85 : mix(0.32, 1.0, smoothstep(0.05, 0.85, n.z));
  if(uCamp==1)pool*=.65;
  float pAmt = clamp(pool * 1.04 * uPoolGain, 0.0, 1.0) * surfCatch * clamp(nightW, 0.0, 1.0);
  vec3 warmGlow = col * vec3(1.42, 1.08, 0.60) + vec3(0.66, 0.262, 0.064);
  col = mix(col, warmGlow, pAmt);
  if (mk == 4) {
    col += vec3(1.0, 0.72, 0.28) * clamp(iceRefl * 0.40 * uPoolGain, 0.0, 0.65) * clamp(nightW, 0.0, 1.0);
  }

  // Light from the rink-side lanterns stretches toward the viewer on rough ice.
  if(mk==4 && length(vW.xy-uPondC)<60.0){
    vec2 sight=normalize(V.xy+vec2(0.0001));
    float grain=uTaps<=5?0.48:snoise3(vec3(vW.xy*vec2(0.23,1.9),3.0));
    vec2 lights[3]=vec2[3](vec2(-66.,26.),vec2(-12.,42.),vec2(-86.,-86.));
    float shine=0.;
    for(int j=0;j<3;j++){
      vec2 offset=vW.xy-lights[j];
      float reach=dot(offset,sight);
      float across=dot(offset,vec2(-sight.y,sight.x));
      float ribbon=across/(1.3+0.055*max(0.,reach));
      shine+=exp(-ribbon*ribbon)*smoothstep(0.,10.,reach)*(1.-smoothstep(15.,86.,reach));
    }
    col=mix(col,vec3(0.095,0.235,0.36),0.38*blueHour);
    col+=vec3(0.75,0.36,0.11)*shine*(0.2+grain)*uFlick[12]*blueHour;
  }

  // Alpenglow on high snow peaks at Dusk & Dawn
  if (mk == 5 && (uDusk + uDawn) > 0.02 && vW.z > 55.0) {
    float peakGlow = smoothstep(55.0, 190.0, vW.z) * max(0.2, dot(n, normalize(vec3(-0.7, -0.3, 0.6))));
    vec3 alpenCol = mix(vec3(1.0, 0.52, 0.36), vec3(1.0, 0.68, 0.58), uDawn / max(0.01, uDusk + uDawn));
    col = mix(col, col * vec3(0.85) + alpenCol * 0.48, peakGlow * clamp(uDusk * 0.75 + uDawn * 0.65, 0.0, 0.8));
  }

  // Realistic exponential atmospheric perspective (aerial mist matching horizon sky!)
  float camDist = length(vW - uCamPos);
  float rWorld = length(vW.xy);
  float fogAmt = 1.0 - exp(-max(0.0, rWorld - 430.0) * 0.00090);
  // Subtle low valley mist tucked at the base of distant foothills
  float valleyMist = smoothstep(420.0, 780.0, rWorld) * (1.0 - smoothstep(4.0, 62.0, vW.z)) * 0.24;
  vec3 hN = vec3(0.112, 0.24, 0.39);
  vec3 hD = vec3(0.70, 0.85, 0.98);
  vec3 hS = vec3(0.88, 0.46, 0.38);
  vec3 hR = vec3(0.88, 0.62, 0.56);
  vec3 hazeCol = mix(hN, hD, uDay);
  hazeCol = mix(hazeCol, hS, uDusk * 0.78);
  hazeCol = mix(hazeCol, hR, uDawn * 0.72);
  col = mix(col, hazeCol * uSkyGain, clamp(fogAmt * 0.68 + valleyMist, 0.0, 0.82));

  if(uCamp==1){
    float haze=smoothstep(90.,490.,rWorld);
    if(mk==11){
      vec3 R=reflect(-V,n);
      float ridge=snoise3(vec3(R.xy*48.,3.))*.19+snoise3(vec3(R.xy*11.,4.))*.27;
      float gleam=smoothstep(.02,.08,R.z-ridge+.12);
      col=col*(.66+.23*gleam)+vec3(.11,.20,.27)*gleam*(.4+.6*uDay);
      col+=vec3(.13,.21,.26)*pow(1.-abs(dot(V,n)),2.);
    }
    if(vW.z<.1&&rWorld<96.){
      float textureSnow=snoise3(vW*.26)*.12+snoise3(vW*.054)*.22;
      col*=.80+textureSnow;
    }
    col=mix(col,hazeCol*uSkyGain,haze*.68);
    if(vW.z<.15&&rWorld<101.){
      // The path of two snow-packed ruts curves out of the clearing.
      float path= vW.x - (48.+.48*(vW.y+49.)+.006*(vW.y+49.)*(vW.y+49.));
      float dist=abs(abs(path)-9.+.25*sin(vW.y*.4));
      float tyre=(1.-smoothstep(1.35,2.1,dist))*(1.-smoothstep(-52.,-28.,vW.y));
      float tread=smoothstep(.35,.52,fract((vW.y+.52*abs(path))*.52));
      col*=1.-tyre*(.09+.13*tread);
    }
    vec3 ray=vec3(0.,-24.,6.)-vW;
    float d=length(ray);
    float facing=max(.0,dot(n,ray/max(.01,d)));
    float firelight=(.14+facing*.86)*uFlick[15]*(1.-smoothstep(8.,56.,d))/(1.+.0018*d*d);
    col+=vec3(1.,.352,.065)*firelight*(.68+col*1.44)*mix(2.2,1.25,smoothstep(3.,16.,vW.z))*(1.-.72*uDay);
  }

  // Time-of-day atmospheric color balance
  vec3 tint = mix(vec3(0.93, 0.96, 1.05), vec3(1.01, 1.00, 0.97), uDay);
  tint = mix(tint, vec3(1.06, 0.93, 0.89), uDusk * 0.40);
  col = max(col * tint, vec3(0.0));

  gl_FragColor = vec4(col, 1.0);
}`,V_=`
varying vec3 vN;
varying vec3 vW;
flat varying float vM;
flat varying float vId;
void main() {
  float v = vId + 0.5;
  float r = floor(v / 65536.0);
  float g = floor(mod(v / 256.0, 256.0));
  float b = mod(floor(v), 256.0);
  gl_FragColor = vec4(r, g, b, 255.0) / 255.0;
}`;function Wp(n){return new nn({uniforms:{uRamps:{value:n},uGrid:{value:null},uTaps:{value:12},uCamp:{value:0},uMovingShadow:{value:null},uShadowTex:{value:null},uShadowVP:{value:new we},uL1:{value:new V(-.52,-.44,.73).normalize()},uL2:{value:new V(.68,.32,.52).normalize()},uC1:{value:new V(.78,.84,.96)},uC2:{value:new V(.32,.24,.18)},uAmb:{value:new V(.32,.36,.52)},uCamPos:{value:new V(0,-680,260)},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uTime:{value:0},uWindSway:{value:1},uShadowStr:{value:1},uPoolGain:{value:1},uWinEmis:{value:1},uLampEmis:{value:1},uSkyGain:{value:.92},uFlick:{value:new Float32Array(16).fill(1)},uLP:{value:Array.from({length:64},()=>new tn)},uLPGrp:{value:new Float32Array(64)},uNLP:{value:0},uPondC:{value:new Bt(-66,-20)}},vertexShader:Tu,fragmentShader:G_,side:wn})}var Xp=()=>new nn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:Tu,fragmentShader:V_,side:wn}),qp=()=>new nn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:Tu,fragmentShader:H_,side:wn});function _c(n,t,e){let i=new an,s=new Float32Array(n*4),r=new Float32Array(n*3),o=os(12945);for(let c=0;c<s.length;c++)s[c]=o();for(let c=3;c<s.length;c+=4)s[c]=Math.pow(s[c],1.8);i.setAttribute("position",new hn(r,3)),i.setAttribute("aS",new hn(s,4)),i.boundingSphere=new Pn(new V,1e5);let a=new nn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new Bt(6,2)},uDrift:{value:new V},uBoxMin:{value:t},uBoxSize:{value:e},uDay:{value:0},uSz:{value:1}},vertexShader:`
      attribute vec4 aS;
      uniform float uTime, uSz;
      uniform vec2 uWind;
      uniform vec3 uBoxMin, uBoxSize, uDrift;
      varying float vA;
      varying float vS;
      varying float vKind, vAngle;
      void main() {
        float sz = aS.w;
        vKind=fract(aS.y*73.42+aS.z*12.98);
        vAngle=aS.z*6.28+uTime*(aS.x-.5)*1.5;
        vS=sz;
        // Reserve one in sixteen flakes for the space in front of nearby roofs.
        // Overscan keeps wrap points outside the frame, even for large crystals.
        if(gl_VertexID%16==0){
          float nearWeight=aS.z;
          float drift=.75+.65*nearWeight;
          float phase=6.28318*aS.x;
          vec2 offset=vec2(
            uWind.x*.00165*drift+.009*sin(uTime*(.58+sz)+phase),
            -uTime*(.057+.058*nearWeight+.035*sz)+.004*cos(uTime*.93+phase));
          offset+=uDrift.xy*drift+vec2(cos(vAngle),sin(vAngle))*uDrift.z*.026;
          float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
          offset.x*=1.77778/aspect;
          vec2 screen=fract(aS.xy+offset)*1.10-.05;
          float depth=mix(52.,14.,nearWeight);
          vec2 xy=(screen*2.-1.)*depth/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
          gl_Position=projectionMatrix*vec4(xy,-depth,1.);
          float lower=1.-smoothstep(.06,.57,screen.y);
          float diameter=1.55+1.6*nearWeight+1.3*sz+.46*lower;
          if(vKind>.978)diameter=7.+4.*nearWeight;
          gl_PointSize=diameter*uSz;
          vA=(.46+.33*sz+.14*nearWeight+.055*lower)*(1.-.58*smoothstep(.28,.92,screen.y));
          return;
        }
        float spd = (0.80 + sz * 1.35) * 14.5;
        vec3 p;
        p.z = uBoxSize.z - mod(aS.z * uBoxSize.z + uTime * spd, uBoxSize.z);
        float k = 0.55 + sz * 0.55;
        // Reject fully faded flakes before wind trigonometry and rasterization.
        if(p.z<.4||p.z>uBoxSize.z-.4){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;vA=0.;return;}
        p.x = mod(aS.x * uBoxSize.x + uWind.x * k + sin(uTime * (0.65 + sz) + aS.x * 40.0) * 3.6, uBoxSize.x);
        p.y = mod(aS.y * uBoxSize.y + uWind.y * k + cos(uTime * 0.72 + aS.y * 30.0) * 2.4, uBoxSize.y);
        vec4 mv = viewMatrix * vec4(uBoxMin + p, 1.0);
        gl_Position = projectionMatrix * mv;
        if(mv.z<=-515.||mv.z>=-8.||any(greaterThan(abs(gl_Position.xy),gl_Position.ww*1.08))){
          gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;vA=0.;return;
        }
        float vis=smoothstep(0.,13.,p.z)*(1.-smoothstep(uBoxSize.z-15.,uBoxSize.z,p.z))*smoothstep(8.,75.,-mv.z);
        float distScale = clamp(620.0 / max(150.0, -mv.z), 0.45, 2.6);
        gl_PointSize = clamp((0.94 + sz * 1.68) * uSz * distScale, 1.15, 4.5);
        if(vKind>.978)gl_PointSize*=1.+1.9*smoothstep(1.35,2.4,distScale);
        float distFade = 1.0 - smoothstep(165.0, 515.0, -mv.z);
        vA = (0.42 + 0.50 * sz) * vis * distFade;

      }`,fragmentShader:`
      varying float vA;
      varying float vS;
      varying float vKind, vAngle;
      uniform float uDay;
      void main() {
        if (vA < 0.01) discard;
        vec2 c = gl_PointCoord - 0.5;
        if(vKind>.978){
          float r=length(c);
          float theta=mod(atan(c.y,c.x+.00001)+vAngle+0.523599,1.047198)-.523599;
          vec2 q=r*vec2(cos(theta),abs(sin(theta)));
          float fork=abs(q.x-q.y-.235);
          float shape=min(q.y,max(fork,q.y-.112));
          if(r>.49||shape>.057)discard;
          gl_FragColor=vec4(.89,.95,1.,vA*.88);return;
        }
        if(vKind>.80)c=mat2(cos(vAngle),sin(vAngle),-sin(vAngle),cos(vAngle))*c*vec2(1.,1.43);
        float r2 = dot(c, c) * 4.0;
        if (r2 > 1.0) discard;
        float alpha = vA * exp(-r2 * 0.94) * (1.0 - r2 * 0.7);
        vec3 col = mix(vec3(0.82, 0.90, 1.0), vec3(1.0), smoothstep(0.15, 0.65, vS));
        gl_FragColor = vec4(col * mix(1.0, 0.97, uDay), alpha);
      }`}),l=new ks(i,a);return l.frustumCulled=!1,l}function yc(n){let e=n.length*20,i=new Float32Array(e*3),s=new Float32Array(e*4),r=new Float32Array(e*4);n.forEach((c,u)=>{let p=c[3]??1;for(let d=0;d<20;d++){let f=u*20+d;s.set([d/20,Math.random(),Math.random(),Math.random()],f*4),r.set([c[0],c[1],c[2],p],f*4)}});let o=new an;o.setAttribute("position",new hn(i,3)),o.setAttribute("aS",new hn(s,4)),o.setAttribute("aO",new hn(r,4)),o.boundingSphere=new Pn(new V,1e5);let a=new nn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new Bt(6,2)},uSz:{value:1},uDay:{value:0}},vertexShader:`
      attribute vec4 aS;
      attribute vec4 aO;
      uniform float uTime, uSz;
      uniform vec2 uWind;
      varying float vA;
      varying float vSc;
      void main() {
        float sc = aO.w;
        float life = mix(3.6, 8.8, sc);
        float t = mod(uTime + aS.x * life, life) / life;
        vec3 drift = vec3(
          uWind.x * t * t * (5.0 * sc) + sin(t * 6.5 + aS.y * 20.0) * (1.8 * sc),
          uWind.y * t * t * (5.0 * sc) + cos(t * 5.2 + aS.z * 20.0) * (1.2 * sc),
          1.5 + t * (40.0 * sc)
        );
        vec4 mv = viewMatrix * vec4(aO.xyz + drift, 1.0);
        gl_Position = projectionMatrix * mv;
        float distScale = clamp(620.0 / max(180.0, -mv.z), 0.5, 2.2);
        gl_PointSize = max(2.0, (2.8 + t * 12.0 * sc) * uSz * distScale);
        vA = (1.0 - t) * smoothstep(0.0, 0.14, t) * mix(0.21, 0.29, sc);
        vSc = sc;
      }`,fragmentShader:`
      varying float vA;
      varying float vSc;
      uniform float uDay;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c) * 4.0;
        if (r2 > 1.0) discard;
        float a = vA * exp(-r2 * 2.2) * (1.0 - r2);
        vec3 col = mix(vec3(0.98, 0.95, 0.90), vec3(0.78, 0.86, 0.99), step(0.6, vSc));
        gl_FragColor = vec4(mix(col, vec3(0.94, 0.96, 0.99), uDay), a);
      }`}),l=new ks(o,a);return l.frustumCulled=!1,l}function Mc(n=180){let t=new Float32Array(n*3),e=new Float32Array(n*3),i=new Float32Array(n),s=new an;s.setAttribute("position",new hn(t,3)),s.setAttribute("aCol",new hn(e,3)),s.setAttribute("aSz",new hn(i,1)),s.boundingSphere=new Pn(new V,1e5);let r=new nn({transparent:!0,depthWrite:!1,uniforms:{uSz:{value:1}},vertexShader:`
      attribute vec3 aCol;
      attribute float aSz;
      uniform float uSz;
      varying vec3 vCol;
      varying float vVis;
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float distScale = clamp(620.0 / max(180.0, -mv.z), 0.5, 2.2);
        gl_PointSize = max(0.0, aSz * 1.4 * uSz * distScale);
        vCol = aCol;
        vVis = step(0.15, aSz);
      }`,fragmentShader:`
      varying vec3 vCol;
      varying float vVis;
      void main() {
        if (vVis < 0.5) discard;
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c) * 4.0;
        if (r2 > 1.0) discard;
        gl_FragColor = vec4(vCol * 1.25, 1.0 - r2);
      }`}),o=new ks(s,r);o.frustumCulled=!1;let a=[],l=0;for(let p=0;p<n;p++)a.push({x:0,y:0,z:-999,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.9,b:.4});function c(p,d,f,h=26,_=[[1,.88,.35],[1,.97,.78],[.65,.88,1]]){for(let g=0;g<h;g++){let x=a[l];l=(l+1)%n;let S=Math.random()*Math.PI*2,A=8+Math.random()*24,w=_[g%_.length];x.x=p+(Math.random()-.5)*6,x.y=d+(Math.random()-.5)*6,x.z=f+(Math.random()-.5)*6,x.vx=Math.cos(S)*A,x.vy=Math.sin(S)*A,x.vz=14+Math.random()*26,x.life=.75+Math.random()*.75,x.maxLife=x.life,x.r=w[0],x.g=w[1],x.b=w[2]}}function u(p){let d=!1;for(let f=0;f<n;f++){let h=a[f];if(h.life>0){d=!0,h.life-=p,h.x+=h.vx*p,h.y+=h.vy*p,h.z+=h.vz*p,h.vz-=28*p;let _=Math.max(0,h.life/h.maxLife);t[f*3]=h.x,t[f*3+1]=h.y,t[f*3+2]=h.z,e[f*3]=h.r,e[f*3+1]=h.g,e[f*3+2]=h.b,i[f]=_>.15?1.5+_*2.2:0}else i[f]>0&&(d=!0,i[f]=0)}d&&(s.attributes.position.needsUpdate=!0,s.attributes.aCol.needsUpdate=!0,s.attributes.aSz.needsUpdate=!0)}return{points:o,spawn:c,tick:u}}function Yp({cx:n=0,cy:t=0,ax:e=54,ay:i=36,z:s=.76,maxSegs:r=4096,life:o=15.5}={}){let a=r*6,l=new Float32Array(a*3),c=new Float32Array(a*3);for(let y=0;y<a;y++)c[y*3+1]=-1e5;let u=new an,p=new hn(l,3),d=new hn(c,3);p.setUsage(tc),d.setUsage(tc),u.setAttribute("position",p),u.setAttribute("aMeta",d),u.boundingSphere=new Pn(new V(n,t,s),1e5);let f=new nn({transparent:!0,depthTest:!0,depthWrite:!1,side:wn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uLife:{value:o},uDay:{value:0}},vertexShader:`
      attribute vec3 aMeta;
      varying float vSide;
      varying float vBirth;
      varying float vPress;
      void main() {
        vSide = aMeta.x;
        vBirth = aMeta.y;
        vPress = aMeta.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uTime, uLife, uDay;
      varying float vSide;
      varying float vBirth;
      varying float vPress;
      void main() {
        float age = uTime - vBirth;
        if (age < 0.0 || age > uLife || vPress <= 0.01) discard;
        float u = age / uLife;
        float fade = pow(1.0 - smoothstep(0.22, 1.0, u), 1.35);
        float d = abs(vSide);
        // Razor-crisp pulverized frost core + soft etched ice groove shoulder
        float core = smoothstep(0.68, 0.0, d);
        float halo = smoothstep(1.0, 0.18, d);
        float fresh = exp(-age * 0.85);
        vec3 grooveCol = mix(vec3(0.64, 0.82, 0.98), vec3(0.84, 0.93, 1.0), uDay);
        vec3 frostCol  = mix(vec3(0.88, 0.96, 1.05), vec3(0.99, 1.00, 1.02), uDay);
        vec3 col = mix(grooveCol, frostCol, clamp(core * 0.72 + fresh * 0.35, 0.0, 1.0));
        float alpha = (halo * 0.36 + core * 0.44 + fresh * core * 0.18) * fade * clamp(vPress, 0.25, 1.15);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }`}),h=new Pe(u,f);h.frustumCulled=!1;let _=0,g=!1,x=Math.max(4,e-1.4),S=Math.max(4,i-1.4);function A(y,v,b,I,E,P,O,B,L,q,W,G){let it=_*6;_=(_+1)%r;let K=(st,at,Tt,Zt,rt,yt)=>{let Mt=(it+st)*3;l[Mt]=at,l[Mt+1]=Tt,l[Mt+2]=s,c[Mt]=Zt,c[Mt+1]=rt,c[Mt+2]=yt};K(0,y,v,-1,E,P),K(1,b,I,1,E,P),K(2,O,B,-1,W,G),K(3,b,I,1,E,P),K(4,L,q,1,W,G),K(5,O,B,-1,W,G),g=!0}function w(y=.26){let v=!1,b=!1,I=0,E=0,P=0,O=0,B=0,L=0,q=0,W=0,G=0;return{breakStroke(){v=!1,b=!1,G=0},step(it,K,st,at,Tt=1){let Zt=((it-n)/x)**2+((K-t)/S)**2<=1;if(!at||!Zt){v=!1,b=!1,G=0;return}if(!v){v=!0,b=!1,I=it,E=K,P=st,O=Tt*.45,G=0;return}let rt=it-I,yt=K-E,Mt=Math.hypot(rt,yt);if(Mt>6.5){I=it,E=K,P=st,O=Tt*.45,b=!1,G=0;return}if(Mt<.34)return;G+=Mt;let Xt=-yt/Mt,pt=rt/Mt,Kt=.48+.52*Math.min(1,G/2.2),ie=y*Kt*(.78+.24*Math.min(1.3,Tt)),Qt=it+Xt*ie,fe=K+pt*ie,ve=it-Xt*ie,dt=K-pt*ie;if(!b){let vt=ie*.45;B=I+Xt*vt,L=E+pt*vt,q=I-Xt*vt,W=E-pt*vt,b=!0}A(B,L,q,W,P,O,Qt,fe,ve,dt,st,Tt),I=it,E=K,P=st,O=Tt,B=Qt,L=fe,q=ve,W=dt}}}function M(y,v=0){g&&(p.needsUpdate=!0,d.needsUpdate=!0,g=!1),f.uniforms.uTime.value=y,f.uniforms.uDay.value=v}return{mesh:h,makeEmitter:w,update:M}}var Au=`
vec3 halo(vec2 vUv,vec2 px){
    vec3 scatter=vec3(0.);
    for(int i=0;i<3;i++){
      if(uBlur==1&&i==1)continue;
      float lod=float(i)+1.4+log2(max(0.65,res.y/540.0));
      vec2 r=exp2(lod)*px*1.1;
      vec3 light=textureLod(tLights,vUv+r,lod).rgb+textureLod(tLights,vUv-r,lod).rgb
                +textureLod(tLights,vUv+vec2(r.x,-r.y),lod).rgb
                +textureLod(tLights,vUv+vec2(-r.x,r.y),lod).rgb;
      scatter+=light*(0.175-0.032*float(i));
    }

    return scatter*(uBlur==1?1.5:1.);
}`,Zp=`
uniform sampler2D tC, tI, tLights;
uniform int uBlur;
uniform float uForest;
uniform vec2 res;
${Au}
uniform float uTime, uDay, uDusk, uDawn, uHoverObj, uGlow, uPan, uHor, uAurora, uEvents, uOutline;
uniform float uExposure, uContrast, uSkyGain;
varying vec2 vUv;

float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

float snoise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x),
             mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y);
}

float idAt(vec2 uv) {
  vec4 c = texture2D(tI, uv);
  return floor(c.r * 255.0 + 0.5) * 65536.0 + floor(c.g * 255.0 + 0.5) * 256.0 + floor(c.b * 255.0 + 0.5);
}

vec3 skyColor(vec2 uv, vec2 fp) {
  float t = clamp((uv.y - uHor) / max(0.05, 1.0 - uHor), 0.0, 1.0);
  float ts = pow(t, 0.82);

  vec3 hN = vec3(0.112, 0.24, 0.39), mN = vec3(0.067, 0.15, 0.29), tN = vec3(0.033, 0.071, 0.175);
  vec3 hD = vec3(0.70, 0.85, 0.98), mD = vec3(0.38, 0.67, 0.95), tD = vec3(0.16, 0.41, 0.82);
  vec3 hS = vec3(0.96, 0.48, 0.34), mS = vec3(0.54, 0.28, 0.56), tS = vec3(0.10, 0.12, 0.36);
  vec3 hR = vec3(0.95, 0.65, 0.55), mR = vec3(0.56, 0.45, 0.70), tR = vec3(0.15, 0.23, 0.54);

  vec3 hz = mix(hN, hD, uDay);
  vec3 md = mix(mN, mD, uDay);
  vec3 tp = mix(tN, tD, uDay);
  hz = mix(hz, hS, uDusk); md = mix(md, mS, uDusk); tp = mix(tp, tS, uDusk);
  hz = mix(hz, hR, uDawn); md = mix(md, mR, uDawn); tp = mix(tp, tR, uDawn);

  vec3 c = ts < 0.44
    ? mix(hz, md, smoothstep(0.0, 0.44, ts))
    : mix(md, tp, smoothstep(0.44, 1.0, ts));

  float night = (1.0 - uDay) * (1.0 - uDusk * 0.45) * (1.0 - uDawn * 0.55);

  // Soft drifting alpine clouds
  if (uDay + uDusk + uDawn > 0.08 && uv.y > uHor) {
    vec2 cp = vec2(uv.x * 3.8 + uPan * 0.0018 + uTime * 0.004, (uv.y - uHor) * 7.5);
    float cl = snoise2(cp) * 0.6 + snoise2(cp * 2.3 + 4.1) * 0.4;
    float cloudAmt = smoothstep(0.54, 0.86, cl) * smoothstep(0.02, 0.25, t) * (1.0 - smoothstep(0.65, 0.98, t));
    vec3 cloudCol = mix(vec3(1.0, 0.99, 1.0), vec3(1.0, 0.72, 0.58), uDusk * 0.8 + uDawn * 0.5);
    c = mix(c, cloudCol, cloudAmt * clamp(uDay * 0.36 + (uDusk + uDawn) * 0.40, 0.0, 0.44));
  }

  // Silky 24-bit Aurora Borealis curtains
  if (uAurora > 0.01 && night > 0.05 && uv.y > uHor) {
    float ax = uv.x * 3.4 + uPan * 0.0022;
    float wave = 0.061 + sin(ax * 2.1 + uTime * 0.18) * 0.042 + sin(ax * 4.7 - uTime * 0.12) * 0.020;
    float dy=(uv.y-0.825-wave)/0.07;
    float band=exp(-dy*dy);
    float curtain = 0.73 + 0.27 * sin(ax * 13.0 + uTime * 0.52 + sin(ax * 4.8) * 2.2);
    float aur = band * pow(curtain, 1.4) * uAurora * night * 0.22;
    vec3 aurCol = mix(vec3(0.10, 0.90, 0.66), vec3(0.48, 0.30, 0.95), smoothstep(0.73, 0.94, uv.y));
    c += aurCol * aur * smoothstep(uHor,uHor+0.075,uv.y);
  }

  // Crisp stars & shooting star
  if (night > 0.02) {
    vec2 sp = vec2(uv.x * 520.0 + uPan * 0.42, uv.y * 292.0);
    vec2 cell = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float rs = h2(cell);
    if (rs > 0.988) {
      float twinkle = 0.45 + 0.55 * (0.5 + 0.5 * sin(uTime * (1.5 + rs * 16.0) + rs * 100.0));
      float d = length(f);
      float glow = smoothstep(0.46, 0.05, d) * twinkle;
      vec3 sCol = mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.96, 0.84), step(0.995, rs));
      c += sCol * glow * night * smoothstep(uHor + 0.04, uHor + 0.22, uv.y);
    }

    vec2 sp2 = sp / 7.0;
    vec2 cell2 = floor(sp2);
    float r2 = h2(cell2 + 19.3);
    if (r2 > 0.984) {
      vec2 lc = (fract(sp2) - 0.5) * 7.0;
      float ray = exp(-abs(lc.x) * 2.6) * exp(-abs(lc.y) * 0.75) + exp(-abs(lc.y) * 2.6) * exp(-abs(lc.x) * 0.75);
      float pulse = 0.55 + 0.45 * sin(uTime * 2.3 + r2 * 60.0);
      c += vec3(0.94, 0.97, 1.0) * clamp(ray, 0.0, 1.0) * pulse * night * smoothstep(uHor + 0.08, uHor + 0.25, uv.y) * 0.85;
    }

    float interval = 240.0/max(1.0,uEvents);
    float cyc = floor((uTime+interval-8.0)/interval);
    float ct = mod(uTime+interval-8.0,interval);
    if(uEvents>0.0 && ct<1.6){
      float f=ct/1.6;
      float sx0 = 0.25 + 0.55 * h2(vec2(cyc, 3.1));
      float sy0 = 0.87 + 0.09 * h2(vec2(cyc, 7.7));
      vec2 head = vec2(sx0 + f * 0.18, sy0 - f * 0.10);
      vec2 dir = normalize(vec2(0.18, -0.10));
      vec2 rel = uv - head;
      float along = dot(rel, -dir);
      float perp = abs(rel.x * dir.y - rel.y * dir.x);
      if (along > 0.0 && along < 0.075 && perp < 0.0032) {
        float trail = (1.0 - along / 0.075) * sin(f * 3.14159) * smoothstep(0.0032, 0.0, perp);
        c += vec3(0.95, 0.98, 1.0) * trail * night;
      }
    }
  }

  // Smooth anti-aliased 24-bit Moon with soft lunar halo (positioned cleanly above the NW alpine saddle)
  {
    float wrapW = res.x * 2.4;
    float mx = mod(res.x * mix(92.0/418.0,.485,uForest) - uPan * 0.55 + wrapW * 0.5, wrapW) - wrapW * 0.5;
    float moonY = mix(clamp(uHor+.405,.76,.949),.90,uForest);
    vec2 mc = vec2(mx, res.y * moonY);
    float sc = res.y / 275.0;
    vec2 d = (fp - mc) / sc;
    float md = length(d);
    float mVis = clamp(1.0 - uDay * 1.15, 0.0, 1.0);
    if (mVis > 0.01) {
      float halo = exp(-max(0.0, md - 9.8) * 0.11) * 0.34 + exp(-max(0.0, md - 9.8) * 0.035) * 0.12;
      c += vec3(0.32, 0.44, 0.72) * halo * mVis;
      float disc = smoothstep(10.55, 9.85, md);
      if (disc > 0.001) {
        float lit = clamp(0.58 + 0.42 * (1.0 - length(d + vec2(3.8, -3.8)) / 15.5), 0.0, 1.0);
        vec3 mcol = mix(vec3(0.76, 0.84, 0.97), vec3(0.99, 0.995, 1.0), lit);
        float cr = smoothstep(2.4, 1.4, length(d - vec2(-3.2, 2.2)))
                 + smoothstep(2.1, 1.2, length(d - vec2(3.1, -2.0)))
                 + smoothstep(1.6, 0.8, length(d - vec2(-0.2, 4.2)))
                 + smoothstep(1.4, 0.7, length(d - vec2(4.0, 3.1)))
                 + smoothstep(1.5, 0.8, length(d - vec2(-4.2, -3.0)));
        mcol *= 1.16 - 0.085 * clamp(cr, 0.0, 1.2);
        c = mix(c, mcol, disc * mVis);
      }
    }
  }

  // Daytime / Dusk soft sun glow
  if (uDay + uDusk + uDawn > 0.05) {
    vec2 sunP = vec2(0.20 - uPan * 0.0005, mix(uHor + 0.12, uHor + 0.34, uDay));
    float sd = length((uv - sunP) * vec2(res.x / res.y, 1.0));
    float sg = exp(-sd * 4.8) * (uDay * 0.36 + (uDusk + uDawn) * 0.56);
    vec3 sCol = mix(vec3(1.0, 0.62, 0.32), vec3(1.0, 0.97, 0.86), uDay);
    c += sCol * sg;
  }

  return c;
}

vec3 softToneMap(vec3 x) {
  return (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
}

void main() {
  vec2 px = 1.0 / res;
  vec2 fp = vUv * res;
  vec4 cc = texture2D(tC, vUv);
  float v = uHoverObj > 15.5 ? idAt(vUv) : 0.0;
  float obj = floor(v / 256.0);
  vec3 col = cc.rgb;

  if (cc.a < 1.0) {
    col += skyColor(vUv, fp) * uSkyGain * (1.0 - cc.a);
  }

  // Three spatial scales of warm diffusion. Bilinear samples soften only the halos.
  if(uGlow>0.0 && uBlur<3){
    col+=texture2D(tLights,vUv).rgb*vec3(1.,.64,.31)*uGlow;
  }else if(uGlow>0.0){
    vec3 scatter=halo(vUv,px);
    col+=scatter*vec3(1.0,0.64,0.31)*uGlow;
  }

  // Master exposure + natural winter color grading + soft-shoulder filmic HDR tone mapping
  col *= uExposure;
  float lum0 = dot(col, vec3(0.30, 0.55, 0.15));
  float shad = (1.0 - smoothstep(0.0, 0.42, lum0)) * (1.0 - uDay);
  col = mix(col, col * vec3(0.87, 0.94, 1.08) + vec3(0.0, 0.003, 0.011), shad * 0.46);

  vec3 mapped = softToneMap(col * mix(0.92, 0.86, uDay));
  col = mix(clamp(col, 0.0, 1.0), mapped, 0.68);
  col = pow(clamp(col, 0.0, 1.0), vec3(mix(1.06, 0.99, uDay)));

  // Smooth Hermite S-curve contrast control (preserves true black & highlight roll-off)
  if (uContrast >= 1.0) {
    vec3 sc = col * col * (3.0 - 2.0 * col);
    col = mix(col, sc, clamp((uContrast - 1.0) * 0.90, 0.0, 0.85));
  } else {
    col = mix(vec3(0.38), col, clamp(0.35 + 0.65 * uContrast, 0.25, 1.0));
  }

  // Optional subtle ambient crease / retro pixel outlines (disabled or whisper-light in realistic HD mode)
  if (uOutline > 0.01) {
    float vL = idAt(vUv - vec2(px.x, 0.0));
    float vR = idAt(vUv + vec2(px.x, 0.0));
    float vU = idAt(vUv + vec2(0.0, px.y));
    float vD = idAt(vUv - vec2(0.0, px.y));
    float oL = floor(vL / 256.0), oR = floor(vR / 256.0), oU = floor(vU / 256.0), oD = floor(vD / 256.0);

    bool bg = obj < 15.5;
    float fgCount = step(15.5, oL) + step(15.5, oR) + step(15.5, oU) + step(15.5, oD);
    vec3 edgeCol = mix(vec3(0.06, 0.09, 0.22), vec3(0.20, 0.27, 0.44), uDay);

    if (bg && fgCount > 0.5) {
      float cov = clamp(fgCount / 2.6, 0.0, 1.0) * 0.55 * uOutline;
      col = mix(col, edgeCol, cov);
    } else if (!bg) {
      bool diffObj = (oL >= 15.5 && oL != obj && obj > oL)
                  || (oR >= 15.5 && oR != obj && obj > oR)
                  || (oU >= 15.5 && oU != obj && obj > oU)
                  || (oD >= 15.5 && oD != obj && obj > oD);
      bool diffSub = (oL == obj && vL != v && v > vL)
                  || (oR == obj && vR != v && v > vR)
                  || (oU == obj && vU != v && v > vU)
                  || (oD == obj && vD != v && v > vD);
      if (diffObj) col = mix(col, edgeCol, 0.26 * uOutline);
      else if (diffSub) col *= mix(1.0, 0.90, uOutline);
    }
  }

  // Whole-object interactive hover highlight
  if (uHoverObj > 15.5) {
    float oL = floor(idAt(vUv - vec2(px.x, 0.0)) / 256.0);
    float oR = floor(idAt(vUv + vec2(px.x, 0.0)) / 256.0);
    float oU = floor(idAt(vUv + vec2(0.0, px.y)) / 256.0);
    float oD = floor(idAt(vUv - vec2(0.0, px.y)) / 256.0);
    bool isH = abs(obj - uHoverObj) < 0.5;
    bool nbH = abs(oL - uHoverObj) < 0.5 || abs(oR - uHoverObj) < 0.5
            || abs(oU - uHoverObj) < 0.5 || abs(oD - uHoverObj) < 0.5;
    if (isH) {
      col += vec3(0.07, 0.06, 0.03) * (0.7 + 0.3 * sin(uTime * 6.0));
    } else if (nbH) {
      col = mix(col, vec3(1.0, 0.92, 0.52), 0.88);
    }
  }

  // Gentle cinematic vignette
  vec2 q = vUv - 0.5;
  col *= 1.0 - 0.18 * (q.x * q.x * 1.15 + q.y * q.y * 0.85) * 1.4;

  // Imperceptible +/- 0.5/255 triangular 24-bit dither
  float d1 = h2(fp);
  float d2 = h2(fp + 7.13);
  col += (d1 + d2 - 1.0) / 255.0;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,bc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function ai(n,t,e,i){let s=Math.abs(n-t);return s>Math.PI&&(s=Math.PI*2-s),s>=e?0:i*Math.pow(1-s/e,1.32)}var W_=[[-389,456],[-363,424],[-331,414],[-286,380],[-267,323],[-239,285],[-174,263],[-142,240],[-119,214],[-114,183],[-108,153],[-112,125],[-114,96],[-111,77],[-114,54],[-109,32],[-94,8]],X_=[[-46,-52],[-49,-74],[-46,-96],[-51,-120],[-65,-150],[-68,-175],[-48,-202],[-31,-228],[-12,-238],[24,-243],[64,-263],[101,-274],[166,-270],[215,-292],[244,-337],[310,-366],[356,-417],[420,-451],[494,-516]],Jp=[W_,X_].map(n=>{let t=new Tr(n.map(([e,i])=>new V(e,i,0)));return t.getSpacedPoints(Math.ceil(t.getLength()/2))}),Sc=new Map,$p=(n,t)=>Math.floor(n/32)+Math.floor(t/32)*1024;for(let n of Jp)for(let t=1;t<n.length;t+=3){let e=n[t-1],i=n[Math.min(t+2,n.length-1)],s=i.x-e.x,r=i.y-e.y,o=s*s+r*r,a={a:e,dx:s,dy:r,len:o};for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let u=$p(e.x,e.y)+l+c*1024;Sc.has(u)||Sc.set(u,[]),Sc.get(u).push(a)}}function Hi(n,t){let e=Sc.get($p(n,t));if(!e)return 100;let i=1e4;for(let{a:s,dx:r,dy:o,len:a}of e){let l=n-s.x,c=t-s.y,u=Math.max(0,Math.min(1,(l*r+c*o)/a));i=Math.min(i,(l-u*r)**2+(c-u*o)**2)}return Math.sqrt(i)}function Kp(n,t){let e=Math.max(0,-314-n,n-348),i=Math.max(0,-252-t,t-252);return Math.hypot(e,i)}var wc=n=>n>=-242?-12:-12+Math.sin((n+242)*.009)*32;function Ec(n,t){let e=Kp(n,t),i=0;if(e>0){let s=Math.atan2(t,n),r=.48+.52*de(-.85,.4,Math.sin(s)),o=1;if(t<-238){let u=Math.abs(n-wc(t));o=.22+.78*de(38,195,u)}let a=de(0,320,e);i=(14+52*$s(n*.0042+3.1,t*.0042+1.9,4))*a*r*o;let c=Math.hypot(n*.9,t);if(c>560&&e>130){let u=de(560,1240,c)*de(130,340,e),p=de(920,1680,c),d=dc(n*.002+2.3,t*.002+5.1,5),f=dc(n*.0048+8.7,t*.0048+3.2,4),h=$s(n*.0032+11.2,t*.0032+6.4,3),_=ai(s,1.8,.28,1.02)+ai(s,1.28,.26,.96)+ai(s,.82,.3,1.08)+ai(s,.34,.32,.86)+ai(s,-.22,.34,.76)+ai(s,2.66,.28,.86)+ai(s,3.08,.34,.8)+ai(s,-2.52,.38,.7)+ai(s,-.72,.38,.72)+ai(s,-1.57,.5,.46),g=(36+108*d+42*f-18*h)*(.45+.76*_),x=(36+72*d)*p*(.48+.56*r),S=ai(s,1.56,.185,132)+ai(s,1.43,.11,64)+ai(s,1.05,.24,125);i+=S*u*(.66+.41*f),i+=.78*(g*u+x)*(.42+.58*o)}}if(t>230&&n<0){let s=de(230,260,t)*(1-de(14,50,Hi(n,t)));i=i*(1-s)+s*(t-230)*.044}return t<-244&&n>0&&(i+=(Math.min(i,-.057*(-244-t))-i)*de(0,55,-244-t)*(1-de(14,53,Hi(n,t)))),i+yn(t)}function jn(n,t){let e=Ec(n,t);if(Math.abs(n)<540&&t>-555&&t<500&&!(Math.hypot((n+66)/57,(t+20)/41)<.96)){let s=Hi(n,t);s<12.5&&(e-=4.2*(1-de(6.6,12.5,s)))}return e}var q_=()=>re("msnow",["#3c54ae","#627ed8","#90acf4","#c0d5ff","#e6f0ff","#fbfdff"],{noise:.06,kind:5});function Cu(n=jn){let t=new We,e=356,i=1820,s=new Float32Array(e+1);for(let h=0;h<=e;h++){let _=h/e*2-1,g=Math.sign(_),x=Math.abs(_);s[h]=g*i*(.17*x+.83*Math.pow(x,2.02))}let r=new Float32Array((e+1)*(e+1)),o=(h,_)=>_*(e+1)+h;for(let h=0;h<=e;h++)for(let _=0;_<=e;_++)r[o(_,h)]=n(s[_],s[h]);let a=new Float32Array((e+1)*(e+1)*3);for(let h=0;h<=e;h++)for(let _=0;_<=e;_++){let g=Math.max(0,_-1),x=Math.min(e,_+1),S=Math.max(0,h-1),A=Math.min(e,h+1),w=Math.max(1,s[x]-s[g]),M=Math.max(1,s[A]-s[S]),y=-(r[o(x,h)]-r[o(g,h)])/w,v=-(r[o(_,A)]-r[o(_,S)])/M,b=1,I=Math.hypot(y,v,b)||1,E=o(_,h)*3;a[E]=y/I,a[E+1]=v/I,a[E+2]=b/I}let l=q_(),c=m.ground,u=m.drift,p=Zn(1,1),d=Zn(2,1),f=(h,_,g,x,S,A)=>{let w=[s[h],s[_],r[o(h,_)]],M=[s[g],s[x],r[o(g,x)]],y=[s[S],s[A],r[o(S,A)]],v=(w[2]+M[2]+y[2])/3,b=(w[0]+M[0]+y[0])/3,I=(w[1]+M[1]+y[1])/3,E=Math.hypot(b*.9,I),P=M[0]-w[0],O=M[1]-w[1],B=M[2]-w[2],L=y[0]-w[0],q=y[1]-w[1],W=y[2]-w[2],G=O*W-B*q,it=B*L-P*W,K=P*q-O*L,st=Math.hypot(G,it,K)||1;G/=st,it/=st,K/=st,K<0&&(G=-G,it=-it,K=-K);let at=E>560&&v>36,Tt=at?l:v>6?u:c,Zt=at?d:p,rt=[[w,o(h,_)],[M,o(g,x)],[y,o(S,A)]];for(let[yt,Mt]of rt){if(t.p.push(yt[0],yt[1],yt[2]),at){let Xt=G*.28+a[Mt*3]*.72,pt=it*.28+a[Mt*3+1]*.72,Kt=K*.28+a[Mt*3+2]*.72,ie=Math.hypot(Xt,pt,Kt)||1;t.n.push(Xt/ie,pt/ie,Kt/ie)}else t.n.push(a[Mt*3],a[Mt*3+1],a[Mt*3+2]);t.m.push(Tt),t.i.push(Zt)}};for(let h=0;h<e;h++)for(let _=0;_<e;_++){let g=(s[_]+s[_+1])*.5,x=(s[h]+s[h+1])*.5;g*x>=0?(f(_,h,_+1,h,_,h+1),f(_+1,h,_+1,h+1,_,h+1)):(f(_,h,_+1,h,_+1,h+1),f(_,h,_+1,h+1,_,h+1))}return t}var Ru=(n,t,e=0,i=0,s=1)=>new we().compose(new V(n,t,e),new Fn().setFromAxisAngle(new V(0,0,1),i),new V(s,s,s)),Y_=[{name:"M\xFChlenstra\xDFe",x:-176,y0:-182,y1:182,w:25,kind:"street"},{name:"Gerbergasse",x:-248,y0:-182,y1:26,w:15,kind:"alley"},{name:"Hauptstra\xDFe",x:-12,y0:-246,y1:-82,w:32,kind:"avenue"},{name:"Kirchgasse",x:-22,y0:96,y1:228,w:16,kind:"alley"},{name:"Rathausstra\xDFe",x:138,y0:-182,y1:218,w:28,kind:"avenue"},{name:"B\xE4ckerhofgasse",x:208,y0:14,y1:218,w:15,kind:"alley"},{name:"Schmiedstra\xDFe",x:274,y0:-156,y1:164,w:24,kind:"street"}],Z_=[{name:"Obere Marktstra\xDFe",y:96,x0:-188,x1:286,w:28,kind:"avenue"},{name:"Kirchplatzweg",y:164,x0:138,x1:338,w:22,kind:"street"},{name:"Bergweg",y:182,x0:-265,x1:-22,w:20,kind:"street"},{name:"Braugasse",y:26,x0:-305,x1:-176,w:16,kind:"alley"},{name:"Rathausgasse",y:14,x0:138,x1:342,w:16,kind:"alley"},{name:"S\xFCdpromenade",y:-96,x0:-255,x1:286,w:28,kind:"avenue"},{name:"Untere Stra\xDFe",y:-182,x0:-248,x1:215,w:22,kind:"street"}],J_=[[-102,-32,112,171,"c"],[153,200,23,81,"c"],[216,261,23,81,"c"],[153,203,-81,5,"c"],[216,261,-48,5,"c"],[-240,-190,36,94,"g"],[-240,-190,-81,16,"c"],[-238,-190,-168,-112,"g"],[153,200,112,152,"c"],[216,261,112,152,"g"],[288,338,100,148,"g"],[288,338,25,76,"g"],[288,336,-48,0,"g"]];function jp(n){let t=new ke,e=[],i=[],s=[],r=(D,U,X,k="obs")=>s.push({k:"c",x:D,y:U,r:X,label:k}),o=(D,U,X,k,T=0,J="obs")=>s.push({k:"b",x:D,y:U,hw:X*.5,hd:k*.5,c:Math.cos(T),s:Math.sin(T),label:J}),a=(D,U,X,k,T="pond")=>s.push({k:"e",x:D,y:U,rx:X,ry:k,label:T}),l=(D,U,X,k,T=1.6,J="fence")=>s.push({k:"s",x0:D,y0:U,x1:X,y1:k,r:T,label:J}),c=(D,U)=>Math.abs(D- -12)<=13.2&&Math.abs(U- -238)<=17||Math.abs(D- -114)<=17.2&&Math.abs(U-96)<=9.6||Math.abs(D- -46)<=17.2&&Math.abs(U- -96)<=9.2;function u(D,U,X){let k=D,T=U;for(let J=0;J<s.length;J++){let j=s[J];if(j.k==="c"){let Z=k-j.x,ct=T-j.y,nt=j.r+X,xt=Z*Z+ct*ct;if(xt<nt*nt){let Ct=Math.sqrt(xt);Ct<1e-4?k=j.x+nt:(k=j.x+Z/Ct*nt,T=j.y+ct/Ct*nt)}}else if(j.k==="b"){let Z=k-j.x,ct=T-j.y;if(Math.abs(Z)+Math.abs(ct)>(j.hw+j.hd+X)*1.45)continue;let nt=Z*j.c+ct*j.s,xt=-Z*j.s+ct*j.c,Ct=Math.max(-j.hw,Math.min(j.hw,nt)),Ot=Math.max(-j.hd,Math.min(j.hd,xt)),jt=nt-Ct,le=xt-Ot,zt=jt*jt+le*le;if(zt<X*X){let ae=Math.sqrt(zt);if(ae>1e-4)nt=Ct+jt/ae*X,xt=Ot+le/ae*X;else{let ee=j.hw-Math.abs(nt),Ht=j.hd-Math.abs(xt);ee<Ht?nt=(nt>=0?1:-1)*(j.hw+X):xt=(xt>=0?1:-1)*(j.hd+X)}k=j.x+nt*j.c-xt*j.s,T=j.y+nt*j.s+xt*j.c}}else if(j.k==="e"){let Z=j.rx+X,ct=j.ry+X,nt=(k-j.x)/Z,xt=(T-j.y)/ct,Ct=nt*nt+xt*xt;if(Ct<1){let Ot=Math.sqrt(Ct);Ot<1e-4?k=j.x+Z:(k=j.x+nt/Ot*Z,T=j.y+xt/Ot*ct)}}else if(j.k==="s"){let Z=j.x1-j.x0,ct=j.y1-j.y0,nt=Z*Z+ct*ct||1,xt=Math.max(0,Math.min(1,((k-j.x0)*Z+(T-j.y0)*ct)/nt)),Ct=j.x0+xt*Z,Ot=j.y0+xt*ct,jt=k-Ct,le=T-Ot,zt=j.r+X,ae=jt*jt+le*le;if(ae<zt*zt){let ee=Math.sqrt(ae)||1e-4;k=Ct+jt/ee*zt,T=Ot+le/ee*zt}}}if(!c(k,T)){let J=Hi(k,T),j=10.1+X;if(J<j){let Z=Hi(k+.6,T)-Hi(k-.6,T),ct=Hi(k,T+.6)-Hi(k,T-.6),nt=Math.hypot(Z,ct)||1;k+=Z/nt*(j-J),T+=ct/nt*(j-J)}}return[k,T]}let p=Cu(),d=new Pe(p.geometry(),n);zr(t,d,400);let f=new We,h=(D,U,X,k,T,J,j,Z)=>{let ct=yn(X);j.pos&&(j.pos[2]+=ct);let nt=new kn(f,Ru(U,X,k+ct,T,J),j.kind+"@"+Math.round(U)+"_"+Math.round(X),j),xt=f.p.length,Ct=D(nt,Z);if(j.kind==="gifts"||D===Zo||j.label?.endsWith("Bridge"))for(let Ot=xt;Ot<f.p.length;Ot+=3)f.p[Ot+2]+=yn(f.p[Ot+1])-ct;if(j.kind==="house"||j.kind==="stall"||j.kind==="church")for(let Ot=xt;Ot<f.p.length;Ot+=3)f.p[Ot+2]<=k+ct+.06&&(f.p[Ot+2]+=Math.min(0,yn(f.p[Ot+1])-ct)-.22);return{c:nt,r:Ct,pos:[U,X,k]}},_=new kn(f,new we,"Eisbach",{kind:"pond",label:"Eisbach river"},4),g=Fp(t,_,Jp,Ec);for(let[D,U,X]of[[-48,-65,-1],[-104,16,1]]){let k=U+X*2.7;for(let T of[-1,1])_.add(F([D+T*8.6,U,1],[4.4,6,6]),m.stone,"abutment"),_.add(F([D+T*8.6,U,4.35],[5,6.6,.9]),m.snowrim,"snow");_.add(F([D,U-X*1.6,.9],[14,1.3,4.2]),m.dark,"sluice");for(let T=0;T<13;T++){let J=T*Math.PI/12,j=[D+7*Math.cos(J),k,.1+3.7*Math.sin(J)];_.add(F(j,[2.1,3.8,2.1],[0,-J,0]),T===6?m.stonel:m.stone,"arch"),_.add(F([j[0],j[1],j[2]+1.15],[2.25,4,.65],[0,-J,0]),m.snowrim,"snow")}}h(D=>mc(D,34,24),-12,-238,0,0,1,{kind:"pond",label:"Hauptstra\xDFe Stone Arch Bridge",pos:[-12,-238,8]}),h(D=>mc(D,28,22),-114,96,0,Math.PI/2,1,{kind:"pond",label:"Millstream Stone Bridge",pos:[-114,96,8]}),h(D=>mc(D,28,20),-46,-96,0,Math.PI/2,1,{kind:"pond",label:"S\xFCdpromenade Stone Bridge",pos:[-46,-96,8]}),o(-27.7,-238,3.2,24,0,"bridge-parapet"),o(3.7,-238,3.2,24,0,"bridge-parapet"),o(-114,108.7,22,3.2,0,"bridge-parapet"),o(-114,83.3,22,3.2,0,"bridge-parapet"),o(-46,-83.3,20,3.2,0,"bridge-parapet"),o(-46,-108.7,20,3.2,0,"bridge-parapet"),i.push([-12,-238,4,38,12],[-114,96,4,32,12],[-46,-96,4,32,12]);{let U=function([T,J,j],[Z,ct,nt]){let xt=new wi(Z,ct,Math.ceil(Z/2.5),Math.ceil(ct/2.5));xt.translate(T,J,j+nt*.5);let Ct=xt.attributes.position;for(let Ot=0;Ot<Ct.count;Ot++)Ct.setZ(Ot,Ct.getZ(Ot)+jn(Ct.getX(Ot),Ct.getY(Ot)));return xt.computeVertexNormals(),xt},D=new kn(f,new we,"road-grid",{kind:"path"},5);D.add(U([57,-51,.14],[166,270,.34]),m.cobbleStreet,"plaza"),D.add(U([-52,-68,.13],[96,216,.3]),m.cobbleStreet,"plaza");for(let T of Y_){let J=T.y1-T.y0,j=(T.y0+T.y1)/2,Z=T.kind==="alley";D.add(U([T.x,j,Z?.12:.16],[T.w,J,.32]),Z?m.cobbleAlley:m.cobbleStreet,"road")}for(let T of Z_){let J=T.x1-T.x0,j=(T.x0+T.x1)/2,Z=T.kind==="alley";D.add(U([j,T.y,Z?.11:.15],[J,T.w,.32]),Z?m.cobbleAlley:m.cobbleStreet,"road")}let X=28;for(let T=0;T<X;T++){let J=-248-T/X*215,j=-248-(T+1)/X*215,Z=wc(J),ct=wc(j),nt=(Z+ct)/2,xt=(J+j)/2,Ct=jn(nt,xt),Ot=Math.atan2(j-J,ct-Z),jt=Math.hypot(ct-Z,j-J)+1.4;if(D.add(F([nt,xt,Ct+.16],[jt,26,.36],[0,0,Ot]),m.cobbleStreet,"road"),T%2===0){let le=-Math.sin(Ot),zt=Math.cos(Ot);for(let ae of[-1,1]){let ee=nt+le*ae*15.5,Ht=xt+zt*ae*15.5;D.add(gt([ee,Ht,jn(ee,Ht)+.35],4.8,7,[1.6,.95,.3],[0,0,Ot]),m.drift,"berm")}}}for(let[T,J,j,Z,ct]of J_){let nt=(T+J)/2,xt=(j+Z)/2,Ct=J-T,Ot=Z-j;o(nt,xt,Ct+.8,Ot+.8,0,"courtyard"),D.T.identity(),ct==="c"&&D.add(U([nt,xt,.08],[Ct-1,Ot-1,.24]),m.cobbleAlley,"yard"),D.T.identity();let jt=f.p.length,le=ct==="c"?m.stone:m.wood,zt=ct==="c"?3:2.5;for(let ae of[-1,1]){let ee=ae<0?j+.4:Z-.4,Ht=Math.max(4,(Ct-11)/2);for(let ce of[-1,1]){let Jt=nt+ce*(Ct/2-Ht/2);D.add(F([Jt,ee,zt/2],[Ht,.9,zt]),le,"ywall"),D.add(F([Jt,ee,zt+.28],[Ht+.2,1.2,.52]),m.snowrim,"rsnow")}}for(let ae of[-1,1]){let ee=ae<0?T+.4:J-.4,Ht=Math.max(4,(Ot-11)/2);for(let ce of[-1,1]){let Jt=xt+ce*(Ot/2-Ht/2);D.add(F([ee,Jt,zt/2],[.9,Ht,zt]),le,"ywall"),D.add(F([ee,Jt,zt+.28],[1.2,Ht+.2,.52]),m.snowrim,"rsnow")}}for(let ae=jt;ae<f.p.length;ae+=3)f.p[ae+2]+=yn(f.p[ae+1])}let k=3.6;D.T.makeTranslation(0,0,yn(176)),D.add(F([56,176,k/2],[120,112,k]),m.stone,"terrace"),D.add(F([56,176,k+.14],[117,109,.3]),m.cobbleStreet,"terrace");for(let[T,J,j,Z]of[[17,120.8,42,1.6],[95,120.8,42,1.6],[-3.2,176,1.6,112],[115.2,176,1.6,112],[56,231.2,120,1.6]])D.add(F([T,J,k+1.7],[j,Z,3.4]),m.stonel,"parapet"),D.add(F([T,J,k+3.6],[j+.4,Z+.4,.6]),m.snowrim,"rsnow"),o(T,J,j+.8,Z+.8,0,"terrace-wall");for(let T=0;T<5;T++){let J=112.5+T*1.65,j=(T+1)/5*k;D.add(F([56,J,j/2],[32-T*.5,2,j]),m.stonel,"step")}}let x=-66,S=-20,A=55,w=39;n.uniforms.uPondC.value.set(x,S),a(x,S,A+4.8,w+4.8,"skating-pond");let M=Yp({cx:x,cy:S,ax:A,ay:w,z:.76,maxSegs:4096,life:15.5});M.mesh.layers.set(1),t.add(M.mesh);{let D=new kn(f,new we,"pond-ice",{kind:"pond"},4);D.add(Es([x,S,.32],A,w,64,.8),m.ice,"ice");let U=24,X=0,k=(X+.5)/U*Math.PI*2;D.add(cp(x,S,.18,A-1,w-1,A+9,w+8,2.5,64,k,.22),m.snow,"berm");let T=new kn(f,new we,"pond-fence",{kind:"pond",label:"Market Ice Skating Pond",pos:[x,S,12]}),J=A+3,j=w+3,Z=null,ct=null;for(let nt=0;nt<U;nt++){let xt=nt/U*Math.PI*2,Ct=(nt+1)/U*Math.PI*2,Ot=x+Math.cos(xt)*J,jt=S+Math.sin(xt)*j,le=x+Math.cos(Ct)*J,zt=S+Math.sin(Ct)*j;if(nt===X){Z=[Ot,jt],ct=[le,zt];continue}T.add(F([Ot,jt,4.5],[2,2,9]),m.wood,"post"),T.add(F([Ot,jt,9.4],[2.8,2.8,1.2]),m.snowrim,"rsnow");let ae=(Ot+le)/2,ee=(jt+zt)/2,Ht=Math.hypot(le-Ot,zt-jt),ce=Math.atan2(zt-jt,le-Ot);for(let Jt of[3.3,7])T.add(F([ae,ee,Jt],[Ht+.5,1.1,1.3],[0,0,ce]),m.wood,"rail");T.add(F([ae,ee,7.9],[Ht,1.4,.75],[0,0,ce]),m.snowrim,"rsnow")}if(Z&&ct){let nt=(Z[0]+ct[0])/2,xt=(Z[1]+ct[1])/2,Ct=Math.hypot(ct[0]-Z[0],ct[1]-Z[1]),Ot=Math.atan2(ct[1]-Z[1],ct[0]-Z[0]);h(jt=>vp(jt,Ct),nt,xt,.2,Ot,.95,{kind:"pond",label:"Skating Pond Market Archway",pos:[nt,xt,18]}),i.push([nt,xt,4,38,12])}}let y=.84,v=56,b=182,E=h(pp,v,b,3.75,0,y,{kind:"church",label:"St. Nicholas Parish Church",pos:[v,b,68]});o(v,b+14,30,62,0,"church"),i.push([v,b-34,4,54,13]);let P=new V(...E.r.bellLocal).applyMatrix4(E.c.T),O=new ke;O.position.copy(P),O.scale.setScalar(y);{let D=new We,U=Zn(E.c.objId,240);D.add(_t([0,0,-1.2],.8,.8,2.2,10),m.iron,U),D.add(gt([0,0,-2.5],2.1,14,[1,1,.85]),m.bell,U),D.add(_t([0,0,-4.8],3.4,2,4.6,16),m.bell,U),D.add(_t([0,0,-7.2],3.9,3.3,1.1,16),m.bell,U),D.add(gt([0,0,-8.2],1.15,10),m.gold1,U);let X=new Pe(D.geometry(),n);X.frustumCulled=!1,O.add(X)}t.add(O);let B=new V(...E.r.clockLocal).applyMatrix4(E.c.T),L=new ke;L.position.copy(B),L.scale.setScalar(y);let q=(D,U,X)=>{let k=new We;k.add(F([0,-.1,D*.42],[U,.5,D]),m.dark,Zn(E.c.objId,X));let T=new Pe(k.geometry(),n);return T.frustumCulled=!1,T},W=q(4.1,.95,241),G=q(5.5,.72,242);L.add(W,G),t.add(L);{let{c:D,r:U}=h(k=>wp(k,{w:54,d:44,gi:1}),176,52,0,-Math.PI/2,1,{kind:"house",gi:1,label:"Town Hall (Rathaus)",pos:[176,52,44]});o(176,52,56,46,-Math.PI/2,"rathaus");let X=new V(...U.chimney).applyMatrix4(D.T);e.push([X.x,X.y,X.z,1.1]),i.push([142,52,3,54,1])}h(D=>Np(D,{w:25,gi:2}),21,-213,0,-Math.PI/2,1,{kind:"house",gi:2,label:"Medieval Stadtturm Clock Tower",pos:[21,-213,46]}),o(21,-213,28,28,-Math.PI/2,"watchtower"),i.push([8,-213,3,38,12]),h(Ep,58,-106,.2,0,1,{kind:"stall",label:"Carolers' Bandstand Pavilion",msg:"Hark! The town choir sings Christmas carols!",pos:[58,-106,18]}),r(58,-106,13.6,"bandstand"),i.push([58,-106,3,46,14]);let it=76,K=46;h(D=>_u(D,{H:104,R:32,tiers:10,xmas:!0,seed:3}),it,K,.2,0,.96,{kind:"tree",label:"Grand Christmas Tree",pos:[it,K,58]}),h(D=>mp(D),it,K,.2,0,.85,{kind:"gifts",label:"Wrapped Presents",pos:[it,K-14,10]}),r(it,K,24.5,"xmas-tree"),i.push([it,K-4,4,64,9]);let st=h(D=>Tp(D,{w:34,d:44,gi:3}),-143,50,0,0,1,{kind:"house",gi:3,label:"Alte M\xFChle Watermill",pos:[-143,50,30]});o(-141,50,40,46,0,"watermill");{let D=new V(...st.r.chimney).applyMatrix4(st.c.T);e.push([D.x,D.y,D.z,1]),i.push([-143,24,3,38,3])}let at=new V(...st.r.wheelLocal).applyMatrix4(st.c.T),Tt=new ke;Tt.position.copy(at);{let D=new Pe(Ap(We,st.c.objId),n);D.frustumCulled=!1,Tt.add(D)}t.add(Tt);let Zt=(D,U,X=.9)=>{for(let k of U){if(!k)continue;let T=new V(...k).applyMatrix4(D.T);e.push([T.x,T.y,T.z,X])}},rt=[];[[-65,126,62,26,0,1,!0,"North-West Merchant Row"],[189.5,-67,69,26,0,3,!0,"Weinstube & Glassblower Row"],[-65,158,62,24,Math.PI,2,!1,"Bergweg Half-Timber Row"],[-214,65,54,42,Math.PI/2,1,!1,"M\xFChlenstra\xDFe Cooper Row"],[238.5,53,54,41,Math.PI/2,5,!1,"Brick Guildmaster Townhouses"]].forEach(([D,U,X,k,T,J,j,Z],ct)=>{let nt=ct%5+1,xt=X>=60?3:2,{c:Ct,r:Ot}=h(jt=>Rp(jt,{w:X,d:k,units:xt,shops:j,gi:nt,seed:J}),D,U,0,T,1,{kind:"house",gi:nt,label:Z,pos:[D,U,32]});for(let jt of Ot.entrances)rt.push(Op(t,n,Ct.objId,D+jt,U-k/2,yn(U)+2.2));o(D,U,X+2,k+3,T,Z),Zt(Ct,Ot.chimneys,.85),j&&i.push([D,U+(T===0?-18:18),3,44,nt])}),[[-131,-140,62,52,"L_NE",!0,!1,m.plaster,2,Math.PI,"Grand L-Wing Gasthof & Tavern"],[178,-22.5,48,51,"L_SE",!1,!0,m.roseWall,3,0,"Corner Bakery & Konditorei"]].forEach(([D,U,X,k,T,J,j,Z,ct,nt,xt])=>{let{c:Ct,r:Ot}=h(Fe=>Cp(Fe,{vw:X,vd:k,shape:T,isInn:J,isShop:j,wallMat:Z,gi:ct}),D,U,0,nt,1,{kind:"house",gi:ct,label:xt,pos:[D,U,34]}),jt=X*.54,le=k*.52,zt=T==="L_NW"||T==="L_SW"||T==="L_NE",ae=T==="L_NW"||T==="L_NE",ee=zt?X*.5-jt*.5:-X*.5+jt*.5,Ht=ae?k*.5-le*.5:-k*.5+le*.5,ce=Math.cos(nt),Jt=Math.sin(nt);o(D+ee*ce,U+ee*Jt,jt+2.4,k+2.4,nt,xt+"-A"),o(D-Ht*Jt,U+Ht*ce,X+2.4,le+2.4,nt,xt+"-B"),Zt(Ct,Ot.chimneys,J?1.15:.85),i.push([D+(J?32:-24),U+26,3,48,ct])});{let D=h(X=>Ip(X,{w:48,d:26,gi:3}),-147,-20,0,Math.PI/2,1,{kind:"house",gi:3,label:"Pondside Skate & Cocoa Lodge",pos:[-147,-20,24]});o(-147,-20,50,30,Math.PI/2,"warming-lodge"),Zt(D.c,[D.r.chimney],.95),i.push([-128,-20,3,42,3]);let U=h(X=>Pp(X,{w:41,d:49,gi:5}),238.5,-21.5,0,0,1,{kind:"house",gi:5,label:"Village Blacksmith Forge",pos:[238.5,-21.5,28]});o(238.5,-21.5,44,51,0,"blacksmith-forge"),Zt(U.c,[U.r.chimney],1.15),i.push([258,-24,3,38,7])}[[-141,134,40,38,-Math.PI/2,0,1,"Millstream Weaver House"],[-59,212,46,32,0,1,2,"Kirchgasse Parsonage Cottage"],[-215,-11,50,44,Math.PI/2,1,3,"Dyer Brick Townhouse"],[-215,-62,46,36,0,0,4,"Saddler Corner Cottage"],[176,131.5,37,44,-Math.PI/2,0,1,"Old Cantor Stone House"],[238.5,131.5,37,41,Math.PI/2,0,2,"B\xE4ckerhof Half-Timber House"],[178.5,-143,46,46,-Math.PI/2,1,3,"Farrier Brick Cottage"],[311,-24,44,42,-Math.PI/2,0,4,"East Meadow Half-Timber House"]].forEach(([D,U,X,k,T,J,j,Z],ct)=>{let{c:nt,r:xt}=h(Ct=>dp(Ct,{hw:X/2-2,d:k-3,wh:23.5,rise:15.5,brick:J,gi:j,chimLeft:ct%2}),D,U,0,T,.94,{kind:"house",gi:j,label:Z,pos:[D,U,28]});o(D,U,X*.96,k*.96,T,Z),ct%2===0&&Zt(nt,[xt.chimney],.8)}),[[-220,140,44,46,Math.PI/2,2,"NW Brookside Balcony Chalet"],[-171,216,48,36,0,3,"Upper Pine-Edge Chalet"],[-280,-11,44,40,Math.PI/2,4,"West Meadow Balcony Chalet"],[-276,62,44,42,0,5,"Braugasse Larch Chalet"],[-214,-144,44,42,0,1,"SW Orchard Balcony Chalet"],[178,197,44,38,0,2,"NE Crest Balcony Chalet"],[243,197,46,38,0,3,"NE Foothill Larch Chalet"],[312,124,44,42,-Math.PI/2,4,"East Brookview Chalet"],[313,51,46,44,-Math.PI/2,5,"Rathausgasse Orchard Chalet"],[236,-138,44,42,Math.PI,1,"SE Meadow Balcony Chalet"]].forEach(([D,U,X,k,T,J,j],Z)=>{let{c:ct,r:nt}=h(xt=>Su(xt,{w:X-3,d:k-3,gi:J}),D,U,0,T,.96,{kind:"house",gi:J,label:j,pos:[D,U,26]});o(D,U,X*.98,k*.98,T,j),Z%2===0&&Zt(ct,[nt.chimney],.85)});let Xt=[[-220,332],[-194,338],[-154,294],[-84,311],[-39,294],[64,332],[105,346],[170,306],[222,320],[266,299],[-35,402],[25,415]];Xt.forEach(([D,U],X)=>{let k=Ec(D,U)-yn(U),T=.77+X%3*.07,{c:J,r:j}=h(Z=>Su(Z,{w:40,d:30,gi:1+X%5}),D,U,k,(X%5-2)*.11,T,{kind:"house",gi:1+X%5,label:"Upper pasture chalet",pos:[D,U,k+22]});J.add(F([0,0,-4],[40,30,8]),m.stone,"footing"),X%3===0&&Zt(J,[j.chimney],.7)}),[[-94,138,10,8],[198,72,9,12],[254,-4,9,11],[-234,86,10,9],[326,70,11,9]].forEach(([D,U,X,k])=>{h(T=>Lp(T,X,k),D,U,0,0,1,{kind:"house",gi:1,label:"Courtyard Woodshed",pos:[D,U,10]}),o(D,U,X+2,k+2,0,"woodshed")}),[[6,-156,90,0],[6,-124,90,15],[6,-92,90,3],[6,-58,90,1],[44,-156,180,2],[74,-156,180,8],[44,-56,0,9],[74,-56,0,11],[112,-156,-90,4],[112,-124,-90,5],[112,-92,-90,12],[112,-58,-90,10],[-4,16,-90,13],[20,115,0,14]].forEach(([D,U,X,k],T)=>{let J=X*zn,j=qo[k%qo.length],{c:Z,r:ct}=h(nt=>fp(nt,{gi:7,theme:k%5}),D,U,.2,J,.62,{kind:"stall",k:T,label:j.name,msg:j.msg,pos:[D,U,16]});if(o(D,U,17.2,13,J,"stall-"+T),ct.steam){let nt=new V(...ct.steam).applyMatrix4(Z.T);e.push([nt.x,nt.y,nt.z,.52])}}),i.push([14,-108,3,52,7],[58,-148,3,48,7],[58,-62,3,48,7],[106,-108,3,52,7]);let Kt=[[-28,-210],[-2,-176],[124,-172],[-6,-106],[124,-106],[-4,-44],[124,-44],[124,18],[124,76],[16,78],[-12,42],[38,112],[74,112],[-162,-78],[-162,78],[260,-74],[260,82],[-86,-86],[-66,26]],ie=[];Kt.forEach(([D,U],X)=>{h(xp,D,U,0,0,.84,{kind:"lamp",k:X,label:"Street Lantern",pos:[D,U,30]}),r(D,U,2.8,"street-lamp"),ie.push([D,U,30+yn(U)]),i.length<56&&i.push([D,U,2,36,12])}),[[-15.5,142],[-15.5,194],[201.5,56],[201.5,134],[-241.5,-42],[-241.5,-124],[-238,32.5],[192,20.5],[296,20.5]].forEach(([D,U],X)=>{h(Dp,D,U,0,0,.94,{kind:"lamp",k:100+X,label:"Alleyway Lantern",pos:[D,U,21]}),r(D,U,2.1,"alley-lamp"),i.length<63&&i.push([D,U,2,28,12])}),[[14,196,3.75,88,23,8,11],[98,162,3.75,76,20,7,12],[100,214,3.75,94,24,8,13],[-104,66,0,78,21,7,15],[-164,174,0,72,19,7,16],[-182,-216,0,106,27,8,19],[148,-206,0,88,23,7,18],[296,-86,0,86,22,7,20],[-286,-88,0,96,25,8,21]].forEach(([D,U,X,k,T,J,j])=>{h(Z=>_u(Z,{H:k,R:T,tiers:J,seed:j}),D,U,X,j*.6,.74,{kind:"pine",label:"Town Spruce",pos:[D,U,X+k*.4]}),r(D,U,T*.74*.62,"town-spruce")}),h(Zo,-8,-42,.2,1.45,.86,{kind:"bench",label:"Pondside Bench",pos:[-8,-42,8]}),o(-8,-42,18,5.6,1.45,"bench"),h(Zo,52,8,.2,0,.86,{kind:"bench",label:"Christmas Tree Plaza Bench",pos:[52,8,8]}),o(52,8,18,5.6,0,"bench"),h(Zo,-92,-110,0,0,.88,{kind:"bench",label:"Gasthof Pond-View Bench",pos:[-92,-110,8]}),o(-92,-110,18.4,5.8,0,"bench"),h(pc,-104,-112,0,.3,.85,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-104,-112,9]}),r(-104,-112,5,"barrel"),h(pc,-98,-118,0,.8,.82,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-98,-118,9]}),r(-98,-118,4.9,"barrel"),h(pc,39,-106,.2,.4,.8,{kind:"barrel",label:"Gl\xFChwein Table Barrel",pos:[39,-106,9]}),r(39,-106,4.8,"barrel"),h(bp,-32,-264,jn(-32,-264)-yn(-264),.22,.96,{kind:"lamp",label:"Town Welcome Signpost",pos:[-32,-264,22]}),r(-32,-264,2.8,"signpost");{let D=new kn(f,new we,"south-meadow",{kind:"ground"},7),U=[[-36,-268],[-68,-276],[-104,-284],[-142,-290],[-178,-292]].map(([k,T])=>[k,T,jn(k,T)]),X=[[66,-230],[98,-238],[132,-248]].map(([k,T])=>[k,T,jn(k,T)]);bu(D,U),bu(D,X);for(let k of[U,X])for(let T=0;T<k.length-1;T++)l(k[T][0],k[T][1],k[T+1][0],k[T+1][1],1.6,"rail-fence");[[-76,-292,1.1,1],[44,-278,1.15,2],[-162,-264,1.3,3],[168,-256,1.25,4],[-308,-142,1.2,5],[344,-92,1.2,6]].forEach(([k,T,J,j])=>{let Z=new kn(f,Ru(k,T,jn(k,T),j,1),"boulder",{kind:"ground"},7);yp(Z,J,j),r(k,T,5.5*J,"boulder")}),[[-52,-280,.95,1],[28,-276,1.05,2],[-118,-294,1.15,3],[116,-252,1.1,4]].forEach(([k,T,J,j])=>{let Z=new kn(f,Ru(k,T,jn(k,T),j*.7,1),"shrub",{kind:"pine",label:"Mountain Pine"},7);Mp(Z,J,j),r(k,T,6.2*J,"dwarf-pine")})}{let D=new kn(f,new we,"festoon",{kind:"festoon",label:"Market Festoon Lights",pos:[58,-106,26]});fi(D,ie[14],ie[18],5,11),fi(D,ie[18],ie[10],3.7,7),fi(D,ie[13],ie[17],5,9);let U=[58,-106,23+yn(-106)];fi(D,ie[1],U,5.5,8),fi(D,ie[2],U,5.5,8),fi(D,ie[3],U,5,7),fi(D,ie[4],U,5,7),fi(D,ie[5],U,5.5,8),fi(D,ie[6],U,5.5,8),fi(D,ie[7],ie[9],6,8),fi(D,ie[11],ie[12],4,5)}let fe=new Pe(f.geometry(),n);zr(t,fe,135);let ve=[0,1,2,3].map(D=>kr(We,D)),dt=yu(We),vt=Mu(We),wt=_p(We),Wt=[1220,820,440,580],Ft=290,me=270,se=135,Te=ve.map((D,U)=>new Xn(D,n,Wt[U])),Ae=new Xn(dt,n,Ft),Le=new Xn(vt,n,me),$=new Xn(wt,n,se),je=[0,0,0,0],_e=0,De=0,At=0,Qe=Wt.map(D=>new Float32Array(D*3)),oe=new Float32Array(Ft*3),he=new Float32Array(me*3),N=new Float32Array(se*3),R=new xn;for(let D=0;D<15e4&&!(je.every((qe,dn)=>qe>=Wt[dn])&&_e>=Ft&&De>=me&&At>=se);D++){let X=ze()*Math.PI*2,k=228+Math.pow(ze(),.84)*960,T=Math.cos(X)*k*1.08,J=Math.sin(X)*k,j=Kp(T,J);if(j<16||Xt.some(([qe,dn])=>Math.hypot(qe-T,dn-J)<34)||J>255&&J<490&&Math.abs(T)<290&&Math.sin(T*.021+J*.009)>-.42)continue;let Z=Hi(T,J);if(Z<17)continue;if(J<-238){let qe=Math.abs(T-wc(J)),dn=J>-375?132:80;if(qe<dn+$s(T*.02,J*.02,2)*38)continue}let ct=jn(T,J),nt=58+Math.max(0,yn(J)*.63)+$s(T*.0065+5.2,J*.0065+1.4,3)*42,xt=$s(T*.0062+9.1,J*.0062+2.7,3),Ct=dc(T*.0045+3.4,J*.0045+7.9,2);if(At<se&&k<740&&ct<nt+4&&(ct>nt-14||xt<.34&&Ct>.6)&&ze()<.09){let qe=Ue(7.5,16);R.position.set(T,J,ct-1.1),R.rotation.set(Ue(-.08,.08),Ue(-.08,.08),ze()*6.28),R.scale.set(qe*Ue(.88,1.25),qe*Ue(.85,1.2),qe*Ue(.75,1.15)),R.updateMatrix(),$.setMatrixAt(At,R.matrix),N[At*3]=3*256,N[At*3+1]=Ue(.3,.8),N[At*3+2]=.5,At++;continue}if(ct>nt||ct>nt-16&&ze()<(ct-(nt-16))/17)continue;let Ot=xt<.34||Ct>.76;if(Ot&&ze()<.86)continue;let jt=de(6,nt,ct),le=1-.44*de(34,nt,ct);if((Z<62||j<190||Ot)&&ct<46&&ze()<(Z<48?.38:.16)&&_e<Ft){let qe=Ue(19,37)*le;R.position.set(T,J,ct-.5),R.rotation.set(Ue(-.06,.06),Ue(-.06,.06),ze()*6.28),R.scale.set(qe*Ue(.9,1.18),qe*Ue(.9,1.18),qe),R.updateMatrix(),Ae.setMatrixAt(_e,R.matrix),oe[_e*3]=3*256,oe[_e*3+1]=Ue(.35,.9),oe[_e*3+2]=.5,_e++;continue}if($s(T*.008+14.2,J*.008+6.1,2)>.52&&ze()<.14+jt*.18&&De<me){let qe=Ue(24,52)*le;R.position.set(T,J,ct-.8),R.rotation.set(Ue(-.05,.05),Ue(-.05,.05),ze()*6.28),R.scale.set(qe*Ue(.84,1.14),qe*Ue(.84,1.14),qe),R.updateMatrix(),Le.setMatrixAt(De,R.matrix),he[De*3]=3*256,he[De*3+1]=Ue(.3,.88),he[De*3+2]=Ue(.1,.4),De++;continue}let ee=0,Ht=ze();if(Ot||xt<.44&&Ht<.42?ee=3:jt>.42&&Ht<.48?ee=1:jt<.55&&Ht<.22?ee=2:Ht<.22?ee=1:Ht>.86?ee=3:ee=0,je[ee]>=Wt[ee]&&(ee=je.findIndex((qe,dn)=>qe<Wt[dn]),ee<0))continue;let ce=je[ee],Jt,Fe,Ke;ee===0?(Jt=Ue(32,68)*le*(.82+.34*xt),Fe=Ue(.74,1.02),Ke=[.34,.7]):ee===1?(Jt=Ue(23,52)*le*(.85+.28*xt),Fe=Ue(.86,1.16),Ke=[.64,.98]):ee===2?(Jt=Ue(27,55)*le*(.86+.26*xt),Fe=Ue(.95,1.34),Ke=[.04,.36]):(Jt=Ue(11,23)*(.85+.25*le),Fe=Ue(.94,1.28),Ke=[.18,.58]),R.position.set(T,J,ct-(ee===3?.4:1)),R.rotation.set(Ue(-.045,.045),Ue(-.045,.045),ze()*6.28),R.scale.set(Jt*Fe,Jt*Fe*Ue(.92,1.08),Jt),R.updateMatrix(),Te[ee].setMatrixAt(ce,R.matrix),Qe[ee][ce*3]=3*256,Qe[ee][ce*3+1]=Ue(.14,.94),Qe[ee][ce*3+2]=Ue(Ke[0],Ke[1]),je[ee]++}let tt=ve.map((D,U)=>{let X=new We,k=[m.spruceDark,m.firBlue,m.pineOlive,m.spruceA][U];X.add(Et([0,0,0],[0,0,.91],.042,.009,5),m.wood,1);for(let T=0;T<5;T++){let J=.14+T*.154+(U===2?.07:0),j=(.275-T*.039)*(U===0?.8:1),Z=.38-T*.028;X.add(Et([0,0,J],[0,0,J+Z],j,.012,7),k,1),(U===1||T===3)&&X.add(Et([0,0,J+.075],[0,0,J+Z+.035],j*.81,.009,7),m.snowrim,1)}return X.geometry()}),bt=yu(We,!0),mt=Mu(We,!0),Pt=[],kt=ve.map((D,U)=>kr(We,U,!0)),ht=60,ut=new V;function Nt(D,U){ht=U.pose,ut.copy(D.position);for(let{chunk:X,full:k,lite:T,mid:J}of Pt){let j=ut.distanceTo(X.boundingSphere.center),Z=U.radius+(X.geometry===k?24:-24);X.geometry=j<=Z?k:U.taps>=8?J:T}}let z=(D,U,X)=>{let k=ve.indexOf(D.geometry),T=new Map,J=new we;for(let j=0;j<U;j++){D.getMatrixAt(j,J);let ct=(k>=0&&Math.hypot(J.elements[12],J.elements[13])>480&&Hi(J.elements[12],J.elements[13])>65?"far":"near")+Math.floor(J.elements[12]/245)+","+Math.floor(J.elements[13]/245);T.has(ct)||T.set(ct,[]),T.get(ct).push(j)}for(let[j,Z]of T){let ct=j.startsWith("far")?tt[k]:D.geometry,nt=new Xn(ct,D.material,Z.length),xt=new Float32Array(Z.length*3);Z.forEach((Ot,jt)=>{D.getMatrixAt(Ot,J),nt.setMatrixAt(jt,J),xt.set(X.subarray(Ot*3,Ot*3+3),jt*3)}),nt.instanceColor=new Os(xt,3),nt.computeBoundingSphere(),nt.boundingSphere.radius+=8,nt.layers.enable(2),nt.matrixAutoUpdate=!1;let Ct=k>=0?tt[k]:D===Ae?bt:D===Le?mt:ct;Ct!==ct&&Pt.push({chunk:nt,full:ct,lite:Ct,mid:kt[k]??Ct}),t.add(nt)}};Te.forEach((D,U)=>z(D,je[U],Qe[U])),z(Ae,_e,oe),z(Le,De,he),z($,At,N);let ft=30,lt=12;r(ft,lt,9.4,"snowman");let Lt=new We,Rt=new kn(Lt,new we,"snowman",{kind:"snowman",label:"Marktplatz Snowman",pos:[ft,lt,18]});gp(Rt);let It=new Pe(Lt.geometry(),n);It.frustumCulled=!1;let te=new ke;te.add(It),te.position.set(ft,lt,.2),te.scale.setScalar(.95),t.add(te);let Ee=Math.min(64,i.length);n.uniforms.uNLP.value=Ee;for(let D=0;D<Ee;D++){let[U,X,k,T,J]=i[D];n.uniforms.uLP.value[D].set(U,X,k+yn(X),T),n.uniforms.uLPGrp.value[D]=J}let St=[],Vt=[],ye=new Map,Gt=(D,U)=>c(D,U)?2.12+yn(U):D>=-3&&D<=115&&U>=121&&U<=231?3.75+yn(176):D>=40&&D<=72&&U>=112&&U<121?yn(176)+(U-112)/9*3.75:Ec(D,U)+.26,He=D=>{let U=D%(Math.PI*2);return U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),U},Ve=(D,U,X,k)=>{let T=X.H??16,J=T<13.5?2.9:3.7,[j,Z]=u(D,U,J),ct=jo(n,{H:T,...X});ct.group.position.set(j,Z,Gt(j,Z)),t.add(ct.group);let nt=k||{type:"stand",face:0},xt=nt.type==="walk"&&nt.path?.length>1?Math.atan2(nt.path[1][0]-j,-(nt.path[1][1]-Z)):nt.face??0;ct.group.rotation.z=xt;let Ct={kind:"person",p:ct,beh:nt,x:j,y:Z,vx:0,vy:0,yaw:xt,r:J,movable:nt.type==="walk",speed:(nt.speed??10.5)*.57,child:T<13,sprint:0,nextRun:10+St.length%2*11,path:nt.path??null,idx:nt.path&&nt.path.length>1?1:0,dir:1,wait:0,stallT:0,t0:ze()*10,cad:Math.sqrt(16/T)/10.5};return St.push(Ct),Vt.push(Ct),ye.set(ct.objId,{react:()=>ct.group.userData.react(),pos:()=>[ct.group.position.x,ct.group.position.y,ct.group.position.z+16],kind:"person"}),Ct},vi=D=>({coat:["#bc334e","#e4893b","#276971","#564694","#298865","#4266ba"][D%6],scarf:D%2?"#f4cb64":"#f9eee2",hat:D%3?"#ece7d9":"#ae3344",hair:"#46291d",hatKind:D%2?"beanie":"cap",H:13.6+D%3*.45,long:D%2===0});for(let[D,U]of[1,4,0,5,2,3].entries()){let X=rt[U],k=X.x,T=X.y-11,J=U<3?[-24,74]:[140,-106],j=[[k,T],[k,T-18],J],Z=Ve(k,T-6-D*4,vi(D),{type:"walk",path:j,speed:9+D*.42});Z.door=X,Z.idx=D%2?2:0}Ve(-14,-225,{coat:"#2c7a8a",scarf:"#e8d048",hat:"#2c6070",hair:"#3a2418",hatKind:"cap",long:!1,lantern:!0},{type:"walk",path:[[-14,-256],[-12,-184],[27,-172],[27,-74]],speed:11,loop:"pingpong"}),Ve(33,-142,{coat:"#b0383e",scarf:"#f0e0d0",hat:"#f0e4d8",hair:"#5a3418",hatKind:"beanie"},{type:"walk",path:[[33,-172],[33,-72],[14,-20],[18,56],[48,94]],speed:10.5,loop:"pingpong"}),Ve(136,-60,{coat:"#3b8a50",scarf:"#e07a28",hat:"#2a6a3a",hair:"#2a1a14",hatKind:"cap",long:!1},{type:"walk",path:[[136,-168],[136,96],[-18,96],[-145,96]],speed:11.5,loop:"pingpong"}),Ve(88,-110,{coat:"#6a3a8a",scarf:"#f0e8e8",hat:"#c84a5a",hair:"#3a2418",hatKind:"beanie",lantern:!0},{type:"walk",path:[[88,-144],[88,-74],[28,-74],[-14,-96],[-76,-96],[-174,-96]],speed:10.5,loop:"pingpong"}),Ve(186,13,{coat:"#8a5a30",scarf:"#c84040",hat:"#704a2c",hair:"#4a2a1c",hatKind:"cap",lantern:!0},{type:"walk",path:[[144,13],[274,13],[274,96]],speed:9.8,loop:"pingpong"}),Ve(-23,134,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",lantern:!0},{type:"walk",path:[[-23,98],[-23,182],[-120,182]],speed:9.8,loop:"pingpong"}),Ve(209,60,{coat:"#2d5aa8",scarf:"#e6e0d8",hat:"#2c4890",hair:"#4a3020",hatKind:"cap"},{type:"walk",path:[[209,18],[209,162],[272,162]],speed:10.5,loop:"pingpong"}),Ve(44,24,{coat:"#d04a38",scarf:"#f0e8e0",hat:"#f0e4d8",hair:"#6a3a24",hatKind:"beanie",long:!1,H:12},{type:"walk",path:[[42,22],[110,22],[110,82],[42,82]],speed:12}),Ve(8,-26,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",long:!1,H:11.5},{type:"walk",path:[[6,-32],[8,48],[36,72],[14,2]],speed:11}),[[-19,16,"#2d5aa8","#e6e0d8","#2c4890","beanie",!0,-1.5],[4,-22,"#a8423c","#e8c040","#e8d8c8","beanie",!0,-1.6],[19,-154,"#7a5a3a","#4a8a50","#4a3a2c","cap",!0,-1.5],[19,-92,"#c8384a","#e8e0e0","#e8dcd0","beanie",!1,-1.4],[98,-124,"#2c8a48","#e09a30","#2a7a3a","cap",!0,1.5],[98,-60,"#8a48a8","#f0e4dc","#c84060","beanie",!0,1.4],[50,-126,"#c84038","#f0e8e0","#f0e4dc","beanie",!1,3],[66,-126,"#2e8a48","#e8c040","#2a6a3a","cap",!1,-3],[143,50,"#6a3a8a","#e8d048","#4a3a2c","cap",!0,-1.5],[-80,-116,"#a8723c","#c84040","#704a2c","cap",!0,.3],[56,126,"#3a62c0","#f0e8e0","#2c4890","beanie",!1,0],[72,12,"#c8384a","#e8c040","#f0e4dc","beanie",!0,.1]].forEach(([D,U,X,k,T,J,j],Z)=>{Ve(D,U,{coat:X,scarf:k,hat:T,hair:"#4a2a1c",hatKind:J,mug:j},{type:"walk",path:$o[Z],speed:8.8+Z%5*.8})}),$o.forEach((D,U)=>{let X=[D[1],D[0],D[2]];Ve(...X[0],{...vi(U+2),lantern:U%5===1},{type:"walk",path:X,speed:9+U%4})});let Xr={cx:x,cy:S,ax:A,ay:w},Cs=[["#8a48a8","#e8a0c0","#c84060",1,0,.78,.76,0,0,.34],["#3a62c0","#e8e0e0","#2a4a90",1,1.35,.62,.58,-4,2,.41],["#2e8a48","#cc2a30","#2e9a50",1,2.75,.4,.38,4,-2,.48],["#e87028","#f0ece4","#f0e4d8",1,4.05,.52,.68,-2,-2,.38],["#c8384a","#e8d048","#f0e4d8",1,5.25,.72,.6,3,2,.44]].map(([D,U,X,k,T,J,j,Z,ct,nt])=>{let xt=Gp(n,{coat:D,scarf:U,hat:X,hair:"#4a2a1c",hatKind:"beanie",pants:"#3a3a58",cx:x+Z,cy:S+ct,ax:A*(.36+.42*J),ay:w*(.36+.42*j),ph:T,dir:k,sp:nt,H:16,leftEmitter:M.makeEmitter(.26),rightEmitter:M.makeEmitter(.26)});return t.add(xt.group),ye.set(xt.objId,{react:()=>xt.group.userData.react(),pos:()=>[xt.group.position.x,xt.group.position.y,16],kind:"skater"}),xt});for(let D of["cat","dog"])for(let U=0;U<9;U++){let X=D==="cat",k=vc(n,X,U),T=$o[(U*5+(X?11:0))%$o.length],J=[T[2],T[0],T[1]],j=X?2.1:2.9,[Z,ct]=u(...J[0],j),nt=(X?2.45:3.15)+U%4*.32,xt={kind:D,p:k,x:Z,y:ct,r:j,speed:nt,path:J,vx:0,vy:0,yaw:0,movable:!0,idx:1,dir:1,wait:0,beh:{loop:"cycle"},cad:1/nt,jump:0,rank:U,roam:2+(U*3+(X?0:4))%8,rest:0};t.add(k.group),Vt.push(xt),ye.set(k.objId,{react:()=>xt.jump=.56,pos:()=>[xt.x,xt.y,k.group.position.z+4],kind:D})}let Me={x0:-330,y0:-292,cs:3.5};Me.nx=Math.ceil((372-Me.x0)/Me.cs),Me.ny=Math.ceil((262-Me.y0)/Me.cs);let Pi=Me.nx*Me.ny,Xi=new Uint8Array(Pi);{let U=Vt.filter(X=>!X.movable);for(let X=0;X<Me.ny;X++)for(let k=0;k<Me.nx;k++){let T=Me.x0+(k+.5)*Me.cs,J=Me.y0+(X+.5)*Me.cs,[j,Z]=u(T,J,4.2),ct=Math.abs(j-T)+Math.abs(Z-J)>.001;if(!ct)for(let nt=0;nt<U.length;nt++){let xt=U[nt];if(Math.hypot(T-xt.x,J-xt.y)<xt.r+4.2+.8){ct=!0;break}}Xi[X*Me.nx+k]=ct?1:0}}let Ii=(D,U)=>{let X=Math.floor((D-Me.x0)/Me.cs),k=Math.floor((U-Me.y0)/Me.cs);return X<0||k<0||X>=Me.nx||k>=Me.ny?-1:k*Me.nx+X},qi=D=>[Me.x0+(D%Me.nx+.5)*Me.cs,Me.y0+(Math.floor(D/Me.nx)+.5)*Me.cs],qr=D=>D>=0&&Xi[D]===0,cs=(D,U)=>qr(Ii(D,U));function hs(D,U,X=42){let k=Ii(D,U);if(qr(k))return k;let T=Math.floor((D-Me.x0)/Me.cs),J=Math.floor((U-Me.y0)/Me.cs),j=Math.ceil(X/Me.cs);for(let Z=1;Z<=j;Z++){let ct=-1,nt=1/0;for(let xt=-Z;xt<=Z;xt++)for(let Ct=-Z;Ct<=Z;Ct++){if(Math.max(Math.abs(Ct),Math.abs(xt))!==Z)continue;let Ot=T+Ct,jt=J+xt;if(Ot<0||jt<0||Ot>=Me.nx||jt>=Me.ny)continue;let le=jt*Me.nx+Ot;if(Xi[le])continue;let zt=qi(le),ae=Math.hypot(zt[0]-D,zt[1]-U);ae<nt&&(nt=ae,ct=le)}if(ct>=0)return ct}return-1}function Yr(D,U,X,k){let T=Math.hypot(X-D,k-U),J=Math.max(1,Math.ceil(T/1.2));for(let j=1;j<=J;j++){let Z=j/J;if(!cs(D+(X-D)*Z,U+(k-U)*Z))return!1}return!0}let Ps=new Float32Array(Pi),Yi=new Int32Array(Pi),Zr=new Uint32Array(Pi),er=new Uint32Array(Pi),Li=0,Gn=new Int32Array(Pi*2),pn=new Float32Array(Pi*2),Hc=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function Jr(D,U,X,k){let T=hs(D,U,24),J=hs(X,k,42);if(T<0||J<0)return null;Li++;let[j,Z]=qi(J),ct=Ht=>{let ce=qi(Ht),Jt=Math.abs(ce[0]-j),Fe=Math.abs(ce[1]-Z);return(Math.max(Jt,Fe)+(Math.SQRT2-1)*Math.min(Jt,Fe))*1.02},nt=0,xt=(Ht,ce)=>{let Jt=nt++;for(Gn[Jt]=Ht,pn[Jt]=ce;Jt>0;){let Fe=Jt-1>>1;if(pn[Fe]<=pn[Jt])break;let Ke=Gn[Fe],qe=pn[Fe];Gn[Fe]=Gn[Jt],pn[Fe]=pn[Jt],Gn[Jt]=Ke,pn[Jt]=qe,Jt=Fe}},Ct=()=>{let Ht=Gn[0];nt--,Gn[0]=Gn[nt],pn[0]=pn[nt];let ce=0;for(;;){let Jt=ce*2+1,Fe=Jt+1,Ke=ce;if(Jt<nt&&pn[Jt]<pn[Ke]&&(Ke=Jt),Fe<nt&&pn[Fe]<pn[Ke]&&(Ke=Fe),Ke===ce)break;let qe=Gn[Ke],dn=pn[Ke];Gn[Ke]=Gn[ce],pn[Ke]=pn[ce],Gn[ce]=qe,pn[ce]=dn,ce=Ke}return Ht};Zr[T]=Li,Ps[T]=0,Yi[T]=-1,xt(T,ct(T));let Ot=!1,jt=0;for(;nt>0&&jt<3e4;){let Ht=Ct();if(er[Ht]===Li)continue;if(er[Ht]=Li,jt++,Ht===J){Ot=!0;break}let ce=Ht%Me.nx,Jt=(Ht-ce)/Me.nx;for(let[Fe,Ke,qe]of Hc){let dn=ce+Fe,_i=Jt+Ke;if(dn<0||_i<0||dn>=Me.nx||_i>=Me.ny)continue;let Mn=_i*Me.nx+dn;if(Xi[Mn]||er[Mn]===Li||Fe!==0&&Ke!==0&&(Xi[Jt*Me.nx+dn]||Xi[_i*Me.nx+ce]))continue;let Zi=Ps[Ht]+qe*Me.cs;(Zr[Mn]!==Li||Zi<Ps[Mn])&&(Zr[Mn]=Li,Ps[Mn]=Zi,Yi[Mn]=Ht,xt(Mn,Zi+ct(Mn)))}}if(!Ot)return null;let le=[];for(let Ht=J;Ht>=0;Ht=Yi[Ht])le.push(Ht);le.reverse();let zt=le.map(qi);cs(X,k)&&(zt[zt.length-1]=[X,k]);let ae=[],ee=0;for(;ee<zt.length-1;){let Ht=Math.min(zt.length-1,ee+60);for(;Ht>ee+1&&!Yr(zt[ee][0],zt[ee][1],zt[Ht][0],zt[Ht][1]);)Ht--;ae.push(zt[Ht]),ee=Ht}return ae.length||ae.push(zt[zt.length-1]),ae}for(let D of Vt)D.movable&&(D.path=D.path.map(([U,X])=>{if(cs(U,X))return[U,X];let k=hs(U,X,42);return k>=0?qi(k):[U,X]}),D.route=null,D.ri=0,D.spdS=0,D.progT=0,D.progP=[D.x,D.y],D.stuckN=0,D.losT=ze()*.25,D.animMoving=!1);let C=Vt.slice(),Y=[];function ot({people:D,cats:U,dogs:X}){let k=Math.min(Cs.length,Math.floor(D/5));Y=Cs.slice(0,k),Cs.forEach((T,J)=>T.group.visible=J<k),Vt.length=0;for(let T of C)T.enabled=T.kind==="person"?St.indexOf(T)<D-k:T.rank<(T.kind==="cat"?U:X),T.p.group.visible=T.enabled&&(!T.visit||Math.min(T.visit.t,T.visit.end-T.visit.t)<3.25),T.enabled?Vt.push(T):T.visit&&(T.door.leaf.rotation.z=0,T.x=T.visit.x,T.y=T.visit.y,T.visit=null,T.movable=!0)}let Q=_c(44e3,new V(-560,-520,-34),new V(1120,1040,354));Q.layers.set(1),t.add(Q);let et=yc(e);et.layers.set(1),t.add(et);let Dt=Mc(180);Dt.points.layers.set(1),t.add(Dt.points);let $t={snowHop:0};function Ut(D){let U=-1/0;for(let X=0;X<16;X++){let k=D.yaw+X*Math.PI/8,T=Math.cos(k),J=Math.sin(k),j=D.x+T*8,Z=D.y+J*8;if(!cs(j,Z)&&!cs(D.x+T*4,D.y+J*4))continue;let[ct,nt]=u(D.x+T*3,D.y+J*3,D.r);if(Math.hypot(ct-D.x,nt-D.y)<2.5)continue;let xt=18;for(let Ct of Vt)D!==Ct&&(xt=Math.min(xt,Math.hypot(j-Ct.x,Z-Ct.y)-Ct.r));xt>U&&(U=xt,D.detourX=T,D.detourY=J)}U>-1/0&&(D.detour=1.1)}function qt(D,U){let X=Math.min(.05,Math.max(.001,U));for(let k of Vt)k.px0=k.x,k.py0=k.y;for(let k=0;k<Vt.length;k++){let T=Vt[k];if(T.kind!=="person"&&(T.rest>0?(T.rest=Math.max(0,T.rest-X),T.jump>0?T.rest=0:Vt.some(Jt=>Jt.kind==="person"&&Jt.stallT>.45&&Math.hypot(T.x-Jt.x,T.y-Jt.y)<11)&&(T.rest=Math.min(T.rest,.45)),T.rest||(T.movable=!0,T.roam=4+ze()*6,T.route=null,T.progT=0)):(T.roam-=X)<=0&&!c(T.x,T.y)&&!rt.some(Jt=>Math.hypot(Jt.x-T.x,Jt.y-T.y)<16)&&(T.rest=6+ze()*(T.kind==="cat"?14:8),T.movable=!1,T.animMoving=!1,T.spdS=0)),T.child&&(T.sprint>0?T.sprint=Math.max(0,T.sprint-X):(T.nextRun-=X)<=0&&(T.sprint=1.6+ze()*1.4,T.nextRun=19+ze()*16)),!T.movable){T.vx=0,T.vy=0;continue}let J=(Jt=!0)=>{T.beh.loop==="pingpong"?((T.idx+T.dir>=T.path.length||T.idx+T.dir<0)&&(T.dir=-T.dir),T.idx+=T.dir):T.idx=(T.idx+1)%T.path.length,T.stallT=T.detour=0,T.wait=Jt?T.kind==="person"?.28+ze()*1.04:.75+ze()*1.6:.35+ze()*.4,T.route=null,T.stuckN=0};if(T.kind==="person"&&T.idleTime>1.7&&!T.detour&&(T.wait=0,Ut(T),T.idleTime=0),T.wait>0){T.wait-=X,T.vx*=Math.max(0,1-X*12),T.vy*=Math.max(0,1-X*12),T.progT=0,T.progP[0]=T.x,T.progP[1]=T.y;continue}if(!T.route){let Jt=T.path[T.idx];if(T.route=Jr(T.x,T.y,Jt[0],Jt[1]),T.ri=0,!T.route){J(!1);continue}}let j=T.route.length-1;for(;T.ri<j&&Math.hypot(T.route[T.ri][0]-T.x,T.route[T.ri][1]-T.y)<3.4;)T.ri++;T.losT-=X,T.losT<=0&&(T.losT=.25,T.ri<j&&Yr(T.x,T.y,T.route[T.ri+1][0],T.route[T.ri+1][1])&&T.ri++);let Z=T.route[T.ri],ct=Z[0]-T.x,nt=Z[1]-T.y,xt=Math.hypot(ct,nt);if(T.ri===j&&xt<2){let Jt=T.door&&T.idx===0;J(!c(T.x,T.y)),Jt&&Bp(T);continue}if(T.kind==="person"&&!T.detour&&(T.stallT=T.animMoving?0:T.stallT+X,T.stallT>.7&&(Ut(T),T.stallT=0)),T.progT+=X,T.progT>=1.2){if(Math.hypot(T.x-T.progP[0],T.y-T.progP[1])<Math.min(1.6,T.speed*.5)){if(T.stuckN++,T.stuckN>=2){J(!1);continue}T.route=null,T.vx+=(ze()-.5)*T.speed,T.vy+=(ze()-.5)*T.speed}else T.stuckN=0;if(T.progT=0,T.progP[0]=T.x,T.progP[1]=T.y,!T.route)continue}let Ct=T.ri===j?Math.max(.45,Math.min(1,xt/7)):1,Ot=T.sprint>0?11.8:T.speed,jt=ct/(xt||1)*Ot*Ct,le=nt/(xt||1)*Ot*Ct;for(let Jt=0;Jt<Vt.length;Jt++){if(k===Jt)continue;let Fe=Vt[Jt],Ke=T.r+Fe.r+1.4,qe=Ke+(Fe.rest>0?3.5:5.8),dn=T.x-Fe.x,_i=T.y-Fe.y,Mn=Math.hypot(dn,_i)||.001;if(Mn>qe+10)continue;let Zi=jt-Fe.vx,$r=le-Fe.vy;if(!(dn*Zi+_i*$r<0)&&Mn>Ke+2.4)continue;let qu=Zi*Zi+$r*$r,Yu=qu>.01?Math.max(0,Math.min(1.15,-(dn*Zi+_i*$r)/qu)):0,Zu=dn+Zi*Yu,Ju=_i+$r*Yu,aa=Math.hypot(Zu,Ju)||.001;if(aa<qe){let Kr=(qe-aa)/(qe-Ke),$u=Math.min(2.4,Kr*Kr);jt+=(Zu/aa*.68+-_i/Mn*.74)*T.speed*$u,le+=(Ju/aa*.68+dn/Mn*.74)*T.speed*$u}if(Mn<Ke+2.2){let Kr=(Ke+2.2-Mn)/2.2*T.speed*1.45;jt+=dn/Mn*Kr,le+=_i/Mn*Kr}}T.detour>0&&(jt=T.detourX*T.speed*.87,le=T.detourY*T.speed*.87,T.detour=Math.max(0,T.detour-X),T.detour||(T.route=null));let zt=Math.hypot(jt,le)||1,ae=Math.max(T.speed*.35,Math.min(Ot*1.04,zt)),ee=jt/zt*ae,Ht=le/zt*ae,ce=Math.min(1,X*7.5);T.vx+=(ee-T.vx)*ce,T.vy+=(Ht-T.vy)*ce}for(let k=0;k<Vt.length;k++){let T=Vt[k];T.movable&&(T.x+=T.vx*X,T.y+=T.vy*X)}for(let k=0;k<3;k++)for(let T=0;T<Vt.length;T++){let J=Vt[T];for(let j=T+1;j<Vt.length;j++){let Z=Vt[j];if(!J.movable&&!Z.movable)continue;let ct=J.x-Z.x,nt=J.y-Z.y,xt=J.r+Z.r+1,Ct=ct*ct+nt*nt;if(Ct<xt*xt){let Ot=Math.sqrt(Ct);Ot<1e-4&&(ct=1,nt=0,Ot=1);let jt=ct/Ot,le=nt/Ot,zt=xt-Ot,ae=J.movable?Z.movable?.5:1:0,ee=Z.movable?J.movable?.5:1:0;J.x+=jt*zt*ae,J.y+=le*zt*ae,Z.x-=jt*zt*ee,Z.y-=le*zt*ee;let Ht=(J.vx-Z.vx)*jt+(J.vy-Z.vy)*le;Ht<0&&(J.vx-=jt*Ht*ae,J.vy-=le*Ht*ae,Z.vx+=jt*Ht*ee,Z.vy+=le*Ht*ee)}}if(J.movable){let[j,Z]=u(J.x,J.y,J.r);if(j!==J.x||Z!==J.y){let ct=j-J.x,nt=Z-J.y,xt=Math.hypot(ct,nt)||1,Ct=ct/xt,Ot=nt/xt,jt=J.vx*Ct+J.vy*Ot;jt<0&&(J.vx-=Ct*jt,J.vy-=Ot*jt),J.x=j,J.y=Z}}}for(let k of Vt){if(!k.movable)continue;let T=k.x-k.px0,J=k.y-k.py0,j=Math.hypot(T,J)/X;if(k.spdS+=(j-k.spdS)*Math.min(1,X*10),k.animMoving=k.spdS>(k.kind==="person"?1.25:.62),k.idleTime=k.animMoving?0:(k.idleTime||0)+X,j>.8){let Z=Math.atan2(T,-J);k.yaw=He(k.yaw+He(Z-k.yaw)*Math.min(1,X*(k.kind==="dog"?11:9.5)))}}for(let k of Vt){if(k.visit){kp(k,D,X,Gt);continue}let T=k.p.group;T.rotation.z=k.yaw,T.position.set(k.x,k.y,Gt(k.x,k.y));let J=ht<60&&ut.distanceToSquared(T.position)>420*420;if(k.poseTime=(k.poseTime||0)+X,J&&!k.jump&&k.poseTime+.001<1/ht)continue;let j=k.poseTime;if(k.poseTime=0,k.kind==="person")k.p.tick(D,j,k.animMoving,k.spdS*k.cad);else{k.jump=Math.max(0,k.jump-X);let Z=k.jump/.56;T.position.z+=16*Z*(1-Z),k.p.tick(D,k.animMoving,j,k.spdS*k.cad,k.rest>.55)}}}function ne(D,U,X=22,k=0){g(D,n.uniforms.uDay.value,n.uniforms.uFlick.value[12]);let T=(X%12+12)%12,J=(X-Math.floor(X))*60;if(W.rotation.y=T/12*Math.PI*2,G.rotation.y=J/60*Math.PI*2,O.rotation.y=k>0?Math.sin(D*10.5)*.56*Math.min(1,k/1.2):0,Tt.rotation.x=-D*.42,qt(D,U),Vp(Y,D,U,Xr),M.update(D,n.uniforms.uDay.value),$t.snowHop>0){$t.snowHop=Math.max(0,$t.snowHop-U*1.35);let j=$t.snowHop;te.position.z=.2+Math.abs(Math.sin(j*Math.PI*3))*9*j,te.rotation.z=Math.sin(j*22)*.26*j}else te.position.z=.2,te.rotation.z=Math.sin(D*.5)*.025;Q.material.uniforms.uTime.value=D,et.material.uniforms.uTime.value=D,Dt.tick(U)}t.traverse(D=>{D.isMesh&&D.layers.isEnabled(0)&&!D.layers.isEnabled(2)&&D.layers.enable(3)});function be(D=0,U=13.5){let X=U+Math.max(0,Math.min(45,D)),k=.04;for(let T=D-X;T<D-1e-4;T+=k)ne(T,Math.min(k,D-T),22,0);ne(D,.016,22,0)}return{root:t,snow:Q,smoke:et,bursts:Dt,iceTrails:M,detail:Nt,update:ne,warmup:be,reactions:$t,actorMap:ye,setPopulation:ot,auditState:{doors:rt,get skaters(){return Y},landActors:Vt,obstacles:s,pondBounds:Xr,pushOutObstacles:u,findPath:Jr},landmarks:{church:[v,b-12,68+yn(b)],tree:[it,K,64+yn(K)],snowman:[ft,lt,18],pond:[x,S,8]}}}function Qp(n,t){let e=t==="cruiser",i=t==="defender",s=t==="raptor",r=sn(i?"#438977":e?"#bac1ce":"#bc5828"),o=m.dark,a=m.iron,l=sn("#99a7bd"),c=e?m.stone:a,u=re("winter-glass",["#051127","#112c49","#345574","#6397ae","#bedbe4"],{kind:11}),p=Oe("amber-marker","#ff8a2c",12,1.14),d=Oe("parking-light","#ffe9b7",12,1.22),f=s?11.8:10,h=s?31:i?26:23,_=i?23:e?19.9:21.3,g=i?15:14,x=s?10:h-.5,S=i?-11:-8,A=i?-12.5:-13,w=(E,P)=>n.add(E,P,"body"),M=(E,P,O,B)=>w(F(E,P,B),O),y=(E,P,O,B)=>w(Et(E,P,O,O,8),B),v=(E,P,O,B,L=!1)=>w(_t(E,P,P,O,20,L?[0,Math.PI/2,0]:[Math.PI/2,0,0]),B);M([0,0,5.6],[f*1.48,h*1.9,2.4],o),M([0,0,9.3],[2*f,2*h,6.6],r),M([0,(A-h)/2,13],[2*f-.6,h+A,1.4],r),M([0,(A-h)/2,13.85],[f*1.4,h+A-1,.55],i?r:sn(s?"#984426":"#c3cad4")),M([0,0,6.7],[2*f+.1,2*h-1,1.4],c),M([0,(A+x)/2,13.4],[2*f-.16,x-A,g-12+.7],r);let b=f-(i?.5:1.55),I=[[A,g-.35],[S,_],[x-.8,_],[x,g-.35]];w(ap(I,-b,b),u),M([0,(S+x)/2,_+.2],[b*2+1,x-S+1,1.15],i?m.cream:r),M([0,(S+x)/2,_+.99],[b*2+.72,x-S+.85,.65],m.snow);for(let E of[-1,1]){let P=E*b;for(let[L,q]of[[A,S],[x,x-.8],[i?0:3,i?0:3],...i?[[11,11]]:[]])y([P,L,g-.35],[P,q,_],L===x?1.12:.64,L===3?a:r);M([P,(x+A)/2,g],[1,x-A,.6],a),M([P,(S+x)/2,_-.5],[.86,x-S,.5],r);let O=E*(f+.09);s&&(M([P,.4,(_+g)/2],[.86,1.26,_-g],a),M([O,17,11.6],[.26,9,1.1],m.iron),M([O,17,11.6],[.42,5,.44],m.red)),M([O,0,11.9],[.26,2*h-.3,.36],i?l:a),M([E*(f+.7),0,5.1],[2,e?17:22,.78],l);for(let L of i?[-12,0,11]:e?[-12,3]:[-12,0,10])if(M([O,L,10.3],[.22,.15,6.5],a),L!==-12&&M([O+E*.22,L-1.6,12.55],[.55,2,.48],i?o:l),i)for(let q of[8.8,11])M([O+E*.15,L+.5,q],[.34,1,.6],r);y([O,-10,14],[O+E*2,-10,15],.32,a),M([O+E*2,-10,15.4],[2.5,1.35,i?3:1.87],a),M([O+E*2,-9.27,15.4],[2,.14,1.5],l),y([E*1.2,A-.25,g+.42],[E*7,A+.06,g+.88],.13,o);let B=s?5.25:e?4.34:4.85;for(let L of[5.9-h,h-(s?10:7.3)]){let q=E*(f-.15),W=B-.16;y([0,L,W],[q,L,W],1.2,o);for(let it=0;it<8;it++){let K=Math.PI*(it+.5)/8,st=B+.7;M([E*(f+.52),L+st*Math.cos(K),W+st*Math.sin(K)],[2.65,1.09,st*.42],i?a:c,[K,0,0])}v([q,L,W],B-.16,4.35,o,!0);for(let it=0;it<24;it++){let K=it*Math.PI/12;M([q,L+B*Math.cos(K),W+B*Math.sin(K)],[4.5,.4,B*.19],a,[K,0,it%2?.13:-.13])}let G=q+E*2.22;v([G,L,W],B*.61,.25,i?sn("#b19771"):l,!0),v([G+E*.16,L,W],B*.5,.23,a,!0);for(let it=0;it<6;it++){let K=it*Math.PI/3;M([G+E*.33,L+B*.31*Math.cos(K),W+B*.31*Math.sin(K)],[.25,B*.48,.6],i?m.ochre:l,[K,0,0])}v([G+E*.42,L,W],.85,.4,o,!0)}M([E*(f-1.22),h+.1,10],[1.75,.65,4.36],m.red),M([E*(f-1.22),h+.5,10.5],[1.62,.24,.68],p)}if(M([0,-h-.45,6.7],[f*2+1.6,2.72,2.2],c),M([0,h+.6,6.45],[f*2+1.4,2.2,1.68],a),M([0,-h-1.9,6.68],[4.75,.18,1.32],m.cream),M([0,-h-.2,10.8],[f*1.16,.65,5.1],o),i){for(let E=0;E<5;E++)M([0,-h-.69,9+E*.88],[10,.25,.24],a);for(let E of[-1,1])v([E*7.52,-h-.2,10.9],2.08,.7,a),v([E*7.52,-h-.68,10.9],1.52,.38,d),v([E*8.95,-h-.76,8.52],.49,.4,p);for(let E of[-1,1])for(let P of[_+2,_+4.4])y([E*9,S-1,P],[E*9,x,P],.32,a);for(let E=S;E<x+1;E+=5){y([-9,E,_+2],[9,E,_+2],.24,a);for(let P of[-1,1])y([P*9,E,_+.5],[P*9,E,_+4.4],.23,a)}y([10,S,_+2.7],[10,x,_+2.7],1.04,m.ochre),y([-10,-13,13],[-10,-11,_+2],.75,a),M([-10,-11,_+2],[1.84,2.4,1.62],o),M([0,8,_+3],[13,16,2.4],sn("#83704c"));for(let E of[3,13])M([0,E,_+4.24],[13,.65,.22],o);for(let E of[-7,-2.5,2.5,7])v([E,S-.5,_+3.4],1.14,1.6,l)}else{if(e){for(let E=-5;E<=5;E+=1.25)M([E,-h-.65,10.78],[.48,.5,4.7],l);v([0,-h-.96,10.7],1.28,.25,m.stone);for(let E of[-1,1])y([E*7,-5,_+1.5],[E*7,h-3,_+1.5],.33,a)}else{M([0,(x+h)/2,12.7],[2*f-2,h-x-1,.5],o);for(let E of[-1,1])M([E*(f-.6),(x+h)/2,13.3],[1.35,h-x,1.45],a);for(let E=0;E<5;E++)M([0,-h-.6,9+E*.9],[13,.18,.23],a);for(let E of[-4,0,4])M([E,-h-.83,12.77],[1.24,.42,.55],p);M([0,-h-1.22,5.24],[13,1.7,.74],l)}for(let E of[-1,1]){let P=E*(f-2);M([P,-h-.34,11],[4.05,.8,3.3],a),M([P,-h-.8,12.22],[4.1,.24,.66],d),M([P+E*1.6,-h-.8,11],[.73,.26,2.4],p),M([P,-h-.84,10.5],[2.7,.34,e?1.86:.56],d),v([P,-h-1.8,6.72],.65,.23,m.cream)}}s||(v([0,h+2.1,13],4.7,3.6,o),v([0,h+4,13],3.9,.45,i?sn("#646c50"):r),v([0,h+4.32,13],2.17,.23,a));for(let E=0;E<4;E++)w(gt([-5+E*3,-h+3+E*.7,14.14],1,8,[2.8,1.65,.37]),m.snow)}var{sin:$e,cos:Hn,PI:li}=Math,Gi=-24,Tc={yaw:0,elev:-.085,zoom:.282,panX:14,panY:-10};function Hr(n,t){let e=Math.hypot(n,t*1.12),i=de(96,310,e)*(13+7*$e(n*.034)+8*Hn(t*.026)+4*$e(.061*n+.09*t));return e<370?i:ws.lerp(i,.345*jn(n,t),de(370,630,e))}function $_(n,t,e){let i=new Map,s=new xn,r=[0,1,2,3].map(c=>kr(We,c,!0)),o=kr(We,1);for(let c of[...r,o]){let u=c.attributes.aMat.array;for(let p=0;p<u.length;p++)u[p]===m.roofSnow&&(u[p]=m.snow)}function a(c,u,p,d){let f=d+":"+Math.floor(c/180)+","+Math.floor(u/180);i.has(f)||i.set(f,{v:d,trees:[]}),s.position.set(c,u,Hr(c,u)-1.5),s.rotation.set(0,0,e()*6.28),s.scale.set(p*.95,p*.95,p),s.updateMatrix(),i.get(f).trees.push(s.matrix.clone())}for(let c=0;c<1350;c++){let u=e()*li*2,p=106+e()**1.5*555,d=p*Hn(u),f=p*$e(u);if(f<0&&Math.abs(d)<130&&p<345||f>0&&Math.abs(d)<34+p*.2||f>0&&f<117&&d>30&&d<119)continue;let h=(29+e()*52)*(Math.abs(d)<104?.75:1);a(d,f,h,e()<.58?1:e()<.65?0:3)}for(let[c,u,p]of[[-98,47,83],[-83,91,59],[-48,96,43],[78,99,66],[121,79,78],[143,-23,91],[-139,-24,88],[-103,-70,55],[108,-67,53],[-78,-82,19],[78,-82,21]])a(c,u,p,4);for(let c=0;c<130;c++){let u=e()*134-67,p=87+e()*155;a(u,p,12+e()*22+Math.abs(u)*.32,c%3===0?0:1)}let l=[];for(let{v:c,trees:u}of i.values()){let p=new Xn(c===4?o:r[c],t,u.length);u.forEach((d,f)=>p.setMatrixAt(f,d)),p.layers.enable(2),p.computeBoundingSphere(),p.boundingSphere.radius+=6,n.add(p),c!==4&&l.push(p)}return(c,u)=>{for(let p of l){let d=Math.max(545,u.radius+195);p.visible=c.position.distanceTo(p.boundingSphere.center)<d+p.boundingSphere.radius}}}function t0(n,t){let e=sn(t?"#36a8ce":"#f29821"),i=t?m.iron:m.red,s=Oe(t?"teal tent":"honey tent",t?"#8bcfef":"#ffc341",2,t?.71:.97),r=t?13:16,o=t?14:16,a=t?16:18,l=Array.from({length:15},(p,d)=>[r*Hn(d*li/14),o*$e(d*li/14)]),c=(p,d)=>n.add(p,d,"tent");c(En([[r,0],...l.slice(1,-1),[-r,0]],-a,a),e);for(let p of[-a,-3,a])for(let d=0;d<14;d++){let[f,h]=l[d],[_,g]=l[d+1];c(Et([f,p,h],[_,p,g],.35,.35,6),i),d>=4&&d<=9&&p===-3&&c(Jn(l[d],l[d+1],-2,a,.36,.33),m.snow)}let u=[[-r*.57,1],[-r*.54,o*.43],[-r*.33,o*.7],[0,o*.79],[r*.32,o*.7],[r*.54,o*.43],[r*.57,1]];c(En(u,-a-.23,-a),s);for(let p=1;p<u.length;p++){let d=u[p-1],f=u[p];c(Et([d[0],-a-.4,d[1]],[f[0],-a-.4,f[1]],.37,.37,6),i)}c(F([0,-a-.44,o*.4],[.23,.26,o*.78]),i),c(F([0,0,.68],[2*r+.42,a*2+.63,1.42]),m.iron);for(let p of[-1,1])for(let d of[-a,a])c(Et([p*r*.86,d,o*.51],[p*(r+6),d+Math.sign(d)*3,0],.09,.09,5),m.gold)}function K_(n){let t=sn("#b69459"),e=sn("#785032"),i=Oe("lit canvas","#ffc963",3,.97),s=(r,o)=>n.add(r,o,"canvas");s(En([[-16,0],[-16,12],[0,23],[16,12],[16,0]],-15,15),t),s(En([[-10,1],[-10,13],[0,19],[10,13],[10,1]],-15.15,-15),i),s(F([0,-15.31,7],[.45,.25,14]),e);for(let r of[-1,1]){let o=[0,23],a=[r*18,11.8];s(Jn(o,a,-16,16,.65,.38),e),s(Jn(o,a,-14,16,.48,.85),m.snow),s(Jn([0,22],[r*14,15.2],-27,-15,.4),t),s(_t([r*13.8,-26.8,7.67],.27,.27,15.4,8),m.iron),s(Et([r*14,-27,15.3],[r*22,-31,.2],.1,.1,5),m.orange);for(let l of[-14,14])s(Et([r*16,l,12],[r*24,l,0],.1,.1,6),m.gold);s(F([r*16.1,2,7],[.18,13,6]),i),s(F([r*16.31,2,7],[.22,.52,6]),e)}}function j_(n,t){let e=sn("#b45126"),i=sn("#dc7736"),s=sn("#ffdb9e"),r=sn("#41202a"),o=new We,a=new We;function l(d,f,h,_,g,x,S){o.add(gt([d,f,h],1,9,[_,g,x]),S,1)}l(0,0,1.58,.81,.82,1.34,e),l(0,-.52,1.65,.59,.42,1.06,s),l(0,-.43,3.04,.79,.8,.76,i),l(0,-1.03,2.86,.47,.49,.33,s),l(0,-1.5,2.97,.19,.16,.13,r);for(let d of[-1,1])l(.56*d,.17,.89,.54,.75,.73,i),l(.61*d,-.45,.24,.31,.83,.21,e),l(.49*d,-.89,1.99,.23,.49,.22,i),l(.63*d,-.87,3.22,.16,.17,.2,r),o.add(Et([.45*d,-.16,3.43],[.64*d,-.02,4.35],.3,.04,7),e,1);let c=[[0,0,.32],[.97,.34,.52],[1.68,1.37,.78],[1.63,2.51,.91],[1.04,3.32,.68],[.35,3.63,.37],[-.27,3.61,.03]];for(let d=1;d<c.length;d++){let[f,h,_]=c[d-1],[g,x,S]=c[d];a.add(Et([0,f,h],[0,g,x],_,S,9),d>4?i:e,1),d<6&&a.add(gt([0,g,x],S,9),d>=4?i:e,1)}let u=o.geometry(),p=a.geometry();return[[-44,-61,0,9,-5],[50,-66,0,9,7],[-71,-46,8.05,0,0]].map(([d,f,h,_,g],x)=>{let S=new ke,A=new Pe(u,t),w=new Pe(p,t);return S.name="Squirrel "+(x+1),S.add(A,w),n.add(S),w.position.set(0,.59,.7),w.scale.set(1.2,1.24,1.1),{group:S,update(M){let y=(M+6.1*x)%(19+x*2),v=de(4,5.55,y),b=de(13,14.55,y),I=_?v-b:0,E=Math.sin(I*3*li)**2,P=de(10,11,y)-de(16,17,y);S.position.set(d+_*I,f+g*I,h+E*1.25),S.rotation.z=(_?Math.atan2(_,-g):1.53)-P*(_?li:.42),A.rotation.x=.07*$e(M*4+x)+E*.65+.26*Math.max(0,$e(M*1.5+x))**6,w.rotation.x=-.18-.14*$e(M*3+x)-E*.52,w.rotation.y=.23*$e(M*2+x)+.12*$e(M*9)*Math.max(0,Hn(M+x))**4}}})}function Q_(n,t){let e=new Map,i=[],s=["#c53424","#399394","#bd7b21","#364d82","#7d3731","#336452","#cc5025","#6a729e","#7c4928"];[[-21,-21],[15,-10],[-8,-7],[21,-29],[-14,-39],[26,-4],[4,-5],[14,-41],[-29,-26]].forEach(([c,u],p)=>{let d=p!==5&&p!==8,f=p%2===0,h=jo(t,{camper:!0,beard:p%3!==1,H:19.1+p%3*.46,coat:s[p],scarf:p%3===0?"#eebe55":"#a3c6c5",hat:s[(p+2)%9],hair:"#442c26",pants:"#36445c",hatKind:p%3===0?"cap":void 0,long:!1,mug:!1}),_;if(f){let A=new We;A.add(_t([0,0,0],1.29,1.42,3.04,12),p%4?m.red:m.cream,1),A.add(_t([0,0,1.54],1.45,1.45,.21,12),m.iron,1),A.add(_t([0,0,1.67],1.24,1.24,.1,12),m.woodd,1),_=new Pe(A.geometry(),t),h.arms[1].elbow.add(_)}let g=Math.atan2(-c,u-Gi);h.group.position.set(c,u,0),h.group.rotation.z=g,n.add(h.group),e.set(h.objId,{react:h.group.userData.react,pos:()=>[h.group.position.x,h.group.position.y,11]});let x;if(d){let A=new We,w=sn(s[(p+3)%9]);A.add(F([0,0,4.35],[8.6,7,.54]),w,1),A.add(F([0,4,8.4],[8.6,.64,8.8],[-.13,0,0]),w,1);for(let M of[-1,1]){for(let y of[-1,1])A.add(Et([M*4,y*3.7,.1],[M*4,-y*3.3,6.6],.23,.23,6),m.stone,1);A.add(Et([M*4,2.7,0],[M*4,4.6,13],.22,.22,6),m.iron,1),A.add(F([M*4,0,6.7],[.95,7.3,.5]),w,1)}x=new Pe(A.geometry(),t),x.position.set(c,u,0),x.rotation.z=g,n.add(x)}let S=p*2.235;i.push({p:h,chair:x,update(A,w){let M=(A+11+p*7)%46,y=!1;if(p===5){let b=de(8,14,M)-de(20,26,M);h.group.position.set(c+6*b+1.6*$e(b*li),u+23*b,0);let I=$e(li*de(8,14,M))-$e(li*de(20,26,M));y=Math.abs(I)>.12,h.group.rotation.z=g+(-3.39-g)*de(7,8.5,M)+3.6*de(19,20.6,M)+(g-.21)*de(25.5,27,M),h.tick(A,w,y,Math.abs(I)*.51)}else h.tick(A,w,!1);if(!d)return;let v=de(.15,.95,$e(A*.45+S));h.pelvis.position.z=-5,h.chest.rotation.x=.09+.17*v+.024*$e(A*1.53+S),h.head.rotation.z+=.22*$e(.37*A+S),h.head.rotation.x+=.12*v,h.legs.forEach(({hip:b,knee:I,ankle:E},P)=>{b.rotation.x=-1.52,I.rotation.x=1.36+.07*$e(S+P),E.rotation.x=-b.rotation.x-I.rotation.x}),h.arms.forEach(({shoulder:b,elbow:I},E)=>{if(E===1&&_){let P=de(.66,.97,$e(A*(.36+p*.018)+S));b.rotation.set(-.57-.54*P,.04,-.35-.32*P),I.rotation.x=-1.12-.63*P,_.quaternion.copy(b.quaternion).multiply(I.quaternion).invert(),_.position.set(-1.22,-.56,.84).applyQuaternion(_.quaternion),_.position.z-=5.1,_.rotateX(.1+.48*P),h.head.rotation.z*=1-P,h.head.rotation.x+=.12*P;return}h.st.wave>0&&E===1||(b.rotation.y=0,b.rotation.x=-.48-.65*v,b.rotation.z=(E===0?1:-1)*.22,I.rotation.x=-1.03+.47*v)})}})});let o=vc(t,!1,0);o.group.name="Camp dog",n.add(o.group);let a=0;e.set(o.objId,{react:()=>{a=.56}});let l=j_(n,t);return{actorMap:e,setPopulation(c){i.forEach(({p:u,chair:p},d)=>{u.group.visible=d<c.campers,p&&(p.visible=u.group.visible)}),o.group.visible=c.campDog>0,l.forEach((u,p)=>u.group.visible=p<c.squirrels)},animate(c,u){for(let h of i)h.p.group.visible&&h.update(c,u);for(let h of l)h.group.visible&&h.update(c);if(!o.group.visible)return;let p=c%34,d=de(9,13,p)-de(24,28,p),f=p>9&&p<13||p>24&&p<28;a=Math.max(0,a-u),o.group.position.set(-25-10*d,-40-3*d,14*(a/.56)*(1-a/.56)),o.group.rotation.z=1.27-3.13*(de(8,9.3,p)-de(13,15,p)),o.tick(c,f,u,.26,!f&&!a)}}}function e0(n){let t=new ke,e=os(22485),i=n.uniforms,s=$_(t,n,e);zr(t,new Pe(Cu(Hr).geometry(),n),320);let r=new We;function o(M,y,v=0){let b=new we().makeRotationZ(v).setPosition(M,y,0);return new kn(r,b,"camp",{},6)}let a=(M,y)=>r.add(M,y,256),l=(M,y,v,b)=>a(Et(M,y,v,v,8),b);function c(M,y,v,b,I=12){let E=i.uNLP.value++;i.uLP.value[E].set(M,y,v,b),i.uLPGrp.value[E]=I}function u(M,y,v){a(_t([M,y,v+1.62],1.04,.93,2.56,10),m.lamp);for(let b of[.3,3])a(_t([M,y,v+b],1.29,1.18,.56,10),m.iron);for(let b of[-1,1])l([M+b,y,v],[M+b,y,v+4],.13,m.iron);l([M-1,y,v+4],[M+1,y,v+4],.12,m.iron),c(M,y,v+2,16)}for(let[M,y,v,b]of[["defender",-77,-8,1.02],["cruiser",79,35,-.79],["raptor",76,-20,-1.08]]){let I=o(y,v,b);Qp(I,M),I.add(Es([0,0,-.088],13,M==="raptor"?32:26,24,.25),sn("#263666"),"shadow");let E=M==="raptor"?33:27;c(y+$e(b)*E,v-Hn(b)*E,9,16)}let p=[];function d(M,y,v,b){let I=r.p.length;b(o(M,y,v));let E=new Wn,P=new V;for(let O=I;O<r.p.length;O+=3)E.expandByPoint(P.fromArray(r.p,O));p.push(E)}d(-59,43,.16,M=>t0(M,!0)),d(-10,43,.035,K_),d(40,61,-.085,M=>t0(M,!1)),c(-56,24,5,21,2),c(38,42,5,28,2),c(-9,18,6,25,3);for(let M of[-1,1])for(let y of[-1,1])l([31+M*10,26+y*3,0],[31+M*10,26-y*3,7.6],.27,m.iron);a(F([31,26,7.75],[25,8,.7]),m.cream),a(F([30,26,8.6],[7,4.6,1.35]),m.green),a(_t([30,26,10.6],1.58,1.73,2.85,13),m.iron),a(_t([30,26,12.15],1.83,.5,.75,12),m.stone);for(let M=0;M<8;M++){let y=M<4?20+M*1.86:27+M*1.85,v=24.4+e()*3,b=M%3===0?4.1:1.75;a(_t([y,v,8+b*.5],.78,.74,b,10),[m.copper,m.red,m.cream,m.stone][M%4]),a(_t([y,v,8+b],.72,.72,.24,10),m.iron)}u(40,26,8.1),u(-27,6,0),u(-35,-29,0),u(29,-35,0),a(F([44,20,2.4],[9,5.7,4.8]),m.red),a(F([44,20,5],[9.4,6,.86]),m.cream);let f=[[-63,16,23],[-29,7,23],[2,8,24],[41,19,24],[61,12,23]];f.forEach(([M,y,v],b)=>{if(l([M,y,0],[M,y,v],.26,m.wood),!b)return;let I=f[b-1];for(let E=1;E<=10;E++){let P=E/10,O=f[b-1],B=[O[0]*(1-P)+M*P,O[1]*(1-P)+y*P,O[2]*(1-P)+v*P-4.1*$e(P*li)];l(I,B,.105,m.iron),l(B,[B[0],B[1],B[2]-.65],.125,m.iron),a(gt([B[0],B[1],B[2]-.95],.51,7,[.9,.9,1.27]),m.festoon),I=B}}),a(Es([0,Gi,0],9,8,24,.34),m.woodd),a(Es([0,Gi,.27],5.9,5.4,24,.45),Oe("coals","#fe4e0a",15,.87));for(let M=0;M<20;M++){let y=M*li/10;a(gt([7*Hn(y),Gi+7*$e(y),.78],1.39+e()*.42,7,[1,1.17,.82]),M%2?m.stone:m.stonel)}for(let M=0;M<9;M++){let y=M*2.4;l([5.9*Hn(y),Gi+5.9*$e(y),1.2],[1.3*Hn(y),Gi+1.3*$e(y),3.7+e()*2],1.14,sn("#291922"))}let h=Oe("coal cracks","#ff5412",15,1.26);for(let M=0;M<64;M++){let y=M*2.4,v=5.5*Math.sqrt(M/64);a(gt([v*Hn(y),Gi+v*$e(y),.75+.39*Hn(M)],.58,6,[1.34,.83,.88]),M%3?h:sn("#321722"))}for(let M=0;M<12;M++){let y=29+M%5*2.35+Math.floor(M/5)*1.12,v=1.32+Math.floor(M/5)*2;l([y,-18,v],[y,-8,v],1.2,m.woodd),l([y,-18.3,v],[y,-18,v],1,m.ochre)}let _=sn("#7288be");for(let[M,y,v,b]of[[20,-55,23,-7],[23,-7,31,20],[-11,-14,-18,8],[-44,11,-22,-9],[31,20,52,-9]]){let I=Math.hypot(v-M,b-y)/3.2;for(let E=0;E<I;E++)a(Es([M+(v-M)*E/I+(E%2?.93:-.93),y+(b-y)*E/I,.01],.69,1.32,8,.055),_)}for(let M=0;M<380;M++){let y=e()*2*li,v=87+e()*87,b=v*Hn(y),I=v*$e(y),E=Hr(b,I);if(I<0&&Math.abs(b)<78)continue;let P=1+e()*5;a(gt([b,I,E-.4],P,7,[1.78,1,.6]),M%6?m.drift:m.stone)}for(let M=0;M<88;M++){let y=(e()<.5?1:-1)*(57+e()*42),v=-48-e()*32,b=Hr(y,v);for(let I=0;I<7;I++){let E=e()*li*2,P=e()*3.3,O=[y+Hn(E),v+$e(E),b],B=[y+Hn(E)*P,v+$e(E)*P,b+e()*4];a(Et(O,B,.23,.04,4),I%2?m.ochre:m.woodd)}}for(let[M,y,v]of[[-56,-64,5.5],[-71,-46,3.8],[60,-74,4.6]]){a(_t([M,y,3],v*1.24,v,8.5,10),m.wood),a(_t([M,y,7.36],v*.95,v*.89,.48,10),m.ochre),a(gt([M-1,y+.6,7.6],v,9,[.84,.93,.14]),m.snow);for(let b=0;b<7;b++){let I=li*b/3.5;a(Et([M+v*1.32*Hn(I),y+v*1.32*$e(I),0],[M+v*.98*Hn(I),y+v*.98*$e(I),6.8],1.3,.46,6),m.woodd)}}u(-55,-65,8.2);for(let M=0;M<18;M++){let y=-86+M*3;a(Es([-12+.1*y+4*$e(y*.11)+(M%2?1:-1),y,.015],.74,1.31,9,.04),_)}zr(t,new Pe(r.geometry(),n),78);let g=Q_(t,n);t.traverse(M=>{M.isMesh&&M.layers.isEnabled(0)&&!M.layers.isEnabled(2)&&M.layers.enable(3)});let x=up(t,n,Gi),S=_c(44e3,new V(-560,-520,-34),new V(1120,1040,354)),A=yc([[0,Gi,9,1.28],[.5,Gi,8,.83],[30,26,12,.19]]),w=Mc(120);for(let M of[S,A,w.points])M.layers.set(1),t.add(M);return{root:t,detail:s,...g,tentBounds:p,snow:S,smoke:A,bursts:w,warmup(){g.animate(0,.04)},update(M,y){g.animate(M,y),x(M),S.material.uniforms.uTime.value=A.material.uniforms.uTime.value=M,w.tick(y)}}}var t2=[[76,6,["C G3 A G2","CE E6","C6 G3 A G2","A E6","G d4 d2","GB B6","C c4 c2","CE G6","F A4 A2","FA c3 B A2","CG G3 A G2","CE E6","F6 A4 A2","F c3 B A2","C G3 A G2","A E6","D d4 d2","G7 f3 d B2","C c6","CE e6","CG c2 G2 E2","G7 G3 F D2","C C6","C -6"]],[104,8,["C G3 F E2 D2","CE C2 D2 E2 C2","D D E F D E3 D","G7 C2 B,2 C4","C G3 F E2 D2","A C2 D2 E2 C2","F6 D E F D E3 D","G7 C2 B,2 C4","G D3 E F2 D2","CE E3 F G2 D2","D E F G2 A B c2","G B2 A2 G4","C G3 F E2 D2","CE C2 D2 E2 C2","F A A A A G3 F","C E2 D2 C4"]],[96,6,["G -4 G,2","C C2 C D C B,","F A,2 A,2 A,2","D D2 D E D C","G B,2 G,2 G,2","E E2 E F E D","A C2 A,2 G, G,","G7 A,2 D2 B,2","C C4 G,2","C C2 C2 C2","G B,4 B,2","A C2 B,2 A,2","G G,4 G,2","CE E2 D2 C2","F G2 G,2 G, G,","G7 A,2 D2 B,2","C C6","C -6"]]],n0={C:[36,48,55,60,64,67,72],C6:[36,48,55,57,64,67,72],CE:[40,48,55,60,64,67,72],CG:[43,48,55,60,64,67,72],G:[43,50,55,59,62,67,71],G7:[43,50,55,59,65,67,74],GB:[35,50,55,59,62,67,71],F:[41,48,53,57,60,65,69],FA:[45,48,53,57,60,65,69],F6:[41,48,53,57,62,65,69],A:[45,52,55,60,64,69,72],D:[38,50,53,57,62,65,69],E:[40,47,55,59,64,67,71]},e2=[3,0,5],Ks=[],n2=[],Qo=.22;function i2(n,t,e,i,s){Ks.push({at:n,voice:t,pitch:e,length:i,level:s})}for(let[n,[t,e,i]]of t2.entries()){let s=e2[n];n2.push(Qo);for(let[r,o]of i.entries()){let a=i.length-1-r,[l,...c]=o.split(" "),u=n0[l].map(M=>M+s),p=n===1&&(r===3||r===7),d=n0.C.map(M=>M+s),f=30/t*(1+.018*Math.sin(r*1.6)+(a<3?.065*(3-a):r%4===3?.035:0)),h=f*e,_=.83+.17*Math.sin(Math.PI*(r%4+.5)/4),g=(n===1?1.26:1)*_*(.78+.23*Math.sin(Math.PI*r/i.length)),x=Qo,S=(M,y,v,b,I)=>i2(x+M*f,y,v,b*f,I*g);if(a>0)if(S(0,"cello",u[0],n===1?3.5:e*.97,.114),n===1){S(4,"cello",p?d[0]:u[1],2.65,.085);for(let M of[2,6]){let y=p&&M===6?d:u;S(M,"viola",y[2],1.22,.056),S(M+.035,"violin",y[3],1.18,.05)}}else S(.04,"viola",u[2],e-.12,.063),S(.12,"violin",u[3],e-.1,.047),r>=4&&S(.17,"viola",u[4],e-.3,.034);(a===0?[1,2,3,4,5,6]:n===0?r%2?[1,3,4,5,4,2]:[1,2,3,4,5,3]:n===1?[1,3,4,2,1,3,5,4]:[1,2,4,3,5,4]).forEach((M,y)=>{let v=y+(y%2?.025:0),b=p&&y>=4?d:u;S(v,"harp",b[M]+(a===0?12:0),2.65,(y===0?.092:.062)*(a===0?1-y*.125:1))});let w=0;for(let M of c){let y=Number(M.at(-1))||1;if(M[0]!=="-"){let v=60+s+[0,2,4,5,7,9,11]["CDEFGAB".indexOf(M[0].toUpperCase())]+(M.includes(",")?-12:M[0]===M[0].toLowerCase()?12:0),b=w===0?1.08:w%2===0?1:.87,I=n===0?r<8?"flute":"solo":n===1?r<8?"celesta":"flute":"solo";S(w,I,v,y*(n===1?.83:.99),.155*b),n===0&&r>=16&&r<20&&S(w+.055,"flute",v+12,y*.91,.039),I!=="celesta"&&(w===0||y>=3||n===2&&r%4===1)&&S(w+.038,"celesta",v+12,1.9,.05*b),I==="celesta"&&S(w+.04,"flute",v,y*.82,.069),y>=4&&a>1&&[6,5,4].forEach((E,P)=>S(w+y-2+P*.6,"bell",u[E]+12,1.6,.027-P*.004))}w+=y}if(w!==e)throw Error("Incorrect bar length: "+o);Qo+=h}Qo+=1.35}Ks.sort((n,t)=>n.at-t.at);var s2={cello:[[1,.65,.49,.28,.21,.17,.12,.08,.04,.055,.02],.15,.42,.26,6],viola:[[1,.47,.36,.25,.13,.095,.074,.05,.024],.22,.47,-.36,8],violin:[[1,.53,.42,.22,.13,.09,.06,.035],.24,.55,.44,9],solo:[[1,.49,.31,.16,.12,.077,.045,.02],.084,.24,-.14,12],flute:[[1,.18,.065,.037,.012],.059,.19,.12,6],harp:[[1,.48,.21,.135,.052,.025,.012],.008,.78,-.42,0],celesta:[[1,.22,.028,.13,.009,.023],.007,1.25,.25,0],bell:[[1,.038,.02,.1],.005,1.7,-.19,0]};function r2(n,t){let e=n.createGain();e.connect(t);let i=n.createConvolver(),s=n.createBuffer(2,Math.floor(n.sampleRate*2.7),n.sampleRate),r=217;for(let l=0;l<2;l++){let c=s.getChannelData(l),u=0;for(let p=Math.floor(n.sampleRate*.026);p<c.length;p++)r=Math.imul(r,1664525)+1013904223>>>0,u=.72*u+.28*(r/2147483648-1),c[p]=u*(1-p/c.length)**3.7}i.buffer=s;let o=n.createGain();o.gain.value=.29,e.connect(i).connect(o).connect(t);let a={};for(let[l,[c,u,p,d,f]]of Object.entries(s2)){let h=n.createStereoPanner();h.pan.value=d,h.connect(e);let _=n.createPeriodicWave(new Float32Array(c.length+1),new Float32Array([0,...c]));a[l]={out:h,wave:_,attack:u,tail:p,vibrato:f}}return function({voice:c,pitch:u,length:p,level:d},f){let{out:h,wave:_,attack:g,tail:x,vibrato:S}=a[c],A=!!S,w=c==="violin"||c==="viola",M=f+Math.min(p*.34,g),y=f+p,v=y+x,b=n.createGain();b.connect(h);let I=d*(w?.65:1);b.gain.setValueAtTime(0,f),b.gain.linearRampToValueAtTime(I,M),A?(b.gain.linearRampToValueAtTime(I*1.09,M+(y-M)*.42),b.gain.linearRampToValueAtTime(I*.69,y)):(b.gain.exponentialRampToValueAtTime(I*.39,M+.115),b.gain.exponentialRampToValueAtTime(I*.13,y)),b.gain.exponentialRampToValueAtTime(1e-5,v);for(let E of w?[-5,5]:[0]){let P=n.createOscillator();if(P.setPeriodicWave(_),P.frequency.value=440*2**((u-69)/12),P.detune.setValueAtTime(E,f),A){let O=4.6+.44*Math.sin(u*.82+f);for(let B=0;B<p+.1;B+=.036)P.detune.linearRampToValueAtTime(E+S*Math.min(1,B*3.5)*Math.sin(B*O*6.283),f+B)}P.connect(b),P.start(f),P.stop(v),P.onended=()=>{P.disconnect(),b.disconnect()}}}}function i0(n=!0){let t,e,i,s=0,r,o=!1,a=!1,l=.32,c;function u(){for(;r+Ks[s].at<t.currentTime+.65;)r+Ks[s].at>=t.currentTime-.05&&c(Ks[s],Math.max(t.currentTime+.008,r+Ks[s].at)),++s===Ks.length&&(s=0,r+=Qo)}function p(){if(!o||a){clearInterval(i),i=null,t&&t.suspend();return}if(!t){t=new AudioContext,e=t.createGain(),e.gain.value=0;let f=t.createDynamicsCompressor();f.threshold.value=-10,f.ratio.value=5,f.knee.value=6,e.connect(f).connect(t.destination),c=r2(t,e),r=t.currentTime}e.gain.setTargetAtTime(l,t.currentTime,.045),t.resume().catch(()=>{}),i||(u(),i=setInterval(u,180))}let d=()=>{o&&!a&&t?.state==="suspended"&&p()};return n&&window.addEventListener("pointerdown",d),n&&window.addEventListener("keydown",d),{set(f,h){o=f,l=Math.min(100,Math.max(0,h))*.01,p()},pause(f){a=f,p()},get state(){return t?.state??"off"}}}var pe=new URLSearchParams(location.search),ti=document.body.hasAttribute("data-wallpaper"),Qs=new gc,Gu=!1,H={scene:["camp","1"].includes(pe.get("scene"))?1:0,campDog:(pe.get("campDog")??pe.get("dogs"))==="0"?0:1,squirrels:Math.min(3,Math.max(0,Math.round(Number(pe.get("squirrels")??3)||0))),campers:Math.min(9,Math.max(0,Math.round(Number(pe.get("campers")??6)||0))),quality:wu(pe.get("quality")??2),adaptive:pe.get("adaptive")==="1",batterySaver:pe.get("batterySaver")!=="0",...Object.fromEntries(Object.keys(Jo).map(n=>[n,Eu(n,pe.get(n))])),events:Math.max(0,Math.min(8,Number(pe.get("events")??2))),px:Math.max(0,Math.min(6,Math.round(Number(pe.get("px")??1)||0))),rotation:0,tilt:0,magnification:100,horizontal:0,vertical:0,snow:+(pe.get("snow")??220),hour:+(pe.get("hour")??22),realTime:pe.get("realtime")==="1",cycle:pe.get("cycle")==="1",aurora:pe.get("aurora")!=="0",auto:pe.get("auto")!=="0",autoSpeed:100,music:pe.get("music")==="1",volume:+(pe.get("volume")??32),sound:pe.get("sound")==="1",wind:+(pe.get("wind")??100),zoom:+(pe.get("zoom")??1),fps:Math.max(15,Math.min(60,Number(pe.get("fps"))||60)),exposure:+(pe.get("exposure")??92),contrast:+(pe.get("contrast")??108),keyLight:+(pe.get("key")??88),ambLight:+(pe.get("amb")??82),shadows:+(pe.get("shadows")??105),winLight:+(pe.get("windows")??100),lampLight:+(pe.get("lamps")??100),poolLight:+(pe.get("pools")??95),glow:+(pe.get("glow")??82),skyLight:+(pe.get("sky")??88),ui:!ti&&pe.get("ui")!=="0",uiOpen:!ti&&pe.get("ui")!=="0"&&pe.get("panel")!=="0",yawU:+(pe.get("yaw")??0),elevU:+(pe.get("elev")??0),panX:+(pe.get("panx")??0),panY:+(pe.get("pany")??0),lastInt:-100},rn={yaw:H.yawU,elev:H.elevU,zoom:H.zoom,panX:H.panX,panY:H.panY,active:!1},tr={village:{label:"Town Vista",yaw:.085,elev:-.07,zoom:.54,panX:26,panY:6},market:{label:"Market & Pond",yaw:.36,elev:-.06,zoom:.385,panX:36,panY:-4},rink:{label:"Pond & Mill",yaw:.41,elev:-.021,zoom:.31,panX:-50,panY:20},alley:{label:"Rathaus & Tree",yaw:-.38,elev:.03,zoom:.42,panX:112,panY:16},gate:{label:"Bridge & Tower",yaw:.16,elev:-.11,zoom:.38,panX:18,panY:-186},church:{label:"Church Terrace",yaw:-.26,elev:-.1,zoom:.46,panX:64,panY:127},shops:{label:"Merchant Row",yaw:.1,elev:-.1,zoom:.155,panX:-56,panY:50}};if(!H.scene&&pe.get("view")&&Object.hasOwn(tr,pe.get("view"))){let n=tr[pe.get("view")];H.yawU=n.yaw,H.elevU=n.elev,H.zoom=n.zoom,H.panX=n.panX,H.panY=n.panY}else if(!pe.has("yaw")&&!pe.has("zoom")&&!pe.has("panx")&&!pe.has("pany")&&!pe.has("elev")){let n=H.scene?Tc:tr.village;H.yawU=n.yaw,H.elevU=n.elev,H.zoom=n.zoom,H.panX=n.panX,H.panY=n.panY}var Dn=document.getElementById("c"),Xe=new sc({canvas:Dn,antialias:!1,powerPreference:"high-performance"});Xe.setPixelRatio(1);Xe.outputColorSpace=Fs;Xe.autoClear=!1;var xi=new wr,o2=vu(),An=Wp(o2),Vr=[];function c0(n){let t=An.uniforms;if(!Vr[n]){t.uNLP.value=0,t.uLP.value=Array.from({length:64},()=>new tn),t.uLPGrp.value=new Float32Array(64),t.uPondC.value=new Bt;let i=n?e0(An):jp(An);Vr[n]={model:i,lights:t.uLP.value,groups:t.uLPGrp.value,count:t.uNLP.value,grid:Up(t),pond:t.uPondC.value,ready:!1},t.uRamps.value.dispose(),t.uRamps.value=vu()}let e=Vr[n];return t.uCamp.value=n,t.uNLP.value=e.count,t.uLP.value=e.lights,t.uLPGrp.value=e.groups,t.uGrid.value=e.grid,t.uPondC.value=e.pond,e.model}var Ge=c0(H.scene);function Dc(n){let t=Number(n)===1?1:0;if(t===H.scene)return;xi.remove(Ge.root),H.scene=t,Ge=c0(t),Ge.setPopulation(H),xi.add(Ge.root),Vr[t].ready||(Ge.warmup(Ri,13.5),Vr[t].ready=!0);let e=t?Tc:tr.village;if(Object.assign(H,{yawU:e.yaw,elevU:e.elev,zoom:e.zoom,panX:e.panX,panY:e.panY}),rn.active=!1,gi=Uu=0,Uc=-999,d0(),Qs.restart(),!ti){g0(),hi();let i=new URL(location.href);i.searchParams.set("scene",t?"camp":"village");for(let s of["view","yaw","zoom","panx","pany","elev"])i.searchParams.delete(s);history.replaceState(null,"",i)}}var Rs=H.quality,Sn=xc[Rs];navigator.getBattery&&navigator.getBattery().then(n=>{let t=()=>{Gu=!n.charging,Qs.reset()};n.addEventListener("chargingchange",t),t()}).catch(()=>{});Ge.setPopulation(H);function h0(n,t){H[n]=Eu(n,t),Ge.setPopulation(H),!ti&&(document.getElementById("u_"+n).value=H[n],document.getElementById("v_"+n).textContent=H[n])}xi.add(Ge.root);var Du=Xp(),ta=qp(),s0=Sn.shadow,Fc=new gn(s0,s0,{minFilter:en,magFilter:en,depthBuffer:!0,type:In}),Oc=Fc.clone();Oc.setSize(Math.min(1024,Sn.shadow),Math.min(1024,Sn.shadow));An.uniforms.uMovingShadow.value=Oc.texture;An.uniforms.uTaps.value=Sn.taps;var Ci=new Cr(-410,410,410,-410,40,1280);Ci.up.set(0,0,1);var Ac=new V(-10,10,14);function u0(){let n=An.uniforms.uL1.value;Ci.position.set(Ac.x+n.x*620,Ac.y+n.y*620,Ac.z+n.z*620),Ci.lookAt(Ac),Ci.updateMatrixWorld(!0),Ci.updateProjectionMatrix(),An.uniforms.uShadowVP.value.multiplyMatrices(Ci.projectionMatrix,Ci.matrixWorldInverse),An.uniforms.uShadowTex.value=Fc.texture}u0();var ln=new Un(40,16/9,10,5400);ln.up.set(0,0,1);ln.layers.enable(1);var mi=2,Qn=2,js,ia,sa=new gn(1,1,{type:Bn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ei}),r0=new nn({uniforms:{source:{value:null}},vertexShader:bc,depthTest:!1,depthWrite:!1,fragmentShader:`
    uniform sampler2D source;
    void main(){
      ivec2 origin=2*ivec2(gl_FragCoord.xy);
      vec3 sum=vec3(0.);
      for(int y=0;y<2;y++) for(int x=0;x<2;x++){
        ivec2 p=min(origin+ivec2(x,y),textureSize(source,0)-1);
        vec3 c=texelFetch(source,p,0).rgb;
        sum+=c*smoothstep(.72,1.18,c.r)*smoothstep(.0,.32,c.r-c.b);
      }
      gl_FragColor=vec4(sum*.25,1.);
    }`}),Nu=new gn(1,1,{depthBuffer:!1,type:Bn}),Nn=new nn({uniforms:{uBlur:{value:Sn.blur},tC:{value:null},tLights:{value:sa.texture},tI:{value:null},res:{value:new Bt},uTime:{value:0},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uHoverObj:{value:0},uGlow:{value:1},uPan:{value:0},uHor:{value:.56},uForest:{value:0},uAurora:{value:1},uEvents:{value:1},uOutline:{value:.55},uExposure:{value:.92},uContrast:{value:1.08},uSkyGain:{value:.88}},vertexShader:bc,fragmentShader:Zp,depthTest:!1,depthWrite:!1}),a2=new nn({uniforms:{res:Nn.uniforms.res,uBlur:Nn.uniforms.uBlur,tLights:{value:sa.texture}},depthTest:!1,depthWrite:!1,vertexShader:bc,fragmentShader:`
    uniform sampler2D tLights;
    uniform vec2 res;
    uniform int uBlur;
    varying vec2 vUv;
    ${Au}
    void main(){gl_FragColor=vec4(halo(vUv,1./res),1.);}
  `}),na=new Pe(new wi(2,2),Nn);na.frustumCulled=!1;var Pc=new wr;Pc.add(na);var Pu=new Vs;function Bc(){let n=window.innerHeight,t=window.innerWidth,e=window.devicePixelRatio||1,i=Math.round(t*e),s=Math.round(n*e),r=Math.max(1,Math.floor(Math.min(i/960,s/540))),o=H.px||(Rs===0&&s>=720?Math.max(r,Math.ceil(s/480)):r),a=o>1;mi=Math.max(16,Math.ceil(i/o)),Qn=Math.max(16,Math.ceil(s/o)),Dn.classList.toggle("pixelated",a),Xe.setSize(mi,Qn,!1),Dn.style.width=mi*o/e+"px",Dn.style.height=Qn*o/e+"px",sa.setSize(Math.ceil(mi/2),Math.ceil(Qn/2));let l=Rs===2?2:4;if(Nu.setSize(Math.ceil(mi/l),Math.ceil(Qn/l)),js?.width===mi&&js.height===Qn)return;js?.dispose(),ia?.dispose();let c=a?en:mn;js=new gn(mi,Qn,{minFilter:c,magFilter:c,depthBuffer:!0,type:Bn}),ia=ti?null:new gn(mi,Qn,{minFilter:en,magFilter:en,depthBuffer:!0,type:In}),Nn.uniforms.res.value.set(mi,Qn),Nn.uniforms.uOutline.value=0,d0()}function d0(){let n=Math.max(.85,Qn/480);for(let t of[Ge.snow,Ge.smoke,Ge.bursts.points])t.material.uniforms.uSz&&(t.material.uniforms.uSz.value=n)}window.addEventListener("resize",Bc);Bc();var Iu=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];function l2(n){let t=Math.min(1,Math.max(0,de(5.8,8.2,n)-de(16.6,19.2,n))),e=Math.max(0,1-Math.abs(n-18)/1.55),i=Math.max(0,1-Math.abs(n-6.7)/1.35);return{day:t,dusk:Math.min(1,e),dawn:Math.min(1,i)}}function f0(n){let t=(Math.floor(n)%24+24)%24,e=Math.floor((n-Math.floor(n))*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var oa=i0(!ti);oa.pause(document.hidden);oa.set(H.music,H.volume);function Ic(n,t){H[n]=n==="volume"?Number(t):!!t,ti||(document.getElementById("u_music").checked=H.music,document.getElementById("u_volume").value=H.volume,document.getElementById("v_volume").textContent=H.volume+"%"),oa.set(H.music,H.volume)}var Lc=null,Vu=()=>{if(!Lc&&H.sound)try{Lc=new(window.AudioContext||window.webkitAudioContext)}catch{}return Lc};function pi(n,t=1,e="sine",i=.12,s=0,r=0){let o=Vu();if(!o||!H.sound)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime+s;a.type=e,a.frequency.setValueAtTime(n,c),r&&a.frequency.exponentialRampToValueAtTime(n*r,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+t),a.connect(l).connect(o.destination),a.start(c),a.stop(c+t+.05)}var Ai={bell(){[[196,1],[196*2.4,.55],[196*3.1,.32],[196*4.3,.18],[98,.62]].forEach(([n,t])=>pi(n,3.6,"sine",.14*t))},chime(){[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((n,t)=>pi(n,1,"triangle",.085,t*.075))},boing(){pi(210,.36,"sine",.16,0,3.1),pi(420,.25,"triangle",.08,.06,1.6)},bark(){pi(430,.09,"square",.06,0,.54),pi(390,.11,"square",.06,.13,.48)},hello(){pi(660,.12,"triangle",.09),pi(880,.18,"triangle",.09,.1)},skate(){[1046.5,1318.5,1567.98].forEach((n,t)=>pi(n,.45,"sine",.07,t*.06))},click(){pi(920,.05,"triangle",.06)},ding(){pi(1568,.72,"sine",.09),pi(2093,.52,"sine",.055,.04)},wind(){let n=Vu();if(!n||!H.sound)return;let t=Math.floor(n.sampleRate*1.7),e=n.createBuffer(1,t,n.sampleRate),i=e.getChannelData(0);for(let a=0;a<t;a++)i[a]=(Math.random()*2-1)*Math.sin(a/t*Math.PI);let s=n.createBufferSource();s.buffer=e;let r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=480;let o=n.createGain();o.gain.value=.15,s.connect(r).connect(o).connect(n.destination),s.start()}},un={x:0,y:0,down:!1,moved:0,inside:!1,dirty:!1},gi=0,Uu=0,o0=0,Rc=new Uint8Array(4),Wu=new Set(["church","snowman","tree","house","stall","person","skater","dog","cat","lamp","gifts","pine","bench","barrel","festoon","pond"]);function p0(){let n=Xe.getRenderTarget();ln.layers.set(0),xi.overrideMaterial=Du,Xe.setRenderTarget(ia),Xe.setClearColor(0,1),Xe.clear(),Xe.render(xi,ln),xi.overrideMaterial=null,ln.layers.enable(1),Xe.setRenderTarget(n)}function m0(n,t){gi||p0();let e=Math.floor(n/Dn.getBoundingClientRect().width*mi),i=Qn-1-Math.floor(t/Dn.getBoundingClientRect().height*Qn);if(e<0||i<0||e>=mi||i>=Qn)return 0;Xe.readRenderTargetPixels(ia,e,i,1,1,Rc);let s=Rc[0]*65536+Rc[1]*256+Rc[2];return op(s)}var Je={off:new Set,party:0,stallFlash:0,bell:0,lampOff:!1,gust:0},Wi=document.getElementById("hint"),c2=Wi.textContent;function g0(){Wi.textContent=H.scene?"Drag to orbit \xB7 Scroll to zoom \xB7 Click a camper to say hello":c2}g0();var Fu=0;function ci(n,t=2600){Wi.textContent=n,Wi.classList.add("active"),Fu=performance.now()+t,clearTimeout(ci.t),ci.t=setTimeout(()=>{Wi.classList.remove("active")},t)}function h2(n){if(!n||!Wu.has(n.kind))return null;let t=n.kind;return t==="church"?"St. Nicholas Church \xB7 Click to ring bell":t==="snowman"?"Festive Snowman \xB7 Click to hop":t==="tree"||t==="gifts"?"Grand Christmas Tree \xB7 Click for holiday sparkle":t==="house"?`${n.label||"Village House"} \xB7 Click to toggle lights`:t==="stall"?`${n.label||"Market Stall"} \xB7 Click to visit`:t==="lamp"||t==="festoon"?`${n.label||"Lanterns"} \xB7 Click to toggle glow`:t==="skater"?"Ice Skater \xB7 Click for a spin":t==="person"?(H.scene?"Camper":"Villager")+" \xB7 Click to say hello":t==="cat"||t==="dog"?n.label+" \xB7 Click to play":`${n.label||"Winter Village"} \xB7 Click to stir the snow`}function u2(n,t){if(!n){Je.gust=3.5,Ai.wind(),ci("A crisp winter gust sweeps across the snow\u2026");return}let e=n.kind,i=n.pos;if(e==="church")Je.bell=3.8,Ai.bell(),Ge.bursts.spawn(...Ge.landmarks.church,32),ci("The church bell rings out across the valley.");else if(e==="snowman")Ge.reactions.snowHop=1.1,Ai.boing(),Ge.bursts.spawn(...Ge.landmarks.snowman,24,[[.85,.95,1],[1,.92,.55]]),ci("Boing! The snowman hops with joy.");else if(e==="tree"||e==="gifts")Je.party=5.5,Ai.chime(),Ge.bursts.spawn(...Ge.landmarks.tree,44,[[1,.88,.32],[1,.45,.35],[.62,.88,1]]),ci("The Christmas tree shimmers in festive magic!");else if(e==="house"){let s=n.gi;Je.off.has(s)?Je.off.delete(s):Je.off.add(s),Ai.click(),ci(`${n.label||"House"}: ${Je.off.has(s)?"lights dimmed.":"warm lights glowing."}`)}else if(e==="stall")Je.stallFlash=1.8,Ai.ding(),i&&Ge.bursts.spawn(i[0],i[1],i[2]+8,22),ci(n.msg||"Fresh gingerbread & hot spiced cocoa!");else if(e==="lamp"||e==="festoon")Je.lampOff=!Je.lampOff,Ai.click(),ci(Je.lampOff?"Village lanterns dimmed.":"Village lanterns illuminated.");else if(e==="person"||e==="skater"){let s=Ge.actorMap.get(t);s&&(s.react(),Ge.bursts.spawn(...s.pos(),18,[[1,.92,.52],[.85,.96,1]])),e==="skater"?(Ai.skate(),ci("A graceful spin on the ice!")):(Ai.hello(),ci("Merry Christmas!"))}else e==="dog"||e==="cat"?(Ge.actorMap.get(t)?.react(),e==="dog"&&Ai.bark(),ci(e==="dog"?"Woof!":"A playful pounce!")):(Je.gust=3.5,Ai.wind(),ci("A flurry of snowflakes dances in the breeze\u2026"))}ti||(Dn.addEventListener("pointerdown",n=>{un.down=!0,un.moved=0,un.x=n.clientX,un.y=n.clientY,rn.active=!1,Dn.style.cursor="grabbing",Dn.setPointerCapture(n.pointerId),Vu(),Lc?.resume?.()}),Dn.addEventListener("pointermove",n=>{if(un.down){let t=n.clientX-un.x,e=n.clientY-un.y;un.moved+=Math.abs(t)+Math.abs(e),H.yawU-=t*.0045,H.elevU=Math.min(30*zn,Math.max(-7*zn,H.elevU+e*.0035)),H.lastInt=performance.now()/1e3}un.x=n.clientX,un.y=n.clientY,un.inside=!0,un.dirty=!0}),Dn.addEventListener("pointerup",n=>{if(un.down=!1,Dn.style.cursor=gi?"pointer":"grab",un.moved<5){let t=m0(n.clientX,n.clientY),e=lc.get(t);u2(e&&Wu.has(e.kind)?e:null,t)}}),Dn.addEventListener("pointerleave",()=>{un.inside=!1,un.dirty=!1,gi=0}),Dn.addEventListener("wheel",n=>{n.preventDefault(),rn.active=!1,H.zoom=Math.min(2.1,Math.max(.14,H.zoom*Math.exp(n.deltaY*.0011))),H.lastInt=performance.now()/1e3},{passive:!1}),Dn.addEventListener("dblclick",x0));var ra=[["rotation","Rotation",-180,180,"\xB0",0],["tilt","Tilt",-10,30,"\xB0",0],["magnification","Zoom",50,250,"%",100],["horizontal","Pan across",-140,140,"",0],["vertical","Pan along",-140,140,"",0]];function x0(){for(let[n,,,,,t]of ra)H[n]=t;H.autoSpeed=100,document.getElementById("u_speed").value=100,document.getElementById("v_speed").textContent="100%",kc("village")}function Ou(n){let t=H.px;H.px=Math.min(6,Math.max(0,Math.round(Number(n)||0))),ti||(document.getElementById("u_px").value=H.px,document.getElementById("v_px").textContent=H.px?H.px+"\xD7":"Auto"),t!==H.px&&Bc()}function kc(n){let t=H.scene?Tc:tr[n];t&&(rn.yaw=t.yaw,rn.elev=t.elev,rn.zoom=t.zoom,rn.panX=t.panX,rn.panY=t.panY,rn.active=!0,H.lastInt=performance.now()/1e3,hi())}var Nc=document.getElementById("hud-wrap"),Bu=document.getElementById("ui"),v0=document.getElementById("ui-toggle"),a0=document.getElementById("ui-clock");function Wr(n){H.uiOpen=n,v0.setAttribute("aria-expanded",String(n)),Bu.classList.toggle("collapsed",!n)}var d2={exposure:92,contrast:108,keyLight:88,ambLight:82,shadows:105,winLight:100,lampLight:100,poolLight:95,glow:82,skyLight:88},Lu=[["exposure","Exposure",30,180,2],["contrast","Contrast",50,160,2],["keyLight","Sun / Moon",0,200,5],["ambLight","Ambient Fill",0,200,5],["shadows","Shadow Depth",0,150,5],["winLight","Windows / tents",0,200,5],["lampLight","Lamps & bulbs",0,200,5],["poolLight","Light Spill",0,200,5],["glow","Bloom Halo",0,200,5],["skyLight","Sky & Haze",20,200,5]];function f2(){Bu.innerHTML=`
    <div class="switcher" role="group" aria-label="Settings level">
      <button class="chip" id="basicTab" aria-controls="basic" aria-pressed="true">Basic</button>
      <button class="chip" id="advancedTab" aria-controls="advanced" aria-pressed="false">Advanced</button>
    </div>
    <section id="basic">
    <div class="switcher" role="group" aria-label="Scene">
      <button class="chip" id="villageScene">Village</button>
      <button class="chip" id="campScene">Forest camp</button>
    </div>
    <div class="sec-title">Display</div>
    <label class="row">Quality<span class="slider-wrap"><input id="u_quality" type="range" min="0" max="3" step="1"><span class="val" id="v_quality" style="min-width:55px"></span></span></label>
    <label class="row">Render style<span class="slider-wrap"><input id="u_px" type="range" min="0" max="6" step="1"><span class="val" id="v_px"></span></span></label>

    <div id="effective" aria-live="polite"></div>
    <div class="toggles">
      <label class="tog"><input id="u_auto" type="checkbox"> Slow sway</label>
      <label class="tog"><input id="u_aurora" type="checkbox"> Aurora</label>
    </div>
    <div id="lifeTitle" class="sec-title">Village life</div>
    <label class="row" id="campCount">Campers<span class="slider-wrap"><input id="u_campers" type="range" min="0" max="9"><span class="val" id="v_campers"></span></span></label>
    <label class="row">Camp dog<span class="slider-wrap"><input id="u_campDog" type="range" min="0" max="1"><span class="val" id="v_campDog"></span></span></label>
    <label class="row">Squirrels<span class="slider-wrap"><input id="u_squirrels" type="range" min="0" max="3"><span class="val" id="v_squirrels"></span></span></label>
    ${Object.entries(Jo).map(([t,[,e]])=>`<label class="row"><span>${t[0].toUpperCase()+t.slice(1)}</span><span class="slider-wrap">
      <input id="u_${t}" type="range" min="0" max="${e}" value="${H[t]}">
      <span class="val" id="v_${t}">${H[t]}</span></span></label>`).join("")}

    <div class="row">
      <span>Snow</span>
      <div class="slider-wrap">
        <input id="u_snow" type="range" min="0" max="1100" step="1" value="${H.snow}">
        <span class="val" id="v_snow">${H.snow}%</span>
      </div>
    </div>

    <div class="sec-title">Music</div>
    <div class="row"><label class="tog"><input id="u_music" type="checkbox"> Carols</label>
      <span class="slider-wrap"><input id="u_volume" aria-label="Christmas music volume" type="range" min="0" max="100">
      <span class="val" id="v_volume"></span></span></div>

    </section>
    <section id="advanced" hidden>
    <div class="sec-title">Performance</div>
    <label class="row">Max FPS<span class="slider-wrap"><input id="u_fps" type="range" min="15" max="60" step="5"><span class="val" id="v_fps"></span></span></label>
    <div class="toggles">
      <label class="tog"><input id="u_adaptive" type="checkbox"> Adaptive</label>
      <label class="tog"><input id="u_batterySaver" type="checkbox"> Battery saver</label>
    </div>

    <div class="sec-head"><span class="sec-title">Camera</span><button class="mini-btn" id="resetCam">Reset camera</button></div>
    ${ra.map(([t,e,i,s])=>`<label class="row">${e}<span class="slider-wrap"><input id="u_${t}" type="range" min="${i}" max="${s}" step="1"><span class="val" id="v_${t}"></span></span></label>`).join("")}

    <label class="row">Sway speed<span class="slider-wrap"><input id="u_speed" type="range" min="10" max="300" step="10" value="100"><span class="val" id="v_speed">100%</span></span></label>
    <div class="sec-title">Time of Day</div>
    <div class="chips" id="u_tchips">
      <button class="chip" data-t="22">Night</button>
      <button class="chip" data-t="6.7">Dawn</button>
      <button class="chip" data-t="12">Day</button>
      <button class="chip" data-t="18">Dusk</button>
      <button class="chip" data-t="live">Live</button>
    </div>

    <div class="row">
      <span>Clock</span>
      <div class="slider-wrap">
        <input id="u_hour" type="range" min="0" max="24" step="0.1" value="${H.hour}">
        <span class="val" id="v_hour">${f0(H.hour)}</span>
      </div>
    </div>

    <details><summary>Lighting &amp; tone</summary>
    <div class="sec-head">
      <button class="mini-btn" id="u_lreset" type="button" title="Reset lighting sliders">Reset</button>
    </div>
    ${Lu.map(([t,e,i,s,r])=>`
    <div class="row">
      <span>${e}</span>
      <div class="slider-wrap">
        <input id="u_${t}" type="range" min="${i}" max="${s}" step="${r}" value="${H[t]}">
        <span class="val" id="v_${t}">${H[t]}%</span>
      </div>
    </div>`).join("")}

    </details>

    <div class="sec-title">Atmosphere</div>
    <div class="row">
      <span>Wind</span>
      <div class="slider-wrap">
        <input id="u_wind" type="range" min="0" max="200" step="5" value="${H.wind}">
        <span class="val" id="v_wind">${H.wind}%</span>
      </div>
    </div>


    <div class="row"><label for="u_events">Stars / 4 min</label><div class="slider-wrap">
      <input id="u_events" type="range" min="0" max="8" value="${H.events}">
      <span class="val" id="v_events">${H.events}</span>
    </div></div>

    <div class="toggles">
      <label class="tog"><input id="u_cycle" type="checkbox"> Day/night</label>
      <label class="tog"><input id="u_snd" type="checkbox"> Effects</label>
    </div>
    </section>
    <div class="help">
      Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to reset \xB7 Press <b>H</b> to toggle HUD
    </div>`;let n=t=>document.getElementById(t);n("villageScene").onclick=()=>Dc(0),n("campScene").onclick=()=>Dc(1);for(let t of["campers","campDog","squirrels"])n("u_"+t).oninput=e=>y0(t,e.target.value);Ou(H.px),n("resetCam").onclick=x0;for(let[t]of ra)n("u_"+t).oninput=e=>{H[t]=+e.target.value,hi()};for(let t of["basic","advanced"])n(t+"Tab").onclick=()=>{for(let e of["basic","advanced"])n(e).hidden=e!==t,n(e+"Tab").setAttribute("aria-pressed",String(e===t));Bu.scrollTop=0};n("u_speed").oninput=t=>{H.autoSpeed=+t.target.value,n("v_speed").textContent=H.autoSpeed+"%"},n("u_cycle").checked=H.cycle,n("u_aurora").checked=H.aurora,n("u_auto").checked=H.auto,Ic("music",H.music),n("u_music").onchange=t=>Ic("music",t.target.checked),n("u_volume").oninput=t=>Ic("volume",t.target.value),n("u_snd").checked=H.sound;for(let t of["quality","fps","adaptive","batterySaver"])n("u_"+t).oninput=e=>{_0(t,e.target.type==="checkbox"?e.target.checked:+e.target.value),hi()};n("u_px").oninput=t=>Ou(t.target.value),n("u_events").oninput=t=>{H.events=+t.target.value,n("v_events").textContent=H.events};for(let t of Object.keys(Jo))n("u_"+t).oninput=e=>h0(t,e.target.value);n("u_snow").oninput=t=>{H.snow=+t.target.value,n("v_snow").textContent=H.snow+"%"},n("u_wind").oninput=t=>{H.wind=+t.target.value,n("v_wind").textContent=H.wind+"%"};for(let[t]of Lu)n("u_"+t).oninput=e=>{H[t]=+e.target.value,n("v_"+t).textContent=H[t]+"%"};n("u_lreset").onclick=()=>{Object.assign(H,d2);for(let[t]of Lu)n("u_"+t).value=String(H[t]),n("v_"+t).textContent=H[t]+"%"},n("u_hour").oninput=t=>{H.hour=+t.target.value,H.cycle=!1,H.realTime=!1,hi()},n("u_cycle").onchange=t=>{H.cycle=t.target.checked,H.cycle&&(H.realTime=!1),hi()},n("u_aurora").onchange=t=>{H.aurora=t.target.checked},n("u_auto").onchange=t=>{H.auto=t.target.checked},n("u_snd").onchange=t=>{H.sound=t.target.checked},n("u_tchips").addEventListener("click",t=>{let e=t.target.closest("button[data-t]");if(!e)return;let i=e.dataset.t;i==="live"?(H.realTime=!0,H.cycle=!1):(H.realTime=!1,H.cycle=!1,H.hour=+i),hi()}),v0.addEventListener("click",()=>Wr(!H.uiOpen)),Wr(H.uiOpen),hi()}function _0(n,t){n==="quality"?H.quality=wu(t):n==="fps"?H.fps=Math.min(60,Math.max(15,Number(t)||60)):H[n]=t===!0||t===1||t==="1"||t==="true",Qs.reset()}function y0(n,t){H[n]=Math.min({campers:9,campDog:1,squirrels:3}[n],Math.max(0,Math.round(Number(t)||0))),Ge.setPopulation(H),hi()}function hi(){if(ti)return;let n=r=>document.getElementById(r);n("villageScene").setAttribute("aria-pressed",String(!H.scene)),n("campScene").setAttribute("aria-pressed",String(!!H.scene)),n("lifeTitle").textContent=H.scene?"Camp life":"Village life";for(let r of["people","cats","dogs"])n("u_"+r).closest("label").style.display=H.scene?"none":"flex";for(let r of["campers","campDog","squirrels"]){let o=n("u_"+r);o.closest("label").style.display=H.scene?"flex":"none",o.value=H[r],n("v_"+r).textContent=H[r]}for(let r of["quality","fps"]){let o=document.getElementById("u_"+r);o.value=H[r];let a=r==="quality"?xc[H.quality].name:H.fps;o.setAttribute("aria-valuetext",a),document.getElementById("v_"+r).textContent=a}for(let r of["adaptive","batterySaver"])document.getElementById("u_"+r).checked=H[r];document.getElementById("effective").textContent="Active \xB7 "+Sn.name+" \xB7 up to "+Math.min(H.fps,Sn.fps)+" FPS";for(let[r,,,,o]of ra)document.getElementById("u_"+r).value=H[r],document.getElementById("v_"+r).textContent=H[r]+o;let t=f0(H.hour);a0&&(a0.textContent=t);let e=document.getElementById("v_hour"),i=document.getElementById("u_hour"),s=document.getElementById("u_cycle");e&&(e.textContent=t),i&&document.activeElement!==i&&(i.value=String(H.hour.toFixed(1))),s&&(s.checked=H.cycle),document.querySelectorAll("#u_tchips .chip").forEach(r=>{let o=r.dataset.t,a=o==="live"?H.realTime:!H.realTime&&!H.cycle&&Math.abs(H.hour-+o)<.45;r.classList.toggle("active",a)})}ti||f2();Nc.style.display=H.ui?"flex":"none";H.ui||(Wi.style.display="none");ti||window.addEventListener("keydown",n=>{if(n.repeat||n.altKey||n.ctrlKey||n.metaKey)return;let t=Object.keys(tr)[Number(n.key)-1];t&&kc(t),(n.code==="KeyH"||n.key==="h"||n.key==="H")&&(H.uiOpen?(Wr(!1),Nc.style.display=H.ui?"flex":"none"):(Nc.style.display="flex",Wr(!0)))});window.livelyPropertyListener=function(n,t){H.ui=!1,Wr(!1),Nc.style.display="none",Wi.style.display="none";let e=ra.find(i=>i[0]===n);if(e){H[n]=Math.min(e[3],Math.max(e[2],Number(t))),hi();return}if(n==="windows"||n==="lamps"){H[n==="windows"?"winLight":"lampLight"]=Number(t);return}switch(n){case"scene":Dc(t);break;case"campers":case"campDog":case"squirrels":y0(n,t);break;case"view":Object.hasOwn(tr,t)&&kc(t);break;case"pixelSize":Ou(t);break;case"events":H.events=Number(t);break;case"people":case"cats":case"dogs":h0(n,t);break;case"snow":if(H.snow=Math.min(1100,Math.max(0,+t)),ti)break;document.getElementById("u_snow").value=H.snow,document.getElementById("v_snow").textContent=H.snow+"%";break;case"wind":H.wind=+t;break;case"hour":H.hour=+t;break;case"realTime":H.realTime=!!t;break;case"cycle":H.cycle=!!t;break;case"aurora":H.aurora=!!t;break;case"autoOrbit":H.auto=!!t;break;case"orbitSpeed":H.autoSpeed=+t;break;case"volume":case"music":Ic(n,t);break;case"sound":H.sound=!!t;break;case"quality":case"adaptive":case"batterySaver":case"fps":_0(n,t);break;case"glow":H.glow=+t;break}};var Ri=+(pe.get("t")??0),ku=0,ea=0,zu=performance.now();Ge.warmup(Ri,13.5);Vr[H.scene].ready=!0;var p2=new V(0,0,1),Gr=new V,l0=new V;function m2(n,t){if(rn.active){let p=Math.min(1,t*5.2);H.yawU+=(rn.yaw-H.yawU)*p,H.elevU+=(rn.elev-H.elevU)*p,H.zoom+=(rn.zoom-H.zoom)*p,H.panX+=(rn.panX-H.panX)*p,H.panY+=(rn.panY-H.panY)*p,Math.abs(rn.yaw-H.yawU)<.001&&Math.abs(rn.elev-H.elevU)<.001&&Math.abs(rn.zoom-H.zoom)<.002&&Math.abs(rn.panX-H.panX)<.2&&Math.abs(rn.panY-H.panY)<.2&&(H.yawU=rn.yaw,H.elevU=rn.elev,H.zoom=rn.zoom,H.panX=rn.panX,H.panY=rn.panY,rn.active=!1)}let e=performance.now()/1e3-H.lastInt,i=Math.min(1,Math.max(0,(e-5)/7)),s=H.auto&&H.autoSpeed>0?i:0,r=H.autoSpeed/100,o=H.yawU+H.rotation*zn+s*4.5*zn*Math.sin(n*.08*r),a=ws.clamp((17.5+H.tilt)*zn+H.elevU+s*.8*zn*Math.sin(n*.055*r+1),7*zn,55*zn);Gr.set(-14+H.panX+H.horizontal,10+H.panY+H.vertical,H.scene?23:42+7*Math.min(1,Math.max(0,(H.zoom-.2)/.3)));let l=695*ws.clamp(H.zoom*100/H.magnification,.13,2.1);l0.set(0,-Math.cos(a),Math.sin(a)).applyAxisAngle(p2,o).multiplyScalar(l),ln.position.copy(Gr).add(l0);let c=(H.scene?Hr:jn)(ln.position.x,ln.position.y)+18;ln.position.z<c&&(ln.position.z=c),ln.aspect=mi/Qn,ln.fov=Math.max(40,2*Math.atan(Math.tan(20*zn)*Math.min(1.45,16/9/ln.aspect))/zn),ln.updateProjectionMatrix(),ln.lookAt(Gr),ln.updateMatrixWorld(!0),Ge.snow.material.uniforms.uDrift.value.set(-o*.64-H.panX*.0035,(a-.3)*.95-H.panY*.002,-Math.log(H.zoom)),An.uniforms.uCamPos.value.copy(ln.position),Nn.uniforms.uPan.value=o*460/Math.max(.45,H.zoom);let u=Math.atan2(ln.position.z-Gr.z,Math.hypot(ln.position.x-Gr.x,ln.position.y-Gr.y));Nn.uniforms.uForest.value=H.scene,Nn.uniforms.uHor.value=Math.min(.76,Math.max(.3,.59-(u-17.5*zn)*.92))}var Vi=An.uniforms.uFlick.value;function g2(n,t){if(H.realTime){let S=new Date;H.hour=S.getHours()+S.getMinutes()/60+S.getSeconds()/3600}else H.cycle&&(H.hour=(H.hour+t*.35)%24);let{day:e,dusk:i,dawn:s}=l2(H.hour),r=An.uniforms,o=Nn.uniforms;r.uDay.value=e,r.uDusk.value=Math.max(i,s*.75),r.uDawn.value=s,o.uDay.value=e,o.uDusk.value=i,o.uDawn.value=s,o.uGlow.value=H.glow/100*(1-e*.62),o.uEvents.value=H.events,o.uAurora.value=H.aurora?1:0,o.uExposure.value=H.exposure/100,o.uContrast.value=H.contrast/100;let a=H.skyLight/100;o.uSkyGain.value=a,r.uSkyGain.value=a,r.uShadowStr.value=H.shadows/100,r.uPoolGain.value=H.poolLight/100,r.uWinEmis.value=H.winLight/100,r.uLampEmis.value=H.lampLight/100;let l=-.65+e*.35;r.uL1.value.set(l,-.45,.7+e*.12).normalize();let c=H.ambLight/100,u=H.keyLight/100,p=Iu([.14,.18,.32],[.4,.46,.58],e),d=Iu([.42,.51,.74],[.88,.84,.77],e),f=Iu([.15,.11,.08],[.18,.17,.18],e),h=1-i*.16;r.uAmb.value.set((p[0]*h+s*.06)*c,(p[1]*h+s*.03)*c,(p[2]*h+i*.05)*c),r.uC1.value.set((d[0]+i*.14)*u,(d[1]-i*.03)*u,(d[2]-i*.12)*u),r.uC2.value.set((f[0]+i*.24)*c,(f[1]+i*.1)*c,f[2]*c);for(let S=1;S<16;S++)Vi[S]=1;let _=.94+.06*Math.sin(n*2.1);for(let S=1;S<=5;S++){let A=Je.off.has(S);Vi[S]=A?.16:_*(.96+.06*Math.sin(n*(1.3+S*.37)+S*2.2))*((Math.floor(n*3)*7+S*13)%97===0?.86:1)}Vi[6]=.88+.12*Math.sin(n*3.1),Vi[7]=.88+.12*Math.sin(n*2.6+1)+(Je.stallFlash>0?.32*Math.sin(n*20):0);let g=Je.party>0,x=g?14:2.3;Vi[9]=.76+.24*(.5+.5*Math.sin(n*x)),Vi[10]=.76+.24*(.5+.5*Math.sin(n*x+Math.PI)),Vi[11]=.88+.14*Math.sin(n*(g?13:1.7)),Vi[12]=Je.lampOff?.12:.94+.06*Math.sin(n*3.6),Vi[13]=Je.bell>0?.74+.52*Math.abs(Math.sin(n*9.5)):1,Vi[14]=Je.lampOff?.15:.88+.12*Math.sin(n*2.9+.7),Je.party=Math.max(0,Je.party-t),Je.stallFlash=Math.max(0,Je.stallFlash-t),Je.bell=Math.max(0,Je.bell-t),Je.gust=Math.max(0,Je.gust-t),(ku&15)===0&&(H.cycle||H.realTime)&&hi()}var Uc=-999;function x2(){let n=Math.min(H.fps||60,Xu,Sn.fps);return{active:Rs,name:Sn.name,target:n,battery:Gu,shadow:Sn.shadow}}function v2(n){Rs=n,Sn=xc[n];let t=Sn.shadow,e=Math.min(1024,t);Fc.setSize(t,t),Oc.setSize(e,e),An.uniforms.uTaps.value=Sn.taps,Nn.uniforms.uBlur.value=Sn.blur,Uc=-999,Bc(),hi()}var Xu=60,Cc=!1,Hu;function zc(n=Cc){Cc=n,oa.pause(Cc||document.hidden),cancelAnimationFrame(Hu),zu=performance.now(),ea=0,Qs.restart(),!Cc&&!document.hidden&&(Hu=requestAnimationFrame(M0))}document.addEventListener("visibilitychange",()=>zc());window.wallpaperPropertyListener={applyUserProperties(n){for(let[t,e]of Object.entries(n))window.livelyPropertyListener(t,e.value)},applyGeneralProperties(n){n.fps>0&&(Xu=n.fps)},setPaused:zc};window.livelyWallpaperPlaybackChanged=n=>zc((typeof n=="string"?JSON.parse(n):n).IsPaused);function M0(n){Hu=requestAnimationFrame(M0);let t=Math.min(H.quality,H.batterySaver&&Gu?1:3),e=H.adaptive?Math.min(t,Qs.limit):t;e!==Rs&&(v2(e),ea=0,Qs.restart());let i=Math.max(1,Math.min(H.fps||60,Xu,Sn.fps)),s=1e3/i;if(n+.8<ea)return;ea+=s*Math.max(1,Math.floor((n+.8-ea)/s)+1),H.adaptive&&Qs.sample(n,i,Rs);let r=Math.min(.1,Math.max(.001,(n-zu)/1e3));zu=n,Ri+=r,g2(Ri,r);let o=Je.gust>0?Math.sin(Math.min(1,Je.gust/3.5)*Math.PI):0,a=H.wind/100,l=(.45+.55*a)*(1+o*2.2),c=Ge.snow.material.uniforms,u=(4+o*24+Math.sin(Ri*.14)*2)*a;Ge.smoke.material.uniforms.uWind.value.set(u,1.5*a),c.uWind.value.x+=r*u,c.uWind.value.y+=r*(1.5+o*6)*a,Ge.smoke.material.uniforms.uDay.value=An.uniforms.uDay.value,Ge.snow.geometry.setDrawRange(0,Math.round(Math.max(0,Math.min(1100,H.snow))*39.825)),c.uDay.value=An.uniforms.uDay.value,Ge.update(Ri,r,H.hour,Je.bell),An.uniforms.uTime.value=Ri,An.uniforms.uWindSway.value=l,Du.uniforms.uTime.value=Ri,Du.uniforms.uWindSway.value=l,ta.uniforms.uTime.value=Ri,ta.uniforms.uWindSway.value=l,m2(Ri,r),Ge.detail(ln,Sn);let p=An.uniforms.uL1.value.x,d=Math.abs(p-Uc)>.004;if((d||ku%(Rs>=2?3:2)===0)&&(xi.overrideMaterial=ta,Xe.setClearColor(16777215,1),d&&(Uc=p,u0(),Ci.layers.set(2),ta.uniforms.uWindSway.value=0,Xe.setRenderTarget(Fc),Xe.clear(),Xe.render(xi,Ci),ta.uniforms.uWindSway.value=l),Ci.layers.set(3),Xe.setRenderTarget(Oc),Xe.clear(),Xe.render(xi,Ci)),xi.overrideMaterial=null,ln.layers.enable(0),ln.layers.enable(1),Xe.setRenderTarget(js),Xe.setClearColor(0,0),Xe.clear(!0,!0,!1),Xe.render(xi,ln),gi&&p0(),!ti&&un.inside&&!un.down&&un.dirty&&n-o0>110){un.dirty=!1,o0=n;let f=m0(un.x,un.y),h=lc.get(f);if(gi=f>=16&&h&&Wu.has(h.kind)?f:0,Dn.style.cursor=gi?"pointer":"grab",gi!==Uu)if(Uu=gi,gi&&performance.now()>Fu){let _=h2(h);_&&(Wi.textContent=_,Wi.classList.add("active"))}else!gi&&performance.now()>Fu&&Wi.classList.remove("active")}H.glow>0&&(r0.uniforms.source.value=js.texture,na.material=r0,Xe.setRenderTarget(sa),Xe.render(Pc,Pu),Sn.blur<3&&(na.material=a2,Xe.setRenderTarget(Nu),Xe.render(Pc,Pu)),Nn.uniforms.tLights.value=Sn.blur<3?Nu.texture:sa.texture,na.material=Nn),Nn.uniforms.tC.value=js.texture,Nn.uniforms.tI.value=ia?.texture??null,Nn.uniforms.uTime.value=Ri,Nn.uniforms.uHoverObj.value=gi,Xe.setRenderTarget(null),Xe.setClearColor(0,1),Xe.clear(),Xe.render(Pc,Pu),ku++}zc(!1);window.__app={performanceState:x2,soundtrack:oa,S:H,get world(){return Ge},chooseScene:Dc,scene:xi,cam:ln,renderer:Xe,hs:Je,goView:kc,syncUI:hi,setPanelOpen:Wr};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
