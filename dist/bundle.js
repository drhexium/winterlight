(()=>{var Jd=0,Bh=1,$d=2;var Zo=1,Kd=2,Yr=3,ks=0,Xn=1,In=2,ar=0,Zr=1,kh=2,zh=3,Hh=4,jd=5;var lr=100,Qd=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,Gh=204,Vh=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,ja=0,Qa=1,tl=2,Nr=3,el=4,nl=5,il=6,sl=7,Wh=0,xf=1,vf=2,$i=0,Xh=1,qh=2,Yh=3,Zh=4,Jh=5,$h=6,Kh=7;var jh=300,cr=301,Jr=302,Ll=303,Dl=304,Ur=1e3,Zi=1001,rl=1002,cn=1003,_f=1004;var Jo=1005;var vn=1006,Nl=1007;var Oi=1008;var Cn=1009,Qh=1010,tu=1011,$r=1012,Ul=1013,Bi=1014,ti=1015,Ln=1016,Fl=1017,Ol=1018,hr=1020,eu=35902,nu=35899,iu=1021,su=1022,pi=1023,ms=1026,xs=1027,zs=1028,Bl=1029,Hs=1030,kl=1031;var zl=1033,$o=33776,Ko=33777,jo=33778,Qo=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37488,Jl=37489,ta=37490,$l=37491,Kl=37808,jl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,dc=36494,fc=36495,pc=36283,mc=36284,ea=36285,gc=36286;var To=2300,ol=2301,$a=2302,Ah=2303,Rh=2400,Ch=2401,Ph=2402;var yf=3200;var ru=0,Mf=1,vs="",hi="srgb",tr="srgb-linear",Ao="linear",je="srgb";var Ka=7680;var bf=519,Sf=512,wf=513,Ef=514,ou=515,Tf=516,Af=517,au=518,lu=519,Rf=35044,xc=35048;var cu="300 es",yi=2e3,Ro=2001;function Z0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function J0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=Co("canvas");return n.style.display="block",n}var xd={},Fr=null;function hu(...n){let t="THREE."+n.shift();Fr?Fr("log",t,...n):console.log(t,...n)}function Pf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function fe(...n){n=Pf(n);let t="THREE."+n.shift();if(Fr)Fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function xe(...n){n=Pf(n);let t="THREE."+n.shift();if(Fr)Fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Mo(...n){let t=n.join(" ");t in xd||(xd[t]=!0,fe(...n))}function If(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lf={[ja]:ja,[tl]:il,[el]:el,[Nr]:nl,[Qa]:Qa,[il]:tl,[sl]:sl,[nl]:Nr},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,bo=Math.PI/180,Or=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function uu(n,t){return(n%t+t)%t}function $0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function K0(n,t,e){return n!==t?(e-n)/(t-n):0}function So(n,t,e){return(1-e)*n+e*t}function j0(n,t,e,i){return So(n,t,1-Math.exp(-e*i))}function Q0(n,t=1){return t-Math.abs(uu(n,t*2)-t)}function tm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function nm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function im(n,t){return n+Math.random()*(t-n)}function sm(n){return n*(.5-Math.random())}function rm(n){n!==void 0&&(vd=n);let t=vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(n){return n*bo}function am(n){return n*Or}function lm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function du(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),p=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),h=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*p,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*p,a*c);break;case"ZXZ":n.set(l*p,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*h,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*h,a*c);break;case"ZYZ":n.set(l*h,l*f,a*u,a*c);break;default:fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(n,t){if(t.constructor===Float32Array)return n;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Nf(n,t){if(t.constructor===Float32Array)return n;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gs={DEG2RAD:bo,RAD2DEG:Or,generateUUID:ur,clamp:De,euclideanModulo:uu,mapLinear:$0,inverseLerp:K0,lerp:So,damp:j0,pingpong:Q0,smoothstep:tm,smootherstep:em,randInt:nm,randFloat:im,randFloatSpread:sm,seededRandom:rm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:du,setQuaternionFromProperEuler:hm,normalize:Nf,denormalize:Df},_u=class _u{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_u.prototype.isVector2=!0;var Bt=_u,Wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],d=r[o+0],f=r[o+1],h=r[o+2],_=r[o+3];if(p!==_||l!==d||c!==f||u!==h){let m=l*d+c*f+u*h+p*_;m<0&&(d=-d,f=-f,h=-h,_=-_,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E,l=l*g+d*a,c=c*g+f*a,u=u*g+h*a,p=p*g+_*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+h*a,p=p*g+_*a;let b=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=b,c*=b,u*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[o],d=r[o+1],f=r[o+2],h=r[o+3];return t[e]=a*h+u*p+l*f-c*d,t[e+1]=l*h+u*d+c*p-a*f,t[e+2]=c*h+u*f+a*d-l*p,t[e+3]=u*h-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),p=a(r/2),d=l(i/2),f=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=d*u*p+c*f*h,this._y=c*f*p-d*u*h,this._z=c*u*h+d*f*p,this._w=c*u*p-d*f*h;break;case"YXZ":this._x=d*u*p+c*f*h,this._y=c*f*p-d*u*h,this._z=c*u*h-d*f*p,this._w=c*u*p+d*f*h;break;case"ZXY":this._x=d*u*p-c*f*h,this._y=c*f*p+d*u*h,this._z=c*u*h+d*f*p,this._w=c*u*p-d*f*h;break;case"ZYX":this._x=d*u*p-c*f*h,this._y=c*f*p+d*u*h,this._z=c*u*h-d*f*p,this._w=c*u*p+d*f*h;break;case"YZX":this._x=d*u*p+c*f*h,this._y=c*f*p+d*u*h,this._z=c*u*h-d*f*p,this._w=c*u*p-d*f*h;break;case"XZY":this._x=d*u*p-c*f*h,this._y=c*f*p-d*u*h,this._z=c*u*h+d*f*p,this._w=c*u*p+d*f*h;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],p=e[10],d=i+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yu=class yu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*u,this.y=i+l*u+a*c-r*p,this.z=s+l*p+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yu.prototype.isVector3=!0;var X=yu,rh=new X,_d=new Wn,Mu=class Mu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],p=i[7],d=i[2],f=i[5],h=i[8],_=s[0],m=s[3],g=s[6],b=s[1],E=s[4],w=s[7],M=s[2],y=s[5],v=s[8];return r[0]=o*_+a*b+l*M,r[3]=o*m+a*E+l*y,r[6]=o*g+a*w+l*v,r[1]=c*_+u*b+p*M,r[4]=c*m+u*E+p*y,r[7]=c*g+u*w+p*v,r[2]=d*_+f*b+h*M,r[5]=d*m+f*E+h*y,r[8]=d*g+f*w+h*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=u*o-a*c,d=a*l-u*r,f=c*r-o*l,h=e*p+i*d+s*f;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return t[0]=p*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return Mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return Mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mu.prototype.isMatrix3=!0;var Se=Mu,oh=new Se,yd=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let n={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===je&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tr]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:je,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var Oe=um();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=Co("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ah(s[o].image)):r.push(ah(s[o]))}else r=ah(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var fm=0,lh=new X,Kn=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=vn,o=Oi,a=pi,l=Cn,c=n.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ur(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=jh;Kn.DEFAULT_ANISOTROPY=1;var bu=class bu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],d=l[1],f=l[5],h=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-_)<.01&&Math.abs(h-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+_)<.1&&Math.abs(h+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,w=(f+1)/2,M=(g+1)/2,y=(u+d)/4,v=(p+_)/4,S=(h+m)/4;return E>w&&E>M?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=y/i,r=v/i):w>M?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=v/r,s=S/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-h)*(m-h)+(p-_)*(p-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-h)/b,this.y=(p-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;var ln=bu,ll=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Po=class extends Kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends Kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Il=class Il{constructor(t,e,i,s,r,o,a,l,c,u,p,d,f,h,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,p,d,f,h,_,m)}set(t,e,i,s,r,o,a,l,c,u,p,d,f,h,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=d,g[3]=f,g[7]=h,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Il().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*p,h=a*u,_=a*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=f+h*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=h+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*p,h=c*u,_=c*p;e[0]=d+_*a,e[4]=h*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=f*a-h,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*p,h=c*u,_=c*p;e[0]=d-_*a,e[4]=-o*p,e[8]=h+f*a,e[1]=f+h*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*p,h=a*u,_=a*p;e[0]=l*u,e[4]=h*c-f,e[8]=d*c+_,e[1]=l*p,e[5]=_*c+d,e[9]=f*c-h,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,h=a*l,_=a*c;e[0]=l*u,e[4]=_-d*p,e[8]=h*p+f,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*p+h,e[10]=d-_*p}else if(t.order==="XZY"){let d=o*l,f=o*c,h=a*l,_=a*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=d*p+_,e[5]=o*u,e[9]=f*p-h,e[2]=h*p-f,e[6]=a*u,e[10]=_*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),As.crossVectors(i,li),As.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),As.crossVectors(i,li)),As.normalize(),Ea.crossVectors(li,As),s[0]=As.x,s[4]=Ea.x,s[8]=li.x,s[1]=As.y,s[5]=Ea.y,s[9]=li.y,s[2]=As.z,s[6]=Ea.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],p=i[5],d=i[9],f=i[13],h=i[2],_=i[6],m=i[10],g=i[14],b=i[3],E=i[7],w=i[11],M=i[15],y=s[0],v=s[4],S=s[8],I=s[12],T=s[1],C=s[5],O=s[9],F=s[13],L=s[2],G=s[6],W=s[10],z=s[14],et=s[3],N=s[7],Z=s[11],J=s[15];return r[0]=o*y+a*T+l*L+c*et,r[4]=o*v+a*C+l*G+c*N,r[8]=o*S+a*O+l*W+c*Z,r[12]=o*I+a*F+l*z+c*J,r[1]=u*y+p*T+d*L+f*et,r[5]=u*v+p*C+d*G+f*N,r[9]=u*S+p*O+d*W+f*Z,r[13]=u*I+p*F+d*z+f*J,r[2]=h*y+_*T+m*L+g*et,r[6]=h*v+_*C+m*G+g*N,r[10]=h*S+_*O+m*W+g*Z,r[14]=h*I+_*F+m*z+g*J,r[3]=b*y+E*T+w*L+M*et,r[7]=b*v+E*C+w*G+M*N,r[11]=b*S+E*O+w*W+M*Z,r[15]=b*I+E*F+w*z+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],p=t[6],d=t[10],f=t[14],h=t[3],_=t[7],m=t[11],g=t[15],b=l*f-c*d,E=a*f-c*p,w=a*d-l*p,M=o*f-c*u,y=o*d-l*u,v=o*p-a*u;return e*(_*b-m*E+g*w)-i*(h*b-m*M+g*y)+s*(h*E-_*M+g*v)-r*(h*w-_*y+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=t[9],d=t[10],f=t[11],h=t[12],_=t[13],m=t[14],g=t[15],b=e*a-i*o,E=e*l-s*o,w=e*c-r*o,M=i*l-s*a,y=i*c-r*a,v=s*c-r*l,S=u*_-p*h,I=u*m-d*h,T=u*g-f*h,C=p*m-d*_,O=p*g-f*_,F=d*g-f*m,L=b*F-E*O+w*C+M*T-y*I+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(a*F-l*O+c*C)*G,t[1]=(s*O-i*F-r*C)*G,t[2]=(_*v-m*y+g*M)*G,t[3]=(d*y-p*v-f*M)*G,t[4]=(l*T-o*F-c*I)*G,t[5]=(e*F-s*T+r*I)*G,t[6]=(m*w-h*v-g*E)*G,t[7]=(u*v-d*w+f*E)*G,t[8]=(o*O-a*T+c*S)*G,t[9]=(i*T-e*O-r*S)*G,t[10]=(h*y-_*w+g*b)*G,t[11]=(p*w-u*y-f*b)*G,t[12]=(a*I-o*C-l*S)*G,t[13]=(e*C-i*I+s*S)*G,t[14]=(_*E-h*M-m*b)*G,t[15]=(u*M-p*E+d*b)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,p=a+a,d=r*c,f=r*u,h=r*p,_=o*u,m=o*p,g=a*p,b=l*c,E=l*u,w=l*p,M=i.x,y=i.y,v=i.z;return s[0]=(1-(_+g))*M,s[1]=(f+w)*M,s[2]=(h-E)*M,s[3]=0,s[4]=(f-w)*y,s[5]=(1-(d+g))*y,s[6]=(m+b)*y,s[7]=0,s[8]=(h+E)*v,s[9]=(m-b)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,u=1/a,p=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=p,Pi.elements[9]*=p,Pi.elements[10]*=p,e.setFromRotationMatrix(Pi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),h,_;if(l)h=r/(o-r),_=o*r/(o-r);else if(a===yi)h=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ro)h=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(e-t),p=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),h,_;if(l)h=1/(o-r),_=o/(o-r);else if(a===yi)h=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ro)h=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Il.prototype.isMatrix4=!0;var be=Il,yr=new X,Pi=new be,pm=new X(0,0,0),mm=new X(1,1,1),As=new X,Ea=new X,li=new X,bd=new be,Sd=new Wn,Ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,wd=new X,Mr=new Wn,cs=new be,Ta=new X,po=new X,xm=new X,vm=new Wn,Ed=new X(1,0,0),Td=new X(0,1,0),Ad=new X(0,0,1),Rd={type:"added"},_m={type:"removed"},br={type:"childadded",child:null},ch={type:"childremoved",child:null},wn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Ni,i=new Wn,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Ed,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ed,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ta.copy(t):Ta.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(po,Ta,this.up):cs.lookAt(Ta,po,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(cs),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),br.child=t,this.dispatchEvent(br),br.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),h=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),h.length>0&&(i.nodes=h)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new X(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ge=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,h=.005;c.inputState.pinching&&d>f+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var He=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=uu(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=Uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Oe.workingToColorSpace(On.copy(this),t),Math.round(De(On.r*255,0,255))*65536+Math.round(De(On.g*255,0,255))*256+Math.round(De(On.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=hi){Oe.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(Aa);let i=So(Rs.h,Aa.h,e),s=So(Rs.s,Aa.s,e),r=So(Rs.l,Aa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new He;He.NAMES=Uf;var Ds=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new X,hs=new X,uh=new X,us=new X,Sr=new X,wr=new X,Cd=new X,dh=new X,fh=new X,ph=new X,mh=new ln,gh=new ln,xh=new ln,Ls=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),hs.subVectors(i,e),uh.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(hs),l=Ii.dot(uh),c=hs.dot(hs),u=hs.dot(uh),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*u)*d,h=(o*u-a*l)*d;return r.set(1-f-h,h,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),hs.subVectors(t,e),Ii.cross(hs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ii.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,i),wr.subVectors(r,i),dh.subVectors(t,i);let l=Sr.dot(dh),c=wr.dot(dh);if(l<=0&&c<=0)return e.copy(i);fh.subVectors(t,s);let u=Sr.dot(fh),p=wr.dot(fh);if(u>=0&&p<=u)return e.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(Sr,o);ph.subVectors(t,r);let f=Sr.dot(ph),h=wr.dot(ph);if(h>=0&&f<=h)return e.copy(r);let _=f*c-l*h;if(_<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(wr,a);let m=u*h-f*p;if(m<=0&&p-u>=0&&f-h>=0)return Cd.subVectors(r,s),a=(p-u)/(p-u+(f-h)),e.copy(s).addScaledVector(Cd,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(i).addScaledVector(Sr,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Ca.subVectors(this.max,mo),Er.subVectors(t.a,mo),Tr.subVectors(t.b,mo),Ar.subVectors(t.c,mo),Cs.subVectors(Tr,Er),Ps.subVectors(Ar,Tr),Js.subVectors(Er,Ar);let e=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-Js.z,Js.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,Js.z,0,-Js.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-Js.y,Js.x,0];return!vh(e,Er,Tr,Ar,Ca)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,Er,Tr,Ar,Ca))?!1:(Pa.crossVectors(Cs,Ps),e=[Pa.x,Pa.y,Pa.z],vh(e,Er,Tr,Ar,Ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new X,new X,new X,new X,new X,new X,new X,new X],Li=new X,Ra=new jn,Er=new X,Tr=new X,Ar=new X,Cs=new X,Ps=new X,Js=new X,mo=new X,Ca=new X,Pa=new X,$s=new X;function vh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),u=i.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bn=new X,Ia=new Bt,Mm=0,sn=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nf(t,this.array)}};var Lo=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Do=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pe=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},bm=new jn,go=new X,_h=new X,Bn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(_h)),this.expandByPoint(go.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sm=0,_i=new be,yh=new wn,Rr=new X,ci=new jn,xo=new jn,Rn=new X,Ye=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Z0(t)?Do:Lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ci.min,xo.min),ci.expandByPoint(Rn),Rn.addVectors(ci.max,xo.max),ci.expandByPoint(Rn)):(ci.expandByPoint(xo.min),ci.expandByPoint(xo.max))}ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),Rn.add(Rr)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new X,l[I]=new X;let u=new X,p=new X,d=new X,f=new Bt,h=new Bt,_=new Bt,m=new X,g=new X;function b(I,T,C){c[I]=c[T]=c[C]=1,u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,I),h.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),p.sub(u),d.sub(u),h.sub(f),_.sub(f);let O=1/(h.x*_.y-_.x*h.y);isFinite(O)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(O),g.copy(d).multiplyScalar(h.x).addScaledVector(p,-_.x).multiplyScalar(O),a[I].add(m),a[T].add(m),a[C].add(m),l[I].add(g),l[T].add(g),l[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,T=E.length;I<T;++I){let C=E[I],O=C.start,F=C.count;for(let L=O,G=O+F;L<G;L+=3)b(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new X,M=new X,y=new X,v=new X;function S(I){y.fromBufferAttribute(s,I),v.copy(y);let T=a[I];w.copy(T),w.sub(y.multiplyScalar(y.dot(T))).normalize(),M.crossVectors(v,T);let O=M.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,O)}for(let I=0,T=i.count;I<T;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,u=new X,p=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let h=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,p=a.normalized,d=new c.constructor(l.length*u),f=0,h=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)d[h++]=c[f++]}return new sn(d,u,p)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,p=c.length;u<p;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mh=new X,wm=new X,Em=new Se,Di=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Mh.subVectors(i,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Em.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tm=0,Ns=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=Zr,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new He().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fs=new X,bh=new X,La=new X,Da=new X,No=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bh.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),u=Math.abs(1-o*o),p,d,f,h;if(u>0)if(p=o*l-a,d=o*a-l,h=r*u,p>=0)if(d>=-h)if(d<=h){let _=1/u;p*=_,d*=_,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-h?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=h?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(bh).addScaledVector(La,d),f}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let i=fs.dot(this.direction),s=fs.dot(fs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=t.x-o.x,d=t.y-o.y,f=t.z-o.z,h=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,b=i.y-o.y,E=i.z-o.z,w=Math.abs(l),M=Math.abs(c),y=Math.abs(u),v,S,I,T,C,O,F,L,G,W,z,et;if(w>=M&&w>=y?(I=l,O=p,G=h,et=g,l>=0?(v=c,S=u,T=d,C=f,F=_,L=m,W=b,z=E):(v=u,S=c,T=f,C=d,F=m,L=_,W=E,z=b)):M>=y?(I=c,O=d,G=_,et=b,c>=0?(v=u,S=l,T=f,C=p,F=m,L=h,W=E,z=g):(v=l,S=u,T=p,C=f,F=h,L=m,W=g,z=E)):(I=u,O=f,G=m,et=E,u>=0?(v=l,S=c,T=p,C=d,F=h,L=_,W=g,z=b):(v=c,S=l,T=d,C=p,F=_,L=h,W=b,z=g)),I===0)return null;let N=v/I,Z=S/I,J=1/I,mt=T-N*O,Mt=C-Z*O,tt=F-N*G,rt=L-Z*G,gt=W-N*et,_t=z-Z*et,at=gt*rt-_t*tt,Rt=mt*_t-Mt*gt,Xt=tt*Mt-rt*mt;if(s){if(at<0||Rt<0||Xt<0)return null}else if((at<0||Rt<0||Xt<0)&&(at>0||Rt>0||Xt>0))return null;let Ut=at+Rt+Xt;if(Ut===0)return null;let ie=J*(at*O+Rt*G+Xt*et);return(Ut>0?ie<0:ie>0)?null:this.at(ie/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cl=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new be,Ks=new No,Na=new Bn,Id=new X,Ua=new X,Fa=new X,Oa=new X,Sh=new X,Ba=new X,Ld=new X,ka=new X,Ae=class extends wn{constructor(t=new Ye,e=new cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],p=r[l];u!==0&&(Sh.fromBufferAttribute(p,t),o?Ba.addScaledVector(Sh,u):Ba.addScaledVector(Sh.sub(e),u))}e.add(Ba)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Na.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Na,Id)===null||Ks.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,_=d.length;h<_;h++){let m=d[h],g=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,M=E;w<M;w+=3){let y=a.getX(w),v=a.getX(w+1),S=a.getX(w+2);s=za(this,g,t,i,c,u,p,y,v,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let h=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=h,g=_;m<g;m+=3){let b=a.getX(m),E=a.getX(m+1),w=a.getX(m+2);s=za(this,o,t,i,c,u,p,b,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,_=d.length;h<_;h++){let m=d[h],g=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,M=E;w<M;w+=3){let y=w,v=w+1,S=w+2;s=za(this,g,t,i,c,u,p,y,v,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let h=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=h,g=_;m<g;m+=3){let b=m,E=m+1,w=m+2;s=za(this,o,t,i,c,u,p,b,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Am(n,t,e,i,s,r,o,a){let l;if(t.side===Xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ks,a),l===null)return null;ka.copy(a),ka.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:n}}function za(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ua),n.getVertexPosition(l,Fa),n.getVertexPosition(c,Oa);let u=Am(n,t,e,i,Ua,Fa,Oa,Ld);if(u){let p=new X;Ls.getBarycoord(Ld,Ua,Fa,Oa,p),s&&(u.uv=Ls.getInterpolatedAttribute(s,a,l,c,p,new Bt)),r&&(u.uv1=Ls.getInterpolatedAttribute(r,a,l,c,p,new Bt)),o&&(u.normal=Ls.getInterpolatedAttribute(o,a,l,c,p,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};Ls.getNormal(Ua,Fa,Oa,d.normal),u.face=d,u.barycoord=p}return u}var Ui=class extends Kn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=cn,u=cn,p,d){super(null,o,a,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new be,Dd=new be,Ha=[],Nd=new jn,Rm=new be,vo=new Ae,_o=new Bn,Qn=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Nd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),_o.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Dd.multiplyMatrices(i,Cr),vo.matrixWorld=Dd,vo.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,zs,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new Bn,Cm=new Bt(.5,.5),Ga=new X,nr=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],f=r[7],h=r[8],_=r[9],m=r[10],g=r[11],b=r[12],E=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-o,f-u,g-h,M-b).normalize(),s[1].setComponents(c+o,f+u,g+h,M+b).normalize(),s[2].setComponents(c+a,f+p,g+_,M+E).normalize(),s[3].setComponents(c-a,f-p,g-_,M-E).normalize(),i)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,f-d,g-m,M-w).normalize();else if(s[4].setComponents(c-l,f-d,g-m,M-w).normalize(),e===yi)s[5].setComponents(c+l,f+d,g+m,M+w).normalize();else if(e===Ro)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=Cm.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new be,hl=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(Ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new nr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ul=class extends Ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new be,Ih=new No,Va=new Bn,Wa=new X,ir=class extends wn{constructor(t=new Ye,e=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;Fd.copy(s).invert(),Ih.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let h=d,_=f;h<_;h++){let m=c.getX(h);Wa.fromBufferAttribute(p,m),Od(Wa,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let h=d,_=f;h<_;h++)Wa.fromBufferAttribute(p,h),Od(Wa,h,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Od(n,t,e,i,s,r,o){let a=Ih.distanceSqToPoint(n);if(a<e){let l=new X;Ih.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends Kn{constructor(t=[],e=cr,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fi=class extends Kn{constructor(t,e,i=Bi,s,r,o,a=cn,l=cn,c,u=ms,p=1){if(u!==ms&&u!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fo=class extends Fi{constructor(t,e=Bi,i=cr,s,r,o=cn,a=cn,l,c=ms){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],p=[],d=0,f=0;h("z","y","x",-1,-1,i,e,t,o,r,0),h("z","y","x",1,-1,i,e,-t,o,r,1),h("x","z","y",1,1,t,i,e,s,o,2),h("x","z","y",1,-1,t,i,-e,s,o,3),h("x","y","z",1,-1,t,e,i,s,r,4),h("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(p,2));function h(_,m,g,b,E,w,M,y,v,S,I){let T=w/v,C=M/S,O=w/2,F=M/2,L=y/2,G=v+1,W=S+1,z=0,et=0,N=new X;for(let Z=0;Z<W;Z++){let J=Z*C-F;for(let mt=0;mt<G;mt++){let Mt=mt*T-O;N[_]=Mt*b,N[m]=J*E,N[g]=L,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[g]=y>0?1:-1,u.push(N.x,N.y,N.z),p.push(mt/v),p.push(1-Z/S),z+=1}}for(let Z=0;Z<S;Z++)for(let J=0;J<v;J++){let mt=d+J+G*Z,Mt=d+J+G*(Z+1),tt=d+(J+1)+G*(Z+1),rt=d+(J+1)+G*Z;l.push(mt,Mt,rt),l.push(Mt,tt,rt),et+=6}a.addGroup(f,et,I),f+=et,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sr=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],d=[],f=[],h=0,_=[],m=i/2,g=0;b(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function b(){let w=new X,M=new X,y=0,v=(e-t)/i;for(let S=0;S<=r;S++){let I=[],T=S/r,C=T*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,L=F*l+a,G=Math.sin(L),W=Math.cos(L);M.x=C*G,M.y=-T*i+m,M.z=C*W,p.push(M.x,M.y,M.z),w.set(G,v,W).normalize(),d.push(w.x,w.y,w.z),f.push(F,1-T),I.push(h++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let T=_[I][S],C=_[I+1][S],O=_[I+1][S+1],F=_[I][S+1];(t>0||I!==0)&&(u.push(T,C,F),y+=3),(e>0||I!==r-1)&&(u.push(C,O,F),y+=3)}c.addGroup(g,y,0),g+=y}function E(w){let M=h,y=new Bt,v=new X,S=0,I=w===!0?t:e,T=w===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),h++;let C=h;for(let O=0;O<=s;O++){let L=O/s*l+a,G=Math.cos(L),W=Math.sin(L);v.x=I*W,v.y=m*T,v.z=I*G,p.push(v.x,v.y,v.z),d.push(0,T,0),y.x=G*.5+.5,y.y=W*.5*T+.5,f.push(y.x,y.y),h++}for(let O=0;O<s;O++){let F=M+O,L=C+O;w===!0?u.push(L,L+1,F):u.push(L+1,L,F),S+=3}c.addGroup(g,S,w===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,l=new be;for(let f=0;f<=t;f++){let h=f/t;s[f]=this.getTangentAt(h,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let h=Math.acos(De(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,h))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(De(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],f*h)),o[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends ui{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*p+this.aX,c=d*p+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends Hr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,p){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+p)+(l-a)/p;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Bd=new X,kd=new X,wh=new pu,Eh=new pu,Th=new pu,Gr=class extends ui{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),c=kd);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),h<1e-4&&(h=_),m<1e-4&&(m=_),wh.initNonuniformCatmullRom(c.x,p.x,d.x,u.x,h,_,m),Eh.initNonuniformCatmullRom(c.y,p.y,d.y,u.y,h,_,m),Th.initNonuniformCatmullRom(c.z,p.z,d.z,u.z,h,_,m)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(c.x,p.x,d.x,u.x,this.tension),Eh.initCatmullRom(c.y,p.y,d.y,u.y,this.tension),Th.initCatmullRom(c.z,p.z,d.z,u.z,this.tension));return i.set(wh.calc(l),Eh.calc(l),Th.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Pm(n,t){let e=1-n;return e*e*t}function Im(n,t){return 2*(1-n)*n*t}function Lm(n,t){return n*n*t}function wo(n,t,e,i){return Pm(n,t)+Im(n,e)+Lm(n,i)}function Dm(n,t){let e=1-n;return e*e*e*t}function Nm(n,t){let e=1-n;return 3*e*e*n*t}function Um(n,t){return 3*(1-n)*n*n*t}function Fm(n,t){return n*n*n*t}function Eo(n,t,e,i,s){return Dm(n,t)+Nm(n,e)+Um(n,i)+Fm(n,s)}var Bo=class extends ui{constructor(t=new Bt,e=new Bt,i=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends ui{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y),Eo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends ui{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends ui{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ui{constructor(t=new Bt,e=new Bt,i=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ui{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y),wo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return i.set(zd(a,l.x,c.x,u.x,p.x),zd(a,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},Lh=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Gr,CubicBezierCurve:Bo,CubicBezierCurve3:fl,EllipseCurve:Hr,LineCurve:ko,LineCurve3:pl,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ml,SplineCurve:Ho}),gl=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ko(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new zo(this.currentPoint.clone(),new Bt(t,e),new Bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new Bt(t,e),new Bt(i,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ho(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Hr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rr=class extends Go{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Go().fromJSON(s))}return this}};function Om(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ff(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Gm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,p=l;for(let d=e;d<s;d+=e){let f=n[d],h=n[d+1];f<a&&(a=f),h<l&&(l=h),f>u&&(u=f),h>p&&(p=h)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return Vo(r,o,e,a,l,c,0),o}function Ff(n,t,e,i,s){let r;if(s===Qm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Hd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Hd(o/i|0,n[o],n[o+1],r);return r&&Vr(r,r.next)&&(Xo(r),r=r.next),r}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||pn(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Vo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ym(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?km(n,i,s,r):Bm(n)){t.push(l.i,n.i,c.i),Xo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zm(or(n),t),Vo(n,t,e,i,s,r,2)):o===2&&Hm(n,t,e,i,s,r):Vo(or(n),t,e,i,s,r,1);break}}}function Bm(n){let t=n.prev,e=n,i=n.next;if(pn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),h=i.next;for(;h!==t;){if(h.x>=u&&h.x<=d&&h.y>=p&&h.y<=f&&yo(s,a,r,l,o,c,h.x,h.y)&&pn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function km(n,t,e,i){let s=n.prev,r=n,o=n.next;if(pn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),h=Math.min(u,p,d),_=Math.max(a,l,c),m=Math.max(u,p,d),g=Dh(f,h,t,e,i),b=Dh(_,m,t,e,i),E=n.prevZ,w=n.nextZ;for(;E&&E.z>=g&&w&&w.z<=b;){if(E.x>=f&&E.x<=_&&E.y>=h&&E.y<=m&&E!==s&&E!==o&&yo(a,u,l,p,c,d,E.x,E.y)&&pn(E.prev,E,E.next)>=0||(E=E.prevZ,w.x>=f&&w.x<=_&&w.y>=h&&w.y<=m&&w!==s&&w!==o&&yo(a,u,l,p,c,d,w.x,w.y)&&pn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=_&&E.y>=h&&E.y<=m&&E!==s&&E!==o&&yo(a,u,l,p,c,d,E.x,E.y)&&pn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;w&&w.z<=b;){if(w.x>=f&&w.x<=_&&w.y>=h&&w.y<=m&&w!==s&&w!==o&&yo(a,u,l,p,c,d,w.x,w.y)&&pn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function zm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Vr(i,s)&&Bf(i,e,e.next,s)&&Wo(i,s)&&Wo(s,i)&&(t.push(i.i,e.i,s.i),Xo(e),Xo(e.next),e=n=s),e=e.next}while(e!==n);return or(e)}function Hm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$m(o,a)){let l=kf(o,a);o=or(o,o.next),l=or(l,l.next),Vo(o,t,e,i,s,r,0),Vo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Gm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ff(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Jm(c))}s.sort(Vm);for(let r=0;r<s.length;r++)e=Wm(s[r],e);return e}function Vm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wm(n,t){let e=Xm(n,t);if(!e)return t;let i=kf(e,n);return or(i,i.next),or(e,e.next)}function Xm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Vr(n,e))return e;do{if(Vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Of(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);Wo(e,n)&&(p<u||p===u&&(e.x>o.x||e.x===o.x&&qm(o,e)))&&(o=e,u=p)}e=e.next}while(e!==a);return o}function qm(n,t){return pn(n.prev,n,t.prev)<0&&pn(t.next,n,n.next)<0}function Ym(n,t,e,i){let s=n;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zm(s)}function Zm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Dh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Jm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Of(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function yo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Of(n,t,e,i,s,r,o,a)}function $m(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Km(n,t)&&(Wo(n,t)&&Wo(t,n)&&jm(n,t)&&(pn(n.prev,n,t.prev)||pn(n,t.prev,t))||Vr(n,t)&&pn(n.prev,n,n.next)>0&&pn(t.prev,t,t.next)>0)}function pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vr(n,t){return n.x===t.x&&n.y===t.y}function Bf(n,t,e,i){let s=qa(pn(n,t,e)),r=qa(pn(n,t,i)),o=qa(pn(e,i,n)),a=qa(pn(e,i,t));return!!(s!==r&&o!==a||s===0&&Xa(n,e,t)||r===0&&Xa(n,i,t)||o===0&&Xa(e,n,i)||a===0&&Xa(e,t,i))}function Xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qa(n){return n>0?1:n<0?-1:0}function Km(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Wo(n,t){return pn(n.prev,n,n.next)<0?pn(n,t,n.next)>=0&&pn(n,n.prev,t)>=0:pn(n,t,n.prev)<0||pn(n,n.next,t)<0}function jm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function kf(n,t){let e=Nh(n.i,n.x,n.y),i=Nh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hd(n,t,e,i){let s=Nh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Uh=class{static triangulate(t,e,i=2){return Om(t,e,i)}},Qs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Gd(t),Vd(i,t);let o=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vd(i,e[l]);let a=Uh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Gd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wr=class n extends Ye{constructor(t=new rr([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:tg,E,w=!1,M,y,v,S;if(g){E=g.getSpacedPoints(u),w=!0,d=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(u,ft),y=new X,v=new X,S=new X}d||(m=0,f=0,h=0,_=0);let I=a.extractPoints(c),T=I.shape,C=I.holes;if(!Qs.isClockWise(T)){T=T.reverse();for(let ft=0,St=C.length;ft<St;ft++){let wt=C[ft];Qs.isClockWise(wt)&&(C[ft]=wt.reverse())}}function F(ft){let wt=10000000000000001e-36,Vt=ft[0];for(let Ht=1;Ht<=ft.length;Ht++){let me=Ht%ft.length,se=ft[me],Re=se.x-Vt.x,Ce=se.y-Vt.y,Ue=Re*Re+Ce*Ce,K=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(Vt.x),Math.abs(Vt.y)),on=wt*K*K;if(Ue<=on){ft.splice(me,1),Ht--;continue}Vt=se}}F(T),C.forEach(F);let L=C.length,G=T;for(let ft=0;ft<L;ft++){let St=C[ft];T=T.concat(St)}function W(ft,St,wt){return St||xe("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(St,wt)}let z=T.length;function et(ft,St,wt){let Vt,Ht,me,se=ft.x-St.x,Re=ft.y-St.y,Ce=wt.x-ft.x,Ue=wt.y-ft.y,K=se*se+Re*Re,on=se*Ue-Re*Ce;if(Math.abs(on)>Number.EPSILON){let _e=Math.sqrt(K),Fe=Math.sqrt(Ce*Ce+Ue*Ue),Pt=St.x-Re/_e,an=St.y+se/_e,he=wt.x-Ue/Fe,de=wt.y+Ce/Fe,U=((he-Pt)*Ue-(de-an)*Ce)/(se*Ue-Re*Ce);Vt=Pt+se*U-ft.x,Ht=an+Re*U-ft.y;let R=Vt*Vt+Ht*Ht;if(R<=2)return new Bt(Vt,Ht);me=Math.sqrt(R/2)}else{let _e=!1;se>Number.EPSILON?Ce>Number.EPSILON&&(_e=!0):se<-Number.EPSILON?Ce<-Number.EPSILON&&(_e=!0):Math.sign(Re)===Math.sign(Ue)&&(_e=!0),_e?(Vt=-Re,Ht=se,me=Math.sqrt(K)):(Vt=se,Ht=Re,me=Math.sqrt(K/2))}return new Bt(Vt/me,Ht/me)}let N=[];for(let ft=0,St=G.length,wt=St-1,Vt=ft+1;ft<St;ft++,wt++,Vt++)wt===St&&(wt=0),Vt===St&&(Vt=0),N[ft]=et(G[ft],G[wt],G[Vt]);let Z=[],J,mt=N.concat();for(let ft=0,St=L;ft<St;ft++){let wt=C[ft];J=[];for(let Vt=0,Ht=wt.length,me=Ht-1,se=Vt+1;Vt<Ht;Vt++,me++,se++)me===Ht&&(me=0),se===Ht&&(se=0),J[Vt]=et(wt[Vt],wt[me],wt[se]);Z.push(J),mt=mt.concat(J)}let Mt;if(m===0)Mt=Qs.triangulateShape(G,C);else{let ft=[],St=[];for(let wt=0;wt<m;wt++){let Vt=wt/m,Ht=f*Math.cos(Vt*Math.PI/2),me=h*Math.sin(Vt*Math.PI/2)+_;for(let se=0,Re=G.length;se<Re;se++){let Ce=W(G[se],N[se],me);Rt(Ce.x,Ce.y,-Ht),Vt===0&&ft.push(Ce)}for(let se=0,Re=L;se<Re;se++){let Ce=C[se];J=Z[se];let Ue=[];for(let K=0,on=Ce.length;K<on;K++){let _e=W(Ce[K],J[K],me);Rt(_e.x,_e.y,-Ht),Vt===0&&Ue.push(_e)}Vt===0&&St.push(Ue)}}Mt=Qs.triangulateShape(ft,St)}let tt=Mt.length,rt=h+_;for(let ft=0;ft<z;ft++){let St=d?W(T[ft],mt[ft],rt):T[ft];w?(v.copy(M.normals[0]).multiplyScalar(St.x),y.copy(M.binormals[0]).multiplyScalar(St.y),S.copy(E[0]).add(v).add(y),Rt(S.x,S.y,S.z)):Rt(St.x,St.y,0)}for(let ft=1;ft<=u;ft++)for(let St=0;St<z;St++){let wt=d?W(T[St],mt[St],rt):T[St];w?(v.copy(M.normals[ft]).multiplyScalar(wt.x),y.copy(M.binormals[ft]).multiplyScalar(wt.y),S.copy(E[ft]).add(v).add(y),Rt(S.x,S.y,S.z)):Rt(wt.x,wt.y,p/u*ft)}for(let ft=m-1;ft>=0;ft--){let St=ft/m,wt=f*Math.cos(St*Math.PI/2),Vt=h*Math.sin(St*Math.PI/2)+_;for(let Ht=0,me=G.length;Ht<me;Ht++){let se=W(G[Ht],N[Ht],Vt);Rt(se.x,se.y,p+wt)}for(let Ht=0,me=C.length;Ht<me;Ht++){let se=C[Ht];J=Z[Ht];for(let Re=0,Ce=se.length;Re<Ce;Re++){let Ue=W(se[Re],J[Re],Vt);w?Rt(Ue.x,Ue.y+E[u-1].y,E[u-1].x+wt):Rt(Ue.x,Ue.y,p+wt)}}}gt(),_t();function gt(){let ft=s.length/3;if(d){let St=0,wt=z*St;for(let Vt=0;Vt<tt;Vt++){let Ht=Mt[Vt];Xt(Ht[2]+wt,Ht[1]+wt,Ht[0]+wt)}St=u+m*2,wt=z*St;for(let Vt=0;Vt<tt;Vt++){let Ht=Mt[Vt];Xt(Ht[0]+wt,Ht[1]+wt,Ht[2]+wt)}}else{for(let St=0;St<tt;St++){let wt=Mt[St];Xt(wt[2],wt[1],wt[0])}for(let St=0;St<tt;St++){let wt=Mt[St];Xt(wt[0]+z*u,wt[1]+z*u,wt[2]+z*u)}}i.addGroup(ft,s.length/3-ft,0)}function _t(){let ft=s.length/3,St=0;at(G,St),St+=G.length;for(let wt=0,Vt=C.length;wt<Vt;wt++){let Ht=C[wt];at(Ht,St),St+=Ht.length}i.addGroup(ft,s.length/3-ft,1)}function at(ft,St){let wt=ft.length;for(;--wt>=0;){let Vt=wt,Ht=wt-1;Ht<0&&(Ht=ft.length-1);for(let me=0,se=u+m*2;me<se;me++){let Re=z*me,Ce=z*(me+1),Ue=St+Vt+Re,K=St+Ht+Re,on=St+Ht+Ce,_e=St+Vt+Ce;Ut(Ue,K,on,_e)}}}function Rt(ft,St,wt){l.push(ft),l.push(St),l.push(wt)}function Xt(ft,St,wt){ie(ft),ie(St),ie(wt);let Vt=s.length/3,Ht=b.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);ae(Ht[0]),ae(Ht[1]),ae(Ht[2])}function Ut(ft,St,wt,Vt){ie(ft),ie(St),ie(Vt),ie(St),ie(wt),ie(Vt);let Ht=s.length/3,me=b.generateSideWallUV(i,s,Ht-6,Ht-3,Ht-2,Ht-1);ae(me[0]),ae(me[1]),ae(me[3]),ae(me[1]),ae(me[2]),ae(me[3])}function ie(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function ae(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return eg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lh[s.type]().fromJSON(s)),new n(i,t.options)}},tg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Bt(r,o),new Bt(a,l),new Bt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],d=t[s*3],f=t[s*3+1],h=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Bt(o,1-l),new Bt(c,1-p),new Bt(d,1-h),new Bt(_,1-g)]:[new Bt(a,1-l),new Bt(u,1-p),new Bt(f,1-h),new Bt(m,1-g)]}};function eg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var di=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,p=t/a,d=e/l,f=[],h=[],_=[],m=[];for(let g=0;g<u;g++){let b=g*d-o;for(let E=0;E<c;E++){let w=E*p-r;h.push(w,-b,0),_.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let E=b+c*g,w=b+c*(g+1),M=b+1+c*(g+1),y=b+1+c*g;f.push(E,w,y),f.push(w,M,y)}this.setIndex(f),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qo=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],p=new X,d=new X,f=[],h=[],_=[],m=[];for(let g=0;g<=i;g++){let b=[],E=g/i,w=o+E*a,M=t*Math.cos(w),y=Math.sqrt(t*t-M*M),v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let I=S/e,T=s+I*r;p.x=-y*Math.cos(T),p.y=M,p.z=y*Math.sin(T),h.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),m.push(I+v,1-E),b.push(c++)}u.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let E=u[g][b+1],w=u[g][b],M=u[g+1][b],y=u[g+1][b+1];(g!==0||o>0)&&f.push(E,w,y),(g!==i-1||l<Math.PI)&&f.push(w,M,y)}this.setIndex(f),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Wd(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function Wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ng(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var zf={clone:dr,merge:kn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ln().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vl=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ya(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends Fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,a=2*e-i;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:o=t,l=2*i-e;break;case Ph:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,h=(i-e)/(s-e),_=h*h,m=_*h,g=-d*m+2*d*_-d*h,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*h+1,E=(-1-f)*m+(1.5+f)*_+.5*h,w=f*m-f*_;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+b*o[c+M]+E*o[l+M]+w*o[p+M];return r}},Ml=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),p=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*u;return r}},bl=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends Fs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let h=(i-e)/(s-e),_=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*h;return r}let d=a*2,f=t-1;for(let h=0;h!==a;++h){let _=o[c+h],m=o[l+h],g=f*d+h*2,b=p[g],E=p[g+1],w=t*d+h*2,M=u[w],y=u[w+1],v=og(i,e,b,M,s);r[h]=Hf(v,_,E,y,m)}return r}};function Hf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function rg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function og(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Hf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=rg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ya(t.settings)&&(i.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return fe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ya(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ya(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){xe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&J0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,f=p+i;for(let h=0;h!==i;++h){let _=e[p+h];if(_!==e[d+h]||_!==e[f+h]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function qd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ol;var Os=class extends fi{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=To;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="color";var El=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Tl=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends fi{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=To;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],h=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Za=new X,Ja=new Wn,Yi=new X,gs=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,Ja,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Za,Ja,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new X,Yd=new Bt,Zd=new Bt,Vn=class extends gs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,Zd),e.subVectors(Zd,Yd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xr=class extends gs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ir=-90,Lr=1,qr=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new Vn(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,d,f),t.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},Pl=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",ag=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",lg="[^"+gu.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",xu),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),fg=new RegExp("^"+cg+hg+ug+dg+"$"),pg=["material","materials","bones","map"],Fh=class{constructor(t,e,i){let s=i||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},dn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Fh;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Su=class Su{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Su.prototype.isMatrix2=!0;var Oh=Su;function vu(n,t,e,i){let s=mg(i);switch(e){case iu:return n*t;case zs:return n*t/s.components*s.byteLength;case Bl:return n*t/s.components*s.byteLength;case Hs:return n*t*2/s.components*s.byteLength;case kl:return n*t*2/s.components*s.byteLength;case su:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case zl:return n*t*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(n,16)*Math.max(t,8)/4;case Hl:case Vl:return Math.max(n,8)*Math.max(t,8)/2;case Xl:case ql:case Zl:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:case ta:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uc:case dc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ea:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(n){switch(n){case Cn:case Qh:return{byteLength:1,components:1};case $r:case tu:case Ln:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case Bi:case Ul:case ti:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xg(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,u);else{p.sort((f,h)=>f.start-h.start);let d=0;for(let f=1;f<p.length;f++){let h=p[d],_=p[f];_.start<=h.start+h.count+1?h.count=Math.max(h.count,_.start+_.count-h.start):(++d,p[d]=_)}p.length=d+1;for(let f=0,h=p.length;f<h;f++){let _=p[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`uniform sampler2D dfgLUT;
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
}`,g1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A1=`#if defined( USE_POINTS_UV )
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
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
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
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:vg,alphahash_pars_fragment:_g,alphamap_fragment:yg,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Sg,aomap_fragment:wg,aomap_pars_fragment:Eg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Pg,iridescence_fragment:Ig,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:Bg,color_pars_vertex:kg,color_vertex:zg,common:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:c1,envmap_vertex:Qg,fog_vertex:t1,fog_pars_vertex:e1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:a1,lights_pars_begin:l1,lights_toon_fragment:h1,lights_toon_pars_fragment:u1,lights_phong_fragment:d1,lights_phong_pars_fragment:f1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:x1,lights_fragment_end:v1,lightprobes_pars_fragment:_1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:S1,map_fragment:w1,map_pars_fragment:E1,map_particle_fragment:T1,map_particle_pars_fragment:A1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:C1,morphinstance_vertex:P1,morphcolor_vertex:I1,morphnormal_vertex:L1,morphtarget_pars_vertex:D1,morphtarget_vertex:N1,normal_fragment_begin:U1,normal_fragment_maps:F1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:k1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:Y1,project_vertex:Z1,dithering_fragment:J1,dithering_pars_fragment:$1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ox,specularmap_fragment:ax,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:vx,backgroundCube_vert:_x,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:bx,depth_vert:Sx,depth_frag:wx,distance_vert:Ex,distance_frag:Tx,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:Fx,meshnormal_vert:Ox,meshnormal_frag:Bx,meshphong_vert:kx,meshphong_frag:zx,meshphysical_vert:Hx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:$x},$t={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ji={basic:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:kn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:kn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new He(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:kn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:kn([$t.points,$t.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:kn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:kn([$t.common,$t.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:kn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:kn([$t.sprite,$t.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:kn([$t.common,$t.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:kn([$t.lights,$t.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ji.physical={uniforms:kn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var vc={r:0,b:0,g:0},Kx=new be,up=new Se;up.set(-1,0,0,0,1,0,0,0,1);function jx(n,t,e,i,s,r){let o=new He(0),a=s===!0?0:1,l,c,u=null,p=0,d=null;function f(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let w=b.backgroundBlurriness>0;E=t.get(E,w)}return E}function h(b){let E=!1,w=f(b);w===null?m(o,a):w&&w.isColor&&(m(w,1),E=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,E){let w=f(E);w&&w.isCubeTexture?(c===void 0&&(c=new Ae(new Us(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:dr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=Oe.getTransfer(w.colorSpace)!==je,(u!==w||p!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,p=w.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ae(new di(2,2),new rn({name:"BackgroundMaterial",uniforms:dr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(w.colorSpace)!==je,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,p=w.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,E){b.getRGB(vc,mu(n)),e.buffers.color.setClear(vc.r,vc.g,vc.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:h,addToRenderList:_,dispose:g}}function Qx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,O,F,L,G){let W=!1,z=p(C,L,F,O);r!==z&&(r=z,c(r.object)),W=f(C,L,F,G),W&&h(C,L,F,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,w(C,O,F,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function p(C,O,F,L){let G=L.wireframe===!0,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let z=C.isInstancedMesh===!0?C.id:0,et=W[z];et===void 0&&(et={},W[z]=et);let N=et[F.id];N===void 0&&(N={},et[F.id]=N);let Z=N[G];return Z===void 0&&(Z=d(l()),N[G]=Z),Z}function d(C){let O=[],F=[],L=[];for(let G=0;G<e;G++)O[G]=0,F[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:L,object:C,attributes:{},index:null}}function f(C,O,F,L){let G=r.attributes,W=O.attributes,z=0,et=F.getAttributes();for(let N in et)if(et[N].location>=0){let J=G[N],mt=W[N];if(mt===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),J===void 0||J.attribute!==mt||mt&&J.data!==mt.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function h(C,O,F,L){let G={},W=O.attributes,z=0,et=F.getAttributes();for(let N in et)if(et[N].location>=0){let J=W[N];J===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let mt={};mt.attribute=J,J&&J.data&&(mt.data=J.data),G[N]=mt,z++}r.attributes=G,r.attributesNum=z,r.index=L}function _(){let C=r.newAttributes;for(let O=0,F=C.length;O<F;O++)C[O]=0}function m(C){g(C,0)}function g(C,O){let F=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;F[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),G[C]!==O&&(n.vertexAttribDivisor(C,O),G[C]=O)}function b(){let C=r.newAttributes,O=r.enabledAttributes;for(let F=0,L=O.length;F<L;F++)O[F]!==C[F]&&(n.disableVertexAttribArray(F),O[F]=0)}function E(C,O,F,L,G,W,z){z===!0?n.vertexAttribIPointer(C,O,F,G,W):n.vertexAttribPointer(C,O,F,L,G,W)}function w(C,O,F,L){_();let G=L.attributes,W=F.getAttributes(),z=O.defaultAttributeValues;for(let et in W){let N=W[et];if(N.location>=0){let Z=G[et];if(Z===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let J=Z.normalized,mt=Z.itemSize,Mt=t.get(Z);if(Mt===void 0)continue;let tt=Mt.buffer,rt=Mt.type,gt=Mt.bytesPerElement,_t=rt===n.INT||rt===n.UNSIGNED_INT||Z.gpuType===Ul;if(Z.isInterleavedBufferAttribute){let at=Z.data,Rt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Xt=Z.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Ut=0;Ut<N.locationSize;Ut++)g(N.location+Ut,at.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ut=0;Ut<N.locationSize;Ut++)m(N.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Ut=0;Ut<N.locationSize;Ut++)E(N.location+Ut,mt/N.locationSize,rt,J,Rt*gt,(Xt+mt/N.locationSize*Ut)*gt,_t)}else{if(Z.isInstancedBufferAttribute){for(let at=0;at<N.locationSize;at++)g(N.location+at,Z.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<N.locationSize;at++)m(N.location+at);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let at=0;at<N.locationSize;at++)E(N.location+at,mt/N.locationSize,rt,J,mt*gt,mt/N.locationSize*at*gt,_t)}}else if(z!==void 0){let J=z[et];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(N.location,J);break;case 3:n.vertexAttrib3fv(N.location,J);break;case 4:n.vertexAttrib4fv(N.location,J);break;default:n.vertexAttrib1fv(N.location,J)}}}}b()}function M(){I();for(let C in i){let O=i[C];for(let F in O){let L=O[F];for(let G in L){let W=L[G];for(let z in W)u(W[z].object),delete W[z];delete L[G]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;let O=i[C.id];for(let F in O){let L=O[F];for(let G in L){let W=L[G];for(let z in W)u(W[z].object),delete W[z];delete L[G]}}delete i[C.id]}function v(C){for(let O in i){let F=i[O];for(let L in F){let G=F[L];if(G[C.id]===void 0)continue;let W=G[C.id];for(let z in W)u(W[z].object),delete W[z];delete G[C.id]}}}function S(C){for(let O in i){let F=i[O],L=C.isInstancedMesh===!0?C.id:0,G=F[L];if(G!==void 0){for(let W in G){let z=G[W];for(let et in z)u(z[et].object),delete z[et];delete G[W]}delete F[L],Object.keys(F).length===0&&delete i[O]}}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function tv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ev(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==pi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Cn&&v!==ti&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:w,maxSamples:M,samples:y}}function nv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Di,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||i!==0||s;return s=d,i=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,f){let h=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||h===null||h.length===0||r&&!m)r?u(null):c();else{let b=r?0:i,E=b*4,w=g.clippingState||null;l.value=w,w=u(h,d,E,f);for(let M=0;M!==E;++M)w[M]=e[M];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,d,f,h){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,h!==!0||m===null){let g=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,w=f;E!==_;++E,w+=4)o.copy(p[E]).applyMatrix4(b,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var sa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:ar});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=vn),new qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Vf=256,iv=3,sv=20,dp=256,fp=16,rv=3,ov=new X,av=new He,yc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Ae(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ov}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,h=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(av));let m=new qr(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=h,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,du(t))}_fromTexture(t,e){t.mapping===cr||t.mapping===Jr?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wf(t,!1,!1),i=Math.log2(t)-iv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cr||t.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lv(),this._integrationMaterial=cv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-rv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Wf(n,t,e){return new sa(n,{minFilter:Oi,generateMipmaps:t,type:Ln,colorSpace:tr,depthBuffer:e})}function ra(n,t,e){return new rn({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Xn,blending:ar,depthTest:!1,depthWrite:!1})}function lv(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function cv(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function hv(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sv}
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
	`)}function Xf(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qf(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ll||f===Dl)if(t.has(d)){let h=t.get(d).texture;return a(h,d.mapping)}else{let h=d.image;if(h&&h.height>0){let _=new sa(h.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,h=f===Ll||f===Dl,_=f===cr||f===Jr;if(h||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new yc(n)),m=h?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return h&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new yc(n)),m=h?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Ll?d.mapping=cr:f===Dl&&(d.mapping=Jr),d}function l(d){let f=0,h=6;for(let _=0;_<h;_++)d[_]!==void 0&&f++;return f===h}function c(d){let f=d.target;f.removeEventListener("dispose",c);let h=t.get(f);h!==void 0&&(t.delete(f),h.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function dv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Mo("WebGLRenderer: "+i+" extension not supported."),s}}}function fv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let _=r.get(h);_&&(t.remove(_),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(h){let _=h.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function p(h){let _=h.index,m=h.attributes.position,g=0;if(m===void 0)return;let b=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?Do:Lo,w=new E(Math.ceil(b/3)*6,1),M=w.array;if(_!==null){let v=_.array;g=_.version;for(let S=0,I=0;S<b;S+=3){let T=v[S+0],C=v[S+1],O=v[S+2];M[I++]=T,M[I++]=C,M[I++]=C,M[I++]=O,M[I++]=O,M[I++]=T}}else{g=m.version;for(let v=0,S=0;v<b;v+=3){let I=v+0,T=v+1,C=v+2;M[S++]=I,M[S++]=T,M[S++]=T,M[S++]=C,M[S++]=C,M[S++]=I}}w.version=g;let y=r.get(h);y&&t.remove(y),r.set(h,w)}function d(h){let _=r.get(h);if(_){let m=h.index;m!==null&&_.version<m.version&&p(h)}else p(h);return r.get(h)}function f(){for(let h in s){let _=s[h].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function pv(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*o,f),e.update(d,i,f))}function u(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gv(n,t,e){let i=new WeakMap,s=new ln;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==p){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,h=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;f===!0&&(E=1),h===!0&&(E=2),_===!0&&(E=3);let w=a.attributes.position.count*E,M=1;w>t.maxTextureSize&&(M=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*M*4*p),v=new Po(y,w,M,p);v.type=ti,v.needsUpdate=!0;let S=E*4;for(let T=0;T<p;T++){let C=m[T],O=g[T],F=b[T],L=w*M*4*T;for(let G=0;G<C.count;G++){let W=G*S;f===!0&&(s.fromBufferAttribute(C,G),y[L+W+0]=s.x,y[L+W+1]=s.y,y[L+W+2]=s.z,y[L+W+3]=0),h===!0&&(s.fromBufferAttribute(O,G),y[L+W+4]=s.x,y[L+W+5]=s.y,y[L+W+6]=s.z,y[L+W+7]=0),_===!0&&(s.fromBufferAttribute(F,G),y[L+W+8]=s.x,y[L+W+9]=s.y,y[L+W+10]=s.z,y[L+W+11]=F.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new Bt(w,M)},i.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let h=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function xv(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var vv={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function _v(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ye;u.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let p=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(u,p),f=new Xr(-1,1,1,-1,0,1),h=null,_=null,m=!1,g,b=null,E=[],w=!1;this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),l!==null&&l.setSize(M,y);for(let v=0;v<E.length;v++){let S=E[v];S.setSize&&S.setSize(M,y)}},this.setEffects=function(M){E=M,w=E.length>0&&E[0].isRenderPass===!0;let y=o.width,v=o.height;E.length>0&&a===null&&(a=new _n(y,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new _n(y,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Fi(y,v),r===!0&&(c.format=xs,c.type=hr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<E.length;I++){let T=E[I];T.setSize&&T.setSize(y,v),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===$i&&E.length===0)return!1;if(b=y,y!==null){let v=y.width,S=y.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return w===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=$i,!0},this.hasRenderPass=function(){return w},this.end=function(M,y){M.toneMapping=g,m=!0;let v=o,S=a;for(let I=0;I<E.length;I++){let T=E[I];T.enabled!==!1&&(T.render(M,S,v,y),T.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(h!==M.outputColorSpace||_!==M.toneMapping){h=M.outputColorSpace,_=M.toneMapping,p.defines={},Oe.getTransfer(h)===je&&(p.defines.SRGB_TRANSFER="");let I=vv[_];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(b),M.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var pp=new Kn,mp=new Fi(1,1),gp=new Fo(1),xp=new Po,vp=new kr,_p=new Uo,Yf=[],Zf=[],Jf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bc(n,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Kf.set(i),n.uniformMatrix2fv(this.addr,!1,Kf),Tn(e,i)}}function Ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),Tn(e,i)}}function Tv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),Tn(e,i)}}function Av(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function Iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function Sc(n){return n.version===0&&(n.compareFunction=lu,n.needsUpdate=!0),n}function Uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Sc(mp):r=pp,e.setTexture2D(t||r,s)}function Fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vp,s)}function Ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Sc(gp):r=_p,e.setTextureCube(t||r,s)}function Bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xp,s)}function kv(n){switch(n){case 5126:return yv;case 35664:return Mv;case 35665:return bv;case 35666:return Sv;case 35674:return wv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function zv(n,t){n.uniform1fv(this.addr,t)}function Hv(n,t){let e=jr(t,this.size,2);n.uniform2fv(this.addr,e)}function Gv(n,t){let e=jr(t,this.size,3);n.uniform3fv(this.addr,e)}function Vv(n,t){let e=jr(t,this.size,4);n.uniform4fv(this.addr,e)}function Wv(n,t){let e=jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xv(n,t){let e=jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qv(n,t){let e=jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Yv(n,t){n.uniform1iv(this.addr,t)}function Zv(n,t){n.uniform2iv(this.addr,t)}function Jv(n,t){n.uniform3iv(this.addr,t)}function $v(n,t){n.uniform4iv(this.addr,t)}function Kv(n,t){n.uniform1uiv(this.addr,t)}function jv(n,t){n.uniform2uiv(this.addr,t)}function Qv(n,t){n.uniform3uiv(this.addr,t)}function t2(n,t){n.uniform4uiv(this.addr,t)}function e2(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Sc(mp):o=pp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function n2(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vp,r[o])}function i2(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Sc(gp):o=_p;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function s2(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xp,r[o])}function r2(n){switch(n){case 5126:return zv;case 35664:return Hv;case 35665:return Gv;case 35666:return Vv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return jv;case 36295:return Qv;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}var Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}},Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r2(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},wu=/(\w+)(\])?(\[|\.)?/g;function jf(n,t){n.seq.push(t),n.map[t.id]=t}function o2(n,t,e){let i=n.name,s=i.length;for(wu.lastIndex=0;;){let r=wu.exec(i),o=wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jf(e,c===void 0?new Tu(a,n,t):new Au(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Ru(a),jf(e,p)),e=p}}}var Kr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);o2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Qf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var a2=37297,l2=0;function c2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var tp=new Se;function h2(n){Oe._getMatrix(tp,Oe.workingColorSpace,n);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c2(n.getShaderSource(t),a)}else return r}function u2(n,t){let e=h2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d2={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Zh]:"ACESFilmic",[$h]:"AgX",[Kh]:"Neutral",[Jh]:"Custom"};function f2(n,t){let e=d2[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new X;function p2(){Oe.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function g2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function x2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ia(n){return n!==""}function np(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ip(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(n){return n.replace(v2,_2)}function _2(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(y2,M2)}function M2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var b2={[Zo]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function S2(n){return b2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w2={[Jr]:"ENVMAP_MODE_REFRACTION"};function E2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":w2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T2={[Wh]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function A2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":T2[n.combine]||"ENVMAP_BLENDING_NONE"}function R2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=S2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=E2(e),p=A2(e),d=m2(e),f=g2(r),h=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(_=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Ie.tonemapping_pars_fragment:"",e.toneMapping!==$i?f2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,u2("linearToOutputTexel",e.outputColorSpace),p2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=Cu(o),o=np(o,e),o=ip(o,e),a=Cu(a),a=np(a,e),a=ip(a,e),o=sp(o),a=sp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+_+o,E=g+m+a,w=Qf(s,s.VERTEX_SHADER,b),M=Qf(s,s.FRAGMENT_SHADER,E);s.attachShader(h,w),s.attachShader(h,M),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function y(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(h)||"",O=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(M)||"",L=C.trim(),G=O.trim(),W=F.trim(),z=!0,et=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,h,w,M);else{let N=ep(s,w,"vertex"),Z=ep(s,M,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+N+`
`+Z)}else L!==""?fe("WebGLProgram: Program Info Log:",L):(G===""||W==="")&&(et=!1);et&&(T.diagnostics={runnable:z,programLog:L,vertexShader:{log:G,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(w),s.deleteShader(M),v=new Kr(s,h),S=x2(s,h)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(h,a2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l2++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=w,this.fragmentShader=M,this}var C2=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Iu(t),e.set(t,i)),i}},Iu=class{constructor(t){this.id=C2++,this.code=t,this.usedTimes=0}};function P2(n){return n===Hs||n===ta||n===ea}function I2(n,t,e,i,s,r){let o=new Io,a=new Pu,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,S,I,T,C,O){let F=T.fog,L=C.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||G,W),et=d[v.type],N=i.precision;v.precision!==null&&(N=i.getMaxPrecision(v.precision),N!==v.precision&&fe("WebGLProgram.getParameters:",v.precision,"not supported, using",N,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=Z!==void 0?Z.length:0,mt=0;L.morphAttributes.position!==void 0&&(mt=1),L.morphAttributes.normal!==void 0&&(mt=2),L.morphAttributes.color!==void 0&&(mt=3);let Mt,tt,rt,gt;if(et){let Yt=ji[et];Mt=Yt.vertexShader,tt=Yt.fragmentShader}else{Mt=v.vertexShader,tt=v.fragmentShader;let Yt=a.getVertexShaderStage(v),Xe=a.getFragmentShaderStage(v);a.update(v,Yt,Xe),rt=Yt.id,gt=Xe.id}let _t=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),Rt=C.isInstancedMesh===!0,Xt=C.isBatchedMesh===!0,Ut=!!v.map,ie=!!v.matcap,ae=!!z,ft=ae&&z.isPMREMTexture===!0,St=!!v.aoMap,wt=!!v.lightMap,Vt=!!v.bumpMap&&v.wireframe===!1,Ht=!!v.normalMap,me=!!v.displacementMap,se=!!v.emissiveMap,Re=!!v.metalnessMap,Ce=!!v.roughnessMap,Ue=v.anisotropy>0,K=v.clearcoat>0,on=v.diffuseRoughness>0,_e=v.dispersion>0,Fe=v.retroreflectivity>0,Pt=v.iridescence>0,an=v.sheen>0,he=v.transmission>0,de=Ue&&!!v.anisotropyMap,U=K&&!!v.clearcoatMap,R=K&&!!v.clearcoatNormalMap,it=K&&!!v.clearcoatRoughnessMap,Et=on&&!!v.diffuseRoughnessMap,yt=Pt&&!!v.iridescenceMap,Dt=Pt&&!!v.iridescenceThicknessMap,Wt=an&&!!v.sheenColorMap,pt=an&&!!v.sheenRoughnessMap,xt=!!v.specularMap,kt=!!v.specularColorMap,Y=!!v.specularIntensityMap,vt=he&&!!v.transmissionMap,ut=he&&!!v.thicknessMap,Ft=!!v.gradientMap,It=!!v.alphaMap,Nt=v.alphaTest>0,Qt=!!v.alphaHash,we=!!v.extensions,Tt=$i;v.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let Zt=ft?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ye={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Mt,fragmentShader:tt,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:N,batching:Xt,batchingColor:Xt&&C._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&C.instanceColor!==null,instancingMorph:Rt&&C.morphTexture!==null,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:ie,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:ft,envMapMaxLod:ft?Zt.length-1:null,envMapSize:ft?Zt[0].width:null,aoMap:St,lightMap:wt,bumpMap:Vt,normalMap:Ht,displacementMap:me,emissiveMap:se,normalMapObjectSpace:Ht&&v.normalMapType===Mf,normalMapTangentSpace:Ht&&v.normalMapType===ru,packedNormalMap:Ht&&v.normalMapType===ru&&P2(v.normalMap.format),metalnessMap:Re,roughnessMap:Ce,anisotropy:Ue,anisotropyMap:de,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:it,diffuseRoughness:on,diffuseRoughnessMap:Et,dispersion:_e,retroreflection:Fe,iridescence:Pt,iridescenceMap:yt,iridescenceThicknessMap:Dt,sheen:an,sheenColorMap:Wt,sheenRoughnessMap:pt,specularMap:xt,specularColorMap:kt,specularIntensityMap:Y,transmission:he,transmissionMap:vt,thicknessMap:ut,gradientMap:Ft,opaque:v.transparent===!1&&v.blending===Zr&&v.alphaToCoverage===!1,alphaMap:It,alphaTest:Nt,alphaHash:Qt,combine:v.combine,mapUv:Ut&&f(v.map.channel),aoMapUv:St&&f(v.aoMap.channel),lightMapUv:wt&&f(v.lightMap.channel),bumpMapUv:Vt&&f(v.bumpMap.channel),normalMapUv:Ht&&f(v.normalMap.channel),displacementMapUv:me&&f(v.displacementMap.channel),emissiveMapUv:se&&f(v.emissiveMap.channel),metalnessMapUv:Re&&f(v.metalnessMap.channel),roughnessMapUv:Ce&&f(v.roughnessMap.channel),anisotropyMapUv:de&&f(v.anisotropyMap.channel),clearcoatMapUv:U&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&f(v.sheenRoughnessMap.channel),specularMapUv:xt&&f(v.specularMap.channel),specularColorMapUv:kt&&f(v.specularColorMap.channel),specularIntensityMapUv:Y&&f(v.specularIntensityMap.channel),transmissionMapUv:vt&&f(v.transmissionMap.channel),thicknessMapUv:ut&&f(v.thicknessMap.channel),alphaMapUv:It&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ht||Ue),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ut||It),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ht===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:at,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&Oe.getTransfer(v.map.colorSpace)===je,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(v.emissiveMap.colorSpace)===je,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===Xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let S=d[v.type],I;if(S){let T=ji[S];I=zf.clone(T.uniforms)}else I=v.uniforms;return I}function E(v,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new R2(n,S,v,s),c.push(I),u.set(S,I)),I}function w(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function y(){a.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:b,acquireProgram:E,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:y}}function L2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function D2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ap(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,h,_,m,g){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:h,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=h,b.materialVariant=o(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=g),t++,b}function l(d,f,h,_,m,g,b){b.reversedDepth===!0&&(m=-m);let E=a(d,f,h,_,m,g);h.transmission>0?i.push(E):h.transparent===!0?s.push(E):e.push(E)}function c(d,f,h,_,m,g){let b=a(d,f,h,_,m,g);h.transmission>0?i.unshift(b):h.transparent===!0?s.unshift(b):e.unshift(b)}function u(d,f){e.length>1&&e.sort(d||D2),i.length>1&&i.sort(f||op),s.length>1&&s.sort(f||op)}function p(){for(let d=t,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function N2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ap,n.set(i,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function U2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new He};break;case"SpotLight":e={position:new X,direction:new X,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new He,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new He,groundColor:new He};break;case"RectAreaLight":e={color:new He,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function F2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var O2=0;function B2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function k2(n){let t=new U2,e=F2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new be,o=new be;function a(c){let u=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,h=0,_=0,m=0,g=0,b=0,E=0,w=0,M=0,y=0,v=0,S=0,I=0,T=0;c.sort(B2);for(let O=0,F=c.length;O<F;O++){let L=c[O],G=L.color,W=L.intensity,z=L.distance,et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hs?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*W,p+=G.g*W,d+=G.b*W;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],W);T++}else if(L.isSunLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,J=e.get(L);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[h]=J,i.sunShadowMap[h]=et;let mt=Z.getViewportCount();for(let Mt=0;Mt<mt;Mt++)i.sunShadowMatrix[_+Mt]=Z.getMatrix(Mt),i.sunShadowCascade[_+Mt]=Z._cascadeData[Mt];_+=mt,h++}i.sun[f]=N,f++}else if(L.isDirectionalLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,J=e.get(L);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=et,i.directionalShadowMatrix[m]=L.shadow.matrix,M++}i.directional[m]=N,m++}else if(L.isSpotLight){let N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(G).multiplyScalar(W),N.distance=z,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[b]=N;let Z=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,Z.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[b]=Z.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,i.spotShadow[b]=J,i.spotShadowMap[b]=et,v++}b++}else if(L.isRectAreaLight){let N=t.get(L);N.color.copy(G).multiplyScalar(W),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=N,E++}else if(L.isPointLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let Z=L.shadow,J=e.get(L);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=N,g++}else if(L.isHemisphereLight){let N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(W),N.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[w]=N,w++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==E||C.hemiLength!==w||C.numSunShadows!==h||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=E,i.point.length=g,i.hemi.length=w,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=T,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=b,C.rectAreaLength=E,C.hemiLength=w,C.numSunShadows=h,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=T,i.version=O2++)}function l(c,u){let p=0,d=0,f=0,h=0,_=0,m=0,g=u.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let w=c[b];if(w.isSunLight){let M=i.sun[p];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(w.isSpotLight){let M=i.spot[h];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(w.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function lp(n){let t=new k2(n),e=[],i=[],s=[];function r(p){u.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function z2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lp(n),t.set(s,[a])):r>=o.length?(a=new lp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G2=`uniform sampler2D shadow_pass;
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
}`,V2=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],W2=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],cp=new be,na=new X,Eu=new X;function X2(n,t,e){let i=new nr,s=new Bt,r=new Bt,o=new ln,a=new vl,l=new _l,c={},u=e.maxTextureSize,p={[ks]:Xn,[Xn]:ks,[In]:In},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:H2,fragmentShader:G2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let h=new Ye;h.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(h,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let g=this.type;this.render=function(y,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Kd&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zo);let I=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ar),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=g!==this.type;F&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=y.length;L<G;L++){let W=y[L],z=W.shadow;if(z===void 0){fe("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();s.multiply(et),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,z.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=N,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Yr){if(W.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:Hs,type:Ln,minFilter:vn,magFilter:vn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Fi(s.x,s.y,ti),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ms,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn}else W.isPointLight?(z.map=new sa(s.x),z.map.depthTexture=new Fo(s.x,Bi)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new Fi(s.x,s.y,Bi)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ms,this.type===Zo?(z.map.depthTexture.compareFunction=N?au:ou,z.map.depthTexture.minFilter=vn,z.map.depthTexture.magFilter=vn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,S);let J=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let mt=0;mt<Z;mt++){let Mt=z.getCamera(mt);if(W.isPointLight){let tt=z.camera,rt=z.matrix,gt=W.distance||tt.far;gt!==tt.far&&(tt.far=gt,tt.updateProjectionMatrix()),na.setFromMatrixPosition(W.matrixWorld),tt.position.copy(na),Eu.copy(tt.position),Eu.add(V2[mt]),tt.up.copy(W2[mt]),tt.lookAt(Eu),tt.updateMatrixWorld(),rt.makeTranslation(-na.x,-na.y,-na.z),cp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(cp,tt.coordinateSystem,tt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,mt),n.clear();else{mt===0&&(n.setRenderTarget(z.map),n.clear());let tt=z.getViewport(mt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(o)}i=z.getFrustum(mt),w(v,S,Mt,W,J,this.type)}z.isPointLightShadow!==!0&&this.type===Yr&&b(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,T,C)};function b(y,v){let S=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new _n(s.x,s.y,{format:Hs,type:Ln}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(v,null,S,f,_,null)}function E(y,v,S,I){let T=null,C=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=T.uuid,F=v.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let G=L[F];G===void 0&&(G=T.clone(),L[F]=G,v.addEventListener("dispose",M)),T=G}if(T.visible=v.visible,T.wireframe=v.wireframe,I===Yr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:p[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=n.properties.get(T);O.light=S}return T}function w(y,v,S,I,T,C){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Yr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let L=t.update(y),G=y.material;if(Array.isArray(G)){let W=L.groups;for(let z=0,et=W.length;z<et;z++){let N=W[z],Z=G[N.materialIndex];if(Z&&Z.visible){let J=E(y,Z,I,C);y.onBeforeShadow(n,y,v,S,L,J,N),n.renderBufferDirect(S,null,L,J,y,N),y.onAfterShadow(n,y,v,S,L,J,N)}}}else if(G.visible){let W=E(y,G,I,C);y.onBeforeShadow(n,y,v,S,L,W,null),n.renderBufferDirect(S,null,L,W,y,null),y.onAfterShadow(n,y,v,S,L,W,null)}}let F=y.children;for(let L=0,G=F.length;L<G;L++)w(F[L],v,S,I,T,C)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let I=c[S],T=y.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function q2(n,t){function e(){let Y=!1,vt=new ln,ut=null,Ft=new ln(0,0,0,0);return{setMask:function(It){ut!==It&&!Y&&(n.colorMask(It,It,It,It),ut=It)},setLocked:function(It){Y=It},setClear:function(It,Nt,Qt,we,Tt){Tt===!0&&(It*=we,Nt*=we,Qt*=we),vt.set(It,Nt,Qt,we),Ft.equals(vt)===!1&&(n.clearColor(It,Nt,Qt,we),Ft.copy(vt))},reset:function(){Y=!1,ut=null,Ft.set(-1,0,0,0)}}}function i(){let Y=!1,vt=!1,ut=null,Ft=null,It=null;return{setReversed:function(Nt){if(vt!==Nt){let Qt=t.get("EXT_clip_control");Nt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),vt=Nt;let we=It;It=null,this.setClear(we)}},getReversed:function(){return vt},setTest:function(Nt){Nt?at(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(Nt){ut!==Nt&&!Y&&(n.depthMask(Nt),ut=Nt)},setFunc:function(Nt){if(vt&&(Nt=Lf[Nt]),Ft!==Nt){switch(Nt){case ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case nl:n.depthFunc(n.GEQUAL);break;case il:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=Nt}},setLocked:function(Nt){Y=Nt},setClear:function(Nt){It!==Nt&&(It=Nt,vt&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){Y=!1,ut=null,Ft=null,It=null,vt=!1}}}function s(){let Y=!1,vt=null,ut=null,Ft=null,It=null,Nt=null,Qt=null,we=null,Tt=null;return{setTest:function(Zt){Y||(Zt?at(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(Zt){vt!==Zt&&!Y&&(n.stencilMask(Zt),vt=Zt)},setFunc:function(Zt,ye,Yt){(ut!==Zt||Ft!==ye||It!==Yt)&&(n.stencilFunc(Zt,ye,Yt),ut=Zt,Ft=ye,It=Yt)},setOp:function(Zt,ye,Yt){(Nt!==Zt||Qt!==ye||we!==Yt)&&(n.stencilOp(Zt,ye,Yt),Nt=Zt,Qt=ye,we=Yt)},setLocked:function(Zt){Y=Zt},setClear:function(Zt){Tt!==Zt&&(n.clearStencil(Zt),Tt=Zt)},reset:function(){Y=!1,vt=null,ut=null,Ft=null,It=null,Nt=null,Qt=null,we=null,Tt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},p={},d={},f=new WeakMap,h=[],_=null,m=!1,g=null,b=null,E=null,w=null,M=null,y=null,v=null,S=new He(0,0,0),I=0,T=!1,C=null,O=null,F=null,L=null,G=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,et=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=et>=1):N.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=et>=2);let Z=null,J={},mt=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),tt=new ln().fromArray(mt),rt=new ln().fromArray(Mt);function gt(Y,vt,ut,Ft){let It=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(Y,Nt),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<ut;Qt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(vt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Nt}let _t={};_t[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Nr),Vt(!1),Ht(Bh),at(n.CULL_FACE),St(ar);function at(Y){u[Y]!==!0&&(n.enable(Y),u[Y]=!0)}function Rt(Y){u[Y]!==!1&&(n.disable(Y),u[Y]=!1)}function Xt(Y,vt){return d[Y]!==vt?(n.bindFramebuffer(Y,vt),d[Y]=vt,Y===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),Y===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ut(Y,vt){let ut=h,Ft=!1;if(Y){ut=f.get(vt),ut===void 0&&(ut=[],f.set(vt,ut));let It=Y.textures;if(ut.length!==It.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,Qt=It.length;Nt<Qt;Nt++)ut[Nt]=n.COLOR_ATTACHMENT0+Nt;ut.length=It.length,Ft=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(ut)}function ie(Y){return _!==Y?(n.useProgram(Y),_=Y,!0):!1}let ae={[lr]:n.FUNC_ADD,[Qd]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};ae[ef]=n.MIN,ae[nf]=n.MAX;let ft={[sf]:n.ZERO,[rf]:n.ONE,[of]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[hf]:n.DST_COLOR,[lf]:n.DST_ALPHA,[af]:n.ONE_MINUS_SRC_COLOR,[Vh]:n.ONE_MINUS_SRC_ALPHA,[uf]:n.ONE_MINUS_DST_COLOR,[cf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function St(Y,vt,ut,Ft,It,Nt,Qt,we,Tt,Zt){if(Y===ar){m===!0&&(Rt(n.BLEND),m=!1);return}if(m===!1&&(at(n.BLEND),m=!0),Y!==jd){if(Y!==g||Zt!==T){if((b!==lr||M!==lr)&&(n.blendEquation(n.FUNC_ADD),b=lr,M=lr),Zt)switch(Y){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xe("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",Y);break}E=null,w=null,y=null,v=null,S.set(0,0,0),I=0,g=Y,T=Zt}return}It=It||vt,Nt=Nt||ut,Qt=Qt||Ft,(vt!==b||It!==M)&&(n.blendEquationSeparate(ae[vt],ae[It]),b=vt,M=It),(ut!==E||Ft!==w||Nt!==y||Qt!==v)&&(n.blendFuncSeparate(ft[ut],ft[Ft],ft[Nt],ft[Qt]),E=ut,w=Ft,y=Nt,v=Qt),(we.equals(S)===!1||Tt!==I)&&(n.blendColor(we.r,we.g,we.b,Tt),S.copy(we),I=Tt),g=Y,T=!1}function wt(Y,vt){Y.side===In?Rt(n.CULL_FACE):at(n.CULL_FACE);let ut=Y.side===Xn;vt&&(ut=!ut),Vt(ut),Y.blending===Zr&&Y.transparent===!1?St(ar):St(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ft=Y.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),se(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(Y){C!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),C=Y)}function Ht(Y){Y!==Jd?(at(n.CULL_FACE),Y!==O&&(Y===Bh?n.cullFace(n.BACK):Y===$d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),O=Y}function me(Y){Y!==F&&(z&&n.lineWidth(Y),F=Y)}function se(Y,vt,ut){Y?(at(n.POLYGON_OFFSET_FILL),(L!==vt||G!==ut)&&(L=vt,G=ut,o.getReversed()&&(vt=-vt,ut=-ut),n.polygonOffset(vt,ut))):Rt(n.POLYGON_OFFSET_FILL)}function Re(Y){Y?at(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function Ce(Y){Y===void 0&&(Y=n.TEXTURE0+W-1),Z!==Y&&(n.activeTexture(Y),Z=Y)}function Ue(Y,vt,ut){ut===void 0&&(Z===null?ut=n.TEXTURE0+W-1:ut=Z);let Ft=J[ut];Ft===void 0&&(Ft={type:void 0,texture:void 0},J[ut]=Ft),(Ft.type!==Y||Ft.texture!==vt)&&(Z!==ut&&(n.activeTexture(ut),Z=ut),n.bindTexture(Y,vt||_t[Y]),Ft.type=Y,Ft.texture=vt)}function K(){let Y=J[Z];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function on(){try{n.compressedTexImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function an(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function de(){try{n.texStorage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function U(){try{n.texStorage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function R(){try{n.texImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function it(){try{n.texImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function Et(Y){return p[Y]!==void 0?p[Y]:n.getParameter(Y)}function yt(Y,vt){p[Y]!==vt&&(n.pixelStorei(Y,vt),p[Y]=vt)}function Dt(Y){tt.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function Wt(Y){rt.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),rt.copy(Y))}function pt(Y,vt){let ut=c.get(vt);ut===void 0&&(ut=new WeakMap,c.set(vt,ut));let Ft=ut.get(Y);Ft===void 0&&(Ft=n.getUniformBlockIndex(vt,Y.name),n.uniformBlockBinding(vt,Ft,Ft),ut.set(Y,Ft))}function xt(Y,vt,ut){let It=c.get(vt).get(Y);l[It]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,ut),l[It]=ut)}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},Z=null,J={},d={},l={},f=new WeakMap,h=[],_=null,m=!1,g=null,b=null,E=null,w=null,M=null,y=null,v=null,S=new He(0,0,0),I=0,T=!1,C=null,O=null,F=null,L=null,G=null,tt.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Rt,bindFramebuffer:Xt,drawBuffers:Ut,useProgram:ie,setBlending:St,setMaterial:wt,setFlipSided:Vt,setCullFace:Ht,setLineWidth:me,setPolygonOffset:se,setScissorTest:Re,activeTexture:Ce,bindTexture:Ue,unbindTexture:K,compressedTexImage2D:on,compressedTexImage3D:_e,texImage2D:R,texImage3D:it,pixelStorei:yt,getParameter:Et,updateUBOMapping:pt,uniformBlockBinding:xt,texStorage2D:de,texStorage3D:U,texSubImage2D:Fe,texSubImage3D:Pt,compressedTexSubImage2D:an,compressedTexSubImage3D:he,scissor:Dt,viewport:Wt,reset:kt}}function Y2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap,p=new Set,d,f=new WeakMap,h=new Set,_=new FinalizationRegistry(U=>h.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,R){return m?new OffscreenCanvas(U,R):Co("canvas")}function b(U,R,it){let Et=1,yt=de(U);if((yt.width>it||yt.height>it)&&(Et=it/Math.max(yt.width,yt.height)),Et<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Dt=Math.floor(Et*yt.width),Wt=Math.floor(Et*yt.height);d===void 0&&(d=g(Dt,Wt));let pt=R?g(Dt,Wt):d;return pt.width=Dt,pt.height=Wt,pt.getContext("2d").drawImage(U,0,0,Dt,Wt),fe("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Dt+"x"+Wt+")."),pt}else return"data"in U&&fe("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),U;return U}function E(U){return U.generateMipmaps}function w(U){n.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,R,it,Et,yt,Dt=!1){if(U!==null){if(n[U]!==void 0)return n[U];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Wt;Et&&(Wt=t.get("EXT_texture_norm16"),Wt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=R;if(R===n.RED&&(it===n.FLOAT&&(pt=n.R32F),it===n.HALF_FLOAT&&(pt=n.R16F),it===n.UNSIGNED_BYTE&&(pt=n.R8),it===n.UNSIGNED_SHORT&&Wt&&(pt=Wt.R16_EXT),it===n.SHORT&&Wt&&(pt=Wt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.R8UI),it===n.UNSIGNED_SHORT&&(pt=n.R16UI),it===n.UNSIGNED_INT&&(pt=n.R32UI),it===n.BYTE&&(pt=n.R8I),it===n.SHORT&&(pt=n.R16I),it===n.INT&&(pt=n.R32I)),R===n.RG&&(it===n.FLOAT&&(pt=n.RG32F),it===n.HALF_FLOAT&&(pt=n.RG16F),it===n.UNSIGNED_BYTE&&(pt=n.RG8),it===n.UNSIGNED_SHORT&&Wt&&(pt=Wt.RG16_EXT),it===n.SHORT&&Wt&&(pt=Wt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.RG8UI),it===n.UNSIGNED_SHORT&&(pt=n.RG16UI),it===n.UNSIGNED_INT&&(pt=n.RG32UI),it===n.BYTE&&(pt=n.RG8I),it===n.SHORT&&(pt=n.RG16I),it===n.INT&&(pt=n.RG32I)),R===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),it===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),it===n.UNSIGNED_INT&&(pt=n.RGB32UI),it===n.BYTE&&(pt=n.RGB8I),it===n.SHORT&&(pt=n.RGB16I),it===n.INT&&(pt=n.RGB32I)),R===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),it===n.UNSIGNED_INT&&(pt=n.RGBA32UI),it===n.BYTE&&(pt=n.RGBA8I),it===n.SHORT&&(pt=n.RGBA16I),it===n.INT&&(pt=n.RGBA32I)),R===n.RGB&&(it===n.UNSIGNED_SHORT&&Wt&&(pt=Wt.RGB16_EXT),it===n.SHORT&&Wt&&(pt=Wt.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),R===n.RGBA){let xt=Dt?Ao:Oe.getTransfer(yt);it===n.FLOAT&&(pt=n.RGBA32F),it===n.HALF_FLOAT&&(pt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(pt=xt===je?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&Wt&&(pt=Wt.RGBA16_EXT),it===n.SHORT&&Wt&&(pt=Wt.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(U,R){let it;return U?R===null||R===Bi||R===hr?it=n.DEPTH24_STENCIL8:R===ti?it=n.DEPTH32F_STENCIL8:R===$r&&(it=n.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bi||R===hr?it=n.DEPTH_COMPONENT24:R===ti?it=n.DEPTH_COMPONENT32F:R===$r&&(it=n.DEPTH_COMPONENT16),it}function S(U,R){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==cn&&U.minFilter!==vn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function I(U){let R=new WeakRef(U);i.get(U).__ref=R,h.add(R),_.register(U,R,R)}function T(U){let R=i.get(U).__ref;R!==void 0&&(h.delete(R),_.unregister(R))}function C(U){F(U.target)}function O(U){L(U.target)}function F(U){U.removeEventListener("dispose",C),T(U),W(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&p.delete(U)}function L(U){U.removeEventListener("dispose",O),T(U),et(U)}function G(){for(let U of h){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):F(R))}h.clear(),p.clear()}function W(U){let R=i.get(U);if(R.__webglInit===void 0)return;let it=U.source,Et=f.get(it);if(Et){let yt=Et[R.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&z(U),Object.keys(Et).length===0&&f.delete(it)}i.remove(U)}function z(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let it=U.source,Et=f.get(it);delete Et[R.__cacheKey],o.memory.textures--}function et(U){let R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let it=U.depthTexture;if(it&&it.renderTarget===U&&F(it),U.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(R.__webglFramebuffer[yt]))for(let Dt=0;Dt<R.__webglFramebuffer[yt].length;Dt++)n.deleteFramebuffer(R.__webglFramebuffer[yt][Dt]);else n.deleteFramebuffer(R.__webglFramebuffer[yt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[yt])}else{if(Array.isArray(R.__webglFramebuffer))for(let yt=0;yt<R.__webglFramebuffer.length;yt++)n.deleteFramebuffer(R.__webglFramebuffer[yt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let yt=0;yt<R.__webglColorRenderbuffer.length;yt++)R.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[yt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Et=U.textures;for(let yt=0,Dt=Et.length;yt<Dt;yt++){let Wt=i.get(Et[yt]);Wt.__webglTexture&&(n.deleteTexture(Wt.__webglTexture),o.memory.textures--),i.remove(Et[yt])}i.remove(U)}let N=0;function Z(){N=0}function J(){return N}function mt(U){N=U}function Mt(){let U=N;return U>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function tt(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function rt(U,R){let it=i.get(U);if(U.isVideoTexture&&an(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&it.__version!==U.version){let Et=U.image;if(Et===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(it,U,R);return}}else U.isExternalTexture&&(it.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+R)}function gt(U,R){let it=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){wt(it,U,R);return}else U.isExternalTexture&&(it.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+R)}function _t(U,R){let it=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){wt(it,U,R);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+R)}function at(U,R){let it=i.get(U);if(U.version>0&&it.__version!==U.version){Vt(it,U,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+R)}let Rt={[Ur]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},Xt={[cn]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Nl]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},Ut={[Sf]:n.NEVER,[lu]:n.ALWAYS,[wf]:n.LESS,[ou]:n.LEQUAL,[Ef]:n.EQUAL,[au]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function ie(U,R){if(R.type===ti&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===vn||R.magFilter===Nl||R.magFilter===Jo||R.magFilter===Oi||R.minFilter===vn||R.minFilter===Nl||R.minFilter===Jo||R.minFilter===Oi)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Rt[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Rt[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Rt[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Xt[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Xt[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ut[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===cn||R.minFilter!==Jo&&R.minFilter!==Oi||R.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ae(U,R){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",C),I(R));let Et=R.source,yt=f.get(Et);yt===void 0&&(yt={},f.set(Et,yt));let Dt=tt(R);if(Dt!==U.__cacheKey){yt[Dt]===void 0&&(yt[Dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),yt[Dt].usedTimes++;let Wt=yt[U.__cacheKey];Wt!==void 0&&(yt[U.__cacheKey].usedTimes--,Wt.usedTimes===0&&z(R)),U.__cacheKey=Dt,U.__webglTexture=yt[Dt].texture}return it}function ft(U,R,it){return Math.floor(Math.floor(U/it)/R)}function St(U,R,it,Et){let Dt=U.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,it,Et,R.data);else{Dt.sort((Y,vt)=>Y.start-vt.start);let Wt=0;for(let Y=1;Y<Dt.length;Y++){let vt=Dt[Wt],ut=Dt[Y],Ft=vt.start+vt.count,It=ft(ut.start,R.width,4),Nt=ft(vt.start,R.width,4);ut.start<=Ft+1&&It===Nt&&ft(ut.start+ut.count-1,R.width,4)===It?vt.count=Math.max(vt.count,ut.start+ut.count-vt.start):(++Wt,Dt[Wt]=ut)}Dt.length=Wt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),kt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Y=0,vt=Dt.length;Y<vt;Y++){let ut=Dt[Y],Ft=Math.floor(ut.start/4),It=Math.ceil(ut.count/4),Nt=Ft%R.width,Qt=Math.floor(Ft/R.width),we=It,Tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(n.TEXTURE_2D,0,Nt,Qt,we,Tt,it,Et,R.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt)}}function wt(U,R,it){let Et=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Et=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Et=n.TEXTURE_3D);let yt=ae(U,R),Dt=R.source;e.bindTexture(Et,U.__webglTexture,n.TEXTURE0+it);let Wt=i.get(Dt);if(Dt.version!==Wt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Tt=Oe.getPrimaries(Oe.workingColorSpace),Zt=R.colorSpace===vs?null:Oe.getPrimaries(R.colorSpace),ye=R.colorSpace===vs||Tt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let xt=b(R.image,!1,s.maxTextureSize);xt=he(R,xt);let kt=r.convert(R.format,R.colorSpace),Y=r.convert(R.type),vt=y(R.internalFormat,kt,Y,R.normalized,R.colorSpace,R.isVideoTexture);ie(Et,R);let ut,Ft=R.mipmaps,It=R.isVideoTexture!==!0,Nt=Wt.__version===void 0||yt===!0,Qt=Dt.dataReady,we=S(R,xt);if(R.isDepthTexture)vt=v(R.format===xs,R.type),Nt&&(It?e.texStorage2D(n.TEXTURE_2D,1,vt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,vt,xt.width,xt.height,0,kt,Y,null));else if(R.isDataTexture)if(Ft.length>0){It&&Nt&&e.texStorage2D(n.TEXTURE_2D,we,vt,Ft[0].width,Ft[0].height);for(let Tt=0,Zt=Ft.length;Tt<Zt;Tt++)ut=Ft[Tt],It?Qt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,ut.width,ut.height,kt,Y,ut.data):e.texImage2D(n.TEXTURE_2D,Tt,vt,ut.width,ut.height,0,kt,Y,ut.data);R.generateMipmaps=!1}else It?(Nt&&e.texStorage2D(n.TEXTURE_2D,we,vt,xt.width,xt.height),Qt&&St(R,xt,kt,Y)):e.texImage2D(n.TEXTURE_2D,0,vt,xt.width,xt.height,0,kt,Y,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){It&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,we,vt,Ft[0].width,Ft[0].height,xt.depth);for(let Tt=0,Zt=Ft.length;Tt<Zt;Tt++)if(ut=Ft[Tt],R.format!==pi)if(kt!==null)if(It){if(Qt)if(R.layerUpdates.size>0){let ye=vu(ut.width,ut.height,R.format,R.type);for(let Yt of R.layerUpdates){let Xe=ut.data.subarray(Yt*ye/ut.data.BYTES_PER_ELEMENT,(Yt+1)*ye/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,Yt,ut.width,ut.height,1,kt,Xe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,ut.width,ut.height,xt.depth,kt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,vt,ut.width,ut.height,xt.depth,0,ut.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,ut.width,ut.height,xt.depth,kt,Y,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,vt,ut.width,ut.height,xt.depth,0,kt,Y,ut.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{It&&Nt&&e.texStorage2D(n.TEXTURE_2D,we,vt,Ft[0].width,Ft[0].height);for(let Tt=0,Zt=Ft.length;Tt<Zt;Tt++)ut=Ft[Tt],R.format!==pi?kt!==null?It?Qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,ut.width,ut.height,kt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,vt,ut.width,ut.height,0,ut.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Qt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,ut.width,ut.height,kt,Y,ut.data):e.texImage2D(n.TEXTURE_2D,Tt,vt,ut.width,ut.height,0,kt,Y,ut.data)}else if(R.isDataArrayTexture)if(It){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,we,vt,xt.width,xt.height,xt.depth),Qt)if(R.layerUpdates.size>0){let Tt=vu(xt.width,xt.height,R.format,R.type);for(let Zt of R.layerUpdates){let ye=xt.data.subarray(Zt*Tt/xt.data.BYTES_PER_ELEMENT,(Zt+1)*Tt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,xt.width,xt.height,1,kt,Y,ye)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,kt,Y,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,xt.width,xt.height,xt.depth,0,kt,Y,xt.data);else if(R.isData3DTexture)It?(Nt&&e.texStorage3D(n.TEXTURE_3D,we,vt,xt.width,xt.height,xt.depth),Qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,kt,Y,xt.data)):e.texImage3D(n.TEXTURE_3D,0,vt,xt.width,xt.height,xt.depth,0,kt,Y,xt.data);else if(R.isFramebufferTexture){if(Nt)if(It)e.texStorage2D(n.TEXTURE_2D,we,vt,xt.width,xt.height);else{let Tt=xt.width,Zt=xt.height;for(let ye=0;ye<we;ye++)e.texImage2D(n.TEXTURE_2D,ye,vt,Tt,Zt,0,kt,Y,null),Tt>>=1,Zt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Tt=n.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),xt.parentNode!==Tt){Tt.appendChild(xt),p.add(R),Tt.onpaint=Zt=>{let ye=Zt.changedElements;for(let Yt of p)ye.includes(Yt.image)&&(Yt.needsUpdate=!0)},Tt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let ye=n.RGBA,Yt=n.RGBA,Xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,Yt,Xe,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(It&&Nt){let Tt=de(Ft[0]);e.texStorage2D(n.TEXTURE_2D,we,vt,Tt.width,Tt.height)}for(let Tt=0,Zt=Ft.length;Tt<Zt;Tt++)ut=Ft[Tt],It?Qt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,kt,Y,ut):e.texImage2D(n.TEXTURE_2D,Tt,vt,kt,Y,ut);R.generateMipmaps=!1}else if(It){if(Nt){let Tt=de(xt);e.texStorage2D(n.TEXTURE_2D,we,vt,Tt.width,Tt.height)}Qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,Y,xt)}else e.texImage2D(n.TEXTURE_2D,0,vt,kt,Y,xt);E(R)&&R.mipmapsAutoUpdate===!0&&w(Et),Wt.__version=Dt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Vt(U,R,it){if(R.image.length!==6)return;let Et=ae(U,R),yt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+it);let Dt=i.get(yt);if(yt.version!==Dt.__version||Et===!0){e.activeTexture(n.TEXTURE0+it);let Wt=Oe.getPrimaries(Oe.workingColorSpace),pt=R.colorSpace===vs?null:Oe.getPrimaries(R.colorSpace),xt=R.colorSpace===vs||Wt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let kt=R.isCompressedTexture||R.image[0].isCompressedTexture,Y=R.image[0]&&R.image[0].isDataTexture,vt=[];for(let Yt=0;Yt<6;Yt++)!kt&&!Y?vt[Yt]=b(R.image[Yt],!0,s.maxCubemapSize):vt[Yt]=Y?R.image[Yt].image:R.image[Yt],vt[Yt]=he(R,vt[Yt]);let ut=vt[0],Ft=r.convert(R.format,R.colorSpace),It=r.convert(R.type),Nt=y(R.internalFormat,Ft,It,R.normalized,R.colorSpace),Qt=R.isVideoTexture!==!0,we=Dt.__version===void 0||Et===!0,Tt=yt.dataReady,Zt=S(R,ut);ie(n.TEXTURE_CUBE_MAP,R);let ye;if(R.isDepthTexture){if(Nt=v(R.format===xs,R.type),we)if(Qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,ut.width,ut.height);else for(let Yt=0;Yt<6;Yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Nt,ut.width,ut.height,0,Ft,It,null)}else if(kt){Qt&&we&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Nt,ut.width,ut.height);for(let Yt=0;Yt<6;Yt++){ye=vt[Yt].mipmaps;for(let Xe=0;Xe<ye.length;Xe++){let Je=ye[Xe];R.format!==pi?Ft!==null?Qt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe,0,0,Je.width,Je.height,Ft,Je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe,Nt,Je.width,Je.height,0,Je.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe,0,0,Je.width,Je.height,Ft,It,Je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe,Nt,Je.width,Je.height,0,Ft,It,Je.data)}}}else{if(ye=R.mipmaps,Qt&&we){ye.length>0&&Zt++;let Yt=de(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Nt,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(Y){Qt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,vt[Yt].width,vt[Yt].height,Ft,It,vt[Yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Nt,vt[Yt].width,vt[Yt].height,0,Ft,It,vt[Yt].data);for(let Xe=0;Xe<ye.length;Xe++){let Ri=ye[Xe].image[Yt].image;Qt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe+1,0,0,Ri.width,Ri.height,Ft,It,Ri.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe+1,Nt,Ri.width,Ri.height,0,Ft,It,Ri.data)}}else{Qt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,Ft,It,vt[Yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Nt,Ft,It,vt[Yt]);for(let Xe=0;Xe<ye.length;Xe++){let Je=ye[Xe];Qt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe+1,0,0,Ft,It,Je.image[Yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Xe+1,Nt,Ft,It,Je.image[Yt])}}}E(R)&&R.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Dt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ht(U,R,it,Et,yt,Dt){let Wt=r.convert(it.format,it.colorSpace),pt=r.convert(it.type),xt=y(it.internalFormat,Wt,pt,it.normalized,it.colorSpace),kt=i.get(R),Y=i.get(it);if(Y.__renderTarget=R,!kt.__hasExternalTextures){let vt=Math.max(1,R.width>>Dt),ut=Math.max(1,R.height>>Dt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Dt,xt,vt,ut,R.depth,0,Wt,pt,null):e.texImage2D(yt,Dt,xt,vt,ut,0,Wt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,yt,Y.__webglTexture,0,Fe(R)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Et,yt,Y.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(U,R,it){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let Et=R.depthTexture,yt=Et&&Et.isDepthTexture?Et.type:null,Dt=v(R.stencilBuffer,yt),Wt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(R),Dt,R.width,R.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(R),Dt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,U)}else{let Et=R.textures;for(let yt=0;yt<Et.length;yt++){let Dt=Et[yt],Wt=r.convert(Dt.format,Dt.colorSpace),pt=r.convert(Dt.type),xt=y(Dt.internalFormat,Wt,pt,Dt.normalized,Dt.colorSpace);Pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(R),xt,R.width,R.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(R),xt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,xt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(U,R,it){let Et=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(R.depthTexture);yt.__renderTarget=R;let Dt=Et?R.depthTexture.image[0]:R.depthTexture.image;(!yt.__webglTexture||Dt.width!==R.width||Dt.height!==R.height)&&(Dt.width=R.width,Dt.height=R.height,R.depthTexture.needsUpdate=!0),Et?at(R.depthTexture,0):rt(R.depthTexture,0);let Wt=yt.__webglTexture,pt=Fe(R),xt=Et?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,kt=R.depthTexture.format===xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ms)Pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,kt,xt,Wt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,kt,xt,Wt,0);else if(R.depthTexture.format===xs)Pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,kt,xt,Wt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,kt,xt,Wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(U){let R=i.get(U),it=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let Et=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Et){let yt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Et.removeEventListener("dispose",yt)};Et.addEventListener("dispose",yt),R.__depthDisposeCallback=yt}R.__boundDepthTexture=Et}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(it)for(let Et=0;Et<6;Et++)se(R.__webglFramebuffer[Et],U,Et);else U.texture.mipmaps.length>0?se(R.__webglFramebuffer[0],U,0):se(R.__webglFramebuffer,U,0);else if(it){R.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Et]),R.__webglDepthbuffer[Et]===void 0)R.__webglDepthbuffer[Et]=n.createRenderbuffer(),me(R.__webglDepthbuffer[Et],U,!1);else{let yt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=R.__webglDepthbuffer[Et];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Dt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),me(R.__webglDepthbuffer,U,!1);else{let yt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(U,R,it){let Et=i.get(U);R!==void 0&&Ht(Et.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&Re(U)}function Ue(U){let R=U.texture,it=i.get(U),Et=i.get(R);U.addEventListener("dispose",O),I(U);let yt=U.textures,Dt=U.isWebGLCubeRenderTarget===!0,Wt=yt.length>1;if(Wt||(Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture()),Et.__version=R.version,o.memory.textures++),Dt){it.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps.length>0){it.__webglFramebuffer[pt]=[];for(let xt=0;xt<R.mipmaps.length;xt++)it.__webglFramebuffer[pt][xt]=n.createFramebuffer()}else it.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){it.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)it.__webglFramebuffer[pt]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let pt=0,xt=yt.length;pt<xt;pt++){let kt=i.get(yt[pt]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Pt(U)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let xt=yt[pt];it.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);let kt=r.convert(xt.format,xt.colorSpace),Y=r.convert(xt.type),vt=y(xt.internalFormat,kt,Y,xt.normalized,xt.colorSpace,U.isXRRenderTarget===!0),ut=Fe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,vt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,it.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),me(it.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Et.__webglTexture),ie(n.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)Ht(it.__webglFramebuffer[pt][xt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else Ht(it.__webglFramebuffer[pt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);E(R)?w(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Wt){for(let pt=0,xt=yt.length;pt<xt;pt++){let kt=yt[pt],Y=i.get(kt),vt=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(vt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,Y.__webglTexture),ie(vt,kt),Ht(it.__webglFramebuffer,U,kt,n.COLOR_ATTACHMENT0+pt,vt,0),E(kt)&&w(vt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,Et.__webglTexture),ie(pt,R),R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)Ht(it.__webglFramebuffer[xt],U,R,n.COLOR_ATTACHMENT0,pt,xt);else Ht(it.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,pt,0);E(R)?w(pt):R.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Re(U)}function K(U){let R=U.textures;for(let it=0,Et=R.length;it<Et;it++){let yt=R[it];if(E(yt)&&yt.mipmapsAutoUpdate===!0){let Dt=M(U),Wt=i.get(yt).__webglTexture;e.bindTexture(Dt,Wt),w(Dt),e.unbindTexture()}}}let on=[];function _e(U){if(U.samples>0){if(Pt(U)===!1){let R=U.textures,it=U.width,Et=U.height,yt=n.COLOR_BUFFER_BIT,Dt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(U),pt=R.length>1;if(pt)for(let kt=0;kt<R.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let kt=0;kt<R.length;kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[kt]);let Y=i.get(R[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,it,Et,0,0,it,Et,yt,n.NEAREST),l===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+kt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&on.push(Dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let kt=0;kt<R.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[kt]);let Y=i.get(R[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,Y,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Fe(U){return Math.min(s.maxSamples,U.samples)}function Pt(U){let R=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function an(U){let R=o.render.frame;u.get(U)!==R&&(u.set(U,R),U.update())}function he(U,R){let it=U.colorSpace,Et=U.format,yt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==tr&&it!==vs&&(Oe.getTransfer(it)===je?(Et!==pi||yt!==Cn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",it)),R}function de(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Mt,this.resetTextureUnits=Z,this.getTextureUnits=J,this.setTextureUnits=mt,this.setTexture2D=rt,this.setTexture2DArray=gt,this.setTexture3D=_t,this.setTextureCube=at,this.rebindTextures=Ce,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=Pt,this.dispose=G}function Z2(n,t){function e(i,s=vs){let r,o=Oe.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return n.BYTE;if(i===tu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===Ul)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===iu)return n.ALPHA;if(i===su)return n.RGB;if(i===pi)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===zs)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===kl)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===$o||i===Ko||i===jo||i===Qo)if(o===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hl||i===Gl||i===Vl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===ta||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zl)return r.COMPRESSED_R11_EAC;if(i===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===dc||i===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===ea||i===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var J2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$2=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:J2,fragmentShader:$2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,d=null,f=null,h=null,_=typeof XRWebGLBinding<"u",m=new Lu,g={},b=e.getContextAttributes(),E=null,w=null,M=[],y=[],v=new Bt,S=null,I=null,T=new Vn;T.viewport=new ln;let C=new Vn;C.viewport=new ln;let O=[T,C],F=new Pl,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=M[tt];return rt===void 0&&(rt=new zr,M[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=M[tt];return rt===void 0&&(rt=new zr,M[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=M[tt];return rt===void 0&&(rt=new zr,M[tt]=rt),rt.getHandSpace()};function W(tt){let rt=y.indexOf(tt.inputSource);if(rt===-1)return;let gt=M[rt];gt!==void 0&&(gt.update(tt.inputSource,tt.frame,c||o),gt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",et);for(let tt=0;tt<M.length;tt++){let rt=y[tt];rt!==null&&(y[tt]=null,M[tt].disconnect(rt))}L=null,G=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(E),f=null,d=null,p=null,s=null,w=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let tt=I.camera;tt.fov=I.fov,tt.zoom=I.zoom,tt.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",et),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,_t=null,at=null;b.depth&&(at=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=b.stencil?xs:ms,_t=b.stencil?hr:Bi);let Rt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new _n(d.textureWidth,d.textureHeight,{format:pi,type:Cn,depthTexture:new Fi(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new _n(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(tt){for(let rt=0;rt<tt.removed.length;rt++){let gt=tt.removed[rt],_t=y.indexOf(gt);_t>=0&&(y[_t]=null,M[_t].disconnect(gt))}for(let rt=0;rt<tt.added.length;rt++){let gt=tt.added[rt],_t=y.indexOf(gt);if(_t===-1){for(let Rt=0;Rt<M.length;Rt++)if(Rt>=y.length){y.push(gt),_t=Rt;break}else if(y[Rt]===null){y[Rt]=gt,_t=Rt;break}if(_t===-1)break}let at=M[_t];at&&at.connect(gt)}}function N(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let rt=tt.near,gt=tt.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),F.near=C.near=T.near=rt,F.far=C.far=T.far=gt,(L!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,G=F.far),F.layers.mask=tt.layers.mask|6,T.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let _t=tt.parent,at=F.cameras;N(F,_t);for(let Rt=0;Rt<at.length;Rt++)N(at[Rt],_t);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&tt.isPerspectiveCamera&&(I={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,F,_t)};function Z(tt,rt,gt){gt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(gt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Or*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(tt){return g[tt]};let J=null;function mt(tt,rt){if(u=rt.getViewerPose(c||o),h=rt,u!==null){let gt=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let _t=!1;gt.length!==F.cameras.length&&(F.cameras.length=0,_t=!0);for(let Ut=0;Ut<gt.length;Ut++){let ie=gt[Ut],ae=null;if(f!==null)ae=f.getViewport(ie);else{let St=p.getViewSubImage(d,ie);ae=St.viewport,Ut===0&&(t.setRenderTargetTextures(w,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(w))}let ft=O[Ut];ft===void 0&&(ft=new Vn,ft.layers.enable(Ut),ft.viewport=new ln,O[Ut]=ft),ft.matrix.fromArray(ie.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ie.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ae.x,ae.y,ae.width,ae.height),Ut===0&&(F.matrix.copy(ft.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_t===!0&&F.cameras.push(ft)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Ut=p.getDepthInformation(gt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),p=i.getBinding();for(let Ut=0;Ut<gt.length;Ut++){let ie=gt[Ut].camera;if(ie){let ae=g[ie];ae||(ae=new Oo,g[ie]=ae);let ft=p.getCameraImage(ie);ae.sourceTexture=ft}}}}for(let gt=0;gt<M.length;gt++){let _t=y[gt],at=M[gt];_t!==null&&at!==void 0&&at.update(_t,rt,c||o)}J&&J(tt,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),h=null}let Mt=new hp;Mt.setAnimationLoop(mt),this.setAnimationLoop=function(tt){J=tt},this.dispose=function(){}}},K2=new be,yp=new Se;yp.set(-1,0,0,0,1,0,0,0,1);function j2(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,mu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),h(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),E=b.envMap,w=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(K2.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function h(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q2(n,t,e,i){let s={},r={};function o(b,E){let w=E.program;i.uniformBlockBinding(b,w,s[b.id])}function a(b,E){let w=s[b.id];w===void 0&&(h(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",m));let M=E.program;i.updateUBOMapping(b,M);let y=t.render.frame;r[b.id]!==y&&(c(b),r[b.id]=y)}function l(b){let E=n.createBuffer(),w=b.__size,M=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],w=b.uniforms,M=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,v=w.length;y<v;y++){let S=w[y];if(Array.isArray(S))for(let I=0,T=S.length;I<T;I++)u(S[I],y,I,M);else u(S,y,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,E,w,M){if(d(b,E,w,M)===!0){let y=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let T=v[I],C=_(T,!0);p(T,b.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function p(b,E,w){typeof b=="number"||typeof b=="boolean"?E[w]=b:b.isMatrix3?(E[w]=b.elements[0],E[w+1]=b.elements[1],E[w+2]=b.elements[2],E[w+3]=0,E[w+4]=b.elements[3],E[w+5]=b.elements[4],E[w+6]=b.elements[5],E[w+7]=0,E[w+8]=b.elements[6],E[w+9]=b.elements[7],E[w+10]=b.elements[8],E[w+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-w),w):b.toArray(E,w)}function d(b,E,w,M){let y=b.value,v=E+"_"+w;if(Array.isArray(y)){M[v]===void 0&&(M[v]=[]);let S=M[v],I=!1;for(let T=0;T<y.length;T++)f(y[T],S,T)===!0&&(I=!0);return I}return f(y,M,v)}function f(b,E,w){if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:ArrayBuffer.isView(b)?E[w]=b.slice():E[w]=b.clone(),!0;{let M=E[w];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return E[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function h(b){let E=b.uniforms,w=0,M=16;for(let v=0,S=E.length;v<S;v++){let I=Array.isArray(E[v])?E[v]:[E[v]];for(let T=0,C=I.length;T<C;T++){let O=I[T],F=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(E[v])||Array.isArray(O.value),G=w;for(let z=0,et=F.length;z<et;z++){let N=F[z],Z=_(N,L),J=w%M,mt=J%Z.boundary,Mt=J+mt;w+=mt,Mt!==0&&M-Mt<Z.storage&&(w+=M-Mt),z===0&&(G=w),w+=Z.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((w-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let y=w%M;return y>0&&(w+=M-y),b.__size=w,b.__cache={},this}function _(b,E){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let E=b.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function e_(){return Ki===null&&(Ki=new Ui(t_,16,16,Hs,Ln),Ki.name="DFG_LUT",Ki.minFilter=vn,Ki.magFilter=vn,Ki.wrapS=Zi,Ki.wrapT=Zi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Mc=class{constructor(t={}){let{canvas:e=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let _=f,m=new Set([zl,kl,Bl]),g=new Set([Cn,Bi,$r,hr,Fl,Ol]),b=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},M=null,y=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,O=null,F=null,L=null,G=null;this._outputColorSpace=hi;let W=0,z=0,et=null,N=-1,Z=null,J=new ln,mt=new ln,Mt=null,tt=new He(0),rt=0,gt=e.width,_t=e.height,at=1,Rt=null,Xt=null,Ut=new ln(0,0,gt,_t),ie=new ln(0,0,gt,_t),ae=!1,ft=new nr,St=new hl,wt=!1,Vt=!1,Ht=new be,me=new X,se=new ln,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ue(){return et===null?at:1}let K=i;function on(P,$){return e.getContext(P,$)}let _e,Fe,Pt,an,he,de,U,R,it,Et,yt,Dt,Wt,pt,xt,kt,Y,vt,ut,Ft,It,Nt,Qt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),K===null){let $="webgl2";if(K=on($,P),K===null)throw on($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(P){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),xe("WebGLRenderer: "+P.message),P}function we(){_e=new dv(K),_e.init(),It=new Z2(K,_e),Fe=new ev(K,_e,t,It),Pt=new q2(K,_e),Fe.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),F=K.createFramebuffer(),L=K.createFramebuffer(),G=K.createFramebuffer(),an=new mv(K),he=new L2,de=new Y2(K,_e,Pt,he,Fe,It,an),U=new uv(T),R=new xg(K),Nt=new Qx(K,R),it=new fv(K,R,an,Nt),Et=new xv(K,it,R,Nt,an),vt=new gv(K,Fe,de),xt=new nv(he),yt=new I2(T,U,_e,Fe,Nt,xt),Dt=new j2(T,he),Wt=new N2,pt=new z2(_e),Y=new jx(T,U,Pt,Et,h,l),kt=new X2(T,Et,Fe),Qt=new Q2(K,an,Fe,Pt),ut=new tv(K,_e,an),Ft=new pv(K,_e,an),an.programs=yt.programs,T.capabilities=Fe,T.extensions=_e,T.properties=he,T.renderLists=Wt,T.shadowMap=kt,T.state=Pt,T.info=an}_!==Cn&&(I=new _v(_,e.width,e.height,a,s,r));let Tt=new Du(T,K);this.xr=Tt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=_e.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=_e.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(P){P!==void 0&&(at=P,this.setSize(gt,_t,!1))},this.getSize=function(P){return P.set(gt,_t)},this.setSize=function(P,$,lt=!0){if(Tt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=P,_t=$,e.width=Math.floor(P*at),e.height=Math.floor($*at),lt===!0&&(e.style.width=P+"px",e.style.height=$+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(gt*at,_t*at).floor()},this.setDrawingBufferSize=function(P,$,lt){gt=P,_t=$,at=lt,e.width=Math.floor(P*lt),e.height=Math.floor($*lt),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(_===Cn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(J)},this.getViewport=function(P){return P.copy(Ut)},this.setViewport=function(P,$,lt,nt){P.isVector4?Ut.set(P.x,P.y,P.z,P.w):Ut.set(P,$,lt,nt),Pt.viewport(J.copy(Ut).multiplyScalar(Ue()).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,$,lt,nt){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,$,lt,nt),Pt.scissor(mt.copy(ie).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(P){Pt.setScissorTest(ae=P)},this.setOpaqueSort=function(P){Rt=P},this.setTransparentSort=function(P){Xt=P},this.getClearColor=function(P){return P.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,lt=!0){let nt=0;if(P){let st=!1;if(et!==null){let Ot=et.texture.format;st=m.has(Ot)}if(st){let Ot=et.texture.type,Kt=g.has(Ot),zt=Y.getClearColor(),Jt=Y.getClearAlpha(),ne=zt.r,ge=zt.g,Le=zt.b;Kt?(b[0]=ne,b[1]=ge,b[2]=Le,b[3]=Jt,K.clearBufferuiv(K.COLOR,0,b)):(E[0]=ne,E[1]=ge,E[2]=Le,E[3]=Jt,K.clearBufferiv(K.COLOR,0,E))}else nt|=K.COLOR_BUFFER_BIT}$&&(nt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(nt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&K.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),O=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),Y.dispose(),Wt.dispose(),pt.dispose(),de.dispose(),he.dispose(),U.dispose(),Et.dispose(),it.dispose(),Nt.dispose(),Qt.dispose(),yt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Wi),Tt.removeEventListener("sessionend",rs),Xi.stop()};function Zt(P){P.preventDefault(),hu("WebGLRenderer: Context Lost."),C=!0}function ye(){hu("WebGLRenderer: Context Restored."),C=!1;let P=an.autoReset,$=kt.enabled,lt=kt.autoUpdate,nt=kt.needsUpdate,st=kt.type;we(),an.autoReset=P,kt.enabled=$,kt.autoUpdate=lt,kt.needsUpdate=nt,kt.type=st}function Yt(P){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Xe(P){let $=P.target;$.removeEventListener("dispose",Xe),Je($)}function Je(P){Ri(P),he.remove(P)}function Ri(P){let $=he.get(P).programs;$!==void 0&&($.forEach(function(lt){yt.releaseProgram(lt)}),P.isShaderMaterial&&yt.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,lt,nt,st,Ot){$===null&&($=Re);let Kt=st.isMesh&&st.matrixWorld.determinantAffine()<0,zt=$n(P,$,lt,nt,st);Pt.setMaterial(nt,Kt);let Jt=lt.index,ne=1;if(nt.wireframe===!0){if(Jt=it.getWireframeAttribute(lt),Jt===void 0)return;ne=2}let ge=lt.drawRange,Le=lt.attributes.position,te=ge.start*ne,Ee=(ge.start+ge.count)*ne;Ot!==null&&(te=Math.max(te,Ot.start*ne),Ee=Math.min(Ee,(Ot.start+Ot.count)*ne)),Jt!==null?(te=Math.max(te,0),Ee=Math.min(Ee,Jt.count)):Le!=null&&(te=Math.max(te,0),Ee=Math.min(Ee,Le.count));let mn=Ee-te;if(mn<0||mn===1/0)return;Nt.setup(st,nt,zt,lt,Jt);let en,D=ut;if(Jt!==null&&(en=R.get(Jt),D=Ft,D.setIndex(en)),st.isMesh)nt.wireframe===!0?(Pt.setLineWidth(nt.wireframeLinewidth*Ue()),D.setMode(K.LINES)):D.setMode(K.TRIANGLES);else if(st.isLine){let V=nt.linewidth;V===void 0&&(V=1),Pt.setLineWidth(V*Ue()),st.isLineSegments?D.setMode(K.LINES):st.isLineLoop?D.setMode(K.LINE_LOOP):D.setMode(K.LINE_STRIP)}else st.isPoints?D.setMode(K.POINTS):st.isSprite&&D.setMode(K.TRIANGLES);if(st.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))D.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let V=st._multiDrawStarts,k=st._multiDrawCounts,B=st._multiDrawCount,A=Jt?R.get(Jt).bytesPerElement:1,Q=he.get(nt).currentProgram.getUniforms();for(let j=0;j<B;j++)Q.setValue(K,"_gl_DrawID",j),D.render(V[j]/A,k[j])}else if(st.isInstancedMesh)D.renderInstances(te,mn,st.count);else if(lt.isInstancedBufferGeometry){let V=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,k=Math.min(lt.instanceCount,V);D.renderInstances(te,mn,k)}else D.render(te,mn)};function xr(P,$,lt,nt){O!==null&&P.isNodeMaterial&&O.setObject(nt,P),wt===!0&&xt.setState(P,lt,!1),P.transparent===!0&&P.side===In&&P.forceSinglePass===!1?(P.side=Xn,P.needsUpdate=!0,as(P,$,nt),P.side=ks,P.needsUpdate=!0,as(P,$,nt),P.side=In):as(P,$,nt)}this.compile=function(P,$,lt=null){lt===null&&(lt=P),O!==null&&O.renderStart(P,$,lt),y=pt.get(lt),y.init($),S.push(y),lt.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(y.pushLight(st),st.castShadow&&y.pushShadow(st))}),P!==lt&&P.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(y.pushLight(st),st.castShadow&&y.pushShadow(st))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Vt=this.localClippingEnabled,wt=xt.init(this.clippingPlanes,Vt),wt===!0&&xt.setGlobalState(this.clippingPlanes,$),O!==null&&kt.render(y.state.shadowsArray,lt,$);let nt=new Set;return P.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Ot=st.material;if(Ot)if(Array.isArray(Ot))for(let Kt=0;Kt<Ot.length;Kt++){let zt=Ot[Kt];xr(zt,lt,$,st),nt.add(zt)}else xr(Ot,lt,$,st),nt.add(Ot)}),y=S.pop(),O!==null&&O.renderEnd(),nt},this.compileAsync=function(P,$,lt=null){let nt=this.compile(P,$,lt);return new Promise(st=>{function Ot(){if(nt.forEach(function(Kt){let Jt=he.get(Kt).currentProgram;(Jt===void 0||Jt.isReady())&&nt.delete(Kt)}),nt.size===0){st(P);return}setTimeout(Ot,10)}_e.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Ys=null;function Me(P){Ys&&Ys(P)}function Wi(){Xi.stop()}function rs(){Xi.start()}let Xi=new hp;Xi.setAnimationLoop(Me),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(P){Ys=P,Tt.setAnimationLoop(P),P===null?Xi.stop():Xi.start()},Tt.addEventListener("sessionstart",Wi),Tt.addEventListener("sessionend",rs),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;O!==null&&O.renderStart(P,$);let lt=Tt.enabled===!0&&Tt.isPresenting===!0,nt=I!==null&&(et===null||lt)&&I.begin(T,et);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera($),$=Tt.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,$,et),y=pt.get(P,S.length),y.init($),y.state.textureUnits=de.getTextureUnits(),S.push(y),Ht.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?St.setFromArrayCamera($):ft.setFromProjectionMatrix(Ht,yi,$.reversedDepth),Vt=this.localClippingEnabled,wt=xt.init(this.clippingPlanes,Vt),M=Wt.get(P,v.length),M.init(),v.push(M),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Kt=T.xr.getDepthSensingMesh();Kt!==null&&os(Kt,$,-1/0,T.sortObjects)}os(P,$,0,T.sortObjects),M.finish(),O!==null&&O.updateLights(y.state.lightsArray),T.sortObjects===!0&&M.sort(Rt,Xt),Ce=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Ce&&Y.addToRenderList(M,P),this.info.autoReset===!0&&this.info.reset(),wt===!0&&xt.beginShadows();let st=y.state.shadowsArray;if(kt.render(st,P,$),wt===!0&&xt.endShadows(),(nt&&I.hasRenderPass())===!1){let Kt=M.opaque,zt=M.transmissive;if(y.setupLights(),$.isArrayCamera){let Jt=$.cameras;if(zt.length>0)for(let ne=0,ge=Jt.length;ne<ge;ne++){let Le=Jt[ne];Es(Kt,zt,P,Le)}Ce&&Y.render(P);for(let ne=0,ge=Jt.length;ne<ge;ne++){let Le=Jt[ne];ao(M,P,Le,Le.viewport)}}else zt.length>0&&Es(Kt,zt,P,$),Ce&&Y.render(P),ao(M,P,$)}et!==null&&z===0&&(de.updateMultisampleRenderTarget(et),de.updateRenderTargetMipmap(et)),nt&&I.end(T),P.isScene===!0&&P.onAfterRender(T,P,$),Nt.resetDefaultState(),N=-1,Z=null,S.pop(),S.length>0?(y=S[S.length-1],de.setTextureUnits(y.state.textureUnits),wt===!0&&xt.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,O!==null&&O.renderEnd()};function os(P,$,lt,nt){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){let Kt=$.isArrayCamera?St:ft;if(!P.frustumCulled||P.intersectsFrustum(Kt)){nt&&se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ht);let zt=Et.update(P),Jt=P.material;Jt.visible&&M.push(P,zt,Jt,lt,se.z,null,$)}}else if(P.isMesh||P.isLine||P.isPoints){let Kt=$.isArrayCamera?St:ft;if(!P.frustumCulled||P.intersectsFrustum(Kt)){let zt=Et.update(P),Jt=P.material;if(nt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),se.copy(P.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),se.copy(zt.boundingSphere.center)),se.applyMatrix4(P.matrixWorld).applyMatrix4(Ht)),Array.isArray(Jt)){let ne=zt.groups;for(let ge=0,Le=ne.length;ge<Le;ge++){let te=ne[ge],Ee=Jt[te.materialIndex];Ee&&Ee.visible&&M.push(P,zt,Ee,lt,se.z,te,$)}}else Jt.visible&&M.push(P,zt,Jt,lt,se.z,null,$)}}}let Ot=P.children;for(let Kt=0,zt=Ot.length;Kt<zt;Kt++)os(Ot[Kt],$,lt,nt)}function ao(P,$,lt,nt){let{opaque:st,transmissive:Ot,transparent:Kt}=P;y.setupLightsView(lt),wt===!0&&xt.setGlobalState(T.clippingPlanes,lt),nt&&Pt.viewport(J.copy(nt)),st.length>0&&Ts(st,$,lt),Ot.length>0&&Ts(Ot,$,lt),Kt.length>0&&Ts(Kt,$,lt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Es(P,$,lt,nt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[nt.id]===void 0){let te=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[nt.id]=new _n(1,1,{generateMipmaps:!0,type:te?Ln:Cn,minFilter:Oi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Ot=y.state.transmissionRenderTarget[nt.id],Kt=nt.viewport||J;Ot.setSize(Kt.z*T.transmissionResolutionScale,Kt.w*T.transmissionResolutionScale);let zt=T.getRenderTarget(),Jt=T.getActiveCubeFace(),ne=T.getActiveMipmapLevel();T.setRenderTarget(Ot),T.getClearColor(tt),rt=T.getClearAlpha(),rt<1&&T.setClearColor(16777215,.5),T.clear(),Ce&&Y.render(lt);let ge=T.toneMapping;T.toneMapping=$i;let Le=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),y.setupLightsView(nt),wt===!0&&xt.setGlobalState(T.clippingPlanes,nt),Ts(P,lt,nt),de.updateMultisampleRenderTarget(Ot),de.updateRenderTargetMipmap(Ot),_e.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ee=0,mn=$.length;Ee<mn;Ee++){let en=$[Ee],{object:D,geometry:V,material:k,group:B}=en;if(k.side===In&&D.layers.test(nt.layers)){let A=k.side;k.side=Xn,k.needsUpdate=!0,lo(D,lt,nt,V,k,B),k.side=A,k.needsUpdate=!0,te=!0}}te===!0&&(de.updateMultisampleRenderTarget(Ot),de.updateRenderTargetMipmap(Ot))}T.setRenderTarget(zt,Jt,ne),T.setClearColor(tt,rt),Le!==void 0&&(nt.viewport=Le),T.toneMapping=ge}function Ts(P,$,lt){let nt=$.isScene===!0?$.overrideMaterial:null;for(let st=0,Ot=P.length;st<Ot;st++){let Kt=P[st],{object:zt,geometry:Jt,group:ne}=Kt,ge=Kt.material;ge.allowOverride===!0&&nt!==null&&(ge=nt),zt.layers.test(lt.layers)&&lo(zt,$,lt,Jt,ge,ne)}}function lo(P,$,lt,nt,st,Ot){O!==null&&st.isNodeMaterial&&O.setObject(P,st),P.onBeforeRender(T,$,lt,nt,st,Ot),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),st.onBeforeRender(T,$,lt,nt,P,Ot),st.transparent===!0&&st.side===In&&st.forceSinglePass===!1?(st.side=Xn,st.needsUpdate=!0,T.renderBufferDirect(lt,$,nt,st,P,Ot),st.side=ks,st.needsUpdate=!0,T.renderBufferDirect(lt,$,nt,st,P,Ot),st.side=In):T.renderBufferDirect(lt,$,nt,st,P,Ot),P.onAfterRender(T,$,lt,nt,st,Ot)}function Zs(P){let $=0;for(let lt of P)lt.texture!==null&&$++;return $}function as(P,$,lt){$.isScene!==!0&&($=Re);let nt=he.get(P),st=y.state.lights,Ot=y.state.shadowsArray,Kt=st.state.version,zt=yt.getParameters(P,st.state,Ot,$,lt,y.state.lightProbeGridArray),Jt=yt.getProgramCacheKey(zt),ne=nt.programs;nt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,nt.fog=$.fog;let ge=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;nt.envMap=U.get(P.envMap||nt.environment,ge),nt.envMapRotation=nt.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,ne===void 0&&(P.addEventListener("dispose",Xe),ne=new Map,nt.programs=ne,nt.programVariants=new Map);let Le=ne.get(Jt);if(Le!==void 0){if(nt.currentProgram===Le&&nt.lightsStateVersion===Kt)return qi(P,zt),Le}else zt.uniforms=yt.getUniforms(P),O!==null&&P.isNodeMaterial&&O.build(P,lt,zt),P.onBeforeCompile(zt,T),Le=yt.acquireProgram(zt,Jt),ne.set(Jt,Le),nt.uniforms=zt.uniforms;let te=nt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(te.clippingPlanes=xt.uniform),qi(P,zt),nt.needsLights=sh(P),nt.lightsStateVersion=Kt,nt.needsLights&&(te.ambientLightColor.value=st.state.ambient,te.lightProbe.value=st.state.probe,te.sunLights.value=st.state.sun,te.sunLightShadows.value=st.state.sunShadow,te.directionalLights.value=st.state.directional,te.directionalLightShadows.value=st.state.directionalShadow,te.spotLights.value=st.state.spot,te.spotLightShadows.value=st.state.spotShadow,te.rectAreaLights.value=st.state.rectArea,te.ltc_1.value=st.state.rectAreaLTC1,te.ltc_2.value=st.state.rectAreaLTC2,te.pointLights.value=st.state.point,te.pointLightShadows.value=st.state.pointShadow,te.hemisphereLights.value=st.state.hemi,te.sunShadowMatrix.value=st.state.sunShadowMatrix,te.sunShadowCascade.value=st.state.sunShadowCascade,te.directionalShadowMatrix.value=st.state.directionalShadowMatrix,te.spotLightMatrix.value=st.state.spotLightMatrix,te.spotLightMap.value=st.state.spotLightMap,te.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=Zs(y.state.lightProbeGridArray),nt.currentProgram=Le,nt.uniformsList=null,Le}function co(P,$,lt,nt,st){let Ot=he.get(P),Kt=Ot.currentProgram.id+","+nt+","+st,zt=Ot.programVariants.get(Kt);return zt===void 0?(zt=as(P,$,lt),Ot.programVariants.set(Kt,zt)):(Ot.currentProgram=zt,Ot.uniformsList=null,Ot.outputColorSpace=nt,Ot.toneMapping=st),zt}function vr(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=Kr.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function qi(P,$){let lt=he.get(P);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function $n(P,$,lt,nt,st){$.isScene!==!0&&($=Re),de.resetTextureUnits();let Ot=$.fog,Kt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?$.environment:null,zt=et===null?T.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Oe.workingColorSpace,Jt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,ne=U.get(nt.envMap||Kt,Jt),ge=nt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Le=!!lt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),te=!!lt.morphAttributes.position,Ee=!!lt.morphAttributes.normal,mn=!!lt.morphAttributes.color,en=$i;nt.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(en=T.toneMapping);let D=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,V=D!==void 0?D.length:0,k=he.get(nt),B=y.state.lights;if(wt===!0&&(Vt===!0||P!==Z)){let Gt=P===Z&&nt.id===N;xt.setState(nt,P,Gt)}let A=!1,Q=!1;nt.version===k.__version?k.needsLights&&k.lightsStateVersion!==B.state.version||st.isBatchedMesh&&k.batching===!1||!st.isBatchedMesh&&k.batching===!0||st.isBatchedMesh&&k.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&k.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&k.instancing===!1||!st.isInstancedMesh&&k.instancing===!0||st.isSkinnedMesh&&k.skinning===!1||!st.isSkinnedMesh&&k.skinning===!0||st.isInstancedMesh&&k.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&k.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&k.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&k.instancingMorph===!1&&st.morphTexture!==null||k.envMap!==ne||nt.fog===!0&&k.fog!==Ot||k.numClippingPlanes!==void 0&&(k.numClippingPlanes!==xt.numPlanes||k.numIntersection!==xt.numIntersection)||k.vertexAlphas!==ge||k.vertexTangents!==Le||k.morphTargets!==te||k.morphNormals!==Ee||k.morphColors!==mn||k.morphTargetsCount!==V||k.numLightProbeGrids!==Zs(y.state.lightProbeGridArray)?A=!0:(k.outputColorSpace!==zt||k.toneMapping!==en)&&(Q=!0):(A=!0,k.__version=nt.version);let j=k.currentProgram;(A===!0||Q===!0)&&(j=Q===!0?co(nt,$,st,zt,en):as(nt,$,st),O&&nt.isNodeMaterial&&O.onUpdateProgram(nt,j,k));let ot=!1,dt=!1,ct=!1,ht=j.getUniforms(),Lt=k.uniforms;if(Pt.useProgram(j.program)&&(ot=!0,dt=!0,ct=!0),nt.id!==N&&(N=nt.id,dt=!0),ot||Z!==P){Pt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ht.setValue(K,"projectionMatrix",P.projectionMatrix),ht.setValue(K,"viewMatrix",P.matrixWorldInverse);let jt=ht.map.cameraPosition;jt!==void 0&&jt.setValue(K,me.setFromMatrixPosition(P.matrixWorld)),Fe.logarithmicDepthBuffer&&ht.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ht.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),Z!==P&&(Z=P,dt=!0,ct=!0)}if(k.needsLights&&(B.state.sunShadowMap.length>0&&ht.setValue(K,"sunShadowMap",B.state.sunShadowMap,de),B.state.directionalShadowMap.length>0&&ht.setValue(K,"directionalShadowMap",B.state.directionalShadowMap,de),B.state.spotShadowMap.length>0&&ht.setValue(K,"spotShadowMap",B.state.spotShadowMap,de),B.state.pointShadowMap.length>0&&ht.setValue(K,"pointShadowMap",B.state.pointShadowMap,de)),st.isSkinnedMesh){ht.setOptional(K,st,"bindMatrix"),ht.setOptional(K,st,"bindMatrixInverse");let Gt=st.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),ht.setValue(K,"boneTexture",Gt.boneTexture,de))}st.isBatchedMesh&&(ht.setOptional(K,st,"batchingTexture"),ht.setValue(K,"batchingTexture",st._matricesTexture,de),ht.setOptional(K,st,"batchingIdTexture"),ht.setValue(K,"batchingIdTexture",st._indirectTexture,de),ht.setOptional(K,st,"batchingColorTexture"),st._colorsTexture!==null&&ht.setValue(K,"batchingColorTexture",st._colorsTexture,de));let Ct=lt.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&vt.update(st,lt,j),(dt||k.receiveShadow!==st.receiveShadow)&&(k.receiveShadow=st.receiveShadow,ht.setValue(K,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&$.environment!==null&&(Lt.envMapIntensity.value=$.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=e_()),dt){if(ht.setValue(K,"toneMappingExposure",T.toneMappingExposure),k.needsLights&&Sn(Lt,ct),Ot&&nt.fog===!0&&Dt.refreshFogUniforms(Lt,Ot),Dt.refreshMaterialUniforms(Lt,nt,at,_t,y.state.transmissionRenderTarget[P.id]),k.needsLights&&k.numLightProbeGrids>0){let Gt=w,jt=0;for(let oe of y.state.lightProbeGridArray)oe.texture!==null&&(Gt.textures[jt]=oe.texture,Gt.min[jt]=oe.boundingBox.min,Gt.max[jt]=oe.boundingBox.max,Gt.resolution[jt]=oe.resolution,jt++);for(let oe in Gt)Gt[oe].length=jt;Lt.probesSH.value=Gt.textures,Lt.probesMin.value=Gt.min,Lt.probesMax.value=Gt.max,Lt.probesResolution.value=Gt.resolution}Kr.upload(K,vr(k),Lt,de)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Kr.upload(K,vr(k),Lt,de),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ht.setValue(K,"center",st.center),ht.setValue(K,"modelViewMatrix",st.modelViewMatrix),ht.setValue(K,"normalMatrix",st.normalMatrix),ht.setValue(K,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let Gt=nt.uniformsGroups;for(let jt=0,oe=Gt.length;jt<oe;jt++){let Te=Gt[jt];Qt.update(Te,j),Qt.bind(Te,j)}}return j}function Sn(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.sunLights.needsUpdate=$,P.sunLightShadows.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function sh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(P,$,lt){let nt=he.get(P);nt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),he.get(P.texture).__webglTexture=$,he.get(P.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:lt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let lt=he.get(P);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,lt=0){et=P,W=$,z=lt;let nt=null,st=!1,Ot=!1;if(P){let zt=he.get(P);if(zt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(K.FRAMEBUFFER,zt.__webglFramebuffer),J.copy(P.viewport),mt.copy(P.scissor),Mt=P.scissorTest,Pt.viewport(J),Pt.scissor(mt),Pt.setScissorTest(Mt),N=-1;return}else if(zt.__webglFramebuffer===void 0)de.setupRenderTarget(P);else if(zt.__hasExternalTextures)de.rebindTextures(P,he.get(P.texture).__webglTexture,he.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ge=P.depthTexture;if(zt.__boundDepthTexture!==ge){if(ge!==null&&he.has(ge)&&(P.width!==ge.image.width||P.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(P)}}let Jt=P.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ot=!0);let ne=he.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ne[$])?nt=ne[$][lt]:nt=ne[$],st=!0):P.samples>0&&de.useMultisampledRTT(P)===!1?nt=he.get(P).__webglMultisampledFramebuffer:Array.isArray(ne)?nt=ne[lt]:nt=ne,J.copy(P.viewport),mt.copy(P.scissor),Mt=P.scissorTest}else J.copy(Ut).multiplyScalar(at).floor(),mt.copy(ie).multiplyScalar(at).floor(),Mt=ae;if(lt!==0&&(nt=F),Pt.bindFramebuffer(K.FRAMEBUFFER,nt)&&Pt.drawBuffers(P,nt),Pt.viewport(J),Pt.scissor(mt),Pt.setScissorTest(Mt),st){let zt=he.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+$,zt.__webglTexture,lt)}else if(Ot){let zt=$;for(let Jt=0;Jt<P.textures.length;Jt++){let ne=he.get(P.textures[Jt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Jt,ne.__webglTexture,lt,zt)}}else if(P!==null&&lt!==0){let zt=he.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,zt.__webglTexture,lt)}N=-1};function ho(P){let $=he.get(P);return($.__readFormat!==P.format||$.__readType!==P.type)&&($.__readFormat=P.format,$.__readType=P.type,$.__formatReadable=Fe.textureFormatReadable(P.format),$.__typeReadable=Fe.textureTypeReadable(P.type)),$}this.readRenderTargetPixels=function(P,$,lt,nt,st,Ot,Kt,zt=0){if(!(P&&P.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Kt!==void 0&&(Jt=Jt[Kt],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Pt.bindFramebuffer(K.FRAMEBUFFER,Jt);try{let ne=P.textures[zt],ge=ne.format,Le=ne.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+zt);let te=ho(ne);if(te.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-nt&&lt>=0&&lt<=P.height-st&&K.readPixels($,lt,nt,st,It.convert(ge),It.convert(Le),Ot)}finally{let ne=et!==null?he.get(et).__webglFramebuffer:null;Pt.bindFramebuffer(K.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(P,$,lt,nt,st,Ot,Kt,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Kt!==void 0&&(Jt=Jt[Kt],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if($>=0&&$<=P.width-nt&&lt>=0&&lt<=P.height-st){Pt.bindFramebuffer(K.FRAMEBUFFER,Jt);let ne=P.textures[zt],ge=ne.format,Le=ne.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+zt);let te=ho(ne);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ee),K.bufferData(K.PIXEL_PACK_BUFFER,Ot.byteLength,K.STREAM_READ),K.readPixels($,lt,nt,st,It.convert(ge),It.convert(Le),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let mn=et!==null?he.get(et).__webglFramebuffer:null;Pt.bindFramebuffer(K.FRAMEBUFFER,mn);let en=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await If(K,en,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ee),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ot),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ee),K.deleteSync(en),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,lt=0){let nt=Math.pow(2,-lt),st=Math.floor(P.image.width*nt),Ot=Math.floor(P.image.height*nt),Kt=$!==null?$.x:0,zt=$!==null?$.y:0;de.setTexture2D(P,0),K.copyTexSubImage2D(K.TEXTURE_2D,lt,0,0,Kt,zt,st,Ot),Pt.unbindTexture()},this.copyTextureToTexture=function(P,$,lt=null,nt=null,st=0,Ot=0){let Kt,zt,Jt,ne,ge,Le,te,Ee,mn,en=P.isCompressedTexture?P.mipmaps[Ot]:P.image;if(lt!==null)Kt=lt.max.x-lt.min.x,zt=lt.max.y-lt.min.y,Jt=lt.isBox3?lt.max.z-lt.min.z:1,ne=lt.min.x,ge=lt.min.y,Le=lt.isBox3?lt.min.z:0;else{let ht=Math.pow(2,-st);Kt=Math.floor(en.width*ht),zt=Math.floor(en.height*ht),P.isDataArrayTexture?Jt=en.depth:P.isData3DTexture?Jt=Math.floor(en.depth*ht):Jt=1,ne=0,ge=0,Le=0}nt!==null?(te=nt.x,Ee=nt.y,mn=nt.z):(te=0,Ee=0,mn=0);let D=It.convert($.format),V=It.convert($.type),k;$.isData3DTexture?(de.setTexture3D($,0),k=K.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),k=K.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),k=K.TEXTURE_2D),Pt.activeTexture(K.TEXTURE0),Pt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,$.flipY),Pt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pt.pixelStorei(K.UNPACK_ALIGNMENT,$.unpackAlignment);let B=Pt.getParameter(K.UNPACK_ROW_LENGTH),A=Pt.getParameter(K.UNPACK_IMAGE_HEIGHT),Q=Pt.getParameter(K.UNPACK_SKIP_PIXELS),j=Pt.getParameter(K.UNPACK_SKIP_ROWS),ot=Pt.getParameter(K.UNPACK_SKIP_IMAGES);Pt.pixelStorei(K.UNPACK_ROW_LENGTH,en.width),Pt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,en.height),Pt.pixelStorei(K.UNPACK_SKIP_PIXELS,ne),Pt.pixelStorei(K.UNPACK_SKIP_ROWS,ge),Pt.pixelStorei(K.UNPACK_SKIP_IMAGES,Le);let dt=P.isDataArrayTexture||P.isData3DTexture,ct=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let ht=he.get(P),Lt=he.get($),Ct=he.get(ht.__renderTarget),Gt=he.get(Lt.__renderTarget);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,Ct.__webglFramebuffer),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let jt=0;jt<Jt;jt++)dt&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,he.get(P).__webglTexture,st,Le+jt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,he.get($).__webglTexture,Ot,mn+jt)),K.blitFramebuffer(ne,ge,ne+Kt,ge+zt,te,Ee,te+Kt,Ee+zt,K.DEPTH_BUFFER_BIT,K.NEAREST);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(st!==0||P.isRenderTargetTexture||he.has(P)){let ht=he.get(P),Lt=he.get($);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,L),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,G);for(let Ct=0;Ct<Jt;Ct++)dt?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ht.__webglTexture,st,Le+Ct):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ht.__webglTexture,st),ct?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Lt.__webglTexture,Ot,mn+Ct):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Lt.__webglTexture,Ot),st!==0?K.blitFramebuffer(ne,ge,ne+Kt,ge+zt,te,Ee,te+Kt,Ee+zt,K.COLOR_BUFFER_BIT,K.NEAREST):ct?K.copyTexSubImage3D(k,Ot,te,Ee,mn+Ct,ne,ge,Kt,zt):K.copyTexSubImage2D(k,Ot,te,Ee,ne,ge,Kt,zt);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ct?P.isDataTexture||P.isData3DTexture?K.texSubImage3D(k,Ot,te,Ee,mn,Kt,zt,Jt,D,V,en.data):$.isCompressedArrayTexture?K.compressedTexSubImage3D(k,Ot,te,Ee,mn,Kt,zt,Jt,D,en.data):K.texSubImage3D(k,Ot,te,Ee,mn,Kt,zt,Jt,D,V,en):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ot,te,Ee,Kt,zt,D,V,en.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ot,te,Ee,en.width,en.height,D,en.data):K.texSubImage2D(K.TEXTURE_2D,Ot,te,Ee,Kt,zt,D,V,en);Pt.pixelStorei(K.UNPACK_ROW_LENGTH,B),Pt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,A),Pt.pixelStorei(K.UNPACK_SKIP_PIXELS,Q),Pt.pixelStorei(K.UNPACK_SKIP_ROWS,j),Pt.pixelStorei(K.UNPACK_SKIP_IMAGES,ot),Ot===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&K.generateMipmap(k),Pt.unbindTexture()},this.initRenderTarget=function(P){he.get(P).__webglFramebuffer===void 0&&de.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?de.setTextureCube(P,0):P.isData3DTexture?de.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?de.setTexture2DArray(P,0):de.setTexture2D(P,0),Pt.unbindTexture()},this.resetState=function(){W=0,z=0,et=null,Pt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Yn=Math.PI/180,wp=26*Yn,mS=Math.sin(wp),gS=Math.cos(wp),n_=n=>{let t=parseInt(n.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},_s=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ve=_s(2026),Be=(n,t)=>n+(t-n)*Ve(),Nu=62,ei={names:[],ramps:[],noise:[],emis:[],flick:[],kind:[]};function ee(n,t,e={}){let i=ei.names.indexOf(n);if(i>=0)return i;let s=t.map(n_),r=[],o=Math.max(1,s.length-1);for(let a=0;a<Nu;a++){let l=a/(Nu-1)*o,c=Math.min(s.length-1,Math.floor(l)),u=Math.min(s.length-1,c+1),p=l-c,d=p*p*(3-2*p);r.push([s[c][0]*(1-d)+s[u][0]*d,s[c][1]*(1-d)+s[u][1]*d,s[c][2]*(1-d)+s[u][2]*d])}return ei.names.push(n),ei.ramps.push(r),ei.noise.push(e.noise??.03),ei.emis.push(e.emis?typeof e.emis=="number"?e.emis:1:0),ei.flick.push(e.flick??0),ei.kind.push(e.kind??(e.streak?5:0)),ei.names.length-1}var ke=(n,t,e=0,i=1)=>ee(n,[t,t],{emis:i,flick:e,noise:0});function Uu(){let n=Math.max(1,ei.names.length),t=64,e=new Float32Array(t*n*4);for(let s=0;s<n;s++){for(let r=0;r<Nu;r++)e.set([...ei.ramps[s][r],1],(s*t+r)*4);e.set([ei.noise[s],ei.emis[s],ei.flick[s],ei.kind[s]],(s*t+62)*4)}let i=new Ui(e,t,n,pi,ti);return i.minFilter=i.magFilter=cn,i.needsUpdate=!0,i}var i_=16,Ep=256,Ec=new Map;function Tc(n={}){let t=i_++;return Ec.set(t,n),t}function Zn(n,t=1){return n*Ep+(t&255)}function Tp(n){return Math.floor(n/Ep)}var $e=class{constructor(){this.indices=[],this.p=[],this.n=[],this.m=[],this.i=[]}add(t,e,i){t.attributes.normal||t.computeVertexNormals();let s=t,r=this.m.length,o=s.index?.count??s.attributes.position.count;for(let u=0;u<o;u++)this.indices.push(r+(s.index?s.index.getX(u):u));let a=s.attributes.position,l=s.attributes.normal,c=a.count;for(let u=0;u<c;u++)this.p.push(a.getX(u),a.getY(u),a.getZ(u)),this.n.push(l.getX(u),l.getY(u),l.getZ(u)),this.m.push(e),this.i.push(i);t.dispose?.()}geometry(){let t=new Ye;return t.setAttribute("position",new Pe(this.p,3)),t.setAttribute("normal",new Pe(this.n,3)),t.setAttribute("aMat",new Pe(this.m,1)),t.setAttribute("aId",new Pe(this.i,1)),this.indices.length&&t.setIndex(this.indices),t.computeBoundingSphere(),t}},qn=class{constructor(t,e,i,s={},r=null){this.b=t,this.T=e,this.tag=i,this.info=s,this.objId=r!==null?r:Tc({...s,tag:i}),this.keys=new Map,this.nextSub=1}id(t){let e=t||"x";if(!this.keys.has(e)){let i=Math.min(255,this.nextSub++);this.keys.set(e,Zn(this.objId,i))}return this.keys.get(e)}add(t,e,i,s=null){t.applyMatrix4(this.T),this.b.add(t,e,s!==null?s:this.id(i))}},Mp=new be,bp=new Wn,Sp=new Ni,s_=new X,r_=new X,o_=new X(0,0,1);function oa(n){n.attributes.uv&&n.deleteAttribute("uv"),n.attributes.uv1&&n.deleteAttribute("uv1")}function Ac(n,t,e,i){return Sp.set(e[0],e[1],e[2],"XYZ"),bp.setFromEuler(Sp),Mp.compose(r_.set(t[0],t[1],t[2]),bp,s_.set(i[0],i[1],i[2])),n.applyMatrix4(Mp),oa(n),n}var q=(n,t,e=[0,0,0])=>Ac(new Us(1,1,1),n,e,t);function bt(n,t,e=14,i=[1,1,1],s=[0,0,0]){let r=new qo(1,e,Math.max(8,Math.round(e*.7)));return r.rotateX(Math.PI/2),Ac(r,n,s,[t*i[0],t*i[1],t*i[2]])}function At(n,t,e,i,s=14,r=[0,0,0]){let o=new sr(e,t,i,s,1);if(o.rotateX(Math.PI/2),o=Ac(o,n,r,[1,1,1]),s<=8){let a=o.toNonIndexed();return o.dispose(),a.computeVertexNormals(),a}return o}function qt(n,t,e,i,s=8){let r=new X(...n),o=new X(...t),a=o.clone().sub(r),l=a.length()||.001,c=new sr(i,e,l,s,1);c.rotateX(Math.PI/2);let u=a.normalize(),p=new Wn;return u.z<-.9999?p.setFromAxisAngle(new X(1,0,0),Math.PI):p.setFromUnitVectors(o_,u),c.applyMatrix4(new be().compose(r.add(o).multiplyScalar(.5),p,new X(1,1,1))),oa(c),c}function Ap(n,t,e){let i=[t[0]-n[0],t[1]-n[1]],s=Math.hypot(i[0],i[1])||1,r=[-i[1]/s,i[0]/s],o=[i[0]/s,i[1]/s],a=[n[0]+(t[0]-n[0])*.6,n[1]+(t[1]-n[1])*.6,n[2]+(t[2]-n[2])*.55],l=[a[0]+r[0]*e,a[1]+r[1]*e,a[2]-e*.5],c=[a[0]-r[0]*e,a[1]-r[1]*e,a[2]-e*.5],u=(_,m,g)=>{let b=Math.hypot(_,m,g)||1;return[_/b,m/b,g/b]},p=[n,l,t,n,t,c],d=u(o[0]*.3,o[1]*.3,1),f=[d,u(r[0],r[1],.6),d,d,d,u(-r[0],-r[1],.6)],h=new Ye;return h.setAttribute("position",new Pe(p.flat(),3)),h.setAttribute("normal",new Pe(f.flat(),3)),oa(h),h}function bi(n,t,e,i=1){let s=[t[0]-n[0],t[1]-n[1],t[2]-n[2]],r=Math.hypot(s[0],s[1])||1,o=-s[1]/r*e,a=s[0]/r*e,l=[n[0]+s[0]*.55,n[1]+s[1]*.55,n[2]+s[2]*.55],c=[l[0]+o,l[1]+a,l[2]-i*.6],u=[l[0]-o,l[1]-a,l[2]-i*.6],p=[l[0],l[1],l[2]+i],d=[n,p,c,n,u,p,p,t,c,p,u,t,n,c,u,c,t,u],f=(w,M,y)=>{let v=Math.hypot(w,M,y)||1;return[w/v,M/v,y/v]},h=[-s[1]/r,s[0]/r],_=[s[0]/r,s[1]/r],m=new Map([[n,f(0,0,1)],[p,f(_[0]*.15,_[1]*.15,1)],[t,f(_[0]*.55,_[1]*.55,.8)],[c,f(h[0],h[1],.42)],[u,f(-h[0],-h[1],.42)]]),g=f(_[0]*.2,_[1]*.2,-1),b=d.map((w,M)=>M<12?m.get(w):g),E=new Ye;return E.setAttribute("position",new Pe(d.flat(),3)),E.setAttribute("normal",new Pe(b.flat(),3)),E}function Dn(n,t,e){let i=new rr(n.map(r=>new Bt(r[0],r[1]))),s=new Wr(i,{depth:e-t,bevelEnabled:!1});return s.rotateX(Math.PI/2),s.translate(0,e,0),oa(s),s}function Rp(n,t,e){let i=new rr(n.map(r=>new Bt(r[0],r[1]))),s=new Wr(i,{depth:e-t,bevelEnabled:!1});return s.applyMatrix4(new be().set(0,0,1,t,1,0,0,0,0,1,0,0,0,0,0,1)),oa(s),s}function aa(n,t,e,i,s,{ridge:r=!0,sides:o=!0}={}){let a=rt=>new X(...rt),l=a(n),c=a(t),u=a(e),p=a(i),d=l.distanceTo(c),f=l.distanceTo(u)||1,h=c.clone().sub(l).normalize(),_=u.clone().sub(l).normalize(),m=new X().crossVectors(_,h).normalize();m.z<0&&m.negate();let g=((l.x+c.x)*3.17+(l.y+c.y)*1.93+(l.z+c.z)*.71)%97,b=1.7,E=Math.min(.2,b/d),w=Math.min(.2,b/f),M=(rt,gt)=>Array.from({length:gt},(_t,at)=>rt+(1-2*rt)*at/(gt-1)),y=[0,E*.2,E*.55,...M(E,Math.max(3,Math.round(d/2.4))),1-E*.55,1-E*.2,1],v=[...M(0,7).map(rt=>rt*(1-w)),1-w*.55,1-w*.2,1];r||v.splice(1,0,w*.2,w*.55,w),v.sort((rt,gt)=>rt-gt);let S=rt=>Math.sqrt(Math.max(0,1-(1-Math.min(rt/b,1))**2)),I=y.length,T=v.length,C=[],O=[],F=new X,L=new X,G=new X,W=new X(0,0,1/Math.max(.35,m.z));for(let rt=0;rt<T;rt++)for(let gt=0;gt<I;gt++){let _t=y[gt],at=1+Math.max(-.4,(ni(_t*d*.24+g,5.5+g,2)-.42)*4.4)/f,Rt=v[rt]*at;F.copy(l).lerp(c,_t),L.copy(u).lerp(p,_t),F.lerp(L,Rt);let Xt=S((at-Rt)*f);o&&(Xt*=S(Math.min(_t,1-_t)*d)),r||(Xt*=S(Rt*f));let Ut=ni(_t*d*.15+g*3.1,v[rt]*f*.15+g,2)-.5,ie=ni(_t*d*.45+g,v[rt]*f*.45+g*2.3,2)-.5,ae=s*Math.max(.35,1+Ut*1.5+ie*.45)*(.9+.3*v[rt])*(.3+.7*Xt);G.copy(m),r&&G.lerpVectors(W,m,ce(0,.3,v[rt])),O.push(F.x,F.y,F.z),C.push(F.x+G.x*ae,F.y+G.y*ae,F.z+G.z*ae)}let z=[];for(let rt=0;rt<T-1;rt++)for(let gt=0;gt<I-1;gt++){let _t=rt*I+gt;z.push(_t,_t+I,_t+1,_t+1,_t+I,_t+I+1)}new X().crossVectors(_,h).dot(m)<0&&z.reverse();let N=new Ye;N.setAttribute("position",new Pe(C,3)),N.setIndex(z),N.computeVertexNormals();let Z=[...N.attributes.normal.array];N.dispose();let J=(rt,gt)=>{let _t=gt.clone().addScaledVector(m,.55).normalize();for(let at=0;at<rt.length-1;at++){let Rt=C.length/3;for(let Xt of[rt[at],rt[at+1]])C.push(C[Xt*3],C[Xt*3+1],C[Xt*3+2]),Z.push(_t.x,_t.y,_t.z);for(let Xt of[rt[at],rt[at+1]])C.push(O[Xt*3]-m.x*.25,O[Xt*3+1]-m.y*.25,O[Xt*3+2]-m.z*.25),Z.push(_t.x,_t.y,_t.z);z.push(Rt,Rt+2,Rt+1,Rt+1,Rt+2,Rt+3)}},mt=[...Array(T).keys()],Mt=[...Array(I).keys()];J(mt.map(rt=>rt*I),h.clone().negate()),J(mt.map(rt=>rt*I+I-1),h),J(Mt.map(rt=>(T-1)*I+rt),_),r||J(Mt,_.clone().negate());let tt=new Ye;return tt.setAttribute("position",new Pe(C,3)),tt.setAttribute("normal",new Pe(Z,3)),tt.setIndex(z),tt}function fr(n,t,e=[0,0,0],i=!0){let s=new be().makeRotationFromEuler(new Ni(e[0],e[1],e[2],"XYZ")),r=new X(1,0,0).applyMatrix4(s),o=new X(0,1,0).applyMatrix4(s),a=new X(0,0,-t[2]/2+.15).applyMatrix4(s).add(new X(...n)),l=Math.abs(o.z)>=Math.abs(r.z),c=l?o:r,u=l?r:o;c.z>0&&c.negate();let p=(l?t[1]:t[0])/2,d=(l?t[0]:t[1])/2,f=(h,_)=>a.clone().addScaledVector(c,h*p).addScaledVector(u,_*d).toArray();return aa(f(-1,-1),f(-1,1),f(1,-1),f(1,1),t[2]*1.35,{ridge:i&&Math.abs(c.z)>.05})}function Rc(n,{closed:t=!1,start:e=null,end:i=null}={}){let s=n[0].length,r=n.flat(2),o=[],a=t?s:s-1;for(let p=0;p<n.length-1;p++)for(let d=0;d<a;d++){let f=p*s+d,h=p*s+(d+1)%s;o.push(f,f+s,h,h,f+s,h+s)}for(let[p,d,f]of[[e,0,!1],[i,n.length-1,!0]]){if(!p)continue;let h=r.length/3;r.push(...p);for(let _=0;_<a;_++){let m=d*s+_,g=d*s+(_+1)%s;f?o.push(h,g,m):o.push(h,m,g)}}let l=new Ye;l.setAttribute("position",new Pe(r,3)),l.setIndex(o),l.computeVertexNormals();let c=0,u=l.attributes.normal.array;for(let p=2;p<u.length;p+=3)c+=u[p];return c<0&&(o.reverse(),l.setIndex(o),l.computeVertexNormals()),l}function Si(n,t,e,i,s,r){let o=n*.731+t*.417+e*.29,a=10,l=[[.36,.95],[.68,.8],[.91,.5],[1.05,.1],[.9,-.2]].map(([c,u],p)=>Array.from({length:a},(d,f)=>{let h=f/a*Math.PI*2,_=ki(o+Math.cos(h)*1.7,o*1.9+Math.sin(h)*1.7)-.5,m=s*c*(1+_*.34*c),g=e+(i-e)*Math.min(c,1);return[n+Math.cos(h)*m,t+Math.sin(h)*m,g+r*u*(1+_*.5)-(p===3?_*r*.5:0)]}));return Rc(l,{closed:!0,start:[n,t,e+r*(1+(ki(o,o)-.5)*.35)]})}function zn(n,t,e,i){let s=t[0]-n[0],r=t[1]-n[1],o=t[2]-n[2],a=Math.hypot(s,r)||1,l=Math.hypot(a,o),c=-r/a,u=s/a,p=n[0]*.373+n[1]*.917+n[2],d=Math.max(3,Math.round(l/1.5)),f=[[-.84,-.3],[-1.05,.14],[-.9,.56],[-.5,.92],[0,1],[.5,.92],[.9,.56],[1.05,.14],[.84,-.3]],_=[0,.45/l,...Array.from({length:d-1},(g,b)=>(b+1)/d),1-.45/l,1].sort((g,b)=>g-b).map(g=>{let b=Math.min(g,1-g)*l,E=Math.sqrt(Math.max(0,1-(1-Math.min(b/.9,1))**2)),w=i*(.2+.8*E)*(1+(ki(p+g*l*.42,p)-.5)*1.1);return f.map(([M,y],v)=>{let S=e*(.6+.4*E)*(1+(ki(p+g*l*.7,v<4?3.1:8.7)-.5)*.45);return[n[0]+s*g+c*M*S,n[1]+r*g+u*M*S,n[2]+o*g+y*w]})}),m=(g,b)=>[g[0],g[1],(b[0][2]+b[4][2])/2];return Rc(_,{start:m(n,_[0]),end:m(t,_[_.length-1])})}function Qi(n,t,e,i,s,r=0){let o=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(o,a)||1,c=-a/l,u=o/l;u<0&&(c=-c,u=-u);let p=[n[0]+c*r,n[1]+u*r],d=[t[0]+c*r,t[1]+u*r],f=[d[0]-c*s,d[1]-u*s],h=[p[0]-c*s,p[1]-u*s];return Dn([p,d,f,h],e,i)}function Cp(n,t,e,i=9.5,s=4,r=3.2){let o=[],a=[];for(let d=0;d<10;d++){let f=d/10*Math.PI*2+Math.PI/2,h=d%2===0?i:s;a.push([n+Math.cos(f)*h,t,e+Math.sin(f)*h])}let l=[n,t-r,e],c=[n,t+r,e],u=(d,f,h)=>{o.push(d[0],d[1],d[2],f[0],f[1],f[2],h[0],h[1],h[2])};for(let d=0;d<10;d++){let f=a[d],h=a[(d+1)%10];u(l,f,h),u(c,h,f)}let p=new Ye;return p.setAttribute("position",new Pe(o,3)),p.computeVertexNormals(),p}function Vs(n,t,e,i=56,s=.8){let r=new sr(1,1,s,i);return r.rotateX(Math.PI/2),Ac(r,n,[0,0,0],[t,e,1])}function Pp(n,t,e,i,s,r,o,a,l=64,c=null,u=.22){let p=[0,.25,.5,.78,1],d=[0,.72,1,.62,-.15],f=p.length,h=[],_=[];for(let g=0;g<=l;g++){let b=g/l*Math.PI*2,E=Math.cos(b),w=Math.sin(b),M=1;if(c!==null){let v=Math.abs((b-c+Math.PI*3)%(Math.PI*2)-Math.PI);M=ce(u*.45,u*1.35,v)}let y=a*(.9+.1*Math.sin(b*5+.7))*(.12+.88*M);for(let v=0;v<f;v++){let S=p[v],I=i+(r-i)*S,T=s+(o-s)*S;h.push(n+E*I,t+w*T,e+d[v]*y)}}for(let g=0;g<l;g++)for(let b=0;b<f-1;b++){let E=g*f+b,w=(g+1)*f+b,M=(g+1)*f+(b+1),y=g*f+(b+1);_.push(E,y,M,E,M,w)}let m=new Ye;return m.setAttribute("position",new Pe(h,3)),m.setIndex(_),m.computeVertexNormals(),m}var wc=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function ki(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(wc(e,i)*(1-o)+wc(e+1,i)*o)*(1-a)+(wc(e,i+1)*(1-o)+wc(e+1,i+1)*o)*a}function ni(n,t,e=4){let i=.5,s=0,r=1;for(let o=0;o<e;o++)s+=i*ki(n*r,t*r),r*=2,i*=.5;return s}function Cc(n,t,e=4){let i=.5,s=0,r=1,o=1;for(let a=0;a<e;a++){let l=1-Math.abs(2*ki(n*r,t*r)-1);l=l*l*o,o=Math.min(1,Math.max(.25,l*1.8)),s+=i*l,r*=2.05,i*=.5}return s}var ce=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};var x={},Pc=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),r=o=>Math.round((i>>o&255)*(1-e)+(s>>o&255)*e);return"#"+(1<<24|r(16)<<16|r(8)<<8|r(0)).toString(16).slice(1)},a_=n=>[Pc(n,"#0d1138",.55),Pc(n,"#1d2258",.26),n,Pc(n,"#fff3de",.26),Pc(n,"#ffffff",.46)],hn=(n,t)=>ee("c"+n,a_(n),t),l_=["#2d3d82","#526ac2","#88a1ea","#c2d3fa","#eaf1ff","#ffffff"];function c_(){x.snow=ee("snow",l_,{noise:.04,kind:13}),x.roofSnow=ee("roofSnow",["#2a397a","#4e66bc","#849de6","#bfd1f8","#e8f0ff","#fdfeff"],{noise:.06,kind:9}),x.snowrim=ee("snowrim",["#3c4e9a","#6880d4","#a4b9f4","#dce7ff","#fcfdff"],{noise:.04,kind:13}),x.ground=ee("ground",["#233070","#4256ad","#6e85d8","#a2b7f2","#d6e2fc","#f4f8ff"],{noise:.07,kind:13}),x.drift=ee("drift",["#364892","#6279cc","#9cb2f0","#d6e3ff","#fafcff"],{noise:.05,kind:13}),x.snowcover=ee("snowcover",["#233070","#4256ad","#6e85d8","#a2b7f2","#d6e2fc","#f4f8ff"],{noise:.05,kind:12}),x.roof=ee("roof",["#1c244e","#303d76","#4a5ca0","#6c80c6"],{noise:.08,kind:10}),x.slate=ee("slate",["#121a44","#222e68","#384a8e","#556cb6"],{noise:.07,kind:10}),x.shingleWood=ee("shingleWood",["#20130b","#3b2415","#5a3822","#7c5033","#9a6846"],{noise:.07,kind:10}),x.plaster=ee("plaster",["#625080","#9282a8","#c8b6c4","#eedcd6","#fbf2ea"],{noise:.05}),x.timber=ee("timber",["#1e110a","#3b2214","#5c3822","#7e5032"],{noise:.05,kind:3}),x.brick=ee("brick",["#542430","#8a3c3e","#bc5a42","#dc7e54","#f2a672"],{noise:.08,kind:1}),x.stone=ee("stone",["#3a3c62","#5c608a","#868ab0","#b2b6d6"],{noise:.08,kind:2}),x.stonel=ee("stonel",["#5c4c62","#8c746c","#bc9e8a","#e0c4a8","#f4dec2"],{noise:.08,kind:2}),x.wood=ee("wood",["#2c1a0e","#4e301c","#724828","#96643a","#b6804e"],{noise:.06,kind:3}),x.woodd=ee("woodd",["#1a0f08","#301d11","#4c301c","#684428"],{noise:.05,kind:3}),x.dark=ee("dark",["#06081e","#101330","#1c2046"],{noise:.02}),x.iron=ee("iron",["#0f1124","#222540","#3a3f5e","#606686"],{noise:.03}),x.green=ee("green",["#072620","#104836","#1e724a","#349c60"],{noise:.07}),x.pine=ee("pine",["#051913","#0b3123","#154e36","#246d4a","#398960"],{noise:.09,kind:6}),x.xmasA=ee("xmasA",["#051913","#0b3123","#154e36","#246d4a","#398960"],{noise:.09}),x.xmasB=ee("xmasB",["#041510","#092b1f","#134732","#226545","#37835c"],{noise:.09}),x.spruceA=ee("spruceA",["#041510","#092b1f","#134732","#226545","#37835c"],{noise:.09,kind:6}),x.spruceB=ee("spruceB",["#05181b","#0b2f31","#164d4b","#266d66","#3d8b80"],{noise:.09,kind:6}),x.spruceC=ee("spruceC",["#06170f","#0e2f1d","#1b4b2f","#2d6a42","#438858"],{noise:.09,kind:6}),x.spruceDark=ee("spruceDark",["#030f0b","#062017","#0e3726","#195038","#2a6b4d"],{noise:.1,kind:6}),x.pineOlive=ee("pineOlive",["#08160b","#132d17","#234925","#386836","#50874b"],{noise:.1,kind:6}),x.firBlue=ee("firBlue",["#05161c","#0b2c36","#164854","#266874","#3d8996"],{noise:.09,kind:6}),x.larchWinter=ee("larchWinter",["#23160d","#432b19","#6b4528","#94643c","#ba8656"],{noise:.08,kind:3}),x.fir=x.spruceA,x.birch=ee("birch",["#4c4a5e","#807e92","#bab8c8","#e2e0ea","#f8f8fc"],{noise:.08,kind:3}),x.red=ee("red",["#420c1e","#841628","#c22230","#ea423e","#ff7c5e"],{noise:.03}),x.redS=ee("redS",["#601222","#aa1e2e","#e23840","#ff6a58"],{noise:.02}),x.burgundy=ee("burgundy",["#320a1c","#68142e","#9c2242","#cc3e5a"],{noise:.03}),x.cream=ee("cream",["#70608e","#b0a0b8","#e0d4da","#fff8f2"],{noise:.03}),x.orange=ee("orange",["#4e1c10","#923e16","#d4701e","#f6aa3e","#ffd676"],{noise:.05}),x.gold=ee("goldm",["#603e10","#a4701e","#e0a632","#ffde66"],{noise:.02}),x.copper=ee("copper",["#482014","#823c22","#be6236","#e68e54"],{noise:.04}),x.skin=ee("skin",["#a4604c","#d28a68","#f0b692","#ffd8ba"],{noise:.01}),x.blush=ee("blush",["#9c404a","#dc6a74","#ff9ea4"],{noise:.01}),x.ice=ee("icesurf",["#122c88","#1c44b2","#2c64d8","#4c88f0","#7ebaff"],{noise:.04,kind:4}),x.iceline=ke("iceline","#d4ecff",0,.78),x.icicle=ke("icicle","#9cedff",0,.9),x.cobA=ee("cobA",["#604268","#926c8c","#c098ac","#e6c0c0"],{noise:.12,kind:2}),x.cobB=ee("cobB",["#424482","#6466a8","#8c8ec8","#b8bae6"],{noise:.12,kind:2}),x.cobbleStreet=ee("cobStreet",["#2e3358","#48507d","#6c75a6","#959ec9","#bcc4e6"],{noise:.1,kind:7}),x.cobbleAlley=ee("cobAlley",["#242748","#3b4069","#59608f","#8088b5"],{noise:.11,kind:7}),x.larch=ee("larch",["#28150b","#472815","#6e4222","#945d33","#b87a49"],{noise:.07,kind:8}),x.ochre=ee("ochre",["#5e4538","#947052","#c8a074","#ebd0a4","#faebd0"],{noise:.05}),x.sageWall=ee("sageW",["#3a4c56","#5e767c","#88a4a2","#b8d0c8","#dcece4"],{noise:.05}),x.roseWall=ee("roseW",["#5e3a4c","#925e6e","#c48c96","#e6b8bc","#f8dce0"],{noise:.05}),x.terracotta=ee("terracotta",["#321214","#5c201e","#8e362c","#bd523e","#dc7458"],{noise:.07,kind:10}),x.lamp=ke("lamp","#ffe46c",12,1.26),x.festoon=ke("festoon","#ffd658",14,1.2),x.gstar=ke("gstar","#ffe84c",11,1.34),x.gold1=ke("gold1","#ffd640",9,1.22),x.gold2=ke("gold2","#fff4b0",10,1.18),x.fairyR=ke("fairyR","#ff664c",9,1.18),x.gem1=ke("gem1","#98dcff",9,1.08),x.gem2=ke("gem2","#f0a6ff",10,1.08),x.flake=ke("flake","#f6faff",10,1.04),x.chalk=ke("chalk","#e4eefa",0,.88),x.warm=ke("warm","#bc5e20",7,1.05),x.warm2=ke("warm2","#e88c36",7,1.14),x.ember=ke("ember","#ff6822",7,1.25),x.candle=ke("candle","#ffe26a",7,1.2),x.face=ke("face","#faeca8",13,1.1),x.bell=ee("bellm",["#745012","#b88220","#f0c43e","#fff28c"],{noise:.02}),x.stain1=ke("stain1","#ffba34",13,1.16),x.stain2=ke("stain2","#ea4232",13,1.12),x.stain3=ke("stain3","#46aaf2",13,1.12),x.dog=ee("dog",["#804612","#b26216","#e0902e","#f6b856"],{noise:.02}),x.dogw=ee("dogw",["#9090ae","#cacae2","#f0f0ff","#ffffff"],{noise:.02}),x.coal=ee("coal",["#08081e","#14142e","#242444"],{noise:.02}),x.carrot=ee("carrot",["#842e0a","#ca6012","#f69222","#ffba56"],{noise:.02}),x.foam=ee("foam",["#90807e","#d0c0ac","#f8eee0","#ffffff"],{noise:.02}),x.mug=ee("mug",["#2e160a","#522c12","#92562a","#d08a4e"],{noise:.02}),x.gblue=ee("gblue",["#1e2e82","#304cbc","#5078e8","#90b4ff"],{noise:.02}),x.gpur=ee("gpur",["#401c62","#7230a0","#a858d2","#de98f6"],{noise:.02})}c_();var Qr=n=>ke("glowwin"+n,"#ffc234",n,1.24),h_=n=>ke("glowwinC"+n,"#ffea8c",n,1.34),ha=n=>ke("glowbulb"+n,"#ffd650",n,1.22),u_=n=>ke("glowbulbB"+n,"#fff6ae",n,1.2);function Xs(n,t,e,i,s,r="front",o="wreath"){let l=r==="left"||r==="right",c=r==="front"||r==="left"?-1:1;for(let d=0;d<12;d++){let f=d/12*Math.PI*2,h=l?[t,e+Math.cos(f)*s,i+Math.sin(f)*s]:[t+Math.cos(f)*s,e,i+Math.sin(f)*s];n.add(bt(h,s*.34,8),x.green,o)}let u=l?[t+c*.6,e,i-s*.92]:[t,e+c*.6,i-s*.92],p=l?[.8,s*1.05,s*.62]:[s*1.05,.8,s*.62];n.add(q(u,p),x.redS,o)}function ve(n,t,e,i,s,r,o,a,l={}){let{planter:c=!0,shutters:u=!1}=l,p=t==="left"||t==="right",d=t==="front"||t==="left"?-1:1,f=(_,m,g)=>p?[e+d*m,_,g]:[_,e+d*m,g],h=(_,m,g)=>p?[m,_,g]:[_,m,g];if(n.add(q(f(i,.55,s),h(r+2.6,1.4,o+2.6)),x.timber,"win"),n.add(q(f(i,1.05,s),h(r,.7,o)),Qr(a),"win"),n.add(q(f(i,1.25,s-o*.06),h(r*.66,.5,o*.66)),h_(a),"win"),n.add(q(f(i,1.5,s),h(.85,.6,o+.2)),x.timber,"win"),n.add(q(f(i,1.5,s),h(r+.2,.6,.85)),x.timber,"win"),n.add(q(f(i,1.4,s+o/2+1.4),h(r+2.8,1.6,.95)),x.snowrim,"rsnow"),u)for(let _ of[-1,1])n.add(q(f(i+_*(r/2+2.2),.9,s),h(2.2,.9,o+1.2)),x.green,"shut");if(c){n.add(q(f(i,2.1,s-o/2-1.5),h(r+1.8,2.2,1.7)),x.wood,"plant"),n.add(q(f(i,2.1,s-o/2-.5),h(r+1.6,2.3,.85)),x.snowrim,"rsnow");for(let _=0;_<3;_++)n.add(bt(f(i-r/3+_*r/3,2.5,s-o/2-.3),1.1,8),x.green,"plant");n.add(bt(f(i+(Ve()-.5)*r*.5,3.2,s-o/2-.1),.5,6),x.redS,"plant")}}function la(n,t,e){t.forEach((i,s)=>{n.add(bt(i,.88,8),s%3===0?u_(e):ha(e),"bulbs")})}function Ip(n,t={}){let e=t.hw??25,i=t.d??34,s=i/2,r=t.wh??33,o=t.rise??23,a=!!t.brick,l=t.gi??1,c=4.6,u=4.2,p=a?x.brick:x.plaster,d=3.2,f=d+r,h=f+o,_=o/e,m=L=>h-Math.abs(L)*_;if(n.add(q([0,0,d/2],[2*e+2.4,i+2.4,d]),x.stone,"found"),n.add(Dn([[-e,d],[e,d],[e,f],[0,h-.4],[-e,f]],-s,s),p,"wall"),a)for(let L of[-1,1])for(let G of[-1,1])n.add(q([L*e,G*s,d+r/2],[2.4,2.4,r]),x.stone,"quoin");else{for(let L of[-s,s]){let G=L<0?-1:1,W=L+G*.45;for(let z of[-e,-e*.5,0,e*.5,e]){let et=z===0?h-d-.8:Math.abs(z)<e?m(z)-d-.6:r;n.add(q([z,W,d+et/2],[1.7,.9,et]),x.timber,"beam")}for(let z of[d+.5,d+r*.5,f-.5])n.add(q([0,W,z],[2*e+.8,.9,1.7]),x.timber,"beam");for(let z of[-1,1])n.add(qt([z*e*.5,W,d+r*.5],[z*e,W,f],.78,.78,6),x.timber,"beam"),n.add(qt([z*e*.5,W,d+r*.5],[z*e*.14,W,d+.8],.78,.78,6),x.timber,"beam")}for(let L of[-e,e]){let G=L<0?-1:1,W=L+G*.45;for(let z of[-s,-s*.33,s*.33,s])n.add(q([W,z,d+r/2],[.9,1.7,r]),x.timber,"beam");for(let z of[d+.5,d+r*.5,f-.5])n.add(q([W,0,z],[.9,i+.8,1.7]),x.timber,"beam");for(let z of[-1,1])n.add(qt([W,z*s*.33,d+r*.5],[W,z*s,f],.75,.75,6),x.timber,"beam")}}let g=7.4,b=9;n.add(q([0,-s-1.5,1],[10.6,3.2,2]),x.stone,"found"),n.add(q([0,-s-.5,d+7.6],[8.8,1.4,15.2]),x.woodd,"door"),n.add(q([0,-s-1.3,d+7.4],[6.6,.7,13.4]),x.wood,"door"),n.add(bt([2,-s-1.9,d+6.8],.65,8),x.gold,"door"),n.add(q([0,-s-2.3,d+15.8],[10.8,3.8,1.3]),x.woodd,"door"),n.add(q([0,-s-2.3,d+16.9],[11.2,4.2,1.2]),x.snowrim,"rsnow"),Xs(n,0,-s-2,d+10.6,2.4,"front","wreath"),n.add(q([-5.8,-s-1.8,d+12.2],[1.5,1.5,2.4]),ha(l),"bulbs");for(let L of[-e*.62,e*.62])ve(n,"front",-s,L,d+9.4,g,b,l,{planter:!0,shutters:a});for(let L of[-e*.46,e*.46])ve(n,"front",-s,L,d+24.4,g*.88,b*.86,l,{planter:!a,shutters:a});ve(n,"front",-s,0,f+o*.38,6.8,8.2,l,{planter:!1});for(let L of[-e*.54,e*.54])ve(n,"back",s,L,d+9.4,g,b,l,{planter:!0,shutters:a}),ve(n,"back",s,L,d+24.4,g*.86,b*.84,l,{planter:!1,shutters:a});ve(n,"back",s,0,f+o*.38,6.4,7.6,l,{planter:!1});for(let[L,G]of[["left",-e],["right",e]])for(let W of[-s*.48,s*.48])ve(n,L,G,W,d+9.4,6.6,8.6,l,{planter:!0,shutters:a}),ve(n,L,G,W,d+24.4,6.2,8,l,{planter:!1,shutters:a});let E=a?x.terracotta:l%2===0?x.slate:x.shingleWood,w=e+c,M=m(w),y=-s-u,v=s+u,S=Math.max(e*.65,w-1.5),I=m(S);for(let L of[-1,1]){n.add(Qi([0,h+.6],[L*w,M+.6],y,v,2.5,0),E,"roof"),Ic(n,[0,h+.6],[L*S,I+.6],y+.7,v-.7,1.9);let G=L*w*.75,W=m(Math.abs(G))+2.35}if(i>=31){let L=t.chimLeft?1:-1,G=L*e*.46,W=m(Math.abs(G))+1.4;n.add(q([G+L*1.4,-s*.12,W],[e*.48,6.4,5.4]),p,"wall"),n.add(q([G+L*(e*.24+1.55),-s*.12,W+.2],[.7,3,3.4]),Qr(l),"win");for(let z of[-1,1])n.add(q([G+L*1.6,-s*.12+z*2,W+3.4],[e*.56,4.4,.9],[-z*.48,0,0]),E,"roof"),n.add(fr([G+L*1.5,-s*.12+z*1.85,W+4],[e*.5,4,.7],[-z*.48,0,0]),x.roofSnow,"rsnow")}for(let[L,G]of[[y-.5,-1],[v+.5,1]]){let W=[];for(let z of[-1,1])for(let et=0;et<=6;et++){let N=z*w*et/6;W.push([N,L,m(N)+.2])}G<0?la(n,W,t.bulbGi??6):la(n,W.filter((z,et)=>et%2===0),t.bulbGi??6)}for(let L of[-1,1])for(let G=0;G<7;G++)if(Ve()<.72){let W=-s+G*i/6;n.add(qt([L*w,W,M-.8],[L*w,W,M-Be(3,7.2)],.52,.05,6),x.icicle,"ice")}let T=e*(t.chimLeft?-.44:.44),C=s*.25,O=h+12.5,F=m(T)-4;return n.add(q([T,C,(F+O)/2],[7.2,7.2,O-F]),x.brick,"chim"),n.add(q([T,C,O-.5],[8.6,8.6,1.5]),x.stone,"chim"),Gp(n,T,C,O+.25,4.3),{chimney:[T,C,O+2.4],hw:e,hd:s,zR:h}}var ca=[{name:"Gl\xFChwein & Spiced Cider",stripeA:"red",stripeB:"cream",msg:"Steaming Gl\xFChwein & spiced hot cider!"},{name:"Raclette & Fondue Hut",stripeA:"burgundy",stripeB:"gold",msg:"Melted alpine Raclette over warm bread!"},{name:"Bratwurst & Pretzel Grill",stripeA:"red",stripeB:"cream",msg:"Sizzling N\xFCrnberg sausages & warm pretzels!"},{name:"Roasted Chestnuts",stripeA:"burgundy",stripeB:"gold",msg:"Hot roasted chestnuts in paper cones!"},{name:"Lebkuchen Gingerbread",stripeA:"burgundy",stripeB:"cream",msg:"Warm honey Lebkuchen & frosted hearts!"},{name:"Stollen & Marzipan",stripeA:"red",stripeB:"cream",msg:"Dresdner Christstollen & almond marzipan!"},{name:"Candied Almonds & Cr\xEApes",stripeA:"green",stripeB:"cream",msg:"Cinnamon roasted almonds & sweet cr\xEApes!"},{name:"Hot Spiced Apple Punch",stripeA:"red",stripeB:"gold",msg:"Cinnamon apple Kinderpunsch & cloves!"},{name:"Hand-Carved Wooden Toys",stripeA:"green",stripeB:"cream",msg:"Erzgebirge wooden trains & rocking horses!"},{name:"Nutcrackers & Music Boxes",stripeA:"burgundy",stripeB:"cream",msg:"Hand-painted nutcrackers & Swiss music boxes!"},{name:"Beeswax Candles & Lanterns",stripeA:"green",stripeB:"gold",msg:"Golden beeswax candles & brass star lanterns!"},{name:"Alpine Wool & Mittens",stripeA:"red",stripeB:"cream",msg:"Hand-knitted wool scarves, hats & mittens!"},{name:"Blown Glass Baubles",stripeA:"green",stripeB:"cream",msg:"Hand-blown silvered glass tree ornaments!"},{name:"Pine Wreaths & Mistletoe",stripeA:"green",stripeB:"gold",msg:"Fresh fir Advent wreaths & red ribbons!"},{name:"Church-Steps Choir Cocoa",stripeA:"burgundy",stripeB:"cream",msg:"Whipped-cream hot cocoa by the church steps!"},{name:"Rinkside Waffles & Cocoa",stripeA:"red",stripeB:"cream",msg:"Crisp Belgian waffles & hot chocolate by the ice!"}];function Lp(n,t={}){let s=t.gi??7,r=t.theme??0,o=ca[r%ca.length],a=ha(s),l=23;n.add(q([0,0,.8],[32+2.2,16+2.2,1.6]),x.woodd,"base"),n.add(q([0,0,.45],[32+3.4,16+3.4,.9]),x.snowrim,"rsnow");for(let y of[-1,1]){for(let v of[-1,1])n.add(q([y*15,v*7,1.4+l/2],[2.1,2.1,l]),x.wood,"post");n.add(q([y*(16-.9),.5,6.2],[1.4,16-2.4,9.6]),x.woodd,"wall"),n.add(q([y*(16-.9),0,l+.6],[1.8,16,1.8]),x.wood,"post"),n.add(qt([y*(16-1.4),-7,l-5],[y*10,-7,l+.4],.7,.7,6),x.wood,"post")}n.add(q([0,-7,l+.6],[32,1.8,1.8]),x.wood,"post"),n.add(q([0,7,l+.6],[32,1.8,1.8]),x.wood,"post"),n.add(q([0,8-.9,1.4+l/2],[30,1.6,l]),x.wood,"wall"),n.add(q([0,6,l*.58],[32-4.4,.9,l*.5]),x.warm,"back"),n.add(q([0,8-2.4,l*.6],[32-8.8,.7,l*.34]),x.warm2,"back");for(let y of[-10,0,10])n.add(q([y,8+.1,1.4+l/2],[1.4,.8,l]),x.woodd,"post");n.add(q([0,8+.1,12],[32-1.5,.8,1.4]),x.woodd,"post"),ve(n,"back",8+.1,0,16.5,7,6,s,{planter:!1,shutters:!0});for(let y=0;y<4;y++)n.add(At([-8+y%2*2.2,8+2.2,2.4+Math.floor(y/2)*1.8],1.1,1.1,5.2,10,[0,Math.PI/2,0]),x.wood,"goods");n.add(q([8.5,8+2.4,4],[5.4,4.2,5.4]),x.wood,"goods"),n.add(q([8.5,8+2.4,7],[5.6,4.4,.8]),x.snowrim,"rsnow"),n.add(q([0,-8+2.6,6],[32-1.6,5,9.4]),x.wood,"counter"),n.add(q([0,-8+2.6,11.1],[32,5.8,1.2]),x.cream,"counter");let c=null;if(r===0){n.add(At([-6.5,-8+2.6,14.2],3.8,3.4,4.6,14),x.copper,"goods"),n.add(At([-6.5,-8+2.6,16.5],3.1,3.1,.6,14),x.ember,"goods");for(let y=0;y<5;y++){let v=0+y*3;n.add(At([v,-8+2.4,13.3],1.1,1.2,2.6,10),y%2?x.redS:x.mug,"goods"),n.add(At([v,-8+2.4,14.7],1,1,.6,10),x.foam,"goods")}for(let y of[-8,0,8])n.add(At([y,8-3.6,14.2],2.6,2.6,5,12,[Math.PI/2,0,0]),x.wood,"goods");c=[-6.5,-8+2.6,17.5]}else if(r===1){for(let y of[-9.5,0,9.5])n.add(bt([y-1,-8-1.4,l-6.8],1.45,10),x.orange,"heart"),n.add(bt([y+1,-8-1.4,l-6.8],1.45,10),x.orange,"heart"),n.add(qt([y,-8-1.4,l-9.8],[y,-8-1.4,l-6.4],.12,2.2,6),x.orange,"heart"),n.add(bt([y,-8-2.2,l-7.3],.6,6),x.cream,"heart");for(let y=0;y<5;y++){let v=-10+y*5;n.add(q([v,-8+2.6,13.4],[3.4,3,2.8]),x.orange,"goods"),n.add(q([v,-8+2.6,15],[3.6,3.2,.9]),x.cream,"goods"),n.add(bt([v,-8+2.6,15.8],.65,6),x.redS,"goods")}}else if(r===2){let y=[x.redS,x.gold1,x.gblue,x.gpur,x.green,x.gold];for(let v=0;v<5;v++){let S=-10+v*5;n.add(q([S,-8+2.6,13.6],[3.2,3,3.2]),y[v%y.length],"goods"),n.add(q([S,-8+2.6,13.6],[3.4,.7,3.4]),x.gold,"goods")}for(let v of[-1,1]){let S=v*12;n.add(At([S,-8+2.2,13.8],1.2,1.2,3.8,10),x.redS,"goods"),n.add(bt([S,-8+2.2,16.4],1.2,10),x.skin,"goods"),n.add(At([S,-8+2.2,18],1.1,1.3,1.8,10),x.dark,"goods")}for(let v=0;v<5;v++){let S=-10+v*5;n.add(bt([S,-8-1.2,l-6.8],1.35,10),[x.redS,x.gold1,x.gem1,x.gem2,x.redS][v],"heart")}}else if(r===3){for(let y of[-9,0,9])Xs(n,y,8-2.6,15.6,3.2,"front","wreath");for(let y=0;y<6;y++){let v=-10+y*4,S=2.4+y%3*1.1;n.add(At([v,-8+2.6,11.9+S/2],.9,.9,S,10),y%2?x.cream:x.redS,"goods"),n.add(bt([v,-8+2.6,12.4+S],.62,6),x.candle,"bulbs")}}else{n.add(At([-6,-8+2.6,13.9],3.2,4,3.8,12),x.iron,"goods"),n.add(bt([-6,-8+2.6,16],3,10,[1,1,.5]),x.ember,"bulbs");for(let y=0;y<4;y++){let v=1.2+y*3.6;n.add(At([v,-8+2.6,13.2],1.5,1.8,2.6,10),x.wood,"goods"),n.add(bt([v,-8+2.6,14.7],1.5,8,[1,1,.6]),x.orange,"goods")}c=[-6,-8+2.6,17.2]}let u=x[o.stripeA]??x.red,p=x[o.stripeB]??x.cream,d=8,f=32/d;for(let y=0;y<d;y++){let v=-16+f*(y+.5);n.add(q([v,-8-1.6,l-1.2],[f+.1,5.4,1.1],[.42,0,0]),y%2?p:u,"awn")}let h=l+1.4,_=8.4,m=h+_,g=3.2,b=3.2,E=_/16,w=16+g,M=m-w*E;n.add(Dn([[-16,h],[16,h],[0,m-.4]],-8,8),x.woodd,"wall");for(let y of[-1,1])n.add(Qi([0,m+.4],[y*w,M+.4],-8-b,8+b,2,0),x.roof,"roof"),Ic(n,[0,m+.4],[y*(w-.2),M+.4+.2*E],-8-b,8+b,2.1);for(let y=0;y<=12;y++){let v=-16+y*16*2/12,S=Math.sin(y/12*Math.PI*3)*.8;n.add(bt([v,-12,l-2.8+S],1.55,8,[1.2,.9,.9]),x.green,"garl"),y%2===0&&n.add(bt([v,-8-4.7,l-3.8+S],.8,6),a,"bulbs")}return n.add(q([-1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,.45]),x.redS,"bow"),n.add(q([1.4,-8-4.6,l-2.6],[2.8,.9,2],[0,0,-.45]),x.redS,"bow"),n.add(bt([0,-8-4.8,l-2.6],1,8),x.redS,"bow"),n.add(q([-16-1.4,-8+.5,l-4.2],[2,2,3]),x.lamp,"lantern"),n.add(q([-16-1.4,-8+.5,l-2.4],[2.4,2.4,.7]),x.iron,"lantern"),n.add(q([16+3.8,-8-.5,6.8],[5.8,1.2,10.6],[0,0,.14]),x.dark,"board"),n.add(q([16+3.8,-8-1.2,8.4],[4,.4,.55],[0,0,.14]),x.chalk,"board"),n.add(q([16+3.8,-8-1.2,6.5],[3,.4,.55],[0,0,.14]),x.chalk,"board"),{steam:c,topL:[-16,-8,h],topR:[16,-8,h]}}function Dp(n){n.add(q([0,0,2],[26+3.6,26+3.6,4]),x.stone,"foot"),n.add(q([0,0,4+56/2],[26,26,56]),x.stonel,"tower");for(let b of[22,37,58.5])n.add(q([0,0,b],[26+2.2,26+2.2,1.8]),x.stone,"course");for(let b of[-1,1])for(let E of[-1,1])n.add(q([b*13,E*13,60/2],[3,3,58]),x.stone,"quoin");let r=47.5,o=(b,E,w)=>{n.add(At(b,7.6,7.6,1.6,24,E),x.gold,"clock");let M=E[0]!==0?[b[0],b[1]-.6,b[2]]:[b[0]+(b[0]<0?-.6:.6),b[1],b[2]];if(n.add(At(M,6.5,6.5,1.2,24,E),x.face,"clock"),w)for(let y=0;y<12;y++){let v=y/12*Math.PI*2,S=y%3===0?5.1:5.3,I=y%3===0?.85:.48;n.add(q([Math.sin(v)*S,M[1]-.7,r+Math.cos(v)*S],[I,.4,I]),x.dark,"clock")}};o([0,-13-.7,r],[Math.PI/2,0,0],!0),o([-13-.7,0,r],[0,Math.PI/2,0],!1),o([13+.7,0,r],[0,Math.PI/2,0],!1);for(let b of[-1,1])n.add(q([b*(13+1.9),0,r+1.6],[.4,.8,3.8]),x.dark,"clock"),n.add(q([b*(13+1.9),1.3,r],[.4,3,.8]),x.dark,"clock");n.add(q([0,-15,1.2],[13,4.4,2.4]),x.stone,"foot"),n.add(q([0,-13-.5,13.5],[10.4,1.8,19.4]),x.stone,"door"),n.add(Dn([[-5.2,23.2],[5.2,23.2],[0,29.8]],-13-1.4,-13+.4),x.stone,"door"),n.add(q([0,-13-1.1,11.8],[7.2,.9,15]),x.woodd,"door"),Xs(n,0,-13-1.8,14.8,2.5,"front","wreath");for(let b of[-1,1])n.add(q([b*7.8,-13-1.6,16],[2,2,3.2]),x.lamp,"lantern"),n.add(q([b*7.8,-13-1.6,17.9],[2.5,2.5,.8]),x.iron,"lantern");n.add(At([0,-13-.7,33.2],4.2,4.2,1.2,18,[Math.PI/2,0,0]),x.stone,"stain"),n.add(At([0,-13-1.1,33.2],3.3,3.3,.9,18,[Math.PI/2,0,0]),x.stain1,"stain"),n.add(At([0,-13-1.4,33.2],1.6,1.6,.7,14,[Math.PI/2,0,0]),x.stain2,"stain"),n.add(q([0,0,60+.8],[26+1.4,26+1.4,1.6]),x.stone,"course");for(let b of[-1,1])for(let E of[-1,1])n.add(q([b*11,E*11,60+21/2],[4,4,21]),x.stonel,"belfry"),n.add(q([b*(13-4.2),E*(13-1.8),81-2.8],[2.4,3.4,2.6]),x.stone,"belfry"),n.add(q([b*(13-1.8),E*(13-4.2),81-2.8],[3.4,2.4,2.6]),x.stone,"belfry");n.add(q([0,-13+1.8,80],[26,3.4,2]),x.stone,"course"),n.add(q([0,13-1.8,80],[26,3.4,2]),x.stone,"course"),n.add(q([-13+1.8,0,80],[3.4,26,2]),x.stone,"course"),n.add(q([13-1.8,0,80],[3.4,26,2]),x.stone,"course"),n.add(q([0,0,81-2.6],[22,2,2]),x.woodd,"belfry"),n.add(bt([0,0,81-1.5],1.5,8),x.face,"lantern"),n.add(q([0,0,81+1.4],[26+3.4,26+3.4,2.8]),x.stone,"cornice"),n.add(q([0,0,81+3.2],[26+3.6,26+3.6,1.4]),x.snowrim,"rsnow"),n.add(q([0,0,81+5.6],[26-1.2,26-1.2,5.2]),x.stonel,"bellcap");let a=81+8.2,l=52;n.add(At([0,0,a+l/2],13*1.34,.45,l,4,[0,0,Math.PI/4]),x.slate,"spire"),n.add(At([0,0,a+4.8],13*1.39,13*1.13,9.6,4,[0,0,Math.PI/4]),x.snow,"rsnow"),n.add(At([0,0,a+l-5.5],4.2,.52,11,4,[0,0,Math.PI/4]),x.snowrim,"rsnow");for(let[b,E]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let w=b*11.4,M=E*(13-1.6);n.add(qt([w,M,a],[w,M,a+8.5],1.8,.2,6),x.slate,"pin"),n.add(bt([w,M,a+9],1,8),x.gold,"pin")}let c=a+l;n.add(q([0,0,c+4.4],[1.4,1.4,8.8]),x.gstar,"cross"),n.add(q([0,0,c+6.6],[5.8,1.4,1.4]),x.gstar,"cross");let u=16.5,p=12,d=63,f=32,h=20;n.add(q([0,(p+d)/2,2],[u*2+2.4,d-p+2.4,4]),x.stone,"foot"),n.add(Dn([[-u,4],[u,4],[u,4+f],[0,4+f+h-.5],[-u,4+f]],p,d),x.stonel,"nave");for(let b of[-1,1]){for(let E=0;E<3;E++){let w=p+10+E*15;n.add(q([b*(u+.5),w,18.5],[1.2,5,14.5]),x.stain1+E%3,"stain"),n.add(q([b*(u+1.1),w,18.5],[.5,.85,14.5]),x.woodd,"stain"),n.add(q([b*(u+1.1),w,22],[.5,5.2,.85]),x.woodd,"stain")}for(let E=0;E<4;E++){let w=p+3+E*14.5;n.add(q([b*(u+1.4),w,16.5],[2.8,2.8,26]),x.stone,"butt"),n.add(q([b*(u+1.4),w,30.2],[3,3,1.2]),x.snowrim,"rsnow")}}let _=h/u,m=u+3.8,g=4+f+h-m*_;for(let b of[-1,1])n.add(Qi([0,4+f+h+.4],[b*m,g+.4],p-.5,d+3.2,2.4,0),x.slate,"roof"),Ic(n,[0,4+f+h+.4],[b*(m-.4),g+.4+.4*_],p-.3,d+3,2.2);return n.add(At([0,d+2,4+(f-4)/2],13.5,13.5,f-4,14),x.stonel,"apse"),n.add(qt([0,d+2,4+f-4],[0,d+2,4+f+12],15.2,.4,14),x.slate,"roof"),n.add(qt([0,d+2,4+f-1.2],[0,d+2,4+f+12.6],12.6,.5,14),x.snow,"rsnow"),n.add(q([0,d+15.4,18.5],[4.6,1.2,12.5]),x.stain1,"stain"),{bellLocal:[0,0,81-3.6],clockLocal:[0,-13-2.15,r],spireTop:[0,0,c+6]}}function d_(n,t,e,i,s,r,o){let a=(l,c)=>{let u=Math.PI/4+l*Math.PI/2,p=t+(i-t)*c;return[Math.cos(u)*p,Math.sin(u)*p,e+(s-e)*c]};for(let l=0;l<4;l++)n.add(aa(a(l,r),a(l+1,r),a(l,.02),a(l+1,.02),o,{ridge:!1,sides:!1}),x.roofSnow,"rsnow")}function Ic(n,t,e,i,s,r){n.add(aa([t[0],i,t[1]],[t[0],s,t[1]],[e[0],i,e[1]],[e[0],s,e[1]],r),x.roofSnow,"rsnow")}function Fu(n,t={}){let e=t.H??130,i=t.R??34,s=!!t.xmas,r=s?16:t.tiers??9,o=t.seed??3,a=(h=>()=>(h=h*16807%2147483647,h/2147483647))(o*977+13),l=e*.09,c=h=>i*(1-h*.86)+2.2;n.add(At([0,0,l*.65],i*.11,i*.16,l*1.6,12),x.wood,"trunk");let u=[];for(let h=0;h<r;h++){let _=h/(r-1);if(s){let M=l+_*e*.86,y=c(_),v=e*.085*(1-_*.35);n.add(qt([0,0,M-v*.7],[0,0,M+v*1.1],y*.68,y*.08,14),x.xmasB,"foliage");let S=Math.round(11+(1-_)*12);for(let I=0;I<S;I++){let T=I/S*Math.PI*2+h*.71+(a()-.5)*.3,C=I%2===1,O=y*(C?.82:1.02)*(.9+a()*.2),F=[Math.cos(T)*O,Math.sin(T)*O,M-v*(C?.35:.9)-a()*1.2],L=[Math.cos(T)*y*.1,Math.sin(T)*y*.1,M+v*.75],G=Math.max(1.5,O*.17),W=(h+(C?1:0))%2===0?x.xmasA:x.xmasB;if(n.add(bi(L,F,G,G*.55),W,"foliage"),!C&&a()<.34){let z=[L[0]+(F[0]-L[0])*.74,L[1]+(F[1]-L[1])*.74,L[2]+(F[2]-L[2])*.74+G*.55];n.add(bt(z,G*.42,8,[1.7,.85,.34],[0,.36,T]),x.snowrim,"rsnow")}C||u.push([F[0]*.9,F[1]*.9,F[2]+1.1,T,_])}continue}let m=l+_*e*(s?.88:.8),g=c(_),b=e*(s?.112:.132)*(1-_*.25),E=Math.round((s?10:8)+(1-_)*6),w=s?x.pine:h%2===0?x.spruceA:x.pine;n.add(qt([0,0,m-b*.82],[0,0,m+b*.7],g*(s?.8:.62),g*.18,12),w,"foliage");for(let M=0;M<E;M++){let y=M/E*Math.PI*2+h*.68+(a()-.5)*.24,v=g*(.9+a()*.18),S=[Math.cos(y)*v,Math.sin(y)*v,m-b*(.82+a()*.24)],I=[Math.cos(y)*g*.12,Math.sin(y)*g*.12,m+2],T=Math.max(1.9,g*(s?.22:.18));n.add(bi(I,S,T*1.15,T*.75),w,"foliage");for(let C of[-1,1]){let O=y+C*.42,F=[I[0]*.5+S[0]*.5,I[1]*.5+S[1]*.5,I[2]*.5+S[2]*.5],L=[F[0]+Math.cos(O)*v*.36,F[1]+Math.sin(O)*v*.36,S[2]-.6];n.add(bi(F,L,T*.6,T*.38),w,"foliage")}s&&a()<.66&&n.add(bt(S,T*.28,7,[1.1,1.1,.65]),w,"foliage"),u.push([S[0]*.89,S[1]*.89,S[2]+.7,y,_])}}if(s){n.add(qt([0,0,l+e*.82],[0,0,l+e*.99],4.4,.6,10),x.xmasA,"foliage"),n.add(qt([0,0,l+e*.93],[0,0,l+e*1],2.2,.4,10),x.snow,"rsnow");for(let h=0;h<4;h++){let _=l+e*(.865+h*.03),m=9-h*1.7;for(let g=0;g<7;g++){let b=g/7*Math.PI*2+h*.8;n.add(bi([0,0,_+2.4],[Math.cos(b)*m,Math.sin(b)*m,_-1.8],m*.3,m*.22),h%2?x.xmasA:x.xmasB,"foliage")}}}else{n.add(qt([0,0,l+e*.74],[0,0,l+e*.995],1.3,.12,6),x.spruceA,"foliage");for(let h=0;h<5;h++){let _=l+e*(.86+h*.031),m=c(1)*(1.75-h*.31);for(let g=0;g<6;g++){let b=g/6*Math.PI*2+h*.9+(a()-.5)*.3;n.add(bi([0,0,_+2.6],[Math.cos(b)*m,Math.sin(b)*m,_-1.6],m*.34,m*.24),h%2?x.spruceA:x.pine,"foliage")}}}if(!s){for(let h=0;h<8;h++){let _=u[Math.floor(a()*u.length)];n.add(bt([_[0],_[1],_[2]-1.8],1.5,8,[1,1,1.45]),x.wood,"cone")}return{top:l+e}}let p=190;for(let h=0;h<p;h++){let _=.04+h/p*.88,m=_*Math.PI*2*5.2,g=l+_*e*.78-2,b=c(_)*.91,E=-Math.abs(Math.sin(_*Math.PI*16))*1.1;n.add(bt([Math.cos(m)*b,Math.sin(m)*b,g+E],.92,8),h%4===0?x.gold2:x.gold1,"garland")}let d=[x.redS,x.gold1,x.gem1,x.gem2,x.redS,x.gstar,x.flake];for(let h=0;h<84;h++){let _=u[Math.floor(a()*u.length)],m=Math.hypot(_[0],_[1])+.6;n.add(bt([Math.cos(_[3])*m,Math.sin(_[3])*m,_[2]-.4],2.15,10),d[h%d.length],"bauble")}for(let h=0;h<76;h++){let _=u[Math.floor(a()*u.length)],m=_[3]+(a()-.5)*.22,g=Math.hypot(_[0],_[1])+.5,b=h%5===0?x.fairyR:h%2===0?x.gold1:x.gold2;n.add(bt([Math.cos(m)*g,Math.sin(m)*g,_[2]+.5],1,8),b,"bulbs")}for(let h=0;h<12;h++){let _=.14+h/12*.68,m=h*2.39996,g=c(_)*.93,b=l+_*e*.78-1.5,E=Math.cos(m)*g,w=Math.sin(m)*g;n.add(q([E,w,b],[4,1.4,2.2],[0,0,m+Math.PI/2]),x.redS,"bow"),n.add(bt([E,w,b],1.1,8),x.gold1,"bow")}let f=l+e;return n.add(At([0,0,f+1.5],.9,.9,4,10),x.gold,"star"),n.add(Cp(0,0,f+8.5,10.2,4.2,3.6),x.gstar,"star"),{top:f,starZ:f+9,surf:u}}function Np(n){let t=[x.redS,x.green,x.gblue,x.gpur,x.gold,x.orange];[[-26,-16,9.2,.3],[-10,-24,11,-.2],[10,-25,10,.5],[26,-15,10.6,.1],[29,8,8.6,.6],[14,24,9.4,-.3],[-12,24,9,.4],[-28,10,8.8,-.5],[-20,-30,7.6,.2],[20,-29,7.8,-.4]].forEach(([i,s,r,o],a)=>{let l=t[a%t.length],c=a%2===0?x.gold:x.cream,u=r/2;n.add(q([i,s,u],[r,r,r],[0,0,o]),l,"gift"+a),n.add(q([i,s,r-.3],[r+.8,r+.8,1.4],[0,0,o]),l,"gift"+a),n.add(q([i,s,u+.1],[r+.4,1.4,r+.5],[0,0,o]),c,"gift"+a),n.add(q([i,s,u+.1],[1.4,r+.4,r+.5],[0,0,o]),c,"gift"+a),n.add(bt([i-1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a),n.add(bt([i+1.1,s,r+1.1],1.45,8,[1.2,.7,.8]),c,"gift"+a)})}function wi(n,t,e,i=7,s=6){let r=s+1,o=Zn(6,1),a=l=>[t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l,t[2]+(e[2]-t[2])*l-4*i*l*(1-l)];for(let l=0;l<r;l++){let c=a(l/r),u=a((l+1)/r);n.add(qt(c,u,.16,.16,5),x.iron,"wire",o),l>0&&n.add(bt([c[0],c[1],c[2]-.95],1.15,8),l%3?x.festoon:x.gold2,"bulbs")}}function Up(n){let o=27.349999999999998;n.add(bt([0,0,7.92],9,22,[1.02,1.02,.9]),x.snow,"body"),n.add(bt([0,0,19.18],6.5,20,[1,1,.96]),x.snow,"body"),n.add(bt([0,0,o],4.8,18),x.snow,"body"),n.add(At([0,0,o+4.8*.8],5.8,5.8,.7,18,[.06,.1,0]),x.coal,"hat"),n.add(At([.3,-.2,o+4.8*.8+4.3],3.3,3.6,8.2,16,[.06,.1,0]),x.coal,"hat"),n.add(At([.1,-.1,o+4.8*.8+1.5],3.6,3.6,1.5,16,[.06,.1,0]),x.redS,"hat"),n.add(bt([2.8,-2.5,o+4.8*.8+1.8],.9,8),x.green,"hat"),n.add(bt([3.3,-2.9,o+4.8*.8+2.1],.55,6),x.redS,"hat"),n.add(qt([0,-4.8*.88,o-.3],[-.8,-4.8*.88-4.4,o-.9],1.15,.12,10),x.carrot,"nose");for(let a of[-1,1])n.add(bt([a*1.9,-4.8*.88,o+1.2],.58,8),x.coal,"face"),n.add(bt([a*2.5,-4.8*.82,o-.4],.75,8,[1.1,.5,.8]),x.blush,"body");for(let a=0;a<5;a++){let l=a/4-.5;n.add(bt([l*4,-4.8*.85,o-1.5+l*l*2.2],.42,6),x.coal,"face")}n.add(At([0,0,19.18+6.5*.78],6.5*.86,6.5*.88,2.5,18),x.redS,"scarf"),n.add(At([0,0,19.18+6.5*.78],6.5*.9,6.5*.9,.7,18),x.cream,"scarf"),n.add(qt([1.9,-6.5*.78,19.18+6.5*.65],[2.7,-6.5*.96,19.18-1.4],1.35,1.15,8),x.redS,"scarf");for(let a=0;a<3;a++)n.add(bt([0,-6.5*.97,19.18+1.2-a*2.4],.68,8),x.coal,"btn");for(let a of[-1,1])n.add(qt([a*6.5*.82,0,19.18+1],[a*(6.5+6.2),-.6,19.18+4.4],.55,.36,6),x.wood,"arm"),n.add(qt([a*(6.5+3.8),-.4,19.18+3.5],[a*(6.5+6.4),-.6,19.18+7.4],.32,.2,6),x.wood,"arm"),n.add(qt([a*(6.5+6.2),-.6,19.18+4.4],[a*(6.5+8.4),-.6,19.18+5.6],.32,.2,6),x.wood,"arm");return n.add(q([6.5+6.4,-1,19.18+2.2],[2.4,2.4,3.2]),x.lamp,"lantern"),n.add(q([6.5+6.4,-1,19.18+4],[2.8,2.8,.7]),x.iron,"lantern"),{top:o+9}}function Fp(n){return n.add(At([0,0,1.2],3.1,2.3,2.4,12),x.iron,"lamp"),n.add(At([0,0,17.5],.95,.78,32.5,10),x.iron,"lamp"),n.add(q([0,0,32.2],[6.4,.85,.85]),x.iron,"lamp"),n.add(At([0,0,34],2.9,2.9,1.2,10),x.iron,"lamp"),n.add(q([0,0,37.5],[4.2,4.2,6]),x.lamp,"lantern"),n.add(At([0,0,41.4],3.3,.5,3,10),x.iron,"lamp"),n.add(Si(0,0,42.9,40.2,3.35,1.35),x.roofSnow,"rsnow"),n.add(zn([-3.2,0,32.62],[3.2,0,32.62],.62,.85),x.roofSnow,"rsnow"),Xs(n,0,-1.6,24.5,3,"front","wreath"),{top:[0,0,35.5]}}function Lc(n){n.add(At([0,0,6],5.2,5.2,12,16),x.wood,"barrel"),n.add(At([0,0,2.6],5.5,5.5,.9,16),x.iron,"barrel"),n.add(At([0,0,9.4],5.5,5.5,.9,16),x.iron,"barrel"),n.add(Si(0,0,12,11.9,5.1,2),x.roofSnow,"rsnow"),n.add(bt([0,0,14.3],2.4,10,[1,1,.7]),x.orange,"barrel")}function ua(n){n.add(q([0,0,6.2],[20,5.2,1.4]),x.wood,"bench"),n.add(q([0,2.3,10.6],[20,1.2,5.8]),x.wood,"bench");for(let t of[-1,1])n.add(q([t*8.6,0,3.1],[1.6,4.4,6.2]),x.iron,"bench"),n.add(q([t*8.6,2.3,8.2],[1.6,1.4,10.6]),x.iron,"bench");n.add(zn([-9.4,-.4,6.9],[9.4,-.4,6.9],2.3,1.5),x.roofSnow,"rsnow"),n.add(zn([-10,2.3,13.45],[10,2.3,13.45],.95,1.4),x.roofSnow,"rsnow")}function Op(n,t=18){for(let i of[-1,1])n.add(q([i*(t/2),0,24/2],[2.4,2.4,24]),x.wood,"post"),n.add(qt([i*(t/2-.8),0,24-5.5],[i*(t/2-4.8),0,24-.6],.7,.7,6),x.wood,"post"),n.add(q([i*(t/2),0,24+2.6],[2.4,2.4,3.4]),x.lamp,"lantern"),n.add(q([i*(t/2),0,24+4.7],[3,3,.9]),x.iron,"lantern");n.add(q([0,0,24],[t+4.4,2.8,2.2]),x.wood,"post"),n.add(zn([-(t+4.8)/2,0,24+1.1],[(t+4.8)/2,0,24+1.1],1.7,1.8),x.roofSnow,"rsnow");for(let i of[-1,1])n.add(Si(i*t/2,0,24+5.15,24+5.1,1.9,1.3),x.roofSnow,"rsnow");for(let i of[-1.5,1.5]){for(let s=0;s<=8;s++){let r=-t/2+s*t/8,o=Math.sin(s/8*Math.PI)*1.4;n.add(bt([r,i,24-1.4-o],1.6,8,[1.2,.9,.9]),x.green,"garl"),s%2===0&&n.add(bt([r,i*1.4,24-2.3-o],.82,6),x.festoon,"bulbs")}n.add(q([0,i*1.35,23],[3.6,1,2.2]),x.redS,"bow")}}function to(n,t=0,e=!1){let i=new n,s=(d=>()=>(d=d*16807%2147483647,d/2147483647))(t*1777+53);if(t===2){i.add(qt([0,0,0],[.025,-.015,.34],.052,.033,7),x.wood,1),i.add(qt([.025,-.015,.32],[-.02,.02,.88],.032,.01,6),x.wood,1),i.add(qt([.01,-.005,.54],[.11,-.06,.84],.02,.007,5),x.wood,1);let d=6;for(let f=0;f<d;f++){let h=f/(d-1),_=.28+h*.58,m=(.31*(1-h*.58)+.04)*(.88+s()*.24),g=.02*Math.sin(f*1.9),b=-.015*Math.cos(f*1.6);i.add(qt([g,b,_-.05],[g,b,_+.08],m*.58,m*.16,7),x.pineOlive,1);let E=5+f%2;for(let w=0;w<E;w++){if(f<3&&w===1&&s()<.45)continue;let M=w/E*Math.PI*2+f*1.2+(s()-.5)*.45,y=m*(.8+s()*.34),v=.06*(1-h*.5),S=[g+Math.cos(M)*.025,b+Math.sin(M)*.025,_+.02],I=[g+Math.cos(M)*y*.55,b+Math.sin(M)*y*.55,_-v*.5],T=[g+Math.cos(M)*y,b+Math.sin(M)*y,_-v+.025],C=Math.max(.028,m*.24);i.add(bi(S,T,C*1.35,C*.9),x.pineOlive,1),e||i.add(bi(I,[T[0]*.8-T[1]*.3,T[1]*.8+T[0]*.3,T[2]-.012],C*.7,C*.45),x.pineOlive,1)}}return i.add(qt([-.02,.02,.82],[-.025,.025,.99],.085,.01,7),x.pineOlive,1),i.add(qt([.09,-.05,.76],[.12,-.07,.91],.068,.01,6),x.pineOlive,1),i.geometry()}let r=t===0,o=t===1,a=r?x.spruceDark:o?x.firBlue:x.spruceC,l=r?8:o?7:5,c=r?.23:o?.28:.39,u=r?.17:o?.12:.07,p=r?.7:o?.72:.76;i.add(qt([0,0,0],[0,0,.9],r?.044:.05,.011,7),x.woodd,1);for(let d=0;d<l;d++){let f=d/(l-1),h=u+f*p,_=r?Math.pow(1-f*.82,1.12):1-f*.76,m=c*_+.022,g=(r?.155:.12)*(1-f*.35);i.add(qt([0,0,h-g*.75],[0,0,h+.085],m*.74,m*.18,7),a,1);let b=Math.round((r?6:5)+(1-f)*3);for(let E=0;E<b;E++){let w=E/b*Math.PI*2+d*.92+(s()-.5)*.38,M=m*(.82+s()*.3),y=[Math.cos(w)*M,Math.sin(w)*M,h-g*(.7+s()*.38)],v=[Math.cos(w)*m*.12,Math.sin(w)*m*.12,h+.025],S=Math.max(.03,m*.26);if(i.add(bi(v,y,S*1.2,S*.85),a,1),!e){let I=w+.45;i.add(bi(v,[Math.cos(I)*M*.66,Math.sin(I)*M*.66,y[2]+g*.22],S*.75,S*.5),a,1)}}}i.add(qt([0,0,.78],[0,0,1.03],.03,.004,5),a,1);for(let d=0;d<(e?2:3);d++){let f=.86+d*(e?.07:.05),h=.085-d*.022;for(let _=0;_<5;_++){let m=_/5*Math.PI*2+d*1.1;i.add(bi([0,0,f+.03],[Math.cos(m)*h,Math.sin(m)*h,f-.025],h*.36,h*.26),a,1)}}return i.geometry()}function Ou(n,t=!1){let e=new n,i=[[[0,0,0],[.03,-.02,.48],[.09,-.05,.98],.038],[[-.03,.02,0],[-.08,.06,.42],[-.19,.13,.86],.03],[[.02,.03,0],[.07,.09,.38],[.16,.18,.78],.026]];for(let[r,o,a,l]of i){e.add(qt(r,o,l,l*.66,7),x.birch,1),e.add(qt(o,a,l*.64,l*.2,6),x.birch,1);for(let c of t?[]:[.28,.58,.85]){let u=r[0]+(o[0]-r[0])*c,p=r[1]+(o[1]-r[1])*c,d=r[2]+(o[2]-r[2])*c;e.add(At([u,p,d],l*(1-c*.28)*1.03,l*(1-c*.28)*1.02,.022,7),x.woodd,1)}}let s=[[[.03,-.02,.48],[.24,.09,.76]],[[.06,-.03,.65],[-.07,-.22,.9]],[[.07,-.04,.75],[.22,-.14,.96]],[[-.08,.06,.44],[-.26,.18,.74]],[[-.13,.09,.64],[-.04,.25,.85]],[[.07,.09,.4],[.24,.22,.68]]];for(let[r,o]of s){e.add(qt(r,o,.016,.006,5),x.birch,1);let a=[(r[0]+o[0])*.5,(r[1]+o[1])*.5,(r[2]+o[2])*.5+.016];t||e.add(bt(a,.038,6,[1.6,.9,.45]),x.roofSnow,1)}return e.geometry()}function Bu(n,t=!1){let e=new n,i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(9137);e.add(qt([0,0,0],[.01,-.01,.96],.046,.009,7),x.woodd,1);let s=6;for(let r=0;r<s;r++){let o=r/(s-1),a=.22+o*.66,l=.27*(1-o*.7)+.03,c=5;for(let u=0;u<c;u++){let p=u/c*Math.PI*2+r*1.05+(i()-.5)*.4,d=l*(.8+i()*.35),f=[Math.cos(p)*d,Math.sin(p)*d,a+.02-.05*(1-o)];e.add(qt([0,0,a],f,.019,.006,5),x.larchWinter,1);let h=[f[0]*.76,f[1]*.76,f[2]+.012];if(t){e.add(qt(h,[...f.slice(0,2),f[2]+.025],l*.23,.014,4),i()<.58?x.roofSnow:x.larchWinter,1);continue}e.add(bt(h,Math.max(.036,l*.22),6,[1.45,.95,.36],[0,.1,p]),x.larchWinter,1),i()<.58&&e.add(bt([h[0],h[1],h[2]+.018],Math.max(.028,l*.17),5,[1.3,.85,.28],[0,.1,p]),x.roofSnow,1)}}return e.geometry()}function Bp(n){let t=new n,e=[[[0,0,.24],.52,[1.3,.92,.74],[.14,-.18,.4]],[[.42,.22,.16],.36,[1.15,1.05,.64],[-.16,.22,1.3]],[[-.38,.24,.14],.31,[1.22,.88,.58],[.2,.12,2.4]]];for(let[i,s,r,o]of e)t.add(bt(i,s,6,r,o),x.stone,1),t.add(bt([i[0]-.03,i[1]-.02,i[2]+s*r[2]*.54],s*.86,7,[r[0]*.94,r[1]*.94,.36],o),x.roofSnow,1);return t.geometry()}function kp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*733+19);[[0,0,3.2*t,5.4*t,[1.25,.95,.72]],[4.4*t,2.2*t,2.1*t,3.6*t,[1.1,1.2,.68]],[-3.6*t,2.6*t,1.8*t,3*t,[1.2,.9,.62]]].forEach(([r,o,a,l,c])=>{let u=[i()*.3,i()*.3,i()*3.14];n.add(bt([r,o,a*.55],l,7,c,u),x.stone,"rock"),n.add(bt([r-.3*t,o-.2*t,a*.55+l*c[2]*.52],l*.84,8,[c[0]*.96,c[1]*.96,.38],u),x.snow,"rsnow")})}function ku(n,t){for(let e=0;e<t.length;e++){let[i,s,r]=t[e];if(n.add(At([i,s,r+3.8],1,.88,8,7),x.wood,"fence"),n.add(Si(i,s,r+7.8,r+7.7,1.4,1.5),x.roofSnow,"rsnow"),e<t.length-1){let[o,a,l]=t[e+1];for(let c of[2.7,5.6])n.add(qt([i,s,r+c],[o,a,l+c],.56,.52,6),x.wood,"fence"),n.add(zn([i,s,r+c+.42],[o,a,l+c+.42],.7,c>4?1:.65),x.roofSnow,"rsnow")}}}function zp(n,t=1,e=1){let i=(r=>()=>(r=r*16807%2147483647,r/2147483647))(e*613+7),s=e%2===0?x.spruceA:x.spruceC;for(let r=0;r<7;r++){let o=r/7*Math.PI*2+i()*.4,a=(5.5+i()*3)*t,l=[Math.cos(o)*a,Math.sin(o)*a,(2.2+i()*2.2)*t];n.add(bi([0,0,.8*t],l,2.4*t,1.5*t),s,"shrub")}}function Hp(n){n.add(At([0,0,11.5],1.25,1.05,23,8),x.wood,"post"),n.add(Si(0,0,23,22.9,1.55,1.3),x.roofSnow,"rsnow"),n.add(q([3.8,0,19.2],[8.2,1,2.5],[0,0,.18]),x.woodd,"board"),n.add(zn([-.1,-.7,20.4],[7.7,.7,20.4],.75,1),x.roofSnow,"rsnow"),n.add(q([-3.5,0,16],[7.6,1,2.4],[0,0,-.25]),x.wood,"board"),n.add(zn([-7.1,.9,17.15],[.1,-.9,17.15],.75,1),x.roofSnow,"rsnow"),n.add(q([3.4,0,21.8],[6.8,.6,.6]),x.iron,"arm"),n.add(At([6.2,0,20.5],.22,.22,2.2,6),x.iron,"arm"),n.add(q([6.2,0,18.2],[2.6,2.6,3.2]),x.lamp,"bulb"),n.add(At([6.2,0,20.1],1.8,.5,1,8),x.iron,"cap")}function ys(n,t,e,i,s,r,o,a=x.roof,l=!0,c=2.6,u={}){let p=r+o,d=u.gi??2,f=u.wallMat??x.plaster;if(l){let h=i+c,_=p-h/i*o,m=e-s-c*.85,g=e+s+c*.85,b=g-m,E=Math.min(1.5,h*.11),w=Math.min(1.05,b*.045),M=Math.max(i*.6,h-E),y=p-M/i*o;for(let v of[-1,1])if(n.add(Qi([t,p+.5],[t+v*h,_+.5],m,g,2.1,0),a,"roof"),Ic(n,[t,p+.5],[t+v*M,y+.5],m+w*.7,g-w*.7,1.7),u.snowGuard!==!1&&b>=18){let S=t+v*h*.74,I=p-h*.74/i*o+2.05}if(u.dormer){let v=Array.isArray(u.dormer)?u.dormer:[u.dormer];for(let S of v){let I=t+S*i*.48,T=p-.48*o+1.25;n.add(q([I+S*1.2,e,T],[i*.46,5.8,5]),f,"wall"),n.add(q([I+S*(i*.23+1.35),e,T+.15],[.65,2.8,3.1]),Qr(d),"win");for(let C of[-1,1])n.add(q([I+S*1.35,e+C*1.8,T+3.1],[i*.54,4.1,.85],[-C*.48,0,0]),a,"roof"),n.add(fr([I+S*1.25,e+C*1.65,T+3.65],[i*.5,3.8,.7],[-C*.48,0,0]),x.roofSnow,"rsnow")}}}else{let h=s+c,_=p-h/s*o,m=t-i-c*.85,b=t+i+c*.85-m,E=Math.atan2(p-_,h),w=Math.hypot(h,p-_),M=Math.min(1.5,w*.11),y=Math.min(1.05,b*.045),v=Math.max(4,w-M);for(let S of[-1,1]){let I=e+S*h*.5,T=(p+_)*.5+1,C=M*.5,O=I-S*Math.cos(E)*C,F=T+Math.sin(E)*C+1.28;if(n.add(q([t,I,T],[b,w,2],[-S*E,0,0]),a,"roof"),n.add(fr([t,O,F],[Math.max(2,b-y*1.4),v,1.48],[-S*E,0,0]),x.roofSnow,"rsnow"),u.snowGuard!==!1&&b>=18){let L=e+S*h*.74,G=p-h*.74/s*o+2.15}}if(u.dormerFront){let S=e-s*.48,I=p-.48*o+1.3;n.add(q([t,S-1.1,I],[5.8,s*.46,5]),f,"wall"),n.add(q([t,S-(s*.23+1.25),I+.15],[2.8,.65,3.1]),Qr(d),"win");for(let T of[-1,1])n.add(q([t+T*1.8,S-1.25,I+3.1],[4.1,s*.54,.85],[0,T*.48,0]),a,"roof"),n.add(fr([t+T*1.65,S-1.15,I+3.65],[3.8,s*.5,.7],[0,T*.48,0]),x.roofSnow,"rsnow")}}}function Gp(n,t,e,i,s){n.add(At([t,e,i+1.3],s*.36,s*.3,2.8,9),x.terracotta,"chim"),n.add(At([t,e,i+2.75],s*.22,s*.22,.2,9),x.dark,"chim");let r=s*.68,o=s*.4,a=s*.46;for(let[l,c,u,p,d]of[[-s,-r,s,-r,1],[-s,r,s,r,1.3],[-r,-s,-r,s,1.1],[r,-s,r,s,.9]])n.add(zn([t+l,e+c,i],[t+u,e+p,i],o,a*d),x.roofSnow,"rsnow")}function Ws(n,t,e,i,s,r=x.brick){return n.add(q([t,e,(i+s)/2],[5.4,5.4,s-i]),r,"chim"),n.add(q([t,e,s-.4],[6.6,6.6,1.2]),x.stone,"chim"),Gp(n,t,e,s+.2,3.4),[t,e,s+1.8]}function Vp(n,t,e,i,s,r=x.red,o=x.cream){let a=Math.max(4,Math.round(s/3.4)),l=s/a;for(let c=0;c<a;c++){let u=t-s/2+l*(c+.5);n.add(q([u,e-1.8,i],[l+.08,3.8,.85],[.38,0,0]),c%2?o:r,"awn")}}function Wp(n,t={}){let e=(t.w??50)/2,i=(t.d??44)/2,s=t.gi??1,r=13,o=35,a=21,l=o+a;n.add(q([0,2.2,r/2],[e*2-1.2,i*2-4.8,r]),x.stonel,"base"),n.add(q([0,-i+3.8,r/2],[e*2-4,1.6,r-1]),x.woodd,"arcade");let c=5;for(let h=0;h<c;h++){let _=-e+2.2+h*(e*2-4.4)/(c-1);if(n.add(q([_,-i+1.4,r/2],[3.6,3.2,r]),x.stone,"pier"),h<c-1){let m=_+(e*2-4.4)/((c-1)*2);n.add(q([m,-i+1.4,r-1.6],[(e*2-4.4)/(c-1),3.2,3.2]),x.stone,"arch"),n.add(bt([m,-i+2.4,r-3.6],.85,8),ha(6),"bulbs")}}n.add(q([0,-i+3,6.4],[7.2,1.2,11.8]),x.wood,"door"),Xs(n,0,-i+.1,11.4,2.5,"front","wreath"),n.add(q([0,0,(r+o)/2],[e*2,i*2,o-r]),x.ochre,"wall"),n.add(q([0,0,r+.6],[e*2+1.4,i*2+1.4,1.5]),x.stone,"cornice"),n.add(q([0,0,o-.6],[e*2+1.4,i*2+1.4,1.5]),x.stone,"cornice");for(let h of[-1,1])for(let _ of[-1,1])n.add(q([h*(e-1),_*(i-1),(r+o)/2],[2.4,2.4,o-r]),x.stone,"quoin");for(let h of[-e*.64,-e*.22,e*.22,e*.64])ve(n,"front",-i,h,19.5,5.4,7.6,s,{planter:!0,shutters:!1}),ve(n,"front",-i,h,29.5,5,6.8,s,{planter:!1,shutters:!0}),ve(n,"back",i,h,19.5,5.2,7.2,s,{planter:!1,shutters:!1}),ve(n,"back",i,h,29.5,4.8,6.6,s,{planter:!1,shutters:!1});for(let[h,_]of[["left",-e],["right",e]])for(let m of[-i*.52,0,i*.52])ve(n,h,_,m,19.5,5.2,7.2,s,{planter:!1,shutters:!0}),ve(n,h,_,m,29.5,4.8,6.6,s,{planter:!1,shutters:!1});n.add(Dn([[-e,o],[e,o],[0,l]],-i+.5,i-.5),x.ochre,"gable"),ys(n,0,0,e,i-1.2,o,a,x.terracotta,!0,2.2,{dormer:[-1,1],wallMat:x.ochre,gi:s});for(let h of[-1,1]){let _=h*(i+.4),m=6;for(let g=0;g<m;g++){let b=g/m,E=e*2*(1-b*.82),w=o+b*a,M=a/m+1.2;n.add(q([0,_,w+M*.45],[E,2.2,M]),x.ochre,"step"),n.add(q([0,_,w+M+.1],[E+1.4,2.8,1]),x.stone,"step"),n.add(q([0,_,w+M+.85],[E+1.5,3,.85]),x.snowrim,"rsnow")}ve(n,h<0?"front":"back",h*(i+1.2),0,o+7.5,5.4,6.6,s,{planter:!1})}n.add(At([0,-i-1.8,o+15.2],3.2,3.2,1,14,[Math.PI/2,0,0]),x.gold,"crest"),n.add(At([0,-i-2.1,o+15.2],2.5,2.5,.8,14,[Math.PI/2,0,0]),x.face,"crest");let u=-e-.5,p=-i-.5;n.add(qt([u,p,11.5],[u,p,16.5],.8,4.6,8),x.stone,"turret"),n.add(At([u,p,28.5],4.5,4.5,24,8),x.ochre,"turret");for(let h of[-.8,-1.57,-2.35])n.add(q([u+Math.cos(h)*4.4,p+Math.sin(h)*4.4,26],[1.8,1.8,5.4],[0,0,h]),Qr(s),"win");n.add(qt([u,p,40.5],[u,p,54],5.3,.4,8),x.slate,"spire"),n.add(qt([u,p,42.5],[u,p,53.5],4.1,.4,8),x.snow,"rsnow"),n.add(bt([u,p,54.8],1,8),x.gold,"spire"),n.add(At([0,0,l+4],3.8,3.8,7.5,8),x.woodd,"cupola"),n.add(At([0,0,l+5.2],2.6,2.6,4.2,8),x.lamp,"lantern"),n.add(qt([0,0,l+7.8],[0,0,l+16.5],4.6,.35,8),x.slate,"spire"),n.add(bt([0,0,l+17.2],.95,8),x.gold,"spire");let d=[];for(let h=0;h<=10;h++)d.push([-e+h*e*2/10,-i-.9,r+.6]);return la(n,d,6),{chimney:Ws(n,e*.52,i*.35,o+4,l+9)}}function Xp(n){n.add(At([0,0,1.1],11.2+1.8,11.2+1.2,2.2,8),x.stone,"base"),n.add(At([0,0,2.5],11.2,11.2,.9,8),x.stonel,"base");let e=12.2;for(let s=0;s<8;s++){let r=s/8*Math.PI*2+Math.PI/8,o=Math.cos(r)*(11.2-1.1),a=Math.sin(r)*(11.2-1.1);n.add(At([o,a,2.9+e/2],.62,.56,e,8),x.iron,"post");let l=(s+1)/8*Math.PI*2+Math.PI/8,c=Math.cos(l)*(11.2-1.1),u=Math.sin(l)*(11.2-1.1);s!==6&&(n.add(qt([o,a,5.8],[c,u,5.8],.36,.36,6),x.iron,"rail"),n.add(qt([o,a,6.2],[c,u,6.2],.3,.3,6),x.snowrim,"rsnow")),n.add(bt([(o+c)/2,(a+u)/2,2.9+e-.5],1.35,7,[1.3,1,.8]),x.green,"garl"),n.add(bt([o*1.03,a*1.03,2.9+e-1.2],.78,7),ha(14),"bulbs")}let i=2.9+e;n.add(At([0,0,i+3.4],11.2+2.4,3.2,6.8,8,[0,0,Math.PI/8]),x.slate,"roof");for(let s=0;s<8;s++){let r=(o,a,l)=>[Math.cos(o/4*Math.PI)*a,Math.sin(o/4*Math.PI)*a,l];n.add(aa(r(s,3.3,i+6.8),r(s+1,3.3,i+6.8),r(s,11.2+1.9,i+.5),r(s+1,11.2+1.9,i+.5),1.1,{sides:!1}),x.roofSnow,"rsnow")}return n.add(At([0,0,i+8.85],3.5,.3,4.7,8,[0,0,Math.PI/8]),x.slate,"roof"),n.add(bt([0,0,i+11.8],.95,8),x.gold,"finial"),n.add(bt([0,0,i-.8],1.5,8),x.lamp,"lantern"),{}}function qp(n,t={}){let e=(t.w??32)/2,i=(t.d??44)/2,s=t.gi??3,r=12.5,o=26.5,a=16.5;n.add(q([0,0,r/2],[e*2,i*2,r]),x.stone,"base"),n.add(q([0,0,(r+o)/2],[e*2+.8,i*2+.8,o-r]),x.plaster,"wall");for(let c of[-1,1]){for(let u of[-e,0,e])n.add(q([u,c*(i+.5),(r+o)/2],[1.4,.8,o-r]),x.timber,"beam");n.add(q([0,c*(i+.5),r+.4],[e*2+1.2,.9,1.4]),x.timber,"beam")}n.add(Dn([[-e-.4,o],[e+.4,o],[0,o+a]],-i-.4,i+.4),x.larch,"gable"),ys(n,0,0,e+.4,i+.4,o,a,x.shingleWood,!0,2.8,{dormer:-1,wallMat:x.larch,gi:s}),n.add(q([0,-i-.5,6.2],[6.6,1.2,12]),x.woodd,"door"),n.add(q([0,-i-2.6,o+a*.52],[2,5.2,1.6]),x.timber,"beam");for(let c of[-1,1])ve(n,"front",-i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0}),ve(n,"back",i,c*e*.54,19.2,5,6.2,s,{planter:!1,shutters:!0});for(let c of[-i*.48,i*.48])ve(n,"left",-e,c,19.2,5,6.2,s,{planter:!0,shutters:!0}),ve(n,"right",e,c,19.2,5,6.2,s,{planter:!1,shutters:!1});return n.add(q([e+4.5,8,11.5],[9.5,16,2.2],[-.08,0,0]),x.woodd,"flume"),n.add(q([e+4.5,8,12.3],[8,15.6,1],[-.08,0,0]),x.ice,"ice"),{chimney:Ws(n,-e*.48,i*.3,o+3,o+a+7),wheelLocal:[e+4.2,-2,7.6]}}function Yp(n,t){let e=new n,i=Zn(t,230),s=9.2;e.add(At([0,0,0],1.3,1.3,6.4,8,[0,0,Math.PI/2]),x.timber,i);for(let r of[-2,2])for(let a=0;a<12;a++){let l=a/12*Math.PI*2,c=(a+1)/12*Math.PI*2;e.add(qt([r,Math.cos(l)*s,Math.sin(l)*s],[r,Math.cos(c)*s,Math.sin(c)*s],.72,.72,6),x.wood,i),a%2===0&&e.add(qt([r,0,0],[r,Math.cos(l)*s,Math.sin(l)*s],.52,.52,5),x.woodd,i)}for(let r=0;r<12;r++){let o=r/12*Math.PI*2,a=Math.cos(o)*(s-.3),l=Math.sin(o)*(s-.3);e.add(q([0,a,l],[4.6,2.2,.65],[o,0,0]),x.wood,i),r%2===0&&e.add(At([0,a*1.03,l*1.03],.38,.08,2.6,5,[o,0,0]),x.icicle,i)}return e.geometry()}function Dc(n,t=30,e=24){n.add(q([0,0,.6],[t,e,2.4]),x.stone,"deck"),n.add(q([0,0,1.9],[t-3.6,e+1,.45]),x.cobbleStreet,"cob");for(let i of[-1,1]){let s=i*(t/2-1.3);n.add(q([s,0,3.8],[2.6,e,4.6]),x.stone,"parapet"),n.add(zn([s,-e/2+2.8,6.05],[s,e/2-2.8,6.05],1.55,1.7),x.roofSnow,"rsnow");for(let r of[-1,1])n.add(Si(s,r*(e/2-1.2),12.2,11.9,1.7,1),x.roofSnow,"rsnow");for(let r of[-1,1]){let o=r*(e/2-1.2);n.add(q([s,o,4.8],[3.4,3.4,6.6]),x.stonel,"pier"),n.add(q([s,o,9.8],[2.1,2.1,3]),x.lamp,"lantern"),n.add(At([s,o,11.7],1.6,.4,1,6),x.iron,"cap")}}return{}}function Zp(n,t={}){let e=t.w??72,i=t.d??26,s=i/2,r=t.units??3,o=e/r,a=!!t.shops,l=t.gi??1,c=t.seed??1,u=[x.ochre,x.plaster,x.roseWall,x.sageWall,x.brick],p=[x.terracotta,x.slate,x.shingleWood,x.roof],d=[],f=[];for(let h=0;h<r;h++){let _=-e/2+o*(h+.5),m=o/2-.15,g=(l-1+h)%5+1,b=u[(c+h*2)%u.length],E=p[(c+h)%p.length],w=(a?25.5:22.5)+(h+c)%3*2.8,M=14.5+(h*2+c)%3*2.4,y=2.2,v=y+w,S=(h+c)%2===0;n.add(q([_,0,y/2],[o+.4,i+1.4,y]),x.stone,"found");let I=a?12:0;if(S?(n.add(Dn([[_-m,y],[_+m,y],[_+m,v],[_,v+M-.3],[_-m,v]],-s+I,s),b,"wall"),ys(n,_,0,m,s,v,M,E,!0,1.4),ve(n,"front",-s,_,v+M*.38,4.4,5.4,g,{planter:!1}),ve(n,"back",s,_,v+M*.38,4.2,5.2,g,{planter:!1,shutters:!0})):(n.add(q([_,I/2,y+w/2],[m*2,i-I,w]),b,"wall"),ys(n,_,0,m,s,v,M*.85,E,!1,1.8,{dormerFront:!0,wallMat:b,gi:g})),b===x.plaster||b===x.ochre)for(let T of[-1,1]){if(a&&T<0)continue;let C=T*(s+.35);for(let O of[_-m+.6,_,_+m-.6])n.add(q([O,C,y+w/2],[1.1,.7,w]),x.timber,"beam");n.add(q([_,C,y+w*.52],[m*2,.7,1.2]),x.timber,"beam")}else for(let T of[-1,1])for(let C of[-1,1])n.add(q([_+T*(m-.7),C*(s-.4),y+w/2],[1.6,1.4,w]),x.stonel,"quoin");if(a){let T=_-m*.38,C=-s;f.push(T);for(let[O,F]of[[_-m,T-4.2],[T+4.2,_+m]])n.add(q([(O+F)/2,C+6,y+8.6],[F-O,12,17.2]),b,"wall");n.add(q([_,C+6,(v+y+17.2)/2],[m*2,12,w-17.2]),b,"wall");for(let O of[-1,1])n.add(q([T+O*4.55,C-.35,y+8.6],[.7,1,17.2]),x.timber,"trim");n.add(q([T,C-.35,y+17.55],[10.4,1.2,.85]),x.timber,"trim"),n.add(q([T,C+11.85,y+8.6],[8.4,.4,17.2]),x.lamp,"interior"),n.add(q([T,C-1.6,0],[10,3.8,2.4]),x.stonel,"step"),ve(n,"front",C,_+m*.52,y+6.8,o*.33,7.6,g,{planter:!1,shutters:!1}),Vp(n,_+m*.52,C,y+11.6,o*.46,h%2?x.green:x.red,x.cream)}else{n.add(q([_,-s-.4,y+5.6],[5.4,1.1,11]),x.woodd,"door"),Xs(n,_,-s-1.1,y+8.4,1.8,"front","wreath");for(let T of[-1,1])ve(n,"front",-s,_+T*m*.54,y+6.8,4.2,5.6,g,{planter:!0,shutters:!0})}n.add(q([_-m*.35,s+.4,y+5.2],[4.6,1,10.2]),x.woodd,"door"),ve(n,"back",s,_+m*.32,y+6.8,4.6,5.6,g,{planter:!0,shutters:!0});for(let T of[-1,1])ve(n,"front",-s,_+T*m*.48,y+(a?21.5:17.5),4.4,5.8,g,{planter:!a,shutters:h%2===0}),ve(n,"back",s,_+T*m*.46,y+17.2,4.4,5.6,g,{planter:h%2===1,shutters:!0});if(h===0)for(let T of[-s*.42,s*.42])ve(n,"left",_-m,T,y+7.2,4.2,5.4,g,{planter:!1,shutters:!0}),ve(n,"left",_-m,T,y+17.2,4.2,5.4,g,{planter:!0,shutters:!0});if(h===r-1)for(let T of[-s*.42,s*.42])ve(n,"right",_+m,T,y+7.2,4.2,5.4,g,{planter:!1,shutters:!0}),ve(n,"right",_+m,T,y+17.2,4.2,5.4,g,{planter:!0,shutters:!0});(h+c)%2===0&&d.push(Ws(n,_+m*.35,s*.25,v+2,v+M+6))}return{chimneys:d,entrances:f}}function Jp(n,t={}){let e=t.vw??48,i=t.vd??54,s=e/2,r=i/2,o=t.shape??"L_NW",a=!!t.isInn,l=!!t.isShop,c=t.gi??2,u=a?x.plaster:t.wallMat??x.ochre,p=a?x.roof:x.terracotta,d=a?27.5:24.5,f=a?16.5:14.5,h=2.4,_=h+d,m=e*.54,g=i*.52,b=o==="L_NW"||o==="L_SW"||o==="L_NE",E=o==="L_NW"||o==="L_NE",w=b?s-m/2:-s+m/2,M=E?r-g/2:-r+g/2;n.add(q([w,0,h/2],[m+1.2,i+1.2,h]),x.stone,"found"),n.add(Dn([[w-m/2,h],[w+m/2,h],[w+m/2,_],[w,_+f],[w-m/2,_]],-r,r),u,"wall"),ys(n,w,0,m/2,r,_,f,p,!0,2.2,{dormer:b?1:-1,wallMat:u,gi:c}),n.add(q([0,M,h/2],[e+1.2,g+1.2,h]),x.stone,"found"),n.add(q([0,M,h+d/2],[e,g,d]),u,"wall"),ys(n,0,M,s,g/2,_,f*.92,p,!1,2.2,{dormerFront:!E,wallMat:u,gi:c});let y=b?"right":"left",v=b?s:-s,S=E?"back":"front",I=E?r:-r;if(a){let L=v+(b?2.4:-2.4);n.add(q([L,0,h+14.2],[4.6,i-4,1.2]),x.wood,"balc"),n.add(q([v+(b?4.4:-4.4),0,h+17],[.8,i-4,4.4]),x.woodd,"balc"),n.add(q([v+(b?4.4:-4.4),0,h+19.5],[1.1,i-3.6,.8]),x.snowrim,"rsnow");let G=E?1:-1;n.add(q([0,I+G*.45,h+5.8],[6.4,1.1,11.6]),x.woodd,"door"),Xs(n,0,I+G*1.1,h+9.2,2.1,E?"back":"front","wreath");let W=w+(b?-m/2:m/2),z=b?-1:1;n.add(q([W+z*.45,-M*.45,h+5.6],[1.1,6,11.2]),x.woodd,"door"),n.add(q([W+z*3.2,-M*.45,h+22.5],[5.8,.6,.6]),x.iron,"sign"),n.add(At([W+z*5.2,-M*.45,h+20],2.2,2.2,.8,10,[Math.PI/2,0,0]),x.gold,"sign")}for(let L of[-r*.62,-r*.2,r*.22,r*.62])ve(n,y,v,L,h+8,5.4,6.8,c,{planter:!l,shutters:!l}),ve(n,y,v,L,h+19.2,5,6.2,c,{planter:!a,shutters:!0});for(let L of a?[-s*.58,s*.58]:[-s*.55,0,s*.55])ve(n,S,I,L,h+8,5.4,6.8,c,{planter:!1,shutters:!0});for(let L of[-s*.55,0,s*.55])ve(n,S,I,L,h+19.2,5,6.2,c,{planter:!0,shutters:!0});let T=E?"front":"back",C=b?"left":"right";for(let L of[-1,1])ve(n,T,-I,w+L*m*.26,h+8,4.8,6.2,c,{planter:!0,shutters:!0}),ve(n,T,-I,w+L*m*.26,h+19.2,4.6,5.8,c,{planter:!1,shutters:!0});ve(n,T,-I,w,_+f*.36,4.6,5.6,c,{planter:!1}),n.add(q([w,-I+(E?-.4:.4),_-.4],[m+.6,.8,1.3]),x.timber,"beam");for(let L of[-1,1])ve(n,C,-v,M+L*g*.26,h+8,4.8,6.2,c,{planter:!1,shutters:!0}),ve(n,C,-v,M+L*g*.26,h+19.2,4.6,5.8,c,{planter:!0,shutters:!0});if(l){let L=E?1:-1;Vp(n,w,I*(E?-1:1),h+12.2,m*.72,x.burgundy,x.cream);let G=v,W=I;n.add(At([G,W,h+d*.62],3.8,3.8,d*.88,8),u,"turret"),n.add(qt([G,W,_+1.5],[G,W,_+12],4.5,.35,8),x.slate,"spire"),n.add(qt([G,W,_+3],[G,W,_+11.8],3.5,.35,8),x.snow,"rsnow"),L&&n.add(bt([G,W,_+12.6],.8,6),x.gold,"spire")}let O=Ws(n,w,0,_+3,_+f+7),F=Ws(n,-w*.4,M,_+3,_+f+5.5);return{chimneys:[O,F]}}function zu(n,t={}){let e=(t.w??38)/2,i=(t.d??34)/2,s=t.gi??4,r=10.5,o=22.5,a=10.5;n.add(q([0,0,r/2],[e*2,i*2,r]),x.plaster,"base"),n.add(q([0,0,(r+o)/2],[e*2+1,i*2+1,o-r]),x.larch,"wall"),n.add(Dn([[-e-.5,o],[e+.5,o],[0,o+a]],-i-.5,i+.5),x.larch,"gable"),ys(n,0,0,e+.5,i+.5,o,a,x.shingleWood,!0,4.2,{snowGuard:!0});for(let u of[-.55,0,.55])n.add(q([u*e,0,o+(1-Math.abs(u))*a-.8],[1.5,i*2+7.6,1.5]),x.timber,"beam");n.add(q([0,-i-2.4,r+.5],[e*1.78,4.4,1.1]),x.wood,"balc"),n.add(q([0,-i-4.3,r+2.8],[e*1.78,.75,3.8]),x.woodd,"balc"),n.add(q([0,-i-4.3,r+5],[e*1.82,1,.75]),x.snowrim,"rsnow");let l=[];for(let u=0;u<=6;u++)l.push([-e*.84+u*e*1.68/6,-i-4.8,r+3.6]);la(n,l,6),n.add(q([0,-i-.4,5.2],[5.4,1,10]),x.woodd,"door");for(let u of[-1,1])ve(n,"front",-i,u*e*.54,5.6,4.4,5,s,{planter:!1,shutters:!0}),ve(n,"front",-i-.5,u*e*.46,16.5,4.8,5.6,s,{planter:!1,shutters:!0}),ve(n,"back",i,u*e*.5,16.5,4.4,5.2,s,{planter:!1,shutters:!0});for(let[u,p]of[["left",-e],["right",e]])for(let d of[-i*.45,i*.45])ve(n,u,p,d,16,4.4,5.2,s,{planter:!0,shutters:!0});return n.add(q([e+1.8,0,3.6],[3.2,i*1.1,7]),x.wood,"logs"),n.add(q([e+2,0,7.6],[3.8,i*1.18,.9],[0,.25,0]),x.snowrim,"rsnow"),{chimney:Ws(n,e*.38,i*.25,o+2,o+a+6.5,x.stone)}}function $p(n,t={}){let e=(t.w??40)/2,i=(t.d??50)/2,s=t.gi??5;n.add(q([-e*.22,0,11.5],[e*1.56,i*2,23]),x.stone,"wall"),n.add(Dn([[-e,23],[e*.56,23],[-e*.22,36]],-i,i),x.brick,"gable"),ys(n,-e*.22,0,e*.78,i,23,13,x.terracotta,!0,2.2),n.add(q([e*.78,-i*.2,13.5],[e*.52,i*1.4,1.4],[0,.24,0]),x.woodd,"roof"),n.add(fr([e*.78,-i*.2,14.5],[e*.54,i*1.42,1],[0,.24,0],!1),x.roofSnow,"rsnow");for(let o of[-.8,.4])n.add(q([e-1.2,o*i,6.4],[1.6,1.6,12.8]),x.timber,"post");n.add(q([e*.58,-i*.25,3.6],[4.8,6.4,7.2]),x.brick,"hearth"),n.add(bt([e*.64,-i*.25,6.2],2.2,8,[.8,1.1,.6]),x.ember,"fire"),n.add(q([e*.82,-i*.25,2.2],[2.4,3.8,4.2]),x.iron,"anvil");for(let o of[-i*.5,i*.5])ve(n,"left",-e,o,13,5,6.2,s,{planter:!1,shutters:!0});return{chimney:Ws(n,e*.42,-i*.25,14,41.5,x.brick)}}function Kp(n,t={}){let e=(t.w??48)/2,i=(t.d??24)/2,s=t.gi??3;n.add(q([0,0,1.2],[e*2+2,i*2+4,2.4]),x.woodd,"deck"),n.add(q([0,1.2,10.5],[e*2-2,i*2-2.4,18.5]),x.larch,"wall"),ys(n,0,1.2,e-1,i-1.2,19.5,10.5,x.roof,!1,3.2),n.add(q([0,-i+2,7.4],[5.8,1.2,10.6]),x.wood,"door"),Xs(n,0,-i+1.1,10.5,2.2,"front","wreath");for(let a of[-1,1])ve(n,"front",-i+2.4,a*e*.52,9.2,7.2,6.2,s,{planter:!0,shutters:!1});let r=[];for(let a=0;a<=8;a++)r.push([-e+a*e*2/8,-i-1.2,18.2]);return la(n,r,6),{chimney:Ws(n,-e*.5,2.5,19.5,34,x.stone)}}function jp(n,t=10,e=10){n.add(q([0,0,4.2],[t,e,8.4]),x.woodd,"shed"),n.add(q([0,0,9.2],[t+1.8,e+1.8,1.2],[.22,0,0]),x.wood,"roof"),n.add(fr([0,0,10.1],[t+2,e+2,.95],[.22,0,0],!1),x.roofSnow,"rsnow")}function Qp(n){return n.add(At([0,0,10.5],.58,.48,21,7),x.iron,"lamp"),n.add(q([0,0,22.4],[2.8,2.8,3.8]),x.lamp,"lantern"),n.add(At([0,0,24.8],2.1,.4,1.4,7),x.iron,"cap"),n.add(Si(0,0,25.5,24.2,2.15,.95),x.roofSnow,"rsnow"),{top:[0,0,22]}}function t0(n,t={}){let e=(t.w??24)/2,i=t.gi??2,s=30,r=43,o=63;n.add(q([0,0,1.8],[e*2+2.2,e*2+2.2,3.6]),x.stonel,"base"),n.add(q([0,0,s/2],[e*2,e*2,s]),x.stone,"tower");for(let c of[14,28.8])n.add(q([0,0,c],[e*2+1.2,e*2+1.2,1.3]),x.stonel,"course");n.add(q([0,-e-.4,5.4],[5.2,1,10.2]),x.woodd,"door");for(let c of[-1,1])n.add(q([0,c*(e+.3),19.5],[1.8,.8,5.6]),Qr(i),"win"),n.add(At([0,c*(e+.7),24.8],2.8,2.8,.8,12,[Math.PI/2,0,0]),x.gold,"clock"),n.add(At([0,c*(e+.9),24.8],2.2,2.2,.6,12,[Math.PI/2,0,0]),x.face,"clock");let a=e+1.6;n.add(q([0,0,s+.6],[a*2+.8,a*2+.8,1.3]),x.timber,"beam"),n.add(q([0,0,(s+r)/2],[a*2,a*2,r-s]),x.plaster,"wall");for(let c of[-1,1]){for(let u of[-a,0,a])n.add(q([u,c*(a+.3),(s+r)/2],[1.2,.7,r-s]),x.timber,"beam");for(let u of[-1,1])ve(n,c<0?"front":"back",c*a,u*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0}),ve(n,u<0?"left":"right",u*a,c*a*.48,s+6.8,4,5,i,{planter:!1,shutters:!0})}let l=(a+2.2)*Math.SQRT2;return n.add(At([0,0,(r-.4+o)/2],l,.5,o-r+.4,4,[0,0,Math.PI/4]),x.slate,"roof"),d_(n,l,r-.4,.5,o,.5,1.2),n.add(At([0,0,o-2.8],l*.31,.56,5.6,4,[0,0,Math.PI/4]),x.snowrim,"rsnow"),n.add(At([0,0,o+2.4],.35,.35,4.8,6),x.iron,"spire"),n.add(bt([0,0,o+5],1.1,8),x.gold,"spire"),{}}var f_=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,p_=`
uniform sampler2D tSrc;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSrc, vUv) * 0.227027;
  vec2 a = uStep * 1.384615, b = uStep * 3.230769;
  c += (texture2D(tSrc, vUv + a) + texture2D(tSrc, vUv - a)) * 0.316216;
  c += (texture2D(tSrc, vUv + b) + texture2D(tSrc, vUv - b)) * 0.070270;
  gl_FragColor = c;
}`;function e0(n){let t=new rn({uniforms:{tSrc:{value:null},uStep:{value:new Bt}},vertexShader:f_,fragmentShader:p_,depthTest:!1,depthWrite:!1}),e=new Ae(new di(2,2),t);e.frustumCulled=!1;let i=new Ds;i.add(e);let s=new gs,r=()=>new _n(4,4,{depthBuffer:!1,type:Ln}),o=r(),a=r(),l=(c,u,p,d)=>{t.uniforms.tSrc.value=c,t.uniforms.uStep.value.set(p,d),n.setRenderTarget(u),n.render(i,s)};return{texture:o.texture,resize(c,u,p){o.setSize(Math.max(4,Math.ceil(c/p)),Math.max(4,Math.ceil(u/p))),a.setSize(o.width,o.height)},run(c){let u=Math.max(.6,o.height/540);l(c,a,u/o.width,0),l(a.texture,o,0,u/o.height)}}}function n0(n,t,e){let i=_s(815),s=new kr(Uint8Array.from({length:32768},()=>i()*256),32,32,32);s.format=zs,s.wrapS=s.wrapT=s.wrapR=Ur,s.minFilter=s.magFilter=vn,s.needsUpdate=!0;let r={field:{value:s},time:{value:0},gust:t.uniforms.uWindSway,power:{value:1}},o=new rn({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),a=new Qn(new di(23,26),o,22);a.position.set(0,e,10),a.layers.set(1),a.frustumCulled=!1,n.add(a);let l=new $e;l.add(bt([0,0,0],.15,6,[1,1,2]),ke("embers","#ffad36",15,1.8),1);let c=new Qn(l.geometry(),t,48),u=new wn;return c.position.y=e,c.frustumCulled=!1,n.add(c),p=>{let d=r.gust.value;r.time.value=p;let f=1+.054*Math.sin(10.3*p)+.039*Math.sin(16.8*p)+.092*Math.cos(4.5*p);r.power.value=t.uniforms.uFlick.value[15]=f;for(let h=0;h<c.count;h++){let _=(h*.618+p*(.24+.09*Math.sin(h*31)))%1,m=h*53+p*1.2;u.position.set((2+_*6)*Math.cos(m)+_*_*12*d,(3+_*4)*Math.sin(m),4+_*(24+11*Math.sin(h))),u.scale.setScalar(Math.sin(_*Math.PI)*(.92+.4*Math.sin(h*7+p*8))),u.rotation.y=.3*d,u.updateMatrix(),c.setMatrixAt(h,u.matrix)}c.instanceMatrix.needsUpdate=!0}}var Uc=[{name:"Low-end",shadow:512,taps:3,fps:30,blur:1,pose:12,radius:280},{name:"Economy",shadow:1024,taps:5,fps:30,blur:2,pose:15,radius:355},{name:"Balanced",shadow:1536,taps:8,fps:60,blur:2,pose:24,radius:450},{name:"Ultra",shadow:2048,taps:12,fps:60,blur:3,pose:60,radius:1/0}],Hu=n=>Number.isFinite(+n)?Math.max(0,Math.min(3,Math.round(+n))):2,Nc=class{constructor(){this.reset()}reset(){this.limit=3,this.retry=24e3,this.lastUp=-1/0,this.restart()}restart(){this.start=null,this.frames=0,this.good=0}sample(t,e,i){if(this.start===null){this.start=t+2e3;return}if(t<this.start)return;this.frames++;let s=t-this.start;if(s<4e3)return;let r=1e3*this.frames/s;this.start=t,this.frames=0,r<e*.85&&i>0?(this.retry=t-this.lastUp<14e3?Math.min(24e4,this.retry*2):24e3,this.limit=i-1,this.restart()):r>=e*.97&&this.limit<3?(this.good+=s,this.good>=this.retry&&(this.limit++,this.lastUp=t,this.restart())):this.good=0}};function i0(n){let t=new Uint8Array(65536);for(let i=0;i<32;i++)for(let s=0;s<32;s++){let r=(i*32+s)*64;for(let o=0;o<n.uNLP.value;o++){let a=n.uLP.value[o];Math.max(Math.abs(s*32-496-a.x),Math.abs(i*32-496-a.y))<=a.w*1.17+16&&(t[r++]=o+1)}}let e=new Ui(t,512,32);return e.needsUpdate=!0,e}function eo(n,t,e){let i=t.geometry,s=i.attributes.position,r=i.index?.array,o=new Map;for(let a=0;a<(r?.length??s.count);a+=3){let l=r?r[a]:a,c=r?r[a+1]:a+1,u=r?r[a+2]:a+2,p=Math.floor(s.getX(l)/e)+","+Math.floor(s.getY(l)/e);o.has(p)||o.set(p,[]),o.get(p).push(l,c,u)}for(let a of o.values()){let l=new Ye;for(let[d,f]of Object.entries(i.attributes))l.setAttribute(d,f);l.setIndex(a);let c=new jn,u=new X;for(let d of a)c.expandByPoint(u.fromBufferAttribute(s,d));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new Bn);let p=new Ae(l,t.material);p.layers.enable(2),p.matrixAutoUpdate=!1,n.add(p)}}function yn(n){return 29*ce(23,111,n)+48*ce(235,445,n)-19*(1-ce(-230,-65,n))}function s0(n,t,e,i){let s=_s(351),r=[],o=[],a=[],l=[],c=[],u=[],p=(b,E,w,M,y)=>{let v=bt([0,0,0],1,8),S=v.attributes.position;for(let T=0;T<S.count;T++){let C=S.getX(T),O=S.getY(T),F=S.getZ(T),L=.72+.6*ki(C*2.1+b*.7,(O+F*1.3)*2.1+E*.7);S.setXYZ(T,b+C*M*1.15*L,E+O*M*.9*L,w+F*M*.7*L)}let I=v.toNonIndexed();I.computeVertexNormals(),t.add(I,s()<.65?x.stone:x.stonel,"boulder"),y&&t.add(Si(b,E,w+M*.6,w+M*.28,M*.86,M*.45),x.roofSnow,"bank")};for(let b of[e[0][0],e[1].at(-1)])for(let E=0;E<13;E++){let w=b.x+(s()-.5)*53,M=b.y+(s()-.5)*30;p(w,M,i(w,M)+3,9+s()*12,!0)}let d=(b,E)=>Math.min(Math.hypot(b+46,E+96),Math.hypot(b+114,E-96),Math.hypot(b+12,E+238));for(let b of e){let E=0,w=[[],[]];for(let M=0;M<b.length;M++){let y=b[M],v=b[Math.max(0,M-1)],S=b[Math.min(b.length-1,M+1)];M&&(E+=y.distanceTo(v));let I=Math.atan2(S.y-v.y,S.x-v.x),T=-Math.sin(I),C=Math.cos(I),O=8.6+1.65*Math.sin(E*.098)+.48*Math.sin(E*.21),F=i(y.x,y.y)-.78,L=1+.38*ce(240,370,Math.abs(y.y)),G=(O+2.6)*L,W=r.length/3,z=ce(13,22,d(y.x,y.y))*ce(0,6,Math.min(M,b.length-1-M));for(let et of[-1,1]){r.push(y.x+et*T*G,y.y+et*C*G,F),o.push(et,E),a.push(Math.cos(I),Math.sin(I)),l.push(G);let N=et<0?0:1,Z=(ki(E*.11,N*17.3+b.length)-.5)*3.4+(ki(E*.42,N*31.7)-.5)*1.3,J=G-2.7*L+Z*.8,mt=ki(E*.19,N*5.1+40)-.5,Mt=(_t,at)=>[y.x+et*T*_t,y.y+et*C*_t,at],tt=_t=>i(y.x+et*T*_t,y.y+et*C*_t),rt=G+.4,gt=G+3;if(w[N].push([Mt(gt,tt(gt)+.2),Mt(rt,tt(rt)+.2+(1.3+mt*1.6)*z),Mt(G-1.6+Z*.3,F+.8+(1.35+mt)*z),Mt(J+.7,F+.5+(.95+mt*.7)*z),Mt(J,F+.3+.6*z),Mt(J+.2,F+.1),Mt(J+1.3,F-.9)].map((_t,at)=>z>.02?_t:[_t[0],_t[1],F-.9-at*.01])),z>.6&&s()<.17){let _t=J-s()*1.6+.3,at=.8+s()*s()*2.3,Rt=Mt(_t,F+at*.2);p(Rt[0],Rt[1],Rt[2],at,s()<.7),at>1.4&&u.push([Rt[0],Rt[1],at])}}if(z>.9&&M%9===4&&s()<.75){let et=(s()-.5)*O*.7,N=1.1+s()*1.1,Z=y.x+T*et,J=y.y+C*et;p(Z,J,F+N*.12,N,s()<.8),u.unshift([Z,J,N])}M&&c.push(W-2,W-1,W,W,W-1,W+1)}for(let M of w)t.add(Rc(M),x.roofSnow,"bank")}let f=new Ye;f.setAttribute("position",new Pe(r,3)),f.setAttribute("uv",new Pe(o,2)),f.setAttribute("aDir",new Pe(a,2)),f.setAttribute("aHalf",new Pe(l,1)),f.setIndex(c);let h=48;u.sort((b,E)=>Math.hypot(b[0],b[1])-Math.hypot(E[0],E[1]));let _=Array.from({length:h},(b,E)=>new X(...u[E]??[1e5,1e5,1])),m=new rn({side:In,uniforms:{time:{value:0},day:{value:0},lamps:{value:1},rocks:{value:_}},vertexShader:`
      attribute vec2 aDir;
      attribute float aHalf;
      varying vec2 flow;
      varying vec3 world;
      varying vec2 dir;
      varying float half_;
      void main(){
        flow=uv;
        world=position;
        dir=aDir;
        half_=aHalf;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 flow;
      varying vec3 world;
      varying vec2 dir;
      varying float half_;
      uniform float time,day,lamps;
      uniform vec3 rocks[${h}];
      float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      // ripples carried downstream: long swells, then shorter faster chop
      float waves(vec2 q){
        return noise(vec2(q.x*.34,(q.y-time*3.0)*.11))
             + noise(vec2(q.x*.8+3.7,(q.y-time*4.2)*.27))*.42
             + noise(vec2(q.x*1.6+time*.35,(q.y-time*5.0)*.6))*.12;
      }
      void main(){
        float edge=abs(flow.x);
        vec2 q=vec2(flow.x*half_,flow.y);
        vec2 ahead=normalize(dir), side=vec2(-ahead.y,ahead.x);

        float h0=waves(q);
        vec2 grad=vec2(waves(q+vec2(.3,0.))-h0, waves(q+vec2(0.,.3))-h0)/.3;
        vec3 n=normalize(vec3(-(grad.x*side+grad.y*ahead)*.34,1.));
        vec3 v=normalize(cameraPosition-world);
        vec3 r=reflect(-v,n);

        // clear water: a pebble bed in the shallows, dark in the middle
        vec2 bedAt=world.xy+n.xy*3.;
        float pebble=noise(bedAt*.62), grit=noise(bedAt*1.5+9.);
        vec3 bed=mix(vec3(.035,.05,.065),vec3(.15,.15,.13),smoothstep(.3,.72,pebble))*(.7+.6*grit);
        bed*=mix(.7,1.45,day);
        vec3 deep=mix(vec3(.006,.024,.066),vec3(.012,.098,.165),day);
        float shallow=smoothstep(.22,.74,edge+.2*(noise(world.xy*.16)-.5));
        vec3 col=mix(deep,bed,shallow*.8);

        // the sky on the surface, stronger at a grazing angle
        float fres=pow(1.-max(dot(n,v),0.),4.);
        vec3 sky=mix(mix(vec3(.17,.27,.52),vec3(.46,.66,.86),day), mix(vec3(.025,.05,.17),vec3(.10,.30,.60),day), smoothstep(.55,1.,r.z));
        float streak=noise(vec2(r.x*5.+r.y*2.,r.y*5.)+vec2(0.,time*.05));
        sky*=.82+.36*streak;
        col=mix(col,sky,clamp(.14+fres*1.6,0.,.62));
        // broad light and dark bands drifting with the current
        col*=.8+.4*smoothstep(.25,.75,noise(vec2(q.x*.3+noise(q*.11)*1.6,(q.y-time*3.4)*.055)));
        // the white banks mirrored along both sides, and the shade under their lips
        float mirror=smoothstep(.3,.66,edge+n.x*.35+n.y*.25)*(1.-smoothstep(.66,.74,edge));
        col=mix(col,mix(vec3(.16,.25,.47),vec3(.62,.71,.84),day),mirror*.38);
        col*=1.-.45*smoothstep(.6,.72,edge);

        // moon or sun glittering on the ripples
        vec3 light=normalize(mix(vec3(-.25,.62,.55),vec3(.35,-.45,.7),day));
        float spec=max(dot(r,light),0.);
        col+=mix(vec3(.45,.62,1.),vec3(1.,.93,.76),day)*(pow(spec,190.)*1.1+pow(spec,24.)*.045);

        // white water round the stones and trailing from them
        float foam=0.;
        for(int i=0;i<${h};i++){
          vec2 rel=world.xy-rocks[i].xy;
          float rr=rocks[i].z;
          if(dot(rel,rel)>rr*rr*60.) continue;
          float a=dot(rel,ahead), c=dot(rel,side);
          float ring=smoothstep(rr*1.75,rr*1.05,length(vec2(c,a*.85)));
          float wake=step(0.,a)*smoothstep(rr*.75,0.,abs(abs(c)-rr*.65-a*.13))*(1.-smoothstep(rr,rr*6.5,a));
          foam=max(foam,max(ring,wake*.85));
        }
        float froth=noise(vec2(q.x*2.1,(q.y-time*4.6)*1.25))*.65+noise(vec2(q.x*5.3,(q.y-time*5.2)*3.))*.35;
        float lines=smoothstep(.7,.86,noise(vec2(q.x*1.35+noise(q*.2)*2.,(q.y-time*4.2)*.16)))*smoothstep(.5,.8,froth);
        vec3 white=mix(vec3(.38,.5,.74),vec3(.9,.95,1.),day);
        col=mix(col,white,clamp(foam*smoothstep(.34,.7,froth)+lines*.16,0.,.82));

        // thin ice creeping out from the banks
        float ice=smoothstep(.57,.63,edge+(noise(world.xy*.3)-.5)*.34+(noise(world.xy*1.1)-.5)*.08);
        float crack=1.-smoothstep(.0,.035,abs(noise(world.xy*.55+21.)-.5));
        vec3 iceCol=mix(vec3(.17,.28,.52),vec3(.66,.79,.9),day)*(.82+.3*noise(world.xy*1.7))+crack*.09;
        col=mix(col,iceCol,ice*.68);

        float bridge=min(length(world.xy-vec2(-46.,-96.)),length(world.xy-vec2(-114.,96.)));
        bridge=min(bridge,length(world.xy-vec2(-12.,-238.)));
        float sparkle=exp(-abs(flow.x-.9*(noise(vec2(q.x,q.y*.6-time*2.))-.5))*3.2);
        col+=vec3(1.,.52,.185)*exp(-abs(bridge-14.)*.075)*(.15+1.1*smoothstep(.45,.9,froth))*sparkle*lamps*(1.-day*.82);
        col*=.52+.48*smoothstep(7.,13.,bridge);
        float sluice=min(length(world.xy-vec2(-48.,-65.)),length(world.xy-vec2(-104.,16.)));
        col*=.32+.68*smoothstep(2.,11.,sluice);
        gl_FragColor=vec4(col,1.);
      }`}),g=new Ae(f,m);return g.layers.set(1),n.add(g),(b,E,w)=>{m.uniforms.time.value=b,m.uniforms.day.value=E,m.uniforms.lamps.value=w}}var Ms=-360,Gu=360,bs=-300,Vu=252,ts=2,qs=.75,m_=2.6,g_=1.2;function r0({mat:n,material:t,rawId:e,base:i,roads:s,obstacles:r,streamDist:o,pond:a,blocked:l,deck:c}){let u=Math.round((Gu-Ms)/ts)+1,p=Math.round((Vu-bs)/ts)+1,d=new Float32Array(u*p),f=new Float32Array(u*p),h=(N,Z,J)=>{if(N.k==="c")return Math.hypot(Z-N.x,J-N.y)-N.r;let mt=Z-N.x,Mt=J-N.y,tt=Math.abs(mt*N.c+Mt*N.s)-N.hw,rt=Math.abs(-mt*N.s+Mt*N.c)-N.hd;return tt>0||rt>0?Math.hypot(Math.max(tt,0),Math.max(rt,0)):Math.max(tt,rt)},_=40,m=new Map;for(let N of r){let Z=(N.k==="c"?N.r:Math.hypot(N.hw,N.hd))+14;for(let J=Math.floor((N.x-Z)/_);J<=Math.floor((N.x+Z)/_);J++)for(let mt=Math.floor((N.y-Z)/_);mt<=Math.floor((N.y+Z)/_);mt++){let Mt=J+","+mt;m.has(Mt)||m.set(Mt,[]),m.get(Mt).push(N)}}let g=(N,Z)=>{let J=ce(0,46,Math.min(N-Ms,Gu-N,Z-bs,Vu-Z));if(J<=0||l(N,Z))return 0;if(c(N,Z))return .65;let mt=ni(N*.035+3.1,Z*.035+7.7,3)-.5,Mt=ni(N*.14+11,Z*.14+2,2)-.5,tt=-1e3;for(let[Ut,ie,ae,ft]of s)tt=Math.max(tt,Math.min(ae/2-Math.abs(N-Ut),ft/2-Math.abs(Z-ie)));let rt=ce(-2.5,2.5,tt),gt=Math.max(.9,2.7+mt*6.4+Mt*2.4),_t=Math.max(.35,.85+mt*.7+Mt*.9),at=gt+(_t-gt)*rt;tt<0&&(at+=1.7*Math.exp(-(((-tt-3.2)/2.4)**2))*Math.max(0,.7+Mt*2));let Rt=0;for(let Ut of m.get(Math.floor(N/_)+","+Math.floor(Z/_))??[]){let ie=h(Ut,N,Z);if(ie>12)continue;let ae=Ut.label==="courtyard";if(Ut.k==="b"&&!ae&&Ut.label!=="bench"&&ie<-1.3)return 0;let ft=.25+1.5*ni(N*.075+Ut.x,Z*.075+Ut.y,2),St=N>Ut.x?1.25:.85,wt=Ut.k==="c"||Ut.label==="bench"?1.6:4.4;Rt=Math.max(Rt,wt*ft*St*Math.exp(-Math.abs(ae?ie:Math.max(ie,0))/3.4))}at+=Rt*(1-.45*rt);let Xt=Math.hypot((N-a.cx)/(a.ax+2),(Z-a.cy)/(a.ay+2));return Xt<.99?0:(at+=2.6*Math.exp(-(((Xt-1.09)/.055)**2)),at*=ce(.99,1.04,Xt)*ce(10.6,14.5,o(N,Z))*J,at)};for(let N=0;N<p;N++)for(let Z=0;Z<u;Z++){let J=Ms+Z*ts,mt=bs+N*ts,Mt=N*u+Z;f[Mt]=i(J,mt),d[Mt]=g(J,mt)}let b=d.slice();for(let N=1;N<p-1;N++)for(let Z=1;Z<u-1;Z++){let J=N*u+Z;b[J]<=.02||(d[J]=(b[J]*4+(b[J-1]+b[J+1]+b[J-u]+b[J+u])*2+b[J-u-1]+b[J-u+1]+b[J+u-1]+b[J+u+1])/16)}let E=new Float32Array(u*p*3),w=new Float32Array(u*p*3),M=(N,Z)=>{let J=Math.min(p-1,Math.max(0,Z))*u+Math.min(u-1,Math.max(0,N));return f[J]+d[J]};for(let N=0;N<p;N++)for(let Z=0;Z<u;Z++){let J=N*u+Z,mt=d[J]<=.02;E.set([Ms+Z*ts,bs+N*ts,f[J]-(mt?1.6:0)],J*3);let Mt=(M(Z+1,N)-M(Z-1,N))/(2*ts),tt=(M(Z,N+1)-M(Z,N-1))/(2*ts),rt=Math.hypot(Mt*2.1,tt*2.1,1);w.set([-Mt*2.1/rt,-tt*2.1/rt,1/rt],J*3)}let y=[];for(let N=0;N<p-1;N++)for(let Z=0;Z<u-1;Z++){let J=N*u+Z,mt=J+1,Mt=J+u,tt=Mt+1,rt=[J,mt,Mt,tt];if(rt.every(_t=>d[_t]<=.02))continue;let gt=rt.map(_t=>f[_t]);Math.max(...gt)-Math.min(...gt)>2.6||y.push(J,mt,tt,J,tt,Mt)}let v=new Ye;v.setAttribute("position",new sn(E,3)),v.setAttribute("normal",new sn(w,3)),v.setAttribute("aSnow",new sn(d.map(N=>N<=.02?0:N),1)),v.setAttribute("aMat",new sn(new Float32Array(u*p).fill(t),1)),v.setAttribute("aId",new sn(new Float32Array(u*p).fill(e),1)),v.setIndex(y),v.computeBoundingSphere(),v.boundingSphere.radius+=12;let S=new Ae(v,n);S.layers.set(1),S.matrixAutoUpdate=!1;let I=Math.round((Gu-Ms)/qs),T=Math.round((Vu-bs)/qs),C=new Uint8Array(I*T),O=new Ui(C,I,T,zs,Cn);O.minFilter=O.magFilter=vn,O.needsUpdate=!0,n.uniforms.uTrample.value=O;let F=new Float32Array(I*T),L=new Uint8Array(I*T),G=[],W=!1,z=0,et=(N,Z,J,mt)=>{let Mt=Math.sin(J),tt=-Math.cos(J),rt=1.7*mt,gt=1.15*mt,_t=Math.max(0,Math.floor((N-rt-Ms)/qs)),at=Math.min(I-1,Math.ceil((N+rt-Ms)/qs)),Rt=Math.max(0,Math.floor((Z-rt-bs)/qs)),Xt=Math.min(T-1,Math.ceil((Z+rt-bs)/qs));for(let Ut=Rt;Ut<=Xt;Ut++)for(let ie=_t;ie<=at;ie++){let ae=Ms+(ie+.5)*qs-N,ft=bs+(Ut+.5)*qs-Z,St=Math.hypot((ae*Mt+ft*tt)/rt,(ft*Mt-ae*tt)/gt);if(St>=1)continue;let wt=Math.round(255*Math.min(1,(1-St)*2.4)),Vt=Ut*I+ie;wt<=C[Vt]||(F[Vt]<=0&&G.push(Vt),F[Vt]=m_,C[Vt]=L[Vt]=wt,W=!0)}};return{mesh:S,uploadInterval:.05,walk(N,Z,J,mt,Mt){if(N.trailX===void 0){N.trailX=Z,N.trailY=J,N.foot=1;return}let tt=Z-N.trailX,rt=J-N.trailY,gt=Math.hypot(tt,rt);if(!(gt<mt)){if(gt<mt*4){let _t=Math.atan2(tt,-rt);N.foot=-N.foot,et(Z+-rt/gt*N.foot*Mt*1.25,J+tt/gt*N.foot*Mt*1.25,_t,Mt)}N.trailX=Z,N.trailY=J}},depthAt(N,Z){let J=Math.round((N-Ms)/ts),mt=Math.round((Z-bs)/ts);return J<0||mt<0||J>=u||mt>=p?0:d[mt*u+J]},update(N){let Z=0;for(let J of G){F[J]-=N;let mt=F[J]>0?Math.round(L[J]*Math.min(1,F[J]/g_)):0;mt!==C[J]&&(C[J]=mt,W=!0),F[J]>0&&(G[Z++]=J)}G.length=Z,z+=N,W&&z>=this.uploadInterval&&(O.needsUpdate=!0,W=!1,z=0)}}}var da={people:[36,48],cats:[5,9],dogs:[4,9]};function Wu(n,t){let[e,i]=da[n];return t==null||!Number.isFinite(+t)?e:Math.max(0,Math.min(i,Math.round(+t)))}function o0(n,t,e,i,s,r){let o=new $e,a=(c,u,p)=>o.add(q(c,u),p,Zn(e,96));a([4.2,0,8.6],[8.35,.56,17.1],x.woodd),a([4.2,-.33,4],[6.5,.18,6],x.wood);for(let c of[2.6,5.8])for(let u of[10.1,13.7])a([c,-.32,u],[2.65,.16,3],x.festoon);o.add(bt([7.4,-.68,7.6],.52,8),x.gold,Zn(e,96));let l=new Ae(o.geometry(),t);return l.position.set(i-4.2,s,r),n.add(l),{x:i,y:s,z:r,leaf:l}}function a0(n){n.visit={t:0,x:n.x,y:n.y,end:8.5+3*Ve(),yaw:n.yaw},n.movable=!1,n.vx=n.vy=n.wait=0}function l0(n,t,e,i){let s=n.visit,r=n.door,o=n.p.group;s.t+=e*.73;let a=s.t>s.end/2,l=Math.max(0,Math.min(s.t,s.end-s.t)),c=ce(.78,1.49,l)*(1-ce(2.46,3.23,l));r.leaf.rotation.z=c*1.52,o.visible=l<3.25;let u=n.x,p=n.y;n.x=s.x+(r.x-s.x)*ce(0,.82,l);let d=Math.min(1,l/.83);n.y=s.y+(r.y-4.2-s.y)*d+11.1*Math.min(1,Math.max(0,(l-1.28)/1.3));let f=ce(-6,-1.2,n.y-r.y);n.yaw=a?0:s.yaw+Math.atan2(Math.sin(Math.PI-s.yaw),Math.cos(Math.PI-s.yaw))*ce(0,.52,l),o.rotation.z=n.yaw,o.position.set(n.x,n.y,i(n.x,n.y)*(1-f)+r.z*f);let h=Math.hypot(n.x-u,n.y-p)/e;if(n.p.tick(t,e,h>1,h*n.cad),!a){let _=ce(.48,.84,l)*(1-ce(1.05,1.48,l)),m=n.p.arms[0];m.shoulder.rotation.x+=(-1.38-m.shoulder.rotation.x)*_,m.elbow.rotation.x+=(-.31-m.elbow.rotation.x)*_}s.t>=s.end&&(n.visit=null,n.movable=!0,n.progT=n.spdS=0)}var fa=[[[-18,14],[10,56],[17,-26]],[[4,-22],[27,-70],[86,-35]],[[19,-154],[-10,-185],[29,-90]],[[19,-92],[-23,-96],[-87,-69]],[[98,-124],[130,-96],[113,-163]],[[98,-60],[85,14],[141,-12]],[[50,-126],[25,-145],[22,-94]],[[66,-126],[90,-98],[86,-161]],[[143,50],[120,90],[85,51]],[[-80,-116],[-72,-96],[-120,-73]],[[56,126],[28,94],[-17,60]],[[72,12],[107,45],[116,-44]],[[-73,38],[-14,57],[-22,95]],[[185,-96],[137,-104],[140,-34]],[[-9,-219],[7,-162],[56,-174]],[[-149,9],[-151,78],[-135,102]]];var x_=(n,t)=>new Ae(n.geometry(),t),ii=(n,t,e,i)=>{let s=new $e,r=Zn(t,e);return i((o,a)=>s.add(o,a,r)),x_(s,n)},{atan2:pa,sin:Ne,cos:Nn,PI:si,max:Ss}=Math;function h0(n,t,e,i){let o=Math.min(12.8,Math.hypot(t,e)),a=Math.acos(Math.max(-1,Math.min(1,(o*o-6.6*6.6-6.2*6.2)/(2*6.6*6.2)))),l=pa(t,e)-pa(6.2*Ne(a),6.6+6.2*Nn(a));n.hip.rotation.x=l,n.knee.rotation.x=a,n.ankle.rotation.x=i-l-a}function ma(n,t){let e=(t.H??17)/34,i=Tc({kind:t.skater?"skater":"person",label:t.skater?"Ice Skater":"Villager"}),s=hn(t.coat),r=hn(t.scarf),o=hn(t.hat),a=hn(t.hair),l=hn(t.pants??"#28366e"),c=new Ge,u=new Ge;c.add(u),c.scale.setScalar(e);let p=14.2,d=6.6,f=6.2,h=[-1,1].map((S,I)=>{let T=new Ge;T.position.set(S*2.15,0,p),T.add(ii(n,i,2+I,F=>{F(bt([0,0,0],2.15,10),l),F(qt([0,0,0],[0,0,-d],2.25,1.92,10),l),F(bt([0,0,-d],1.88,10),l)}));let C=new Ge;C.position.set(0,0,-d),C.add(ii(n,i,2+I,F=>{F(qt([0,0,0],[0,0,-f],1.88,1.62,10),l)}));let O=new Ge;return O.position.set(0,0,-f),O.add(ii(n,i,2+I,F=>{let L=t.skater?x.cream:x.iron;F(At([0,-.2,-.4],1.68,1.72,1.8,10),L),F(bt([0,-1.15,-1.1],2.05,10,[.92,1.38,.68]),L),t.skater&&F(q([0,-1.15,-2.55],[.55,6.4,.85]),x.iceline)})),C.add(O),T.add(C),u.add(T),{hip:T,knee:C,ankle:O}}),_=new Ge;_.position.set(0,0,p);let m=t.long!==!1,g=m?5.45:4.85;_.add(ii(n,i,1,S=>{S(qt([0,0,m?-1.15:-.2],[0,0,11.8],g,4.35,14),s),S(bt([0,0,11.3],4.45,12,[1.14,.95,.56]),s),m&&S(At([0,0,-1],5.58,5.42,1.15,14),x.foam),S(At([0,0,12.7],4.45,4.45,2.6,14),r),S(qt([1.75,-3.65,12],[2.45,-4.65,5],1.22,1.02,8),r)})),u.add(_);let b=new Ge;b.position.set(0,0,14.2),b.add(ii(n,i,1,S=>{S(bt([0,0,3.2],4.45,16),x.skin);for(let I of[-1,1])S(bt([I*1.55,-4.12,3.5],.52,8),x.dark),S(bt([I*2.32,-3.72,2.2],.62,8,[1.1,.5,.8]),x.blush);S(bt([0,1.15,4.5],4.68,14,[1,.92,.72]),a),t.beard&&(S(bt([0,-2.14,1.34],3.54,12,[1.02,.66,.68]),a),S(bt([0,-4.29,2.52],.72,8,[.96,.81,.82]),x.skin),S(bt([0,-4.42,1.44],.84,8,[1.08,.22,.29]),x.woodd)),t.camper&&t.hatKind!=="cap"?(S(bt([0,.52,6],4.81,14,[1,1,.84]),o),S(At([0,.14,4.99],5.02,5.04,1.9,18),r)):t.hatKind==="cap"?(S(bt([0,.55,5.4],4.68,14,[1,1,.68]),o),S(bt([0,-3.3,4.4],2.75,10,[1.15,.65,.22]),o)):(S(bt([0,.45,5.7],4.88,14,[1,1,.8]),o),S(At([0,.25,4.5],5,5,1.62,14),x.foam),S(bt([0,.45,10.5],1.65,10),x.foam))})),_.add(b);let E=4.9,w=4.6,M=[-1,1].map((S,I)=>{let T=new Ge;T.position.set(S*4.85,0,10.8),T.add(ii(n,i,4+I,F=>{F(bt([0,0,0],1.82,10),s),F(qt([0,0,0],[S*.25,0,-E],1.82,1.56,10),s),F(bt([S*.25,0,-E],1.52,10),s)}));let C=new Ge;C.position.set(S*.25,0,-E);let O=(t.mug||t.lantern)&&S>0;return C.add(ii(n,i,4+I,F=>{F(qt([0,0,0],[S*.15,0,-w],1.54,1.36,10),s),F(bt([S*.18,0,-w-.55],1.44,10),r),O&&t.mug?(F(At([S*.15,-1.75,-w-.4],1.32,1.42,3.1,12,[.95,0,0]),x.mug),F(At([S*.15,-2.55,-w+.15],1.38,1.38,.65,12,[.95,0,0]),x.foam)):O&&t.lantern&&(F(At([S*.2,-.4,-w-1.6],.2,.2,1.6,6,[.55,0,0]),x.iron),F(q([S*.2,-1.2,-w-3.4],[2.4,2.4,3.4],[.55,0,0]),x.lamp),F(At([S*.2,-.7,-w-1.7],1.65,.5,1,8,[.55,0,0]),x.iron))})),T.add(C),_.add(T),{shoulder:T,elbow:C}}),y={t0:Ve()*12,wave:0,spin:0,blend:null,idleSeed:Ve()*20};return c.userData={objId:i,react(){y.wave=1.45,t.skater&&(y.spin=1)}},{group:c,tick:(S,I,T,C=1)=>{let O=T?1:0;y.blend===null?y.blend=O:y.blend+=(O-y.blend)*Math.min(1,I*8.5);let F=y.blend,L=1-F,G=T?Math.min(1.6,C):0,W=t.H<13?Gs.smoothstep(G,.9,1.22):0;y.run=(y.run||0)+(W-(y.run||0))*Math.min(1,I*7);let z=y.run,et=.72+.32*G+.27*z;y.ph=((y.ph??y.t0)+I*et)%1;let N=y.ph,Z=N*2*si,J=.62-.2*z,mt=Math.min(11,G*10.5/Math.sqrt(16/(t.H??17))/e/et*J),Mt=Ne(S*.85+y.idleSeed),tt=Nn(2*Z-.75),rt=(.51-.25*tt)*F+.79*L+z*(.38-.63*tt);u.position.z=rt,u.position.x=-Ne(Z-.37)*.48*F+Mt*.24*L,u.rotation.z=-Nn(Z-.38)*.052*F;for(let at=0;at<2;at++){let Rt=h[at],Xt=(N+at*.5)%1,Ut=Math.max(0,(Xt-J)/(1-J)),ie=Ne(si*Ut),ft=(Xt<J?Xt/J-.5:.5-Ut*Ut*(3-2*Ut))*mt*F,St=(.2*Ne(2*si*Ut)+.08*ie)*F;h0(Rt,ft,p+rt-2.49-ie*(.96+2.6*z)*F,St),Rt.hip.rotation.y=(at===0?1:-1)*.025}_.position.z=p+Ne(S*1.7+y.t0)*.12*L,_.rotation.z=Nn(Z-.38)*.092*F+Ne(S*.65+y.idleSeed)*.08*L,_.rotation.x=(.055+.16*z)*F+Ne(S*1.5+y.t0)*.018*L;let gt=Ne(S*.52+y.idleSeed*1.3)*.28+Ne(S*1.15+y.t0)*.1,_t=Ne(S*.8+y.t0)*.07;b.rotation.z=gt*(.35*F+1*L),b.rotation.x=_t;for(let at=0;at<2;at++){let Rt=at===0?-1:1,Xt=(at===0?-1:1)*Nn(Z-.32),Ut=-(.13+.14*G+.18*z)*Xt+.06,ie=-.19-.11*Ss(0,Xt)-.79*z;if((t.mug||t.lantern)&&Rt>0)if(t.mug){let ft=Ne(S*.62+y.idleSeed),St=L*Ss(0,(ft-.62)/.38),wt=St*St*(3-2*St);M[at].shoulder.rotation.x=-.32-.34*wt+Ut*.15*F,M[at].shoulder.rotation.z=-.16*wt,M[at].shoulder.rotation.y=-.14,M[at].elbow.rotation.x=-.92-.58*wt,wt>.05&&(b.rotation.x+=.18*wt)}else M[at].shoulder.rotation.x=-.38+Ne(Z)*.1*F,M[at].shoulder.rotation.y=-.16,M[at].shoulder.rotation.z=0,M[at].elbow.rotation.x=-.62+Nn(Z)*.1*F;else{let ft=.5+.5*Ne(S*1.9+y.idleSeed+at*1.7),St=.35+.65*Ss(0,Ne(S*.48+y.idleSeed*.7)),wt=-.16-.24*ft*St,Vt=-.34-.54*ft*St;M[at].shoulder.rotation.x=Ut*F+wt*L,M[at].shoulder.rotation.y=-Rt*(.14+.05*Math.abs(Xt)*F+.06*ft*L),M[at].shoulder.rotation.z=Rt*(.08*St*L),M[at].elbow.rotation.x=ie*F+Vt*L}}if(y.wave>0){y.wave=Ss(0,y.wave-I*.72);let at=Math.min(1,y.wave*2.2);M[1].shoulder.rotation.x=M[1].shoulder.rotation.x*(1-at)+-2.35*at,M[1].shoulder.rotation.y=M[1].shoulder.rotation.y*(1-at)+(-.35+Ne(S*15)*.28)*at,M[1].elbow.rotation.x=M[1].elbow.rotation.x*(1-at)+(-.45+Nn(S*15)*.35)*at,u.position.z+=Math.abs(Ne(S*10))*1.1*at}},objId:i,legs:h,arms:M,pelvis:u,chest:_,head:b,st:y}}function u0(n,t){let e=t.H??16,i=ma(n,{...t,skater:!0,H:e,long:!1,speed:6}),{group:s,legs:r,arms:o,pelvis:a,chest:l,head:c,st:u}=i,p=1+.07*Ne(t.ph*2+t.ph),d=t.cx+Nn(t.ph)*t.ax*p,f=t.cy+Ne(t.ph)*t.ay*p,h=-Ne(t.ph)*t.ax*t.dir,_=Nn(t.ph)*t.ay*t.dir,m=Math.hypot(h,_)||1,g=Math.max(10.5,Math.min(18.5,Math.hypot(t.ax,t.ay)*.72*t.sp)),b=h/m*g,E=_/m*g,w={x:d,y:f,vx:b,vy:E,yaw:pa(b,-E),baseSpeed:g,stridePh:t.ph*2,o:t,scale:e/34};s.position.set(d,f,.55),s.rotation.z=w.yaw,i.sk=w;let M=.5+.5*Nn(t.ph*2.35),y=new X,v=0;return i.applySkatePose=(S,I)=>{s.position.set(w.x,w.y,.55);let T=0,C=0;u.spin>0&&(u.spin=Ss(0,u.spin-I*.85),C=Math.sin(u.spin*si),T=(1-u.spin)*si*4),s.rotation.z=w.yaw+T;let O=Math.hypot(w.vx,w.vy),F=Math.min(1.2,O/w.baseSpeed),L=Ne(S*.72+t.ph*3);w.stridePh+=I*(1.55+.45*M+.66*F+.12*L);let G=w.stridePh,W=Ne(G)*(1-C),z=Math.abs(W);v+=(w.turnBank-v)*(1-Math.exp(-I*4));let et=(.85+.9*M+.35*L+.55*(1-z))*(1-.65*C);a.position.set(-1.36*W,0,1.5-et),a.rotation.set(0,0,.065*W);let N=(.16+.14*M+.046*L+.045*(1-z))*(1-.72*C);l.rotation.set(N,.17*v-.065*W,.13*W),c.rotation.set(-N*.74+.035*Ne(S*.9+t.ph),-.085*v,v*.32-.11*W);for(let Z=0;Z<2;Z++){let J=Z===0?-1:1,mt=r[Z],Mt=o[Z],tt=Ss(0,J*W),rt=tt*(.5-.5*J*Nn(G)),gt=tt*(.73+.27*J*Nn(G)),_t=J*(.04+gt*(.36+.12*M));mt.hip.rotation.y=-_t,mt.hip.rotation.z=J*(.06+.28*gt),mt.ankle.rotation.y=_t;let at=-.7+gt*4.6+rt*1.35,Rt=14.2+a.position.z-2.98-1.6*rt;h0(mt,at,Rt,.27*rt);let Xt=.26+.56*(1-M)+.095*L+.12*z;Mt.shoulder.rotation.set(-.22-N-.36*J*W-.28*C,-J*Xt*(1-.8*C),.1*W),Mt.elbow.rotation.x=-.26-.32*M-.17*Ss(0,J*W)-.68*C;let Ut=Z===0?t.leftEmitter:t.rightEmitter;Ut&&(mt.ankle.localToWorld(y.set(0,-1.15,-2.975)),Ut.step(y.x,y.y,S,y.z<.81&&C<.55,1-.34*tt))}},i}function c0(n){let t=n%(si*2);return t>si&&(t-=si*2),t<-si&&(t+=si*2),t}function d0(n,t,e,i){let s=Math.min(.05,Math.max(.001,e)),r=Math.max(10,i.ax-5.6),o=Math.max(8,i.ay-5.6),a=10.8,l=22,c=n.map(p=>{let{sk:d}=p,{o:f}=d,_=pa((d.y-f.cy)/f.ay,(d.x-f.cx)/f.ax)+.38*f.dir,m=1+.07*Ne(_*2+f.ph),g=f.cx+Nn(_)*f.ax*m,b=f.cy+Ne(_)*f.ay*m,E=g-d.x,w=b-d.y,M=Math.hypot(E,w)||1,y=E/M*d.baseSpeed,v=w/M*d.baseSpeed,S=-v/d.baseSpeed,I=y/d.baseSpeed,T=-Nn(d.stridePh)*1.25;y+=S*T,v+=I*T;for(let W of n){if(W===p)continue;let z=d.x-W.sk.x,et=d.y-W.sk.y,N=Math.hypot(z,et)||.001,Z=y-W.sk.vx,J=v-W.sk.vy,mt=Z*Z+J*J,Mt=mt>.01?Math.max(0,Math.min(1.25,-(z*Z+et*J)/mt)):0,tt=z+Z*Mt,rt=et+J*Mt,gt=Math.hypot(tt,rt)||.001;if(gt<l){let _t=(l-gt)/(l-a),at=Math.min(2.5,_t*_t);y+=(tt/gt*.74+-et/N*.66)*d.baseSpeed*at,v+=(rt/gt*.74+z/N*.66)*d.baseSpeed*at}if(N<15){let _t=(15-N)/4.2*d.baseSpeed*1.35;y+=z/N*_t,v+=et/N*_t}}let C=(d.x-i.cx)/r,O=(d.y-i.cy)/o,F=Math.hypot(C,O);if(F>.82){let W=C/(r*r),z=O/(o*o),et=Math.hypot(W,z)||1,N=(F-.82)/.18*d.baseSpeed*1.9;y-=W/et*N,v-=z/et*N}let L=Math.hypot(y,v)||1,G=Math.max(d.baseSpeed*.45,Math.min(d.baseSpeed*1.32,L));return[y/L*G,v/L*G]}),u=Math.min(1,s*5.2);n.forEach((p,d)=>{let{sk:f}=p;f.vx+=(c[d][0]-f.vx)*u,f.vy+=(c[d][1]-f.vy)*u,f.x+=f.vx*s,f.y+=f.vy*s});for(let p=0;p<3;p++)for(let d=0;d<n.length;d++){let f=n[d].sk;for(let g=d+1;g<n.length;g++){let b=n[g].sk,E=f.x-b.x,w=f.y-b.y,M=Math.hypot(E,w);if(M<a){M<.001&&(E=1,w=0,M=1);let y=E/M,v=w/M,S=(a-M)*.52;f.x+=y*S,f.y+=v*S,b.x-=y*S,b.y-=v*S;let I=(f.vx-b.vx)*y+(f.vy-b.vy)*v;I<0&&(f.vx-=y*I*.5,f.vy-=v*I*.5,b.vx+=y*I*.5,b.vy+=v*I*.5)}}let h=(f.x-i.cx)/r,_=(f.y-i.cy)/o,m=Math.hypot(h,_);if(m>1){f.x=i.cx+h/m*r,f.y=i.cy+_/m*o;let g=h/(r*r),b=_/(o*o),E=Math.hypot(g,b)||1,w=g/E,M=b/E,y=f.vx*w+f.vy*M;y>0&&(f.vx-=w*y,f.vy-=M*y)}}for(let p of n){let{sk:d}=p;if(Math.hypot(d.vx,d.vy)>.4){let f=pa(d.vx,-d.vy),h=c0(f-d.yaw);d.yaw=c0(d.yaw+h*Math.min(1,s*9)),d.turnBank=Math.max(-1.2,Math.min(1.2,h*4.5))}else d.turnBank=0;p.applySkatePose(t,s)}}function Fc(n,t,e){let i=Tc({kind:t?"cat":"dog",label:t?"Village cat":"Village dog"}),s=[x.dog,x.iron,x.wood,x.cream,x.orange,x.stone][(e+(t?4:0))%6],r=new Ge,o=new Ge;r.add(o),o.add(ii(n,i,1,m=>{m(bt([0,0,6.4],4.2,14,[t?.58:.78,1.62,t?.57:.76]),s),m(bt([0,-2.2,5.5],3.2,12,[t?.62:.84,1.35,t?.46:.62]),x.dogw),m(At([0,-5.2,7.5],t?2.45:3.1,t?2.45:3.1,1.3,12,[si/2,0,0]),x.redS),m(bt([0,-6.4,6.1],.9,8),x.gold1)}));let a=new Ge;a.position.set(0,-5.6,8.2),a.add(ii(n,i,1,m=>{m(bt([0,-1.6,1.4],3.5,14),s),m(bt([0,t?-4.3:-4.4,.3],t?1.13:1.8,10,[.88,1.25,.72]),x.dogw),m(bt([0,t?-5.25:-6.2,.7],t?.5:.82,8),x.dark);for(let g of[-1,1])m(qt([g*1.8,-.8,3.2],[g*2.3,-.7,t?6.8:6.6],1.3,t?.08:.35,8),s),m(bt([g*1.5,-4.4,2.2],.55,8),t?x.gold:x.dark)})),o.add(a);let l=[[-2,-4,0],[2,-4,si],[-2,4,si],[2,4,0]].map(([m,g,b],E)=>{let w=new Ge;w.position.set(m,g,4.4),w.add(ii(n,i,2+E,y=>{y(bt([0,0,0],1.15,8),s),y(qt([0,0,0],[0,0,-2.2],1.15,.98,8),s)}));let M=new Ge;return M.position.set(0,0,-2.2),M.add(ii(n,i,2+E,y=>{y(qt([0,0,0],[0,0,-2.1],.98,.85,8),x.dogw),y(bt([0,-.3,-2.1],.95,8,[.95,1.25,.65]),x.dogw)})),w.add(M),o.add(w),{upper:w,paw:M,phaseOff:b+(t&&g>0?si/2:0),isFront:g<0}}),c=new Ge;c.position.set(0,6.4,8.2);let u=new Ge;t?(c.add(ii(n,i,6,m=>m(qt([0,0,0],[0,2,6],.94,.83,8),s))),u.position.set(0,2,6),u.add(ii(n,i,6,m=>{m(qt([0,0,0],[0,-1,3],.84,.77,8),s),m(qt([0,-1,3],[0,-3.4,3.8],.77,.52,8),x.dogw)})),c.add(u)):c.add(ii(n,i,6,m=>m(qt([0,0,0],[0,2.8,3.2],1.45,.65,8),s))),o.add(c),r.scale.setScalar((t?.42:.58)+.028*(e%4));let p=null,d=1.15+e*2.39,f=d,h=0;return{group:r,tick:(m,g,b=.016,E=1,w=!1)=>{h+=(Number(w)-h)*Math.min(1,b*5),m+=d;let M=g?1:0;p===null?p=M:p+=(M-p)*Math.min(1,b*10),f+=b*(t?5.4:5.8)*(g?Math.max(.45,Math.min(1.6,E)):1);let y=f;for(let S of l){let I=y+S.phaseOff,T=Ne(I),C=Nn(I);S.upper.rotation.x=-(t?.42:.46)*T*p+(S.isFront?.3:-1.22)*h;let O=S.isFront?1:-.7;S.paw.rotation.x=Ss(0,C)*.59*O*p+(S.isFront?0:1.75)*h}o.position.z=-1.83*h+Math.abs(Ne(y))*(t?.18:.28)*p+Ne(m*2.4)*.12*(1-p),o.rotation.x=-.35*h+Nn(y)*.033*p;let v=Ss(0,Ne(m*1.5))*(1-p);a.rotation.x=.33*h+(t?.32:.93)*v+Ne(y*2)*.05*p,a.rotation.z=Ne(m*1.9)*.24*(1-p)+Ne(y)*.06*p,a.rotation.y=Ne(m*1.1)*.14*(1-p),c.rotation.z=t?Ne(m*2)*.37:Ne(m*6)*(.51-.34*h),c.rotation.y=t?.26*Nn(m*2.4):0,u.rotation.x=.42*Ne(2.6*m),u.rotation.z=.64*Ne(m*2-.8),c.rotation.x=.12*Ne(m*3)-h*(t?.82:.35)},objId:i}}var Xu=`
attribute float aMat;
attribute float aId;
attribute float aSnow; // lying-snow depth; absent (0) on everything but the snow surface
uniform float uSnowDepth;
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
  float lie = aSnow * uSnowDepth;
  wp.z += min(lie, 4.5 + lie * 0.3); // very deep drifts settle instead of spiking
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
uniform sampler2D uTrample;
uniform float uSnowDepth;
uniform int uTreeSnow;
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
  bool snowSurface = mk == 13 || mk == 9 || mk == 12;
  if (mk == 13) mk = 0; // Smooth snow keeps the original wrap and crystal highlights.

  // Footprints: tilt the snow normal into each print so it catches light like a hollow
  float print = 0.0;
  if (mk == 12) {
    vec2 tuv = (vW.xy - vec2(-360.0, -300.0)) / vec2(720.0, 552.0);
    vec2 e = vec2(0.75 / 720.0, 0.75 / 552.0);
    float k = clamp(uSnowDepth * 1.6, 0.0, 1.0);
    print = texture2D(uTrample, tuv).r * k;
    vec2 grad = vec2(texture2D(uTrample, tuv + vec2(e.x, 0.0)).r - texture2D(uTrample, tuv - vec2(e.x, 0.0)).r,
                     texture2D(uTrample, tuv + vec2(0.0, e.y)).r - texture2D(uTrample, tuv - vec2(0.0, e.y)).r);
    n = normalize(n + vec3(grad * 1.5 * k, 0.0));
  }

  // Soft PCF directional shadow with controllable shadow depth
  float sh = sampleShadow(vW, n);
  float shDepth = clamp(uShadowStr * mix(0.50, 0.58, uDay), 0.0, 0.92);
  float shadowFactor = mix(1.0 - shDepth, 1.0, sh);

  float ndl = dot(n, uL1);
  float d1 = max(ndl, 0.0) * sh;
  float d2 = max(dot(n, uL2), 0.0);
  float up = n.z * 0.5 + 0.5;

  // Subsurface wrap lighting on snow & evergreen foliage for realistic winter softness
  float wrap = (mk == 0 || mk == 6 || mk == 9 || mk == 12) ? max(0.0, (ndl + 0.26) / 1.26) * 0.14 * sh : 0.0;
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
    // roof snow: the shape does the work; add only a soft unevenness and fine grain
    float bHash = h3(vec3(floor(vId / 256.0), 17.3, 9.1));
    float drift = snoise3(vW * 0.19 + bHash * 19.0) - 0.5;
    float grain = snoise3(vW * 1.3) - 0.5;
    lum = lum * mix(0.84, 1.07, smoothstep(-0.35, 0.65, ndl)) + drift * 0.09 + grain * 0.06;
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
  } else if (mk == 12) {
    // wind ripples and grain so the lying snow is never a flat sheet
    float ripple = snoise3(vec3(vW.x * 0.10, vW.y * 0.24, 2.0)) - 0.5;
    float grain = snoise3(vec3(vW.xy * 1.25, 7.0)) - 0.5;
    lum += ripple * 0.15 + grain * 0.08 + (snoise3(vec3(vW.xy * 0.035, 1.0)) - 0.5) * 0.12 - print * 0.13;
  } else {
    lum += nSmooth * 0.50 + (snoise3(vW * 0.05) - 0.5) * prm.x * 0.45;
  }

  // Snow reflects more daylight than the diffuse materials around it.
  // Lift before tone mapping and keep blue skylight in sheltered areas.
  float noon = uDay * uDay * (1.0 - max(uDawn, uDusk));
  vec3 snowLight = vec3(1.0) + noon * mix(vec3(0.13, 0.19, 0.28),
    vec3(0.66, 0.76, 0.96), smoothstep(0.28, 0.91, lum));
  vec3 col = sampleRamp(mi, lum);
  if (snowSurface || mk == 5) col *= snowLight;
  col *= mix(vec3(1.0), vec3(0.74, 0.80, 0.93), print); // packed snow in a print is bluer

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
    col=mix(col*stoneTint,snowSeam*snowLight,0.22+0.65*cover+0.12*(1.0-seam));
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

  // frost caught along the tile courses that stay uncovered
  if (mk == 10) {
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

    // Snow lying on the upper side of every bough, broken into clumps with ragged edges
    float clump = snoise3(vW * 0.55) - 0.5;
    float crumbs = snoise3(vW * 1.7) - 0.5;
    float load = 0.08 + smoothstep(22.0, 95.0, vW.z) * 0.07 + (vInstVar.y - 0.5) * 0.10;
    float lie = smoothstep(0.66, 0.80, n.z + clump * 0.62 + crumbs * 0.30 + load);
    vec3 snowCol = sampleRamp(uTreeSnow, lum + 0.17 + crumbs * 0.10);
    col = mix(col, snowCol * snowLight, lie * 0.94);

    float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * max(0.0, n.z) * 0.12;
    col += mix(vec3(0.11, 0.18, 0.32), vec3(0.24, 0.30, 0.26), uDay) * rim * sh;
  }

  // Subtle physical Blinn-Phong specular sheen on snow crystals, baubles, brass & timber
  vec3 H = normalize(uL1 + V);
  float specBase = max(dot(n, H), 0.0);
  if ((mk == 0 || mk == 9 || mk == 12) && n.z > 0.35) {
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
  float nightW = clamp(1.0 - uDay * 0.95 + uDusk * 0.08, 0.0, 1.0); // lamp pools fade with daylight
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
  float pAmt = (1.0 - exp(-pool * 1.75 * uPoolGain)) * surfCatch * nightW;
  float baseLum = dot(col, vec3(0.30, 0.55, 0.15));
  vec3 warmGlow = col * vec3(1.40, 1.04, 0.62) + vec3(0.62, 0.245, 0.055) * (1.0 - 0.6 * smoothstep(0.30, 0.85, baseLum));
  warmGlow /= 1.0 + max(warmGlow - 0.86, 0.0) * 0.85; // soft shoulder: pools stay amber, never clip to white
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
}`;function f0(n){return new rn({uniforms:{uRamps:{value:n},uGrid:{value:null},uTaps:{value:12},uCamp:{value:0},uMovingShadow:{value:null},uShadowTex:{value:null},uShadowVP:{value:new be},uL1:{value:new X(-.52,-.44,.73).normalize()},uL2:{value:new X(.68,.32,.52).normalize()},uC1:{value:new X(.78,.84,.96)},uC2:{value:new X(.32,.24,.18)},uAmb:{value:new X(.32,.36,.52)},uCamPos:{value:new X(0,-680,260)},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uTime:{value:0},uWindSway:{value:1},uShadowStr:{value:1},uPoolGain:{value:1},uWinEmis:{value:1},uLampEmis:{value:1},uSkyGain:{value:.92},uFlick:{value:new Float32Array(16).fill(1)},uLP:{value:Array.from({length:64},()=>new ln)},uLPGrp:{value:new Float32Array(64)},uNLP:{value:0},uPondC:{value:new Bt(-66,-20)},uTrample:{value:null},uSnowDepth:{value:1},uTreeSnow:{value:0}},vertexShader:Xu,fragmentShader:__,side:In})}var p0=()=>new rn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:Xu,fragmentShader:y_,side:In}),m0=()=>new rn({uniforms:{uTime:{value:0},uWindSway:{value:1}},vertexShader:Xu,fragmentShader:v_,side:In});function Oc(n,t,e){let i=new Ye,s=new Float32Array(n*4),r=new Float32Array(n*3),o=_s(12945);for(let c=0;c<s.length;c++)s[c]=o();for(let c=3;c<s.length;c+=4)s[c]=Math.pow(s[c],1.8);i.setAttribute("position",new sn(r,3)),i.setAttribute("aS",new sn(s,4)),i.boundingSphere=new Bn(new X,1e5);let a=new rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new Bt(6,2)},uDrift:{value:new X},uBoxMin:{value:t},uBoxSize:{value:e},uDay:{value:0},uSz:{value:1}},vertexShader:`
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
      }`}),l=new ir(i,a);return l.frustumCulled=!1,l}function Bc(n){let e=n.length*20,i=new Float32Array(e*3),s=new Float32Array(e*4),r=new Float32Array(e*4);n.forEach((c,u)=>{let p=c[3]??1;for(let d=0;d<20;d++){let f=u*20+d;s.set([d/20,Math.random(),Math.random(),Math.random()],f*4),r.set([c[0],c[1],c[2],p],f*4)}});let o=new Ye;o.setAttribute("position",new sn(i,3)),o.setAttribute("aS",new sn(s,4)),o.setAttribute("aO",new sn(r,4)),o.boundingSphere=new Bn(new X,1e5);let a=new rn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWind:{value:new Bt(6,2)},uSz:{value:1},uDay:{value:0}},vertexShader:`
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
      }`}),l=new ir(o,a);return l.frustumCulled=!1,l}function kc(n=180){let t=new Float32Array(n*3),e=new Float32Array(n*3),i=new Float32Array(n),s=new Ye;s.setAttribute("position",new sn(t,3)),s.setAttribute("aCol",new sn(e,3)),s.setAttribute("aSz",new sn(i,1)),s.boundingSphere=new Bn(new X,1e5);let r=new rn({transparent:!0,depthWrite:!1,uniforms:{uSz:{value:1}},vertexShader:`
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
      }`}),o=new ir(s,r);o.frustumCulled=!1;let a=[],l=0;for(let p=0;p<n;p++)a.push({x:0,y:0,z:-999,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.9,b:.4});function c(p,d,f,h=26,_=[[1,.88,.35],[1,.97,.78],[.65,.88,1]]){for(let m=0;m<h;m++){let g=a[l];l=(l+1)%n;let b=Math.random()*Math.PI*2,E=8+Math.random()*24,w=_[m%_.length];g.x=p+(Math.random()-.5)*6,g.y=d+(Math.random()-.5)*6,g.z=f+(Math.random()-.5)*6,g.vx=Math.cos(b)*E,g.vy=Math.sin(b)*E,g.vz=14+Math.random()*26,g.life=.75+Math.random()*.75,g.maxLife=g.life,g.r=w[0],g.g=w[1],g.b=w[2]}}function u(p){let d=!1;for(let f=0;f<n;f++){let h=a[f];if(h.life>0){d=!0,h.life-=p,h.x+=h.vx*p,h.y+=h.vy*p,h.z+=h.vz*p,h.vz-=28*p;let _=Math.max(0,h.life/h.maxLife);t[f*3]=h.x,t[f*3+1]=h.y,t[f*3+2]=h.z,e[f*3]=h.r,e[f*3+1]=h.g,e[f*3+2]=h.b,i[f]=_>.15?1.5+_*2.2:0}else i[f]>0&&(d=!0,i[f]=0)}d&&(s.attributes.position.needsUpdate=!0,s.attributes.aCol.needsUpdate=!0,s.attributes.aSz.needsUpdate=!0)}return{points:o,spawn:c,tick:u}}function g0({cx:n=0,cy:t=0,ax:e=54,ay:i=36,z:s=.76,maxSegs:r=4096,life:o=15.5}={}){let a=r*6,l=new Float32Array(a*3),c=new Float32Array(a*3);for(let y=0;y<a;y++)c[y*3+1]=-1e5;let u=new Ye,p=new sn(l,3),d=new sn(c,3);p.setUsage(xc),d.setUsage(xc),u.setAttribute("position",p),u.setAttribute("aMeta",d),u.boundingSphere=new Bn(new X(n,t,s),1e5);let f=new rn({transparent:!0,depthTest:!0,depthWrite:!1,side:In,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uLife:{value:o},uDay:{value:0}},vertexShader:`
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
      }`}),h=new Ae(u,f);h.frustumCulled=!1;let _=0,m=!1,g=Math.max(4,e-1.4),b=Math.max(4,i-1.4);function E(y,v,S,I,T,C,O,F,L,G,W,z){let et=_*6;_=(_+1)%r;let N=(Z,J,mt,Mt,tt,rt)=>{let gt=(et+Z)*3;l[gt]=J,l[gt+1]=mt,l[gt+2]=s,c[gt]=Mt,c[gt+1]=tt,c[gt+2]=rt};N(0,y,v,-1,T,C),N(1,S,I,1,T,C),N(2,O,F,-1,W,z),N(3,S,I,1,T,C),N(4,L,G,1,W,z),N(5,O,F,-1,W,z),m=!0}function w(y=.26){let v=!1,S=!1,I=0,T=0,C=0,O=0,F=0,L=0,G=0,W=0,z=0;return{breakStroke(){v=!1,S=!1,z=0},step(et,N,Z,J,mt=1){let Mt=((et-n)/g)**2+((N-t)/b)**2<=1;if(!J||!Mt){v=!1,S=!1,z=0;return}if(!v){v=!0,S=!1,I=et,T=N,C=Z,O=mt*.45,z=0;return}let tt=et-I,rt=N-T,gt=Math.hypot(tt,rt);if(gt>6.5){I=et,T=N,C=Z,O=mt*.45,S=!1,z=0;return}if(gt<.34)return;z+=gt;let _t=-rt/gt,at=tt/gt,Rt=.48+.52*Math.min(1,z/2.2),Xt=y*Rt*(.78+.24*Math.min(1.3,mt)),Ut=et+_t*Xt,ie=N+at*Xt,ae=et-_t*Xt,ft=N-at*Xt;if(!S){let St=Xt*.45;F=I+_t*St,L=T+at*St,G=I-_t*St,W=T-at*St,S=!0}E(F,L,G,W,C,O,Ut,ie,ae,ft,Z,mt),I=et,T=N,C=Z,O=mt,F=Ut,L=ie,G=ae,W=ft}}}function M(y,v=0){m&&(p.needsUpdate=!0,d.needsUpdate=!0,m=!1),f.uniforms.uTime.value=y,f.uniforms.uDay.value=v}return{mesh:h,makeEmitter:w,update:M}}var qu=`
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
}`,x0=`
uniform sampler2D tC, tI, tLights;
uniform int uBlur;
uniform float uForest;
uniform vec2 res;
${qu}
uniform float uTime, uDay, uDusk, uDawn, uHoverObj, uGlow, uPan, uHor, uAurora, uEvents, uOutline;
uniform float uExposure, uContrast, uSkyGain;
uniform sampler2D tDepth, tSoft;
uniform float uNear, uFar, uFocus, uDof;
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

  // Soft lens: the far valley and the nearest roofs melt a little, the square stays sharp
  if (uDof > 0.01) {
    float d = texture2D(tDepth, vUv).r;
    if (d < 0.99999) {
      float dist = uNear * uFar / (uFar - d * (uFar - uNear));
      float rel = (dist - uFocus) / uFocus;
      float coc = max(0.92 * smoothstep(0.22, 1.0, rel), 0.85 * smoothstep(0.24, 0.52, -rel));
      vec4 soft = texture2D(tSoft, vUv); // divide by coverage so the empty sky never darkens a ridge
      col = mix(col, soft.rgb / max(soft.a, 0.05), coc * uDof);
    }
  }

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
}`,zc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function mi(n,t,e,i){let s=Math.abs(n-t);return s>Math.PI&&(s=Math.PI*2-s),s>=e?0:i*Math.pow(1-s/e,1.32)}var M_=[[-389,456],[-363,424],[-331,414],[-286,380],[-267,323],[-239,285],[-174,263],[-142,240],[-119,214],[-114,183],[-108,153],[-112,125],[-114,96],[-111,77],[-114,54],[-109,32],[-94,8]],b_=[[-46,-52],[-49,-74],[-46,-96],[-51,-120],[-65,-150],[-68,-175],[-48,-202],[-31,-228],[-12,-238],[24,-243],[64,-263],[101,-274],[166,-270],[215,-292],[244,-337],[310,-366],[356,-417],[420,-451],[494,-516]],y0=[M_,b_].map(n=>{let t=new Gr(n.map(([e,i])=>new X(e,i,0)));return t.getSpacedPoints(Math.ceil(t.getLength()/2))}),Hc=new Map,M0=(n,t)=>Math.floor(n/32)+Math.floor(t/32)*1024;for(let n of y0)for(let t=1;t<n.length;t+=3){let e=n[t-1],i=n[Math.min(t+2,n.length-1)],s=i.x-e.x,r=i.y-e.y,o=s*s+r*r,a={a:e,dx:s,dy:r,len:o};for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let u=M0(e.x,e.y)+l+c*1024;Hc.has(u)||Hc.set(u,[]),Hc.get(u).push(a)}}function zi(n,t){let e=Hc.get(M0(n,t));if(!e)return 100;let i=1e4;for(let{a:s,dx:r,dy:o,len:a}of e){let l=n-s.x,c=t-s.y,u=Math.max(0,Math.min(1,(l*r+c*o)/a));i=Math.min(i,(l-u*r)**2+(c-u*o)**2)}return Math.sqrt(i)}function b0(n,t){let e=Math.max(0,-314-n,n-348),i=Math.max(0,-252-t,t-252);return Math.hypot(e,i)}var Gc=n=>n>=-242?-12:-12+Math.sin((n+242)*.009)*32;function ga(n,t){let e=b0(n,t),i=0;if(e>0){let s=Math.atan2(t,n),r=.48+.52*ce(-.85,.4,Math.sin(s)),o=1;if(t<-238){let u=Math.abs(n-Gc(t));o=.22+.78*ce(38,195,u)}let a=ce(0,320,e);i=(14+52*ni(n*.0042+3.1,t*.0042+1.9,4))*a*r*o;let c=Math.hypot(n*.9,t);if(c>560&&e>130){let u=ce(560,1240,c)*ce(130,340,e),p=ce(920,1680,c),d=Cc(n*.002+2.3,t*.002+5.1,5),f=Cc(n*.0048+8.7,t*.0048+3.2,4),h=ni(n*.0032+11.2,t*.0032+6.4,3),_=mi(s,1.8,.28,1.02)+mi(s,1.28,.26,.96)+mi(s,.82,.3,1.08)+mi(s,.34,.32,.86)+mi(s,-.22,.34,.76)+mi(s,2.66,.28,.86)+mi(s,3.08,.34,.8)+mi(s,-2.52,.38,.7)+mi(s,-.72,.38,.72)+mi(s,-1.57,.5,.46),m=(36+108*d+42*f-18*h)*(.45+.76*_),g=(36+72*d)*p*(.48+.56*r),b=mi(s,1.56,.185,132)+mi(s,1.43,.11,64)+mi(s,1.05,.24,125);i+=b*u*(.66+.41*f),i+=.78*(m*u+g)*(.42+.58*o)}}if(t>230&&n<0){let s=ce(230,260,t)*(1-ce(14,50,zi(n,t)));i=i*(1-s)+s*(t-230)*.044}return t<-244&&n>0&&(i+=(Math.min(i,-.057*(-244-t))-i)*ce(0,55,-244-t)*(1-ce(14,53,zi(n,t)))),i+yn(t)}function ri(n,t){let e=ga(n,t);if(Math.abs(n)<540&&t>-555&&t<500&&!(Math.hypot((n+66)/57,(t+20)/41)<.96)){let s=zi(n,t);s<12.5&&(e-=4.2*(1-ce(6.6,12.5,s)))}return e}var S_=()=>ee("msnow",["#3c54ae","#627ed8","#90acf4","#c0d5ff","#e6f0ff","#fbfdff"],{noise:.06,kind:5});function Zu(n=ri){let t=new $e,e=356,i=1820,s=new Float32Array(e+1);for(let h=0;h<=e;h++){let _=h/e*2-1,m=Math.sign(_),g=Math.abs(_);s[h]=m*i*(.17*g+.83*Math.pow(g,2.02))}let r=new Float32Array((e+1)*(e+1)),o=(h,_)=>_*(e+1)+h;for(let h=0;h<=e;h++)for(let _=0;_<=e;_++)r[o(_,h)]=n(s[_],s[h]);let a=new Float32Array((e+1)*(e+1)*3);for(let h=0;h<=e;h++)for(let _=0;_<=e;_++){let m=Math.max(0,_-1),g=Math.min(e,_+1),b=Math.max(0,h-1),E=Math.min(e,h+1),w=Math.max(1,s[g]-s[m]),M=Math.max(1,s[E]-s[b]),y=-(r[o(g,h)]-r[o(m,h)])/w,v=-(r[o(_,E)]-r[o(_,b)])/M,S=1,I=Math.hypot(y,v,S)||1,T=o(_,h)*3;a[T]=y/I,a[T+1]=v/I,a[T+2]=S/I}let l=S_(),c=x.ground,u=x.drift,p=Zn(1,1),d=Zn(2,1),f=(h,_,m,g,b,E)=>{let w=[s[h],s[_],r[o(h,_)]],M=[s[m],s[g],r[o(m,g)]],y=[s[b],s[E],r[o(b,E)]],v=(w[2]+M[2]+y[2])/3,S=(w[0]+M[0]+y[0])/3,I=(w[1]+M[1]+y[1])/3,T=Math.hypot(S*.9,I),C=M[0]-w[0],O=M[1]-w[1],F=M[2]-w[2],L=y[0]-w[0],G=y[1]-w[1],W=y[2]-w[2],z=O*W-F*G,et=F*L-C*W,N=C*G-O*L,Z=Math.hypot(z,et,N)||1;z/=Z,et/=Z,N/=Z,N<0&&(z=-z,et=-et,N=-N);let J=T>560&&v>36,mt=J?l:v>6?u:c,Mt=J?d:p,tt=[[w,o(h,_)],[M,o(m,g)],[y,o(b,E)]];for(let[rt,gt]of tt){if(t.p.push(rt[0],rt[1],rt[2]),J){let _t=z*.28+a[gt*3]*.72,at=et*.28+a[gt*3+1]*.72,Rt=N*.28+a[gt*3+2]*.72,Xt=Math.hypot(_t,at,Rt)||1;t.n.push(_t/Xt,at/Xt,Rt/Xt)}else t.n.push(a[gt*3],a[gt*3+1],a[gt*3+2]);t.m.push(mt),t.i.push(Mt)}};for(let h=0;h<e;h++)for(let _=0;_<e;_++){let m=(s[_]+s[_+1])*.5,g=(s[h]+s[h+1])*.5;m*g>=0?(f(_,h,_+1,h,_,h+1),f(_+1,h,_+1,h+1,_,h+1)):(f(_,h,_+1,h,_+1,h+1),f(_,h,_+1,h+1,_,h+1))}return t}var Yu=(n,t,e=0,i=0,s=1)=>new be().compose(new X(n,t,e),new Wn().setFromAxisAngle(new X(0,0,1),i),new X(s,s,s)),v0=[{name:"M\xFChlenstra\xDFe",x:-176,y0:-182,y1:182,w:25,kind:"street"},{name:"Gerbergasse",x:-248,y0:-182,y1:26,w:15,kind:"alley"},{name:"Hauptstra\xDFe",x:-12,y0:-246,y1:-82,w:32,kind:"avenue"},{name:"Kirchgasse",x:-22,y0:96,y1:228,w:16,kind:"alley"},{name:"Rathausstra\xDFe",x:138,y0:-182,y1:218,w:28,kind:"avenue"},{name:"B\xE4ckerhofgasse",x:208,y0:14,y1:218,w:15,kind:"alley"},{name:"Schmiedstra\xDFe",x:274,y0:-156,y1:164,w:24,kind:"street"}],_0=[{name:"Obere Marktstra\xDFe",y:96,x0:-188,x1:286,w:28,kind:"avenue"},{name:"Kirchplatzweg",y:164,x0:138,x1:338,w:22,kind:"street"},{name:"Bergweg",y:182,x0:-265,x1:-22,w:20,kind:"street"},{name:"Braugasse",y:26,x0:-305,x1:-176,w:16,kind:"alley"},{name:"Rathausgasse",y:14,x0:138,x1:342,w:16,kind:"alley"},{name:"S\xFCdpromenade",y:-96,x0:-255,x1:286,w:28,kind:"avenue"},{name:"Untere Stra\xDFe",y:-182,x0:-248,x1:215,w:22,kind:"street"}],w_=[[-102,-32,112,171,"c"],[153,200,23,81,"c"],[216,261,23,81,"c"],[153,203,-81,5,"c"],[216,261,-48,5,"c"],[-240,-190,36,94,"g"],[-240,-190,-81,16,"c"],[-238,-190,-168,-112,"g"],[153,200,112,152,"c"],[216,261,112,152,"g"],[288,338,100,148,"g"],[288,338,25,76,"g"],[288,336,-48,0,"g"]];function S0(n){let t=new Ge,e=[],i=[],s=[],r=(D,V,k,B="obs")=>s.push({k:"c",x:D,y:V,r:k,label:B}),o=(D,V,k,B,A=0,Q="obs")=>s.push({k:"b",x:D,y:V,hw:k*.5,hd:B*.5,c:Math.cos(A),s:Math.sin(A),label:Q}),a=(D,V,k,B,A="pond")=>s.push({k:"e",x:D,y:V,rx:k,ry:B,label:A}),l=(D,V,k,B,A=1.6,Q="fence")=>s.push({k:"s",x0:D,y0:V,x1:k,y1:B,r:A,label:Q}),c=(D,V)=>Math.abs(D- -12)<=13.2&&Math.abs(V- -238)<=17||Math.abs(D- -114)<=17.2&&Math.abs(V-96)<=9.6||Math.abs(D- -46)<=17.2&&Math.abs(V- -96)<=9.2;function u(D,V,k){let B=D,A=V;for(let Q=0;Q<s.length;Q++){let j=s[Q];if(j.k==="c"){let ot=B-j.x,dt=A-j.y,ct=j.r+k,ht=ot*ot+dt*dt;if(ht<ct*ct){let Lt=Math.sqrt(ht);Lt<1e-4?B=j.x+ct:(B=j.x+ot/Lt*ct,A=j.y+dt/Lt*ct)}}else if(j.k==="b"){let ot=B-j.x,dt=A-j.y;if(Math.abs(ot)+Math.abs(dt)>(j.hw+j.hd+k)*1.45)continue;let ct=ot*j.c+dt*j.s,ht=-ot*j.s+dt*j.c,Lt=Math.max(-j.hw,Math.min(j.hw,ct)),Ct=Math.max(-j.hd,Math.min(j.hd,ht)),Gt=ct-Lt,jt=ht-Ct,oe=Gt*Gt+jt*jt;if(oe<k*k){let Te=Math.sqrt(oe);if(Te>1e-4)ct=Lt+Gt/Te*k,ht=Ct+jt/Te*k;else{let ue=j.hw-Math.abs(ct),le=j.hd-Math.abs(ht);ue<le?ct=(ct>=0?1:-1)*(j.hw+k):ht=(ht>=0?1:-1)*(j.hd+k)}B=j.x+ct*j.c-ht*j.s,A=j.y+ct*j.s+ht*j.c}}else if(j.k==="e"){let ot=j.rx+k,dt=j.ry+k,ct=(B-j.x)/ot,ht=(A-j.y)/dt,Lt=ct*ct+ht*ht;if(Lt<1){let Ct=Math.sqrt(Lt);Ct<1e-4?B=j.x+ot:(B=j.x+ct/Ct*ot,A=j.y+ht/Ct*dt)}}else if(j.k==="s"){let ot=j.x1-j.x0,dt=j.y1-j.y0,ct=ot*ot+dt*dt||1,ht=Math.max(0,Math.min(1,((B-j.x0)*ot+(A-j.y0)*dt)/ct)),Lt=j.x0+ht*ot,Ct=j.y0+ht*dt,Gt=B-Lt,jt=A-Ct,oe=j.r+k,Te=Gt*Gt+jt*jt;if(Te<oe*oe){let ue=Math.sqrt(Te)||1e-4;B=Lt+Gt/ue*oe,A=Ct+jt/ue*oe}}}if(!c(B,A)){let Q=zi(B,A),j=10.1+k;if(Q<j){let ot=zi(B+.6,A)-zi(B-.6,A),dt=zi(B,A+.6)-zi(B,A-.6),ct=Math.hypot(ot,dt)||1;B+=ot/ct*(j-Q),A+=dt/ct*(j-Q)}}return[B,A]}let p=Zu(),d=new Ae(p.geometry(),n);eo(t,d,400);let f=new $e,h=(D,V,k,B,A,Q,j,ot)=>{let dt=yn(k);j.pos&&(j.pos[2]+=dt);let ct=new qn(f,Yu(V,k,B+dt,A,Q),j.kind+"@"+Math.round(V)+"_"+Math.round(k),j),ht=f.p.length,Lt=D(ct,ot);if(j.kind==="gifts"||D===ua||j.label?.endsWith("Bridge"))for(let Ct=ht;Ct<f.p.length;Ct+=3)f.p[Ct+2]+=yn(f.p[Ct+1])-dt;if(j.kind==="house"||j.kind==="stall"||j.kind==="church")for(let Ct=ht;Ct<f.p.length;Ct+=3)f.p[Ct+2]<=B+dt+.06&&(f.p[Ct+2]+=Math.min(0,yn(f.p[Ct+1])-dt)-.22);return{c:ct,r:Lt,pos:[V,k,B]}},_=new qn(f,new be,"Eisbach",{kind:"pond",label:"Eisbach river"},4),m=s0(t,_,y0,ga);for(let[D,V,k]of[[-48,-65,-1],[-104,16,1]]){let B=V+k*2.7;for(let A of[-1,1])_.add(q([D+A*8.6,V,1],[4.4,6,6]),x.stone,"abutment"),_.add(zn([D+A*8.6,V-3.2,3.95],[D+A*8.6,V+3.2,3.95],2.45,1.5),x.roofSnow,"snow");_.add(q([D,V-k*1.6,.9],[14,1.3,4.2]),x.dark,"sluice");for(let A=0;A<13;A++){let Q=A*Math.PI/12,j=[D+7*Math.cos(Q),B,.1+3.7*Math.sin(Q)];_.add(q(j,[2.1,3.8,2.1],[0,-Q,0]),A===6?x.stonel:x.stone,"arch"),_.add(q([j[0],j[1],j[2]+1.15],[2.25,4,.65],[0,-Q,0]),x.snowrim,"snow")}}h(D=>Dc(D,34,24),-12,-238,0,0,1,{kind:"pond",label:"Hauptstra\xDFe Stone Arch Bridge",pos:[-12,-238,8]}),h(D=>Dc(D,28,22),-114,96,0,Math.PI/2,1,{kind:"pond",label:"Millstream Stone Bridge",pos:[-114,96,8]}),h(D=>Dc(D,28,20),-46,-96,0,Math.PI/2,1,{kind:"pond",label:"S\xFCdpromenade Stone Bridge",pos:[-46,-96,8]}),o(-27.7,-238,3.2,24,0,"bridge-parapet"),o(3.7,-238,3.2,24,0,"bridge-parapet"),o(-114,108.7,22,3.2,0,"bridge-parapet"),o(-114,83.3,22,3.2,0,"bridge-parapet"),o(-46,-83.3,20,3.2,0,"bridge-parapet"),o(-46,-108.7,20,3.2,0,"bridge-parapet"),i.push([-12,-238,4,38,12],[-114,96,4,32,12],[-46,-96,4,32,12]);{let V=function([A,Q,j],[ot,dt,ct]){let ht=new di(ot,dt,Math.ceil(ot/2.5),Math.ceil(dt/2.5));ht.translate(A,Q,j+ct*.5);let Lt=ht.attributes.position;for(let Ct=0;Ct<Lt.count;Ct++)Lt.setZ(Ct,Lt.getZ(Ct)+ri(Lt.getX(Ct),Lt.getY(Ct)));return ht.computeVertexNormals(),ht},D=new qn(f,new be,"road-grid",{kind:"path"},5);D.add(V([57,-51,.14],[166,270,.34]),x.cobbleStreet,"plaza"),D.add(V([-52,-68,.13],[96,216,.3]),x.cobbleStreet,"plaza"),D.add(V([-64,61,.125],[80,44,.3]),x.cobbleStreet,"plaza");for(let A of v0){let Q=A.y1-A.y0,j=(A.y0+A.y1)/2,ot=A.kind==="alley";D.add(V([A.x,j,ot?.12:.16],[A.w,Q,.32]),ot?x.cobbleAlley:x.cobbleStreet,"road")}for(let A of _0){let Q=A.x1-A.x0,j=(A.x0+A.x1)/2,ot=A.kind==="alley";D.add(V([j,A.y,ot?.11:.15],[Q,A.w,.32]),ot?x.cobbleAlley:x.cobbleStreet,"road")}let k=28;for(let A=0;A<k;A++){let Q=-248-A/k*215,j=-248-(A+1)/k*215,ot=Gc(Q),dt=Gc(j),ct=(ot+dt)/2,ht=(Q+j)/2,Lt=ri(ct,ht),Ct=Math.atan2(j-Q,dt-ot),Gt=Math.hypot(dt-ot,j-Q)+1.4;if(D.add(q([ct,ht,Lt+.16],[Gt,26,.36],[0,0,Ct]),x.cobbleStreet,"road"),A%2===0){let jt=-Math.sin(Ct),oe=Math.cos(Ct);for(let Te of[-1,1]){let ue=ct+jt*Te*15.5,le=ht+oe*Te*15.5;D.add(bt([ue,le,ri(ue,le)+.35],4.8,7,[1.6,.95,.3],[0,0,Ct]),x.drift,"berm")}}}for(let[A,Q,j,ot,dt]of w_){let ct=(A+Q)/2,ht=(j+ot)/2,Lt=Q-A,Ct=ot-j;o(ct,ht,Lt+.8,Ct+.8,0,"courtyard"),D.T.identity(),dt==="c"&&D.add(V([ct,ht,.08],[Lt-1,Ct-1,.24]),x.cobbleAlley,"yard"),D.T.identity();let Gt=f.p.length,jt=dt==="c"?x.stone:x.wood,oe=dt==="c"?3:2.5;for(let Te of[-1,1]){let ue=Te<0?j+.4:ot-.4,le=Math.max(4,(Lt-11)/2);for(let ze of[-1,1]){let re=ct+ze*(Lt/2-le/2);D.add(q([re,ue,oe/2],[le,.9,oe]),jt,"ywall"),D.add(zn([re-le/2,ue,oe],[re+le/2,ue,oe],.85,1.25),x.roofSnow,"rsnow")}}for(let Te of[-1,1]){let ue=Te<0?A+.4:Q-.4,le=Math.max(4,(Ct-11)/2);for(let ze of[-1,1]){let re=ht+ze*(Ct/2-le/2);D.add(q([ue,re,oe/2],[.9,le,oe]),jt,"ywall"),D.add(zn([ue,re-le/2,oe],[ue,re+le/2,oe],.85,1.25),x.roofSnow,"rsnow")}}for(let Te=Gt;Te<f.p.length;Te+=3)f.p[Te+2]+=yn(f.p[Te+1])}let B=3.6;D.T.makeTranslation(0,0,yn(176)),D.add(q([56,176,B/2],[120,112,B]),x.stone,"terrace"),D.add(q([56,176,B+.14],[117,109,.3]),x.cobbleStreet,"terrace");for(let[A,Q,j,ot]of[[17,120.8,42,1.6],[95,120.8,42,1.6],[-3.2,176,1.6,112],[115.2,176,1.6,112],[56,231.2,120,1.6]]){D.add(q([A,Q,B+1.7],[j,ot,3.4]),x.stonel,"parapet");let dt=j>ot,ct=(dt?j:ot)/2;D.add(zn(dt?[A-ct,Q,B+3.35]:[A,Q-ct,B+3.35],dt?[A+ct,Q,B+3.35]:[A,Q+ct,B+3.35],1.15,1.45),x.roofSnow,"rsnow"),o(A,Q,j+.8,ot+.8,0,"terrace-wall")}for(let A=0;A<5;A++){let Q=112.5+A*1.65,j=(A+1)/5*B;D.add(q([56,Q,j/2],[32-A*.5,2,j]),x.stonel,"step")}}let g=-66,b=-20,E=55,w=39;n.uniforms.uPondC.value.set(g,b),a(g,b,E+4.8,w+4.8,"skating-pond");let M=g0({cx:g,cy:b,ax:E,ay:w,z:.76,maxSegs:4096,life:15.5});M.mesh.layers.set(1),t.add(M.mesh);{let D=new qn(f,new be,"pond-ice",{kind:"pond"},4);D.add(Vs([g,b,.32],E,w,64,.8),x.ice,"ice");let V=24,k=0,B=(k+.5)/V*Math.PI*2;D.add(Pp(g,b,.18,E-1,w-1,E+9,w+8,2.5,64,B,.22),x.snow,"berm");let A=new qn(f,new be,"pond-fence",{kind:"pond",label:"Market Ice Skating Pond",pos:[g,b,12]}),Q=E+3,j=w+3,ot=null,dt=null;for(let ct=0;ct<V;ct++){let ht=ct/V*Math.PI*2,Lt=(ct+1)/V*Math.PI*2,Ct=g+Math.cos(ht)*Q,Gt=b+Math.sin(ht)*j,jt=g+Math.cos(Lt)*Q,oe=b+Math.sin(Lt)*j;if(ct===k){ot=[Ct,Gt],dt=[jt,oe];continue}A.add(q([Ct,Gt,4.5],[2,2,9]),x.wood,"post"),A.add(Si(Ct,Gt,9,8.9,1.65,1.7),x.roofSnow,"rsnow");let Te=(Ct+jt)/2,ue=(Gt+oe)/2,le=Math.hypot(jt-Ct,oe-Gt),ze=Math.atan2(oe-Gt,jt-Ct);for(let re of[3.3,7])A.add(q([Te,ue,re],[le+.5,1.1,1.3],[0,0,ze]),x.wood,"rail");A.add(zn([Ct,Gt,7.55],[jt,oe,7.55],.82,1.15),x.roofSnow,"rsnow")}if(ot&&dt){let ct=(ot[0]+dt[0])/2,ht=(ot[1]+dt[1])/2,Lt=Math.hypot(dt[0]-ot[0],dt[1]-ot[1]),Ct=Math.atan2(dt[1]-ot[1],dt[0]-ot[0]);h(Gt=>Op(Gt,Lt),ct,ht,.2,Ct,.95,{kind:"pond",label:"Skating Pond Market Archway",pos:[ct,ht,18]}),i.push([ct,ht,4,38,12])}}let y=.84,v=56,S=182,T=h(Dp,v,S,3.75,0,y,{kind:"church",label:"St. Nicholas Parish Church",pos:[v,S,68]});o(v,S+14,30,62,0,"church"),i.push([v,S-34,4,54,13]);let C=new X(...T.r.bellLocal).applyMatrix4(T.c.T),O=new Ge;O.position.copy(C),O.scale.setScalar(y);{let D=new $e,V=Zn(T.c.objId,240);D.add(At([0,0,-1.2],.8,.8,2.2,10),x.iron,V),D.add(bt([0,0,-2.5],2.1,14,[1,1,.85]),x.bell,V),D.add(At([0,0,-4.8],3.4,2,4.6,16),x.bell,V),D.add(At([0,0,-7.2],3.9,3.3,1.1,16),x.bell,V),D.add(bt([0,0,-8.2],1.15,10),x.gold1,V);let k=new Ae(D.geometry(),n);k.frustumCulled=!1,O.add(k)}t.add(O);let F=new X(...T.r.clockLocal).applyMatrix4(T.c.T),L=new Ge;L.position.copy(F),L.scale.setScalar(y);let G=(D,V,k)=>{let B=new $e;B.add(q([0,-.1,D*.42],[V,.5,D]),x.dark,Zn(T.c.objId,k));let A=new Ae(B.geometry(),n);return A.frustumCulled=!1,A},W=G(4.1,.95,241),z=G(5.5,.72,242);L.add(W,z),t.add(L);{let{c:D,r:V}=h(B=>Wp(B,{w:54,d:44,gi:1}),176,52,0,-Math.PI/2,1,{kind:"house",gi:1,label:"Town Hall (Rathaus)",pos:[176,52,44]});o(176,52,56,46,-Math.PI/2,"rathaus");let k=new X(...V.chimney).applyMatrix4(D.T);e.push([k.x,k.y,k.z,1.1]),i.push([142,52,3,54,1])}h(D=>t0(D,{w:25,gi:2}),21,-213,0,-Math.PI/2,1,{kind:"house",gi:2,label:"Medieval Stadtturm Clock Tower",pos:[21,-213,46]}),o(21,-213,28,28,-Math.PI/2,"watchtower"),i.push([8,-213,3,38,12]),h(Xp,58,-106,.2,0,1,{kind:"stall",label:"Carolers' Bandstand Pavilion",msg:"Hark! The town choir sings Christmas carols!",pos:[58,-106,18]}),r(58,-106,13.6,"bandstand"),i.push([58,-106,3,46,14]);let et=76,N=46;h(D=>Fu(D,{H:104,R:32,tiers:10,xmas:!0,seed:3}),et,N,.2,0,.96,{kind:"tree",label:"Grand Christmas Tree",pos:[et,N,58]}),h(D=>Np(D),et,N,.2,0,.85,{kind:"gifts",label:"Wrapped Presents",pos:[et,N-14,10]}),r(et,N,24.5,"xmas-tree"),i.push([et,N-4,4,64,9]);let Z=h(D=>qp(D,{w:34,d:44,gi:3}),-143,50,0,0,1,{kind:"house",gi:3,label:"Alte M\xFChle Watermill",pos:[-143,50,30]});o(-141,50,40,46,0,"watermill");{let D=new X(...Z.r.chimney).applyMatrix4(Z.c.T);e.push([D.x,D.y,D.z,1]),i.push([-143,24,3,38,3])}let J=new X(...Z.r.wheelLocal).applyMatrix4(Z.c.T),mt=new Ge;mt.position.copy(J);{let D=new Ae(Yp($e,Z.c.objId),n);D.frustumCulled=!1,mt.add(D)}t.add(mt);let Mt=(D,V,k=.9)=>{for(let B of V){if(!B)continue;let A=new X(...B).applyMatrix4(D.T);e.push([A.x,A.y,A.z,k])}},tt=[];[[-65,126,62,26,0,1,!0,"North-West Merchant Row"],[189.5,-67,69,26,0,3,!0,"Weinstube & Glassblower Row"],[-65,158,62,24,Math.PI,2,!1,"Bergweg Half-Timber Row"],[-214,65,54,42,Math.PI/2,1,!1,"M\xFChlenstra\xDFe Cooper Row"],[238.5,53,54,41,Math.PI/2,5,!1,"Brick Guildmaster Townhouses"]].forEach(([D,V,k,B,A,Q,j,ot],dt)=>{let ct=dt%5+1,ht=k>=60?3:2,{c:Lt,r:Ct}=h(Gt=>Zp(Gt,{w:k,d:B,units:ht,shops:j,gi:ct,seed:Q}),D,V,0,A,1,{kind:"house",gi:ct,label:ot,pos:[D,V,32]});for(let Gt of Ct.entrances)tt.push(o0(t,n,Lt.objId,D+Gt,V-B/2,yn(V)+2.2));o(D,V,k+2,B+3,A,ot),Mt(Lt,Ct.chimneys,.85),j&&i.push([D,V+(A===0?-18:18),3,44,ct])}),[[-131,-140,62,52,"L_NE",!0,!1,x.plaster,2,Math.PI,"Grand L-Wing Gasthof & Tavern"],[178,-22.5,48,51,"L_SE",!1,!0,x.roseWall,3,0,"Corner Bakery & Konditorei"]].forEach(([D,V,k,B,A,Q,j,ot,dt,ct,ht])=>{let{c:Lt,r:Ct}=h(qe=>Jp(qe,{vw:k,vd:B,shape:A,isInn:Q,isShop:j,wallMat:ot,gi:dt}),D,V,0,ct,1,{kind:"house",gi:dt,label:ht,pos:[D,V,34]}),Gt=k*.54,jt=B*.52,oe=A==="L_NW"||A==="L_SW"||A==="L_NE",Te=A==="L_NW"||A==="L_NE",ue=oe?k*.5-Gt*.5:-k*.5+Gt*.5,le=Te?B*.5-jt*.5:-B*.5+jt*.5,ze=Math.cos(ct),re=Math.sin(ct);o(D+ue*ze,V+ue*re,Gt+2.4,B+2.4,ct,ht+"-A"),o(D-le*re,V+le*ze,k+2.4,jt+2.4,ct,ht+"-B"),Mt(Lt,Ct.chimneys,Q?1.15:.85),i.push([D+(Q?32:-24),V+26,3,48,dt])});{let D=h(k=>Kp(k,{w:48,d:26,gi:3}),-147,-20,0,Math.PI/2,1,{kind:"house",gi:3,label:"Pondside Skate & Cocoa Lodge",pos:[-147,-20,24]});o(-147,-20,50,30,Math.PI/2,"warming-lodge"),Mt(D.c,[D.r.chimney],.95),i.push([-128,-20,3,42,3]);let V=h(k=>$p(k,{w:41,d:49,gi:5}),238.5,-21.5,0,0,1,{kind:"house",gi:5,label:"Village Blacksmith Forge",pos:[238.5,-21.5,28]});o(238.5,-21.5,44,51,0,"blacksmith-forge"),Mt(V.c,[V.r.chimney],1.15),i.push([258,-24,3,38,7])}[[-141,134,40,38,-Math.PI/2,0,1,"Millstream Weaver House"],[-59,212,46,32,0,1,2,"Kirchgasse Parsonage Cottage"],[-215,-11,50,44,Math.PI/2,1,3,"Dyer Brick Townhouse"],[-215,-62,46,36,0,0,4,"Saddler Corner Cottage"],[176,131.5,37,44,-Math.PI/2,0,1,"Old Cantor Stone House"],[238.5,131.5,37,41,Math.PI/2,0,2,"B\xE4ckerhof Half-Timber House"],[178.5,-143,46,46,-Math.PI/2,1,3,"Farrier Brick Cottage"],[311,-24,44,42,-Math.PI/2,0,4,"East Meadow Half-Timber House"]].forEach(([D,V,k,B,A,Q,j,ot],dt)=>{let{c:ct,r:ht}=h(Lt=>Ip(Lt,{hw:k/2-2,d:B-3,wh:23.5,rise:15.5,brick:Q,gi:j,chimLeft:dt%2}),D,V,0,A,.94,{kind:"house",gi:j,label:ot,pos:[D,V,28]});o(D,V,k*.96,B*.96,A,ot),dt%2===0&&Mt(ct,[ht.chimney],.8)}),[[-220,140,44,46,Math.PI/2,2,"NW Brookside Balcony Chalet"],[-171,216,48,36,0,3,"Upper Pine-Edge Chalet"],[-280,-11,44,40,Math.PI/2,4,"West Meadow Balcony Chalet"],[-276,62,44,42,0,5,"Braugasse Larch Chalet"],[-214,-144,44,42,0,1,"SW Orchard Balcony Chalet"],[178,197,44,38,0,2,"NE Crest Balcony Chalet"],[243,197,46,38,0,3,"NE Foothill Larch Chalet"],[312,124,44,42,-Math.PI/2,4,"East Brookview Chalet"],[313,51,46,44,-Math.PI/2,5,"Rathausgasse Orchard Chalet"],[236,-138,44,42,Math.PI,1,"SE Meadow Balcony Chalet"]].forEach(([D,V,k,B,A,Q,j],ot)=>{let{c:dt,r:ct}=h(ht=>zu(ht,{w:k-3,d:B-3,gi:Q}),D,V,0,A,.96,{kind:"house",gi:Q,label:j,pos:[D,V,26]});o(D,V,k*.98,B*.98,A,j),ot%2===0&&Mt(dt,[ct.chimney],.85)});let _t=[[-220,332],[-194,338],[-154,294],[-84,311],[-39,294],[64,332],[105,346],[170,306],[222,320],[266,299],[-35,402],[25,415]];_t.forEach(([D,V],k)=>{let B=ga(D,V)-yn(V),A=.77+k%3*.07,{c:Q,r:j}=h(ot=>zu(ot,{w:40,d:30,gi:1+k%5}),D,V,B,(k%5-2)*.11,A,{kind:"house",gi:1+k%5,label:"Upper pasture chalet",pos:[D,V,B+22]});Q.add(q([0,0,-4],[40,30,8]),x.stone,"footing"),k%3===0&&Mt(Q,[j.chimney],.7)}),[[-94,138,10,8],[198,72,9,12],[254,-4,9,11],[-234,86,10,9],[326,70,11,9]].forEach(([D,V,k,B])=>{h(A=>jp(A,k,B),D,V,0,0,1,{kind:"house",gi:1,label:"Courtyard Woodshed",pos:[D,V,10]}),o(D,V,k+2,B+2,0,"woodshed")}),[[6,-156,90,0],[6,-124,90,15],[6,-92,90,3],[6,-58,90,1],[44,-156,180,2],[74,-156,180,8],[44,-56,0,9],[74,-56,0,11],[112,-156,-90,4],[112,-124,-90,5],[112,-92,-90,12],[112,-58,-90,10],[-4,16,-90,13],[20,115,0,14]].forEach(([D,V,k,B],A)=>{let Q=k*Yn,j=ca[B%ca.length],{c:ot,r:dt}=h(ct=>Lp(ct,{gi:7,theme:B%5}),D,V,.2,Q,.62,{kind:"stall",k:A,label:j.name,msg:j.msg,pos:[D,V,16]});if(o(D,V,17.2,13,Q,"stall-"+A),dt.steam){let ct=new X(...dt.steam).applyMatrix4(ot.T);e.push([ct.x,ct.y,ct.z,.52])}}),i.push([14,-108,3,52,7],[58,-148,3,48,7],[58,-62,3,48,7],[106,-108,3,52,7]);let Rt=[[-28,-210],[-2,-176],[124,-172],[-6,-106],[124,-106],[-4,-44],[124,-44],[124,18],[124,76],[16,78],[-12,42],[38,112],[74,112],[-162,-78],[-162,78],[260,-74],[260,82],[-86,-86],[-66,26]],Xt=[];Rt.forEach(([D,V],k)=>{h(Fp,D,V,0,0,.84,{kind:"lamp",k,label:"Street Lantern",pos:[D,V,30]}),r(D,V,2.8,"street-lamp"),Xt.push([D,V,30+yn(V)]),i.length<56&&i.push([D,V,2,36,12])}),[[-15.5,142],[-15.5,194],[201.5,56],[201.5,134],[-241.5,-42],[-241.5,-124],[-238,32.5],[192,20.5],[296,20.5]].forEach(([D,V],k)=>{h(Qp,D,V,0,0,.94,{kind:"lamp",k:100+k,label:"Alleyway Lantern",pos:[D,V,21]}),r(D,V,2.1,"alley-lamp"),i.length<63&&i.push([D,V,2,28,12])}),[[14,196,3.75,88,23,8,11],[98,162,3.75,76,20,7,12],[100,214,3.75,94,24,8,13],[-104,66,0,78,21,7,15],[-164,174,0,72,19,7,16],[-182,-216,0,106,27,8,19],[148,-206,0,88,23,7,18],[296,-86,0,86,22,7,20],[-286,-88,0,96,25,8,21]].forEach(([D,V,k,B,A,Q,j])=>{h(ot=>Fu(ot,{H:B,R:A,tiers:Q,seed:j}),D,V,k,j*.6,.74,{kind:"pine",label:"Town Spruce",pos:[D,V,k+B*.4]}),r(D,V,A*.74*.62,"town-spruce")}),h(ua,-8,-42,.2,1.45,.86,{kind:"bench",label:"Pondside Bench",pos:[-8,-42,8]}),o(-8,-42,18,5.6,1.45,"bench"),h(ua,52,8,.2,0,.86,{kind:"bench",label:"Christmas Tree Plaza Bench",pos:[52,8,8]}),o(52,8,18,5.6,0,"bench"),h(ua,-92,-110,0,0,.88,{kind:"bench",label:"Gasthof Pond-View Bench",pos:[-92,-110,8]}),o(-92,-110,18.4,5.8,0,"bench"),h(Lc,-104,-112,0,.3,.85,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-104,-112,9]}),r(-104,-112,5,"barrel"),h(Lc,-98,-118,0,.8,.82,{kind:"barrel",label:"Gasthof Tavern Barrel",pos:[-98,-118,9]}),r(-98,-118,4.9,"barrel"),h(Lc,39,-106,.2,.4,.8,{kind:"barrel",label:"Gl\xFChwein Table Barrel",pos:[39,-106,9]}),r(39,-106,4.8,"barrel"),h(Hp,-32,-264,ri(-32,-264)-yn(-264),.22,.96,{kind:"lamp",label:"Town Welcome Signpost",pos:[-32,-264,22]}),r(-32,-264,2.8,"signpost");{let D=new qn(f,new be,"south-meadow",{kind:"ground"},7),V=[[-36,-268],[-68,-276],[-104,-284],[-142,-290],[-178,-292]].map(([B,A])=>[B,A,ri(B,A)]),k=[[66,-230],[98,-238],[132,-248]].map(([B,A])=>[B,A,ri(B,A)]);ku(D,V),ku(D,k);for(let B of[V,k])for(let A=0;A<B.length-1;A++)l(B[A][0],B[A][1],B[A+1][0],B[A+1][1],1.6,"rail-fence");[[-76,-292,1.1,1],[44,-278,1.15,2],[-162,-264,1.3,3],[168,-256,1.25,4],[-308,-142,1.2,5],[344,-92,1.2,6]].forEach(([B,A,Q,j])=>{let ot=new qn(f,Yu(B,A,ri(B,A),j,1),"boulder",{kind:"ground"},7);kp(ot,Q,j),r(B,A,5.5*Q,"boulder")}),[[-52,-280,.95,1],[28,-276,1.05,2],[-118,-294,1.15,3],[116,-252,1.1,4]].forEach(([B,A,Q,j])=>{let ot=new qn(f,Yu(B,A,ri(B,A),j*.7,1),"shrub",{kind:"pine",label:"Mountain Pine"},7);zp(ot,Q,j),r(B,A,6.2*Q,"dwarf-pine")})}{let D=new qn(f,new be,"festoon",{kind:"festoon",label:"Market Festoon Lights",pos:[58,-106,26]});wi(D,Xt[14],Xt[18],5,11),wi(D,Xt[18],Xt[10],3.7,7),wi(D,Xt[13],Xt[17],5,9);let V=[58,-106,23+yn(-106)];wi(D,Xt[1],V,5.5,8),wi(D,Xt[2],V,5.5,8),wi(D,Xt[3],V,5,7),wi(D,Xt[4],V,5,7),wi(D,Xt[5],V,5.5,8),wi(D,Xt[6],V,5.5,8),wi(D,Xt[7],Xt[9],6,8),wi(D,Xt[11],Xt[12],4,5)}let ie=new Ae(f.geometry(),n);eo(t,ie,135);let ae=[0,1,2,3].map(D=>to($e,D)),ft=Ou($e),St=Bu($e),wt=Bp($e),Vt=[1220,820,440,580],Ht=290,me=270,se=135,Re=ae.map((D,V)=>new Qn(D,n,Vt[V])),Ce=new Qn(ft,n,Ht),Ue=new Qn(St,n,me),K=new Qn(wt,n,se),on=[0,0,0,0],_e=0,Fe=0,Pt=0,an=Vt.map(D=>new Float32Array(D*3)),he=new Float32Array(Ht*3),de=new Float32Array(me*3),U=new Float32Array(se*3),R=new wn;for(let D=0;D<15e4&&!(on.every((Ke,xn)=>Ke>=Vt[xn])&&_e>=Ht&&Fe>=me&&Pt>=se);D++){let k=Ve()*Math.PI*2,B=228+Math.pow(Ve(),.84)*960,A=Math.cos(k)*B*1.08,Q=Math.sin(k)*B,j=b0(A,Q);if(j<16||_t.some(([Ke,xn])=>Math.hypot(Ke-A,xn-Q)<34)||Q>255&&Q<490&&Math.abs(A)<290&&Math.sin(A*.021+Q*.009)>-.42)continue;let ot=zi(A,Q);if(ot<17)continue;if(Q<-238){let Ke=Math.abs(A-Gc(Q)),xn=Q>-375?132:80;if(Ke<xn+ni(A*.02,Q*.02,2)*38)continue}let dt=ri(A,Q),ct=58+Math.max(0,yn(Q)*.63)+ni(A*.0065+5.2,Q*.0065+1.4,3)*42,ht=ni(A*.0062+9.1,Q*.0062+2.7,3),Lt=Cc(A*.0045+3.4,Q*.0045+7.9,2);if(Pt<se&&B<740&&dt<ct+4&&(dt>ct-14||ht<.34&&Lt>.6)&&Ve()<.09){let Ke=Be(7.5,16);R.position.set(A,Q,dt-1.1),R.rotation.set(Be(-.08,.08),Be(-.08,.08),Ve()*6.28),R.scale.set(Ke*Be(.88,1.25),Ke*Be(.85,1.2),Ke*Be(.75,1.15)),R.updateMatrix(),K.setMatrixAt(Pt,R.matrix),U[Pt*3]=3*256,U[Pt*3+1]=Be(.3,.8),U[Pt*3+2]=.5,Pt++;continue}if(dt>ct||dt>ct-16&&Ve()<(dt-(ct-16))/17)continue;let Ct=ht<.34||Lt>.76;if(Ct&&Ve()<.86)continue;let Gt=ce(6,ct,dt),jt=1-.44*ce(34,ct,dt);if((ot<62||j<190||Ct)&&dt<46&&Ve()<(ot<48?.38:.16)&&_e<Ht){let Ke=Be(19,37)*jt;R.position.set(A,Q,dt-.5),R.rotation.set(Be(-.06,.06),Be(-.06,.06),Ve()*6.28),R.scale.set(Ke*Be(.9,1.18),Ke*Be(.9,1.18),Ke),R.updateMatrix(),Ce.setMatrixAt(_e,R.matrix),he[_e*3]=3*256,he[_e*3+1]=Be(.35,.9),he[_e*3+2]=.5,_e++;continue}if(ni(A*.008+14.2,Q*.008+6.1,2)>.52&&Ve()<.14+Gt*.18&&Fe<me){let Ke=Be(24,52)*jt;R.position.set(A,Q,dt-.8),R.rotation.set(Be(-.05,.05),Be(-.05,.05),Ve()*6.28),R.scale.set(Ke*Be(.84,1.14),Ke*Be(.84,1.14),Ke),R.updateMatrix(),Ue.setMatrixAt(Fe,R.matrix),de[Fe*3]=3*256,de[Fe*3+1]=Be(.3,.88),de[Fe*3+2]=Be(.1,.4),Fe++;continue}let ue=0,le=Ve();if(Ct||ht<.44&&le<.42?ue=3:Gt>.42&&le<.48?ue=1:Gt<.55&&le<.22?ue=2:le<.22?ue=1:le>.86?ue=3:ue=0,on[ue]>=Vt[ue]&&(ue=on.findIndex((Ke,xn)=>Ke<Vt[xn]),ue<0))continue;let ze=on[ue],re,qe,nn;ue===0?(re=Be(32,68)*jt*(.82+.34*ht),qe=Be(.74,1.02),nn=[.34,.7]):ue===1?(re=Be(23,52)*jt*(.85+.28*ht),qe=Be(.86,1.16),nn=[.64,.98]):ue===2?(re=Be(27,55)*jt*(.86+.26*ht),qe=Be(.95,1.34),nn=[.04,.36]):(re=Be(11,23)*(.85+.25*jt),qe=Be(.94,1.28),nn=[.18,.58]),R.position.set(A,Q,dt-(ue===3?.4:1)),R.rotation.set(Be(-.045,.045),Be(-.045,.045),Ve()*6.28),R.scale.set(re*qe,re*qe*Be(.92,1.08),re),R.updateMatrix(),Re[ue].setMatrixAt(ze,R.matrix),an[ue][ze*3]=3*256,an[ue][ze*3+1]=Be(.14,.94),an[ue][ze*3+2]=Be(nn[0],nn[1]),on[ue]++}let it=ae.map((D,V)=>{let k=new $e,B=[x.spruceDark,x.firBlue,x.pineOlive,x.spruceA][V];k.add(qt([0,0,0],[0,0,.91],.042,.009,5),x.wood,1),k.add(qt([0,0,.16],[0,0,1],V===0?.11:.14,.006,6),B,1);for(let A=0;A<5;A++){let Q=.2+A*.17+(V===2?.04:0),j=(.3-A*.046)*(V===0?.8:1);for(let ot=0;ot<6;ot++){let dt=ot*1.0472+A*.62+V,ct=j*(ot%2?.84:1.08);k.add(Ap([0,0,Q+.075],[Math.cos(dt)*ct,Math.sin(dt)*ct,Q-.055-(ot%2?0:.02)],j*.34),B,1)}}return k.geometry()}),Et=Ou($e,!0),yt=Bu($e,!0),Dt=[],Wt=ae.map((D,V)=>to($e,V,!0)),pt=60,xt=new X;function kt(D,V){pt=V.pose,xt.copy(D.position);for(let{chunk:k,full:B,lite:A,mid:Q}of Dt){let j=xt.distanceTo(k.boundingSphere.center),ot=V.radius+(k.geometry===B?24:-24);k.geometry=j<=ot?B:V.taps>=8?Q:A}}let Y=(D,V,k)=>{let B=ae.indexOf(D.geometry),A=new Map,Q=new be;for(let j=0;j<V;j++){D.getMatrixAt(j,Q);let dt=(B>=0&&Math.hypot(Q.elements[12],Q.elements[13])>480&&zi(Q.elements[12],Q.elements[13])>65?"far":"near")+Math.floor(Q.elements[12]/245)+","+Math.floor(Q.elements[13]/245);A.has(dt)||A.set(dt,[]),A.get(dt).push(j)}for(let[j,ot]of A){let dt=j.startsWith("far")?it[B]:D.geometry,ct=new Qn(dt,D.material,ot.length),ht=new Float32Array(ot.length*3);ot.forEach((Ct,Gt)=>{D.getMatrixAt(Ct,Q),ct.setMatrixAt(Gt,Q),ht.set(k.subarray(Ct*3,Ct*3+3),Gt*3)}),ct.instanceColor=new er(ht,3),ct.computeBoundingSphere(),ct.boundingSphere.radius+=8,ct.layers.enable(2),ct.matrixAutoUpdate=!1;let Lt=B>=0?it[B]:D===Ce?Et:D===Ue?yt:dt;Lt!==dt&&Dt.push({chunk:ct,full:dt,lite:Lt,mid:Wt[B]??Lt}),t.add(ct)}};Re.forEach((D,V)=>Y(D,on[V],an[V])),Y(Ce,_e,he),Y(Ue,Fe,de),Y(K,Pt,U);let vt=30,ut=12;r(vt,ut,9.4,"snowman");let Ft=new $e,It=new qn(Ft,new be,"snowman",{kind:"snowman",label:"Marktplatz Snowman",pos:[vt,ut,18]});Up(It);let Nt=new Ae(Ft.geometry(),n);Nt.frustumCulled=!1;let Qt=new Ge;Qt.add(Nt),Qt.position.set(vt,ut,.2),Qt.scale.setScalar(.95),t.add(Qt);let we=Math.min(64,i.length);n.uniforms.uNLP.value=we;for(let D=0;D<we;D++){let[V,k,B,A,Q]=i[D];n.uniforms.uLP.value[D].set(V,k,B+yn(k),A),n.uniforms.uLPGrp.value[D]=Q}let Tt=[],Zt=[],ye=new Map,Yt=(D,V)=>c(D,V)?2.12+yn(V):D>=-3&&D<=115&&V>=121&&V<=231?3.75+yn(176):D>=40&&D<=72&&V>=112&&V<121?yn(176)+(V-112)/9*3.75:ga(D,V)+.26,Xe=D=>{let V=D%(Math.PI*2);return V>Math.PI&&(V-=Math.PI*2),V<-Math.PI&&(V+=Math.PI*2),V},Je=(D,V,k,B)=>{let A=k.H??16,Q=A<13.5?2.9:3.7,[j,ot]=u(D,V,Q),dt=ma(n,{H:A,...k});dt.group.position.set(j,ot,Yt(j,ot)),t.add(dt.group);let ct=B||{type:"stand",face:0},ht=ct.type==="walk"&&ct.path?.length>1?Math.atan2(ct.path[1][0]-j,-(ct.path[1][1]-ot)):ct.face??0;dt.group.rotation.z=ht;let Lt={kind:"person",p:dt,beh:ct,x:j,y:ot,vx:0,vy:0,yaw:ht,r:Q,movable:ct.type==="walk",speed:(ct.speed??10.5)*.57,child:A<13,sprint:0,nextRun:10+Tt.length%2*11,path:ct.path??null,idx:ct.path&&ct.path.length>1?1:0,dir:1,wait:0,stallT:0,t0:Ve()*10,cad:Math.sqrt(16/A)/10.5};return Tt.push(Lt),Zt.push(Lt),ye.set(dt.objId,{react:()=>dt.group.userData.react(),pos:()=>[dt.group.position.x,dt.group.position.y,dt.group.position.z+16],kind:"person"}),Lt},Ri=D=>({coat:["#bc334e","#e4893b","#276971","#564694","#298865","#4266ba"][D%6],scarf:D%2?"#f4cb64":"#f9eee2",hat:D%3?"#ece7d9":"#ae3344",hair:"#46291d",hatKind:D%2?"beanie":"cap",H:13.6+D%3*.45,long:D%2===0});for(let[D,V]of[1,4,0,5,2,3].entries()){let k=tt[V],B=k.x,A=k.y-11,Q=V<3?[-24,74]:[140,-106],j=[[B,A],[B,A-18],Q],ot=Je(B,A-6-D*4,Ri(D),{type:"walk",path:j,speed:9+D*.42});ot.door=k,ot.idx=D%2?2:0}Je(-14,-225,{coat:"#2c7a8a",scarf:"#e8d048",hat:"#2c6070",hair:"#3a2418",hatKind:"cap",long:!1,lantern:!0},{type:"walk",path:[[-14,-256],[-12,-184],[27,-172],[27,-74]],speed:11,loop:"pingpong"}),Je(33,-142,{coat:"#b0383e",scarf:"#f0e0d0",hat:"#f0e4d8",hair:"#5a3418",hatKind:"beanie"},{type:"walk",path:[[33,-172],[33,-72],[14,-20],[18,56],[48,94]],speed:10.5,loop:"pingpong"}),Je(136,-60,{coat:"#3b8a50",scarf:"#e07a28",hat:"#2a6a3a",hair:"#2a1a14",hatKind:"cap",long:!1},{type:"walk",path:[[136,-168],[136,96],[-18,96],[-145,96]],speed:11.5,loop:"pingpong"}),Je(88,-110,{coat:"#6a3a8a",scarf:"#f0e8e8",hat:"#c84a5a",hair:"#3a2418",hatKind:"beanie",lantern:!0},{type:"walk",path:[[88,-144],[88,-74],[28,-74],[-14,-96],[-76,-96],[-174,-96]],speed:10.5,loop:"pingpong"}),Je(186,13,{coat:"#8a5a30",scarf:"#c84040",hat:"#704a2c",hair:"#4a2a1c",hatKind:"cap",lantern:!0},{type:"walk",path:[[144,13],[274,13],[274,96]],speed:9.8,loop:"pingpong"}),Je(-23,134,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",lantern:!0},{type:"walk",path:[[-23,98],[-23,182],[-120,182]],speed:9.8,loop:"pingpong"}),Je(209,60,{coat:"#2d5aa8",scarf:"#e6e0d8",hat:"#2c4890",hair:"#4a3020",hatKind:"cap"},{type:"walk",path:[[209,18],[209,162],[272,162]],speed:10.5,loop:"pingpong"}),Je(44,24,{coat:"#d04a38",scarf:"#f0e8e0",hat:"#f0e4d8",hair:"#6a3a24",hatKind:"beanie",long:!1,H:12},{type:"walk",path:[[42,22],[110,22],[110,82],[42,82]],speed:12}),Je(8,-26,{coat:"#3a62c0",scarf:"#e8c040",hat:"#2a4a90",hair:"#2a1a14",hatKind:"beanie",long:!1,H:11.5},{type:"walk",path:[[6,-32],[8,48],[36,72],[14,2]],speed:11}),[[-19,16,"#2d5aa8","#e6e0d8","#2c4890","beanie",!0,-1.5],[4,-22,"#a8423c","#e8c040","#e8d8c8","beanie",!0,-1.6],[19,-154,"#7a5a3a","#4a8a50","#4a3a2c","cap",!0,-1.5],[19,-92,"#c8384a","#e8e0e0","#e8dcd0","beanie",!1,-1.4],[98,-124,"#2c8a48","#e09a30","#2a7a3a","cap",!0,1.5],[98,-60,"#8a48a8","#f0e4dc","#c84060","beanie",!0,1.4],[50,-126,"#c84038","#f0e8e0","#f0e4dc","beanie",!1,3],[66,-126,"#2e8a48","#e8c040","#2a6a3a","cap",!1,-3],[143,50,"#6a3a8a","#e8d048","#4a3a2c","cap",!0,-1.5],[-80,-116,"#a8723c","#c84040","#704a2c","cap",!0,.3],[56,126,"#3a62c0","#f0e8e0","#2c4890","beanie",!1,0],[72,12,"#c8384a","#e8c040","#f0e4dc","beanie",!0,.1]].forEach(([D,V,k,B,A,Q,j],ot)=>{Je(D,V,{coat:k,scarf:B,hat:A,hair:"#4a2a1c",hatKind:Q,mug:j},{type:"walk",path:fa[ot],speed:8.8+ot%5*.8})}),fa.forEach((D,V)=>{let k=[D[1],D[0],D[2]];Je(...k[0],{...Ri(V+2),lantern:V%5===1},{type:"walk",path:k,speed:9+V%4})});let xr={cx:g,cy:b,ax:E,ay:w},Ys=[["#8a48a8","#e8a0c0","#c84060",1,0,.78,.76,0,0,.34],["#3a62c0","#e8e0e0","#2a4a90",1,1.35,.62,.58,-4,2,.41],["#2e8a48","#cc2a30","#2e9a50",1,2.75,.4,.38,4,-2,.48],["#e87028","#f0ece4","#f0e4d8",1,4.05,.52,.68,-2,-2,.38],["#c8384a","#e8d048","#f0e4d8",1,5.25,.72,.6,3,2,.44]].map(([D,V,k,B,A,Q,j,ot,dt,ct])=>{let ht=u0(n,{coat:D,scarf:V,hat:k,hair:"#4a2a1c",hatKind:"beanie",pants:"#3a3a58",cx:g+ot,cy:b+dt,ax:E*(.36+.42*Q),ay:w*(.36+.42*j),ph:A,dir:B,sp:ct,H:16,leftEmitter:M.makeEmitter(.26),rightEmitter:M.makeEmitter(.26)});return t.add(ht.group),ye.set(ht.objId,{react:()=>ht.group.userData.react(),pos:()=>[ht.group.position.x,ht.group.position.y,16],kind:"skater"}),ht});for(let D of["cat","dog"])for(let V=0;V<9;V++){let k=D==="cat",B=Fc(n,k,V),A=fa[(V*5+(k?11:0))%fa.length],Q=[A[2],A[0],A[1]],j=k?2.1:2.9,[ot,dt]=u(...Q[0],j),ct=(k?2.45:3.15)+V%4*.32,ht={kind:D,p:B,x:ot,y:dt,r:j,speed:ct,path:Q,vx:0,vy:0,yaw:0,movable:!0,idx:1,dir:1,wait:0,beh:{loop:"cycle"},cad:1/ct,jump:0,rank:V,roam:2+(V*3+(k?0:4))%8,rest:0};t.add(B.group),Zt.push(ht),ye.set(B.objId,{react:()=>ht.jump=.56,pos:()=>[ht.x,ht.y,B.group.position.z+4],kind:D})}let Me={x0:-330,y0:-292,cs:3.5};Me.nx=Math.ceil((372-Me.x0)/Me.cs),Me.ny=Math.ceil((262-Me.y0)/Me.cs);let Wi=Me.nx*Me.ny,rs=new Uint8Array(Wi);{let V=Zt.filter(k=>!k.movable);for(let k=0;k<Me.ny;k++)for(let B=0;B<Me.nx;B++){let A=Me.x0+(B+.5)*Me.cs,Q=Me.y0+(k+.5)*Me.cs,[j,ot]=u(A,Q,4.2),dt=Math.abs(j-A)+Math.abs(ot-Q)>.001;if(!dt)for(let ct=0;ct<V.length;ct++){let ht=V[ct];if(Math.hypot(A-ht.x,Q-ht.y)<ht.r+4.2+.8){dt=!0;break}}rs[k*Me.nx+B]=dt?1:0}}let Xi=(D,V)=>{let k=Math.floor((D-Me.x0)/Me.cs),B=Math.floor((V-Me.y0)/Me.cs);return k<0||B<0||k>=Me.nx||B>=Me.ny?-1:B*Me.nx+k},os=D=>[Me.x0+(D%Me.nx+.5)*Me.cs,Me.y0+(Math.floor(D/Me.nx)+.5)*Me.cs],ao=D=>D>=0&&rs[D]===0,Es=(D,V)=>ao(Xi(D,V));function Ts(D,V,k=42){let B=Xi(D,V);if(ao(B))return B;let A=Math.floor((D-Me.x0)/Me.cs),Q=Math.floor((V-Me.y0)/Me.cs),j=Math.ceil(k/Me.cs);for(let ot=1;ot<=j;ot++){let dt=-1,ct=1/0;for(let ht=-ot;ht<=ot;ht++)for(let Lt=-ot;Lt<=ot;Lt++){if(Math.max(Math.abs(Lt),Math.abs(ht))!==ot)continue;let Ct=A+Lt,Gt=Q+ht;if(Ct<0||Gt<0||Ct>=Me.nx||Gt>=Me.ny)continue;let jt=Gt*Me.nx+Ct;if(rs[jt])continue;let oe=os(jt),Te=Math.hypot(oe[0]-D,oe[1]-V);Te<ct&&(ct=Te,dt=jt)}if(dt>=0)return dt}return-1}function lo(D,V,k,B){let A=Math.hypot(k-D,B-V),Q=Math.max(1,Math.ceil(A/1.2));for(let j=1;j<=Q;j++){let ot=j/Q;if(!Es(D+(k-D)*ot,V+(B-V)*ot))return!1}return!0}let Zs=new Float32Array(Wi),as=new Int32Array(Wi),co=new Uint32Array(Wi),vr=new Uint32Array(Wi),qi=0,$n=new Int32Array(Wi*2),Sn=new Float32Array(Wi*2),sh=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function ho(D,V,k,B){let A=Ts(D,V,24),Q=Ts(k,B,42);if(A<0||Q<0)return null;qi++;let[j,ot]=os(Q),dt=le=>{let ze=os(le),re=Math.abs(ze[0]-j),qe=Math.abs(ze[1]-ot);return(Math.max(re,qe)+(Math.SQRT2-1)*Math.min(re,qe))*1.02},ct=0,ht=(le,ze)=>{let re=ct++;for($n[re]=le,Sn[re]=ze;re>0;){let qe=re-1>>1;if(Sn[qe]<=Sn[re])break;let nn=$n[qe],Ke=Sn[qe];$n[qe]=$n[re],Sn[qe]=Sn[re],$n[re]=nn,Sn[re]=Ke,re=qe}},Lt=()=>{let le=$n[0];ct--,$n[0]=$n[ct],Sn[0]=Sn[ct];let ze=0;for(;;){let re=ze*2+1,qe=re+1,nn=ze;if(re<ct&&Sn[re]<Sn[nn]&&(nn=re),qe<ct&&Sn[qe]<Sn[nn]&&(nn=qe),nn===ze)break;let Ke=$n[nn],xn=Sn[nn];$n[nn]=$n[ze],Sn[nn]=Sn[ze],$n[ze]=Ke,Sn[ze]=xn,ze=nn}return le};co[A]=qi,Zs[A]=0,as[A]=-1,ht(A,dt(A));let Ct=!1,Gt=0;for(;ct>0&&Gt<3e4;){let le=Lt();if(vr[le]===qi)continue;if(vr[le]=qi,Gt++,le===Q){Ct=!0;break}let ze=le%Me.nx,re=(le-ze)/Me.nx;for(let[qe,nn,Ke]of sh){let xn=ze+qe,Ci=re+nn;if(xn<0||Ci<0||xn>=Me.nx||Ci>=Me.ny)continue;let An=Ci*Me.nx+xn;if(rs[An]||vr[An]===qi||qe!==0&&nn!==0&&(rs[re*Me.nx+xn]||rs[Ci*Me.nx+ze]))continue;let ls=Zs[le]+Ke*Me.cs;(co[An]!==qi||ls<Zs[An])&&(co[An]=qi,Zs[An]=ls,as[An]=le,ht(An,ls+dt(An)))}}if(!Ct)return null;let jt=[];for(let le=Q;le>=0;le=as[le])jt.push(le);jt.reverse();let oe=jt.map(os);Es(k,B)&&(oe[oe.length-1]=[k,B]);let Te=[],ue=0;for(;ue<oe.length-1;){let le=Math.min(oe.length-1,ue+60);for(;le>ue+1&&!lo(oe[ue][0],oe[ue][1],oe[le][0],oe[le][1]);)le--;Te.push(oe[le]),ue=le}return Te.length||Te.push(oe[oe.length-1]),Te}for(let D of Zt)D.movable&&(D.path=D.path.map(([V,k])=>{if(Es(V,k))return[V,k];let B=Ts(V,k,42);return B>=0?os(B):[V,k]}),D.route=null,D.ri=0,D.spdS=0,D.progT=0,D.progP=[D.x,D.y],D.stuckN=0,D.losT=Ve()*.25,D.animMoving=!1);let P=Zt.slice(),$=[];function lt({people:D,cats:V,dogs:k}){let B=Math.min(Ys.length,Math.floor(D/5));$=Ys.slice(0,B),Ys.forEach((A,Q)=>A.group.visible=Q<B),Zt.length=0;for(let A of P)A.enabled=A.kind==="person"?Tt.indexOf(A)<D-B:A.rank<(A.kind==="cat"?V:k),A.p.group.visible=A.enabled&&(!A.visit||Math.min(A.visit.t,A.visit.end-A.visit.t)<3.25),A.enabled?Zt.push(A):A.visit&&(A.door.leaf.rotation.z=0,A.x=A.visit.x,A.y=A.visit.y,A.visit=null,A.movable=!0)}let nt=Oc(44e3,new X(-560,-520,-34),new X(1120,1040,354));nt.layers.set(1),t.add(nt);let st=Bc(e);st.layers.set(1),t.add(st);let Ot=kc(180);Ot.points.layers.set(1),t.add(Ot.points);let Kt={snowHop:0};function zt(D){let V=-1/0;for(let k=0;k<16;k++){let B=D.yaw+k*Math.PI/8,A=Math.cos(B),Q=Math.sin(B),j=D.x+A*8,ot=D.y+Q*8;if(!Es(j,ot)&&!Es(D.x+A*4,D.y+Q*4))continue;let[dt,ct]=u(D.x+A*3,D.y+Q*3,D.r);if(Math.hypot(dt-D.x,ct-D.y)<2.5)continue;let ht=18;for(let Lt of Zt)D!==Lt&&(ht=Math.min(ht,Math.hypot(j-Lt.x,ot-Lt.y)-Lt.r));ht>V&&(V=ht,D.detourX=A,D.detourY=Q)}V>-1/0&&(D.detour=1.1)}function Jt(D,V){let k=Math.min(.05,Math.max(.001,V));for(let B of Zt)B.px0=B.x,B.py0=B.y;for(let B=0;B<Zt.length;B++){let A=Zt[B];if(A.kind!=="person"&&(A.rest>0?(A.rest=Math.max(0,A.rest-k),A.jump>0?A.rest=0:Zt.some(re=>re.kind==="person"&&re.stallT>.45&&Math.hypot(A.x-re.x,A.y-re.y)<11)&&(A.rest=Math.min(A.rest,.45)),A.rest||(A.movable=!0,A.roam=4+Ve()*6,A.route=null,A.progT=0)):(A.roam-=k)<=0&&!c(A.x,A.y)&&!tt.some(re=>Math.hypot(re.x-A.x,re.y-A.y)<16)&&(A.rest=6+Ve()*(A.kind==="cat"?14:8),A.movable=!1,A.animMoving=!1,A.spdS=0)),A.child&&(A.sprint>0?A.sprint=Math.max(0,A.sprint-k):(A.nextRun-=k)<=0&&(A.sprint=1.6+Ve()*1.4,A.nextRun=19+Ve()*16)),!A.movable){A.vx=0,A.vy=0;continue}let Q=(re=!0)=>{A.beh.loop==="pingpong"?((A.idx+A.dir>=A.path.length||A.idx+A.dir<0)&&(A.dir=-A.dir),A.idx+=A.dir):A.idx=(A.idx+1)%A.path.length,A.stallT=A.detour=0,A.wait=re?A.kind==="person"?.28+Ve()*1.04:.75+Ve()*1.6:.35+Ve()*.4,A.route=null,A.stuckN=0};if(A.kind==="person"&&A.idleTime>1.7&&!A.detour&&(A.wait=0,zt(A),A.idleTime=0),A.wait>0){A.wait-=k,A.vx*=Math.max(0,1-k*12),A.vy*=Math.max(0,1-k*12),A.progT=0,A.progP[0]=A.x,A.progP[1]=A.y;continue}if(!A.route){let re=A.path[A.idx];if(A.route=ho(A.x,A.y,re[0],re[1]),A.ri=0,!A.route){Q(!1);continue}}let j=A.route.length-1;for(;A.ri<j&&Math.hypot(A.route[A.ri][0]-A.x,A.route[A.ri][1]-A.y)<3.4;)A.ri++;A.losT-=k,A.losT<=0&&(A.losT=.25,A.ri<j&&lo(A.x,A.y,A.route[A.ri+1][0],A.route[A.ri+1][1])&&A.ri++);let ot=A.route[A.ri],dt=ot[0]-A.x,ct=ot[1]-A.y,ht=Math.hypot(dt,ct);if(A.ri===j&&ht<2){let re=A.door&&A.idx===0;Q(!c(A.x,A.y)),re&&a0(A);continue}if(A.kind==="person"&&!A.detour&&(A.stallT=A.animMoving?0:A.stallT+k,A.stallT>.7&&(zt(A),A.stallT=0)),A.progT+=k,A.progT>=1.2){if(Math.hypot(A.x-A.progP[0],A.y-A.progP[1])<Math.min(1.6,A.speed*.5)){if(A.stuckN++,A.stuckN>=2){Q(!1);continue}A.route=null,A.vx+=(Ve()-.5)*A.speed,A.vy+=(Ve()-.5)*A.speed}else A.stuckN=0;if(A.progT=0,A.progP[0]=A.x,A.progP[1]=A.y,!A.route)continue}let Lt=A.ri===j?Math.max(.45,Math.min(1,ht/7)):1,Ct=A.sprint>0?11.8:A.speed,Gt=dt/(ht||1)*Ct*Lt,jt=ct/(ht||1)*Ct*Lt;for(let re=0;re<Zt.length;re++){if(B===re)continue;let qe=Zt[re],nn=A.r+qe.r+1.4,Ke=nn+(qe.rest>0?3.5:5.8),xn=A.x-qe.x,Ci=A.y-qe.y,An=Math.hypot(xn,Ci)||.001;if(An>Ke+10)continue;let ls=Gt-qe.vx,uo=jt-qe.vy;if(!(xn*ls+Ci*uo<0)&&An>nn+2.4)continue;let dd=ls*ls+uo*uo,fd=dd>.01?Math.max(0,Math.min(1.15,-(xn*ls+Ci*uo)/dd)):0,pd=xn+ls*fd,md=Ci+uo*fd,wa=Math.hypot(pd,md)||.001;if(wa<Ke){let fo=(Ke-wa)/(Ke-nn),gd=Math.min(2.4,fo*fo);Gt+=(pd/wa*.68+-Ci/An*.74)*A.speed*gd,jt+=(md/wa*.68+xn/An*.74)*A.speed*gd}if(An<nn+2.2){let fo=(nn+2.2-An)/2.2*A.speed*1.45;Gt+=xn/An*fo,jt+=Ci/An*fo}}A.detour>0&&(Gt=A.detourX*A.speed*.87,jt=A.detourY*A.speed*.87,A.detour=Math.max(0,A.detour-k),A.detour||(A.route=null));let oe=Math.hypot(Gt,jt)||1,Te=Math.max(A.speed*.35,Math.min(Ct*1.04,oe)),ue=Gt/oe*Te,le=jt/oe*Te,ze=Math.min(1,k*7.5);A.vx+=(ue-A.vx)*ze,A.vy+=(le-A.vy)*ze}for(let B=0;B<Zt.length;B++){let A=Zt[B];A.movable&&(A.x+=A.vx*k,A.y+=A.vy*k)}for(let B=0;B<3;B++)for(let A=0;A<Zt.length;A++){let Q=Zt[A];for(let j=A+1;j<Zt.length;j++){let ot=Zt[j];if(!Q.movable&&!ot.movable)continue;let dt=Q.x-ot.x,ct=Q.y-ot.y,ht=Q.r+ot.r+1,Lt=dt*dt+ct*ct;if(Lt<ht*ht){let Ct=Math.sqrt(Lt);Ct<1e-4&&(dt=1,ct=0,Ct=1);let Gt=dt/Ct,jt=ct/Ct,oe=ht-Ct,Te=Q.movable?ot.movable?.5:1:0,ue=ot.movable?Q.movable?.5:1:0;Q.x+=Gt*oe*Te,Q.y+=jt*oe*Te,ot.x-=Gt*oe*ue,ot.y-=jt*oe*ue;let le=(Q.vx-ot.vx)*Gt+(Q.vy-ot.vy)*jt;le<0&&(Q.vx-=Gt*le*Te,Q.vy-=jt*le*Te,ot.vx+=Gt*le*ue,ot.vy+=jt*le*ue)}}if(Q.movable){let[j,ot]=u(Q.x,Q.y,Q.r);if(j!==Q.x||ot!==Q.y){let dt=j-Q.x,ct=ot-Q.y,ht=Math.hypot(dt,ct)||1,Lt=dt/ht,Ct=ct/ht,Gt=Q.vx*Lt+Q.vy*Ct;Gt<0&&(Q.vx-=Lt*Gt,Q.vy-=Ct*Gt),Q.x=j,Q.y=ot}}}for(let B of Zt){if(!B.movable)continue;let A=B.x-B.px0,Q=B.y-B.py0,j=Math.hypot(A,Q)/k;if(B.spdS+=(j-B.spdS)*Math.min(1,k*10),B.animMoving=B.spdS>(B.kind==="person"?1.25:.62),B.idleTime=B.animMoving?0:(B.idleTime||0)+k,j>.8){let ot=Math.atan2(A,-Q);B.yaw=Xe(B.yaw+Xe(ot-B.yaw)*Math.min(1,k*(B.kind==="dog"?11:9.5)))}}for(let B of Zt){let A=B.p.group.position;if(ge>0&&!B.jump&&Ee.walk(B,A.x,A.y,B.kind==="person"?3.4:2,B.kind==="person"?1:.62),B.visit){l0(B,D,k,Yt);continue}let Q=B.p.group;Q.rotation.z=B.yaw,Q.position.set(B.x,B.y,Yt(B.x,B.y)+Ee.depthAt(B.x,B.y)*ge*(B.kind==="person"?.3:.6));let j=pt<60&&xt.distanceToSquared(Q.position)>420*420;if(B.poseTime=(B.poseTime||0)+k,j&&!B.jump&&B.poseTime+.001<1/pt)continue;let ot=B.poseTime;if(B.poseTime=0,B.kind==="person")B.p.tick(D,ot,B.animMoving,B.spdS*B.cad);else{B.jump=Math.max(0,B.jump-k);let dt=B.jump/.56;Q.position.z+=16*dt*(1-dt),B.p.tick(D,B.animMoving,ot,B.spdS*B.cad,B.rest>.55)}}}function ne(D,V,k=22,B=0){m(D,n.uniforms.uDay.value,n.uniforms.uFlick.value[12]);let A=(k%12+12)%12,Q=(k-Math.floor(k))*60;if(W.rotation.y=A/12*Math.PI*2,z.rotation.y=Q/60*Math.PI*2,O.rotation.y=B>0?Math.sin(D*10.5)*.56*Math.min(1,B/1.2):0,mt.rotation.x=-D*.42,Jt(D,V),Ee.update(V),d0($,D,V,xr),M.update(D,n.uniforms.uDay.value),Kt.snowHop>0){Kt.snowHop=Math.max(0,Kt.snowHop-V*1.35);let j=Kt.snowHop;Qt.position.z=.2+Math.abs(Math.sin(j*Math.PI*3))*9*j,Qt.rotation.z=Math.sin(j*22)*.26*j}else Qt.position.z=.2,Qt.rotation.z=Math.sin(D*.5)*.025;nt.material.uniforms.uTime.value=D,st.material.uniforms.uTime.value=D,Ot.tick(V)}let ge=1,Le=[[57,-51,166,270],[-52,-68,96,216],[-64,61,80,44],[56,176,112,104],...v0.map(D=>[D.x,(D.y0+D.y1)/2,D.w,D.y1-D.y0]),..._0.map(D=>[(D.x0+D.x1)/2,D.y,D.x1-D.x0,D.w])],te=(D,V)=>D>=-3&&D<=115&&V>=121&&V<=231,Ee=r0({mat:n,material:x.snowcover,rawId:Zn(1,1),base:(D,V)=>c(D,V)?2.2+yn(V):te(D,V)?3.95+yn(176):ga(D,V)+.3,roads:Le,obstacles:s,streamDist:zi,pond:xr,blocked:(D,V)=>D>=39&&D<=73&&V>=110&&V<122,deck:c});t.add(Ee.mesh);let mn=(D,V)=>{Ee.uploadInterval=V<2?.1:.05,ge=D,n.uniforms.uSnowDepth.value=D,Ee.mesh.visible=D>0};t.traverse(D=>{D.isMesh&&D.layers.isEnabled(0)&&!D.layers.isEnabled(2)&&D.layers.enable(3)});function en(D=0,V=13.5){let k=V+Math.max(0,Math.min(45,D)),B=.04;for(let A=D-k;A<D-1e-4;A+=B)ne(A,Math.min(B,D-A),22,0);ne(D,.016,22,0)}return{root:t,snow:nt,smoke:st,bursts:Ot,iceTrails:M,detail:kt,update:ne,warmup:en,reactions:Kt,actorMap:ye,setSnow:mn,setPopulation:lt,auditState:{doors:tt,get skaters(){return $},landActors:Zt,obstacles:s,pondBounds:xr,pushOutObstacles:u,findPath:ho},landmarks:{church:[v,S-12,68+yn(S)],tree:[et,N,64+yn(N)],snowman:[vt,ut,18],pond:[g,b,8]}}}function w0(n,t){let e=t==="cruiser",i=t==="defender",s=t==="raptor",r=hn(i?"#438977":e?"#bac1ce":"#bc5828"),o=x.dark,a=x.iron,l=hn("#99a7bd"),c=e?x.stone:a,u=ee("winter-glass",["#051127","#112c49","#345574","#6397ae","#bedbe4"],{kind:11}),p=ke("amber-marker","#ff8a2c",12,1.14),d=ke("parking-light","#ffe9b7",12,1.22),f=s?11.8:10,h=s?31:i?26:23,_=i?23:e?19.9:21.3,m=i?15:14,g=s?10:h-.5,b=i?-11:-8,E=i?-12.5:-13,w=(T,C)=>n.add(T,C,"body"),M=(T,C,O,F)=>w(q(T,C,F),O),y=(T,C,O,F)=>w(qt(T,C,O,O,8),F),v=(T,C,O,F,L=!1)=>w(At(T,C,C,O,20,L?[0,Math.PI/2,0]:[Math.PI/2,0,0]),F);M([0,0,5.6],[f*1.48,h*1.9,2.4],o),M([0,0,9.3],[2*f,2*h,6.6],r),M([0,(E-h)/2,13],[2*f-.6,h+E,1.4],r),M([0,(E-h)/2,13.85],[f*1.4,h+E-1,.55],i?r:hn(s?"#984426":"#c3cad4")),M([0,0,6.7],[2*f+.1,2*h-1,1.4],c),M([0,(E+g)/2,13.4],[2*f-.16,g-E,m-12+.7],r);let S=f-(i?.5:1.55),I=[[E,m-.35],[b,_],[g-.8,_],[g,m-.35]];w(Rp(I,-S,S),u),M([0,(b+g)/2,_+.2],[S*2+1,g-b+1,1.15],i?x.cream:r),M([0,(b+g)/2,_+.99],[S*2+.72,g-b+.85,.65],x.snow);for(let T of[-1,1]){let C=T*S;for(let[L,G]of[[E,b],[g,g-.8],[i?0:3,i?0:3],...i?[[11,11]]:[]])y([C,L,m-.35],[C,G,_],L===g?1.12:.64,L===3?a:r);M([C,(g+E)/2,m],[1,g-E,.6],a),M([C,(b+g)/2,_-.5],[.86,g-b,.5],r);let O=T*(f+.09);s&&(M([C,.4,(_+m)/2],[.86,1.26,_-m],a),M([O,17,11.6],[.26,9,1.1],x.iron),M([O,17,11.6],[.42,5,.44],x.red)),M([O,0,11.9],[.26,2*h-.3,.36],i?l:a),M([T*(f+.7),0,5.1],[2,e?17:22,.78],l);for(let L of i?[-12,0,11]:e?[-12,3]:[-12,0,10])if(M([O,L,10.3],[.22,.15,6.5],a),L!==-12&&M([O+T*.22,L-1.6,12.55],[.55,2,.48],i?o:l),i)for(let G of[8.8,11])M([O+T*.15,L+.5,G],[.34,1,.6],r);y([O,-10,14],[O+T*2,-10,15],.32,a),M([O+T*2,-10,15.4],[2.5,1.35,i?3:1.87],a),M([O+T*2,-9.27,15.4],[2,.14,1.5],l),y([T*1.2,E-.25,m+.42],[T*7,E+.06,m+.88],.13,o);let F=s?5.25:e?4.34:4.85;for(let L of[5.9-h,h-(s?10:7.3)]){let G=T*(f-.15),W=F-.16;y([0,L,W],[G,L,W],1.2,o);for(let et=0;et<8;et++){let N=Math.PI*(et+.5)/8,Z=F+.7;M([T*(f+.52),L+Z*Math.cos(N),W+Z*Math.sin(N)],[2.65,1.09,Z*.42],i?a:c,[N,0,0])}v([G,L,W],F-.16,4.35,o,!0);for(let et=0;et<24;et++){let N=et*Math.PI/12;M([G,L+F*Math.cos(N),W+F*Math.sin(N)],[4.5,.4,F*.19],a,[N,0,et%2?.13:-.13])}let z=G+T*2.22;v([z,L,W],F*.61,.25,i?hn("#b19771"):l,!0),v([z+T*.16,L,W],F*.5,.23,a,!0);for(let et=0;et<6;et++){let N=et*Math.PI/3;M([z+T*.33,L+F*.31*Math.cos(N),W+F*.31*Math.sin(N)],[.25,F*.48,.6],i?x.ochre:l,[N,0,0])}v([z+T*.42,L,W],.85,.4,o,!0)}M([T*(f-1.22),h+.1,10],[1.75,.65,4.36],x.red),M([T*(f-1.22),h+.5,10.5],[1.62,.24,.68],p)}if(M([0,-h-.45,6.7],[f*2+1.6,2.72,2.2],c),M([0,h+.6,6.45],[f*2+1.4,2.2,1.68],a),M([0,-h-1.9,6.68],[4.75,.18,1.32],x.cream),M([0,-h-.2,10.8],[f*1.16,.65,5.1],o),i){for(let T=0;T<5;T++)M([0,-h-.69,9+T*.88],[10,.25,.24],a);for(let T of[-1,1])v([T*7.52,-h-.2,10.9],2.08,.7,a),v([T*7.52,-h-.68,10.9],1.52,.38,d),v([T*8.95,-h-.76,8.52],.49,.4,p);for(let T of[-1,1])for(let C of[_+2,_+4.4])y([T*9,b-1,C],[T*9,g,C],.32,a);for(let T=b;T<g+1;T+=5){y([-9,T,_+2],[9,T,_+2],.24,a);for(let C of[-1,1])y([C*9,T,_+.5],[C*9,T,_+4.4],.23,a)}y([10,b,_+2.7],[10,g,_+2.7],1.04,x.ochre),y([-10,-13,13],[-10,-11,_+2],.75,a),M([-10,-11,_+2],[1.84,2.4,1.62],o),M([0,8,_+3],[13,16,2.4],hn("#83704c"));for(let T of[3,13])M([0,T,_+4.24],[13,.65,.22],o);for(let T of[-7,-2.5,2.5,7])v([T,b-.5,_+3.4],1.14,1.6,l)}else{if(e){for(let T=-5;T<=5;T+=1.25)M([T,-h-.65,10.78],[.48,.5,4.7],l);v([0,-h-.96,10.7],1.28,.25,x.stone);for(let T of[-1,1])y([T*7,-5,_+1.5],[T*7,h-3,_+1.5],.33,a)}else{M([0,(g+h)/2,12.7],[2*f-2,h-g-1,.5],o);for(let T of[-1,1])M([T*(f-.6),(g+h)/2,13.3],[1.35,h-g,1.45],a);for(let T=0;T<5;T++)M([0,-h-.6,9+T*.9],[13,.18,.23],a);for(let T of[-4,0,4])M([T,-h-.83,12.77],[1.24,.42,.55],p);M([0,-h-1.22,5.24],[13,1.7,.74],l)}for(let T of[-1,1]){let C=T*(f-2);M([C,-h-.34,11],[4.05,.8,3.3],a),M([C,-h-.8,12.22],[4.1,.24,.66],d),M([C+T*1.6,-h-.8,11],[.73,.26,2.4],p),M([C,-h-.84,10.5],[2.7,.34,e?1.86:.56],d),v([C,-h-1.8,6.72],.65,.23,x.cream)}}s||(v([0,h+2.1,13],4.7,3.6,o),v([0,h+4,13],3.9,.45,i?hn("#646c50"):r),v([0,h+4.32,13],2.17,.23,a));for(let T=0;T<4;T++)w(bt([-5+T*3,-h+3+T*.7,14.14],1,8,[2.8,1.65,.37]),x.snow)}var{sin:tn,cos:Jn,PI:gi}=Math,es=-24,Vc={yaw:0,elev:-.085,zoom:.282,panX:14,panY:-10};function no(n,t){let e=Math.hypot(n,t*1.12),i=ce(96,310,e)*(13+7*tn(n*.034)+8*Jn(t*.026)+4*tn(.061*n+.09*t));return e<370?i:Gs.lerp(i,.345*ri(n,t),ce(370,630,e))}function E_(n,t,e){let i=new Map,s=new wn,r=[0,1,2,3].map(c=>to($e,c,!0)),o=to($e,1);for(let c of[...r,o]){let u=c.attributes.aMat.array;for(let p=0;p<u.length;p++)u[p]===x.roofSnow&&(u[p]=x.snow)}function a(c,u,p,d){let f=d+":"+Math.floor(c/180)+","+Math.floor(u/180);i.has(f)||i.set(f,{v:d,trees:[]}),s.position.set(c,u,no(c,u)-1.5),s.rotation.set(0,0,e()*6.28),s.scale.set(p*.95,p*.95,p),s.updateMatrix(),i.get(f).trees.push(s.matrix.clone())}for(let c=0;c<1350;c++){let u=e()*gi*2,p=106+e()**1.5*555,d=p*Jn(u),f=p*tn(u);if(f<0&&Math.abs(d)<130&&p<345||f>0&&Math.abs(d)<34+p*.2||f>0&&f<117&&d>30&&d<119)continue;let h=(29+e()*52)*(Math.abs(d)<104?.75:1);a(d,f,h,e()<.58?1:e()<.65?0:3)}for(let[c,u,p]of[[-98,47,83],[-83,91,59],[-48,96,43],[78,99,66],[121,79,78],[143,-23,91],[-139,-24,88],[-103,-70,55],[108,-67,53],[-78,-82,19],[78,-82,21]])a(c,u,p,4);for(let c=0;c<130;c++){let u=e()*134-67,p=87+e()*155;a(u,p,12+e()*22+Math.abs(u)*.32,c%3===0?0:1)}let l=[];for(let{v:c,trees:u}of i.values()){let p=new Qn(c===4?o:r[c],t,u.length);u.forEach((d,f)=>p.setMatrixAt(f,d)),p.layers.enable(2),p.computeBoundingSphere(),p.boundingSphere.radius+=6,n.add(p),c!==4&&l.push(p)}return(c,u)=>{for(let p of l){let d=Math.max(545,u.radius+195);p.visible=c.position.distanceTo(p.boundingSphere.center)<d+p.boundingSphere.radius}}}function E0(n,t){let e=hn(t?"#36a8ce":"#f29821"),i=t?x.iron:x.red,s=ke(t?"teal tent":"honey tent",t?"#8bcfef":"#ffc341",2,t?.71:.97),r=t?13:16,o=t?14:16,a=t?16:18,l=Array.from({length:15},(p,d)=>[r*Jn(d*gi/14),o*tn(d*gi/14)]),c=(p,d)=>n.add(p,d,"tent");c(Dn([[r,0],...l.slice(1,-1),[-r,0]],-a,a),e);for(let p of[-a,-3,a])for(let d=0;d<14;d++){let[f,h]=l[d],[_,m]=l[d+1];c(qt([f,p,h],[_,p,m],.35,.35,6),i),d>=4&&d<=9&&p===-3&&c(Qi(l[d],l[d+1],-2,a,.36,.33),x.snow)}let u=[[-r*.57,1],[-r*.54,o*.43],[-r*.33,o*.7],[0,o*.79],[r*.32,o*.7],[r*.54,o*.43],[r*.57,1]];c(Dn(u,-a-.23,-a),s);for(let p=1;p<u.length;p++){let d=u[p-1],f=u[p];c(qt([d[0],-a-.4,d[1]],[f[0],-a-.4,f[1]],.37,.37,6),i)}c(q([0,-a-.44,o*.4],[.23,.26,o*.78]),i),c(q([0,0,.68],[2*r+.42,a*2+.63,1.42]),x.iron);for(let p of[-1,1])for(let d of[-a,a])c(qt([p*r*.86,d,o*.51],[p*(r+6),d+Math.sign(d)*3,0],.09,.09,5),x.gold)}function T_(n){let t=hn("#b69459"),e=hn("#785032"),i=ke("lit canvas","#ffc963",3,.97),s=(r,o)=>n.add(r,o,"canvas");s(Dn([[-16,0],[-16,12],[0,23],[16,12],[16,0]],-15,15),t),s(Dn([[-10,1],[-10,13],[0,19],[10,13],[10,1]],-15.15,-15),i),s(q([0,-15.31,7],[.45,.25,14]),e);for(let r of[-1,1]){let o=[0,23],a=[r*18,11.8];s(Qi(o,a,-16,16,.65,.38),e),s(Qi(o,a,-14,16,.48,.85),x.snow),s(Qi([0,22],[r*14,15.2],-27,-15,.4),t),s(At([r*13.8,-26.8,7.67],.27,.27,15.4,8),x.iron),s(qt([r*14,-27,15.3],[r*22,-31,.2],.1,.1,5),x.orange);for(let l of[-14,14])s(qt([r*16,l,12],[r*24,l,0],.1,.1,6),x.gold);s(q([r*16.1,2,7],[.18,13,6]),i),s(q([r*16.31,2,7],[.22,.52,6]),e)}}function A_(n,t){let e=hn("#b45126"),i=hn("#dc7736"),s=hn("#ffdb9e"),r=hn("#41202a"),o=new $e,a=new $e;function l(d,f,h,_,m,g,b){o.add(bt([d,f,h],1,9,[_,m,g]),b,1)}l(0,0,1.58,.81,.82,1.34,e),l(0,-.52,1.65,.59,.42,1.06,s),l(0,-.43,3.04,.79,.8,.76,i),l(0,-1.03,2.86,.47,.49,.33,s),l(0,-1.5,2.97,.19,.16,.13,r);for(let d of[-1,1])l(.56*d,.17,.89,.54,.75,.73,i),l(.61*d,-.45,.24,.31,.83,.21,e),l(.49*d,-.89,1.99,.23,.49,.22,i),l(.63*d,-.87,3.22,.16,.17,.2,r),o.add(qt([.45*d,-.16,3.43],[.64*d,-.02,4.35],.3,.04,7),e,1);let c=[[0,0,.32],[.97,.34,.52],[1.68,1.37,.78],[1.63,2.51,.91],[1.04,3.32,.68],[.35,3.63,.37],[-.27,3.61,.03]];for(let d=1;d<c.length;d++){let[f,h,_]=c[d-1],[m,g,b]=c[d];a.add(qt([0,f,h],[0,m,g],_,b,9),d>4?i:e,1),d<6&&a.add(bt([0,m,g],b,9),d>=4?i:e,1)}let u=o.geometry(),p=a.geometry();return[[-44,-61,0,9,-5],[50,-66,0,9,7],[-71,-46,8.05,0,0]].map(([d,f,h,_,m],g)=>{let b=new Ge,E=new Ae(u,t),w=new Ae(p,t);return b.name="Squirrel "+(g+1),b.add(E,w),n.add(b),w.position.set(0,.59,.7),w.scale.set(1.2,1.24,1.1),{group:b,update(M){let y=(M+6.1*g)%(19+g*2),v=ce(4,5.55,y),S=ce(13,14.55,y),I=_?v-S:0,T=Math.sin(I*3*gi)**2,C=ce(10,11,y)-ce(16,17,y);b.position.set(d+_*I,f+m*I,h+T*1.25),b.rotation.z=(_?Math.atan2(_,-m):1.53)-C*(_?gi:.42),E.rotation.x=.07*tn(M*4+g)+T*.65+.26*Math.max(0,tn(M*1.5+g))**6,w.rotation.x=-.18-.14*tn(M*3+g)-T*.52,w.rotation.y=.23*tn(M*2+g)+.12*tn(M*9)*Math.max(0,Jn(M+g))**4}}})}function R_(n,t){let e=new Map,i=[],s=["#c53424","#399394","#bd7b21","#364d82","#7d3731","#336452","#cc5025","#6a729e","#7c4928"];[[-21,-21],[15,-10],[-8,-7],[21,-29],[-14,-39],[26,-4],[4,-5],[14,-41],[-29,-26]].forEach(([c,u],p)=>{let d=p!==5&&p!==8,f=p%2===0,h=ma(t,{camper:!0,beard:p%3!==1,H:19.1+p%3*.46,coat:s[p],scarf:p%3===0?"#eebe55":"#a3c6c5",hat:s[(p+2)%9],hair:"#442c26",pants:"#36445c",hatKind:p%3===0?"cap":void 0,long:!1,mug:!1}),_;if(f){let E=new $e;E.add(At([0,0,0],1.29,1.42,3.04,12),p%4?x.red:x.cream,1),E.add(At([0,0,1.54],1.45,1.45,.21,12),x.iron,1),E.add(At([0,0,1.67],1.24,1.24,.1,12),x.woodd,1),_=new Ae(E.geometry(),t),h.arms[1].elbow.add(_)}let m=Math.atan2(-c,u-es);h.group.position.set(c,u,0),h.group.rotation.z=m,n.add(h.group),e.set(h.objId,{react:h.group.userData.react,pos:()=>[h.group.position.x,h.group.position.y,11]});let g;if(d){let E=new $e,w=hn(s[(p+3)%9]);E.add(q([0,0,4.35],[8.6,7,.54]),w,1),E.add(q([0,4,8.4],[8.6,.64,8.8],[-.13,0,0]),w,1);for(let M of[-1,1]){for(let y of[-1,1])E.add(qt([M*4,y*3.7,.1],[M*4,-y*3.3,6.6],.23,.23,6),x.stone,1);E.add(qt([M*4,2.7,0],[M*4,4.6,13],.22,.22,6),x.iron,1),E.add(q([M*4,0,6.7],[.95,7.3,.5]),w,1)}g=new Ae(E.geometry(),t),g.position.set(c,u,0),g.rotation.z=m,n.add(g)}let b=p*2.235;i.push({p:h,chair:g,update(E,w){let M=(E+11+p*7)%46,y=!1;if(p===5){let S=ce(8,14,M)-ce(20,26,M);h.group.position.set(c+6*S+1.6*tn(S*gi),u+23*S,0);let I=tn(gi*ce(8,14,M))-tn(gi*ce(20,26,M));y=Math.abs(I)>.12,h.group.rotation.z=m+(-3.39-m)*ce(7,8.5,M)+3.6*ce(19,20.6,M)+(m-.21)*ce(25.5,27,M),h.tick(E,w,y,Math.abs(I)*.51)}else h.tick(E,w,!1);if(!d)return;let v=ce(.15,.95,tn(E*.45+b));h.pelvis.position.z=-5,h.chest.rotation.x=.09+.17*v+.024*tn(E*1.53+b),h.head.rotation.z+=.22*tn(.37*E+b),h.head.rotation.x+=.12*v,h.legs.forEach(({hip:S,knee:I,ankle:T},C)=>{S.rotation.x=-1.52,I.rotation.x=1.36+.07*tn(b+C),T.rotation.x=-S.rotation.x-I.rotation.x}),h.arms.forEach(({shoulder:S,elbow:I},T)=>{if(T===1&&_){let C=ce(.66,.97,tn(E*(.36+p*.018)+b));S.rotation.set(-.57-.54*C,.04,-.35-.32*C),I.rotation.x=-1.12-.63*C,_.quaternion.copy(S.quaternion).multiply(I.quaternion).invert(),_.position.set(-1.22,-.56,.84).applyQuaternion(_.quaternion),_.position.z-=5.1,_.rotateX(.1+.48*C),h.head.rotation.z*=1-C,h.head.rotation.x+=.12*C;return}h.st.wave>0&&T===1||(S.rotation.y=0,S.rotation.x=-.48-.65*v,S.rotation.z=(T===0?1:-1)*.22,I.rotation.x=-1.03+.47*v)})}})});let o=Fc(t,!1,0);o.group.name="Camp dog",n.add(o.group);let a=0;e.set(o.objId,{react:()=>{a=.56}});let l=A_(n,t);return{actorMap:e,setPopulation(c){i.forEach(({p:u,chair:p},d)=>{u.group.visible=d<c.campers,p&&(p.visible=u.group.visible)}),o.group.visible=c.campDog>0,l.forEach((u,p)=>u.group.visible=p<c.squirrels)},animate(c,u){for(let h of i)h.p.group.visible&&h.update(c,u);for(let h of l)h.group.visible&&h.update(c);if(!o.group.visible)return;let p=c%34,d=ce(9,13,p)-ce(24,28,p),f=p>9&&p<13||p>24&&p<28;a=Math.max(0,a-u),o.group.position.set(-25-10*d,-40-3*d,14*(a/.56)*(1-a/.56)),o.group.rotation.z=1.27-3.13*(ce(8,9.3,p)-ce(13,15,p)),o.tick(c,f,u,.26,!f&&!a)}}}function T0(n){let t=new Ge,e=_s(22485),i=n.uniforms,s=E_(t,n,e);eo(t,new Ae(Zu(no).geometry(),n),320);let r=new $e;function o(M,y,v=0){let S=new be().makeRotationZ(v).setPosition(M,y,0);return new qn(r,S,"camp",{},6)}let a=(M,y)=>r.add(M,y,256),l=(M,y,v,S)=>a(qt(M,y,v,v,8),S);function c(M,y,v,S,I=12){let T=i.uNLP.value++;i.uLP.value[T].set(M,y,v,S),i.uLPGrp.value[T]=I}function u(M,y,v){a(At([M,y,v+1.62],1.04,.93,2.56,10),x.lamp);for(let S of[.3,3])a(At([M,y,v+S],1.29,1.18,.56,10),x.iron);for(let S of[-1,1])l([M+S,y,v],[M+S,y,v+4],.13,x.iron);l([M-1,y,v+4],[M+1,y,v+4],.12,x.iron),c(M,y,v+2,16)}for(let[M,y,v,S]of[["defender",-77,-8,1.02],["cruiser",79,35,-.79],["raptor",76,-20,-1.08]]){let I=o(y,v,S);w0(I,M),I.add(Vs([0,0,-.088],13,M==="raptor"?32:26,24,.25),hn("#263666"),"shadow");let T=M==="raptor"?33:27;c(y+tn(S)*T,v-Jn(S)*T,9,16)}let p=[];function d(M,y,v,S){let I=r.p.length;S(o(M,y,v));let T=new jn,C=new X;for(let O=I;O<r.p.length;O+=3)T.expandByPoint(C.fromArray(r.p,O));p.push(T)}d(-59,43,.16,M=>E0(M,!0)),d(-10,43,.035,T_),d(40,61,-.085,M=>E0(M,!1)),c(-56,24,5,21,2),c(38,42,5,28,2),c(-9,18,6,25,3);for(let M of[-1,1])for(let y of[-1,1])l([31+M*10,26+y*3,0],[31+M*10,26-y*3,7.6],.27,x.iron);a(q([31,26,7.75],[25,8,.7]),x.cream),a(q([30,26,8.6],[7,4.6,1.35]),x.green),a(At([30,26,10.6],1.58,1.73,2.85,13),x.iron),a(At([30,26,12.15],1.83,.5,.75,12),x.stone);for(let M=0;M<8;M++){let y=M<4?20+M*1.86:27+M*1.85,v=24.4+e()*3,S=M%3===0?4.1:1.75;a(At([y,v,8+S*.5],.78,.74,S,10),[x.copper,x.red,x.cream,x.stone][M%4]),a(At([y,v,8+S],.72,.72,.24,10),x.iron)}u(40,26,8.1),u(-27,6,0),u(-35,-29,0),u(29,-35,0),a(q([44,20,2.4],[9,5.7,4.8]),x.red),a(q([44,20,5],[9.4,6,.86]),x.cream);let f=[[-63,16,23],[-29,7,23],[2,8,24],[41,19,24],[61,12,23]];f.forEach(([M,y,v],S)=>{if(l([M,y,0],[M,y,v],.26,x.wood),!S)return;let I=f[S-1];for(let T=1;T<=10;T++){let C=T/10,O=f[S-1],F=[O[0]*(1-C)+M*C,O[1]*(1-C)+y*C,O[2]*(1-C)+v*C-4.1*tn(C*gi)];l(I,F,.105,x.iron),l(F,[F[0],F[1],F[2]-.65],.125,x.iron),a(bt([F[0],F[1],F[2]-.95],.51,7,[.9,.9,1.27]),x.festoon),I=F}}),a(Vs([0,es,0],9,8,24,.34),x.woodd),a(Vs([0,es,.27],5.9,5.4,24,.45),ke("coals","#fe4e0a",15,.87));for(let M=0;M<20;M++){let y=M*gi/10;a(bt([7*Jn(y),es+7*tn(y),.78],1.39+e()*.42,7,[1,1.17,.82]),M%2?x.stone:x.stonel)}for(let M=0;M<9;M++){let y=M*2.4;l([5.9*Jn(y),es+5.9*tn(y),1.2],[1.3*Jn(y),es+1.3*tn(y),3.7+e()*2],1.14,hn("#291922"))}let h=ke("coal cracks","#ff5412",15,1.26);for(let M=0;M<64;M++){let y=M*2.4,v=5.5*Math.sqrt(M/64);a(bt([v*Jn(y),es+v*tn(y),.75+.39*Jn(M)],.58,6,[1.34,.83,.88]),M%3?h:hn("#321722"))}for(let M=0;M<12;M++){let y=29+M%5*2.35+Math.floor(M/5)*1.12,v=1.32+Math.floor(M/5)*2;l([y,-18,v],[y,-8,v],1.2,x.woodd),l([y,-18.3,v],[y,-18,v],1,x.ochre)}let _=hn("#7288be");for(let[M,y,v,S]of[[20,-55,23,-7],[23,-7,31,20],[-11,-14,-18,8],[-44,11,-22,-9],[31,20,52,-9]]){let I=Math.hypot(v-M,S-y)/3.2;for(let T=0;T<I;T++)a(Vs([M+(v-M)*T/I+(T%2?.93:-.93),y+(S-y)*T/I,.01],.69,1.32,8,.055),_)}for(let M=0;M<380;M++){let y=e()*2*gi,v=87+e()*87,S=v*Jn(y),I=v*tn(y),T=no(S,I);if(I<0&&Math.abs(S)<78)continue;let C=1+e()*5;a(bt([S,I,T-.4],C,7,[1.78,1,.6]),M%6?x.drift:x.stone)}for(let M=0;M<88;M++){let y=(e()<.5?1:-1)*(57+e()*42),v=-48-e()*32,S=no(y,v);for(let I=0;I<7;I++){let T=e()*gi*2,C=e()*3.3,O=[y+Jn(T),v+tn(T),S],F=[y+Jn(T)*C,v+tn(T)*C,S+e()*4];a(qt(O,F,.23,.04,4),I%2?x.ochre:x.woodd)}}for(let[M,y,v]of[[-56,-64,5.5],[-71,-46,3.8],[60,-74,4.6]]){a(At([M,y,3],v*1.24,v,8.5,10),x.wood),a(At([M,y,7.36],v*.95,v*.89,.48,10),x.ochre),a(bt([M-1,y+.6,7.6],v,9,[.84,.93,.14]),x.snow);for(let S=0;S<7;S++){let I=gi*S/3.5;a(qt([M+v*1.32*Jn(I),y+v*1.32*tn(I),0],[M+v*.98*Jn(I),y+v*.98*tn(I),6.8],1.3,.46,6),x.woodd)}}u(-55,-65,8.2);for(let M=0;M<18;M++){let y=-86+M*3;a(Vs([-12+.1*y+4*tn(y*.11)+(M%2?1:-1),y,.015],.74,1.31,9,.04),_)}eo(t,new Ae(r.geometry(),n),78);let m=R_(t,n);t.traverse(M=>{M.isMesh&&M.layers.isEnabled(0)&&!M.layers.isEnabled(2)&&M.layers.enable(3)});let g=n0(t,n,es),b=Oc(44e3,new X(-560,-520,-34),new X(1120,1040,354)),E=Bc([[0,es,9,1.28],[.5,es,8,.83],[30,26,12,.19]]),w=kc(120);for(let M of[b,E,w.points])M.layers.set(1),t.add(M);return{root:t,detail:s,...m,tentBounds:p,snow:b,smoke:E,bursts:w,warmup(){m.animate(0,.04)},update(M,y){m.animate(M,y),g(M),b.material.uniforms.uTime.value=E.material.uniforms.uTime.value=M,w.tick(y)}}}var C_=[[76,6,["C G3 A G2","CE E6","C6 G3 A G2","A E6","G d4 d2","GB B6","C c4 c2","CE G6","F A4 A2","FA c3 B A2","CG G3 A G2","CE E6","F6 A4 A2","F c3 B A2","C G3 A G2","A E6","D d4 d2","G7 f3 d B2","C c6","CE e6","CG c2 G2 E2","G7 G3 F D2","C C6","C -6"]],[104,8,["C G3 F E2 D2","CE C2 D2 E2 C2","D D E F D E3 D","G7 C2 B,2 C4","C G3 F E2 D2","A C2 D2 E2 C2","F6 D E F D E3 D","G7 C2 B,2 C4","G D3 E F2 D2","CE E3 F G2 D2","D E F G2 A B c2","G B2 A2 G4","C G3 F E2 D2","CE C2 D2 E2 C2","F A A A A G3 F","C E2 D2 C4"]],[96,6,["G -4 G,2","C C2 C D C B,","F A,2 A,2 A,2","D D2 D E D C","G B,2 G,2 G,2","E E2 E F E D","A C2 A,2 G, G,","G7 A,2 D2 B,2","C C4 G,2","C C2 C2 C2","G B,4 B,2","A C2 B,2 A,2","G G,4 G,2","CE E2 D2 C2","F G2 G,2 G, G,","G7 A,2 D2 B,2","C C6","C -6"]]],A0={C:[36,48,55,60,64,67,72],C6:[36,48,55,57,64,67,72],CE:[40,48,55,60,64,67,72],CG:[43,48,55,60,64,67,72],G:[43,50,55,59,62,67,71],G7:[43,50,55,59,65,67,74],GB:[35,50,55,59,62,67,71],F:[41,48,53,57,60,65,69],FA:[45,48,53,57,60,65,69],F6:[41,48,53,57,62,65,69],A:[45,52,55,60,64,69,72],D:[38,50,53,57,62,65,69],E:[40,47,55,59,64,67,71]},P_=[3,0,5],pr=[],I_=[],xa=.22;function L_(n,t,e,i,s){pr.push({at:n,voice:t,pitch:e,length:i,level:s})}for(let[n,[t,e,i]]of C_.entries()){let s=P_[n];I_.push(xa);for(let[r,o]of i.entries()){let a=i.length-1-r,[l,...c]=o.split(" "),u=A0[l].map(M=>M+s),p=n===1&&(r===3||r===7),d=A0.C.map(M=>M+s),f=30/t*(1+.018*Math.sin(r*1.6)+(a<3?.065*(3-a):r%4===3?.035:0)),h=f*e,_=.83+.17*Math.sin(Math.PI*(r%4+.5)/4),m=(n===1?1.26:1)*_*(.78+.23*Math.sin(Math.PI*r/i.length)),g=xa,b=(M,y,v,S,I)=>L_(g+M*f,y,v,S*f,I*m);if(a>0)if(b(0,"cello",u[0],n===1?3.5:e*.97,.114),n===1){b(4,"cello",p?d[0]:u[1],2.65,.085);for(let M of[2,6]){let y=p&&M===6?d:u;b(M,"viola",y[2],1.22,.056),b(M+.035,"violin",y[3],1.18,.05)}}else b(.04,"viola",u[2],e-.12,.063),b(.12,"violin",u[3],e-.1,.047),r>=4&&b(.17,"viola",u[4],e-.3,.034);(a===0?[1,2,3,4,5,6]:n===0?r%2?[1,3,4,5,4,2]:[1,2,3,4,5,3]:n===1?[1,3,4,2,1,3,5,4]:[1,2,4,3,5,4]).forEach((M,y)=>{let v=y+(y%2?.025:0),S=p&&y>=4?d:u;b(v,"harp",S[M]+(a===0?12:0),2.65,(y===0?.092:.062)*(a===0?1-y*.125:1))});let w=0;for(let M of c){let y=Number(M.at(-1))||1;if(M[0]!=="-"){let v=60+s+[0,2,4,5,7,9,11]["CDEFGAB".indexOf(M[0].toUpperCase())]+(M.includes(",")?-12:M[0]===M[0].toLowerCase()?12:0),S=w===0?1.08:w%2===0?1:.87,I=n===0?r<8?"flute":"solo":n===1?r<8?"celesta":"flute":"solo";b(w,I,v,y*(n===1?.83:.99),.155*S),n===0&&r>=16&&r<20&&b(w+.055,"flute",v+12,y*.91,.039),I!=="celesta"&&(w===0||y>=3||n===2&&r%4===1)&&b(w+.038,"celesta",v+12,1.9,.05*S),I==="celesta"&&b(w+.04,"flute",v,y*.82,.069),y>=4&&a>1&&[6,5,4].forEach((T,C)=>b(w+y-2+C*.6,"bell",u[T]+12,1.6,.027-C*.004))}w+=y}if(w!==e)throw Error("Incorrect bar length: "+o);xa+=h}xa+=1.35}pr.sort((n,t)=>n.at-t.at);var D_={cello:[[1,.65,.49,.28,.21,.17,.12,.08,.04,.055,.02],.15,.42,.26,6],viola:[[1,.47,.36,.25,.13,.095,.074,.05,.024],.22,.47,-.36,8],violin:[[1,.53,.42,.22,.13,.09,.06,.035],.24,.55,.44,9],solo:[[1,.49,.31,.16,.12,.077,.045,.02],.084,.24,-.14,12],flute:[[1,.18,.065,.037,.012],.059,.19,.12,6],harp:[[1,.48,.21,.135,.052,.025,.012],.008,.78,-.42,0],celesta:[[1,.22,.028,.13,.009,.023],.007,1.25,.25,0],bell:[[1,.038,.02,.1],.005,1.7,-.19,0]};function N_(n,t){let e=n.createGain();e.connect(t);let i=n.createConvolver(),s=n.createBuffer(2,Math.floor(n.sampleRate*2.7),n.sampleRate),r=217;for(let l=0;l<2;l++){let c=s.getChannelData(l),u=0;for(let p=Math.floor(n.sampleRate*.026);p<c.length;p++)r=Math.imul(r,1664525)+1013904223>>>0,u=.72*u+.28*(r/2147483648-1),c[p]=u*(1-p/c.length)**3.7}i.buffer=s;let o=n.createGain();o.gain.value=.29,e.connect(i).connect(o).connect(t);let a={};for(let[l,[c,u,p,d,f]]of Object.entries(D_)){let h=n.createStereoPanner();h.pan.value=d,h.connect(e);let _=n.createPeriodicWave(new Float32Array(c.length+1),new Float32Array([0,...c]));a[l]={out:h,wave:_,attack:u,tail:p,vibrato:f}}return function({voice:c,pitch:u,length:p,level:d},f){let{out:h,wave:_,attack:m,tail:g,vibrato:b}=a[c],E=!!b,w=c==="violin"||c==="viola",M=f+Math.min(p*.34,m),y=f+p,v=y+g,S=n.createGain();S.connect(h);let I=d*(w?.65:1);S.gain.setValueAtTime(0,f),S.gain.linearRampToValueAtTime(I,M),E?(S.gain.linearRampToValueAtTime(I*1.09,M+(y-M)*.42),S.gain.linearRampToValueAtTime(I*.69,y)):(S.gain.exponentialRampToValueAtTime(I*.39,M+.115),S.gain.exponentialRampToValueAtTime(I*.13,y)),S.gain.exponentialRampToValueAtTime(1e-5,v);for(let T of w?[-5,5]:[0]){let C=n.createOscillator();if(C.setPeriodicWave(_),C.frequency.value=440*2**((u-69)/12),C.detune.setValueAtTime(T,f),E){let O=4.6+.44*Math.sin(u*.82+f);for(let F=0;F<p+.1;F+=.036)C.detune.linearRampToValueAtTime(T+b*Math.min(1,F*3.5)*Math.sin(F*O*6.283),f+F)}C.connect(S),C.start(f),C.stop(v),C.onended=()=>{C.disconnect(),S.disconnect()}}}}function R0(n=!0){let t,e,i,s=0,r,o=!1,a=!1,l=.32,c;function u(){for(;r+pr[s].at<t.currentTime+.65;)r+pr[s].at>=t.currentTime-.05&&c(pr[s],Math.max(t.currentTime+.008,r+pr[s].at)),++s===pr.length&&(s=0,r+=xa)}function p(){if(!o||a){clearInterval(i),i=null,t&&t.suspend();return}if(!t){t=new AudioContext,e=t.createGain(),e.gain.value=0;let f=t.createDynamicsCompressor();f.threshold.value=-10,f.ratio.value=5,f.knee.value=6,e.connect(f).connect(t.destination),c=N_(t,e),r=t.currentTime}e.gain.setTargetAtTime(l,t.currentTime,.045),t.resume().catch(()=>{}),i||(u(),i=setInterval(u,180))}let d=()=>{o&&!a&&t?.state==="suspended"&&p()};return n&&window.addEventListener("pointerdown",d),n&&window.addEventListener("keydown",d),{set(f,h){o=f,l=Math.min(100,Math.max(0,h))*.01,p()},pause(f){a=f,p()},get state(){return t?.state??"off"}}}var pe=new URLSearchParams(location.search),ai=document.body.hasAttribute("data-wallpaper"),mr=new Nc,ld=!1,H={scene:["camp","1"].includes(pe.get("scene"))?1:0,campDog:(pe.get("campDog")??pe.get("dogs"))==="0"?0:1,squirrels:Math.min(3,Math.max(0,Math.round(Number(pe.get("squirrels")??3)||0))),campers:Math.min(9,Math.max(0,Math.round(Number(pe.get("campers")??6)||0))),quality:Hu(pe.get("quality")??2),adaptive:pe.get("adaptive")==="1",batterySaver:pe.get("batterySaver")!=="0",...Object.fromEntries(Object.keys(da).map(n=>[n,Wu(n,pe.get(n))])),events:Math.max(0,Math.min(8,Number(pe.get("events")??2))),px:Math.max(0,Math.min(6,Math.round(Number(pe.get("px")??1)||0))),rotation:0,tilt:0,magnification:100,horizontal:0,vertical:0,snow:+(pe.get("snow")??220),hour:+(pe.get("hour")??22),realTime:pe.get("realtime")==="1",cycle:pe.get("cycle")==="1",aurora:pe.get("aurora")!=="0",auto:pe.get("auto")!=="0",autoSpeed:100,music:pe.get("music")==="1",volume:+(pe.get("volume")??32),sound:pe.get("sound")==="1",wind:+(pe.get("wind")??100),zoom:+(pe.get("zoom")??1),fps:Math.max(15,Math.min(60,Number(pe.get("fps"))||60)),exposure:+(pe.get("exposure")??92),contrast:+(pe.get("contrast")??108),keyLight:+(pe.get("key")??88),ambLight:+(pe.get("amb")??82),shadows:+(pe.get("shadows")??105),winLight:+(pe.get("windows")??100),lampLight:+(pe.get("lamps")??100),poolLight:+(pe.get("pools")??95),glow:+(pe.get("glow")??82),dof:Math.min(100,Math.max(0,+(pe.get("dof")??40)||0)),snowCover:Math.min(200,Math.max(0,+(pe.get("cover")??100)||0)),skyLight:+(pe.get("sky")??88),ui:!ai&&pe.get("ui")!=="0",uiOpen:!ai&&pe.get("ui")!=="0"&&pe.get("panel")!=="0",yawU:+(pe.get("yaw")??0),elevU:+(pe.get("elev")??0),panX:+(pe.get("panx")??0),panY:+(pe.get("pany")??0),lastInt:-100},un={yaw:H.yawU,elev:H.elevU,zoom:H.zoom,panX:H.panX,panY:H.panY,active:!1},gr={village:{label:"Town Vista",yaw:.085,elev:-.07,zoom:.54,panX:26,panY:6},market:{label:"Market & Pond",yaw:.36,elev:-.06,zoom:.385,panX:36,panY:-4},rink:{label:"Pond & Mill",yaw:.41,elev:-.021,zoom:.31,panX:-50,panY:20},alley:{label:"Rathaus & Tree",yaw:-.38,elev:.03,zoom:.42,panX:112,panY:16},gate:{label:"Bridge & Tower",yaw:.16,elev:-.11,zoom:.38,panX:18,panY:-186},church:{label:"Church Terrace",yaw:-.26,elev:-.1,zoom:.46,panX:64,panY:127},shops:{label:"Merchant Row",yaw:.1,elev:-.1,zoom:.155,panX:-56,panY:50}};if(!H.scene&&pe.get("view")&&Object.hasOwn(gr,pe.get("view"))){let n=gr[pe.get("view")];H.yawU=n.yaw,H.elevU=n.elev,H.zoom=n.zoom,H.panX=n.panX,H.panY=n.panY}else if(!pe.has("yaw")&&!pe.has("zoom")&&!pe.has("panx")&&!pe.has("pany")&&!pe.has("elev")){let n=H.scene?Vc:gr.village;H.yawU=n.yaw,H.elevU=n.elev,H.zoom=n.zoom,H.panX=n.panX,H.panY=n.panY}var Gn=document.getElementById("c"),Ze=new Mc({canvas:Gn,antialias:!1,powerPreference:"high-performance"});Ze.setPixelRatio(1);Ze.outputColorSpace=tr;Ze.autoClear=!1;var Ai=new Ds,U_=Uu(),Un=f0(U_),ro=[];function U0(n){let t=Un.uniforms;if(!ro[n]){t.uNLP.value=0,t.uLP.value=Array.from({length:64},()=>new ln),t.uLPGrp.value=new Float32Array(64),t.uPondC.value=new Bt;let i=n?T0(Un):S0(Un);ro[n]={model:i,lights:t.uLP.value,groups:t.uLPGrp.value,count:t.uNLP.value,grid:i0(t),pond:t.uPondC.value,ready:!1},t.uRamps.value.dispose(),t.uRamps.value=Uu()}let e=ro[n];return t.uTreeSnow.value=x.snowrim,t.uCamp.value=n,t.uNLP.value=e.count,t.uLP.value=e.lights,t.uLPGrp.value=e.groups,t.uGrid.value=e.grid,t.uPondC.value=e.pond,e.model}var We=U0(H.scene);function $c(n){let t=Number(n)===1?1:0;if(t===H.scene)return;Ai.remove(We.root),H.scene=t,We=U0(t),We.setPopulation(H),Ai.add(We.root),ro[t].ready||(We.warmup(Gi,13.5),ro[t].ready=!0);let e=t?Vc:gr.village;if(Object.assign(H,{yawU:e.yaw,elevU:e.elev,zoom:e.zoom,panX:e.panX,panY:e.panY}),un.active=!1,Ti=ed=0,jc=-999,B0(),mr.restart(),!ai){G0(),vi();let i=new URL(location.href);i.searchParams.set("scene",t?"camp":"village");for(let s of["view","yaw","zoom","panx","pany","elev"])i.searchParams.delete(s);history.replaceState(null,"",i)}}var is=H.quality,Pn=Uc[is];navigator.getBattery&&navigator.getBattery().then(n=>{let t=()=>{ld=!n.charging,mr.reset()};n.addEventListener("chargingchange",t),t()}).catch(()=>{});We.setPopulation(H);function F0(n,t){H[n]=Wu(n,t),We.setPopulation(H),!ai&&(document.getElementById("u_"+n).value=H[n],document.getElementById("v_"+n).textContent=H[n])}Ai.add(We.root);var ju=p0(),va=m0(),C0=Pn.shadow,Qc=new _n(C0,C0,{minFilter:cn,magFilter:cn,depthBuffer:!0,type:Cn}),th=Qc.clone();th.setSize(Math.min(1024,Pn.shadow),Math.min(1024,Pn.shadow));Un.uniforms.uMovingShadow.value=th.texture;Un.uniforms.uTaps.value=Pn.taps;var Vi=new Xr(-410,410,410,-410,40,1280);Vi.up.set(0,0,1);var Wc=new X(-10,10,14);function O0(){let n=Un.uniforms.uL1.value;Vi.position.set(Wc.x+n.x*620,Wc.y+n.y*620,Wc.z+n.z*620),Vi.lookAt(Wc),Vi.updateMatrixWorld(!0),Vi.updateProjectionMatrix(),Un.uniforms.uShadowVP.value.multiplyMatrices(Vi.projectionMatrix,Vi.matrixWorldInverse),Un.uniforms.uShadowTex.value=Qc.texture}O0();var fn=new Vn(40,16/9,10,5400);fn.up.set(0,0,1);fn.layers.enable(1);var oi=2,Hn=2,ws,ya,Ma=new _n(1,1,{type:Ln,depthBuffer:!1,generateMipmaps:!0,minFilter:Oi}),P0=new rn({uniforms:{source:{value:null}},vertexShader:zc,depthTest:!1,depthWrite:!1,fragmentShader:`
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
    }`}),Qu=new _n(1,1,{depthBuffer:!1,type:Ln}),Mn=new rn({uniforms:{uBlur:{value:Pn.blur},tC:{value:null},tLights:{value:Ma.texture},tI:{value:null},res:{value:new Bt},uTime:{value:0},uDay:{value:0},uDusk:{value:0},uDawn:{value:0},uHoverObj:{value:0},uGlow:{value:1},uPan:{value:0},uHor:{value:.56},uForest:{value:0},uAurora:{value:1},uEvents:{value:1},uOutline:{value:.55},uExposure:{value:.92},uContrast:{value:1.08},uSkyGain:{value:.88},tDepth:{value:null},tSoft:{value:null},uNear:{value:10},uFar:{value:5400},uFocus:{value:700},uDof:{value:0}},vertexShader:zc,fragmentShader:x0,depthTest:!1,depthWrite:!1}),F_=new rn({uniforms:{res:Mn.uniforms.res,uBlur:Mn.uniforms.uBlur,tLights:{value:Ma.texture}},depthTest:!1,depthWrite:!1,vertexShader:zc,fragmentShader:`
    uniform sampler2D tLights;
    uniform vec2 res;
    uniform int uBlur;
    varying vec2 vUv;
    ${qu}
    void main(){gl_FragColor=vec4(halo(vUv,1./res),1.);}
  `}),so=new Ae(new di(2,2),Mn);so.frustumCulled=!1;var Yc=new Ds;Yc.add(so);var Ju=new gs,td=e0(Ze);function eh(){let n=window.innerHeight,t=window.innerWidth,e=window.devicePixelRatio||1,i=Math.round(t*e),s=Math.round(n*e),r=Math.max(1,Math.floor(Math.min(i/960,s/540))),o=H.px||(is===0&&s>=720?Math.max(r,Math.ceil(s/480)):r),a=o>1;oi=Math.max(16,Math.ceil(i/o)),Hn=Math.max(16,Math.ceil(s/o)),Gn.classList.toggle("pixelated",a),Ze.setSize(oi,Hn,!1),Gn.style.width=oi*o/e+"px",Gn.style.height=Hn*o/e+"px",Ma.setSize(Math.ceil(oi/2),Math.ceil(Hn/2));let l=is===2?2:4;if(Qu.setSize(Math.ceil(oi/l),Math.ceil(Hn/l)),td.resize(oi,Hn,is<2?4:2),ws?.width===oi&&ws.height===Hn)return;ws?.dispose(),ya?.dispose();let c=a?cn:vn;ws=new _n(oi,Hn,{minFilter:c,magFilter:c,depthBuffer:!0,depthTexture:new Fi(oi,Hn),type:Ln}),ya=ai?null:new _n(oi,Hn,{minFilter:cn,magFilter:cn,depthBuffer:!0,type:Cn}),Mn.uniforms.res.value.set(oi,Hn),Mn.uniforms.uOutline.value=0,B0()}function B0(){let n=Math.max(.85,Hn/480);for(let t of[We.snow,We.smoke,We.bursts.points])t.material.uniforms.uSz&&(t.material.uniforms.uSz.value=n)}window.addEventListener("resize",eh);eh();var $u=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];function O_(n){let t=Math.min(1,Math.max(0,ce(5.8,8.2,n)-ce(16.6,19.2,n))),e=Math.max(0,1-Math.abs(n-18)/1.55),i=Math.max(0,1-Math.abs(n-6.7)/1.35);return{day:t,dusk:Math.min(1,e),dawn:Math.min(1,i)}}function k0(n){let t=(Math.floor(n)%24+24)%24,e=Math.floor((n-Math.floor(n))*60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")}var Sa=R0(!ai);Sa.pause(document.hidden);Sa.set(H.music,H.volume);function Zc(n,t){H[n]=n==="volume"?Number(t):!!t,ai||(document.getElementById("u_music").checked=H.music,document.getElementById("u_volume").value=H.volume,document.getElementById("v_volume").textContent=H.volume+"%"),Sa.set(H.music,H.volume)}var Jc=null,cd=()=>{if(!Jc&&H.sound)try{Jc=new(window.AudioContext||window.webkitAudioContext)}catch{}return Jc};function Ei(n,t=1,e="sine",i=.12,s=0,r=0){let o=cd();if(!o||!H.sound)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime+s;a.type=e,a.frequency.setValueAtTime(n,c),r&&a.frequency.exponentialRampToValueAtTime(n*r,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+t),a.connect(l).connect(o.destination),a.start(c),a.stop(c+t+.05)}var Hi={bell(){[[196,1],[196*2.4,.55],[196*3.1,.32],[196*4.3,.18],[98,.62]].forEach(([n,t])=>Ei(n,3.6,"sine",.14*t))},chime(){[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((n,t)=>Ei(n,1,"triangle",.085,t*.075))},boing(){Ei(210,.36,"sine",.16,0,3.1),Ei(420,.25,"triangle",.08,.06,1.6)},bark(){Ei(430,.09,"square",.06,0,.54),Ei(390,.11,"square",.06,.13,.48)},hello(){Ei(660,.12,"triangle",.09),Ei(880,.18,"triangle",.09,.1)},skate(){[1046.5,1318.5,1567.98].forEach((n,t)=>Ei(n,.45,"sine",.07,t*.06))},click(){Ei(920,.05,"triangle",.06)},ding(){Ei(1568,.72,"sine",.09),Ei(2093,.52,"sine",.055,.04)},wind(){let n=cd();if(!n||!H.sound)return;let t=Math.floor(n.sampleRate*1.7),e=n.createBuffer(1,t,n.sampleRate),i=e.getChannelData(0);for(let a=0;a<t;a++)i[a]=(Math.random()*2-1)*Math.sin(a/t*Math.PI);let s=n.createBufferSource();s.buffer=e;let r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=480;let o=n.createGain();o.gain.value=.15,s.connect(r).connect(o).connect(n.destination),s.start()}},gn={x:0,y:0,down:!1,moved:0,inside:!1,dirty:!1},Ti=0,ed=0,I0=0,Xc=new Uint8Array(4),hd=new Set(["church","snowman","tree","house","stall","person","skater","dog","cat","lamp","gifts","pine","bench","barrel","festoon","pond"]);function z0(){let n=Ze.getRenderTarget();fn.layers.set(0),Ai.overrideMaterial=ju,Ze.setRenderTarget(ya),Ze.setClearColor(0,1),Ze.clear(),Ze.render(Ai,fn),Ai.overrideMaterial=null,fn.layers.enable(1),Ze.setRenderTarget(n)}function H0(n,t){Ti||z0();let e=Math.floor(n/Gn.getBoundingClientRect().width*oi),i=Hn-1-Math.floor(t/Gn.getBoundingClientRect().height*Hn);if(e<0||i<0||e>=oi||i>=Hn)return 0;Ze.readRenderTargetPixels(ya,e,i,1,1,Xc);let s=Xc[0]*65536+Xc[1]*256+Xc[2];return Tp(s)}var Qe={off:new Set,party:0,stallFlash:0,bell:0,lampOff:!1,gust:0},ss=document.getElementById("hint"),B_=ss.textContent;function G0(){ss.textContent=H.scene?"Drag to orbit \xB7 Scroll to zoom \xB7 Click a camper to say hello":B_}G0();var nd=0;function xi(n,t=2600){ss.textContent=n,ss.classList.add("active"),nd=performance.now()+t,clearTimeout(xi.t),xi.t=setTimeout(()=>{ss.classList.remove("active")},t)}function k_(n){if(!n||!hd.has(n.kind))return null;let t=n.kind;return t==="church"?"St. Nicholas Church \xB7 Click to ring bell":t==="snowman"?"Festive Snowman \xB7 Click to hop":t==="tree"||t==="gifts"?"Grand Christmas Tree \xB7 Click for holiday sparkle":t==="house"?`${n.label||"Village House"} \xB7 Click to toggle lights`:t==="stall"?`${n.label||"Market Stall"} \xB7 Click to visit`:t==="lamp"||t==="festoon"?`${n.label||"Lanterns"} \xB7 Click to toggle glow`:t==="skater"?"Ice Skater \xB7 Click for a spin":t==="person"?(H.scene?"Camper":"Villager")+" \xB7 Click to say hello":t==="cat"||t==="dog"?n.label+" \xB7 Click to play":`${n.label||"Winter Village"} \xB7 Click to stir the snow`}function z_(n,t){if(!n){Qe.gust=3.5,Hi.wind(),xi("A crisp winter gust sweeps across the snow\u2026");return}let e=n.kind,i=n.pos;if(e==="church")Qe.bell=3.8,Hi.bell(),We.bursts.spawn(...We.landmarks.church,32),xi("The church bell rings out across the valley.");else if(e==="snowman")We.reactions.snowHop=1.1,Hi.boing(),We.bursts.spawn(...We.landmarks.snowman,24,[[.85,.95,1],[1,.92,.55]]),xi("Boing! The snowman hops with joy.");else if(e==="tree"||e==="gifts")Qe.party=5.5,Hi.chime(),We.bursts.spawn(...We.landmarks.tree,44,[[1,.88,.32],[1,.45,.35],[.62,.88,1]]),xi("The Christmas tree shimmers in festive magic!");else if(e==="house"){let s=n.gi;Qe.off.has(s)?Qe.off.delete(s):Qe.off.add(s),Hi.click(),xi(`${n.label||"House"}: ${Qe.off.has(s)?"lights dimmed.":"warm lights glowing."}`)}else if(e==="stall")Qe.stallFlash=1.8,Hi.ding(),i&&We.bursts.spawn(i[0],i[1],i[2]+8,22),xi(n.msg||"Fresh gingerbread & hot spiced cocoa!");else if(e==="lamp"||e==="festoon")Qe.lampOff=!Qe.lampOff,Hi.click(),xi(Qe.lampOff?"Village lanterns dimmed.":"Village lanterns illuminated.");else if(e==="person"||e==="skater"){let s=We.actorMap.get(t);s&&(s.react(),We.bursts.spawn(...s.pos(),18,[[1,.92,.52],[.85,.96,1]])),e==="skater"?(Hi.skate(),xi("A graceful spin on the ice!")):(Hi.hello(),xi("Merry Christmas!"))}else e==="dog"||e==="cat"?(We.actorMap.get(t)?.react(),e==="dog"&&Hi.bark(),xi(e==="dog"?"Woof!":"A playful pounce!")):(Qe.gust=3.5,Hi.wind(),xi("A flurry of snowflakes dances in the breeze\u2026"))}ai||(Gn.addEventListener("pointerdown",n=>{gn.down=!0,gn.moved=0,gn.x=n.clientX,gn.y=n.clientY,un.active=!1,Gn.style.cursor="grabbing",Gn.setPointerCapture(n.pointerId),cd(),Jc?.resume?.()}),Gn.addEventListener("pointermove",n=>{if(gn.down){let t=n.clientX-gn.x,e=n.clientY-gn.y;gn.moved+=Math.abs(t)+Math.abs(e),H.yawU-=t*.0045,H.elevU=Math.min(30*Yn,Math.max(-7*Yn,H.elevU+e*.0035)),H.lastInt=performance.now()/1e3}gn.x=n.clientX,gn.y=n.clientY,gn.inside=!0,gn.dirty=!0}),Gn.addEventListener("pointerup",n=>{if(gn.down=!1,Gn.style.cursor=Ti?"pointer":"grab",gn.moved<5){let t=H0(n.clientX,n.clientY),e=Ec.get(t);z_(e&&hd.has(e.kind)?e:null,t)}}),Gn.addEventListener("pointerleave",()=>{gn.inside=!1,gn.dirty=!1,Ti=0}),Gn.addEventListener("wheel",n=>{n.preventDefault(),un.active=!1,H.zoom=Math.min(2.1,Math.max(.14,H.zoom*Math.exp(n.deltaY*.0011))),H.lastInt=performance.now()/1e3},{passive:!1}),Gn.addEventListener("dblclick",V0));var ba=[["rotation","Rotation",-180,180,"\xB0",0],["tilt","Tilt",-10,30,"\xB0",0],["magnification","Zoom",50,250,"%",100],["horizontal","Pan across",-140,140,"",0],["vertical","Pan along",-140,140,"",0]];function V0(){for(let[n,,,,,t]of ba)H[n]=t;H.autoSpeed=100,document.getElementById("u_speed").value=100,document.getElementById("v_speed").textContent="100%",nh("village")}function id(n){let t=H.px;H.px=Math.min(6,Math.max(0,Math.round(Number(n)||0))),ai||(document.getElementById("u_px").value=H.px,document.getElementById("v_px").textContent=H.px?H.px+"\xD7":"Auto"),t!==H.px&&eh()}function nh(n){let t=H.scene?Vc:gr[n];t&&(un.yaw=t.yaw,un.elev=t.elev,un.zoom=t.zoom,un.panX=t.panX,un.panY=t.panY,un.active=!0,H.lastInt=performance.now()/1e3,vi())}var Kc=document.getElementById("hud-wrap"),sd=document.getElementById("ui"),W0=document.getElementById("ui-toggle"),L0=document.getElementById("ui-clock");function oo(n){H.uiOpen=n,W0.setAttribute("aria-expanded",String(n)),sd.classList.toggle("collapsed",!n)}var H_={exposure:92,contrast:108,keyLight:88,ambLight:82,shadows:105,winLight:100,lampLight:100,poolLight:95,glow:82,skyLight:88},Ku=[["exposure","Exposure",30,180,2],["contrast","Contrast",50,160,2],["keyLight","Sun / Moon",0,200,5],["ambLight","Ambient Fill",0,200,5],["shadows","Shadow Depth",0,150,5],["winLight","Windows / tents",0,200,5],["lampLight","Lamps & bulbs",0,200,5],["poolLight","Light Spill",0,200,5],["glow","Bloom Halo",0,200,5],["skyLight","Sky & Haze",20,200,5]];function D0(){return H.dof?H.dof+"%":"Off"}function G_(){sd.innerHTML=`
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
    <label class="row">Soft focus<span class="slider-wrap"><input id="u_dof" type="range" min="0" max="100" step="5" value="${H.dof}"><span class="val" id="v_dof">${D0()}</span></span></label>

    <div id="effective" aria-live="polite"></div>
    <div class="toggles">
      <label class="tog"><input id="u_auto" type="checkbox"> Slow sway</label>
      <label class="tog"><input id="u_aurora" type="checkbox"> Aurora</label>
    </div>
    <div id="lifeTitle" class="sec-title">Village life</div>
    <label class="row" id="campCount">Campers<span class="slider-wrap"><input id="u_campers" type="range" min="0" max="9"><span class="val" id="v_campers"></span></span></label>
    <label class="row">Camp dog<span class="slider-wrap"><input id="u_campDog" type="range" min="0" max="1"><span class="val" id="v_campDog"></span></span></label>
    <label class="row">Squirrels<span class="slider-wrap"><input id="u_squirrels" type="range" min="0" max="3"><span class="val" id="v_squirrels"></span></span></label>
    ${Object.entries(da).map(([t,[,e]])=>`<label class="row"><span>${t[0].toUpperCase()+t.slice(1)}</span><span class="slider-wrap">
      <input id="u_${t}" type="range" min="0" max="${e}" value="${H[t]}">
      <span class="val" id="v_${t}">${H[t]}</span></span></label>`).join("")}

    <div class="row">
      <span>Snow</span>
      <div class="slider-wrap">
        <input id="u_snow" type="range" min="0" max="1100" step="1" value="${H.snow}">
        <span class="val" id="v_snow">${H.snow}%</span>
      </div>
    </div>

    <label class="row">Snow on ground<span class="slider-wrap"><input id="u_cover" type="range" min="0" max="200" step="10" value="${H.snowCover}"><span class="val" id="v_cover">${H.snowCover}%</span></span></label>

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
    ${ba.map(([t,e,i,s])=>`<label class="row">${e}<span class="slider-wrap"><input id="u_${t}" type="range" min="${i}" max="${s}" step="1"><span class="val" id="v_${t}"></span></span></label>`).join("")}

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
        <span class="val" id="v_hour">${k0(H.hour)}</span>
      </div>
    </div>

    <details><summary>Lighting &amp; tone</summary>
    <div class="sec-head">
      <button class="mini-btn" id="u_lreset" type="button" title="Reset lighting sliders">Reset</button>
    </div>
    ${Ku.map(([t,e,i,s,r])=>`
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
    </div>`;let n=t=>document.getElementById(t);n("villageScene").onclick=()=>$c(0),n("campScene").onclick=()=>$c(1);for(let t of["campers","campDog","squirrels"])n("u_"+t).oninput=e=>q0(t,e.target.value);id(H.px),n("resetCam").onclick=V0;for(let[t]of ba)n("u_"+t).oninput=e=>{H[t]=+e.target.value,vi()};for(let t of["basic","advanced"])n(t+"Tab").onclick=()=>{for(let e of["basic","advanced"])n(e).hidden=e!==t,n(e+"Tab").setAttribute("aria-pressed",String(e===t));sd.scrollTop=0};n("u_speed").oninput=t=>{H.autoSpeed=+t.target.value,n("v_speed").textContent=H.autoSpeed+"%"},n("u_cycle").checked=H.cycle,n("u_aurora").checked=H.aurora,n("u_auto").checked=H.auto,Zc("music",H.music),n("u_music").onchange=t=>Zc("music",t.target.checked),n("u_volume").oninput=t=>Zc("volume",t.target.value),n("u_snd").checked=H.sound;for(let t of["quality","fps","adaptive","batterySaver"])n("u_"+t).oninput=e=>{X0(t,e.target.type==="checkbox"?e.target.checked:+e.target.value),vi()};n("u_px").oninput=t=>id(t.target.value),n("u_dof").oninput=t=>{H.dof=+t.target.value,n("v_dof").textContent=D0()},n("u_events").oninput=t=>{H.events=+t.target.value,n("v_events").textContent=H.events};for(let t of Object.keys(da))n("u_"+t).oninput=e=>F0(t,e.target.value);n("u_snow").oninput=t=>{H.snow=+t.target.value,n("v_snow").textContent=H.snow+"%"},n("u_cover").oninput=t=>{H.snowCover=+t.target.value,n("v_cover").textContent=H.snowCover+"%"},n("u_wind").oninput=t=>{H.wind=+t.target.value,n("v_wind").textContent=H.wind+"%"};for(let[t]of Ku)n("u_"+t).oninput=e=>{H[t]=+e.target.value,n("v_"+t).textContent=H[t]+"%"};n("u_lreset").onclick=()=>{Object.assign(H,H_);for(let[t]of Ku)n("u_"+t).value=String(H[t]),n("v_"+t).textContent=H[t]+"%"},n("u_hour").oninput=t=>{H.hour=+t.target.value,H.cycle=!1,H.realTime=!1,vi()},n("u_cycle").onchange=t=>{H.cycle=t.target.checked,H.cycle&&(H.realTime=!1),vi()},n("u_aurora").onchange=t=>{H.aurora=t.target.checked},n("u_auto").onchange=t=>{H.auto=t.target.checked},n("u_snd").onchange=t=>{H.sound=t.target.checked},n("u_tchips").addEventListener("click",t=>{let e=t.target.closest("button[data-t]");if(!e)return;let i=e.dataset.t;i==="live"?(H.realTime=!0,H.cycle=!1):(H.realTime=!1,H.cycle=!1,H.hour=+i),vi()}),W0.addEventListener("click",()=>oo(!H.uiOpen)),oo(H.uiOpen),vi()}function X0(n,t){n==="quality"?H.quality=Hu(t):n==="fps"?H.fps=Math.min(60,Math.max(15,Number(t)||60)):H[n]=t===!0||t===1||t==="1"||t==="true",mr.reset()}function q0(n,t){H[n]=Math.min({campers:9,campDog:1,squirrels:3}[n],Math.max(0,Math.round(Number(t)||0))),We.setPopulation(H),vi()}function vi(){if(ai)return;let n=r=>document.getElementById(r);n("villageScene").setAttribute("aria-pressed",String(!H.scene)),n("campScene").setAttribute("aria-pressed",String(!!H.scene)),n("u_cover").closest("label").style.display=H.scene?"none":"flex",n("lifeTitle").textContent=H.scene?"Camp life":"Village life";for(let r of["people","cats","dogs"])n("u_"+r).closest("label").style.display=H.scene?"none":"flex";for(let r of["campers","campDog","squirrels"]){let o=n("u_"+r);o.closest("label").style.display=H.scene?"flex":"none",o.value=H[r],n("v_"+r).textContent=H[r]}for(let r of["quality","fps"]){let o=document.getElementById("u_"+r);o.value=H[r];let a=r==="quality"?Uc[H.quality].name:H.fps;o.setAttribute("aria-valuetext",a),document.getElementById("v_"+r).textContent=a}for(let r of["adaptive","batterySaver"])document.getElementById("u_"+r).checked=H[r];document.getElementById("effective").textContent="Active \xB7 "+Pn.name+" \xB7 up to "+Math.min(H.fps,Pn.fps)+" FPS";for(let[r,,,,o]of ba)document.getElementById("u_"+r).value=H[r],document.getElementById("v_"+r).textContent=H[r]+o;let t=k0(H.hour);L0&&(L0.textContent=t);let e=document.getElementById("v_hour"),i=document.getElementById("u_hour"),s=document.getElementById("u_cycle");e&&(e.textContent=t),i&&document.activeElement!==i&&(i.value=String(H.hour.toFixed(1))),s&&(s.checked=H.cycle),document.querySelectorAll("#u_tchips .chip").forEach(r=>{let o=r.dataset.t,a=o==="live"?H.realTime:!H.realTime&&!H.cycle&&Math.abs(H.hour-+o)<.45;r.classList.toggle("active",a)})}ai||G_();Kc.style.display=H.ui?"flex":"none";H.ui||(ss.style.display="none");ai||window.addEventListener("keydown",n=>{if(n.repeat||n.altKey||n.ctrlKey||n.metaKey)return;let t=Object.keys(gr)[Number(n.key)-1];t&&nh(t),(n.code==="KeyH"||n.key==="h"||n.key==="H")&&(H.uiOpen?(oo(!1),Kc.style.display=H.ui?"flex":"none"):(Kc.style.display="flex",oo(!0)))});window.livelyPropertyListener=function(n,t){H.ui=!1,oo(!1),Kc.style.display="none",ss.style.display="none";let e=ba.find(i=>i[0]===n);if(e){H[n]=Math.min(e[3],Math.max(e[2],Number(t))),vi();return}if(n==="windows"||n==="lamps"){H[n==="windows"?"winLight":"lampLight"]=Number(t);return}switch(n){case"scene":$c(t);break;case"campers":case"campDog":case"squirrels":q0(n,t);break;case"view":Object.hasOwn(gr,t)&&nh(t);break;case"pixelSize":id(t);break;case"events":H.events=Number(t);break;case"people":case"cats":case"dogs":F0(n,t);break;case"snow":if(H.snow=Math.min(1100,Math.max(0,+t)),ai)break;document.getElementById("u_snow").value=H.snow,document.getElementById("v_snow").textContent=H.snow+"%";break;case"wind":H.wind=+t;break;case"hour":H.hour=+t;break;case"realTime":H.realTime=!!t;break;case"cycle":H.cycle=!!t;break;case"aurora":H.aurora=!!t;break;case"autoOrbit":H.auto=!!t;break;case"orbitSpeed":H.autoSpeed=+t;break;case"volume":case"music":Zc(n,t);break;case"sound":H.sound=!!t;break;case"quality":case"adaptive":case"batterySaver":case"fps":X0(n,t);break;case"glow":H.glow=+t;break;case"snowCover":H.snowCover=Math.min(200,Math.max(0,+t||0));break;case"softFocus":H.dof=Math.min(100,Math.max(0,+t||0));break}};var Gi=+(pe.get("t")??0),rd=0,_a=0,od=performance.now();We.warmup(Gi,13.5);ro[H.scene].ready=!0;var V_=new X(0,0,1),io=new X,N0=new X;function W_(n,t){if(un.active){let p=Math.min(1,t*5.2);H.yawU+=(un.yaw-H.yawU)*p,H.elevU+=(un.elev-H.elevU)*p,H.zoom+=(un.zoom-H.zoom)*p,H.panX+=(un.panX-H.panX)*p,H.panY+=(un.panY-H.panY)*p,Math.abs(un.yaw-H.yawU)<.001&&Math.abs(un.elev-H.elevU)<.001&&Math.abs(un.zoom-H.zoom)<.002&&Math.abs(un.panX-H.panX)<.2&&Math.abs(un.panY-H.panY)<.2&&(H.yawU=un.yaw,H.elevU=un.elev,H.zoom=un.zoom,H.panX=un.panX,H.panY=un.panY,un.active=!1)}let e=performance.now()/1e3-H.lastInt,i=Math.min(1,Math.max(0,(e-5)/7)),s=H.auto&&H.autoSpeed>0?i:0,r=H.autoSpeed/100,o=H.yawU+H.rotation*Yn+s*4.5*Yn*Math.sin(n*.08*r),a=Gs.clamp((17.5+H.tilt)*Yn+H.elevU+s*.8*Yn*Math.sin(n*.055*r+1),7*Yn,55*Yn);io.set(-14+H.panX+H.horizontal,10+H.panY+H.vertical,H.scene?23:42+7*Math.min(1,Math.max(0,(H.zoom-.2)/.3)));let l=695*Gs.clamp(H.zoom*100/H.magnification,.13,2.1);N0.set(0,-Math.cos(a),Math.sin(a)).applyAxisAngle(V_,o).multiplyScalar(l),fn.position.copy(io).add(N0),Mn.uniforms.uFocus.value=l;let c=(H.scene?no:ri)(fn.position.x,fn.position.y)+18;fn.position.z<c&&(fn.position.z=c),fn.aspect=oi/Hn,fn.fov=Math.max(40,2*Math.atan(Math.tan(20*Yn)*Math.min(1.45,16/9/fn.aspect))/Yn),fn.updateProjectionMatrix(),fn.lookAt(io),fn.updateMatrixWorld(!0),We.snow.material.uniforms.uDrift.value.set(-o*.64-H.panX*.0035,(a-.3)*.95-H.panY*.002,-Math.log(H.zoom)),Un.uniforms.uCamPos.value.copy(fn.position),Mn.uniforms.uPan.value=o*460/Math.max(.45,H.zoom);let u=Math.atan2(fn.position.z-io.z,Math.hypot(fn.position.x-io.x,fn.position.y-io.y));Mn.uniforms.uForest.value=H.scene,Mn.uniforms.uHor.value=Math.min(.76,Math.max(.3,.59-(u-17.5*Yn)*.92))}var ns=Un.uniforms.uFlick.value;function X_(n,t){if(H.realTime){let E=new Date;H.hour=E.getHours()+E.getMinutes()/60+E.getSeconds()/3600}else H.cycle&&(H.hour=(H.hour+t*.35)%24);let{day:e,dusk:i,dawn:s}=O_(H.hour),r=Un.uniforms,o=Mn.uniforms;r.uDay.value=e,r.uDusk.value=Math.max(i,s*.75),r.uDawn.value=s,o.uDay.value=e,o.uDusk.value=i,o.uDawn.value=s,o.uGlow.value=H.glow/100*(1-e*.62),o.uEvents.value=H.events,o.uAurora.value=H.aurora?1:0,o.uExposure.value=H.exposure/100*(1-.09*i-.03*e),o.uContrast.value=H.contrast/100;let a=H.skyLight/100;o.uSkyGain.value=a,r.uSkyGain.value=a,r.uShadowStr.value=H.shadows/100,r.uPoolGain.value=H.poolLight/100,r.uWinEmis.value=H.winLight/100,r.uLampEmis.value=H.lampLight/100;let l=-.65+e*.35;r.uL1.value.set(l,-.45,.7+e*.12).normalize();let c=H.ambLight/100,u=H.keyLight/100,p=$u([.14,.18,.32],[.29,.37,.57],e),d=$u([.42,.51,.74],[.77,.69,.56],e),f=$u([.15,.11,.08],[.18,.17,.18],e),h=1-i*.48,_=1-i*.12;r.uAmb.value.set((p[0]*h+s*.06)*c,(p[1]*h+s*.03)*c,(p[2]*h+i*.05)*c),r.uC1.value.set((d[0]+i*.34)*_*u,(d[1]-i*.09)*_*u,(d[2]-i*.24)*_*u),r.uC2.value.set((f[0]+i*.24)*c,(f[1]+i*.1)*c,f[2]*c);for(let E=1;E<16;E++)ns[E]=1;let m=.94+.06*Math.sin(n*2.1);for(let E=1;E<=5;E++){let w=Qe.off.has(E);ns[E]=w?.16:m*(.96+.06*Math.sin(n*(1.3+E*.37)+E*2.2))*((Math.floor(n*3)*7+E*13)%97===0?.86:1)}ns[6]=.88+.12*Math.sin(n*3.1),ns[7]=.88+.12*Math.sin(n*2.6+1)+(Qe.stallFlash>0?.32*Math.sin(n*20):0);let g=Qe.party>0,b=g?14:2.3;ns[9]=.76+.24*(.5+.5*Math.sin(n*b)),ns[10]=.76+.24*(.5+.5*Math.sin(n*b+Math.PI)),ns[11]=.88+.14*Math.sin(n*(g?13:1.7)),ns[12]=Qe.lampOff?.12:.94+.06*Math.sin(n*3.6),ns[13]=Qe.bell>0?.74+.52*Math.abs(Math.sin(n*9.5)):1,ns[14]=Qe.lampOff?.15:.88+.12*Math.sin(n*2.9+.7),Qe.party=Math.max(0,Qe.party-t),Qe.stallFlash=Math.max(0,Qe.stallFlash-t),Qe.bell=Math.max(0,Qe.bell-t),Qe.gust=Math.max(0,Qe.gust-t),(rd&15)===0&&(H.cycle||H.realTime)&&vi()}var jc=-999;function q_(){let n=Math.min(H.fps||60,ud,Pn.fps);return{active:is,name:Pn.name,target:n,battery:ld,shadow:Pn.shadow}}function Y_(n){is=n,Pn=Uc[n];let t=Pn.shadow,e=Math.min(1024,t);Qc.setSize(t,t),th.setSize(e,e),Un.uniforms.uTaps.value=Pn.taps,Mn.uniforms.uBlur.value=Pn.blur,jc=-999,eh(),vi()}var ud=60,qc=!1,ad;function ih(n=qc){qc=n,Sa.pause(qc||document.hidden),cancelAnimationFrame(ad),od=performance.now(),_a=0,mr.restart(),!qc&&!document.hidden&&(ad=requestAnimationFrame(Y0))}document.addEventListener("visibilitychange",()=>ih());window.wallpaperPropertyListener={applyUserProperties(n){for(let[t,e]of Object.entries(n))window.livelyPropertyListener(t,e.value)},applyGeneralProperties(n){n.fps>0&&(ud=n.fps)},setPaused:ih};window.livelyWallpaperPlaybackChanged=n=>ih((typeof n=="string"?JSON.parse(n):n).IsPaused);function Y0(n){ad=requestAnimationFrame(Y0);let t=Math.min(H.quality,H.batterySaver&&ld?1:3),e=H.adaptive?Math.min(t,mr.limit):t;e!==is&&(Y_(e),_a=0,mr.restart());let i=Math.max(1,Math.min(H.fps||60,ud,Pn.fps)),s=1e3/i;if(n+.8<_a)return;_a+=s*Math.max(1,Math.floor((n+.8-_a)/s)+1),H.adaptive&&mr.sample(n,i,is);let r=Math.min(.1,Math.max(.001,(n-od)/1e3));od=n,Gi+=r,X_(Gi,r);let o=Qe.gust>0?Math.sin(Math.min(1,Qe.gust/3.5)*Math.PI):0,a=H.wind/100,l=(.45+.55*a)*(1+o*2.2),c=We.snow.material.uniforms,u=(4+o*24+Math.sin(Gi*.14)*2)*a;We.smoke.material.uniforms.uWind.value.set(u,1.5*a),c.uWind.value.x+=r*u,c.uWind.value.y+=r*(1.5+o*6)*a,We.smoke.material.uniforms.uDay.value=Un.uniforms.uDay.value,We.snow.geometry.setDrawRange(0,Math.round(Math.max(0,Math.min(1100,H.snow))*39.825)),c.uDay.value=Un.uniforms.uDay.value,We.setSnow?.(H.snowCover/100,is),We.update(Gi,r,H.hour,Qe.bell),Un.uniforms.uTime.value=Gi,Un.uniforms.uWindSway.value=l,ju.uniforms.uTime.value=Gi,ju.uniforms.uWindSway.value=l,va.uniforms.uTime.value=Gi,va.uniforms.uWindSway.value=l,W_(Gi,r),We.detail(fn,Pn);let p=Un.uniforms.uL1.value.x,d=Math.abs(p-jc)>.004;if((d||rd%(is>=2?3:2)===0)&&(Ai.overrideMaterial=va,Ze.setClearColor(16777215,1),d&&(jc=p,O0(),Vi.layers.set(2),va.uniforms.uWindSway.value=0,Ze.setRenderTarget(Qc),Ze.clear(),Ze.render(Ai,Vi),va.uniforms.uWindSway.value=l),Vi.layers.set(3),Ze.setRenderTarget(th),Ze.clear(),Ze.render(Ai,Vi)),Ai.overrideMaterial=null,fn.layers.enable(0),fn.layers.enable(1),Ze.setRenderTarget(ws),Ze.setClearColor(0,0),Ze.clear(!0,!0,!1),Ze.render(Ai,fn),Ti&&z0(),!ai&&gn.inside&&!gn.down&&gn.dirty&&n-I0>110){gn.dirty=!1,I0=n;let h=H0(gn.x,gn.y),_=Ec.get(h);if(Ti=h>=16&&_&&hd.has(_.kind)?h:0,Gn.style.cursor=Ti?"pointer":"grab",Ti!==ed)if(ed=Ti,Ti&&performance.now()>nd){let m=k_(_);m&&(ss.textContent=m,ss.classList.add("active"))}else!Ti&&performance.now()>nd&&ss.classList.remove("active")}H.glow>0&&(P0.uniforms.source.value=ws.texture,so.material=P0,Ze.setRenderTarget(Ma),Ze.render(Yc,Ju),Pn.blur<3&&(so.material=F_,Ze.setRenderTarget(Qu),Ze.render(Yc,Ju)),Mn.uniforms.tLights.value=Pn.blur<3?Qu.texture:Ma.texture,so.material=Mn);let f=H.dof/100;f>0&&(td.run(ws.texture),Mn.uniforms.tSoft.value=td.texture,Mn.uniforms.tDepth.value=ws.depthTexture,so.material=Mn),Mn.uniforms.uDof.value=f,Mn.uniforms.tC.value=ws.texture,Mn.uniforms.tI.value=ya?.texture??null,Mn.uniforms.uTime.value=Gi,Mn.uniforms.uHoverObj.value=Ti,Ze.setRenderTarget(null),Ze.setClearColor(0,1),Ze.clear(),Ze.render(Yc,Ju),rd++}ih(!1);window.__app={performanceState:q_,soundtrack:Sa,S:H,get world(){return We},chooseScene:$c,scene:Ai,cam:fn,renderer:Ze,hs:Qe,goView:nh,syncUI:vi,setPanelOpen:oo};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
