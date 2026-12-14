(()=>{var gd=0,sh=1,xd=2;var bo=1,vd=2,_r=3,ps=0,Dn=1,bn=2,Os=0,yr=1,rh=2,oh=3,ah=4,_d=5;var Bs=100,yd=101,Md=102,bd=103,Sd=104,wd=200,Ed=201,Td=202,Ad=203,lh=204,ch=205,Rd=206,Cd=207,Pd=208,Id=209,Ld=210,Dd=211,Nd=212,Ud=213,Fd=214,Sa=0,wa=1,Ea=2,ar=3,Ta=4,Aa=5,Ra=6,Ca=7,hh=0,Od=1,Bd=2,Ri=0,uh=1,dh=2,fh=3,ph=4,mh=5,gh=6,xh=7;var vh=300,ks=301,Mr=302,rl=303,ol=304,Pa=1e3,Ei=1001,Ia=1002,Ke=1003,kd=1004;var So=1005;var Mn=1006,al=1007;var mi=1008;var An=1009,_h=1010,yh=1011,br=1012,ll=1013,gi=1014,kn=1015,Nn=1016,cl=1017,hl=1018,zs=1020,Mh=35902,bh=35899,Sh=1021,wh=1022,$n=1023,Xi=1026,$i=1027,ul=1028,dl=1029,ms=1030,fl=1031;var pl=1033,wo=33776,Eo=33777,To=33778,Ao=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,bl=37488,Sl=37489,Ro=37490,wl=37491,El=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Hl=36495,Gl=36283,Vl=36284,Co=36285,Wl=36286;var jr=2300,La=2301,Ma=2302,Yc=2303,Zc=2400,Jc=2401,$c=2402;var zd=3200;var Eh=0,Hd=1,Ki="",Yn="srgb",Ps="srgb-linear",Qr="linear",We="srgb";var ba=7680;var Gd=519,Vd=512,Wd=513,Xd=514,Th=515,qd=516,Yd=517,Ah=518,Rh=519,Zd=35044,Xl=35048;var Ch="300 es",ni=2e3,to=2001;function l0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function c0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=eo("canvas");return n.style.display="block",n}var Bu={},lr=null;function Ph(...n){let t="THREE."+n.shift();lr?lr("log",t,...n):console.log(t,...n)}function $d(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=$d(n);let t="THREE."+n.shift();if(lr)lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=$d(n);let t="THREE."+n.shift();if(lr)lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yr(...n){let t=n.join(" ");t in Bu||(Bu[t]=!0,ue(...n))}function Kd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jd={[Sa]:Sa,[Ea]:Ra,[Ta]:Ta,[ar]:Aa,[wa]:wa,[Ra]:Ea,[Ca]:Ca,[Aa]:ar},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,Zr=Math.PI/180,cr=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Ih(n,t){return(n%t+t)%t}function h0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function u0(n,t,e){return n!==t?(e-n)/(t-n):0}function Jr(n,t,e){return(1-e)*n+e*t}function d0(n,t,e,i){return Jr(n,t,1-Math.exp(-e*i))}function f0(n,t=1){return t-Math.abs(Ih(n,t*2)-t)}function p0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function m0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function g0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function x0(n,t){return n+Math.random()*(t-n)}function v0(n){return n*(.5-Math.random())}function _0(n){n!==void 0&&(ku=n);let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function y0(n){return n*Zr}function M0(n){return n*cr}function b0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function S0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function w0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),p=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),h=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*p,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*p,a*c);break;case"ZXZ":n.set(l*p,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*h,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*h,a*c);break;case"ZYZ":n.set(l*h,l*d,a*u,a*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(n,t){if(t.constructor===Float32Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function tf(n,t){if(t.constructor===Float32Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Sr={DEG2RAD:Zr,RAD2DEG:cr,generateUUID:Hs,clamp:Re,euclideanModulo:Ih,mapLinear:h0,inverseLerp:u0,lerp:Jr,damp:d0,pingpong:f0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:v0,seededRandom:_0,degToRad:y0,radToDeg:M0,isPowerOfTwo:b0,ceilPowerOfTwo:S0,floorPowerOfTwo:Lh,setQuaternionFromProperEuler:w0,normalize:tf,denormalize:Qd},kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var zt=kh,In=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],f=r[o+0],d=r[o+1],h=r[o+2],_=r[o+3];if(p!==_||l!==f||c!==d||u!==h){let m=l*f+c*d+u*h+p*_;m<0&&(f=-f,d=-d,h=-h,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);x=Math.sin(x*y)/T,a=Math.sin(a*y)/T,l=l*x+f*a,c=c*x+d*a,u=u*x+h*a,p=p*x+_*a}else{l=l*x+f*a,c=c*x+d*a,u=u*x+h*a,p=p*x+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=y,c*=y,u*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[o],f=r[o+1],d=r[o+2],h=r[o+3];return t[e]=a*h+u*p+l*d-c*f,t[e+1]=l*h+u*f+c*p-a*d,t[e+2]=c*h+u*d+a*f-l*p,t[e+3]=u*h-a*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),p=a(r/2),f=l(i/2),d=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=f*u*p+c*d*h,this._y=c*d*p-f*u*h,this._z=c*u*h+f*d*p,this._w=c*u*p-f*d*h;break;case"YXZ":this._x=f*u*p+c*d*h,this._y=c*d*p-f*u*h,this._z=c*u*h-f*d*p,this._w=c*u*p+f*d*h;break;case"ZXY":this._x=f*u*p-c*d*h,this._y=c*d*p+f*u*h,this._z=c*u*h+f*d*p,this._w=c*u*p-f*d*h;break;case"ZYX":this._x=f*u*p-c*d*h,this._y=c*d*p+f*u*h,this._z=c*u*h-f*d*p,this._w=c*u*p+f*d*h;break;case"YZX":this._x=f*u*p+c*d*h,this._y=c*d*p+f*u*h,this._z=c*u*h-f*d*p,this._w=c*u*p-f*d*h;break;case"XZY":this._x=f*u*p-c*d*h,this._y=c*d*p-f*u*h,this._z=c*u*h+f*d*p,this._w=c*u*p+f*d*h;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],p=e[10],f=i+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>p){let d=2*Math.sqrt(1+i-a-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>p){let d=2*Math.sqrt(1+a-i-p);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*u,this.y=i+l*u+a*c-r*p,this.z=s+l*p+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var V=zh,Ec=new V,zu=new In,Hh=class Hh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],p=i[7],f=i[2],d=i[5],h=i[8],_=s[0],m=s[3],x=s[6],y=s[1],T=s[4],S=s[7],A=s[2],M=s[5],v=s[8];return r[0]=o*_+a*y+l*A,r[3]=o*m+a*T+l*M,r[6]=o*x+a*S+l*v,r[1]=c*_+u*y+p*A,r[4]=c*m+u*T+p*M,r[7]=c*x+u*S+p*v,r[2]=f*_+d*y+h*A,r[5]=f*m+d*T+h*M,r[8]=f*x+d*S+h*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=u*o-a*c,f=a*l-u*r,d=c*r-o*l,h=e*p+i*f+s*d;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return t[0]=p*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var Me=Hh,Tc=new Me,Hu=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:t,whitePoint:i,transfer:Qr,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}var Le=E0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qs,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qs===void 0&&(qs=eo("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var A0=0,Rc=new V,Bn=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=Mn,o=mi,a=$n,l=An,c=n.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Hs(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=vh;Bn.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],d=l[5],h=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-_)<.01&&Math.abs(h-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+_)<.1&&Math.abs(h+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(d+1)/2,A=(x+1)/2,M=(u+f)/4,v=(p+_)/4,b=(h+m)/4;return T>S&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=v/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-h)*(m-h)+(p-_)*(p-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-h)/y,this.y=(p-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var Qe=Gh,Na=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},no=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,i,s,r,o,a,l,c,u,p,f,d,h,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,p,f,d,h,_,m)}set(t,e,i,s,r,o,a,l,c,u,p,f,d,h,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=p,x[14]=f,x[3]=d,x[7]=h,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*p,h=a*u,_=a*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=d+h*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=h+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*p,h=c*u,_=c*p;e[0]=f+_*a,e[4]=h*a-d,e[8]=o*c,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=d*a-h,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*p,h=c*u,_=c*p;e[0]=f-_*a,e[4]=-o*p,e[8]=h+d*a,e[1]=d+h*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*p,h=a*u,_=a*p;e[0]=l*u,e[4]=h*c-d,e[8]=f*c+_,e[1]=l*p,e[5]=_*c+f,e[9]=d*c-h,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,h=a*l,_=a*c;e[0]=l*u,e[4]=_-f*p,e[8]=h*p+d,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*p+h,e[10]=f-_*p}else if(t.order==="XZY"){let f=o*l,d=o*c,h=a*l,_=a*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=f*p+_,e[5]=o*u,e[9]=d*p-h,e[2]=h*p-d,e[6]=a*u,e[10]=_*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,i){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),is.crossVectors(i,Xn),is.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),is.crossVectors(i,Xn)),is.normalize(),$o.crossVectors(Xn,is),s[0]=is.x,s[4]=$o.x,s[8]=Xn.x,s[1]=is.y,s[5]=$o.y,s[9]=Xn.y,s[2]=is.z,s[6]=$o.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],p=i[5],f=i[9],d=i[13],h=i[2],_=i[6],m=i[10],x=i[14],y=i[3],T=i[7],S=i[11],A=i[15],M=s[0],v=s[4],b=s[8],N=s[12],C=s[1],D=s[5],k=s[9],z=s[13],I=s[2],q=s[6],W=s[10],H=s[14],ot=s[3],j=s[7],it=s[11],lt=s[15];return r[0]=o*M+a*C+l*I+c*ot,r[4]=o*v+a*D+l*q+c*j,r[8]=o*b+a*k+l*W+c*it,r[12]=o*N+a*z+l*H+c*lt,r[1]=u*M+p*C+f*I+d*ot,r[5]=u*v+p*D+f*q+d*j,r[9]=u*b+p*k+f*W+d*it,r[13]=u*N+p*z+f*H+d*lt,r[2]=h*M+_*C+m*I+x*ot,r[6]=h*v+_*D+m*q+x*j,r[10]=h*b+_*k+m*W+x*it,r[14]=h*N+_*z+m*H+x*lt,r[3]=y*M+T*C+S*I+A*ot,r[7]=y*v+T*D+S*q+A*j,r[11]=y*b+T*k+S*W+A*it,r[15]=y*N+T*z+S*H+A*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],d=t[14],h=t[3],_=t[7],m=t[11],x=t[15],y=l*d-c*f,T=a*d-c*p,S=a*f-l*p,A=o*d-c*u,M=o*f-l*u,v=o*p-a*u;return e*(_*y-m*T+x*S)-i*(h*y-m*A+x*M)+s*(h*T-_*A+x*v)-r*(h*S-_*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],d=t[11],h=t[12],_=t[13],m=t[14],x=t[15],y=e*a-i*o,T=e*l-s*o,S=e*c-r*o,A=i*l-s*a,M=i*c-r*a,v=s*c-r*l,b=u*_-p*h,N=u*m-f*h,C=u*x-d*h,D=p*m-f*_,k=p*x-d*_,z=f*x-d*m,I=y*z-T*k+S*D+A*C-M*N+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return t[0]=(a*z-l*k+c*D)*q,t[1]=(s*k-i*z-r*D)*q,t[2]=(_*v-m*M+x*A)*q,t[3]=(f*M-p*v-d*A)*q,t[4]=(l*C-o*z-c*N)*q,t[5]=(e*z-s*C+r*N)*q,t[6]=(m*S-h*v-x*T)*q,t[7]=(u*v-f*S+d*T)*q,t[8]=(o*k-a*C+c*b)*q,t[9]=(i*C-e*k-r*b)*q,t[10]=(h*M-_*S+x*y)*q,t[11]=(p*S-u*M-d*y)*q,t[12]=(a*N-o*D-l*b)*q,t[13]=(e*D-i*N+s*b)*q,t[14]=(_*T-h*A-m*y)*q,t[15]=(u*A-p*T+f*y)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,p=a+a,f=r*c,d=r*u,h=r*p,_=o*u,m=o*p,x=a*p,y=l*c,T=l*u,S=l*p,A=i.x,M=i.y,v=i.z;return s[0]=(1-(_+x))*A,s[1]=(d+S)*A,s[2]=(h-T)*A,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(f+x))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(h+T)*v,s[9]=(m-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ys.set(s[0],s[1],s[2]).length(),a=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,u=1/a,p=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=p,ui.elements[9]*=p,ui.elements[10]*=p,e.setFromRotationMatrix(ui),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ni,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),h,_;if(l)h=r/(o-r),_=o*r/(o-r);else if(a===ni)h=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===to)h=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ni,l=!1){let c=this.elements,u=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),h,_;if(l)h=1/(o-r),_=o/(o-r);else if(a===ni)h=-2/(o-r),_=-(o+r)/(o-r);else if(a===to)h=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};sl.prototype.isMatrix4=!0;var we=sl,Ys=new V,ui=new we,R0=new V(0,0,0),C0=new V(1,1,1),is=new V,$o=new V,Xn=new V,Vu=new we,Wu=new In,Ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,Xu=new V,Zs=new In,ki=new we,Ko=new V,zr=new V,I0=new V,L0=new In,qu=new V(1,0,0),Yu=new V(0,1,0),Zu=new V(0,0,1),Ju={type:"added"},D0={type:"removed"},Js={type:"childadded",child:null},Cc={type:"childremoved",child:null},Ln=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Ai,i=new In,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Me}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ko.copy(t):Ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(zr,Ko,this.up):ki.lookAt(Ko,zr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(ki),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Js.child=t,this.dispatchEvent(Js),Js.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),p=o(t.shapes),f=o(t.skeletons),d=o(t.animations),h=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),h.length>0&&(i.nodes=h)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new V(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,h=.005;c.inputState.pinching&&f>d+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=Ih(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let i=ef[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Le.workingToColorSpace(En.copy(this),t),Math.round(Re(En.r*255,0,255))*65536+Math.round(Re(En.g*255,0,255))*256+Math.round(Re(En.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Yn){Le.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(jo);let i=Jr(ss.h,jo.h,e),s=Jr(ss.s,jo.s,e),r=Jr(ss.l,jo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ue;Ue.NAMES=ef;var dr=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new V,zi=new V,Ic=new V,Hi=new V,$s=new V,Ks=new V,$u=new V,Lc=new V,Dc=new V,Nc=new V,Uc=new Qe,Fc=new Qe,Oc=new Qe,ls=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),zi.subVectors(i,e),Ic.subVectors(t,e);let o=di.dot(di),a=di.dot(zi),l=di.dot(Ic),c=zi.dot(zi),u=zi.dot(Ic),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-a*u)*f,h=(o*u-a*l)*f;return r.set(1-d-h,h,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,i),Oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,i),Ks.subVectors(r,i),Lc.subVectors(t,i);let l=$s.dot(Lc),c=Ks.dot(Lc);if(l<=0&&c<=0)return e.copy(i);Dc.subVectors(t,s);let u=$s.dot(Dc),p=Ks.dot(Dc);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector($s,o);Nc.subVectors(t,r);let d=$s.dot(Nc),h=Ks.dot(Nc);if(h>=0&&d<=h)return e.copy(r);let _=d*c-l*h;if(_<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Ks,a);let m=u*h-d*p;if(m<=0&&p-u>=0&&d-h>=0)return $u.subVectors(r,s),a=(p-u)/(p-u+(d-h)),e.copy(s).addScaledVector($u,a);let x=1/(m+_+f);return o=_*x,a=f*x,e.copy(i).addScaledVector($s,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),ta.subVectors(this.max,Hr),js.subVectors(t.a,Hr),Qs.subVectors(t.b,Hr),tr.subVectors(t.c,Hr),rs.subVectors(Qs,js),os.subVectors(tr,Qs),Es.subVectors(js,tr);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Es.z,Es.y,rs.z,0,-rs.x,os.z,0,-os.x,Es.z,0,-Es.x,-rs.y,rs.x,0,-os.y,os.x,0,-Es.y,Es.x,0];return!Bc(e,js,Qs,tr,ta)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,js,Qs,tr,ta))?!1:(ea.crossVectors(rs,os),e=[ea.x,ea.y,ea.z],Bc(e,js,Qs,tr,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new V,new V,new V,new V,new V,new V,new V,new V],fi=new V,Qo=new ii,js=new V,Qs=new V,tr=new V,rs=new V,os=new V,Es=new V,Hr=new V,ta=new V,ea=new V,Ts=new V;function Bc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),u=i.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var un=new V,na=new zt,U0=0,an=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.array)}};var so=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ro=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xe=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},F0=new ii,Gr=new V,kc=new V,Tn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):F0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(kc)),this.expandByPoint(Gr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},O0=0,ei=new we,zc=new Ln,er=new V,qn=new ii,Vr=new ii,vn=new V,tn=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(qn.min,Vr.min),qn.expandByPoint(vn),vn.addVectors(qn.max,Vr.max),qn.expandByPoint(vn)):(qn.expandByPoint(Vr.min),qn.expandByPoint(Vr.max))}qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vn.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),vn.add(er)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new V,l[N]=new V;let u=new V,p=new V,f=new V,d=new zt,h=new zt,_=new zt,m=new V,x=new V;function y(N,C,D){c[N]=c[C]=c[D]=1,u.fromBufferAttribute(i,N),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,N),h.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),p.sub(u),f.sub(u),h.sub(d),_.sub(d);let k=1/(h.x*_.y-_.x*h.y);isFinite(k)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(k),x.copy(f).multiplyScalar(h.x).addScaledVector(p,-_.x).multiplyScalar(k),a[N].add(m),a[C].add(m),a[D].add(m),l[N].add(x),l[C].add(x),l[D].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,C=T.length;N<C;++N){let D=T[N],k=D.start,z=D.count;for(let I=k,q=k+z;I<q;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new V,A=new V,M=new V,v=new V;function b(N){M.fromBufferAttribute(s,N),v.copy(M);let C=a[N];S.copy(C),S.sub(M.multiplyScalar(M.dot(C))).normalize(),A.crossVectors(v,C);let k=A.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,k)}for(let N=0,C=i.count;N<C;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,p=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){let h=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,p=a.normalized,f=new c.constructor(l.length*u),d=0,h=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let x=0;x<u;x++)f[h++]=c[d++]}return new an(f,u,p)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,p=c.length;u<p;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new V,B0=new V,k0=new Me,pi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Hc.subVectors(i,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||k0.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},z0=0,cs=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=yr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new V,Gc=new V,ia=new V,sa=new V,oo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),u=Math.abs(1-o*o),p,f,d,h;if(u>0)if(p=o*l-a,f=o*a-l,h=r*u,p>=0)if(f>=-h)if(f<=h){let _=1/u;p*=_,f*=_,d=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f<=-h?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=h?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Gc).addScaledVector(ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=t.x-o.x,f=t.y-o.y,d=t.z-o.z,h=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=i.x-o.x,y=i.y-o.y,T=i.z-o.z,S=Math.abs(l),A=Math.abs(c),M=Math.abs(u),v,b,N,C,D,k,z,I,q,W,H,ot;if(S>=A&&S>=M?(N=l,k=p,q=h,ot=x,l>=0?(v=c,b=u,C=f,D=d,z=_,I=m,W=y,H=T):(v=u,b=c,C=d,D=f,z=m,I=_,W=T,H=y)):A>=M?(N=c,k=f,q=_,ot=y,c>=0?(v=u,b=l,C=d,D=p,z=m,I=h,W=T,H=x):(v=l,b=u,C=p,D=d,z=h,I=m,W=x,H=T)):(N=u,k=d,q=m,ot=T,u>=0?(v=l,b=c,C=p,D=f,z=h,I=_,W=x,H=y):(v=c,b=l,C=f,D=p,z=_,I=h,W=y,H=x)),N===0)return null;let j=v/N,it=b/N,lt=1/N,wt=C-j*k,Zt=D-it*k,st=z-j*q,vt=I-it*q,St=W-j*ot,Xt=H-it*ot,pt=St*vt-Xt*st,$t=wt*Xt-Zt*St,re=st*Zt-vt*wt;if(s){if(pt<0||$t<0||re<0)return null}else if((pt<0||$t<0||re<0)&&(pt>0||$t>0||re>0))return null;let Qt=pt+$t+re;if(Qt===0)return null;let de=lt*(pt*k+$t*q+re*ot);return(Qt>0?de<0:de>0)?null:this.at(de/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fa=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ku=new we,As=new oo,ra=new Tn,ju=new V,oa=new V,aa=new V,la=new V,Vc=new V,ca=new V,Qu=new V,ha=new V,ke=class extends Ln{constructor(t=new tn,e=new Fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],p=r[l];u!==0&&(Vc.fromBufferAttribute(p,t),o?ca.addScaledVector(Vc,u):ca.addScaledVector(Vc.sub(e),u))}e.add(ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(ra.containsPoint(As.origin)===!1&&(As.intersectSphere(ra,ju)===null||As.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&(Ku.copy(r).invert(),As.copy(t.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,_=f.length;h<_;h++){let m=f[h],x=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,A=T;S<A;S+=3){let M=a.getX(S),v=a.getX(S+1),b=a.getX(S+2);s=ua(this,x,t,i,c,u,p,M,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let h=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=h,x=_;m<x;m+=3){let y=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=ua(this,o,t,i,c,u,p,y,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,_=f.length;h<_;h++){let m=f[h],x=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,A=T;S<A;S+=3){let M=S,v=S+1,b=S+2;s=ua(this,x,t,i,c,u,p,M,v,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let h=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=h,x=_;m<x;m+=3){let y=m,T=m+1,S=m+2;s=ua(this,o,t,i,c,u,p,y,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function H0(n,t,e,i,s,r,o,a){let l;if(t.side===Dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ps,a),l===null)return null;ha.copy(a),ha.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:n}}function ua(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,oa),n.getVertexPosition(l,aa),n.getVertexPosition(c,la);let u=H0(n,t,e,i,oa,aa,la,Qu);if(u){let p=new V;ls.getBarycoord(Qu,oa,aa,la,p),s&&(u.uv=ls.getInterpolatedAttribute(s,a,l,c,p,new zt)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,l,c,p,new zt)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,l,c,p,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(oa,aa,la,f.normal),u.face=f,u.barycoord=p}return u}var qi=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ke,u=Ke,p,f){super(null,o,a,l,c,u,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new we,td=new we,da=[],ed=new ii,G0=new we,Wr=new ke,Xr=new Tn,Yi=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,G0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),ed.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Xr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),td.multiplyMatrices(i,nr),Wr.matrixWorld=td,Wr.raycast(t,da);for(let o=0,a=da.length;o<a;o++){let l=da[o];l.instanceId=r,l.object=this,e.push(l)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(s*this.count),s,this.count,ul,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new Tn,V0=new zt(.5,.5),fa=new V,Ls=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],p=r[5],f=r[6],d=r[7],h=r[8],_=r[9],m=r[10],x=r[11],y=r[12],T=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,x-h,A-y).normalize(),s[1].setComponents(c+o,d+u,x+h,A+y).normalize(),s[2].setComponents(c+a,d+p,x+_,A+T).normalize(),s[3].setComponents(c-a,d-p,x-_,A-T).normalize(),i)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,x-m,A-S).normalize();else if(s[4].setComponents(c-l,d-f,x-m,A-S).normalize(),e===ni)s[5].setComponents(c+l,d+f,x+m,A+S).normalize();else if(e===to)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=V0.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new we,Oa=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ls),i[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ba=class extends cs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},id=new we,Kc=new oo,pa=new Tn,ma=new V,Ds=class extends Ln{constructor(t=new tn,e=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;id.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let h=f,_=d;h<_;h++){let m=c.getX(h);ma.fromBufferAttribute(p,m),sd(ma,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let h=f,_=d;h<_;h++)ma.fromBufferAttribute(p,h),sd(ma,h,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sd(n,t,e,i,s,r,o){let a=Kc.distanceSqToPoint(n);if(a<e){let l=new V;Kc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends Bn{constructor(t=[],e=ks,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Zi=class extends Bn{constructor(t,e,i=gi,s,r,o,a=Ke,l=Ke,c,u=Xi,p=1){if(u!==Xi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Zi{constructor(t,e=gi,i=ks,s,r,o=Ke,a=Ke,l,c=Xi){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hs=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],p=[],f=0,d=0;h("z","y","x",-1,-1,i,e,t,o,r,0),h("z","y","x",1,-1,i,e,-t,o,r,1),h("x","z","y",1,1,t,i,e,s,o,2),h("x","z","y",1,-1,t,i,-e,s,o,3),h("x","y","z",1,-1,t,e,i,s,r,4),h("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function h(_,m,x,y,T,S,A,M,v,b,N){let C=S/v,D=A/b,k=S/2,z=A/2,I=M/2,q=v+1,W=b+1,H=0,ot=0,j=new V;for(let it=0;it<W;it++){let lt=it*D-z;for(let wt=0;wt<q;wt++){let Zt=wt*C-k;j[_]=Zt*y,j[m]=lt*T,j[x]=I,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[x]=M>0?1:-1,u.push(j.x,j.y,j.z),p.push(wt/v),p.push(1-it/b),H+=1}}for(let it=0;it<b;it++)for(let lt=0;lt<v;lt++){let wt=f+lt+q*it,Zt=f+lt+q*(it+1),st=f+(lt+1)+q*(it+1),vt=f+(lt+1)+q*it;l.push(wt,Zt,vt),l.push(Zt,st,vt),ot+=6}a.addGroup(d,ot,N),d+=ot,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ns=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],f=[],d=[],h=0,_=[],m=i/2,x=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function y(){let S=new V,A=new V,M=0,v=(e-t)/i;for(let b=0;b<=r;b++){let N=[],C=b/r,D=C*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,I=z*l+a,q=Math.sin(I),W=Math.cos(I);A.x=D*q,A.y=-C*i+m,A.z=D*W,p.push(A.x,A.y,A.z),S.set(q,v,W).normalize(),f.push(S.x,S.y,S.z),d.push(z,1-C),N.push(h++)}_.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let C=_[N][b],D=_[N+1][b],k=_[N+1][b+1],z=_[N][b+1];(t>0||N!==0)&&(u.push(C,D,z),M+=3),(e>0||N!==r-1)&&(u.push(D,k,z),M+=3)}c.addGroup(x,M,0),x+=M}function T(S){let A=h,M=new zt,v=new V,b=0,N=S===!0?t:e,C=S===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),h++;let D=h;for(let k=0;k<=s;k++){let I=k/s*l+a,q=Math.cos(I),W=Math.sin(I);v.x=N*W,v.y=m*C,v.z=N*q,p.push(v.x,v.y,v.z),f.push(0,C,0),M.x=q*.5+.5,M.y=W*.5*C+.5,d.push(M.x,M.y),h++}for(let k=0;k<s;k++){let z=A+k,I=D+k;S===!0?u.push(I,I+1,z):u.push(I+1,I,z),b+=3}c.addGroup(x,b,S===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new we;for(let d=0;d<=t;d++){let h=d/t;s[d]=this.getTangentAt(h,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let h=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,h))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],d*h)),o[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*p+this.aX,c=f*p+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends fr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,p){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+p)+(l-a)/p;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var rd=new V,od=new V,Wc=new Nh,Xc=new Nh,qc=new Nh,pr=class extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),c=od);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(p),d),_=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),h<1e-4&&(h=_),m<1e-4&&(m=_),Wc.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,h,_,m),Xc.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,h,_,m),qc.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,h,_,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),Xc.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),qc.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return i.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ad(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function W0(n,t){let e=1-n;return e*e*t}function X0(n,t){return 2*(1-n)*n*t}function q0(n,t){return n*n*t}function $r(n,t,e,i){return W0(n,t)+X0(n,e)+q0(n,i)}function Y0(n,t){let e=1-n;return e*e*e*t}function Z0(n,t){let e=1-n;return 3*e*e*n*t}function J0(n,t){return 3*(1-n)*n*n*t}function $0(n,t){return n*n*n*t}function Kr(n,t,e,i,s){return Y0(n,t)+Z0(n,e)+J0(n,i)+$0(n,s)}var ho=class extends Zn{constructor(t=new zt,e=new zt,i=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Zn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Zn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Zn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Zn{constructor(t=new zt,e=new zt,i=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Zn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y),$r(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return i.set(ad(a,l.x,c.x,u.x,p.x),ad(a,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:pr,CubicBezierCurve:ho,CubicBezierCurve3:za,EllipseCurve:fr,LineCurve:uo,LineCurve3:Ha,QuadraticBezierCurve:fo,QuadraticBezierCurve3:Ga,SplineCurve:po}),Va=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends Va{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new uo(this.currentPoint.clone(),new zt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new fo(this.currentPoint.clone(),new zt(t,e),new zt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ho(this.currentPoint.clone(),new zt(t,e),new zt(i,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new po(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new fr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends mo{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new mo().fromJSON(s))}return this}};function K0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=nf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=nm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,p=l;for(let f=e;f<s;f+=e){let d=n[f],h=n[f+1];d<a&&(a=d),h<l&&(l=h),d>u&&(u=d),h>p&&(p=h)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return go(r,o,e,a,l,c,0),o}function nf(n,t,e,i,s){let r;if(s===fm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ld(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ld(o/i|0,n[o],n[o+1],r);return r&&gr(r,r.next)&&(vo(r),r=r.next),r}function Us(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gr(e,e.next)||on(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function go(n,t,e,i,s,r,o){if(!n)return;!o&&r&&am(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Q0(n,i,s,r):j0(n)){t.push(l.i,n.i,c.i),vo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=tm(Us(n),t),go(n,t,e,i,s,r,2)):o===2&&em(n,t,e,i,s,r):go(Us(n),t,e,i,s,r,1);break}}}function j0(n){let t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),p=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),h=i.next;for(;h!==t;){if(h.x>=u&&h.x<=f&&h.y>=p&&h.y<=d&&qr(s,a,r,l,o,c,h.x,h.y)&&on(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Q0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,p=r.y,f=o.y,d=Math.min(a,l,c),h=Math.min(u,p,f),_=Math.max(a,l,c),m=Math.max(u,p,f),x=Qc(d,h,t,e,i),y=Qc(_,m,t,e,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=x&&S&&S.z<=y;){if(T.x>=d&&T.x<=_&&T.y>=h&&T.y<=m&&T!==s&&T!==o&&qr(a,u,l,p,c,f,T.x,T.y)&&on(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=d&&S.x<=_&&S.y>=h&&S.y<=m&&S!==s&&S!==o&&qr(a,u,l,p,c,f,S.x,S.y)&&on(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=x;){if(T.x>=d&&T.x<=_&&T.y>=h&&T.y<=m&&T!==s&&T!==o&&qr(a,u,l,p,c,f,T.x,T.y)&&on(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=h&&S.y<=m&&S!==s&&S!==o&&qr(a,u,l,p,c,f,S.x,S.y)&&on(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function tm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!gr(i,s)&&rf(i,e,e.next,s)&&xo(i,s)&&xo(s,i)&&(t.push(i.i,e.i,s.i),vo(e),vo(e.next),e=n=s),e=e.next}while(e!==n);return Us(e)}function em(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hm(o,a)){let l=of(o,a);o=Us(o,o.next),l=Us(l,l.next),go(o,t,e,i,s,r,0),go(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function nm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=nf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(cm(c))}s.sort(im);for(let r=0;r<s.length;r++)e=sm(s[r],e);return e}function im(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function sm(n,t){let e=rm(n,t);if(!e)return t;let i=of(e,n);return Us(i,i.next),Us(e,e.next)}function rm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(gr(n,e))return e;do{if(gr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&sf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);xo(e,n)&&(p<u||p===u&&(e.x>o.x||e.x===o.x&&om(o,e)))&&(o=e,u=p)}e=e.next}while(e!==a);return o}function om(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function am(n,t,e,i){let s=n;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lm(s)}function lm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Qc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function qr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&sf(n,t,e,i,s,r,o,a)}function hm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!um(n,t)&&(xo(n,t)&&xo(t,n)&&dm(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||gr(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gr(n,t){return n.x===t.x&&n.y===t.y}function rf(n,t,e,i){let s=xa(on(n,t,e)),r=xa(on(n,t,i)),o=xa(on(e,i,n)),a=xa(on(e,i,t));return!!(s!==r&&o!==a||s===0&&ga(n,e,t)||r===0&&ga(n,i,t)||o===0&&ga(e,n,i)||a===0&&ga(e,t,i))}function ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xa(n){return n>0?1:n<0?-1:0}function um(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xo(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function dm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function of(n,t){let e=th(n.i,n.x,n.y),i=th(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ld(n,t,e,i){let s=th(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function th(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var eh=class{static triangulate(t,e,i=2){return K0(t,e,i)}},Cs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];cd(t),hd(i,t);let o=t.length;e.forEach(cd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hd(i,e[l]);let a=eh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _o=class n extends tn{constructor(t=new mr([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:pm,T,S=!1,A,M,v,b;if(x){T=x.getSpacedPoints(u),S=!0,f=!1;let dt=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,dt),M=new V,v=new V,b=new V}f||(m=0,d=0,h=0,_=0);let N=a.extractPoints(c),C=N.shape,D=N.holes;if(!Cs.isClockWise(C)){C=C.reverse();for(let dt=0,_t=D.length;dt<_t;dt++){let bt=D[dt];Cs.isClockWise(bt)&&(D[dt]=bt.reverse())}}function z(dt){let bt=10000000000000001e-36,Wt=dt[0];for(let Nt=1;Nt<=dt.length;Nt++){let fe=Nt%dt.length,ie=dt[fe],Ee=ie.x-Wt.x,Te=ie.y-Wt.y,Pe=Ee*Ee+Te*Te,J=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(Wt.x),Math.abs(Wt.y)),Je=bt*J*J;if(Pe<=Je){dt.splice(fe,1),Nt--;continue}Wt=ie}}z(C),D.forEach(z);let I=D.length,q=C;for(let dt=0;dt<I;dt++){let _t=D[dt];C=C.concat(_t)}function W(dt,_t,bt){return _t||pe("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(_t,bt)}let H=C.length;function ot(dt,_t,bt){let Wt,Nt,fe,ie=dt.x-_t.x,Ee=dt.y-_t.y,Te=bt.x-dt.x,Pe=bt.y-dt.y,J=ie*ie+Ee*Ee,Je=ie*Pe-Ee*Te;if(Math.abs(Je)>Number.EPSILON){let xe=Math.sqrt(J),Ie=Math.sqrt(Te*Te+Pe*Pe),Et=_t.x-Ee/xe,$e=_t.y+ie/xe,oe=bt.x-Pe/Ie,he=bt.y+Te/Ie,L=((oe-Et)*Pe-(he-$e)*Te)/(ie*Pe-Ee*Te);Wt=Et+ie*L-dt.x,Nt=$e+Ee*L-dt.y;let E=Wt*Wt+Nt*Nt;if(E<=2)return new zt(Wt,Nt);fe=Math.sqrt(E/2)}else{let xe=!1;ie>Number.EPSILON?Te>Number.EPSILON&&(xe=!0):ie<-Number.EPSILON?Te<-Number.EPSILON&&(xe=!0):Math.sign(Ee)===Math.sign(Pe)&&(xe=!0),xe?(Wt=-Ee,Nt=ie,fe=Math.sqrt(J)):(Wt=ie,Nt=Ee,fe=Math.sqrt(J/2))}return new zt(Wt/fe,Nt/fe)}let j=[];for(let dt=0,_t=q.length,bt=_t-1,Wt=dt+1;dt<_t;dt++,bt++,Wt++)bt===_t&&(bt=0),Wt===_t&&(Wt=0),j[dt]=ot(q[dt],q[bt],q[Wt]);let it=[],lt,wt=j.concat();for(let dt=0,_t=I;dt<_t;dt++){let bt=D[dt];lt=[];for(let Wt=0,Nt=bt.length,fe=Nt-1,ie=Wt+1;Wt<Nt;Wt++,fe++,ie++)fe===Nt&&(fe=0),ie===Nt&&(ie=0),lt[Wt]=ot(bt[Wt],bt[fe],bt[ie]);it.push(lt),wt=wt.concat(lt)}let Zt;if(m===0)Zt=Cs.triangulateShape(q,D);else{let dt=[],_t=[];for(let bt=0;bt<m;bt++){let Wt=bt/m,Nt=d*Math.cos(Wt*Math.PI/2),fe=h*Math.sin(Wt*Math.PI/2)+_;for(let ie=0,Ee=q.length;ie<Ee;ie++){let Te=W(q[ie],j[ie],fe);$t(Te.x,Te.y,-Nt),Wt===0&&dt.push(Te)}for(let ie=0,Ee=I;ie<Ee;ie++){let Te=D[ie];lt=it[ie];let Pe=[];for(let J=0,Je=Te.length;J<Je;J++){let xe=W(Te[J],lt[J],fe);$t(xe.x,xe.y,-Nt),Wt===0&&Pe.push(xe)}Wt===0&&_t.push(Pe)}}Zt=Cs.triangulateShape(dt,_t)}let st=Zt.length,vt=h+_;for(let dt=0;dt<H;dt++){let _t=f?W(C[dt],wt[dt],vt):C[dt];S?(v.copy(A.normals[0]).multiplyScalar(_t.x),M.copy(A.binormals[0]).multiplyScalar(_t.y),b.copy(T[0]).add(v).add(M),$t(b.x,b.y,b.z)):$t(_t.x,_t.y,0)}for(let dt=1;dt<=u;dt++)for(let _t=0;_t<H;_t++){let bt=f?W(C[_t],wt[_t],vt):C[_t];S?(v.copy(A.normals[dt]).multiplyScalar(bt.x),M.copy(A.binormals[dt]).multiplyScalar(bt.y),b.copy(T[dt]).add(v).add(M),$t(b.x,b.y,b.z)):$t(bt.x,bt.y,p/u*dt)}for(let dt=m-1;dt>=0;dt--){let _t=dt/m,bt=d*Math.cos(_t*Math.PI/2),Wt=h*Math.sin(_t*Math.PI/2)+_;for(let Nt=0,fe=q.length;Nt<fe;Nt++){let ie=W(q[Nt],j[Nt],Wt);$t(ie.x,ie.y,p+bt)}for(let Nt=0,fe=D.length;Nt<fe;Nt++){let ie=D[Nt];lt=it[Nt];for(let Ee=0,Te=ie.length;Ee<Te;Ee++){let Pe=W(ie[Ee],lt[Ee],Wt);S?$t(Pe.x,Pe.y+T[u-1].y,T[u-1].x+bt):$t(Pe.x,Pe.y,p+bt)}}}St(),Xt();function St(){let dt=s.length/3;if(f){let _t=0,bt=H*_t;for(let Wt=0;Wt<st;Wt++){let Nt=Zt[Wt];re(Nt[2]+bt,Nt[1]+bt,Nt[0]+bt)}_t=u+m*2,bt=H*_t;for(let Wt=0;Wt<st;Wt++){let Nt=Zt[Wt];re(Nt[0]+bt,Nt[1]+bt,Nt[2]+bt)}}else{for(let _t=0;_t<st;_t++){let bt=Zt[_t];re(bt[2],bt[1],bt[0])}for(let _t=0;_t<st;_t++){let bt=Zt[_t];re(bt[0]+H*u,bt[1]+H*u,bt[2]+H*u)}}i.addGroup(dt,s.length/3-dt,0)}function Xt(){let dt=s.length/3,_t=0;pt(q,_t),_t+=q.length;for(let bt=0,Wt=D.length;bt<Wt;bt++){let Nt=D[bt];pt(Nt,_t),_t+=Nt.length}i.addGroup(dt,s.length/3-dt,1)}function pt(dt,_t){let bt=dt.length;for(;--bt>=0;){let Wt=bt,Nt=bt-1;Nt<0&&(Nt=dt.length-1);for(let fe=0,ie=u+m*2;fe<ie;fe++){let Ee=H*fe,Te=H*(fe+1),Pe=_t+Wt+Ee,J=_t+Nt+Ee,Je=_t+Nt+Te,xe=_t+Wt+Te;Qt(Pe,J,Je,xe)}}}function $t(dt,_t,bt){l.push(dt),l.push(_t),l.push(bt)}function re(dt,_t,bt){de(dt),de(_t),de(bt);let Wt=s.length/3,Nt=y.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);ge(Nt[0]),ge(Nt[1]),ge(Nt[2])}function Qt(dt,_t,bt,Wt){de(dt),de(_t),de(Wt),de(_t),de(bt),de(Wt);let Nt=s.length/3,fe=y.generateSideWallUV(i,s,Nt-6,Nt-3,Nt-2,Nt-1);ge(fe[0]),ge(fe[1]),ge(fe[3]),ge(fe[1]),ge(fe[2]),ge(fe[3])}function de(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function ge(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jc[s.type]().fromJSON(s)),new n(i,t.options)}},pm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new zt(r,o),new zt(a,l),new zt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],f=t[s*3],d=t[s*3+1],h=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new zt(o,1-l),new zt(c,1-p),new zt(f,1-h),new zt(_,1-x)]:[new zt(a,1-l),new zt(u,1-p),new zt(d,1-h),new zt(m,1-x)]}};function mm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ji=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,p=t/a,f=e/l,d=[],h=[],_=[],m=[];for(let x=0;x<u;x++){let y=x*f-o;for(let T=0;T<c;T++){let S=T*p-r;h.push(S,-y,0),_.push(0,0,1),m.push(T/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let T=y+c*x,S=y+c*(x+1),A=y+1+c*(x+1),M=y+1+c*x;d.push(T,S,M),d.push(S,A,M)}this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yo=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],p=new V,f=new V,d=[],h=[],_=[],m=[];for(let x=0;x<=i;x++){let y=[],T=x/i,S=o+T*a,A=t*Math.cos(S),M=Math.sqrt(t*t-A*A),v=0;x===0&&o===0?v=.5/e:x===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let N=b/e,C=s+N*r;p.x=-M*Math.cos(C),p.y=A,p.z=M*Math.sin(C),h.push(p.x,p.y,p.z),f.copy(p).normalize(),_.push(f.x,f.y,f.z),m.push(N+v,1-T),y.push(c++)}u.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let T=u[x][y+1],S=u[x][y],A=u[x+1][y],M=u[x+1][y+1];(x!==0||o>0)&&d.push(T,S,M),(x!==i-1||l<Math.PI)&&d.push(S,A,M)}this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ud(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ud(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var af={clone:Gs,merge:Rn},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xa=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function va(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,a=2*e-i;break;case $c:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=t,l=2*i-e;break;case $c:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,h=(i-e)/(s-e),_=h*h,m=_*h,x=-f*m+2*f*_-f*h,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*h+1,T=(-1-d)*m+(1.5+d)*_+.5*h,S=d*m-d*_;for(let A=0;A!==a;++A)r[A]=x*o[u+A]+y*o[c+A]+T*o[l+A]+S*o[p+A];return r}},Za=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),p=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*u;return r}},Ja=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$a=class extends us{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let h=(i-e)/(s-e),_=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*h;return r}let f=a*2,d=t-1;for(let h=0;h!==a;++h){let _=o[c+h],m=o[l+h],x=d*f+h*2,y=p[x],T=p[x+1],S=t*f+h*2,A=u[S],M=u[S+1],v=ym(i,e,y,A,s);r[h]=lf(v,_,T,M,m)}return r}};function lf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function _m(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ym(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=lf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=_m(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),va(t.settings)&&(i.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case Yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;va(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;va(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&c0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,d=p+i;for(let h=0;h!==i;++h){let _=e[p+h];if(_!==e[f+h]||_!==e[d+h]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=La;var ds=class extends Jn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=jr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Ka.prototype.ValueTypeName="color";var ja=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Jn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=jr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],h=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new el,nl=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=new V,ya=new In,wi=new V,Fs=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,ya,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(_a,ya,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new V,pd=new zt,md=new zt,Pn=class extends Fs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xr=class extends Fs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var sr=-90,rr=1,vr=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,f,d),t.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},il=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Mm=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",bm="[^"+Fh.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),wm=/(WCOD+)?/.source.replace("WCOD",bm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Am=new RegExp("^"+Sm+wm+Em+Tm+"$"),Rm=["material","materials","bones","map"],nh=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=nh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Vh=class Vh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var ih=Vh;function Bh(n,t,e,i){let s=Cm(i);switch(e){case Sh:return n*t;case ul:return n*t/s.components*s.byteLength;case dl:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case fl:return n*t*2/s.components*s.byteLength;case wh:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case pl:return n*t*4/s.components*s.byteLength;case wo:case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(n,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(t,8)/2;case _l:case yl:case bl:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Ro:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kl:case zl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Co:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(n){switch(n){case An:case _h:return{byteLength:1,components:1};case br:case yh:case Nn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case gi:case ll:case kn:return{byteLength:4,components:1};case Mh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function If(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Im(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,u);else{p.sort((d,h)=>d.start-h.start);let f=0;for(let d=1;d<p.length;d++){let h=p[f],_=p[d];_.start<=h.start+h.count+1?h.count=Math.max(h.count,_.start+_.count-h.start):(++f,p[f]=_)}p.length=f+1;for(let d=0,h=p.length;d<h;d++){let _=p[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform float backgroundBlurriness;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:km,batching_pars_vertex:zm,batching_vertex:Hm,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:$m,color_fragment:Km,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:bg,lights_toon_fragment:wg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:zg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Kg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:o1,premultiplied_alpha_fragment:a1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:h1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:x1,skinning_pars_vertex:v1,skinning_vertex:_1,skinnormal_vertex:y1,specularmap_fragment:M1,specularmap_pars_fragment:b1,tonemapping_fragment:S1,tonemapping_pars_fragment:w1,transmission_fragment:E1,transmission_pars_fragment:T1,uv_pars_fragment:A1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:P1,background_vert:I1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:N1,cube_vert:U1,cube_frag:F1,depth_vert:O1,depth_frag:B1,distance_vert:k1,distance_frag:z1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:W1,meshbasic_vert:X1,meshbasic_frag:q1,meshlambert_vert:Y1,meshlambert_frag:Z1,meshmatcap_vert:J1,meshmatcap_frag:$1,meshnormal_vert:K1,meshnormal_frag:j1,meshphong_vert:Q1,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},Yt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Pi={basic:{uniforms:Rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Rn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Rn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Rn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Rn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Rn([Yt.points,Yt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Rn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Rn([Yt.common,Yt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Rn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Rn([Yt.sprite,Yt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Rn([Yt.common,Yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Rn([Yt.lights,Yt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Pi.physical={uniforms:Rn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var ql={r:0,b:0,g:0},ux=new we,Lf=new Me;Lf.set(-1,0,0,0,1,0,0,0,1);function dx(n,t,e,i,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,u=null,p=0,f=null;function d(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let S=y.backgroundBlurriness>0;T=t.get(T,S)}return T}function h(y){let T=!1,S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,T){let S=d(T);S&&S.isCubeTexture?(c===void 0&&(c=new ke(new hs(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Gs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=Le.getTransfer(S.colorSpace)!==We,(u!==S||p!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ke(new Ji(2,2),new rn({name:"BackgroundMaterial",uniforms:Gs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Le.getTransfer(S.colorSpace)!==We,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(ql,Uh(n)),e.buffers.color.setClear(ql.r,ql.g,ql.b,T,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:h,addToRenderList:_,dispose:x}}function fx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,k,z,I,q){let W=!1,H=p(D,I,z,k);r!==H&&(r=H,c(r.object)),W=d(D,I,z,q),W&&h(D,I,z,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(D,k,z,I),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function p(D,k,z,I){let q=I.wireframe===!0,W=i[k.id];W===void 0&&(W={},i[k.id]=W);let H=D.isInstancedMesh===!0?D.id:0,ot=W[H];ot===void 0&&(ot={},W[H]=ot);let j=ot[z.id];j===void 0&&(j={},ot[z.id]=j);let it=j[q];return it===void 0&&(it=f(l()),j[q]=it),it}function f(D){let k=[],z=[],I=[];for(let q=0;q<e;q++)k[q]=0,z[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,k,z,I){let q=r.attributes,W=k.attributes,H=0,ot=z.getAttributes();for(let j in ot)if(ot[j].location>=0){let lt=q[j],wt=W[j];if(wt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),lt===void 0||lt.attribute!==wt||wt&&lt.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function h(D,k,z,I){let q={},W=k.attributes,H=0,ot=z.getAttributes();for(let j in ot)if(ot[j].location>=0){let lt=W[j];lt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor));let wt={};wt.attribute=lt,lt&&lt.data&&(wt.data=lt.data),q[j]=wt,H++}r.attributes=q,r.attributesNum=H,r.index=I}function _(){let D=r.newAttributes;for(let k=0,z=D.length;k<z;k++)D[k]=0}function m(D){x(D,0)}function x(D,k){let z=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;z[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),q[D]!==k&&(n.vertexAttribDivisor(D,k),q[D]=k)}function y(){let D=r.newAttributes,k=r.enabledAttributes;for(let z=0,I=k.length;z<I;z++)k[z]!==D[z]&&(n.disableVertexAttribArray(z),k[z]=0)}function T(D,k,z,I,q,W,H){H===!0?n.vertexAttribIPointer(D,k,z,q,W):n.vertexAttribPointer(D,k,z,I,q,W)}function S(D,k,z,I){_();let q=I.attributes,W=z.getAttributes(),H=k.defaultAttributeValues;for(let ot in W){let j=W[ot];if(j.location>=0){let it=q[ot];if(it===void 0&&(ot==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),ot==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),it!==void 0){let lt=it.normalized,wt=it.itemSize,Zt=t.get(it);if(Zt===void 0)continue;let st=Zt.buffer,vt=Zt.type,St=Zt.bytesPerElement,Xt=vt===n.INT||vt===n.UNSIGNED_INT||it.gpuType===ll;if(it.isInterleavedBufferAttribute){let pt=it.data,$t=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,re=it.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Qt=0;Qt<j.locationSize;Qt++)x(j.location+Qt,pt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Qt=0;Qt<j.locationSize;Qt++)m(j.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Qt=0;Qt<j.locationSize;Qt++)T(j.location+Qt,wt/j.locationSize,vt,lt,$t*St,(re+wt/j.locationSize*Qt)*St,Xt)}else{if(it.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)x(j.location+pt,it.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let pt=0;pt<j.locationSize;pt++)m(j.location+pt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let pt=0;pt<j.locationSize;pt++)T(j.location+pt,wt/j.locationSize,vt,lt,wt*St,wt/j.locationSize*pt*St,Xt)}}else if(H!==void 0){let lt=H[ot];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(j.location,lt);break;case 3:n.vertexAttrib3fv(j.location,lt);break;case 4:n.vertexAttrib4fv(j.location,lt);break;default:n.vertexAttrib1fv(j.location,lt)}}}}y()}function A(){N();for(let D in i){let k=i[D];for(let z in k){let I=k[z];for(let q in I){let W=I[q];for(let H in W)u(W[H].object),delete W[H];delete I[q]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let z in k){let I=k[z];for(let q in I){let W=I[q];for(let H in W)u(W[H].object),delete W[H];delete I[q]}}delete i[D.id]}function v(D){for(let k in i){let z=i[k];for(let I in z){let q=z[I];if(q[D.id]===void 0)continue;let W=q[D.id];for(let H in W)u(W[H].object),delete W[H];delete q[D.id]}}}function b(D){for(let k in i){let z=i[k],I=D.isInstancedMesh===!0?D.id:0,q=z[I];if(q!==void 0){for(let W in q){let H=q[W];for(let ot in H)u(H[ot].object),delete H[ot];delete q[W]}delete z[I],Object.keys(z).length===0&&delete i[k]}}}function N(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function px(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==$n&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==An&&v!==kn&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:A,samples:M}}function gx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pi,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||i!==0||s;return s=f,i=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,d){let h=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,x=n.get(p);if(!s||h===null||h.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,T=y*4,S=x.clippingState||null;l.value=S,S=u(h,f,T,d);for(let A=0;A!==T;++A)S[A]=e[A];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,f,d,h){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,h!==!0||m===null){let x=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,S=d;T!==_;++T,S+=4)o.copy(p[T]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Lo=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Os});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=Mn),new vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},hf=256,xx=3,vx=20,Df=256,Nf=16,_x=3,yx=new V,Mx=new Ue,Zl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new ke(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=yx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,h=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Mx));let m=new vr(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=h,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hf,Lh(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===Mr?this._setSize(t.image.length===0?hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),i=Math.log2(t)-xx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ks||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=Sx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-_x)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function uf(n,t,e){return new Lo(n,{minFilter:mi,generateMipmaps:t,type:Nn,colorSpace:Ps,depthBuffer:e})}function Do(n,t,e){return new rn({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Dn,blending:Os,depthTest:!1,depthWrite:!1})}function bx(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function Sx(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function wx(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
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
	`)}function df(){return Do("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(){return Do("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ex(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===rl||d===ol)if(t.has(f)){let h=t.get(f).texture;return a(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let _=new Lo(h.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,h=d===rl||d===ol,_=d===ks||d===Mr;if(h||_){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Zl(n)),m=h?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return h&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Zl(n)),m=h?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===rl?f.mapping=ks:d===ol&&(f.mapping=Mr),f}function l(f){let d=0,h=6;for(let _=0;_<h;_++)f[_]!==void 0&&d++;return d===h}function c(f){let d=f.target;d.removeEventListener("dispose",c);let h=t.get(d);h!==void 0&&(t.delete(d),h.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Tx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yr("WebGLRenderer: "+i+" extension not supported."),s}}}function Ax(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let _=r.get(h);_&&(t.remove(_),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(h){let _=h.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function p(h){let _=h.index,m=h.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?ro:so,S=new T(Math.ceil(y/3)*6,1),A=S.array;if(_!==null){let v=_.array;x=_.version;for(let b=0,N=0;b<y;b+=3){let C=v[b+0],D=v[b+1],k=v[b+2];A[N++]=C,A[N++]=D,A[N++]=D,A[N++]=k,A[N++]=k,A[N++]=C}}else{x=m.version;for(let v=0,b=0;v<y;v+=3){let N=v+0,C=v+1,D=v+2;A[b++]=N,A[b++]=C,A[b++]=C,A[b++]=D,A[b++]=D,A[b++]=N}}S.version=x;let M=r.get(h);M&&t.remove(M),r.set(h,S)}function f(h){let _=r.get(h);if(_){let m=h.index;m!==null&&_.version<m.version&&p(h)}else p(h);return r.get(h)}function d(){for(let h in s){let _=s[h].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Rx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,p*o,d),e.update(f,i,d))}function u(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Cx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:pe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Px(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==p){let N=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,h=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;d===!0&&(T=1),h===!0&&(T=2),_===!0&&(T=3);let S=a.attributes.position.count*T,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*A*4*p),v=new no(M,S,A,p);v.type=kn,v.needsUpdate=!0;let b=T*4;for(let C=0;C<p;C++){let D=m[C],k=x[C],z=y[C],I=S*A*4*C;for(let q=0;q<D.count;q++){let W=q*b;d===!0&&(s.fromBufferAttribute(D,q),M[I+W+0]=s.x,M[I+W+1]=s.y,M[I+W+2]=s.z,M[I+W+3]=0),h===!0&&(s.fromBufferAttribute(k,q),M[I+W+4]=s.x,M[I+W+5]=s.y,M[I+W+6]=s.z,M[I+W+7]=0),_===!0&&(s.fromBufferAttribute(z,q),M[I+W+8]=s.x,M[I+W+9]=s.y,M[I+W+10]=s.z,M[I+W+11]=z.itemSize===4?s.w:1)}}f={count:p,texture:v,size:new zt(S,A)},i.set(a,f),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let h=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ix(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Lx={[uh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function Dx(n,t,e,i,s,r){let o=new fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new tn;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ke(u,p),d=new xr(-1,1,1,-1,0,1),h=null,_=null,m=!1,x,y=null,T=[],S=!1;this.setSize=function(A,M){o.setSize(A,M),a!==null&&a.setSize(A,M),l!==null&&l.setSize(A,M);for(let v=0;v<T.length;v++){let b=T[v];b.setSize&&b.setSize(A,M)}},this.setEffects=function(A){T=A,S=T.length>0&&T[0].isRenderPass===!0;let M=o.width,v=o.height;T.length>0&&a===null&&(a=new fn(M,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(M,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(N=>N.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zi(M,v),r===!0&&(c.format=$i,c.type=zs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let N=0;N<T.length;N++){let C=T[N];C.setSize&&C.setSize(M,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,M){if(m||A.toneMapping===Ri&&T.length===0)return!1;if(y=M,M!==null){let v=M.width,b=M.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return S===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=Ri,!0},this.hasRenderPass=function(){return S},this.end=function(A,M){A.toneMapping=x,m=!0;let v=o,b=a;for(let N=0;N<T.length;N++){let C=T[N];C.enabled!==!1&&(C.render(A,b,v,M),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(h!==A.outputColorSpace||_!==A.toneMapping){h=A.outputColorSpace,_=A.toneMapping,p.defines={},Le.getTransfer(h)===We&&(p.defines.SRGB_TRANSFER="");let N=Lx[_];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(y),A.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var Uf=new Bn,Ff=new Zi(1,1),Of=new lo(1),Bf=new no,kf=new Ua,zf=new ao,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function Er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $l(n,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function Bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;vf.set(i),n.uniformMatrix2fv(this.addr,!1,vf),mn(e,i)}}function kx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),mn(e,i)}}function zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;gf.set(i),n.uniformMatrix4fv(this.addr,!1,gf),mn(e,i)}}function Hx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function Xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function Kl(n){return n.version===0&&(n.compareFunction=Rh,n.needsUpdate=!0),n}function Jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kl(Ff):r=Uf,e.setTexture2D(t||r,s)}function $x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kf,s)}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kl(Of):r=zf,e.setTextureCube(t||r,s)}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bf,s)}function Qx(n){switch(n){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return jx}}function tv(n,t){n.uniform1fv(this.addr,t)}function ev(n,t){let e=Er(t,this.size,2);n.uniform2fv(this.addr,e)}function nv(n,t){let e=Er(t,this.size,3);n.uniform3fv(this.addr,e)}function iv(n,t){let e=Er(t,this.size,4);n.uniform4fv(this.addr,e)}function sv(n,t){let e=Er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rv(n,t){let e=Er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ov(n,t){let e=Er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function av(n,t){n.uniform1iv(this.addr,t)}function lv(n,t){n.uniform2iv(this.addr,t)}function cv(n,t){n.uniform3iv(this.addr,t)}function hv(n,t){n.uniform4iv(this.addr,t)}function uv(n,t){n.uniform1uiv(this.addr,t)}function dv(n,t){n.uniform2uiv(this.addr,t)}function fv(n,t){n.uniform3uiv(this.addr,t)}function pv(n,t){n.uniform4uiv(this.addr,t)}function mv(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Kl(Ff):o=Uf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function gv(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kf,r[o])}function xv(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Kl(Of):o=zf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function vv(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function _v(n){switch(n){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}var qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qx(e.type)}},Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_v(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function _f(n,t){n.seq.push(t),n.map[t.id]=t}function yv(n,t,e){let i=n.name,s=i.length;for(Wh.lastIndex=0;;){let r=Wh.exec(i),o=Wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_f(e,c===void 0?new qh(a,n,t):new Yh(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Zh(a),_f(e,p)),e=p}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);yv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function yf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Mv=37297,bv=0;function Sv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Mf=new Me;function wv(n){Le._getMatrix(Mf,Le.workingColorSpace,n);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case Qr:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sv(n.getShaderSource(t),a)}else return r}function Ev(n,t){let e=wv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tv={[uh]:"Linear",[dh]:"Reinhard",[fh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[xh]:"Neutral",[mh]:"Custom"};function Av(n,t){let e=Tv[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new V;function Rv(){Le.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Pv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Iv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Io(n){return n!==""}function Sf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(Lv,Dv)}function Dv(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(n){return n.replace(Nv,Uv)}function Uv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Fv={[bo]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Ov(n){return Fv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bv={[Mr]:"ENVMAP_MODE_REFRACTION"};function kv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zv={[hh]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function Hv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zv[n.combine]||"ENVMAP_BLENDING_NONE"}function Gv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ov(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kv(e),p=Hv(e),f=Cv(e),d=Pv(r),h=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Io).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(_=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=Jh(o),o=Sf(o,e),o=wf(o,e),a=Jh(a),a=Sf(a,e),a=wf(a,e),o=Ef(o),a=Ef(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,T=x+m+a,S=yf(s,s.VERTEX_SHADER,y),A=yf(s,s.FRAGMENT_SHADER,T);s.attachShader(h,S),s.attachShader(h,A),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function M(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(h)||"",k=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(A)||"",I=D.trim(),q=k.trim(),W=z.trim(),H=!0,ot=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,h,S,A);else{let j=bf(s,S,"vertex"),it=bf(s,A,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+it)}else I!==""?ue("WebGLProgram: Program Info Log:",I):(q===""||W==="")&&(ot=!1);ot&&(C.diagnostics={runnable:H,programLog:I,vertexShader:{log:q,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(A),v=new wr(s,h),b=Iv(s,h)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(h,Mv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=A,this}var Vv=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kh(t),e.set(t,i)),i}},Kh=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};function Wv(n){return n===ms||n===Ro||n===Co}function Xv(n,t,e,i,s,r){let o=new io,a=new $h,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,b,N,C,D,k){let z=C.fog,I=D.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||q,W),ot=f[v.type],j=i.precision;v.precision!==null&&(j=i.getMaxPrecision(v.precision),j!==v.precision&&ue("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let it=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=it!==void 0?it.length:0,wt=0;I.morphAttributes.position!==void 0&&(wt=1),I.morphAttributes.normal!==void 0&&(wt=2),I.morphAttributes.color!==void 0&&(wt=3);let Zt,st,vt,St;if(ot){let Ht=Pi[ot];Zt=Ht.vertexShader,st=Ht.fragmentShader}else{Zt=v.vertexShader,st=v.fragmentShader;let Ht=a.getVertexShaderStage(v),Oe=a.getFragmentShaderStage(v);a.update(v,Ht,Oe),vt=Ht.id,St=Oe.id}let Xt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),$t=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,Qt=!!v.map,de=!!v.matcap,ge=!!H,dt=ge&&H.isPMREMTexture===!0,_t=!!v.aoMap,bt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,Nt=!!v.normalMap,fe=!!v.displacementMap,ie=!!v.emissiveMap,Ee=!!v.metalnessMap,Te=!!v.roughnessMap,Pe=v.anisotropy>0,J=v.clearcoat>0,Je=v.diffuseRoughness>0,xe=v.dispersion>0,Ie=v.retroreflectivity>0,Et=v.iridescence>0,$e=v.sheen>0,oe=v.transmission>0,he=Pe&&!!v.anisotropyMap,L=J&&!!v.clearcoatMap,E=J&&!!v.clearcoatNormalMap,tt=J&&!!v.clearcoatRoughnessMap,yt=Je&&!!v.diffuseRoughnessMap,mt=Et&&!!v.iridescenceMap,Rt=Et&&!!v.iridescenceThicknessMap,Ot=$e&&!!v.sheenColorMap,ht=$e&&!!v.sheenRoughnessMap,ut=!!v.specularMap,Lt=!!v.specularColorMap,B=!!v.specularIntensityMap,ft=oe&&!!v.transmissionMap,at=oe&&!!v.thicknessMap,Pt=!!v.gradientMap,Tt=!!v.alphaMap,Ct=v.alphaTest>0,te=!!v.alphaHash,Se=!!v.extensions,Mt=Ri;v.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Gt=dt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ve={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:Zt,fragmentShader:st,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:$t,instancingColor:$t&&D.instanceColor!==null,instancingMorph:$t&&D.morphTexture!==null,outputColorSpace:Xt===null?n.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:de,envMap:ge,envMapMode:ge&&H.mapping,envMapPMREM:dt,envMapMaxLod:dt?Gt.length-1:null,envMapSize:dt?Gt[0].width:null,aoMap:_t,lightMap:bt,bumpMap:Wt,normalMap:Nt,displacementMap:fe,emissiveMap:ie,normalMapObjectSpace:Nt&&v.normalMapType===Hd,normalMapTangentSpace:Nt&&v.normalMapType===Eh,packedNormalMap:Nt&&v.normalMapType===Eh&&Wv(v.normalMap.format),metalnessMap:Ee,roughnessMap:Te,anisotropy:Pe,anisotropyMap:he,clearcoat:J,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:tt,diffuseRoughness:Je,diffuseRoughnessMap:yt,dispersion:xe,retroreflection:Ie,iridescence:Et,iridescenceMap:mt,iridescenceThicknessMap:Rt,sheen:$e,sheenColorMap:Ot,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Lt,specularIntensityMap:B,transmission:oe,transmissionMap:ft,thicknessMap:at,gradientMap:Pt,opaque:v.transparent===!1&&v.blending===yr&&v.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ct,alphaHash:te,combine:v.combine,mapUv:Qt&&d(v.map.channel),aoMapUv:_t&&d(v.aoMap.channel),lightMapUv:bt&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:Nt&&d(v.normalMap.channel),displacementMapUv:fe&&d(v.displacementMap.channel),emissiveMapUv:ie&&d(v.emissiveMap.channel),metalnessMapUv:Ee&&d(v.metalnessMap.channel),roughnessMapUv:Te&&d(v.roughnessMap.channel),anisotropyMapUv:he&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(v.sheenRoughnessMap.channel),specularMapUv:ut&&d(v.specularMap.channel),specularColorMapUv:Lt&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:ft&&d(v.transmissionMap.channel),thicknessMapUv:at&&d(v.thicknessMap.channel),alphaMapUv:Tt&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Nt||Pe),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Qt||Tt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Nt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Le.getTransfer(v.map.colorSpace)===We,decodeVideoTextureEmissive:ie&&v.emissiveMap.isVideoTexture===!0&&Le.getTransfer(v.emissiveMap.colorSpace)===We,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bn,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)b.push(N),b.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(b,v),x(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=f[v.type],N;if(b){let C=Pi[b];N=af.clone(C.uniforms)}else N=v.uniforms;return N}function T(v,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new Gv(n,b,v,s),c.push(N),u.set(b,N)),N}function S(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function M(){a.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:M}}function qv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Af(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,h,_,m,x){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:h,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=h,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),t++,y}function l(f,d,h,_,m,x,y){y.reversedDepth===!0&&(m=-m);let T=a(f,d,h,_,m,x);h.transmission>0?i.push(T):h.transparent===!0?s.push(T):e.push(T)}function c(f,d,h,_,m,x){let y=a(f,d,h,_,m,x);h.transmission>0?i.unshift(y):h.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||Yv),i.length>1&&i.sort(d||Af),s.length>1&&s.sort(d||Af)}function p(){for(let f=t,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function Zv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Rf,n.set(i,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ue};break;case"SpotLight":e={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":e={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function $v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Kv=0;function jv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qv(n){let t=new Jv,e=$v(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new we,o=new we;function a(c){let u=0,p=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,h=0,_=0,m=0,x=0,y=0,T=0,S=0,A=0,M=0,v=0,b=0,N=0,C=0;c.sort(jv);for(let k=0,z=c.length;k<z;k++){let I=c[k],q=I.color,W=I.intensity,H=I.distance,ot=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?ot=I.shadow.map.texture:ot=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=q.r*W,p+=q.g*W,f+=q.b*W;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],W);C++}else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[h]=lt,i.sunShadowMap[h]=ot;let wt=it.getViewportCount();for(let Zt=0;Zt<wt;Zt++)i.sunShadowMatrix[_+Zt]=it.getMatrix(Zt),i.sunShadowCascade[_+Zt]=it._cascadeData[Zt];_+=wt,h++}i.sun[d]=j,d++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize=it.mapSize,i.directionalShadow[m]=lt,i.directionalShadowMap[m]=ot,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(q).multiplyScalar(W),j.distance=H,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[y]=j;let it=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,it.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[y]=it.matrix,I.castShadow){let lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize=it.mapSize,i.spotShadow[y]=lt,i.spotShadowMap[y]=ot,v++}y++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(q).multiplyScalar(W),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=j,T++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let it=I.shadow,lt=e.get(I);lt.shadowIntensity=it.intensity,lt.shadowBias=it.bias,lt.shadowNormalBias=it.normalBias,lt.shadowRadius=it.radius,lt.shadowMapSize=it.mapSize,lt.shadowCameraNear=it.camera.near,lt.shadowCameraFar=it.camera.far,i.pointShadow[x]=lt,i.pointShadowMap[x]=ot,i.pointShadowMatrix[x]=I.shadow.matrix,M++}i.point[x]=j,x++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(W),j.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[S]=j,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==x||D.spotLength!==y||D.rectAreaLength!==T||D.hemiLength!==S||D.numSunShadows!==h||D.numDirectionalShadows!==A||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=T,i.point.length=x,i.hemi.length=S,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=C,D.sunLength=d,D.directionalLength=m,D.pointLength=x,D.spotLength=y,D.rectAreaLength=T,D.hemiLength=S,D.numSunShadows=h,D.numDirectionalShadows=A,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,i.version=Kv++)}function l(c,u){let p=0,f=0,d=0,h=0,_=0,m=0,x=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let S=c[y];if(S.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),p++}else if(S.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(S.isSpotLight){let A=i.spot[h];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),h++}else if(S.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function Cf(n){let t=new Qv(n),e=[],i=[],s=[];function r(p){u.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cf(n),t.set(s,[a])):r>=o.length?(a=new Cf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],s_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Pf=new we,Po=new V,Xh=new V;function r_(n,t,e){let i=new Ls,s=new zt,r=new zt,o=new Qe,a=new Xa,l=new qa,c={},u=e.maxTextureSize,p={[ps]:Dn,[Dn]:ps,[bn]:bn},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let h=new tn;h.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ke(h,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let x=this.type;this.render=function(M,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===vd&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Os),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=x!==this.type;z&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=M.length;I<q;I++){let W=M[I],H=W.shadow;if(H===void 0){ue("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ot=H.getFrameExtents();s.multiply(ot),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===_r){if(W.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(s.x,s.y,{format:ms,type:Nn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Zi(s.x,s.y,kn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Xi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ke,H.map.depthTexture.magFilter=Ke}else W.isPointLight?(H.map=new Lo(s.x),H.map.depthTexture=new lo(s.x,gi)):(H.map=new fn(s.x,s.y),H.map.depthTexture=new Zi(s.x,s.y,gi)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Xi,this.type===bo?(H.map.depthTexture.compareFunction=j?Ah:Th,H.map.depthTexture.minFilter=Mn,H.map.depthTexture.magFilter=Mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ke,H.map.depthTexture.magFilter=Ke);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,b);let lt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let wt=0;wt<it;wt++){let Zt=H.getCamera(wt);if(W.isPointLight){let st=H.camera,vt=H.matrix,St=W.distance||st.far;St!==st.far&&(st.far=St,st.updateProjectionMatrix()),Po.setFromMatrixPosition(W.matrixWorld),st.position.copy(Po),Xh.copy(st.position),Xh.add(i_[wt]),st.up.copy(s_[wt]),st.lookAt(Xh),st.updateMatrixWorld(),vt.makeTranslation(-Po.x,-Po.y,-Po.z),Pf.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Pf,st.coordinateSystem,st.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(H.map),n.clear());let st=H.getViewport(wt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),k.viewport(o)}i=H.getFrustum(wt),S(v,b,Zt,W,lt,this.type)}H.isPointLightShadow!==!0&&this.type===_r&&y(H,b),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(N,C,D)};function y(M,v){let b=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new fn(s.x,s.y,{format:ms,type:Nn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,b,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,b,d,_,null)}function T(M,v,b,N){let C=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=C.uuid,z=v.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let q=I[z];q===void 0&&(q=C.clone(),I[z]=q,v.addEventListener("dispose",A)),C=q}if(C.visible=v.visible,C.wireframe=v.wireframe,N===_r?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=b}return C}function S(M,v,b,N,C,D){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===_r)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let I=t.update(M),q=M.material;if(Array.isArray(q)){let W=I.groups;for(let H=0,ot=W.length;H<ot;H++){let j=W[H],it=q[j.materialIndex];if(it&&it.visible){let lt=T(M,it,N,D);M.onBeforeShadow(n,M,v,b,I,lt,j),n.renderBufferDirect(b,null,I,lt,M,j),M.onAfterShadow(n,M,v,b,I,lt,j)}}}else if(q.visible){let W=T(M,q,N,D);M.onBeforeShadow(n,M,v,b,I,W,null),n.renderBufferDirect(b,null,I,W,M,null),M.onAfterShadow(n,M,v,b,I,W,null)}}let z=M.children;for(let I=0,q=z.length;I<q;I++)S(z[I],v,b,N,C,D)}function A(M){M.target.removeEventListener("dispose",A);for(let b in c){let N=c[b],C=M.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function o_(n,t){function e(){let B=!1,ft=new Qe,at=null,Pt=new Qe(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!B&&(n.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,Ct,te,Se,Mt){Mt===!0&&(Tt*=Se,Ct*=Se,te*=Se),ft.set(Tt,Ct,te,Se),Pt.equals(ft)===!1&&(n.clearColor(Tt,Ct,te,Se),Pt.copy(ft))},reset:function(){B=!1,at=null,Pt.set(-1,0,0,0)}}}function i(){let B=!1,ft=!1,at=null,Pt=null,Tt=null;return{setReversed:function(Ct){if(ft!==Ct){let te=t.get("EXT_clip_control");Ct?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ft=Ct;let Se=Tt;Tt=null,this.setClear(Se)}},getReversed:function(){return ft},setTest:function(Ct){Ct?pt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!B&&(n.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(ft&&(Ct=jd[Ct]),Pt!==Ct){switch(Ct){case Sa:n.depthFunc(n.NEVER);break;case wa:n.depthFunc(n.ALWAYS);break;case Ea:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Ta:n.depthFunc(n.EQUAL);break;case Aa:n.depthFunc(n.GEQUAL);break;case Ra:n.depthFunc(n.GREATER);break;case Ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=Ct}},setLocked:function(Ct){B=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,ft&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){B=!1,at=null,Pt=null,Tt=null,ft=!1}}}function s(){let B=!1,ft=null,at=null,Pt=null,Tt=null,Ct=null,te=null,Se=null,Mt=null;return{setTest:function(Gt){B||(Gt?pt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Gt){ft!==Gt&&!B&&(n.stencilMask(Gt),ft=Gt)},setFunc:function(Gt,ve,Ht){(at!==Gt||Pt!==ve||Tt!==Ht)&&(n.stencilFunc(Gt,ve,Ht),at=Gt,Pt=ve,Tt=Ht)},setOp:function(Gt,ve,Ht){(Ct!==Gt||te!==ve||Se!==Ht)&&(n.stencilOp(Gt,ve,Ht),Ct=Gt,te=ve,Se=Ht)},setLocked:function(Gt){B=Gt},setClear:function(Gt){Mt!==Gt&&(n.clearStencil(Gt),Mt=Gt)},reset:function(){B=!1,ft=null,at=null,Pt=null,Tt=null,Ct=null,te=null,Se=null,Mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},p={},f={},d=new WeakMap,h=[],_=null,m=!1,x=null,y=null,T=null,S=null,A=null,M=null,v=null,b=new Ue(0,0,0),N=0,C=!1,D=null,k=null,z=null,I=null,q=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ot=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ot>=2);let it=null,lt={},wt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),st=new Qe().fromArray(wt),vt=new Qe().fromArray(Zt);function St(B,ft,at,Pt){let Tt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(B,Ct),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<at;te++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(ft+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ct}let Xt={};Xt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Xt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(ar),Wt(!1),Nt(sh),pt(n.CULL_FACE),_t(Os);function pt(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function $t(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function re(B,ft){return f[B]!==ft?(n.bindFramebuffer(B,ft),f[B]=ft,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Qt(B,ft){let at=h,Pt=!1;if(B){at=d.get(ft),at===void 0&&(at=[],d.set(ft,at));let Tt=B.textures;if(at.length!==Tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,te=Tt.length;Ct<te;Ct++)at[Ct]=n.COLOR_ATTACHMENT0+Ct;at.length=Tt.length,Pt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(at)}function de(B){return _!==B?(n.useProgram(B),_=B,!0):!1}let ge={[Bs]:n.FUNC_ADD,[yd]:n.FUNC_SUBTRACT,[Md]:n.FUNC_REVERSE_SUBTRACT};ge[bd]=n.MIN,ge[Sd]=n.MAX;let dt={[wd]:n.ZERO,[Ed]:n.ONE,[Td]:n.SRC_COLOR,[lh]:n.SRC_ALPHA,[Ld]:n.SRC_ALPHA_SATURATE,[Pd]:n.DST_COLOR,[Rd]:n.DST_ALPHA,[Ad]:n.ONE_MINUS_SRC_COLOR,[ch]:n.ONE_MINUS_SRC_ALPHA,[Id]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Nd]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[Fd]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(B,ft,at,Pt,Tt,Ct,te,Se,Mt,Gt){if(B===Os){m===!0&&($t(n.BLEND),m=!1);return}if(m===!1&&(pt(n.BLEND),m=!0),B!==_d){if(B!==x||Gt!==C){if((y!==Bs||A!==Bs)&&(n.blendEquation(n.FUNC_ADD),y=Bs,A=Bs),Gt)switch(B){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFunc(n.ONE,n.ONE);break;case oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",B);break}else switch(B){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oh:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",B);break}T=null,S=null,M=null,v=null,b.set(0,0,0),N=0,x=B,C=Gt}return}Tt=Tt||ft,Ct=Ct||at,te=te||Pt,(ft!==y||Tt!==A)&&(n.blendEquationSeparate(ge[ft],ge[Tt]),y=ft,A=Tt),(at!==T||Pt!==S||Ct!==M||te!==v)&&(n.blendFuncSeparate(dt[at],dt[Pt],dt[Ct],dt[te]),T=at,S=Pt,M=Ct,v=te),(Se.equals(b)===!1||Mt!==N)&&(n.blendColor(Se.r,Se.g,Se.b,Mt),b.copy(Se),N=Mt),x=B,C=!1}function bt(B,ft){B.side===bn?$t(n.CULL_FACE):pt(n.CULL_FACE);let at=B.side===Dn;ft&&(at=!at),Wt(at),B.blending===yr&&B.transparent===!1?_t(Os):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pt=B.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){D!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),D=B)}function Nt(B){B!==gd?(pt(n.CULL_FACE),B!==k&&(B===sh?n.cullFace(n.BACK):B===xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),k=B}function fe(B){B!==z&&(H&&n.lineWidth(B),z=B)}function ie(B,ft,at){B?(pt(n.POLYGON_OFFSET_FILL),(I!==ft||q!==at)&&(I=ft,q=at,o.getReversed()&&(ft=-ft,at=-at),n.polygonOffset(ft,at))):$t(n.POLYGON_OFFSET_FILL)}function Ee(B){B?pt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function Te(B){B===void 0&&(B=n.TEXTURE0+W-1),it!==B&&(n.activeTexture(B),it=B)}function Pe(B,ft,at){at===void 0&&(it===null?at=n.TEXTURE0+W-1:at=it);let Pt=lt[at];Pt===void 0&&(Pt={type:void 0,texture:void 0},lt[at]=Pt),(Pt.type!==B||Pt.texture!==ft)&&(it!==at&&(n.activeTexture(at),it=at),n.bindTexture(B,ft||Xt[B]),Pt.type=B,Pt.texture=ft)}function J(){let B=lt[it];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Je(){try{n.compressedTexImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function Et(){try{n.texSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function he(){try{n.texStorage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function L(){try{n.texStorage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function E(){try{n.texImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function tt(){try{n.texImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function yt(B){return p[B]!==void 0?p[B]:n.getParameter(B)}function mt(B,ft){p[B]!==ft&&(n.pixelStorei(B,ft),p[B]=ft)}function Rt(B){st.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function Ot(B){vt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function ht(B,ft){let at=c.get(ft);at===void 0&&(at=new WeakMap,c.set(ft,at));let Pt=at.get(B);Pt===void 0&&(Pt=n.getUniformBlockIndex(ft,B.name),n.uniformBlockBinding(ft,Pt,Pt),at.set(B,Pt))}function ut(B,ft,at){let Tt=c.get(ft).get(B);l[Tt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,at),l[Tt]=at)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},it=null,lt={},f={},l={},d=new WeakMap,h=[],_=null,m=!1,x=null,y=null,T=null,S=null,A=null,M=null,v=null,b=new Ue(0,0,0),N=0,C=!1,D=null,k=null,z=null,I=null,q=null,st.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:$t,bindFramebuffer:re,drawBuffers:Qt,useProgram:de,setBlending:_t,setMaterial:bt,setFlipSided:Wt,setCullFace:Nt,setLineWidth:fe,setPolygonOffset:ie,setScissorTest:Ee,activeTexture:Te,bindTexture:Pe,unbindTexture:J,compressedTexImage2D:Je,compressedTexImage3D:xe,texImage2D:E,texImage3D:tt,pixelStorei:mt,getParameter:yt,updateUBOMapping:ht,uniformBlockBinding:ut,texStorage2D:he,texStorage3D:L,texSubImage2D:Ie,texSubImage3D:Et,compressedTexSubImage2D:$e,compressedTexSubImage3D:oe,scissor:Rt,viewport:Ot,reset:Lt}}function a_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap,p=new Set,f,d=new WeakMap,h=new Set,_=new FinalizationRegistry(L=>h.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,E){return m?new OffscreenCanvas(L,E):eo("canvas")}function y(L,E,tt){let yt=1,mt=he(L);if((mt.width>tt||mt.height>tt)&&(yt=tt/Math.max(mt.width,mt.height)),yt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Rt=Math.floor(yt*mt.width),Ot=Math.floor(yt*mt.height);f===void 0&&(f=x(Rt,Ot));let ht=E?x(Rt,Ot):f;return ht.width=Rt,ht.height=Ot,ht.getContext("2d").drawImage(L,0,0,Rt,Ot),ue("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Rt+"x"+Ot+")."),ht}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function T(L){return L.generateMipmaps}function S(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,E,tt,yt,mt,Rt=!1){if(L!==null){if(n[L]!==void 0)return n[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;yt&&(Ot=t.get("EXT_texture_norm16"),Ot||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=E;if(E===n.RED&&(tt===n.FLOAT&&(ht=n.R32F),tt===n.HALF_FLOAT&&(ht=n.R16F),tt===n.UNSIGNED_BYTE&&(ht=n.R8),tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.R16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.R16_SNORM_EXT)),E===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.R8UI),tt===n.UNSIGNED_SHORT&&(ht=n.R16UI),tt===n.UNSIGNED_INT&&(ht=n.R32UI),tt===n.BYTE&&(ht=n.R8I),tt===n.SHORT&&(ht=n.R16I),tt===n.INT&&(ht=n.R32I)),E===n.RG&&(tt===n.FLOAT&&(ht=n.RG32F),tt===n.HALF_FLOAT&&(ht=n.RG16F),tt===n.UNSIGNED_BYTE&&(ht=n.RG8),tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.RG16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RG8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RG16UI),tt===n.UNSIGNED_INT&&(ht=n.RG32UI),tt===n.BYTE&&(ht=n.RG8I),tt===n.SHORT&&(ht=n.RG16I),tt===n.INT&&(ht=n.RG32I)),E===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),tt===n.UNSIGNED_INT&&(ht=n.RGB32UI),tt===n.BYTE&&(ht=n.RGB8I),tt===n.SHORT&&(ht=n.RGB16I),tt===n.INT&&(ht=n.RGB32I)),E===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),tt===n.UNSIGNED_INT&&(ht=n.RGBA32UI),tt===n.BYTE&&(ht=n.RGBA8I),tt===n.SHORT&&(ht=n.RGBA16I),tt===n.INT&&(ht=n.RGBA32I)),E===n.RGB&&(tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGB16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),E===n.RGBA){let ut=Rt?Qr:Le.getTransfer(mt);tt===n.FLOAT&&(ht=n.RGBA32F),tt===n.HALF_FLOAT&&(ht=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(ht=ut===We?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGBA16_EXT),tt===n.SHORT&&Ot&&(ht=Ot.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(L,E){let tt;return L?E===null||E===gi||E===zs?tt=n.DEPTH24_STENCIL8:E===kn?tt=n.DEPTH32F_STENCIL8:E===br&&(tt=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gi||E===zs?tt=n.DEPTH_COMPONENT24:E===kn?tt=n.DEPTH_COMPONENT32F:E===br&&(tt=n.DEPTH_COMPONENT16),tt}function b(L,E){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function N(L){let E=new WeakRef(L);i.get(L).__ref=E,h.add(E),_.register(L,E,E)}function C(L){let E=i.get(L).__ref;E!==void 0&&(h.delete(E),_.unregister(E))}function D(L){z(L.target)}function k(L){I(L.target)}function z(L){L.removeEventListener("dispose",D),C(L),W(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&p.delete(L)}function I(L){L.removeEventListener("dispose",k),C(L),ot(L)}function q(){for(let L of h){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):z(E))}h.clear(),p.clear()}function W(L){let E=i.get(L);if(E.__webglInit===void 0)return;let tt=L.source,yt=d.get(tt);if(yt){let mt=yt[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&H(L),Object.keys(yt).length===0&&d.delete(tt)}i.remove(L)}function H(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let tt=L.source,yt=d.get(tt);delete yt[E.__cacheKey],o.memory.textures--}function ot(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let tt=L.depthTexture;if(tt&&tt.renderTarget===L&&z(tt),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let Rt=0;Rt<E.__webglFramebuffer[mt].length;Rt++)n.deleteFramebuffer(E.__webglFramebuffer[mt][Rt]);else n.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)n.deleteFramebuffer(E.__webglFramebuffer[mt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let yt=L.textures;for(let mt=0,Rt=yt.length;mt<Rt;mt++){let Ot=i.get(yt[mt]);Ot.__webglTexture&&(n.deleteTexture(Ot.__webglTexture),o.memory.textures--),i.remove(yt[mt])}i.remove(L)}let j=0;function it(){j=0}function lt(){return j}function wt(L){j=L}function Zt(){let L=j;return L>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,L}function st(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function vt(L,E){let tt=i.get(L);if(L.isVideoTexture&&$e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&tt.__version!==L.version){let yt=L.image;if(yt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(tt,L,E);return}}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+E)}function St(L,E){let tt=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){bt(tt,L,E);return}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+E)}function Xt(L,E){let tt=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){bt(tt,L,E);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+E)}function pt(L,E){let tt=i.get(L);if(L.version>0&&tt.__version!==L.version){Wt(tt,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+E)}let $t={[Pa]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Ia]:n.MIRRORED_REPEAT},re={[Ke]:n.NEAREST,[kd]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Qt={[Vd]:n.NEVER,[Rh]:n.ALWAYS,[Wd]:n.LESS,[Th]:n.LEQUAL,[Xd]:n.EQUAL,[Ah]:n.GEQUAL,[qd]:n.GREATER,[Yd]:n.NOTEQUAL};function de(L,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===al||E.magFilter===So||E.magFilter===mi||E.minFilter===Mn||E.minFilter===al||E.minFilter===So||E.minFilter===mi)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,$t[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,$t[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,$t[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,re[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==So&&E.minFilter!==mi||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ge(L,E){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",D),N(E));let yt=E.source,mt=d.get(yt);mt===void 0&&(mt={},d.set(yt,mt));let Rt=st(E);if(Rt!==L.__cacheKey){mt[Rt]===void 0&&(mt[Rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),mt[Rt].usedTimes++;let Ot=mt[L.__cacheKey];Ot!==void 0&&(mt[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&H(E)),L.__cacheKey=Rt,L.__webglTexture=mt[Rt].texture}return tt}function dt(L,E,tt){return Math.floor(Math.floor(L/tt)/E)}function _t(L,E,tt,yt){let Rt=L.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,tt,yt,E.data);else{Rt.sort((B,ft)=>B.start-ft.start);let Ot=0;for(let B=1;B<Rt.length;B++){let ft=Rt[Ot],at=Rt[B],Pt=ft.start+ft.count,Tt=dt(at.start,E.width,4),Ct=dt(ft.start,E.width,4);at.start<=Pt+1&&Tt===Ct&&dt(at.start+at.count-1,E.width,4)===Tt?ft.count=Math.max(ft.count,at.start+at.count-ft.start):(++Ot,Rt[Ot]=at)}Rt.length=Ot+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let B=0,ft=Rt.length;B<ft;B++){let at=Rt[B],Pt=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),Ct=Pt%E.width,te=Math.floor(Pt/E.width),Se=Tt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,te),e.texSubImage2D(n.TEXTURE_2D,0,Ct,te,Se,Mt,tt,yt,E.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function bt(L,E,tt){let yt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=n.TEXTURE_3D);let mt=ge(L,E),Rt=E.source;e.bindTexture(yt,L.__webglTexture,n.TEXTURE0+tt);let Ot=i.get(Rt);if(Rt.version!==Ot.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Mt=Le.getPrimaries(Le.workingColorSpace),Gt=E.colorSpace===Ki?null:Le.getPrimaries(E.colorSpace),ve=E.colorSpace===Ki||Mt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ut=y(E.image,!1,s.maxTextureSize);ut=oe(E,ut);let Lt=r.convert(E.format,E.colorSpace),B=r.convert(E.type),ft=M(E.internalFormat,Lt,B,E.normalized,E.colorSpace,E.isVideoTexture);de(yt,E);let at,Pt=E.mipmaps,Tt=E.isVideoTexture!==!0,Ct=Ot.__version===void 0||mt===!0,te=Rt.dataReady,Se=b(E,ut);if(E.isDepthTexture)ft=v(E.format===$i,E.type),Ct&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,ft,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Lt,B,null));else if(E.isDataTexture)if(Pt.length>0){Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Se,ft,Pt[0].width,Pt[0].height);for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)at=Pt[Mt],Tt?te&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,at.width,at.height,Lt,B,at.data):e.texImage2D(n.TEXTURE_2D,Mt,ft,at.width,at.height,0,Lt,B,at.data);E.generateMipmaps=!1}else Tt?(Ct&&e.texStorage2D(n.TEXTURE_2D,Se,ft,ut.width,ut.height),te&&_t(E,ut,Lt,B)):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Lt,B,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Tt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ft,Pt[0].width,Pt[0].height,ut.depth);for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)if(at=Pt[Mt],E.format!==$n)if(Lt!==null)if(Tt){if(te)if(E.layerUpdates.size>0){let ve=Bh(at.width,at.height,E.format,E.type);for(let Ht of E.layerUpdates){let Oe=at.data.subarray(Ht*ve/at.data.BYTES_PER_ELEMENT,(Ht+1)*ve/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ht,at.width,at.height,1,Lt,Oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,ut.depth,Lt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,ft,at.width,at.height,ut.depth,0,at.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?te&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,ut.depth,Lt,B,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,ft,at.width,at.height,ut.depth,0,Lt,B,at.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Se,ft,Pt[0].width,Pt[0].height);for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)at=Pt[Mt],E.format!==$n?Lt!==null?Tt?te&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,at.width,at.height,Lt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,ft,at.width,at.height,0,at.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?te&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,at.width,at.height,Lt,B,at.data):e.texImage2D(n.TEXTURE_2D,Mt,ft,at.width,at.height,0,Lt,B,at.data)}else if(E.isDataArrayTexture)if(Tt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ft,ut.width,ut.height,ut.depth),te)if(E.layerUpdates.size>0){let Mt=Bh(ut.width,ut.height,E.format,E.type);for(let Gt of E.layerUpdates){let ve=ut.data.subarray(Gt*Mt/ut.data.BYTES_PER_ELEMENT,(Gt+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,ut.width,ut.height,1,Lt,B,ve)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Lt,B,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,ut.width,ut.height,ut.depth,0,Lt,B,ut.data);else if(E.isData3DTexture)Tt?(Ct&&e.texStorage3D(n.TEXTURE_3D,Se,ft,ut.width,ut.height,ut.depth),te&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Lt,B,ut.data)):e.texImage3D(n.TEXTURE_3D,0,ft,ut.width,ut.height,ut.depth,0,Lt,B,ut.data);else if(E.isFramebufferTexture){if(Ct)if(Tt)e.texStorage2D(n.TEXTURE_2D,Se,ft,ut.width,ut.height);else{let Mt=ut.width,Gt=ut.height;for(let ve=0;ve<Se;ve++)e.texImage2D(n.TEXTURE_2D,ve,ft,Mt,Gt,0,Lt,B,null),Mt>>=1,Gt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ut.parentNode!==Mt){Mt.appendChild(ut),p.add(E),Mt.onpaint=Gt=>{let ve=Gt.changedElements;for(let Ht of p)ve.includes(Ht.image)&&(Ht.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let ve=n.RGBA,Ht=n.RGBA,Oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ve,Ht,Oe,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Tt&&Ct){let Mt=he(Pt[0]);e.texStorage2D(n.TEXTURE_2D,Se,ft,Mt.width,Mt.height)}for(let Mt=0,Gt=Pt.length;Mt<Gt;Mt++)at=Pt[Mt],Tt?te&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Lt,B,at):e.texImage2D(n.TEXTURE_2D,Mt,ft,Lt,B,at);E.generateMipmaps=!1}else if(Tt){if(Ct){let Mt=he(ut);e.texStorage2D(n.TEXTURE_2D,Se,ft,Mt.width,Mt.height)}te&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,B,ut)}else e.texImage2D(n.TEXTURE_2D,0,ft,Lt,B,ut);T(E)&&E.mipmapsAutoUpdate===!0&&S(yt),Ot.__version=Rt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Wt(L,E,tt){if(E.image.length!==6)return;let yt=ge(L,E),mt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+tt);let Rt=i.get(mt);if(mt.version!==Rt.__version||yt===!0){e.activeTexture(n.TEXTURE0+tt);let Ot=Le.getPrimaries(Le.workingColorSpace),ht=E.colorSpace===Ki?null:Le.getPrimaries(E.colorSpace),ut=E.colorSpace===Ki||Ot===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,B=E.image[0]&&E.image[0].isDataTexture,ft=[];for(let Ht=0;Ht<6;Ht++)!Lt&&!B?ft[Ht]=y(E.image[Ht],!0,s.maxCubemapSize):ft[Ht]=B?E.image[Ht].image:E.image[Ht],ft[Ht]=oe(E,ft[Ht]);let at=ft[0],Pt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Ct=M(E.internalFormat,Pt,Tt,E.normalized,E.colorSpace),te=E.isVideoTexture!==!0,Se=Rt.__version===void 0||yt===!0,Mt=mt.dataReady,Gt=b(E,at);de(n.TEXTURE_CUBE_MAP,E);let ve;if(E.isDepthTexture){if(Ct=v(E.format===$i,E.type),Se)if(te)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,at.width,at.height,0,Pt,Tt,null)}else if(Lt){te&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,Ct,at.width,at.height);for(let Ht=0;Ht<6;Ht++){ve=ft[Ht].mipmaps;for(let Oe=0;Oe<ve.length;Oe++){let Be=ve[Oe];E.format!==$n?Pt!==null?te?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,0,0,Be.width,Be.height,Pt,Be.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,Ct,Be.width,Be.height,0,Be.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,0,0,Be.width,Be.height,Pt,Tt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe,Ct,Be.width,Be.height,0,Pt,Tt,Be.data)}}}else{if(ve=E.mipmaps,te&&Se){ve.length>0&&Gt++;let Ht=he(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,Ct,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(B){te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,ft[Ht].width,ft[Ht].height,Pt,Tt,ft[Ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,ft[Ht].width,ft[Ht].height,0,Pt,Tt,ft[Ht].data);for(let Oe=0;Oe<ve.length;Oe++){let ci=ve[Oe].image[Ht].image;te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,0,0,ci.width,ci.height,Pt,Tt,ci.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,Ct,ci.width,ci.height,0,Pt,Tt,ci.data)}}else{te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Pt,Tt,ft[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,Pt,Tt,ft[Ht]);for(let Oe=0;Oe<ve.length;Oe++){let Be=ve[Oe];te?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,0,0,Pt,Tt,Be.image[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Oe+1,Ct,Pt,Tt,Be.image[Ht])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Rt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Nt(L,E,tt,yt,mt,Rt){let Ot=r.convert(tt.format,tt.colorSpace),ht=r.convert(tt.type),ut=M(tt.internalFormat,Ot,ht,tt.normalized,tt.colorSpace),Lt=i.get(E),B=i.get(tt);if(B.__renderTarget=E,!Lt.__hasExternalTextures){let ft=Math.max(1,E.width>>Rt),at=Math.max(1,E.height>>Rt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Rt,ut,ft,at,E.depth,0,Ot,ht,null):e.texImage2D(mt,Rt,ut,ft,at,0,Ot,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,mt,B.__webglTexture,0,Ie(E)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,mt,B.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(L,E,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let yt=E.depthTexture,mt=yt&&yt.isDepthTexture?yt.type:null,Rt=v(E.stencilBuffer,mt),Ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(E),Rt,E.width,E.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(E),Rt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,L)}else{let yt=E.textures;for(let mt=0;mt<yt.length;mt++){let Rt=yt[mt],Ot=r.convert(Rt.format,Rt.colorSpace),ht=r.convert(Rt.type),ut=M(Rt.internalFormat,Ot,ht,Rt.normalized,Rt.colorSpace);Et(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(E),ut,E.width,E.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(E),ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ut,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(L,E,tt){let yt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(E.depthTexture);mt.__renderTarget=E;let Rt=yt?E.depthTexture.image[0]:E.depthTexture.image;(!mt.__webglTexture||Rt.width!==E.width||Rt.height!==E.height)&&(Rt.width=E.width,Rt.height=E.height,E.depthTexture.needsUpdate=!0),yt?pt(E.depthTexture,0):vt(E.depthTexture,0);let Ot=mt.__webglTexture,ht=Ie(E),ut=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Lt=E.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xi)Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,ut,Ot,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,ut,Ot,0);else if(E.depthTexture.format===$i)Et(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,ut,Ot,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,ut,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(L){let E=i.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let yt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),yt){let mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,yt.removeEventListener("dispose",mt)};yt.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=yt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(tt)for(let yt=0;yt<6;yt++)ie(E.__webglFramebuffer[yt],L,yt);else L.texture.mipmaps.length>0?ie(E.__webglFramebuffer[0],L,0):ie(E.__webglFramebuffer,L,0);else if(tt){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]===void 0)E.__webglDepthbuffer[yt]=n.createRenderbuffer(),fe(E.__webglDepthbuffer[yt],L,!1);else{let mt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Rt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),fe(E.__webglDepthbuffer,L,!1);else{let mt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(L,E,tt){let yt=i.get(L);E!==void 0&&Nt(yt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Ee(L)}function Pe(L){let E=L.texture,tt=i.get(L),yt=i.get(E);L.addEventListener("dispose",k),N(L);let mt=L.textures,Rt=L.isWebGLCubeRenderTarget===!0,Ot=mt.length>1;if(Ot||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=E.version,o.memory.textures++),Rt){tt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0){tt.__webglFramebuffer[ht]=[];for(let ut=0;ut<E.mipmaps.length;ut++)tt.__webglFramebuffer[ht][ut]=n.createFramebuffer()}else tt.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)tt.__webglFramebuffer[ht]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let ht=0,ut=mt.length;ht<ut;ht++){let Lt=i.get(mt[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Et(L)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let ut=mt[ht];tt.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let Lt=r.convert(ut.format,ut.colorSpace),B=r.convert(ut.type),ft=M(ut.internalFormat,Lt,B,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),at=Ie(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ft,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),de(n.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)Nt(tt.__webglFramebuffer[ht][ut],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else Nt(tt.__webglFramebuffer[ht],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);T(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ht=0,ut=mt.length;ht<ut;ht++){let Lt=mt[ht],B=i.get(Lt),ft=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,B.__webglTexture),de(ft,Lt),Nt(tt.__webglFramebuffer,L,Lt,n.COLOR_ATTACHMENT0+ht,ft,0),T(Lt)&&S(ft)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),de(ht,E),E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)Nt(tt.__webglFramebuffer[ut],L,E,n.COLOR_ATTACHMENT0,ht,ut);else Nt(tt.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,ht,0);T(E)?S(ht):E.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ee(L)}function J(L){let E=L.textures;for(let tt=0,yt=E.length;tt<yt;tt++){let mt=E[tt];if(T(mt)&&mt.mipmapsAutoUpdate===!0){let Rt=A(L),Ot=i.get(mt).__webglTexture;e.bindTexture(Rt,Ot),S(Rt),e.unbindTexture()}}}let Je=[];function xe(L){if(L.samples>0){if(Et(L)===!1){let E=L.textures,tt=L.width,yt=L.height,mt=n.COLOR_BUFFER_BIT,Rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(L),ht=E.length>1;if(ht)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Lt]);let B=i.get(E[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,tt,yt,0,0,tt,yt,mt,n.NEAREST),l===!0&&(Je.length=0,Je.push(n.COLOR_ATTACHMENT0+Lt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Je.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Lt]);let B=i.get(E[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ie(L){return Math.min(s.maxSamples,L.samples)}function Et(L){let E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function oe(L,E){let tt=L.colorSpace,yt=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==Ps&&tt!==Ki&&(Le.getTransfer(tt)===We?(yt!==$n||mt!==An)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",tt)),E}function he(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=it,this.getTextureUnits=lt,this.setTextureUnits=wt,this.setTexture2D=vt,this.setTexture2DArray=St,this.setTexture3D=Xt,this.setTextureCube=pt,this.rebindTextures=Te,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Et,this.dispose=q}function l_(n,t){function e(i,s=Ki){let r,o=Le.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_h)return n.BYTE;if(i===yh)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===wh)return n.RGB;if(i===$n)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===wo||i===Eo||i===To||i===Ao)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===Ml||i===bl||i===Sl||i===Ro||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ml)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return r.COMPRESSED_R11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===zl||i===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Vl||i===Co||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,f=null,d=null,h=null,_=typeof XRWebGLBinding<"u",m=new jh,x={},y=e.getContextAttributes(),T=null,S=null,A=[],M=[],v=new zt,b=null,N=null,C=new Pn;C.viewport=new Qe;let D=new Pn;D.viewport=new Qe;let k=[C,D],z=new il,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=A[st];return vt===void 0&&(vt=new ur,A[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=A[st];return vt===void 0&&(vt=new ur,A[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=A[st];return vt===void 0&&(vt=new ur,A[st]=vt),vt.getHandSpace()};function W(st){let vt=M.indexOf(st.inputSource);if(vt===-1)return;let St=A[vt];St!==void 0&&(St.update(st.inputSource,st.frame,c||o),St.dispatchEvent({type:st.type,data:st.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ot);for(let st=0;st<A.length;st++){let vt=M[st];vt!==null&&(M[st]=null,A[st].disconnect(vt))}I=null,q=null,m.reset();for(let st in x)delete x[st];if(t.setRenderTarget(T),d=null,f=null,p=null,s=null,S=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),N!==null){let st=N.camera;st.fov=N.fov,st.zoom=N.zoom,st.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Xt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?$i:Xi,Xt=y.stencil?zs:gi);let $t={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new fn(f.textureWidth,f.textureHeight,{format:$n,type:An,depthTexture:new Zi(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new fn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:An,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(st){for(let vt=0;vt<st.removed.length;vt++){let St=st.removed[vt],Xt=M.indexOf(St);Xt>=0&&(M[Xt]=null,A[Xt].disconnect(St))}for(let vt=0;vt<st.added.length;vt++){let St=st.added[vt],Xt=M.indexOf(St);if(Xt===-1){for(let $t=0;$t<A.length;$t++)if($t>=M.length){M.push(St),Xt=$t;break}else if(M[$t]===null){M[$t]=St,Xt=$t;break}if(Xt===-1)break}let pt=A[Xt];pt&&pt.connect(St)}}function j(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,St=st.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),z.near=D.near=C.near=vt,z.far=D.far=C.far=St,(I!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,q=z.far),z.layers.mask=st.layers.mask|6,C.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let Xt=st.parent,pt=z.cameras;j(z,Xt);for(let $t=0;$t<pt.length;$t++)j(pt[$t],Xt);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&st.isPerspectiveCamera&&(N={camera:st,fov:st.fov,zoom:st.zoom}),it(st,z,Xt)};function it(st,vt,St){St===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(St.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=cr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(st){return x[st]};let lt=null;function wt(st,vt){if(u=vt.getViewerPose(c||o),h=vt,u!==null){let St=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Xt=!1;St.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let Qt=0;Qt<St.length;Qt++){let de=St[Qt],ge=null;if(d!==null)ge=d.getViewport(de);else{let _t=p.getViewSubImage(f,de);ge=_t.viewport,Qt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let dt=k[Qt];dt===void 0&&(dt=new Pn,dt.layers.enable(Qt),dt.viewport=new Qe,k[Qt]=dt),dt.matrix.fromArray(de.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(de.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ge.x,ge.y,ge.width,ge.height),Qt===0&&(z.matrix.copy(dt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Qt=p.getDepthInformation(St[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),p=i.getBinding();for(let Qt=0;Qt<St.length;Qt++){let de=St[Qt].camera;if(de){let ge=x[de];ge||(ge=new co,x[de]=ge);let dt=p.getCameraImage(de);ge.sourceTexture=dt}}}}for(let St=0;St<A.length;St++){let Xt=M[St],pt=A[St];Xt!==null&&pt!==void 0&&pt.update(Xt,vt,c||o)}lt&&lt(st,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),h=null}let Zt=new If;Zt.setAnimationLoop(wt),this.setAnimationLoop=function(st){lt=st},this.dispose=function(){}}},u_=new we,Hf=new Me;Hf.set(-1,0,0,0,1,0,0,0,1);function d_(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Uh(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,T,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),p(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),h(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=T*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function p(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function h(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f_(n,t,e,i){let s={},r={};function o(y,T){let S=T.program;i.uniformBlockBinding(y,S,s[y.id])}function a(y,T){let S=s[y.id];S===void 0&&(h(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(y,A);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let T=n.createBuffer(),S=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],S=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,v=S.length;M<v;M++){let b=S[M];if(Array.isArray(b))for(let N=0,C=b.length;N<C;N++)u(b[N],M,N,A);else u(b,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,T,S,A){if(f(y,T,S,A)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let N=0;N<v.length;N++){let C=v[N],D=_(C,!0);p(C,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function p(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function f(y,T,S,A){let M=y.value,v=T+"_"+S;if(Array.isArray(M)){A[v]===void 0&&(A[v]=[]);let b=A[v],N=!1;for(let C=0;C<M.length;C++)d(M[C],b,C)===!0&&(N=!0);return N}return d(M,A,v)}function d(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let A=T[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function h(y){let T=y.uniforms,S=0,A=16;for(let v=0,b=T.length;v<b;v++){let N=Array.isArray(T[v])?T[v]:[T[v]];for(let C=0,D=N.length;C<D;C++){let k=N[C],z=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(T[v])||Array.isArray(k.value),q=S;for(let H=0,ot=z.length;H<ot;H++){let j=z[H],it=_(j,I),lt=S%A,wt=lt%it.boundary,Zt=lt+wt;S+=wt,Zt!==0&&A-Zt<it.storage&&(S+=A-Zt),H===0&&(q=S),S+=it.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((S-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let M=S%A;return M>0&&(S+=A-M),y.__size=S,y.__cache={},this}function _(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let T=y.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function m_(){return Ci===null&&(Ci=new qi(p_,16,16,ms,Nn),Ci.name="DFG_LUT",Ci.minFilter=Mn,Ci.magFilter=Mn,Ci.wrapS=Ei,Ci.wrapT=Ei,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Jl=class{constructor(t={}){let{canvas:e=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=An}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let _=d,m=new Set([pl,fl,dl]),x=new Set([An,gi,br,zs,cl,hl]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,M=null,v=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,k=null,z=null,I=null,q=null;this._outputColorSpace=Yn;let W=0,H=0,ot=null,j=-1,it=null,lt=new Qe,wt=new Qe,Zt=null,st=new Ue(0),vt=0,St=e.width,Xt=e.height,pt=1,$t=null,re=null,Qt=new Qe(0,0,St,Xt),de=new Qe(0,0,St,Xt),ge=!1,dt=new Ls,_t=new Oa,bt=!1,Wt=!1,Nt=new we,fe=new V,ie=new Qe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Pe(){return ot===null?pt:1}let J=i;function Je(R,X){return e.getContext(R,X)}let xe,Ie,Et,$e,oe,he,L,E,tt,yt,mt,Rt,Ot,ht,ut,Lt,B,ft,at,Pt,Tt,Ct,te;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),J===null){let X="webgl2";if(J=Je(X,R),J===null)throw Je(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(R){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),pe("WebGLRenderer: "+R.message),R}function Se(){xe=new Tx(J),xe.init(),Tt=new l_(J,xe),Ie=new mx(J,xe,t,Tt),Et=new o_(J,xe),Ie.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),z=J.createFramebuffer(),I=J.createFramebuffer(),q=J.createFramebuffer(),$e=new Cx(J),oe=new qv,he=new a_(J,xe,Et,oe,Ie,Tt,$e),L=new Ex(C),E=new Im(J),Ct=new fx(J,E),tt=new Ax(J,E,$e,Ct),yt=new Ix(J,tt,E,Ct,$e),ft=new Px(J,Ie,he),ut=new gx(oe),mt=new Xv(C,L,xe,Ie,Ct,ut),Rt=new d_(C,oe),Ot=new Zv,ht=new t_(xe),B=new dx(C,L,Et,yt,h,l),Lt=new r_(C,yt,Ie),te=new f_(J,$e,Ie,Et),at=new px(J,xe,$e),Pt=new Rx(J,xe,$e),$e.programs=mt.programs,C.capabilities=Ie,C.extensions=xe,C.properties=oe,C.renderLists=Ot,C.shadowMap=Lt,C.state=Et,C.info=$e}_!==An&&(N=new Dx(_,e.width,e.height,a,s,r));let Mt=new Qh(C,J);this.xr=Mt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let R=xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(R){R!==void 0&&(pt=R,this.setSize(St,Xt,!1))},this.getSize=function(R){return R.set(St,Xt)},this.setSize=function(R,X,rt=!0){if(Mt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,Xt=X,e.width=Math.floor(R*pt),e.height=Math.floor(X*pt),rt===!0&&(e.style.width=R+"px",e.style.height=X+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(St*pt,Xt*pt).floor()},this.setDrawingBufferSize=function(R,X,rt){St=R,Xt=X,pt=rt,e.width=Math.floor(R*rt),e.height=Math.floor(X*rt),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(_===An){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(lt)},this.getViewport=function(R){return R.copy(Qt)},this.setViewport=function(R,X,rt,Q){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,X,rt,Q),Et.viewport(lt.copy(Qt).multiplyScalar(Pe()).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,X,rt,Q){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,X,rt,Q),Et.scissor(wt.copy(de).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){Et.setScissorTest(ge=R)},this.setOpaqueSort=function(R){$t=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,rt=!0){let Q=0;if(R){let et=!1;if(ot!==null){let It=ot.texture.format;et=m.has(It)}if(et){let It=ot.texture.type,Kt=x.has(It),Dt=B.getClearColor(),qt=B.getClearAlpha(),ne=Dt.r,ye=Dt.g,P=Dt.b;Kt?(y[0]=ne,y[1]=ye,y[2]=P,y[3]=qt,J.clearBufferuiv(J.COLOR,0,y)):(T[0]=ne,T[1]=ye,T[2]=P,T[3]=qt,J.clearBufferiv(J.COLOR,0,T))}else Q|=J.COLOR_BUFFER_BIT}X&&(Q|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&J.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),B.dispose(),Ot.dispose(),ht.dispose(),he.dispose(),oe.dispose(),L.dispose(),yt.dispose(),tt.dispose(),Ct.dispose(),te.dispose(),mt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Mi),Mt.removeEventListener("sessionend",Ui),bi.stop()};function Gt(R){R.preventDefault(),Ph("WebGLRenderer: Context Lost."),D=!0}function ve(){Ph("WebGLRenderer: Context Restored."),D=!1;let R=$e.autoReset,X=Lt.enabled,rt=Lt.autoUpdate,Q=Lt.needsUpdate,et=Lt.type;Se(),$e.autoReset=R,Lt.enabled=X,Lt.autoUpdate=rt,Lt.needsUpdate=Q,Lt.type=et}function Ht(R){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Oe(R){let X=R.target;X.removeEventListener("dispose",Oe),Be(X)}function Be(R){ci(R),oe.remove(R)}function ci(R){let X=oe.get(R).programs;X!==void 0&&(X.forEach(function(rt){mt.releaseProgram(rt)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,rt,Q,et,It){X===null&&(X=Ee);let Kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Dt=On(R,X,rt,Q,et);Et.setMaterial(Q,Kt);let qt=rt.index,ne=1;if(Q.wireframe===!0){if(qt=tt.getWireframeAttribute(rt),qt===void 0)return;ne=2}let ye=rt.drawRange,P=rt.attributes.position,U=ye.start*ne,G=(ye.start+ye.count)*ne;It!==null&&(U=Math.max(U,It.start*ne),G=Math.min(G,(It.start+It.count)*ne)),qt!==null?(U=Math.max(U,0),G=Math.min(G,qt.count)):P!=null&&(U=Math.max(U,0),G=Math.min(G,P.count));let F=G-U;if(F<0||F===1/0)return;Ct.setup(et,Q,Dt,rt,qt);let w,Z=at;if(qt!==null&&(w=E.get(qt),Z=Pt,Z.setIndex(w)),et.isMesh)Q.wireframe===!0?(Et.setLineWidth(Q.wireframeLinewidth*Pe()),Z.setMode(J.LINES)):Z.setMode(J.TRIANGLES);else if(et.isLine){let K=Q.linewidth;K===void 0&&(K=1),Et.setLineWidth(K*Pe()),et.isLineSegments?Z.setMode(J.LINES):et.isLineLoop?Z.setMode(J.LINE_LOOP):Z.setMode(J.LINE_STRIP)}else et.isPoints?Z.setMode(J.POINTS):et.isSprite&&Z.setMode(J.TRIANGLES);if(et.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Z.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let K=et._multiDrawStarts,Y=et._multiDrawCounts,ct=et._multiDrawCount,nt=qt?E.get(qt).bytesPerElement:1,gt=oe.get(Q).currentProgram.getUniforms();for(let At=0;At<ct;At++)gt.setValue(J,"_gl_DrawID",At),Z.render(K[At]/nt,Y[At])}else if(et.isInstancedMesh)Z.renderInstances(U,F,et.count);else if(rt.isInstancedBufferGeometry){let K=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Y=Math.min(rt.instanceCount,K);Z.renderInstances(U,F,Y)}else Z.render(U,F)};function Dr(R,X,rt,Q){k!==null&&R.isNodeMaterial&&k.setObject(Q,R),bt===!0&&ut.setState(R,rt,!1),R.transparent===!0&&R.side===bn&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,Oi(R,X,Q),R.side=ps,R.needsUpdate=!0,Oi(R,X,Q),R.side=bn):Oi(R,X,Q)}this.compile=function(R,X,rt=null){rt===null&&(rt=R),k!==null&&k.renderStart(R,X,rt),M=ht.get(rt),M.init(X),b.push(M),rt.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(M.pushLight(et),et.castShadow&&M.pushShadow(et))}),R!==rt&&R.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(M.pushLight(et),et.castShadow&&M.pushShadow(et))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Wt=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Wt),bt===!0&&ut.setGlobalState(this.clippingPlanes,X),k!==null&&Lt.render(M.state.shadowsArray,rt,X);let Q=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Kt=0;Kt<It.length;Kt++){let Dt=It[Kt];Dr(Dt,rt,X,et),Q.add(Dt)}else Dr(It,rt,X,et),Q.add(It)}),M=b.pop(),k!==null&&k.renderEnd(),Q},this.compileAsync=function(R,X,rt=null){let Q=this.compile(R,X,rt);return new Promise(et=>{function It(){if(Q.forEach(function(Kt){let qt=oe.get(Kt).currentProgram;(qt===void 0||qt.isReady())&&Q.delete(Kt)}),Q.size===0){et(R);return}setTimeout(It,10)}xe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ss=null;function _e(R){Ss&&Ss(R)}function Mi(){bi.stop()}function Ui(){bi.start()}let bi=new If;bi.setAnimationLoop(_e),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(R){Ss=R,Mt.setAnimationLoop(R),R===null?bi.stop():bi.start()},Mt.addEventListener("sessionstart",Mi),Mt.addEventListener("sessionend",Ui),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(R,X);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,Q=N!==null&&(ot===null||rt)&&N.begin(C,ot);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,X,ot),M=ht.get(R,b.length),M.init(X),M.state.textureUnits=he.getTextureUnits(),b.push(M),Nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?_t.setFromArrayCamera(X):dt.setFromProjectionMatrix(Nt,ni,X.reversedDepth),Wt=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Wt),A=Ot.get(R,v.length),A.init(),v.push(A),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Kt=C.xr.getDepthSensingMesh();Kt!==null&&Fi(Kt,X,-1/0,C.sortObjects)}Fi(R,X,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(M.state.lightsArray),C.sortObjects===!0&&A.sort($t,re),Te=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Te&&B.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ut.beginShadows();let et=M.state.shadowsArray;if(Lt.render(et,R,X),bt===!0&&ut.endShadows(),(Q&&N.hasRenderPass())===!1){let Kt=A.opaque,Dt=A.transmissive;if(M.setupLights(),X.isArrayCamera){let qt=X.cameras;if(Dt.length>0)for(let ne=0,ye=qt.length;ne<ye;ne++){let P=qt[ne];es(Kt,Dt,R,P)}Te&&B.render(R);for(let ne=0,ye=qt.length;ne<ye;ne++){let P=qt[ne];Nr(A,R,P,P.viewport)}}else Dt.length>0&&es(Kt,Dt,R,X),Te&&B.render(R),Nr(A,R,X)}ot!==null&&H===0&&(he.updateMultisampleRenderTarget(ot),he.updateRenderTargetMipmap(ot)),Q&&N.end(C),R.isScene===!0&&R.onAfterRender(C,R,X),Ct.resetDefaultState(),j=-1,it=null,b.pop(),b.length>0?(M=b[b.length-1],he.setTextureUnits(M.state.textureUnits),bt===!0&&ut.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,k!==null&&k.renderEnd()};function Fi(R,X,rt,Q){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Kt=X.isArrayCamera?_t:dt;if(!R.frustumCulled||R.intersectsFrustum(Kt)){Q&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);let Dt=yt.update(R),qt=R.material;qt.visible&&A.push(R,Dt,qt,rt,ie.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let Kt=X.isArrayCamera?_t:dt;if(!R.frustumCulled||R.intersectsFrustum(Kt)){let Dt=yt.update(R),qt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ie.copy(Dt.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(qt)){let ne=Dt.groups;for(let ye=0,P=ne.length;ye<P;ye++){let U=ne[ye],G=qt[U.materialIndex];G&&G.visible&&A.push(R,Dt,G,rt,ie.z,U,X)}}else qt.visible&&A.push(R,Dt,qt,rt,ie.z,null,X)}}}let It=R.children;for(let Kt=0,Dt=It.length;Kt<Dt;Kt++)Fi(It[Kt],X,rt,Q)}function Nr(R,X,rt,Q){let{opaque:et,transmissive:It,transparent:Kt}=R;M.setupLightsView(rt),bt===!0&&ut.setGlobalState(C.clippingPlanes,rt),Q&&Et.viewport(lt.copy(Q)),et.length>0&&ns(et,X,rt),It.length>0&&ns(It,X,rt),Kt.length>0&&ns(Kt,X,rt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function es(R,X,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let U=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new fn(1,1,{generateMipmaps:!0,type:U?Nn:An,minFilter:mi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let It=M.state.transmissionRenderTarget[Q.id],Kt=Q.viewport||lt;It.setSize(Kt.z*C.transmissionResolutionScale,Kt.w*C.transmissionResolutionScale);let Dt=C.getRenderTarget(),qt=C.getActiveCubeFace(),ne=C.getActiveMipmapLevel();C.setRenderTarget(It),C.getClearColor(st),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),Te&&B.render(rt);let ye=C.toneMapping;C.toneMapping=Ri;let P=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),bt===!0&&ut.setGlobalState(C.clippingPlanes,Q),ns(R,rt,Q),he.updateMultisampleRenderTarget(It),he.updateRenderTargetMipmap(It),xe.has("WEBGL_multisampled_render_to_texture")===!1){let U=!1;for(let G=0,F=X.length;G<F;G++){let w=X[G],{object:Z,geometry:K,material:Y,group:ct}=w;if(Y.side===bn&&Z.layers.test(Q.layers)){let nt=Y.side;Y.side=Dn,Y.needsUpdate=!0,Ur(Z,rt,Q,K,Y,ct),Y.side=nt,Y.needsUpdate=!0,U=!0}}U===!0&&(he.updateMultisampleRenderTarget(It),he.updateRenderTargetMipmap(It))}C.setRenderTarget(Dt,qt,ne),C.setClearColor(st,vt),P!==void 0&&(Q.viewport=P),C.toneMapping=ye}function ns(R,X,rt){let Q=X.isScene===!0?X.overrideMaterial:null;for(let et=0,It=R.length;et<It;et++){let Kt=R[et],{object:Dt,geometry:qt,group:ne}=Kt,ye=Kt.material;ye.allowOverride===!0&&Q!==null&&(ye=Q),Dt.layers.test(rt.layers)&&Ur(Dt,X,rt,qt,ye,ne)}}function Ur(R,X,rt,Q,et,It){k!==null&&et.isNodeMaterial&&k.setObject(R,et),R.onBeforeRender(C,X,rt,Q,et,It),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(C,X,rt,Q,R,It),et.transparent===!0&&et.side===bn&&et.forceSinglePass===!1?(et.side=Dn,et.needsUpdate=!0,C.renderBufferDirect(rt,X,Q,et,R,It),et.side=ps,et.needsUpdate=!0,C.renderBufferDirect(rt,X,Q,et,R,It),et.side=bn):C.renderBufferDirect(rt,X,Q,et,R,It),R.onAfterRender(C,X,rt,Q,et,It)}function ws(R){let X=0;for(let rt of R)rt.texture!==null&&X++;return X}function Oi(R,X,rt){X.isScene!==!0&&(X=Ee);let Q=oe.get(R),et=M.state.lights,It=M.state.shadowsArray,Kt=et.state.version,Dt=mt.getParameters(R,et.state,It,X,rt,M.state.lightProbeGridArray),qt=mt.getProgramCacheKey(Dt),ne=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=L.get(R.envMap||Q.environment,ye),Q.envMapRotation=Q.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",Oe),ne=new Map,Q.programs=ne,Q.programVariants=new Map);let P=ne.get(qt);if(P!==void 0){if(Q.currentProgram===P&&Q.lightsStateVersion===Kt)return Si(R,Dt),P}else Dt.uniforms=mt.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,rt,Dt),R.onBeforeCompile(Dt,C),P=mt.acquireProgram(Dt,qt),ne.set(qt,P),Q.uniforms=Dt.uniforms;let U=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(U.clippingPlanes=ut.uniform),Si(R,Dt),Q.needsLights=wc(R),Q.lightsStateVersion=Kt,Q.needsLights&&(U.ambientLightColor.value=et.state.ambient,U.lightProbe.value=et.state.probe,U.sunLights.value=et.state.sun,U.sunLightShadows.value=et.state.sunShadow,U.directionalLights.value=et.state.directional,U.directionalLightShadows.value=et.state.directionalShadow,U.spotLights.value=et.state.spot,U.spotLightShadows.value=et.state.spotShadow,U.rectAreaLights.value=et.state.rectArea,U.ltc_1.value=et.state.rectAreaLTC1,U.ltc_2.value=et.state.rectAreaLTC2,U.pointLights.value=et.state.point,U.pointLightShadows.value=et.state.pointShadow,U.hemisphereLights.value=et.state.hemi,U.sunShadowMatrix.value=et.state.sunShadowMatrix,U.sunShadowCascade.value=et.state.sunShadowCascade,U.directionalShadowMatrix.value=et.state.directionalShadowMatrix,U.spotLightMatrix.value=et.state.spotLightMatrix,U.spotLightMap.value=et.state.spotLightMap,U.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=ws(M.state.lightProbeGridArray),Q.currentProgram=P,Q.uniformsList=null,P}function Fr(R,X,rt,Q,et){let It=oe.get(R),Kt=It.currentProgram.id+","+Q+","+et,Dt=It.programVariants.get(Kt);return Dt===void 0?(Dt=Oi(R,X,rt),It.programVariants.set(Kt,Dt)):(It.currentProgram=Dt,It.uniformsList=null,It.outputColorSpace=Q,It.toneMapping=et),Dt}function Xs(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=wr.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Si(R,X){let rt=oe.get(R);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function On(R,X,rt,Q,et){X.isScene!==!0&&(X=Ee),he.resetTextureUnits();let It=X.fog,Kt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Dt=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Le.workingColorSpace,qt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ne=L.get(Q.envMap||Kt,qt),ye=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,P=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),U=!!rt.morphAttributes.position,G=!!rt.morphAttributes.normal,F=!!rt.morphAttributes.color,w=Ri;Q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(w=C.toneMapping);let Z=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,K=Z!==void 0?Z.length:0,Y=oe.get(Q),ct=M.state.lights;if(bt===!0&&(Wt===!0||R!==it)){let kt=R===it&&Q.id===j;ut.setState(Q,R,kt)}let nt=!1,gt=!1;Q.version===Y.__version?Y.needsLights&&Y.lightsStateVersion!==ct.state.version||et.isBatchedMesh&&Y.batching===!1||!et.isBatchedMesh&&Y.batching===!0||et.isBatchedMesh&&Y.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Y.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Y.instancing===!1||!et.isInstancedMesh&&Y.instancing===!0||et.isSkinnedMesh&&Y.skinning===!1||!et.isSkinnedMesh&&Y.skinning===!0||et.isInstancedMesh&&Y.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Y.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Y.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Y.instancingMorph===!1&&et.morphTexture!==null||Y.envMap!==ne||Q.fog===!0&&Y.fog!==It||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==ut.numPlanes||Y.numIntersection!==ut.numIntersection)||Y.vertexAlphas!==ye||Y.vertexTangents!==P||Y.morphTargets!==U||Y.morphNormals!==G||Y.morphColors!==F||Y.morphTargetsCount!==K||Y.numLightProbeGrids!==ws(M.state.lightProbeGridArray)?nt=!0:(Y.outputColorSpace!==Dt||Y.toneMapping!==w)&&(gt=!0):(nt=!0,Y.__version=Q.version);let At=Y.currentProgram;(nt===!0||gt===!0)&&(At=gt===!0?Fr(Q,X,et,Dt,w):Oi(Q,X,et),k&&Q.isNodeMaterial&&k.onUpdateProgram(Q,At,Y));let Ut=!1,jt=!1,le=!1,Bt=At.getUniforms(),ae=Y.uniforms;if(Et.useProgram(At.program)&&(Ut=!0,jt=!0,le=!0),Q.id!==j&&(j=Q.id,jt=!0),Ut||it!==R){Et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Bt.setValue(J,"projectionMatrix",R.projectionMatrix),Bt.setValue(J,"viewMatrix",R.matrixWorldInverse);let ce=Bt.map.cameraPosition;ce!==void 0&&ce.setValue(J,fe.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&Bt.setValue(J,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Bt.setValue(J,"isOrthographic",R.isOrthographicCamera===!0),it!==R&&(it=R,jt=!0,le=!0)}if(Y.needsLights&&(ct.state.sunShadowMap.length>0&&Bt.setValue(J,"sunShadowMap",ct.state.sunShadowMap,he),ct.state.directionalShadowMap.length>0&&Bt.setValue(J,"directionalShadowMap",ct.state.directionalShadowMap,he),ct.state.spotShadowMap.length>0&&Bt.setValue(J,"spotShadowMap",ct.state.spotShadowMap,he),ct.state.pointShadowMap.length>0&&Bt.setValue(J,"pointShadowMap",ct.state.pointShadowMap,he)),et.isSkinnedMesh){Bt.setOptional(J,et,"bindMatrix"),Bt.setOptional(J,et,"bindMatrixInverse");let kt=et.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Bt.setValue(J,"boneTexture",kt.boneTexture,he))}et.isBatchedMesh&&(Bt.setOptional(J,et,"batchingTexture"),Bt.setValue(J,"batchingTexture",et._matricesTexture,he),Bt.setOptional(J,et,"batchingIdTexture"),Bt.setValue(J,"batchingIdTexture",et._indirectTexture,he),Bt.setOptional(J,et,"batchingColorTexture"),et._colorsTexture!==null&&Bt.setValue(J,"batchingColorTexture",et._colorsTexture,he));let ee=rt.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ft.update(et,rt,At),(jt||Y.receiveShadow!==et.receiveShadow)&&(Y.receiveShadow=et.receiveShadow,Bt.setValue(J,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(ae.envMapIntensity.value=X.environmentIntensity),ae.dfgLUT!==void 0&&(ae.dfgLUT.value=m_()),jt){if(Bt.setValue(J,"toneMappingExposure",C.toneMappingExposure),Y.needsLights&&dn(ae,le),It&&Q.fog===!0&&Rt.refreshFogUniforms(ae,It),Rt.refreshMaterialUniforms(ae,Q,pt,Xt,M.state.transmissionRenderTarget[R.id]),Y.needsLights&&Y.numLightProbeGrids>0){let kt=S,ce=0;for(let Jt of M.state.lightProbeGridArray)Jt.texture!==null&&(kt.textures[ce]=Jt.texture,kt.min[ce]=Jt.boundingBox.min,kt.max[ce]=Jt.boundingBox.max,kt.resolution[ce]=Jt.resolution,ce++);for(let Jt in kt)kt[Jt].length=ce;ae.probesSH.value=kt.textures,ae.probesMin.value=kt.min,ae.probesMax.value=kt.max,ae.probesResolution.value=kt.resolution}wr.upload(J,Xs(Y),ae,he)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(wr.upload(J,Xs(Y),ae,he),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Bt.setValue(J,"center",et.center),Bt.setValue(J,"modelViewMatrix",et.modelViewMatrix),Bt.setValue(J,"normalMatrix",et.normalMatrix),Bt.setValue(J,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let kt=Q.uniformsGroups;for(let ce=0,Jt=kt.length;ce<Jt;ce++){let Ne=kt[ce];te.update(Ne,At),te.bind(Ne,At)}}return At}function dn(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function wc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(R,X,rt){let Q=oe.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),oe.get(R.texture).__webglTexture=X,oe.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let rt=oe.get(R);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,rt=0){ot=R,W=X,H=rt;let Q=null,et=!1,It=!1;if(R){let Dt=oe.get(R);if(Dt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(J.FRAMEBUFFER,Dt.__webglFramebuffer),lt.copy(R.viewport),wt.copy(R.scissor),Zt=R.scissorTest,Et.viewport(lt),Et.scissor(wt),Et.setScissorTest(Zt),j=-1;return}else if(Dt.__webglFramebuffer===void 0)he.setupRenderTarget(R);else if(Dt.__hasExternalTextures)he.rebindTextures(R,oe.get(R.texture).__webglTexture,oe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ye=R.depthTexture;if(Dt.__boundDepthTexture!==ye){if(ye!==null&&oe.has(ye)&&(R.width!==ye.image.width||R.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(R)}}let qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);let ne=oe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[X])?Q=ne[X][rt]:Q=ne[X],et=!0):R.samples>0&&he.useMultisampledRTT(R)===!1?Q=oe.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?Q=ne[rt]:Q=ne,lt.copy(R.viewport),wt.copy(R.scissor),Zt=R.scissorTest}else lt.copy(Qt).multiplyScalar(pt).floor(),wt.copy(de).multiplyScalar(pt).floor(),Zt=ge;if(rt!==0&&(Q=z),Et.bindFramebuffer(J.FRAMEBUFFER,Q)&&Et.drawBuffers(R,Q),Et.viewport(lt),Et.scissor(wt),Et.setScissorTest(Zt),et){let Dt=oe.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,rt)}else if(It){let Dt=X;for(let qt=0;qt<R.textures.length;qt++){let ne=oe.get(R.textures[qt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+qt,ne.__webglTexture,rt,Dt)}}else if(R!==null&&rt!==0){let Dt=oe.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Dt.__webglTexture,rt)}j=-1};function Or(R){let X=oe.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=Ie.textureFormatReadable(R.format),X.__typeReadable=Ie.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,rt,Q,et,It,Kt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt],Array.isArray(qt)&&(qt=qt[0])),qt){Et.bindFramebuffer(J.FRAMEBUFFER,qt);try{let ne=R.textures[Dt],ye=ne.format,P=ne.type;R.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Dt);let U=Or(ne);if(U.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(U.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-Q&&rt>=0&&rt<=R.height-et&&J.readPixels(X,rt,Q,et,Tt.convert(ye),Tt.convert(P),It)}finally{let ne=ot!==null?oe.get(ot).__webglFramebuffer:null;Et.bindFramebuffer(J.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(R,X,rt,Q,et,It,Kt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt],Array.isArray(qt)&&(qt=qt[0])),qt)if(X>=0&&X<=R.width-Q&&rt>=0&&rt<=R.height-et){Et.bindFramebuffer(J.FRAMEBUFFER,qt);let ne=R.textures[Dt],ye=ne.format,P=ne.type;R.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Dt);let U=Or(ne);if(U.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(U.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,G),J.bufferData(J.PIXEL_PACK_BUFFER,It.byteLength,J.STREAM_READ),J.readPixels(X,rt,Q,et,Tt.convert(ye),Tt.convert(P),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let F=ot!==null?oe.get(ot).__webglFramebuffer:null;Et.bindFramebuffer(J.FRAMEBUFFER,F);let w=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Kd(J,w,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,G),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,It),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(G),J.deleteSync(w),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,rt=0){let Q=Math.pow(2,-rt),et=Math.floor(R.image.width*Q),It=Math.floor(R.image.height*Q),Kt=X!==null?X.x:0,Dt=X!==null?X.y:0;he.setTexture2D(R,0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Kt,Dt,et,It),Et.unbindTexture()},this.copyTextureToTexture=function(R,X,rt=null,Q=null,et=0,It=0){let Kt,Dt,qt,ne,ye,P,U,G,F,w=R.isCompressedTexture?R.mipmaps[It]:R.image;if(rt!==null)Kt=rt.max.x-rt.min.x,Dt=rt.max.y-rt.min.y,qt=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,ye=rt.min.y,P=rt.isBox3?rt.min.z:0;else{let Bt=Math.pow(2,-et);Kt=Math.floor(w.width*Bt),Dt=Math.floor(w.height*Bt),R.isDataArrayTexture?qt=w.depth:R.isData3DTexture?qt=Math.floor(w.depth*Bt):qt=1,ne=0,ye=0,P=0}Q!==null?(U=Q.x,G=Q.y,F=Q.z):(U=0,G=0,F=0);let Z=Tt.convert(X.format),K=Tt.convert(X.type),Y;X.isData3DTexture?(he.setTexture3D(X,0),Y=J.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(he.setTexture2DArray(X,0),Y=J.TEXTURE_2D_ARRAY):(he.setTexture2D(X,0),Y=J.TEXTURE_2D),Et.activeTexture(J.TEXTURE0),Et.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,X.flipY),Et.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Et.pixelStorei(J.UNPACK_ALIGNMENT,X.unpackAlignment);let ct=Et.getParameter(J.UNPACK_ROW_LENGTH),nt=Et.getParameter(J.UNPACK_IMAGE_HEIGHT),gt=Et.getParameter(J.UNPACK_SKIP_PIXELS),At=Et.getParameter(J.UNPACK_SKIP_ROWS),Ut=Et.getParameter(J.UNPACK_SKIP_IMAGES);Et.pixelStorei(J.UNPACK_ROW_LENGTH,w.width),Et.pixelStorei(J.UNPACK_IMAGE_HEIGHT,w.height),Et.pixelStorei(J.UNPACK_SKIP_PIXELS,ne),Et.pixelStorei(J.UNPACK_SKIP_ROWS,ye),Et.pixelStorei(J.UNPACK_SKIP_IMAGES,P);let jt=R.isDataArrayTexture||R.isData3DTexture,le=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Bt=oe.get(R),ae=oe.get(X),ee=oe.get(Bt.__renderTarget),kt=oe.get(ae.__renderTarget);Et.bindFramebuffer(J.READ_FRAMEBUFFER,ee.__webglFramebuffer),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ce=0;ce<qt;ce++)jt&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,oe.get(R).__webglTexture,et,P+ce),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,oe.get(X).__webglTexture,It,F+ce)),J.blitFramebuffer(ne,ye,ne+Kt,ye+Dt,U,G,U+Kt,G+Dt,J.DEPTH_BUFFER_BIT,J.NEAREST);Et.bindFramebuffer(J.READ_FRAMEBUFFER,null),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||oe.has(R)){let Bt=oe.get(R),ae=oe.get(X);Et.bindFramebuffer(J.READ_FRAMEBUFFER,I),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,q);for(let ee=0;ee<qt;ee++)jt?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Bt.__webglTexture,et,P+ee):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Bt.__webglTexture,et),le?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ae.__webglTexture,It,F+ee):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ae.__webglTexture,It),et!==0?J.blitFramebuffer(ne,ye,ne+Kt,ye+Dt,U,G,U+Kt,G+Dt,J.COLOR_BUFFER_BIT,J.NEAREST):le?J.copyTexSubImage3D(Y,It,U,G,F+ee,ne,ye,Kt,Dt):J.copyTexSubImage2D(Y,It,U,G,ne,ye,Kt,Dt);Et.bindFramebuffer(J.READ_FRAMEBUFFER,null),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else le?R.isDataTexture||R.isData3DTexture?J.texSubImage3D(Y,It,U,G,F,Kt,Dt,qt,Z,K,w.data):X.isCompressedArrayTexture?J.compressedTexSubImage3D(Y,It,U,G,F,Kt,Dt,qt,Z,w.data):J.texSubImage3D(Y,It,U,G,F,Kt,Dt,qt,Z,K,w):R.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,It,U,G,Kt,Dt,Z,K,w.data):R.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,It,U,G,w.width,w.height,Z,w.data):J.texSubImage2D(J.TEXTURE_2D,It,U,G,Kt,Dt,Z,K,w);Et.pixelStorei(J.UNPACK_ROW_LENGTH,ct),Et.pixelStorei(J.UNPACK_IMAGE_HEIGHT,nt),Et.pixelStorei(J.UNPACK_SKIP_PIXELS,gt),Et.pixelStorei(J.UNPACK_SKIP_ROWS,At),Et.pixelStorei(J.UNPACK_SKIP_IMAGES,Ut),It===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&J.generateMipmap(Y),Et.unbindTexture()},this.initRenderTarget=function(R){oe.get(R).__webglFramebuffer===void 0&&he.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?he.setTextureCube(R,0):R.isData3DTexture?he.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?he.setTexture2DArray(R,0):he.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){W=0,H=0,ot=null,Et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Ql=[{name:"Low-end",shadow:512,taps:3,fps:30,blur:1,pose:12,radius:280},{name:"Economy",shadow:1024,taps:5,fps:30,blur:2,pose:15,radius:355},{name:"Balanced",shadow:1536,taps:8,fps:60,blur:2,pose:24,radius:450},{name:"Ultra",shadow:2048,taps:12,fps:60,blur:3,pose:60,radius:1/0}],tu=n=>Number.isFinite(+n)?Math.max(0,Math.min(3,Math.round(+n))):2,jl=class{constructor(){this.reset()}reset(){this.limit=3,this.retry=24e3,this.lastUp=-1/0,this.restart()}restart(){this.start=null,this.frames=0,this.good=0}sample(t,e,i){if(this.start===null){this.start=t+2e3;return}if(t<this.start)return;this.frames++;let s=t-this.start;if(s<4e3)return;let r=1e3*this.frames/s;this.start=t,this.frames=0,r<e*.85&&i>0?(this.retry=t-this.lastUp<14e3?Math.min(24e4,this.retry*2):24e3,this.limit=i-1,this.restart()):r>=e*.97&&this.limit<3?(this.good+=s,this.good>=this.retry&&(this.limit++,this.lastUp=t,this.restart())):this.good=0}};function Gf(n){let t=new Uint8Array(65536);for(let i=0;i<32;i++)for(let s=0;s<32;s++){let r=(i*32+s)*64;for(let o=0;o<n.uNLP.value;o++){let a=n.uLP.value[o];Math.max(Math.abs(s*32-496-a.x),Math.abs(i*32-496-a.y))<=a.w*1.17+16&&(t[r++]=o+1)}}let e=new qi(t,512,32);return e.needsUpdate=!0,e}function eu(n,t,e){let i=t.geometry,s=i.attributes.position,r=i.index?.array,o=new Map;for(let a=0;a<(r?.length??s.count);a+=3){let l=r?r[a]:a,c=r?r[a+1]:a+1,u=r?r[a+2]:a+2,p=Math.floor(s.getX(l)/e)+","+Math.floor(s.getY(l)/e);o.has(p)||o.set(p,[]),o.get(p).push(l,c,u)}for(let a of o.values()){let l=new tn;for(let[f,d]of Object.entries(i.attributes))l.setAttribute(f,d);l.setIndex(a);let c=new ii,u=new V;for(let f of a)c.expandByPoint(u.fromBufferAttribute(s,f));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new Tn);let p=new ke(l,t.material);p.layers.enable(2),p.matrixAutoUpdate=!1,n.add(p)}}var Un=Math.PI/180,qf=26*Un,vb=Math.sin(qf),_b=Math.cos(qf),g_=n=>{let t=parseInt(n.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},No=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Fe=No(2026),De=(n,t)=>n+(t-n)*Fe(),nu=62,zn={names:[],ramps:[],noise:[],emis:[],flick:[],kind:[]};function se(n,t,e={}){let i=zn.names.indexOf(n);if(i>=0)return i;let s=t.map(g_),r=[],o=Math.max(1,s.length-1);for(let a=0;a<nu;a++){let l=a/(nu-1)*o,c=Math.min(s.length-1,Math.floor(l)),u=Math.min(s.length-1,c+1),p=l-c,f=p*p*(3-2*p);r.push([s[c][0]*(1-f)+s[u][0]*f,s[c][1]*(1-f)+s[u][1]*f,s[c][2]*(1-f)+s[u][2]*f])}return zn.names.push(n),zn.ramps.push(r),zn.noise.push(e.noise??.03),zn.emis.push(e.emis?typeof e.emis=="number"?e.emis:1:0),zn.flick.push(e.flick??0),zn.kind.push(e.kind??(e.streak?5:0)),zn.names.length-1}var en=(n,t,e=0,i=1)=>se(n,[t,t],{emis:i,flick:e,noise:0});function iu(){let n=Math.max(1,zn.names.length),t=64,e=new Float32Array(t*n*4);for(let s=0;s<n;s++){for(let r=0;r<nu;r++)e.set([...zn.ramps[s][r],1],(s*t+r)*4);e.set([zn.noise[s],zn.emis[s],zn.flick[s],zn.kind[s]],(s*t+62)*4)}let i=new qi(e,t,n,$n,kn);return i.minFilter=i.magFilter=Ke,i.needsUpdate=!0,i}var x_=16,Yf=256,ec=new Map;function nc(n={}){let t=x_++;return ec.set(t,n),t}function Hn(n,t=1){return n*Yf+(t&255)}function Zf(n){return Math.floor(n/Yf)}var hn=class{constructor(){this.indices=[],this.p=[],this.n=[],this.m=[],this.i=[]}add(t,e,i){t.attributes.normal||t.computeVertexNormals();let s=t,r=this.m.length,o=s.index?.count??s.attributes.position.count;for(let u=0;u<o;u++)this.indices.push(r+(s.index?s.index.getX(u):u));let a=s.attributes.position,l=s.attributes.normal,c=a.count;for(let u=0;u<c;u++)this.p.push(a.getX(u),a.getY(u),a.getZ(u)),this.n.push(l.getX(u),l.getY(u),l.getZ(u)),this.m.push(e),this.i.push(i);t.dispose?.()}geometry(){let t=new tn;return t.setAttribute("position",new Xe(this.p,3)),t.setAttribute("normal",new Xe(this.n,3)),t.setAttribute("aMat",new Xe(this.m,1)),t.setAttribute("aId",new Xe(this.i,1)),this.indices.length&&t.setIndex(this.indices),t.computeBoundingSphere(),t}},Kn=class{constructor(t,e,i,s={},r=null){this.b=t,this.T=e,this.tag=i,this.info=s,this.objId=r!==null?r:nc({...s,tag:i}),this.keys=new Map,this.nextSub=1}id(t){let e=t||"x";if(!this.keys.has(e)){let i=Math.min(255,this.nextSub++);this.keys.set(e,Hn(this.objId,i))}return this.keys.get(e)}add(t,e,i,s=null){t.applyMatrix4(this.T),this.b.add(t,e,s!==null?s:this.id(i))}},Vf=new we,Wf=new In,Xf=new Ai,v_=new V,__=new V,y_=new V(0,0,1);function su(n){n.attributes.uv&&n.deleteAttribute("uv"),n.attributes.uv1&&n.deleteAttribute("uv1")}function ic(n,t,e,i){return Xf.set(e[0],e[1],e[2],"XYZ"),Wf.setFromEuler(Xf),Vf.compose(__.set(t[0],t[1],t[2]),Wf,v_.set(i[0],i[1],i[2])),n.applyMatrix4(Vf),su(n),n}var O=(n,t,e=[0,0,0])=>ic(new hs(1,1,1),n,e,t);function xt(n,t,e=14,i=[1,1,1],s=[0,0,0]){let r=new yo(1,e,Math.max(8,Math.round(e*.7)));return r.rotateX(Math.PI/2),ic(r,n,s,[t*i[0],t*i[1],t*i[2]])}function Ft(n,t,e,i,s=14,r=[0,0,0]){let o=new Ns(e,t,i,s,1);if(o.rotateX(Math.PI/2),o=ic(o,n,r,[1,1,1]),s<=8){let a=o.toNonIndexed();return o.dispose(),a.computeVertexNormals(),a}return o}function Vt(n,t,e,i,s=8){let r=new V(...n),o=new V(...t),a=o.clone().sub(r),l=a.length()||.001,c=new Ns(i,e,l,s,1);c.rotateX(Math.PI/2);let u=a.normalize(),p=new In;return u.z<-.9999?p.setFromAxisAngle(new V(1,0,0),Math.PI):p.setFromUnitVectors(y_,u),c.applyMatrix4(new we().compose(r.add(o).multiplyScalar(.5),p,new V(1,1,1))),su(c),c}function si(n,t,e){let i=new mr(n.map(r=>new zt(r[0],r[1]))),s=new _o(i,{depth:e-t,bevelEnabled:!1});return s.rotateX(Math.PI/2),s.translate(0,e,0),su(s),s}function ji(n,t,e,i,s,r=0){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=-a/l,u=o/l;u<0&&(c=-c,u=-u);let p=[n[0]+c*r,n[1]+u*r],f=[t[0]+c*r,t[1]+u*r],d=[f[0]-c*s,f[1]-u*s],h=[p[0]-c*s,p[1]-u*s];return si([p,f,d,h],e,i)}function Jf(n,t,e,i=9.5,s=4,r=3.2){let o=[],a=[];for(let f=0;f<10;f++){let d=f/10*Math.PI*2+Math.PI/2,h=f%2===0?i:s;a.push([n+Math.cos(d)*h,t,e+Math.sin(d)*h])}let l=[n,t-r,e],c=[n,t+r,e],u=(f,d,h)=>{o.push(f[0],f[1],f[2],d[0],d[1],d[2],h[0],h[1],h[2])};for(let f=0;f<10;f++){let d=a[f],h=a[(f+1)%10];u(l,d,h),u(c,h,d)}let p=new tn;return p.setAttribute("position",new Xe(o,3)),p.computeVertexNormals(),p}function $f(n,t,e,i=56,s=.8){let r=new Ns(1,1,s,i);return r.rotateX(Math.PI/2),ic(r,n,[0,0,0],[t,e,1])}function Kf(n,t,e,i,s,r,o,a,l=64,c=null,u=.22){let p=[0,.25,.5,.78,1],f=[0,.72,1,.62,-.15],d=p.length,h=[],_=[];for(let x=0;x<=l;x++){let y=x/l*Math.PI*2,T=Math.cos(y),S=Math.sin(y),A=1;if(c!==null){let v=Math.abs((y-c+Math.PI*3)%(Math.PI*2)-Math.PI);A=ze(u*.45,u*1.35,v)}let M=a*(.9+.1*Math.sin(y*5+.7))*(.12+.88*A);for(let v=0;v<d;v++){let b=p[v],N=i+(r-i)*b,C=s+(o-s)*b;h.push(n+T*N,t+S*C,e+f[v]*M)}}for(let x=0;x<l;x++)for(let y=0;y<d-1;y++){let T=x*d+y,S=(x+1)*d+y,A=(x+1)*d+(y+1),M=x*d+(y+1);_.push(T,M,A,T,A,S)}let m=new tn;return m.setAttribute("position",new Xe(h,3)),m.setIndex(_),m.computeVertexNormals(),m}var tc=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function jf(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(tc(e,i)*(1-o)+tc(e+1,i)*o)*(1-a)+(tc(e,i+1)*(1-o)+tc(e+1,i+1)*o)*a}function Vs(n,t,e=4){let i=.5,s=0,r=1;for(let o=0;o<e;o++)s+=i*jf(n*r,t*r),r*=2,i*=.5;return s}function sc(n,t,e=4){let i=.5,s=0,r=1,o=1;for(let a=0;a<e;a++){let l=1-Math.abs(2*jf(n*r,t*r)-1);l=l*l*o,o=Math.min(1,Math.max(.25,l*1.8)),s+=i*l,r*=2.05,i*=.5}return s}var ze=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};var ru=`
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
}`,M_=`
varying float vClipZ;
void main() {
  float d = clamp(vClipZ, 0.0, 1.0);
  float hi = floor(d * 255.0) / 255.0;
  float lo = fract(d * 255.0);
  gl_FragColor = vec4(hi, lo, 0.0, 1.0);
}`,b_=`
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
}`,S_=`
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
}`;function Qf(n){return new rn({uniforms:{uRamps:{value:n},uGrid:{value:null},uTaps:{value:12},uMovingShadow:{value:null},uShadowTex:{value:null},uShadowVP:{value:new we},uL1:{value:new V(-.52,-.44,.73).normalize()},uL2:{value:new V(.68,.32,.52).normalize()},uC1:{value:new V(.78,.84,.96)},uC2:{value:new V(.32,.24,.18)},uAmb:{value:new V(.32,.36,.52)},uCamPos:{value:new V(0,-680,260)},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uTime:{value:0},uWindSway:{value:1},uShadowStr:{value:1},uPoolGain:{value:1},uWinEmis:{value:1},uLampEmis:{value:1},uSkyGain:{value:.92},uFlick:{value:new Float32Array(16).fill(1)},uLP:{value:Array.from({length:64},()=>new Qe)},uLPGrp:{value:new Float32Array(64)},uNLP:{value:0},uPondC:{value:new zt(-66,-20)}},vertexShader:ru,fragmentShader:b_,side:bn})}var tp=()=>new rn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:ru,fragmentShader:S_,side:bn}),ep=()=>new rn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:ru,fragmentShader:M_,side:bn});function np(n,t,e){let i=new tn,s=new Float32Array(n*4),r=new Float32Array(n*3),o=No(12945);for(let c=0;c<s.length;c++)s[c]=o();for(let c=3;c<s.length;c+=4)s[c]=Math.pow(s[c],1.8);i.setAttribute("position",new an(r,3)),i.setAttribute("aS",new an(s,4)),i.boundingSphere=new Tn(new V,1e5);let a=new rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new zt(6,2)},uDrift:{value:new V},uBoxMin:{value:t},uBoxSize:{value:e},uDay:{value:0},uSz:{value:1}},vertexShader:`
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
      }`}),l=new Ds(i,a);return l.frustumCulled=!1,l}function ip(n){let e=n.length*20,i=new Float32Array(e*3),s=new Float32Array(e*4),r=new Float32Array(e*4);n.forEach((c,u)=>{let p=c[3]??1;for(let f=0;f<20;f++){let d=u*20+f;s.set([f/20,Math.random(),Math.random(),Math.random()],d*4),r.set([c[0],c[1],c[2],p],d*4)}});let o=new tn;o.setAttribute("position",new an(i,3)),o.setAttribute("aS",new an(s,4)),o.setAttribute("aO",new an(r,4)),o.boundingSphere=new Tn(new V,1e5);let a=new rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new zt(6,2)},uSz:{value:1},uDay:{value:0}},vertexShader:`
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
      }`}),l=new Ds(o,a);return l.frustumCulled=!1,l}function sp(n=180){let t=new Float32Array(n*3),e=new Float32Array(n*3),i=new Float32Array(n),s=new tn;s.setAttribute("position",new an(t,3)),s.setAttribute("aCol",new an(e,3)),s.setAttribute("aSz",new an(i,1)),s.boundingSphere=new Tn(new V,1e5);let r=new rn({transparent:!0,depthWrite:!1,uniforms:{uSz:{value:1}},vertexShader:`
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
      }`}),o=new Ds(s,r);o.frustumCulled=!1;let a=[],l=0;for(let p=0;p<n;p++)a.push({x:0,y:0,z:-999,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.9,b:.4});function c(p,f,d,h=26,_=[[1,.88,.35],[1,.97,.78],[.65,.88,1]]){for(let m=0;m<h;m++){let x=a[l];l=(l+1)%n;let y=Math.random()*Math.PI*2,T=8+Math.random()*24,S=_[m%_.length];x.x=p+(Math.random()-.5)*6,x.y=f+(Math.random()-.5)*6,x.z=d+(Math.random()-.5)*6,x.vx=Math.cos(y)*T,x.vy=Math.sin(y)*T,x.vz=14+Math.random()*26,x.life=.75+Math.random()*.75,x.maxLife=x.life,x.r=S[0],x.g=S[1],x.b=S[2]}}function u(p){let f=!1;for(let d=0;d<n;d++){let h=a[d];if(h.life>0){f=!0,h.life-=p,h.x+=h.vx*p,h.y+=h.vy*p,h.z+=h.vz*p,h.vz-=28*p;let _=Math.max(0,h.life/h.maxLife);t[d*3]=h.x,t[d*3+1]=h.y,t[d*3+2]=h.z,e[d*3]=h.r,e[d*3+1]=h.g,e[d*3+2]=h.b,i[d]=_>.15?1.5+_*2.2:0}else i[d]>0&&(f=!0,i[d]=0)}f&&(s.attributes.position.needsUpdate=!0,s.attributes.aCol.needsUpdate=!0,s.attributes.aSz.needsUpdate=!0)}return{points:o,spawn:c,tick:u}}function rp({cx:n=0,cy:t=0,ax:e=54,ay:i=36,z:s=.76,maxSegs:r=4096,life:o=15.5}={}){let a=r*6,l=new Float32Array(a*3),c=new Float32Array(a*3);for(let M=0;M<a;M++)c[M*3+1]=-1e5;let u=new tn,p=new an(l,3),f=new an(c,3);p.setUsage(Xl),f.setUsage(Xl),u.setAttribute("position",p),u.setAttribute("aMeta",f),u.boundingSphere=new Tn(new V(n,t,s),1e5);let d=new rn({transparent:!0,depthTest:!0,depthWrite:!1,side:bn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uLife:{value:o},uDay:{value:0}},vertexShader:`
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
      }`}),h=new ke(u,d);h.frustumCulled=!1;let _=0,m=!1,x=Math.max(4,e-1.4),y=Math.max(4,i-1.4);function T(M,v,b,N,C,D,k,z,I,q,W,H){let ot=_*6;_=(_+1)%r;let j=(it,lt,wt,Zt,st,vt)=>{let St=(ot+it)*3;l[St]=lt,l[St+1]=wt,l[St+2]=s,c[St]=Zt,c[St+1]=st,c[St+2]=vt};j(0,M,v,-1,C,D),j(1,b,N,1,C,D),j(2,k,z,-1,W,H),j(3,b,N,1,C,D),j(4,I,q,1,W,H),j(5,k,z,-1,W,H),m=!0}function S(M=.26){let v=!1,b=!1,N=0,C=0,D=0,k=0,z=0,I=0,q=0,W=0,H=0;return{breakStroke(){v=!1,b=!1,H=0},step(ot,j,it,lt,wt=1){let Zt=((ot-n)/x)**2+((j-t)/y)**2<=1;if(!lt||!Zt){v=!1,b=!1,H=0;return}if(!v){v=!0,b=!1,N=ot,C=j,D=it,k=wt*.45,H=0;return}let st=ot-N,vt=j-C,St=Math.hypot(st,vt);if(St>6.5){N=ot,C=j,D=it,k=wt*.45,b=!1,H=0;return}if(St<.34)return;H+=St;let Xt=-vt/St,pt=st/St,$t=.48+.52*Math.min(1,H/2.2),re=M*$t*(.78+.24*Math.min(1.3,wt)),Qt=ot+Xt*re,de=j+pt*re,ge=ot-Xt*re,dt=j-pt*re;if(!b){let _t=re*.45;z=N+Xt*_t,I=C+pt*_t,q=N-Xt*_t,W=C-pt*_t,b=!0}T(z,I,q,W,D,k,Qt,de,ge,dt,it,wt),N=ot,C=j,D=it,k=wt,z=Qt,I=de,q=ge,W=dt}}}function A(M,v=0){m&&(p.needsUpdate=!0,f.needsUpdate=!0,m=!1),d.uniforms.uTime.value=M,d.uniforms.uDay.value=v}return{mesh:h,makeEmitter:S,update:A}}var ou=`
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
}`,op=`
uniform sampler2D tC, tI, tLights;
uniform int uBlur;
uniform vec2 res;
${ou}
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
}`,rc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;var w_=[[72,6,["C G3 A G2","C E6","C G3 A G2","C E6","G d4 d2","G B6","C c4 c2","C G6","F A4 A2","F c3 B A2","C G3 A G2","C E6","F A4 A2","F c3 B A2","C G3 A G2","C E6","G d4 d2","G f3 d B2","C c6","A e6","C c2 G2 E2","G G3 F D2","C C6","C -6"]],[92,8,["C G3 F E2 D2","C C2 D2 E2 C2","F D E F D E3 D","C C2 B,2 C4","C G3 F E2 D2","C C2 D2 E2 C2","F D E F D E3 D","C C2 B,2 C4","G D3 E F2 D2","C E3 F G2 D2","D E F G2 A B c2","G B2 A2 G4","C G3 F E2 D2","C C2 D2 E2 C2","F A A A A G3 F","C E2 D2 C4"]],[90,6,["G -4 G,2","C C2 C D C B,","F A,2 A,2 A,2","D D2 D E D C","G B,2 G,2 G,2","E E2 E F E D","A C2 A,2 G, G,","F A,2 D2 B,2","C C4 G,2","C C2 C2 C2","G B,4 B,2","A C2 B,2 A,2","G G,4 G,2","C E2 D2 C2","F G2 G,2 G, G,","G A,2 D2 B,2","C C6","C -6"]]],E_={C:[48,55,64],G:[43,55,59],F:[41,53,57],A:[45,52,60],D:[50,57,65],E:[40,55,59]},xs=[],Tr=.3;for(let[n,t,e]of w_){let i=30/n;for(let s of e){let[r,...o]=s.split(" "),[a,l,c]=E_[r],u=Tr;o[0][0]!=="-"&&xs.push([u,a,i*t,.105],[u+2*i,l,i*3,.062],[u+i*(t-2),c,i*2,.058]);for(let p of o){let f=Number(p.at(-1))||1;if(p[0]!=="-"){let d=60+[0,2,4,5,7,9,11]["CDEFGAB".indexOf(p[0].toUpperCase())]+(p.includes(",")?-12:p[0]===p[0].toLowerCase()?12:0);xs.push([Tr,d,i*f,.14]),f>=3&&xs.push([Tr+.036,d+12,i*f,.035])}Tr+=f*i}}Tr+=2.2}xs.sort((n,t)=>n[0]-t[0]);function ap(n=!0){let t,e,i,s=0,r,o=!1,a=!1,l=.32;function c([h,_,m,x]){let y=Math.max(t.currentTime+.008,r+h),T=t.createOscillator(),S=t.createGain();T.setPeriodicWave(u),T.frequency.value=440*2**((_-69)/12);let A=y+m+1.6;S.gain.setValueAtTime(0,y),S.gain.linearRampToValueAtTime(x,y+.026),S.gain.exponentialRampToValueAtTime(x*.32,y+m*.95),S.gain.exponentialRampToValueAtTime(1e-5,A),T.connect(S).connect(e),T.start(y),T.stop(A),T.onended=()=>{T.disconnect(),S.disconnect()}}let u;function p(){for(;r+xs[s][0]<t.currentTime+.65;)r+xs[s][0]>=t.currentTime-.05&&c(xs[s]),++s===xs.length&&(s=0,r+=Tr)}function f(){if(!o||a){clearInterval(i),i=null,t&&t.suspend();return}if(!t){t=new AudioContext,u=t.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.29,.095,.044,.018,.009])),e=t.createGain(),e.connect(t.destination);let h=t.createDelay(),_=t.createGain();h.delayTime.value=.277,_.gain.value=.18,e.connect(h).connect(_).connect(h),_.connect(t.destination),r=t.currentTime}e.gain.setTargetAtTime(l,t.currentTime,.045),t.resume().catch(()=>{}),i||(p(),i=setInterval(p,180))}let d=()=>{o&&!a&&t?.state==="suspended"&&f()};return n&&window.addEventListener("pointerdown",d),n&&window.addEventListener("keydown",d),{set(h,_){o=h,l=Math.min(100,Math.max(0,_))*.01,f()},pause(h){a=h,f()},get state(){return t?.state??"off"}}}var g={},oc=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),r=o=>Math.round((i>>o&255)*(1-e)+(s>>o&255)*e);return"#"+(1<<24|r(16)<<16|r(8)<<8|r(0)).toString(16).slice(1)},T_=n=>[oc(n,"#0d1138",.55),oc(n,"#1d2258",.26),n,oc(n,"#fff3de",.26),oc(n,"#ffffff",.46)],Rr=(n,t)=>se("c"+n,T_(n),t),A_=["#2d3d82","#526ac2","#88a1ea","#c2d3fa","#eaf1ff","#ffffff"];function R_(){g.snow=se("snow",A_,{noise:.04}),g.roofSnow=se("roofSnow",["#2a397a","#4e66bc","#849de6","#bfd1f8","#e8f0ff","#fdfeff"],{noise:.06,kind:9}),g.snowrim=se("snowrim",["#3c4e9a","#6880d4","#a4b9f4","#dce7ff","#fcfdff"],{noise:.04}),g.ground=se("ground",["#233070","#4256ad","#6e85d8","#a2b7f2","#d6e2fc","#f4f8ff"],{noise:.07}),g.drift=se("drift",["#364892","#6279cc","#9cb2f0","#d6e3ff","#fafcff"],{noise:.05}),g.roof=se("roof",["#1c244e","#303d76","#4a5ca0","#6c80c6"],{noise:.08,kind:10}),g.slate=se("slate",["#121a44","#222e68","#384a8e","#556cb6"],{noise:.07,kind:10}),g.shingleWood=se("shingleWood",["#20130b","#3b2415","#5a3822","#7c5033","#9a6846"],{noise:.07,kind:10}),g.plaster=se("plaster",["#625080","#9282a8","#c8b6c4","#eedcd6","#fbf2ea"],{noise:.05}),g.timber=se("timber",["#1e110a","#3b2214","#5c3822","#7e5032"],{noise:.05,kind:3}),g.brick=se("brick",["#542430","#8a3c3e","#bc5a42","#dc7e54","#f2a672"],{noise:.08,kind:1}),g.stone=se("stone",["#3a3c62","#5c608a","#868ab0","#b2b6d6"],{noise:.08,kind:2}),g.stonel=se("stonel",["#5c4c62","#8c746c","#bc9e8a","#e0c4a8","#f4dec2"],{noise:.08,kind:2}),g.wood=se("wood",["#2c1a0e","#4e301c","#724828","#96643a","#b6804e"],{noise:.06,kind:3}),g.woodd=se("woodd",["#1a0f08","#301d11","#4c301c","#684428"],{noise:.05,kind:3}),g.dark=se("dark",["#06081e","#101330","#1c2046"],{noise:.02}),g.iron=se("iron",["#0f1124","#222540","#3a3f5e","#606686"],{noise:.03}),g.green=se("green",["#072620","#104836","#1e724a","#349c60"],{noise:.07}),g.pine=se("pine",["#051913","#0b3123","#154e36","#246d4a","#398960"],{noise:.09,kind:6}),g.spruceA=se("spruceA",["#041510","#092b1f","#134732","#226545","#37835c"],{noise:.09,kind:6}),g.spruceB=se("spruceB",["#05181b","#0b2f31","#164d4b","#266d66","#3d8b80"],{noise:.09,kind:6}),g.spruceC=se("spruceC",["#06170f","#0e2f1d","#1b4b2f","#2d6a42","#438858"],{noise:.09,kind:6}),g.spruceDark=se("spruceDark",["#030f0b","#062017","#0e3726","#195038","#2a6b4d"],{noise:.1,kind:6}),g.pineOlive=se("pineOlive",["#08160b","#132d17","#234925","#386836","#50874b"],{noise:.1,kind:6}),g.firBlue=se("firBlue",["#05161c","#0b2c36","#164854","#266874","#3d8996"],{noise:.09,kind:6}),g.larchWinter=se("larchWinter",["#23160d","#432b19","#6b4528","#94643c","#ba8656"],{noise:.08,kind:3}),g.fir=g.spruceA,g.birch=se("birch",["#4c4a5e","#807e92","#bab8c8","#e2e0ea","#f8f8fc"],{noise:.08,kind:3}),g.red=se("red",["#420c1e","#841628","#c22230","#ea423e","#ff7c5e"],{noise:.03}),g.redS=se("redS",["#601222","#aa1e2e","#e23840","#ff6a58"],{noise:.02}),g.burgundy=se("burgundy",["#320a1c","#68142e","#9c2242","#cc3e5a"],{noise:.03}),g.cream=se("cream",["#70608e","#b0a0b8","#e0d4da","#fff8f2"],{noise:.03}),g.orange=se("orange",["#4e1c10","#923e16","#d4701e","#f6aa3e","#ffd676"],{noise:.05}),g.gold=se("goldm",["#603e10","#a4701e","#e0a632","#ffde66"],{noise:.02}),g.copper=se("copper",["#482014","#823c22","#be6236","#e68e54"],{noise:.04}),g.skin=se("skin",["#a4604c","#d28a68","#f0b692","#ffd8ba"],{noise:.01}),g.blush=se("blush",["#9c404a","#dc6a74","#ff9ea4"],{noise:.01}),g.ice=se("icesurf",["#122c88","#1c44b2","#2c64d8","#4c88f0","#7ebaff"],{noise:.04,kind:4}),g.iceline=en("iceline","#d4ecff",0,.78),g.icicle=en("icicle","#9cedff",0,.9),g.cobA=se("cobA",["#604268","#926c8c","#c098ac","#e6c0c0"],{noise:.12,kind:2}),g.cobB=se("cobB",["#424482","#6466a8","#8c8ec8","#b8bae6"],{noise:.12,kind:2}),g.cobbleStreet=se("cobStreet",["#2e3358","#48507d","#6c75a6","#959ec9","#bcc4e6"],{noise:.1,kind:7}),g.cobbleAlley=se("cobAlley",["#242748","#3b4069","#59608f","#8088b5"],{noise:.11,kind:7}),g.larch=se("larch",["#28150b","#472815","#6e4222","#945d33","#b87a49"],{noise:.07,kind:8}),g.ochre=se("ochre",["#5e4538","#947052","#c8a074","#ebd0a4","#faebd0"],{noise:.05}),g.sageWall=se("sageW",["#3a4c56","#5e767c","#88a4a2","#b8d0c8","#dcece4"],{noise:.05}),g.roseWall=se("roseW",["#5e3a4c","#925e6e","#c48c96","#e6b8bc","#f8dce0"],{noise:.05}),g.terracotta=se("terracotta",["#321214","#5c201e","#8e362c","#bd523e","#dc7458"],{noise:.07,kind:10}),g.lamp=en("lamp","#ffe46c",12,1.26),g.festoon=en("festoon","#ffd658",14,1.2),g.gstar=en("gstar","#ffe84c",11,1.34),g.gold1=en("gold1","#ffd640",9,1.22),g.gold2=en("gold2","#fff4b0",10,1.18),g.fairyR=en("fairyR","#ff664c",9,1.18),g.gem1=en("gem1","#98dcff",9,1.08),g.gem2=en("gem2","#f0a6ff",10,1.08),g.flake=en("flake","#f6faff",10,1.04),g.chalk=en("chalk","#e4eefa",0,.88),g.warm=en("warm","#bc5e20",7,1.05),g.warm2=en("warm2","#e88c36",7,1.14),g.ember=en("ember","#ff6822",7,1.25),g.candle=en("candle","#ffe26a",7,1.2),g.face=en("face","#faeca8",13,1.1),g.bell=se("bellm",["#745012","#b88220","#f0c43e","#fff28c"],{noise:.02}),g.stain1=en("stain1","#ffba34",13,1.16),g.stain2=en("stain2","#ea4232",13,1.12),g.stain3=en("stain3","#46aaf2",13,1.12),g.dog=se("dog",["#804612","#b26216","#e0902e","#f6b856"],{noise:.02}),g.dogw=se("dogw",["#9090ae","#cacae2","#f0f0ff","#ffffff"],{noise:.02}),g.coal=se("coal",["#08081e","#14142e","#242444"],{noise:.02}),g.carrot=se("carrot",["#842e0a","#ca6012","#f69222","#ffba56"],{noise:.02}),g.foam=se("foam",["#90807e","#d0c0ac","#f8eee0","#ffffff"],{noise:.02}),g.mug=se("mug",["#2e160a","#522c12","#92562a","#d08a4e"],{noise:.02}),g.gblue=se("gblue",["#1e2e82","#304cbc","#5078e8","#90b4ff"],{noise:.02}),g.gpur=se("gpur",["#401c62","#7230a0","#a858d2","#de98f6"],{noise:.02})}R_();var Ar=n=>en("glowwin"+n,"#ffc234",n,1.24),C_=n=>en("glowwinC"+n,"#ffea8c",n,1.34),Oo=n=>en("glowbulb"+n,"#ffd650",n,1.22),P_=n=>en("glowbulbB"+n,"#fff6ae",n,1.2);function _s(n,t,e,i,s,r="front",o="wreath"){let l=r==="left"||r==="right",c=r==="front"||r==="left"?-1:1;for(let f=0;f<12;f++){let d=f/12*Math.PI*2,h=l?[t,e+Math.cos(d)*s,i+Math.sin(d)*s]:[t+Math.cos(d)*s,e,i+Math.sin(d)*s];n.add(xt(h,s*.34,8),g.green,o)}let u=l?[t+c*.6,e,i-s*.92]:[t,e+c*.6,i-s*.92],p=l?[.8,s*1.05,s*.62]:[s*1.05,.8,s*.62];n.add(O(u,p),g.redS,o)}function me(n,t,e,i,s,r,o,a,l={}){let{planter:c=!0,shutters:u=!1}=l,p=t==="left"||t==="right",f=t==="front"||t==="left"?-1:1,d=(_,m,x)=>p?[e+f*m,_,x]:[_,e+f*m,x],h=(_,m,x)=>p?[m,_,x]:[_,m,x];if(n.add(O(d(i,.55,s),h(r+2.6,1.4,o+2.6)),g.timber,"win"),n.add(O(d(i,1.05,s),h(r,.7,o)),Ar(a),"win"),n.add(O(d(i,1.25,s-o*.06),h(r*.66,.5,o*.66)),C_(a),"win"),n.add(O(d(i,1.5,s),h(.85,.6,o+.2)),g.timber,"win"),n.add(O(d(i,1.5,s),h(r+.2,.6,.85)),g.timber,"win"),n.add(O(d(i,1.4,s+o/2+1.4),h(r+2.8,1.6,.95)),g.snowrim,"rsnow"),u)for(let _ of[-1,1])n.add(O(d(i+_*(r/2+2.2),.9,s),h(2.2,.9,o+1.2)),g.green,"shut");if(c){n.add(O(d(i,2.1,s-o/2-1.5),h(r+1.8,2.2,1.7)),g.wood,"plant"),n.add(O(d(i,2.1,s-o/2-.5),h(r+1.6,2.3,.85)),g.snowrim,"rsnow");for(let _=0;_<3;_++)n.add(xt(d(i-r/3+_*r/3,2.5,s-o/2-.3),1.1,8),g.green,"plant");n.add(xt(d(i+(Fe()-.5)*r*.5,3.2,s-o/2-.1),.5,6),g.redS,"plant")}}function Uo(n,t,e){t.forEach((i,s)=>{n.add(xt(i,.88,8),s%3===0?P_(e):Oo(e),"bulbs")})}function lp(n,t={}){let e=t.hw??25,i=t.d??34,s=i/2,r=t.wh??33,o=t.rise??23,a=!!t.brick,l=t.gi??1,c=4.6,u=4.2,p=a?g.brick:g.plaster,f=3.2,d=f+r,h=d+o,_=o/e,m=I=>h-Math.abs(I)*_;if(n.add(O([0,0,f/2],[2*e+2.4,i+2.4,f]),g.stone,"found"),n.add(si([[-e,f],[e,f],[e,d],[0,h-.4],[-e,d]],-s,s),p,"wall"),a)for(let I of[-1,1])for(let q of[-1,1])n.add(O([I*e,q*s,f+r/2],[2.4,2.4,r]),g.stone,"quoin");else{for(let I of[-s,s]){let q=I<0?-1:1,W=I+q*.45;for(let H of[-e,-e*.5,0,e*.5,e]){let ot=H===0?h-f-.8:Math.abs(H)<e?m(H)-f-.6:r;n.add(O([H,W,f+ot/2],[1.7,.9,ot]),g.timber,"beam")}for(let H of[f+.5,f+r*.5,d-.5])n.add(O([0,W,H],[2*e+.8,.9,1.7]),g.timber,"beam");for(let H of[-1,1])n.add(Vt([H*e*.5,W,f+r*.5],[H*e,W,d],.78,.78,6),g.timber,"beam"),n.add(Vt([H*e*.5,W,f+r*.5],[H*e*.14,W,f+.8],.78,.78,6),g.timber,"beam")}for(let I of[-e,e]){let q=I<0?-1:1,W=I+q*.45;for(let H of[-s,-s*.33,s*.33,s])n.add(O([W,H,f+r/2],[.9,1.7,r]),g.timber,"beam");for(let H of[f+.5,f+r*.5,d-.5])n.add(O([W,0,H],[.9,i+.8,1.7]),g.timber,"beam");for(let H of[-1,1])n.add(Vt([W,H*s*.33,f+r*.5],[W,H*s,d],.75,.75,6),g.timber,"beam")}}let x=7.4,y=9;n.add(O([0,-s-1.5,1],[10.6,3.2,2]),g.stone,"found"),n.add(O([0,-s-.5,f+7.6],[8.8,1.4,15.2]),g.woodd,"door"),n.add(O([0,-s-1.3,f+7.4],[6.6,.7,13.4]),g.wood,"door"),n.add(xt([2,-s-1.9,f+6.8],.65,8),g.gold,"door"),n.add(O([0,-s-2.3,f+15.8],[10.8,3.8,1.3]),g.woodd,"door"),n.add(O([0,-s-2.3,f+16.9],[11.2,4.2,1.2]),g.snowrim,"rsnow"),_s(n,0,-s-2,f+10.6,2.4,"front","wreath"),n.add(O([-5.8,-s-1.8,f+12.2],[1.5,1.5,2.4]),Oo(l),"bulbs");for(let I of[-e*.62,e*.62])me(n,"front",-s,I,f+9.4,x,y,l,{planter:!0,shutters:a});for(let I of[-e*.46,e*.46])me(n,"front",-s,I,f+24.4,x*.88,y*.86,l,{planter:!a,shutters:a});me(n,"front",-s,0,d+o*.38,6.8,8.2,l,{planter:!1});for(let I of[-e*.54,e*.54])me(n,"back",s,I,f+9.4,x,y,l,{planter:!0,shutters:a}),me(n,"back",s,I,f+24.4,x*.86,y*.84,l,{planter:!1,shutters:a});me(n,"back",s,0,d+o*.38,6.4,7.6,l,{planter:!1});for(let[I,q]of[["left",-e],["right",e]])for(let W of[-s*.48,s*.48])me(n,I,q,W,f+9.4,6.6,8.6,l,{planter:!0,shutters:a}),me(n,I,q,W,f+24.4,6.2,8,l,{planter:!1,shutters:a});let T=a?g.terracotta:l%2===0?g.slate:g.shingleWood,S=e+c,A=m(S),M=-s-u,v=s+u,b=Math.max(e*.65,S-1.5),N=m(b);for(let I of[-1,1]){n.add(ji([0,h+.6],[I*S,A+.6],M,v,2.5,0),T,"roof"),n.add(ji([0,h+.65],[I*b,N+.65],M+1,v-1,1.85,1.65),g.roofSnow,"rsnow");let q=I*S*.75,W=m(Math.abs(q))+2.35;n.add(O([q,0,W],[1.05,v-M-3.2,1.15]),g.timber,"beam")}if(n.add(Ft([0,0,h+1.95],1.4,1.4,v-M-1.8,10,[Math.PI/2,0,0]),g.roofSnow,"rsnow"),i>=31){let I=t.chimLeft?1:-1,q=I*e*.46,W=m(Math.abs(q))+1.4;n.add(O([q+I*1.4,-s*.12,W],[e*.48,6.4,5.4]),p,"wall"),n.add(O([q+I*(e*.24+1.55),-s*.12,W+.2],[.7,3,3.4]),Ar(l),"win");for(let H of[-1,1])n.add(O([q+I*1.6,-s*.12+H*2,W+3.4],[e*.56,4.4,.9],[-H*.48,0,0]),T,"roof"),n.add(O([q+I*1.5,-s*.12+H*1.85,W+4],[e*.48,3.6,.65],[-H*.48,0,0]),g.roofSnow,"rsnow")}for(let[I,q]of[[M-.5,-1],[v+.5,1]]){let W=[];for(let H of[-1,1])for(let ot=0;ot<=6;ot++){let j=H*S*ot/6;W.push([j,I,m(j)+.2])}q<0?Uo(n,W,t.bulbGi??6):Uo(n,W.filter((H,ot)=>ot%2===0),t.bulbGi??6)}for(let I of[-1,1])for(let q=0;q<7;q++)if(Fe()<.72){let W=-s+q*i/6;n.add(Vt([I*S,W,A-.8],[I*S,W,A-De(3,7.2)],.52,.05,6),g.icicle,"ice")}let C=e*(t.chimLeft?-.44:.44),D=s*.25,k=h+12.5,z=m(C)-4;return n.add(O([C,D,(z+k)/2],[7.2,7.2,k-z]),g.brick,"chim"),n.add(O([C,D,k-.5],[8.6,8.6,1.5]),g.stone,"chim"),n.add(O([C,D,k+.45],[5.2,5.2,.8]),g.dark,"chim"),n.add(O([C,D,k+.8],[8.8,8.8,1.2]),g.snowrim,"rsnow"),{chimney:[C,D,k+2.4],hw:e,hd:s,zR:h}}var Fo=[{name:"Gl\xFChwein & Spiced Cider",stripeA:"red",stripeB:"cream",msg:"Steaming Gl\xFChwein & spiced hot cider!"},{name:"Raclette & Fondue Hut",stripeA:"burgundy",stripeB:"gold",msg:"Melted alpine Raclette over warm bread!"},{name:"Bratwurst & Pretzel Grill",stripeA:"red",stripeB:"cream",msg:"Sizzling N\xFCrnberg sausages & warm pretzels!"},{name:"Roasted Chestnuts",stripeA:"burgundy",stripeB:"gold",msg:"Hot roasted chestnuts in paper cones!"},{name:"Lebkuchen Gingerbread",stripeA:"burgundy",stripeB:"cream",msg:"Warm honey Lebkuchen & frosted hearts!"},{name:"Stollen & Marzipan",stripeA:"red",stripeB:"cream",msg:"Dresdner Christstollen & almond marzipan!"},{name:"Candied Almonds & Cr\xEApes",stripeA:"green",stripeB:"cream",msg:"Cinnamon roasted almonds & sweet cr\xEApes!"},{name:"Hot Spiced Apple Punch",stripeA:"red",stripeB:"gold",msg:"Cinnamon apple Kinderpunsch & cloves!"},{name:"Hand-Carved Wooden Toys",stripeA:"green",stripeB:"cream",msg:"Erzgebirge wooden trains & rocking horses!"},{name:"Nutcrackers & Music Boxes",stripeA:"burgundy",stripeB:"cream",msg:"Hand-painted nutcrackers & Swiss music boxes!"},{name:"Beeswax Candles & Lanterns",stripeA:"green",stripeB:"gold",msg:"Golden beeswax candles & brass star lanterns!"},{name:"Alpine Wool & Mittens",stripeA:"red",stripeB:"cream",msg:"Hand-knitted wool scarves, hats & mittens!"},{name:"Blown Glass Baubles",stripeA:"green",stripeB:"cream",msg:"Hand-blown silvered glass tree ornaments!"},{name:"Pine Wreaths & Mistletoe",stripeA:"green",stripeB:"gold",msg:"Fresh fir Advent wreaths & red ribbons!"},{name:"Church-Steps Choir Cocoa",stripeA:"burgundy",stripeB:"cream",msg:"Whipped-cream hot cocoa by the church steps!"},{name:"Rinkside Waffles & Cocoa",stripeA:"red",stripeB:"cream",msg:"Crisp Belgian waffles & hot chocolate by the ice!"}];function cp(n,t={}){let s=t.gi??7,r=t.theme??0,o=Fo[r%Fo.length],a=Oo(s),l=23;n.add(O([0,0,.8],[32+2.2,16+2.2,1.6]),g.woodd,"base"),n.add(O([0,0,.45],[32+3.4,16+3.4,.9]),g.snowrim,"rsnow");for(let M of[-1,1]){for(let v of[-1,1])n.add(O([M*15,v*7,1.4+l/2],[2.1,2.1,l]),g.wood,"post");n.add(O([M*(16-.9),.5,6.2],[1.4,16-2.4,9.6]),g.woodd,"wall"),n.add(O([M*(16-.9),0,l+.6],[1.8,16,1.8]),g.wood,"post"),n.add(Vt([M*(16-1.4),-7,l-5],[M*10,-7,l+.4],.7,.7,6),g.wood,"post")}n.add(O([0,-7,l+.6],[32,1.8,1.8]),g.wood,"post"),n.add(O([0,7,l+.6],[32,1.8,1.8]),g.wood,"post"),n.add(O([0,8-.9,1.4+l/2],[30,1.6,l]),g.wood,"wall"),n.add(O([0,6,l*.58],[32-4.4,.9,l*.5]),g.warm,"back"),n.add(O([0,8-2.4,l*.6],[32-8.8,.7,l*.34]),g.warm2,"back");for(let M of[-10,0,10])n.add(O([M,8+.1,1.4+l/2],[1.4,.8,l]),g.woodd,"post");n.add(O([0,8+.1,12],[32-1.5,.8,1.4]),g.woodd,"post"),me(n,"back",8+.1,0,16.5,7,6,s,{planter:!1,shutters:!0});for(let M=0;M<4;M++)n.add(Ft([-8+M%2*2.2,8+2.2,2.4+Math.floor(M/2)*1.8],1.1,1.1,5.2,10,[0,Math.PI/2,0]),g.wood,"goods");n.add(O([8.5,8+2.4,4],[5.4,4.2,5.4]),g.wood,"goods"),n.add(O([8.5,8+2.4,7],[5.6,4.4,.8]),g.snowrim,"rsnow"),n.add(O([0,-8+2.6,6],[32-1.6,5,9.4]),g.wood,"counter"),n.add(O([0,-8+2.6,11.1],[32,5.8,1.2]),g.cream,"counter");let c=null;if(r===0){n.add(Ft([-6.5,-8+2.6,14.2],3.8,3.4,4.6,14),g.copper,"goods"),n.add(Ft([-6.5,-8+2.6,16.5],3.1,3.1,.6,14),g.ember,"goods");for(let M=0;M<5;M++){let v=0+M*3;n.add(Ft([v,-8+2.4,13.3],1.1,1.2,2.6,10),M%2?g.redS:g.mug,"goods"),n.add(Ft([v,-8+2.4,14.7],1,1,.6,10),g.foam,"goods")}for(let M of[-8,0,8])n.add(Ft([M,8-3.6,14.2],2.6,2.6,5,12,[Math.PI/2,0,0]),g.wood,"goods");c=[-6.5,-8+2.6,17.5]}else if(r===1){for(let M of[-9.5,0,9.5])n.add(xt([M-1,-8-1.4,l-6.8],1.45,10),g.orange,"heart"),n.add(xt([M+1,-8-1.4,l-6.8],1.45,10),g.orange,"heart"),n.add(Vt([M,-8-1.4,l-9.8],[M,-8-1.4,l-6.4],.12,2.2,6),g.orange,"heart"),n.add(xt([M,-8-2.2,l-7.3],.6,6),g.cream,"heart");for(let M=0;M<5;M++){let v=-10+M*5;n.add(O([v,-8+2.6,13.4],[3.4,3,2.8]),g.orange,"goods"),n.add(O([v,-8+2.6,15],[3.6,3.2,.9]),g.cream,"goods"),n.add(xt([v,-8+2.6,15.8],.65,6),g.redS,"goods")}}else if(r===2){let M=[g.redS,g.gold1,g.gblue,g.gpur,g.green,g.gold];for(let v=0;v<5;v++){let b=-10+v*5;n.add(O([b,-8+2.6,13.6],[3.2,3,3.2]),M[v%M.length],"goods"),n.add(O([b,-8+2.6,13.6],[3.4,.7,3.4]),g.gold,"goods")}for(let v of[-1,1]){let b=v*12;n.add(Ft([b,-8+2.2,13.8],1.2,1.2,3.8,10),g.redS,"goods"),n.add(xt([b,-8+2.2,16.4],1.2,10),g.skin,"goods"),n.add(Ft([b,-8+2.2,18],1.1,1.3,1.8,10),g.dark,"goods")}for(let v=0;v<5;v++){let b=-10+v*5;n.add(xt([b,-8-1.2,l-6.8],1.35,10),[g.redS,g.gold1,g.gem1,g.gem2,g.redS][v],"heart")}}else if(r===3){for(let M of[-9,0,9])_s(n,M,8-2.6,15.6,3.2,"front","wreath");for(let M=0;M<6;M++){let v=-10+M*4,b=2.4+M%3*1.1;n.add(Ft([v,-8+2.6,11.9+b/2],.9,.9,b,10),M%2?g.cream:g.redS,"goods"),n.add(xt([v,-8+2.6,12.4+b],.62,6),g.candle,"bulbs")}}else{n.add(Ft([-6,-8+2.6,13.9],3.2,4,3.8,12),g.iron,"goods"),n.add(xt([-6,-8+2.6,16],3,10,[1,1,.5]),g.ember,"bulbs");for(let M=0;M<4;M++){let v=1.2+M*3.6;n.add(Ft([v,-8+2.6,13.2],1.5,1.8,2.6,10),g.wood,"goods"),n.add(xt([v,-8+2.6,14.7],1.5,8,[1,1,.6]),g.orange,"goods")}c=[-6,-8+2.6,17.2]}let u=g[o.stripeA]??g.red,p=g[o.stripeB]??g.cream,f=8,d=32/f;for(let M=0;M<f;M++){let v=-16+d*(M+.5);n.add(O([v,-8-1.6,l-1.2],[d+.1,5.4,1.1],[.42,0,0]),M%2?p:u,"awn")}let h=l+1.4,_=8.4,m=h+_,x=3.2,y=3.2,T=_/16,S=16+x,A=m-S*T;n.add(si([[-16,h],[16,h],[0,m-.4]],-8,8),g.woodd,"wall");for(let M of[-1,1])n.add(ji([0,m+.4],[M*S,A+.4],-8-y,8+y,2,0),g.roof,"roof"),n.add(ji([0,m+.4],[M*(S+.4),A+.1],-8-y-.3,8+y+.3,1.8,1.7),g.snow,"rsnow");n.add(Ft([0,0,m+1.8],1.6,1.6,(8+y)*2+.6,10,[Math.PI/2,0,0]),g.snowrim,"rsnow");for(let M=0;M<=12;M++){let v=-16+M*16*2/12,b=Math.sin(M/12*Math.PI*3)*.8;n.add(xt([v,-12,l-2.8+b],1.55,8,[1.2,.9,.9]),g.green,"garl"),M%2===0&&n.add(xt([v,-8-4.7,l-3.8+b],.8,6),a,"bulbs")}return n.add(O([-1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,.45]),g.redS,"bow"),n.add(O([1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,-.45]),g.redS,"bow"),n.add(xt([0,-8-4.8,l-2.6],1,8),g.redS,"bow"),n.add(O([-16-1.4,-8+.5,l-4.2],[2,2,3]),g.lamp,"lantern"),n.add(O([-16-1.4,-8+.5,l-2.4],[2.4,2.4,.7]),g.iron,"lantern"),n.add(O([16+3.8,-8-.5,6.8],[5.8,1.2,10.6],[0,0,.14]),g.dark,"board"),n.add(O([16+3.8,-8-1.2,8.4],[4,.4,.55],[0,0,.14]),g.chalk,"board"),n.add(O([16+3.8,-8-1.2,6.5],[3,.4,.55],[0,0,.14]),g.chalk,"board"),{steam:c,topL:[-16,-8,h],topR:[16,-8,h]}}function hp(n){n.add(O([0,0,2],[26+3.6,26+3.6,4]),g.stone,"foot"),n.add(O([0,0,4+56/2],[26,26,56]),g.stonel,"tower");for(let y of[22,37,58.5])n.add(O([0,0,y],[26+2.2,26+2.2,1.8]),g.stone,"course");for(let y of[-1,1])for(let T of[-1,1])n.add(O([y*13,T*13,60/2],[3,3,58]),g.stone,"quoin");let r=47.5,o=(y,T,S)=>{n.add(Ft(y,7.6,7.6,1.6,24,T),g.gold,"clock");let A=T[0]!==0?[y[0],y[1]-.6,y[2]]:[y[0]+(y[0]<0?-.6:.6),y[1],y[2]];if(n.add(Ft(A,6.5,6.5,1.2,24,T),g.face,"clock"),S)for(let M=0;M<12;M++){let v=M/12*Math.PI*2,b=M%3===0?5.1:5.3,N=M%3===0?.85:.48;n.add(O([Math.sin(v)*b,A[1]-.7,r+Math.cos(v)*b],[N,.4,N]),g.dark,"clock")}};o([0,-13-.7,r],[Math.PI/2,0,0],!0),o([-13-.7,0,r],[0,Math.PI/2,0],!1),o([13+.7,0,r],[0,Math.PI/2,0],!1);for(let y of[-1,1])n.add(O([y*(13+1.9),0,r+1.6],[.4,.8,3.8]),g.dark,"clock"),n.add(O([y*(13+1.9),1.3,r],[.4,3,.8]),g.dark,"clock");n.add(O([0,-15,1.2],[13,4.4,2.4]),g.stone,"foot"),n.add(O([0,-13-.5,13.5],[10.4,1.8,19.4]),g.stone,"door"),n.add(si([[-5.2,23.2],[5.2,23.2],[0,29.8]],-13-1.4,-13+.4),g.stone,"door"),n.add(O([0,-13-1.1,11.8],[7.2,.9,15]),g.woodd,"door"),_s(n,0,-13-1.8,14.8,2.5,"front","wreath");for(let y of[-1,1])n.add(O([y*7.8,-13-1.6,16],[2,2,3.2]),g.lamp,"lantern"),n.add(O([y*7.8,-13-1.6,17.9],[2.5,2.5,.8]),g.iron,"lantern");n.add(Ft([0,-13-.7,33.2],4.2,4.2,1.2,18,[Math.PI/2,0,0]),g.stone,"stain"),n.add(Ft([0,-13-1.1,33.2],3.3,3.3,.9,18,[Math.PI/2,0,0]),g.stain1,"stain"),n.add(Ft([0,-13-1.4,33.2],1.6,1.6,.7,14,[Math.PI/2,0,0]),g.stain2,"stain"),n.add(O([0,0,60+.8],[26+1.4,26+1.4,1.6]),g.stone,"course");for(let y of[-1,1])for(let T of[-1,1])n.add(O([y*11,T*11,60+21/2],[4,4,21]),g.stonel,"belfry"),n.add(O([y*(13-4.2),T*(13-1.8),81-2.8],[2.4,3.4,2.6]),g.stone,"belfry"),n.add(O([y*(13-1.8),T*(13-4.2),81-2.8],[3.4,2.4,2.6]),g.stone,"belfry");n.add(O([0,-13+1.8,80],[26,3.4,2]),g.stone,"course"),n.add(O([0,13-1.8,80],[26,3.4,2]),g.stone,"course"),n.add(O([-13+1.8,0,80],[3.4,26,2]),g.stone,"course"),n.add(O([13-1.8,0,80],[3.4,26,2]),g.stone,"course"),n.add(O([0,0,81-2.6],[22,2,2]),g.woodd,"belfry"),n.add(xt([0,0,81-1.5],1.5,8),g.face,"lantern"),n.add(O([0,0,81+1.4],[26+3.4,26+3.4,2.8]),g.stone,"cornice"),n.add(O([0,0,81+3.2],[26+3.6,26+3.6,1.4]),g.snowrim,"rsnow"),n.add(O([0,0,81+5.6],[26-1.2,26-1.2,5.2]),g.stonel,"bellcap");let a=81+8.2,l=52;n.add(Ft([0,0,a+l/2],13*1.34,.45,l,4,[0,0,Math.PI/4]),g.slate,"spire"),n.add(Ft([0,0,a+4.8],13*1.39,13*1.13,9.6,4,[0,0,Math.PI/4]),g.snow,"rsnow"),n.add(Ft([0,0,a+l-5.5],4.2,.52,11,4,[0,0,Math.PI/4]),g.snowrim,"rsnow");for(let[y,T]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let S=y*11.4,A=T*(13-1.6);n.add(Vt([S,A,a],[S,A,a+8.5],1.8,.2,6),g.slate,"pin"),n.add(xt([S,A,a+9],1,8),g.gold,"pin")}let c=a+l;n.add(O([0,0,c+4.4],[1.4,1.4,8.8]),g.gstar,"cross"),n.add(O([0,0,c+6.6],[5.8,1.4,1.4]),g.gstar,"cross");let u=16.5,p=12,f=63,d=32,h=20;n.add(O([0,(p+f)/2,2],[u*2+2.4,f-p+2.4,4]),g.stone,"foot"),n.add(si([[-u,4],[u,4],[u,4+d],[0,4+d+h-.5],[-u,4+d]],p,f),g.stonel,"nave");for(let y of[-1,1]){for(let T=0;T<3;T++){let S=p+10+T*15;n.add(O([y*(u+.5),S,18.5],[1.2,5,14.5]),g.stain1+T%3,"stain"),n.add(O([y*(u+1.1),S,18.5],[.5,.85,14.5]),g.woodd,"stain"),n.add(O([y*(u+1.1),S,22],[.5,5.2,.85]),g.woodd,"stain")}for(let T=0;T<4;T++){let S=p+3+T*14.5;n.add(O([y*(u+1.4),S,16.5],[2.8,2.8,26]),g.stone,"butt"),n.add(O([y*(u+1.4),S,30.2],[3,3,1.2]),g.snowrim,"rsnow")}}let _=h/u,m=u+3.8,x=4+d+h-m*_;for(let y of[-1,1])n.add(ji([0,4+d+h+.4],[y*m,x+.4],p-.5,f+3.2,2.4,0),g.slate,"roof"),n.add(ji([0,4+d+h+.4],[y*(m+.4),x+.1],p-.5,f+3.6,2,1.9),g.snow,"rsnow");return n.add(Ft([0,(p+f)/2+1.5,4+d+h+2],1.8,1.8,f-p+4.4,12,[Math.PI/2,0,0]),g.snowrim,"rsnow"),n.add(Ft([0,f+2,4+(d-4)/2],13.5,13.5,d-4,14),g.stonel,"apse"),n.add(Vt([0,f+2,4+d-4],[0,f+2,4+d+12],15.2,.4,14),g.slate,"roof"),n.add(Vt([0,f+2,4+d-1.2],[0,f+2,4+d+12.6],12.6,.5,14),g.snow,"rsnow"),n.add(O([0,f+15.4,18.5],[4.6,1.2,12.5]),g.stain1,"stain"),{bellLocal:[0,0,81-3.6],clockLocal:[0,-13-2.15,r],spireTop:[0,0,c+6]}}function au(n,t={}){let e=t.H??130,i=t.R??34,s=t.tiers??9,r=!!t.xmas,o=t.seed??3,a=(h=>()=>(h=h*16807%2147483647,h/2147483647))(o*977+13),l=e*.09,c=h=>i*(1-h*.86)+2.2;n.add(Ft([0,0,l*.65],i*.11,i*.16,l*1.6,12),g.wood,"trunk");let u=[];for(let h=0;h<s;h++){let _=h/(s-1),m=l+_*e*.8,x=c(_),y=e*(r?.112:.132)*(1-_*.25),T=Math.round((r?10:8)+(1-_)*6),S=r?g.pine:h%2===0?g.spruceA:g.pine;n.add(Vt([0,0,m-y*.82],[0,0,m+y*.7],x*(r?.8:.62),x*.18,12),S,"foliage");for(let A=0;A<T;A++){let M=A/T*Math.PI*2+h*.68+(a()-.5)*.24,v=x*(.9+a()*.18),b=[Math.cos(M)*v,Math.sin(M)*v,m-y*(.82+a()*.24)],N=[Math.cos(M)*x*.12,Math.sin(M)*x*.12,m+2],C=Math.max(1.9,x*(r?.22:.18));if(n.add(Vt(N,b,C,C*(r?.24:.12),7),S,"foliage"),r)n.add(xt(b,C*.28,7,[1.1,1.1,.65]),S,"foliage");else for(let D of[-1,1]){let k=M+D*.34,z=[N[0]*.42+b[0]*.58,N[1]*.42+b[1]*.58,N[2]*.42+b[2]*.58],I=[z[0]+Math.cos(k)*v*.26,z[1]+Math.sin(k)*v*.26,b[2]-.6];n.add(Vt(z,I,C*.52,C*.09,6),S,"foliage")}if(r?a()<.66:a()<.86){let D=[N[0]*.34+b[0]*.66,N[1]*.34+b[1]*.66,N[2]*.34+b[2]*.66+C*.46];n.add(xt(D,C*(r?.52:.58),9,[1.55,.88,.4],[0,.36,M]),g.snow,"rsnow")}u.push([b[0]*.89,b[1]*.89,b[2]+.7,M,_])}}if(n.add(Vt([0,0,l+e*.74],[0,0,l+e*.99],5.2,.6,10),g.pine,"foliage"),n.add(Vt([0,0,l+e*.85],[0,0,l+e*1],2.9,.4,10),g.snow,"rsnow"),!r){for(let h=0;h<8;h++){let _=u[Math.floor(a()*u.length)];n.add(xt([_[0],_[1],_[2]-1.8],1.5,8,[1,1,1.45]),g.wood,"cone")}return{top:l+e}}let p=190;for(let h=0;h<p;h++){let _=.04+h/p*.88,m=_*Math.PI*2*5.2,x=l+_*e*.78-2,y=c(_)*.91,T=-Math.abs(Math.sin(_*Math.PI*16))*1.1;n.add(xt([Math.cos(m)*y,Math.sin(m)*y,x+T],.92,8),h%4===0?g.gold2:g.gold1,"garland")}let f=[g.redS,g.gold1,g.gem1,g.gem2,g.redS,g.gstar,g.flake];for(let h=0;h<84;h++){let _=u[Math.floor(a()*u.length)],m=Math.hypot(_[0],_[1])+.6;n.add(xt([Math.cos(_[3])*m,Math.sin(_[3])*m,_[2]-.4],2.15,10),f[h%f.length],"bauble")}for(let h=0;h<76;h++){let _=u[Math.floor(a()*u.length)],m=_[3]+(a()-.5)*.22,x=Math.hypot(_[0],_[1])+.5,y=h%5===0?g.fairyR:h%2===0?g.gold1:g.gold2;n.add(xt([Math.cos(m)*x,Math.sin(m)*x,_[2]+.5],1,8),y,"bulbs")}for(let h=0;h<12;h++){let _=.14+h/12*.68,m=h*2.39996,x=c(_)*.93,y=l+_*e*.78-1.5,T=Math.cos(m)*x,S=Math.sin(m)*x;n.add(O([T,S,y],[4,1.4,2.2],[0,0,m+Math.PI/2]),g.redS,"bow"),n.add(xt([T,S,y],1.1,8),g.gold1,"bow")}let d=l+e;return n.add(Ft([0,0,d+1.5],.9,.9,4,10),g.gold,"star"),n.add(Jf(0,0,d+8.5,10.2,4.2,3.6),g.gstar,"star"),{top:d,starZ:d+9,surf:u}}function up(n){let t=[g.redS,g.green,g.gblue,g.gpur,g.gold,g.orange];[[-26,-16,9.2,.3],[-10,-24,11,-.2],[10,-25,10,.5],[26,-15,10.6,.1],[29,8,8.6,.6],[14,24,9.4,-.3],[-12,24,9,.4],[-28,10,8.8,-.5],[-20,-30,7.6,.2],[20,-29,7.8,-.4]].forEach(([i,s,r,o],a)=>{let l=t[a%t.length],c=a%2===0?g.gold:g.cream,u=r/2;n.add(O([i,s,u],[r,r,r],[0,0,o]),l,"gift"+a),n.add(O([i,s,r-.3],[r+.8,r+.8,1.4],[0,0,o]),l,"gift"+a),n.add(O([i,s,u+.1],[r+.4,1.4,r+.5],[0,0,o]),c,"gift"+a),n.add(O([i,s,u+.1],[1.4,r+.4,r+.5],[0,0,o]),c,"gift"+a),n.add(xt([i-1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a),n.add(xt([i+1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a)})}function ri(n,t,e,i=7,s=6){let r=s+1,o=Hn(6,1),a=l=>[t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l,t[2]+(e[2]-t[2])*l-4*i*l*(1-l)];for(let l=0;l<r;l++){let c=a(l/r),u=a((l+1)/r);n.add(Vt(c,u,.16,.16,5),g.iron,"wire",o),l>0&&n.add(xt([c[0],c[1],c[2]-.95],1.15,8),l%3?g.festoon:g.gold2,"bulbs")}}function dp(n){let o=27.349999999999998;n.add(xt([0,0,7.92],9,22,[1.02,1.02,.9]),g.snow,"body"),n.add(xt([0,0,19.18],6.5,20,[1,1,.96]),g.snow,"body"),n.add(xt([0,0,o],4.8,18),g.snow,"body"),n.add(Ft([0,0,o+4.8*.8],5.8,5.8,.7,18,[.06,.1,0]),g.coal,"hat"),n.add(Ft([.3,-.2,o+4.8*.8+4.3],3.3,3.6,8.2,16,[.06,.1,0]),g.coal,"hat"),n.add(Ft([.1,-.1,o+4.8*.8+1.5],3.6,3.6,1.5,16,[.06,.1,0]),g.redS,"hat"),n.add(xt([2.8,-2.5,o+4.8*.8+1.8],.9,8),g.green,"hat"),n.add(xt([3.3,-2.9,o+4.8*.8+2.1],.55,6),g.redS,"hat"),n.add(Vt([0,-4.8*.88,o-.3],[-.8,-4.8*.88-4.4,o-.9],1.15,.12,10),g.carrot,"nose");for(let a of[-1,1])n.add(xt([a*1.9,-4.8*.88,o+1.2],.58,8),g.coal,"face"),n.add(xt([a*2.5,-4.8*.82,o-.4],.75,8,[1.1,.5,.8]),g.blush,"body");for(let a=0;a<5;a++){let l=a/4-.5;n.add(xt([l*4,-4.8*.85,o-1.5+l*l*2.2],.42,6),g.coal,"face")}n.add(Ft([0,0,19.18+6.5*.78],6.5*.86,6.5*.88,2.5,18),g.redS,"scarf"),n.add(Ft([0,0,19.18+6.5*.78],6.5*.9,6.5*.9,.7,18),g.cream,"scarf"),n.add(Vt([1.9,-6.5*.78,19.18+6.5*.65],[2.7,-6.5*.96,19.18-1.4],1.35,1.15,8),g.redS,"scarf");for(let a=0;a<3;a++)n.add(xt([0,-6.5*.97,19.18+1.2-a*2.4],.68,8),g.coal,"btn");for(let a of[-1,1])n.add(Vt([a*6.5*.82,0,19.18+1],[a*(6.5+6.2),-.6,19.18+4.4],.55,.36,6),g.wood,"arm"),n.add(Vt([a*(6.5+3.8),-.4,19.18+3.5],[a*(6.5+6.4),-.6,19.18+7.4],.32,.2,6),g.wood,"arm"),n.add(Vt([a*(6.5+6.2),-.6,19.18+4.4],[a*(6.5+8.4),-.6,19.18+5.6],.32,.2,6),g.wood,"arm");return n.add(O([6.5+6.4,-1,19.18+2.2],[2.4,2.4,3.2]),g.lamp,"lantern"),n.add(O([6.5+6.4,-1,19.18+4],[2.8,2.8,.7]),g.iron,"lantern"),{top:o+9}}function fp(n){return n.add(Ft([0,0,1.2],3.1,2.3,2.4,12),g.iron,"lamp"),n.add(Ft([0,0,17.5],.95,.78,32.5,10),g.iron,"lamp"),n.add(O([0,0,32.2],[6.4,.85,.85]),g.iron,"lamp"),n.add(Ft([0,0,34],2.9,2.9,1.2,10),g.iron,"lamp"),n.add(O([0,0,37.5],[4.2,4.2,6]),g.lamp,"lantern"),n.add(Ft([0,0,41.4],3.3,.5,3,10),g.iron,"lamp"),n.add(xt([0,0,43.1],1.4,8,[1,1,.7]),g.snow,"rsnow"),_s(n,0,-1.6,24.5,3,"front","wreath"),{top:[0,0,35.5]}}function ac(n){n.add(Ft([0,0,6],5.2,5.2,12,16),g.wood,"barrel"),n.add(Ft([0,0,2.6],5.5,5.5,.9,16),g.iron,"barrel"),n.add(Ft([0,0,9.4],5.5,5.5,.9,16),g.iron,"barrel"),n.add(Ft([0,0,12.2],4.8,4.8,.6,16),g.snow,"rsnow"),n.add(xt([0,0,13.3],3.8,12,[1,1,.48]),g.snow,"rsnow"),n.add(xt([0,0,14.3],2.4,10,[1,1,.7]),g.orange,"barrel")}function Bo(n){n.add(O([0,0,6.2],[20,5.2,1.4]),g.wood,"bench"),n.add(O([0,2.3,10.6],[20,1.2,5.8]),g.wood,"bench");for(let t of[-1,1])n.add(O([t*8.6,0,3.1],[1.6,4.4,6.2]),g.iron,"bench"),n.add(O([t*8.6,2.3,8.2],[1.6,1.4,10.6]),g.iron,"bench");n.add(O([0,0,7.2],[18.2,4.4,1]),g.snowrim,"rsnow"),n.add(O([0,2.3,13.8],[19.4,1.8,1.1]),g.snow,"rsnow")}function pp(n,t=18){for(let i of[-1,1])n.add(O([i*(t/2),0,24/2],[2.4,2.4,24]),g.wood,"post"),n.add(Vt([i*(t/2-.8),0,24-5.5],[i*(t/2-4.8),0,24-.6],.7,.7,6),g.wood,"post"),n.add(O([i*(t/2),0,24+2.6],[2.4,2.4,3.4]),g.lamp,"lantern"),n.add(O([i*(t/2),0,24+4.7],[3,3,.9]),g.iron,"lantern");n.add(O([0,0,24],[t+4.4,2.8,2.2]),g.wood,"post"),n.add(O([0,0,24+1.6],[t+4.8,3.2,1.5]),g.snowrim,"rsnow");for(let i of[-1.5,1.5]){for(let s=0;s<=8;s++){let r=-t/2+s*t/8,o=Math.sin(s/8*Math.PI)*1.4;n.add(xt([r,i,24-1.4-o],1.6,8,[1.2,.9,.9]),g.green,"garl"),s%2===0&&n.add(xt([r,i*1.4,24-2.3-o],.82,6),g.festoon,"bulbs")}n.add(O([0,i*1.35,23],[3.6,1,2.2]),g.redS,"bow")}}function lu(n,t=0,e=!1){let i=new n,s=(h=>()=>(h=h*16807%2147483647,h/2147483647))(t*1777+53);if(t===2){i.add(Vt([0,0,0],[.025,-.015,.34],.052,.033,7),g.wood,1),i.add(Vt([.025,-.015,.32],[-.02,.02,.88],.032,.01,6),g.wood,1),i.add(Vt([.01,-.005,.54],[.11,-.06,.84],.02,.007,5),g.wood,1);let h=6;for(let _=0;_<h;_++){let m=_/(h-1),x=.28+m*.58,y=(.31*(1-m*.58)+.04)*(.88+s()*.24),T=.02*Math.sin(_*1.9),S=-.015*Math.cos(_*1.6);i.add(Vt([T,S,x-.05],[T,S,x+.08],y*.58,y*.16,7),g.pineOlive,1);let A=5+_%2;for(let M=0;M<A;M++){if(_<3&&M===1&&s()<.45)continue;let v=M/A*Math.PI*2+_*1.2+(s()-.5)*.45,b=y*(.8+s()*.34),N=.06*(1-m*.5),C=[T+Math.cos(v)*.025,S+Math.sin(v)*.025,x+.02],D=[T+Math.cos(v)*b*.55,S+Math.sin(v)*b*.55,x-N*.5],k=[T+Math.cos(v)*b,S+Math.sin(v)*b,x-N+.025],z=Math.max(.028,y*.24);if(e){i.add(Vt(C,k,z*.92,.012,3),g.pineOlive,1),s()<.52&&i.add(Vt([D[0],D[1],D[2]+z*.6],k,z*.54,.008,3),g.roofSnow,1);continue}i.add(Vt(C,D,z*.72,z*.95,6),g.pineOlive,1),i.add(Vt(D,k,z*.95,.01,6),g.pineOlive,1),s()<.52&&i.add(Vt([D[0]*.85,D[1]*.85,D[2]+z*.42],[k[0]*.92,k[1]*.92,k[2]+.018],z*.58,.008,5),g.roofSnow,1)}}return i.add(Vt([-.02,.02,.82],[-.025,.025,.99],.085,.01,7),g.pineOlive,1),i.add(Vt([.09,-.05,.76],[.12,-.07,.91],.068,.01,6),g.pineOlive,1),i.add(Vt([-.02,.02,.89],[-.025,.025,.99],.048,.008,6),g.roofSnow,1),i.geometry()}let r=t===0,o=t===1,a=r?g.spruceDark:o?g.firBlue:g.spruceC,l=r?8:o?7:5,c=r?.23:o?.28:.39,u=r?.17:o?.12:.07,p=r?.7:o?.72:.76,f=r?.48:o?.94:.68,d=o?.72:.48;i.add(Vt([0,0,0],[0,0,.9],r?.044:.05,.011,7),g.woodd,1);for(let h=0;h<l;h++){let _=h/(l-1),m=u+_*p,x=r?Math.pow(1-_*.82,1.12):1-_*.76,y=c*x+.022,T=(r?.155:.12)*(1-_*.35);i.add(Vt([0,0,m-T*.75],[0,0,m+.085],y*.74,y*.18,7),a,1),o&&_>.25&&i.add(Vt([0,0,m-T*.35],[0,0,m+.1],y*.68,y*.16,7),g.roofSnow,1);let S=Math.round((r?6:5)+(1-_)*3);for(let A=0;A<S;A++){let M=A/S*Math.PI*2+h*.92+(s()-.5)*.38,v=y*(.82+s()*.3),b=[Math.cos(M)*v,Math.sin(M)*v,m-T*(.7+s()*.38)],N=[Math.cos(M)*y*.12,Math.sin(M)*y*.12,m+.025],C=Math.max(.03,y*.26);if(i.add(Vt(N,b,C,C*.36,e?3:6),a,1),s()<f){let D=[N[0]*.3+b[0]*.7,N[1]*.3+b[1]*.7,N[2]*.3+b[2]*.7+C*.52];if(e){i.add(Vt(D,b,C*d,.009,3),g.roofSnow,1);continue}i.add(xt(D,C*d,6,[1.42,.92,o?.56:.4],[0,.32,M]),g.roofSnow,1)}}}return i.add(Vt([0,0,.8],[0,0,1.03],.068,.007,7),a,1),(o||!r)&&i.add(Vt([0,0,.86],[0,0,1.02],o?.056:.038,.007,6),g.roofSnow,1),i.geometry()}function cu(n,t=!1){let e=new n,i=[[[0,0,0],[.03,-.02,.48],[.09,-.05,.98],.038],[[-.03,.02,0],[-.08,.06,.42],[-.19,.13,.86],.03],[[.02,.03,0],[.07,.09,.38],[.16,.18,.78],.026]];for(let[r,o,a,l]of i){e.add(Vt(r,o,l,l*.66,7),g.birch,1),e.add(Vt(o,a,l*.64,l*.2,6),g.birch,1);for(let c of t?[]:[.28,.58,.85]){let u=r[0]+(o[0]-r[0])*c,p=r[1]+(o[1]-r[1])*c,f=r[2]+(o[2]-r[2])*c;e.add(Ft([u,p,f],l*(1-c*.28)*1.03,l*(1-c*.28)*1.02,.022,7),g.woodd,1)}}let s=[[[.03,-.02,.48],[.24,.09,.76]],[[.06,-.03,.65],[-.07,-.22,.9]],[[.07,-.04,.75],[.22,-.14,.96]],[[-.08,.06,.44],[-.26,.18,.74]],[[-.13,.09,.64],[-.04,.25,.85]],[[.07,.09,.4],[.24,.22,.68]]];for(let[r,o]of s){e.add(Vt(r,o,.016,.006,5),g.birch,1);let a=[(r[0]+o[0])*.5,(r[1]+o[1])*.5,(r[2]+o[2])*.5+.016];t||e.add(xt(a,.038,6,[1.6,.9,.45]),g.roofSnow,1)}return e.geometry()}function hu(n,t=!1){let e=new n,i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(9137);e.add(Vt([0,0,0],[.01,-.01,.96],.046,.009,7),g.woodd,1);let s=6;for(let r=0;r<s;r++){let o=r/(s-1),a=.22+o*.66,l=.27*(1-o*.7)+.03,c=5;for(let u=0;u<c;u++){let p=u/c*Math.PI*2+r*1.05+(i()-.5)*.4,f=l*(.8+i()*.35),d=[Math.cos(p)*f,Math.sin(p)*f,a+.02-.05*(1-o)];e.add(Vt([0,0,a],d,.019,.006,5),g.larchWinter,1);let h=[d[0]*.76,d[1]*.76,d[2]+.012];if(t){e.add(Vt(h,[...d.slice(0,2),d[2]+.025],l*.23,.014,4),i()<.58?g.roofSnow:g.larchWinter,1);continue}e.add(xt(h,Math.max(.036,l*.22),6,[1.45,.95,.36],[0,.1,p]),g.larchWinter,1),i()<.58&&e.add(xt([h[0],h[1],h[2]+.018],Math.max(.028,l*.17),5,[1.3,.85,.28],[0,.1,p]),g.roofSnow,1)}}return e.geometry()}function mp(n){let t=new n,e=[[[0,0,.24],.52,[1.3,.92,.74],[.14,-.18,.4]],[[.42,.22,.16],.36,[1.15,1.05,.64],[-.16,.22,1.3]],[[-.38,.24,.14],.31,[1.22,.88,.58],[.2,.12,2.4]]];for(let[i,s,r,o]of e)t.add(xt(i,s,6,r,o),g.stone,1),t.add(xt([i[0]-.03,i[1]-.02,i[2]+s*r[2]*.54],s*.86,7,[r[0]*.94,r[1]*.94,.36],o),g.roofSnow,1);return t.geometry()}function gp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*733+19);[[0,0,3.2*t,5.4*t,[1.25,.95,.72]],[4.4*t,2.2*t,2.1*t,3.6*t,[1.1,1.2,.68]],[-3.6*t,2.6*t,1.8*t,3*t,[1.2,.9,.62]]].forEach(([r,o,a,l,c])=>{let u=[i()*.3,i()*.3,i()*3.14];n.add(xt([r,o,a*.55],l,7,c,u),g.stone,"rock"),n.add(xt([r-.3*t,o-.2*t,a*.55+l*c[2]*.52],l*.84,8,[c[0]*.96,c[1]*.96,.38],u),g.snow,"rsnow")})}function uu(n,t){for(let e=0;e<t.length;e++){let[i,s,r]=t[e];if(n.add(Ft([i,s,r+3.8],1,.88,8,7),g.wood,"fence"),n.add(xt([i,s,r+8],1.25,7,[1.08,1.08,.58]),g.snowrim,"rsnow"),e<t.length-1){let[o,a,l]=t[e+1];for(let c of[2.7,5.6])n.add(Vt([i,s,r+c],[o,a,l+c],.56,.52,6),g.wood,"fence"),n.add(Vt([i,s,r+c+.5],[o,a,l+c+.5],.46,.44,6),g.snow,"rsnow")}}}function xp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*613+7),s=e%2===0?g.spruceA:g.spruceC;for(let r=0;r<7;r++){let o=r/7*Math.PI*2+i()*.4,a=(5.5+i()*3)*t,l=[Math.cos(o)*a,Math.sin(o)*a,(2.2+i()*2.2)*t];n.add(Vt([0,0,.8*t],l,2.2*t,.45*t,6),s,"shrub"),i()<.78&&n.add(xt([l[0]*.65,l[1]*.65,l[2]*.75+1*t],1.65*t,7,[1.4,.9,.42],[0,.2,o]),g.snow,"rsnow")}}function vp(n){n.add(Ft([0,0,11.5],1.25,1.05,23,8),g.wood,"post"),n.add(xt([0,0,23.3],1.45,8,[1.1,1.1,.6]),g.snowrim,"rsnow"),n.add(O([3.8,0,19.2],[8.2,1,2.5],[0,0,.18]),g.woodd,"board"),n.add(O([3.8,0,20.6],[8,1.1,.55],[0,0,.18]),g.snow,"rsnow"),n.add(O([-3.5,0,16],[7.6,1,2.4],[0,0,-.25]),g.wood,"board"),n.add(O([-3.5,0,17.4],[7.4,1.1,.55],[0,0,-.25]),g.snow,"rsnow"),n.add(O([3.4,0,21.8],[6.8,.6,.6]),g.iron,"arm"),n.add(Ft([6.2,0,20.5],.22,.22,2.2,6),g.iron,"arm"),n.add(O([6.2,0,18.2],[2.6,2.6,3.2]),g.lamp,"bulb"),n.add(Ft([6.2,0,20.1],1.8,.5,1,8),g.iron,"cap")}function Qi(n,t,e,i,s,r,o,a=g.roof,l=!0,c=2.6,u={}){let p=r+o,f=u.gi??2,d=u.wallMat??g.plaster;if(l){let h=i+c,_=p-h/i*o,m=e-s-c*.85,x=e+s+c*.85,y=x-m,T=Math.min(1.5,h*.11),S=Math.min(1.05,y*.045),A=Math.max(i*.6,h-T),M=p-A/i*o;for(let v of[-1,1])if(n.add(ji([t,p+.5],[t+v*h,_+.5],m,x,2.1,0),a,"roof"),n.add(ji([t,p+.55],[t+v*A,M+.55],m+S,x-S,1.58,1.45),g.roofSnow,"rsnow"),u.snowGuard!==!1&&y>=18){let b=t+v*h*.74,N=p-h*.74/i*o+2.05;n.add(O([b,e,N],[.95,y-3,1.05]),g.timber,"beam")}if(n.add(Ft([t,e,p+1.65],1.25,1.25,Math.max(2,y-S*1.8),10,[Math.PI/2,0,0]),g.roofSnow,"rsnow"),u.dormer){let v=Array.isArray(u.dormer)?u.dormer:[u.dormer];for(let b of v){let N=t+b*i*.48,C=p-.48*o+1.25;n.add(O([N+b*1.2,e,C],[i*.46,5.8,5]),d,"wall"),n.add(O([N+b*(i*.23+1.35),e,C+.15],[.65,2.8,3.1]),Ar(f),"win");for(let D of[-1,1])n.add(O([N+b*1.35,e+D*1.8,C+3.1],[i*.54,4.1,.85],[-D*.48,0,0]),a,"roof"),n.add(O([N+b*1.25,e+D*1.65,C+3.65],[i*.46,3.3,.6],[-D*.48,0,0]),g.roofSnow,"rsnow")}}}else{let h=s+c,_=p-h/s*o,m=t-i-c*.85,y=t+i+c*.85-m,T=Math.atan2(p-_,h),S=Math.hypot(h,p-_),A=Math.min(1.5,S*.11),M=Math.min(1.05,y*.045),v=Math.max(4,S-A);for(let b of[-1,1]){let N=e+b*h*.5,C=(p+_)*.5+1,D=A*.5,k=N-b*Math.cos(T)*D,z=C+Math.sin(T)*D+1.28;if(n.add(O([t,N,C],[y,S,2],[-b*T,0,0]),a,"roof"),n.add(O([t,k,z],[Math.max(2,y-M*2),v,1.48],[-b*T,0,0]),g.roofSnow,"rsnow"),u.snowGuard!==!1&&y>=18){let I=e+b*h*.74,q=p-h*.74/s*o+2.15;n.add(O([t,I,q],[y-3,.95,1.05]),g.timber,"beam")}}if(n.add(Ft([t,e,p+1.75],1.25,1.25,Math.max(2,y-M*1.8),10,[0,Math.PI/2,0]),g.roofSnow,"rsnow"),u.dormerFront){let b=e-s*.48,N=p-.48*o+1.3;n.add(O([t,b-1.1,N],[5.8,s*.46,5]),d,"wall"),n.add(O([t,b-(s*.23+1.25),N+.15],[2.8,.65,3.1]),Ar(f),"win");for(let C of[-1,1])n.add(O([t+C*1.8,b-1.25,N+3.1],[4.1,s*.54,.85],[0,C*.48,0]),a,"roof"),n.add(O([t+C*1.65,b-1.15,N+3.65],[3.3,s*.46,.6],[0,C*.48,0]),g.roofSnow,"rsnow")}}}function vs(n,t,e,i,s,r=g.brick){return n.add(O([t,e,(i+s)/2],[5.4,5.4,s-i]),r,"chim"),n.add(O([t,e,s-.4],[6.6,6.6,1.2]),g.stone,"chim"),n.add(O([t,e,s+.55],[6.8,6.8,.9]),g.snowrim,"rsnow"),[t,e,s+1.8]}function _p(n,t,e,i,s,r=g.red,o=g.cream){let a=Math.max(4,Math.round(s/3.4)),l=s/a;for(let c=0;c<a;c++){let u=t-s/2+l*(c+.5);n.add(O([u,e-1.8,i],[l+.08,3.8,.85],[.38,0,0]),c%2?o:r,"awn")}}function yp(n,t={}){let e=(t.w??50)/2,i=(t.d??44)/2,s=t.gi??1,r=13,o=35,a=21,l=o+a;n.add(O([0,2.2,r/2],[e*2-1.2,i*2-4.8,r]),g.stonel,"base"),n.add(O([0,-i+3.8,r/2],[e*2-4,1.6,r-1]),g.woodd,"arcade");let c=5;for(let h=0;h<c;h++){let _=-e+2.2+h*(e*2-4.4)/(c-1);if(n.add(O([_,-i+1.4,r/2],[3.6,3.2,r]),g.stone,"pier"),h<c-1){let m=_+(e*2-4.4)/((c-1)*2);n.add(O([m,-i+1.4,r-1.6],[(e*2-4.4)/(c-1),3.2,3.2]),g.stone,"arch"),n.add(xt([m,-i+2.4,r-3.6],.85,8),Oo(6),"bulbs")}}n.add(O([0,-i+3,6.4],[7.2,1.2,11.8]),g.wood,"door"),_s(n,0,-i+.1,11.4,2.5,"front","wreath"),n.add(O([0,0,(r+o)/2],[e*2,i*2,o-r]),g.ochre,"wall"),n.add(O([0,0,r+.6],[e*2+1.4,i*2+1.4,1.5]),g.stone,"cornice"),n.add(O([0,0,o-.6],[e*2+1.4,i*2+1.4,1.5]),g.stone,"cornice");for(let h of[-1,1])for(let _ of[-1,1])n.add(O([h*(e-1),_*(i-1),(r+o)/2],[2.4,2.4,o-r]),g.stone,"quoin");for(let h of[-e*.64,-e*.22,e*.22,e*.64])me(n,"front",-i,h,19.5,5.4,7.6,s,{planter:!0,shutters:!1}),me(n,"front",-i,h,29.5,5,6.8,s,{planter:!1,shutters:!0}),me(n,"back",i,h,19.5,5.2,7.2,s,{planter:!1,shutters:!1}),me(n,"back",i,h,29.5,4.8,6.6,s,{planter:!1,shutters:!1});for(let[h,_]of[["left",-e],["right",e]])for(let m of[-i*.52,0,i*.52])me(n,h,_,m,19.5,5.2,7.2,s,{planter:!1,shutters:!0}),me(n,h,_,m,29.5,4.8,6.6,s,{planter:!1,shutters:!1});n.add(si([[-e,o],[e,o],[0,l]],-i+.5,i-.5),g.ochre,"gable"),Qi(n,0,0,e,i-1.2,o,a,g.terracotta,!0,2.2,{dormer:[-1,1],wallMat:g.ochre,gi:s});for(let h of[-1,1]){let _=h*(i+.4),m=6;for(let x=0;x<m;x++){let y=x/m,T=e*2*(1-y*.82),S=o+y*a,A=a/m+1.2;n.add(O([0,_,S+A*.45],[T,2.2,A]),g.ochre,"step"),n.add(O([0,_,S+A+.1],[T+1.4,2.8,1]),g.stone,"step"),n.add(O([0,_,S+A+.85],[T+1.5,3,.85]),g.snowrim,"rsnow")}me(n,h<0?"front":"back",h*(i+1.2),0,o+7.5,5.4,6.6,s,{planter:!1})}n.add(Ft([0,-i-1.8,o+15.2],3.2,3.2,1,14,[Math.PI/2,0,0]),g.gold,"crest"),n.add(Ft([0,-i-2.1,o+15.2],2.5,2.5,.8,14,[Math.PI/2,0,0]),g.face,"crest");let u=-e-.5,p=-i-.5;n.add(Vt([u,p,11.5],[u,p,16.5],.8,4.6,8),g.stone,"turret"),n.add(Ft([u,p,28.5],4.5,4.5,24,8),g.ochre,"turret");for(let h of[-.8,-1.57,-2.35])n.add(O([u+Math.cos(h)*4.4,p+Math.sin(h)*4.4,26],[1.8,1.8,5.4],[0,0,h]),Ar(s),"win");n.add(Vt([u,p,40.5],[u,p,54],5.3,.4,8),g.slate,"spire"),n.add(Vt([u,p,42.5],[u,p,53.5],4.1,.4,8),g.snow,"rsnow"),n.add(xt([u,p,54.8],1,8),g.gold,"spire"),n.add(Ft([0,0,l+4],3.8,3.8,7.5,8),g.woodd,"cupola"),n.add(Ft([0,0,l+5.2],2.6,2.6,4.2,8),g.lamp,"lantern"),n.add(Vt([0,0,l+7.8],[0,0,l+16.5],4.6,.35,8),g.slate,"spire"),n.add(xt([0,0,l+17.2],.95,8),g.gold,"spire");let f=[];for(let h=0;h<=10;h++)f.push([-e+h*e*2/10,-i-.9,r+.6]);return Uo(n,f,6),{chimney:vs(n,e*.52,i*.35,o+4,l+9)}}function Mp(n){n.add(Ft([0,0,1.1],11.2+1.8,11.2+1.2,2.2,8),g.stone,"base"),n.add(Ft([0,0,2.5],11.2,11.2,.9,8),g.stonel,"base");let e=12.2;for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8,o=Math.cos(r)*(11.2-1.1),a=Math.sin(r)*(11.2-1.1);n.add(Ft([o,a,2.9+e/2],.62,.56,e,8),g.iron,"post");let l=(s+1)/8*Math.PI*2+Math.PI/8,c=Math.cos(l)*(11.2-1.1),u=Math.sin(l)*(11.2-1.1);s!==6&&(n.add(Vt([o,a,5.8],[c,u,5.8],.36,.36,6),g.iron,"rail"),n.add(Vt([o,a,6.2],[c,u,6.2],.3,.3,6),g.snowrim,"rsnow")),n.add(xt([(o+c)/2,(a+u)/2,2.9+e-.5],1.35,7,[1.3,1,.8]),g.green,"garl"),n.add(xt([o*1.03,a*1.03,2.9+e-1.2],.78,7),Oo(14),"bulbs")}let i=2.9+e;return n.add(Ft([0,0,i+3.4],11.2+2.4,3.2,6.8,8,[0,0,Math.PI/8]),g.slate,"roof"),n.add(Ft([0,0,i+4],11.2+1.5,2.9,5.8,8,[0,0,Math.PI/8]),g.snow,"rsnow"),n.add(Ft([0,0,i+8.85],3.5,.3,4.7,8,[0,0,Math.PI/8]),g.slate,"roof"),n.add(xt([0,0,i+11.8],.95,8),g.gold,"finial"),n.add(xt([0,0,i-.8],1.5,8),g.lamp,"lantern"),{}}function bp(n,t={}){let e=(t.w??32)/2,i=(t.d??44)/2,s=t.gi??3,r=12.5,o=26.5,a=16.5;n.add(O([0,0,r/2],[e*2,i*2,r]),g.stone,"base"),n.add(O([0,0,(r+o)/2],[e*2+.8,i*2+.8,o-r]),g.plaster,"wall");for(let c of[-1,1]){for(let u of[-e,0,e])n.add(O([u,c*(i+.5),(r+o)/2],[1.4,.8,o-r]),g.timber,"beam");n.add(O([0,c*(i+.5),r+.4],[e*2+1.2,.9,1.4]),g.timber,"beam")}n.add(si([[-e-.4,o],[e+.4,o],[0,o+a]],-i-.4,i+.4),g.larch,"gable"),Qi(n,0,0,e+.4,i+.4,o,a,g.shingleWood,!0,2.8,{dormer:-1,wallMat:g.larch,gi:s}),n.add(O([0,-i-.5,6.2],[6.6,1.2,12]),g.woodd,"door"),n.add(O([0,-i-2.6,o+a*.52],[2,5.2,1.6]),g.timber,"beam");for(let c of[-1,1])me(n,"front",-i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0}),me(n,"back",i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0});for(let c of[-i*.48,i*.48])me(n,"left",-e,c,19.2,5,6.2,s,{planter:!0,shutters:!0}),me(n,"right",e,c,19.2,5,6.2,s,{planter:!1,shutters:!1});return n.add(O([e+4.5,8,11.5],[9.5,16,2.2],[-.08,0,0]),g.woodd,"flume"),n.add(O([e+4.5,8,12.3],[8,15.6,1],[-.08,0,0]),g.ice,"ice"),{chimney:vs(n,-e*.48,i*.3,o+3,o+a+7),wheelLocal:[e+4.2,-2,7.6]}}function Sp(n,t){let e=new n,i=Hn(t,230),s=9.2;e.add(Ft([0,0,0],1.3,1.3,6.4,8,[0,0,Math.PI/2]),g.timber,i);for(let r of[-2,2])for(let a=0;a<12;a++){let l=a/12*Math.PI*2,c=(a+1)/12*Math.PI*2;e.add(Vt([r,Math.cos(l)*s,Math.sin(l)*s],[r,Math.cos(c)*s,Math.sin(c)*s],.72,.72,6),g.wood,i),a%2===0&&e.add(Vt([r,0,0],[r,Math.cos(l)*s,Math.sin(l)*s],.52,.52,5),g.woodd,i)}for(let r=0;r<12;r++){let o=r/12*Math.PI*2,a=Math.cos(o)*(s-.3),l=Math.sin(o)*(s-.3);e.add(O([0,a,l],[4.6,2.2,.65],[o,0,0]),g.wood,i),r%2===0&&e.add(Ft([0,a*1.03,l*1.03],.38,.08,2.6,5,[o,0,0]),g.icicle,i)}return e.geometry()}function lc(n,t=30,e=24){n.add(O([0,0,.6],[t,e,2.4]),g.stone,"deck"),n.add(O([0,0,1.9],[t-3.6,e+1,.45]),g.cobbleStreet,"cob");for(let i of[-1,1]){let s=i*(t/2-1.3);n.add(O([s,0,3.8],[2.6,e,4.6]),g.stone,"parapet"),n.add(O([s,0,6.4],[3,e+.6,.9]),g.snowrim,"rsnow");for(let r of[-1,1]){let o=r*(e/2-1.2);n.add(O([s,o,4.8],[3.4,3.4,6.6]),g.stonel,"pier"),n.add(O([s,o,9.8],[2.1,2.1,3]),g.lamp,"lantern"),n.add(Ft([s,o,11.7],1.6,.4,1,6),g.iron,"cap")}}return{}}function wp(n,t={}){let e=t.w??72,i=t.d??26,s=i/2,r=t.units??3,o=e/r,a=!!t.shops,l=t.gi??1,c=t.seed??1,u=[g.ochre,g.plaster,g.roseWall,g.sageWall,g.brick],p=[g.terracotta,g.slate,g.shingleWood,g.roof],f=[],d=[];for(let h=0;h<r;h++){let _=-e/2+o*(h+.5),m=o/2-.15,x=(l-1+h)%5+1,y=u[(c+h*2)%u.length],T=p[(c+h)%p.length],S=(a?25.5:22.5)+(h+c)%3*2.8,A=14.5+(h*2+c)%3*2.4,M=2.2,v=M+S,b=(h+c)%2===0;n.add(O([_,0,M/2],[o+.4,i+1.4,M]),g.stone,"found");let N=a?12:0;if(b?(n.add(si([[_-m,M],[_+m,M],[_+m,v],[_,v+A-.3],[_-m,v]],-s+N,s),y,"wall"),Qi(n,_,0,m,s,v,A,T,!0,1.4),me(n,"front",-s,_,v+A*.38,4.4,5.4,x,{planter:!1}),me(n,"back",s,_,v+A*.38,4.2,5.2,x,{planter:!1,shutters:!0})):(n.add(O([_,N/2,M+S/2],[m*2,i-N,S]),y,"wall"),Qi(n,_,0,m,s,v,A*.85,T,!1,1.8,{dormerFront:!0,wallMat:y,gi:x})),y===g.plaster||y===g.ochre)for(let C of[-1,1]){if(a&&C<0)continue;let D=C*(s+.35);for(let k of[_-m+.6,_,_+m-.6])n.add(O([k,D,M+S/2],[1.1,.7,S]),g.timber,"beam");n.add(O([_,D,M+S*.52],[m*2,.7,1.2]),g.timber,"beam")}else for(let C of[-1,1])for(let D of[-1,1])n.add(O([_+C*(m-.7),D*(s-.4),M+S/2],[1.6,1.4,S]),g.stonel,"quoin");if(a){let C=_-m*.38,D=-s;d.push(C);for(let[k,z]of[[_-m,C-4.2],[C+4.2,_+m]])n.add(O([(k+z)/2,D+6,M+8.6],[z-k,12,17.2]),y,"wall");n.add(O([_,D+6,(v+M+17.2)/2],[m*2,12,S-17.2]),y,"wall");for(let k of[-1,1])n.add(O([C+k*4.55,D-.35,M+8.6],[.7,1,17.2]),g.timber,"trim");n.add(O([C,D-.35,M+17.55],[10.4,1.2,.85]),g.timber,"trim"),n.add(O([C,D+11.85,M+8.6],[8.4,.4,17.2]),g.lamp,"interior"),n.add(O([C,D-1.6,0],[10,3.8,2.4]),g.stonel,"step"),me(n,"front",D,_+m*.52,M+6.8,o*.33,7.6,x,{planter:!1,shutters:!1}),_p(n,_+m*.52,D,M+11.6,o*.46,h%2?g.green:g.red,g.cream)}else{n.add(O([_,-s-.4,M+5.6],[5.4,1.1,11]),g.woodd,"door"),_s(n,_,-s-1.1,M+8.4,1.8,"front","wreath");for(let C of[-1,1])me(n,"front",-s,_+C*m*.54,M+6.8,4.2,5.6,x,{planter:!0,shutters:!0})}n.add(O([_-m*.35,s+.4,M+5.2],[4.6,1,10.2]),g.woodd,"door"),me(n,"back",s,_+m*.32,M+6.8,4.6,5.6,x,{planter:!0,shutters:!0});for(let C of[-1,1])me(n,"front",-s,_+C*m*.48,M+(a?21.5:17.5),4.4,5.8,x,{planter:!a,shutters:h%2===0}),me(n,"back",s,_+C*m*.46,M+17.2,4.4,5.6,x,{planter:h%2===1,shutters:!0});if(h===0)for(let C of[-s*.42,s*.42])me(n,"left",_-m,C,M+7.2,4.2,5.4,x,{planter:!1,shutters:!0}),me(n,"left",_-m,C,M+17.2,4.2,5.4,x,{planter:!0,shutters:!0});if(h===r-1)for(let C of[-s*.42,s*.42])me(n,"right",_+m,C,M+7.2,4.2,5.4,x,{planter:!1,shutters:!0}),me(n,"right",_+m,C,M+17.2,4.2,5.4,x,{planter:!0,shutters:!0});(h+c)%2===0&&f.push(vs(n,_+m*.35,s*.25,v+2,v+A+6))}return{chimneys:f,entrances:d}}function Ep(n,t={}){let e=t.vw??48,i=t.vd??54,s=e/2,r=i/2,o=t.shape??"L_NW",a=!!t.isInn,l=!!t.isShop,c=t.gi??2,u=a?g.plaster:t.wallMat??g.ochre,p=a?g.roof:g.terracotta,f=a?27.5:24.5,d=a?16.5:14.5,h=2.4,_=h+f,m=e*.54,x=i*.52,y=o==="L_NW"||o==="L_SW"||o==="L_NE",T=o==="L_NW"||o==="L_NE",S=y?s-m/2:-s+m/2,A=T?r-x/2:-r+x/2;n.add(O([S,0,h/2],[m+1.2,i+1.2,h]),g.stone,"found"),n.add(si([[S-m/2,h],[S+m/2,h],[S+m/2,_],[S,_+d],[S-m/2,_]],-r,r),u,"wall"),Qi(n,S,0,m/2,r,_,d,p,!0,2.2,{dormer:y?1:-1,wallMat:u,gi:c}),n.add(O([0,A,h/2],[e+1.2,x+1.2,h]),g.stone,"found"),n.add(O([0,A,h+f/2],[e,x,f]),u,"wall"),Qi(n,0,A,s,x/2,_,d*.92,p,!1,2.2,{dormerFront:!T,wallMat:u,gi:c});let M=y?"right":"left",v=y?s:-s,b=T?"back":"front",N=T?r:-r;if(a){let I=v+(y?2.4:-2.4);n.add(O([I,0,h+14.2],[4.6,i-4,1.2]),g.wood,"balc"),n.add(O([v+(y?4.4:-4.4),0,h+17],[.8,i-4,4.4]),g.woodd,"balc"),n.add(O([v+(y?4.4:-4.4),0,h+19.5],[1.1,i-3.6,.8]),g.snowrim,"rsnow");let q=T?1:-1;n.add(O([0,N+q*.45,h+5.8],[6.4,1.1,11.6]),g.woodd,"door"),_s(n,0,N+q*1.1,h+9.2,2.1,T?"back":"front","wreath");let W=S+(y?-m/2:m/2),H=y?-1:1;n.add(O([W+H*.45,-A*.45,h+5.6],[1.1,6,11.2]),g.woodd,"door"),n.add(O([W+H*3.2,-A*.45,h+22.5],[5.8,.6,.6]),g.iron,"sign"),n.add(Ft([W+H*5.2,-A*.45,h+20],2.2,2.2,.8,10,[Math.PI/2,0,0]),g.gold,"sign")}for(let I of[-r*.62,-r*.2,r*.22,r*.62])me(n,M,v,I,h+8,5.4,6.8,c,{planter:!l,shutters:!l}),me(n,M,v,I,h+19.2,5,6.2,c,{planter:!a,shutters:!0});for(let I of a?[-s*.58,s*.58]:[-s*.55,0,s*.55])me(n,b,N,I,h+8,5.4,6.8,c,{planter:!1,shutters:!0});for(let I of[-s*.55,0,s*.55])me(n,b,N,I,h+19.2,5,6.2,c,{planter:!0,shutters:!0});let C=T?"front":"back",D=y?"left":"right";for(let I of[-1,1])me(n,C,-N,S+I*m*.26,h+8,4.8,6.2,c,{planter:!0,shutters:!0}),me(n,C,-N,S+I*m*.26,h+19.2,4.6,5.8,c,{planter:!1,shutters:!0});me(n,C,-N,S,_+d*.36,4.6,5.6,c,{planter:!1}),n.add(O([S,-N+(T?-.4:.4),_-.4],[m+.6,.8,1.3]),g.timber,"beam");for(let I of[-1,1])me(n,D,-v,A+I*x*.26,h+8,4.8,6.2,c,{planter:!1,shutters:!0}),me(n,D,-v,A+I*x*.26,h+19.2,4.6,5.8,c,{planter:!0,shutters:!0});if(l){let I=T?1:-1;_p(n,S,N*(T?-1:1),h+12.2,m*.72,g.burgundy,g.cream);let q=v,W=N;n.add(Ft([q,W,h+f*.62],3.8,3.8,f*.88,8),u,"turret"),n.add(Vt([q,W,_+1.5],[q,W,_+12],4.5,.35,8),g.slate,"spire"),n.add(Vt([q,W,_+3],[q,W,_+11.8],3.5,.35,8),g.snow,"rsnow"),I&&n.add(xt([q,W,_+12.6],.8,6),g.gold,"spire")}let k=vs(n,S,0,_+3,_+d+7),z=vs(n,-S*.4,A,_+3,_+d+5.5);return{chimneys:[k,z]}}function du(n,t={}){let e=(t.w??38)/2,i=(t.d??34)/2,s=t.gi??4,r=10.5,o=22.5,a=10.5;n.add(O([0,0,r/2],[e*2,i*2,r]),g.plaster,"base"),n.add(O([0,0,(r+o)/2],[e*2+1,i*2+1,o-r]),g.larch,"wall"),n.add(si([[-e-.5,o],[e+.5,o],[0,o+a]],-i-.5,i+.5),g.larch,"gable"),Qi(n,0,0,e+.5,i+.5,o,a,g.shingleWood,!0,4.2,{snowGuard:!0});for(let u of[-.55,0,.55])n.add(O([u*e,0,o+(1-Math.abs(u))*a-.8],[1.5,i*2+7.6,1.5]),g.timber,"beam");n.add(O([0,-i-2.4,r+.5],[e*1.78,4.4,1.1]),g.wood,"balc"),n.add(O([0,-i-4.3,r+2.8],[e*1.78,.75,3.8]),g.woodd,"balc"),n.add(O([0,-i-4.3,r+5],[e*1.82,1,.75]),g.snowrim,"rsnow");let l=[];for(let u=0;u<=6;u++)l.push([-e*.84+u*e*1.68/6,-i-4.8,r+3.6]);Uo(n,l,6),n.add(O([0,-i-.4,5.2],[5.4,1,10]),g.woodd,"door");for(let u of[-1,1])me(n,"front",-i,u*e*.54,5.6,4.4,5,s,{planter:!1,shutters:!0}),me(n,"front",-i-.5,u*e*.46,16.5,4.8,5.6,s,{planter:!1,shutters:!0}),me(n,"back",i,u*e*.5,16.5,4.4,5.2,s,{planter:!1,shutters:!0});for(let[u,p]of[["left",-e],["right",e]])for(let f of[-i*.45,i*.45])me(n,u,p,f,16,4.4,5.2,s,{planter:!0,shutters:!0});return n.add(O([e+1.8,0,3.6],[3.2,i*1.1,7]),g.wood,"logs"),n.add(O([e+2,0,7.6],[3.8,i*1.18,.9],[0,.25,0]),g.snowrim,"rsnow"),{chimney:vs(n,e*.38,i*.25,o+2,o+a+6.5,g.stone)}}function Tp(n,t={}){let e=(t.w??40)/2,i=(t.d??50)/2,s=t.gi??5;n.add(O([-e*.22,0,11.5],[e*1.56,i*2,23]),g.stone,"wall"),n.add(si([[-e,23],[e*.56,23],[-e*.22,36]],-i,i),g.brick,"gable"),Qi(n,-e*.22,0,e*.78,i,23,13,g.terracotta,!0,2.2),n.add(O([e*.78,-i*.2,13.5],[e*.52,i*1.4,1.4],[0,.24,0]),g.woodd,"roof"),n.add(O([e*.78,-i*.2,14.5],[e*.54,i*1.42,1],[0,.24,0]),g.snow,"rsnow");for(let o of[-.8,.4])n.add(O([e-1.2,o*i,6.4],[1.6,1.6,12.8]),g.timber,"post");n.add(O([e*.58,-i*.25,3.6],[4.8,6.4,7.2]),g.brick,"hearth"),n.add(xt([e*.64,-i*.25,6.2],2.2,8,[.8,1.1,.6]),g.ember,"fire"),n.add(O([e*.82,-i*.25,2.2],[2.4,3.8,4.2]),g.iron,"anvil");for(let o of[-i*.5,i*.5])me(n,"left",-e,o,13,5,6.2,s,{planter:!1,shutters:!0});return{chimney:vs(n,e*.42,-i*.25,14,41.5,g.brick)}}function Ap(n,t={}){let e=(t.w??48)/2,i=(t.d??24)/2,s=t.gi??3;n.add(O([0,0,1.2],[e*2+2,i*2+4,2.4]),g.woodd,"deck"),n.add(O([0,1.2,10.5],[e*2-2,i*2-2.4,18.5]),g.larch,"wall"),Qi(n,0,1.2,e-1,i-1.2,19.5,10.5,g.roof,!1,3.2),n.add(O([0,-i+2,7.4],[5.8,1.2,10.6]),g.wood,"door"),_s(n,0,-i+1.1,10.5,2.2,"front","wreath");for(let a of[-1,1])me(n,"front",-i+2.4,a*e*.52,9.2,7.2,6.2,s,{planter:!0,shutters:!1});let r=[];for(let a=0;a<=8;a++)r.push([-e+a*e*2/8,-i-1.2,18.2]);return Uo(n,r,6),{chimney:vs(n,-e*.5,2.5,19.5,34,g.stone)}}function Rp(n,t=10,e=10){n.add(O([0,0,4.2],[t,e,8.4]),g.woodd,"shed"),n.add(O([0,0,9.2],[t+1.8,e+1.8,1.2],[.22,0,0]),g.wood,"roof"),n.add(O([0,0,10.1],[t+2,e+2,.95],[.22,0,0]),g.snow,"rsnow")}function Cp(n){return n.add(Ft([0,0,10.5],.58,.48,21,7),g.iron,"lamp"),n.add(O([0,0,22.4],[2.8,2.8,3.8]),g.lamp,"lantern"),n.add(Ft([0,0,24.8],2.1,.4,1.4,7),g.iron,"cap"),n.add(xt([0,0,25.6],.9,6,[1,1,.6]),g.snow,"rsnow"),{top:[0,0,22]}}function Pp(n,t={}){let e=(t.w??24)/2,i=t.gi??2,s=30,r=43,o=63;n.add(O([0,0,1.8],[e*2+2.2,e*2+2.2,3.6]),g.stonel,"base"),n.add(O([0,0,s/2],[e*2,e*2,s]),g.stone,"tower");for(let c of[14,28.8])n.add(O([0,0,c],[e*2+1.2,e*2+1.2,1.3]),g.stonel,"course");n.add(O([0,-e-.4,5.4],[5.2,1,10.2]),g.woodd,"door");for(let c of[-1,1])n.add(O([0,c*(e+.3),19.5],[1.8,.8,5.6]),Ar(i),"win"),n.add(Ft([0,c*(e+.7),24.8],2.8,2.8,.8,12,[Math.PI/2,0,0]),g.gold,"clock"),n.add(Ft([0,c*(e+.9),24.8],2.2,2.2,.6,12,[Math.PI/2,0,0]),g.face,"clock");let a=e+1.6;n.add(O([0,0,s+.6],[a*2+.8,a*2+.8,1.3]),g.timber,"beam"),n.add(O([0,0,(s+r)/2],[a*2,a*2,r-s]),g.plaster,"wall");for(let c of[-1,1]){for(let u of[-a,0,a])n.add(O([u,c*(a+.3),(s+r)/2],[1.2,.7,r-s]),g.timber,"beam");for(let u of[-1,1])me(n,c<0?"front":"back",c*a,u*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0}),me(n,u<0?"left":"right",u*a,c*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0})}let l=(a+2.2)*Math.SQRT2;return n.add(Ft([0,0,(r-.4+o)/2],l,.5,o-r+.4,4,[0,0,Math.PI/4]),g.slate,"roof"),n.add(Ft([0,0,r+2.3],l*1.035,l*.77,5.2,4,[0,0,Math.PI/4]),g.snow,"rsnow"),n.add(Ft([0,0,o-2.8],l*.31,.56,5.6,4,[0,0,Math.PI/4]),g.snowrim,"rsnow"),n.add(Ft([0,0,o+2.4],.35,.35,4.8,6),g.iron,"spire"),n.add(xt([0,0,o+5],1.1,8),g.gold,"spire"),{}}var ko={people:[36,48],cats:[5,9],dogs:[4,9]};function fu(n,t){let[e,i]=ko[n];return t==null||!Number.isFinite(+t)?e:Math.max(0,Math.min(i,Math.round(+t)))}function Ip(n,t,e,i,s,r){let o=new hn,a=(c,u,p)=>o.add(O(c,u),p,Hn(e,96));a([4.2,0,8.6],[8.35,.56,17.1],g.woodd),a([4.2,-.33,4],[6.5,.18,6],g.wood);for(let c of[2.6,5.8])for(let u of[10.1,13.7])a([c,-.32,u],[2.65,.16,3],g.festoon);o.add(xt([7.4,-.68,7.6],.52,8),g.gold,Hn(e,96));let l=new ke(o.geometry(),t);return l.position.set(i-4.2,s,r),n.add(l),{x:i,y:s,z:r,leaf:l}}function Lp(n){n.visit={t:0,x:n.x,y:n.y,end:8.5+3*Fe(),yaw:n.yaw},n.movable=!1,n.vx=n.vy=n.wait=0}function Dp(n,t,e,i){let s=n.visit,r=n.door,o=n.p.group;s.t+=e*.73;let a=s.t>s.end/2,l=Math.max(0,Math.min(s.t,s.end-s.t)),c=ze(.78,1.49,l)*(1-ze(2.46,3.23,l));r.leaf.rotation.z=c*1.52,o.visible=l<3.25;let u=n.x,p=n.y;n.x=s.x+(r.x-s.x)*ze(0,.82,l);let f=Math.min(1,l/.83);n.y=s.y+(r.y-4.2-s.y)*f+11.1*Math.min(1,Math.max(0,(l-1.28)/1.3));let d=ze(-6,-1.2,n.y-r.y);n.yaw=a?0:s.yaw+Math.atan2(Math.sin(Math.PI-s.yaw),Math.cos(Math.PI-s.yaw))*ze(0,.52,l),o.rotation.z=n.yaw,o.position.set(n.x,n.y,i(n.x,n.y)*(1-d)+r.z*d);let h=Math.hypot(n.x-u,n.y-p)/e;if(n.p.tick(t,e,h>1,h*n.cad),!a){let _=ze(.48,.84,l)*(1-ze(1.05,1.48,l)),m=n.p.arms[0];m.shoulder.rotation.x+=(-1.38-m.shoulder.rotation.x)*_,m.elbow.rotation.x+=(-.31-m.elbow.rotation.x)*_}s.t>=s.end&&(n.visit=null,n.movable=!0,n.progT=n.spdS=0)}var zo=[[[-18,14],[10,56],[17,-26]],[[4,-22],[27,-70],[86,-35]],[[19,-154],[-10,-185],[29,-90]],[[19,-92],[-23,-96],[-87,-69]],[[98,-124],[130,-96],[113,-163]],[[98,-60],[85,14],[141,-12]],[[50,-126],[25,-145],[22,-94]],[[66,-126],[90,-98],[86,-161]],[[143,50],[120,90],[85,51]],[[-80,-116],[-72,-96],[-120,-73]],[[56,126],[28,94],[-17,60]],[[72,12],[107,45],[116,-44]],[[-73,38],[-14,57],[-22,95]],[[185,-96],[137,-104],[140,-34]],[[-9,-219],[7,-162],[56,-174]],[[-149,9],[-151,78],[-135,102]]];function gn(n){return 29*ze(23,111,n)+48*ze(235,445,n)-19*(1-ze(-230,-65,n))}function Np(n,t,e,i){let s=No(351),r=[],o=[],a=[];for(let p of[e[0][0],e[1].at(-1)])for(let f=0;f<13;f++){let d=p.x+(s()-.5)*53,h=p.y+(s()-.5)*30,_=i(d,h),m=9+s()*12;t.add(xt([d,h,_-3],m,8,[1.15,.88,1.3]),g.stone,"cliff"),t.add(xt([d,h,_+m*.86],m,8,[1,.83,.4]),g.snow,"cap")}for(let p of e){let f=0;for(let d=0;d<p.length;d++){let h=p[d],_=p[Math.max(0,d-1)],m=p[Math.min(p.length-1,d+1)];d&&(f+=h.distanceTo(_));let x=Math.atan2(m.y-_.y,m.x-_.x),y=-Math.sin(x),T=Math.cos(x),S=Math.min(Math.abs(h.y+96),Math.abs(h.y-96),Math.abs(h.y+238)),A=8.6+1.65*Math.sin(f*.098)+.48*Math.sin(f*.21),M=i(h.x,h.y)-.78,v=1+.38*ze(240,370,Math.abs(h.y)),b=r.length/3;for(let N of[-1,1]){let C=h.x+N*y*A,D=h.y+N*T*A;if(r.push(h.x+N*y*(A+2.6)*v,h.y+N*T*(A+2.6)*v,M),o.push(N,f),s()<.21||S<9||d<2||d>p.length-3)continue;let k=Math.min(i(C,D),M+1.6),z=1.2+s()*2.45;t.add(xt([C,D,k-.64],z,7,[1.15,.85,.66],[0,0,x]),d%3?g.stone:g.stonel,"boulder"),t.add(xt([C,D,k+z*.39],z,7,[1.18,.92,.35],[0,0,x]),g.snowrim,"bank"),d%11===2&&t.add(xt([C-N*y*2,D-N*T*2,M],1.6,6,[1.25,.78,.5],[0,0,x]),g.stone,"rock")}d&&a.push(b-2,b-1,b,b,b-1,b+1)}}let l=new tn;l.setAttribute("position",new Xe(r,3)),l.setAttribute("uv",new Xe(o,2)),l.setIndex(a);let c=new rn({side:bn,uniforms:{time:{value:0},day:{value:0},lamps:{value:1}},vertexShader:`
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
      }`}),u=new ke(l,c);return u.layers.set(1),n.add(u),(p,f,d)=>{c.uniforms.time.value=p,c.uniforms.day.value=f,c.uniforms.lamps.value=d}}var I_=(n,t)=>new ke(n.geometry(),t),Gn=(n,t,e,i)=>{let s=new hn,r=Hn(t,e);return i((o,a)=>s.add(o,a,r)),I_(s,n)},{atan2:Ho,sin:Ce,cos:Sn,PI:Vn,max:ts}=Math;function Fp(n,t,e,i){let o=Math.min(12.8,Math.hypot(t,e)),a=Math.acos(Math.max(-1,Math.min(1,(o*o-6.6*6.6-6.2*6.2)/(2*6.6*6.2)))),l=Ho(t,e)-Ho(6.2*Ce(a),6.6+6.2*Sn(a));n.hip.rotation.x=l,n.knee.rotation.x=a,n.ankle.rotation.x=i-l-a}function pu(n,t){let e=(t.H??17)/34,i=nc({kind:t.skater?"skater":"person",label:t.skater?"Ice Skater":"Villager"}),s=Rr(t.coat),r=Rr(t.scarf),o=Rr(t.hat),a=Rr(t.hair),l=Rr(t.pants??"#28366e"),c=new Ve,u=new Ve;c.add(u),c.scale.setScalar(e);let p=14.2,f=6.6,d=6.2,h=[-1,1].map((b,N)=>{let C=new Ve;C.position.set(b*2.15,0,p),C.add(Gn(n,i,2+N,z=>{z(xt([0,0,0],2.15,10),l),z(Vt([0,0,0],[0,0,-f],2.25,1.92,10),l),z(xt([0,0,-f],1.88,10),l)}));let D=new Ve;D.position.set(0,0,-f),D.add(Gn(n,i,2+N,z=>{z(Vt([0,0,0],[0,0,-d],1.88,1.62,10),l)}));let k=new Ve;return k.position.set(0,0,-d),k.add(Gn(n,i,2+N,z=>{let I=t.skater?g.cream:g.iron;z(Ft([0,-.2,-.4],1.68,1.72,1.8,10),I),z(xt([0,-1.15,-1.1],2.05,10,[.92,1.38,.68]),I),t.skater&&z(O([0,-1.15,-2.55],[.55,6.4,.85]),g.iceline)})),D.add(k),C.add(D),u.add(C),{hip:C,knee:D,ankle:k}}),_=new Ve;_.position.set(0,0,p);let m=t.long!==!1,x=m?5.45:4.85;_.add(Gn(n,i,1,b=>{b(Vt([0,0,m?-1.15:-.2],[0,0,11.8],x,4.35,14),s),b(xt([0,0,11.3],4.45,12,[1.14,.95,.56]),s),m&&b(Ft([0,0,-1],5.58,5.42,1.15,14),g.foam),b(Ft([0,0,12.7],4.45,4.45,2.6,14),r),b(Vt([1.75,-3.65,12],[2.45,-4.65,5],1.22,1.02,8),r)})),u.add(_);let y=new Ve;y.position.set(0,0,14.2),y.add(Gn(n,i,1,b=>{b(xt([0,0,3.2],4.45,16),g.skin);for(let N of[-1,1])b(xt([N*1.55,-4.12,3.5],.52,8),g.dark),b(xt([N*2.32,-3.72,2.2],.62,8,[1.1,.5,.8]),g.blush);b(xt([0,1.15,4.5],4.68,14,[1,.92,.72]),a),t.hatKind==="cap"?(b(xt([0,.55,5.4],4.68,14,[1,1,.68]),o),b(xt([0,-3.3,4.4],2.75,10,[1.15,.65,.22]),o)):(b(xt([0,.45,5.7],4.88,14,[1,1,.8]),o),b(Ft([0,.25,4.5],5,5,1.62,14),g.foam),b(xt([0,.45,10.5],1.65,10),g.foam))})),_.add(y);let T=4.9,S=4.6,A=[-1,1].map((b,N)=>{let C=new Ve;C.position.set(b*4.85,0,10.8),C.add(Gn(n,i,4+N,z=>{z(xt([0,0,0],1.82,10),s),z(Vt([0,0,0],[b*.25,0,-T],1.82,1.56,10),s),z(xt([b*.25,0,-T],1.52,10),s)}));let D=new Ve;D.position.set(b*.25,0,-T);let k=(t.mug||t.lantern)&&b>0;return D.add(Gn(n,i,4+N,z=>{z(Vt([0,0,0],[b*.15,0,-S],1.54,1.36,10),s),z(xt([b*.18,0,-S-.55],1.44,10),r),k&&t.mug?(z(Ft([b*.15,-1.75,-S-.4],1.32,1.42,3.1,12,[.95,0,0]),g.mug),z(Ft([b*.15,-2.55,-S+.15],1.38,1.38,.65,12,[.95,0,0]),g.foam)):k&&t.lantern&&(z(Ft([b*.2,-.4,-S-1.6],.2,.2,1.6,6,[.55,0,0]),g.iron),z(O([b*.2,-1.2,-S-3.4],[2.4,2.4,3.4],[.55,0,0]),g.lamp),z(Ft([b*.2,-.7,-S-1.7],1.65,.5,1,8,[.55,0,0]),g.iron))})),C.add(D),_.add(C),{shoulder:C,elbow:D}}),M={t0:Fe()*12,wave:0,spin:0,blend:null,idleSeed:Fe()*20};return c.userData={objId:i,react(){M.wave=1.45,t.skater&&(M.spin=1)}},{group:c,tick:(b,N,C,D=1)=>{let k=C?1:0;M.blend===null?M.blend=k:M.blend+=(k-M.blend)*Math.min(1,N*8.5);let z=M.blend,I=1-z,q=C?Math.min(1.6,D):0,W=t.H<13?Sr.smoothstep(q,.9,1.22):0;M.run=(M.run||0)+(W-(M.run||0))*Math.min(1,N*7);let H=M.run,ot=.72+.32*q+.27*H;M.ph=((M.ph??M.t0)+N*ot)%1;let j=M.ph,it=j*2*Vn,lt=.62-.2*H,wt=Math.min(11,q*10.5/Math.sqrt(16/(t.H??17))/e/ot*lt),Zt=Ce(b*.85+M.idleSeed),st=Sn(2*it-.75),vt=(.51-.25*st)*z+.79*I+H*(.38-.63*st);u.position.z=vt,u.position.x=-Ce(it-.37)*.48*z+Zt*.24*I,u.rotation.z=-Sn(it-.38)*.052*z;for(let pt=0;pt<2;pt++){let $t=h[pt],re=(j+pt*.5)%1,Qt=Math.max(0,(re-lt)/(1-lt)),de=Ce(Vn*Qt),dt=(re<lt?re/lt-.5:.5-Qt*Qt*(3-2*Qt))*wt*z,_t=(.2*Ce(2*Vn*Qt)+.08*de)*z;Fp($t,dt,p+vt-2.49-de*(.96+2.6*H)*z,_t),$t.hip.rotation.y=(pt===0?1:-1)*.025}_.position.z=p+Ce(b*1.7+M.t0)*.12*I,_.rotation.z=Sn(it-.38)*.092*z+Ce(b*.65+M.idleSeed)*.08*I,_.rotation.x=(.055+.16*H)*z+Ce(b*1.5+M.t0)*.018*I;let St=Ce(b*.52+M.idleSeed*1.3)*.28+Ce(b*1.15+M.t0)*.1,Xt=Ce(b*.8+M.t0)*.07;y.rotation.z=St*(.35*z+1*I),y.rotation.x=Xt;for(let pt=0;pt<2;pt++){let $t=pt===0?-1:1,re=(pt===0?-1:1)*Sn(it-.32),Qt=-(.13+.14*q+.18*H)*re+.06,de=-.19-.11*ts(0,re)-.79*H;if((t.mug||t.lantern)&&$t>0)if(t.mug){let dt=Ce(b*.62+M.idleSeed),_t=I*ts(0,(dt-.62)/.38),bt=_t*_t*(3-2*_t);A[pt].shoulder.rotation.x=-.32-.34*bt+Qt*.15*z,A[pt].shoulder.rotation.z=-.16*bt,A[pt].shoulder.rotation.y=-.14,A[pt].elbow.rotation.x=-.92-.58*bt,bt>.05&&(y.rotation.x+=.18*bt)}else A[pt].shoulder.rotation.x=-.38+Ce(it)*.1*z,A[pt].shoulder.rotation.y=-.16,A[pt].shoulder.rotation.z=0,A[pt].elbow.rotation.x=-.62+Sn(it)*.1*z;else{let dt=.5+.5*Ce(b*1.9+M.idleSeed+pt*1.7),_t=.35+.65*ts(0,Ce(b*.48+M.idleSeed*.7)),bt=-.16-.24*dt*_t,Wt=-.34-.54*dt*_t;A[pt].shoulder.rotation.x=Qt*z+bt*I,A[pt].shoulder.rotation.y=-$t*(.14+.05*Math.abs(re)*z+.06*dt*I),A[pt].shoulder.rotation.z=$t*(.08*_t*I),A[pt].elbow.rotation.x=de*z+Wt*I}}if(M.wave>0){M.wave=ts(0,M.wave-N*.72);let pt=Math.min(1,M.wave*2.2);A[1].shoulder.rotation.x=A[1].shoulder.rotation.x*(1-pt)+-2.35*pt,A[1].shoulder.rotation.y=A[1].shoulder.rotation.y*(1-pt)+(-.35+Ce(b*15)*.28)*pt,A[1].elbow.rotation.x=A[1].elbow.rotation.x*(1-pt)+(-.45+Sn(b*15)*.35)*pt,u.position.z+=Math.abs(Ce(b*10))*1.1*pt}},objId:i,legs:h,arms:A,pelvis:u,chest:_,head:y,st:M}}function Op(n,t){let e=t.H??16,i=pu(n,{...t,skater:!0,H:e,long:!1,speed:6}),{group:s,legs:r,arms:o,pelvis:a,chest:l,head:c,st:u}=i,p=1+.07*Ce(t.ph*2+t.ph),f=t.cx+Sn(t.ph)*t.ax*p,d=t.cy+Ce(t.ph)*t.ay*p,h=-Ce(t.ph)*t.ax*t.dir,_=Sn(t.ph)*t.ay*t.dir,m=Math.hypot(h,_)||1,x=Math.max(10.5,Math.min(18.5,Math.hypot(t.ax,t.ay)*.72*t.sp)),y=h/m*x,T=_/m*x,S={x:f,y:d,vx:y,vy:T,yaw:Ho(y,-T),baseSpeed:x,stridePh:t.ph*2,o:t,scale:e/34};s.position.set(f,d,.55),s.rotation.z=S.yaw,i.sk=S;let A=.5+.5*Sn(t.ph*2.35),M=new V,v=0;return i.applySkatePose=(b,N)=>{s.position.set(S.x,S.y,.55);let C=0,D=0;u.spin>0&&(u.spin=ts(0,u.spin-N*.85),D=Math.sin(u.spin*Vn),C=(1-u.spin)*Vn*4),s.rotation.z=S.yaw+C;let k=Math.hypot(S.vx,S.vy),z=Math.min(1.2,k/S.baseSpeed),I=Ce(b*.72+t.ph*3);S.stridePh+=N*(1.55+.45*A+.66*z+.12*I);let q=S.stridePh,W=Ce(q)*(1-D),H=Math.abs(W);v+=(S.turnBank-v)*(1-Math.exp(-N*4));let ot=(.85+.9*A+.35*I+.55*(1-H))*(1-.65*D);a.position.set(-1.36*W,0,1.5-ot),a.rotation.set(0,0,.065*W);let j=(.16+.14*A+.046*I+.045*(1-H))*(1-.72*D);l.rotation.set(j,.17*v-.065*W,.13*W),c.rotation.set(-j*.74+.035*Ce(b*.9+t.ph),-.085*v,v*.32-.11*W);for(let it=0;it<2;it++){let lt=it===0?-1:1,wt=r[it],Zt=o[it],st=ts(0,lt*W),vt=st*(.5-.5*lt*Sn(q)),St=st*(.73+.27*lt*Sn(q)),Xt=lt*(.04+St*(.36+.12*A));wt.hip.rotation.y=-Xt,wt.hip.rotation.z=lt*(.06+.28*St),wt.ankle.rotation.y=Xt;let pt=-.7+St*4.6+vt*1.35,$t=14.2+a.position.z-2.98-1.6*vt;Fp(wt,pt,$t,.27*vt);let re=.26+.56*(1-A)+.095*I+.12*H;Zt.shoulder.rotation.set(-.22-j-.36*lt*W-.28*D,-lt*re*(1-.8*D),.1*W),Zt.elbow.rotation.x=-.26-.32*A-.17*ts(0,lt*W)-.68*D;let Qt=it===0?t.leftEmitter:t.rightEmitter;Qt&&(wt.ankle.localToWorld(M.set(0,-1.15,-2.975)),Qt.step(M.x,M.y,b,M.z<.81&&D<.55,1-.34*st))}},i}function Up(n){let t=n%(Vn*2);return t>Vn&&(t-=Vn*2),t<-Vn&&(t+=Vn*2),t}function Bp(n,t,e,i){let s=Math.min(.05,Math.max(.001,e)),r=Math.max(10,i.ax-5.6),o=Math.max(8,i.ay-5.6),a=10.8,l=22,c=n.map(p=>{let{sk:f}=p,{o:d}=f,_=Ho((f.y-d.cy)/d.ay,(f.x-d.cx)/d.ax)+.38*d.dir,m=1+.07*Ce(_*2+d.ph),x=d.cx+Sn(_)*d.ax*m,y=d.cy+Ce(_)*d.ay*m,T=x-f.x,S=y-f.y,A=Math.hypot(T,S)||1,M=T/A*f.baseSpeed,v=S/A*f.baseSpeed,b=-v/f.baseSpeed,N=M/f.baseSpeed,C=-Sn(f.stridePh)*1.25;M+=b*C,v+=N*C;for(let W of n){if(W===p)continue;let H=f.x-W.sk.x,ot=f.y-W.sk.y,j=Math.hypot(H,ot)||.001,it=M-W.sk.vx,lt=v-W.sk.vy,wt=it*it+lt*lt,Zt=wt>.01?Math.max(0,Math.min(1.25,-(H*it+ot*lt)/wt)):0,st=H+it*Zt,vt=ot+lt*Zt,St=Math.hypot(st,vt)||.001;if(St<l){let Xt=(l-St)/(l-a),pt=Math.min(2.5,Xt*Xt);M+=(st/St*.74+-ot/j*.66)*f.baseSpeed*pt,v+=(vt/St*.74+H/j*.66)*f.baseSpeed*pt}if(j<15){let Xt=(15-j)/4.2*f.baseSpeed*1.35;M+=H/j*Xt,v+=ot/j*Xt}}let D=(f.x-i.cx)/r,k=(f.y-i.cy)/o,z=Math.hypot(D,k);if(z>.82){let W=D/(r*r),H=k/(o*o),ot=Math.hypot(W,H)||1,j=(z-.82)/.18*f.baseSpeed*1.9;M-=W/ot*j,v-=H/ot*j}let I=Math.hypot(M,v)||1,q=Math.max(f.baseSpeed*.45,Math.min(f.baseSpeed*1.32,I));return[M/I*q,v/I*q]}),u=Math.min(1,s*5.2);n.forEach((p,f)=>{let{sk:d}=p;d.vx+=(c[f][0]-d.vx)*u,d.vy+=(c[f][1]-d.vy)*u,d.x+=d.vx*s,d.y+=d.vy*s});for(let p=0;p<3;p++)for(let f=0;f<n.length;f++){let d=n[f].sk;for(let x=f+1;x<n.length;x++){let y=n[x].sk,T=d.x-y.x,S=d.y-y.y,A=Math.hypot(T,S);if(A<a){A<.001&&(T=1,S=0,A=1);let M=T/A,v=S/A,b=(a-A)*.52;d.x+=M*b,d.y+=v*b,y.x-=M*b,y.y-=v*b;let N=(d.vx-y.vx)*M+(d.vy-y.vy)*v;N<0&&(d.vx-=M*N*.5,d.vy-=v*N*.5,y.vx+=M*N*.5,y.vy+=v*N*.5)}}let h=(d.x-i.cx)/r,_=(d.y-i.cy)/o,m=Math.hypot(h,_);if(m>1){d.x=i.cx+h/m*r,d.y=i.cy+_/m*o;let x=h/(r*r),y=_/(o*o),T=Math.hypot(x,y)||1,S=x/T,A=y/T,M=d.vx*S+d.vy*A;M>0&&(d.vx-=S*M,d.vy-=A*M)}}for(let p of n){let{sk:f}=p;if(Math.hypot(f.vx,f.vy)>.4){let d=Ho(f.vx,-f.vy),h=Up(d-f.yaw);f.yaw=Up(f.yaw+h*Math.min(1,s*9)),f.turnBank=Math.max(-1.2,Math.min(1.2,h*4.5))}else f.turnBank=0;p.applySkatePose(t,s)}}function kp(n,t,e){let i=nc({kind:t?"cat":"dog",label:t?"Village cat":"Village dog"}),s=[g.dog,g.iron,g.wood,g.cream,g.orange,g.stone][(e+(t?4:0))%6],r=new Ve,o=new Ve;r.add(o),o.add(Gn(n,i,1,m=>{m(xt([0,0,6.4],4.2,14,[t?.58:.78,1.62,t?.57:.76]),s),m(xt([0,-2.2,5.5],3.2,12,[t?.62:.84,1.35,t?.46:.62]),g.dogw),m(Ft([0,-5.2,7.5],t?2.45:3.1,t?2.45:3.1,1.3,12,[Vn/2,0,0]),g.redS),m(xt([0,-6.4,6.1],.9,8),g.gold1)}));let a=new Ve;a.position.set(0,-5.6,8.2),a.add(Gn(n,i,1,m=>{m(xt([0,-1.6,1.4],3.5,14),s),m(xt([0,t?-4.3:-4.4,.3],t?1.13:1.8,10,[.88,1.25,.72]),g.dogw),m(xt([0,t?-5.25:-6.2,.7],t?.5:.82,8),g.dark);for(let x of[-1,1])m(Vt([x*1.8,-.8,3.2],[x*2.3,-.7,t?6.8:6.6],1.3,t?.08:.35,8),s),m(xt([x*1.5,-4.4,2.2],.55,8),t?g.gold:g.dark)})),o.add(a);let l=[[-2,-4,0],[2,-4,Vn],[-2,4,Vn],[2,4,0]].map(([m,x,y],T)=>{let S=new Ve;S.position.set(m,x,4.4),S.add(Gn(n,i,2+T,M=>{M(xt([0,0,0],1.15,8),s),M(Vt([0,0,0],[0,0,-2.2],1.15,.98,8),s)}));let A=new Ve;return A.position.set(0,0,-2.2),A.add(Gn(n,i,2+T,M=>{M(Vt([0,0,0],[0,0,-2.1],.98,.85,8),g.dogw),M(xt([0,-.3,-2.1],.95,8,[.95,1.25,.65]),g.dogw)})),S.add(A),o.add(S),{upper:S,paw:A,phaseOff:y+(t&&x>0?Vn/2:0),isFront:x<0}}),c=new Ve;c.position.set(0,6.4,8.2);let u=new Ve;t?(c.add(Gn(n,i,6,m=>m(Vt([0,0,0],[0,2,6],.94,.83,8),s))),u.position.set(0,2,6),u.add(Gn(n,i,6,m=>{m(Vt([0,0,0],[0,-1,3],.84,.77,8),s),m(Vt([0,-1,3],[0,-3.4,3.8],.77,.52,8),g.dogw)})),c.add(u)):c.add(Gn(n,i,6,m=>m(Vt([0,0,0],[0,2.8,3.2],1.45,.65,8),s))),o.add(c),r.scale.setScalar((t?.42:.58)+.028*(e%4));let p=null,f=1.15+e*2.39,d=f,h=0;return{group:r,tick:(m,x,y=.016,T=1,S=!1)=>{h+=(Number(S)-h)*Math.min(1,y*5),m+=f;let A=x?1:0;p===null?p=A:p+=(A-p)*Math.min(1,y*10),d+=y*(t?5.4:5.8)*(x?Math.max(.45,Math.min(1.6,T)):1);let M=d;for(let b of l){let N=M+b.phaseOff,C=Ce(N),D=Sn(N);b.upper.rotation.x=-(t?.42:.46)*C*p+(b.isFront?.3:-1.22)*h;let k=b.isFront?1:-.7;b.paw.rotation.x=ts(0,D)*.59*k*p+(b.isFront?0:1.75)*h}o.position.z=-1.83*h+Math.abs(Ce(M))*(t?.18:.28)*p+Ce(m*2.4)*.12*(1-p),o.rotation.x=-.35*h+Sn(M)*.033*p;let v=ts(0,Ce(m*1.5))*(1-p);a.rotation.x=.33*h+(t?.32:.93)*v+Ce(M*2)*.05*p,a.rotation.z=Ce(m*1.9)*.24*(1-p)+Ce(M)*.06*p,a.rotation.y=Ce(m*1.1)*.14*(1-p),c.rotation.z=t?Ce(m*2)*.37:Ce(m*6)*(.51-.34*h),c.rotation.y=t?.26*Sn(m*2.4):0,u.rotation.x=.42*Ce(2.6*m),u.rotation.z=.64*Ce(m*2-.8),c.rotation.x=.12*Ce(m*3)-h*(t?.82:.35)},objId:i}}function jn(n,t,e,i){let s=Math.abs(n-t);return s>Math.PI&&(s=Math.PI*2-s),s>=e?0:i*Math.pow(1-s/e,1.32)}var L_=[[-389,456],[-363,424],[-331,414],[-286,380],[-267,323],[-239,285],[-174,263],[-142,240],[-119,214],[-114,183],[-108,153],[-112,125],[-114,96],[-111,77],[-114,54],[-109,32],[-94,8]],D_=[[-46,-52],[-49,-74],[-46,-96],[-51,-120],[-65,-150],[-68,-175],[-48,-202],[-31,-228],[-12,-238],[24,-243],[64,-263],[101,-274],[166,-270],[215,-292],[244,-337],[310,-366],[356,-417],[420,-451],[494,-516]],zp=[L_,D_].map(n=>{let t=new pr(n.map(([e,i])=>new V(e,i,0)));return t.getSpacedPoints(Math.ceil(t.getLength()/2))}),cc=new Map,Hp=(n,t)=>Math.floor(n/32)+Math.floor(t/32)*1024;for(let n of zp)for(let t=1;t<n.length;t+=3){let e=n[t-1],i=n[Math.min(t+2,n.length-1)],s=i.x-e.x,r=i.y-e.y,o=s*s+r*r,a={a:e,dx:s,dy:r,len:o};for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let u=Hp(e.x,e.y)+l+c*1024;cc.has(u)||cc.set(u,[]),cc.get(u).push(a)}}function Ii(n,t){let e=cc.get(Hp(n,t));if(!e)return 100;let i=1e4;for(let{a:s,dx:r,dy:o,len:a}of e){let l=n-s.x,c=t-s.y,u=Math.max(0,Math.min(1,(l*r+c*o)/a));i=Math.min(i,(l-u*r)**2+(c-u*o)**2)}return Math.sqrt(i)}function Gp(n,t){let e=Math.max(0,-314-n,n-348),i=Math.max(0,-252-t,t-252);return Math.hypot(e,i)}var hc=n=>n>=-242?-12:-12+Math.sin((n+242)*.009)*32;function uc(n,t){let e=Gp(n,t),i=0;if(e>0){let s=Math.atan2(t,n),r=.48+.52*ze(-.85,.4,Math.sin(s)),o=1;if(t<-238){let u=Math.abs(n-hc(t));o=.22+.78*ze(38,195,u)}let a=ze(0,320,e);i=(14+52*Vs(n*.0042+3.1,t*.0042+1.9,4))*a*r*o;let c=Math.hypot(n*.9,t);if(c>560&&e>130){let u=ze(560,1240,c)*ze(130,340,e),p=ze(920,1680,c),f=sc(n*.002+2.3,t*.002+5.1,5),d=sc(n*.0048+8.7,t*.0048+3.2,4),h=Vs(n*.0032+11.2,t*.0032+6.4,3),_=jn(s,1.8,.28,1.02)+jn(s,1.28,.26,.96)+jn(s,.82,.3,1.08)+jn(s,.34,.32,.86)+jn(s,-.22,.34,.76)+jn(s,2.66,.28,.86)+jn(s,3.08,.34,.8)+jn(s,-2.52,.38,.7)+jn(s,-.72,.38,.72)+jn(s,-1.57,.5,.46),m=(36+108*f+42*d-18*h)*(.45+.76*_),x=(36+72*f)*p*(.48+.56*r),y=jn(s,1.56,.185,132)+jn(s,1.43,.11,64)+jn(s,1.05,.24,125);i+=y*u*(.66+.41*d),i+=.78*(m*u+x)*(.42+.58*o)}}if(t>230&&n<0){let s=ze(230,260,t)*(1-ze(14,50,Ii(n,t)));i=i*(1-s)+s*(t-230)*.044}return t<-244&&n>0&&(i+=(Math.min(i,-.057*(-244-t))-i)*ze(0,55,-244-t)*(1-ze(14,53,Ii(n,t)))),i+gn(t)}function oi(n,t){let e=uc(n,t);if(Math.abs(n)<540&&t>-555&&t<500&&!(Math.hypot((n+66)/57,(t+20)/41)<.96)){let s=Ii(n,t);s<12.5&&(e-=4.2*(1-ze(6.6,12.5,s)))}return e}var N_=()=>se("msnow",["#3c54ae","#627ed8","#90acf4","#c0d5ff","#e6f0ff","#fbfdff"],{noise:.06,kind:5});function U_(){let n=new hn,t=356,e=1820,i=new Float32Array(t+1);for(let d=0;d<=t;d++){let h=d/t*2-1,_=Math.sign(h),m=Math.abs(h);i[d]=_*e*(.17*m+.83*Math.pow(m,2.02))}let s=new Float32Array((t+1)*(t+1)),r=(d,h)=>h*(t+1)+d;for(let d=0;d<=t;d++)for(let h=0;h<=t;h++)s[r(h,d)]=oi(i[h],i[d]);let o=new Float32Array((t+1)*(t+1)*3);for(let d=0;d<=t;d++)for(let h=0;h<=t;h++){let _=Math.max(0,h-1),m=Math.min(t,h+1),x=Math.max(0,d-1),y=Math.min(t,d+1),T=Math.max(1,i[m]-i[_]),S=Math.max(1,i[y]-i[x]),A=-(s[r(m,d)]-s[r(_,d)])/T,M=-(s[r(h,y)]-s[r(h,x)])/S,v=1,b=Math.hypot(A,M,v)||1,N=r(h,d)*3;o[N]=A/b,o[N+1]=M/b,o[N+2]=v/b}let a=N_(),l=g.ground,c=g.drift,u=Hn(1,1),p=Hn(2,1),f=(d,h,_,m,x,y)=>{let T=[i[d],i[h],s[r(d,h)]],S=[i[_],i[m],s[r(_,m)]],A=[i[x],i[y],s[r(x,y)]],M=(T[2]+S[2]+A[2])/3,v=(T[0]+S[0]+A[0])/3,b=(T[1]+S[1]+A[1])/3,N=Math.hypot(v*.9,b),C=S[0]-T[0],D=S[1]-T[1],k=S[2]-T[2],z=A[0]-T[0],I=A[1]-T[1],q=A[2]-T[2],W=D*q-k*I,H=k*z-C*q,ot=C*I-D*z,j=Math.hypot(W,H,ot)||1;W/=j,H/=j,ot/=j,ot<0&&(W=-W,H=-H,ot=-ot);let it=N>560&&M>36,lt=it?a:M>6?c:l,wt=it?p:u,Zt=[[T,r(d,h)],[S,r(_,m)],[A,r(x,y)]];for(let[st,vt]of Zt){if(n.p.push(st[0],st[1],st[2]),it){let St=W*.28+o[vt*3]*.72,Xt=H*.28+o[vt*3+1]*.72,pt=ot*.28+o[vt*3+2]*.72,$t=Math.hypot(St,Xt,pt)||1;n.n.push(St/$t,Xt/$t,pt/$t)}else n.n.push(o[vt*3],o[vt*3+1],o[vt*3+2]);n.m.push(lt),n.i.push(wt)}};for(let d=0;d<t;d++)for(let h=0;h<t;h++){let _=(i[h]+i[h+1])*.5,m=(i[d]+i[d+1])*.5;_*m>=0?(f(h,d,h+1,d,h,d+1),f(h+1,d,h+1,d+1,h,d+1)):(f(h,d,h+1,d,h+1,d+1),f(h,d,h+1,d+1,h,d+1))}return n}var mu=(n,t,e=0,i=0,s=1)=>new we().compose(new V(n,t,e),new In().setFromAxisAngle(new V(0,0,1),i),new V(s,s,s)),F_=[{name:"M\xFChlenstra\xDFe",x:-176,y0:-182,y1:182,w:25,kind:"street"},{name:"Gerbergasse",x:-248,y0:-182,y1:26,w:15,kind:"alley"},{name:"Hauptstra\xDFe",x:-12,y0:-246,y1:-82,w:32,kind:"avenue"},{name:"Kirchgasse",x:-22,y0:96,y1:228,w:16,kind:"alley"},{name:"Rathausstra\xDFe",x:138,y0:-182,y1:218,w:28,kind:"avenue"},{name:"B\xE4ckerhofgasse",x:208,y0:14,y1:218,w:15,kind:"alley"},{name:"Schmiedstra\xDFe",x:274,y0:-156,y1:164,w:24,kind:"street"}],O_=[{name:"Obere Marktstra\xDFe",y:96,x0:-188,x1:286,w:28,kind:"avenue"},{name:"Kirchplatzweg",y:164,x0:138,x1:338,w:22,kind:"street"},{name:"Bergweg",y:182,x0:-265,x1:-22,w:20,kind:"street"},{name:"Braugasse",y:26,x0:-305,x1:-176,w:16,kind:"alley"},{name:"Rathausgasse",y:14,x0:138,x1:342,w:16,kind:"alley"},{name:"S\xFCdpromenade",y:-96,x0:-255,x1:286,w:28,kind:"avenue"},{name:"Untere Stra\xDFe",y:-182,x0:-248,x1:215,w:22,kind:"street"}],B_=[[-102,-32,112,171,"c"],[153,200,23,81,"c"],[216,261,23,81,"c"],[153,203,-81,5,"c"],[216,261,-48,5,"c"],[-240,-190,36,94,"g"],[-240,-190,-81,16,"c"],[-238,-190,-168,-112,"g"],[153,200,112,152,"c"],[216,261,112,152,"g"],[288,338,100,148,"g"],[288,338,25,76,"g"],[288,336,-48,0,"g"]];function Vp(n){let t=new Ve,e=[],i=[],s=[],r=(P,U,G,F="obs")=>s.push({k:"c",x:P,y:U,r:G,label:F}),o=(P,U,G,F,w=0,Z="obs")=>s.push({k:"b",x:P,y:U,hw:G*.5,hd:F*.5,c:Math.cos(w),s:Math.sin(w),label:Z}),a=(P,U,G,F,w="pond")=>s.push({k:"e",x:P,y:U,rx:G,ry:F,label:w}),l=(P,U,G,F,w=1.6,Z="fence")=>s.push({k:"s",x0:P,y0:U,x1:G,y1:F,r:w,label:Z}),c=(P,U)=>Math.abs(P- -12)<=13.2&&Math.abs(U- -238)<=17||Math.abs(P- -114)<=17.2&&Math.abs(U-96)<=9.6||Math.abs(P- -46)<=17.2&&Math.abs(U- -96)<=9.2;function u(P,U,G){let F=P,w=U;for(let Z=0;Z<s.length;Z++){let K=s[Z];if(K.k==="c"){let Y=F-K.x,ct=w-K.y,nt=K.r+G,gt=Y*Y+ct*ct;if(gt<nt*nt){let At=Math.sqrt(gt);At<1e-4?F=K.x+nt:(F=K.x+Y/At*nt,w=K.y+ct/At*nt)}}else if(K.k==="b"){let Y=F-K.x,ct=w-K.y;if(Math.abs(Y)+Math.abs(ct)>(K.hw+K.hd+G)*1.45)continue;let nt=Y*K.c+ct*K.s,gt=-Y*K.s+ct*K.c,At=Math.max(-K.hw,Math.min(K.hw,nt)),Ut=Math.max(-K.hd,Math.min(K.hd,gt)),jt=nt-At,le=gt-Ut,Bt=jt*jt+le*le;if(Bt<G*G){let ae=Math.sqrt(Bt);if(ae>1e-4)nt=At+jt/ae*G,gt=Ut+le/ae*G;else{let ee=K.hw-Math.abs(nt),kt=K.hd-Math.abs(gt);ee<kt?nt=(nt>=0?1:-1)*(K.hw+G):gt=(gt>=0?1:-1)*(K.hd+G)}F=K.x+nt*K.c-gt*K.s,w=K.y+nt*K.s+gt*K.c}}else if(K.k==="e"){let Y=K.rx+G,ct=K.ry+G,nt=(F-K.x)/Y,gt=(w-K.y)/ct,At=nt*nt+gt*gt;if(At<1){let Ut=Math.sqrt(At);Ut<1e-4?F=K.x+Y:(F=K.x+nt/Ut*Y,w=K.y+gt/Ut*ct)}}else if(K.k==="s"){let Y=K.x1-K.x0,ct=K.y1-K.y0,nt=Y*Y+ct*ct||1,gt=Math.max(0,Math.min(1,((F-K.x0)*Y+(w-K.y0)*ct)/nt)),At=K.x0+gt*Y,Ut=K.y0+gt*ct,jt=F-At,le=w-Ut,Bt=K.r+G,ae=jt*jt+le*le;if(ae<Bt*Bt){let ee=Math.sqrt(ae)||1e-4;F=At+jt/ee*Bt,w=Ut+le/ee*Bt}}}if(!c(F,w)){let Z=Ii(F,w),K=10.1+G;if(Z<K){let Y=Ii(F+.6,w)-Ii(F-.6,w),ct=Ii(F,w+.6)-Ii(F,w-.6),nt=Math.hypot(Y,ct)||1;F+=Y/nt*(K-Z),w+=ct/nt*(K-Z)}}return[F,w]}let p=U_(),f=new ke(p.geometry(),n);eu(t,f,400);let d=new hn,h=(P,U,G,F,w,Z,K,Y)=>{let ct=gn(G);K.pos&&(K.pos[2]+=ct);let nt=new Kn(d,mu(U,G,F+ct,w,Z),K.kind+"@"+Math.round(U)+"_"+Math.round(G),K),gt=d.p.length,At=P(nt,Y);if(K.kind==="gifts"||P===Bo||K.label?.endsWith("Bridge"))for(let Ut=gt;Ut<d.p.length;Ut+=3)d.p[Ut+2]+=gn(d.p[Ut+1])-ct;if(K.kind==="house"||K.kind==="stall"||K.kind==="church")for(let Ut=gt;Ut<d.p.length;Ut+=3)d.p[Ut+2]<=F+ct+.06&&(d.p[Ut+2]+=Math.min(0,gn(d.p[Ut+1])-ct)-.22);return{c:nt,r:At,pos:[U,G,F]}},_=new Kn(d,new we,"Eisbach",{kind:"pond",label:"Eisbach river"},4),m=Np(t,_,zp,uc);for(let[P,U,G]of[[-48,-65,-1],[-104,16,1]]){let F=U+G*2.7;for(let w of[-1,1])_.add(O([P+w*8.6,U,1],[4.4,6,6]),g.stone,"abutment"),_.add(O([P+w*8.6,U,4.35],[5,6.6,.9]),g.snowrim,"snow");_.add(O([P,U-G*1.6,.9],[14,1.3,4.2]),g.dark,"sluice");for(let w=0;w<13;w++){let Z=w*Math.PI/12,K=[P+7*Math.cos(Z),F,.1+3.7*Math.sin(Z)];_.add(O(K,[2.1,3.8,2.1],[0,-Z,0]),w===6?g.stonel:g.stone,"arch"),_.add(O([K[0],K[1],K[2]+1.15],[2.25,4,.65],[0,-Z,0]),g.snowrim,"snow")}}h(P=>lc(P,34,24),-12,-238,0,0,1,{kind:"pond",label:"Hauptstra\xDFe Stone Arch Bridge",pos:[-12,-238,8]}),h(P=>lc(P,28,22),-114,96,0,Math.PI/2,1,{kind:"pond",label:"Millstream Stone Bridge",pos:[-114,96,8]}),h(P=>lc(P,28,20),-46,-96,0,Math.PI/2,1,{kind:"pond",label:"S\xFCdpromenade Stone Bridge",pos:[-46,-96,8]}),o(-27.7,-238,3.2,24,0,"bridge-parapet"),o(3.7,-238,3.2,24,0,"bridge-parapet"),o(-114,108.7,22,3.2,0,"bridge-parapet"),o(-114,83.3,22,3.2,0,"bridge-parapet"),o(-46,-83.3,20,3.2,0,"bridge-parapet"),o(-46,-108.7,20,3.2,0,"bridge-parapet"),i.push([-12,-238,4,38,12],[-114,96,4,32,12],[-46,-96,4,32,12]);{let U=function([w,Z,K],[Y,ct,nt]){let gt=new Ji(Y,ct,Math.ceil(Y/2.5),Math.ceil(ct/2.5));gt.translate(w,Z,K+nt*.5);let At=gt.attributes.position;for(let Ut=0;Ut<At.count;Ut++)At.setZ(Ut,At.getZ(Ut)+oi(At.getX(Ut),At.getY(Ut)));return gt.computeVertexNormals(),gt},P=new Kn(d,new we,"road-grid",{kind:"path"},5);P.add(U([57,-51,.14],[166,270,.34]),g.cobbleStreet,"plaza"),P.add(U([-52,-68,.13],[96,216,.3]),g.cobbleStreet,"plaza");for(let w of F_){let Z=w.y1-w.y0,K=(w.y0+w.y1)/2,Y=w.kind==="alley";P.add(U([w.x,K,Y?.12:.16],[w.w,Z,.32]),Y?g.cobbleAlley:g.cobbleStreet,"road")}for(let w of O_){let Z=w.x1-w.x0,K=(w.x0+w.x1)/2,Y=w.kind==="alley";P.add(U([K,w.y,Y?.11:.15],[Z,w.w,.32]),Y?g.cobbleAlley:g.cobbleStreet,"road")}let G=28;for(let w=0;w<G;w++){let Z=-248-w/G*215,K=-248-(w+1)/G*215,Y=hc(Z),ct=hc(K),nt=(Y+ct)/2,gt=(Z+K)/2,At=oi(nt,gt),Ut=Math.atan2(K-Z,ct-Y),jt=Math.hypot(ct-Y,K-Z)+1.4;if(P.add(O([nt,gt,At+.16],[jt,26,.36],[0,0,Ut]),g.cobbleStreet,"road"),w%2===0){let le=-Math.sin(Ut),Bt=Math.cos(Ut);for(let ae of[-1,1]){let ee=nt+le*ae*15.5,kt=gt+Bt*ae*15.5;P.add(xt([ee,kt,oi(ee,kt)+.35],4.8,7,[1.6,.95,.3],[0,0,Ut]),g.drift,"berm")}}}for(let[w,Z,K,Y,ct]of B_){let nt=(w+Z)/2,gt=(K+Y)/2,At=Z-w,Ut=Y-K;o(nt,gt,At+.8,Ut+.8,0,"courtyard"),P.T.identity(),ct==="c"&&P.add(U([nt,gt,.08],[At-1,Ut-1,.24]),g.cobbleAlley,"yard"),P.T.identity();let jt=d.p.length,le=ct==="c"?g.stone:g.wood,Bt=ct==="c"?3:2.5;for(let ae of[-1,1]){let ee=ae<0?K+.4:Y-.4,kt=Math.max(4,(At-11)/2);for(let ce of[-1,1]){let Jt=nt+ce*(At/2-kt/2);P.add(O([Jt,ee,Bt/2],[kt,.9,Bt]),le,"ywall"),P.add(O([Jt,ee,Bt+.28],[kt+.2,1.2,.52]),g.snowrim,"rsnow")}}for(let ae of[-1,1]){let ee=ae<0?w+.4:Z-.4,kt=Math.max(4,(Ut-11)/2);for(let ce of[-1,1]){let Jt=gt+ce*(Ut/2-kt/2);P.add(O([ee,Jt,Bt/2],[.9,kt,Bt]),le,"ywall"),P.add(O([ee,Jt,Bt+.28],[1.2,kt+.2,.52]),g.snowrim,"rsnow")}}for(let ae=jt;ae<d.p.length;ae+=3)d.p[ae+2]+=gn(d.p[ae+1])}let F=3.6;P.T.makeTranslation(0,0,gn(176)),P.add(O([56,176,F/2],[120,112,F]),g.stone,"terrace"),P.add(O([56,176,F+.14],[117,109,.3]),g.cobbleStreet,"terrace");for(let[w,Z,K,Y]of[[17,120.8,42,1.6],[95,120.8,42,1.6],[-3.2,176,1.6,112],[115.2,176,1.6,112],[56,231.2,120,1.6]])P.add(O([w,Z,F+1.7],[K,Y,3.4]),g.stonel,"parapet"),P.add(O([w,Z,F+3.6],[K+.4,Y+.4,.6]),g.snowrim,"rsnow"),o(w,Z,K+.8,Y+.8,0,"terrace-wall");for(let w=0;w<5;w++){let Z=112.5+w*1.65,K=(w+1)/5*F;P.add(O([56,Z,K/2],[32-w*.5,2,K]),g.stonel,"step")}}let x=-66,y=-20,T=55,S=39;n.uniforms.uPondC.value.set(x,y),a(x,y,T+4.8,S+4.8,"skating-pond");let A=rp({cx:x,cy:y,ax:T,ay:S,z:.76,maxSegs:4096,life:15.5});A.mesh.layers.set(1),t.add(A.mesh);{let P=new Kn(d,new we,"pond-ice",{kind:"pond"},4);P.add($f([x,y,.32],T,S,64,.8),g.ice,"ice");let U=24,G=0,F=(G+.5)/U*Math.PI*2;P.add(Kf(x,y,.18,T-1,S-1,T+9,S+8,2.5,64,F,.22),g.snow,"berm");let w=new Kn(d,new we,"pond-fence",{kind:"pond",label:"Market Ice Skating Pond",pos:[x,y,12]}),Z=T+3,K=S+3,Y=null,ct=null;for(let nt=0;nt<U;nt++){let gt=nt/U*Math.PI*2,At=(nt+1)/U*Math.PI*2,Ut=x+Math.cos(gt)*Z,jt=y+Math.sin(gt)*K,le=x+Math.cos(At)*Z,Bt=y+Math.sin(At)*K;if(nt===G){Y=[Ut,jt],ct=[le,Bt];continue}w.add(O([Ut,jt,4.5],[2,2,9]),g.wood,"post"),w.add(O([Ut,jt,9.4],[2.8,2.8,1.2]),g.snowrim,"rsnow");let ae=(Ut+le)/2,ee=(jt+Bt)/2,kt=Math.hypot(le-Ut,Bt-jt),ce=Math.atan2(Bt-jt,le-Ut);for(let Jt of[3.3,7])w.add(O([ae,ee,Jt],[kt+.5,1.1,1.3],[0,0,ce]),g.wood,"rail");w.add(O([ae,ee,7.9],[kt,1.4,.75],[0,0,ce]),g.snowrim,"rsnow")}if(Y&&ct){let nt=(Y[0]+ct[0])/2,gt=(Y[1]+ct[1])/2,At=Math.hypot(ct[0]-Y[0],ct[1]-Y[1]),Ut=Math.atan2(ct[1]-Y[1],ct[0]-Y[0]);h(jt=>pp(jt,At),nt,gt,.2,Ut,.95,{kind:"pond",label:"Skating Pond Market Archway",pos:[nt,gt,18]}),i.push([nt,gt,4,38,12])}}let M=.84,v=56,b=182,C=h(hp,v,b,3.75,0,M,{kind:"church",label:"St. Nicholas Parish Church",pos:[v,b,68]});o(v,b+14,30,62,0,"church"),i.push([v,b-34,4,54,13]);let D=new V(...C.r.bellLocal).applyMatrix4(C.c.T),k=new Ve;k.position.copy(D),k.scale.setScalar(M);{let P=new hn,U=Hn(C.c.objId,240);P.add(Ft([0,0,-1.2],.8,.8,2.2,10),g.iron,U),P.add(xt([0,0,-2.5],2.1,14,[1,1,.85]),g.bell,U),P.add(Ft([0,0,-4.8],3.4,2,4.6,16),g.bell,U),P.add(Ft([0,0,-7.2],3.9,3.3,1.1,16),g.bell,U),P.add(xt([0,0,-8.2],1.15,10),g.gold1,U);let G=new ke(P.geometry(),n);G.frustumCulled=!1,k.add(G)}t.add(k);let z=new V(...C.r.clockLocal).applyMatrix4(C.c.T),I=new Ve;I.position.copy(z),I.scale.setScalar(M);let q=(P,U,G)=>{let F=new hn;F.add(O([0,-.1,P*.42],[U,.5,P]),g.dark,Hn(C.c.objId,G));let w=new ke(F.geometry(),n);return w.frustumCulled=!1,w},W=q(4.1,.95,241),H=q(5.5,.72,242);I.add(W,H),t.add(I);{let{c:P,r:U}=h(F=>yp(F,{w:54,d:44,gi:1}),176,52,0,-Math.PI/2,1,{kind:"house",gi:1,label:"Town Hall (Rathaus)",pos:[176,52,44]});o(176,52,56,46,-Math.PI/2,"rathaus");let G=new V(...U.chimney).applyMatrix4(P.T);e.push([G.x,G.y,G.z,1.1]),i.push([142,52,3,54,1])}h(P=>Pp(P,{w:25,gi:2}),21,-213,0,-Math.PI/2,1,{kind:"house",gi:2,label:"Medieval Stadtturm Clock Tower",pos:[21,-213,46]}),o(21,-213,28,28,-Math.PI/2,"watchtower"),i.push([8,-213,3,38,12]),h(Mp,58,-106,.2,0,1,{kind:"stall",label:"Carolers' Bandstand Pavilion",msg:"Hark! The town choir sings Christmas carols!",pos:[58,-106,18]}),r(58,-106,13.6,"bandstand"),i.push([58,-106,3,46,14]);let ot=76,j=46;h(P=>au(P,{H:104,R:32,tiers:10,xmas:!0,seed:3}),ot,j,.2,0,.96,{kind:"tree",label:"Grand Christmas Tree",pos:[ot,j,58]}),h(P=>up(P),ot,j,.2,0,.85,{kind:"gifts",label:"Wrapped Presents",pos:[ot,j-14,10]}),r(ot,j,24.5,"xmas-tree"),i.push([ot,j-4,4,64,9]);let it=h(P=>bp(P,{w:34,d:44,gi:3}),-143,50,0,0,1,{kind:"house",gi:3,label:"Alte M\xFChle Watermill",pos:[-143,50,30]});o(-141,50,40,46,0,"watermill");{let P=new V(...it.r.chimney).applyMatrix4(it.c.T);e.push([P.x,P.y,P.z,1]),i.push([-143,24,3,38,3])}let lt=new V(...it.r.wheelLocal).applyMatrix4(it.c.T),wt=new Ve;wt.position.copy(lt);{let P=new ke(Sp(hn,it.c.objId),n);P.frustumCulled=!1,wt.add(P)}t.add(wt);let Zt=(P,U,G=.9)=>{for(let F of U){if(!F)continue;let w=new V(...F).applyMatrix4(P.T);e.push([w.x,w.y,w.z,G])}},st=[];[[-65,126,62,26,0,1,!0,"North-West Merchant Row"],[189.5,-67,69,26,0,3,!0,"Weinstube & Glassblower Row"],[-65,158,62,24,Math.PI,2,!1,"Bergweg Half-Timber Row"],[-214,65,54,42,Math.PI/2,1,!1,"M\xFChlenstra\xDFe Cooper Row"],[238.5,53,54,41,Math.PI/2,5,!1,"Brick Guildmaster Townhouses"]].forEach(([P,U,G,F,w,Z,K,Y],ct)=>{let nt=ct%5+1,gt=G>=60?3:2,{c:At,r:Ut}=h(jt=>wp(jt,{w:G,d:F,units:gt,shops:K,gi:nt,seed:Z}),P,U,0,w,1,{kind:"house",gi:nt,label:Y,pos:[P,U,32]});for(let jt of Ut.entrances)st.push(Ip(t,n,At.objId,P+jt,U-F/2,gn(U)+2.2));o(P,U,G+2,F+3,w,Y),Zt(At,Ut.chimneys,.85),K&&i.push([P,U+(w===0?-18:18),3,44,nt])}),[[-131,-140,62,52,"L_NE",!0,!1,g.plaster,2,Math.PI,"Grand L-Wing Gasthof & Tavern"],[178,-22.5,48,51,"L_SE",!1,!0,g.roseWall,3,0,"Corner Bakery & Konditorei"]].forEach(([P,U,G,F,w,Z,K,Y,ct,nt,gt])=>{let{c:At,r:Ut}=h(Ne=>Ep(Ne,{vw:G,vd:F,shape:w,isInn:Z,isShop:K,wallMat:Y,gi:ct}),P,U,0,nt,1,{kind:"house",gi:ct,label:gt,pos:[P,U,34]}),jt=G*.54,le=F*.52,Bt=w==="L_NW"||w==="L_SW"||w==="L_NE",ae=w==="L_NW"||w==="L_NE",ee=Bt?G*.5-jt*.5:-G*.5+jt*.5,kt=ae?F*.5-le*.5:-F*.5+le*.5,ce=Math.cos(nt),Jt=Math.sin(nt);o(P+ee*ce,U+ee*Jt,jt+2.4,F+2.4,nt,gt+"-A"),o(P-kt*Jt,U+kt*ce,G+2.4,le+2.4,nt,gt+"-B"),Zt(At,Ut.chimneys,Z?1.15:.85),i.push([P+(Z?32:-24),U+26,3,48,ct])});{let P=h(G=>Ap(G,{w:48,d:26,gi:3}),-147,-20,0,Math.PI/2,1,{kind:"house",gi:3,label:"Pondside Skate & Cocoa Lodge",pos:[-147,-20,24]});o(-147,-20,50,30,Math.PI/2,"warming-lodge"),Zt(P.c,[P.r.chimney],.95),i.push([-128,-20,3,42,3]);let U=h(G=>Tp(G,{w:41,d:49,gi:5}),238.5,-21.5,0,0,1,{kind:"house",gi:5,label:"Village Blacksmith Forge",pos:[238.5,-21.5,28]});o(238.5,-21.5,44,51,0,"blacksmith-forge"),Zt(U.c,[U.r.chimney],1.15),i.push([258,-24,3,38,7])}[[-141,134,40,38,-Math.PI/2,0,1,"Millstream Weaver House"],[-59,212,46,32,0,1,2,"Kirchgasse Parsonage Cottage"],[-215,-11,50,44,Math.PI/2,1,3,"Dyer Brick Townhouse"],[-215,-62,46,36,0,0,4,"Saddler Corner Cottage"],[176,131.5,37,44,-Math.PI/2,0,1,"Old Cantor Stone House"],[238.5,131.5,37,41,Math.PI/2,0,2,"B\xE4ckerhof Half-Timber House"],[178.5,-143,46,46,-Math.PI/2,1,3,"Farrier Brick Cottage"],[311,-24,44,42,-Math.PI/2,0,4,"East Meadow Half-Timber House"]].forEach(([P,U,G,F,w,Z,K,Y],ct)=>{let{c:nt,r:gt}=h(At=>lp(At,{hw:G/2-2,d:F-3,wh:23.5,rise:15.5,brick:Z,gi:K,chimLeft:ct%2}),P,U,0,w,.94,{kind:"house",gi:K,label:Y,pos:[P,U,28]});o(P,U,G*.96,F*.96,w,Y),ct%2===0&&Zt(nt,[gt.chimney],.8)}),[[-220,140,44,46,Math.PI/2,2,"NW Brookside Balcony Chalet"],[-171,216,48,36,0,3,"Upper Pine-Edge Chalet"],[-280,-11,44,40,Math.PI/2,4,"West Meadow Balcony Chalet"],[-276,62,44,42,0,5,"Braugasse Larch Chalet"],[-214,-144,44,42,0,1,"SW Orchard Balcony Chalet"],[178,197,44,38,0,2,"NE Crest Balcony Chalet"],[243,197,46,38,0,3,"NE Foothill Larch Chalet"],[312,124,44,42,-Math.PI/2,4,"East Brookview Chalet"],[313,51,46,44,-Math.PI/2,5,"Rathausgasse Orchard Chalet"],[236,-138,44,42,Math.PI,1,"SE Meadow Balcony Chalet"]].forEach(([P,U,G,F,w,Z,K],Y)=>{let{c:ct,r:nt}=h(gt=>du(gt,{w:G-3,d:F-3,gi:Z}),P,U,0,w,.96,{kind:"house",gi:Z,label:K,pos:[P,U,26]});o(P,U,G*.98,F*.98,w,K),Y%2===0&&Zt(ct,[nt.chimney],.85)});let Xt=[[-220,332],[-194,338],[-154,294],[-84,311],[-39,294],[64,332],[105,346],[170,306],[222,320],[266,299],[-35,402],[25,415]];Xt.forEach(([P,U],G)=>{let F=uc(P,U)-gn(U),w=.77+G%3*.07,{c:Z,r:K}=h(Y=>du(Y,{w:40,d:30,gi:1+G%5}),P,U,F,(G%5-2)*.11,w,{kind:"house",gi:1+G%5,label:"Upper pasture chalet",pos:[P,U,F+22]});Z.add(O([0,0,-4],[40,30,8]),g.stone,"footing"),G%3===0&&Zt(Z,[K.chimney],.7)}),[[-94,138,10,8],[198,72,9,12],[254,-4,9,11],[-234,86,10,9],[326,70,11,9]].forEach(([P,U,G,F])=>{h(w=>Rp(w,G,F),P,U,0,0,1,{kind:"house",gi:1,label:"Courtyard Woodshed",pos:[P,U,10]}),o(P,U,G+2,F+2,0,"woodshed")}),[[6,-156,90,0],[6,-124,90,15],[6,-92,90,3],[6,-58,90,1],[44,-156,180,2],[74,-156,180,8],[44,-56,0,9],[74,-56,0,11],[112,-156,-90,4],[112,-124,-90,5],[112,-92,-90,12],[112,-58,-90,10],[-4,16,-90,13],[20,115,0,14]].forEach(([P,U,G,F],w)=>{let Z=G*Un,K=Fo[F%Fo.length],{c:Y,r:ct}=h(nt=>cp(nt,{gi:7,theme:F%5}),P,U,.2,Z,.62,{kind:"stall",k:w,label:K.name,msg:K.msg,pos:[P,U,16]});if(o(P,U,17.2,13,Z,"stall-"+w),ct.steam){let nt=new V(...ct.steam).applyMatrix4(Y.T);e.push([nt.x,nt.y,nt.z,.52])}}),i.push([14,-108,3,52,7],[58,-148,3,48,7],[58,-62,3,48,7],[106,-108,3,52,7]);let $t=[[-28,-210],[-2,-176],[124,-172],[-6,-106],[124,-106],[-4,-44],[124,-44],[124,18],[124,76],[16,78],[-12,42],[38,112],[74,112],[-162,-78],[-162,78],[260,-74],[260,82],[-86,-86],[-66,26]],re=[];$t.forEach(([P,U],G)=>{h(fp,P,U,0,0,.84,{kind:"lamp",k:G,label:"Street Lantern",pos:[P,U,30]}),r(P,U,2.8,"street-lamp"),re.push([P,U,30+gn(U)]),i.length<56&&i.push([P,U,2,36,12])}),[[-15.5,142],[-15.5,194],[201.5,56],[201.5,134],[-241.5,-42],[-241.5,-124],[-238,32.5],[192,20.5],[296,20.5]].forEach(([P,U],G)=>{h(Cp,P,U,0,0,.94,{kind:"lamp",k:100+G,label:"Alleyway Lantern",pos:[P,U,21]}),r(P,U,2.1,"alley-lamp"),i.length<63&&i.push([P,U,2,28,12])}),[[14,196,3.75,88,23,8,11],[98,162,3.75,76,20,7,12],[100,214,3.75,94,24,8,13],[-104,66,0,78,21,7,15],[-164,174,0,72,19,7,16],[-182,-216,0,106,27,8,19],[148,-206,0,88,23,7,18],[296,-86,0,86,22,7,20],[-286,-88,0,96,25,8,21]].forEach(([P,U,G,F,w,Z,K])=>{h(Y=>au(Y,{H:F,R:w,tiers:Z,seed:K}),P,U,G,K*.6,.74,{kind:"pine",label:"Town Spruce",pos:[P,U,G+F*.4]}),r(P,U,w*.74*.62,"town-spruce")}),h(Bo,-8,-42,.2,1.45,.86,{kind:"bench",label:"Pondside Bench",pos:[-8,-42,8]}),o(-8,-42,18,5.6,1.45,"bench"),h(Bo,52,8,.2,0,.86,{kind:"bench",label:"Christmas Tree Plaza Bench",pos:[52,8,8]}),o(52,8,18,5.6,0,"bench"),h(Bo,-92,-110,0,0,.88,{kind:"bench",label:"Gasthof Pond-View Bench",pos:[-92,-110,8]}),o(-92,-110,18.4,5.8,0,"bench"),h(ac,-104,-112,0,.3,.85,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-104,-112,9]}),r(-104,-112,5,"barrel"),h(ac,-98,-118,0,.8,.82,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-98,-118,9]}),r(-98,-118,4.9,"barrel"),h(ac,39,-106,.2,.4,.8,{kind:"barrel",label:"Gl\xFChwein Table Barrel",pos:[39,-106,9]}),r(39,-106,4.8,"barrel"),h(vp,-32,-264,oi(-32,-264)-gn(-264),.22,.96,{kind:"lamp",label:"Town Welcome Signpost",pos:[-32,-264,22]}),r(-32,-264,2.8,"signpost");{let P=new Kn(d,new we,"south-meadow",{kind:"ground"},7),U=[[-36,-268],[-68,-276],[-104,-284],[-142,-290],[-178,-292]].map(([F,w])=>[F,w,oi(F,w)]),G=[[66,-230],[98,-238],[132,-248]].map(([F,w])=>[F,w,oi(F,w)]);uu(P,U),uu(P,G);for(let F of[U,G])for(let w=0;w<F.length-1;w++)l(F[w][0],F[w][1],F[w+1][0],F[w+1][1],1.6,"rail-fence");[[-76,-292,1.1,1],[44,-278,1.15,2],[-162,-264,1.3,3],[168,-256,1.25,4],[-308,-142,1.2,5],[344,-92,1.2,6]].forEach(([F,w,Z,K])=>{let Y=new Kn(d,mu(F,w,oi(F,w),K,1),"boulder",{kind:"ground"},7);gp(Y,Z,K),r(F,w,5.5*Z,"boulder")}),[[-52,-280,.95,1],[28,-276,1.05,2],[-118,-294,1.15,3],[116,-252,1.1,4]].forEach(([F,w,Z,K])=>{let Y=new Kn(d,mu(F,w,oi(F,w),K*.7,1),"shrub",{kind:"pine",label:"Mountain Pine"},7);xp(Y,Z,K),r(F,w,6.2*Z,"dwarf-pine")})}{let P=new Kn(d,new we,"festoon",{kind:"festoon",label:"Market Festoon Lights",pos:[58,-106,26]});ri(P,re[14],re[18],5,11),ri(P,re[18],re[10],3.7,7),ri(P,re[13],re[17],5,9);let U=[58,-106,23+gn(-106)];ri(P,re[1],U,5.5,8),ri(P,re[2],U,5.5,8),ri(P,re[3],U,5,7),ri(P,re[4],U,5,7),ri(P,re[5],U,5.5,8),ri(P,re[6],U,5.5,8),ri(P,re[7],re[9],6,8),ri(P,re[11],re[12],4,5)}let de=new ke(d.geometry(),n);eu(t,de,135);let ge=[0,1,2,3].map(P=>lu(hn,P)),dt=cu(hn),_t=hu(hn),bt=mp(hn),Wt=[1220,820,440,580],Nt=290,fe=270,ie=135,Ee=ge.map((P,U)=>new Yi(P,n,Wt[U])),Te=new Yi(dt,n,Nt),Pe=new Yi(_t,n,fe),J=new Yi(bt,n,ie),Je=[0,0,0,0],xe=0,Ie=0,Et=0,$e=Wt.map(P=>new Float32Array(P*3)),oe=new Float32Array(Nt*3),he=new Float32Array(fe*3),L=new Float32Array(ie*3),E=new Ln;for(let P=0;P<15e4&&!(Je.every((Ge,cn)=>Ge>=Wt[cn])&&xe>=Nt&&Ie>=fe&&Et>=ie);P++){let G=Fe()*Math.PI*2,F=228+Math.pow(Fe(),.84)*960,w=Math.cos(G)*F*1.08,Z=Math.sin(G)*F,K=Gp(w,Z);if(K<16||Xt.some(([Ge,cn])=>Math.hypot(Ge-w,cn-Z)<34)||Z>255&&Z<490&&Math.abs(w)<290&&Math.sin(w*.021+Z*.009)>-.42)continue;let Y=Ii(w,Z);if(Y<17)continue;if(Z<-238){let Ge=Math.abs(w-hc(Z)),cn=Z>-375?132:80;if(Ge<cn+Vs(w*.02,Z*.02,2)*38)continue}let ct=oi(w,Z),nt=58+Math.max(0,gn(Z)*.63)+Vs(w*.0065+5.2,Z*.0065+1.4,3)*42,gt=Vs(w*.0062+9.1,Z*.0062+2.7,3),At=sc(w*.0045+3.4,Z*.0045+7.9,2);if(Et<ie&&F<740&&ct<nt+4&&(ct>nt-14||gt<.34&&At>.6)&&Fe()<.09){let Ge=De(7.5,16);E.position.set(w,Z,ct-1.1),E.rotation.set(De(-.08,.08),De(-.08,.08),Fe()*6.28),E.scale.set(Ge*De(.88,1.25),Ge*De(.85,1.2),Ge*De(.75,1.15)),E.updateMatrix(),J.setMatrixAt(Et,E.matrix),L[Et*3]=3*256,L[Et*3+1]=De(.3,.8),L[Et*3+2]=.5,Et++;continue}if(ct>nt||ct>nt-16&&Fe()<(ct-(nt-16))/17)continue;let Ut=gt<.34||At>.76;if(Ut&&Fe()<.86)continue;let jt=ze(6,nt,ct),le=1-.44*ze(34,nt,ct);if((Y<62||K<190||Ut)&&ct<46&&Fe()<(Y<48?.38:.16)&&xe<Nt){let Ge=De(19,37)*le;E.position.set(w,Z,ct-.5),E.rotation.set(De(-.06,.06),De(-.06,.06),Fe()*6.28),E.scale.set(Ge*De(.9,1.18),Ge*De(.9,1.18),Ge),E.updateMatrix(),Te.setMatrixAt(xe,E.matrix),oe[xe*3]=3*256,oe[xe*3+1]=De(.35,.9),oe[xe*3+2]=.5,xe++;continue}if(Vs(w*.008+14.2,Z*.008+6.1,2)>.52&&Fe()<.14+jt*.18&&Ie<fe){let Ge=De(24,52)*le;E.position.set(w,Z,ct-.8),E.rotation.set(De(-.05,.05),De(-.05,.05),Fe()*6.28),E.scale.set(Ge*De(.84,1.14),Ge*De(.84,1.14),Ge),E.updateMatrix(),Pe.setMatrixAt(Ie,E.matrix),he[Ie*3]=3*256,he[Ie*3+1]=De(.3,.88),he[Ie*3+2]=De(.1,.4),Ie++;continue}let ee=0,kt=Fe();if(Ut||gt<.44&&kt<.42?ee=3:jt>.42&&kt<.48?ee=1:jt<.55&&kt<.22?ee=2:kt<.22?ee=1:kt>.86?ee=3:ee=0,Je[ee]>=Wt[ee]&&(ee=Je.findIndex((Ge,cn)=>Ge<Wt[cn]),ee<0))continue;let ce=Je[ee],Jt,Ne,Ye;ee===0?(Jt=De(32,68)*le*(.82+.34*gt),Ne=De(.74,1.02),Ye=[.34,.7]):ee===1?(Jt=De(23,52)*le*(.85+.28*gt),Ne=De(.86,1.16),Ye=[.64,.98]):ee===2?(Jt=De(27,55)*le*(.86+.26*gt),Ne=De(.95,1.34),Ye=[.04,.36]):(Jt=De(11,23)*(.85+.25*le),Ne=De(.94,1.28),Ye=[.18,.58]),E.position.set(w,Z,ct-(ee===3?.4:1)),E.rotation.set(De(-.045,.045),De(-.045,.045),Fe()*6.28),E.scale.set(Jt*Ne,Jt*Ne*De(.92,1.08),Jt),E.updateMatrix(),Ee[ee].setMatrixAt(ce,E.matrix),$e[ee][ce*3]=3*256,$e[ee][ce*3+1]=De(.14,.94),$e[ee][ce*3+2]=De(Ye[0],Ye[1]),Je[ee]++}let tt=ge.map((P,U)=>{let G=new hn,F=[g.spruceDark,g.firBlue,g.pineOlive,g.spruceA][U];G.add(Vt([0,0,0],[0,0,.91],.042,.009,5),g.wood,1);for(let w=0;w<5;w++){let Z=.14+w*.154+(U===2?.07:0),K=(.275-w*.039)*(U===0?.8:1),Y=.38-w*.028;G.add(Vt([0,0,Z],[0,0,Z+Y],K,.012,7),F,1),(U===1||w===3)&&G.add(Vt([0,0,Z+.075],[0,0,Z+Y+.035],K*.81,.009,7),g.snowrim,1)}return G.geometry()}),yt=cu(hn,!0),mt=hu(hn,!0),Rt=[],Ot=ge.map((P,U)=>lu(hn,U,!0)),ht=60,ut=new V;function Lt(P,U){ht=U.pose,ut.copy(P.position);for(let{chunk:G,full:F,lite:w,mid:Z}of Rt){let K=ut.distanceTo(G.boundingSphere.center),Y=U.radius+(G.geometry===F?24:-24);G.geometry=K<=Y?F:U.taps>=8?Z:w}}let B=(P,U,G)=>{let F=ge.indexOf(P.geometry),w=new Map,Z=new we;for(let K=0;K<U;K++){P.getMatrixAt(K,Z);let ct=(F>=0&&Math.hypot(Z.elements[12],Z.elements[13])>480&&Ii(Z.elements[12],Z.elements[13])>65?"far":"near")+Math.floor(Z.elements[12]/245)+","+Math.floor(Z.elements[13]/245);w.has(ct)||w.set(ct,[]),w.get(ct).push(K)}for(let[K,Y]of w){let ct=K.startsWith("far")?tt[F]:P.geometry,nt=new Yi(ct,P.material,Y.length),gt=new Float32Array(Y.length*3);Y.forEach((Ut,jt)=>{P.getMatrixAt(Ut,Z),nt.setMatrixAt(jt,Z),gt.set(G.subarray(Ut*3,Ut*3+3),jt*3)}),nt.instanceColor=new Is(gt,3),nt.computeBoundingSphere(),nt.boundingSphere.radius+=8,nt.layers.enable(2),nt.matrixAutoUpdate=!1;let At=F>=0?tt[F]:P===Te?yt:P===Pe?mt:ct;At!==ct&&Rt.push({chunk:nt,full:ct,lite:At,mid:Ot[F]??At}),t.add(nt)}};Ee.forEach((P,U)=>B(P,Je[U],$e[U])),B(Te,xe,oe),B(Pe,Ie,he),B(J,Et,L);let ft=30,at=12;r(ft,at,9.4,"snowman");let Pt=new hn,Tt=new Kn(Pt,new we,"snowman",{kind:"snowman",label:"Marktplatz Snowman",pos:[ft,at,18]});dp(Tt);let Ct=new ke(Pt.geometry(),n);Ct.frustumCulled=!1;let te=new Ve;te.add(Ct),te.position.set(ft,at,.2),te.scale.setScalar(.95),t.add(te);let Se=Math.min(64,i.length);n.uniforms.uNLP.value=Se;for(let P=0;P<Se;P++){let[U,G,F,w,Z]=i[P];n.uniforms.uLP.value[P].set(U,G,F+gn(G),w),n.uniforms.uLPGrp.value[P]=Z}let Mt=[],Gt=[],ve=new Map,Ht=(P,U)=>c(P,U)?2.12+gn(U):P>=-3&&P<=115&&U>=121&&U<=231?3.75+gn(176):P>=40&&P<=72&&U>=112&&U<121?gn(176)+(U-112)/9*3.75:uc(P,U)+.26,Oe=P=>{let U=P%(Math.PI*2);return U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),U},Be=(P,U,G,F)=>{let w=G.H??16,Z=w<13.5?2.9:3.7,[K,Y]=u(P,U,Z),ct=pu(n,{H:w,...G});ct.group.position.set(K,Y,Ht(K,Y)),t.add(ct.group);let nt=F||{type:"stand",face:0},gt=nt.type==="walk"&&nt.path?.length>1?Math.atan2(nt.path[1][0]-K,-(nt.path[1][1]-Y)):nt.face??0;ct.group.rotation.z=gt;let At={kind:"person",p:ct,beh:nt,x:K,y:Y,vx:0,vy:0,yaw:gt,r:Z,movable:nt.type==="walk",speed:(nt.speed??10.5)*.57,child:w<13,sprint:0,nextRun:10+Mt.length%2*11,path:nt.path??null,idx:nt.path&&nt.path.length>1?1:0,dir:1,wait:0,stallT:0,t0:Fe()*10,cad:Math.sqrt(16/w)/10.5};return Mt.push(At),Gt.push(At),ve.set(ct.objId,{react:()=>ct.group.userData.react(),pos:()=>[ct.group.position.x,ct.group.position.y,ct.group.position.z+16],kind:"person"}),At},ci=P=>({coat:["#bc334e","#e4893b","#276971","#564694","#298865","#4266ba"][P%6],scarf:P%2?"#f4cb64":"#f9eee2",hat:P%3?"#ece7d9":"#ae3344",hair:"#46291d",hatKind:P%2?"beanie":"cap",H:13.6+P%3*.45,long:P%2===0});for(let[P,U]of[1,4,0,5,2,3].entries()){let G=st[U],F=G.x,w=G.y-11,Z=U<3?[-24,74]:[140,-106],K=[[F,w],[F,w-18],Z],Y=Be(F,w-6-P*4,ci(P),{type:"walk",path:K,speed:9+P*.42});Y.door=G,Y.idx=P%2?2:0}Be(-14,-225,{coat:"#2c7a8a",scarf:"#e8d048",hat:"#2c6070",hair:"#3a2418",hatKind:"cap",long:!1,lantern:!0},{type:"walk",path:[[-14,-256],[-12,-184],[27,-172],[27,-74]],speed:11,loop:"pingpong"}),Be(33,-142,{coat:"#b0383e",scarf:"#f0e0d0",hat:"#f0e4d8",hair:"#5a3418",hatKind:"beanie"},{type:"walk",path:[[33,-172],[33,-72],[14,-20],[18,56],[48,94]],speed:10.5,loop:"pingpong"}),Be(136,-60,{coat:"#3b8a50",scarf:"#e07a28",hat:"#2a6a3a",hair:"#2a1a14",hatKind:"cap",long:!1},{type:"walk",path:[[136,-168],[136,96],[-18,96],[-145,96]],speed:11.5,loop:"pingpong"}),Be(88,-110,{coat:"#6a3a8a",scarf:"#f0e8e8",hat:"#c84a5a",hair:"#3a2418",hatKind:"beanie",lantern:!0},{type:"walk",path:[[88,-144],[88,-74],[28,-74],[-14,-96],[-76,-96],[-174,-96]],speed:10.5,loop:"pingpong"}),Be(186,13,{coat:"#8a5a30",scarf:"#c84040",hat:"#704a2c",hair:"#4a2a1c",hatKind:"cap",lantern:!0},{type:"walk",path:[[144,13],[274,13],[274,96]],speed:9.8,loop:"pingpong"}),Be(-23,134,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",lantern:!0},{type:"walk",path:[[-23,98],[-23,182],[-120,182]],speed:9.8,loop:"pingpong"}),Be(209,60,{coat:"#2d5aa8",scarf:"#e6e0d8",hat:"#2c4890",hair:"#4a3020",hatKind:"cap"},{type:"walk",path:[[209,18],[209,162],[272,162]],speed:10.5,loop:"pingpong"}),Be(44,24,{coat:"#d04a38",scarf:"#f0e8e0",hat:"#f0e4d8",hair:"#6a3a24",hatKind:"beanie",long:!1,H:12},{type:"walk",path:[[42,22],[110,22],[110,82],[42,82]],speed:12}),Be(8,-26,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",long:!1,H:11.5},{type:"walk",path:[[6,-32],[8,48],[36,72],[14,2]],speed:11}),[[-19,16,"#2d5aa8","#e6e0d8","#2c4890","beanie",!0,-1.5],[4,-22,"#a8423c","#e8c040","#e8d8c8","beanie",!0,-1.6],[19,-154,"#7a5a3a","#4a8a50","#4a3a2c","cap",!0,-1.5],[19,-92,"#c8384a","#e8e0e0","#e8dcd0","beanie",!1,-1.4],[98,-124,"#2c8a48","#e09a30","#2a7a3a","cap",!0,1.5],[98,-60,"#8a48a8","#f0e4dc","#c84060","beanie",!0,1.4],[50,-126,"#c84038","#f0e8e0","#f0e4dc","beanie",!1,3],[66,-126,"#2e8a48","#e8c040","#2a6a3a","cap",!1,-3],[143,50,"#6a3a8a","#e8d048","#4a3a2c","cap",!0,-1.5],[-80,-116,"#a8723c","#c84040","#704a2c","cap",!0,.3],[56,126,"#3a62c0","#f0e8e0","#2c4890","beanie",!1,0],[72,12,"#c8384a","#e8c040","#f0e4dc","beanie",!0,.1]].forEach(([P,U,G,F,w,Z,K],Y)=>{Be(P,U,{coat:G,scarf:F,hat:w,hair:"#4a2a1c",hatKind:Z,mug:K},{type:"walk",path:zo[Y],speed:8.8+Y%5*.8})}),zo.forEach((P,U)=>{let G=[P[1],P[0],P[2]];Be(...G[0],{...ci(U+2),lantern:U%5===1},{type:"walk",path:G,speed:9+U%4})});let Dr={cx:x,cy:y,ax:T,ay:S},Ss=[["#8a48a8","#e8a0c0","#c84060",1,0,.78,.76,0,0,.34],["#3a62c0","#e8e0e0","#2a4a90",1,1.35,.62,.58,-4,2,.41],["#2e8a48","#cc2a30","#2e9a50",1,2.75,.4,.38,4,-2,.48],["#e87028","#f0ece4","#f0e4d8",1,4.05,.52,.68,-2,-2,.38],["#c8384a","#e8d048","#f0e4d8",1,5.25,.72,.6,3,2,.44]].map(([P,U,G,F,w,Z,K,Y,ct,nt])=>{let gt=Op(n,{coat:P,scarf:U,hat:G,hair:"#4a2a1c",hatKind:"beanie",pants:"#3a3a58",cx:x+Y,cy:y+ct,ax:T*(.36+.42*Z),ay:S*(.36+.42*K),ph:w,dir:F,sp:nt,H:16,leftEmitter:A.makeEmitter(.26),rightEmitter:A.makeEmitter(.26)});return t.add(gt.group),ve.set(gt.objId,{react:()=>gt.group.userData.react(),pos:()=>[gt.group.position.x,gt.group.position.y,16],kind:"skater"}),gt});for(let P of["cat","dog"])for(let U=0;U<9;U++){let G=P==="cat",F=kp(n,G,U),w=zo[(U*5+(G?11:0))%zo.length],Z=[w[2],w[0],w[1]],K=G?2.1:2.9,[Y,ct]=u(...Z[0],K),nt=(G?2.45:3.15)+U%4*.32,gt={kind:P,p:F,x:Y,y:ct,r:K,speed:nt,path:Z,vx:0,vy:0,yaw:0,movable:!0,idx:1,dir:1,wait:0,beh:{loop:"cycle"},cad:1/nt,jump:0,rank:U,roam:2+(U*3+(G?0:4))%8,rest:0};t.add(F.group),Gt.push(gt),ve.set(F.objId,{react:()=>gt.jump=.56,pos:()=>[gt.x,gt.y,F.group.position.z+4],kind:P})}let _e={x0:-330,y0:-292,cs:3.5};_e.nx=Math.ceil((372-_e.x0)/_e.cs),_e.ny=Math.ceil((262-_e.y0)/_e.cs);let Mi=_e.nx*_e.ny,Ui=new Uint8Array(Mi);{let U=Gt.filter(G=>!G.movable);for(let G=0;G<_e.ny;G++)for(let F=0;F<_e.nx;F++){let w=_e.x0+(F+.5)*_e.cs,Z=_e.y0+(G+.5)*_e.cs,[K,Y]=u(w,Z,4.2),ct=Math.abs(K-w)+Math.abs(Y-Z)>.001;if(!ct)for(let nt=0;nt<U.length;nt++){let gt=U[nt];if(Math.hypot(w-gt.x,Z-gt.y)<gt.r+4.2+.8){ct=!0;break}}Ui[G*_e.nx+F]=ct?1:0}}let bi=(P,U)=>{let G=Math.floor((P-_e.x0)/_e.cs),F=Math.floor((U-_e.y0)/_e.cs);return G<0||F<0||G>=_e.nx||F>=_e.ny?-1:F*_e.nx+G},Fi=P=>[_e.x0+(P%_e.nx+.5)*_e.cs,_e.y0+(Math.floor(P/_e.nx)+.5)*_e.cs],Nr=P=>P>=0&&Ui[P]===0,es=(P,U)=>Nr(bi(P,U));function ns(P,U,G=42){let F=bi(P,U);if(Nr(F))return F;let w=Math.floor((P-_e.x0)/_e.cs),Z=Math.floor((U-_e.y0)/_e.cs),K=Math.ceil(G/_e.cs);for(let Y=1;Y<=K;Y++){let ct=-1,nt=1/0;for(let gt=-Y;gt<=Y;gt++)for(let At=-Y;At<=Y;At++){if(Math.max(Math.abs(At),Math.abs(gt))!==Y)continue;let Ut=w+At,jt=Z+gt;if(Ut<0||jt<0||Ut>=_e.nx||jt>=_e.ny)continue;let le=jt*_e.nx+Ut;if(Ui[le])continue;let Bt=Fi(le),ae=Math.hypot(Bt[0]-P,Bt[1]-U);ae<nt&&(nt=ae,ct=le)}if(ct>=0)return ct}return-1}function Ur(P,U,G,F){let w=Math.hypot(G-P,F-U),Z=Math.max(1,Math.ceil(w/1.2));for(let K=1;K<=Z;K++){let Y=K/Z;if(!es(P+(G-P)*Y,U+(F-U)*Y))return!1}return!0}let ws=new Float32Array(Mi),Oi=new Int32Array(Mi),Fr=new Uint32Array(Mi),Xs=new Uint32Array(Mi),Si=0,On=new Int32Array(Mi*2),dn=new Float32Array(Mi*2),wc=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function Or(P,U,G,F){let w=ns(P,U,24),Z=ns(G,F,42);if(w<0||Z<0)return null;Si++;let[K,Y]=Fi(Z),ct=kt=>{let ce=Fi(kt),Jt=Math.abs(ce[0]-K),Ne=Math.abs(ce[1]-Y);return(Math.max(Jt,Ne)+(Math.SQRT2-1)*Math.min(Jt,Ne))*1.02},nt=0,gt=(kt,ce)=>{let Jt=nt++;for(On[Jt]=kt,dn[Jt]=ce;Jt>0;){let Ne=Jt-1>>1;if(dn[Ne]<=dn[Jt])break;let Ye=On[Ne],Ge=dn[Ne];On[Ne]=On[Jt],dn[Ne]=dn[Jt],On[Jt]=Ye,dn[Jt]=Ge,Jt=Ne}},At=()=>{let kt=On[0];nt--,On[0]=On[nt],dn[0]=dn[nt];let ce=0;for(;;){let Jt=ce*2+1,Ne=Jt+1,Ye=ce;if(Jt<nt&&dn[Jt]<dn[Ye]&&(Ye=Jt),Ne<nt&&dn[Ne]<dn[Ye]&&(Ye=Ne),Ye===ce)break;let Ge=On[Ye],cn=dn[Ye];On[Ye]=On[ce],dn[Ye]=dn[ce],On[ce]=Ge,dn[ce]=cn,ce=Ye}return kt};Fr[w]=Si,ws[w]=0,Oi[w]=-1,gt(w,ct(w));let Ut=!1,jt=0;for(;nt>0&&jt<3e4;){let kt=At();if(Xs[kt]===Si)continue;if(Xs[kt]=Si,jt++,kt===Z){Ut=!0;break}let ce=kt%_e.nx,Jt=(kt-ce)/_e.nx;for(let[Ne,Ye,Ge]of wc){let cn=ce+Ne,hi=Jt+Ye;if(cn<0||hi<0||cn>=_e.nx||hi>=_e.ny)continue;let xn=hi*_e.nx+cn;if(Ui[xn]||Xs[xn]===Si||Ne!==0&&Ye!==0&&(Ui[Jt*_e.nx+cn]||Ui[hi*_e.nx+ce]))continue;let Bi=ws[kt]+Ge*_e.cs;(Fr[xn]!==Si||Bi<ws[xn])&&(Fr[xn]=Si,ws[xn]=Bi,Oi[xn]=kt,gt(xn,Bi+ct(xn)))}}if(!Ut)return null;let le=[];for(let kt=Z;kt>=0;kt=Oi[kt])le.push(kt);le.reverse();let Bt=le.map(Fi);es(G,F)&&(Bt[Bt.length-1]=[G,F]);let ae=[],ee=0;for(;ee<Bt.length-1;){let kt=Math.min(Bt.length-1,ee+60);for(;kt>ee+1&&!Ur(Bt[ee][0],Bt[ee][1],Bt[kt][0],Bt[kt][1]);)kt--;ae.push(Bt[kt]),ee=kt}return ae.length||ae.push(Bt[Bt.length-1]),ae}for(let P of Gt)P.movable&&(P.path=P.path.map(([U,G])=>{if(es(U,G))return[U,G];let F=ns(U,G,42);return F>=0?Fi(F):[U,G]}),P.route=null,P.ri=0,P.spdS=0,P.progT=0,P.progP=[P.x,P.y],P.stuckN=0,P.losT=Fe()*.25,P.animMoving=!1);let R=Gt.slice(),X=[];function rt({people:P,cats:U,dogs:G}){let F=Math.min(Ss.length,Math.floor(P/5));X=Ss.slice(0,F),Ss.forEach((w,Z)=>w.group.visible=Z<F),Gt.length=0;for(let w of R)w.enabled=w.kind==="person"?Mt.indexOf(w)<P-F:w.rank<(w.kind==="cat"?U:G),w.p.group.visible=w.enabled&&(!w.visit||Math.min(w.visit.t,w.visit.end-w.visit.t)<3.25),w.enabled?Gt.push(w):w.visit&&(w.door.leaf.rotation.z=0,w.x=w.visit.x,w.y=w.visit.y,w.visit=null,w.movable=!0)}let Q=np(44e3,new V(-560,-520,-34),new V(1120,1040,354));Q.layers.set(1),t.add(Q);let et=ip(e);et.layers.set(1),t.add(et);let It=sp(180);It.points.layers.set(1),t.add(It.points);let Kt={snowHop:0};function Dt(P){let U=-1/0;for(let G=0;G<16;G++){let F=P.yaw+G*Math.PI/8,w=Math.cos(F),Z=Math.sin(F),K=P.x+w*8,Y=P.y+Z*8;if(!es(K,Y)&&!es(P.x+w*4,P.y+Z*4))continue;let[ct,nt]=u(P.x+w*3,P.y+Z*3,P.r);if(Math.hypot(ct-P.x,nt-P.y)<2.5)continue;let gt=18;for(let At of Gt)P!==At&&(gt=Math.min(gt,Math.hypot(K-At.x,Y-At.y)-At.r));gt>U&&(U=gt,P.detourX=w,P.detourY=Z)}U>-1/0&&(P.detour=1.1)}function qt(P,U){let G=Math.min(.05,Math.max(.001,U));for(let F of Gt)F.px0=F.x,F.py0=F.y;for(let F=0;F<Gt.length;F++){let w=Gt[F];if(w.kind!=="person"&&(w.rest>0?(w.rest=Math.max(0,w.rest-G),w.jump>0?w.rest=0:Gt.some(Jt=>Jt.kind==="person"&&Jt.stallT>.45&&Math.hypot(w.x-Jt.x,w.y-Jt.y)<11)&&(w.rest=Math.min(w.rest,.45)),w.rest||(w.movable=!0,w.roam=4+Fe()*6,w.route=null,w.progT=0)):(w.roam-=G)<=0&&!c(w.x,w.y)&&!st.some(Jt=>Math.hypot(Jt.x-w.x,Jt.y-w.y)<16)&&(w.rest=6+Fe()*(w.kind==="cat"?14:8),w.movable=!1,w.animMoving=!1,w.spdS=0)),w.child&&(w.sprint>0?w.sprint=Math.max(0,w.sprint-G):(w.nextRun-=G)<=0&&(w.sprint=1.6+Fe()*1.4,w.nextRun=19+Fe()*16)),!w.movable){w.vx=0,w.vy=0;continue}let Z=(Jt=!0)=>{w.beh.loop==="pingpong"?((w.idx+w.dir>=w.path.length||w.idx+w.dir<0)&&(w.dir=-w.dir),w.idx+=w.dir):w.idx=(w.idx+1)%w.path.length,w.stallT=w.detour=0,w.wait=Jt?w.kind==="person"?.28+Fe()*1.04:.75+Fe()*1.6:.35+Fe()*.4,w.route=null,w.stuckN=0};if(w.kind==="person"&&w.idleTime>1.7&&!w.detour&&(w.wait=0,Dt(w),w.idleTime=0),w.wait>0){w.wait-=G,w.vx*=Math.max(0,1-G*12),w.vy*=Math.max(0,1-G*12),w.progT=0,w.progP[0]=w.x,w.progP[1]=w.y;continue}if(!w.route){let Jt=w.path[w.idx];if(w.route=Or(w.x,w.y,Jt[0],Jt[1]),w.ri=0,!w.route){Z(!1);continue}}let K=w.route.length-1;for(;w.ri<K&&Math.hypot(w.route[w.ri][0]-w.x,w.route[w.ri][1]-w.y)<3.4;)w.ri++;w.losT-=G,w.losT<=0&&(w.losT=.25,w.ri<K&&Ur(w.x,w.y,w.route[w.ri+1][0],w.route[w.ri+1][1])&&w.ri++);let Y=w.route[w.ri],ct=Y[0]-w.x,nt=Y[1]-w.y,gt=Math.hypot(ct,nt);if(w.ri===K&&gt<2){let Jt=w.door&&w.idx===0;Z(!c(w.x,w.y)),Jt&&Lp(w);continue}if(w.kind==="person"&&!w.detour&&(w.stallT=w.animMoving?0:w.stallT+G,w.stallT>.7&&(Dt(w),w.stallT=0)),w.progT+=G,w.progT>=1.2){if(Math.hypot(w.x-w.progP[0],w.y-w.progP[1])<Math.min(1.6,w.speed*.5)){if(w.stuckN++,w.stuckN>=2){Z(!1);continue}w.route=null,w.vx+=(Fe()-.5)*w.speed,w.vy+=(Fe()-.5)*w.speed}else w.stuckN=0;if(w.progT=0,w.progP[0]=w.x,w.progP[1]=w.y,!w.route)continue}let At=w.ri===K?Math.max(.45,Math.min(1,gt/7)):1,Ut=w.sprint>0?11.8:w.speed,jt=ct/(gt||1)*Ut*At,le=nt/(gt||1)*Ut*At;for(let Jt=0;Jt<Gt.length;Jt++){if(F===Jt)continue;let Ne=Gt[Jt],Ye=w.r+Ne.r+1.4,Ge=Ye+(Ne.rest>0?3.5:5.8),cn=w.x-Ne.x,hi=w.y-Ne.y,xn=Math.hypot(cn,hi)||.001;if(xn>Ge+10)continue;let Bi=jt-Ne.vx,Br=le-Ne.vy;if(!(cn*Bi+hi*Br<0)&&xn>Ye+2.4)continue;let Du=Bi*Bi+Br*Br,Nu=Du>.01?Math.max(0,Math.min(1.15,-(cn*Bi+hi*Br)/Du)):0,Uu=cn+Bi*Nu,Fu=hi+Br*Nu,Jo=Math.hypot(Uu,Fu)||.001;if(Jo<Ge){let kr=(Ge-Jo)/(Ge-Ye),Ou=Math.min(2.4,kr*kr);jt+=(Uu/Jo*.68+-hi/xn*.74)*w.speed*Ou,le+=(Fu/Jo*.68+cn/xn*.74)*w.speed*Ou}if(xn<Ye+2.2){let kr=(Ye+2.2-xn)/2.2*w.speed*1.45;jt+=cn/xn*kr,le+=hi/xn*kr}}w.detour>0&&(jt=w.detourX*w.speed*.87,le=w.detourY*w.speed*.87,w.detour=Math.max(0,w.detour-G),w.detour||(w.route=null));let Bt=Math.hypot(jt,le)||1,ae=Math.max(w.speed*.35,Math.min(Ut*1.04,Bt)),ee=jt/Bt*ae,kt=le/Bt*ae,ce=Math.min(1,G*7.5);w.vx+=(ee-w.vx)*ce,w.vy+=(kt-w.vy)*ce}for(let F=0;F<Gt.length;F++){let w=Gt[F];w.movable&&(w.x+=w.vx*G,w.y+=w.vy*G)}for(let F=0;F<3;F++)for(let w=0;w<Gt.length;w++){let Z=Gt[w];for(let K=w+1;K<Gt.length;K++){let Y=Gt[K];if(!Z.movable&&!Y.movable)continue;let ct=Z.x-Y.x,nt=Z.y-Y.y,gt=Z.r+Y.r+1,At=ct*ct+nt*nt;if(At<gt*gt){let Ut=Math.sqrt(At);Ut<1e-4&&(ct=1,nt=0,Ut=1);let jt=ct/Ut,le=nt/Ut,Bt=gt-Ut,ae=Z.movable?Y.movable?.5:1:0,ee=Y.movable?Z.movable?.5:1:0;Z.x+=jt*Bt*ae,Z.y+=le*Bt*ae,Y.x-=jt*Bt*ee,Y.y-=le*Bt*ee;let kt=(Z.vx-Y.vx)*jt+(Z.vy-Y.vy)*le;kt<0&&(Z.vx-=jt*kt*ae,Z.vy-=le*kt*ae,Y.vx+=jt*kt*ee,Y.vy+=le*kt*ee)}}if(Z.movable){let[K,Y]=u(Z.x,Z.y,Z.r);if(K!==Z.x||Y!==Z.y){let ct=K-Z.x,nt=Y-Z.y,gt=Math.hypot(ct,nt)||1,At=ct/gt,Ut=nt/gt,jt=Z.vx*At+Z.vy*Ut;jt<0&&(Z.vx-=At*jt,Z.vy-=Ut*jt),Z.x=K,Z.y=Y}}}for(let F of Gt){if(!F.movable)continue;let w=F.x-F.px0,Z=F.y-F.py0,K=Math.hypot(w,Z)/G;if(F.spdS+=(K-F.spdS)*Math.min(1,G*10),F.animMoving=F.spdS>(F.kind==="person"?1.25:.62),F.idleTime=F.animMoving?0:(F.idleTime||0)+G,K>.8){let Y=Math.atan2(w,-Z);F.yaw=Oe(F.yaw+Oe(Y-F.yaw)*Math.min(1,G*(F.kind==="dog"?11:9.5)))}}for(let F of Gt){if(F.visit){Dp(F,P,G,Ht);continue}let w=F.p.group;w.rotation.z=F.yaw,w.position.set(F.x,F.y,Ht(F.x,F.y));let Z=ht<60&&ut.distanceToSquared(w.position)>420*420;if(F.poseTime=(F.poseTime||0)+G,Z&&!F.jump&&F.poseTime+.001<1/ht)continue;let K=F.poseTime;if(F.poseTime=0,F.kind==="person")F.p.tick(P,K,F.animMoving,F.spdS*F.cad);else{F.jump=Math.max(0,F.jump-G);let Y=F.jump/.56;w.position.z+=16*Y*(1-Y),F.p.tick(P,F.animMoving,K,F.spdS*F.cad,F.rest>.55)}}}function ne(P,U,G=22,F=0){m(P,n.uniforms.uDay.value,n.uniforms.uFlick.value[12]);let w=(G%12+12)%12,Z=(G-Math.floor(G))*60;if(W.rotation.y=w/12*Math.PI*2,H.rotation.y=Z/60*Math.PI*2,k.rotation.y=F>0?Math.sin(P*10.5)*.56*Math.min(1,F/1.2):0,wt.rotation.x=-P*.42,qt(P,U),Bp(X,P,U,Dr),A.update(P,n.uniforms.uDay.value),Kt.snowHop>0){Kt.snowHop=Math.max(0,Kt.snowHop-U*1.35);let K=Kt.snowHop;te.position.z=.2+Math.abs(Math.sin(K*Math.PI*3))*9*K,te.rotation.z=Math.sin(K*22)*.26*K}else te.position.z=.2,te.rotation.z=Math.sin(P*.5)*.025;Q.material.uniforms.uTime.value=P,et.material.uniforms.uTime.value=P,It.tick(U)}t.traverse(P=>{P.isMesh&&P.layers.isEnabled(0)&&!P.layers.isEnabled(2)&&P.layers.enable(3)});function ye(P=0,U=13.5){let G=U+Math.max(0,Math.min(45,P)),F=.04;for(let w=P-G;w<P-1e-4;w+=F)ne(w,Math.min(F,P-w),22,0);ne(P,.016,22,0)}return{root:t,snow:Q,smoke:et,bursts:It,iceTrails:A,detail:Lt,update:ne,warmup:ye,reactions:Kt,actorMap:ve,setPopulation:rt,auditState:{doors:st,get skaters(){return X},landActors:Gt,obstacles:s,pondBounds:Dr,pushOutObstacles:u,findPath:Or},landmarks:{church:[v,b-12,68+gn(b)],tree:[ot,j,64+gn(j)],snowman:[ft,at,18],pond:[x,y,8]}}}var be=new URLSearchParams(location.search),ti=document.body.hasAttribute("data-wallpaper"),Pr=new jl,Ru=!1,$={quality:tu(be.get("quality")??2),adaptive:be.get("adaptive")==="1",batterySaver:be.get("batterySaver")!=="0",...Object.fromEntries(Object.keys(ko).map(n=>[n,fu(n,be.get(n))])),events:Math.max(0,Math.min(8,Number(be.get("events")??2))),px:Math.max(0,Math.min(6,Math.round(Number(be.get("px"))||0))),rotation:0,tilt:0,magnification:100,horizontal:0,vertical:0,snow:+(be.get("snow")??220),hour:+(be.get("hour")??22),realTime:be.get("realtime")==="1",cycle:be.get("cycle")==="1",aurora:be.get("aurora")!=="0",auto:be.get("auto")==="1",autoSpeed:100,music:be.get("music")==="1",volume:+(be.get("volume")??32),sound:be.get("sound")==="1",wind:+(be.get("wind")??100),zoom:+(be.get("zoom")??1),fps:Math.max(15,Math.min(60,Number(be.get("fps"))||60)),exposure:+(be.get("exposure")??92),contrast:+(be.get("contrast")??108),keyLight:+(be.get("key")??88),ambLight:+(be.get("amb")??82),shadows:+(be.get("shadows")??105),winLight:+(be.get("windows")??100),lampLight:+(be.get("lamps")??100),poolLight:+(be.get("pools")??95),glow:+(be.get("glow")??82),skyLight:+(be.get("sky")??88),ui:!ti&&be.get("ui")!=="0",uiOpen:!ti&&be.get("ui")!=="0"&&be.get("panel")!=="0",yawU:+(be.get("yaw")??0),elevU:+(be.get("elev")??0),panX:+(be.get("panx")??0),panY:+(be.get("pany")??0),lastInt:-100},nn={yaw:$.yawU,elev:$.elevU,zoom:$.zoom,panX:$.panX,panY:$.panY,active:!1},ys={village:{label:"Town Vista",yaw:.085,elev:-.07,zoom:.54,panX:26,panY:6},market:{label:"Market & Pond",yaw:.36,elev:-.06,zoom:.385,panX:36,panY:-4},rink:{label:"Pond & Mill",yaw:.41,elev:-.021,zoom:.31,panX:-50,panY:20},alley:{label:"Rathaus & Tree",yaw:-.38,elev:.03,zoom:.42,panX:112,panY:16},gate:{label:"Bridge & Tower",yaw:.16,elev:-.11,zoom:.38,panX:18,panY:-186},church:{label:"Church Terrace",yaw:-.26,elev:-.1,zoom:.46,panX:64,panY:127},shops:{label:"Merchant Row",yaw:.1,elev:-.1,zoom:.155,panX:-56,panY:50}},Cu="village";if(be.get("view")&&ys[be.get("view")]){let n=ys[be.get("view")];Cu=be.get("view"),$.yawU=n.yaw,$.elevU=n.elev,$.zoom=n.zoom,$.panX=n.panX,$.panY=n.panY}else if(!be.has("yaw")&&!be.has("zoom")&&!be.has("panx")&&!be.has("pany")&&!be.has("elev")){let n=ys.village;$.yawU=n.yaw,$.elevU=n.elev,$.zoom=n.zoom,$.panX=n.panX,$.panY=n.panY}var Cn=document.getElementById("c"),He=new Jl({canvas:Cn,antialias:!1,powerPreference:"high-performance"});He.setPixelRatio(1);He.outputColorSpace=Ps;He.autoClear=!1;var Ni=new dr,$p=iu(),_n=Qf($p),Ze=Vp(_n);_n.uniforms.uGrid.value=Gf(_n.uniforms);var Ms=$.quality,yn=Ql[Ms];navigator.getBattery&&navigator.getBattery().then(n=>{let t=()=>{Ru=!n.charging,Pr.reset()};n.addEventListener("chargingchange",t),t()}).catch(()=>{});Ze.setPopulation($);function Kp(n,t){$[n]=fu(n,t),Ze.setPopulation($),!ti&&(document.getElementById("u_"+n).value=$[n],document.getElementById("v_"+n).textContent=$[n])}var k_=iu();_n.uniforms.uRamps.value=k_;$p.dispose();Ni.add(Ze.root);var _u=tp(),Go=ep(),Wp=yn.shadow,yc=new fn(Wp,Wp,{minFilter:Ke,magFilter:Ke,depthBuffer:!0,type:An}),Mc=yc.clone();Mc.setSize(Math.min(1024,yn.shadow),Math.min(1024,yn.shadow));_n.uniforms.uMovingShadow.value=Mc.texture;_n.uniforms.uTaps.value=yn.taps;var _i=new xr(-410,410,410,-410,40,1280);_i.up.set(0,0,1);var dc=new V(-10,10,14);function jp(){let n=_n.uniforms.uL1.value;_i.position.set(dc.x+n.x*620,dc.y+n.y*620,dc.z+n.z*620),_i.lookAt(dc),_i.updateMatrixWorld(!0),_i.updateProjectionMatrix(),_n.uniforms.uShadowVP.value.multiplyMatrices(_i.projectionMatrix,_i.matrixWorldInverse),_n.uniforms.uShadowTex.value=yc.texture}jp();var sn=new Pn(40,16/9,10,5400);sn.up.set(0,0,1);sn.layers.enable(1);var li=2,Wn=2,Ws,Xo,qo=new fn(1,1,{type:Nn,depthBuffer:!1,generateMipmaps:!0,minFilter:mi}),Xp=new rn({uniforms:{source:{value:null}},vertexShader:rc,depthTest:!1,depthWrite:!1,fragmentShader:`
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
    }`}),yu=new fn(1,1,{depthBuffer:!1,type:Nn}),Fn=new rn({uniforms:{uBlur:{value:yn.blur},tC:{value:null},tLights:{value:qo.texture},tI:{value:null},res:{value:new zt},uTime:{value:0},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uHoverObj:{value:0},uGlow:{value:1},uPan:{value:0},uHor:{value:.56},uAurora:{value:1},uEvents:{value:1},uOutline:{value:.55},uExposure:{value:.92},uContrast:{value:1.08},uSkyGain:{value:.88}},vertexShader:rc,fragmentShader:op,depthTest:!1,depthWrite:!1}),z_=new rn({uniforms:{res:Fn.uniforms.res,uBlur:Fn.uniforms.uBlur,tLights:{value:qo.texture}},depthTest:!1,depthWrite:!1,vertexShader:rc,fragmentShader:`
    uniform sampler2D tLights;
    uniform vec2 res;
    uniform int uBlur;
    varying vec2 vUv;
    ${ou}
    void main(){gl_FragColor=vec4(halo(vUv,1./res),1.);}
  `}),Wo=new ke(new Ji(2,2),Fn);Wo.frustumCulled=!1;var mc=new dr;mc.add(Wo);var gu=new Fs;function bc(){let n=window.innerHeight,t=window.innerWidth,e=window.devicePixelRatio||1,i=Math.round(t*e),s=Math.round(n*e),r=Math.max(1,Math.floor(Math.min(i/960,s/540))),o=$.px||(Ms===0&&s>=720?Math.max(r,Math.ceil(s/480)):r),a=o>1;li=Math.max(16,Math.ceil(i/o)),Wn=Math.max(16,Math.ceil(s/o)),Cn.classList.toggle("pixelated",a),He.setSize(li,Wn,!1),Cn.style.width=li*o/e+"px",Cn.style.height=Wn*o/e+"px",qo.setSize(Math.ceil(li/2),Math.ceil(Wn/2));let l=Ms===2?2:4;if(yu.setSize(Math.ceil(li/l),Math.ceil(Wn/l)),Ws?.width===li&&Ws.height===Wn)return;Ws?.dispose(),Xo?.dispose();let c=a?Ke:Mn;Ws=new fn(li,Wn,{minFilter:c,magFilter:c,depthBuffer:!0,type:Nn}),Xo=ti?null:new fn(li,Wn,{minFilter:Ke,magFilter:Ke,depthBuffer:!0,type:An}),Fn.uniforms.res.value.set(li,Wn),Fn.uniforms.uOutline.value=0;let u=Math.max(.85,Wn/480);for(let p of[Ze.snow,Ze.smoke,Ze.bursts.points])p.material.uniforms.uSz&&(p.material.uniforms.uSz.value=u)}window.addEventListener("resize",bc);bc();var xu=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];function H_(n){let t=Math.min(1,Math.max(0,ze(5.8,8.2,n)-ze(16.6,19.2,n))),e=Math.max(0,1-Math.abs(n-18)/1.55),i=Math.max(0,1-Math.abs(n-6.7)/1.35);return{day:t,dusk:Math.min(1,e),dawn:Math.min(1,i)}}function Qp(n){let t=(Math.floor(n)%24+24)%24,e=Math.floor((n-Math.floor(n))*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var Zo=ap(!ti);Zo.pause(document.hidden);Zo.set($.music,$.volume);function gc(n,t){$[n]=n==="volume"?Number(t):!!t,ti||(document.getElementById("u_music").checked=$.music,document.getElementById("u_volume").value=$.volume,document.getElementById("v_volume").textContent=$.volume+"%"),Zo.set($.music,$.volume)}var xc=null,Pu=()=>{if(!xc&&$.sound)try{xc=new(window.AudioContext||window.webkitAudioContext)}catch{}return xc};function ai(n,t=1,e="sine",i=.12,s=0,r=0){let o=Pu();if(!o||!$.sound)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime+s;a.type=e,a.frequency.setValueAtTime(n,c),r&&a.frequency.exponentialRampToValueAtTime(n*r,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+t),a.connect(l).connect(o.destination),a.start(c),a.stop(c+t+.05)}var xi={bell(){[[196,1],[196*2.4,.55],[196*3.1,.32],[196*4.3,.18],[98,.62]].forEach(([n,t])=>ai(n,3.6,"sine",.14*t))},chime(){[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((n,t)=>ai(n,1,"triangle",.085,t*.075))},boing(){ai(210,.36,"sine",.16,0,3.1),ai(420,.25,"triangle",.08,.06,1.6)},bark(){ai(430,.09,"square",.06,0,.54),ai(390,.11,"square",.06,.13,.48)},hello(){ai(660,.12,"triangle",.09),ai(880,.18,"triangle",.09,.1)},skate(){[1046.5,1318.5,1567.98].forEach((n,t)=>ai(n,.45,"sine",.07,t*.06))},click(){ai(920,.05,"triangle",.06)},ding(){ai(1568,.72,"sine",.09),ai(2093,.52,"sine",.055,.04)},wind(){let n=Pu();if(!n||!$.sound)return;let t=Math.floor(n.sampleRate*1.7),e=n.createBuffer(1,t,n.sampleRate),i=e.getChannelData(0);for(let a=0;a<t;a++)i[a]=(Math.random()*2-1)*Math.sin(a/t*Math.PI);let s=n.createBufferSource();s.buffer=e;let r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=480;let o=n.createGain();o.gain.value=.15,s.connect(r).connect(o).connect(n.destination),s.start()}},ln={x:0,y:0,down:!1,moved:0,inside:!1,dirty:!1},vi=0,qp=0,Yp=0,fc=new Uint8Array(4),Iu=new Set(["church","snowman","tree","house","stall","person","skater","dog","cat","lamp","gifts","pine","bench","barrel","festoon","pond"]);function t0(){let n=He.getRenderTarget();sn.layers.set(0),Ni.overrideMaterial=_u,He.setRenderTarget(Xo),He.setClearColor(0,1),He.clear(),He.render(Ni,sn),Ni.overrideMaterial=null,sn.layers.enable(1),He.setRenderTarget(n)}function e0(n,t){vi||t0();let e=Math.floor(n/Cn.getBoundingClientRect().width*li),i=Wn-1-Math.floor(t/Cn.getBoundingClientRect().height*Wn);if(e<0||i<0||e>=li||i>=Wn)return 0;He.readRenderTargetPixels(Xo,e,i,1,1,fc);let s=fc[0]*65536+fc[1]*256+fc[2];return Zf(s)}var qe={off:new Set,party:0,stallFlash:0,bell:0,lampOff:!1,gust:0},bs=document.getElementById("hint"),Mu=0;function Qn(n,t=2600){bs.textContent=n,bs.classList.add("active"),Mu=performance.now()+t,clearTimeout(Qn.t),Qn.t=setTimeout(()=>{bs.classList.remove("active")},t)}function G_(n){if(!n||!Iu.has(n.kind))return null;let t=n.kind;return t==="church"?"St. Nicholas Church \xB7 Click to ring bell":t==="snowman"?"Festive Snowman \xB7 Click to hop":t==="tree"||t==="gifts"?"Grand Christmas Tree \xB7 Click for holiday sparkle":t==="house"?`${n.label||"Village House"} \xB7 Click to toggle lights`:t==="stall"?`${n.label||"Market Stall"} \xB7 Click to visit`:t==="lamp"||t==="festoon"?`${n.label||"Lanterns"} \xB7 Click to toggle glow`:t==="skater"?"Ice Skater \xB7 Click for a spin":t==="person"?"Villager \xB7 Click to say hello":t==="cat"||t==="dog"?n.label+" \xB7 Click to play":`${n.label||"Winter Village"} \xB7 Click to stir the snow`}function vc(n,t){if(!n){qe.gust=3.5,xi.wind(),Qn("A crisp winter gust sweeps across the snow\u2026");return}let e=n.kind,i=n.pos;if(e==="church")qe.bell=3.8,xi.bell(),Ze.bursts.spawn(...Ze.landmarks.church,32),Qn("The church bell rings out across the valley.");else if(e==="snowman")Ze.reactions.snowHop=1.1,xi.boing(),Ze.bursts.spawn(...Ze.landmarks.snowman,24,[[.85,.95,1],[1,.92,.55]]),Qn("Boing! The snowman hops with joy.");else if(e==="tree"||e==="gifts")qe.party=5.5,xi.chime(),Ze.bursts.spawn(...Ze.landmarks.tree,44,[[1,.88,.32],[1,.45,.35],[.62,.88,1]]),Qn("The Christmas tree shimmers in festive magic!");else if(e==="house"){let s=n.gi;qe.off.has(s)?qe.off.delete(s):qe.off.add(s),xi.click(),Qn(`${n.label||"House"}: ${qe.off.has(s)?"lights dimmed.":"warm lights glowing."}`)}else if(e==="stall")qe.stallFlash=1.8,xi.ding(),i&&Ze.bursts.spawn(i[0],i[1],i[2]+8,22),Qn(n.msg||"Fresh gingerbread & hot spiced cocoa!");else if(e==="lamp"||e==="festoon")qe.lampOff=!qe.lampOff,xi.click(),Qn(qe.lampOff?"Village lanterns dimmed.":"Village lanterns illuminated.");else if(e==="person"||e==="skater"){let s=Ze.actorMap.get(t);s&&(s.react(),Ze.bursts.spawn(...s.pos(),18,[[1,.92,.52],[.85,.96,1]])),e==="skater"?(xi.skate(),Qn("A graceful spin on the ice!")):(xi.hello(),Qn("Merry Christmas!"))}else e==="dog"||e==="cat"?(Ze.actorMap.get(t)?.react(),e==="dog"&&xi.bark(),Qn(e==="dog"?"Woof!":"A playful pounce!")):(qe.gust=3.5,xi.wind(),Qn("A flurry of snowflakes dances in the breeze\u2026"))}ti||(Cn.addEventListener("pointerdown",n=>{ln.down=!0,ln.moved=0,ln.x=n.clientX,ln.y=n.clientY,nn.active=!1,Cn.style.cursor="grabbing",Cn.setPointerCapture(n.pointerId),Pu(),xc?.resume?.()}),Cn.addEventListener("pointermove",n=>{if(ln.down){let t=n.clientX-ln.x,e=n.clientY-ln.y;ln.moved+=Math.abs(t)+Math.abs(e),$.yawU-=t*.0045,$.elevU=Math.min(30*Un,Math.max(-7*Un,$.elevU+e*.0035)),$.lastInt=performance.now()/1e3}ln.x=n.clientX,ln.y=n.clientY,ln.inside=!0,ln.dirty=!0}),Cn.addEventListener("pointerup",n=>{if(ln.down=!1,Cn.style.cursor=vi?"pointer":"grab",ln.moved<5){let t=e0(n.clientX,n.clientY),e=ec.get(t);vc(e&&Iu.has(e.kind)?e:null,t)}}),Cn.addEventListener("pointerleave",()=>{ln.inside=!1,ln.dirty=!1,vi=0}),Cn.addEventListener("wheel",n=>{n.preventDefault(),nn.active=!1,$.zoom=Math.min(2.1,Math.max(.14,$.zoom*Math.exp(n.deltaY*.0011))),$.lastInt=performance.now()/1e3},{passive:!1}),Cn.addEventListener("dblclick",n0));var Yo=[["rotation","Rotation",-180,180,"\xB0",0],["tilt","Tilt",-10,30,"\xB0",0],["magnification","Zoom",50,250,"%",100],["horizontal","Pan across",-140,140,"",0],["vertical","Pan along",-140,140,"",0]];function n0(){for(let[n,,,,,t]of Yo)$[n]=t;Ir("village")}function bu(n){let t=$.px;$.px=Math.min(6,Math.max(0,Math.round(Number(n)||0))),ti||(document.getElementById("u_px").value=$.px,document.getElementById("v_px").textContent=$.px?$.px+"\xD7":"Auto"),t!==$.px&&bc()}function i0(n){if(["person","skater","dog","cat"].includes(n)){let t=n==="skater"?Ze.auditState.skaters[0]:Ze.auditState.landActors.find(e=>e.kind===n&&e.p.group.visible)?.p;t&&vc({kind:n},t.objId)}else vc(n==="gust"?null:{kind:n})}var s0={church:"Ring bell",tree:"Tree lights",snowman:"Snowman",gust:"Wind gust",stall:"Market",person:"Wave",skater:"Spin",cat:"Cat leap",dog:"Dog leap"};function Ir(n){let t=ys[n];t&&(Cu=n,nn.yaw=t.yaw,nn.elev=t.elev,nn.zoom=t.zoom,nn.panX=t.panX,nn.panY=t.panY,nn.active=!0,$.lastInt=performance.now()/1e3,yi())}var _c=document.getElementById("hud-wrap"),Su=document.getElementById("ui"),r0=document.getElementById("ui-toggle"),Zp=document.getElementById("ui-clock");function Lr(n){$.uiOpen=n,r0.setAttribute("aria-expanded",String(n)),Su.classList.toggle("collapsed",!n)}var V_={exposure:92,contrast:108,keyLight:88,ambLight:82,shadows:105,winLight:100,lampLight:100,poolLight:95,glow:82,skyLight:88},vu=[["exposure","Exposure",30,180,2],["contrast","Contrast",50,160,2],["keyLight","Sun / Moon",0,200,5],["ambLight","Ambient Fill",0,200,5],["shadows","Shadow Depth",0,150,5],["winLight","Windows",0,200,5],["lampLight","Lamps & Tree",0,200,5],["poolLight","Light Spill",0,200,5],["glow","Bloom Halo",0,200,5],["skyLight","Sky & Haze",20,200,5]];function W_(){Su.innerHTML=`
    <div class="sec-title">Performance</div>
    <label class="row">Quality<span class="slider-wrap"><input id="u_quality" type="range" min="0" max="3" step="1"><span class="val" id="v_quality" style="min-width:55px"></span></span></label>
    <label class="row">Max FPS<span class="slider-wrap"><input id="u_fps" type="range" min="15" max="60" step="5"><span class="val" id="v_fps"></span></span></label>
    <div class="toggles">
      <label class="tog"><input id="u_adaptive" type="checkbox"> Adaptive</label>
      <label class="tog"><input id="u_batterySaver" type="checkbox"> Battery saver</label>
    </div>
    <div class="row" id="effective" aria-live="polite"></div>
    <div class="sec-title">Camera</div>
    <div class="chips views" id="u_vchips">
    ${Object.entries(ys).map(([t,e])=>`<button class="chip" data-v="${t}">${e.label}</button>`).join("")}
    <button class="chip" id="resetCam">Reset</button></div>
    <label class="row">Render style<span class="slider-wrap"><input id="u_px" type="range" min="0" max="6" step="1"><span class="val" id="v_px"></span></span></label>
    ${Yo.map(([t,e,i,s])=>`<label class="row">${e}<span class="slider-wrap"><input id="u_${t}" type="range" min="${i}" max="${s}" step="1"><span class="val" id="v_${t}"></span></span></label>`).join("")}
    <details><summary>Village actions</summary><div class="chips">${Object.entries(s0).map(([t,e])=>`<button class="chip" data-action="${t}">${e}</button>`).join("")}</div></details>
    <div class="sec-title">Village life</div>
    ${Object.entries(ko).map(([t,[,e]])=>`<label class="row"><span>${t[0].toUpperCase()+t.slice(1)}</span><span class="slider-wrap">
      <input id="u_${t}" type="range" min="0" max="${e}" value="${$[t]}">
      <span class="val" id="v_${t}">${$[t]}</span></span></label>`).join("")}
    <div class="row"><label class="tog"><input id="u_music" type="checkbox"> Carols</label>
      <span class="slider-wrap"><input id="u_volume" aria-label="Christmas music volume" type="range" min="0" max="100">
      <span class="val" id="v_volume"></span></span></div>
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
        <input id="u_hour" type="range" min="0" max="24" step="0.1" value="${$.hour}">
        <span class="val" id="v_hour">${Qp($.hour)}</span>
      </div>
    </div>

    <details><summary>Lighting &amp; tone</summary>
    <div class="sec-head">
      <button class="mini-btn" id="u_lreset" type="button" title="Reset lighting sliders">Reset</button>
    </div>
    ${vu.map(([t,e,i,s,r])=>`
    <div class="row">
      <span>${e}</span>
      <div class="slider-wrap">
        <input id="u_${t}" type="range" min="${i}" max="${s}" step="${r}" value="${$[t]}">
        <span class="val" id="v_${t}">${$[t]}%</span>
      </div>
    </div>`).join("")}

    </details>
    <div class="sec-title">Weather &amp; Style</div>
    <div class="row">
      <span>Snow</span>
      <div class="slider-wrap">
        <input id="u_snow" type="range" min="0" max="1100" step="1" value="${$.snow}">
        <span class="val" id="v_snow">${$.snow}%</span>
      </div>
    </div>
    <div class="row">
      <span>Wind</span>
      <div class="slider-wrap">
        <input id="u_wind" type="range" min="0" max="200" step="5" value="${$.wind}">
        <span class="val" id="v_wind">${$.wind}%</span>
      </div>
    </div>


    <div class="row"><label for="u_events">Stars / 4 min</label><div class="slider-wrap">
      <input id="u_events" type="range" min="0" max="8" value="${$.events}">
      <span class="val" id="v_events">${$.events}</span>
    </div></div>
    <div class="toggles">
      <label class="tog"><input id="u_cycle" type="checkbox"> Day/Night</label>
      <label class="tog"><input id="u_aurora" type="checkbox" checked> Aurora</label>
      <label class="tog"><input id="u_auto" type="checkbox" checked> Slow Sway</label>
      <label class="tog"><input id="u_snd" type="checkbox" checked> Effects</label>
    </div>

    <div class="help">
      Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to reset \xB7 Press <b>H</b> to toggle HUD
    </div>`;let n=t=>document.getElementById(t);bu($.px),n("resetCam").onclick=n0;for(let[t]of Yo)n("u_"+t).oninput=e=>{$[t]=+e.target.value,yi()};for(let t of Su.querySelectorAll("[data-action]"))t.onclick=()=>i0(t.dataset.action);n("u_cycle").checked=$.cycle,n("u_aurora").checked=$.aurora,n("u_auto").checked=$.auto,gc("music",$.music),n("u_music").onchange=t=>gc("music",t.target.checked),n("u_volume").oninput=t=>gc("volume",t.target.value),n("u_snd").checked=$.sound;for(let t of["quality","fps","adaptive","batterySaver"])n("u_"+t).oninput=e=>{o0(t,e.target.type==="checkbox"?e.target.checked:+e.target.value),yi()};n("u_px").oninput=t=>bu(t.target.value),n("u_events").oninput=t=>{$.events=+t.target.value,n("v_events").textContent=$.events};for(let t of Object.keys(ko))n("u_"+t).oninput=e=>Kp(t,e.target.value);n("u_snow").oninput=t=>{$.snow=+t.target.value,n("v_snow").textContent=$.snow+"%"},n("u_wind").oninput=t=>{$.wind=+t.target.value,n("v_wind").textContent=$.wind+"%"};for(let[t]of vu)n("u_"+t).oninput=e=>{$[t]=+e.target.value,n("v_"+t).textContent=$[t]+"%"};n("u_lreset").onclick=()=>{Object.assign($,V_);for(let[t]of vu)n("u_"+t).value=String($[t]),n("v_"+t).textContent=$[t]+"%"},n("u_hour").oninput=t=>{$.hour=+t.target.value,$.cycle=!1,$.realTime=!1,yi()},n("u_cycle").onchange=t=>{$.cycle=t.target.checked,$.cycle&&($.realTime=!1),yi()},n("u_aurora").onchange=t=>{$.aurora=t.target.checked},n("u_auto").onchange=t=>{$.auto=t.target.checked},n("u_snd").onchange=t=>{$.sound=t.target.checked},n("u_tchips").addEventListener("click",t=>{let e=t.target.closest("button[data-t]");if(!e)return;let i=e.dataset.t;i==="live"?($.realTime=!0,$.cycle=!1):($.realTime=!1,$.cycle=!1,$.hour=+i),yi()}),n("u_vchips").addEventListener("click",t=>{let e=t.target.closest("button[data-v]");e&&Ir(e.dataset.v)}),r0.addEventListener("click",()=>Lr(!$.uiOpen)),Lr($.uiOpen),yi()}function o0(n,t){n==="quality"?$.quality=tu(t):n==="fps"?$.fps=Math.min(60,Math.max(15,Number(t)||60)):$[n]=t===!0||t===1||t==="1"||t==="true",Pr.reset()}function yi(){if(ti)return;for(let s of["quality","fps"]){let r=document.getElementById("u_"+s);r.value=$[s];let o=s==="quality"?Ql[$.quality].name:$.fps;r.setAttribute("aria-valuetext",o),document.getElementById("v_"+s).textContent=o}for(let s of["adaptive","batterySaver"])document.getElementById("u_"+s).checked=$[s];document.getElementById("effective").textContent="Active \xB7 "+yn.name+" \xB7 up to "+Math.min($.fps,yn.fps)+" FPS";for(let[s,,,,r]of Yo)document.getElementById("u_"+s).value=$[s],document.getElementById("v_"+s).textContent=$[s]+r;let n=Qp($.hour);Zp&&(Zp.textContent=n);let t=document.getElementById("v_hour"),e=document.getElementById("u_hour"),i=document.getElementById("u_cycle");t&&(t.textContent=n),e&&document.activeElement!==e&&(e.value=String($.hour.toFixed(1))),i&&(i.checked=$.cycle),document.querySelectorAll("#u_tchips .chip").forEach(s=>{let r=s.dataset.t,o=r==="live"?$.realTime:!$.realTime&&!$.cycle&&Math.abs($.hour-+r)<.45;s.classList.toggle("active",o)}),document.querySelectorAll("#u_vchips .chip").forEach(s=>{s.classList.toggle("active",s.dataset.v===Cu)})}ti||W_();_c.style.display=$.ui?"flex":"none";$.ui||(bs.style.display="none");ti||window.addEventListener("keydown",n=>{if(n.repeat||n.altKey||n.ctrlKey||n.metaKey)return;let t=Object.keys(ys)[Number(n.key)-1];t&&Ir(t),(n.code==="KeyH"||n.key==="h"||n.key==="H")&&($.uiOpen?(Lr(!1),_c.style.display=$.ui?"flex":"none"):(_c.style.display="flex",Lr(!0)))});window.livelyPropertyListener=function(n,t){$.ui=!1,Lr(!1),_c.style.display="none",bs.style.display="none";let e=Yo.find(i=>i[0]===n);if(e){$[n]=Math.min(e[3],Math.max(e[2],Number(t))),yi();return}if(n.startsWith("do_")&&Object.hasOwn(s0,n.slice(3))){(t===!0||t===1||t==="true")&&i0(n.slice(3));return}if(n==="windows"||n==="lamps"){$[n==="windows"?"winLight":"lampLight"]=Number(t);return}switch(n){case"cameraView":Ir(Object.keys(ys)[Number(t)]??"village");break;case"view":Object.hasOwn(ys,t)&&Ir(t);break;case"pixelSize":bu(t);break;case"events":$.events=Number(t);break;case"people":case"cats":case"dogs":Kp(n,t);break;case"snow":if($.snow=Math.min(1100,Math.max(0,+t)),ti)break;document.getElementById("u_snow").value=$.snow,document.getElementById("v_snow").textContent=$.snow+"%";break;case"wind":$.wind=+t;break;case"hour":$.hour=+t;break;case"realTime":$.realTime=!!t;break;case"cycle":$.cycle=!!t;break;case"aurora":$.aurora=!!t;break;case"autoOrbit":$.auto=!!t;break;case"orbitSpeed":$.autoSpeed=+t;break;case"volume":case"music":gc(n,t);break;case"sound":$.sound=!!t;break;case"quality":case"adaptive":case"batterySaver":case"fps":o0(n,t);break;case"glow":$.glow=+t;break}};var Di=+(be.get("t")??0),wu=0,Vo=0,Eu=performance.now();Ze.warmup(Di,13.5);var X_=new V(0,0,1),Cr=new V,Jp=new V;function q_(n,t){if(nn.active){let p=Math.min(1,t*5.2);$.yawU+=(nn.yaw-$.yawU)*p,$.elevU+=(nn.elev-$.elevU)*p,$.zoom+=(nn.zoom-$.zoom)*p,$.panX+=(nn.panX-$.panX)*p,$.panY+=(nn.panY-$.panY)*p,Math.abs(nn.yaw-$.yawU)<.001&&Math.abs(nn.elev-$.elevU)<.001&&Math.abs(nn.zoom-$.zoom)<.002&&Math.abs(nn.panX-$.panX)<.2&&Math.abs(nn.panY-$.panY)<.2&&($.yawU=nn.yaw,$.elevU=nn.elev,$.zoom=nn.zoom,$.panX=nn.panX,$.panY=nn.panY,nn.active=!1)}let e=performance.now()/1e3-$.lastInt,i=Math.min(1,Math.max(0,(e-5)/7)),s=$.auto&&$.autoSpeed>0?i:0,r=$.autoSpeed/100,o=$.yawU+$.rotation*Un+s*4.5*Un*Math.sin(n*.08*r),a=Sr.clamp((17.5+$.tilt)*Un+$.elevU+s*.8*Un*Math.sin(n*.055*r+1),7*Un,55*Un);Cr.set(-14+$.panX+$.horizontal,10+$.panY+$.vertical,42+7*Math.min(1,Math.max(0,($.zoom-.2)/.3)));let l=695*Sr.clamp($.zoom*100/$.magnification,.13,2.1);Jp.set(0,-Math.cos(a),Math.sin(a)).applyAxisAngle(X_,o).multiplyScalar(l),sn.position.copy(Cr).add(Jp);let c=oi(sn.position.x,sn.position.y)+18;sn.position.z<c&&(sn.position.z=c),sn.aspect=li/Wn,sn.fov=Math.max(40,2*Math.atan(Math.tan(20*Un)*Math.min(1.45,16/9/sn.aspect))/Un),sn.updateProjectionMatrix(),sn.lookAt(Cr),sn.updateMatrixWorld(!0),Ze.snow.material.uniforms.uDrift.value.set(-o*.64-$.panX*.0035,(a-.3)*.95-$.panY*.002,-Math.log($.zoom)),_n.uniforms.uCamPos.value.copy(sn.position),Fn.uniforms.uPan.value=o*460/Math.max(.45,$.zoom);let u=Math.atan2(sn.position.z-Cr.z,Math.hypot(sn.position.x-Cr.x,sn.position.y-Cr.y));Fn.uniforms.uHor.value=Math.min(.76,Math.max(.3,.59-(u-17.5*Un)*.92))}var Li=_n.uniforms.uFlick.value;function Y_(n,t){if($.realTime){let y=new Date;$.hour=y.getHours()+y.getMinutes()/60+y.getSeconds()/3600}else $.cycle&&($.hour=($.hour+t*.35)%24);let{day:e,dusk:i,dawn:s}=H_($.hour),r=_n.uniforms,o=Fn.uniforms;r.uDay.value=e,r.uDusk.value=Math.max(i,s*.75),r.uDawn.value=s,o.uDay.value=e,o.uDusk.value=i,o.uDawn.value=s,o.uGlow.value=$.glow/100*(1-e*.62),o.uEvents.value=$.events,o.uAurora.value=$.aurora?1:0,o.uExposure.value=$.exposure/100,o.uContrast.value=$.contrast/100;let a=$.skyLight/100;o.uSkyGain.value=a,r.uSkyGain.value=a,r.uShadowStr.value=$.shadows/100,r.uPoolGain.value=$.poolLight/100,r.uWinEmis.value=$.winLight/100,r.uLampEmis.value=$.lampLight/100;let l=-.65+e*.35;r.uL1.value.set(l,-.45,.7+e*.12).normalize();let c=$.ambLight/100,u=$.keyLight/100,p=xu([.14,.18,.32],[.4,.46,.58],e),f=xu([.42,.51,.74],[.88,.84,.77],e),d=xu([.15,.11,.08],[.18,.17,.18],e),h=1-i*.16;r.uAmb.value.set((p[0]*h+s*.06)*c,(p[1]*h+s*.03)*c,(p[2]*h+i*.05)*c),r.uC1.value.set((f[0]+i*.14)*u,(f[1]-i*.03)*u,(f[2]-i*.12)*u),r.uC2.value.set((d[0]+i*.24)*c,(d[1]+i*.1)*c,d[2]*c);for(let y=1;y<16;y++)Li[y]=1;let _=.94+.06*Math.sin(n*2.1);for(let y=1;y<=5;y++){let T=qe.off.has(y);Li[y]=T?.16:_*(.96+.06*Math.sin(n*(1.3+y*.37)+y*2.2))*((Math.floor(n*3)*7+y*13)%97===0?.86:1)}Li[6]=.88+.12*Math.sin(n*3.1),Li[7]=.88+.12*Math.sin(n*2.6+1)+(qe.stallFlash>0?.32*Math.sin(n*20):0);let m=qe.party>0,x=m?14:2.3;Li[9]=.76+.24*(.5+.5*Math.sin(n*x)),Li[10]=.76+.24*(.5+.5*Math.sin(n*x+Math.PI)),Li[11]=.88+.14*Math.sin(n*(m?13:1.7)),Li[12]=qe.lampOff?.12:.94+.06*Math.sin(n*3.6),Li[13]=qe.bell>0?.74+.52*Math.abs(Math.sin(n*9.5)):1,Li[14]=qe.lampOff?.15:.88+.12*Math.sin(n*2.9+.7),qe.party=Math.max(0,qe.party-t),qe.stallFlash=Math.max(0,qe.stallFlash-t),qe.bell=Math.max(0,qe.bell-t),qe.gust=Math.max(0,qe.gust-t),(wu&15)===0&&($.cycle||$.realTime)&&yi()}var Tu=-999;function Z_(){let n=Math.min($.fps||60,Lu,yn.fps);return{active:Ms,name:yn.name,target:n,battery:Ru,shadow:yn.shadow}}function J_(n){Ms=n,yn=Ql[n];let t=yn.shadow,e=Math.min(1024,t);yc.setSize(t,t),Mc.setSize(e,e),_n.uniforms.uTaps.value=yn.taps,Fn.uniforms.uBlur.value=yn.blur,Tu=-999,bc(),yi()}var Lu=60,pc=!1,Au;function Sc(n=pc){pc=n,Zo.pause(pc||document.hidden),cancelAnimationFrame(Au),Eu=performance.now(),Vo=0,Pr.restart(),!pc&&!document.hidden&&(Au=requestAnimationFrame(a0))}document.addEventListener("visibilitychange",()=>Sc());window.wallpaperPropertyListener={applyUserProperties(n){for(let[t,e]of Object.entries(n))window.livelyPropertyListener(t,e.value)},applyGeneralProperties(n){n.fps>0&&(Lu=n.fps)},setPaused:Sc};window.livelyWallpaperPlaybackChanged=n=>Sc((typeof n=="string"?JSON.parse(n):n).IsPaused);function a0(n){Au=requestAnimationFrame(a0);let t=Math.min($.quality,$.batterySaver&&Ru?1:3),e=$.adaptive?Math.min(t,Pr.limit):t;e!==Ms&&(J_(e),Vo=0,Pr.restart());let i=Math.max(1,Math.min($.fps||60,Lu,yn.fps)),s=1e3/i;if(n+.8<Vo)return;Vo+=s*Math.max(1,Math.floor((n+.8-Vo)/s)+1),$.adaptive&&Pr.sample(n,i,Ms);let r=Math.min(.1,Math.max(.001,(n-Eu)/1e3));Eu=n,Di+=r,Y_(Di,r);let o=qe.gust>0?Math.sin(Math.min(1,qe.gust/3.5)*Math.PI):0,a=$.wind/100,l=(.45+.55*a)*(1+o*2.2),c=Ze.snow.material.uniforms,u=(4+o*24+Math.sin(Di*.14)*2)*a;Ze.smoke.material.uniforms.uWind.value.set(u,1.5*a),c.uWind.value.x+=r*u,c.uWind.value.y+=r*(1.5+o*6)*a,Ze.smoke.material.uniforms.uDay.value=_n.uniforms.uDay.value,Ze.snow.geometry.setDrawRange(0,Math.round(Math.max(0,Math.min(1100,$.snow))*39.825)),c.uDay.value=_n.uniforms.uDay.value,Ze.update(Di,r,$.hour,qe.bell),_n.uniforms.uTime.value=Di,_n.uniforms.uWindSway.value=l,_u.uniforms.uTime.value=Di,_u.uniforms.uWindSway.value=l,Go.uniforms.uTime.value=Di,Go.uniforms.uWindSway.value=l,q_(Di,r),Ze.detail(sn,yn);let p=_n.uniforms.uL1.value.x,f=Math.abs(p-Tu)>.004;if((f||wu%(Ms>=2?3:2)===0)&&(Ni.overrideMaterial=Go,He.setClearColor(16777215,1),f&&(Tu=p,jp(),_i.layers.set(2),Go.uniforms.uWindSway.value=0,He.setRenderTarget(yc),He.clear(),He.render(Ni,_i),Go.uniforms.uWindSway.value=l),_i.layers.set(3),He.setRenderTarget(Mc),He.clear(),He.render(Ni,_i)),Ni.overrideMaterial=null,sn.layers.enable(0),sn.layers.enable(1),He.setRenderTarget(Ws),He.setClearColor(0,0),He.clear(!0,!0,!1),He.render(Ni,sn),vi&&t0(),!ti&&ln.inside&&!ln.down&&ln.dirty&&n-Yp>110){ln.dirty=!1,Yp=n;let d=e0(ln.x,ln.y),h=ec.get(d);if(vi=d>=16&&h&&Iu.has(h.kind)?d:0,Cn.style.cursor=vi?"pointer":"grab",vi!==qp)if(qp=vi,vi&&performance.now()>Mu){let _=G_(h);_&&(bs.textContent=_,bs.classList.add("active"))}else!vi&&performance.now()>Mu&&bs.classList.remove("active")}$.glow>0&&(Xp.uniforms.source.value=Ws.texture,Wo.material=Xp,He.setRenderTarget(qo),He.render(mc,gu),yn.blur<3&&(Wo.material=z_,He.setRenderTarget(yu),He.render(mc,gu)),Fn.uniforms.tLights.value=yn.blur<3?yu.texture:qo.texture,Wo.material=Fn),Fn.uniforms.tC.value=Ws.texture,Fn.uniforms.tI.value=Xo?.texture??null,Fn.uniforms.uTime.value=Di,Fn.uniforms.uHoverObj.value=vi,He.setRenderTarget(null),He.setClearColor(0,1),He.clear(),He.render(mc,gu),wu++}Sc(!1);window.__app={performanceState:Z_,soundtrack:Zo,S:$,world:Ze,scene:Ni,cam:sn,renderer:He,hs:qe,goView:Ir,syncUI:yi,setPanelOpen:Lr};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
