(()=>{var pd=0,ih=1,md=2;var yo=1,gd=2,vr=3,ps=0,Dn=1,bn=2,Us=0,_r=1,sh=2,rh=3,oh=4,xd=5;var Fs=100,vd=101,_d=102,yd=103,Md=104,bd=200,Sd=201,wd=202,Ed=203,ah=204,lh=205,Td=206,Ad=207,Rd=208,Cd=209,Pd=210,Id=211,Ld=212,Dd=213,Nd=214,ba=0,Sa=1,wa=2,or=3,Ea=4,Ta=5,Aa=6,Ra=7,ch=0,Ud=1,Fd=2,Ri=0,hh=1,uh=2,dh=3,fh=4,ph=5,mh=6,gh=7;var xh=300,Os=301,yr=302,sl=303,rl=304,Ca=1e3,Ei=1001,Pa=1002,$e=1003,Od=1004;var Mo=1005;var Mn=1006,ol=1007;var mi=1008;var An=1009,vh=1010,_h=1011,Mr=1012,al=1013,gi=1014,kn=1015,Nn=1016,ll=1017,cl=1018,Bs=1020,yh=35902,Mh=35899,bh=1021,Sh=1022,$n=1023,Xi=1026,$i=1027,hl=1028,ul=1029,ms=1030,dl=1031;var fl=1033,bo=33776,So=33777,wo=33778,Eo=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,_l=37492,yl=37496,Ml=37488,bl=37489,To=37490,Sl=37491,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,kl=36494,zl=36495,Hl=36283,Gl=36284,Ao=36285,Vl=36286;var $r=2300,Ia=2301,ya=2302,qc=2303,Yc=2400,Zc=2401,Jc=2402;var Bd=3200;var wh=0,kd=1,Ki="",Yn="srgb",Rs="srgb-linear",Kr="linear",We="srgb";var Ma=7680;var zd=519,Hd=512,Gd=513,Vd=514,Eh=515,Wd=516,Xd=517,Th=518,Ah=519,qd=35044,Wl=35048;var Rh="300 es",ni=2e3,jr=2001;function r0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function o0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=Qr("canvas");return n.style.display="block",n}var Fu={},ar=null;function Ch(...n){let t="THREE."+n.shift();ar?ar("log",t,...n):console.log(t,...n)}function Zd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=Zd(n);let t="THREE."+n.shift();if(ar)ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=Zd(n);let t="THREE."+n.shift();if(ar)ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xr(...n){let t=n.join(" ");t in Fu||(Fu[t]=!0,ue(...n))}function Jd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $d={[ba]:ba,[wa]:Aa,[Ea]:Ea,[or]:Ta,[Sa]:Sa,[Aa]:wa,[Ra]:Ra,[Ta]:or},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,qr=Math.PI/180,lr=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Ph(n,t){return(n%t+t)%t}function a0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function l0(n,t,e){return n!==t?(e-n)/(t-n):0}function Yr(n,t,e){return(1-e)*n+e*t}function c0(n,t,e,i){return Yr(n,t,1-Math.exp(-e*i))}function h0(n,t=1){return t-Math.abs(Ph(n,t*2)-t)}function u0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function d0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function f0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function p0(n,t){return n+Math.random()*(t-n)}function m0(n){return n*(.5-Math.random())}function g0(n){n!==void 0&&(Ou=n);let t=Ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x0(n){return n*qr}function v0(n){return n*lr}function _0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function y0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ih(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),p=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),u=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*p,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*u,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*u,a*c);break;case"ZYZ":n.set(l*u,l*d,a*h,a*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(n,t){if(t.constructor===Float32Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jd(n,t){if(t.constructor===Float32Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var br={DEG2RAD:qr,RAD2DEG:lr,generateUUID:ks,clamp:Re,euclideanModulo:Ph,mapLinear:a0,inverseLerp:l0,lerp:Yr,damp:c0,pingpong:h0,smoothstep:u0,smootherstep:d0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:x0,radToDeg:v0,isPowerOfTwo:_0,ceilPowerOfTwo:y0,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:M0,normalize:jd,denormalize:Kd},Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var zt=Bh,In=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],d=r[o+1],u=r[o+2],_=r[o+3];if(p!==_||l!==f||c!==d||h!==u){let m=l*f+c*d+h*u+p*_;m<0&&(f=-f,d=-d,u=-u,_=-_,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);x=Math.sin(x*M)/A,a=Math.sin(a*M)/A,l=l*x+f*a,c=c*x+d*a,h=h*x+u*a,p=p*x+_*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+u*a,p=p*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],f=r[o+1],d=r[o+2],u=r[o+3];return t[e]=a*u+h*p+l*d-c*f,t[e+1]=l*u+h*f+c*p-a*d,t[e+2]=c*u+h*d+a*f-l*p,t[e+3]=h*u-a*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),f=l(i/2),d=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*d*u,this._y=c*d*p-f*h*u,this._z=c*h*u+f*d*p,this._w=c*h*p-f*d*u;break;case"YXZ":this._x=f*h*p+c*d*u,this._y=c*d*p-f*h*u,this._z=c*h*u-f*d*p,this._w=c*h*p+f*d*u;break;case"ZXY":this._x=f*h*p-c*d*u,this._y=c*d*p+f*h*u,this._z=c*h*u+f*d*p,this._w=c*h*p-f*d*u;break;case"ZYX":this._x=f*h*p-c*d*u,this._y=c*d*p+f*h*u,this._z=c*h*u-f*d*p,this._w=c*h*p+f*d*u;break;case"YZX":this._x=f*h*p+c*d*u,this._y=c*d*p+f*h*u,this._z=c*h*u-f*d*p,this._w=c*h*p-f*d*u;break;case"XZY":this._x=f*h*p-c*d*u,this._y=c*d*p-f*h*u,this._z=c*h*u+f*d*p,this._w=c*h*p+f*d*u;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=i+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>p){let d=2*Math.sqrt(1+i-a-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>p){let d=2*Math.sqrt(1+a-i-p);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var V=kh,wc=new V,Bu=new In,zh=class zh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],d=i[5],u=i[8],_=s[0],m=s[3],x=s[6],M=s[1],A=s[4],S=s[7],T=s[2],y=s[5],v=s[8];return r[0]=o*_+a*M+l*T,r[3]=o*m+a*A+l*y,r[6]=o*x+a*S+l*v,r[1]=c*_+h*M+p*T,r[4]=c*m+h*A+p*y,r[7]=c*x+h*S+p*v,r[2]=f*_+d*M+u*T,r[5]=f*m+d*A+u*y,r[8]=f*x+d*S+u*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,d=c*r-o*l,u=e*p+i*f+s*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=p*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var Me=zh,Ec=new Me,ku=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}var Le=b0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xs,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=Qr("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S0=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Tc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?La.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var w0=0,Ac=new V,Bn=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=Mn,o=mi,a=$n,l=An,c=n.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ks(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ca:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ca:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=xh;Bn.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],d=l[5],u=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-_)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+_)<.1&&Math.abs(u+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(d+1)/2,T=(x+1)/2,y=(h+f)/4,v=(p+_)/4,b=(u+m)/4;return A>S&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=v/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-u)*(m-u)+(p-_)*(p-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-u)/M,this.y=(p-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Qe=Hh,Da=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Da{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},to=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var il=class il{constructor(t,e,i,s,r,o,a,l,c,h,p,f,d,u,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,f,d,u,_,m)}set(t,e,i,s,r,o,a,l,c,h,p,f,d,u,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=p,x[14]=f,x[3]=d,x[7]=u,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*p,u=a*h,_=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+u*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=u+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*p,u=c*h,_=c*p;e[0]=f+_*a,e[4]=u*a-d,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-u,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*p,u=c*h,_=c*p;e[0]=f-_*a,e[4]=-o*p,e[8]=u+d*a,e[1]=d+u*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*p,u=a*h,_=a*p;e[0]=l*h,e[4]=u*c-d,e[8]=f*c+_,e[1]=l*p,e[5]=_*c+f,e[9]=d*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,u=a*l,_=a*c;e[0]=l*h,e[4]=_-f*p,e[8]=u*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*p+u,e[10]=f-_*p}else if(t.order==="XZY"){let f=o*l,d=o*c,u=a*l,_=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+_,e[5]=o*h,e[9]=d*p-u,e[2]=u*p-d,e[6]=a*h,e[10]=_*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,T0)}lookAt(t,e,i){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),is.crossVectors(i,Xn),is.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),is.crossVectors(i,Xn)),is.normalize(),Jo.crossVectors(Xn,is),s[0]=is.x,s[4]=Jo.x,s[8]=Xn.x,s[1]=is.y,s[5]=Jo.y,s[9]=Xn.y,s[2]=is.z,s[6]=Jo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],d=i[13],u=i[2],_=i[6],m=i[10],x=i[14],M=i[3],A=i[7],S=i[11],T=i[15],y=s[0],v=s[4],b=s[8],D=s[12],C=s[1],L=s[5],k=s[9],z=s[13],I=s[2],q=s[6],W=s[10],H=s[14],ot=s[3],j=s[7],it=s[11],lt=s[15];return r[0]=o*y+a*C+l*I+c*ot,r[4]=o*v+a*L+l*q+c*j,r[8]=o*b+a*k+l*W+c*it,r[12]=o*D+a*z+l*H+c*lt,r[1]=h*y+p*C+f*I+d*ot,r[5]=h*v+p*L+f*q+d*j,r[9]=h*b+p*k+f*W+d*it,r[13]=h*D+p*z+f*H+d*lt,r[2]=u*y+_*C+m*I+x*ot,r[6]=u*v+_*L+m*q+x*j,r[10]=u*b+_*k+m*W+x*it,r[14]=u*D+_*z+m*H+x*lt,r[3]=M*y+A*C+S*I+T*ot,r[7]=M*v+A*L+S*q+T*j,r[11]=M*b+A*k+S*W+T*it,r[15]=M*D+A*z+S*H+T*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],d=t[14],u=t[3],_=t[7],m=t[11],x=t[15],M=l*d-c*f,A=a*d-c*p,S=a*f-l*p,T=o*d-c*h,y=o*f-l*h,v=o*p-a*h;return e*(_*M-m*A+x*S)-i*(u*M-m*T+x*y)+s*(u*A-_*T+x*v)-r*(u*S-_*y+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],d=t[11],u=t[12],_=t[13],m=t[14],x=t[15],M=e*a-i*o,A=e*l-s*o,S=e*c-r*o,T=i*l-s*a,y=i*c-r*a,v=s*c-r*l,b=h*_-p*u,D=h*m-f*u,C=h*x-d*u,L=p*m-f*_,k=p*x-d*_,z=f*x-d*m,I=M*z-A*k+S*L+T*C-y*D+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return t[0]=(a*z-l*k+c*L)*q,t[1]=(s*k-i*z-r*L)*q,t[2]=(_*v-m*y+x*T)*q,t[3]=(f*y-p*v-d*T)*q,t[4]=(l*C-o*z-c*D)*q,t[5]=(e*z-s*C+r*D)*q,t[6]=(m*S-u*v-x*A)*q,t[7]=(h*v-f*S+d*A)*q,t[8]=(o*k-a*C+c*b)*q,t[9]=(i*C-e*k-r*b)*q,t[10]=(u*y-_*S+x*M)*q,t[11]=(p*S-h*y-d*M)*q,t[12]=(a*D-o*L-l*b)*q,t[13]=(e*L-i*D+s*b)*q,t[14]=(_*A-u*T-m*M)*q,t[15]=(h*T-p*A+f*M)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,d=r*h,u=r*p,_=o*h,m=o*p,x=a*p,M=l*c,A=l*h,S=l*p,T=i.x,y=i.y,v=i.z;return s[0]=(1-(_+x))*T,s[1]=(d+S)*T,s[2]=(u-A)*T,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(f+x))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(u+A)*v,s[9]=(m-M)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),a=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,p=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=p,ui.elements[9]*=p,ui.elements[10]*=p,e.setFromRotationMatrix(ui),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),u,_;if(l)u=r/(o-r),_=o*r/(o-r);else if(a===ni)u=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===jr)u=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ni,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),u,_;if(l)u=1/(o-r),_=o/(o-r);else if(a===ni)u=-2/(o-r),_=-(o+r)/(o-r);else if(a===jr)u=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};il.prototype.isMatrix4=!0;var we=il,qs=new V,ui=new we,E0=new V(0,0,0),T0=new V(1,1,1),is=new V,Jo=new V,Xn=new V,Hu=new we,Gu=new In,Ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,Vu=new V,Ys=new In,ki=new we,$o=new V,Br=new V,R0=new V,C0=new In,Wu=new V(1,0,0),Xu=new V(0,1,0),qu=new V(0,0,1),Yu={type:"added"},P0={type:"removed"},Zs={type:"childadded",child:null},Rc={type:"childremoved",child:null},Ln=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Ai,i=new In,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Me}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$o.copy(t):$o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Br,$o,this.up):ki.lookAt($o,Br,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(ki),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P0),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),d=o(t.animations),u=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),u.length>0&&(i.nodes=u)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new V(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,u=.005;c.inputState.pinching&&f>d+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Cc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=Ph(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let i=Qd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Le.workingToColorSpace(En.copy(this),t),Math.round(Re(En.r*255,0,255))*65536+Math.round(Re(En.g*255,0,255))*256+Math.round(Re(En.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Yn){Le.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(Ko);let i=Yr(ss.h,Ko.h,e),s=Yr(ss.s,Ko.s,e),r=Yr(ss.l,Ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ue;Ue.NAMES=Qd;var ur=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new V,zi=new V,Pc=new V,Hi=new V,Js=new V,$s=new V,Zu=new V,Ic=new V,Lc=new V,Dc=new V,Nc=new Qe,Uc=new Qe,Fc=new Qe,ls=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),zi.subVectors(i,e),Pc.subVectors(t,e);let o=di.dot(di),a=di.dot(zi),l=di.dot(Pc),c=zi.dot(zi),h=zi.dot(Pc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-a*h)*f,u=(o*h-a*l)*f;return r.set(1-d-u,u,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,i),$s.subVectors(r,i),Ic.subVectors(t,i);let l=Js.dot(Ic),c=$s.dot(Ic);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,s);let h=Js.dot(Lc),p=$s.dot(Lc);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Js,o);Dc.subVectors(t,r);let d=Js.dot(Dc),u=$s.dot(Dc);if(u>=0&&d<=u)return e.copy(r);let _=d*c-l*u;if(_<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector($s,a);let m=h*u-d*p;if(m<=0&&p-h>=0&&d-u>=0)return Zu.subVectors(r,s),a=(p-h)/(p-h+(d-u)),e.copy(s).addScaledVector(Zu,a);let x=1/(m+_+f);return o=_*x,a=f*x,e.copy(i).addScaledVector(Js,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),Qo.subVectors(this.max,kr),Ks.subVectors(t.a,kr),js.subVectors(t.b,kr),Qs.subVectors(t.c,kr),rs.subVectors(js,Ks),os.subVectors(Qs,js),Ss.subVectors(Ks,Qs);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ss.z,Ss.y,rs.z,0,-rs.x,os.z,0,-os.x,Ss.z,0,-Ss.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ss.y,Ss.x,0];return!Oc(e,Ks,js,Qs,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Oc(e,Ks,js,Qs,Qo))?!1:(ta.crossVectors(rs,os),e=[ta.x,ta.y,ta.z],Oc(e,Ks,js,Qs,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new V,new V,new V,new V,new V,new V,new V,new V],fi=new V,jo=new ii,Ks=new V,js=new V,Qs=new V,rs=new V,os=new V,Ss=new V,kr=new V,Qo=new V,ta=new V,ws=new V;function Oc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ws.fromArray(n,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new V,ea=new zt,L0=0,an=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jd(t,this.array)}};var no=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var io=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xe=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},D0=new ii,zr=new V,Bc=new V,Tn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):D0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Bc)),this.expandByPoint(zr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N0=0,ei=new we,kc=new Ln,tr=new V,qn=new ii,Hr=new ii,vn=new V,tn=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r0(t)?io:no)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(qn.min,Hr.min),qn.expandByPoint(vn),vn.addVectors(qn.max,Hr.max),qn.expandByPoint(vn)):(qn.expandByPoint(Hr.min),qn.expandByPoint(Hr.max))}qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),vn.add(tr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new V,l[D]=new V;let h=new V,p=new V,f=new V,d=new zt,u=new zt,_=new zt,m=new V,x=new V;function M(D,C,L){c[D]=c[C]=c[L]=1,h.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,D),u.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),p.sub(h),f.sub(h),u.sub(d),_.sub(d);let k=1/(u.x*_.y-_.x*u.y);isFinite(k)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(k),x.copy(f).multiplyScalar(u.x).addScaledVector(p,-_.x).multiplyScalar(k),a[D].add(m),a[C].add(m),a[L].add(m),l[D].add(x),l[C].add(x),l[L].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,C=A.length;D<C;++D){let L=A[D],k=L.start,z=L.count;for(let I=k,q=k+z;I<q;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new V,T=new V,y=new V,v=new V;function b(D){y.fromBufferAttribute(s,D),v.copy(y);let C=a[D];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),T.crossVectors(v,C);let k=T.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,k)}for(let D=0,C=i.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,p=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){let u=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,u),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),d=0,u=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)f[u++]=c[d++]}return new an(f,h,p)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zc=new V,U0=new V,F0=new Me,pi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zc.subVectors(i,e).cross(U0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||F0.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},O0=0,cs=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=_r,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new V,Hc=new V,na=new V,ia=new V,so=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hc.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),h=Math.abs(1-o*o),p,f,d,u;if(h>0)if(p=o*l-a,f=o*a-l,u=r*h,p>=0)if(f>=-u)if(f<=u){let _=1/h;p*=_,f*=_,d=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f<=-u?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=u?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Hc).addScaledVector(na,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,d=t.z-o.z,u=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,A=i.z-o.z,S=Math.abs(l),T=Math.abs(c),y=Math.abs(h),v,b,D,C,L,k,z,I,q,W,H,ot;if(S>=T&&S>=y?(D=l,k=p,q=u,ot=x,l>=0?(v=c,b=h,C=f,L=d,z=_,I=m,W=M,H=A):(v=h,b=c,C=d,L=f,z=m,I=_,W=A,H=M)):T>=y?(D=c,k=f,q=_,ot=M,c>=0?(v=h,b=l,C=d,L=p,z=m,I=u,W=A,H=x):(v=l,b=h,C=p,L=d,z=u,I=m,W=x,H=A)):(D=h,k=d,q=m,ot=A,h>=0?(v=l,b=c,C=p,L=f,z=u,I=_,W=x,H=M):(v=c,b=l,C=f,L=p,z=_,I=u,W=M,H=x)),D===0)return null;let j=v/D,it=b/D,lt=1/D,wt=C-j*k,Zt=L-it*k,st=z-j*q,vt=I-it*q,St=W-j*ot,Xt=H-it*ot,pt=St*vt-Xt*st,$t=wt*Xt-Zt*St,re=st*Zt-vt*wt;if(s){if(pt<0||$t<0||re<0)return null}else if((pt<0||$t<0||re<0)&&(pt>0||$t>0||re>0))return null;let Qt=pt+$t+re;if(Qt===0)return null;let de=lt*(pt*k+$t*q+re*ot);return(Qt>0?de<0:de>0)?null:this.at(de/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ua=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ju=new we,Es=new so,sa=new Tn,$u=new V,ra=new V,oa=new V,aa=new V,Gc=new V,la=new V,Ku=new V,ca=new V,ke=class extends Ln{constructor(t=new tn,e=new Ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(Gc.fromBufferAttribute(p,t),o?la.addScaledVector(Gc,h):la.addScaledVector(Gc.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(sa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(sa,$u)===null||Es.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Ju.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,_=f.length;u<_;u++){let m=f[u],x=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=M,T=A;S<T;S+=3){let y=a.getX(S),v=a.getX(S+1),b=a.getX(S+2);s=ha(this,x,t,i,c,h,p,y,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=u,x=_;m<x;m+=3){let M=a.getX(m),A=a.getX(m+1),S=a.getX(m+2);s=ha(this,o,t,i,c,h,p,M,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,_=f.length;u<_;u++){let m=f[u],x=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=M,T=A;S<T;S+=3){let y=S,v=S+1,b=S+2;s=ha(this,x,t,i,c,h,p,y,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=u,x=_;m<x;m+=3){let M=m,A=m+1,S=m+2;s=ha(this,o,t,i,c,h,p,M,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function B0(n,t,e,i,s,r,o,a){let l;if(t.side===Dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ps,a),l===null)return null;ca.copy(a),ca.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:n}}function ha(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,oa),n.getVertexPosition(c,aa);let h=B0(n,t,e,i,ra,oa,aa,Ku);if(h){let p=new V;ls.getBarycoord(Ku,ra,oa,aa,p),s&&(h.uv=ls.getInterpolatedAttribute(s,a,l,c,p,new zt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,p,new zt)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,p,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(ra,oa,aa,f.normal),h.face=f,h.barycoord=p}return h}var qi=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,h=$e,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new we,ju=new we,ua=[],Qu=new ii,k0=new we,Gr=new ke,Vr=new Tn,Yi=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Qu.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Vr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),ju.multiplyMatrices(i,er),Gr.matrixWorld=ju,Gr.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(s*this.count),s,this.count,hl,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new Tn,z0=new zt(.5,.5),da=new V,Ps=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],d=r[7],u=r[8],_=r[9],m=r[10],x=r[11],M=r[12],A=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,x-u,T-M).normalize(),s[1].setComponents(c+o,d+h,x+u,T+M).normalize(),s[2].setComponents(c+a,d+p,x+_,T+A).normalize(),s[3].setComponents(c-a,d-p,x-_,T-A).normalize(),i)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,x-m,T-S).normalize();else if(s[4].setComponents(c-l,d-f,x-m,T-S).normalize(),e===ni)s[5].setComponents(c+l,d+f,x+m,T+S).normalize();else if(e===jr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=z0.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new we,Fa=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Oa=class extends cs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ed=new we,$c=new so,fa=new Tn,pa=new V,Is=class extends Ln{constructor(t=new tn,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;ed.copy(s).invert(),$c.copy(t.ray).applyMatrix4(ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let u=f,_=d;u<_;u++){let m=c.getX(u);pa.fromBufferAttribute(p,m),nd(pa,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let u=f,_=d;u<_;u++)pa.fromBufferAttribute(p,u),nd(pa,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nd(n,t,e,i,s,r,o){let a=$c.distanceSqToPoint(n);if(a<e){let l=new V;$c.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends Bn{constructor(t=[],e=Os,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Zi=class extends Bn{constructor(t,e,i=gi,s,r,o,a=$e,l=$e,c,h=Xi,p=1){if(h!==Xi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Zi{constructor(t,e=gi,i=Os,s,r,o=$e,a=$e,l,c=Xi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hs=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,d=0;u("z","y","x",-1,-1,i,e,t,o,r,0),u("z","y","x",1,-1,i,e,-t,o,r,1),u("x","z","y",1,1,t,i,e,s,o,2),u("x","z","y",1,-1,t,i,-e,s,o,3),u("x","y","z",1,-1,t,e,i,s,r,4),u("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(p,2));function u(_,m,x,M,A,S,T,y,v,b,D){let C=S/v,L=T/b,k=S/2,z=T/2,I=y/2,q=v+1,W=b+1,H=0,ot=0,j=new V;for(let it=0;it<W;it++){let lt=it*L-z;for(let wt=0;wt<q;wt++){let Zt=wt*C-k;j[_]=Zt*M,j[m]=lt*A,j[x]=I,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[x]=y>0?1:-1,h.push(j.x,j.y,j.z),p.push(wt/v),p.push(1-it/b),H+=1}}for(let it=0;it<b;it++)for(let lt=0;lt<v;lt++){let wt=f+lt+q*it,Zt=f+lt+q*(it+1),st=f+(lt+1)+q*(it+1),vt=f+(lt+1)+q*it;l.push(wt,Zt,vt),l.push(Zt,st,vt),ot+=6}a.addGroup(d,ot,D),d+=ot,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],d=[],u=0,_=[],m=i/2,x=0;M(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function M(){let S=new V,T=new V,y=0,v=(e-t)/i;for(let b=0;b<=r;b++){let D=[],C=b/r,L=C*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,I=z*l+a,q=Math.sin(I),W=Math.cos(I);T.x=L*q,T.y=-C*i+m,T.z=L*W,p.push(T.x,T.y,T.z),S.set(q,v,W).normalize(),f.push(S.x,S.y,S.z),d.push(z,1-C),D.push(u++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=_[D][b],L=_[D+1][b],k=_[D+1][b+1],z=_[D][b+1];(t>0||D!==0)&&(h.push(C,L,z),y+=3),(e>0||D!==r-1)&&(h.push(L,k,z),y+=3)}c.addGroup(x,y,0),x+=y}function A(S){let T=u,y=new zt,v=new V,b=0,D=S===!0?t:e,C=S===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),u++;let L=u;for(let k=0;k<=s;k++){let I=k/s*l+a,q=Math.cos(I),W=Math.sin(I);v.x=D*W,v.y=m*C,v.z=D*q,p.push(v.x,v.y,v.z),f.push(0,C,0),y.x=q*.5+.5,y.y=W*.5*C+.5,d.push(y.x,y.y),u++}for(let k=0;k<s;k++){let z=T+k,I=L+k;S===!0?h.push(I,I+1,z):h.push(I+1,I,z),b+=3}c.addGroup(x,b,S===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new we;for(let d=0;d<=t;d++){let u=d/t;s[d]=this.getTangentAt(u,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,u))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],d*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*p+this.aX,c=f*p+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends dr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+p)+(l-a)/p;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var id=new V,sd=new V,Vc=new Dh,Wc=new Dh,Xc=new Dh,fr=class extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(p),d),_=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),u<1e-4&&(u=_),m<1e-4&&(m=_),Vc.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,u,_,m),Wc.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,u,_,m),Xc.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,u,_,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Wc.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),Xc.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return i.set(Vc.calc(l),Wc.calc(l),Xc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function H0(n,t){let e=1-n;return e*e*t}function G0(n,t){return 2*(1-n)*n*t}function V0(n,t){return n*n*t}function Zr(n,t,e,i){return H0(n,t)+G0(n,e)+V0(n,i)}function W0(n,t){let e=1-n;return e*e*e*t}function X0(n,t){let e=1-n;return 3*e*e*n*t}function q0(n,t){return 3*(1-n)*n*n*t}function Y0(n,t){return n*n*n*t}function Jr(n,t,e,i,s){return W0(n,t)+X0(n,e)+q0(n,i)+Y0(n,s)}var lo=class extends Zn{constructor(t=new zt,e=new zt,i=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Zn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Zn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Zn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Zn{constructor(t=new zt,e=new zt,i=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Zn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return i.set(rd(a,l.x,c.x,h.x,p.x),rd(a,l.y,c.y,h.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:fr,CubicBezierCurve:lo,CubicBezierCurve3:ka,EllipseCurve:dr,LineCurve:co,LineCurve3:za,QuadraticBezierCurve:ho,QuadraticBezierCurve3:Ha,SplineCurve:uo}),Ga=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fo=class extends Ga{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new co(this.currentPoint.clone(),new zt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ho(this.currentPoint.clone(),new zt(t,e),new zt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new lo(this.currentPoint.clone(),new zt(t,e),new zt(i,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new uo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new dr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pr=class extends fo{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new fo().fromJSON(s))}return this}};function Z0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=tf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Q0(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,p=l;for(let f=e;f<s;f+=e){let d=n[f],u=n[f+1];d<a&&(a=d),u<l&&(l=u),d>h&&(h=d),u>p&&(p=u)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return po(r,o,e,a,l,c,0),o}function tf(n,t,e,i,s){let r;if(s===hm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=od(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=od(o/i|0,n[o],n[o+1],r);return r&&mr(r,r.next)&&(go(r),r=r.next),r}function Ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mr(e,e.next)||on(e.prev,e,e.next)===0)){if(go(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function po(n,t,e,i,s,r,o){if(!n)return;!o&&r&&sm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?$0(n,i,s,r):J0(n)){t.push(l.i,n.i,c.i),go(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=K0(Ds(n),t),po(n,t,e,i,s,r,2)):o===2&&j0(n,t,e,i,s,r):po(Ds(n),t,e,i,s,r,1);break}}}function J0(n){let t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),p=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),u=i.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=p&&u.y<=d&&Wr(s,a,r,l,o,c,u.x,u.y)&&on(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function $0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,f=o.y,d=Math.min(a,l,c),u=Math.min(h,p,f),_=Math.max(a,l,c),m=Math.max(h,p,f),x=jc(d,u,t,e,i),M=jc(_,m,t,e,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=x&&S&&S.z<=M;){if(A.x>=d&&A.x<=_&&A.y>=u&&A.y<=m&&A!==s&&A!==o&&Wr(a,h,l,p,c,f,A.x,A.y)&&on(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=d&&S.x<=_&&S.y>=u&&S.y<=m&&S!==s&&S!==o&&Wr(a,h,l,p,c,f,S.x,S.y)&&on(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=x;){if(A.x>=d&&A.x<=_&&A.y>=u&&A.y<=m&&A!==s&&A!==o&&Wr(a,h,l,p,c,f,A.x,A.y)&&on(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=_&&S.y>=u&&S.y<=m&&S!==s&&S!==o&&Wr(a,h,l,p,c,f,S.x,S.y)&&on(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function K0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!mr(i,s)&&nf(i,e,e.next,s)&&mo(i,s)&&mo(s,i)&&(t.push(i.i,e.i,s.i),go(e),go(e.next),e=n=s),e=e.next}while(e!==n);return Ds(e)}function j0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&am(o,a)){let l=sf(o,a);o=Ds(o,o.next),l=Ds(l,l.next),po(o,t,e,i,s,r,0),po(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Q0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=tf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(om(c))}s.sort(tm);for(let r=0;r<s.length;r++)e=em(s[r],e);return e}function tm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function em(n,t){let e=nm(n,t);if(!e)return t;let i=sf(e,n);return Ds(i,i.next),Ds(e,e.next)}function nm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(mr(n,e))return e;do{if(mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ef(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);mo(e,n)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&im(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function im(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function sm(n,t,e,i){let s=n;do s.z===0&&(s.z=jc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function jc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function om(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ef(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Wr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ef(n,t,e,i,s,r,o,a)}function am(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lm(n,t)&&(mo(n,t)&&mo(t,n)&&cm(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||mr(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mr(n,t){return n.x===t.x&&n.y===t.y}function nf(n,t,e,i){let s=ga(on(n,t,e)),r=ga(on(n,t,i)),o=ga(on(e,i,n)),a=ga(on(e,i,t));return!!(s!==r&&o!==a||s===0&&ma(n,e,t)||r===0&&ma(n,i,t)||o===0&&ma(e,n,i)||a===0&&ma(e,t,i))}function ma(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ga(n){return n>0?1:n<0?-1:0}function lm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&nf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function mo(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function cm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sf(n,t){let e=Qc(n.i,n.x,n.y),i=Qc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function od(n,t,e,i){let s=Qc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function go(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var th=class{static triangulate(t,e,i=2){return Z0(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ad(t),ld(i,t);let o=t.length;e.forEach(ad);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ld(i,e[l]);let a=th.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ld(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var xo=class n extends tn{constructor(t=new pr([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:um,A,S=!1,T,y,v,b;if(x){A=x.getSpacedPoints(h),S=!0,f=!1;let dt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,dt),y=new V,v=new V,b=new V}f||(m=0,d=0,u=0,_=0);let D=a.extractPoints(c),C=D.shape,L=D.holes;if(!As.isClockWise(C)){C=C.reverse();for(let dt=0,_t=L.length;dt<_t;dt++){let bt=L[dt];As.isClockWise(bt)&&(L[dt]=bt.reverse())}}function z(dt){let bt=10000000000000001e-36,Wt=dt[0];for(let Nt=1;Nt<=dt.length;Nt++){let fe=Nt%dt.length,ie=dt[fe],Ee=ie.x-Wt.x,Te=ie.y-Wt.y,Pe=Ee*Ee+Te*Te,$=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(Wt.x),Math.abs(Wt.y)),Ze=bt*$*$;if(Pe<=Ze){dt.splice(fe,1),Nt--;continue}Wt=ie}}z(C),L.forEach(z);let I=L.length,q=C;for(let dt=0;dt<I;dt++){let _t=L[dt];C=C.concat(_t)}function W(dt,_t,bt){return _t||pe("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(_t,bt)}let H=C.length;function ot(dt,_t,bt){let Wt,Nt,fe,ie=dt.x-_t.x,Ee=dt.y-_t.y,Te=bt.x-dt.x,Pe=bt.y-dt.y,$=ie*ie+Ee*Ee,Ze=ie*Pe-Ee*Te;if(Math.abs(Ze)>Number.EPSILON){let xe=Math.sqrt($),Ie=Math.sqrt(Te*Te+Pe*Pe),Et=_t.x-Ee/xe,Je=_t.y+ie/xe,oe=bt.x-Pe/Ie,he=bt.y+Te/Ie,N=((oe-Et)*Pe-(he-Je)*Te)/(ie*Pe-Ee*Te);Wt=Et+ie*N-dt.x,Nt=Je+Ee*N-dt.y;let E=Wt*Wt+Nt*Nt;if(E<=2)return new zt(Wt,Nt);fe=Math.sqrt(E/2)}else{let xe=!1;ie>Number.EPSILON?Te>Number.EPSILON&&(xe=!0):ie<-Number.EPSILON?Te<-Number.EPSILON&&(xe=!0):Math.sign(Ee)===Math.sign(Pe)&&(xe=!0),xe?(Wt=-Ee,Nt=ie,fe=Math.sqrt($)):(Wt=ie,Nt=Ee,fe=Math.sqrt($/2))}return new zt(Wt/fe,Nt/fe)}let j=[];for(let dt=0,_t=q.length,bt=_t-1,Wt=dt+1;dt<_t;dt++,bt++,Wt++)bt===_t&&(bt=0),Wt===_t&&(Wt=0),j[dt]=ot(q[dt],q[bt],q[Wt]);let it=[],lt,wt=j.concat();for(let dt=0,_t=I;dt<_t;dt++){let bt=L[dt];lt=[];for(let Wt=0,Nt=bt.length,fe=Nt-1,ie=Wt+1;Wt<Nt;Wt++,fe++,ie++)fe===Nt&&(fe=0),ie===Nt&&(ie=0),lt[Wt]=ot(bt[Wt],bt[fe],bt[ie]);it.push(lt),wt=wt.concat(lt)}let Zt;if(m===0)Zt=As.triangulateShape(q,L);else{let dt=[],_t=[];for(let bt=0;bt<m;bt++){let Wt=bt/m,Nt=d*Math.cos(Wt*Math.PI/2),fe=u*Math.sin(Wt*Math.PI/2)+_;for(let ie=0,Ee=q.length;ie<Ee;ie++){let Te=W(q[ie],j[ie],fe);$t(Te.x,Te.y,-Nt),Wt===0&&dt.push(Te)}for(let ie=0,Ee=I;ie<Ee;ie++){let Te=L[ie];lt=it[ie];let Pe=[];for(let $=0,Ze=Te.length;$<Ze;$++){let xe=W(Te[$],lt[$],fe);$t(xe.x,xe.y,-Nt),Wt===0&&Pe.push(xe)}Wt===0&&_t.push(Pe)}}Zt=As.triangulateShape(dt,_t)}let st=Zt.length,vt=u+_;for(let dt=0;dt<H;dt++){let _t=f?W(C[dt],wt[dt],vt):C[dt];S?(v.copy(T.normals[0]).multiplyScalar(_t.x),y.copy(T.binormals[0]).multiplyScalar(_t.y),b.copy(A[0]).add(v).add(y),$t(b.x,b.y,b.z)):$t(_t.x,_t.y,0)}for(let dt=1;dt<=h;dt++)for(let _t=0;_t<H;_t++){let bt=f?W(C[_t],wt[_t],vt):C[_t];S?(v.copy(T.normals[dt]).multiplyScalar(bt.x),y.copy(T.binormals[dt]).multiplyScalar(bt.y),b.copy(A[dt]).add(v).add(y),$t(b.x,b.y,b.z)):$t(bt.x,bt.y,p/h*dt)}for(let dt=m-1;dt>=0;dt--){let _t=dt/m,bt=d*Math.cos(_t*Math.PI/2),Wt=u*Math.sin(_t*Math.PI/2)+_;for(let Nt=0,fe=q.length;Nt<fe;Nt++){let ie=W(q[Nt],j[Nt],Wt);$t(ie.x,ie.y,p+bt)}for(let Nt=0,fe=L.length;Nt<fe;Nt++){let ie=L[Nt];lt=it[Nt];for(let Ee=0,Te=ie.length;Ee<Te;Ee++){let Pe=W(ie[Ee],lt[Ee],Wt);S?$t(Pe.x,Pe.y+A[h-1].y,A[h-1].x+bt):$t(Pe.x,Pe.y,p+bt)}}}St(),Xt();function St(){let dt=s.length/3;if(f){let _t=0,bt=H*_t;for(let Wt=0;Wt<st;Wt++){let Nt=Zt[Wt];re(Nt[2]+bt,Nt[1]+bt,Nt[0]+bt)}_t=h+m*2,bt=H*_t;for(let Wt=0;Wt<st;Wt++){let Nt=Zt[Wt];re(Nt[0]+bt,Nt[1]+bt,Nt[2]+bt)}}else{for(let _t=0;_t<st;_t++){let bt=Zt[_t];re(bt[2],bt[1],bt[0])}for(let _t=0;_t<st;_t++){let bt=Zt[_t];re(bt[0]+H*h,bt[1]+H*h,bt[2]+H*h)}}i.addGroup(dt,s.length/3-dt,0)}function Xt(){let dt=s.length/3,_t=0;pt(q,_t),_t+=q.length;for(let bt=0,Wt=L.length;bt<Wt;bt++){let Nt=L[bt];pt(Nt,_t),_t+=Nt.length}i.addGroup(dt,s.length/3-dt,1)}function pt(dt,_t){let bt=dt.length;for(;--bt>=0;){let Wt=bt,Nt=bt-1;Nt<0&&(Nt=dt.length-1);for(let fe=0,ie=h+m*2;fe<ie;fe++){let Ee=H*fe,Te=H*(fe+1),Pe=_t+Wt+Ee,$=_t+Nt+Ee,Ze=_t+Nt+Te,xe=_t+Wt+Te;Qt(Pe,$,Ze,xe)}}}function $t(dt,_t,bt){l.push(dt),l.push(_t),l.push(bt)}function re(dt,_t,bt){de(dt),de(_t),de(bt);let Wt=s.length/3,Nt=M.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);ge(Nt[0]),ge(Nt[1]),ge(Nt[2])}function Qt(dt,_t,bt,Wt){de(dt),de(_t),de(Wt),de(_t),de(bt),de(Wt);let Nt=s.length/3,fe=M.generateSideWallUV(i,s,Nt-6,Nt-3,Nt-2,Nt-1);ge(fe[0]),ge(fe[1]),ge(fe[3]),ge(fe[1]),ge(fe[2]),ge(fe[3])}function de(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function ge(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return dm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kc[s.type]().fromJSON(s)),new n(i,t.options)}},um={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,o),new zt(a,l),new zt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],p=t[i*3+2],f=t[s*3],d=t[s*3+1],u=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new zt(o,1-l),new zt(c,1-p),new zt(f,1-u),new zt(_,1-x)]:[new zt(a,1-l),new zt(h,1-p),new zt(d,1-u),new zt(m,1-x)]}};function dm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ji=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,d=[],u=[],_=[],m=[];for(let x=0;x<h;x++){let M=x*f-o;for(let A=0;A<c;A++){let S=A*p-r;u.push(S,-M,0),_.push(0,0,1),m.push(A/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let A=M+c*x,S=M+c*(x+1),T=M+1+c*(x+1),y=M+1+c*x;d.push(A,S,y),d.push(S,T,y)}this.setIndex(d),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var vo=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new V,f=new V,d=[],u=[],_=[],m=[];for(let x=0;x<=i;x++){let M=[],A=x/i,S=o+A*a,T=t*Math.cos(S),y=Math.sqrt(t*t-T*T),v=0;x===0&&o===0?v=.5/e:x===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let D=b/e,C=s+D*r;p.x=-y*Math.cos(C),p.y=T,p.z=y*Math.sin(C),u.push(p.x,p.y,p.z),f.copy(p).normalize(),_.push(f.x,f.y,f.z),m.push(D+v,1-A),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let A=h[x][M+1],S=h[x][M],T=h[x+1][M],y=h[x+1][M+1];(x!==0||o>0)&&d.push(A,S,y),(x!==i-1||l<Math.PI)&&d.push(S,T,y)}this.setIndex(d),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cd(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function cd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var rf={clone:zs,merge:Rn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wa=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,a=2*e-i;break;case Jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,l=2*i-e;break;case Jc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,u=(i-e)/(s-e),_=u*u,m=_*u,x=-f*m+2*f*_-f*u,M=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*u+1,A=(-1-d)*m+(1.5+d)*_+.5*u,S=d*m-d*_;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+M*o[c+T]+A*o[l+T]+S*o[p+T];return r}},Ya=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},Za=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends us{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let u=(i-e)/(s-e),_=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*u;return r}let f=a*2,d=t-1;for(let u=0;u!==a;++u){let _=o[c+u],m=o[l+u],x=d*f+u*2,M=p[x],A=p[x+1],S=t*f+u*2,T=h[S],y=h[S+1],v=xm(i,e,M,T,s);r[u]=of(v,_,A,y,m)}return r}};function of(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function gm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function xm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=of(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=gm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),xa(t.settings)&&(i.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;xa(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;xa(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&o0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,d=p+i;for(let u=0;u!==i;++u){let _=e[p+u];if(_!==e[f+u]||_!==e[d+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ud(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ia;var ds=class extends Jn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=$r;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};$a.prototype.ValueTypeName="color";var Ka=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},_o=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Jn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=$r;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Qa.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],u=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new tl,el=class{constructor(t){this.manager=t!==void 0?t:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=new V,_a=new In,wi=new V,Ns=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,_a,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,_a,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(va,_a,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,_a,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new V,dd=new zt,fd=new zt,Pn=class extends Ns{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,dd,fd),e.subVectors(fd,dd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends Ns{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ir=-90,sr=1,xr=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(ir,sr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,d),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},nl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",vm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",_m="[^"+Uh.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Mm=/(WCOD+)?/.source.replace("WCOD",_m),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),wm=new RegExp("^"+ym+Mm+bm+Sm+"$"),Em=["material","materials","bones","map"],eh=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Em.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=eh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Gh=class Gh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var nh=Gh;function Oh(n,t,e,i){let s=Tm(i);switch(e){case bh:return n*t;case hl:return n*t/s.components*s.byteLength;case ul:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case dl:return n*t*2/s.components*s.byteLength;case Sh:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case fl:return n*t*4/s.components*s.byteLength;case bo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(n,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(n,8)*Math.max(t,8)/2;case vl:case _l:case Ml:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case To:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bl:case kl:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ao:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(n){switch(n){case An:case vh:return{byteLength:1,components:1};case Mr:case _h:case Nn:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case gi:case al:case kn:return{byteLength:4,components:1};case yh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Rm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((d,u)=>d.start-u.start);let f=0;for(let d=1;d<p.length;d++){let u=p[f],_=p[d];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++f,p[f]=_)}p.length=f+1;for(let d=0,u=p.length;d<u;d++){let _=p[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform float backgroundBlurriness;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,K1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,ex=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Im,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:zm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:Km,common:jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:tg,displacementmap_vertex:eg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:og,envmap_common_pars_fragment:ag,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:_g,lights_toon_fragment:Mg,lights_toon_pars_fragment:bg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:t1,iridescence_pars_fragment:e1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:o1,dithering_pars_fragment:a1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:d1,shadowmask_pars_fragment:f1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:v1,specularmap_pars_fragment:_1,tonemapping_fragment:y1,tonemapping_pars_fragment:M1,transmission_fragment:b1,transmission_pars_fragment:S1,uv_pars_fragment:w1,uv_pars_vertex:E1,uv_vertex:T1,worldpos_vertex:A1,background_vert:R1,background_frag:C1,backgroundCube_vert:P1,backgroundCube_frag:I1,cube_vert:L1,cube_frag:D1,depth_vert:N1,depth_frag:U1,distance_vert:F1,distance_frag:O1,equirect_vert:B1,equirect_frag:k1,linedashed_vert:z1,linedashed_frag:H1,meshbasic_vert:G1,meshbasic_frag:V1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:$1,meshphong_frag:K1,meshphysical_vert:j1,meshphysical_frag:Q1,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},Yt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Pi={basic:{uniforms:Rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Rn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Rn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Rn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Rn([Yt.points,Yt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Rn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Rn([Yt.common,Yt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Rn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Rn([Yt.sprite,Yt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Rn([Yt.common,Yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Rn([Yt.lights,Yt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Pi.physical={uniforms:Rn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Xl={r:0,b:0,g:0},lx=new we,Pf=new Me;Pf.set(-1,0,0,0,1,0,0,0,1);function cx(n,t,e,i,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function d(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let S=M.backgroundBlurriness>0;A=t.get(A,S)}return A}function u(M){let A=!1,S=d(M);S===null?m(o,a):S&&S.isColor&&(m(S,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,A){let S=d(A);S&&S.isCubeTexture?(c===void 0&&(c=new ke(new hs(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:zs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pf),c.material.toneMapped=Le.getTransfer(S.colorSpace)!==We,(h!==S||p!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,p=S.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ke(new Ji(2,2),new rn({name:"BackgroundMaterial",uniforms:zs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Le.getTransfer(S.colorSpace)!==We,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||p!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,p=S.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,A){M.getRGB(Xl,Nh(n)),e.buffers.color.setClear(Xl.r,Xl.g,Xl.b,A,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:u,addToRenderList:_,dispose:x}}function hx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(L,k,z,I,q){let W=!1,H=p(L,I,z,k);r!==H&&(r=H,c(r.object)),W=d(L,I,z,q),W&&u(L,I,z,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(L,k,z,I),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function p(L,k,z,I){let q=I.wireframe===!0,W=i[k.id];W===void 0&&(W={},i[k.id]=W);let H=L.isInstancedMesh===!0?L.id:0,ot=W[H];ot===void 0&&(ot={},W[H]=ot);let j=ot[z.id];j===void 0&&(j={},ot[z.id]=j);let it=j[q];return it===void 0&&(it=f(l()),j[q]=it),it}function f(L){let k=[],z=[],I=[];for(let q=0;q<e;q++)k[q]=0,z[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,k,z,I){let q=r.attributes,W=k.attributes,H=0,ot=z.getAttributes();for(let j in ot)if(ot[j].location>=0){let lt=q[j],wt=W[j];if(wt===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(wt=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(wt=L.instanceColor)),lt===void 0||lt.attribute!==wt||wt&&lt.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function u(L,k,z,I){let q={},W=k.attributes,H=0,ot=z.getAttributes();for(let j in ot)if(ot[j].location>=0){let lt=W[j];lt===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor));let wt={};wt.attribute=lt,lt&&lt.data&&(wt.data=lt.data),q[j]=wt,H++}r.attributes=q,r.attributesNum=H,r.index=I}function _(){let L=r.newAttributes;for(let k=0,z=L.length;k<z;k++)L[k]=0}function m(L){x(L,0)}function x(L,k){let z=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;z[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),q[L]!==k&&(n.vertexAttribDivisor(L,k),q[L]=k)}function M(){let L=r.newAttributes,k=r.enabledAttributes;for(let z=0,I=k.length;z<I;z++)k[z]!==L[z]&&(n.disableVertexAttribArray(z),k[z]=0)}function A(L,k,z,I,q,W,H){H===!0?n.vertexAttribIPointer(L,k,z,q,W):n.vertexAttribPointer(L,k,z,I,q,W)}function S(L,k,z,I){_();let q=I.attributes,W=z.getAttributes(),H=k.defaultAttributeValues;for(let ot in W){let j=W[ot];if(j.location>=0){let it=q[ot];if(it===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),it!==void 0){let lt=it.normalized,wt=it.itemSize,Zt=t.get(it);if(Zt===void 0)continue;let st=Zt.buffer,vt=Zt.type,St=Zt.bytesPerElement,Xt=vt===n.INT||vt===n.UNSIGNED_INT||it.gpuType===al;if(it.isInterleavedBufferAttribute){let pt=it.data,$t=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,re=it.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Qt=0;Qt<j.locationSize;Qt++)x(j.location+Qt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Qt=0;Qt<j.locationSize;Qt++)m(j.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Qt=0;Qt<j.locationSize;Qt++)A(j.location+Qt,wt/j.locationSize,vt,lt,$t*St,(re+wt/j.locationSize*Qt)*St,Xt)}else{if(it.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)x(j.location+pt,it.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let pt=0;pt<j.locationSize;pt++)m(j.location+pt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let pt=0;pt<j.locationSize;pt++)A(j.location+pt,wt/j.locationSize,vt,lt,wt*St,wt/j.locationSize*pt*St,Xt)}}else if(H!==void 0){let lt=H[ot];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(j.location,lt);break;case 3:n.vertexAttrib3fv(j.location,lt);break;case 4:n.vertexAttrib4fv(j.location,lt);break;default:n.vertexAttrib1fv(j.location,lt)}}}}M()}function T(){D();for(let L in i){let k=i[L];for(let z in k){let I=k[z];for(let q in I){let W=I[q];for(let H in W)h(W[H].object),delete W[H];delete I[q]}}delete i[L]}}function y(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let z in k){let I=k[z];for(let q in I){let W=I[q];for(let H in W)h(W[H].object),delete W[H];delete I[q]}}delete i[L.id]}function v(L){for(let k in i){let z=i[k];for(let I in z){let q=z[I];if(q[L.id]===void 0)continue;let W=q[L.id];for(let H in W)h(W[H].object),delete W[H];delete q[L.id]}}}function b(L){for(let k in i){let z=i[k],I=L.isInstancedMesh===!0?L.id:0,q=z[I];if(q!==void 0){for(let W in q){let H=q[W];for(let ot in H)h(H[ot].object),delete H[ot];delete q[W]}delete z[I],Object.keys(z).length===0&&delete i[k]}}}function D(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ux(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function dx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==$n&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==An&&v!==kn&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:S,maxSamples:T,samples:y}}function fx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pi,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||i!==0||s;return s=f,i=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,d){let u=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,x=n.get(p);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,A=M*4,S=x.clippingState||null;l.value=S,S=h(u,f,A,d);for(let T=0;T!==A;++T)S[T]=e[T];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,d,u){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,u!==!0||m===null){let x=d+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,S=d;A!==_;++A,S+=4)o.copy(p[A]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Po=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Us});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=Mn),new xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},lf=256,px=3,mx=20,If=256,Lf=16,gx=3,xx=new V,vx=new Ue,Yl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new ke(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=xx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,u=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(vx));let m=new xr(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=u,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lf,Ih(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===yr?this._setSize(t.image.length===0?lf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=cf(t,!1,!1),i=Math.log2(t)-px;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=yx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-gx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(If*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function cf(n,t,e){return new Po(n,{minFilter:mi,generateMipmaps:t,type:Nn,colorSpace:Rs,depthBuffer:e})}function Io(n,t,e){return new rn({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Dn,blending:Us,depthTest:!1,depthWrite:!1})}function _x(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${If}u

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
	`)}function yx(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function Mx(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function hf(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===sl||d===rl)if(t.has(f)){let u=t.get(f).texture;return a(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let _=new Po(u.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,u=d===sl||d===rl,_=d===Os||d===yr;if(u||_){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Yl(n)),m=u?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return u&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Yl(n)),m=u?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===sl?f.mapping=Os:d===rl&&(f.mapping=yr),f}function l(f){let d=0,u=6;for(let _=0;_<u;_++)f[_]!==void 0&&d++;return d===u}function c(f){let d=f.target;d.removeEventListener("dispose",c);let u=t.get(d);u!==void 0&&(t.delete(d),u.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let u=e.get(d);u!==void 0&&(e.delete(d),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Sx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xr("WebGLRenderer: "+i+" extension not supported."),s}}}function wx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let _=r.get(u);_&&(t.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(u){let _=u.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function p(u){let _=u.index,m=u.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,A=m.count>=65535?io:no,S=new A(Math.ceil(M/3)*6,1),T=S.array;if(_!==null){let v=_.array;x=_.version;for(let b=0,D=0;b<M;b+=3){let C=v[b+0],L=v[b+1],k=v[b+2];T[D++]=C,T[D++]=L,T[D++]=L,T[D++]=k,T[D++]=k,T[D++]=C}}else{x=m.version;for(let v=0,b=0;v<M;v+=3){let D=v+0,C=v+1,L=v+2;T[b++]=D,T[b++]=C,T[b++]=C,T[b++]=L,T[b++]=L,T[b++]=D}}S.version=x;let y=r.get(u);y&&t.remove(y),r.set(u,S)}function f(u){let _=r.get(u);if(_){let m=u.index;m!==null&&_.version<m.version&&p(u)}else p(u);return r.get(u)}function d(){for(let u in s){let _=s[u].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ex(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,p*o,d),e.update(f,i,d))}function h(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:pe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ax(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let D=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;d===!0&&(A=1),u===!0&&(A=2),_===!0&&(A=3);let S=a.attributes.position.count*A,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*T*4*p),v=new to(y,S,T,p);v.type=kn,v.needsUpdate=!0;let b=A*4;for(let C=0;C<p;C++){let L=m[C],k=x[C],z=M[C],I=S*T*4*C;for(let q=0;q<L.count;q++){let W=q*b;d===!0&&(s.fromBufferAttribute(L,q),y[I+W+0]=s.x,y[I+W+1]=s.y,y[I+W+2]=s.z,y[I+W+3]=0),u===!0&&(s.fromBufferAttribute(k,q),y[I+W+4]=s.x,y[I+W+5]=s.y,y[I+W+6]=s.z,y[I+W+7]=0),_===!0&&(s.fromBufferAttribute(z,q),y[I+W+8]=s.x,y[I+W+9]=s.y,y[I+W+10]=s.z,y[I+W+11]=z.itemSize===4?s.w:1)}}f={count:p,texture:v,size:new zt(S,T)},i.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let u=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",u),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Rx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Cx={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function Px(n,t,e,i,s,r){let o=new fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new tn;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ke(h,p),d=new gr(-1,1,1,-1,0,1),u=null,_=null,m=!1,x,M=null,A=[],S=!1;this.setSize=function(T,y){o.setSize(T,y),a!==null&&a.setSize(T,y),l!==null&&l.setSize(T,y);for(let v=0;v<A.length;v++){let b=A[v];b.setSize&&b.setSize(T,y)}},this.setEffects=function(T){A=T,S=A.length>0&&A[0].isRenderPass===!0;let y=o.width,v=o.height;A.length>0&&a===null&&(a=new fn(y,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(y,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zi(y,v),r===!0&&(c.format=$i,c.type=Bs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<A.length;D++){let C=A[D];C.setSize&&C.setSize(y,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,y){if(m||T.toneMapping===Ri&&A.length===0)return!1;if(M=y,y!==null){let v=y.width,b=y.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return S===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=Ri,!0},this.hasRenderPass=function(){return S},this.end=function(T,y){T.toneMapping=x,m=!0;let v=o,b=a;for(let D=0;D<A.length;D++){let C=A[D];C.enabled!==!1&&(C.render(T,b,v,y),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(u!==T.outputColorSpace||_!==T.toneMapping){u=T.outputColorSpace,_=T.toneMapping,p.defines={},Le.getTransfer(u)===We&&(p.defines.SRGB_TRANSFER="");let D=Cx[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(M),T.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Df=new Bn,Nf=new Zi(1,1),Uf=new oo(1),Ff=new to,Of=new Na,Bf=new ro,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jl(n,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ix(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function Ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),mn(e,i)}}function Fx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),mn(e,i)}}function Ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),mn(e,i)}}function Bx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function Gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function $l(n){return n.version===0&&(n.compareFunction=Ah,n.needsUpdate=!0),n}function qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$l(Nf):r=Df,e.setTexture2D(t||r,s)}function Yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Of,s)}function Zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$l(Uf):r=Bf,e.setTextureCube(t||r,s)}function Jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ff,s)}function $x(n){switch(n){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return kx;case 35668:case 35672:return zx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Kx(n,t){n.uniform1fv(this.addr,t)}function jx(n,t){let e=wr(t,this.size,2);n.uniform2fv(this.addr,e)}function Qx(n,t){let e=wr(t,this.size,3);n.uniform3fv(this.addr,e)}function tv(n,t){let e=wr(t,this.size,4);n.uniform4fv(this.addr,e)}function ev(n,t){let e=wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nv(n,t){let e=wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function iv(n,t){let e=wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sv(n,t){n.uniform1iv(this.addr,t)}function rv(n,t){n.uniform2iv(this.addr,t)}function ov(n,t){n.uniform3iv(this.addr,t)}function av(n,t){n.uniform4iv(this.addr,t)}function lv(n,t){n.uniform1uiv(this.addr,t)}function cv(n,t){n.uniform2uiv(this.addr,t)}function hv(n,t){n.uniform3uiv(this.addr,t)}function uv(n,t){n.uniform4uiv(this.addr,t)}function dv(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$l(Nf):o=Df;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function fv(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Of,r[o])}function pv(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=$l(Uf):o=Bf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function mv(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ff,r[o])}function gv(n){switch(n){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}},qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function xf(n,t){n.seq.push(t),n.map[t.id]=t}function xv(n,t,e){let i=n.name,s=i.length;for(Vh.lastIndex=0;;){let r=Vh.exec(i),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xf(e,c===void 0?new Xh(a,n,t):new qh(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Yh(a),xf(e,p)),e=p}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);xv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function vf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var vv=37297,_v=0;function yv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var _f=new Me;function Mv(n){Le._getMatrix(_f,Le.workingColorSpace,n);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yv(n.getShaderSource(t),a)}else return r}function bv(n,t){let e=Mv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sv={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[fh]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function wv(n,t){let e=Sv[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new V;function Ev(){Le.getLuminanceCoefficients(ql);let n=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Av(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Rv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Co(n){return n!==""}function Mf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(n){return n.replace(Cv,Pv)}function Pv(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(n){return n.replace(Iv,Lv)}function Lv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Dv={[yo]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function Nv(n){return Dv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[yr]:"ENVMAP_MODE_REFRACTION"};function Fv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[ch]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function Bv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[n.combine]||"ENVMAP_BLENDING_NONE"}function kv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fv(e),p=Bv(e),f=Tv(e),d=Av(r),u=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(_=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ri?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,bv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=Zh(o),o=Mf(o,e),o=bf(o,e),a=Zh(a),a=Mf(a,e),a=bf(a,e),o=Sf(o),a=Sf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+o,A=x+m+a,S=vf(s,s.VERTEX_SHADER,M),T=vf(s,s.FRAGMENT_SHADER,A);s.attachShader(u,S),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function y(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(u)||"",k=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(T)||"",I=L.trim(),q=k.trim(),W=z.trim(),H=!0,ot=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,S,T);else{let j=yf(s,S,"vertex"),it=yf(s,T,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+it)}else I!==""?ue("WebGLProgram: Program Info Log:",I):(q===""||W==="")&&(ot=!1);ot&&(C.diagnostics={runnable:H,programLog:I,vertexShader:{log:q,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(T),v=new Sr(s,u),b=Rv(s,u)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(u,vv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=S,this.fragmentShader=T,this}var zv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $h(t),e.set(t,i)),i}},$h=class{constructor(t){this.id=zv++,this.code=t,this.usedTimes=0}};function Hv(n){return n===ms||n===To||n===Ao}function Gv(n,t,e,i,s,r){let o=new eo,a=new Jh,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function u(v,b,D,C,L,k){let z=C.fog,I=L.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||q,W),ot=f[v.type],j=i.precision;v.precision!==null&&(j=i.getMaxPrecision(v.precision),j!==v.precision&&ue("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let it=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=it!==void 0?it.length:0,wt=0;I.morphAttributes.position!==void 0&&(wt=1),I.morphAttributes.normal!==void 0&&(wt=2),I.morphAttributes.color!==void 0&&(wt=3);let Zt,st,vt,St;if(ot){let Ht=Pi[ot];Zt=Ht.vertexShader,st=Ht.fragmentShader}else{Zt=v.vertexShader,st=v.fragmentShader;let Ht=a.getVertexShaderStage(v),Oe=a.getFragmentShaderStage(v);a.update(v,Ht,Oe),vt=Ht.id,St=Oe.id}let Xt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),$t=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Qt=!!v.map,de=!!v.matcap,ge=!!H,dt=ge&&H.isPMREMTexture===!0,_t=!!v.aoMap,bt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,Nt=!!v.normalMap,fe=!!v.displacementMap,ie=!!v.emissiveMap,Ee=!!v.metalnessMap,Te=!!v.roughnessMap,Pe=v.anisotropy>0,$=v.clearcoat>0,Ze=v.diffuseRoughness>0,xe=v.dispersion>0,Ie=v.retroreflectivity>0,Et=v.iridescence>0,Je=v.sheen>0,oe=v.transmission>0,he=Pe&&!!v.anisotropyMap,N=$&&!!v.clearcoatMap,E=$&&!!v.clearcoatNormalMap,tt=$&&!!v.clearcoatRoughnessMap,yt=Ze&&!!v.diffuseRoughnessMap,mt=Et&&!!v.iridescenceMap,Rt=Et&&!!v.iridescenceThicknessMap,Ot=Je&&!!v.sheenColorMap,ht=Je&&!!v.sheenRoughnessMap,ut=!!v.specularMap,Lt=!!v.specularColorMap,B=!!v.specularIntensityMap,ft=oe&&!!v.transmissionMap,at=oe&&!!v.thicknessMap,Pt=!!v.gradientMap,Tt=!!v.alphaMap,Ct=v.alphaTest>0,te=!!v.alphaHash,Se=!!v.extensions,Mt=Ri;v.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Gt=dt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ve={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:Zt,fragmentShader:st,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:$t,instancingColor:$t&&L.instanceColor!==null,instancingMorph:$t&&L.morphTexture!==null,outputColorSpace:Xt===null?n.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:de,envMap:ge,envMapMode:ge&&H.mapping,envMapPMREM:dt,envMapMaxLod:dt?Gt.length-1:null,envMapSize:dt?Gt[0].width:null,aoMap:_t,lightMap:bt,bumpMap:Wt,normalMap:Nt,displacementMap:fe,emissiveMap:ie,normalMapObjectSpace:Nt&&v.normalMapType===kd,normalMapTangentSpace:Nt&&v.normalMapType===wh,packedNormalMap:Nt&&v.normalMapType===wh&&Hv(v.normalMap.format),metalnessMap:Ee,roughnessMap:Te,anisotropy:Pe,anisotropyMap:he,clearcoat:$,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:tt,diffuseRoughness:Ze,diffuseRoughnessMap:yt,dispersion:xe,retroreflection:Ie,iridescence:Et,iridescenceMap:mt,iridescenceThicknessMap:Rt,sheen:Je,sheenColorMap:Ot,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Lt,specularIntensityMap:B,transmission:oe,transmissionMap:ft,thicknessMap:at,gradientMap:Pt,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ct,alphaHash:te,combine:v.combine,mapUv:Qt&&d(v.map.channel),aoMapUv:_t&&d(v.aoMap.channel),lightMapUv:bt&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:Nt&&d(v.normalMap.channel),displacementMapUv:fe&&d(v.displacementMap.channel),emissiveMapUv:ie&&d(v.emissiveMap.channel),metalnessMapUv:Ee&&d(v.metalnessMap.channel),roughnessMapUv:Te&&d(v.roughnessMap.channel),anisotropyMapUv:he&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(v.sheenRoughnessMap.channel),specularMapUv:ut&&d(v.specularMap.channel),specularColorMapUv:Lt&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:ft&&d(v.transmissionMap.channel),thicknessMapUv:at&&d(v.thicknessMap.channel),alphaMapUv:Tt&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Nt||Pe),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Qt||Tt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Nt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Le.getTransfer(v.map.colorSpace)===We,decodeVideoTextureEmissive:ie&&v.emissiveMap.isVideoTexture===!0&&Le.getTransfer(v.emissiveMap.colorSpace)===We,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bn,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)b.push(D),b.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(b,v),x(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){let b=f[v.type],D;if(b){let C=Pi[b];D=rf.clone(C.uniforms)}else D=v.uniforms;return D}function A(v,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new kv(n,b,v,s),c.push(D),h.set(b,D)),D}function S(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function y(){a.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:M,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:y}}function Vv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Wv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,u,_,m,x){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:u,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},n[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=u,M.materialVariant=o(f),M.groupOrder=_,M.renderOrder=f.renderOrder,M.z=m,M.group=x),t++,M}function l(f,d,u,_,m,x,M){M.reversedDepth===!0&&(m=-m);let A=a(f,d,u,_,m,x);u.transmission>0?i.push(A):u.transparent===!0?s.push(A):e.push(A)}function c(f,d,u,_,m,x){let M=a(f,d,u,_,m,x);u.transmission>0?i.unshift(M):u.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||Wv),i.length>1&&i.sort(d||Ef),s.length>1&&s.sort(d||Ef)}function p(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Xv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tf,n.set(i,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function qv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ue};break;case"SpotLight":e={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":e={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function Yv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Zv=0;function Jv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $v(n){let t=new qv,e=Yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new we,o=new we;function a(c){let h=0,p=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,u=0,_=0,m=0,x=0,M=0,A=0,S=0,T=0,y=0,v=0,b=0,D=0,C=0;c.sort(Jv);for(let k=0,z=c.length;k<z;k++){let I=c[k],q=I.color,W=I.intensity,H=I.distance,ot=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?ot=I.shadow.map.texture:ot=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*W,p+=q.g*W,f+=q.b*W;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],W);C++}else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[u]=lt,i.sunShadowMap[u]=ot;let wt=it.getViewportCount();for(let Zt=0;Zt<wt;Zt++)i.sunShadowMatrix[_+Zt]=it.getMatrix(Zt),i.sunShadowCascade[_+Zt]=it._cascadeData[Zt];_+=wt,u++}i.sun[d]=j,d++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize=it.mapSize,i.directionalShadow[m]=lt,i.directionalShadowMap[m]=ot,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(q).multiplyScalar(W),j.distance=H,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[M]=j;let it=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,it.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[M]=it.matrix,I.castShadow){let lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize=it.mapSize,i.spotShadow[M]=lt,i.spotShadowMap[M]=ot,v++}M++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(q).multiplyScalar(W),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=j,A++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let it=I.shadow,lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize=it.mapSize,lt.shadowCameraNear=it.camera.near,lt.shadowCameraFar=it.camera.far,i.pointShadow[x]=lt,i.pointShadowMap[x]=ot,i.pointShadowMatrix[x]=I.shadow.matrix,y++}i.point[x]=j,x++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(W),j.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[S]=j,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==x||L.spotLength!==M||L.rectAreaLength!==A||L.hemiLength!==S||L.numSunShadows!==u||L.numDirectionalShadows!==T||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==b||L.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=A,i.point.length=x,i.hemi.length=S,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,L.sunLength=d,L.directionalLength=m,L.pointLength=x,L.spotLength=M,L.rectAreaLength=A,L.hemiLength=S,L.numSunShadows=u,L.numDirectionalShadows=T,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=b,L.numLightProbes=C,i.version=Zv++)}function l(c,h){let p=0,f=0,d=0,u=0,_=0,m=0,x=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let S=c[M];if(S.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),p++}else if(S.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(S.isSpotLight){let T=i.spot[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(S.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function Af(n){let t=new $v(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Kv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Af(n),t.set(s,[a])):r>=o.length?(a=new Af(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,t_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],e_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rf=new we,Ro=new V,Wh=new V;function n_(n,t,e){let i=new Ps,s=new zt,r=new zt,o=new Qe,a=new Wa,l=new Xa,c={},h=e.maxTextureSize,p={[ps]:Dn,[Dn]:ps,[bn]:bn},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let u=new tn;u.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ke(u,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let x=this.type;this.render=function(y,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===gd&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Us),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=x!==this.type;z&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=y.length;I<q;I++){let W=y[I],H=W.shadow;if(H===void 0){ue("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ot=H.getFrameExtents();s.multiply(ot),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===vr){if(W.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(s.x,s.y,{format:ms,type:Nn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Zi(s.x,s.y,kn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Xi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$e,H.map.depthTexture.magFilter=$e}else W.isPointLight?(H.map=new Po(s.x),H.map.depthTexture=new oo(s.x,gi)):(H.map=new fn(s.x,s.y),H.map.depthTexture=new Zi(s.x,s.y,gi)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Xi,this.type===yo?(H.map.depthTexture.compareFunction=j?Th:Eh,H.map.depthTexture.minFilter=Mn,H.map.depthTexture.magFilter=Mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$e,H.map.depthTexture.magFilter=$e);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,b);let lt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let wt=0;wt<it;wt++){let Zt=H.getCamera(wt);if(W.isPointLight){let st=H.camera,vt=H.matrix,St=W.distance||st.far;St!==st.far&&(st.far=St,st.updateProjectionMatrix()),Ro.setFromMatrixPosition(W.matrixWorld),st.position.copy(Ro),Wh.copy(st.position),Wh.add(t_[wt]),st.up.copy(e_[wt]),st.lookAt(Wh),st.updateMatrixWorld(),vt.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Rf.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Rf,st.coordinateSystem,st.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(H.map),n.clear());let st=H.getViewport(wt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),k.viewport(o)}i=H.getFrustum(wt),S(v,b,Zt,W,lt,this.type)}H.isPointLightShadow!==!0&&this.type===vr&&M(H,b),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(D,C,L)};function M(y,v){let b=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new fn(s.x,s.y,{format:ms,type:Nn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(v,null,b,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(v,null,b,d,_,null)}function A(y,v,b,D){let C=null,L=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=C.uuid,z=v.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let q=I[z];q===void 0&&(q=C.clone(),I[z]=q,v.addEventListener("dispose",T)),C=q}if(C.visible=v.visible,C.wireframe=v.wireframe,D===vr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=b}return C}function S(y,v,b,D,C,L){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===vr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let I=t.update(y),q=y.material;if(Array.isArray(q)){let W=I.groups;for(let H=0,ot=W.length;H<ot;H++){let j=W[H],it=q[j.materialIndex];if(it&&it.visible){let lt=A(y,it,D,L);y.onBeforeShadow(n,y,v,b,I,lt,j),n.renderBufferDirect(b,null,I,lt,y,j),y.onAfterShadow(n,y,v,b,I,lt,j)}}}else if(q.visible){let W=A(y,q,D,L);y.onBeforeShadow(n,y,v,b,I,W,null),n.renderBufferDirect(b,null,I,W,y,null),y.onAfterShadow(n,y,v,b,I,W,null)}}let z=y.children;for(let I=0,q=z.length;I<q;I++)S(z[I],v,b,D,C,L)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let D=c[b],C=y.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function i_(n,t){function e(){let B=!1,ft=new Qe,at=null,Pt=new Qe(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!B&&(n.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,Ct,te,Se,Mt){Mt===!0&&(Tt*=Se,Ct*=Se,te*=Se),ft.set(Tt,Ct,te,Se),Pt.equals(ft)===!1&&(n.clearColor(Tt,Ct,te,Se),Pt.copy(ft))},reset:function(){B=!1,at=null,Pt.set(-1,0,0,0)}}}function i(){let B=!1,ft=!1,at=null,Pt=null,Tt=null;return{setReversed:function(Ct){if(ft!==Ct){let te=t.get("EXT_clip_control");Ct?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ft=Ct;let Se=Tt;Tt=null,this.setClear(Se)}},getReversed:function(){return ft},setTest:function(Ct){Ct?pt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!B&&(n.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(ft&&(Ct=$d[Ct]),Pt!==Ct){switch(Ct){case ba:n.depthFunc(n.NEVER);break;case Sa:n.depthFunc(n.ALWAYS);break;case wa:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Ea:n.depthFunc(n.EQUAL);break;case Ta:n.depthFunc(n.GEQUAL);break;case Aa:n.depthFunc(n.GREATER);break;case Ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=Ct}},setLocked:function(Ct){B=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,ft&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){B=!1,at=null,Pt=null,Tt=null,ft=!1}}}function s(){let B=!1,ft=null,at=null,Pt=null,Tt=null,Ct=null,te=null,Se=null,Mt=null;return{setTest:function(Gt){B||(Gt?pt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Gt){ft!==Gt&&!B&&(n.stencilMask(Gt),ft=Gt)},setFunc:function(Gt,ve,Ht){(at!==Gt||Pt!==ve||Tt!==Ht)&&(n.stencilFunc(Gt,ve,Ht),at=Gt,Pt=ve,Tt=Ht)},setOp:function(Gt,ve,Ht){(Ct!==Gt||te!==ve||Se!==Ht)&&(n.stencilOp(Gt,ve,Ht),Ct=Gt,te=ve,Se=Ht)},setLocked:function(Gt){B=Gt},setClear:function(Gt){Mt!==Gt&&(n.clearStencil(Gt),Mt=Gt)},reset:function(){B=!1,ft=null,at=null,Pt=null,Tt=null,Ct=null,te=null,Se=null,Mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},f={},d=new WeakMap,u=[],_=null,m=!1,x=null,M=null,A=null,S=null,T=null,y=null,v=null,b=new Ue(0,0,0),D=0,C=!1,L=null,k=null,z=null,I=null,q=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ot=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ot>=2);let it=null,lt={},wt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),st=new Qe().fromArray(wt),vt=new Qe().fromArray(Zt);function St(B,ft,at,Pt){let Tt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(B,Ct),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<at;te++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(ft+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ct}let Xt={};Xt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Xt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(or),Wt(!1),Nt(ih),pt(n.CULL_FACE),_t(Us);function pt(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function $t(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function re(B,ft){return f[B]!==ft?(n.bindFramebuffer(B,ft),f[B]=ft,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Qt(B,ft){let at=u,Pt=!1;if(B){at=d.get(ft),at===void 0&&(at=[],d.set(ft,at));let Tt=B.textures;if(at.length!==Tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,te=Tt.length;Ct<te;Ct++)at[Ct]=n.COLOR_ATTACHMENT0+Ct;at.length=Tt.length,Pt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(at)}function de(B){return _!==B?(n.useProgram(B),_=B,!0):!1}let ge={[Fs]:n.FUNC_ADD,[vd]:n.FUNC_SUBTRACT,[_d]:n.FUNC_REVERSE_SUBTRACT};ge[yd]=n.MIN,ge[Md]=n.MAX;let dt={[bd]:n.ZERO,[Sd]:n.ONE,[wd]:n.SRC_COLOR,[ah]:n.SRC_ALPHA,[Pd]:n.SRC_ALPHA_SATURATE,[Rd]:n.DST_COLOR,[Td]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[lh]:n.ONE_MINUS_SRC_ALPHA,[Cd]:n.ONE_MINUS_DST_COLOR,[Ad]:n.ONE_MINUS_DST_ALPHA,[Id]:n.CONSTANT_COLOR,[Ld]:n.ONE_MINUS_CONSTANT_COLOR,[Dd]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(B,ft,at,Pt,Tt,Ct,te,Se,Mt,Gt){if(B===Us){m===!0&&($t(n.BLEND),m=!1);return}if(m===!1&&(pt(n.BLEND),m=!0),B!==xd){if(B!==x||Gt!==C){if((M!==Fs||T!==Fs)&&(n.blendEquation(n.FUNC_ADD),M=Fs,T=Fs),Gt)switch(B){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFunc(n.ONE,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",B);break}else switch(B){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rh:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",B);break}A=null,S=null,y=null,v=null,b.set(0,0,0),D=0,x=B,C=Gt}return}Tt=Tt||ft,Ct=Ct||at,te=te||Pt,(ft!==M||Tt!==T)&&(n.blendEquationSeparate(ge[ft],ge[Tt]),M=ft,T=Tt),(at!==A||Pt!==S||Ct!==y||te!==v)&&(n.blendFuncSeparate(dt[at],dt[Pt],dt[Ct],dt[te]),A=at,S=Pt,y=Ct,v=te),(Se.equals(b)===!1||Mt!==D)&&(n.blendColor(Se.r,Se.g,Se.b,Mt),b.copy(Se),D=Mt),x=B,C=!1}function bt(B,ft){B.side===bn?$t(n.CULL_FACE):pt(n.CULL_FACE);let at=B.side===Dn;ft&&(at=!at),Wt(at),B.blending===_r&&B.transparent===!1?_t(Us):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pt=B.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){L!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),L=B)}function Nt(B){B!==pd?(pt(n.CULL_FACE),B!==k&&(B===ih?n.cullFace(n.BACK):B===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),k=B}function fe(B){B!==z&&(H&&n.lineWidth(B),z=B)}function ie(B,ft,at){B?(pt(n.POLYGON_OFFSET_FILL),(I!==ft||q!==at)&&(I=ft,q=at,o.getReversed()&&(ft=-ft,at=-at),n.polygonOffset(ft,at))):$t(n.POLYGON_OFFSET_FILL)}function Ee(B){B?pt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function Te(B){B===void 0&&(B=n.TEXTURE0+W-1),it!==B&&(n.activeTexture(B),it=B)}function Pe(B,ft,at){at===void 0&&(it===null?at=n.TEXTURE0+W-1:at=it);let Pt=lt[at];Pt===void 0&&(Pt={type:void 0,texture:void 0},lt[at]=Pt),(Pt.type!==B||Pt.texture!==ft)&&(it!==at&&(n.activeTexture(at),it=at),n.bindTexture(B,ft||Xt[B]),Pt.type=B,Pt.texture=ft)}function $(){let B=lt[it];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ze(){try{n.compressedTexImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function Et(){try{n.texSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function he(){try{n.texStorage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function N(){try{n.texStorage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function E(){try{n.texImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function tt(){try{n.texImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function yt(B){return p[B]!==void 0?p[B]:n.getParameter(B)}function mt(B,ft){p[B]!==ft&&(n.pixelStorei(B,ft),p[B]=ft)}function Rt(B){st.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function Ot(B){vt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function ht(B,ft){let at=c.get(ft);at===void 0&&(at=new WeakMap,c.set(ft,at));let Pt=at.get(B);Pt===void 0&&(Pt=n.getUniformBlockIndex(ft,B.name),n.uniformBlockBinding(ft,Pt,Pt),at.set(B,Pt))}function ut(B,ft,at){let Tt=c.get(ft).get(B);l[Tt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,at),l[Tt]=at)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},it=null,lt={},f={},l={},d=new WeakMap,u=[],_=null,m=!1,x=null,M=null,A=null,S=null,T=null,y=null,v=null,b=new Ue(0,0,0),D=0,C=!1,L=null,k=null,z=null,I=null,q=null,st.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:$t,bindFramebuffer:re,drawBuffers:Qt,useProgram:de,setBlending:_t,setMaterial:bt,setFlipSided:Wt,setCullFace:Nt,setLineWidth:fe,setPolygonOffset:ie,setScissorTest:Ee,activeTexture:Te,bindTexture:Pe,unbindTexture:$,compressedTexImage2D:Ze,compressedTexImage3D:xe,texImage2D:E,texImage3D:tt,pixelStorei:mt,getParameter:yt,updateUBOMapping:ht,uniformBlockBinding:ut,texStorage2D:he,texStorage3D:N,texSubImage2D:Ie,texSubImage3D:Et,compressedTexSubImage2D:Je,compressedTexSubImage3D:oe,scissor:Rt,viewport:Ot,reset:Lt}}function s_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,p=new Set,f,d=new WeakMap,u=new Set,_=new FinalizationRegistry(N=>u.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,E){return m?new OffscreenCanvas(N,E):Qr("canvas")}function M(N,E,tt){let yt=1,mt=he(N);if((mt.width>tt||mt.height>tt)&&(yt=tt/Math.max(mt.width,mt.height)),yt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Rt=Math.floor(yt*mt.width),Ot=Math.floor(yt*mt.height);f===void 0&&(f=x(Rt,Ot));let ht=E?x(Rt,Ot):f;return ht.width=Rt,ht.height=Ot,ht.getContext("2d").drawImage(N,0,0,Rt,Ot),ue("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Rt+"x"+Ot+")."),ht}else return"data"in N&&ue("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),N;return N}function A(N){return N.generateMipmaps}function S(N){n.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,E,tt,yt,mt,Rt=!1){if(N!==null){if(n[N]!==void 0)return n[N];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ot;yt&&(Ot=t.get("EXT_texture_norm16"),Ot||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=E;if(E===n.RED&&(tt===n.FLOAT&&(ht=n.R32F),tt===n.HALF_FLOAT&&(ht=n.R16F),tt===n.UNSIGNED_BYTE&&(ht=n.R8),tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.R16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.R16_SNORM_EXT)),E===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.R8UI),tt===n.UNSIGNED_SHORT&&(ht=n.R16UI),tt===n.UNSIGNED_INT&&(ht=n.R32UI),tt===n.BYTE&&(ht=n.R8I),tt===n.SHORT&&(ht=n.R16I),tt===n.INT&&(ht=n.R32I)),E===n.RG&&(tt===n.FLOAT&&(ht=n.RG32F),tt===n.HALF_FLOAT&&(ht=n.RG16F),tt===n.UNSIGNED_BYTE&&(ht=n.RG8),tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.RG16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RG8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RG16UI),tt===n.UNSIGNED_INT&&(ht=n.RG32UI),tt===n.BYTE&&(ht=n.RG8I),tt===n.SHORT&&(ht=n.RG16I),tt===n.INT&&(ht=n.RG32I)),E===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),tt===n.UNSIGNED_INT&&(ht=n.RGB32UI),tt===n.BYTE&&(ht=n.RGB8I),tt===n.SHORT&&(ht=n.RGB16I),tt===n.INT&&(ht=n.RGB32I)),E===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),tt===n.UNSIGNED_INT&&(ht=n.RGBA32UI),tt===n.BYTE&&(ht=n.RGBA8I),tt===n.SHORT&&(ht=n.RGBA16I),tt===n.INT&&(ht=n.RGBA32I)),E===n.RGB&&(tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGB16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),E===n.RGBA){let ut=Rt?Kr:Le.getTransfer(mt);tt===n.FLOAT&&(ht=n.RGBA32F),tt===n.HALF_FLOAT&&(ht=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(ht=ut===We?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGBA16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(N,E){let tt;return N?E===null||E===gi||E===Bs?tt=n.DEPTH24_STENCIL8:E===kn?tt=n.DEPTH32F_STENCIL8:E===Mr&&(tt=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gi||E===Bs?tt=n.DEPTH_COMPONENT24:E===kn?tt=n.DEPTH_COMPONENT32F:E===Mr&&(tt=n.DEPTH_COMPONENT16),tt}function b(N,E){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==$e&&N.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function D(N){let E=new WeakRef(N);i.get(N).__ref=E,u.add(E),_.register(N,E,E)}function C(N){let E=i.get(N).__ref;E!==void 0&&(u.delete(E),_.unregister(E))}function L(N){z(N.target)}function k(N){I(N.target)}function z(N){N.removeEventListener("dispose",L),C(N),W(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&p.delete(N)}function I(N){N.removeEventListener("dispose",k),C(N),ot(N)}function q(){for(let N of u){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):z(E))}u.clear(),p.clear()}function W(N){let E=i.get(N);if(E.__webglInit===void 0)return;let tt=N.source,yt=d.get(tt);if(yt){let mt=yt[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&H(N),Object.keys(yt).length===0&&d.delete(tt)}i.remove(N)}function H(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let tt=N.source,yt=d.get(tt);delete yt[E.__cacheKey],o.memory.textures--}function ot(N){let E=i.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let tt=N.depthTexture;if(tt&&tt.renderTarget===N&&z(tt),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let Rt=0;Rt<E.__webglFramebuffer[mt].length;Rt++)n.deleteFramebuffer(E.__webglFramebuffer[mt][Rt]);else n.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)n.deleteFramebuffer(E.__webglFramebuffer[mt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let yt=N.textures;for(let mt=0,Rt=yt.length;mt<Rt;mt++){let Ot=i.get(yt[mt]);Ot.__webglTexture&&(n.deleteTexture(Ot.__webglTexture),o.memory.textures--),i.remove(yt[mt])}i.remove(N)}let j=0;function it(){j=0}function lt(){return j}function wt(N){j=N}function Zt(){let N=j;return N>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,N}function st(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function vt(N,E){let tt=i.get(N);if(N.isVideoTexture&&Je(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&tt.__version!==N.version){let yt=N.image;if(yt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(tt,N,E);return}}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+E)}function St(N,E){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){bt(tt,N,E);return}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+E)}function Xt(N,E){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){bt(tt,N,E);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+E)}function pt(N,E){let tt=i.get(N);if(N.version>0&&tt.__version!==N.version){Wt(tt,N,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+E)}let $t={[Ca]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Pa]:n.MIRRORED_REPEAT},re={[$e]:n.NEAREST,[Od]:n.NEAREST_MIPMAP_NEAREST,[Mo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Qt={[Hd]:n.NEVER,[Ah]:n.ALWAYS,[Gd]:n.LESS,[Eh]:n.LEQUAL,[Vd]:n.EQUAL,[Th]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function de(N,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===ol||E.magFilter===Mo||E.magFilter===mi||E.minFilter===Mn||E.minFilter===ol||E.minFilter===Mo||E.minFilter===mi)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,$t[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,$t[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,$t[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,re[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$e||E.minFilter!==Mo&&E.minFilter!==mi||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ge(N,E){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L),D(E));let yt=E.source,mt=d.get(yt);mt===void 0&&(mt={},d.set(yt,mt));let Rt=st(E);if(Rt!==N.__cacheKey){mt[Rt]===void 0&&(mt[Rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),mt[Rt].usedTimes++;let Ot=mt[N.__cacheKey];Ot!==void 0&&(mt[N.__cacheKey].usedTimes--,Ot.usedTimes===0&&H(E)),N.__cacheKey=Rt,N.__webglTexture=mt[Rt].texture}return tt}function dt(N,E,tt){return Math.floor(Math.floor(N/tt)/E)}function _t(N,E,tt,yt){let Rt=N.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,tt,yt,E.data);else{Rt.sort((B,ft)=>B.start-ft.start);let Ot=0;for(let B=1;B<Rt.length;B++){let ft=Rt[Ot],at=Rt[B],Pt=ft.start+ft.count,Tt=dt(at.start,E.width,4),Ct=dt(ft.start,E.width,4);at.start<=Pt+1&&Tt===Ct&&dt(at.start+at.count-1,E.width,4)===Tt?ft.count=Math.max(ft.count,at.start+at.count-ft.start):(++Ot,Rt[Ot]=at)}Rt.length=Ot+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let B=0,ft=Rt.length;B<ft;B++){let at=Rt[B],Pt=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),Ct=Pt%E.width,te=Math.floor(Pt/E.width),Se=Tt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,te),e.texSubImage2D(n.TEXTURE_2D,0,Ct,te,Se,Mt,tt,yt,E.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function bt(N,E,tt){let yt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=n.TEXTURE_3D);let mt=ge(N,E),Rt=E.source;e.bindTexture(yt,N.__webglTexture,n.TEXTURE0+tt);let Ot=i.get(Rt);if(Rt.version!==Ot.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Mt=Le.getPrimaries(Le.workingColorSpace),Gt=E.colorSpace===Ki?null:Le.getPrimaries(E.colorSpace),ve=E.colorSpace===Ki||Mt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ut=M(E.image,!1,s.maxTextureSize);ut=oe(E,ut);let Lt=r.convert(E.format,E.colorSpace),B=r.convert(E.type),ft=y(E.internalFormat,Lt,B,E.normalized,E.colorSpace,E.isVideoTexture);de(yt,E);let at,Pt=E.mipmaps,Tt=E.isVideoTexture!==!0,Ct=Ot.__version===void 0||mt===!0,te=Rt.dataReady,Se=b(E,ut);if(E.isDepthTexture)ft=v(E.format===$i,E.type),Ct&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,ft,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Lt,B,null));else if(E.isDataTexture)if(Pt.length>0){Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Se,ft,Pt[0].width,Pt[0].height);for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)at=Pt[Mt],Tt?te&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,at.width,at.height,Lt,B,at.data):e.texImage2D(n.TEXTURE_2D,Mt,ft,at.width,at.height,0,Lt,B,at.data);E.generateMipmaps=!1}else Tt?(Ct&&e.texStorage2D(n.TEXTURE_2D,Se,ft,ut.width,ut.height),te&&_t(E,ut,Lt,B)):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Lt,B,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Tt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ft,Pt[0].width,Pt[0].height,ut.depth);for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)if(at=Pt[Mt],E.format!==$n)if(Lt!==null)if(Tt){if(te)if(E.layerUpdates.size>0){let ve=Oh(at.width,at.height,E.format,E.type);for(let Ht of E.layerUpdates){let Oe=at.data.subarray(Ht*ve/at.data.BYTES_PER_ELEMENT,(Ht+1)*ve/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ht,at.width,at.height,1,Lt,Oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,ut.depth,Lt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,ft,at.width,at.height,ut.depth,0,at.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?te&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,ut.depth,Lt,B,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,ft,at.width,at.height,ut.depth,0,Lt,B,at.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Se,ft,Pt[0].width,Pt[0].height);for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)at=Pt[Mt],E.format!==$n?Lt!==null?Tt?te&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,at.width,at.height,Lt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,ft,at.width,at.height,0,at.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?te&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,at.width,at.height,Lt,B,at.data):e.texImage2D(n.TEXTURE_2D,Mt,ft,at.width,at.height,0,Lt,B,at.data)}else if(E.isDataArrayTexture)if(Tt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ft,ut.width,ut.height,ut.depth),te)if(E.layerUpdates.size>0){let Mt=Oh(ut.width,ut.height,E.format,E.type);for(let Gt of E.layerUpdates){let ve=ut.data.subarray(Gt*Mt/ut.data.BYTES_PER_ELEMENT,(Gt+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,ut.width,ut.height,1,Lt,B,ve)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Lt,B,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,ut.width,ut.height,ut.depth,0,Lt,B,ut.data);else if(E.isData3DTexture)Tt?(Ct&&e.texStorage3D(n.TEXTURE_3D,Se,ft,ut.width,ut.height,ut.depth),te&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Lt,B,ut.data)):e.texImage3D(n.TEXTURE_3D,0,ft,ut.width,ut.height,ut.depth,0,Lt,B,ut.data);else if(E.isFramebufferTexture){if(Ct)if(Tt)e.texStorage2D(n.TEXTURE_2D,Se,ft,ut.width,ut.height);else{let Mt=ut.width,Gt=ut.height;for(let ve=0;ve<Se;ve++)e.texImage2D(n.TEXTURE_2D,ve,ft,Mt,Gt,0,Lt,B,null),Mt>>=1,Gt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ut.parentNode!==Mt){Mt.appendChild(ut),p.add(E),Mt.onpaint=Gt=>{let ve=Gt.changedElements;for(let Ht of p)ve.includes(Ht.image)&&(Ht.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let ve=n.RGBA,Ht=n.RGBA,Oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ve,Ht,Oe,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Tt&&Ct){let Mt=he(Pt[0]);e.texStorage2D(n.TEXTURE_2D,Se,ft,Mt.width,Mt.height)}for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)at=Pt[Mt],Tt?te&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Lt,B,at):e.texImage2D(n.TEXTURE_2D,Mt,ft,Lt,B,at);E.generateMipmaps=!1}else if(Tt){if(Ct){let Mt=he(ut);e.texStorage2D(n.TEXTURE_2D,Se,ft,Mt.width,Mt.height)}te&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,B,ut)}else e.texImage2D(n.TEXTURE_2D,0,ft,Lt,B,ut);A(E)&&E.mipmapsAutoUpdate===!0&&S(yt),Ot.__version=Rt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Wt(N,E,tt){if(E.image.length!==6)return;let yt=ge(N,E),mt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+tt);let Rt=i.get(mt);if(mt.version!==Rt.__version||yt===!0){e.activeTexture(n.TEXTURE0+tt);let Ot=Le.getPrimaries(Le.workingColorSpace),ht=E.colorSpace===Ki?null:Le.getPrimaries(E.colorSpace),ut=E.colorSpace===Ki||Ot===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,B=E.image[0]&&E.image[0].isDataTexture,ft=[];for(let Ht=0;Ht<6;Ht++)!Lt&&!B?ft[Ht]=M(E.image[Ht],!0,s.maxCubemapSize):ft[Ht]=B?E.image[Ht].image:E.image[Ht],ft[Ht]=oe(E,ft[Ht]);let at=ft[0],Pt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Ct=y(E.internalFormat,Pt,Tt,E.normalized,E.colorSpace),te=E.isVideoTexture!==!0,Se=Rt.__version===void 0||yt===!0,Mt=mt.dataReady,Gt=b(E,at);de(n.TEXTURE_CUBE_MAP,E);let ve;if(E.isDepthTexture){if(Ct=v(E.format===$i,E.type),Se)if(te)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,at.width,at.height,0,Pt,Tt,null)}else if(Lt){te&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,Ct,at.width,at.height);for(let Ht=0;Ht<6;Ht++){ve=ft[Ht].mipmaps;for(let Oe=0;Oe<ve.length;Oe++){let Be=ve[Oe];E.format!==$n?Pt!==null?te?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,0,0,Be.width,Be.height,Pt,Be.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,Ct,Be.width,Be.height,0,Be.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,0,0,Be.width,Be.height,Pt,Tt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,Ct,Be.width,Be.height,0,Pt,Tt,Be.data)}}}else{if(ve=E.mipmaps,te&&Se){ve.length>0&&Gt++;let Ht=he(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,Ct,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(B){te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,ft[Ht].width,ft[Ht].height,Pt,Tt,ft[Ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,ft[Ht].width,ft[Ht].height,0,Pt,Tt,ft[Ht].data);for(let Oe=0;Oe<ve.length;Oe++){let ci=ve[Oe].image[Ht].image;te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,0,0,ci.width,ci.height,Pt,Tt,ci.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,Ct,ci.width,ci.height,0,Pt,Tt,ci.data)}}else{te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Pt,Tt,ft[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,Pt,Tt,ft[Ht]);for(let Oe=0;Oe<ve.length;Oe++){let Be=ve[Oe];te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,0,0,Pt,Tt,Be.image[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,Ct,Pt,Tt,Be.image[Ht])}}}A(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Rt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Nt(N,E,tt,yt,mt,Rt){let Ot=r.convert(tt.format,tt.colorSpace),ht=r.convert(tt.type),ut=y(tt.internalFormat,Ot,ht,tt.normalized,tt.colorSpace),Lt=i.get(E),B=i.get(tt);if(B.__renderTarget=E,!Lt.__hasExternalTextures){let ft=Math.max(1,E.width>>Rt),at=Math.max(1,E.height>>Rt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Rt,ut,ft,at,E.depth,0,Ot,ht,null):e.texImage2D(mt,Rt,ut,ft,at,0,Ot,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,mt,B.__webglTexture,0,Ie(E)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,mt,B.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(N,E,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let yt=E.depthTexture,mt=yt&&yt.isDepthTexture?yt.type:null,Rt=v(E.stencilBuffer,mt),Ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(E),Rt,E.width,E.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(E),Rt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,N)}else{let yt=E.textures;for(let mt=0;mt<yt.length;mt++){let Rt=yt[mt],Ot=r.convert(Rt.format,Rt.colorSpace),ht=r.convert(Rt.type),ut=y(Rt.internalFormat,Ot,ht,Rt.normalized,Rt.colorSpace);Et(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(E),ut,E.width,E.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(E),ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ut,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(N,E,tt){let yt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(E.depthTexture);mt.__renderTarget=E;let Rt=yt?E.depthTexture.image[0]:E.depthTexture.image;(!mt.__webglTexture||Rt.width!==E.width||Rt.height!==E.height)&&(Rt.width=E.width,Rt.height=E.height,E.depthTexture.needsUpdate=!0),yt?pt(E.depthTexture,0):vt(E.depthTexture,0);let Ot=mt.__webglTexture,ht=Ie(E),ut=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Lt=E.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xi)Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,ut,Ot,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,ut,Ot,0);else if(E.depthTexture.format===$i)Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,ut,Ot,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,ut,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(N){let E=i.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let yt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),yt){let mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,yt.removeEventListener("dispose",mt)};yt.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=yt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(tt)for(let yt=0;yt<6;yt++)ie(E.__webglFramebuffer[yt],N,yt);else N.texture.mipmaps.length>0?ie(E.__webglFramebuffer[0],N,0):ie(E.__webglFramebuffer,N,0);else if(tt){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]===void 0)E.__webglDepthbuffer[yt]=n.createRenderbuffer(),fe(E.__webglDepthbuffer[yt],N,!1);else{let mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Rt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),fe(E.__webglDepthbuffer,N,!1);else{let mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(N,E,tt){let yt=i.get(N);E!==void 0&&Nt(yt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Ee(N)}function Pe(N){let E=N.texture,tt=i.get(N),yt=i.get(E);N.addEventListener("dispose",k),D(N);let mt=N.textures,Rt=N.isWebGLCubeRenderTarget===!0,Ot=mt.length>1;if(Ot||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=E.version,o.memory.textures++),Rt){tt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0){tt.__webglFramebuffer[ht]=[];for(let ut=0;ut<E.mipmaps.length;ut++)tt.__webglFramebuffer[ht][ut]=n.createFramebuffer()}else tt.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)tt.__webglFramebuffer[ht]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let ht=0,ut=mt.length;ht<ut;ht++){let Lt=i.get(mt[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Et(N)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let ut=mt[ht];tt.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let Lt=r.convert(ut.format,ut.colorSpace),B=r.convert(ut.type),ft=y(ut.internalFormat,Lt,B,ut.normalized,ut.colorSpace,N.isXRRenderTarget===!0),at=Ie(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ft,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(tt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),de(n.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)Nt(tt.__webglFramebuffer[ht][ut],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else Nt(tt.__webglFramebuffer[ht],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);A(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ht=0,ut=mt.length;ht<ut;ht++){let Lt=mt[ht],B=i.get(Lt),ft=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ft=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,B.__webglTexture),de(ft,Lt),Nt(tt.__webglFramebuffer,N,Lt,n.COLOR_ATTACHMENT0+ht,ft,0),A(Lt)&&S(ft)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ht=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),de(ht,E),E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)Nt(tt.__webglFramebuffer[ut],N,E,n.COLOR_ATTACHMENT0,ht,ut);else Nt(tt.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,ht,0);A(E)?S(ht):E.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ee(N)}function $(N){let E=N.textures;for(let tt=0,yt=E.length;tt<yt;tt++){let mt=E[tt];if(A(mt)&&mt.mipmapsAutoUpdate===!0){let Rt=T(N),Ot=i.get(mt).__webglTexture;e.bindTexture(Rt,Ot),S(Rt),e.unbindTexture()}}}let Ze=[];function xe(N){if(N.samples>0){if(Et(N)===!1){let E=N.textures,tt=N.width,yt=N.height,mt=n.COLOR_BUFFER_BIT,Rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(N),ht=E.length>1;if(ht)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Lt]);let B=i.get(E[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,tt,yt,0,0,tt,yt,mt,n.NEAREST),l===!0&&(Ze.length=0,Ze.push(n.COLOR_ATTACHMENT0+Lt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ze.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Lt]);let B=i.get(E[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ie(N){return Math.min(s.maxSamples,N.samples)}function Et(N){let E=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Je(N){let E=o.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function oe(N,E){let tt=N.colorSpace,yt=N.format,mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==Rs&&tt!==Ki&&(Le.getTransfer(tt)===We?(yt!==$n||mt!==An)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",tt)),E}function he(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=it,this.getTextureUnits=lt,this.setTextureUnits=wt,this.setTexture2D=vt,this.setTexture2DArray=St,this.setTexture3D=Xt,this.setTextureCube=pt,this.rebindTextures=Te,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Et,this.dispose=q}function r_(n,t){function e(i,s=Ki){let r,o=Le.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return n.BYTE;if(i===_h)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===bh)return n.ALPHA;if(i===Sh)return n.RGB;if(i===$n)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===hl)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===dl)return n.RG_INTEGER;if(i===fl)return n.RGBA_INTEGER;if(i===bo||i===So||i===wo||i===Eo)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===_l||i===yl||i===Ml||i===bl||i===To||i===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===_l)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===To)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===kl||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Gl||i===Ao||i===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,d=null,u=null,_=typeof XRWebGLBinding<"u",m=new Kh,x={},M=e.getContextAttributes(),A=null,S=null,T=[],y=[],v=new zt,b=null,D=null,C=new Pn;C.viewport=new Qe;let L=new Pn;L.viewport=new Qe;let k=[C,L],z=new nl,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=T[st];return vt===void 0&&(vt=new hr,T[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=T[st];return vt===void 0&&(vt=new hr,T[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=T[st];return vt===void 0&&(vt=new hr,T[st]=vt),vt.getHandSpace()};function W(st){let vt=y.indexOf(st.inputSource);if(vt===-1)return;let St=T[vt];St!==void 0&&(St.update(st.inputSource,st.frame,c||o),St.dispatchEvent({type:st.type,data:st.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ot);for(let st=0;st<T.length;st++){let vt=y[st];vt!==null&&(y[st]=null,T[st].disconnect(vt))}I=null,q=null,m.reset();for(let st in x)delete x[st];if(t.setRenderTarget(A),d=null,f=null,p=null,s=null,S=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),D!==null){let st=D.camera;st.fov=D.fov,st.zoom=D.zoom,st.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Xt=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?$i:Xi,Xt=M.stencil?Bs:gi);let $t={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new fn(f.textureWidth,f.textureHeight,{format:$n,type:An,depthTexture:new Zi(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new fn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:An,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(st){for(let vt=0;vt<st.removed.length;vt++){let St=st.removed[vt],Xt=y.indexOf(St);Xt>=0&&(y[Xt]=null,T[Xt].disconnect(St))}for(let vt=0;vt<st.added.length;vt++){let St=st.added[vt],Xt=y.indexOf(St);if(Xt===-1){for(let $t=0;$t<T.length;$t++)if($t>=y.length){y.push(St),Xt=$t;break}else if(y[$t]===null){y[$t]=St,Xt=$t;break}if(Xt===-1)break}let pt=T[Xt];pt&&pt.connect(St)}}function j(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,St=st.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),z.near=L.near=C.near=vt,z.far=L.far=C.far=St,(I!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,q=z.far),z.layers.mask=st.layers.mask|6,C.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Xt=st.parent,pt=z.cameras;j(z,Xt);for(let $t=0;$t<pt.length;$t++)j(pt[$t],Xt);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&st.isPerspectiveCamera&&(D={camera:st,fov:st.fov,zoom:st.zoom}),it(st,z,Xt)};function it(st,vt,St){St===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(St.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=lr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(st){return x[st]};let lt=null;function wt(st,vt){if(h=vt.getViewerPose(c||o),u=vt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Xt=!1;St.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let Qt=0;Qt<St.length;Qt++){let de=St[Qt],ge=null;if(d!==null)ge=d.getViewport(de);else{let _t=p.getViewSubImage(f,de);ge=_t.viewport,Qt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let dt=k[Qt];dt===void 0&&(dt=new Pn,dt.layers.enable(Qt),dt.viewport=new Qe,k[Qt]=dt),dt.matrix.fromArray(de.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(de.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ge.x,ge.y,ge.width,ge.height),Qt===0&&(z.matrix.copy(dt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Qt=p.getDepthInformation(St[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),p=i.getBinding();for(let Qt=0;Qt<St.length;Qt++){let de=St[Qt].camera;if(de){let ge=x[de];ge||(ge=new ao,x[de]=ge);let dt=p.getCameraImage(de);ge.sourceTexture=dt}}}}for(let St=0;St<T.length;St++){let Xt=y[St],pt=T[St];Xt!==null&&pt!==void 0&&pt.update(Xt,vt,c||o)}lt&&lt(st,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),u=null}let Zt=new Cf;Zt.setAnimationLoop(wt),this.setAnimationLoop=function(st){lt=st},this.dispose=function(){}}},l_=new we,kf=new Me;kf.set(-1,0,0,0,1,0,0,0,1);function c_(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Nh(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,A,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),p(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),u(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,A):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),A=M.envMap,S=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=A*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function p(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function h_(n,t,e,i){let s={},r={};function o(M,A){let S=A.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,A){let S=s[M.id];S===void 0&&(u(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let T=A.program;i.updateUBOMapping(M,T);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let A=n.createBuffer(),S=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],S=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,v=S.length;y<v;y++){let b=S[y];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],y,D,T);else h(b,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,A,S,T){if(f(M,A,S,T)===!0){let y=M.__offset,v=M.value;if(Array.isArray(v)){let b=0;for(let D=0;D<v.length;D++){let C=v[D],L=_(C,!0);p(C,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function p(M,A,S){typeof M=="number"||typeof M=="boolean"?A[S]=M:M.isMatrix3?(A[S]=M.elements[0],A[S+1]=M.elements[1],A[S+2]=M.elements[2],A[S+3]=0,A[S+4]=M.elements[3],A[S+5]=M.elements[4],A[S+6]=M.elements[5],A[S+7]=0,A[S+8]=M.elements[6],A[S+9]=M.elements[7],A[S+10]=M.elements[8],A[S+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-S),S):M.toArray(A,S)}function f(M,A,S,T){let y=M.value,v=A+"_"+S;if(Array.isArray(y)){T[v]===void 0&&(T[v]=[]);let b=T[v],D=!1;for(let C=0;C<y.length;C++)d(y[C],b,C)===!0&&(D=!0);return D}return d(y,T,v)}function d(M,A,S){if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:ArrayBuffer.isView(M)?A[S]=M.slice():A[S]=M.clone(),!0;{let T=A[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return A[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function u(M){let A=M.uniforms,S=0,T=16;for(let v=0,b=A.length;v<b;v++){let D=Array.isArray(A[v])?A[v]:[A[v]];for(let C=0,L=D.length;C<L;C++){let k=D[C],z=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(A[v])||Array.isArray(k.value),q=S;for(let H=0,ot=z.length;H<ot;H++){let j=z[H],it=_(j,I),lt=S%T,wt=lt%it.boundary,Zt=lt+wt;S+=wt,Zt!==0&&T-Zt<it.storage&&(S+=T-Zt),H===0&&(q=S),S+=it.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((S-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let y=S%T;return y>0&&(S+=T-y),M.__size=S,M.__cache={},this}function _(M,A){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let A=M.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function d_(){return Ci===null&&(Ci=new qi(u_,16,16,ms,Nn),Ci.name="DFG_LUT",Ci.minFilter=Mn,Ci.magFilter=Mn,Ci.wrapS=Ei,Ci.wrapT=Ei,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Zl=class{constructor(t={}){let{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=An}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let _=d,m=new Set([fl,dl,ul]),x=new Set([An,gi,Mr,Bs,ll,cl]),M=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,y=null,v=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,k=null,z=null,I=null,q=null;this._outputColorSpace=Yn;let W=0,H=0,ot=null,j=-1,it=null,lt=new Qe,wt=new Qe,Zt=null,st=new Ue(0),vt=0,St=e.width,Xt=e.height,pt=1,$t=null,re=null,Qt=new Qe(0,0,St,Xt),de=new Qe(0,0,St,Xt),ge=!1,dt=new Ps,_t=new Fa,bt=!1,Wt=!1,Nt=new we,fe=new V,ie=new Qe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Pe(){return ot===null?pt:1}let $=i;function Ze(R,X){return e.getContext(R,X)}let xe,Ie,Et,Je,oe,he,N,E,tt,yt,mt,Rt,Ot,ht,ut,Lt,B,ft,at,Pt,Tt,Ct,te;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),$===null){let X="webgl2";if($=Ze(X,R),$===null)throw Ze(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(R){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),pe("WebGLRenderer: "+R.message),R}function Se(){xe=new Sx($),xe.init(),Tt=new r_($,xe),Ie=new dx($,xe,t,Tt),Et=new i_($,xe),Ie.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),z=$.createFramebuffer(),I=$.createFramebuffer(),q=$.createFramebuffer(),Je=new Tx($),oe=new Vv,he=new s_($,xe,Et,oe,Ie,Tt,Je),N=new bx(C),E=new Rm($),Ct=new hx($,E),tt=new wx($,E,Je,Ct),yt=new Rx($,tt,E,Ct,Je),ft=new Ax($,Ie,he),ut=new fx(oe),mt=new Gv(C,N,xe,Ie,Ct,ut),Rt=new c_(C,oe),Ot=new Xv,ht=new Kv(xe),B=new cx(C,N,Et,yt,u,l),Lt=new n_(C,yt,Ie),te=new h_($,Je,Ie,Et),at=new ux($,xe,Je),Pt=new Ex($,xe,Je),Je.programs=mt.programs,C.capabilities=Ie,C.extensions=xe,C.properties=oe,C.renderLists=Ot,C.shadowMap=Lt,C.state=Et,C.info=Je}_!==An&&(D=new Px(_,e.width,e.height,a,s,r));let Mt=new jh(C,$);this.xr=Mt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(R){R!==void 0&&(pt=R,this.setSize(St,Xt,!1))},this.getSize=function(R){return R.set(St,Xt)},this.setSize=function(R,X,rt=!0){if(Mt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,Xt=X,e.width=Math.floor(R*pt),e.height=Math.floor(X*pt),rt===!0&&(e.style.width=R+"px",e.style.height=X+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(St*pt,Xt*pt).floor()},this.setDrawingBufferSize=function(R,X,rt){St=R,Xt=X,pt=rt,e.width=Math.floor(R*rt),e.height=Math.floor(X*rt),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(_===An){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(lt)},this.getViewport=function(R){return R.copy(Qt)},this.setViewport=function(R,X,rt,Q){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,X,rt,Q),Et.viewport(lt.copy(Qt).multiplyScalar(Pe()).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,X,rt,Q){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,X,rt,Q),Et.scissor(wt.copy(de).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){Et.setScissorTest(ge=R)},this.setOpaqueSort=function(R){$t=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,rt=!0){let Q=0;if(R){let et=!1;if(ot!==null){let It=ot.texture.format;et=m.has(It)}if(et){let It=ot.texture.type,Kt=x.has(It),Dt=B.getClearColor(),qt=B.getClearAlpha(),ne=Dt.r,ye=Dt.g,P=Dt.b;Kt?(M[0]=ne,M[1]=ye,M[2]=P,M[3]=qt,$.clearBufferuiv($.COLOR,0,M)):(A[0]=ne,A[1]=ye,A[2]=P,A[3]=qt,$.clearBufferiv($.COLOR,0,A))}else Q|=$.COLOR_BUFFER_BIT}X&&(Q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&$.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),B.dispose(),Ot.dispose(),ht.dispose(),he.dispose(),oe.dispose(),N.dispose(),yt.dispose(),tt.dispose(),Ct.dispose(),te.dispose(),mt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Mi),Mt.removeEventListener("sessionend",Ui),bi.stop()};function Gt(R){R.preventDefault(),Ch("WebGLRenderer: Context Lost."),L=!0}function ve(){Ch("WebGLRenderer: Context Restored."),L=!1;let R=Je.autoReset,X=Lt.enabled,rt=Lt.autoUpdate,Q=Lt.needsUpdate,et=Lt.type;Se(),Je.autoReset=R,Lt.enabled=X,Lt.autoUpdate=rt,Lt.needsUpdate=Q,Lt.type=et}function Ht(R){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Oe(R){let X=R.target;X.removeEventListener("dispose",Oe),Be(X)}function Be(R){ci(R),oe.remove(R)}function ci(R){let X=oe.get(R).programs;X!==void 0&&(X.forEach(function(rt){mt.releaseProgram(rt)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,rt,Q,et,It){X===null&&(X=Ee);let Kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Dt=On(R,X,rt,Q,et);Et.setMaterial(Q,Kt);let qt=rt.index,ne=1;if(Q.wireframe===!0){if(qt=tt.getWireframeAttribute(rt),qt===void 0)return;ne=2}let ye=rt.drawRange,P=rt.attributes.position,U=ye.start*ne,G=(ye.start+ye.count)*ne;It!==null&&(U=Math.max(U,It.start*ne),G=Math.min(G,(It.start+It.count)*ne)),qt!==null?(U=Math.max(U,0),G=Math.min(G,qt.count)):P!=null&&(U=Math.max(U,0),G=Math.min(G,P.count));let F=G-U;if(F<0||F===1/0)return;Ct.setup(et,Q,Dt,rt,qt);let w,Z=at;if(qt!==null&&(w=E.get(qt),Z=Pt,Z.setIndex(w)),et.isMesh)Q.wireframe===!0?(Et.setLineWidth(Q.wireframeLinewidth*Pe()),Z.setMode($.LINES)):Z.setMode($.TRIANGLES);else if(et.isLine){let K=Q.linewidth;K===void 0&&(K=1),Et.setLineWidth(K*Pe()),et.isLineSegments?Z.setMode($.LINES):et.isLineLoop?Z.setMode($.LINE_LOOP):Z.setMode($.LINE_STRIP)}else et.isPoints?Z.setMode($.POINTS):et.isSprite&&Z.setMode($.TRIANGLES);if(et.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Z.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let K=et._multiDrawStarts,Y=et._multiDrawCounts,ct=et._multiDrawCount,nt=qt?E.get(qt).bytesPerElement:1,gt=oe.get(Q).currentProgram.getUniforms();for(let At=0;At<ct;At++)gt.setValue($,"_gl_DrawID",At),Z.render(K[At]/nt,Y[At])}else if(et.isInstancedMesh)Z.renderInstances(U,F,et.count);else if(rt.isInstancedBufferGeometry){let K=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Y=Math.min(rt.instanceCount,K);Z.renderInstances(U,F,Y)}else Z.render(U,F)};function Ir(R,X,rt,Q){k!==null&&R.isNodeMaterial&&k.setObject(Q,R),bt===!0&&ut.setState(R,rt,!1),R.transparent===!0&&R.side===bn&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,Oi(R,X,Q),R.side=ps,R.needsUpdate=!0,Oi(R,X,Q),R.side=bn):Oi(R,X,Q)}this.compile=function(R,X,rt=null){rt===null&&(rt=R),k!==null&&k.renderStart(R,X,rt),y=ht.get(rt),y.init(X),b.push(y),rt.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),R!==rt&&R.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),y.setupLights(),k!==null&&k.updateLights(y.state.lightsArray),Wt=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Wt),bt===!0&&ut.setGlobalState(this.clippingPlanes,X),k!==null&&Lt.render(y.state.shadowsArray,rt,X);let Q=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Kt=0;Kt<It.length;Kt++){let Dt=It[Kt];Ir(Dt,rt,X,et),Q.add(Dt)}else Ir(It,rt,X,et),Q.add(It)}),y=b.pop(),k!==null&&k.renderEnd(),Q},this.compileAsync=function(R,X,rt=null){let Q=this.compile(R,X,rt);return new Promise(et=>{function It(){if(Q.forEach(function(Kt){let qt=oe.get(Kt).currentProgram;(qt===void 0||qt.isReady())&&Q.delete(Kt)}),Q.size===0){et(R);return}setTimeout(It,10)}xe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ms=null;function _e(R){Ms&&Ms(R)}function Mi(){bi.stop()}function Ui(){bi.start()}let bi=new Cf;bi.setAnimationLoop(_e),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(R){Ms=R,Mt.setAnimationLoop(R),R===null?bi.stop():bi.start()},Mt.addEventListener("sessionstart",Mi),Mt.addEventListener("sessionend",Ui),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(R,X);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,Q=D!==null&&(ot===null||rt)&&D.begin(C,ot);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,X,ot),y=ht.get(R,b.length),y.init(X),y.state.textureUnits=he.getTextureUnits(),b.push(y),Nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?_t.setFromArrayCamera(X):dt.setFromProjectionMatrix(Nt,ni,X.reversedDepth),Wt=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Wt),T=Ot.get(R,v.length),T.init(),v.push(T),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Kt=C.xr.getDepthSensingMesh();Kt!==null&&Fi(Kt,X,-1/0,C.sortObjects)}Fi(R,X,0,C.sortObjects),T.finish(),k!==null&&k.updateLights(y.state.lightsArray),C.sortObjects===!0&&T.sort($t,re),Te=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Te&&B.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ut.beginShadows();let et=y.state.shadowsArray;if(Lt.render(et,R,X),bt===!0&&ut.endShadows(),(Q&&D.hasRenderPass())===!1){let Kt=T.opaque,Dt=T.transmissive;if(y.setupLights(),X.isArrayCamera){let qt=X.cameras;if(Dt.length>0)for(let ne=0,ye=qt.length;ne<ye;ne++){let P=qt[ne];es(Kt,Dt,R,P)}Te&&B.render(R);for(let ne=0,ye=qt.length;ne<ye;ne++){let P=qt[ne];Lr(T,R,P,P.viewport)}}else Dt.length>0&&es(Kt,Dt,R,X),Te&&B.render(R),Lr(T,R,X)}ot!==null&&H===0&&(he.updateMultisampleRenderTarget(ot),he.updateRenderTargetMipmap(ot)),Q&&D.end(C),R.isScene===!0&&R.onAfterRender(C,R,X),Ct.resetDefaultState(),j=-1,it=null,b.pop(),b.length>0?(y=b[b.length-1],he.setTextureUnits(y.state.textureUnits),bt===!0&&ut.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,k!==null&&k.renderEnd()};function Fi(R,X,rt,Q){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Kt=X.isArrayCamera?_t:dt;if(!R.frustumCulled||R.intersectsFrustum(Kt)){Q&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);let Dt=yt.update(R),qt=R.material;qt.visible&&T.push(R,Dt,qt,rt,ie.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let Kt=X.isArrayCamera?_t:dt;if(!R.frustumCulled||R.intersectsFrustum(Kt)){let Dt=yt.update(R),qt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ie.copy(Dt.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(qt)){let ne=Dt.groups;for(let ye=0,P=ne.length;ye<P;ye++){let U=ne[ye],G=qt[U.materialIndex];G&&G.visible&&T.push(R,Dt,G,rt,ie.z,U,X)}}else qt.visible&&T.push(R,Dt,qt,rt,ie.z,null,X)}}}let It=R.children;for(let Kt=0,Dt=It.length;Kt<Dt;Kt++)Fi(It[Kt],X,rt,Q)}function Lr(R,X,rt,Q){let{opaque:et,transmissive:It,transparent:Kt}=R;y.setupLightsView(rt),bt===!0&&ut.setGlobalState(C.clippingPlanes,rt),Q&&Et.viewport(lt.copy(Q)),et.length>0&&ns(et,X,rt),It.length>0&&ns(It,X,rt),Kt.length>0&&ns(Kt,X,rt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function es(R,X,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Q.id]===void 0){let U=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Q.id]=new fn(1,1,{generateMipmaps:!0,type:U?Nn:An,minFilter:mi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let It=y.state.transmissionRenderTarget[Q.id],Kt=Q.viewport||lt;It.setSize(Kt.z*C.transmissionResolutionScale,Kt.w*C.transmissionResolutionScale);let Dt=C.getRenderTarget(),qt=C.getActiveCubeFace(),ne=C.getActiveMipmapLevel();C.setRenderTarget(It),C.getClearColor(st),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),Te&&B.render(rt);let ye=C.toneMapping;C.toneMapping=Ri;let P=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),y.setupLightsView(Q),bt===!0&&ut.setGlobalState(C.clippingPlanes,Q),ns(R,rt,Q),he.updateMultisampleRenderTarget(It),he.updateRenderTargetMipmap(It),xe.has("WEBGL_multisampled_render_to_texture")===!1){let U=!1;for(let G=0,F=X.length;G<F;G++){let w=X[G],{object:Z,geometry:K,material:Y,group:ct}=w;if(Y.side===bn&&Z.layers.test(Q.layers)){let nt=Y.side;Y.side=Dn,Y.needsUpdate=!0,Dr(Z,rt,Q,K,Y,ct),Y.side=nt,Y.needsUpdate=!0,U=!0}}U===!0&&(he.updateMultisampleRenderTarget(It),he.updateRenderTargetMipmap(It))}C.setRenderTarget(Dt,qt,ne),C.setClearColor(st,vt),P!==void 0&&(Q.viewport=P),C.toneMapping=ye}function ns(R,X,rt){let Q=X.isScene===!0?X.overrideMaterial:null;for(let et=0,It=R.length;et<It;et++){let Kt=R[et],{object:Dt,geometry:qt,group:ne}=Kt,ye=Kt.material;ye.allowOverride===!0&&Q!==null&&(ye=Q),Dt.layers.test(rt.layers)&&Dr(Dt,X,rt,qt,ye,ne)}}function Dr(R,X,rt,Q,et,It){k!==null&&et.isNodeMaterial&&k.setObject(R,et),R.onBeforeRender(C,X,rt,Q,et,It),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(C,X,rt,Q,R,It),et.transparent===!0&&et.side===bn&&et.forceSinglePass===!1?(et.side=Dn,et.needsUpdate=!0,C.renderBufferDirect(rt,X,Q,et,R,It),et.side=ps,et.needsUpdate=!0,C.renderBufferDirect(rt,X,Q,et,R,It),et.side=bn):C.renderBufferDirect(rt,X,Q,et,R,It),R.onAfterRender(C,X,rt,Q,et,It)}function bs(R){let X=0;for(let rt of R)rt.texture!==null&&X++;return X}function Oi(R,X,rt){X.isScene!==!0&&(X=Ee);let Q=oe.get(R),et=y.state.lights,It=y.state.shadowsArray,Kt=et.state.version,Dt=mt.getParameters(R,et.state,It,X,rt,y.state.lightProbeGridArray),qt=mt.getProgramCacheKey(Dt),ne=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=N.get(R.envMap||Q.environment,ye),Q.envMapRotation=Q.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",Oe),ne=new Map,Q.programs=ne,Q.programVariants=new Map);let P=ne.get(qt);if(P!==void 0){if(Q.currentProgram===P&&Q.lightsStateVersion===Kt)return Si(R,Dt),P}else Dt.uniforms=mt.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,rt,Dt),R.onBeforeCompile(Dt,C),P=mt.acquireProgram(Dt,qt),ne.set(qt,P),Q.uniforms=Dt.uniforms;let U=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(U.clippingPlanes=ut.uniform),Si(R,Dt),Q.needsLights=Sc(R),Q.lightsStateVersion=Kt,Q.needsLights&&(U.ambientLightColor.value=et.state.ambient,U.lightProbe.value=et.state.probe,U.sunLights.value=et.state.sun,U.sunLightShadows.value=et.state.sunShadow,U.directionalLights.value=et.state.directional,U.directionalLightShadows.value=et.state.directionalShadow,U.spotLights.value=et.state.spot,U.spotLightShadows.value=et.state.spotShadow,U.rectAreaLights.value=et.state.rectArea,U.ltc_1.value=et.state.rectAreaLTC1,U.ltc_2.value=et.state.rectAreaLTC2,U.pointLights.value=et.state.point,U.pointLightShadows.value=et.state.pointShadow,U.hemisphereLights.value=et.state.hemi,U.sunShadowMatrix.value=et.state.sunShadowMatrix,U.sunShadowCascade.value=et.state.sunShadowCascade,U.directionalShadowMatrix.value=et.state.directionalShadowMatrix,U.spotLightMatrix.value=et.state.spotLightMatrix,U.spotLightMap.value=et.state.spotLightMap,U.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=bs(y.state.lightProbeGridArray),Q.currentProgram=P,Q.uniformsList=null,P}function Nr(R,X,rt,Q,et){let It=oe.get(R),Kt=It.currentProgram.id+","+Q+","+et,Dt=It.programVariants.get(Kt);return Dt===void 0?(Dt=Oi(R,X,rt),It.programVariants.set(Kt,Dt)):(It.currentProgram=Dt,It.uniformsList=null,It.outputColorSpace=Q,It.toneMapping=et),Dt}function Ws(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Sr.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Si(R,X){let rt=oe.get(R);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function On(R,X,rt,Q,et){X.isScene!==!0&&(X=Ee),he.resetTextureUnits();let It=X.fog,Kt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Dt=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Le.workingColorSpace,qt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ne=N.get(Q.envMap||Kt,qt),ye=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,P=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),U=!!rt.morphAttributes.position,G=!!rt.morphAttributes.normal,F=!!rt.morphAttributes.color,w=Ri;Q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(w=C.toneMapping);let Z=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,K=Z!==void 0?Z.length:0,Y=oe.get(Q),ct=y.state.lights;if(bt===!0&&(Wt===!0||R!==it)){let kt=R===it&&Q.id===j;ut.setState(Q,R,kt)}let nt=!1,gt=!1;Q.version===Y.__version?Y.needsLights&&Y.lightsStateVersion!==ct.state.version||et.isBatchedMesh&&Y.batching===!1||!et.isBatchedMesh&&Y.batching===!0||et.isBatchedMesh&&Y.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Y.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Y.instancing===!1||!et.isInstancedMesh&&Y.instancing===!0||et.isSkinnedMesh&&Y.skinning===!1||!et.isSkinnedMesh&&Y.skinning===!0||et.isInstancedMesh&&Y.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Y.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Y.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Y.instancingMorph===!1&&et.morphTexture!==null||Y.envMap!==ne||Q.fog===!0&&Y.fog!==It||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==ut.numPlanes||Y.numIntersection!==ut.numIntersection)||Y.vertexAlphas!==ye||Y.vertexTangents!==P||Y.morphTargets!==U||Y.morphNormals!==G||Y.morphColors!==F||Y.morphTargetsCount!==K||Y.numLightProbeGrids!==bs(y.state.lightProbeGridArray)?nt=!0:(Y.outputColorSpace!==Dt||Y.toneMapping!==w)&&(gt=!0):(nt=!0,Y.__version=Q.version);let At=Y.currentProgram;(nt===!0||gt===!0)&&(At=gt===!0?Nr(Q,X,et,Dt,w):Oi(Q,X,et),k&&Q.isNodeMaterial&&k.onUpdateProgram(Q,At,Y));let Ut=!1,jt=!1,le=!1,Bt=At.getUniforms(),ae=Y.uniforms;if(Et.useProgram(At.program)&&(Ut=!0,jt=!0,le=!0),Q.id!==j&&(j=Q.id,jt=!0),Ut||it!==R){Et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Bt.setValue($,"projectionMatrix",R.projectionMatrix),Bt.setValue($,"viewMatrix",R.matrixWorldInverse);let ce=Bt.map.cameraPosition;ce!==void 0&&ce.setValue($,fe.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&Bt.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Bt.setValue($,"isOrthographic",R.isOrthographicCamera===!0),it!==R&&(it=R,jt=!0,le=!0)}if(Y.needsLights&&(ct.state.sunShadowMap.length>0&&Bt.setValue($,"sunShadowMap",ct.state.sunShadowMap,he),ct.state.directionalShadowMap.length>0&&Bt.setValue($,"directionalShadowMap",ct.state.directionalShadowMap,he),ct.state.spotShadowMap.length>0&&Bt.setValue($,"spotShadowMap",ct.state.spotShadowMap,he),ct.state.pointShadowMap.length>0&&Bt.setValue($,"pointShadowMap",ct.state.pointShadowMap,he)),et.isSkinnedMesh){Bt.setOptional($,et,"bindMatrix"),Bt.setOptional($,et,"bindMatrixInverse");let kt=et.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Bt.setValue($,"boneTexture",kt.boneTexture,he))}et.isBatchedMesh&&(Bt.setOptional($,et,"batchingTexture"),Bt.setValue($,"batchingTexture",et._matricesTexture,he),Bt.setOptional($,et,"batchingIdTexture"),Bt.setValue($,"batchingIdTexture",et._indirectTexture,he),Bt.setOptional($,et,"batchingColorTexture"),et._colorsTexture!==null&&Bt.setValue($,"batchingColorTexture",et._colorsTexture,he));let ee=rt.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ft.update(et,rt,At),(jt||Y.receiveShadow!==et.receiveShadow)&&(Y.receiveShadow=et.receiveShadow,Bt.setValue($,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(ae.envMapIntensity.value=X.environmentIntensity),ae.dfgLUT!==void 0&&(ae.dfgLUT.value=d_()),jt){if(Bt.setValue($,"toneMappingExposure",C.toneMappingExposure),Y.needsLights&&dn(ae,le),It&&Q.fog===!0&&Rt.refreshFogUniforms(ae,It),Rt.refreshMaterialUniforms(ae,Q,pt,Xt,y.state.transmissionRenderTarget[R.id]),Y.needsLights&&Y.numLightProbeGrids>0){let kt=S,ce=0;for(let Jt of y.state.lightProbeGridArray)Jt.texture!==null&&(kt.textures[ce]=Jt.texture,kt.min[ce]=Jt.boundingBox.min,kt.max[ce]=Jt.boundingBox.max,kt.resolution[ce]=Jt.resolution,ce++);for(let Jt in kt)kt[Jt].length=ce;ae.probesSH.value=kt.textures,ae.probesMin.value=kt.min,ae.probesMax.value=kt.max,ae.probesResolution.value=kt.resolution}Sr.upload($,Ws(Y),ae,he)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Sr.upload($,Ws(Y),ae,he),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Bt.setValue($,"center",et.center),Bt.setValue($,"modelViewMatrix",et.modelViewMatrix),Bt.setValue($,"normalMatrix",et.normalMatrix),Bt.setValue($,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let kt=Q.uniformsGroups;for(let ce=0,Jt=kt.length;ce<Jt;ce++){let Ne=kt[ce];te.update(Ne,At),te.bind(Ne,At)}}return At}function dn(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Sc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(R,X,rt){let Q=oe.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),oe.get(R.texture).__webglTexture=X,oe.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let rt=oe.get(R);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,rt=0){ot=R,W=X,H=rt;let Q=null,et=!1,It=!1;if(R){let Dt=oe.get(R);if(Dt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer($.FRAMEBUFFER,Dt.__webglFramebuffer),lt.copy(R.viewport),wt.copy(R.scissor),Zt=R.scissorTest,Et.viewport(lt),Et.scissor(wt),Et.setScissorTest(Zt),j=-1;return}else if(Dt.__webglFramebuffer===void 0)he.setupRenderTarget(R);else if(Dt.__hasExternalTextures)he.rebindTextures(R,oe.get(R.texture).__webglTexture,oe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ye=R.depthTexture;if(Dt.__boundDepthTexture!==ye){if(ye!==null&&oe.has(ye)&&(R.width!==ye.image.width||R.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(R)}}let qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);let ne=oe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[X])?Q=ne[X][rt]:Q=ne[X],et=!0):R.samples>0&&he.useMultisampledRTT(R)===!1?Q=oe.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?Q=ne[rt]:Q=ne,lt.copy(R.viewport),wt.copy(R.scissor),Zt=R.scissorTest}else lt.copy(Qt).multiplyScalar(pt).floor(),wt.copy(de).multiplyScalar(pt).floor(),Zt=ge;if(rt!==0&&(Q=z),Et.bindFramebuffer($.FRAMEBUFFER,Q)&&Et.drawBuffers(R,Q),Et.viewport(lt),Et.scissor(wt),Et.setScissorTest(Zt),et){let Dt=oe.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,rt)}else if(It){let Dt=X;for(let qt=0;qt<R.textures.length;qt++){let ne=oe.get(R.textures[qt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+qt,ne.__webglTexture,rt,Dt)}}else if(R!==null&&rt!==0){let Dt=oe.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Dt.__webglTexture,rt)}j=-1};function Ur(R){let X=oe.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=Ie.textureFormatReadable(R.format),X.__typeReadable=Ie.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,rt,Q,et,It,Kt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt],Array.isArray(qt)&&(qt=qt[0])),qt){Et.bindFramebuffer($.FRAMEBUFFER,qt);try{let ne=R.textures[Dt],ye=ne.format,P=ne.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Dt);let U=Ur(ne);if(U.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(U.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-Q&&rt>=0&&rt<=R.height-et&&$.readPixels(X,rt,Q,et,Tt.convert(ye),Tt.convert(P),It)}finally{let ne=ot!==null?oe.get(ot).__webglFramebuffer:null;Et.bindFramebuffer($.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(R,X,rt,Q,et,It,Kt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt],Array.isArray(qt)&&(qt=qt[0])),qt)if(X>=0&&X<=R.width-Q&&rt>=0&&rt<=R.height-et){Et.bindFramebuffer($.FRAMEBUFFER,qt);let ne=R.textures[Dt],ye=ne.format,P=ne.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Dt);let U=Ur(ne);if(U.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(U.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,G),$.bufferData($.PIXEL_PACK_BUFFER,It.byteLength,$.STREAM_READ),$.readPixels(X,rt,Q,et,Tt.convert(ye),Tt.convert(P),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let F=ot!==null?oe.get(ot).__webglFramebuffer:null;Et.bindFramebuffer($.FRAMEBUFFER,F);let w=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Jd($,w,4),$.bindBuffer($.PIXEL_PACK_BUFFER,G),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,It),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(G),$.deleteSync(w),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,rt=0){let Q=Math.pow(2,-rt),et=Math.floor(R.image.width*Q),It=Math.floor(R.image.height*Q),Kt=X!==null?X.x:0,Dt=X!==null?X.y:0;he.setTexture2D(R,0),$.copyTexSubImage2D($.TEXTURE_2D,rt,0,0,Kt,Dt,et,It),Et.unbindTexture()},this.copyTextureToTexture=function(R,X,rt=null,Q=null,et=0,It=0){let Kt,Dt,qt,ne,ye,P,U,G,F,w=R.isCompressedTexture?R.mipmaps[It]:R.image;if(rt!==null)Kt=rt.max.x-rt.min.x,Dt=rt.max.y-rt.min.y,qt=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,ye=rt.min.y,P=rt.isBox3?rt.min.z:0;else{let Bt=Math.pow(2,-et);Kt=Math.floor(w.width*Bt),Dt=Math.floor(w.height*Bt),R.isDataArrayTexture?qt=w.depth:R.isData3DTexture?qt=Math.floor(w.depth*Bt):qt=1,ne=0,ye=0,P=0}Q!==null?(U=Q.x,G=Q.y,F=Q.z):(U=0,G=0,F=0);let Z=Tt.convert(X.format),K=Tt.convert(X.type),Y;X.isData3DTexture?(he.setTexture3D(X,0),Y=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(he.setTexture2DArray(X,0),Y=$.TEXTURE_2D_ARRAY):(he.setTexture2D(X,0),Y=$.TEXTURE_2D),Et.activeTexture($.TEXTURE0),Et.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),Et.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Et.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);let ct=Et.getParameter($.UNPACK_ROW_LENGTH),nt=Et.getParameter($.UNPACK_IMAGE_HEIGHT),gt=Et.getParameter($.UNPACK_SKIP_PIXELS),At=Et.getParameter($.UNPACK_SKIP_ROWS),Ut=Et.getParameter($.UNPACK_SKIP_IMAGES);Et.pixelStorei($.UNPACK_ROW_LENGTH,w.width),Et.pixelStorei($.UNPACK_IMAGE_HEIGHT,w.height),Et.pixelStorei($.UNPACK_SKIP_PIXELS,ne),Et.pixelStorei($.UNPACK_SKIP_ROWS,ye),Et.pixelStorei($.UNPACK_SKIP_IMAGES,P);let jt=R.isDataArrayTexture||R.isData3DTexture,le=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Bt=oe.get(R),ae=oe.get(X),ee=oe.get(Bt.__renderTarget),kt=oe.get(ae.__renderTarget);Et.bindFramebuffer($.READ_FRAMEBUFFER,ee.__webglFramebuffer),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ce=0;ce<qt;ce++)jt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(R).__webglTexture,et,P+ce),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(X).__webglTexture,It,F+ce)),$.blitFramebuffer(ne,ye,ne+Kt,ye+Dt,U,G,U+Kt,G+Dt,$.DEPTH_BUFFER_BIT,$.NEAREST);Et.bindFramebuffer($.READ_FRAMEBUFFER,null),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||oe.has(R)){let Bt=oe.get(R),ae=oe.get(X);Et.bindFramebuffer($.READ_FRAMEBUFFER,I),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,q);for(let ee=0;ee<qt;ee++)jt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Bt.__webglTexture,et,P+ee):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Bt.__webglTexture,et),le?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ae.__webglTexture,It,F+ee):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ae.__webglTexture,It),et!==0?$.blitFramebuffer(ne,ye,ne+Kt,ye+Dt,U,G,U+Kt,G+Dt,$.COLOR_BUFFER_BIT,$.NEAREST):le?$.copyTexSubImage3D(Y,It,U,G,F+ee,ne,ye,Kt,Dt):$.copyTexSubImage2D(Y,It,U,G,ne,ye,Kt,Dt);Et.bindFramebuffer($.READ_FRAMEBUFFER,null),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else le?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(Y,It,U,G,F,Kt,Dt,qt,Z,K,w.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(Y,It,U,G,F,Kt,Dt,qt,Z,w.data):$.texSubImage3D(Y,It,U,G,F,Kt,Dt,qt,Z,K,w):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,It,U,G,Kt,Dt,Z,K,w.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,It,U,G,w.width,w.height,Z,w.data):$.texSubImage2D($.TEXTURE_2D,It,U,G,Kt,Dt,Z,K,w);Et.pixelStorei($.UNPACK_ROW_LENGTH,ct),Et.pixelStorei($.UNPACK_IMAGE_HEIGHT,nt),Et.pixelStorei($.UNPACK_SKIP_PIXELS,gt),Et.pixelStorei($.UNPACK_SKIP_ROWS,At),Et.pixelStorei($.UNPACK_SKIP_IMAGES,Ut),It===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(Y),Et.unbindTexture()},this.initRenderTarget=function(R){oe.get(R).__webglFramebuffer===void 0&&he.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?he.setTextureCube(R,0):R.isData3DTexture?he.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?he.setTexture2DArray(R,0):he.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){W=0,H=0,ot=null,Et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var jl=[{name:"Low-end",shadow:512,taps:3,fps:30,blur:1,pose:12,radius:280},{name:"Economy",shadow:1024,taps:5,fps:30,blur:2,pose:15,radius:355},{name:"Balanced",shadow:1536,taps:8,fps:60,blur:2,pose:24,radius:450},{name:"Ultra",shadow:2048,taps:12,fps:60,blur:3,pose:60,radius:1/0}],Qh=n=>Number.isFinite(+n)?Math.max(0,Math.min(3,Math.round(+n))):2,Kl=class{constructor(){this.reset()}reset(){this.limit=3,this.retry=24e3,this.lastUp=-1/0,this.restart()}restart(){this.start=null,this.frames=0,this.good=0}sample(t,e,i){if(this.start===null){this.start=t+2e3;return}if(t<this.start)return;this.frames++;let s=t-this.start;if(s<4e3)return;let r=1e3*this.frames/s;this.start=t,this.frames=0,r<e*.85&&i>0?(this.retry=t-this.lastUp<14e3?Math.min(24e4,this.retry*2):24e3,this.limit=i-1,this.restart()):r>=e*.97&&this.limit<3?(this.good+=s,this.good>=this.retry&&(this.limit++,this.lastUp=t,this.restart())):this.good=0}};function zf(n){let t=new Uint8Array(65536);for(let i=0;i<32;i++)for(let s=0;s<32;s++){let r=(i*32+s)*64;for(let o=0;o<n.uNLP.value;o++){let a=n.uLP.value[o];Math.max(Math.abs(s*32-496-a.x),Math.abs(i*32-496-a.y))<=a.w*1.17+16&&(t[r++]=o+1)}}let e=new qi(t,512,32);return e.needsUpdate=!0,e}function tu(n,t,e){let i=t.geometry,s=i.attributes.position,r=i.index?.array,o=new Map;for(let a=0;a<(r?.length??s.count);a+=3){let l=r?r[a]:a,c=r?r[a+1]:a+1,h=r?r[a+2]:a+2,p=Math.floor(s.getX(l)/e)+","+Math.floor(s.getY(l)/e);o.has(p)||o.set(p,[]),o.get(p).push(l,c,h)}for(let a of o.values()){let l=new tn;for(let[f,d]of Object.entries(i.attributes))l.setAttribute(f,d);l.setIndex(a);let c=new ii,h=new V;for(let f of a)c.expandByPoint(h.fromBufferAttribute(s,f));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new Tn);let p=new ke(l,t.material);p.layers.enable(2),p.matrixAutoUpdate=!1,n.add(p)}}var Un=Math.PI/180,Wf=26*Un,yb=Math.sin(Wf),Mb=Math.cos(Wf),f_=n=>{let t=parseInt(n.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},Lo=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Fe=Lo(2026),De=(n,t)=>n+(t-n)*Fe(),eu=62,zn={names:[],ramps:[],noise:[],emis:[],flick:[],kind:[]};function se(n,t,e={}){let i=zn.names.indexOf(n);if(i>=0)return i;let s=t.map(f_),r=[],o=Math.max(1,s.length-1);for(let a=0;a<eu;a++){let l=a/(eu-1)*o,c=Math.min(s.length-1,Math.floor(l)),h=Math.min(s.length-1,c+1),p=l-c,f=p*p*(3-2*p);r.push([s[c][0]*(1-f)+s[h][0]*f,s[c][1]*(1-f)+s[h][1]*f,s[c][2]*(1-f)+s[h][2]*f])}return zn.names.push(n),zn.ramps.push(r),zn.noise.push(e.noise??.03),zn.emis.push(e.emis?typeof e.emis=="number"?e.emis:1:0),zn.flick.push(e.flick??0),zn.kind.push(e.kind??(e.streak?5:0)),zn.names.length-1}var en=(n,t,e=0,i=1)=>se(n,[t,t],{emis:i,flick:e,noise:0});function nu(){let n=Math.max(1,zn.names.length),t=64,e=new Float32Array(t*n*4);for(let s=0;s<n;s++){for(let r=0;r<eu;r++)e.set([...zn.ramps[s][r],1],(s*t+r)*4);e.set([zn.noise[s],zn.emis[s],zn.flick[s],zn.kind[s]],(s*t+62)*4)}let i=new qi(e,t,n,$n,kn);return i.minFilter=i.magFilter=$e,i.needsUpdate=!0,i}var p_=16,Xf=256,tc=new Map;function ec(n={}){let t=p_++;return tc.set(t,n),t}function Hn(n,t=1){return n*Xf+(t&255)}function qf(n){return Math.floor(n/Xf)}var hn=class{constructor(){this.indices=[],this.p=[],this.n=[],this.m=[],this.i=[]}add(t,e,i){t.attributes.normal||t.computeVertexNormals();let s=t,r=this.m.length,o=s.index?.count??s.attributes.position.count;for(let h=0;h<o;h++)this.indices.push(r+(s.index?s.index.getX(h):h));let a=s.attributes.position,l=s.attributes.normal,c=a.count;for(let h=0;h<c;h++)this.p.push(a.getX(h),a.getY(h),a.getZ(h)),this.n.push(l.getX(h),l.getY(h),l.getZ(h)),this.m.push(e),this.i.push(i);t.dispose?.()}geometry(){let t=new tn;return t.setAttribute("position",new Xe(this.p,3)),t.setAttribute("normal",new Xe(this.n,3)),t.setAttribute("aMat",new Xe(this.m,1)),t.setAttribute("aId",new Xe(this.i,1)),this.indices.length&&t.setIndex(this.indices),t.computeBoundingSphere(),t}},Kn=class{constructor(t,e,i,s={},r=null){this.b=t,this.T=e,this.tag=i,this.info=s,this.objId=r!==null?r:ec({...s,tag:i}),this.keys=new Map,this.nextSub=1}id(t){let e=t||"x";if(!this.keys.has(e)){let i=Math.min(255,this.nextSub++);this.keys.set(e,Hn(this.objId,i))}return this.keys.get(e)}add(t,e,i,s=null){t.applyMatrix4(this.T),this.b.add(t,e,s!==null?s:this.id(i))}},Hf=new we,Gf=new In,Vf=new Ai,m_=new V,g_=new V,x_=new V(0,0,1);function iu(n){n.attributes.uv&&n.deleteAttribute("uv"),n.attributes.uv1&&n.deleteAttribute("uv1")}function nc(n,t,e,i){return Vf.set(e[0],e[1],e[2],"XYZ"),Gf.setFromEuler(Vf),Hf.compose(g_.set(t[0],t[1],t[2]),Gf,m_.set(i[0],i[1],i[2])),n.applyMatrix4(Hf),iu(n),n}var O=(n,t,e=[0,0,0])=>nc(new hs(1,1,1),n,e,t);function xt(n,t,e=14,i=[1,1,1],s=[0,0,0]){let r=new vo(1,e,Math.max(8,Math.round(e*.7)));return r.rotateX(Math.PI/2),nc(r,n,s,[t*i[0],t*i[1],t*i[2]])}function Ft(n,t,e,i,s=14,r=[0,0,0]){let o=new Ls(e,t,i,s,1);if(o.rotateX(Math.PI/2),o=nc(o,n,r,[1,1,1]),s<=8){let a=o.toNonIndexed();return o.dispose(),a.computeVertexNormals(),a}return o}function Vt(n,t,e,i,s=8){let r=new V(...n),o=new V(...t),a=o.clone().sub(r),l=a.length()||.001,c=new Ls(i,e,l,s,1);c.rotateX(Math.PI/2);let h=a.normalize(),p=new In;return h.z<-.9999?p.setFromAxisAngle(new V(1,0,0),Math.PI):p.setFromUnitVectors(x_,h),c.applyMatrix4(new we().compose(r.add(o).multiplyScalar(.5),p,new V(1,1,1))),iu(c),c}function si(n,t,e){let i=new pr(n.map(r=>new zt(r[0],r[1]))),s=new xo(i,{depth:e-t,bevelEnabled:!1});return s.rotateX(Math.PI/2),s.translate(0,e,0),iu(s),s}function ji(n,t,e,i,s,r=0){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=-a/l,h=o/l;h<0&&(c=-c,h=-h);let p=[n[0]+c*r,n[1]+h*r],f=[t[0]+c*r,t[1]+h*r],d=[f[0]-c*s,f[1]-h*s],u=[p[0]-c*s,p[1]-h*s];return si([p,f,d,u],e,i)}function Yf(n,t,e,i=9.5,s=4,r=3.2){let o=[],a=[];for(let f=0;f<10;f++){let d=f/10*Math.PI*2+Math.PI/2,u=f%2===0?i:s;a.push([n+Math.cos(d)*u,t,e+Math.sin(d)*u])}let l=[n,t-r,e],c=[n,t+r,e],h=(f,d,u)=>{o.push(f[0],f[1],f[2],d[0],d[1],d[2],u[0],u[1],u[2])};for(let f=0;f<10;f++){let d=a[f],u=a[(f+1)%10];h(l,d,u),h(c,u,d)}let p=new tn;return p.setAttribute("position",new Xe(o,3)),p.computeVertexNormals(),p}function Zf(n,t,e,i=56,s=.8){let r=new Ls(1,1,s,i);return r.rotateX(Math.PI/2),nc(r,n,[0,0,0],[t,e,1])}function Jf(n,t,e,i,s,r,o,a,l=64,c=null,h=.22){let p=[0,.25,.5,.78,1],f=[0,.72,1,.62,-.15],d=p.length,u=[],_=[];for(let x=0;x<=l;x++){let M=x/l*Math.PI*2,A=Math.cos(M),S=Math.sin(M),T=1;if(c!==null){let v=Math.abs((M-c+Math.PI*3)%(Math.PI*2)-Math.PI);T=ze(h*.45,h*1.35,v)}let y=a*(.9+.1*Math.sin(M*5+.7))*(.12+.88*T);for(let v=0;v<d;v++){let b=p[v],D=i+(r-i)*b,C=s+(o-s)*b;u.push(n+A*D,t+S*C,e+f[v]*y)}}for(let x=0;x<l;x++)for(let M=0;M<d-1;M++){let A=x*d+M,S=(x+1)*d+M,T=(x+1)*d+(M+1),y=x*d+(M+1);_.push(A,y,T,A,T,S)}let m=new tn;return m.setAttribute("position",new Xe(u,3)),m.setIndex(_),m.computeVertexNormals(),m}var Ql=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function $f(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Ql(e,i)*(1-o)+Ql(e+1,i)*o)*(1-a)+(Ql(e,i+1)*(1-o)+Ql(e+1,i+1)*o)*a}function Hs(n,t,e=4){let i=.5,s=0,r=1;for(let o=0;o<e;o++)s+=i*$f(n*r,t*r),r*=2,i*=.5;return s}function ic(n,t,e=4){let i=.5,s=0,r=1,o=1;for(let a=0;a<e;a++){let l=1-Math.abs(2*$f(n*r,t*r)-1);l=l*l*o,o=Math.min(1,Math.max(.25,l*1.8)),s+=i*l,r*=2.05,i*=.5}return s}var ze=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};var su=`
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
}`,v_=`
varying float vClipZ;
void main() {
  float d = clamp(vClipZ, 0.0, 1.0);
  float hi = floor(d * 255.0) / 255.0;
  float lo = fract(d * 255.0);
  gl_FragColor = vec4(hi, lo, 0.0, 1.0);
}`,__=`
uniform sampler2D uRamps;
uniform sampler2D uShadowTex, uMovingShadow, uGrid;
uniform int uTaps;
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

  // Time-of-day atmospheric color balance
  vec3 tint = mix(vec3(0.93, 0.96, 1.05), vec3(1.01, 1.00, 0.97), uDay);
  tint = mix(tint, vec3(1.06, 0.93, 0.89), uDusk * 0.40);
  col = max(col * tint, vec3(0.0));

  gl_FragColor = vec4(col, 1.0);
}`,y_=`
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
}`;function Kf(n){return new rn({uniforms:{uRamps:{value:n},uGrid:{value:null},uTaps:{value:12},uMovingShadow:{value:null},uShadowTex:{value:null},uShadowVP:{value:new we},uL1:{value:new V(-.52,-.44,.73).normalize()},uL2:{value:new V(.68,.32,.52).normalize()},uC1:{value:new V(.78,.84,.96)},uC2:{value:new V(.32,.24,.18)},uAmb:{value:new V(.32,.36,.52)},uCamPos:{value:new V(0,-680,260)},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uTime:{value:0},uWindSway:{value:1},uShadowStr:{value:1},uPoolGain:{value:1},uWinEmis:{value:1},uLampEmis:{value:1},uSkyGain:{value:.92},uFlick:{value:new Float32Array(16).fill(1)},uLP:{value:Array.from({length:64},()=>new Qe)},uLPGrp:{value:new Float32Array(64)},uNLP:{value:0},uPondC:{value:new zt(-66,-20)}},vertexShader:su,fragmentShader:__,side:bn})}var jf=()=>new rn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:su,fragmentShader:y_,side:bn}),Qf=()=>new rn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:su,fragmentShader:v_,side:bn});function tp(n,t,e){let i=new tn,s=new Float32Array(n*4),r=new Float32Array(n*3),o=Lo(12945);for(let c=0;c<s.length;c++)s[c]=o();for(let c=3;c<s.length;c+=4)s[c]=Math.pow(s[c],1.8);i.setAttribute("position",new an(r,3)),i.setAttribute("aS",new an(s,4)),i.boundingSphere=new Tn(new V,1e5);let a=new rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new zt(6,2)},uDrift:{value:new V},uBoxMin:{value:t},uBoxSize:{value:e},uDay:{value:0},uSz:{value:1}},vertexShader:`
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
      }`}),l=new Is(i,a);return l.frustumCulled=!1,l}function ep(n){let e=n.length*20,i=new Float32Array(e*3),s=new Float32Array(e*4),r=new Float32Array(e*4);n.forEach((c,h)=>{let p=c[3]??1;for(let f=0;f<20;f++){let d=h*20+f;s.set([f/20,Math.random(),Math.random(),Math.random()],d*4),r.set([c[0],c[1],c[2],p],d*4)}});let o=new tn;o.setAttribute("position",new an(i,3)),o.setAttribute("aS",new an(s,4)),o.setAttribute("aO",new an(r,4)),o.boundingSphere=new Tn(new V,1e5);let a=new rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new zt(6,2)},uSz:{value:1},uDay:{value:0}},vertexShader:`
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
      }`}),l=new Is(o,a);return l.frustumCulled=!1,l}function np(n=180){let t=new Float32Array(n*3),e=new Float32Array(n*3),i=new Float32Array(n),s=new tn;s.setAttribute("position",new an(t,3)),s.setAttribute("aCol",new an(e,3)),s.setAttribute("aSz",new an(i,1)),s.boundingSphere=new Tn(new V,1e5);let r=new rn({transparent:!0,depthWrite:!1,uniforms:{uSz:{value:1}},vertexShader:`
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
      }`}),o=new Is(s,r);o.frustumCulled=!1;let a=[],l=0;for(let p=0;p<n;p++)a.push({x:0,y:0,z:-999,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.9,b:.4});function c(p,f,d,u=26,_=[[1,.88,.35],[1,.97,.78],[.65,.88,1]]){for(let m=0;m<u;m++){let x=a[l];l=(l+1)%n;let M=Math.random()*Math.PI*2,A=8+Math.random()*24,S=_[m%_.length];x.x=p+(Math.random()-.5)*6,x.y=f+(Math.random()-.5)*6,x.z=d+(Math.random()-.5)*6,x.vx=Math.cos(M)*A,x.vy=Math.sin(M)*A,x.vz=14+Math.random()*26,x.life=.75+Math.random()*.75,x.maxLife=x.life,x.r=S[0],x.g=S[1],x.b=S[2]}}function h(p){let f=!1;for(let d=0;d<n;d++){let u=a[d];if(u.life>0){f=!0,u.life-=p,u.x+=u.vx*p,u.y+=u.vy*p,u.z+=u.vz*p,u.vz-=28*p;let _=Math.max(0,u.life/u.maxLife);t[d*3]=u.x,t[d*3+1]=u.y,t[d*3+2]=u.z,e[d*3]=u.r,e[d*3+1]=u.g,e[d*3+2]=u.b,i[d]=_>.15?1.5+_*2.2:0}else i[d]>0&&(f=!0,i[d]=0)}f&&(s.attributes.position.needsUpdate=!0,s.attributes.aCol.needsUpdate=!0,s.attributes.aSz.needsUpdate=!0)}return{points:o,spawn:c,tick:h}}function ip({cx:n=0,cy:t=0,ax:e=54,ay:i=36,z:s=.76,maxSegs:r=4096,life:o=15.5}={}){let a=r*6,l=new Float32Array(a*3),c=new Float32Array(a*3);for(let y=0;y<a;y++)c[y*3+1]=-1e5;let h=new tn,p=new an(l,3),f=new an(c,3);p.setUsage(Wl),f.setUsage(Wl),h.setAttribute("position",p),h.setAttribute("aMeta",f),h.boundingSphere=new Tn(new V(n,t,s),1e5);let d=new rn({transparent:!0,depthTest:!0,depthWrite:!1,side:bn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uLife:{value:o},uDay:{value:0}},vertexShader:`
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
      }`}),u=new ke(h,d);u.frustumCulled=!1;let _=0,m=!1,x=Math.max(4,e-1.4),M=Math.max(4,i-1.4);function A(y,v,b,D,C,L,k,z,I,q,W,H){let ot=_*6;_=(_+1)%r;let j=(it,lt,wt,Zt,st,vt)=>{let St=(ot+it)*3;l[St]=lt,l[St+1]=wt,l[St+2]=s,c[St]=Zt,c[St+1]=st,c[St+2]=vt};j(0,y,v,-1,C,L),j(1,b,D,1,C,L),j(2,k,z,-1,W,H),j(3,b,D,1,C,L),j(4,I,q,1,W,H),j(5,k,z,-1,W,H),m=!0}function S(y=.26){let v=!1,b=!1,D=0,C=0,L=0,k=0,z=0,I=0,q=0,W=0,H=0;return{breakStroke(){v=!1,b=!1,H=0},step(ot,j,it,lt,wt=1){let Zt=((ot-n)/x)**2+((j-t)/M)**2<=1;if(!lt||!Zt){v=!1,b=!1,H=0;return}if(!v){v=!0,b=!1,D=ot,C=j,L=it,k=wt*.45,H=0;return}let st=ot-D,vt=j-C,St=Math.hypot(st,vt);if(St>6.5){D=ot,C=j,L=it,k=wt*.45,b=!1,H=0;return}if(St<.34)return;H+=St;let Xt=-vt/St,pt=st/St,$t=.48+.52*Math.min(1,H/2.2),re=y*$t*(.78+.24*Math.min(1.3,wt)),Qt=ot+Xt*re,de=j+pt*re,ge=ot-Xt*re,dt=j-pt*re;if(!b){let _t=re*.45;z=D+Xt*_t,I=C+pt*_t,q=D-Xt*_t,W=C-pt*_t,b=!0}A(z,I,q,W,L,k,Qt,de,ge,dt,it,wt),D=ot,C=j,L=it,k=wt,z=Qt,I=de,q=ge,W=dt}}}function T(y,v=0){m&&(p.needsUpdate=!0,f.needsUpdate=!0,m=!1),d.uniforms.uTime.value=y,d.uniforms.uDay.value=v}return{mesh:u,makeEmitter:S,update:T}}var ru=`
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
}`,sp=`
uniform sampler2D tC, tI, tLights;
uniform int uBlur;
uniform vec2 res;
${ru}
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
    float mx = mod(res.x * (92.0 / 418.0) - uPan * 0.55 + wrapW * 0.5, wrapW) - wrapW * 0.5;
    float moonY = clamp(uHor + 0.405, 0.76, 0.949);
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
}`,sc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;var M_=[[76,6,["C G3 A G2","CE E6","C6 G3 A G2","A E6","G d4 d2","GB B6","C c4 c2","CE G6","F A4 A2","FA c3 B A2","CG G3 A G2","CE E6","F6 A4 A2","F c3 B A2","C G3 A G2","A E6","D d4 d2","G7 f3 d B2","C c6","CE e6","CG c2 G2 E2","G7 G3 F D2","C C6","C -6"]],[104,8,["C G3 F E2 D2","CE C2 D2 E2 C2","D D E F D E3 D","G7 C2 B,2 C4","C G3 F E2 D2","A C2 D2 E2 C2","F6 D E F D E3 D","G7 C2 B,2 C4","G D3 E F2 D2","CE E3 F G2 D2","D E F G2 A B c2","G B2 A2 G4","C G3 F E2 D2","CE C2 D2 E2 C2","F A A A A G3 F","C E2 D2 C4"]],[96,6,["G -4 G,2","C C2 C D C B,","F A,2 A,2 A,2","D D2 D E D C","G B,2 G,2 G,2","E E2 E F E D","A C2 A,2 G, G,","G7 A,2 D2 B,2","C C4 G,2","C C2 C2 C2","G B,4 B,2","A C2 B,2 A,2","G G,4 G,2","CE E2 D2 C2","F G2 G,2 G, G,","G7 A,2 D2 B,2","C C6","C -6"]]],rp={C:[36,48,55,60,64,67,72],C6:[36,48,55,57,64,67,72],CE:[40,48,55,60,64,67,72],CG:[43,48,55,60,64,67,72],G:[43,50,55,59,62,67,71],G7:[43,50,55,59,65,67,74],GB:[35,50,55,59,62,67,71],F:[41,48,53,57,60,65,69],FA:[45,48,53,57,60,65,69],F6:[41,48,53,57,62,65,69],A:[45,52,55,60,64,69,72],D:[38,50,53,57,62,65,69],E:[40,47,55,59,64,67,71]},b_=[3,0,5],Gs=[],S_=[],Do=.22;function w_(n,t,e,i,s){Gs.push({at:n,voice:t,pitch:e,length:i,level:s})}for(let[n,[t,e,i]]of M_.entries()){let s=b_[n];S_.push(Do);for(let[r,o]of i.entries()){let a=i.length-1-r,[l,...c]=o.split(" "),h=rp[l].map(T=>T+s),p=n===1&&(r===3||r===7),f=rp.C.map(T=>T+s),d=30/t*(1+.018*Math.sin(r*1.6)+(a<3?.065*(3-a):r%4===3?.035:0)),u=d*e,_=.83+.17*Math.sin(Math.PI*(r%4+.5)/4),m=(n===1?1.26:1)*_*(.78+.23*Math.sin(Math.PI*r/i.length)),x=Do,M=(T,y,v,b,D)=>w_(x+T*d,y,v,b*d,D*m);if(a>0)if(M(0,"cello",h[0],n===1?3.5:e*.97,.114),n===1){M(4,"cello",p?f[0]:h[1],2.65,.085);for(let T of[2,6]){let y=p&&T===6?f:h;M(T,"viola",y[2],1.22,.056),M(T+.035,"violin",y[3],1.18,.05)}}else M(.04,"viola",h[2],e-.12,.063),M(.12,"violin",h[3],e-.1,.047),r>=4&&M(.17,"viola",h[4],e-.3,.034);(a===0?[1,2,3,4,5,6]:n===0?r%2?[1,3,4,5,4,2]:[1,2,3,4,5,3]:n===1?[1,3,4,2,1,3,5,4]:[1,2,4,3,5,4]).forEach((T,y)=>{let v=y+(y%2?.025:0),b=p&&y>=4?f:h;M(v,"harp",b[T]+(a===0?12:0),2.65,(y===0?.092:.062)*(a===0?1-y*.125:1))});let S=0;for(let T of c){let y=Number(T.at(-1))||1;if(T[0]!=="-"){let v=60+s+[0,2,4,5,7,9,11]["CDEFGAB".indexOf(T[0].toUpperCase())]+(T.includes(",")?-12:T[0]===T[0].toLowerCase()?12:0),b=S===0?1.08:S%2===0?1:.87,D=n===0?r<8?"flute":"solo":n===1?r<8?"celesta":"flute":"solo";M(S,D,v,y*(n===1?.83:.99),.155*b),n===0&&r>=16&&r<20&&M(S+.055,"flute",v+12,y*.91,.039),D!=="celesta"&&(S===0||y>=3||n===2&&r%4===1)&&M(S+.038,"celesta",v+12,1.9,.05*b),D==="celesta"&&M(S+.04,"flute",v,y*.82,.069),y>=4&&a>1&&[6,5,4].forEach((C,L)=>M(S+y-2+L*.6,"bell",h[C]+12,1.6,.027-L*.004))}S+=y}if(S!==e)throw Error("Incorrect bar length: "+o);Do+=u}Do+=1.35}Gs.sort((n,t)=>n.at-t.at);var E_={cello:[[1,.65,.49,.28,.21,.17,.12,.08,.04,.055,.02],.15,.42,.26,6],viola:[[1,.47,.36,.25,.13,.095,.074,.05,.024],.22,.47,-.36,8],violin:[[1,.53,.42,.22,.13,.09,.06,.035],.24,.55,.44,9],solo:[[1,.49,.31,.16,.12,.077,.045,.02],.084,.24,-.14,12],flute:[[1,.18,.065,.037,.012],.059,.19,.12,6],harp:[[1,.48,.21,.135,.052,.025,.012],.008,.78,-.42,0],celesta:[[1,.22,.028,.13,.009,.023],.007,1.25,.25,0],bell:[[1,.038,.02,.1],.005,1.7,-.19,0]};function T_(n,t){let e=n.createGain();e.connect(t);let i=n.createConvolver(),s=n.createBuffer(2,Math.floor(n.sampleRate*2.7),n.sampleRate),r=217;for(let l=0;l<2;l++){let c=s.getChannelData(l),h=0;for(let p=Math.floor(n.sampleRate*.026);p<c.length;p++)r=Math.imul(r,1664525)+1013904223>>>0,h=.72*h+.28*(r/2147483648-1),c[p]=h*(1-p/c.length)**3.7}i.buffer=s;let o=n.createGain();o.gain.value=.29,e.connect(i).connect(o).connect(t);let a={};for(let[l,[c,h,p,f,d]]of Object.entries(E_)){let u=n.createStereoPanner();u.pan.value=f,u.connect(e);let _=n.createPeriodicWave(new Float32Array(c.length+1),new Float32Array([0,...c]));a[l]={out:u,wave:_,attack:h,tail:p,vibrato:d}}return function({voice:c,pitch:h,length:p,level:f},d){let{out:u,wave:_,attack:m,tail:x,vibrato:M}=a[c],A=!!M,S=c==="violin"||c==="viola",T=d+Math.min(p*.34,m),y=d+p,v=y+x,b=n.createGain();b.connect(u);let D=f*(S?.65:1);b.gain.setValueAtTime(0,d),b.gain.linearRampToValueAtTime(D,T),A?(b.gain.linearRampToValueAtTime(D*1.09,T+(y-T)*.42),b.gain.linearRampToValueAtTime(D*.69,y)):(b.gain.exponentialRampToValueAtTime(D*.39,T+.115),b.gain.exponentialRampToValueAtTime(D*.13,y)),b.gain.exponentialRampToValueAtTime(1e-5,v);for(let C of S?[-5,5]:[0]){let L=n.createOscillator();if(L.setPeriodicWave(_),L.frequency.value=440*2**((h-69)/12),L.detune.setValueAtTime(C,d),A){let k=4.6+.44*Math.sin(h*.82+d);for(let z=0;z<p+.1;z+=.036)L.detune.linearRampToValueAtTime(C+M*Math.min(1,z*3.5)*Math.sin(z*k*6.283),d+z)}L.connect(b),L.start(d),L.stop(v),L.onended=()=>{L.disconnect(),b.disconnect()}}}}function op(n=!0){let t,e,i,s=0,r,o=!1,a=!1,l=.32,c;function h(){for(;r+Gs[s].at<t.currentTime+.65;)r+Gs[s].at>=t.currentTime-.05&&c(Gs[s],Math.max(t.currentTime+.008,r+Gs[s].at)),++s===Gs.length&&(s=0,r+=Do)}function p(){if(!o||a){clearInterval(i),i=null,t&&t.suspend();return}if(!t){t=new AudioContext,e=t.createGain(),e.gain.value=0;let d=t.createDynamicsCompressor();d.threshold.value=-10,d.ratio.value=5,d.knee.value=6,e.connect(d).connect(t.destination),c=T_(t,e),r=t.currentTime}e.gain.setTargetAtTime(l,t.currentTime,.045),t.resume().catch(()=>{}),i||(h(),i=setInterval(h,180))}let f=()=>{o&&!a&&t?.state==="suspended"&&p()};return n&&window.addEventListener("pointerdown",f),n&&window.addEventListener("keydown",f),{set(d,u){o=d,l=Math.min(100,Math.max(0,u))*.01,p()},pause(d){a=d,p()},get state(){return t?.state??"off"}}}var g={},rc=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),r=o=>Math.round((i>>o&255)*(1-e)+(s>>o&255)*e);return"#"+(1<<24|r(16)<<16|r(8)<<8|r(0)).toString(16).slice(1)},A_=n=>[rc(n,"#0d1138",.55),rc(n,"#1d2258",.26),n,rc(n,"#fff3de",.26),rc(n,"#ffffff",.46)],Tr=(n,t)=>se("c"+n,A_(n),t),R_=["#2d3d82","#526ac2","#88a1ea","#c2d3fa","#eaf1ff","#ffffff"];function C_(){g.snow=se("snow",R_,{noise:.04}),g.roofSnow=se("roofSnow",["#2a397a","#4e66bc","#849de6","#bfd1f8","#e8f0ff","#fdfeff"],{noise:.06,kind:9}),g.snowrim=se("snowrim",["#3c4e9a","#6880d4","#a4b9f4","#dce7ff","#fcfdff"],{noise:.04}),g.ground=se("ground",["#233070","#4256ad","#6e85d8","#a2b7f2","#d6e2fc","#f4f8ff"],{noise:.07}),g.drift=se("drift",["#364892","#6279cc","#9cb2f0","#d6e3ff","#fafcff"],{noise:.05}),g.roof=se("roof",["#1c244e","#303d76","#4a5ca0","#6c80c6"],{noise:.08,kind:10}),g.slate=se("slate",["#121a44","#222e68","#384a8e","#556cb6"],{noise:.07,kind:10}),g.shingleWood=se("shingleWood",["#20130b","#3b2415","#5a3822","#7c5033","#9a6846"],{noise:.07,kind:10}),g.plaster=se("plaster",["#625080","#9282a8","#c8b6c4","#eedcd6","#fbf2ea"],{noise:.05}),g.timber=se("timber",["#1e110a","#3b2214","#5c3822","#7e5032"],{noise:.05,kind:3}),g.brick=se("brick",["#542430","#8a3c3e","#bc5a42","#dc7e54","#f2a672"],{noise:.08,kind:1}),g.stone=se("stone",["#3a3c62","#5c608a","#868ab0","#b2b6d6"],{noise:.08,kind:2}),g.stonel=se("stonel",["#5c4c62","#8c746c","#bc9e8a","#e0c4a8","#f4dec2"],{noise:.08,kind:2}),g.wood=se("wood",["#2c1a0e","#4e301c","#724828","#96643a","#b6804e"],{noise:.06,kind:3}),g.woodd=se("woodd",["#1a0f08","#301d11","#4c301c","#684428"],{noise:.05,kind:3}),g.dark=se("dark",["#06081e","#101330","#1c2046"],{noise:.02}),g.iron=se("iron",["#0f1124","#222540","#3a3f5e","#606686"],{noise:.03}),g.green=se("green",["#072620","#104836","#1e724a","#349c60"],{noise:.07}),g.pine=se("pine",["#051913","#0b3123","#154e36","#246d4a","#398960"],{noise:.09,kind:6}),g.spruceA=se("spruceA",["#041510","#092b1f","#134732","#226545","#37835c"],{noise:.09,kind:6}),g.spruceB=se("spruceB",["#05181b","#0b2f31","#164d4b","#266d66","#3d8b80"],{noise:.09,kind:6}),g.spruceC=se("spruceC",["#06170f","#0e2f1d","#1b4b2f","#2d6a42","#438858"],{noise:.09,kind:6}),g.spruceDark=se("spruceDark",["#030f0b","#062017","#0e3726","#195038","#2a6b4d"],{noise:.1,kind:6}),g.pineOlive=se("pineOlive",["#08160b","#132d17","#234925","#386836","#50874b"],{noise:.1,kind:6}),g.firBlue=se("firBlue",["#05161c","#0b2c36","#164854","#266874","#3d8996"],{noise:.09,kind:6}),g.larchWinter=se("larchWinter",["#23160d","#432b19","#6b4528","#94643c","#ba8656"],{noise:.08,kind:3}),g.fir=g.spruceA,g.birch=se("birch",["#4c4a5e","#807e92","#bab8c8","#e2e0ea","#f8f8fc"],{noise:.08,kind:3}),g.red=se("red",["#420c1e","#841628","#c22230","#ea423e","#ff7c5e"],{noise:.03}),g.redS=se("redS",["#601222","#aa1e2e","#e23840","#ff6a58"],{noise:.02}),g.burgundy=se("burgundy",["#320a1c","#68142e","#9c2242","#cc3e5a"],{noise:.03}),g.cream=se("cream",["#70608e","#b0a0b8","#e0d4da","#fff8f2"],{noise:.03}),g.orange=se("orange",["#4e1c10","#923e16","#d4701e","#f6aa3e","#ffd676"],{noise:.05}),g.gold=se("goldm",["#603e10","#a4701e","#e0a632","#ffde66"],{noise:.02}),g.copper=se("copper",["#482014","#823c22","#be6236","#e68e54"],{noise:.04}),g.skin=se("skin",["#a4604c","#d28a68","#f0b692","#ffd8ba"],{noise:.01}),g.blush=se("blush",["#9c404a","#dc6a74","#ff9ea4"],{noise:.01}),g.ice=se("icesurf",["#122c88","#1c44b2","#2c64d8","#4c88f0","#7ebaff"],{noise:.04,kind:4}),g.iceline=en("iceline","#d4ecff",0,.78),g.icicle=en("icicle","#9cedff",0,.9),g.cobA=se("cobA",["#604268","#926c8c","#c098ac","#e6c0c0"],{noise:.12,kind:2}),g.cobB=se("cobB",["#424482","#6466a8","#8c8ec8","#b8bae6"],{noise:.12,kind:2}),g.cobbleStreet=se("cobStreet",["#2e3358","#48507d","#6c75a6","#959ec9","#bcc4e6"],{noise:.1,kind:7}),g.cobbleAlley=se("cobAlley",["#242748","#3b4069","#59608f","#8088b5"],{noise:.11,kind:7}),g.larch=se("larch",["#28150b","#472815","#6e4222","#945d33","#b87a49"],{noise:.07,kind:8}),g.ochre=se("ochre",["#5e4538","#947052","#c8a074","#ebd0a4","#faebd0"],{noise:.05}),g.sageWall=se("sageW",["#3a4c56","#5e767c","#88a4a2","#b8d0c8","#dcece4"],{noise:.05}),g.roseWall=se("roseW",["#5e3a4c","#925e6e","#c48c96","#e6b8bc","#f8dce0"],{noise:.05}),g.terracotta=se("terracotta",["#321214","#5c201e","#8e362c","#bd523e","#dc7458"],{noise:.07,kind:10}),g.lamp=en("lamp","#ffe46c",12,1.26),g.festoon=en("festoon","#ffd658",14,1.2),g.gstar=en("gstar","#ffe84c",11,1.34),g.gold1=en("gold1","#ffd640",9,1.22),g.gold2=en("gold2","#fff4b0",10,1.18),g.fairyR=en("fairyR","#ff664c",9,1.18),g.gem1=en("gem1","#98dcff",9,1.08),g.gem2=en("gem2","#f0a6ff",10,1.08),g.flake=en("flake","#f6faff",10,1.04),g.chalk=en("chalk","#e4eefa",0,.88),g.warm=en("warm","#bc5e20",7,1.05),g.warm2=en("warm2","#e88c36",7,1.14),g.ember=en("ember","#ff6822",7,1.25),g.candle=en("candle","#ffe26a",7,1.2),g.face=en("face","#faeca8",13,1.1),g.bell=se("bellm",["#745012","#b88220","#f0c43e","#fff28c"],{noise:.02}),g.stain1=en("stain1","#ffba34",13,1.16),g.stain2=en("stain2","#ea4232",13,1.12),g.stain3=en("stain3","#46aaf2",13,1.12),g.dog=se("dog",["#804612","#b26216","#e0902e","#f6b856"],{noise:.02}),g.dogw=se("dogw",["#9090ae","#cacae2","#f0f0ff","#ffffff"],{noise:.02}),g.coal=se("coal",["#08081e","#14142e","#242444"],{noise:.02}),g.carrot=se("carrot",["#842e0a","#ca6012","#f69222","#ffba56"],{noise:.02}),g.foam=se("foam",["#90807e","#d0c0ac","#f8eee0","#ffffff"],{noise:.02}),g.mug=se("mug",["#2e160a","#522c12","#92562a","#d08a4e"],{noise:.02}),g.gblue=se("gblue",["#1e2e82","#304cbc","#5078e8","#90b4ff"],{noise:.02}),g.gpur=se("gpur",["#401c62","#7230a0","#a858d2","#de98f6"],{noise:.02})}C_();var Er=n=>en("glowwin"+n,"#ffc234",n,1.24),P_=n=>en("glowwinC"+n,"#ffea8c",n,1.34),Fo=n=>en("glowbulb"+n,"#ffd650",n,1.22),I_=n=>en("glowbulbB"+n,"#fff6ae",n,1.2);function vs(n,t,e,i,s,r="front",o="wreath"){let l=r==="left"||r==="right",c=r==="front"||r==="left"?-1:1;for(let f=0;f<12;f++){let d=f/12*Math.PI*2,u=l?[t,e+Math.cos(d)*s,i+Math.sin(d)*s]:[t+Math.cos(d)*s,e,i+Math.sin(d)*s];n.add(xt(u,s*.34,8),g.green,o)}let h=l?[t+c*.6,e,i-s*.92]:[t,e+c*.6,i-s*.92],p=l?[.8,s*1.05,s*.62]:[s*1.05,.8,s*.62];n.add(O(h,p),g.redS,o)}function me(n,t,e,i,s,r,o,a,l={}){let{planter:c=!0,shutters:h=!1}=l,p=t==="left"||t==="right",f=t==="front"||t==="left"?-1:1,d=(_,m,x)=>p?[e+f*m,_,x]:[_,e+f*m,x],u=(_,m,x)=>p?[m,_,x]:[_,m,x];if(n.add(O(d(i,.55,s),u(r+2.6,1.4,o+2.6)),g.timber,"win"),n.add(O(d(i,1.05,s),u(r,.7,o)),Er(a),"win"),n.add(O(d(i,1.25,s-o*.06),u(r*.66,.5,o*.66)),P_(a),"win"),n.add(O(d(i,1.5,s),u(.85,.6,o+.2)),g.timber,"win"),n.add(O(d(i,1.5,s),u(r+.2,.6,.85)),g.timber,"win"),n.add(O(d(i,1.4,s+o/2+1.4),u(r+2.8,1.6,.95)),g.snowrim,"rsnow"),h)for(let _ of[-1,1])n.add(O(d(i+_*(r/2+2.2),.9,s),u(2.2,.9,o+1.2)),g.green,"shut");if(c){n.add(O(d(i,2.1,s-o/2-1.5),u(r+1.8,2.2,1.7)),g.wood,"plant"),n.add(O(d(i,2.1,s-o/2-.5),u(r+1.6,2.3,.85)),g.snowrim,"rsnow");for(let _=0;_<3;_++)n.add(xt(d(i-r/3+_*r/3,2.5,s-o/2-.3),1.1,8),g.green,"plant");n.add(xt(d(i+(Fe()-.5)*r*.5,3.2,s-o/2-.1),.5,6),g.redS,"plant")}}function No(n,t,e){t.forEach((i,s)=>{n.add(xt(i,.88,8),s%3===0?I_(e):Fo(e),"bulbs")})}function ap(n,t={}){let e=t.hw??25,i=t.d??34,s=i/2,r=t.wh??33,o=t.rise??23,a=!!t.brick,l=t.gi??1,c=4.6,h=4.2,p=a?g.brick:g.plaster,f=3.2,d=f+r,u=d+o,_=o/e,m=I=>u-Math.abs(I)*_;if(n.add(O([0,0,f/2],[2*e+2.4,i+2.4,f]),g.stone,"found"),n.add(si([[-e,f],[e,f],[e,d],[0,u-.4],[-e,d]],-s,s),p,"wall"),a)for(let I of[-1,1])for(let q of[-1,1])n.add(O([I*e,q*s,f+r/2],[2.4,2.4,r]),g.stone,"quoin");else{for(let I of[-s,s]){let q=I<0?-1:1,W=I+q*.45;for(let H of[-e,-e*.5,0,e*.5,e]){let ot=H===0?u-f-.8:Math.abs(H)<e?m(H)-f-.6:r;n.add(O([H,W,f+ot/2],[1.7,.9,ot]),g.timber,"beam")}for(let H of[f+.5,f+r*.5,d-.5])n.add(O([0,W,H],[2*e+.8,.9,1.7]),g.timber,"beam");for(let H of[-1,1])n.add(Vt([H*e*.5,W,f+r*.5],[H*e,W,d],.78,.78,6),g.timber,"beam"),n.add(Vt([H*e*.5,W,f+r*.5],[H*e*.14,W,f+.8],.78,.78,6),g.timber,"beam")}for(let I of[-e,e]){let q=I<0?-1:1,W=I+q*.45;for(let H of[-s,-s*.33,s*.33,s])n.add(O([W,H,f+r/2],[.9,1.7,r]),g.timber,"beam");for(let H of[f+.5,f+r*.5,d-.5])n.add(O([W,0,H],[.9,i+.8,1.7]),g.timber,"beam");for(let H of[-1,1])n.add(Vt([W,H*s*.33,f+r*.5],[W,H*s,d],.75,.75,6),g.timber,"beam")}}let x=7.4,M=9;n.add(O([0,-s-1.5,1],[10.6,3.2,2]),g.stone,"found"),n.add(O([0,-s-.5,f+7.6],[8.8,1.4,15.2]),g.woodd,"door"),n.add(O([0,-s-1.3,f+7.4],[6.6,.7,13.4]),g.wood,"door"),n.add(xt([2,-s-1.9,f+6.8],.65,8),g.gold,"door"),n.add(O([0,-s-2.3,f+15.8],[10.8,3.8,1.3]),g.woodd,"door"),n.add(O([0,-s-2.3,f+16.9],[11.2,4.2,1.2]),g.snowrim,"rsnow"),vs(n,0,-s-2,f+10.6,2.4,"front","wreath"),n.add(O([-5.8,-s-1.8,f+12.2],[1.5,1.5,2.4]),Fo(l),"bulbs");for(let I of[-e*.62,e*.62])me(n,"front",-s,I,f+9.4,x,M,l,{planter:!0,shutters:a});for(let I of[-e*.46,e*.46])me(n,"front",-s,I,f+24.4,x*.88,M*.86,l,{planter:!a,shutters:a});me(n,"front",-s,0,d+o*.38,6.8,8.2,l,{planter:!1});for(let I of[-e*.54,e*.54])me(n,"back",s,I,f+9.4,x,M,l,{planter:!0,shutters:a}),me(n,"back",s,I,f+24.4,x*.86,M*.84,l,{planter:!1,shutters:a});me(n,"back",s,0,d+o*.38,6.4,7.6,l,{planter:!1});for(let[I,q]of[["left",-e],["right",e]])for(let W of[-s*.48,s*.48])me(n,I,q,W,f+9.4,6.6,8.6,l,{planter:!0,shutters:a}),me(n,I,q,W,f+24.4,6.2,8,l,{planter:!1,shutters:a});let A=a?g.terracotta:l%2===0?g.slate:g.shingleWood,S=e+c,T=m(S),y=-s-h,v=s+h,b=Math.max(e*.65,S-1.5),D=m(b);for(let I of[-1,1]){n.add(ji([0,u+.6],[I*S,T+.6],y,v,2.5,0),A,"roof"),n.add(ji([0,u+.65],[I*b,D+.65],y+1,v-1,1.85,1.65),g.roofSnow,"rsnow");let q=I*S*.75,W=m(Math.abs(q))+2.35;n.add(O([q,0,W],[1.05,v-y-3.2,1.15]),g.timber,"beam")}if(n.add(Ft([0,0,u+1.95],1.4,1.4,v-y-1.8,10,[Math.PI/2,0,0]),g.roofSnow,"rsnow"),i>=31){let I=t.chimLeft?1:-1,q=I*e*.46,W=m(Math.abs(q))+1.4;n.add(O([q+I*1.4,-s*.12,W],[e*.48,6.4,5.4]),p,"wall"),n.add(O([q+I*(e*.24+1.55),-s*.12,W+.2],[.7,3,3.4]),Er(l),"win");for(let H of[-1,1])n.add(O([q+I*1.6,-s*.12+H*2,W+3.4],[e*.56,4.4,.9],[-H*.48,0,0]),A,"roof"),n.add(O([q+I*1.5,-s*.12+H*1.85,W+4],[e*.48,3.6,.65],[-H*.48,0,0]),g.roofSnow,"rsnow")}for(let[I,q]of[[y-.5,-1],[v+.5,1]]){let W=[];for(let H of[-1,1])for(let ot=0;ot<=6;ot++){let j=H*S*ot/6;W.push([j,I,m(j)+.2])}q<0?No(n,W,t.bulbGi??6):No(n,W.filter((H,ot)=>ot%2===0),t.bulbGi??6)}for(let I of[-1,1])for(let q=0;q<7;q++)if(Fe()<.72){let W=-s+q*i/6;n.add(Vt([I*S,W,T-.8],[I*S,W,T-De(3,7.2)],.52,.05,6),g.icicle,"ice")}let C=e*(t.chimLeft?-.44:.44),L=s*.25,k=u+12.5,z=m(C)-4;return n.add(O([C,L,(z+k)/2],[7.2,7.2,k-z]),g.brick,"chim"),n.add(O([C,L,k-.5],[8.6,8.6,1.5]),g.stone,"chim"),n.add(O([C,L,k+.45],[5.2,5.2,.8]),g.dark,"chim"),n.add(O([C,L,k+.8],[8.8,8.8,1.2]),g.snowrim,"rsnow"),{chimney:[C,L,k+2.4],hw:e,hd:s,zR:u}}var Uo=[{name:"Gl\xFChwein & Spiced Cider",stripeA:"red",stripeB:"cream",msg:"Steaming Gl\xFChwein & spiced hot cider!"},{name:"Raclette & Fondue Hut",stripeA:"burgundy",stripeB:"gold",msg:"Melted alpine Raclette over warm bread!"},{name:"Bratwurst & Pretzel Grill",stripeA:"red",stripeB:"cream",msg:"Sizzling N\xFCrnberg sausages & warm pretzels!"},{name:"Roasted Chestnuts",stripeA:"burgundy",stripeB:"gold",msg:"Hot roasted chestnuts in paper cones!"},{name:"Lebkuchen Gingerbread",stripeA:"burgundy",stripeB:"cream",msg:"Warm honey Lebkuchen & frosted hearts!"},{name:"Stollen & Marzipan",stripeA:"red",stripeB:"cream",msg:"Dresdner Christstollen & almond marzipan!"},{name:"Candied Almonds & Cr\xEApes",stripeA:"green",stripeB:"cream",msg:"Cinnamon roasted almonds & sweet cr\xEApes!"},{name:"Hot Spiced Apple Punch",stripeA:"red",stripeB:"gold",msg:"Cinnamon apple Kinderpunsch & cloves!"},{name:"Hand-Carved Wooden Toys",stripeA:"green",stripeB:"cream",msg:"Erzgebirge wooden trains & rocking horses!"},{name:"Nutcrackers & Music Boxes",stripeA:"burgundy",stripeB:"cream",msg:"Hand-painted nutcrackers & Swiss music boxes!"},{name:"Beeswax Candles & Lanterns",stripeA:"green",stripeB:"gold",msg:"Golden beeswax candles & brass star lanterns!"},{name:"Alpine Wool & Mittens",stripeA:"red",stripeB:"cream",msg:"Hand-knitted wool scarves, hats & mittens!"},{name:"Blown Glass Baubles",stripeA:"green",stripeB:"cream",msg:"Hand-blown silvered glass tree ornaments!"},{name:"Pine Wreaths & Mistletoe",stripeA:"green",stripeB:"gold",msg:"Fresh fir Advent wreaths & red ribbons!"},{name:"Church-Steps Choir Cocoa",stripeA:"burgundy",stripeB:"cream",msg:"Whipped-cream hot cocoa by the church steps!"},{name:"Rinkside Waffles & Cocoa",stripeA:"red",stripeB:"cream",msg:"Crisp Belgian waffles & hot chocolate by the ice!"}];function lp(n,t={}){let s=t.gi??7,r=t.theme??0,o=Uo[r%Uo.length],a=Fo(s),l=23;n.add(O([0,0,.8],[32+2.2,16+2.2,1.6]),g.woodd,"base"),n.add(O([0,0,.45],[32+3.4,16+3.4,.9]),g.snowrim,"rsnow");for(let y of[-1,1]){for(let v of[-1,1])n.add(O([y*15,v*7,1.4+l/2],[2.1,2.1,l]),g.wood,"post");n.add(O([y*(16-.9),.5,6.2],[1.4,16-2.4,9.6]),g.woodd,"wall"),n.add(O([y*(16-.9),0,l+.6],[1.8,16,1.8]),g.wood,"post"),n.add(Vt([y*(16-1.4),-7,l-5],[y*10,-7,l+.4],.7,.7,6),g.wood,"post")}n.add(O([0,-7,l+.6],[32,1.8,1.8]),g.wood,"post"),n.add(O([0,7,l+.6],[32,1.8,1.8]),g.wood,"post"),n.add(O([0,8-.9,1.4+l/2],[30,1.6,l]),g.wood,"wall"),n.add(O([0,6,l*.58],[32-4.4,.9,l*.5]),g.warm,"back"),n.add(O([0,8-2.4,l*.6],[32-8.8,.7,l*.34]),g.warm2,"back");for(let y of[-10,0,10])n.add(O([y,8+.1,1.4+l/2],[1.4,.8,l]),g.woodd,"post");n.add(O([0,8+.1,12],[32-1.5,.8,1.4]),g.woodd,"post"),me(n,"back",8+.1,0,16.5,7,6,s,{planter:!1,shutters:!0});for(let y=0;y<4;y++)n.add(Ft([-8+y%2*2.2,8+2.2,2.4+Math.floor(y/2)*1.8],1.1,1.1,5.2,10,[0,Math.PI/2,0]),g.wood,"goods");n.add(O([8.5,8+2.4,4],[5.4,4.2,5.4]),g.wood,"goods"),n.add(O([8.5,8+2.4,7],[5.6,4.4,.8]),g.snowrim,"rsnow"),n.add(O([0,-8+2.6,6],[32-1.6,5,9.4]),g.wood,"counter"),n.add(O([0,-8+2.6,11.1],[32,5.8,1.2]),g.cream,"counter");let c=null;if(r===0){n.add(Ft([-6.5,-8+2.6,14.2],3.8,3.4,4.6,14),g.copper,"goods"),n.add(Ft([-6.5,-8+2.6,16.5],3.1,3.1,.6,14),g.ember,"goods");for(let y=0;y<5;y++){let v=0+y*3;n.add(Ft([v,-8+2.4,13.3],1.1,1.2,2.6,10),y%2?g.redS:g.mug,"goods"),n.add(Ft([v,-8+2.4,14.7],1,1,.6,10),g.foam,"goods")}for(let y of[-8,0,8])n.add(Ft([y,8-3.6,14.2],2.6,2.6,5,12,[Math.PI/2,0,0]),g.wood,"goods");c=[-6.5,-8+2.6,17.5]}else if(r===1){for(let y of[-9.5,0,9.5])n.add(xt([y-1,-8-1.4,l-6.8],1.45,10),g.orange,"heart"),n.add(xt([y+1,-8-1.4,l-6.8],1.45,10),g.orange,"heart"),n.add(Vt([y,-8-1.4,l-9.8],[y,-8-1.4,l-6.4],.12,2.2,6),g.orange,"heart"),n.add(xt([y,-8-2.2,l-7.3],.6,6),g.cream,"heart");for(let y=0;y<5;y++){let v=-10+y*5;n.add(O([v,-8+2.6,13.4],[3.4,3,2.8]),g.orange,"goods"),n.add(O([v,-8+2.6,15],[3.6,3.2,.9]),g.cream,"goods"),n.add(xt([v,-8+2.6,15.8],.65,6),g.redS,"goods")}}else if(r===2){let y=[g.redS,g.gold1,g.gblue,g.gpur,g.green,g.gold];for(let v=0;v<5;v++){let b=-10+v*5;n.add(O([b,-8+2.6,13.6],[3.2,3,3.2]),y[v%y.length],"goods"),n.add(O([b,-8+2.6,13.6],[3.4,.7,3.4]),g.gold,"goods")}for(let v of[-1,1]){let b=v*12;n.add(Ft([b,-8+2.2,13.8],1.2,1.2,3.8,10),g.redS,"goods"),n.add(xt([b,-8+2.2,16.4],1.2,10),g.skin,"goods"),n.add(Ft([b,-8+2.2,18],1.1,1.3,1.8,10),g.dark,"goods")}for(let v=0;v<5;v++){let b=-10+v*5;n.add(xt([b,-8-1.2,l-6.8],1.35,10),[g.redS,g.gold1,g.gem1,g.gem2,g.redS][v],"heart")}}else if(r===3){for(let y of[-9,0,9])vs(n,y,8-2.6,15.6,3.2,"front","wreath");for(let y=0;y<6;y++){let v=-10+y*4,b=2.4+y%3*1.1;n.add(Ft([v,-8+2.6,11.9+b/2],.9,.9,b,10),y%2?g.cream:g.redS,"goods"),n.add(xt([v,-8+2.6,12.4+b],.62,6),g.candle,"bulbs")}}else{n.add(Ft([-6,-8+2.6,13.9],3.2,4,3.8,12),g.iron,"goods"),n.add(xt([-6,-8+2.6,16],3,10,[1,1,.5]),g.ember,"bulbs");for(let y=0;y<4;y++){let v=1.2+y*3.6;n.add(Ft([v,-8+2.6,13.2],1.5,1.8,2.6,10),g.wood,"goods"),n.add(xt([v,-8+2.6,14.7],1.5,8,[1,1,.6]),g.orange,"goods")}c=[-6,-8+2.6,17.2]}let h=g[o.stripeA]??g.red,p=g[o.stripeB]??g.cream,f=8,d=32/f;for(let y=0;y<f;y++){let v=-16+d*(y+.5);n.add(O([v,-8-1.6,l-1.2],[d+.1,5.4,1.1],[.42,0,0]),y%2?p:h,"awn")}let u=l+1.4,_=8.4,m=u+_,x=3.2,M=3.2,A=_/16,S=16+x,T=m-S*A;n.add(si([[-16,u],[16,u],[0,m-.4]],-8,8),g.woodd,"wall");for(let y of[-1,1])n.add(ji([0,m+.4],[y*S,T+.4],-8-M,8+M,2,0),g.roof,"roof"),n.add(ji([0,m+.4],[y*(S+.4),T+.1],-8-M-.3,8+M+.3,1.8,1.7),g.snow,"rsnow");n.add(Ft([0,0,m+1.8],1.6,1.6,(8+M)*2+.6,10,[Math.PI/2,0,0]),g.snowrim,"rsnow");for(let y=0;y<=12;y++){let v=-16+y*16*2/12,b=Math.sin(y/12*Math.PI*3)*.8;n.add(xt([v,-12,l-2.8+b],1.55,8,[1.2,.9,.9]),g.green,"garl"),y%2===0&&n.add(xt([v,-8-4.7,l-3.8+b],.8,6),a,"bulbs")}return n.add(O([-1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,.45]),g.redS,"bow"),n.add(O([1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,-.45]),g.redS,"bow"),n.add(xt([0,-8-4.8,l-2.6],1,8),g.redS,"bow"),n.add(O([-16-1.4,-8+.5,l-4.2],[2,2,3]),g.lamp,"lantern"),n.add(O([-16-1.4,-8+.5,l-2.4],[2.4,2.4,.7]),g.iron,"lantern"),n.add(O([16+3.8,-8-.5,6.8],[5.8,1.2,10.6],[0,0,.14]),g.dark,"board"),n.add(O([16+3.8,-8-1.2,8.4],[4,.4,.55],[0,0,.14]),g.chalk,"board"),n.add(O([16+3.8,-8-1.2,6.5],[3,.4,.55],[0,0,.14]),g.chalk,"board"),{steam:c,topL:[-16,-8,u],topR:[16,-8,u]}}function cp(n){n.add(O([0,0,2],[26+3.6,26+3.6,4]),g.stone,"foot"),n.add(O([0,0,4+56/2],[26,26,56]),g.stonel,"tower");for(let M of[22,37,58.5])n.add(O([0,0,M],[26+2.2,26+2.2,1.8]),g.stone,"course");for(let M of[-1,1])for(let A of[-1,1])n.add(O([M*13,A*13,60/2],[3,3,58]),g.stone,"quoin");let r=47.5,o=(M,A,S)=>{n.add(Ft(M,7.6,7.6,1.6,24,A),g.gold,"clock");let T=A[0]!==0?[M[0],M[1]-.6,M[2]]:[M[0]+(M[0]<0?-.6:.6),M[1],M[2]];if(n.add(Ft(T,6.5,6.5,1.2,24,A),g.face,"clock"),S)for(let y=0;y<12;y++){let v=y/12*Math.PI*2,b=y%3===0?5.1:5.3,D=y%3===0?.85:.48;n.add(O([Math.sin(v)*b,T[1]-.7,r+Math.cos(v)*b],[D,.4,D]),g.dark,"clock")}};o([0,-13-.7,r],[Math.PI/2,0,0],!0),o([-13-.7,0,r],[0,Math.PI/2,0],!1),o([13+.7,0,r],[0,Math.PI/2,0],!1);for(let M of[-1,1])n.add(O([M*(13+1.9),0,r+1.6],[.4,.8,3.8]),g.dark,"clock"),n.add(O([M*(13+1.9),1.3,r],[.4,3,.8]),g.dark,"clock");n.add(O([0,-15,1.2],[13,4.4,2.4]),g.stone,"foot"),n.add(O([0,-13-.5,13.5],[10.4,1.8,19.4]),g.stone,"door"),n.add(si([[-5.2,23.2],[5.2,23.2],[0,29.8]],-13-1.4,-13+.4),g.stone,"door"),n.add(O([0,-13-1.1,11.8],[7.2,.9,15]),g.woodd,"door"),vs(n,0,-13-1.8,14.8,2.5,"front","wreath");for(let M of[-1,1])n.add(O([M*7.8,-13-1.6,16],[2,2,3.2]),g.lamp,"lantern"),n.add(O([M*7.8,-13-1.6,17.9],[2.5,2.5,.8]),g.iron,"lantern");n.add(Ft([0,-13-.7,33.2],4.2,4.2,1.2,18,[Math.PI/2,0,0]),g.stone,"stain"),n.add(Ft([0,-13-1.1,33.2],3.3,3.3,.9,18,[Math.PI/2,0,0]),g.stain1,"stain"),n.add(Ft([0,-13-1.4,33.2],1.6,1.6,.7,14,[Math.PI/2,0,0]),g.stain2,"stain"),n.add(O([0,0,60+.8],[26+1.4,26+1.4,1.6]),g.stone,"course");for(let M of[-1,1])for(let A of[-1,1])n.add(O([M*11,A*11,60+21/2],[4,4,21]),g.stonel,"belfry"),n.add(O([M*(13-4.2),A*(13-1.8),81-2.8],[2.4,3.4,2.6]),g.stone,"belfry"),n.add(O([M*(13-1.8),A*(13-4.2),81-2.8],[3.4,2.4,2.6]),g.stone,"belfry");n.add(O([0,-13+1.8,80],[26,3.4,2]),g.stone,"course"),n.add(O([0,13-1.8,80],[26,3.4,2]),g.stone,"course"),n.add(O([-13+1.8,0,80],[3.4,26,2]),g.stone,"course"),n.add(O([13-1.8,0,80],[3.4,26,2]),g.stone,"course"),n.add(O([0,0,81-2.6],[22,2,2]),g.woodd,"belfry"),n.add(xt([0,0,81-1.5],1.5,8),g.face,"lantern"),n.add(O([0,0,81+1.4],[26+3.4,26+3.4,2.8]),g.stone,"cornice"),n.add(O([0,0,81+3.2],[26+3.6,26+3.6,1.4]),g.snowrim,"rsnow"),n.add(O([0,0,81+5.6],[26-1.2,26-1.2,5.2]),g.stonel,"bellcap");let a=81+8.2,l=52;n.add(Ft([0,0,a+l/2],13*1.34,.45,l,4,[0,0,Math.PI/4]),g.slate,"spire"),n.add(Ft([0,0,a+4.8],13*1.39,13*1.13,9.6,4,[0,0,Math.PI/4]),g.snow,"rsnow"),n.add(Ft([0,0,a+l-5.5],4.2,.52,11,4,[0,0,Math.PI/4]),g.snowrim,"rsnow");for(let[M,A]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let S=M*11.4,T=A*(13-1.6);n.add(Vt([S,T,a],[S,T,a+8.5],1.8,.2,6),g.slate,"pin"),n.add(xt([S,T,a+9],1,8),g.gold,"pin")}let c=a+l;n.add(O([0,0,c+4.4],[1.4,1.4,8.8]),g.gstar,"cross"),n.add(O([0,0,c+6.6],[5.8,1.4,1.4]),g.gstar,"cross");let h=16.5,p=12,f=63,d=32,u=20;n.add(O([0,(p+f)/2,2],[h*2+2.4,f-p+2.4,4]),g.stone,"foot"),n.add(si([[-h,4],[h,4],[h,4+d],[0,4+d+u-.5],[-h,4+d]],p,f),g.stonel,"nave");for(let M of[-1,1]){for(let A=0;A<3;A++){let S=p+10+A*15;n.add(O([M*(h+.5),S,18.5],[1.2,5,14.5]),g.stain1+A%3,"stain"),n.add(O([M*(h+1.1),S,18.5],[.5,.85,14.5]),g.woodd,"stain"),n.add(O([M*(h+1.1),S,22],[.5,5.2,.85]),g.woodd,"stain")}for(let A=0;A<4;A++){let S=p+3+A*14.5;n.add(O([M*(h+1.4),S,16.5],[2.8,2.8,26]),g.stone,"butt"),n.add(O([M*(h+1.4),S,30.2],[3,3,1.2]),g.snowrim,"rsnow")}}let _=u/h,m=h+3.8,x=4+d+u-m*_;for(let M of[-1,1])n.add(ji([0,4+d+u+.4],[M*m,x+.4],p-.5,f+3.2,2.4,0),g.slate,"roof"),n.add(ji([0,4+d+u+.4],[M*(m+.4),x+.1],p-.5,f+3.6,2,1.9),g.snow,"rsnow");return n.add(Ft([0,(p+f)/2+1.5,4+d+u+2],1.8,1.8,f-p+4.4,12,[Math.PI/2,0,0]),g.snowrim,"rsnow"),n.add(Ft([0,f+2,4+(d-4)/2],13.5,13.5,d-4,14),g.stonel,"apse"),n.add(Vt([0,f+2,4+d-4],[0,f+2,4+d+12],15.2,.4,14),g.slate,"roof"),n.add(Vt([0,f+2,4+d-1.2],[0,f+2,4+d+12.6],12.6,.5,14),g.snow,"rsnow"),n.add(O([0,f+15.4,18.5],[4.6,1.2,12.5]),g.stain1,"stain"),{bellLocal:[0,0,81-3.6],clockLocal:[0,-13-2.15,r],spireTop:[0,0,c+6]}}function ou(n,t={}){let e=t.H??130,i=t.R??34,s=t.tiers??9,r=!!t.xmas,o=t.seed??3,a=(u=>()=>(u=u*16807%2147483647,u/2147483647))(o*977+13),l=e*.09,c=u=>i*(1-u*.86)+2.2;n.add(Ft([0,0,l*.65],i*.11,i*.16,l*1.6,12),g.wood,"trunk");let h=[];for(let u=0;u<s;u++){let _=u/(s-1),m=l+_*e*.8,x=c(_),M=e*(r?.112:.132)*(1-_*.25),A=Math.round((r?10:8)+(1-_)*6),S=r?g.pine:u%2===0?g.spruceA:g.pine;n.add(Vt([0,0,m-M*.82],[0,0,m+M*.7],x*(r?.8:.62),x*.18,12),S,"foliage");for(let T=0;T<A;T++){let y=T/A*Math.PI*2+u*.68+(a()-.5)*.24,v=x*(.9+a()*.18),b=[Math.cos(y)*v,Math.sin(y)*v,m-M*(.82+a()*.24)],D=[Math.cos(y)*x*.12,Math.sin(y)*x*.12,m+2],C=Math.max(1.9,x*(r?.22:.18));if(n.add(Vt(D,b,C,C*(r?.24:.12),7),S,"foliage"),r)n.add(xt(b,C*.28,7,[1.1,1.1,.65]),S,"foliage");else for(let L of[-1,1]){let k=y+L*.34,z=[D[0]*.42+b[0]*.58,D[1]*.42+b[1]*.58,D[2]*.42+b[2]*.58],I=[z[0]+Math.cos(k)*v*.26,z[1]+Math.sin(k)*v*.26,b[2]-.6];n.add(Vt(z,I,C*.52,C*.09,6),S,"foliage")}if(r?a()<.66:a()<.86){let L=[D[0]*.34+b[0]*.66,D[1]*.34+b[1]*.66,D[2]*.34+b[2]*.66+C*.46];n.add(xt(L,C*(r?.52:.58),9,[1.55,.88,.4],[0,.36,y]),g.snow,"rsnow")}h.push([b[0]*.89,b[1]*.89,b[2]+.7,y,_])}}if(n.add(Vt([0,0,l+e*.74],[0,0,l+e*.99],5.2,.6,10),g.pine,"foliage"),n.add(Vt([0,0,l+e*.85],[0,0,l+e*1],2.9,.4,10),g.snow,"rsnow"),!r){for(let u=0;u<8;u++){let _=h[Math.floor(a()*h.length)];n.add(xt([_[0],_[1],_[2]-1.8],1.5,8,[1,1,1.45]),g.wood,"cone")}return{top:l+e}}let p=190;for(let u=0;u<p;u++){let _=.04+u/p*.88,m=_*Math.PI*2*5.2,x=l+_*e*.78-2,M=c(_)*.91,A=-Math.abs(Math.sin(_*Math.PI*16))*1.1;n.add(xt([Math.cos(m)*M,Math.sin(m)*M,x+A],.92,8),u%4===0?g.gold2:g.gold1,"garland")}let f=[g.redS,g.gold1,g.gem1,g.gem2,g.redS,g.gstar,g.flake];for(let u=0;u<84;u++){let _=h[Math.floor(a()*h.length)],m=Math.hypot(_[0],_[1])+.6;n.add(xt([Math.cos(_[3])*m,Math.sin(_[3])*m,_[2]-.4],2.15,10),f[u%f.length],"bauble")}for(let u=0;u<76;u++){let _=h[Math.floor(a()*h.length)],m=_[3]+(a()-.5)*.22,x=Math.hypot(_[0],_[1])+.5,M=u%5===0?g.fairyR:u%2===0?g.gold1:g.gold2;n.add(xt([Math.cos(m)*x,Math.sin(m)*x,_[2]+.5],1,8),M,"bulbs")}for(let u=0;u<12;u++){let _=.14+u/12*.68,m=u*2.39996,x=c(_)*.93,M=l+_*e*.78-1.5,A=Math.cos(m)*x,S=Math.sin(m)*x;n.add(O([A,S,M],[4,1.4,2.2],[0,0,m+Math.PI/2]),g.redS,"bow"),n.add(xt([A,S,M],1.1,8),g.gold1,"bow")}let d=l+e;return n.add(Ft([0,0,d+1.5],.9,.9,4,10),g.gold,"star"),n.add(Yf(0,0,d+8.5,10.2,4.2,3.6),g.gstar,"star"),{top:d,starZ:d+9,surf:h}}function hp(n){let t=[g.redS,g.green,g.gblue,g.gpur,g.gold,g.orange];[[-26,-16,9.2,.3],[-10,-24,11,-.2],[10,-25,10,.5],[26,-15,10.6,.1],[29,8,8.6,.6],[14,24,9.4,-.3],[-12,24,9,.4],[-28,10,8.8,-.5],[-20,-30,7.6,.2],[20,-29,7.8,-.4]].forEach(([i,s,r,o],a)=>{let l=t[a%t.length],c=a%2===0?g.gold:g.cream,h=r/2;n.add(O([i,s,h],[r,r,r],[0,0,o]),l,"gift"+a),n.add(O([i,s,r-.3],[r+.8,r+.8,1.4],[0,0,o]),l,"gift"+a),n.add(O([i,s,h+.1],[r+.4,1.4,r+.5],[0,0,o]),c,"gift"+a),n.add(O([i,s,h+.1],[1.4,r+.4,r+.5],[0,0,o]),c,"gift"+a),n.add(xt([i-1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a),n.add(xt([i+1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a)})}function ri(n,t,e,i=7,s=6){let r=s+1,o=Hn(6,1),a=l=>[t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l,t[2]+(e[2]-t[2])*l-4*i*l*(1-l)];for(let l=0;l<r;l++){let c=a(l/r),h=a((l+1)/r);n.add(Vt(c,h,.16,.16,5),g.iron,"wire",o),l>0&&n.add(xt([c[0],c[1],c[2]-.95],1.15,8),l%3?g.festoon:g.gold2,"bulbs")}}function up(n){let o=27.349999999999998;n.add(xt([0,0,7.92],9,22,[1.02,1.02,.9]),g.snow,"body"),n.add(xt([0,0,19.18],6.5,20,[1,1,.96]),g.snow,"body"),n.add(xt([0,0,o],4.8,18),g.snow,"body"),n.add(Ft([0,0,o+4.8*.8],5.8,5.8,.7,18,[.06,.1,0]),g.coal,"hat"),n.add(Ft([.3,-.2,o+4.8*.8+4.3],3.3,3.6,8.2,16,[.06,.1,0]),g.coal,"hat"),n.add(Ft([.1,-.1,o+4.8*.8+1.5],3.6,3.6,1.5,16,[.06,.1,0]),g.redS,"hat"),n.add(xt([2.8,-2.5,o+4.8*.8+1.8],.9,8),g.green,"hat"),n.add(xt([3.3,-2.9,o+4.8*.8+2.1],.55,6),g.redS,"hat"),n.add(Vt([0,-4.8*.88,o-.3],[-.8,-4.8*.88-4.4,o-.9],1.15,.12,10),g.carrot,"nose");for(let a of[-1,1])n.add(xt([a*1.9,-4.8*.88,o+1.2],.58,8),g.coal,"face"),n.add(xt([a*2.5,-4.8*.82,o-.4],.75,8,[1.1,.5,.8]),g.blush,"body");for(let a=0;a<5;a++){let l=a/4-.5;n.add(xt([l*4,-4.8*.85,o-1.5+l*l*2.2],.42,6),g.coal,"face")}n.add(Ft([0,0,19.18+6.5*.78],6.5*.86,6.5*.88,2.5,18),g.redS,"scarf"),n.add(Ft([0,0,19.18+6.5*.78],6.5*.9,6.5*.9,.7,18),g.cream,"scarf"),n.add(Vt([1.9,-6.5*.78,19.18+6.5*.65],[2.7,-6.5*.96,19.18-1.4],1.35,1.15,8),g.redS,"scarf");for(let a=0;a<3;a++)n.add(xt([0,-6.5*.97,19.18+1.2-a*2.4],.68,8),g.coal,"btn");for(let a of[-1,1])n.add(Vt([a*6.5*.82,0,19.18+1],[a*(6.5+6.2),-.6,19.18+4.4],.55,.36,6),g.wood,"arm"),n.add(Vt([a*(6.5+3.8),-.4,19.18+3.5],[a*(6.5+6.4),-.6,19.18+7.4],.32,.2,6),g.wood,"arm"),n.add(Vt([a*(6.5+6.2),-.6,19.18+4.4],[a*(6.5+8.4),-.6,19.18+5.6],.32,.2,6),g.wood,"arm");return n.add(O([6.5+6.4,-1,19.18+2.2],[2.4,2.4,3.2]),g.lamp,"lantern"),n.add(O([6.5+6.4,-1,19.18+4],[2.8,2.8,.7]),g.iron,"lantern"),{top:o+9}}function dp(n){return n.add(Ft([0,0,1.2],3.1,2.3,2.4,12),g.iron,"lamp"),n.add(Ft([0,0,17.5],.95,.78,32.5,10),g.iron,"lamp"),n.add(O([0,0,32.2],[6.4,.85,.85]),g.iron,"lamp"),n.add(Ft([0,0,34],2.9,2.9,1.2,10),g.iron,"lamp"),n.add(O([0,0,37.5],[4.2,4.2,6]),g.lamp,"lantern"),n.add(Ft([0,0,41.4],3.3,.5,3,10),g.iron,"lamp"),n.add(xt([0,0,43.1],1.4,8,[1,1,.7]),g.snow,"rsnow"),vs(n,0,-1.6,24.5,3,"front","wreath"),{top:[0,0,35.5]}}function oc(n){n.add(Ft([0,0,6],5.2,5.2,12,16),g.wood,"barrel"),n.add(Ft([0,0,2.6],5.5,5.5,.9,16),g.iron,"barrel"),n.add(Ft([0,0,9.4],5.5,5.5,.9,16),g.iron,"barrel"),n.add(Ft([0,0,12.2],4.8,4.8,.6,16),g.snow,"rsnow"),n.add(xt([0,0,13.3],3.8,12,[1,1,.48]),g.snow,"rsnow"),n.add(xt([0,0,14.3],2.4,10,[1,1,.7]),g.orange,"barrel")}function Oo(n){n.add(O([0,0,6.2],[20,5.2,1.4]),g.wood,"bench"),n.add(O([0,2.3,10.6],[20,1.2,5.8]),g.wood,"bench");for(let t of[-1,1])n.add(O([t*8.6,0,3.1],[1.6,4.4,6.2]),g.iron,"bench"),n.add(O([t*8.6,2.3,8.2],[1.6,1.4,10.6]),g.iron,"bench");n.add(O([0,0,7.2],[18.2,4.4,1]),g.snowrim,"rsnow"),n.add(O([0,2.3,13.8],[19.4,1.8,1.1]),g.snow,"rsnow")}function fp(n,t=18){for(let i of[-1,1])n.add(O([i*(t/2),0,24/2],[2.4,2.4,24]),g.wood,"post"),n.add(Vt([i*(t/2-.8),0,24-5.5],[i*(t/2-4.8),0,24-.6],.7,.7,6),g.wood,"post"),n.add(O([i*(t/2),0,24+2.6],[2.4,2.4,3.4]),g.lamp,"lantern"),n.add(O([i*(t/2),0,24+4.7],[3,3,.9]),g.iron,"lantern");n.add(O([0,0,24],[t+4.4,2.8,2.2]),g.wood,"post"),n.add(O([0,0,24+1.6],[t+4.8,3.2,1.5]),g.snowrim,"rsnow");for(let i of[-1.5,1.5]){for(let s=0;s<=8;s++){let r=-t/2+s*t/8,o=Math.sin(s/8*Math.PI)*1.4;n.add(xt([r,i,24-1.4-o],1.6,8,[1.2,.9,.9]),g.green,"garl"),s%2===0&&n.add(xt([r,i*1.4,24-2.3-o],.82,6),g.festoon,"bulbs")}n.add(O([0,i*1.35,23],[3.6,1,2.2]),g.redS,"bow")}}function au(n,t=0,e=!1){let i=new n,s=(u=>()=>(u=u*16807%2147483647,u/2147483647))(t*1777+53);if(t===2){i.add(Vt([0,0,0],[.025,-.015,.34],.052,.033,7),g.wood,1),i.add(Vt([.025,-.015,.32],[-.02,.02,.88],.032,.01,6),g.wood,1),i.add(Vt([.01,-.005,.54],[.11,-.06,.84],.02,.007,5),g.wood,1);let u=6;for(let _=0;_<u;_++){let m=_/(u-1),x=.28+m*.58,M=(.31*(1-m*.58)+.04)*(.88+s()*.24),A=.02*Math.sin(_*1.9),S=-.015*Math.cos(_*1.6);i.add(Vt([A,S,x-.05],[A,S,x+.08],M*.58,M*.16,7),g.pineOlive,1);let T=5+_%2;for(let y=0;y<T;y++){if(_<3&&y===1&&s()<.45)continue;let v=y/T*Math.PI*2+_*1.2+(s()-.5)*.45,b=M*(.8+s()*.34),D=.06*(1-m*.5),C=[A+Math.cos(v)*.025,S+Math.sin(v)*.025,x+.02],L=[A+Math.cos(v)*b*.55,S+Math.sin(v)*b*.55,x-D*.5],k=[A+Math.cos(v)*b,S+Math.sin(v)*b,x-D+.025],z=Math.max(.028,M*.24);if(e){i.add(Vt(C,k,z*.92,.012,3),g.pineOlive,1),s()<.52&&i.add(Vt([L[0],L[1],L[2]+z*.6],k,z*.54,.008,3),g.roofSnow,1);continue}i.add(Vt(C,L,z*.72,z*.95,6),g.pineOlive,1),i.add(Vt(L,k,z*.95,.01,6),g.pineOlive,1),s()<.52&&i.add(Vt([L[0]*.85,L[1]*.85,L[2]+z*.42],[k[0]*.92,k[1]*.92,k[2]+.018],z*.58,.008,5),g.roofSnow,1)}}return i.add(Vt([-.02,.02,.82],[-.025,.025,.99],.085,.01,7),g.pineOlive,1),i.add(Vt([.09,-.05,.76],[.12,-.07,.91],.068,.01,6),g.pineOlive,1),i.add(Vt([-.02,.02,.89],[-.025,.025,.99],.048,.008,6),g.roofSnow,1),i.geometry()}let r=t===0,o=t===1,a=r?g.spruceDark:o?g.firBlue:g.spruceC,l=r?8:o?7:5,c=r?.23:o?.28:.39,h=r?.17:o?.12:.07,p=r?.7:o?.72:.76,f=r?.48:o?.94:.68,d=o?.72:.48;i.add(Vt([0,0,0],[0,0,.9],r?.044:.05,.011,7),g.woodd,1);for(let u=0;u<l;u++){let _=u/(l-1),m=h+_*p,x=r?Math.pow(1-_*.82,1.12):1-_*.76,M=c*x+.022,A=(r?.155:.12)*(1-_*.35);i.add(Vt([0,0,m-A*.75],[0,0,m+.085],M*.74,M*.18,7),a,1),o&&_>.25&&i.add(Vt([0,0,m-A*.35],[0,0,m+.1],M*.68,M*.16,7),g.roofSnow,1);let S=Math.round((r?6:5)+(1-_)*3);for(let T=0;T<S;T++){let y=T/S*Math.PI*2+u*.92+(s()-.5)*.38,v=M*(.82+s()*.3),b=[Math.cos(y)*v,Math.sin(y)*v,m-A*(.7+s()*.38)],D=[Math.cos(y)*M*.12,Math.sin(y)*M*.12,m+.025],C=Math.max(.03,M*.26);if(i.add(Vt(D,b,C,C*.36,e?3:6),a,1),s()<f){let L=[D[0]*.3+b[0]*.7,D[1]*.3+b[1]*.7,D[2]*.3+b[2]*.7+C*.52];if(e){i.add(Vt(L,b,C*d,.009,3),g.roofSnow,1);continue}i.add(xt(L,C*d,6,[1.42,.92,o?.56:.4],[0,.32,y]),g.roofSnow,1)}}}return i.add(Vt([0,0,.8],[0,0,1.03],.068,.007,7),a,1),(o||!r)&&i.add(Vt([0,0,.86],[0,0,1.02],o?.056:.038,.007,6),g.roofSnow,1),i.geometry()}function lu(n,t=!1){let e=new n,i=[[[0,0,0],[.03,-.02,.48],[.09,-.05,.98],.038],[[-.03,.02,0],[-.08,.06,.42],[-.19,.13,.86],.03],[[.02,.03,0],[.07,.09,.38],[.16,.18,.78],.026]];for(let[r,o,a,l]of i){e.add(Vt(r,o,l,l*.66,7),g.birch,1),e.add(Vt(o,a,l*.64,l*.2,6),g.birch,1);for(let c of t?[]:[.28,.58,.85]){let h=r[0]+(o[0]-r[0])*c,p=r[1]+(o[1]-r[1])*c,f=r[2]+(o[2]-r[2])*c;e.add(Ft([h,p,f],l*(1-c*.28)*1.03,l*(1-c*.28)*1.02,.022,7),g.woodd,1)}}let s=[[[.03,-.02,.48],[.24,.09,.76]],[[.06,-.03,.65],[-.07,-.22,.9]],[[.07,-.04,.75],[.22,-.14,.96]],[[-.08,.06,.44],[-.26,.18,.74]],[[-.13,.09,.64],[-.04,.25,.85]],[[.07,.09,.4],[.24,.22,.68]]];for(let[r,o]of s){e.add(Vt(r,o,.016,.006,5),g.birch,1);let a=[(r[0]+o[0])*.5,(r[1]+o[1])*.5,(r[2]+o[2])*.5+.016];t||e.add(xt(a,.038,6,[1.6,.9,.45]),g.roofSnow,1)}return e.geometry()}function cu(n,t=!1){let e=new n,i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(9137);e.add(Vt([0,0,0],[.01,-.01,.96],.046,.009,7),g.woodd,1);let s=6;for(let r=0;r<s;r++){let o=r/(s-1),a=.22+o*.66,l=.27*(1-o*.7)+.03,c=5;for(let h=0;h<c;h++){let p=h/c*Math.PI*2+r*1.05+(i()-.5)*.4,f=l*(.8+i()*.35),d=[Math.cos(p)*f,Math.sin(p)*f,a+.02-.05*(1-o)];e.add(Vt([0,0,a],d,.019,.006,5),g.larchWinter,1);let u=[d[0]*.76,d[1]*.76,d[2]+.012];if(t){e.add(Vt(u,[...d.slice(0,2),d[2]+.025],l*.23,.014,4),i()<.58?g.roofSnow:g.larchWinter,1);continue}e.add(xt(u,Math.max(.036,l*.22),6,[1.45,.95,.36],[0,.1,p]),g.larchWinter,1),i()<.58&&e.add(xt([u[0],u[1],u[2]+.018],Math.max(.028,l*.17),5,[1.3,.85,.28],[0,.1,p]),g.roofSnow,1)}}return e.geometry()}function pp(n){let t=new n,e=[[[0,0,.24],.52,[1.3,.92,.74],[.14,-.18,.4]],[[.42,.22,.16],.36,[1.15,1.05,.64],[-.16,.22,1.3]],[[-.38,.24,.14],.31,[1.22,.88,.58],[.2,.12,2.4]]];for(let[i,s,r,o]of e)t.add(xt(i,s,6,r,o),g.stone,1),t.add(xt([i[0]-.03,i[1]-.02,i[2]+s*r[2]*.54],s*.86,7,[r[0]*.94,r[1]*.94,.36],o),g.roofSnow,1);return t.geometry()}function mp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*733+19);[[0,0,3.2*t,5.4*t,[1.25,.95,.72]],[4.4*t,2.2*t,2.1*t,3.6*t,[1.1,1.2,.68]],[-3.6*t,2.6*t,1.8*t,3*t,[1.2,.9,.62]]].forEach(([r,o,a,l,c])=>{let h=[i()*.3,i()*.3,i()*3.14];n.add(xt([r,o,a*.55],l,7,c,h),g.stone,"rock"),n.add(xt([r-.3*t,o-.2*t,a*.55+l*c[2]*.52],l*.84,8,[c[0]*.96,c[1]*.96,.38],h),g.snow,"rsnow")})}function hu(n,t){for(let e=0;e<t.length;e++){let[i,s,r]=t[e];if(n.add(Ft([i,s,r+3.8],1,.88,8,7),g.wood,"fence"),n.add(xt([i,s,r+8],1.25,7,[1.08,1.08,.58]),g.snowrim,"rsnow"),e<t.length-1){let[o,a,l]=t[e+1];for(let c of[2.7,5.6])n.add(Vt([i,s,r+c],[o,a,l+c],.56,.52,6),g.wood,"fence"),n.add(Vt([i,s,r+c+.5],[o,a,l+c+.5],.46,.44,6),g.snow,"rsnow")}}}function gp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*613+7),s=e%2===0?g.spruceA:g.spruceC;for(let r=0;r<7;r++){let o=r/7*Math.PI*2+i()*.4,a=(5.5+i()*3)*t,l=[Math.cos(o)*a,Math.sin(o)*a,(2.2+i()*2.2)*t];n.add(Vt([0,0,.8*t],l,2.2*t,.45*t,6),s,"shrub"),i()<.78&&n.add(xt([l[0]*.65,l[1]*.65,l[2]*.75+1*t],1.65*t,7,[1.4,.9,.42],[0,.2,o]),g.snow,"rsnow")}}function xp(n){n.add(Ft([0,0,11.5],1.25,1.05,23,8),g.wood,"post"),n.add(xt([0,0,23.3],1.45,8,[1.1,1.1,.6]),g.snowrim,"rsnow"),n.add(O([3.8,0,19.2],[8.2,1,2.5],[0,0,.18]),g.woodd,"board"),n.add(O([3.8,0,20.6],[8,1.1,.55],[0,0,.18]),g.snow,"rsnow"),n.add(O([-3.5,0,16],[7.6,1,2.4],[0,0,-.25]),g.wood,"board"),n.add(O([-3.5,0,17.4],[7.4,1.1,.55],[0,0,-.25]),g.snow,"rsnow"),n.add(O([3.4,0,21.8],[6.8,.6,.6]),g.iron,"arm"),n.add(Ft([6.2,0,20.5],.22,.22,2.2,6),g.iron,"arm"),n.add(O([6.2,0,18.2],[2.6,2.6,3.2]),g.lamp,"bulb"),n.add(Ft([6.2,0,20.1],1.8,.5,1,8),g.iron,"cap")}function Qi(n,t,e,i,s,r,o,a=g.roof,l=!0,c=2.6,h={}){let p=r+o,f=h.gi??2,d=h.wallMat??g.plaster;if(l){let u=i+c,_=p-u/i*o,m=e-s-c*.85,x=e+s+c*.85,M=x-m,A=Math.min(1.5,u*.11),S=Math.min(1.05,M*.045),T=Math.max(i*.6,u-A),y=p-T/i*o;for(let v of[-1,1])if(n.add(ji([t,p+.5],[t+v*u,_+.5],m,x,2.1,0),a,"roof"),n.add(ji([t,p+.55],[t+v*T,y+.55],m+S,x-S,1.58,1.45),g.roofSnow,"rsnow"),h.snowGuard!==!1&&M>=18){let b=t+v*u*.74,D=p-u*.74/i*o+2.05;n.add(O([b,e,D],[.95,M-3,1.05]),g.timber,"beam")}if(n.add(Ft([t,e,p+1.65],1.25,1.25,Math.max(2,M-S*1.8),10,[Math.PI/2,0,0]),g.roofSnow,"rsnow"),h.dormer){let v=Array.isArray(h.dormer)?h.dormer:[h.dormer];for(let b of v){let D=t+b*i*.48,C=p-.48*o+1.25;n.add(O([D+b*1.2,e,C],[i*.46,5.8,5]),d,"wall"),n.add(O([D+b*(i*.23+1.35),e,C+.15],[.65,2.8,3.1]),Er(f),"win");for(let L of[-1,1])n.add(O([D+b*1.35,e+L*1.8,C+3.1],[i*.54,4.1,.85],[-L*.48,0,0]),a,"roof"),n.add(O([D+b*1.25,e+L*1.65,C+3.65],[i*.46,3.3,.6],[-L*.48,0,0]),g.roofSnow,"rsnow")}}}else{let u=s+c,_=p-u/s*o,m=t-i-c*.85,M=t+i+c*.85-m,A=Math.atan2(p-_,u),S=Math.hypot(u,p-_),T=Math.min(1.5,S*.11),y=Math.min(1.05,M*.045),v=Math.max(4,S-T);for(let b of[-1,1]){let D=e+b*u*.5,C=(p+_)*.5+1,L=T*.5,k=D-b*Math.cos(A)*L,z=C+Math.sin(A)*L+1.28;if(n.add(O([t,D,C],[M,S,2],[-b*A,0,0]),a,"roof"),n.add(O([t,k,z],[Math.max(2,M-y*2),v,1.48],[-b*A,0,0]),g.roofSnow,"rsnow"),h.snowGuard!==!1&&M>=18){let I=e+b*u*.74,q=p-u*.74/s*o+2.15;n.add(O([t,I,q],[M-3,.95,1.05]),g.timber,"beam")}}if(n.add(Ft([t,e,p+1.75],1.25,1.25,Math.max(2,M-y*1.8),10,[0,Math.PI/2,0]),g.roofSnow,"rsnow"),h.dormerFront){let b=e-s*.48,D=p-.48*o+1.3;n.add(O([t,b-1.1,D],[5.8,s*.46,5]),d,"wall"),n.add(O([t,b-(s*.23+1.25),D+.15],[2.8,.65,3.1]),Er(f),"win");for(let C of[-1,1])n.add(O([t+C*1.8,b-1.25,D+3.1],[4.1,s*.54,.85],[0,C*.48,0]),a,"roof"),n.add(O([t+C*1.65,b-1.15,D+3.65],[3.3,s*.46,.6],[0,C*.48,0]),g.roofSnow,"rsnow")}}}function xs(n,t,e,i,s,r=g.brick){return n.add(O([t,e,(i+s)/2],[5.4,5.4,s-i]),r,"chim"),n.add(O([t,e,s-.4],[6.6,6.6,1.2]),g.stone,"chim"),n.add(O([t,e,s+.55],[6.8,6.8,.9]),g.snowrim,"rsnow"),[t,e,s+1.8]}function vp(n,t,e,i,s,r=g.red,o=g.cream){let a=Math.max(4,Math.round(s/3.4)),l=s/a;for(let c=0;c<a;c++){let h=t-s/2+l*(c+.5);n.add(O([h,e-1.8,i],[l+.08,3.8,.85],[.38,0,0]),c%2?o:r,"awn")}}function _p(n,t={}){let e=(t.w??50)/2,i=(t.d??44)/2,s=t.gi??1,r=13,o=35,a=21,l=o+a;n.add(O([0,2.2,r/2],[e*2-1.2,i*2-4.8,r]),g.stonel,"base"),n.add(O([0,-i+3.8,r/2],[e*2-4,1.6,r-1]),g.woodd,"arcade");let c=5;for(let u=0;u<c;u++){let _=-e+2.2+u*(e*2-4.4)/(c-1);if(n.add(O([_,-i+1.4,r/2],[3.6,3.2,r]),g.stone,"pier"),u<c-1){let m=_+(e*2-4.4)/((c-1)*2);n.add(O([m,-i+1.4,r-1.6],[(e*2-4.4)/(c-1),3.2,3.2]),g.stone,"arch"),n.add(xt([m,-i+2.4,r-3.6],.85,8),Fo(6),"bulbs")}}n.add(O([0,-i+3,6.4],[7.2,1.2,11.8]),g.wood,"door"),vs(n,0,-i+.1,11.4,2.5,"front","wreath"),n.add(O([0,0,(r+o)/2],[e*2,i*2,o-r]),g.ochre,"wall"),n.add(O([0,0,r+.6],[e*2+1.4,i*2+1.4,1.5]),g.stone,"cornice"),n.add(O([0,0,o-.6],[e*2+1.4,i*2+1.4,1.5]),g.stone,"cornice");for(let u of[-1,1])for(let _ of[-1,1])n.add(O([u*(e-1),_*(i-1),(r+o)/2],[2.4,2.4,o-r]),g.stone,"quoin");for(let u of[-e*.64,-e*.22,e*.22,e*.64])me(n,"front",-i,u,19.5,5.4,7.6,s,{planter:!0,shutters:!1}),me(n,"front",-i,u,29.5,5,6.8,s,{planter:!1,shutters:!0}),me(n,"back",i,u,19.5,5.2,7.2,s,{planter:!1,shutters:!1}),me(n,"back",i,u,29.5,4.8,6.6,s,{planter:!1,shutters:!1});for(let[u,_]of[["left",-e],["right",e]])for(let m of[-i*.52,0,i*.52])me(n,u,_,m,19.5,5.2,7.2,s,{planter:!1,shutters:!0}),me(n,u,_,m,29.5,4.8,6.6,s,{planter:!1,shutters:!1});n.add(si([[-e,o],[e,o],[0,l]],-i+.5,i-.5),g.ochre,"gable"),Qi(n,0,0,e,i-1.2,o,a,g.terracotta,!0,2.2,{dormer:[-1,1],wallMat:g.ochre,gi:s});for(let u of[-1,1]){let _=u*(i+.4),m=6;for(let x=0;x<m;x++){let M=x/m,A=e*2*(1-M*.82),S=o+M*a,T=a/m+1.2;n.add(O([0,_,S+T*.45],[A,2.2,T]),g.ochre,"step"),n.add(O([0,_,S+T+.1],[A+1.4,2.8,1]),g.stone,"step"),n.add(O([0,_,S+T+.85],[A+1.5,3,.85]),g.snowrim,"rsnow")}me(n,u<0?"front":"back",u*(i+1.2),0,o+7.5,5.4,6.6,s,{planter:!1})}n.add(Ft([0,-i-1.8,o+15.2],3.2,3.2,1,14,[Math.PI/2,0,0]),g.gold,"crest"),n.add(Ft([0,-i-2.1,o+15.2],2.5,2.5,.8,14,[Math.PI/2,0,0]),g.face,"crest");let h=-e-.5,p=-i-.5;n.add(Vt([h,p,11.5],[h,p,16.5],.8,4.6,8),g.stone,"turret"),n.add(Ft([h,p,28.5],4.5,4.5,24,8),g.ochre,"turret");for(let u of[-.8,-1.57,-2.35])n.add(O([h+Math.cos(u)*4.4,p+Math.sin(u)*4.4,26],[1.8,1.8,5.4],[0,0,u]),Er(s),"win");n.add(Vt([h,p,40.5],[h,p,54],5.3,.4,8),g.slate,"spire"),n.add(Vt([h,p,42.5],[h,p,53.5],4.1,.4,8),g.snow,"rsnow"),n.add(xt([h,p,54.8],1,8),g.gold,"spire"),n.add(Ft([0,0,l+4],3.8,3.8,7.5,8),g.woodd,"cupola"),n.add(Ft([0,0,l+5.2],2.6,2.6,4.2,8),g.lamp,"lantern"),n.add(Vt([0,0,l+7.8],[0,0,l+16.5],4.6,.35,8),g.slate,"spire"),n.add(xt([0,0,l+17.2],.95,8),g.gold,"spire");let f=[];for(let u=0;u<=10;u++)f.push([-e+u*e*2/10,-i-.9,r+.6]);return No(n,f,6),{chimney:xs(n,e*.52,i*.35,o+4,l+9)}}function yp(n){n.add(Ft([0,0,1.1],11.2+1.8,11.2+1.2,2.2,8),g.stone,"base"),n.add(Ft([0,0,2.5],11.2,11.2,.9,8),g.stonel,"base");let e=12.2;for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8,o=Math.cos(r)*(11.2-1.1),a=Math.sin(r)*(11.2-1.1);n.add(Ft([o,a,2.9+e/2],.62,.56,e,8),g.iron,"post");let l=(s+1)/8*Math.PI*2+Math.PI/8,c=Math.cos(l)*(11.2-1.1),h=Math.sin(l)*(11.2-1.1);s!==6&&(n.add(Vt([o,a,5.8],[c,h,5.8],.36,.36,6),g.iron,"rail"),n.add(Vt([o,a,6.2],[c,h,6.2],.3,.3,6),g.snowrim,"rsnow")),n.add(xt([(o+c)/2,(a+h)/2,2.9+e-.5],1.35,7,[1.3,1,.8]),g.green,"garl"),n.add(xt([o*1.03,a*1.03,2.9+e-1.2],.78,7),Fo(14),"bulbs")}let i=2.9+e;return n.add(Ft([0,0,i+3.4],11.2+2.4,3.2,6.8,8,[0,0,Math.PI/8]),g.slate,"roof"),n.add(Ft([0,0,i+4],11.2+1.5,2.9,5.8,8,[0,0,Math.PI/8]),g.snow,"rsnow"),n.add(Ft([0,0,i+8.85],3.5,.3,4.7,8,[0,0,Math.PI/8]),g.slate,"roof"),n.add(xt([0,0,i+11.8],.95,8),g.gold,"finial"),n.add(xt([0,0,i-.8],1.5,8),g.lamp,"lantern"),{}}function Mp(n,t={}){let e=(t.w??32)/2,i=(t.d??44)/2,s=t.gi??3,r=12.5,o=26.5,a=16.5;n.add(O([0,0,r/2],[e*2,i*2,r]),g.stone,"base"),n.add(O([0,0,(r+o)/2],[e*2+.8,i*2+.8,o-r]),g.plaster,"wall");for(let c of[-1,1]){for(let h of[-e,0,e])n.add(O([h,c*(i+.5),(r+o)/2],[1.4,.8,o-r]),g.timber,"beam");n.add(O([0,c*(i+.5),r+.4],[e*2+1.2,.9,1.4]),g.timber,"beam")}n.add(si([[-e-.4,o],[e+.4,o],[0,o+a]],-i-.4,i+.4),g.larch,"gable"),Qi(n,0,0,e+.4,i+.4,o,a,g.shingleWood,!0,2.8,{dormer:-1,wallMat:g.larch,gi:s}),n.add(O([0,-i-.5,6.2],[6.6,1.2,12]),g.woodd,"door"),n.add(O([0,-i-2.6,o+a*.52],[2,5.2,1.6]),g.timber,"beam");for(let c of[-1,1])me(n,"front",-i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0}),me(n,"back",i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0});for(let c of[-i*.48,i*.48])me(n,"left",-e,c,19.2,5,6.2,s,{planter:!0,shutters:!0}),me(n,"right",e,c,19.2,5,6.2,s,{planter:!1,shutters:!1});return n.add(O([e+4.5,8,11.5],[9.5,16,2.2],[-.08,0,0]),g.woodd,"flume"),n.add(O([e+4.5,8,12.3],[8,15.6,1],[-.08,0,0]),g.ice,"ice"),{chimney:xs(n,-e*.48,i*.3,o+3,o+a+7),wheelLocal:[e+4.2,-2,7.6]}}function bp(n,t){let e=new n,i=Hn(t,230),s=9.2;e.add(Ft([0,0,0],1.3,1.3,6.4,8,[0,0,Math.PI/2]),g.timber,i);for(let r of[-2,2])for(let a=0;a<12;a++){let l=a/12*Math.PI*2,c=(a+1)/12*Math.PI*2;e.add(Vt([r,Math.cos(l)*s,Math.sin(l)*s],[r,Math.cos(c)*s,Math.sin(c)*s],.72,.72,6),g.wood,i),a%2===0&&e.add(Vt([r,0,0],[r,Math.cos(l)*s,Math.sin(l)*s],.52,.52,5),g.woodd,i)}for(let r=0;r<12;r++){let o=r/12*Math.PI*2,a=Math.cos(o)*(s-.3),l=Math.sin(o)*(s-.3);e.add(O([0,a,l],[4.6,2.2,.65],[o,0,0]),g.wood,i),r%2===0&&e.add(Ft([0,a*1.03,l*1.03],.38,.08,2.6,5,[o,0,0]),g.icicle,i)}return e.geometry()}function ac(n,t=30,e=24){n.add(O([0,0,.6],[t,e,2.4]),g.stone,"deck"),n.add(O([0,0,1.9],[t-3.6,e+1,.45]),g.cobbleStreet,"cob");for(let i of[-1,1]){let s=i*(t/2-1.3);n.add(O([s,0,3.8],[2.6,e,4.6]),g.stone,"parapet"),n.add(O([s,0,6.4],[3,e+.6,.9]),g.snowrim,"rsnow");for(let r of[-1,1]){let o=r*(e/2-1.2);n.add(O([s,o,4.8],[3.4,3.4,6.6]),g.stonel,"pier"),n.add(O([s,o,9.8],[2.1,2.1,3]),g.lamp,"lantern"),n.add(Ft([s,o,11.7],1.6,.4,1,6),g.iron,"cap")}}return{}}function Sp(n,t={}){let e=t.w??72,i=t.d??26,s=i/2,r=t.units??3,o=e/r,a=!!t.shops,l=t.gi??1,c=t.seed??1,h=[g.ochre,g.plaster,g.roseWall,g.sageWall,g.brick],p=[g.terracotta,g.slate,g.shingleWood,g.roof],f=[],d=[];for(let u=0;u<r;u++){let _=-e/2+o*(u+.5),m=o/2-.15,x=(l-1+u)%5+1,M=h[(c+u*2)%h.length],A=p[(c+u)%p.length],S=(a?25.5:22.5)+(u+c)%3*2.8,T=14.5+(u*2+c)%3*2.4,y=2.2,v=y+S,b=(u+c)%2===0;n.add(O([_,0,y/2],[o+.4,i+1.4,y]),g.stone,"found");let D=a?12:0;if(b?(n.add(si([[_-m,y],[_+m,y],[_+m,v],[_,v+T-.3],[_-m,v]],-s+D,s),M,"wall"),Qi(n,_,0,m,s,v,T,A,!0,1.4),me(n,"front",-s,_,v+T*.38,4.4,5.4,x,{planter:!1}),me(n,"back",s,_,v+T*.38,4.2,5.2,x,{planter:!1,shutters:!0})):(n.add(O([_,D/2,y+S/2],[m*2,i-D,S]),M,"wall"),Qi(n,_,0,m,s,v,T*.85,A,!1,1.8,{dormerFront:!0,wallMat:M,gi:x})),M===g.plaster||M===g.ochre)for(let C of[-1,1]){if(a&&C<0)continue;let L=C*(s+.35);for(let k of[_-m+.6,_,_+m-.6])n.add(O([k,L,y+S/2],[1.1,.7,S]),g.timber,"beam");n.add(O([_,L,y+S*.52],[m*2,.7,1.2]),g.timber,"beam")}else for(let C of[-1,1])for(let L of[-1,1])n.add(O([_+C*(m-.7),L*(s-.4),y+S/2],[1.6,1.4,S]),g.stonel,"quoin");if(a){let C=_-m*.38,L=-s;d.push(C);for(let[k,z]of[[_-m,C-4.2],[C+4.2,_+m]])n.add(O([(k+z)/2,L+6,y+8.6],[z-k,12,17.2]),M,"wall");n.add(O([_,L+6,(v+y+17.2)/2],[m*2,12,S-17.2]),M,"wall");for(let k of[-1,1])n.add(O([C+k*4.55,L-.35,y+8.6],[.7,1,17.2]),g.timber,"trim");n.add(O([C,L-.35,y+17.55],[10.4,1.2,.85]),g.timber,"trim"),n.add(O([C,L+11.85,y+8.6],[8.4,.4,17.2]),g.lamp,"interior"),n.add(O([C,L-1.6,0],[10,3.8,2.4]),g.stonel,"step"),me(n,"front",L,_+m*.52,y+6.8,o*.33,7.6,x,{planter:!1,shutters:!1}),vp(n,_+m*.52,L,y+11.6,o*.46,u%2?g.green:g.red,g.cream)}else{n.add(O([_,-s-.4,y+5.6],[5.4,1.1,11]),g.woodd,"door"),vs(n,_,-s-1.1,y+8.4,1.8,"front","wreath");for(let C of[-1,1])me(n,"front",-s,_+C*m*.54,y+6.8,4.2,5.6,x,{planter:!0,shutters:!0})}n.add(O([_-m*.35,s+.4,y+5.2],[4.6,1,10.2]),g.woodd,"door"),me(n,"back",s,_+m*.32,y+6.8,4.6,5.6,x,{planter:!0,shutters:!0});for(let C of[-1,1])me(n,"front",-s,_+C*m*.48,y+(a?21.5:17.5),4.4,5.8,x,{planter:!a,shutters:u%2===0}),me(n,"back",s,_+C*m*.46,y+17.2,4.4,5.6,x,{planter:u%2===1,shutters:!0});if(u===0)for(let C of[-s*.42,s*.42])me(n,"left",_-m,C,y+7.2,4.2,5.4,x,{planter:!1,shutters:!0}),me(n,"left",_-m,C,y+17.2,4.2,5.4,x,{planter:!0,shutters:!0});if(u===r-1)for(let C of[-s*.42,s*.42])me(n,"right",_+m,C,y+7.2,4.2,5.4,x,{planter:!1,shutters:!0}),me(n,"right",_+m,C,y+17.2,4.2,5.4,x,{planter:!0,shutters:!0});(u+c)%2===0&&f.push(xs(n,_+m*.35,s*.25,v+2,v+T+6))}return{chimneys:f,entrances:d}}function wp(n,t={}){let e=t.vw??48,i=t.vd??54,s=e/2,r=i/2,o=t.shape??"L_NW",a=!!t.isInn,l=!!t.isShop,c=t.gi??2,h=a?g.plaster:t.wallMat??g.ochre,p=a?g.roof:g.terracotta,f=a?27.5:24.5,d=a?16.5:14.5,u=2.4,_=u+f,m=e*.54,x=i*.52,M=o==="L_NW"||o==="L_SW"||o==="L_NE",A=o==="L_NW"||o==="L_NE",S=M?s-m/2:-s+m/2,T=A?r-x/2:-r+x/2;n.add(O([S,0,u/2],[m+1.2,i+1.2,u]),g.stone,"found"),n.add(si([[S-m/2,u],[S+m/2,u],[S+m/2,_],[S,_+d],[S-m/2,_]],-r,r),h,"wall"),Qi(n,S,0,m/2,r,_,d,p,!0,2.2,{dormer:M?1:-1,wallMat:h,gi:c}),n.add(O([0,T,u/2],[e+1.2,x+1.2,u]),g.stone,"found"),n.add(O([0,T,u+f/2],[e,x,f]),h,"wall"),Qi(n,0,T,s,x/2,_,d*.92,p,!1,2.2,{dormerFront:!A,wallMat:h,gi:c});let y=M?"right":"left",v=M?s:-s,b=A?"back":"front",D=A?r:-r;if(a){let I=v+(M?2.4:-2.4);n.add(O([I,0,u+14.2],[4.6,i-4,1.2]),g.wood,"balc"),n.add(O([v+(M?4.4:-4.4),0,u+17],[.8,i-4,4.4]),g.woodd,"balc"),n.add(O([v+(M?4.4:-4.4),0,u+19.5],[1.1,i-3.6,.8]),g.snowrim,"rsnow");let q=A?1:-1;n.add(O([0,D+q*.45,u+5.8],[6.4,1.1,11.6]),g.woodd,"door"),vs(n,0,D+q*1.1,u+9.2,2.1,A?"back":"front","wreath");let W=S+(M?-m/2:m/2),H=M?-1:1;n.add(O([W+H*.45,-T*.45,u+5.6],[1.1,6,11.2]),g.woodd,"door"),n.add(O([W+H*3.2,-T*.45,u+22.5],[5.8,.6,.6]),g.iron,"sign"),n.add(Ft([W+H*5.2,-T*.45,u+20],2.2,2.2,.8,10,[Math.PI/2,0,0]),g.gold,"sign")}for(let I of[-r*.62,-r*.2,r*.22,r*.62])me(n,y,v,I,u+8,5.4,6.8,c,{planter:!l,shutters:!l}),me(n,y,v,I,u+19.2,5,6.2,c,{planter:!a,shutters:!0});for(let I of a?[-s*.58,s*.58]:[-s*.55,0,s*.55])me(n,b,D,I,u+8,5.4,6.8,c,{planter:!1,shutters:!0});for(let I of[-s*.55,0,s*.55])me(n,b,D,I,u+19.2,5,6.2,c,{planter:!0,shutters:!0});let C=A?"front":"back",L=M?"left":"right";for(let I of[-1,1])me(n,C,-D,S+I*m*.26,u+8,4.8,6.2,c,{planter:!0,shutters:!0}),me(n,C,-D,S+I*m*.26,u+19.2,4.6,5.8,c,{planter:!1,shutters:!0});me(n,C,-D,S,_+d*.36,4.6,5.6,c,{planter:!1}),n.add(O([S,-D+(A?-.4:.4),_-.4],[m+.6,.8,1.3]),g.timber,"beam");for(let I of[-1,1])me(n,L,-v,T+I*x*.26,u+8,4.8,6.2,c,{planter:!1,shutters:!0}),me(n,L,-v,T+I*x*.26,u+19.2,4.6,5.8,c,{planter:!0,shutters:!0});if(l){let I=A?1:-1;vp(n,S,D*(A?-1:1),u+12.2,m*.72,g.burgundy,g.cream);let q=v,W=D;n.add(Ft([q,W,u+f*.62],3.8,3.8,f*.88,8),h,"turret"),n.add(Vt([q,W,_+1.5],[q,W,_+12],4.5,.35,8),g.slate,"spire"),n.add(Vt([q,W,_+3],[q,W,_+11.8],3.5,.35,8),g.snow,"rsnow"),I&&n.add(xt([q,W,_+12.6],.8,6),g.gold,"spire")}let k=xs(n,S,0,_+3,_+d+7),z=xs(n,-S*.4,T,_+3,_+d+5.5);return{chimneys:[k,z]}}function uu(n,t={}){let e=(t.w??38)/2,i=(t.d??34)/2,s=t.gi??4,r=10.5,o=22.5,a=10.5;n.add(O([0,0,r/2],[e*2,i*2,r]),g.plaster,"base"),n.add(O([0,0,(r+o)/2],[e*2+1,i*2+1,o-r]),g.larch,"wall"),n.add(si([[-e-.5,o],[e+.5,o],[0,o+a]],-i-.5,i+.5),g.larch,"gable"),Qi(n,0,0,e+.5,i+.5,o,a,g.shingleWood,!0,4.2,{snowGuard:!0});for(let h of[-.55,0,.55])n.add(O([h*e,0,o+(1-Math.abs(h))*a-.8],[1.5,i*2+7.6,1.5]),g.timber,"beam");n.add(O([0,-i-2.4,r+.5],[e*1.78,4.4,1.1]),g.wood,"balc"),n.add(O([0,-i-4.3,r+2.8],[e*1.78,.75,3.8]),g.woodd,"balc"),n.add(O([0,-i-4.3,r+5],[e*1.82,1,.75]),g.snowrim,"rsnow");let l=[];for(let h=0;h<=6;h++)l.push([-e*.84+h*e*1.68/6,-i-4.8,r+3.6]);No(n,l,6),n.add(O([0,-i-.4,5.2],[5.4,1,10]),g.woodd,"door");for(let h of[-1,1])me(n,"front",-i,h*e*.54,5.6,4.4,5,s,{planter:!1,shutters:!0}),me(n,"front",-i-.5,h*e*.46,16.5,4.8,5.6,s,{planter:!1,shutters:!0}),me(n,"back",i,h*e*.5,16.5,4.4,5.2,s,{planter:!1,shutters:!0});for(let[h,p]of[["left",-e],["right",e]])for(let f of[-i*.45,i*.45])me(n,h,p,f,16,4.4,5.2,s,{planter:!0,shutters:!0});return n.add(O([e+1.8,0,3.6],[3.2,i*1.1,7]),g.wood,"logs"),n.add(O([e+2,0,7.6],[3.8,i*1.18,.9],[0,.25,0]),g.snowrim,"rsnow"),{chimney:xs(n,e*.38,i*.25,o+2,o+a+6.5,g.stone)}}function Ep(n,t={}){let e=(t.w??40)/2,i=(t.d??50)/2,s=t.gi??5;n.add(O([-e*.22,0,11.5],[e*1.56,i*2,23]),g.stone,"wall"),n.add(si([[-e,23],[e*.56,23],[-e*.22,36]],-i,i),g.brick,"gable"),Qi(n,-e*.22,0,e*.78,i,23,13,g.terracotta,!0,2.2),n.add(O([e*.78,-i*.2,13.5],[e*.52,i*1.4,1.4],[0,.24,0]),g.woodd,"roof"),n.add(O([e*.78,-i*.2,14.5],[e*.54,i*1.42,1],[0,.24,0]),g.snow,"rsnow");for(let o of[-.8,.4])n.add(O([e-1.2,o*i,6.4],[1.6,1.6,12.8]),g.timber,"post");n.add(O([e*.58,-i*.25,3.6],[4.8,6.4,7.2]),g.brick,"hearth"),n.add(xt([e*.64,-i*.25,6.2],2.2,8,[.8,1.1,.6]),g.ember,"fire"),n.add(O([e*.82,-i*.25,2.2],[2.4,3.8,4.2]),g.iron,"anvil");for(let o of[-i*.5,i*.5])me(n,"left",-e,o,13,5,6.2,s,{planter:!1,shutters:!0});return{chimney:xs(n,e*.42,-i*.25,14,41.5,g.brick)}}function Tp(n,t={}){let e=(t.w??48)/2,i=(t.d??24)/2,s=t.gi??3;n.add(O([0,0,1.2],[e*2+2,i*2+4,2.4]),g.woodd,"deck"),n.add(O([0,1.2,10.5],[e*2-2,i*2-2.4,18.5]),g.larch,"wall"),Qi(n,0,1.2,e-1,i-1.2,19.5,10.5,g.roof,!1,3.2),n.add(O([0,-i+2,7.4],[5.8,1.2,10.6]),g.wood,"door"),vs(n,0,-i+1.1,10.5,2.2,"front","wreath");for(let a of[-1,1])me(n,"front",-i+2.4,a*e*.52,9.2,7.2,6.2,s,{planter:!0,shutters:!1});let r=[];for(let a=0;a<=8;a++)r.push([-e+a*e*2/8,-i-1.2,18.2]);return No(n,r,6),{chimney:xs(n,-e*.5,2.5,19.5,34,g.stone)}}function Ap(n,t=10,e=10){n.add(O([0,0,4.2],[t,e,8.4]),g.woodd,"shed"),n.add(O([0,0,9.2],[t+1.8,e+1.8,1.2],[.22,0,0]),g.wood,"roof"),n.add(O([0,0,10.1],[t+2,e+2,.95],[.22,0,0]),g.snow,"rsnow")}function Rp(n){return n.add(Ft([0,0,10.5],.58,.48,21,7),g.iron,"lamp"),n.add(O([0,0,22.4],[2.8,2.8,3.8]),g.lamp,"lantern"),n.add(Ft([0,0,24.8],2.1,.4,1.4,7),g.iron,"cap"),n.add(xt([0,0,25.6],.9,6,[1,1,.6]),g.snow,"rsnow"),{top:[0,0,22]}}function Cp(n,t={}){let e=(t.w??24)/2,i=t.gi??2,s=30,r=43,o=63;n.add(O([0,0,1.8],[e*2+2.2,e*2+2.2,3.6]),g.stonel,"base"),n.add(O([0,0,s/2],[e*2,e*2,s]),g.stone,"tower");for(let c of[14,28.8])n.add(O([0,0,c],[e*2+1.2,e*2+1.2,1.3]),g.stonel,"course");n.add(O([0,-e-.4,5.4],[5.2,1,10.2]),g.woodd,"door");for(let c of[-1,1])n.add(O([0,c*(e+.3),19.5],[1.8,.8,5.6]),Er(i),"win"),n.add(Ft([0,c*(e+.7),24.8],2.8,2.8,.8,12,[Math.PI/2,0,0]),g.gold,"clock"),n.add(Ft([0,c*(e+.9),24.8],2.2,2.2,.6,12,[Math.PI/2,0,0]),g.face,"clock");let a=e+1.6;n.add(O([0,0,s+.6],[a*2+.8,a*2+.8,1.3]),g.timber,"beam"),n.add(O([0,0,(s+r)/2],[a*2,a*2,r-s]),g.plaster,"wall");for(let c of[-1,1]){for(let h of[-a,0,a])n.add(O([h,c*(a+.3),(s+r)/2],[1.2,.7,r-s]),g.timber,"beam");for(let h of[-1,1])me(n,c<0?"front":"back",c*a,h*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0}),me(n,h<0?"left":"right",h*a,c*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0})}let l=(a+2.2)*Math.SQRT2;return n.add(Ft([0,0,(r-.4+o)/2],l,.5,o-r+.4,4,[0,0,Math.PI/4]),g.slate,"roof"),n.add(Ft([0,0,r+2.3],l*1.035,l*.77,5.2,4,[0,0,Math.PI/4]),g.snow,"rsnow"),n.add(Ft([0,0,o-2.8],l*.31,.56,5.6,4,[0,0,Math.PI/4]),g.snowrim,"rsnow"),n.add(Ft([0,0,o+2.4],.35,.35,4.8,6),g.iron,"spire"),n.add(xt([0,0,o+5],1.1,8),g.gold,"spire"),{}}var Bo={people:[36,48],cats:[5,9],dogs:[4,9]};function du(n,t){let[e,i]=Bo[n];return t==null||!Number.isFinite(+t)?e:Math.max(0,Math.min(i,Math.round(+t)))}function Pp(n,t,e,i,s,r){let o=new hn,a=(c,h,p)=>o.add(O(c,h),p,Hn(e,96));a([4.2,0,8.6],[8.35,.56,17.1],g.woodd),a([4.2,-.33,4],[6.5,.18,6],g.wood);for(let c of[2.6,5.8])for(let h of[10.1,13.7])a([c,-.32,h],[2.65,.16,3],g.festoon);o.add(xt([7.4,-.68,7.6],.52,8),g.gold,Hn(e,96));let l=new ke(o.geometry(),t);return l.position.set(i-4.2,s,r),n.add(l),{x:i,y:s,z:r,leaf:l}}function Ip(n){n.visit={t:0,x:n.x,y:n.y,end:8.5+3*Fe(),yaw:n.yaw},n.movable=!1,n.vx=n.vy=n.wait=0}function Lp(n,t,e,i){let s=n.visit,r=n.door,o=n.p.group;s.t+=e*.73;let a=s.t>s.end/2,l=Math.max(0,Math.min(s.t,s.end-s.t)),c=ze(.78,1.49,l)*(1-ze(2.46,3.23,l));r.leaf.rotation.z=c*1.52,o.visible=l<3.25;let h=n.x,p=n.y;n.x=s.x+(r.x-s.x)*ze(0,.82,l);let f=Math.min(1,l/.83);n.y=s.y+(r.y-4.2-s.y)*f+11.1*Math.min(1,Math.max(0,(l-1.28)/1.3));let d=ze(-6,-1.2,n.y-r.y);n.yaw=a?0:s.yaw+Math.atan2(Math.sin(Math.PI-s.yaw),Math.cos(Math.PI-s.yaw))*ze(0,.52,l),o.rotation.z=n.yaw,o.position.set(n.x,n.y,i(n.x,n.y)*(1-d)+r.z*d);let u=Math.hypot(n.x-h,n.y-p)/e;if(n.p.tick(t,e,u>1,u*n.cad),!a){let _=ze(.48,.84,l)*(1-ze(1.05,1.48,l)),m=n.p.arms[0];m.shoulder.rotation.x+=(-1.38-m.shoulder.rotation.x)*_,m.elbow.rotation.x+=(-.31-m.elbow.rotation.x)*_}s.t>=s.end&&(n.visit=null,n.movable=!0,n.progT=n.spdS=0)}var ko=[[[-18,14],[10,56],[17,-26]],[[4,-22],[27,-70],[86,-35]],[[19,-154],[-10,-185],[29,-90]],[[19,-92],[-23,-96],[-87,-69]],[[98,-124],[130,-96],[113,-163]],[[98,-60],[85,14],[141,-12]],[[50,-126],[25,-145],[22,-94]],[[66,-126],[90,-98],[86,-161]],[[143,50],[120,90],[85,51]],[[-80,-116],[-72,-96],[-120,-73]],[[56,126],[28,94],[-17,60]],[[72,12],[107,45],[116,-44]],[[-73,38],[-14,57],[-22,95]],[[185,-96],[137,-104],[140,-34]],[[-9,-219],[7,-162],[56,-174]],[[-149,9],[-151,78],[-135,102]]];function gn(n){return 29*ze(23,111,n)+48*ze(235,445,n)-19*(1-ze(-230,-65,n))}function Dp(n,t,e,i){let s=Lo(351),r=[],o=[],a=[];for(let p of[e[0][0],e[1].at(-1)])for(let f=0;f<13;f++){let d=p.x+(s()-.5)*53,u=p.y+(s()-.5)*30,_=i(d,u),m=9+s()*12;t.add(xt([d,u,_-3],m,8,[1.15,.88,1.3]),g.stone,"cliff"),t.add(xt([d,u,_+m*.86],m,8,[1,.83,.4]),g.snow,"cap")}for(let p of e){let f=0;for(let d=0;d<p.length;d++){let u=p[d],_=p[Math.max(0,d-1)],m=p[Math.min(p.length-1,d+1)];d&&(f+=u.distanceTo(_));let x=Math.atan2(m.y-_.y,m.x-_.x),M=-Math.sin(x),A=Math.cos(x),S=Math.min(Math.abs(u.y+96),Math.abs(u.y-96),Math.abs(u.y+238)),T=8.6+1.65*Math.sin(f*.098)+.48*Math.sin(f*.21),y=i(u.x,u.y)-.78,v=1+.38*ze(240,370,Math.abs(u.y)),b=r.length/3;for(let D of[-1,1]){let C=u.x+D*M*T,L=u.y+D*A*T;if(r.push(u.x+D*M*(T+2.6)*v,u.y+D*A*(T+2.6)*v,y),o.push(D,f),s()<.21||S<9||d<2||d>p.length-3)continue;let k=Math.min(i(C,L),y+1.6),z=1.2+s()*2.45;t.add(xt([C,L,k-.64],z,7,[1.15,.85,.66],[0,0,x]),d%3?g.stone:g.stonel,"boulder"),t.add(xt([C,L,k+z*.39],z,7,[1.18,.92,.35],[0,0,x]),g.snowrim,"bank"),d%11===2&&t.add(xt([C-D*M*2,L-D*A*2,y],1.6,6,[1.25,.78,.5],[0,0,x]),g.stone,"rock")}d&&a.push(b-2,b-1,b,b,b-1,b+1)}}let l=new tn;l.setAttribute("position",new Xe(r,3)),l.setAttribute("uv",new Xe(o,2)),l.setIndex(a);let c=new rn({side:bn,uniforms:{time:{value:0},day:{value:0},lamps:{value:1}},vertexShader:`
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
      }`}),h=new ke(l,c);return h.layers.set(1),n.add(h),(p,f,d)=>{c.uniforms.time.value=p,c.uniforms.day.value=f,c.uniforms.lamps.value=d}}var L_=(n,t)=>new ke(n.geometry(),t),Gn=(n,t,e,i)=>{let s=new hn,r=Hn(t,e);return i((o,a)=>s.add(o,a,r)),L_(s,n)},{atan2:zo,sin:Ce,cos:Sn,PI:Vn,max:ts}=Math;function Up(n,t,e,i){let o=Math.min(12.8,Math.hypot(t,e)),a=Math.acos(Math.max(-1,Math.min(1,(o*o-6.6*6.6-6.2*6.2)/(2*6.6*6.2)))),l=zo(t,e)-zo(6.2*Ce(a),6.6+6.2*Sn(a));n.hip.rotation.x=l,n.knee.rotation.x=a,n.ankle.rotation.x=i-l-a}function fu(n,t){let e=(t.H??17)/34,i=ec({kind:t.skater?"skater":"person",label:t.skater?"Ice Skater":"Villager"}),s=Tr(t.coat),r=Tr(t.scarf),o=Tr(t.hat),a=Tr(t.hair),l=Tr(t.pants??"#28366e"),c=new Ve,h=new Ve;c.add(h),c.scale.setScalar(e);let p=14.2,f=6.6,d=6.2,u=[-1,1].map((b,D)=>{let C=new Ve;C.position.set(b*2.15,0,p),C.add(Gn(n,i,2+D,z=>{z(xt([0,0,0],2.15,10),l),z(Vt([0,0,0],[0,0,-f],2.25,1.92,10),l),z(xt([0,0,-f],1.88,10),l)}));let L=new Ve;L.position.set(0,0,-f),L.add(Gn(n,i,2+D,z=>{z(Vt([0,0,0],[0,0,-d],1.88,1.62,10),l)}));let k=new Ve;return k.position.set(0,0,-d),k.add(Gn(n,i,2+D,z=>{let I=t.skater?g.cream:g.iron;z(Ft([0,-.2,-.4],1.68,1.72,1.8,10),I),z(xt([0,-1.15,-1.1],2.05,10,[.92,1.38,.68]),I),t.skater&&z(O([0,-1.15,-2.55],[.55,6.4,.85]),g.iceline)})),L.add(k),C.add(L),h.add(C),{hip:C,knee:L,ankle:k}}),_=new Ve;_.position.set(0,0,p);let m=t.long!==!1,x=m?5.45:4.85;_.add(Gn(n,i,1,b=>{b(Vt([0,0,m?-1.15:-.2],[0,0,11.8],x,4.35,14),s),b(xt([0,0,11.3],4.45,12,[1.14,.95,.56]),s),m&&b(Ft([0,0,-1],5.58,5.42,1.15,14),g.foam),b(Ft([0,0,12.7],4.45,4.45,2.6,14),r),b(Vt([1.75,-3.65,12],[2.45,-4.65,5],1.22,1.02,8),r)})),h.add(_);let M=new Ve;M.position.set(0,0,14.2),M.add(Gn(n,i,1,b=>{b(xt([0,0,3.2],4.45,16),g.skin);for(let D of[-1,1])b(xt([D*1.55,-4.12,3.5],.52,8),g.dark),b(xt([D*2.32,-3.72,2.2],.62,8,[1.1,.5,.8]),g.blush);b(xt([0,1.15,4.5],4.68,14,[1,.92,.72]),a),t.hatKind==="cap"?(b(xt([0,.55,5.4],4.68,14,[1,1,.68]),o),b(xt([0,-3.3,4.4],2.75,10,[1.15,.65,.22]),o)):(b(xt([0,.45,5.7],4.88,14,[1,1,.8]),o),b(Ft([0,.25,4.5],5,5,1.62,14),g.foam),b(xt([0,.45,10.5],1.65,10),g.foam))})),_.add(M);let A=4.9,S=4.6,T=[-1,1].map((b,D)=>{let C=new Ve;C.position.set(b*4.85,0,10.8),C.add(Gn(n,i,4+D,z=>{z(xt([0,0,0],1.82,10),s),z(Vt([0,0,0],[b*.25,0,-A],1.82,1.56,10),s),z(xt([b*.25,0,-A],1.52,10),s)}));let L=new Ve;L.position.set(b*.25,0,-A);let k=(t.mug||t.lantern)&&b>0;return L.add(Gn(n,i,4+D,z=>{z(Vt([0,0,0],[b*.15,0,-S],1.54,1.36,10),s),z(xt([b*.18,0,-S-.55],1.44,10),r),k&&t.mug?(z(Ft([b*.15,-1.75,-S-.4],1.32,1.42,3.1,12,[.95,0,0]),g.mug),z(Ft([b*.15,-2.55,-S+.15],1.38,1.38,.65,12,[.95,0,0]),g.foam)):k&&t.lantern&&(z(Ft([b*.2,-.4,-S-1.6],.2,.2,1.6,6,[.55,0,0]),g.iron),z(O([b*.2,-1.2,-S-3.4],[2.4,2.4,3.4],[.55,0,0]),g.lamp),z(Ft([b*.2,-.7,-S-1.7],1.65,.5,1,8,[.55,0,0]),g.iron))})),C.add(L),_.add(C),{shoulder:C,elbow:L}}),y={t0:Fe()*12,wave:0,spin:0,blend:null,idleSeed:Fe()*20};return c.userData={objId:i,react(){y.wave=1.45,t.skater&&(y.spin=1)}},{group:c,tick:(b,D,C,L=1)=>{let k=C?1:0;y.blend===null?y.blend=k:y.blend+=(k-y.blend)*Math.min(1,D*8.5);let z=y.blend,I=1-z,q=C?Math.min(1.6,L):0,W=t.H<13?br.smoothstep(q,.9,1.22):0;y.run=(y.run||0)+(W-(y.run||0))*Math.min(1,D*7);let H=y.run,ot=.72+.32*q+.27*H;y.ph=((y.ph??y.t0)+D*ot)%1;let j=y.ph,it=j*2*Vn,lt=.62-.2*H,wt=Math.min(11,q*10.5/Math.sqrt(16/(t.H??17))/e/ot*lt),Zt=Ce(b*.85+y.idleSeed),st=Sn(2*it-.75),vt=(.51-.25*st)*z+.79*I+H*(.38-.63*st);h.position.z=vt,h.position.x=-Ce(it-.37)*.48*z+Zt*.24*I,h.rotation.z=-Sn(it-.38)*.052*z;for(let pt=0;pt<2;pt++){let $t=u[pt],re=(j+pt*.5)%1,Qt=Math.max(0,(re-lt)/(1-lt)),de=Ce(Vn*Qt),dt=(re<lt?re/lt-.5:.5-Qt*Qt*(3-2*Qt))*wt*z,_t=(.2*Ce(2*Vn*Qt)+.08*de)*z;Up($t,dt,p+vt-2.49-de*(.96+2.6*H)*z,_t),$t.hip.rotation.y=(pt===0?1:-1)*.025}_.position.z=p+Ce(b*1.7+y.t0)*.12*I,_.rotation.z=Sn(it-.38)*.092*z+Ce(b*.65+y.idleSeed)*.08*I,_.rotation.x=(.055+.16*H)*z+Ce(b*1.5+y.t0)*.018*I;let St=Ce(b*.52+y.idleSeed*1.3)*.28+Ce(b*1.15+y.t0)*.1,Xt=Ce(b*.8+y.t0)*.07;M.rotation.z=St*(.35*z+1*I),M.rotation.x=Xt;for(let pt=0;pt<2;pt++){let $t=pt===0?-1:1,re=(pt===0?-1:1)*Sn(it-.32),Qt=-(.13+.14*q+.18*H)*re+.06,de=-.19-.11*ts(0,re)-.79*H;if((t.mug||t.lantern)&&$t>0)if(t.mug){let dt=Ce(b*.62+y.idleSeed),_t=I*ts(0,(dt-.62)/.38),bt=_t*_t*(3-2*_t);T[pt].shoulder.rotation.x=-.32-.34*bt+Qt*.15*z,T[pt].shoulder.rotation.z=-.16*bt,T[pt].shoulder.rotation.y=-.14,T[pt].elbow.rotation.x=-.92-.58*bt,bt>.05&&(M.rotation.x+=.18*bt)}else T[pt].shoulder.rotation.x=-.38+Ce(it)*.1*z,T[pt].shoulder.rotation.y=-.16,T[pt].shoulder.rotation.z=0,T[pt].elbow.rotation.x=-.62+Sn(it)*.1*z;else{let dt=.5+.5*Ce(b*1.9+y.idleSeed+pt*1.7),_t=.35+.65*ts(0,Ce(b*.48+y.idleSeed*.7)),bt=-.16-.24*dt*_t,Wt=-.34-.54*dt*_t;T[pt].shoulder.rotation.x=Qt*z+bt*I,T[pt].shoulder.rotation.y=-$t*(.14+.05*Math.abs(re)*z+.06*dt*I),T[pt].shoulder.rotation.z=$t*(.08*_t*I),T[pt].elbow.rotation.x=de*z+Wt*I}}if(y.wave>0){y.wave=ts(0,y.wave-D*.72);let pt=Math.min(1,y.wave*2.2);T[1].shoulder.rotation.x=T[1].shoulder.rotation.x*(1-pt)+-2.35*pt,T[1].shoulder.rotation.y=T[1].shoulder.rotation.y*(1-pt)+(-.35+Ce(b*15)*.28)*pt,T[1].elbow.rotation.x=T[1].elbow.rotation.x*(1-pt)+(-.45+Sn(b*15)*.35)*pt,h.position.z+=Math.abs(Ce(b*10))*1.1*pt}},objId:i,legs:u,arms:T,pelvis:h,chest:_,head:M,st:y}}function Fp(n,t){let e=t.H??16,i=fu(n,{...t,skater:!0,H:e,long:!1,speed:6}),{group:s,legs:r,arms:o,pelvis:a,chest:l,head:c,st:h}=i,p=1+.07*Ce(t.ph*2+t.ph),f=t.cx+Sn(t.ph)*t.ax*p,d=t.cy+Ce(t.ph)*t.ay*p,u=-Ce(t.ph)*t.ax*t.dir,_=Sn(t.ph)*t.ay*t.dir,m=Math.hypot(u,_)||1,x=Math.max(10.5,Math.min(18.5,Math.hypot(t.ax,t.ay)*.72*t.sp)),M=u/m*x,A=_/m*x,S={x:f,y:d,vx:M,vy:A,yaw:zo(M,-A),baseSpeed:x,stridePh:t.ph*2,o:t,scale:e/34};s.position.set(f,d,.55),s.rotation.z=S.yaw,i.sk=S;let T=.5+.5*Sn(t.ph*2.35),y=new V,v=0;return i.applySkatePose=(b,D)=>{s.position.set(S.x,S.y,.55);let C=0,L=0;h.spin>0&&(h.spin=ts(0,h.spin-D*.85),L=Math.sin(h.spin*Vn),C=(1-h.spin)*Vn*4),s.rotation.z=S.yaw+C;let k=Math.hypot(S.vx,S.vy),z=Math.min(1.2,k/S.baseSpeed),I=Ce(b*.72+t.ph*3);S.stridePh+=D*(1.55+.45*T+.66*z+.12*I);let q=S.stridePh,W=Ce(q)*(1-L),H=Math.abs(W);v+=(S.turnBank-v)*(1-Math.exp(-D*4));let ot=(.85+.9*T+.35*I+.55*(1-H))*(1-.65*L);a.position.set(-1.36*W,0,1.5-ot),a.rotation.set(0,0,.065*W);let j=(.16+.14*T+.046*I+.045*(1-H))*(1-.72*L);l.rotation.set(j,.17*v-.065*W,.13*W),c.rotation.set(-j*.74+.035*Ce(b*.9+t.ph),-.085*v,v*.32-.11*W);for(let it=0;it<2;it++){let lt=it===0?-1:1,wt=r[it],Zt=o[it],st=ts(0,lt*W),vt=st*(.5-.5*lt*Sn(q)),St=st*(.73+.27*lt*Sn(q)),Xt=lt*(.04+St*(.36+.12*T));wt.hip.rotation.y=-Xt,wt.hip.rotation.z=lt*(.06+.28*St),wt.ankle.rotation.y=Xt;let pt=-.7+St*4.6+vt*1.35,$t=14.2+a.position.z-2.98-1.6*vt;Up(wt,pt,$t,.27*vt);let re=.26+.56*(1-T)+.095*I+.12*H;Zt.shoulder.rotation.set(-.22-j-.36*lt*W-.28*L,-lt*re*(1-.8*L),.1*W),Zt.elbow.rotation.x=-.26-.32*T-.17*ts(0,lt*W)-.68*L;let Qt=it===0?t.leftEmitter:t.rightEmitter;Qt&&(wt.ankle.localToWorld(y.set(0,-1.15,-2.975)),Qt.step(y.x,y.y,b,y.z<.81&&L<.55,1-.34*st))}},i}function Np(n){let t=n%(Vn*2);return t>Vn&&(t-=Vn*2),t<-Vn&&(t+=Vn*2),t}function Op(n,t,e,i){let s=Math.min(.05,Math.max(.001,e)),r=Math.max(10,i.ax-5.6),o=Math.max(8,i.ay-5.6),a=10.8,l=22,c=n.map(p=>{let{sk:f}=p,{o:d}=f,_=zo((f.y-d.cy)/d.ay,(f.x-d.cx)/d.ax)+.38*d.dir,m=1+.07*Ce(_*2+d.ph),x=d.cx+Sn(_)*d.ax*m,M=d.cy+Ce(_)*d.ay*m,A=x-f.x,S=M-f.y,T=Math.hypot(A,S)||1,y=A/T*f.baseSpeed,v=S/T*f.baseSpeed,b=-v/f.baseSpeed,D=y/f.baseSpeed,C=-Sn(f.stridePh)*1.25;y+=b*C,v+=D*C;for(let W of n){if(W===p)continue;let H=f.x-W.sk.x,ot=f.y-W.sk.y,j=Math.hypot(H,ot)||.001,it=y-W.sk.vx,lt=v-W.sk.vy,wt=it*it+lt*lt,Zt=wt>.01?Math.max(0,Math.min(1.25,-(H*it+ot*lt)/wt)):0,st=H+it*Zt,vt=ot+lt*Zt,St=Math.hypot(st,vt)||.001;if(St<l){let Xt=(l-St)/(l-a),pt=Math.min(2.5,Xt*Xt);y+=(st/St*.74+-ot/j*.66)*f.baseSpeed*pt,v+=(vt/St*.74+H/j*.66)*f.baseSpeed*pt}if(j<15){let Xt=(15-j)/4.2*f.baseSpeed*1.35;y+=H/j*Xt,v+=ot/j*Xt}}let L=(f.x-i.cx)/r,k=(f.y-i.cy)/o,z=Math.hypot(L,k);if(z>.82){let W=L/(r*r),H=k/(o*o),ot=Math.hypot(W,H)||1,j=(z-.82)/.18*f.baseSpeed*1.9;y-=W/ot*j,v-=H/ot*j}let I=Math.hypot(y,v)||1,q=Math.max(f.baseSpeed*.45,Math.min(f.baseSpeed*1.32,I));return[y/I*q,v/I*q]}),h=Math.min(1,s*5.2);n.forEach((p,f)=>{let{sk:d}=p;d.vx+=(c[f][0]-d.vx)*h,d.vy+=(c[f][1]-d.vy)*h,d.x+=d.vx*s,d.y+=d.vy*s});for(let p=0;p<3;p++)for(let f=0;f<n.length;f++){let d=n[f].sk;for(let x=f+1;x<n.length;x++){let M=n[x].sk,A=d.x-M.x,S=d.y-M.y,T=Math.hypot(A,S);if(T<a){T<.001&&(A=1,S=0,T=1);let y=A/T,v=S/T,b=(a-T)*.52;d.x+=y*b,d.y+=v*b,M.x-=y*b,M.y-=v*b;let D=(d.vx-M.vx)*y+(d.vy-M.vy)*v;D<0&&(d.vx-=y*D*.5,d.vy-=v*D*.5,M.vx+=y*D*.5,M.vy+=v*D*.5)}}let u=(d.x-i.cx)/r,_=(d.y-i.cy)/o,m=Math.hypot(u,_);if(m>1){d.x=i.cx+u/m*r,d.y=i.cy+_/m*o;let x=u/(r*r),M=_/(o*o),A=Math.hypot(x,M)||1,S=x/A,T=M/A,y=d.vx*S+d.vy*T;y>0&&(d.vx-=S*y,d.vy-=T*y)}}for(let p of n){let{sk:f}=p;if(Math.hypot(f.vx,f.vy)>.4){let d=zo(f.vx,-f.vy),u=Np(d-f.yaw);f.yaw=Np(f.yaw+u*Math.min(1,s*9)),f.turnBank=Math.max(-1.2,Math.min(1.2,u*4.5))}else f.turnBank=0;p.applySkatePose(t,s)}}function Bp(n,t,e){let i=ec({kind:t?"cat":"dog",label:t?"Village cat":"Village dog"}),s=[g.dog,g.iron,g.wood,g.cream,g.orange,g.stone][(e+(t?4:0))%6],r=new Ve,o=new Ve;r.add(o),o.add(Gn(n,i,1,m=>{m(xt([0,0,6.4],4.2,14,[t?.58:.78,1.62,t?.57:.76]),s),m(xt([0,-2.2,5.5],3.2,12,[t?.62:.84,1.35,t?.46:.62]),g.dogw),m(Ft([0,-5.2,7.5],t?2.45:3.1,t?2.45:3.1,1.3,12,[Vn/2,0,0]),g.redS),m(xt([0,-6.4,6.1],.9,8),g.gold1)}));let a=new Ve;a.position.set(0,-5.6,8.2),a.add(Gn(n,i,1,m=>{m(xt([0,-1.6,1.4],3.5,14),s),m(xt([0,t?-4.3:-4.4,.3],t?1.13:1.8,10,[.88,1.25,.72]),g.dogw),m(xt([0,t?-5.25:-6.2,.7],t?.5:.82,8),g.dark);for(let x of[-1,1])m(Vt([x*1.8,-.8,3.2],[x*2.3,-.7,t?6.8:6.6],1.3,t?.08:.35,8),s),m(xt([x*1.5,-4.4,2.2],.55,8),t?g.gold:g.dark)})),o.add(a);let l=[[-2,-4,0],[2,-4,Vn],[-2,4,Vn],[2,4,0]].map(([m,x,M],A)=>{let S=new Ve;S.position.set(m,x,4.4),S.add(Gn(n,i,2+A,y=>{y(xt([0,0,0],1.15,8),s),y(Vt([0,0,0],[0,0,-2.2],1.15,.98,8),s)}));let T=new Ve;return T.position.set(0,0,-2.2),T.add(Gn(n,i,2+A,y=>{y(Vt([0,0,0],[0,0,-2.1],.98,.85,8),g.dogw),y(xt([0,-.3,-2.1],.95,8,[.95,1.25,.65]),g.dogw)})),S.add(T),o.add(S),{upper:S,paw:T,phaseOff:M+(t&&x>0?Vn/2:0),isFront:x<0}}),c=new Ve;c.position.set(0,6.4,8.2);let h=new Ve;t?(c.add(Gn(n,i,6,m=>m(Vt([0,0,0],[0,2,6],.94,.83,8),s))),h.position.set(0,2,6),h.add(Gn(n,i,6,m=>{m(Vt([0,0,0],[0,-1,3],.84,.77,8),s),m(Vt([0,-1,3],[0,-3.4,3.8],.77,.52,8),g.dogw)})),c.add(h)):c.add(Gn(n,i,6,m=>m(Vt([0,0,0],[0,2.8,3.2],1.45,.65,8),s))),o.add(c),r.scale.setScalar((t?.42:.58)+.028*(e%4));let p=null,f=1.15+e*2.39,d=f,u=0;return{group:r,tick:(m,x,M=.016,A=1,S=!1)=>{u+=(Number(S)-u)*Math.min(1,M*5),m+=f;let T=x?1:0;p===null?p=T:p+=(T-p)*Math.min(1,M*10),d+=M*(t?5.4:5.8)*(x?Math.max(.45,Math.min(1.6,A)):1);let y=d;for(let b of l){let D=y+b.phaseOff,C=Ce(D),L=Sn(D);b.upper.rotation.x=-(t?.42:.46)*C*p+(b.isFront?.3:-1.22)*u;let k=b.isFront?1:-.7;b.paw.rotation.x=ts(0,L)*.59*k*p+(b.isFront?0:1.75)*u}o.position.z=-1.83*u+Math.abs(Ce(y))*(t?.18:.28)*p+Ce(m*2.4)*.12*(1-p),o.rotation.x=-.35*u+Sn(y)*.033*p;let v=ts(0,Ce(m*1.5))*(1-p);a.rotation.x=.33*u+(t?.32:.93)*v+Ce(y*2)*.05*p,a.rotation.z=Ce(m*1.9)*.24*(1-p)+Ce(y)*.06*p,a.rotation.y=Ce(m*1.1)*.14*(1-p),c.rotation.z=t?Ce(m*2)*.37:Ce(m*6)*(.51-.34*u),c.rotation.y=t?.26*Sn(m*2.4):0,h.rotation.x=.42*Ce(2.6*m),h.rotation.z=.64*Ce(m*2-.8),c.rotation.x=.12*Ce(m*3)-u*(t?.82:.35)},objId:i}}function jn(n,t,e,i){let s=Math.abs(n-t);return s>Math.PI&&(s=Math.PI*2-s),s>=e?0:i*Math.pow(1-s/e,1.32)}var D_=[[-389,456],[-363,424],[-331,414],[-286,380],[-267,323],[-239,285],[-174,263],[-142,240],[-119,214],[-114,183],[-108,153],[-112,125],[-114,96],[-111,77],[-114,54],[-109,32],[-94,8]],N_=[[-46,-52],[-49,-74],[-46,-96],[-51,-120],[-65,-150],[-68,-175],[-48,-202],[-31,-228],[-12,-238],[24,-243],[64,-263],[101,-274],[166,-270],[215,-292],[244,-337],[310,-366],[356,-417],[420,-451],[494,-516]],kp=[D_,N_].map(n=>{let t=new fr(n.map(([e,i])=>new V(e,i,0)));return t.getSpacedPoints(Math.ceil(t.getLength()/2))}),lc=new Map,zp=(n,t)=>Math.floor(n/32)+Math.floor(t/32)*1024;for(let n of kp)for(let t=1;t<n.length;t+=3){let e=n[t-1],i=n[Math.min(t+2,n.length-1)],s=i.x-e.x,r=i.y-e.y,o=s*s+r*r,a={a:e,dx:s,dy:r,len:o};for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=zp(e.x,e.y)+l+c*1024;lc.has(h)||lc.set(h,[]),lc.get(h).push(a)}}function Ii(n,t){let e=lc.get(zp(n,t));if(!e)return 100;let i=1e4;for(let{a:s,dx:r,dy:o,len:a}of e){let l=n-s.x,c=t-s.y,h=Math.max(0,Math.min(1,(l*r+c*o)/a));i=Math.min(i,(l-h*r)**2+(c-h*o)**2)}return Math.sqrt(i)}function Hp(n,t){let e=Math.max(0,-314-n,n-348),i=Math.max(0,-252-t,t-252);return Math.hypot(e,i)}var cc=n=>n>=-242?-12:-12+Math.sin((n+242)*.009)*32;function hc(n,t){let e=Hp(n,t),i=0;if(e>0){let s=Math.atan2(t,n),r=.48+.52*ze(-.85,.4,Math.sin(s)),o=1;if(t<-238){let h=Math.abs(n-cc(t));o=.22+.78*ze(38,195,h)}let a=ze(0,320,e);i=(14+52*Hs(n*.0042+3.1,t*.0042+1.9,4))*a*r*o;let c=Math.hypot(n*.9,t);if(c>560&&e>130){let h=ze(560,1240,c)*ze(130,340,e),p=ze(920,1680,c),f=ic(n*.002+2.3,t*.002+5.1,5),d=ic(n*.0048+8.7,t*.0048+3.2,4),u=Hs(n*.0032+11.2,t*.0032+6.4,3),_=jn(s,1.8,.28,1.02)+jn(s,1.28,.26,.96)+jn(s,.82,.3,1.08)+jn(s,.34,.32,.86)+jn(s,-.22,.34,.76)+jn(s,2.66,.28,.86)+jn(s,3.08,.34,.8)+jn(s,-2.52,.38,.7)+jn(s,-.72,.38,.72)+jn(s,-1.57,.5,.46),m=(36+108*f+42*d-18*u)*(.45+.76*_),x=(36+72*f)*p*(.48+.56*r),M=jn(s,1.56,.185,132)+jn(s,1.43,.11,64)+jn(s,1.05,.24,125);i+=M*h*(.66+.41*d),i+=.78*(m*h+x)*(.42+.58*o)}}if(t>230&&n<0){let s=ze(230,260,t)*(1-ze(14,50,Ii(n,t)));i=i*(1-s)+s*(t-230)*.044}return t<-244&&n>0&&(i+=(Math.min(i,-.057*(-244-t))-i)*ze(0,55,-244-t)*(1-ze(14,53,Ii(n,t)))),i+gn(t)}function oi(n,t){let e=hc(n,t);if(Math.abs(n)<540&&t>-555&&t<500&&!(Math.hypot((n+66)/57,(t+20)/41)<.96)){let s=Ii(n,t);s<12.5&&(e-=4.2*(1-ze(6.6,12.5,s)))}return e}var U_=()=>se("msnow",["#3c54ae","#627ed8","#90acf4","#c0d5ff","#e6f0ff","#fbfdff"],{noise:.06,kind:5});function F_(){let n=new hn,t=356,e=1820,i=new Float32Array(t+1);for(let d=0;d<=t;d++){let u=d/t*2-1,_=Math.sign(u),m=Math.abs(u);i[d]=_*e*(.17*m+.83*Math.pow(m,2.02))}let s=new Float32Array((t+1)*(t+1)),r=(d,u)=>u*(t+1)+d;for(let d=0;d<=t;d++)for(let u=0;u<=t;u++)s[r(u,d)]=oi(i[u],i[d]);let o=new Float32Array((t+1)*(t+1)*3);for(let d=0;d<=t;d++)for(let u=0;u<=t;u++){let _=Math.max(0,u-1),m=Math.min(t,u+1),x=Math.max(0,d-1),M=Math.min(t,d+1),A=Math.max(1,i[m]-i[_]),S=Math.max(1,i[M]-i[x]),T=-(s[r(m,d)]-s[r(_,d)])/A,y=-(s[r(u,M)]-s[r(u,x)])/S,v=1,b=Math.hypot(T,y,v)||1,D=r(u,d)*3;o[D]=T/b,o[D+1]=y/b,o[D+2]=v/b}let a=U_(),l=g.ground,c=g.drift,h=Hn(1,1),p=Hn(2,1),f=(d,u,_,m,x,M)=>{let A=[i[d],i[u],s[r(d,u)]],S=[i[_],i[m],s[r(_,m)]],T=[i[x],i[M],s[r(x,M)]],y=(A[2]+S[2]+T[2])/3,v=(A[0]+S[0]+T[0])/3,b=(A[1]+S[1]+T[1])/3,D=Math.hypot(v*.9,b),C=S[0]-A[0],L=S[1]-A[1],k=S[2]-A[2],z=T[0]-A[0],I=T[1]-A[1],q=T[2]-A[2],W=L*q-k*I,H=k*z-C*q,ot=C*I-L*z,j=Math.hypot(W,H,ot)||1;W/=j,H/=j,ot/=j,ot<0&&(W=-W,H=-H,ot=-ot);let it=D>560&&y>36,lt=it?a:y>6?c:l,wt=it?p:h,Zt=[[A,r(d,u)],[S,r(_,m)],[T,r(x,M)]];for(let[st,vt]of Zt){if(n.p.push(st[0],st[1],st[2]),it){let St=W*.28+o[vt*3]*.72,Xt=H*.28+o[vt*3+1]*.72,pt=ot*.28+o[vt*3+2]*.72,$t=Math.hypot(St,Xt,pt)||1;n.n.push(St/$t,Xt/$t,pt/$t)}else n.n.push(o[vt*3],o[vt*3+1],o[vt*3+2]);n.m.push(lt),n.i.push(wt)}};for(let d=0;d<t;d++)for(let u=0;u<t;u++){let _=(i[u]+i[u+1])*.5,m=(i[d]+i[d+1])*.5;_*m>=0?(f(u,d,u+1,d,u,d+1),f(u+1,d,u+1,d+1,u,d+1)):(f(u,d,u+1,d,u+1,d+1),f(u,d,u+1,d+1,u,d+1))}return n}var pu=(n,t,e=0,i=0,s=1)=>new we().compose(new V(n,t,e),new In().setFromAxisAngle(new V(0,0,1),i),new V(s,s,s)),O_=[{name:"M\xFChlenstra\xDFe",x:-176,y0:-182,y1:182,w:25,kind:"street"},{name:"Gerbergasse",x:-248,y0:-182,y1:26,w:15,kind:"alley"},{name:"Hauptstra\xDFe",x:-12,y0:-246,y1:-82,w:32,kind:"avenue"},{name:"Kirchgasse",x:-22,y0:96,y1:228,w:16,kind:"alley"},{name:"Rathausstra\xDFe",x:138,y0:-182,y1:218,w:28,kind:"avenue"},{name:"B\xE4ckerhofgasse",x:208,y0:14,y1:218,w:15,kind:"alley"},{name:"Schmiedstra\xDFe",x:274,y0:-156,y1:164,w:24,kind:"street"}],B_=[{name:"Obere Marktstra\xDFe",y:96,x0:-188,x1:286,w:28,kind:"avenue"},{name:"Kirchplatzweg",y:164,x0:138,x1:338,w:22,kind:"street"},{name:"Bergweg",y:182,x0:-265,x1:-22,w:20,kind:"street"},{name:"Braugasse",y:26,x0:-305,x1:-176,w:16,kind:"alley"},{name:"Rathausgasse",y:14,x0:138,x1:342,w:16,kind:"alley"},{name:"S\xFCdpromenade",y:-96,x0:-255,x1:286,w:28,kind:"avenue"},{name:"Untere Stra\xDFe",y:-182,x0:-248,x1:215,w:22,kind:"street"}],k_=[[-102,-32,112,171,"c"],[153,200,23,81,"c"],[216,261,23,81,"c"],[153,203,-81,5,"c"],[216,261,-48,5,"c"],[-240,-190,36,94,"g"],[-240,-190,-81,16,"c"],[-238,-190,-168,-112,"g"],[153,200,112,152,"c"],[216,261,112,152,"g"],[288,338,100,148,"g"],[288,338,25,76,"g"],[288,336,-48,0,"g"]];function Gp(n){let t=new Ve,e=[],i=[],s=[],r=(P,U,G,F="obs")=>s.push({k:"c",x:P,y:U,r:G,label:F}),o=(P,U,G,F,w=0,Z="obs")=>s.push({k:"b",x:P,y:U,hw:G*.5,hd:F*.5,c:Math.cos(w),s:Math.sin(w),label:Z}),a=(P,U,G,F,w="pond")=>s.push({k:"e",x:P,y:U,rx:G,ry:F,label:w}),l=(P,U,G,F,w=1.6,Z="fence")=>s.push({k:"s",x0:P,y0:U,x1:G,y1:F,r:w,label:Z}),c=(P,U)=>Math.abs(P- -12)<=13.2&&Math.abs(U- -238)<=17||Math.abs(P- -114)<=17.2&&Math.abs(U-96)<=9.6||Math.abs(P- -46)<=17.2&&Math.abs(U- -96)<=9.2;function h(P,U,G){let F=P,w=U;for(let Z=0;Z<s.length;Z++){let K=s[Z];if(K.k==="c"){let Y=F-K.x,ct=w-K.y,nt=K.r+G,gt=Y*Y+ct*ct;if(gt<nt*nt){let At=Math.sqrt(gt);At<1e-4?F=K.x+nt:(F=K.x+Y/At*nt,w=K.y+ct/At*nt)}}else if(K.k==="b"){let Y=F-K.x,ct=w-K.y;if(Math.abs(Y)+Math.abs(ct)>(K.hw+K.hd+G)*1.45)continue;let nt=Y*K.c+ct*K.s,gt=-Y*K.s+ct*K.c,At=Math.max(-K.hw,Math.min(K.hw,nt)),Ut=Math.max(-K.hd,Math.min(K.hd,gt)),jt=nt-At,le=gt-Ut,Bt=jt*jt+le*le;if(Bt<G*G){let ae=Math.sqrt(Bt);if(ae>1e-4)nt=At+jt/ae*G,gt=Ut+le/ae*G;else{let ee=K.hw-Math.abs(nt),kt=K.hd-Math.abs(gt);ee<kt?nt=(nt>=0?1:-1)*(K.hw+G):gt=(gt>=0?1:-1)*(K.hd+G)}F=K.x+nt*K.c-gt*K.s,w=K.y+nt*K.s+gt*K.c}}else if(K.k==="e"){let Y=K.rx+G,ct=K.ry+G,nt=(F-K.x)/Y,gt=(w-K.y)/ct,At=nt*nt+gt*gt;if(At<1){let Ut=Math.sqrt(At);Ut<1e-4?F=K.x+Y:(F=K.x+nt/Ut*Y,w=K.y+gt/Ut*ct)}}else if(K.k==="s"){let Y=K.x1-K.x0,ct=K.y1-K.y0,nt=Y*Y+ct*ct||1,gt=Math.max(0,Math.min(1,((F-K.x0)*Y+(w-K.y0)*ct)/nt)),At=K.x0+gt*Y,Ut=K.y0+gt*ct,jt=F-At,le=w-Ut,Bt=K.r+G,ae=jt*jt+le*le;if(ae<Bt*Bt){let ee=Math.sqrt(ae)||1e-4;F=At+jt/ee*Bt,w=Ut+le/ee*Bt}}}if(!c(F,w)){let Z=Ii(F,w),K=10.1+G;if(Z<K){let Y=Ii(F+.6,w)-Ii(F-.6,w),ct=Ii(F,w+.6)-Ii(F,w-.6),nt=Math.hypot(Y,ct)||1;F+=Y/nt*(K-Z),w+=ct/nt*(K-Z)}}return[F,w]}let p=F_(),f=new ke(p.geometry(),n);tu(t,f,400);let d=new hn,u=(P,U,G,F,w,Z,K,Y)=>{let ct=gn(G);K.pos&&(K.pos[2]+=ct);let nt=new Kn(d,pu(U,G,F+ct,w,Z),K.kind+"@"+Math.round(U)+"_"+Math.round(G),K),gt=d.p.length,At=P(nt,Y);if(K.kind==="gifts"||P===Oo||K.label?.endsWith("Bridge"))for(let Ut=gt;Ut<d.p.length;Ut+=3)d.p[Ut+2]+=gn(d.p[Ut+1])-ct;if(K.kind==="house"||K.kind==="stall"||K.kind==="church")for(let Ut=gt;Ut<d.p.length;Ut+=3)d.p[Ut+2]<=F+ct+.06&&(d.p[Ut+2]+=Math.min(0,gn(d.p[Ut+1])-ct)-.22);return{c:nt,r:At,pos:[U,G,F]}},_=new Kn(d,new we,"Eisbach",{kind:"pond",label:"Eisbach river"},4),m=Dp(t,_,kp,hc);for(let[P,U,G]of[[-48,-65,-1],[-104,16,1]]){let F=U+G*2.7;for(let w of[-1,1])_.add(O([P+w*8.6,U,1],[4.4,6,6]),g.stone,"abutment"),_.add(O([P+w*8.6,U,4.35],[5,6.6,.9]),g.snowrim,"snow");_.add(O([P,U-G*1.6,.9],[14,1.3,4.2]),g.dark,"sluice");for(let w=0;w<13;w++){let Z=w*Math.PI/12,K=[P+7*Math.cos(Z),F,.1+3.7*Math.sin(Z)];_.add(O(K,[2.1,3.8,2.1],[0,-Z,0]),w===6?g.stonel:g.stone,"arch"),_.add(O([K[0],K[1],K[2]+1.15],[2.25,4,.65],[0,-Z,0]),g.snowrim,"snow")}}u(P=>ac(P,34,24),-12,-238,0,0,1,{kind:"pond",label:"Hauptstra\xDFe Stone Arch Bridge",pos:[-12,-238,8]}),u(P=>ac(P,28,22),-114,96,0,Math.PI/2,1,{kind:"pond",label:"Millstream Stone Bridge",pos:[-114,96,8]}),u(P=>ac(P,28,20),-46,-96,0,Math.PI/2,1,{kind:"pond",label:"S\xFCdpromenade Stone Bridge",pos:[-46,-96,8]}),o(-27.7,-238,3.2,24,0,"bridge-parapet"),o(3.7,-238,3.2,24,0,"bridge-parapet"),o(-114,108.7,22,3.2,0,"bridge-parapet"),o(-114,83.3,22,3.2,0,"bridge-parapet"),o(-46,-83.3,20,3.2,0,"bridge-parapet"),o(-46,-108.7,20,3.2,0,"bridge-parapet"),i.push([-12,-238,4,38,12],[-114,96,4,32,12],[-46,-96,4,32,12]);{let U=function([w,Z,K],[Y,ct,nt]){let gt=new Ji(Y,ct,Math.ceil(Y/2.5),Math.ceil(ct/2.5));gt.translate(w,Z,K+nt*.5);let At=gt.attributes.position;for(let Ut=0;Ut<At.count;Ut++)At.setZ(Ut,At.getZ(Ut)+oi(At.getX(Ut),At.getY(Ut)));return gt.computeVertexNormals(),gt},P=new Kn(d,new we,"road-grid",{kind:"path"},5);P.add(U([57,-51,.14],[166,270,.34]),g.cobbleStreet,"plaza"),P.add(U([-52,-68,.13],[96,216,.3]),g.cobbleStreet,"plaza");for(let w of O_){let Z=w.y1-w.y0,K=(w.y0+w.y1)/2,Y=w.kind==="alley";P.add(U([w.x,K,Y?.12:.16],[w.w,Z,.32]),Y?g.cobbleAlley:g.cobbleStreet,"road")}for(let w of B_){let Z=w.x1-w.x0,K=(w.x0+w.x1)/2,Y=w.kind==="alley";P.add(U([K,w.y,Y?.11:.15],[Z,w.w,.32]),Y?g.cobbleAlley:g.cobbleStreet,"road")}let G=28;for(let w=0;w<G;w++){let Z=-248-w/G*215,K=-248-(w+1)/G*215,Y=cc(Z),ct=cc(K),nt=(Y+ct)/2,gt=(Z+K)/2,At=oi(nt,gt),Ut=Math.atan2(K-Z,ct-Y),jt=Math.hypot(ct-Y,K-Z)+1.4;if(P.add(O([nt,gt,At+.16],[jt,26,.36],[0,0,Ut]),g.cobbleStreet,"road"),w%2===0){let le=-Math.sin(Ut),Bt=Math.cos(Ut);for(let ae of[-1,1]){let ee=nt+le*ae*15.5,kt=gt+Bt*ae*15.5;P.add(xt([ee,kt,oi(ee,kt)+.35],4.8,7,[1.6,.95,.3],[0,0,Ut]),g.drift,"berm")}}}for(let[w,Z,K,Y,ct]of k_){let nt=(w+Z)/2,gt=(K+Y)/2,At=Z-w,Ut=Y-K;o(nt,gt,At+.8,Ut+.8,0,"courtyard"),P.T.identity(),ct==="c"&&P.add(U([nt,gt,.08],[At-1,Ut-1,.24]),g.cobbleAlley,"yard"),P.T.identity();let jt=d.p.length,le=ct==="c"?g.stone:g.wood,Bt=ct==="c"?3:2.5;for(let ae of[-1,1]){let ee=ae<0?K+.4:Y-.4,kt=Math.max(4,(At-11)/2);for(let ce of[-1,1]){let Jt=nt+ce*(At/2-kt/2);P.add(O([Jt,ee,Bt/2],[kt,.9,Bt]),le,"ywall"),P.add(O([Jt,ee,Bt+.28],[kt+.2,1.2,.52]),g.snowrim,"rsnow")}}for(let ae of[-1,1]){let ee=ae<0?w+.4:Z-.4,kt=Math.max(4,(Ut-11)/2);for(let ce of[-1,1]){let Jt=gt+ce*(Ut/2-kt/2);P.add(O([ee,Jt,Bt/2],[.9,kt,Bt]),le,"ywall"),P.add(O([ee,Jt,Bt+.28],[1.2,kt+.2,.52]),g.snowrim,"rsnow")}}for(let ae=jt;ae<d.p.length;ae+=3)d.p[ae+2]+=gn(d.p[ae+1])}let F=3.6;P.T.makeTranslation(0,0,gn(176)),P.add(O([56,176,F/2],[120,112,F]),g.stone,"terrace"),P.add(O([56,176,F+.14],[117,109,.3]),g.cobbleStreet,"terrace");for(let[w,Z,K,Y]of[[17,120.8,42,1.6],[95,120.8,42,1.6],[-3.2,176,1.6,112],[115.2,176,1.6,112],[56,231.2,120,1.6]])P.add(O([w,Z,F+1.7],[K,Y,3.4]),g.stonel,"parapet"),P.add(O([w,Z,F+3.6],[K+.4,Y+.4,.6]),g.snowrim,"rsnow"),o(w,Z,K+.8,Y+.8,0,"terrace-wall");for(let w=0;w<5;w++){let Z=112.5+w*1.65,K=(w+1)/5*F;P.add(O([56,Z,K/2],[32-w*.5,2,K]),g.stonel,"step")}}let x=-66,M=-20,A=55,S=39;n.uniforms.uPondC.value.set(x,M),a(x,M,A+4.8,S+4.8,"skating-pond");let T=ip({cx:x,cy:M,ax:A,ay:S,z:.76,maxSegs:4096,life:15.5});T.mesh.layers.set(1),t.add(T.mesh);{let P=new Kn(d,new we,"pond-ice",{kind:"pond"},4);P.add(Zf([x,M,.32],A,S,64,.8),g.ice,"ice");let U=24,G=0,F=(G+.5)/U*Math.PI*2;P.add(Jf(x,M,.18,A-1,S-1,A+9,S+8,2.5,64,F,.22),g.snow,"berm");let w=new Kn(d,new we,"pond-fence",{kind:"pond",label:"Market Ice Skating Pond",pos:[x,M,12]}),Z=A+3,K=S+3,Y=null,ct=null;for(let nt=0;nt<U;nt++){let gt=nt/U*Math.PI*2,At=(nt+1)/U*Math.PI*2,Ut=x+Math.cos(gt)*Z,jt=M+Math.sin(gt)*K,le=x+Math.cos(At)*Z,Bt=M+Math.sin(At)*K;if(nt===G){Y=[Ut,jt],ct=[le,Bt];continue}w.add(O([Ut,jt,4.5],[2,2,9]),g.wood,"post"),w.add(O([Ut,jt,9.4],[2.8,2.8,1.2]),g.snowrim,"rsnow");let ae=(Ut+le)/2,ee=(jt+Bt)/2,kt=Math.hypot(le-Ut,Bt-jt),ce=Math.atan2(Bt-jt,le-Ut);for(let Jt of[3.3,7])w.add(O([ae,ee,Jt],[kt+.5,1.1,1.3],[0,0,ce]),g.wood,"rail");w.add(O([ae,ee,7.9],[kt,1.4,.75],[0,0,ce]),g.snowrim,"rsnow")}if(Y&&ct){let nt=(Y[0]+ct[0])/2,gt=(Y[1]+ct[1])/2,At=Math.hypot(ct[0]-Y[0],ct[1]-Y[1]),Ut=Math.atan2(ct[1]-Y[1],ct[0]-Y[0]);u(jt=>fp(jt,At),nt,gt,.2,Ut,.95,{kind:"pond",label:"Skating Pond Market Archway",pos:[nt,gt,18]}),i.push([nt,gt,4,38,12])}}let y=.84,v=56,b=182,C=u(cp,v,b,3.75,0,y,{kind:"church",label:"St. Nicholas Parish Church",pos:[v,b,68]});o(v,b+14,30,62,0,"church"),i.push([v,b-34,4,54,13]);let L=new V(...C.r.bellLocal).applyMatrix4(C.c.T),k=new Ve;k.position.copy(L),k.scale.setScalar(y);{let P=new hn,U=Hn(C.c.objId,240);P.add(Ft([0,0,-1.2],.8,.8,2.2,10),g.iron,U),P.add(xt([0,0,-2.5],2.1,14,[1,1,.85]),g.bell,U),P.add(Ft([0,0,-4.8],3.4,2,4.6,16),g.bell,U),P.add(Ft([0,0,-7.2],3.9,3.3,1.1,16),g.bell,U),P.add(xt([0,0,-8.2],1.15,10),g.gold1,U);let G=new ke(P.geometry(),n);G.frustumCulled=!1,k.add(G)}t.add(k);let z=new V(...C.r.clockLocal).applyMatrix4(C.c.T),I=new Ve;I.position.copy(z),I.scale.setScalar(y);let q=(P,U,G)=>{let F=new hn;F.add(O([0,-.1,P*.42],[U,.5,P]),g.dark,Hn(C.c.objId,G));let w=new ke(F.geometry(),n);return w.frustumCulled=!1,w},W=q(4.1,.95,241),H=q(5.5,.72,242);I.add(W,H),t.add(I);{let{c:P,r:U}=u(F=>_p(F,{w:54,d:44,gi:1}),176,52,0,-Math.PI/2,1,{kind:"house",gi:1,label:"Town Hall (Rathaus)",pos:[176,52,44]});o(176,52,56,46,-Math.PI/2,"rathaus");let G=new V(...U.chimney).applyMatrix4(P.T);e.push([G.x,G.y,G.z,1.1]),i.push([142,52,3,54,1])}u(P=>Cp(P,{w:25,gi:2}),21,-213,0,-Math.PI/2,1,{kind:"house",gi:2,label:"Medieval Stadtturm Clock Tower",pos:[21,-213,46]}),o(21,-213,28,28,-Math.PI/2,"watchtower"),i.push([8,-213,3,38,12]),u(yp,58,-106,.2,0,1,{kind:"stall",label:"Carolers' Bandstand Pavilion",msg:"Hark! The town choir sings Christmas carols!",pos:[58,-106,18]}),r(58,-106,13.6,"bandstand"),i.push([58,-106,3,46,14]);let ot=76,j=46;u(P=>ou(P,{H:104,R:32,tiers:10,xmas:!0,seed:3}),ot,j,.2,0,.96,{kind:"tree",label:"Grand Christmas Tree",pos:[ot,j,58]}),u(P=>hp(P),ot,j,.2,0,.85,{kind:"gifts",label:"Wrapped Presents",pos:[ot,j-14,10]}),r(ot,j,24.5,"xmas-tree"),i.push([ot,j-4,4,64,9]);let it=u(P=>Mp(P,{w:34,d:44,gi:3}),-143,50,0,0,1,{kind:"house",gi:3,label:"Alte M\xFChle Watermill",pos:[-143,50,30]});o(-141,50,40,46,0,"watermill");{let P=new V(...it.r.chimney).applyMatrix4(it.c.T);e.push([P.x,P.y,P.z,1]),i.push([-143,24,3,38,3])}let lt=new V(...it.r.wheelLocal).applyMatrix4(it.c.T),wt=new Ve;wt.position.copy(lt);{let P=new ke(bp(hn,it.c.objId),n);P.frustumCulled=!1,wt.add(P)}t.add(wt);let Zt=(P,U,G=.9)=>{for(let F of U){if(!F)continue;let w=new V(...F).applyMatrix4(P.T);e.push([w.x,w.y,w.z,G])}},st=[];[[-65,126,62,26,0,1,!0,"North-West Merchant Row"],[189.5,-67,69,26,0,3,!0,"Weinstube & Glassblower Row"],[-65,158,62,24,Math.PI,2,!1,"Bergweg Half-Timber Row"],[-214,65,54,42,Math.PI/2,1,!1,"M\xFChlenstra\xDFe Cooper Row"],[238.5,53,54,41,Math.PI/2,5,!1,"Brick Guildmaster Townhouses"]].forEach(([P,U,G,F,w,Z,K,Y],ct)=>{let nt=ct%5+1,gt=G>=60?3:2,{c:At,r:Ut}=u(jt=>Sp(jt,{w:G,d:F,units:gt,shops:K,gi:nt,seed:Z}),P,U,0,w,1,{kind:"house",gi:nt,label:Y,pos:[P,U,32]});for(let jt of Ut.entrances)st.push(Pp(t,n,At.objId,P+jt,U-F/2,gn(U)+2.2));o(P,U,G+2,F+3,w,Y),Zt(At,Ut.chimneys,.85),K&&i.push([P,U+(w===0?-18:18),3,44,nt])}),[[-131,-140,62,52,"L_NE",!0,!1,g.plaster,2,Math.PI,"Grand L-Wing Gasthof & Tavern"],[178,-22.5,48,51,"L_SE",!1,!0,g.roseWall,3,0,"Corner Bakery & Konditorei"]].forEach(([P,U,G,F,w,Z,K,Y,ct,nt,gt])=>{let{c:At,r:Ut}=u(Ne=>wp(Ne,{vw:G,vd:F,shape:w,isInn:Z,isShop:K,wallMat:Y,gi:ct}),P,U,0,nt,1,{kind:"house",gi:ct,label:gt,pos:[P,U,34]}),jt=G*.54,le=F*.52,Bt=w==="L_NW"||w==="L_SW"||w==="L_NE",ae=w==="L_NW"||w==="L_NE",ee=Bt?G*.5-jt*.5:-G*.5+jt*.5,kt=ae?F*.5-le*.5:-F*.5+le*.5,ce=Math.cos(nt),Jt=Math.sin(nt);o(P+ee*ce,U+ee*Jt,jt+2.4,F+2.4,nt,gt+"-A"),o(P-kt*Jt,U+kt*ce,G+2.4,le+2.4,nt,gt+"-B"),Zt(At,Ut.chimneys,Z?1.15:.85),i.push([P+(Z?32:-24),U+26,3,48,ct])});{let P=u(G=>Tp(G,{w:48,d:26,gi:3}),-147,-20,0,Math.PI/2,1,{kind:"house",gi:3,label:"Pondside Skate & Cocoa Lodge",pos:[-147,-20,24]});o(-147,-20,50,30,Math.PI/2,"warming-lodge"),Zt(P.c,[P.r.chimney],.95),i.push([-128,-20,3,42,3]);let U=u(G=>Ep(G,{w:41,d:49,gi:5}),238.5,-21.5,0,0,1,{kind:"house",gi:5,label:"Village Blacksmith Forge",pos:[238.5,-21.5,28]});o(238.5,-21.5,44,51,0,"blacksmith-forge"),Zt(U.c,[U.r.chimney],1.15),i.push([258,-24,3,38,7])}[[-141,134,40,38,-Math.PI/2,0,1,"Millstream Weaver House"],[-59,212,46,32,0,1,2,"Kirchgasse Parsonage Cottage"],[-215,-11,50,44,Math.PI/2,1,3,"Dyer Brick Townhouse"],[-215,-62,46,36,0,0,4,"Saddler Corner Cottage"],[176,131.5,37,44,-Math.PI/2,0,1,"Old Cantor Stone House"],[238.5,131.5,37,41,Math.PI/2,0,2,"B\xE4ckerhof Half-Timber House"],[178.5,-143,46,46,-Math.PI/2,1,3,"Farrier Brick Cottage"],[311,-24,44,42,-Math.PI/2,0,4,"East Meadow Half-Timber House"]].forEach(([P,U,G,F,w,Z,K,Y],ct)=>{let{c:nt,r:gt}=u(At=>ap(At,{hw:G/2-2,d:F-3,wh:23.5,rise:15.5,brick:Z,gi:K,chimLeft:ct%2}),P,U,0,w,.94,{kind:"house",gi:K,label:Y,pos:[P,U,28]});o(P,U,G*.96,F*.96,w,Y),ct%2===0&&Zt(nt,[gt.chimney],.8)}),[[-220,140,44,46,Math.PI/2,2,"NW Brookside Balcony Chalet"],[-171,216,48,36,0,3,"Upper Pine-Edge Chalet"],[-280,-11,44,40,Math.PI/2,4,"West Meadow Balcony Chalet"],[-276,62,44,42,0,5,"Braugasse Larch Chalet"],[-214,-144,44,42,0,1,"SW Orchard Balcony Chalet"],[178,197,44,38,0,2,"NE Crest Balcony Chalet"],[243,197,46,38,0,3,"NE Foothill Larch Chalet"],[312,124,44,42,-Math.PI/2,4,"East Brookview Chalet"],[313,51,46,44,-Math.PI/2,5,"Rathausgasse Orchard Chalet"],[236,-138,44,42,Math.PI,1,"SE Meadow Balcony Chalet"]].forEach(([P,U,G,F,w,Z,K],Y)=>{let{c:ct,r:nt}=u(gt=>uu(gt,{w:G-3,d:F-3,gi:Z}),P,U,0,w,.96,{kind:"house",gi:Z,label:K,pos:[P,U,26]});o(P,U,G*.98,F*.98,w,K),Y%2===0&&Zt(ct,[nt.chimney],.85)});let Xt=[[-220,332],[-194,338],[-154,294],[-84,311],[-39,294],[64,332],[105,346],[170,306],[222,320],[266,299],[-35,402],[25,415]];Xt.forEach(([P,U],G)=>{let F=hc(P,U)-gn(U),w=.77+G%3*.07,{c:Z,r:K}=u(Y=>uu(Y,{w:40,d:30,gi:1+G%5}),P,U,F,(G%5-2)*.11,w,{kind:"house",gi:1+G%5,label:"Upper pasture chalet",pos:[P,U,F+22]});Z.add(O([0,0,-4],[40,30,8]),g.stone,"footing"),G%3===0&&Zt(Z,[K.chimney],.7)}),[[-94,138,10,8],[198,72,9,12],[254,-4,9,11],[-234,86,10,9],[326,70,11,9]].forEach(([P,U,G,F])=>{u(w=>Ap(w,G,F),P,U,0,0,1,{kind:"house",gi:1,label:"Courtyard Woodshed",pos:[P,U,10]}),o(P,U,G+2,F+2,0,"woodshed")}),[[6,-156,90,0],[6,-124,90,15],[6,-92,90,3],[6,-58,90,1],[44,-156,180,2],[74,-156,180,8],[44,-56,0,9],[74,-56,0,11],[112,-156,-90,4],[112,-124,-90,5],[112,-92,-90,12],[112,-58,-90,10],[-4,16,-90,13],[20,115,0,14]].forEach(([P,U,G,F],w)=>{let Z=G*Un,K=Uo[F%Uo.length],{c:Y,r:ct}=u(nt=>lp(nt,{gi:7,theme:F%5}),P,U,.2,Z,.62,{kind:"stall",k:w,label:K.name,msg:K.msg,pos:[P,U,16]});if(o(P,U,17.2,13,Z,"stall-"+w),ct.steam){let nt=new V(...ct.steam).applyMatrix4(Y.T);e.push([nt.x,nt.y,nt.z,.52])}}),i.push([14,-108,3,52,7],[58,-148,3,48,7],[58,-62,3,48,7],[106,-108,3,52,7]);let $t=[[-28,-210],[-2,-176],[124,-172],[-6,-106],[124,-106],[-4,-44],[124,-44],[124,18],[124,76],[16,78],[-12,42],[38,112],[74,112],[-162,-78],[-162,78],[260,-74],[260,82],[-86,-86],[-66,26]],re=[];$t.forEach(([P,U],G)=>{u(dp,P,U,0,0,.84,{kind:"lamp",k:G,label:"Street Lantern",pos:[P,U,30]}),r(P,U,2.8,"street-lamp"),re.push([P,U,30+gn(U)]),i.length<56&&i.push([P,U,2,36,12])}),[[-15.5,142],[-15.5,194],[201.5,56],[201.5,134],[-241.5,-42],[-241.5,-124],[-238,32.5],[192,20.5],[296,20.5]].forEach(([P,U],G)=>{u(Rp,P,U,0,0,.94,{kind:"lamp",k:100+G,label:"Alleyway Lantern",pos:[P,U,21]}),r(P,U,2.1,"alley-lamp"),i.length<63&&i.push([P,U,2,28,12])}),[[14,196,3.75,88,23,8,11],[98,162,3.75,76,20,7,12],[100,214,3.75,94,24,8,13],[-104,66,0,78,21,7,15],[-164,174,0,72,19,7,16],[-182,-216,0,106,27,8,19],[148,-206,0,88,23,7,18],[296,-86,0,86,22,7,20],[-286,-88,0,96,25,8,21]].forEach(([P,U,G,F,w,Z,K])=>{u(Y=>ou(Y,{H:F,R:w,tiers:Z,seed:K}),P,U,G,K*.6,.74,{kind:"pine",label:"Town Spruce",pos:[P,U,G+F*.4]}),r(P,U,w*.74*.62,"town-spruce")}),u(Oo,-8,-42,.2,1.45,.86,{kind:"bench",label:"Pondside Bench",pos:[-8,-42,8]}),o(-8,-42,18,5.6,1.45,"bench"),u(Oo,52,8,.2,0,.86,{kind:"bench",label:"Christmas Tree Plaza Bench",pos:[52,8,8]}),o(52,8,18,5.6,0,"bench"),u(Oo,-92,-110,0,0,.88,{kind:"bench",label:"Gasthof Pond-View Bench",pos:[-92,-110,8]}),o(-92,-110,18.4,5.8,0,"bench"),u(oc,-104,-112,0,.3,.85,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-104,-112,9]}),r(-104,-112,5,"barrel"),u(oc,-98,-118,0,.8,.82,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-98,-118,9]}),r(-98,-118,4.9,"barrel"),u(oc,39,-106,.2,.4,.8,{kind:"barrel",label:"Gl\xFChwein Table Barrel",pos:[39,-106,9]}),r(39,-106,4.8,"barrel"),u(xp,-32,-264,oi(-32,-264)-gn(-264),.22,.96,{kind:"lamp",label:"Town Welcome Signpost",pos:[-32,-264,22]}),r(-32,-264,2.8,"signpost");{let P=new Kn(d,new we,"south-meadow",{kind:"ground"},7),U=[[-36,-268],[-68,-276],[-104,-284],[-142,-290],[-178,-292]].map(([F,w])=>[F,w,oi(F,w)]),G=[[66,-230],[98,-238],[132,-248]].map(([F,w])=>[F,w,oi(F,w)]);hu(P,U),hu(P,G);for(let F of[U,G])for(let w=0;w<F.length-1;w++)l(F[w][0],F[w][1],F[w+1][0],F[w+1][1],1.6,"rail-fence");[[-76,-292,1.1,1],[44,-278,1.15,2],[-162,-264,1.3,3],[168,-256,1.25,4],[-308,-142,1.2,5],[344,-92,1.2,6]].forEach(([F,w,Z,K])=>{let Y=new Kn(d,pu(F,w,oi(F,w),K,1),"boulder",{kind:"ground"},7);mp(Y,Z,K),r(F,w,5.5*Z,"boulder")}),[[-52,-280,.95,1],[28,-276,1.05,2],[-118,-294,1.15,3],[116,-252,1.1,4]].forEach(([F,w,Z,K])=>{let Y=new Kn(d,pu(F,w,oi(F,w),K*.7,1),"shrub",{kind:"pine",label:"Mountain Pine"},7);gp(Y,Z,K),r(F,w,6.2*Z,"dwarf-pine")})}{let P=new Kn(d,new we,"festoon",{kind:"festoon",label:"Market Festoon Lights",pos:[58,-106,26]});ri(P,re[14],re[18],5,11),ri(P,re[18],re[10],3.7,7),ri(P,re[13],re[17],5,9);let U=[58,-106,23+gn(-106)];ri(P,re[1],U,5.5,8),ri(P,re[2],U,5.5,8),ri(P,re[3],U,5,7),ri(P,re[4],U,5,7),ri(P,re[5],U,5.5,8),ri(P,re[6],U,5.5,8),ri(P,re[7],re[9],6,8),ri(P,re[11],re[12],4,5)}let de=new ke(d.geometry(),n);tu(t,de,135);let ge=[0,1,2,3].map(P=>au(hn,P)),dt=lu(hn),_t=cu(hn),bt=pp(hn),Wt=[1220,820,440,580],Nt=290,fe=270,ie=135,Ee=ge.map((P,U)=>new Yi(P,n,Wt[U])),Te=new Yi(dt,n,Nt),Pe=new Yi(_t,n,fe),$=new Yi(bt,n,ie),Ze=[0,0,0,0],xe=0,Ie=0,Et=0,Je=Wt.map(P=>new Float32Array(P*3)),oe=new Float32Array(Nt*3),he=new Float32Array(fe*3),N=new Float32Array(ie*3),E=new Ln;for(let P=0;P<15e4&&!(Ze.every((Ge,cn)=>Ge>=Wt[cn])&&xe>=Nt&&Ie>=fe&&Et>=ie);P++){let G=Fe()*Math.PI*2,F=228+Math.pow(Fe(),.84)*960,w=Math.cos(G)*F*1.08,Z=Math.sin(G)*F,K=Hp(w,Z);if(K<16||Xt.some(([Ge,cn])=>Math.hypot(Ge-w,cn-Z)<34)||Z>255&&Z<490&&Math.abs(w)<290&&Math.sin(w*.021+Z*.009)>-.42)continue;let Y=Ii(w,Z);if(Y<17)continue;if(Z<-238){let Ge=Math.abs(w-cc(Z)),cn=Z>-375?132:80;if(Ge<cn+Hs(w*.02,Z*.02,2)*38)continue}let ct=oi(w,Z),nt=58+Math.max(0,gn(Z)*.63)+Hs(w*.0065+5.2,Z*.0065+1.4,3)*42,gt=Hs(w*.0062+9.1,Z*.0062+2.7,3),At=ic(w*.0045+3.4,Z*.0045+7.9,2);if(Et<ie&&F<740&&ct<nt+4&&(ct>nt-14||gt<.34&&At>.6)&&Fe()<.09){let Ge=De(7.5,16);E.position.set(w,Z,ct-1.1),E.rotation.set(De(-.08,.08),De(-.08,.08),Fe()*6.28),E.scale.set(Ge*De(.88,1.25),Ge*De(.85,1.2),Ge*De(.75,1.15)),E.updateMatrix(),$.setMatrixAt(Et,E.matrix),N[Et*3]=3*256,N[Et*3+1]=De(.3,.8),N[Et*3+2]=.5,Et++;continue}if(ct>nt||ct>nt-16&&Fe()<(ct-(nt-16))/17)continue;let Ut=gt<.34||At>.76;if(Ut&&Fe()<.86)continue;let jt=ze(6,nt,ct),le=1-.44*ze(34,nt,ct);if((Y<62||K<190||Ut)&&ct<46&&Fe()<(Y<48?.38:.16)&&xe<Nt){let Ge=De(19,37)*le;E.position.set(w,Z,ct-.5),E.rotation.set(De(-.06,.06),De(-.06,.06),Fe()*6.28),E.scale.set(Ge*De(.9,1.18),Ge*De(.9,1.18),Ge),E.updateMatrix(),Te.setMatrixAt(xe,E.matrix),oe[xe*3]=3*256,oe[xe*3+1]=De(.35,.9),oe[xe*3+2]=.5,xe++;continue}if(Hs(w*.008+14.2,Z*.008+6.1,2)>.52&&Fe()<.14+jt*.18&&Ie<fe){let Ge=De(24,52)*le;E.position.set(w,Z,ct-.8),E.rotation.set(De(-.05,.05),De(-.05,.05),Fe()*6.28),E.scale.set(Ge*De(.84,1.14),Ge*De(.84,1.14),Ge),E.updateMatrix(),Pe.setMatrixAt(Ie,E.matrix),he[Ie*3]=3*256,he[Ie*3+1]=De(.3,.88),he[Ie*3+2]=De(.1,.4),Ie++;continue}let ee=0,kt=Fe();if(Ut||gt<.44&&kt<.42?ee=3:jt>.42&&kt<.48?ee=1:jt<.55&&kt<.22?ee=2:kt<.22?ee=1:kt>.86?ee=3:ee=0,Ze[ee]>=Wt[ee]&&(ee=Ze.findIndex((Ge,cn)=>Ge<Wt[cn]),ee<0))continue;let ce=Ze[ee],Jt,Ne,Ye;ee===0?(Jt=De(32,68)*le*(.82+.34*gt),Ne=De(.74,1.02),Ye=[.34,.7]):ee===1?(Jt=De(23,52)*le*(.85+.28*gt),Ne=De(.86,1.16),Ye=[.64,.98]):ee===2?(Jt=De(27,55)*le*(.86+.26*gt),Ne=De(.95,1.34),Ye=[.04,.36]):(Jt=De(11,23)*(.85+.25*le),Ne=De(.94,1.28),Ye=[.18,.58]),E.position.set(w,Z,ct-(ee===3?.4:1)),E.rotation.set(De(-.045,.045),De(-.045,.045),Fe()*6.28),E.scale.set(Jt*Ne,Jt*Ne*De(.92,1.08),Jt),E.updateMatrix(),Ee[ee].setMatrixAt(ce,E.matrix),Je[ee][ce*3]=3*256,Je[ee][ce*3+1]=De(.14,.94),Je[ee][ce*3+2]=De(Ye[0],Ye[1]),Ze[ee]++}let tt=ge.map((P,U)=>{let G=new hn,F=[g.spruceDark,g.firBlue,g.pineOlive,g.spruceA][U];G.add(Vt([0,0,0],[0,0,.91],.042,.009,5),g.wood,1);for(let w=0;w<5;w++){let Z=.14+w*.154+(U===2?.07:0),K=(.275-w*.039)*(U===0?.8:1),Y=.38-w*.028;G.add(Vt([0,0,Z],[0,0,Z+Y],K,.012,7),F,1),(U===1||w===3)&&G.add(Vt([0,0,Z+.075],[0,0,Z+Y+.035],K*.81,.009,7),g.snowrim,1)}return G.geometry()}),yt=lu(hn,!0),mt=cu(hn,!0),Rt=[],Ot=ge.map((P,U)=>au(hn,U,!0)),ht=60,ut=new V;function Lt(P,U){ht=U.pose,ut.copy(P.position);for(let{chunk:G,full:F,lite:w,mid:Z}of Rt){let K=ut.distanceTo(G.boundingSphere.center),Y=U.radius+(G.geometry===F?24:-24);G.geometry=K<=Y?F:U.taps>=8?Z:w}}let B=(P,U,G)=>{let F=ge.indexOf(P.geometry),w=new Map,Z=new we;for(let K=0;K<U;K++){P.getMatrixAt(K,Z);let ct=(F>=0&&Math.hypot(Z.elements[12],Z.elements[13])>480&&Ii(Z.elements[12],Z.elements[13])>65?"far":"near")+Math.floor(Z.elements[12]/245)+","+Math.floor(Z.elements[13]/245);w.has(ct)||w.set(ct,[]),w.get(ct).push(K)}for(let[K,Y]of w){let ct=K.startsWith("far")?tt[F]:P.geometry,nt=new Yi(ct,P.material,Y.length),gt=new Float32Array(Y.length*3);Y.forEach((Ut,jt)=>{P.getMatrixAt(Ut,Z),nt.setMatrixAt(jt,Z),gt.set(G.subarray(Ut*3,Ut*3+3),jt*3)}),nt.instanceColor=new Cs(gt,3),nt.computeBoundingSphere(),nt.boundingSphere.radius+=8,nt.layers.enable(2),nt.matrixAutoUpdate=!1;let At=F>=0?tt[F]:P===Te?yt:P===Pe?mt:ct;At!==ct&&Rt.push({chunk:nt,full:ct,lite:At,mid:Ot[F]??At}),t.add(nt)}};Ee.forEach((P,U)=>B(P,Ze[U],Je[U])),B(Te,xe,oe),B(Pe,Ie,he),B($,Et,N);let ft=30,at=12;r(ft,at,9.4,"snowman");let Pt=new hn,Tt=new Kn(Pt,new we,"snowman",{kind:"snowman",label:"Marktplatz Snowman",pos:[ft,at,18]});up(Tt);let Ct=new ke(Pt.geometry(),n);Ct.frustumCulled=!1;let te=new Ve;te.add(Ct),te.position.set(ft,at,.2),te.scale.setScalar(.95),t.add(te);let Se=Math.min(64,i.length);n.uniforms.uNLP.value=Se;for(let P=0;P<Se;P++){let[U,G,F,w,Z]=i[P];n.uniforms.uLP.value[P].set(U,G,F+gn(G),w),n.uniforms.uLPGrp.value[P]=Z}let Mt=[],Gt=[],ve=new Map,Ht=(P,U)=>c(P,U)?2.12+gn(U):P>=-3&&P<=115&&U>=121&&U<=231?3.75+gn(176):P>=40&&P<=72&&U>=112&&U<121?gn(176)+(U-112)/9*3.75:hc(P,U)+.26,Oe=P=>{let U=P%(Math.PI*2);return U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),U},Be=(P,U,G,F)=>{let w=G.H??16,Z=w<13.5?2.9:3.7,[K,Y]=h(P,U,Z),ct=fu(n,{H:w,...G});ct.group.position.set(K,Y,Ht(K,Y)),t.add(ct.group);let nt=F||{type:"stand",face:0},gt=nt.type==="walk"&&nt.path?.length>1?Math.atan2(nt.path[1][0]-K,-(nt.path[1][1]-Y)):nt.face??0;ct.group.rotation.z=gt;let At={kind:"person",p:ct,beh:nt,x:K,y:Y,vx:0,vy:0,yaw:gt,r:Z,movable:nt.type==="walk",speed:(nt.speed??10.5)*.57,child:w<13,sprint:0,nextRun:10+Mt.length%2*11,path:nt.path??null,idx:nt.path&&nt.path.length>1?1:0,dir:1,wait:0,stallT:0,t0:Fe()*10,cad:Math.sqrt(16/w)/10.5};return Mt.push(At),Gt.push(At),ve.set(ct.objId,{react:()=>ct.group.userData.react(),pos:()=>[ct.group.position.x,ct.group.position.y,ct.group.position.z+16],kind:"person"}),At},ci=P=>({coat:["#bc334e","#e4893b","#276971","#564694","#298865","#4266ba"][P%6],scarf:P%2?"#f4cb64":"#f9eee2",hat:P%3?"#ece7d9":"#ae3344",hair:"#46291d",hatKind:P%2?"beanie":"cap",H:13.6+P%3*.45,long:P%2===0});for(let[P,U]of[1,4,0,5,2,3].entries()){let G=st[U],F=G.x,w=G.y-11,Z=U<3?[-24,74]:[140,-106],K=[[F,w],[F,w-18],Z],Y=Be(F,w-6-P*4,ci(P),{type:"walk",path:K,speed:9+P*.42});Y.door=G,Y.idx=P%2?2:0}Be(-14,-225,{coat:"#2c7a8a",scarf:"#e8d048",hat:"#2c6070",hair:"#3a2418",hatKind:"cap",long:!1,lantern:!0},{type:"walk",path:[[-14,-256],[-12,-184],[27,-172],[27,-74]],speed:11,loop:"pingpong"}),Be(33,-142,{coat:"#b0383e",scarf:"#f0e0d0",hat:"#f0e4d8",hair:"#5a3418",hatKind:"beanie"},{type:"walk",path:[[33,-172],[33,-72],[14,-20],[18,56],[48,94]],speed:10.5,loop:"pingpong"}),Be(136,-60,{coat:"#3b8a50",scarf:"#e07a28",hat:"#2a6a3a",hair:"#2a1a14",hatKind:"cap",long:!1},{type:"walk",path:[[136,-168],[136,96],[-18,96],[-145,96]],speed:11.5,loop:"pingpong"}),Be(88,-110,{coat:"#6a3a8a",scarf:"#f0e8e8",hat:"#c84a5a",hair:"#3a2418",hatKind:"beanie",lantern:!0},{type:"walk",path:[[88,-144],[88,-74],[28,-74],[-14,-96],[-76,-96],[-174,-96]],speed:10.5,loop:"pingpong"}),Be(186,13,{coat:"#8a5a30",scarf:"#c84040",hat:"#704a2c",hair:"#4a2a1c",hatKind:"cap",lantern:!0},{type:"walk",path:[[144,13],[274,13],[274,96]],speed:9.8,loop:"pingpong"}),Be(-23,134,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",lantern:!0},{type:"walk",path:[[-23,98],[-23,182],[-120,182]],speed:9.8,loop:"pingpong"}),Be(209,60,{coat:"#2d5aa8",scarf:"#e6e0d8",hat:"#2c4890",hair:"#4a3020",hatKind:"cap"},{type:"walk",path:[[209,18],[209,162],[272,162]],speed:10.5,loop:"pingpong"}),Be(44,24,{coat:"#d04a38",scarf:"#f0e8e0",hat:"#f0e4d8",hair:"#6a3a24",hatKind:"beanie",long:!1,H:12},{type:"walk",path:[[42,22],[110,22],[110,82],[42,82]],speed:12}),Be(8,-26,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",long:!1,H:11.5},{type:"walk",path:[[6,-32],[8,48],[36,72],[14,2]],speed:11}),[[-19,16,"#2d5aa8","#e6e0d8","#2c4890","beanie",!0,-1.5],[4,-22,"#a8423c","#e8c040","#e8d8c8","beanie",!0,-1.6],[19,-154,"#7a5a3a","#4a8a50","#4a3a2c","cap",!0,-1.5],[19,-92,"#c8384a","#e8e0e0","#e8dcd0","beanie",!1,-1.4],[98,-124,"#2c8a48","#e09a30","#2a7a3a","cap",!0,1.5],[98,-60,"#8a48a8","#f0e4dc","#c84060","beanie",!0,1.4],[50,-126,"#c84038","#f0e8e0","#f0e4dc","beanie",!1,3],[66,-126,"#2e8a48","#e8c040","#2a6a3a","cap",!1,-3],[143,50,"#6a3a8a","#e8d048","#4a3a2c","cap",!0,-1.5],[-80,-116,"#a8723c","#c84040","#704a2c","cap",!0,.3],[56,126,"#3a62c0","#f0e8e0","#2c4890","beanie",!1,0],[72,12,"#c8384a","#e8c040","#f0e4dc","beanie",!0,.1]].forEach(([P,U,G,F,w,Z,K],Y)=>{Be(P,U,{coat:G,scarf:F,hat:w,hair:"#4a2a1c",hatKind:Z,mug:K},{type:"walk",path:ko[Y],speed:8.8+Y%5*.8})}),ko.forEach((P,U)=>{let G=[P[1],P[0],P[2]];Be(...G[0],{...ci(U+2),lantern:U%5===1},{type:"walk",path:G,speed:9+U%4})});let Ir={cx:x,cy:M,ax:A,ay:S},Ms=[["#8a48a8","#e8a0c0","#c84060",1,0,.78,.76,0,0,.34],["#3a62c0","#e8e0e0","#2a4a90",1,1.35,.62,.58,-4,2,.41],["#2e8a48","#cc2a30","#2e9a50",1,2.75,.4,.38,4,-2,.48],["#e87028","#f0ece4","#f0e4d8",1,4.05,.52,.68,-2,-2,.38],["#c8384a","#e8d048","#f0e4d8",1,5.25,.72,.6,3,2,.44]].map(([P,U,G,F,w,Z,K,Y,ct,nt])=>{let gt=Fp(n,{coat:P,scarf:U,hat:G,hair:"#4a2a1c",hatKind:"beanie",pants:"#3a3a58",cx:x+Y,cy:M+ct,ax:A*(.36+.42*Z),ay:S*(.36+.42*K),ph:w,dir:F,sp:nt,H:16,leftEmitter:T.makeEmitter(.26),rightEmitter:T.makeEmitter(.26)});return t.add(gt.group),ve.set(gt.objId,{react:()=>gt.group.userData.react(),pos:()=>[gt.group.position.x,gt.group.position.y,16],kind:"skater"}),gt});for(let P of["cat","dog"])for(let U=0;U<9;U++){let G=P==="cat",F=Bp(n,G,U),w=ko[(U*5+(G?11:0))%ko.length],Z=[w[2],w[0],w[1]],K=G?2.1:2.9,[Y,ct]=h(...Z[0],K),nt=(G?2.45:3.15)+U%4*.32,gt={kind:P,p:F,x:Y,y:ct,r:K,speed:nt,path:Z,vx:0,vy:0,yaw:0,movable:!0,idx:1,dir:1,wait:0,beh:{loop:"cycle"},cad:1/nt,jump:0,rank:U,roam:2+(U*3+(G?0:4))%8,rest:0};t.add(F.group),Gt.push(gt),ve.set(F.objId,{react:()=>gt.jump=.56,pos:()=>[gt.x,gt.y,F.group.position.z+4],kind:P})}let _e={x0:-330,y0:-292,cs:3.5};_e.nx=Math.ceil((372-_e.x0)/_e.cs),_e.ny=Math.ceil((262-_e.y0)/_e.cs);let Mi=_e.nx*_e.ny,Ui=new Uint8Array(Mi);{let U=Gt.filter(G=>!G.movable);for(let G=0;G<_e.ny;G++)for(let F=0;F<_e.nx;F++){let w=_e.x0+(F+.5)*_e.cs,Z=_e.y0+(G+.5)*_e.cs,[K,Y]=h(w,Z,4.2),ct=Math.abs(K-w)+Math.abs(Y-Z)>.001;if(!ct)for(let nt=0;nt<U.length;nt++){let gt=U[nt];if(Math.hypot(w-gt.x,Z-gt.y)<gt.r+4.2+.8){ct=!0;break}}Ui[G*_e.nx+F]=ct?1:0}}let bi=(P,U)=>{let G=Math.floor((P-_e.x0)/_e.cs),F=Math.floor((U-_e.y0)/_e.cs);return G<0||F<0||G>=_e.nx||F>=_e.ny?-1:F*_e.nx+G},Fi=P=>[_e.x0+(P%_e.nx+.5)*_e.cs,_e.y0+(Math.floor(P/_e.nx)+.5)*_e.cs],Lr=P=>P>=0&&Ui[P]===0,es=(P,U)=>Lr(bi(P,U));function ns(P,U,G=42){let F=bi(P,U);if(Lr(F))return F;let w=Math.floor((P-_e.x0)/_e.cs),Z=Math.floor((U-_e.y0)/_e.cs),K=Math.ceil(G/_e.cs);for(let Y=1;Y<=K;Y++){let ct=-1,nt=1/0;for(let gt=-Y;gt<=Y;gt++)for(let At=-Y;At<=Y;At++){if(Math.max(Math.abs(At),Math.abs(gt))!==Y)continue;let Ut=w+At,jt=Z+gt;if(Ut<0||jt<0||Ut>=_e.nx||jt>=_e.ny)continue;let le=jt*_e.nx+Ut;if(Ui[le])continue;let Bt=Fi(le),ae=Math.hypot(Bt[0]-P,Bt[1]-U);ae<nt&&(nt=ae,ct=le)}if(ct>=0)return ct}return-1}function Dr(P,U,G,F){let w=Math.hypot(G-P,F-U),Z=Math.max(1,Math.ceil(w/1.2));for(let K=1;K<=Z;K++){let Y=K/Z;if(!es(P+(G-P)*Y,U+(F-U)*Y))return!1}return!0}let bs=new Float32Array(Mi),Oi=new Int32Array(Mi),Nr=new Uint32Array(Mi),Ws=new Uint32Array(Mi),Si=0,On=new Int32Array(Mi*2),dn=new Float32Array(Mi*2),Sc=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function Ur(P,U,G,F){let w=ns(P,U,24),Z=ns(G,F,42);if(w<0||Z<0)return null;Si++;let[K,Y]=Fi(Z),ct=kt=>{let ce=Fi(kt),Jt=Math.abs(ce[0]-K),Ne=Math.abs(ce[1]-Y);return(Math.max(Jt,Ne)+(Math.SQRT2-1)*Math.min(Jt,Ne))*1.02},nt=0,gt=(kt,ce)=>{let Jt=nt++;for(On[Jt]=kt,dn[Jt]=ce;Jt>0;){let Ne=Jt-1>>1;if(dn[Ne]<=dn[Jt])break;let Ye=On[Ne],Ge=dn[Ne];On[Ne]=On[Jt],dn[Ne]=dn[Jt],On[Jt]=Ye,dn[Jt]=Ge,Jt=Ne}},At=()=>{let kt=On[0];nt--,On[0]=On[nt],dn[0]=dn[nt];let ce=0;for(;;){let Jt=ce*2+1,Ne=Jt+1,Ye=ce;if(Jt<nt&&dn[Jt]<dn[Ye]&&(Ye=Jt),Ne<nt&&dn[Ne]<dn[Ye]&&(Ye=Ne),Ye===ce)break;let Ge=On[Ye],cn=dn[Ye];On[Ye]=On[ce],dn[Ye]=dn[ce],On[ce]=Ge,dn[ce]=cn,ce=Ye}return kt};Nr[w]=Si,bs[w]=0,Oi[w]=-1,gt(w,ct(w));let Ut=!1,jt=0;for(;nt>0&&jt<3e4;){let kt=At();if(Ws[kt]===Si)continue;if(Ws[kt]=Si,jt++,kt===Z){Ut=!0;break}let ce=kt%_e.nx,Jt=(kt-ce)/_e.nx;for(let[Ne,Ye,Ge]of Sc){let cn=ce+Ne,hi=Jt+Ye;if(cn<0||hi<0||cn>=_e.nx||hi>=_e.ny)continue;let xn=hi*_e.nx+cn;if(Ui[xn]||Ws[xn]===Si||Ne!==0&&Ye!==0&&(Ui[Jt*_e.nx+cn]||Ui[hi*_e.nx+ce]))continue;let Bi=bs[kt]+Ge*_e.cs;(Nr[xn]!==Si||Bi<bs[xn])&&(Nr[xn]=Si,bs[xn]=Bi,Oi[xn]=kt,gt(xn,Bi+ct(xn)))}}if(!Ut)return null;let le=[];for(let kt=Z;kt>=0;kt=Oi[kt])le.push(kt);le.reverse();let Bt=le.map(Fi);es(G,F)&&(Bt[Bt.length-1]=[G,F]);let ae=[],ee=0;for(;ee<Bt.length-1;){let kt=Math.min(Bt.length-1,ee+60);for(;kt>ee+1&&!Dr(Bt[ee][0],Bt[ee][1],Bt[kt][0],Bt[kt][1]);)kt--;ae.push(Bt[kt]),ee=kt}return ae.length||ae.push(Bt[Bt.length-1]),ae}for(let P of Gt)P.movable&&(P.path=P.path.map(([U,G])=>{if(es(U,G))return[U,G];let F=ns(U,G,42);return F>=0?Fi(F):[U,G]}),P.route=null,P.ri=0,P.spdS=0,P.progT=0,P.progP=[P.x,P.y],P.stuckN=0,P.losT=Fe()*.25,P.animMoving=!1);let R=Gt.slice(),X=[];function rt({people:P,cats:U,dogs:G}){let F=Math.min(Ms.length,Math.floor(P/5));X=Ms.slice(0,F),Ms.forEach((w,Z)=>w.group.visible=Z<F),Gt.length=0;for(let w of R)w.enabled=w.kind==="person"?Mt.indexOf(w)<P-F:w.rank<(w.kind==="cat"?U:G),w.p.group.visible=w.enabled&&(!w.visit||Math.min(w.visit.t,w.visit.end-w.visit.t)<3.25),w.enabled?Gt.push(w):w.visit&&(w.door.leaf.rotation.z=0,w.x=w.visit.x,w.y=w.visit.y,w.visit=null,w.movable=!0)}let Q=tp(44e3,new V(-560,-520,-34),new V(1120,1040,354));Q.layers.set(1),t.add(Q);let et=ep(e);et.layers.set(1),t.add(et);let It=np(180);It.points.layers.set(1),t.add(It.points);let Kt={snowHop:0};function Dt(P){let U=-1/0;for(let G=0;G<16;G++){let F=P.yaw+G*Math.PI/8,w=Math.cos(F),Z=Math.sin(F),K=P.x+w*8,Y=P.y+Z*8;if(!es(K,Y)&&!es(P.x+w*4,P.y+Z*4))continue;let[ct,nt]=h(P.x+w*3,P.y+Z*3,P.r);if(Math.hypot(ct-P.x,nt-P.y)<2.5)continue;let gt=18;for(let At of Gt)P!==At&&(gt=Math.min(gt,Math.hypot(K-At.x,Y-At.y)-At.r));gt>U&&(U=gt,P.detourX=w,P.detourY=Z)}U>-1/0&&(P.detour=1.1)}function qt(P,U){let G=Math.min(.05,Math.max(.001,U));for(let F of Gt)F.px0=F.x,F.py0=F.y;for(let F=0;F<Gt.length;F++){let w=Gt[F];if(w.kind!=="person"&&(w.rest>0?(w.rest=Math.max(0,w.rest-G),w.jump>0?w.rest=0:Gt.some(Jt=>Jt.kind==="person"&&Jt.stallT>.45&&Math.hypot(w.x-Jt.x,w.y-Jt.y)<11)&&(w.rest=Math.min(w.rest,.45)),w.rest||(w.movable=!0,w.roam=4+Fe()*6,w.route=null,w.progT=0)):(w.roam-=G)<=0&&!c(w.x,w.y)&&!st.some(Jt=>Math.hypot(Jt.x-w.x,Jt.y-w.y)<16)&&(w.rest=6+Fe()*(w.kind==="cat"?14:8),w.movable=!1,w.animMoving=!1,w.spdS=0)),w.child&&(w.sprint>0?w.sprint=Math.max(0,w.sprint-G):(w.nextRun-=G)<=0&&(w.sprint=1.6+Fe()*1.4,w.nextRun=19+Fe()*16)),!w.movable){w.vx=0,w.vy=0;continue}let Z=(Jt=!0)=>{w.beh.loop==="pingpong"?((w.idx+w.dir>=w.path.length||w.idx+w.dir<0)&&(w.dir=-w.dir),w.idx+=w.dir):w.idx=(w.idx+1)%w.path.length,w.stallT=w.detour=0,w.wait=Jt?w.kind==="person"?.28+Fe()*1.04:.75+Fe()*1.6:.35+Fe()*.4,w.route=null,w.stuckN=0};if(w.kind==="person"&&w.idleTime>1.7&&!w.detour&&(w.wait=0,Dt(w),w.idleTime=0),w.wait>0){w.wait-=G,w.vx*=Math.max(0,1-G*12),w.vy*=Math.max(0,1-G*12),w.progT=0,w.progP[0]=w.x,w.progP[1]=w.y;continue}if(!w.route){let Jt=w.path[w.idx];if(w.route=Ur(w.x,w.y,Jt[0],Jt[1]),w.ri=0,!w.route){Z(!1);continue}}let K=w.route.length-1;for(;w.ri<K&&Math.hypot(w.route[w.ri][0]-w.x,w.route[w.ri][1]-w.y)<3.4;)w.ri++;w.losT-=G,w.losT<=0&&(w.losT=.25,w.ri<K&&Dr(w.x,w.y,w.route[w.ri+1][0],w.route[w.ri+1][1])&&w.ri++);let Y=w.route[w.ri],ct=Y[0]-w.x,nt=Y[1]-w.y,gt=Math.hypot(ct,nt);if(w.ri===K&&gt<2){let Jt=w.door&&w.idx===0;Z(!c(w.x,w.y)),Jt&&Ip(w);continue}if(w.kind==="person"&&!w.detour&&(w.stallT=w.animMoving?0:w.stallT+G,w.stallT>.7&&(Dt(w),w.stallT=0)),w.progT+=G,w.progT>=1.2){if(Math.hypot(w.x-w.progP[0],w.y-w.progP[1])<Math.min(1.6,w.speed*.5)){if(w.stuckN++,w.stuckN>=2){Z(!1);continue}w.route=null,w.vx+=(Fe()-.5)*w.speed,w.vy+=(Fe()-.5)*w.speed}else w.stuckN=0;if(w.progT=0,w.progP[0]=w.x,w.progP[1]=w.y,!w.route)continue}let At=w.ri===K?Math.max(.45,Math.min(1,gt/7)):1,Ut=w.sprint>0?11.8:w.speed,jt=ct/(gt||1)*Ut*At,le=nt/(gt||1)*Ut*At;for(let Jt=0;Jt<Gt.length;Jt++){if(F===Jt)continue;let Ne=Gt[Jt],Ye=w.r+Ne.r+1.4,Ge=Ye+(Ne.rest>0?3.5:5.8),cn=w.x-Ne.x,hi=w.y-Ne.y,xn=Math.hypot(cn,hi)||.001;if(xn>Ge+10)continue;let Bi=jt-Ne.vx,Fr=le-Ne.vy;if(!(cn*Bi+hi*Fr<0)&&xn>Ye+2.4)continue;let Iu=Bi*Bi+Fr*Fr,Lu=Iu>.01?Math.max(0,Math.min(1.15,-(cn*Bi+hi*Fr)/Iu)):0,Du=cn+Bi*Lu,Nu=hi+Fr*Lu,Zo=Math.hypot(Du,Nu)||.001;if(Zo<Ge){let Or=(Ge-Zo)/(Ge-Ye),Uu=Math.min(2.4,Or*Or);jt+=(Du/Zo*.68+-hi/xn*.74)*w.speed*Uu,le+=(Nu/Zo*.68+cn/xn*.74)*w.speed*Uu}if(xn<Ye+2.2){let Or=(Ye+2.2-xn)/2.2*w.speed*1.45;jt+=cn/xn*Or,le+=hi/xn*Or}}w.detour>0&&(jt=w.detourX*w.speed*.87,le=w.detourY*w.speed*.87,w.detour=Math.max(0,w.detour-G),w.detour||(w.route=null));let Bt=Math.hypot(jt,le)||1,ae=Math.max(w.speed*.35,Math.min(Ut*1.04,Bt)),ee=jt/Bt*ae,kt=le/Bt*ae,ce=Math.min(1,G*7.5);w.vx+=(ee-w.vx)*ce,w.vy+=(kt-w.vy)*ce}for(let F=0;F<Gt.length;F++){let w=Gt[F];w.movable&&(w.x+=w.vx*G,w.y+=w.vy*G)}for(let F=0;F<3;F++)for(let w=0;w<Gt.length;w++){let Z=Gt[w];for(let K=w+1;K<Gt.length;K++){let Y=Gt[K];if(!Z.movable&&!Y.movable)continue;let ct=Z.x-Y.x,nt=Z.y-Y.y,gt=Z.r+Y.r+1,At=ct*ct+nt*nt;if(At<gt*gt){let Ut=Math.sqrt(At);Ut<1e-4&&(ct=1,nt=0,Ut=1);let jt=ct/Ut,le=nt/Ut,Bt=gt-Ut,ae=Z.movable?Y.movable?.5:1:0,ee=Y.movable?Z.movable?.5:1:0;Z.x+=jt*Bt*ae,Z.y+=le*Bt*ae,Y.x-=jt*Bt*ee,Y.y-=le*Bt*ee;let kt=(Z.vx-Y.vx)*jt+(Z.vy-Y.vy)*le;kt<0&&(Z.vx-=jt*kt*ae,Z.vy-=le*kt*ae,Y.vx+=jt*kt*ee,Y.vy+=le*kt*ee)}}if(Z.movable){let[K,Y]=h(Z.x,Z.y,Z.r);if(K!==Z.x||Y!==Z.y){let ct=K-Z.x,nt=Y-Z.y,gt=Math.hypot(ct,nt)||1,At=ct/gt,Ut=nt/gt,jt=Z.vx*At+Z.vy*Ut;jt<0&&(Z.vx-=At*jt,Z.vy-=Ut*jt),Z.x=K,Z.y=Y}}}for(let F of Gt){if(!F.movable)continue;let w=F.x-F.px0,Z=F.y-F.py0,K=Math.hypot(w,Z)/G;if(F.spdS+=(K-F.spdS)*Math.min(1,G*10),F.animMoving=F.spdS>(F.kind==="person"?1.25:.62),F.idleTime=F.animMoving?0:(F.idleTime||0)+G,K>.8){let Y=Math.atan2(w,-Z);F.yaw=Oe(F.yaw+Oe(Y-F.yaw)*Math.min(1,G*(F.kind==="dog"?11:9.5)))}}for(let F of Gt){if(F.visit){Lp(F,P,G,Ht);continue}let w=F.p.group;w.rotation.z=F.yaw,w.position.set(F.x,F.y,Ht(F.x,F.y));let Z=ht<60&&ut.distanceToSquared(w.position)>420*420;if(F.poseTime=(F.poseTime||0)+G,Z&&!F.jump&&F.poseTime+.001<1/ht)continue;let K=F.poseTime;if(F.poseTime=0,F.kind==="person")F.p.tick(P,K,F.animMoving,F.spdS*F.cad);else{F.jump=Math.max(0,F.jump-G);let Y=F.jump/.56;w.position.z+=16*Y*(1-Y),F.p.tick(P,F.animMoving,K,F.spdS*F.cad,F.rest>.55)}}}function ne(P,U,G=22,F=0){m(P,n.uniforms.uDay.value,n.uniforms.uFlick.value[12]);let w=(G%12+12)%12,Z=(G-Math.floor(G))*60;if(W.rotation.y=w/12*Math.PI*2,H.rotation.y=Z/60*Math.PI*2,k.rotation.y=F>0?Math.sin(P*10.5)*.56*Math.min(1,F/1.2):0,wt.rotation.x=-P*.42,qt(P,U),Op(X,P,U,Ir),T.update(P,n.uniforms.uDay.value),Kt.snowHop>0){Kt.snowHop=Math.max(0,Kt.snowHop-U*1.35);let K=Kt.snowHop;te.position.z=.2+Math.abs(Math.sin(K*Math.PI*3))*9*K,te.rotation.z=Math.sin(K*22)*.26*K}else te.position.z=.2,te.rotation.z=Math.sin(P*.5)*.025;Q.material.uniforms.uTime.value=P,et.material.uniforms.uTime.value=P,It.tick(U)}t.traverse(P=>{P.isMesh&&P.layers.isEnabled(0)&&!P.layers.isEnabled(2)&&P.layers.enable(3)});function ye(P=0,U=13.5){let G=U+Math.max(0,Math.min(45,P)),F=.04;for(let w=P-G;w<P-1e-4;w+=F)ne(w,Math.min(F,P-w),22,0);ne(P,.016,22,0)}return{root:t,snow:Q,smoke:et,bursts:It,iceTrails:T,detail:Lt,update:ne,warmup:ye,reactions:Kt,actorMap:ve,setPopulation:rt,auditState:{doors:st,get skaters(){return X},landActors:Gt,obstacles:s,pondBounds:Ir,pushOutObstacles:h,findPath:Ur},landmarks:{church:[v,b-12,68+gn(b)],tree:[ot,j,64+gn(j)],snowman:[ft,at,18],pond:[x,M,8]}}}var be=new URLSearchParams(location.search),ti=document.body.hasAttribute("data-wallpaper"),Rr=new Kl,Au=!1,J={quality:Qh(be.get("quality")??2),adaptive:be.get("adaptive")==="1",batterySaver:be.get("batterySaver")!=="0",...Object.fromEntries(Object.keys(Bo).map(n=>[n,du(n,be.get(n))])),events:Math.max(0,Math.min(8,Number(be.get("events")??2))),px:Math.max(0,Math.min(6,Math.round(Number(be.get("px")??1)||0))),rotation:0,tilt:0,magnification:100,horizontal:0,vertical:0,snow:+(be.get("snow")??220),hour:+(be.get("hour")??22),realTime:be.get("realtime")==="1",cycle:be.get("cycle")==="1",aurora:be.get("aurora")!=="0",auto:be.get("auto")!=="0",autoSpeed:100,music:be.get("music")==="1",volume:+(be.get("volume")??32),sound:be.get("sound")==="1",wind:+(be.get("wind")??100),zoom:+(be.get("zoom")??1),fps:Math.max(15,Math.min(60,Number(be.get("fps"))||60)),exposure:+(be.get("exposure")??92),contrast:+(be.get("contrast")??108),keyLight:+(be.get("key")??88),ambLight:+(be.get("amb")??82),shadows:+(be.get("shadows")??105),winLight:+(be.get("windows")??100),lampLight:+(be.get("lamps")??100),poolLight:+(be.get("pools")??95),glow:+(be.get("glow")??82),skyLight:+(be.get("sky")??88),ui:!ti&&be.get("ui")!=="0",uiOpen:!ti&&be.get("ui")!=="0"&&be.get("panel")!=="0",yawU:+(be.get("yaw")??0),elevU:+(be.get("elev")??0),panX:+(be.get("panx")??0),panY:+(be.get("pany")??0),lastInt:-100},nn={yaw:J.yawU,elev:J.elevU,zoom:J.zoom,panX:J.panX,panY:J.panY,active:!1},Cr={village:{label:"Town Vista",yaw:.085,elev:-.07,zoom:.54,panX:26,panY:6},market:{label:"Market & Pond",yaw:.36,elev:-.06,zoom:.385,panX:36,panY:-4},rink:{label:"Pond & Mill",yaw:.41,elev:-.021,zoom:.31,panX:-50,panY:20},alley:{label:"Rathaus & Tree",yaw:-.38,elev:.03,zoom:.42,panX:112,panY:16},gate:{label:"Bridge & Tower",yaw:.16,elev:-.11,zoom:.38,panX:18,panY:-186},church:{label:"Church Terrace",yaw:-.26,elev:-.1,zoom:.46,panX:64,panY:127},shops:{label:"Merchant Row",yaw:.1,elev:-.1,zoom:.155,panX:-56,panY:50}};if(be.get("view")&&Cr[be.get("view")]){let n=Cr[be.get("view")];J.yawU=n.yaw,J.elevU=n.elev,J.zoom=n.zoom,J.panX=n.panX,J.panY=n.panY}else if(!be.has("yaw")&&!be.has("zoom")&&!be.has("panx")&&!be.has("pany")&&!be.has("elev")){let n=Cr.village;J.yawU=n.yaw,J.elevU=n.elev,J.zoom=n.zoom,J.panX=n.panX,J.panY=n.panY}var Cn=document.getElementById("c"),He=new Zl({canvas:Cn,antialias:!1,powerPreference:"high-performance"});He.setPixelRatio(1);He.outputColorSpace=Rs;He.autoClear=!1;var Ni=new ur,Jp=nu(),_n=Kf(Jp),Ke=Gp(_n);_n.uniforms.uGrid.value=zf(_n.uniforms);var _s=J.quality,yn=jl[_s];navigator.getBattery&&navigator.getBattery().then(n=>{let t=()=>{Au=!n.charging,Rr.reset()};n.addEventListener("chargingchange",t),t()}).catch(()=>{});Ke.setPopulation(J);function $p(n,t){J[n]=du(n,t),Ke.setPopulation(J),!ti&&(document.getElementById("u_"+n).value=J[n],document.getElementById("v_"+n).textContent=J[n])}var z_=nu();_n.uniforms.uRamps.value=z_;Jp.dispose();Ni.add(Ke.root);var vu=jf(),Ho=Qf(),Vp=yn.shadow,vc=new fn(Vp,Vp,{minFilter:$e,magFilter:$e,depthBuffer:!0,type:An}),_c=vc.clone();_c.setSize(Math.min(1024,yn.shadow),Math.min(1024,yn.shadow));_n.uniforms.uMovingShadow.value=_c.texture;_n.uniforms.uTaps.value=yn.taps;var _i=new gr(-410,410,410,-410,40,1280);_i.up.set(0,0,1);var uc=new V(-10,10,14);function Kp(){let n=_n.uniforms.uL1.value;_i.position.set(uc.x+n.x*620,uc.y+n.y*620,uc.z+n.z*620),_i.lookAt(uc),_i.updateMatrixWorld(!0),_i.updateProjectionMatrix(),_n.uniforms.uShadowVP.value.multiplyMatrices(_i.projectionMatrix,_i.matrixWorldInverse),_n.uniforms.uShadowTex.value=vc.texture}Kp();var sn=new Pn(40,16/9,10,5400);sn.up.set(0,0,1);sn.layers.enable(1);var li=2,Wn=2,Vs,Wo,Xo=new fn(1,1,{type:Nn,depthBuffer:!1,generateMipmaps:!0,minFilter:mi}),Wp=new rn({uniforms:{source:{value:null}},vertexShader:sc,depthTest:!1,depthWrite:!1,fragmentShader:`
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
    }`}),_u=new fn(1,1,{depthBuffer:!1,type:Nn}),Fn=new rn({uniforms:{uBlur:{value:yn.blur},tC:{value:null},tLights:{value:Xo.texture},tI:{value:null},res:{value:new zt},uTime:{value:0},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uHoverObj:{value:0},uGlow:{value:1},uPan:{value:0},uHor:{value:.56},uAurora:{value:1},uEvents:{value:1},uOutline:{value:.55},uExposure:{value:.92},uContrast:{value:1.08},uSkyGain:{value:.88}},vertexShader:sc,fragmentShader:sp,depthTest:!1,depthWrite:!1}),H_=new rn({uniforms:{res:Fn.uniforms.res,uBlur:Fn.uniforms.uBlur,tLights:{value:Xo.texture}},depthTest:!1,depthWrite:!1,vertexShader:sc,fragmentShader:`
    uniform sampler2D tLights;
    uniform vec2 res;
    uniform int uBlur;
    varying vec2 vUv;
    ${ru}
    void main(){gl_FragColor=vec4(halo(vUv,1./res),1.);}
  `}),Vo=new ke(new Ji(2,2),Fn);Vo.frustumCulled=!1;var pc=new ur;pc.add(Vo);var mu=new Ns;function yc(){let n=window.innerHeight,t=window.innerWidth,e=window.devicePixelRatio||1,i=Math.round(t*e),s=Math.round(n*e),r=Math.max(1,Math.floor(Math.min(i/960,s/540))),o=J.px||(_s===0&&s>=720?Math.max(r,Math.ceil(s/480)):r),a=o>1;li=Math.max(16,Math.ceil(i/o)),Wn=Math.max(16,Math.ceil(s/o)),Cn.classList.toggle("pixelated",a),He.setSize(li,Wn,!1),Cn.style.width=li*o/e+"px",Cn.style.height=Wn*o/e+"px",Xo.setSize(Math.ceil(li/2),Math.ceil(Wn/2));let l=_s===2?2:4;if(_u.setSize(Math.ceil(li/l),Math.ceil(Wn/l)),Vs?.width===li&&Vs.height===Wn)return;Vs?.dispose(),Wo?.dispose();let c=a?$e:Mn;Vs=new fn(li,Wn,{minFilter:c,magFilter:c,depthBuffer:!0,type:Nn}),Wo=ti?null:new fn(li,Wn,{minFilter:$e,magFilter:$e,depthBuffer:!0,type:An}),Fn.uniforms.res.value.set(li,Wn),Fn.uniforms.uOutline.value=0;let h=Math.max(.85,Wn/480);for(let p of[Ke.snow,Ke.smoke,Ke.bursts.points])p.material.uniforms.uSz&&(p.material.uniforms.uSz.value=h)}window.addEventListener("resize",yc);yc();var gu=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];function G_(n){let t=Math.min(1,Math.max(0,ze(5.8,8.2,n)-ze(16.6,19.2,n))),e=Math.max(0,1-Math.abs(n-18)/1.55),i=Math.max(0,1-Math.abs(n-6.7)/1.35);return{day:t,dusk:Math.min(1,e),dawn:Math.min(1,i)}}function jp(n){let t=(Math.floor(n)%24+24)%24,e=Math.floor((n-Math.floor(n))*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var Yo=op(!ti);Yo.pause(document.hidden);Yo.set(J.music,J.volume);function mc(n,t){J[n]=n==="volume"?Number(t):!!t,ti||(document.getElementById("u_music").checked=J.music,document.getElementById("u_volume").value=J.volume,document.getElementById("v_volume").textContent=J.volume+"%"),Yo.set(J.music,J.volume)}var gc=null,Ru=()=>{if(!gc&&J.sound)try{gc=new(window.AudioContext||window.webkitAudioContext)}catch{}return gc};function ai(n,t=1,e="sine",i=.12,s=0,r=0){let o=Ru();if(!o||!J.sound)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime+s;a.type=e,a.frequency.setValueAtTime(n,c),r&&a.frequency.exponentialRampToValueAtTime(n*r,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+t),a.connect(l).connect(o.destination),a.start(c),a.stop(c+t+.05)}var xi={bell(){[[196,1],[196*2.4,.55],[196*3.1,.32],[196*4.3,.18],[98,.62]].forEach(([n,t])=>ai(n,3.6,"sine",.14*t))},chime(){[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((n,t)=>ai(n,1,"triangle",.085,t*.075))},boing(){ai(210,.36,"sine",.16,0,3.1),ai(420,.25,"triangle",.08,.06,1.6)},bark(){ai(430,.09,"square",.06,0,.54),ai(390,.11,"square",.06,.13,.48)},hello(){ai(660,.12,"triangle",.09),ai(880,.18,"triangle",.09,.1)},skate(){[1046.5,1318.5,1567.98].forEach((n,t)=>ai(n,.45,"sine",.07,t*.06))},click(){ai(920,.05,"triangle",.06)},ding(){ai(1568,.72,"sine",.09),ai(2093,.52,"sine",.055,.04)},wind(){let n=Ru();if(!n||!J.sound)return;let t=Math.floor(n.sampleRate*1.7),e=n.createBuffer(1,t,n.sampleRate),i=e.getChannelData(0);for(let a=0;a<t;a++)i[a]=(Math.random()*2-1)*Math.sin(a/t*Math.PI);let s=n.createBufferSource();s.buffer=e;let r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=480;let o=n.createGain();o.gain.value=.15,s.connect(r).connect(o).connect(n.destination),s.start()}},ln={x:0,y:0,down:!1,moved:0,inside:!1,dirty:!1},vi=0,Xp=0,qp=0,dc=new Uint8Array(4),Cu=new Set(["church","snowman","tree","house","stall","person","skater","dog","cat","lamp","gifts","pine","bench","barrel","festoon","pond"]);function Qp(){let n=He.getRenderTarget();sn.layers.set(0),Ni.overrideMaterial=vu,He.setRenderTarget(Wo),He.setClearColor(0,1),He.clear(),He.render(Ni,sn),Ni.overrideMaterial=null,sn.layers.enable(1),He.setRenderTarget(n)}function t0(n,t){vi||Qp();let e=Math.floor(n/Cn.getBoundingClientRect().width*li),i=Wn-1-Math.floor(t/Cn.getBoundingClientRect().height*Wn);if(e<0||i<0||e>=li||i>=Wn)return 0;He.readRenderTargetPixels(Wo,e,i,1,1,dc);let s=dc[0]*65536+dc[1]*256+dc[2];return qf(s)}var qe={off:new Set,party:0,stallFlash:0,bell:0,lampOff:!1,gust:0},ys=document.getElementById("hint"),yu=0;function Qn(n,t=2600){ys.textContent=n,ys.classList.add("active"),yu=performance.now()+t,clearTimeout(Qn.t),Qn.t=setTimeout(()=>{ys.classList.remove("active")},t)}function V_(n){if(!n||!Cu.has(n.kind))return null;let t=n.kind;return t==="church"?"St. Nicholas Church \xB7 Click to ring bell":t==="snowman"?"Festive Snowman \xB7 Click to hop":t==="tree"||t==="gifts"?"Grand Christmas Tree \xB7 Click for holiday sparkle":t==="house"?`${n.label||"Village House"} \xB7 Click to toggle lights`:t==="stall"?`${n.label||"Market Stall"} \xB7 Click to visit`:t==="lamp"||t==="festoon"?`${n.label||"Lanterns"} \xB7 Click to toggle glow`:t==="skater"?"Ice Skater \xB7 Click for a spin":t==="person"?"Villager \xB7 Click to say hello":t==="cat"||t==="dog"?n.label+" \xB7 Click to play":`${n.label||"Winter Village"} \xB7 Click to stir the snow`}function W_(n,t){if(!n){qe.gust=3.5,xi.wind(),Qn("A crisp winter gust sweeps across the snow\u2026");return}let e=n.kind,i=n.pos;if(e==="church")qe.bell=3.8,xi.bell(),Ke.bursts.spawn(...Ke.landmarks.church,32),Qn("The church bell rings out across the valley.");else if(e==="snowman")Ke.reactions.snowHop=1.1,xi.boing(),Ke.bursts.spawn(...Ke.landmarks.snowman,24,[[.85,.95,1],[1,.92,.55]]),Qn("Boing! The snowman hops with joy.");else if(e==="tree"||e==="gifts")qe.party=5.5,xi.chime(),Ke.bursts.spawn(...Ke.landmarks.tree,44,[[1,.88,.32],[1,.45,.35],[.62,.88,1]]),Qn("The Christmas tree shimmers in festive magic!");else if(e==="house"){let s=n.gi;qe.off.has(s)?qe.off.delete(s):qe.off.add(s),xi.click(),Qn(`${n.label||"House"}: ${qe.off.has(s)?"lights dimmed.":"warm lights glowing."}`)}else if(e==="stall")qe.stallFlash=1.8,xi.ding(),i&&Ke.bursts.spawn(i[0],i[1],i[2]+8,22),Qn(n.msg||"Fresh gingerbread & hot spiced cocoa!");else if(e==="lamp"||e==="festoon")qe.lampOff=!qe.lampOff,xi.click(),Qn(qe.lampOff?"Village lanterns dimmed.":"Village lanterns illuminated.");else if(e==="person"||e==="skater"){let s=Ke.actorMap.get(t);s&&(s.react(),Ke.bursts.spawn(...s.pos(),18,[[1,.92,.52],[.85,.96,1]])),e==="skater"?(xi.skate(),Qn("A graceful spin on the ice!")):(xi.hello(),Qn("Merry Christmas!"))}else e==="dog"||e==="cat"?(Ke.actorMap.get(t)?.react(),e==="dog"&&xi.bark(),Qn(e==="dog"?"Woof!":"A playful pounce!")):(qe.gust=3.5,xi.wind(),Qn("A flurry of snowflakes dances in the breeze\u2026"))}ti||(Cn.addEventListener("pointerdown",n=>{ln.down=!0,ln.moved=0,ln.x=n.clientX,ln.y=n.clientY,nn.active=!1,Cn.style.cursor="grabbing",Cn.setPointerCapture(n.pointerId),Ru(),gc?.resume?.()}),Cn.addEventListener("pointermove",n=>{if(ln.down){let t=n.clientX-ln.x,e=n.clientY-ln.y;ln.moved+=Math.abs(t)+Math.abs(e),J.yawU-=t*.0045,J.elevU=Math.min(30*Un,Math.max(-7*Un,J.elevU+e*.0035)),J.lastInt=performance.now()/1e3}ln.x=n.clientX,ln.y=n.clientY,ln.inside=!0,ln.dirty=!0}),Cn.addEventListener("pointerup",n=>{if(ln.down=!1,Cn.style.cursor=vi?"pointer":"grab",ln.moved<5){let t=t0(n.clientX,n.clientY),e=tc.get(t);W_(e&&Cu.has(e.kind)?e:null,t)}}),Cn.addEventListener("pointerleave",()=>{ln.inside=!1,ln.dirty=!1,vi=0}),Cn.addEventListener("wheel",n=>{n.preventDefault(),nn.active=!1,J.zoom=Math.min(2.1,Math.max(.14,J.zoom*Math.exp(n.deltaY*.0011))),J.lastInt=performance.now()/1e3},{passive:!1}),Cn.addEventListener("dblclick",e0));var qo=[["rotation","Rotation",-180,180,"\xB0",0],["tilt","Tilt",-10,30,"\xB0",0],["magnification","Zoom",50,250,"%",100],["horizontal","Pan across",-140,140,"",0],["vertical","Pan along",-140,140,"",0]];function e0(){for(let[n,,,,,t]of qo)J[n]=t;J.autoSpeed=100,document.getElementById("u_speed").value=100,document.getElementById("v_speed").textContent="100%",Mc("village")}function Mu(n){let t=J.px;J.px=Math.min(6,Math.max(0,Math.round(Number(n)||0))),ti||(document.getElementById("u_px").value=J.px,document.getElementById("v_px").textContent=J.px?J.px+"\xD7":"Auto"),t!==J.px&&yc()}function Mc(n){let t=Cr[n];t&&(nn.yaw=t.yaw,nn.elev=t.elev,nn.zoom=t.zoom,nn.panX=t.panX,nn.panY=t.panY,nn.active=!0,J.lastInt=performance.now()/1e3,yi())}var xc=document.getElementById("hud-wrap"),bu=document.getElementById("ui"),n0=document.getElementById("ui-toggle"),Yp=document.getElementById("ui-clock");function Pr(n){J.uiOpen=n,n0.setAttribute("aria-expanded",String(n)),bu.classList.toggle("collapsed",!n)}var X_={exposure:92,contrast:108,keyLight:88,ambLight:82,shadows:105,winLight:100,lampLight:100,poolLight:95,glow:82,skyLight:88},xu=[["exposure","Exposure",30,180,2],["contrast","Contrast",50,160,2],["keyLight","Sun / Moon",0,200,5],["ambLight","Ambient Fill",0,200,5],["shadows","Shadow Depth",0,150,5],["winLight","Windows",0,200,5],["lampLight","Lamps & Tree",0,200,5],["poolLight","Light Spill",0,200,5],["glow","Bloom Halo",0,200,5],["skyLight","Sky & Haze",20,200,5]];function q_(){bu.innerHTML=`
    <div class="switcher" role="group" aria-label="Settings level">
      <button class="chip" id="basicTab" aria-controls="basic" aria-pressed="true">Basic</button>
      <button class="chip" id="advancedTab" aria-controls="advanced" aria-pressed="false">Advanced</button>
    </div>
    <section id="basic">
    <div class="sec-title">Display</div>
    <label class="row">Quality<span class="slider-wrap"><input id="u_quality" type="range" min="0" max="3" step="1"><span class="val" id="v_quality" style="min-width:55px"></span></span></label>
    <label class="row">Render style<span class="slider-wrap"><input id="u_px" type="range" min="0" max="6" step="1"><span class="val" id="v_px"></span></span></label>

    <div id="effective" aria-live="polite"></div>
    <div class="toggles">
      <label class="tog"><input id="u_auto" type="checkbox"> Slow sway</label>
      <label class="tog"><input id="u_aurora" type="checkbox"> Aurora</label>
    </div>
    <div class="sec-title">Village life</div>
    ${Object.entries(Bo).map(([t,[,e]])=>`<label class="row"><span>${t[0].toUpperCase()+t.slice(1)}</span><span class="slider-wrap">
      <input id="u_${t}" type="range" min="0" max="${e}" value="${J[t]}">
      <span class="val" id="v_${t}">${J[t]}</span></span></label>`).join("")}

    <div class="row">
      <span>Snow</span>
      <div class="slider-wrap">
        <input id="u_snow" type="range" min="0" max="1100" step="1" value="${J.snow}">
        <span class="val" id="v_snow">${J.snow}%</span>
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
    ${qo.map(([t,e,i,s])=>`<label class="row">${e}<span class="slider-wrap"><input id="u_${t}" type="range" min="${i}" max="${s}" step="1"><span class="val" id="v_${t}"></span></span></label>`).join("")}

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
        <input id="u_hour" type="range" min="0" max="24" step="0.1" value="${J.hour}">
        <span class="val" id="v_hour">${jp(J.hour)}</span>
      </div>
    </div>

    <details><summary>Lighting &amp; tone</summary>
    <div class="sec-head">
      <button class="mini-btn" id="u_lreset" type="button" title="Reset lighting sliders">Reset</button>
    </div>
    ${xu.map(([t,e,i,s,r])=>`
    <div class="row">
      <span>${e}</span>
      <div class="slider-wrap">
        <input id="u_${t}" type="range" min="${i}" max="${s}" step="${r}" value="${J[t]}">
        <span class="val" id="v_${t}">${J[t]}%</span>
      </div>
    </div>`).join("")}

    </details>

    <div class="sec-title">Atmosphere</div>
    <div class="row">
      <span>Wind</span>
      <div class="slider-wrap">
        <input id="u_wind" type="range" min="0" max="200" step="5" value="${J.wind}">
        <span class="val" id="v_wind">${J.wind}%</span>
      </div>
    </div>


    <div class="row"><label for="u_events">Stars / 4 min</label><div class="slider-wrap">
      <input id="u_events" type="range" min="0" max="8" value="${J.events}">
      <span class="val" id="v_events">${J.events}</span>
    </div></div>

    <div class="toggles">
      <label class="tog"><input id="u_cycle" type="checkbox"> Day/night</label>
      <label class="tog"><input id="u_snd" type="checkbox"> Effects</label>
    </div>
    </section>
    <div class="help">
      Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to reset \xB7 Press <b>H</b> to toggle HUD
    </div>`;let n=t=>document.getElementById(t);Mu(J.px),n("resetCam").onclick=e0;for(let[t]of qo)n("u_"+t).oninput=e=>{J[t]=+e.target.value,yi()};for(let t of["basic","advanced"])n(t+"Tab").onclick=()=>{for(let e of["basic","advanced"])n(e).hidden=e!==t,n(e+"Tab").setAttribute("aria-pressed",String(e===t));bu.scrollTop=0};n("u_speed").oninput=t=>{J.autoSpeed=+t.target.value,n("v_speed").textContent=J.autoSpeed+"%"},n("u_cycle").checked=J.cycle,n("u_aurora").checked=J.aurora,n("u_auto").checked=J.auto,mc("music",J.music),n("u_music").onchange=t=>mc("music",t.target.checked),n("u_volume").oninput=t=>mc("volume",t.target.value),n("u_snd").checked=J.sound;for(let t of["quality","fps","adaptive","batterySaver"])n("u_"+t).oninput=e=>{i0(t,e.target.type==="checkbox"?e.target.checked:+e.target.value),yi()};n("u_px").oninput=t=>Mu(t.target.value),n("u_events").oninput=t=>{J.events=+t.target.value,n("v_events").textContent=J.events};for(let t of Object.keys(Bo))n("u_"+t).oninput=e=>$p(t,e.target.value);n("u_snow").oninput=t=>{J.snow=+t.target.value,n("v_snow").textContent=J.snow+"%"},n("u_wind").oninput=t=>{J.wind=+t.target.value,n("v_wind").textContent=J.wind+"%"};for(let[t]of xu)n("u_"+t).oninput=e=>{J[t]=+e.target.value,n("v_"+t).textContent=J[t]+"%"};n("u_lreset").onclick=()=>{Object.assign(J,X_);for(let[t]of xu)n("u_"+t).value=String(J[t]),n("v_"+t).textContent=J[t]+"%"},n("u_hour").oninput=t=>{J.hour=+t.target.value,J.cycle=!1,J.realTime=!1,yi()},n("u_cycle").onchange=t=>{J.cycle=t.target.checked,J.cycle&&(J.realTime=!1),yi()},n("u_aurora").onchange=t=>{J.aurora=t.target.checked},n("u_auto").onchange=t=>{J.auto=t.target.checked},n("u_snd").onchange=t=>{J.sound=t.target.checked},n("u_tchips").addEventListener("click",t=>{let e=t.target.closest("button[data-t]");if(!e)return;let i=e.dataset.t;i==="live"?(J.realTime=!0,J.cycle=!1):(J.realTime=!1,J.cycle=!1,J.hour=+i),yi()}),n0.addEventListener("click",()=>Pr(!J.uiOpen)),Pr(J.uiOpen),yi()}function i0(n,t){n==="quality"?J.quality=Qh(t):n==="fps"?J.fps=Math.min(60,Math.max(15,Number(t)||60)):J[n]=t===!0||t===1||t==="1"||t==="true",Rr.reset()}function yi(){if(ti)return;for(let s of["quality","fps"]){let r=document.getElementById("u_"+s);r.value=J[s];let o=s==="quality"?jl[J.quality].name:J.fps;r.setAttribute("aria-valuetext",o),document.getElementById("v_"+s).textContent=o}for(let s of["adaptive","batterySaver"])document.getElementById("u_"+s).checked=J[s];document.getElementById("effective").textContent="Active \xB7 "+yn.name+" \xB7 up to "+Math.min(J.fps,yn.fps)+" FPS";for(let[s,,,,r]of qo)document.getElementById("u_"+s).value=J[s],document.getElementById("v_"+s).textContent=J[s]+r;let n=jp(J.hour);Yp&&(Yp.textContent=n);let t=document.getElementById("v_hour"),e=document.getElementById("u_hour"),i=document.getElementById("u_cycle");t&&(t.textContent=n),e&&document.activeElement!==e&&(e.value=String(J.hour.toFixed(1))),i&&(i.checked=J.cycle),document.querySelectorAll("#u_tchips .chip").forEach(s=>{let r=s.dataset.t,o=r==="live"?J.realTime:!J.realTime&&!J.cycle&&Math.abs(J.hour-+r)<.45;s.classList.toggle("active",o)})}ti||q_();xc.style.display=J.ui?"flex":"none";J.ui||(ys.style.display="none");ti||window.addEventListener("keydown",n=>{if(n.repeat||n.altKey||n.ctrlKey||n.metaKey)return;let t=Object.keys(Cr)[Number(n.key)-1];t&&Mc(t),(n.code==="KeyH"||n.key==="h"||n.key==="H")&&(J.uiOpen?(Pr(!1),xc.style.display=J.ui?"flex":"none"):(xc.style.display="flex",Pr(!0)))});window.livelyPropertyListener=function(n,t){J.ui=!1,Pr(!1),xc.style.display="none",ys.style.display="none";let e=qo.find(i=>i[0]===n);if(e){J[n]=Math.min(e[3],Math.max(e[2],Number(t))),yi();return}if(n==="windows"||n==="lamps"){J[n==="windows"?"winLight":"lampLight"]=Number(t);return}switch(n){case"view":Object.hasOwn(Cr,t)&&Mc(t);break;case"pixelSize":Mu(t);break;case"events":J.events=Number(t);break;case"people":case"cats":case"dogs":$p(n,t);break;case"snow":if(J.snow=Math.min(1100,Math.max(0,+t)),ti)break;document.getElementById("u_snow").value=J.snow,document.getElementById("v_snow").textContent=J.snow+"%";break;case"wind":J.wind=+t;break;case"hour":J.hour=+t;break;case"realTime":J.realTime=!!t;break;case"cycle":J.cycle=!!t;break;case"aurora":J.aurora=!!t;break;case"autoOrbit":J.auto=!!t;break;case"orbitSpeed":J.autoSpeed=+t;break;case"volume":case"music":mc(n,t);break;case"sound":J.sound=!!t;break;case"quality":case"adaptive":case"batterySaver":case"fps":i0(n,t);break;case"glow":J.glow=+t;break}};var Di=+(be.get("t")??0),Su=0,Go=0,wu=performance.now();Ke.warmup(Di,13.5);var Y_=new V(0,0,1),Ar=new V,Zp=new V;function Z_(n,t){if(nn.active){let p=Math.min(1,t*5.2);J.yawU+=(nn.yaw-J.yawU)*p,J.elevU+=(nn.elev-J.elevU)*p,J.zoom+=(nn.zoom-J.zoom)*p,J.panX+=(nn.panX-J.panX)*p,J.panY+=(nn.panY-J.panY)*p,Math.abs(nn.yaw-J.yawU)<.001&&Math.abs(nn.elev-J.elevU)<.001&&Math.abs(nn.zoom-J.zoom)<.002&&Math.abs(nn.panX-J.panX)<.2&&Math.abs(nn.panY-J.panY)<.2&&(J.yawU=nn.yaw,J.elevU=nn.elev,J.zoom=nn.zoom,J.panX=nn.panX,J.panY=nn.panY,nn.active=!1)}let e=performance.now()/1e3-J.lastInt,i=Math.min(1,Math.max(0,(e-5)/7)),s=J.auto&&J.autoSpeed>0?i:0,r=J.autoSpeed/100,o=J.yawU+J.rotation*Un+s*4.5*Un*Math.sin(n*.08*r),a=br.clamp((17.5+J.tilt)*Un+J.elevU+s*.8*Un*Math.sin(n*.055*r+1),7*Un,55*Un);Ar.set(-14+J.panX+J.horizontal,10+J.panY+J.vertical,42+7*Math.min(1,Math.max(0,(J.zoom-.2)/.3)));let l=695*br.clamp(J.zoom*100/J.magnification,.13,2.1);Zp.set(0,-Math.cos(a),Math.sin(a)).applyAxisAngle(Y_,o).multiplyScalar(l),sn.position.copy(Ar).add(Zp);let c=oi(sn.position.x,sn.position.y)+18;sn.position.z<c&&(sn.position.z=c),sn.aspect=li/Wn,sn.fov=Math.max(40,2*Math.atan(Math.tan(20*Un)*Math.min(1.45,16/9/sn.aspect))/Un),sn.updateProjectionMatrix(),sn.lookAt(Ar),sn.updateMatrixWorld(!0),Ke.snow.material.uniforms.uDrift.value.set(-o*.64-J.panX*.0035,(a-.3)*.95-J.panY*.002,-Math.log(J.zoom)),_n.uniforms.uCamPos.value.copy(sn.position),Fn.uniforms.uPan.value=o*460/Math.max(.45,J.zoom);let h=Math.atan2(sn.position.z-Ar.z,Math.hypot(sn.position.x-Ar.x,sn.position.y-Ar.y));Fn.uniforms.uHor.value=Math.min(.76,Math.max(.3,.59-(h-17.5*Un)*.92))}var Li=_n.uniforms.uFlick.value;function J_(n,t){if(J.realTime){let M=new Date;J.hour=M.getHours()+M.getMinutes()/60+M.getSeconds()/3600}else J.cycle&&(J.hour=(J.hour+t*.35)%24);let{day:e,dusk:i,dawn:s}=G_(J.hour),r=_n.uniforms,o=Fn.uniforms;r.uDay.value=e,r.uDusk.value=Math.max(i,s*.75),r.uDawn.value=s,o.uDay.value=e,o.uDusk.value=i,o.uDawn.value=s,o.uGlow.value=J.glow/100*(1-e*.62),o.uEvents.value=J.events,o.uAurora.value=J.aurora?1:0,o.uExposure.value=J.exposure/100,o.uContrast.value=J.contrast/100;let a=J.skyLight/100;o.uSkyGain.value=a,r.uSkyGain.value=a,r.uShadowStr.value=J.shadows/100,r.uPoolGain.value=J.poolLight/100,r.uWinEmis.value=J.winLight/100,r.uLampEmis.value=J.lampLight/100;let l=-.65+e*.35;r.uL1.value.set(l,-.45,.7+e*.12).normalize();let c=J.ambLight/100,h=J.keyLight/100,p=gu([.14,.18,.32],[.4,.46,.58],e),f=gu([.42,.51,.74],[.88,.84,.77],e),d=gu([.15,.11,.08],[.18,.17,.18],e),u=1-i*.16;r.uAmb.value.set((p[0]*u+s*.06)*c,(p[1]*u+s*.03)*c,(p[2]*u+i*.05)*c),r.uC1.value.set((f[0]+i*.14)*h,(f[1]-i*.03)*h,(f[2]-i*.12)*h),r.uC2.value.set((d[0]+i*.24)*c,(d[1]+i*.1)*c,d[2]*c);for(let M=1;M<16;M++)Li[M]=1;let _=.94+.06*Math.sin(n*2.1);for(let M=1;M<=5;M++){let A=qe.off.has(M);Li[M]=A?.16:_*(.96+.06*Math.sin(n*(1.3+M*.37)+M*2.2))*((Math.floor(n*3)*7+M*13)%97===0?.86:1)}Li[6]=.88+.12*Math.sin(n*3.1),Li[7]=.88+.12*Math.sin(n*2.6+1)+(qe.stallFlash>0?.32*Math.sin(n*20):0);let m=qe.party>0,x=m?14:2.3;Li[9]=.76+.24*(.5+.5*Math.sin(n*x)),Li[10]=.76+.24*(.5+.5*Math.sin(n*x+Math.PI)),Li[11]=.88+.14*Math.sin(n*(m?13:1.7)),Li[12]=qe.lampOff?.12:.94+.06*Math.sin(n*3.6),Li[13]=qe.bell>0?.74+.52*Math.abs(Math.sin(n*9.5)):1,Li[14]=qe.lampOff?.15:.88+.12*Math.sin(n*2.9+.7),qe.party=Math.max(0,qe.party-t),qe.stallFlash=Math.max(0,qe.stallFlash-t),qe.bell=Math.max(0,qe.bell-t),qe.gust=Math.max(0,qe.gust-t),(Su&15)===0&&(J.cycle||J.realTime)&&yi()}var Eu=-999;function $_(){let n=Math.min(J.fps||60,Pu,yn.fps);return{active:_s,name:yn.name,target:n,battery:Au,shadow:yn.shadow}}function K_(n){_s=n,yn=jl[n];let t=yn.shadow,e=Math.min(1024,t);vc.setSize(t,t),_c.setSize(e,e),_n.uniforms.uTaps.value=yn.taps,Fn.uniforms.uBlur.value=yn.blur,Eu=-999,yc(),yi()}var Pu=60,fc=!1,Tu;function bc(n=fc){fc=n,Yo.pause(fc||document.hidden),cancelAnimationFrame(Tu),wu=performance.now(),Go=0,Rr.restart(),!fc&&!document.hidden&&(Tu=requestAnimationFrame(s0))}document.addEventListener("visibilitychange",()=>bc());window.wallpaperPropertyListener={applyUserProperties(n){for(let[t,e]of Object.entries(n))window.livelyPropertyListener(t,e.value)},applyGeneralProperties(n){n.fps>0&&(Pu=n.fps)},setPaused:bc};window.livelyWallpaperPlaybackChanged=n=>bc((typeof n=="string"?JSON.parse(n):n).IsPaused);function s0(n){Tu=requestAnimationFrame(s0);let t=Math.min(J.quality,J.batterySaver&&Au?1:3),e=J.adaptive?Math.min(t,Rr.limit):t;e!==_s&&(K_(e),Go=0,Rr.restart());let i=Math.max(1,Math.min(J.fps||60,Pu,yn.fps)),s=1e3/i;if(n+.8<Go)return;Go+=s*Math.max(1,Math.floor((n+.8-Go)/s)+1),J.adaptive&&Rr.sample(n,i,_s);let r=Math.min(.1,Math.max(.001,(n-wu)/1e3));wu=n,Di+=r,J_(Di,r);let o=qe.gust>0?Math.sin(Math.min(1,qe.gust/3.5)*Math.PI):0,a=J.wind/100,l=(.45+.55*a)*(1+o*2.2),c=Ke.snow.material.uniforms,h=(4+o*24+Math.sin(Di*.14)*2)*a;Ke.smoke.material.uniforms.uWind.value.set(h,1.5*a),c.uWind.value.x+=r*h,c.uWind.value.y+=r*(1.5+o*6)*a,Ke.smoke.material.uniforms.uDay.value=_n.uniforms.uDay.value,Ke.snow.geometry.setDrawRange(0,Math.round(Math.max(0,Math.min(1100,J.snow))*39.825)),c.uDay.value=_n.uniforms.uDay.value,Ke.update(Di,r,J.hour,qe.bell),_n.uniforms.uTime.value=Di,_n.uniforms.uWindSway.value=l,vu.uniforms.uTime.value=Di,vu.uniforms.uWindSway.value=l,Ho.uniforms.uTime.value=Di,Ho.uniforms.uWindSway.value=l,Z_(Di,r),Ke.detail(sn,yn);let p=_n.uniforms.uL1.value.x,f=Math.abs(p-Eu)>.004;if((f||Su%(_s>=2?3:2)===0)&&(Ni.overrideMaterial=Ho,He.setClearColor(16777215,1),f&&(Eu=p,Kp(),_i.layers.set(2),Ho.uniforms.uWindSway.value=0,He.setRenderTarget(vc),He.clear(),He.render(Ni,_i),Ho.uniforms.uWindSway.value=l),_i.layers.set(3),He.setRenderTarget(_c),He.clear(),He.render(Ni,_i)),Ni.overrideMaterial=null,sn.layers.enable(0),sn.layers.enable(1),He.setRenderTarget(Vs),He.setClearColor(0,0),He.clear(!0,!0,!1),He.render(Ni,sn),vi&&Qp(),!ti&&ln.inside&&!ln.down&&ln.dirty&&n-qp>110){ln.dirty=!1,qp=n;let d=t0(ln.x,ln.y),u=tc.get(d);if(vi=d>=16&&u&&Cu.has(u.kind)?d:0,Cn.style.cursor=vi?"pointer":"grab",vi!==Xp)if(Xp=vi,vi&&performance.now()>yu){let _=V_(u);_&&(ys.textContent=_,ys.classList.add("active"))}else!vi&&performance.now()>yu&&ys.classList.remove("active")}J.glow>0&&(Wp.uniforms.source.value=Vs.texture,Vo.material=Wp,He.setRenderTarget(Xo),He.render(pc,mu),yn.blur<3&&(Vo.material=H_,He.setRenderTarget(_u),He.render(pc,mu)),Fn.uniforms.tLights.value=yn.blur<3?_u.texture:Xo.texture,Vo.material=Fn),Fn.uniforms.tC.value=Vs.texture,Fn.uniforms.tI.value=Wo?.texture??null,Fn.uniforms.uTime.value=Di,Fn.uniforms.uHoverObj.value=vi,He.setRenderTarget(null),He.setClearColor(0,1),He.clear(),He.render(pc,mu),Su++}bc(!1);window.__app={performanceState:$_,soundtrack:Yo,S:J,world:Ke,scene:Ni,cam:sn,renderer:He,hs:qe,goView:Mc,syncUI:yi,setPanelOpen:Pr};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
