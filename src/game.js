(()=>{if(window.__NOGL)return;var rc_sc=0,rc_dirty=0,rc_goN=0,rc_doneN=0,rc_sfen="",rc_s0f="",rc_L=new Map(),rc_last=performance.now(),rc_im="",rc_dq={s:"",t:0},rc_shT=0,rc_boot=performance.now(),rc_ht=0,rc_stat={resyncs:0,snaps:0,dupTaps:0,staleAI:0,ticks:0};var d0=Object.defineProperty;var p0=(i,e,t)=>e in i?d0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Zt=(i,e,t)=>p0(i,typeof e!="symbol"?e+"":e,t);var kp=0,Iu=1,zp=2;var fr=1,Hp=2,_o=3,Hi=0,wn=1,ui=2,dr=0,xo=1,Pu=2,Lu=3,Nu=4,Gp=5;var pr=100,Vp=101,Wp=102,Xp=103,qp=104,Yp=200,$p=201,Zp=202,Kp=203,Du=204,Uu=205,Jp=206,jp=207,Qp=208,em=209,tm=210,nm=211,im=212,sm=213,rm=214,ql=0,Yl=1,$l=2,Kr=3,Zl=4,Kl=5,Jr=6,Jl=7,Mc=0,om=1,am=2,Gi=0,Ou=1,Fu=2,Bu=3,La=4,ku=5,zu=6,Hu=7,du="attached",lm="detached",Gu=300,mr=301,vo=302,yo=303,bc=304,hi=1e3,Wn=1001,jr=1002,rn=1003,wc=1004;var gr=1005;var $t=1006,So=1007;var ni=1008;var $n=1009,Vu=1010,Wu=1011,Mo=1012,Ec=1013,wi=1014,En=1015,Tn=1016,Tc=1017,Ac=1018,_r=1020,Xu=35902,qu=35899,Yu=1021,$u=1022,ln=1023,rs=1026,ps=1027,ms=1028,Rc=1029,Zn=1030,Cc=1031;var Ic=1033,Na=33776,Da=33777,Ua=33778,Oa=33779,Pc=35840,Lc=35841,Nc=35842,Dc=35843,Uc=36196,Oc=37492,Fc=37496,Bc=37488,kc=37489,Fa=37490,zc=37491,Hc=37808,Gc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,$c=37815,Zc=37816,Kc=37817,Jc=37818,jc=37819,Qc=37820,eh=37821,th=36492,nh=36494,ih=36495,sh=36283,rh=36284,Ba=36285,oh=36286;var er=2300,tr=2301,Wl=2302,pu=2303,mu=2400,gu=2401,_u=2402,cm=2500;var Zu=0,ka=1,bo=2,hm=3200;var za=0,um=1,gs="",Kt="srgb",jt="srgb-linear",jo="linear",Ut="srgb";var Xl=7680;var fm=519,dm=512,pm=513,mm=514,Ku=515,gm=516,_m=517,Ju=518,ju=519,Qu=35044;var ef="300 es",ci=2e3,Qr=2001;function m0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xm(){let i=eo("canvas");return i.style.display="block",i}var Xd={},to=null;function Qo(...i){let e="THREE."+i.shift();to?to("log",e,...i):console.log(e,...i)}function vm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=vm(i);let e="THREE."+i.shift();if(to)to("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=vm(i);let e="THREE."+i.shift();if(to)to("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qs(...i){let e=i.join(" ");e in Xd||(Xd[e]=!0,Ze(...i))}function ym(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sm={[ql]:ql,[$l]:Jr,[Zl]:Zl,[Kr]:Kl,[Yl]:Yl,[Jr]:$l,[Jl]:Jl,[Kl]:Kr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,$o=Math.PI/180,nr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function tf(i,e){return(i%e+e)%e}function _0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function x0(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function v0(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function y0(i,e=1){return e-Math.abs(tf(i,e*2)-e)}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(qd=i);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(i){return i*$o}function R0(i){return i*nr}function C0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function I0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(i,e){if(e.constructor===Float32Array)return i;let t=ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rf(i,e){if(e.constructor===Float32Array)return i;let t=ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lh={DEG2RAD:$o,RAD2DEG:nr,generateUUID:Ei,clamp:yt,euclideanModulo:tf,mapLinear:_0,inverseLerp:x0,lerp:Zo,damp:v0,pingpong:y0,smoothstep:S0,smootherstep:M0,randInt:b0,randFloat:w0,randFloatSpread:E0,seededRandom:T0,degToRad:A0,radToDeg:R0,isPowerOfTwo:C0,ceilPowerOfTwo:I0,floorPowerOfTwo:nf,setQuaternionFromProperEuler:P0,normalize:rf,denormalize:sf},uf=class uf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uf.prototype.isVector2=!0;var Te=uf,kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(u!==b||l!==f||c!==p||h!==g){let _=l*f+c*p+h*g+u*b;_<0&&(f=-f,p=-p,g=-g,b=-b,_=-_);let x=1-a;if(_<.9995){let A=Math.acos(_),I=Math.sin(A);x=Math.sin(x*A)/I,a=Math.sin(a*A)/I,l=l*x+f*a,c=c*x+p*a,h=h*x+g*a,u=u*x+b*a}else{l=l*x+f*a,c=c*x+p*a,h=h*x+g*a,u=u*x+b*a;let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ff=class ff{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ff.prototype.isVector3=!0;var V=ff,zh=new V,Yd=new kn,df=class df{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],b=s[0],_=s[3],x=s[6],A=s[1],I=s[4],T=s[7],D=s[2],L=s[5],y=s[8];return r[0]=o*b+a*A+l*D,r[3]=o*_+a*I+l*L,r[6]=o*x+a*T+l*y,r[1]=c*b+h*A+u*D,r[4]=c*_+h*I+u*L,r[7]=c*x+h*T+u*y,r[2]=f*b+p*A+g*D,r[5]=f*_+p*I+g*L,r[8]=f*x+p*T+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};df.prototype.isMatrix3=!0;var dt=df,Hh=new dt,$d=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let i={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jt]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var wt=L0();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=eo("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N0=0,no=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var D0=0,Vh=new V,fn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=$t,o=ni,a=ln,l=$n,c=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ei(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Gu;fn.DEFAULT_ANISOTROPY=1;var pf=class pf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],b=l[2],_=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+_)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,T=(p+1)/2,D=(x+1)/2,L=(h+f)/4,y=(u+b)/4,C=(g+_)/4;return I>T&&I>D?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=L/n,r=y/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=L/s,r=C/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=y/r,s=C/r),this.set(n,s,r,t),this}let A=Math.sqrt((_-g)*(_-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(_-g)/A,this.y=(u-b)/A,this.z=(f-h)/A,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pf.prototype.isVector4=!0;var Bt=pf,Ql=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new no(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sc=class Sc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,g,b,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,b,_)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,b,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=p,x[7]=g,x[11]=b,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,b=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-b*c,t[9]=-a*l,t[2]=b-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,b=c*u;t[0]=f+b*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=b+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,b=c*u;t[0]=f-b*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=b-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,b=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=b-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,O0)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ms.crossVectors(n,Jn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ms.crossVectors(n,Jn)),Ms.normalize(),_l.crossVectors(Jn,Ms),s[0]=Ms.x,s[4]=_l.x,s[8]=Jn.x,s[1]=Ms.y,s[5]=_l.y,s[9]=Jn.y,s[2]=Ms.z,s[6]=_l.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],b=n[6],_=n[10],x=n[14],A=n[3],I=n[7],T=n[11],D=n[15],L=s[0],y=s[4],C=s[8],W=s[12],B=s[1],O=s[5],q=s[9],K=s[13],z=s[2],j=s[6],te=s[10],$=s[14],de=s[3],Z=s[7],le=s[11],ue=s[15];return r[0]=o*L+a*B+l*z+c*de,r[4]=o*y+a*O+l*j+c*Z,r[8]=o*C+a*q+l*te+c*le,r[12]=o*W+a*K+l*$+c*ue,r[1]=h*L+u*B+f*z+p*de,r[5]=h*y+u*O+f*j+p*Z,r[9]=h*C+u*q+f*te+p*le,r[13]=h*W+u*K+f*$+p*ue,r[2]=g*L+b*B+_*z+x*de,r[6]=g*y+b*O+_*j+x*Z,r[10]=g*C+b*q+_*te+x*le,r[14]=g*W+b*K+_*$+x*ue,r[3]=A*L+I*B+T*z+D*de,r[7]=A*y+I*O+T*j+D*Z,r[11]=A*C+I*q+T*te+D*le,r[15]=A*W+I*K+T*$+D*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],b=e[7],_=e[11],x=e[15],A=l*p-c*f,I=a*p-c*u,T=a*f-l*u,D=o*p-c*h,L=o*f-l*h,y=o*u-a*h;return t*(b*A-_*I+x*T)-n*(g*A-_*D+x*L)+s*(g*I-b*D+x*y)-r*(g*T-b*L+_*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],b=e[13],_=e[14],x=e[15],A=t*a-n*o,I=t*l-s*o,T=t*c-r*o,D=n*l-s*a,L=n*c-r*a,y=s*c-r*l,C=h*b-u*g,W=h*_-f*g,B=h*x-p*g,O=u*_-f*b,q=u*x-p*b,K=f*x-p*_,z=A*K-I*q+T*O+D*B-L*W+y*C;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/z;return e[0]=(a*K-l*q+c*O)*j,e[1]=(s*q-n*K-r*O)*j,e[2]=(b*y-_*L+x*D)*j,e[3]=(f*L-u*y-p*D)*j,e[4]=(l*B-o*K-c*W)*j,e[5]=(t*K-s*B+r*W)*j,e[6]=(_*T-g*y-x*I)*j,e[7]=(h*y-f*T+p*I)*j,e[8]=(o*q-a*B+c*C)*j,e[9]=(n*B-t*q-r*C)*j,e[10]=(g*L-b*T+x*A)*j,e[11]=(u*T-h*L-p*A)*j,e[12]=(a*W-o*O-l*C)*j,e[13]=(t*O-n*W+s*C)*j,e[14]=(b*I-g*D-_*A)*j,e[15]=(h*D-u*I+f*A)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,b=o*h,_=o*u,x=a*u,A=l*c,I=l*h,T=l*u,D=n.x,L=n.y,y=n.z;return s[0]=(1-(b+x))*D,s[1]=(p+T)*D,s[2]=(g-I)*D,s[3]=0,s[4]=(p-T)*L,s[5]=(1-(f+x))*L,s[6]=(_+A)*L,s[7]=0,s[8]=(g+I)*y,s[9]=(_-A)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Qr)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===ci)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Qr)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Sc.prototype.isMatrix4=!0;var ut=Sc,Or=new V,yi=new ut,U0=new V(0,0,0),O0=new V(1,1,1),Ms=new V,_l=new V,Jn=new V,Kd=new ut,Jd=new kn,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,jd=new V,Fr=new kn,Ji=new ut,xl=new V,Bo=new V,B0=new V,k0=new kn,Qd=new V(1,0,0),ep=new V(0,1,0),tp=new V(0,0,1),np={type:"added"},z0={type:"removed"},Br={type:"childadded",child:null},Wh={type:"childremoved",child:null},Vt=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Fi,n=new kn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new dt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(ep,e)}rotateZ(e){return this.rotateOnAxis(tp,e)}translateOnAxis(e,t){return jd.copy(e).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(ep,e)}translateZ(e){return this.translateOnAxis(tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xl.copy(e):xl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Bo,xl,this.up):Ji.lookAt(xl,Bo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(np),Br.child=e,this.dispatchEvent(Br),Br.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(np),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new V(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let _=t.getJointPose(b,n),x=this._getHandJoint(c,b);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},vl={h:0,s:0,l:0};function Xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=tf(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xh(o,r,e+1/3),this.g=Xh(o,r,e),this.b=Xh(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return wt.workingToColorSpace(In.copy(this),e),Math.round(yt(In.r*255,0,255))*65536+Math.round(yt(In.g*255,0,255))*256+Math.round(yt(In.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Kt){wt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(vl);let n=Zo(bs.h,vl.h,t),s=Zo(bs.s,vl.s,t),r=Zo(bs.l,vl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Qe;Qe.NAMES=Mm;var ta=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new V,ji=new V,qh=new V,Qi=new V,kr=new V,zr=new V,ip=new V,Yh=new V,$h=new V,Zh=new V,Kh=new Bt,Jh=new Bt,jh=new Bt,Rs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),ji.subVectors(n,t),qh.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ji),l=Si.dot(qh),c=ji.dot(ji),h=ji.dot(qh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kh.setScalar(0),Jh.setScalar(0),jh.setScalar(0),Kh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),ji.subVectors(e,t),Si.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Si.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),zr.subVectors(r,n),Yh.subVectors(e,n);let l=kr.dot(Yh),c=zr.dot(Yh);if(l<=0&&c<=0)return t.copy(n);$h.subVectors(e,s);let h=kr.dot($h),u=zr.dot($h);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(kr,o);Zh.subVectors(e,r);let p=kr.dot(Zh),g=zr.dot(Zh);if(g>=0&&p<=g)return t.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(zr,a);let _=h*g-p*u;if(_<=0&&u-h>=0&&p-g>=0)return ip.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(ip,a);let x=1/(_+b+f);return o=b*x,a=f*x,t.copy(n).addScaledVector(kr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Sl.subVectors(this.max,ko),Hr.subVectors(e.a,ko),Gr.subVectors(e.b,ko),Vr.subVectors(e.c,ko),ws.subVectors(Gr,Hr),Es.subVectors(Vr,Gr),$s.subVectors(Hr,Vr);let t=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-$s.z,$s.y,ws.z,0,-ws.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return!Qh(t,Hr,Gr,Vr,Sl)||(t=[1,0,0,0,1,0,0,0,1],!Qh(t,Hr,Gr,Vr,Sl))?!1:(Ml.crossVectors(ws,Es),t=[Ml.x,Ml.y,Ml.z],Qh(t,Hr,Gr,Vr,Sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new V,new V,new V,new V,new V,new V,new V,new V],Mi=new V,yl=new Sn,Hr=new V,Gr=new V,Vr=new V,ws=new V,Es=new V,$s=new V,ko=new V,Sl=new V,Ml=new V,Zs=new V;function Qh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var is=G0();function G0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function V0(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),is.floatView[0]=i;let e=is.uint32View[0],t=e>>23&511;return is.baseTable[t]+((e&8388607)>>is.shiftTable[t])}function W0(i){let e=i>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[e]+(i&1023)]+is.exponentTable[e],is.floatView[0]}var De=class{static toHalfFloat(e){return V0(e)}static fromHalfFloat(e){return W0(e)}},an=new V,bl=new Te,X0=0,yn=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?ah(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.array)}};var na=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},q0=new Sn,zo=new V,eu=new V,Xn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(eu)),this.expandByPoint(zo.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Y0=0,li=new ut,tu=new Vt,Wr=new V,jn=new Sn,Ho=new Sn,vn=new V,dn=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m0(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(jn.min,Ho.min),jn.expandByPoint(vn),vn.addVectors(jn.max,Ho.max),jn.expandByPoint(vn)):(jn.expandByPoint(Ho.min),jn.expandByPoint(Ho.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),vn.add(Wr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)a[W]=new V,l[W]=new V;let h=new V,u=new V,f=new V,p=new Te,g=new Te,b=new Te,_=new V,x=new V;function A(W,B,O){c[W]=c[B]=c[O]=1,h.fromBufferAttribute(n,W),u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,O),p.fromBufferAttribute(r,W),g.fromBufferAttribute(r,B),b.fromBufferAttribute(r,O),u.sub(h),f.sub(h),g.sub(p),b.sub(p);let q=1/(g.x*b.y-b.x*g.y);isFinite(q)&&(_.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(q),x.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(q),a[W].add(_),a[B].add(_),a[O].add(_),l[W].add(x),l[B].add(x),l[O].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,B=I.length;W<B;++W){let O=I[W],q=O.start,K=O.count;for(let z=q,j=q+K;z<j;z+=3)A(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new V,D=new V,L=new V,y=new V;function C(W){L.fromBufferAttribute(s,W),y.copy(L);let B=a[W];T.copy(B),T.sub(L.multiplyScalar(L.dot(B))).normalize(),D.crossVectors(y,B);let q=D.dot(l[W])<0?-1:1;o.setXYZW(W,T.x,T.y,T.z,q)}for(let W=0,B=n.count;W<B;++W)c[W]&&C(W);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),b=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,_),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let b=0,_=l.length;b<_;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*h;for(let x=0;x<h;x++)f[g++]=c[p++]}return new yn(f,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qu,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new V,oo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ah(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.data.array)}},nu=new V,$0=new V,Z0=new dt,Qn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nu.subVectors(n,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z0.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},K0=0,zn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=xo,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Uu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new V,iu=new V,wl=new V,El=new V,Cs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){iu.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),El.copy(this.origin).sub(iu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wl),a=El.dot(this.direction),l=-El.dot(wl),c=El.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(iu).addScaledVector(wl,f),p}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,p=e.z-o.z,g=t.x-o.x,b=t.y-o.y,_=t.z-o.z,x=n.x-o.x,A=n.y-o.y,I=n.z-o.z,T=Math.abs(l),D=Math.abs(c),L=Math.abs(h),y,C,W,B,O,q,K,z,j,te,$,de;if(T>=D&&T>=L?(W=l,q=u,j=g,de=x,l>=0?(y=c,C=h,B=f,O=p,K=b,z=_,te=A,$=I):(y=h,C=c,B=p,O=f,K=_,z=b,te=I,$=A)):D>=L?(W=c,q=f,j=b,de=A,c>=0?(y=h,C=l,B=p,O=u,K=_,z=g,te=I,$=x):(y=l,C=h,B=u,O=p,K=g,z=_,te=x,$=I)):(W=h,q=p,j=_,de=I,h>=0?(y=l,C=c,B=u,O=f,K=g,z=b,te=x,$=A):(y=c,C=l,B=f,O=u,K=b,z=g,te=A,$=x)),W===0)return null;let Z=y/W,le=C/W,ue=1/W,Ue=B-Z*q,Ve=O-le*q,oe=K-Z*j,we=z-le*j,Be=te-Z*de,Xe=$-le*de,me=Be*we-Xe*oe,We=Ue*Xe-Ve*Be,Ct=oe*Ve-we*Ue;if(s){if(me<0||We<0||Ct<0)return null}else if((me<0||We<0||Ct<0)&&(me>0||We>0||Ct>0))return null;let je=me+We+Ct;if(je===0)return null;let ft=ue*(me*q+We*j+Ct*de);return(je>0?ft<0:ft>0)?null:this.at(ft/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rp=new ut,Ks=new Cs,Tl=new Xn,op=new V,Al=new V,Rl=new V,Cl=new V,su=new V,Il=new V,ap=new V,Pl=new V,Ot=class extends Vt{constructor(e=new dn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(su.fromBufferAttribute(u,e),o?Il.addScaledVector(su,h):Il.addScaledVector(su.sub(t),h))}t.add(Il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Tl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Tl,op)===null||Ks.origin.distanceToSquared(op)>(e.far-e.near)**2))&&(rp.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(rp),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let _=f[g],x=o[_.materialIndex],A=Math.max(_.start,p.start),I=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let T=A,D=I;T<D;T+=3){let L=a.getX(T),y=a.getX(T+1),C=a.getX(T+2);s=Ll(this,x,e,n,c,h,u,L,y,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let _=g,x=b;_<x;_+=3){let A=a.getX(_),I=a.getX(_+1),T=a.getX(_+2);s=Ll(this,o,e,n,c,h,u,A,I,T),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let _=f[g],x=o[_.materialIndex],A=Math.max(_.start,p.start),I=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let T=A,D=I;T<D;T+=3){let L=T,y=T+1,C=T+2;s=Ll(this,x,e,n,c,h,u,L,y,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let _=g,x=b;_<x;_+=3){let A=_,I=_+1,T=_+2;s=Ll(this,o,e,n,c,h,u,A,I,T),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function J0(i,e,t,n,s,r,o,a){let l;if(e.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:i}}function Ll(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Al),i.getVertexPosition(l,Rl),i.getVertexPosition(c,Cl);let h=J0(i,e,t,n,Al,Rl,Cl,ap);if(h){let u=new V;Rs.getBarycoord(ap,Al,Rl,Cl,u),s&&(h.uv=Rs.getInterpolatedAttribute(s,a,l,c,u,new Te)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,a,l,c,u,new Te)),o&&(h.normal=Rs.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Rs.getNormal(Al,Rl,Cl,f.normal),h.face=f,h.barycoord=u}return h}var Go=new Bt,lp=new Bt,cp=new Bt,j0=new Bt,hp=new ut,Nl=new V,ru=new Xn,up=new ut,ou=new Cs,sa=class extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=du,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(s),e.ray.intersectsSphere(ru)!==!1&&(up.copy(s).invert(),ou.copy(e.ray).applyMatrix4(up),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lp.fromBufferAttribute(s.attributes.skinIndex,e),cp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Go.copy(t),t.set(0,0,0,0)):(Go.set(t.x,t.y,t.z,1),t.set(0,0,0)),Go.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=cp.getComponent(r);if(o!==0){let a=lp.getComponent(r);hp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(j0.copy(Go).applyMatrix4(hp),o)}}return t.isVector4&&(t.w=Go.w),t.applyMatrix4(this.bindMatrixInverse)}},ao=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=rn,h=rn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fp=new ut,Q0=new ut,ra=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Q0;fp.multiplyMatrices(a,t[r]),fp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Is(t,e,e,ln,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new ao),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},os=class extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new ut,dp=new ut,Dl=[],pp=new Sn,e_=new ut,Vo=new Ot,Wo=new Xn,sr=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),pp.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Wo.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),dp.multiplyMatrices(n,Xr),Vo.matrixWorld=dp,Vo.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){let l=Dl[o];l.instanceId=r,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,ms,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new Xn,t_=new Te(.5,.5),Ul=new V,Ps=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],b=r[9],_=r[10],x=r[11],A=r[12],I=r[13],T=r[14],D=r[15];if(s[0].setComponents(c-o,p-h,x-g,D-A).normalize(),s[1].setComponents(c+o,p+h,x+g,D+A).normalize(),s[2].setComponents(c+a,p+u,x+b,D+I).normalize(),s[3].setComponents(c-a,p-u,x-b,D-I).normalize(),n)s[4].setComponents(l,f,_,T).normalize(),s[5].setComponents(c-l,p-f,x-_,D-T).normalize();else if(s[4].setComponents(c-l,p-f,x-_,D-T).normalize(),t===ci)s[5].setComponents(c+l,p+f,x+_,D+T).normalize();else if(t===Qr)s[5].setComponents(l,f,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=t_.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mp=new ut,tc=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(mp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var lo=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new V,ic=new V,gp=new ut,Xo=new Cs,Ol=new Xn,au=new V,_p=new V,rr=class extends Vt{constructor(e=new dn,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nc.fromBufferAttribute(t,s-1),ic.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new Gt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;gp.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=p,_=g-1;b<_;b+=c){let x=h.getX(b),A=h.getX(b+1),I=Fl(this,e,Xo,l,x,A,b);I&&t.push(I)}if(this.isLineLoop){let b=h.getX(g-1),_=h.getX(p),x=Fl(this,e,Xo,l,b,_,g-1);x&&t.push(x)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=p,_=g-1;b<_;b+=c){let x=Fl(this,e,Xo,l,b,b+1,b);x&&t.push(x)}if(this.isLineLoop){let b=Fl(this,e,Xo,l,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(nc.fromBufferAttribute(a,s),ic.fromBufferAttribute(a,r),t.distanceSqToSegment(nc,ic,au,_p)>n)return;au.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(au);if(!(c<e.near||c>e.far))return{distance:c,point:_p.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var xp=new V,vp=new V,oa=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xp.fromBufferAttribute(t,s),vp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xp.distanceTo(vp);e.setAttribute("lineDistance",new Gt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},aa=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},co=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yp=new ut,xu=new Cs,Bl=new Xn,kl=new V,la=class extends Vt{constructor(e=new dn,t=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;yp.copy(s).invert(),xu.copy(e.ray).applyMatrix4(yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,b=p;g<b;g++){let _=c.getX(g);kl.fromBufferAttribute(u,_),Sp(kl,_,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,b=p;g<b;g++)kl.fromBufferAttribute(u,g),Sp(kl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sp(i,e,t,n,s,r,o){let a=xu.distanceSqToPoint(i);if(a<t){let l=new V;xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ca=class extends fn{constructor(e=[],t=mr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends fn{constructor(e,t,n=wi,s,r,o,a=rn,l=rn,c,h=rs,u=1){if(h!==rs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new no(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends as{constructor(e,t=wi,n=mr,s,r,o=rn,a=rn,l,c=rs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(b,_,x,A,I,T,D,L,y,C,W){let B=T/y,O=D/C,q=T/2,K=D/2,z=L/2,j=y+1,te=C+1,$=0,de=0,Z=new V;for(let le=0;le<te;le++){let ue=le*O-K;for(let Ue=0;Ue<j;Ue++){let Ve=Ue*B-q;Z[b]=Ve*A,Z[_]=ue*I,Z[x]=z,c.push(Z.x,Z.y,Z.z),Z[b]=0,Z[_]=0,Z[x]=L>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ue/y),u.push(1-le/C),$+=1}}for(let le=0;le<C;le++)for(let ue=0;ue<y;ue++){let Ue=f+ue+j*le,Ve=f+ue+j*(le+1),oe=f+(ue+1)+j*(le+1),we=f+(ue+1)+j*le;l.push(Ue,Ve,we),l.push(Ve,oe,we),de+=6}a.addGroup(p,de,W),p+=de,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fa=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new ut;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends uo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Mp=new V,bp=new V,lu=new of,cu=new of,hu=new of,rc=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bp.subVectors(s[0],s[1]).add(s[0]),c=bp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),_<1e-4&&(_=b),lu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,b,_),cu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,b,_),hu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,b,_)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),cu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),hu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(lu.calc(l),cu.calc(l),hu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function n_(i,e){let t=1-i;return t*t*e}function i_(i,e){return 2*(1-i)*i*e}function s_(i,e){return i*i*e}function Ko(i,e,t,n){return n_(i,e)+i_(i,t)+s_(i,n)}function r_(i,e){let t=1-i;return t*t*t*e}function o_(i,e){let t=1-i;return 3*t*t*i*e}function a_(i,e){return 3*(1-i)*i*i*e}function l_(i,e){return i*i*i*e}function Jo(i,e,t,n,s){return r_(i,e)+o_(i,t)+a_(i,n)+l_(i,s)}var da=class extends ti{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends ti{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y),Jo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends ti{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends ti{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends ti{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,s.x,r.x,o.x),Ko(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends ti{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,s.x,r.x,o.x),Ko(e,s.y,r.y,o.y),Ko(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wp(a,l.x,c.x,h.x,u.x),wp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:da,CubicBezierCurve3:oc,EllipseCurve:uo,LineCurve:pa,LineCurve3:ac,QuadraticBezierCurve:ma,QuadraticBezierCurve3:lc,SplineCurve:ga}),cc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends cc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ma(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new da(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new uo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fo=class extends _a{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function c_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=p_(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xa(r,o,t,a,l,c,0),o}function bm(i,e,t,n,s){let r;if(s===E_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ep(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ep(o/n|0,i[o],i[o+1],r);return r&&po(r,r.next)&&(ya(r),r=r.next),r}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(po(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&v_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?u_(i,n,s,r):h_(i)){e.push(l.i,i.i,c.i),ya(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=f_(or(i),e),xa(i,e,t,n,s,r,2)):o===2&&d_(i,e,t,n,s,r):xa(or(i),e,t,n,s,r,1);break}}}function h_(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&qo(s,a,r,l,o,c,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,u,f),b=Math.max(a,l,c),_=Math.max(h,u,f),x=yu(p,g,e,t,n),A=yu(b,_,e,t,n),I=i.prevZ,T=i.nextZ;for(;I&&I.z>=x&&T&&T.z<=A;){if(I.x>=p&&I.x<=b&&I.y>=g&&I.y<=_&&I!==s&&I!==o&&qo(a,h,l,u,c,f,I.x,I.y)&&Jt(I.prev,I,I.next)>=0||(I=I.prevZ,T.x>=p&&T.x<=b&&T.y>=g&&T.y<=_&&T!==s&&T!==o&&qo(a,h,l,u,c,f,T.x,T.y)&&Jt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;I&&I.z>=x;){if(I.x>=p&&I.x<=b&&I.y>=g&&I.y<=_&&I!==s&&I!==o&&qo(a,h,l,u,c,f,I.x,I.y)&&Jt(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;T&&T.z<=A;){if(T.x>=p&&T.x<=b&&T.y>=g&&T.y<=_&&T!==s&&T!==o&&qo(a,h,l,u,c,f,T.x,T.y)&&Jt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function f_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!po(n,s)&&Em(n,t,t.next,s)&&va(n,s)&&va(s,n)&&(e.push(n.i,t.i,s.i),ya(t),ya(t.next),t=i=s),t=t.next}while(t!==i);return or(t)}function d_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M_(o,a)){let l=Tm(o,a);o=or(o,o.next),l=or(l,l.next),xa(o,e,t,n,s,r,0),xa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=bm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(S_(c))}s.sort(m_);for(let r=0;r<s.length;r++)t=g_(s[r],t);return t}function m_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function g_(i,e){let t=__(i,e);if(!t)return e;let n=Tm(t,i);return or(n,n.next),or(t,t.next)}function __(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(po(i,t))return t;do{if(po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);va(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&x_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function x_(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function v_(i,e,t,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y_(s)}function y_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function yu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function S_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function qo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&wm(i,e,t,n,s,r,o,a)}function M_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!b_(i,e)&&(va(i,e)&&va(e,i)&&w_(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||po(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function po(i,e){return i.x===e.x&&i.y===e.y}function Em(i,e,t,n){let s=Hl(Jt(i,e,t)),r=Hl(Jt(i,e,n)),o=Hl(Jt(t,n,i)),a=Hl(Jt(t,n,e));return!!(s!==r&&o!==a||s===0&&zl(i,t,e)||r===0&&zl(i,n,e)||o===0&&zl(t,i,n)||a===0&&zl(t,e,n))}function zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Hl(i){return i>0?1:i<0?-1:0}function b_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Em(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function w_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tm(i,e){let t=Su(i.i,i.x,i.y),n=Su(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ep(i,e,t,n){let s=Su(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Mu=class{static triangulate(e,t,n=2){return c_(e,t,n)}},js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tp(e),Ap(n,e);let o=e.length;t.forEach(Tp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ap(n,t[l]);let a=Mu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ap(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sa=class i extends dn{constructor(e=new fo([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:T_,I,T=!1,D,L,y,C;if(x){I=x.getSpacedPoints(h),T=!0,f=!1;let he=x.isCatmullRomCurve3?x.closed:!1;D=x.computeFrenetFrames(h,he),L=new V,y=new V,C=new V}f||(_=0,p=0,g=0,b=0);let W=a.extractPoints(c),B=W.shape,O=W.holes;if(!js.isClockWise(B)){B=B.reverse();for(let he=0,Me=O.length;he<Me;he++){let be=O[he];js.isClockWise(be)&&(O[he]=be.reverse())}}function K(he){let be=10000000000000001e-36,ze=he[0];for(let Ne=1;Ne<=he.length;Ne++){let ht=Ne%he.length,Ye=he[ht],_t=Ye.x-ze.x,vt=Ye.y-ze.y,At=_t*_t+vt*vt,H=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(ze.x),Math.abs(ze.y)),qt=be*H*H;if(At<=qt){he.splice(ht,1),Ne--;continue}ze=Ye}}K(B),O.forEach(K);let z=O.length,j=B;for(let he=0;he<z;he++){let Me=O[he];B=B.concat(Me)}function te(he,Me,be){return Me||at("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Me,be)}let $=B.length;function de(he,Me,be){let ze,Ne,ht,Ye=he.x-Me.x,_t=he.y-Me.y,vt=be.x-he.x,At=be.y-he.y,H=Ye*Ye+_t*_t,qt=Ye*At-_t*vt;if(Math.abs(qt)>Number.EPSILON){let gt=Math.sqrt(H),Lt=Math.sqrt(vt*vt+At*At),Ae=Me.x-_t/gt,Ht=Me.y+Ye/gt,Ke=be.x-At/Lt,st=be.y+vt/Lt,N=((Ke-Ae)*At-(st-Ht)*vt)/(Ye*At-_t*vt);ze=Ae+Ye*N-he.x,Ne=Ht+_t*N-he.y;let w=ze*ze+Ne*Ne;if(w<=2)return new Te(ze,Ne);ht=Math.sqrt(w/2)}else{let gt=!1;Ye>Number.EPSILON?vt>Number.EPSILON&&(gt=!0):Ye<-Number.EPSILON?vt<-Number.EPSILON&&(gt=!0):Math.sign(_t)===Math.sign(At)&&(gt=!0),gt?(ze=-_t,Ne=Ye,ht=Math.sqrt(H)):(ze=Ye,Ne=_t,ht=Math.sqrt(H/2))}return new Te(ze/ht,Ne/ht)}let Z=[];for(let he=0,Me=j.length,be=Me-1,ze=he+1;he<Me;he++,be++,ze++)be===Me&&(be=0),ze===Me&&(ze=0),Z[he]=de(j[he],j[be],j[ze]);let le=[],ue,Ue=Z.concat();for(let he=0,Me=z;he<Me;he++){let be=O[he];ue=[];for(let ze=0,Ne=be.length,ht=Ne-1,Ye=ze+1;ze<Ne;ze++,ht++,Ye++)ht===Ne&&(ht=0),Ye===Ne&&(Ye=0),ue[ze]=de(be[ze],be[ht],be[Ye]);le.push(ue),Ue=Ue.concat(ue)}let Ve;if(_===0)Ve=js.triangulateShape(j,O);else{let he=[],Me=[];for(let be=0;be<_;be++){let ze=be/_,Ne=p*Math.cos(ze*Math.PI/2),ht=g*Math.sin(ze*Math.PI/2)+b;for(let Ye=0,_t=j.length;Ye<_t;Ye++){let vt=te(j[Ye],Z[Ye],ht);We(vt.x,vt.y,-Ne),ze===0&&he.push(vt)}for(let Ye=0,_t=z;Ye<_t;Ye++){let vt=O[Ye];ue=le[Ye];let At=[];for(let H=0,qt=vt.length;H<qt;H++){let gt=te(vt[H],ue[H],ht);We(gt.x,gt.y,-Ne),ze===0&&At.push(gt)}ze===0&&Me.push(At)}}Ve=js.triangulateShape(he,Me)}let oe=Ve.length,we=g+b;for(let he=0;he<$;he++){let Me=f?te(B[he],Ue[he],we):B[he];T?(y.copy(D.normals[0]).multiplyScalar(Me.x),L.copy(D.binormals[0]).multiplyScalar(Me.y),C.copy(I[0]).add(y).add(L),We(C.x,C.y,C.z)):We(Me.x,Me.y,0)}for(let he=1;he<=h;he++)for(let Me=0;Me<$;Me++){let be=f?te(B[Me],Ue[Me],we):B[Me];T?(y.copy(D.normals[he]).multiplyScalar(be.x),L.copy(D.binormals[he]).multiplyScalar(be.y),C.copy(I[he]).add(y).add(L),We(C.x,C.y,C.z)):We(be.x,be.y,u/h*he)}for(let he=_-1;he>=0;he--){let Me=he/_,be=p*Math.cos(Me*Math.PI/2),ze=g*Math.sin(Me*Math.PI/2)+b;for(let Ne=0,ht=j.length;Ne<ht;Ne++){let Ye=te(j[Ne],Z[Ne],ze);We(Ye.x,Ye.y,u+be)}for(let Ne=0,ht=O.length;Ne<ht;Ne++){let Ye=O[Ne];ue=le[Ne];for(let _t=0,vt=Ye.length;_t<vt;_t++){let At=te(Ye[_t],ue[_t],ze);T?We(At.x,At.y+I[h-1].y,I[h-1].x+be):We(At.x,At.y,u+be)}}}Be(),Xe();function Be(){let he=s.length/3;if(f){let Me=0,be=$*Me;for(let ze=0;ze<oe;ze++){let Ne=Ve[ze];Ct(Ne[2]+be,Ne[1]+be,Ne[0]+be)}Me=h+_*2,be=$*Me;for(let ze=0;ze<oe;ze++){let Ne=Ve[ze];Ct(Ne[0]+be,Ne[1]+be,Ne[2]+be)}}else{for(let Me=0;Me<oe;Me++){let be=Ve[Me];Ct(be[2],be[1],be[0])}for(let Me=0;Me<oe;Me++){let be=Ve[Me];Ct(be[0]+$*h,be[1]+$*h,be[2]+$*h)}}n.addGroup(he,s.length/3-he,0)}function Xe(){let he=s.length/3,Me=0;me(j,Me),Me+=j.length;for(let be=0,ze=O.length;be<ze;be++){let Ne=O[be];me(Ne,Me),Me+=Ne.length}n.addGroup(he,s.length/3-he,1)}function me(he,Me){let be=he.length;for(;--be>=0;){let ze=be,Ne=be-1;Ne<0&&(Ne=he.length-1);for(let ht=0,Ye=h+_*2;ht<Ye;ht++){let _t=$*ht,vt=$*(ht+1),At=Me+ze+_t,H=Me+Ne+_t,qt=Me+Ne+vt,gt=Me+ze+vt;je(At,H,qt,gt)}}}function We(he,Me,be){l.push(he),l.push(Me),l.push(be)}function Ct(he,Me,be){ft(he),ft(Me),ft(be);let ze=s.length/3,Ne=A.generateTopUV(n,s,ze-3,ze-2,ze-1);mt(Ne[0]),mt(Ne[1]),mt(Ne[2])}function je(he,Me,be,ze){ft(he),ft(Me),ft(ze),ft(Me),ft(be),ft(ze);let Ne=s.length/3,ht=A.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);mt(ht[0]),mt(ht[1]),mt(ht[3]),mt(ht[1]),mt(ht[2]),mt(ht[3])}function ft(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function mt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vu[s.type]().fromJSON(s)),new i(n,e.options)}},T_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],b=e[r*3],_=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-u),new Te(f,1-g),new Te(b,1-x)]:[new Te(a,1-l),new Te(h,1-u),new Te(p,1-g),new Te(_,1-x)]}};function A_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ma=class i extends dn{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,f=new Te,p=new V,g=new V,b=new V,_=0,x=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:_=e[A+1].x-e[A].x,x=e[A+1].y-e[A].y,p.x=x*1,p.y=-_,p.z=x*0,b.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:_=e[A+1].x-e[A].x,x=e[A+1].y-e[A].y,p.x=x*1,p.y=-_,p.z=x*0,g.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),l.push(p.x,p.y,p.z),b.copy(g)}for(let A=0;A<=t;A++){let I=n+A*h*s,T=Math.sin(I),D=Math.cos(I);for(let L=0;L<=e.length-1;L++){u.x=e[L].x*T,u.y=e[L].y,u.z=e[L].x*D,o.push(u.x,u.y,u.z),f.x=A/t,f.y=L/(e.length-1),a.push(f.x,f.y);let y=l[3*L+0]*T,C=l[3*L+1],W=l[3*L+0]*D;c.push(y,C,W)}}for(let A=0;A<t;A++)for(let I=0;I<e.length-1;I++){let T=I+A*e.length,D=T,L=T+e.length,y=T+e.length+1,C=T+1;r.push(D,L,C),r.push(y,C,L)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ls=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],b=[],_=[];for(let x=0;x<h;x++){let A=x*f-o;for(let I=0;I<c;I++){let T=I*u-r;g.push(T,-A,0),b.push(0,0,1),_.push(I/a),_.push(1-x/l)}}for(let x=0;x<l;x++)for(let A=0;A<a;A++){let I=A+c*x,T=A+c*(x+1),D=A+1+c*(x+1),L=A+1+c*x;p.push(I,T,L),p.push(T,D,L)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(b,3)),this.setAttribute("uv",new Gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ba=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,p=[],g=[],b=[],_=[];for(let x=0;x<=n;x++){let A=[],I=x/n,T=o+I*a,D=e*Math.cos(T),L=Math.sqrt(e*e-D*D),y=0;x===0&&o===0?y=.5/t:x===n&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let W=C/t,B=s+W*r;u.x=-L*Math.cos(B),u.y=D,u.z=L*Math.sin(B),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),_.push(W+y,1-I),A.push(c++)}h.push(A)}for(let x=0;x<n;x++)for(let A=0;A<t;A++){let I=h[x][A+1],T=h[x][A],D=h[x+1][A],L=h[x+1][A+1];(x!==0||o>0)&&p.push(I,T,L),(x!==n-1||l<Math.PI)&&p.push(T,D,L)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(b,3)),this.setAttribute("uv",new Gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rp(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function Rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function af(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Am={clone:xr,merge:Ln},C_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C_,this.fragmentShader=I_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=R_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hc=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qn=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uc=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function P_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function L_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:r=e,a=2*t-n;break;case _u:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:o=e,l=2*n-t;break;case _u:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,_=b*g,x=-f*_+2*f*b-f*g,A=(1+f)*_+(-1.5-2*f)*b+(-.5+f)*g+1,I=(-1-p)*_+(1.5+p)*b+.5*g,T=p*_-p*b;for(let D=0;D!==a;++D)r[D]=x*o[h+D]+A*o[c+D]+I*o[l+D]+T*o[u+D];return r}},pc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},mc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gc=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),b=1-g;for(let _=0;_!==a;++_)r[_]=o[c+_]*b+o[l+_]*g;return r}let f=a*2,p=e-1;for(let g=0;g!==a;++g){let b=o[c+g],_=o[l+g],x=p*f+g*2,A=u[x],I=u[x+1],T=e*f+g*2,D=h[T],L=h[T+1],y=D_(n,t,A,D,s);r[g]=Rm(y,b,I,L,_)}return r}};function Rm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function N_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function D_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=N_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yo(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yo(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yo(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&g0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ip(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=tr;var ls=class extends Yn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=er;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="color";var cs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};cs.prototype.ValueTypeName="number";var _c=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},hs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Yn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=er;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ns.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,n=[],s=cm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=P_(l);l=Cp(l,1,h),c=Cp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new cs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function U_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return Ea;case"quaternion":return hs;case"bool":case"boolean":return ls;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=U_(i.type);if(i.times===void 0){let n=[],s=[];L_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Yo(i.settings)&&(t.settings={inTangents:As(i.settings.inTangents,Float32Array),outTangents:As(i.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cm=new xc,bi=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},bu=class extends Error{constructor(e,t){super(e),this.response=t}},ar=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ns[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,b=0,_=new ReadableStream({start(x){A();function A(){u.read().then(({done:I,value:T})=>{if(I)x.close();else{b+=T.byteLength;let D=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let L=0,y=h.length;L<y;L++){let C=h[L];C.onProgress&&C.onProgress(D)}x.enqueue(T),A()}},I=>{x.error(I)})}}});return new Response(_)}else throw new bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ui.add(`file:${e}`,c);let h=ns[e];delete ns[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ns[e];if(h===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=new WeakMap,vc=class extends bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ui.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=qr.get(o);u===void 0&&(u=[],qr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=eo("img");function l(){h(),t&&t(this);let u=qr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}qr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ui.remove(`image:${e}`);let f=qr.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Aa=class extends bi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Is,a=new ar(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):at(h);return}r._applyTexData(o,c),t&&t(o,c)},n,s),o}createDataTexture(e){let t=new Is;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Wn,e.wrapT=t.wrapT!==void 0?t.wrapT:Wn,e.magFilter=t.magFilter!==void 0?t.magFilter:$t,e.minFilter=t.minFilter!==void 0?t.minFilter:$t,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ni),t.mipmapCount===1&&(e.minFilter=$t),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Ds=class extends bi{constructor(e){super(e)}load(e,t,n,s){let r=new fn,o=new vc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},lr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ra=class extends lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uu=new ut,Np=new V,Dp=new V,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gl=new V,Vl=new kn,Di=new V,Ca=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Vl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gl,Vl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new V,Up=new Te,Op=new Te,un=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Op),t.subVectors(Op,Up)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wu=class extends mo{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cr=class extends lr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Eu=class extends mo{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},fs=class extends lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hr=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tu=class extends mo{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fu=new WeakMap,Ia=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ui.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{fu.has(o)===!0?(s&&s(fu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),fu.set(l,c),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yr=-90,$r=1,go=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Yr,$r,e,t);s.layers=this.layers,this.add(s);let r=new un(Yr,$r,e,t);r.layers=this.layers,this.add(r);let o=new un(Yr,$r,e,t);o.layers=this.layers,this.add(o);let a=new un(Yr,$r,e,t);a.layers=this.layers,this.add(a);let l=new un(Yr,$r,e,t);l.layers=this.layers,this.add(l);let c=new un(Yr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yc=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lf="\\[\\]\\.:\\/",F_=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",B_="[^"+lf.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",cf),z_=/(WCOD+)?/.source.replace("WCOD",B_),H_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),V_=new RegExp("^"+k_+z_+H_+G_+"$"),W_=["material","materials","bones","map"],Au=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F_,"")}static parseTrackName(e){let t=V_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Au;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b1=new Float32Array(1);var Fp=new ut,Pa=class{constructor(e,t,n=0,s=1/0){this.ray=new Cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fp),this}intersectObject(e,t=!0,n=[]){return Ru(e,this,n,t),n.sort(Bp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ru(e[s],this,n,t);return n.sort(Bp),n}};function Bp(i,e){return i.distance-e.distance}function Ru(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ru(r[o],e,t,!0)}}var mf=class mf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};mf.prototype.isMatrix2=!0;var Cu=mf;function hf(i,e,t,n){let s=X_(n);switch(t){case Yu:return i*e;case ms:return i*e/s.components*s.byteLength;case Rc:return i*e/s.components*s.byteLength;case Zn:return i*e*2/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case $u:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case Na:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Pc:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case Oc:case Bc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Fa:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X_(i){switch(i){case $n:case Vu:return{byteLength:1,components:1};case Mo:case Wu:case Tn:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case wi:case Ec:case En:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`uniform sampler2D dfgLUT;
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
}`,qx=`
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
		directLight.color *= ( directLight.visible && receiveShadow
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
&& dot( geometryNormal, directLight.direction ) > 0.0
#endif
) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 )
#else
if ( directLight.visible )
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
		directLight.color *= ( directLight.visible && receiveShadow
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
&& dot( geometryNormal, directLight.direction ) > 0.0
#endif
) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 )
#else
if ( directLight.visible )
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
		directLight.color *= ( directLight.visible && receiveShadow
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
&& dot( geometryNormal, directLight.direction ) > 0.0
#endif
) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 )
#else
if ( directLight.visible )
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
		directLight.color *= ( directLight.visible && receiveShadow
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
&& dot( geometryNormal, directLight.direction ) > 0.0
#endif
) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		
#if !defined( USE_CLEARCOAT ) && !defined( TOON )
if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 )
#else
if ( directLight.visible )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,_v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ny=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,_y=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,Sy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:$_,alphahash_pars_fragment:Z_,alphamap_fragment:K_,alphamap_pars_fragment:J_,alphatest_fragment:j_,alphatest_pars_fragment:Q_,aomap_fragment:ex,aomap_pars_fragment:tx,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:fx,color_fragment:dx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:_x,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:Sx,emissivemap_pars_fragment:Mx,colorspace_fragment:bx,colorspace_pars_fragment:wx,envmap_fragment:Ex,envmap_common_pars_fragment:Tx,envmap_pars_fragment:Ax,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:kx,envmap_vertex:Cx,fog_vertex:Ix,fog_pars_vertex:Px,fog_fragment:Lx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Fx,lights_pars_begin:Bx,lights_toon_fragment:zx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:$x,lightprobes_pars_fragment:Zx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Qx,map_fragment:ev,map_pars_fragment:tv,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:dv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:_v,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:Sv,packing:Mv,premultiplied_alpha_fragment:bv,project_vertex:wv,dithering_fragment:Ev,dithering_pars_fragment:Tv,roughnessmap_fragment:Av,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Lv,skinbase_vertex:Nv,skinning_pars_vertex:Dv,skinning_vertex:Uv,skinnormal_vertex:Ov,specularmap_fragment:Fv,specularmap_pars_fragment:Bv,tonemapping_fragment:kv,tonemapping_pars_fragment:zv,transmission_fragment:Hv,transmission_pars_fragment:Gv,uv_pars_fragment:Vv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:Yv,background_frag:$v,backgroundCube_vert:Zv,backgroundCube_frag:Kv,cube_vert:Jv,cube_frag:jv,depth_vert:Qv,depth_frag:ey,distance_vert:ty,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:_y,meshphysical_frag:xy,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:Sy,points_frag:My,shadow_vert:by,shadow_frag:wy,sprite_vert:Ey,sprite_frag:Ty},ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Wi={basic:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Ln([ke.points,ke.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Ln([ke.common,ke.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Ln([ke.sprite,ke.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Ln([ke.common,ke.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Ln([ke.lights,ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Wi.physical={uniforms:Ln([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var ch={r:0,b:0,g:0},Ay=new ut,jm=new dt;jm.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function p(A){let I=A.isScene===!0?A.background:null;if(I&&I.isTexture){let T=A.backgroundBlurriness>0;I=e.get(I,T)}return I}function g(A){let I=!1,T=p(A);T===null?_(o,a):T&&T.isColor&&(_(T,1),I=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,I){let T=p(I);T&&T.isCubeTexture?(c===void 0&&(c=new Ot(new Bi(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:xr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,L,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(I.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jm),c.material.toneMapped=wt.getTransfer(T.colorSpace)!==Ut,(h!==T||u!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ot(new Ls(2,2),new ki({name:"BackgroundMaterial",uniforms:xr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=wt.getTransfer(T.colorSpace)!==Ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function _(A,I){A.getRGB(ch,af(i)),t.buffers.color.setClear(ch.r,ch.g,ch.b,I,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,I=1){o.set(A),a=I,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,_(o,a)},render:g,addToRenderList:b,dispose:x}}function Cy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,q,K,z,j){let te=!1,$=u(O,z,K,q);r!==$&&(r=$,c(r.object)),te=p(O,z,K,j),te&&g(O,z,K,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,T(O,q,K,z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,q,K,z){let j=z.wireframe===!0,te=n[q.id];te===void 0&&(te={},n[q.id]=te);let $=O.isInstancedMesh===!0?O.id:0,de=te[$];de===void 0&&(de={},te[$]=de);let Z=de[K.id];Z===void 0&&(Z={},de[K.id]=Z);let le=Z[j];return le===void 0&&(le=f(l()),Z[j]=le),le}function f(O){let q=[],K=[],z=[];for(let j=0;j<t;j++)q[j]=0,K[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:K,attributeDivisors:z,object:O,attributes:{},index:null}}function p(O,q,K,z){let j=r.attributes,te=q.attributes,$=0,de=K.getAttributes();for(let Z in de)if(de[Z].location>=0){let ue=j[Z],Ue=te[Z];if(Ue===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(Ue=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(Ue=O.instanceColor)),ue===void 0||ue.attribute!==Ue||Ue&&ue.data!==Ue.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function g(O,q,K,z){let j={},te=q.attributes,$=0,de=K.getAttributes();for(let Z in de)if(de[Z].location>=0){let ue=te[Z];ue===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor));let Ue={};Ue.attribute=ue,ue&&ue.data&&(Ue.data=ue.data),j[Z]=Ue,$++}r.attributes=j,r.attributesNum=$,r.index=z}function b(){let O=r.newAttributes;for(let q=0,K=O.length;q<K;q++)O[q]=0}function _(O){x(O,0)}function x(O,q){let K=r.newAttributes,z=r.enabledAttributes,j=r.attributeDivisors;K[O]=1,z[O]===0&&(i.enableVertexAttribArray(O),z[O]=1),j[O]!==q&&(i.vertexAttribDivisor(O,q),j[O]=q)}function A(){let O=r.newAttributes,q=r.enabledAttributes;for(let K=0,z=q.length;K<z;K++)q[K]!==O[K]&&(i.disableVertexAttribArray(K),q[K]=0)}function I(O,q,K,z,j,te,$){$===!0?i.vertexAttribIPointer(O,q,K,j,te):i.vertexAttribPointer(O,q,K,z,j,te)}function T(O,q,K,z){b();let j=z.attributes,te=K.getAttributes(),$=q.defaultAttributeValues;for(let de in te){let Z=te[de];if(Z.location>=0){let le=j[de];if(le===void 0&&(de==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),de==="instanceColor"&&O.instanceColor&&(le=O.instanceColor)),le!==void 0){let ue=le.normalized,Ue=le.itemSize,Ve=e.get(le);if(Ve===void 0)continue;let oe=Ve.buffer,we=Ve.type,Be=Ve.bytesPerElement,Xe=we===i.INT||we===i.UNSIGNED_INT||le.gpuType===Ec;if(le.isInterleavedBufferAttribute){let me=le.data,We=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Ct=le.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let je=0;je<Z.locationSize;je++)x(Z.location+je,me.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let je=0;je<Z.locationSize;je++)_(Z.location+je);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let je=0;je<Z.locationSize;je++)I(Z.location+je,Ue/Z.locationSize,we,ue,We*Be,(Ct+Ue/Z.locationSize*je)*Be,Xe)}else{if(le.isInstancedBufferAttribute){for(let me=0;me<Z.locationSize;me++)x(Z.location+me,le.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let me=0;me<Z.locationSize;me++)_(Z.location+me);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let me=0;me<Z.locationSize;me++)I(Z.location+me,Ue/Z.locationSize,we,ue,Ue*Be,Ue/Z.locationSize*me*Be,Xe)}}else if($!==void 0){let ue=$[de];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Z.location,ue);break;case 3:i.vertexAttrib3fv(Z.location,ue);break;case 4:i.vertexAttrib4fv(Z.location,ue);break;default:i.vertexAttrib1fv(Z.location,ue)}}}}A()}function D(){W();for(let O in n){let q=n[O];for(let K in q){let z=q[K];for(let j in z){let te=z[j];for(let $ in te)h(te[$].object),delete te[$];delete z[j]}}delete n[O]}}function L(O){if(n[O.id]===void 0)return;let q=n[O.id];for(let K in q){let z=q[K];for(let j in z){let te=z[j];for(let $ in te)h(te[$].object),delete te[$];delete z[j]}}delete n[O.id]}function y(O){for(let q in n){let K=n[q];for(let z in K){let j=K[z];if(j[O.id]===void 0)continue;let te=j[O.id];for(let $ in te)h(te[$].object),delete te[$];delete j[O.id]}}}function C(O){for(let q in n){let K=n[q],z=O.isInstancedMesh===!0?O.id:0,j=K[z];if(j!==void 0){for(let te in j){let $=j[te];for(let de in $)h($[de].object),delete $[de];delete j[te]}delete K[z],Object.keys(K).length===0&&delete n[q]}}}function W(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:W,resetDefaultState:B,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:_,disableUnusedAttributes:A}}function Iy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Py(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ln&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let C=y===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==$n&&y!==En&&!C&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:T,maxSamples:D,samples:L}}function Ly(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Qn,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,b=u.clipIntersection,_=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!_)r?h(null):c();else{let A=r?0:n,I=A*4,T=x.clippingState||null;l.value=T,T=h(g,f,I,p);for(let D=0;D!==I;++D)T[D]=t[D];x.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let b=u!==null?u.length:0,_=null;if(b!==0){if(_=l.value,g!==!0||_===null){let x=p+b*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(_===null||_.length<x)&&(_=new Float32Array(x));for(let I=0,T=p;I!==b;++I,T+=4)o.copy(u[I]).applyMatrix4(A,a),o.normal.toArray(_,T),_[T+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,_}}var Va=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:dr});r.uniforms.tEquirect.value=t;let o=new Ot(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=$t),new go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Im=256,Ny=3,Dy=20,Qm=256,eg=16,Uy=3,Oy=new V,Fy=new Qe,vr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new go(1,10,null),this._boxMesh=new Ot(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Oy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Fy));let _=new go(n,s,h);return _.position.copy(a),_.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Im,nf(e))}_fromTexture(e,t){e.mapping===mr||e.mapping===vo?this._setSize(e.image.length===0?Im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pm(e,!1,!1),n=Math.log2(e)-Ny;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mr||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=ky());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Uy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Pm(i,e,t){return new Va(i,{minFilter:ni,generateMipmaps:e,type:Tn,colorSpace:jt,depthBuffer:t})}function Wa(i,e,t){return new ki({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:wn,blending:dr,depthTest:!1,depthWrite:!1})}function By(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qm}u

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
	`)}function ky(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eg}},`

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
	`)}function zy(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dy}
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
	`)}function Lm(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nm(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===yo||p===bc)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new Va(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),a(b.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===yo||p===bc,b=p===mr||p===vo;if(g||b){let _=t.get(f),x=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new vr(i)),_=g?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{let A=f.image;return g&&A&&A.height>0||b&&A&&l(A)?(n===null&&(n=new vr(i)),_=g?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",h),_.texture):null}}}return f}function a(f,p){return p===yo?f.mapping=mr:p===bc&&(f.mapping=vo),f}function l(f){let p=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Gy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function Vy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let _ in b)e.update(b[_],i.ARRAY_BUFFER)}function u(g){let b=g.index,_=g.attributes.position,x=0;if(_===void 0)return;let A=b!==null?b.array.length:_.array.length/3-1,I=_.count>=65535?ia:na,T=new I(Math.ceil(A/3)*6,1),D=T.array;if(b!==null){let y=b.array;x=b.version;for(let C=0,W=0;C<A;C+=3){let B=y[C+0],O=y[C+1],q=y[C+2];D[W++]=B,D[W++]=O,D[W++]=O,D[W++]=q,D[W++]=q,D[W++]=B}}else{x=_.version;for(let y=0,C=0;y<A;y+=3){let W=y+0,B=y+1,O=y+2;D[C++]=W,D[C++]=B,D[C++]=B,D[C++]=O,D[C++]=O,D[C++]=W}}T.version=x;let L=r.get(g);L&&e.remove(L),r.set(g,T)}function f(g){let b=r.get(g);if(b){let _=g.index;_!==null&&b.version<_.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Wy(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let b=0;for(let _=0;_<p;_++)b+=f[_];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qy(i,e,t){let n=new WeakMap,s=new Bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let W=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",W)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),b===!0&&(I=3);let T=a.attributes.position.count*I,D=1;T>e.maxTextureSize&&(D=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let L=new Float32Array(T*D*4*u),y=new ea(L,T,D,u);y.type=En,y.needsUpdate=!0;let C=I*4;for(let B=0;B<u;B++){let O=_[B],q=x[B],K=A[B],z=T*D*4*B;for(let j=0;j<O.count;j++){let te=j*C;p===!0&&(s.fromBufferAttribute(O,j),L[z+te+0]=s.x,L[z+te+1]=s.y,L[z+te+2]=s.z,L[z+te+3]=0),g===!0&&(s.fromBufferAttribute(q,j),L[z+te+4]=s.x,L[z+te+5]=s.y,L[z+te+6]=s.z,L[z+te+7]=0),b===!0&&(s.fromBufferAttribute(K,j),L[z+te+8]=s.x,L[z+te+9]=s.y,L[z+te+10]=s.z,L[z+te+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Te(T,D)},n.set(a,f),a.addEventListener("dispose",W)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var $y={[Ou]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[La]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function Zy(i,e,t,n,s,r){let o=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ot(h,u),p=new hr(-1,1,1,-1,0,1),g=null,b=null,_=!1,x,A=null,I=[],T=!1;this.setSize=function(D,L){o.setSize(D,L),a!==null&&a.setSize(D,L),l!==null&&l.setSize(D,L);for(let y=0;y<I.length;y++){let C=I[y];C.setSize&&C.setSize(D,L)}},this.setEffects=function(D){I=D,T=I.length>0&&I[0].isRenderPass===!0;let L=o.width,y=o.height;I.length>0&&a===null&&(a=new ei(L,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new ei(L,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&I.some(W=>W.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new as(L,y),r===!0&&(c.format=ps,c.type=_r)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let W=0;W<I.length;W++){let B=I[W];B.setSize&&B.setSize(L,y),C&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(D,L){if(_||D.toneMapping===Gi&&I.length===0)return!1;if(A=L,L!==null){let y=L.width,C=L.height;(o.width!==y||o.height!==C)&&this.setSize(y,C)}return T===!1&&D.setRenderTarget(o),x=D.toneMapping,D.toneMapping=Gi,!0},this.hasRenderPass=function(){return T},this.end=function(D,L){D.toneMapping=x,_=!0;let y=o,C=a;for(let W=0;W<I.length;W++){let B=I[W];B.enabled!==!1&&(B.render(D,C,y,L),B.needsSwap!==!1&&(y=C,C=C===a?l:a))}if(g!==D.outputColorSpace||b!==D.toneMapping){g=D.outputColorSpace,b=D.toneMapping,u.defines={},wt.getTransfer(g)===Ut&&(u.defines.SRGB_TRANSFER="");let W=$y[b];W&&(u.defines[W]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,D.setRenderTarget(A),D.render(f,p),A=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var tg=new fn,ng=new as(1,1),ig=new ha(1),sg=new ea,rg=new ec,og=new ca,Dm=[],Um=[],Om=new Float32Array(16),Fm=new Float32Array(9),Bm=new Float32Array(4);function Eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dm[s];if(r===void 0&&(r=new Float32Array(s),Dm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fh(i,e){let t=Um[e];t===void 0&&(t=new Int32Array(e),Um[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function eS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Bm.set(n),i.uniformMatrix2fv(this.addr,!1,Bm),mn(t,n)}}function tS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Fm.set(n),i.uniformMatrix3fv(this.addr,!1,Fm),mn(t,n)}}function nS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Om.set(n),i.uniformMatrix4fv(this.addr,!1,Om),mn(t,n)}}function iS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function rS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function oS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function aS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function cS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function hS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function dh(i){return i.version===0&&(i.compareFunction=ju,i.needsUpdate=!0),i}function uS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(ng):r=tg,t.setTexture2D(e||r,s)}function fS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rg,s)}function dS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(ig):r=og,t.setTextureCube(e||r,s)}function pS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sg,s)}function mS(i){switch(i){case 5126:return Ky;case 35664:return Jy;case 35665:return jy;case 35666:return Qy;case 35674:return eS;case 35675:return tS;case 35676:return nS;case 5124:case 35670:return iS;case 35667:case 35671:return sS;case 35668:case 35672:return rS;case 35669:case 35673:return oS;case 5125:return aS;case 36294:return lS;case 36295:return cS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return dS;case 36289:case 36303:case 36311:case 36292:return pS}}function gS(i,e){i.uniform1fv(this.addr,e)}function _S(i,e){let t=Eo(e,this.size,2);i.uniform2fv(this.addr,t)}function xS(i,e){let t=Eo(e,this.size,3);i.uniform3fv(this.addr,t)}function vS(i,e){let t=Eo(e,this.size,4);i.uniform4fv(this.addr,t)}function yS(i,e){let t=Eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function SS(i,e){let t=Eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function MS(i,e){let t=Eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bS(i,e){i.uniform1iv(this.addr,e)}function wS(i,e){i.uniform2iv(this.addr,e)}function ES(i,e){i.uniform3iv(this.addr,e)}function TS(i,e){i.uniform4iv(this.addr,e)}function RS(i,e){i.uniform1uiv(this.addr,e)}function CS(i,e){i.uniform2uiv(this.addr,e)}function IS(i,e){i.uniform3uiv(this.addr,e)}function PS(i,e){i.uniform4uiv(this.addr,e)}function LS(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dh(ng):o=tg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function NS(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rg,r[o])}function DS(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dh(ig):o=og;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function US(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sg,r[o])}function OS(i){switch(i){case 5126:return gS;case 35664:return _S;case 35665:return xS;case 35666:return vS;case 35674:return yS;case 35675:return SS;case 35676:return MS;case 5124:case 35670:return bS;case 35667:case 35671:return wS;case 35668:case 35672:return ES;case 35669:case 35673:return TS;case 5125:return RS;case 36294:return CS;case 36295:return IS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return DS;case 36289:case 36303:case 36311:case 36292:return US}}var xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mS(t.type)}},vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OS(t.type)}},yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gf=/(\w+)(\])?(\[|\.)?/g;function km(i,e){i.seq.push(e),i.map[e.id]=e}function FS(i,e,t){let n=i.name,s=n.length;for(gf.lastIndex=0;;){let r=gf.exec(n),o=gf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){km(t,c===void 0?new xf(a,i,e):new vf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new yf(a),km(t,u)),t=u}}}var wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);FS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var BS=37297,kS=0;function zS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hm=new dt;function HS(i){wt._getMatrix(Hm,wt.workingColorSpace,i);let e=`mat3( ${Hm.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case jo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zS(i.getShaderSource(e),a)}else return r}function GS(i,e){let t=HS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VS={[Ou]:"Linear",[Fu]:"Reinhard",[Bu]:"Cineon",[La]:"ACESFilmic",[zu]:"AgX",[Hu]:"Neutral",[ku]:"Custom"};function WS(i,e){let t=VS[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hh=new V;function XS(){wt.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),e=hh.y.toFixed(4),t=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function YS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $S(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ga(i){return i!==""}function Vm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(i){return i.replace(ZS,KS)}function KS(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sf(t)}var JS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xm(i){return i.replace(JS,jS)}function jS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qm(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var QS={[fr]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function eM(i){return QS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[vo]:"ENVMAP_MODE_REFRACTION"};function nM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[am]:"ENVMAP_BLENDING_ADD"};function sM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iM[i.combine]||"ENVMAP_BLENDING_NONE"}function rM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=eM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nM(t),u=sM(t),f=qS(t),p=YS(r),g=s.createProgram(),b,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),b.length>0&&(b+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),_.length>0&&(_+=`
`)):(b=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),_=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?WS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,GS("linearToOutputTexel",t.outputColorSpace),XS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Sf(o),o=Vm(o,t),o=Wm(o,t),a=Sf(a),a=Vm(a,t),a=Wm(a,t),o=Xm(o),a=Xm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,_=["#define varying in",t.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let A=x+b+o,I=x+_+a,T=zm(s,s.VERTEX_SHADER,A),D=zm(s,s.FRAGMENT_SHADER,I);s.attachShader(g,T),s.attachShader(g,D),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(B){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",q=s.getShaderInfoLog(T)||"",K=s.getShaderInfoLog(D)||"",z=O.trim(),j=q.trim(),te=K.trim(),$=!0,de=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,D);else{let Z=Gm(s,T,"vertex"),le=Gm(s,D,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+Z+`
`+le)}else z!==""?Ze("WebGLProgram: Program Info Log:",z):(j===""||te==="")&&(de=!1);de&&(B.diagnostics={runnable:$,programLog:z,vertexShader:{log:j,prefix:b},fragmentShader:{log:te,prefix:_}})}s.deleteShader(T),s.deleteShader(D),y=new wo(s,g),C=$S(s,g)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(g,BS)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=D,this}var oM=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bf(e),t.set(e,n)),n}},bf=class{constructor(e){this.id=oM++,this.code=e,this.usedTimes=0}};function aM(i){return i===Zn||i===Fa||i===Ba}function lM(i,e,t,n,s,r){let o=new io,a=new Mf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,C,W,B,O,q){let K=B.fog,z=O.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=e.get(y.envMap||j,te),de=f[y.type],Z=n.precision;y.precision!==null&&(Z=n.getMaxPrecision(y.precision),Z!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ue=le!==void 0?le.length:0,Ue=0;z.morphAttributes.position!==void 0&&(Ue=1),z.morphAttributes.normal!==void 0&&(Ue=2),z.morphAttributes.color!==void 0&&(Ue=3);let Ve,oe,we,Be;if(de){let J=Wi[de];Ve=J.vertexShader,oe=J.fragmentShader}else{Ve=y.vertexShader,oe=y.fragmentShader;let J=a.getVertexShaderStage(y),Rt=a.getFragmentShaderStage(y);a.update(y,J,Rt),we=J.id,Be=Rt.id}let Xe=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),We=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,je=!!y.map,ft=!!y.matcap,mt=!!$,he=mt&&$.isPMREMTexture===!0,Me=!!y.aoMap,be=!!y.lightMap,ze=!!y.bumpMap&&y.wireframe===!1,Ne=!!y.normalMap,ht=!!y.displacementMap,Ye=!!y.emissiveMap,_t=!!y.metalnessMap,vt=!!y.roughnessMap,At=y.anisotropy>0,H=y.clearcoat>0,qt=y.diffuseRoughness>0,gt=y.dispersion>0,Lt=y.retroreflectivity>0,Ae=y.iridescence>0,Ht=y.sheen>0,Ke=y.transmission>0,st=At&&!!y.anisotropyMap,N=H&&!!y.clearcoatMap,w=H&&!!y.clearcoatNormalMap,Y=H&&!!y.clearcoatRoughnessMap,xe=qt&&!!y.diffuseRoughnessMap,ce=Ae&&!!y.iridescenceMap,Ee=Ae&&!!y.iridescenceThicknessMap,Pe=Ht&&!!y.sheenColorMap,ie=Ht&&!!y.sheenRoughnessMap,ae=!!y.specularMap,Re=!!y.specularColorMap,k=!!y.specularIntensityMap,se=Ke&&!!y.transmissionMap,Q=Ke&&!!y.thicknessMap,Ie=!!y.gradientMap,ye=!!y.alphaMap,Ce=y.alphaTest>0,$e=!!y.alphaHash,X=!!y.extensions,ve=Gi;y.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Ge=he?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,lt={shaderID:de,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:oe,defines:y.defines,customVertexShaderID:we,customFragmentShaderID:Be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:We,instancingColor:We&&O.instanceColor!==null,instancingMorph:We&&O.morphTexture!==null,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:je,matcap:ft,envMap:mt,envMapMode:mt&&$.mapping,envMapPMREM:he,envMapMaxLod:he?Ge.length-1:null,envMapSize:he?Ge[0].width:null,aoMap:Me,lightMap:be,bumpMap:ze,normalMap:Ne,displacementMap:ht,emissiveMap:Ye,normalMapObjectSpace:Ne&&y.normalMapType===um,normalMapTangentSpace:Ne&&y.normalMapType===za,packedNormalMap:Ne&&y.normalMapType===za&&aM(y.normalMap.format),metalnessMap:_t,roughnessMap:vt,anisotropy:At,anisotropyMap:st,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:qt,diffuseRoughnessMap:xe,dispersion:gt,retroreflection:Lt,iridescence:Ae,iridescenceMap:ce,iridescenceThicknessMap:Ee,sheen:Ht,sheenColorMap:Pe,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:Re,specularIntensityMap:k,transmission:Ke,transmissionMap:se,thicknessMap:Q,gradientMap:Ie,opaque:y.transparent===!1&&y.blending===xo&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ce,alphaHash:$e,combine:y.combine,mapUv:je&&p(y.map.channel),aoMapUv:Me&&p(y.aoMap.channel),lightMapUv:be&&p(y.lightMap.channel),bumpMapUv:ze&&p(y.bumpMap.channel),normalMapUv:Ne&&p(y.normalMap.channel),displacementMapUv:ht&&p(y.displacementMap.channel),emissiveMapUv:Ye&&p(y.emissiveMap.channel),metalnessMapUv:_t&&p(y.metalnessMap.channel),roughnessMapUv:vt&&p(y.roughnessMap.channel),anisotropyMapUv:st&&p(y.anisotropyMap.channel),clearcoatMapUv:N&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(y.sheenRoughnessMap.channel),specularMapUv:ae&&p(y.specularMap.channel),specularColorMapUv:Re&&p(y.specularColorMap.channel),specularIntensityMapUv:k&&p(y.specularIntensityMap.channel),transmissionMapUv:se&&p(y.transmissionMap.channel),thicknessMapUv:Q&&p(y.thicknessMap.channel),alphaMapUv:ye&&p(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ne||At),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(je||ye),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&Ne===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ue,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:q.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:je&&y.map.isVideoTexture===!0&&wt.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:Ye&&y.emissiveMap.isVideoTexture===!0&&wt.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ui,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:X&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&y.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function b(y){let C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(let W in y.defines)C.push(W),C.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(_(C,y),x(C,y),C.push(i.outputColorSpace)),C.push(y.customProgramCacheKey),C.join()}function _(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbes),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function x(y,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function A(y){let C=f[y.type],W;if(C){let B=Wi[C];W=Am.clone(B.uniforms)}else W=y.uniforms;return W}function I(y,C){let W=h.get(C);return W!==void 0?++W.usedTimes:(W=new rM(i,C,y,s),c.push(W),h.set(C,W)),W}function T(y){if(--y.usedTimes===0){let C=c.indexOf(y);c[C]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function D(y){a.remove(y)}function L(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:A,acquireProgram:I,releaseProgram:T,releaseShaderCache:D,programs:c,dispose:L}}function cM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $m(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,b,_,x){let A=i[e];return A===void 0?(A={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:b,renderOrder:f.renderOrder,z:_,group:x},i[e]=A):(A.id=f.id,A.object=f,A.geometry=p,A.material=g,A.materialVariant=o(f),A.groupOrder=b,A.renderOrder=f.renderOrder,A.z=_,A.group=x),e++,A}function l(f,p,g,b,_,x,A){A.reversedDepth===!0&&(_=-_);let I=a(f,p,g,b,_,x);g.transmission>0?n.push(I):g.transparent===!0?s.push(I):t.push(I)}function c(f,p,g,b,_,x){let A=a(f,p,g,b,_,x);g.transmission>0?n.unshift(A):g.transparent===!0?s.unshift(A):t.unshift(A)}function h(f,p){t.length>1&&t.sort(f||hM),n.length>1&&n.sort(p||Ym),s.length>1&&s.sort(p||Ym)}function u(){for(let f=e,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function uM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $m,i.set(n,[o])):s>=r.length?(o=new $m,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Qe};break;case"SpotLight":t={position:new V,direction:new V,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function dM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pM=0;function mM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gM(i){let e=new fM,t=dM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new ut,o=new ut;function a(c){let h=0,u=0,f=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let p=0,g=0,b=0,_=0,x=0,A=0,I=0,T=0,D=0,L=0,y=0,C=0,W=0,B=0;c.sort(mM);for(let q=0,K=c.length;q<K;q++){let z=c[q],j=z.color,te=z.intensity,$=z.distance,de=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Zn?de=z.shadow.map.texture:de=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=j.r*te,u+=j.g*te,f+=j.b*te;else if(z.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(z.sh.coefficients[Z],te);B++}else if(z.isSunLight){let Z=e.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let le=z.shadow,ue=t.get(z);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[g]=ue,n.sunShadowMap[g]=de;let Ue=le.getViewportCount();for(let Ve=0;Ve<Ue;Ve++)n.sunShadowMatrix[b+Ve]=le.getMatrix(Ve),n.sunShadowCascade[b+Ve]=le._cascadeData[Ve];b+=Ue,g++}n.sun[p]=Z,p++}else if(z.isDirectionalLight){let Z=e.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let le=z.shadow,ue=t.get(z);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,n.directionalShadow[_]=ue,n.directionalShadowMap[_]=de,n.directionalShadowMatrix[_]=z.shadow.matrix,D++}n.directional[_]=Z,_++}else if(z.isSpotLight){let Z=e.get(z);Z.position.setFromMatrixPosition(z.matrixWorld),Z.color.copy(j).multiplyScalar(te),Z.distance=$,Z.coneCos=Math.cos(z.angle),Z.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Z.decay=z.decay,n.spot[A]=Z;let le=z.shadow;if(z.map&&(n.spotLightMap[C]=z.map,C++,le.updateMatrices(z),z.castShadow&&W++),n.spotLightMatrix[A]=le.matrix,z.castShadow){let ue=t.get(z);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,n.spotShadow[A]=ue,n.spotShadowMap[A]=de,y++}A++}else if(z.isRectAreaLight){let Z=e.get(z);Z.color.copy(j).multiplyScalar(te),Z.halfWidth.set(z.width*.5,0,0),Z.halfHeight.set(0,z.height*.5,0),n.rectArea[I]=Z,I++}else if(z.isPointLight){let Z=e.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity),Z.distance=z.distance,Z.decay=z.decay,z.castShadow){let le=z.shadow,ue=t.get(z);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,ue.shadowCameraNear=le.camera.near,ue.shadowCameraFar=le.camera.far,n.pointShadow[x]=ue,n.pointShadowMap[x]=de,n.pointShadowMatrix[x]=z.shadow.matrix,L++}n.point[x]=Z,x++}else if(z.isHemisphereLight){let Z=e.get(z);Z.skyColor.copy(z.color).multiplyScalar(te),Z.groundColor.copy(z.groundColor).multiplyScalar(te),n.hemi[T]=Z,T++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.sunLength!==p||O.directionalLength!==_||O.pointLength!==x||O.spotLength!==A||O.rectAreaLength!==I||O.hemiLength!==T||O.numSunShadows!==g||O.numDirectionalShadows!==D||O.numPointShadows!==L||O.numSpotShadows!==y||O.numSpotMaps!==C||O.numLightProbes!==B)&&(n.sun.length=p,n.directional.length=_,n.spot.length=A,n.rectArea.length=I,n.point.length=x,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+C-W,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=B,O.sunLength=p,O.directionalLength=_,O.pointLength=x,O.spotLength=A,O.rectAreaLength=I,O.hemiLength=T,O.numSunShadows=g,O.numDirectionalShadows=D,O.numPointShadows=L,O.numSpotShadows=y,O.numSpotMaps=C,O.numLightProbes=B,n.version=pM++)}function l(c,h){let u=0,f=0,p=0,g=0,b=0,_=0,x=h.matrixWorldInverse;for(let A=0,I=c.length;A<I;A++){let T=c[A];if(T.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(x),u++}else if(T.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),f++}else if(T.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),g++}else if(T.isRectAreaLight){let D=n.rectArea[b];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),b++}else if(T.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(x),p++}else if(T.isHemisphereLight){let D=n.hemi[_];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:n}}function Zm(i){let e=new gM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _M(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zm(i),e.set(s,[a])):r>=o.length?(a=new Zm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`,yM=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],SM=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Km=new ut,Ha=new V,_f=new V;function MM(i,e,t){let n=new Ps,s=new Te,r=new Te,o=new Bt,a=new uc,l=new fc,c={},h=t.maxTextureSize,u={[Hi]:wn,[wn]:Hi,[ui]:ui},f=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:xM,fragmentShader:vM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new dn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ot(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let x=this.type;this.render=function(L,y,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||L.length===0)return;this.type===Hp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let W=i.getRenderTarget(),B=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(dr),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let K=x!==this.type;K&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(j=>j.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,j=L.length;z<j;z++){let te=L[z],$=te.shadow;if($===void 0){Ze("WebGLShadowMap:",te,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let de=$.getFrameExtents();s.multiply(de),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,$.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Z,$.map===null||K===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===_o){if(te.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ei(s.x,s.y,{format:Zn,type:Tn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),$.map.texture.name=te.name+".shadowMap",$.map.depthTexture=new as(s.x,s.y,En),$.map.depthTexture.name=te.name+".shadowMapDepth",$.map.depthTexture.format=rs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn}else te.isPointLight?($.map=new Va(s.x),$.map.depthTexture=new ha(s.x,wi)):($.map=new ei(s.x,s.y),$.map.depthTexture=new as(s.x,s.y,wi)),$.map.depthTexture.name=te.name+".shadowMap",$.map.depthTexture.format=rs,this.type===fr?($.map.depthTexture.compareFunction=Z?Ju:Ku,$.map.depthTexture.minFilter=$t,$.map.depthTexture.magFilter=$t):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let le=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();te.isPointLight!==!0&&$.updateMatrices(te,C);let ue=($.camera.layers.mask&4294967294)!==0?$.camera.layers:C.layers;for(let Ue=0;Ue<le;Ue++){let Ve=$.getCamera(Ue);if(te.isPointLight){let oe=$.camera,we=$.matrix,Be=te.distance||oe.far;Be!==oe.far&&(oe.far=Be,oe.updateProjectionMatrix()),Ha.setFromMatrixPosition(te.matrixWorld),oe.position.copy(Ha),_f.copy(oe.position),_f.add(yM[Ue]),oe.up.copy(SM[Ue]),oe.lookAt(_f),oe.updateMatrixWorld(),we.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Km.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Km,oe.coordinateSystem,oe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget($.map),i.clear());let oe=$.getViewport(Ue);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),q.viewport(o)}n=$.getFrustum(Ue),T(y,C,Ve,te,ue,this.type)}$.isPointLightShadow!==!0&&this.type===_o&&A($,C),$.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(W,B,O)};function A(L,y){let C=e.update(b);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null?L.mapPass=new ei(s.x,s.y,{format:Zn,type:Tn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(y,null,C,f,b,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value.set(L.map.width,L.map.height),p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(y,null,C,p,b,null)}function I(L,y,C,W){let B=null,O=C.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)B=O;else if(B=C.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let q=B.uuid,K=y.uuid,z=c[q];z===void 0&&(z={},c[q]=z);let j=z[K];j===void 0&&(j=B.clone(),z[K]=j,y.addEventListener("dispose",D)),B=j}if(B.visible=y.visible,B.wireframe=y.wireframe,W===_o?B.side=y.shadowSide!==null?y.shadowSide:y.side:B.side=y.shadowSide!==null?y.shadowSide:u[y.side],B.alphaMap=y.alphaMap,B.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,B.map=y.map,B.clipShadows=y.clipShadows,B.clippingPlanes=y.clippingPlanes,B.clipIntersection=y.clipIntersection,B.displacementMap=y.displacementMap,B.displacementScale=y.displacementScale,B.displacementBias=y.displacementBias,B.wireframeLinewidth=y.wireframeLinewidth,B.linewidth=y.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let q=i.properties.get(B);q.light=C}return B}function T(L,y,C,W,B,O){if(L.visible===!1)return;if(L.layers.test(B)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&O===_o)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,L.matrixWorld);let z=e.update(L),j=L.material;if(Array.isArray(j)){let te=z.groups;for(let $=0,de=te.length;$<de;$++){let Z=te[$],le=j[Z.materialIndex];if(le&&le.visible){let ue=I(L,le,W,O);L.onBeforeShadow(i,L,y,C,z,ue,Z),i.renderBufferDirect(C,null,z,ue,L,Z),L.onAfterShadow(i,L,y,C,z,ue,Z)}}}else if(j.visible){let te=I(L,j,W,O);L.onBeforeShadow(i,L,y,C,z,te,null),i.renderBufferDirect(C,null,z,te,L,null),L.onAfterShadow(i,L,y,C,z,te,null)}}let K=L.children;for(let z=0,j=K.length;z<j;z++)T(K[z],y,C,W,B,O)}function D(L){L.target.removeEventListener("dispose",D);for(let C in c){let W=c[C],B=L.target.uuid;B in W&&(W[B].dispose(),delete W[B])}}}function bM(i,e){function t(){let k=!1,se=new Bt,Q=null,Ie=new Bt(0,0,0,0);return{setMask:function(ye){Q!==ye&&!k&&(i.colorMask(ye,ye,ye,ye),Q=ye)},setLocked:function(ye){k=ye},setClear:function(ye,Ce,$e,X,ve){ve===!0&&(ye*=X,Ce*=X,$e*=X),se.set(ye,Ce,$e,X),Ie.equals(se)===!1&&(i.clearColor(ye,Ce,$e,X),Ie.copy(se))},reset:function(){k=!1,Q=null,Ie.set(-1,0,0,0)}}}function n(){let k=!1,se=!1,Q=null,Ie=null,ye=null;return{setReversed:function(Ce){if(se!==Ce){let $e=e.get("EXT_clip_control");Ce?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),se=Ce;let X=ye;ye=null,this.setClear(X)}},getReversed:function(){return se},setTest:function(Ce){Ce?me(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Ce){Q!==Ce&&!k&&(i.depthMask(Ce),Q=Ce)},setFunc:function(Ce){if(se&&(Ce=Sm[Ce]),Ie!==Ce){switch(Ce){case ql:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case $l:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case Kl:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ce}},setLocked:function(Ce){k=Ce},setClear:function(Ce){ye!==Ce&&(ye=Ce,se&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){k=!1,Q=null,Ie=null,ye=null,se=!1}}}function s(){let k=!1,se=null,Q=null,Ie=null,ye=null,Ce=null,$e=null,X=null,ve=null;return{setTest:function(Ge){k||(Ge?me(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(Ge){se!==Ge&&!k&&(i.stencilMask(Ge),se=Ge)},setFunc:function(Ge,lt,J){(Q!==Ge||Ie!==lt||ye!==J)&&(i.stencilFunc(Ge,lt,J),Q=Ge,Ie=lt,ye=J)},setOp:function(Ge,lt,J){(Ce!==Ge||$e!==lt||X!==J)&&(i.stencilOp(Ge,lt,J),Ce=Ge,$e=lt,X=J)},setLocked:function(Ge){k=Ge},setClear:function(Ge){ve!==Ge&&(i.clearStencil(Ge),ve=Ge)},reset:function(){k=!1,se=null,Q=null,Ie=null,ye=null,Ce=null,$e=null,X=null,ve=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],b=null,_=!1,x=null,A=null,I=null,T=null,D=null,L=null,y=null,C=new Qe(0,0,0),W=0,B=!1,O=null,q=null,K=null,z=null,j=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,de=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=de>=1):Z.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=de>=2);let le=null,ue={},Ue=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),oe=new Bt().fromArray(Ue),we=new Bt().fromArray(Ve);function Be(k,se,Q,Ie){let ye=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(k,Ce),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Q;$e++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(se+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Ce}let Xe={};Xe[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(Kr),ze(!1),Ne(Iu),me(i.CULL_FACE),Me(dr);function me(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function We(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ct(k,se){return f[k]!==se?(i.bindFramebuffer(k,se),f[k]=se,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function je(k,se){let Q=g,Ie=!1;if(k){Q=p.get(se),Q===void 0&&(Q=[],p.set(se,Q));let ye=k.textures;if(Q.length!==ye.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,$e=ye.length;Ce<$e;Ce++)Q[Ce]=i.COLOR_ATTACHMENT0+Ce;Q.length=ye.length,Ie=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Q)}function ft(k){return b!==k?(i.useProgram(k),b=k,!0):!1}let mt={[pr]:i.FUNC_ADD,[Vp]:i.FUNC_SUBTRACT,[Wp]:i.FUNC_REVERSE_SUBTRACT};mt[Xp]=i.MIN,mt[qp]=i.MAX;let he={[Yp]:i.ZERO,[$p]:i.ONE,[Zp]:i.SRC_COLOR,[Du]:i.SRC_ALPHA,[tm]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[Uu]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[nm]:i.CONSTANT_COLOR,[im]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[rm]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(k,se,Q,Ie,ye,Ce,$e,X,ve,Ge){if(k===dr){_===!0&&(We(i.BLEND),_=!1);return}if(_===!1&&(me(i.BLEND),_=!0),k!==Gp){if(k!==x||Ge!==B){if((A!==pr||D!==pr)&&(i.blendEquation(i.FUNC_ADD),A=pr,D=pr),Ge)switch(k){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pu:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",k);break}else switch(k){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",k);break}I=null,T=null,L=null,y=null,C.set(0,0,0),W=0,x=k,B=Ge}return}ye=ye||se,Ce=Ce||Q,$e=$e||Ie,(se!==A||ye!==D)&&(i.blendEquationSeparate(mt[se],mt[ye]),A=se,D=ye),(Q!==I||Ie!==T||Ce!==L||$e!==y)&&(i.blendFuncSeparate(he[Q],he[Ie],he[Ce],he[$e]),I=Q,T=Ie,L=Ce,y=$e),(X.equals(C)===!1||ve!==W)&&(i.blendColor(X.r,X.g,X.b,ve),C.copy(X),W=ve),x=k,B=!1}function be(k,se){k.side===ui?We(i.CULL_FACE):me(i.CULL_FACE);let Q=k.side===wn;se&&(Q=!Q),ze(Q),k.blending===xo&&k.transparent===!1?Me(dr):Me(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ie=k.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(k){O!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),O=k)}function Ne(k){k!==kp?(me(i.CULL_FACE),k!==q&&(k===Iu?i.cullFace(i.BACK):k===zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),q=k}function ht(k){k!==K&&($&&i.lineWidth(k),K=k)}function Ye(k,se,Q){k?(me(i.POLYGON_OFFSET_FILL),(z!==se||j!==Q)&&(z=se,j=Q,o.getReversed()&&(se=-se,Q=-Q),i.polygonOffset(se,Q))):We(i.POLYGON_OFFSET_FILL)}function _t(k){k?me(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function vt(k){k===void 0&&(k=i.TEXTURE0+te-1),le!==k&&(i.activeTexture(k),le=k)}function At(k,se,Q){Q===void 0&&(le===null?Q=i.TEXTURE0+te-1:Q=le);let Ie=ue[Q];Ie===void 0&&(Ie={type:void 0,texture:void 0},ue[Q]=Ie),(Ie.type!==k||Ie.texture!==se)&&(le!==Q&&(i.activeTexture(Q),le=Q),i.bindTexture(k,se||Xe[k]),Ie.type=k,Ie.texture=se)}function H(){let k=ue[le];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function st(){try{i.texStorage2D(...arguments)}catch(k){at("WebGLState:",k)}}function N(){try{i.texStorage3D(...arguments)}catch(k){at("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Y(){try{i.texImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function xe(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function ce(k,se){u[k]!==se&&(i.pixelStorei(k,se),u[k]=se)}function Ee(k){oe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),oe.copy(k))}function Pe(k){we.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function ie(k,se){let Q=c.get(se);Q===void 0&&(Q=new WeakMap,c.set(se,Q));let Ie=Q.get(k);Ie===void 0&&(Ie=i.getUniformBlockIndex(se,k.name),i.uniformBlockBinding(se,Ie,Ie),Q.set(k,Ie))}function ae(k,se,Q){let ye=c.get(se).get(k);l[ye]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,Q),l[ye]=Q)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,ue={},f={},l={},p=new WeakMap,g=[],b=null,_=!1,x=null,A=null,I=null,T=null,D=null,L=null,y=null,C=new Qe(0,0,0),W=0,B=!1,O=null,q=null,K=null,z=null,j=null,oe.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:We,bindFramebuffer:Ct,drawBuffers:je,useProgram:ft,setBlending:Me,setMaterial:be,setFlipSided:ze,setCullFace:Ne,setLineWidth:ht,setPolygonOffset:Ye,setScissorTest:_t,activeTexture:vt,bindTexture:At,unbindTexture:H,compressedTexImage2D:qt,compressedTexImage3D:gt,texImage2D:w,texImage3D:Y,pixelStorei:ce,getParameter:xe,updateUBOMapping:ie,uniformBlockBinding:ae,texStorage2D:st,texStorage3D:N,texSubImage2D:Lt,texSubImage3D:Ae,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Ke,scissor:Ee,viewport:Pe,reset:Re}}function wM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,b=new FinalizationRegistry(N=>g.delete(N)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return _?new OffscreenCanvas(N,w):eo("canvas")}function A(N,w,Y){let xe=1,ce=st(N);if((ce.width>Y||ce.height>Y)&&(xe=Y/Math.max(ce.width,ce.height)),xe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ee=Math.floor(xe*ce.width),Pe=Math.floor(xe*ce.height);f===void 0&&(f=x(Ee,Pe));let ie=w?x(Ee,Pe):f;return ie.width=Ee,ie.height=Pe,ie.getContext("2d").drawImage(N,0,0,Ee,Pe),Ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Ee+"x"+Pe+")."),ie}else return"data"in N&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),N;return N}function I(N){return N.generateMipmaps}function T(N){i.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(N,w,Y,xe,ce,Ee=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pe;xe&&(Pe=e.get("EXT_texture_norm16"),Pe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8),Y===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.R16_EXT),Y===i.SHORT&&Pe&&(ie=Pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8),Y===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RG16_EXT),Y===i.SHORT&&Pe&&(ie=Pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RGB16_EXT),Y===i.SHORT&&Pe&&(ie=Pe.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){let ae=Ee?jo:wt.getTransfer(ce);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=ae===Ut?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RGBA16_EXT),Y===i.SHORT&&Pe&&(ie=Pe.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(N,w){let Y;return N?w===null||w===wi||w===_r?Y=i.DEPTH24_STENCIL8:w===En?Y=i.DEPTH32F_STENCIL8:w===Mo&&(Y=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wi||w===_r?Y=i.DEPTH_COMPONENT24:w===En?Y=i.DEPTH_COMPONENT32F:w===Mo&&(Y=i.DEPTH_COMPONENT16),Y}function C(N,w){return I(N)===!0||N.isFramebufferTexture&&N.minFilter!==rn&&N.minFilter!==$t?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function W(N){let w=new WeakRef(N);n.get(N).__ref=w,g.add(w),b.register(N,w,w)}function B(N){let w=n.get(N).__ref;w!==void 0&&(g.delete(w),b.unregister(w))}function O(N){K(N.target)}function q(N){z(N.target)}function K(N){N.removeEventListener("dispose",O),B(N),te(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function z(N){N.removeEventListener("dispose",q),B(N),de(N)}function j(){for(let N of g){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):K(w))}g.clear(),u.clear()}function te(N){let w=n.get(N);if(w.__webglInit===void 0)return;let Y=N.source,xe=p.get(Y);if(xe){let ce=xe[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&$(N),Object.keys(xe).length===0&&p.delete(Y)}n.remove(N)}function $(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let Y=N.source,xe=p.get(Y);delete xe[w.__cacheKey],o.memory.textures--}function de(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=N.depthTexture;if(Y&&Y.renderTarget===N&&K(Y),N.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let Ee=0;Ee<w.__webglFramebuffer[ce].length;Ee++)i.deleteFramebuffer(w.__webglFramebuffer[ce][Ee]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let xe=N.textures;for(let ce=0,Ee=xe.length;ce<Ee;ce++){let Pe=n.get(xe[ce]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(xe[ce])}n.remove(N)}let Z=0;function le(){Z=0}function ue(){return Z}function Ue(N){Z=N}function Ve(){let N=Z;return N>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,N}function oe(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function we(N,w){let Y=n.get(N);if(N.isVideoTexture&&Ht(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let xe=N.image;if(xe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{be(Y,N,w);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function Be(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){be(Y,N,w);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function Xe(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){be(Y,N,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function me(N,w){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){ze(Y,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let We={[hi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},Ct={[rn]:i.NEAREST,[wc]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},je={[dm]:i.NEVER,[ju]:i.ALWAYS,[pm]:i.LESS,[Ku]:i.LEQUAL,[mm]:i.EQUAL,[Ju]:i.GEQUAL,[gm]:i.GREATER,[_m]:i.NOTEQUAL};function ft(N,w){if(w.type===En&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===$t||w.magFilter===So||w.magFilter===gr||w.magFilter===ni||w.minFilter===$t||w.minFilter===So||w.minFilter===gr||w.minFilter===ni)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,We[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,We[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,We[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ct[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ct[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==gr&&w.minFilter!==ni||w.type===En&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function mt(N,w){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",O),W(w));let xe=w.source,ce=p.get(xe);ce===void 0&&(ce={},p.set(xe,ce));let Ee=oe(w);if(Ee!==N.__cacheKey){ce[Ee]===void 0&&(ce[Ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[Ee].usedTimes++;let Pe=ce[N.__cacheKey];Pe!==void 0&&(ce[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&$(w)),N.__cacheKey=Ee,N.__webglTexture=ce[Ee].texture}return Y}function he(N,w,Y){return Math.floor(Math.floor(N/Y)/w)}function Me(N,w,Y,xe){let Ee=N.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,xe,w.data);else{Ee.sort((k,se)=>k.start-se.start);let Pe=0;for(let k=1;k<Ee.length;k++){let se=Ee[Pe],Q=Ee[k],Ie=se.start+se.count,ye=he(Q.start,w.width,4),Ce=he(se.start,w.width,4);Q.start<=Ie+1&&ye===Ce&&he(Q.start+Q.count-1,w.width,4)===ye?se.count=Math.max(se.count,Q.start+Q.count-se.start):(++Pe,Ee[Pe]=Q)}Ee.length=Pe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,se=Ee.length;k<se;k++){let Q=Ee[k],Ie=Math.floor(Q.start/4),ye=Math.ceil(Q.count/4),Ce=Ie%w.width,$e=Math.floor(Ie/w.width),X=ye,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Ce,$e,X,ve,Y,xe,w.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function be(N,w,Y){let xe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xe=i.TEXTURE_3D);let ce=mt(N,w),Ee=w.source;t.bindTexture(xe,N.__webglTexture,i.TEXTURE0+Y);let Pe=n.get(Ee);if(Ee.version!==Pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ve=wt.getPrimaries(wt.workingColorSpace),Ge=w.colorSpace===gs?null:wt.getPrimaries(w.colorSpace),lt=w.colorSpace===gs||ve===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ae=A(w.image,!1,s.maxTextureSize);ae=Ke(w,ae);let Re=r.convert(w.format,w.colorSpace),k=r.convert(w.type),se=L(w.internalFormat,Re,k,w.normalized,w.colorSpace,w.isVideoTexture);ft(xe,w);let Q,Ie=w.mipmaps,ye=w.isVideoTexture!==!0,Ce=Pe.__version===void 0||ce===!0,$e=Ee.dataReady,X=C(w,ae);if(w.isDepthTexture)se=y(w.format===ps,w.type),Ce&&(ye?t.texStorage2D(i.TEXTURE_2D,1,se,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,se,ae.width,ae.height,0,Re,k,null));else if(w.isDataTexture)if(Ie.length>0){ye&&Ce&&t.texStorage2D(i.TEXTURE_2D,X,se,Ie[0].width,Ie[0].height);for(let ve=0,Ge=Ie.length;ve<Ge;ve++)Q=Ie[ve],ye?$e&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Q.width,Q.height,Re,k,Q.data):t.texImage2D(i.TEXTURE_2D,ve,se,Q.width,Q.height,0,Re,k,Q.data);w.generateMipmaps=!1}else ye?(Ce&&t.texStorage2D(i.TEXTURE_2D,X,se,ae.width,ae.height),$e&&Me(w,ae,Re,k)):t.texImage2D(i.TEXTURE_2D,0,se,ae.width,ae.height,0,Re,k,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ye&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,se,Ie[0].width,Ie[0].height,ae.depth);for(let ve=0,Ge=Ie.length;ve<Ge;ve++)if(Q=Ie[ve],w.format!==ln)if(Re!==null)if(ye){if($e)if(w.layerUpdates.size>0){let lt=hf(Q.width,Q.height,w.format,w.type);for(let J of w.layerUpdates){let Rt=Q.data.subarray(J*lt/Q.data.BYTES_PER_ELEMENT,(J+1)*lt/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,J,Q.width,Q.height,1,Re,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Q.width,Q.height,ae.depth,Re,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,se,Q.width,Q.height,ae.depth,0,Q.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Q.width,Q.height,ae.depth,Re,k,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,se,Q.width,Q.height,ae.depth,0,Re,k,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ye&&Ce&&t.texStorage2D(i.TEXTURE_2D,X,se,Ie[0].width,Ie[0].height);for(let ve=0,Ge=Ie.length;ve<Ge;ve++)Q=Ie[ve],w.format!==ln?Re!==null?ye?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Q.width,Q.height,Re,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,se,Q.width,Q.height,0,Q.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?$e&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Q.width,Q.height,Re,k,Q.data):t.texImage2D(i.TEXTURE_2D,ve,se,Q.width,Q.height,0,Re,k,Q.data)}else if(w.isDataArrayTexture)if(ye){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,se,ae.width,ae.height,ae.depth),$e)if(w.layerUpdates.size>0){let ve=hf(ae.width,ae.height,w.format,w.type);for(let Ge of w.layerUpdates){let lt=ae.data.subarray(Ge*ve/ae.data.BYTES_PER_ELEMENT,(Ge+1)*ve/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,ae.width,ae.height,1,Re,k,lt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Re,k,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ae.width,ae.height,ae.depth,0,Re,k,ae.data);else if(w.isData3DTexture)ye?(Ce&&t.texStorage3D(i.TEXTURE_3D,X,se,ae.width,ae.height,ae.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Re,k,ae.data)):t.texImage3D(i.TEXTURE_3D,0,se,ae.width,ae.height,ae.depth,0,Re,k,ae.data);else if(w.isFramebufferTexture){if(Ce)if(ye)t.texStorage2D(i.TEXTURE_2D,X,se,ae.width,ae.height);else{let ve=ae.width,Ge=ae.height;for(let lt=0;lt<X;lt++)t.texImage2D(i.TEXTURE_2D,lt,se,ve,Ge,0,Re,k,null),ve>>=1,Ge>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),ae.parentNode!==ve){ve.appendChild(ae),u.add(w),ve.onpaint=Ge=>{let lt=Ge.changedElements;for(let J of u)lt.includes(J.image)&&(J.needsUpdate=!0)},ve.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let lt=i.RGBA,J=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,J,Rt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(ye&&Ce){let ve=st(Ie[0]);t.texStorage2D(i.TEXTURE_2D,X,se,ve.width,ve.height)}for(let ve=0,Ge=Ie.length;ve<Ge;ve++)Q=Ie[ve],ye?$e&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re,k,Q):t.texImage2D(i.TEXTURE_2D,ve,se,Re,k,Q);w.generateMipmaps=!1}else if(ye){if(Ce){let ve=st(ae);t.texStorage2D(i.TEXTURE_2D,X,se,ve.width,ve.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,k,ae)}else t.texImage2D(i.TEXTURE_2D,0,se,Re,k,ae);I(w)&&w.mipmapsAutoUpdate===!0&&T(xe),Pe.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ze(N,w,Y){if(w.image.length!==6)return;let xe=mt(N,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let Ee=n.get(ce);if(ce.version!==Ee.__version||xe===!0){t.activeTexture(i.TEXTURE0+Y);let Pe=wt.getPrimaries(wt.workingColorSpace),ie=w.colorSpace===gs?null:wt.getPrimaries(w.colorSpace),ae=w.colorSpace===gs||Pe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Re=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,se=[];for(let J=0;J<6;J++)!Re&&!k?se[J]=A(w.image[J],!0,s.maxCubemapSize):se[J]=k?w.image[J].image:w.image[J],se[J]=Ke(w,se[J]);let Q=se[0],Ie=r.convert(w.format,w.colorSpace),ye=r.convert(w.type),Ce=L(w.internalFormat,Ie,ye,w.normalized,w.colorSpace),$e=w.isVideoTexture!==!0,X=Ee.__version===void 0||xe===!0,ve=ce.dataReady,Ge=C(w,Q);ft(i.TEXTURE_CUBE_MAP,w);let lt;if(w.isDepthTexture){if(Ce=y(w.format===ps,w.type),X)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,Q.width,Q.height);else for(let J=0;J<6;J++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ce,Q.width,Q.height,0,Ie,ye,null)}else if(Re){$e&&X&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Ce,Q.width,Q.height);for(let J=0;J<6;J++){lt=se[J].mipmaps;for(let Rt=0;Rt<lt.length;Rt++){let bt=lt[Rt];w.format!==ln?Ie!==null?$e?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,0,0,bt.width,bt.height,Ie,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,Ce,bt.width,bt.height,0,bt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,0,0,bt.width,bt.height,Ie,ye,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,Ce,bt.width,bt.height,0,Ie,ye,bt.data)}}}else{if(lt=w.mipmaps,$e&&X){lt.length>0&&Ge++;let J=st(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Ce,J.width,J.height)}for(let J=0;J<6;J++)if(k){$e?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,se[J].width,se[J].height,Ie,ye,se[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ce,se[J].width,se[J].height,0,Ie,ye,se[J].data);for(let Rt=0;Rt<lt.length;Rt++){let nn=lt[Rt].image[J].image;$e?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,0,0,nn.width,nn.height,Ie,ye,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,Ce,nn.width,nn.height,0,Ie,ye,nn.data)}}else{$e?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ie,ye,se[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ce,Ie,ye,se[J]);for(let Rt=0;Rt<lt.length;Rt++){let bt=lt[Rt];$e?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,0,0,Ie,ye,bt.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,Ce,Ie,ye,bt.image[J])}}}I(w)&&w.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Ee.__version=ce.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ne(N,w,Y,xe,ce,Ee){let Pe=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),ae=L(Y.internalFormat,Pe,ie,Y.normalized,Y.colorSpace),Re=n.get(w),k=n.get(Y);if(k.__renderTarget=w,!Re.__hasExternalTextures){let se=Math.max(1,w.width>>Ee),Q=Math.max(1,w.height>>Ee);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Ee,ae,se,Q,w.depth,0,Pe,ie,null):t.texImage2D(ce,Ee,ae,se,Q,0,Pe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ce,k.__webglTexture,0,Lt(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,ce,k.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(N,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let xe=w.depthTexture,ce=xe&&xe.isDepthTexture?xe.type:null,Ee=y(w.stencilBuffer,ce),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(w),Ee,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(w),Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,N)}else{let xe=w.textures;for(let ce=0;ce<xe.length;ce++){let Ee=xe[ce],Pe=r.convert(Ee.format,Ee.colorSpace),ie=r.convert(Ee.type),ae=L(Ee.internalFormat,Pe,ie,Ee.normalized,Ee.colorSpace);Ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(w),ae,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(w),ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(N,w,Y){let xe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(w.depthTexture);ce.__renderTarget=w;let Ee=xe?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||Ee.width!==w.width||Ee.height!==w.height)&&(Ee.width=w.width,Ee.height=w.height,w.depthTexture.needsUpdate=!0),xe?me(w.depthTexture,0):we(w.depthTexture,0);let Pe=ce.__webglTexture,ie=Lt(w),ae=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Re=w.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===rs)Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ae,Pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ae,Pe,0);else if(w.depthTexture.format===ps)Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ae,Pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ae,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(N){let w=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let xe=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xe){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xe.removeEventListener("dispose",ce)};xe.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=xe}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let xe=0;xe<6;xe++)Ye(w.__webglFramebuffer[xe],N,xe);else N.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],N,0):Ye(w.__webglFramebuffer,N,0);else if(Y){w.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[xe]),w.__webglDepthbuffer[xe]===void 0)w.__webglDepthbuffer[xe]=i.createRenderbuffer(),ht(w.__webglDepthbuffer[xe],N,!1);else{let ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Ee)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ht(w.__webglDepthbuffer,N,!1);else{let ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(N,w,Y){let xe=n.get(N);w!==void 0&&Ne(xe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&_t(N)}function At(N){let w=N.texture,Y=n.get(N),xe=n.get(w);N.addEventListener("dispose",q),W(N);let ce=N.textures,Ee=N.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=w.version,o.memory.textures++),Ee){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let ae=0;ae<w.mipmaps.length;ae++)Y.__webglFramebuffer[ie][ae]=i.createFramebuffer()}else Y.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ie=0,ae=ce.length;ie<ae;ie++){let Re=n.get(ce[ie]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ae(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let ae=ce[ie];Y.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Re=r.convert(ae.format,ae.colorSpace),k=r.convert(ae.type),se=L(ae.internalFormat,Re,k,ae.normalized,ae.colorSpace,N.isXRRenderTarget===!0),Q=Lt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,se,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),ft(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)Ne(Y.__webglFramebuffer[ie][ae],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else Ne(Y.__webglFramebuffer[ie],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);I(w)?T(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ie=0,ae=ce.length;ie<ae;ie++){let Re=ce[ie],k=n.get(Re),se=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,k.__webglTexture),ft(se,Re),Ne(Y.__webglFramebuffer,N,Re,i.COLOR_ATTACHMENT0+ie,se,0),I(Re)&&T(se)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ie=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,xe.__webglTexture),ft(ie,w),w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)Ne(Y.__webglFramebuffer[ae],N,w,i.COLOR_ATTACHMENT0,ie,ae);else Ne(Y.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,ie,0);I(w)?T(ie):w.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&_t(N)}function H(N){let w=N.textures;for(let Y=0,xe=w.length;Y<xe;Y++){let ce=w[Y];if(I(ce)&&ce.mipmapsAutoUpdate===!0){let Ee=D(N),Pe=n.get(ce).__webglTexture;t.bindTexture(Ee,Pe),T(Ee),t.unbindTexture()}}}let qt=[];function gt(N){if(N.samples>0){if(Ae(N)===!1){let w=N.textures,Y=N.width,xe=N.height,ce=i.COLOR_BUFFER_BIT,Ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(N),ie=w.length>1;if(ie)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let k=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Y,xe,0,0,Y,xe,ce,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+Re),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&qt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let k=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Lt(N){return Math.min(s.maxSamples,N.samples)}function Ae(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ht(N){let w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function Ke(N,w){let Y=N.colorSpace,xe=N.format,ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==jt&&Y!==gs&&(wt.getTransfer(Y)===Ut?(xe!==ln||ce!==$n)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Y)),w}function st(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=Ue,this.setTexture2D=we,this.setTexture2DArray=Be,this.setTexture3D=Xe,this.setTextureCube=me,this.rebindTextures=vt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Ae,this.dispose=j}function EM(i,e){function t(n,s=gs){let r,o=wt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===ln)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===ms)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===Na||n===Da||n===Ua||n===Oa)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Nc||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Oc||n===Fc||n===Bc||n===kc||n===Fa||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Oc)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bc)return r.COMPRESSED_R11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Kc||n===Jc||n===jc||n===Qc||n===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===Ba||n===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ki({vertexShader:TM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,b=typeof XRWebGLBinding<"u",_=new wf,x={},A=t.getContextAttributes(),I=null,T=null,D=[],L=[],y=new Te,C=null,W=null,B=new un;B.viewport=new Bt;let O=new un;O.viewport=new Bt;let q=[B,O],K=new yc,z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let we=D[oe];return we===void 0&&(we=new so,D[oe]=we),we.getTargetRaySpace()},this.getControllerGrip=function(oe){let we=D[oe];return we===void 0&&(we=new so,D[oe]=we),we.getGripSpace()},this.getHand=function(oe){let we=D[oe];return we===void 0&&(we=new so,D[oe]=we),we.getHandSpace()};function te(oe){let we=L.indexOf(oe.inputSource);if(we===-1)return;let Be=D[we];Be!==void 0&&(Be.update(oe.inputSource,oe.frame,c||o),Be.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",de);for(let oe=0;oe<D.length;oe++){let we=L[oe];we!==null&&(L[oe]=null,D[oe].disconnect(we))}z=null,j=null,_.reset();for(let oe in x)delete x[oe];if(e.setRenderTarget(I),p=null,f=null,u=null,s=null,T=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(y.width,y.height,!1),W!==null){let oe=W.camera;oe.fov=W.fov,oe.zoom=W.zoom,oe.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",$),s.addEventListener("inputsourceschange",de),A.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Xe=null,me=null;A.depth&&(me=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=A.stencil?ps:rs,Xe=A.stencil?_r:wi);let We={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ei(f.textureWidth,f.textureHeight,{format:ln,type:$n,depthTexture:new as(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Be={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ei(p.framebufferWidth,p.framebufferHeight,{format:ln,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function de(oe){for(let we=0;we<oe.removed.length;we++){let Be=oe.removed[we],Xe=L.indexOf(Be);Xe>=0&&(L[Xe]=null,D[Xe].disconnect(Be))}for(let we=0;we<oe.added.length;we++){let Be=oe.added[we],Xe=L.indexOf(Be);if(Xe===-1){for(let We=0;We<D.length;We++)if(We>=L.length){L.push(Be),Xe=We;break}else if(L[We]===null){L[We]=Be,Xe=We;break}if(Xe===-1)break}let me=D[Xe];me&&me.connect(Be)}}function Z(oe,we){we===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(we.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let we=oe.near,Be=oe.far;_.texture!==null&&(_.depthNear>0&&(we=_.depthNear),_.depthFar>0&&(Be=_.depthFar)),K.near=O.near=B.near=we,K.far=O.far=B.far=Be,(z!==K.near||j!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),z=K.near,j=K.far),K.layers.mask=oe.layers.mask|6,B.layers.mask=K.layers.mask&-5,O.layers.mask=K.layers.mask&-3;let Xe=oe.parent,me=K.cameras;Z(K,Xe);for(let We=0;We<me.length;We++)Z(me[We],Xe);K.projectionMatrix.copy(B.projectionMatrix),K.projectionMatrixInverse.copy(B.projectionMatrixInverse),W===null&&oe.isPerspectiveCamera&&(W={camera:oe,fov:oe.fov,zoom:oe.zoom}),le(oe,K,Xe)};function le(oe,we,Be){Be===null?oe.matrix.copy(we.matrixWorld):(oe.matrix.copy(Be.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(we.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(we.projectionMatrix),oe.projectionMatrixInverse.copy(we.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=nr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(K)},this.getCameraTexture=function(oe){return x[oe]};let ue=null;function Ue(oe,we){if(h=we.getViewerPose(c||o),g=we,h!==null){let Be=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Xe=!1;Be.length!==K.cameras.length&&(K.cameras.length=0,Xe=!0);for(let je=0;je<Be.length;je++){let ft=Be[je],mt=null;if(p!==null)mt=p.getViewport(ft);else{let Me=u.getViewSubImage(f,ft);mt=Me.viewport,je===0&&(e.setRenderTargetTextures(T,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(T))}let he=q[je];he===void 0&&(he=new un,he.layers.enable(je),he.viewport=new Bt,q[je]=he),he.matrix.fromArray(ft.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ft.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(mt.x,mt.y,mt.width,mt.height),je===0&&(K.matrix.copy(he.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Xe===!0&&K.cameras.push(he)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let je=u.getDepthInformation(Be[0]);je&&je.isValid&&je.texture&&_.init(je,s.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<Be.length;je++){let ft=Be[je].camera;if(ft){let mt=x[ft];mt||(mt=new ua,x[ft]=mt);let he=u.getCameraImage(ft);mt.sourceTexture=he}}}}for(let Be=0;Be<D.length;Be++){let Xe=L[Be],me=D[Be];Xe!==null&&me!==void 0&&me.update(Xe,we,c||o)}ue&&ue(oe,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),g=null}let Ve=new Jm;Ve.setAnimationLoop(Ue),this.setAnimationLoop=function(oe){ue=oe},this.dispose=function(){}}},RM=new ut,ag=new dt;ag.set(-1,0,0,0,1,0,0,0,1);function CM(i,e){function t(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,af(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,A,I,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),u(_,x)):x.isMeshPhongMaterial?(r(_,x),h(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),f(_,x),x.isMeshPhysicalMaterial&&p(_,x,T)):x.isMeshMatcapMaterial?(r(_,x),g(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),b(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(o(_,x),x.isLineDashedMaterial&&a(_,x)):x.isPointsMaterial?l(_,x,A,I):x.isSpriteMaterial?c(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,t(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===wn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,t(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===wn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,t(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,t(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let A=e.get(x),I=A.envMap,T=A.envMapRotation;I&&(_.envMap.value=I,_.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(T)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(ag),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,_.aoMapTransform))}function o(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform))}function a(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function l(_,x,A,I){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*A,_.scale.value=I*.5,x.map&&(_.map.value=x.map,t(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function c(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function h(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function u(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function f(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function p(_,x,A){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,x){x.matcap&&(_.matcap.value=x.matcap)}function b(_,x){let A=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function IM(i,e,t,n){let s={},r={};function o(A,I){let T=I.program;n.uniformBlockBinding(A,T,s[A.id])}function a(A,I){let T=s[A.id];T===void 0&&(g(A),T=l(A),s[A.id]=T,A.addEventListener("dispose",_));let D=I.program;n.updateUBOMapping(A,D);let L=e.render.frame;r[A.id]!==L&&(c(A),r[A.id]=L)}function l(A){let I=i.createBuffer(),T=A.__size,D=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,T,D),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(A){let I=s[A.id],T=A.uniforms,D=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let L=0,y=T.length;L<y;L++){let C=T[L];if(Array.isArray(C))for(let W=0,B=C.length;W<B;W++)h(C[W],L,W,D);else h(C,L,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,I,T,D){if(f(A,I,T,D)===!0){let L=A.__offset,y=A.value;if(Array.isArray(y)){let C=0;for(let W=0;W<y.length;W++){let B=y[W],O=b(B,!0);u(B,A.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}function u(A,I,T){typeof A=="number"||typeof A=="boolean"?I[T]=A:A.isMatrix3?(I[T]=A.elements[0],I[T+1]=A.elements[1],I[T+2]=A.elements[2],I[T+3]=0,I[T+4]=A.elements[3],I[T+5]=A.elements[4],I[T+6]=A.elements[5],I[T+7]=0,I[T+8]=A.elements[6],I[T+9]=A.elements[7],I[T+10]=A.elements[8],I[T+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-T),T):A.toArray(I,T)}function f(A,I,T,D){let L=A.value,y=I+"_"+T;if(Array.isArray(L)){D[y]===void 0&&(D[y]=[]);let C=D[y],W=!1;for(let B=0;B<L.length;B++)p(L[B],C,B)===!0&&(W=!0);return W}return p(L,D,y)}function p(A,I,T){if(I[T]===void 0)return typeof A=="number"||typeof A=="boolean"?I[T]=A:ArrayBuffer.isView(A)?I[T]=A.slice():I[T]=A.clone(),!0;{let D=I[T];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return I[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function g(A){let I=A.uniforms,T=0,D=16;for(let y=0,C=I.length;y<C;y++){let W=Array.isArray(I[y])?I[y]:[I[y]];for(let B=0,O=W.length;B<O;B++){let q=W[B],K=Array.isArray(q.value)?q.value:[q.value],z=Array.isArray(I[y])||Array.isArray(q.value),j=T;for(let $=0,de=K.length;$<de;$++){let Z=K[$],le=b(Z,z),ue=T%D,Ue=ue%le.boundary,Ve=ue+Ue;T+=Ue,Ve!==0&&D-Ve<le.storage&&(T+=D-Ve),$===0&&(j=T),T+=le.storage}let te=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new te((T-j)/Float32Array.BYTES_PER_ELEMENT),q.__offset=j}}let L=T%D;return L>0&&(T+=D-L),A.__size=T,A.__cache={},this}function b(A,I){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function _(A){let I=A.target;I.removeEventListener("dispose",_),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function x(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:o,update:a,dispose:x}}var PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function LM(){return Vi===null&&(Vi=new Is(PM,16,16,Zn,Tn),Vi.name="DFG_LUT",Vi.minFilter=$t,Vi.magFilter=$t,Vi.wrapS=Wn,Vi.wrapT=Wn,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var uh=class{constructor(e={}){let{canvas:t=xm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=$n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=p,_=new Set([Ic,Cc,Rc]),x=new Set([$n,wi,Mo,_r,Tc,Ac]),A=new Uint32Array(4),I=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},D=null,L=null,y=[],C=[],W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,O=!1,q=null,K=null,z=null,j=null;this._outputColorSpace=Kt;let te=0,$=0,de=null,Z=-1,le=null,ue=new Bt,Ue=new Bt,Ve=null,oe=new Qe(0),we=0,Be=t.width,Xe=t.height,me=1,We=null,Ct=null,je=new Bt(0,0,Be,Xe),ft=new Bt(0,0,Be,Xe),mt=!1,he=new Ps,Me=new tc,be=!1,ze=!1,Ne=new ut,ht=new V,Ye=new Bt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function At(){return de===null?me:1}let H=n;function qt(d,v){return t.getContext(d,v)}let gt,Lt,Ae,Ht,Ke,st,N,w,Y,xe,ce,Ee,Pe,ie,ae,Re,k,se,Q,Ie,ye,Ce,$e;try{let d={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",J,!1),H===null){let v="webgl2";if(H=qt(v,d),H===null)throw qt(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}X()}catch(d){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",J,!1),at("WebGLRenderer: "+d.message),d}function X(){gt=new Gy(H),gt.init(),ye=new EM(H,gt),Lt=new Py(H,gt,e,ye),Ae=new bM(H,gt),Lt.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),K=H.createFramebuffer(),z=H.createFramebuffer(),j=H.createFramebuffer(),Ht=new Xy(H),Ke=new cM,st=new wM(H,gt,Ae,Ke,Lt,ye,Ht),N=new Hy(B),w=new Y_(H),Ce=new Cy(H,w),Y=new Vy(H,w,Ht,Ce),xe=new Yy(H,Y,w,Ce,Ht),se=new qy(H,Lt,st),ae=new Ly(Ke),ce=new lM(B,N,gt,Lt,Ce,ae),Ee=new CM(B,Ke),Pe=new uM,ie=new _M(gt),k=new Ry(B,N,Ae,xe,g,l),Re=new MM(B,xe,Lt),$e=new IM(H,Ht,Lt,Ae),Q=new Iy(H,gt,Ht),Ie=new Wy(H,gt,Ht),Ht.programs=ce.programs,B.capabilities=Lt,B.extensions=gt,B.properties=Ke,B.renderLists=Pe,B.shadowMap=Re,B.state=Ae,B.info=Ht}b!==$n&&(W=new Zy(b,t.width,t.height,a,s,r));let ve=new Ef(B,H);this.xr=ve,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let d=gt.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){let d=gt.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(d){d!==void 0&&(me=d,this.setSize(Be,Xe,!1))},this.getSize=function(d){return d.set(Be,Xe)},this.setSize=function(d,v,E=!0){if(ve.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=d,Xe=v,t.width=Math.floor(d*me),t.height=Math.floor(v*me),E===!0&&(t.style.width=d+"px",t.style.height=v+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,d,v)},this.getDrawingBufferSize=function(d){return d.set(Be*me,Xe*me).floor()},this.setDrawingBufferSize=function(d,v,E){Be=d,Xe=v,me=E,t.width=Math.floor(d*E),t.height=Math.floor(v*E),this.setViewport(0,0,d,v)},this.setEffects=function(d){if(b===$n){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let v=0;v<d.length;v++)if(d[v].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(ue)},this.getViewport=function(d){return d.copy(je)},this.setViewport=function(d,v,E,R){d.isVector4?je.set(d.x,d.y,d.z,d.w):je.set(d,v,E,R),Ae.viewport(ue.copy(je).multiplyScalar(At()).round())},this.getScissor=function(d){return d.copy(ft)},this.setScissor=function(d,v,E,R){d.isVector4?ft.set(d.x,d.y,d.z,d.w):ft.set(d,v,E,R),Ae.scissor(Ue.copy(ft).multiplyScalar(At()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(d){Ae.setScissorTest(mt=d)},this.setOpaqueSort=function(d){We=d},this.setTransparentSort=function(d){Ct=d},this.getClearColor=function(d){return d.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(d=!0,v=!0,E=!0){let R=0;if(d){let S=!1;if(de!==null){let M=de.texture.format;S=_.has(M)}if(S){let M=de.texture.type,P=x.has(M),U=k.getClearColor(),F=k.getClearAlpha(),G=U.r,re=U.g,ee=U.b;P?(A[0]=G,A[1]=re,A[2]=ee,A[3]=F,H.clearBufferuiv(H.COLOR,0,A)):(I[0]=G,I[1]=re,I[2]=ee,I[3]=F,H.clearBufferiv(H.COLOR,0,I))}else R|=H.COLOR_BUFFER_BIT}v&&(R|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),E&&(R|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&H.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),q=d},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",J,!1),k.dispose(),Pe.dispose(),ie.dispose(),st.dispose(),Ke.dispose(),N.dispose(),xe.dispose(),Y.dispose(),Ce.dispose(),$e.dispose(),ce.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",vs),ve.removeEventListener("sessionend",Je),vi.stop()};function Ge(d){d.preventDefault(),Qo("WebGLRenderer: Context Lost."),O=!0}function lt(){Qo("WebGLRenderer: Context Restored."),O=!1;let d=Ht.autoReset,v=Re.enabled,E=Re.autoUpdate,R=Re.needsUpdate,S=Re.type;X(),Ht.autoReset=d,Re.enabled=v,Re.autoUpdate=E,Re.needsUpdate=R,Re.type=S}function J(d){at("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function Rt(d){let v=d.target;v.removeEventListener("dispose",Rt),bt(v)}function bt(d){nn(d),Ke.remove(d)}function nn(d){let v=Ke.get(d).programs;v!==void 0&&(v.forEach(function(E){ce.releaseProgram(E)}),d.isShaderMaterial&&ce.releaseShaderCache(d))}this.renderBufferDirect=function(d,v,E,R,S,M){v===null&&(v=_t);let P=S.isMesh&&S.matrixWorld.determinantAffine()<0,U=Nr(d,v,E,R,S);Ae.setMaterial(R,P);let F=E.index,G=1;if(R.wireframe===!0){if(F=Y.getWireframeAttribute(E),F===void 0)return;G=2}let re=E.drawRange,ee=E.attributes.position,ne=re.start*G,pe=(re.start+re.count)*G;M!==null&&(ne=Math.max(ne,M.start*G),pe=Math.min(pe,(M.start+M.count)*G)),F!==null?(ne=Math.max(ne,0),pe=Math.min(pe,F.count)):ee!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,ee.count));let ge=pe-ne;if(ge<0||ge===1/0)return;Ce.setup(S,R,U,E,F);let _e,Le=Q;if(F!==null&&(_e=w.get(F),Le=Ie,Le.setIndex(_e)),S.isMesh)R.wireframe===!0?(Ae.setLineWidth(R.wireframeLinewidth*At()),Le.setMode(H.LINES)):Le.setMode(H.TRIANGLES);else if(S.isLine){let et=R.linewidth;et===void 0&&(et=1),Ae.setLineWidth(et*At()),S.isLineSegments?Le.setMode(H.LINES):S.isLineLoop?Le.setMode(H.LINE_LOOP):Le.setMode(H.LINE_STRIP)}else S.isPoints?Le.setMode(H.POINTS):S.isSprite&&Le.setMode(H.TRIANGLES);if(S.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Le.renderMultiDraw(S._multiDrawStarts,S._multiDrawCounts,S._multiDrawCount);else{let et=S._multiDrawStarts,fe=S._multiDrawCounts,rt=S._multiDrawCount,Se=F?w.get(F).bytesPerElement:1,Oe=Ke.get(R).currentProgram.getUniforms();for(let Fe=0;Fe<rt;Fe++)Oe.setValue(H,"_gl_DrawID",Fe),Le.render(et[Fe]/Se,fe[Fe])}else if(S.isInstancedMesh)Le.renderInstances(ne,ge,S.count);else if(E.isInstancedBufferGeometry){let et=E._maxInstanceCount!==void 0?E._maxInstanceCount:1/0,fe=Math.min(E.instanceCount,et);Le.renderInstances(ne,ge,fe)}else Le.render(ne,ge)};function Rr(d,v,E,R){q!==null&&d.isNodeMaterial&&q.setObject(R,d),be===!0&&ae.setState(d,E,!1),d.transparent===!0&&d.side===ui&&d.forceSinglePass===!1?(d.side=wn,d.needsUpdate=!0,Kn(d,v,R),d.side=Hi,d.needsUpdate=!0,Kn(d,v,R),d.side=ui):Kn(d,v,R)}this.compile=function(d,v,E=null){E===null&&(E=d),q!==null&&q.renderStart(d,v,E),L=ie.get(E),L.init(v),C.push(L),E.traverseVisible(function(S){S.isLight&&S.layers.test(v.layers)&&(L.pushLight(S),S.castShadow&&L.pushShadow(S))}),d!==E&&d.traverseVisible(function(S){S.isLight&&S.layers.test(v.layers)&&(L.pushLight(S),S.castShadow&&L.pushShadow(S))}),L.setupLights(),q!==null&&q.updateLights(L.state.lightsArray),ze=this.localClippingEnabled,be=ae.init(this.clippingPlanes,ze),be===!0&&ae.setGlobalState(this.clippingPlanes,v),q!==null&&Re.render(L.state.shadowsArray,E,v);let R=new Set;return d.traverse(function(S){if(!(S.isMesh||S.isPoints||S.isLine||S.isSprite))return;let M=S.material;if(M)if(Array.isArray(M))for(let P=0;P<M.length;P++){let U=M[P];Rr(U,E,v,S),R.add(U)}else Rr(M,E,v,S),R.add(M)}),L=C.pop(),q!==null&&q.renderEnd(),R},this.compileAsync=function(d,v,E=null){let R=this.compile(d,v,E);return new Promise(S=>{function M(){if(R.forEach(function(P){let F=Ke.get(P).currentProgram;(F===void 0||F.isReady())&&R.delete(P)}),R.size===0){S(d);return}setTimeout(M,10)}gt.get("KHR_parallel_shader_compile")!==null?M():setTimeout(M,10)})};let _n=null;function Cr(d){_n&&_n(d)}function vs(){vi.stop()}function Je(){vi.start()}let vi=new Jm;vi.setAnimationLoop(Cr),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(d){_n=d,ve.setAnimationLoop(d),d===null?vi.stop():vi.start()},ve.addEventListener("sessionstart",vs),ve.addEventListener("sessionend",Je),this.render=function(d,v){if(v!==void 0&&v.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;q!==null&&q.renderStart(d,v);let E=ve.enabled===!0&&ve.isPresenting===!0,R=W!==null&&(de===null||E)&&W.begin(B,de);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(v),v=ve.getCamera()),d.isScene===!0&&d.onBeforeRender(B,d,v,de),L=ie.get(d,C.length),L.init(v),L.state.textureUnits=st.getTextureUnits(),C.push(L),Ne.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?Me.setFromArrayCamera(v):he.setFromProjectionMatrix(Ne,ci,v.reversedDepth),ze=this.localClippingEnabled,be=ae.init(this.clippingPlanes,ze),D=Pe.get(d,y.length),D.init(),y.push(D),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let P=B.xr.getDepthSensingMesh();P!==null&&ys(P,v,-1/0,B.sortObjects)}ys(d,v,0,B.sortObjects),D.finish(),q!==null&&q.updateLights(L.state.lightsArray),B.sortObjects===!0&&D.sort(We,Ct),vt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,vt&&k.addToRenderList(D,d),this.info.autoReset===!0&&this.info.reset(),be===!0&&ae.beginShadows();let S=L.state.shadowsArray;if(Re.render(S,d,v),be===!0&&ae.endShadows(),(R&&W.hasRenderPass())===!1){let P=D.opaque,U=D.transmissive;if(L.setupLights(),v.isArrayCamera){let F=v.cameras;if(U.length>0)for(let G=0,re=F.length;G<re;G++){let ee=F[G];qs(P,U,d,ee)}vt&&k.render(d);for(let G=0,re=F.length;G<re;G++){let ee=F[G];Xs(D,d,ee,ee.viewport)}}else U.length>0&&qs(P,U,d,v),vt&&k.render(d),Xs(D,d,v)}de!==null&&$===0&&(st.updateMultisampleRenderTarget(de),st.updateRenderTargetMipmap(de)),R&&W.end(B),d.isScene===!0&&d.onAfterRender(B,d,v),Ce.resetDefaultState(),Z=-1,le=null,C.pop(),C.length>0?(L=C[C.length-1],st.setTextureUnits(L.state.textureUnits),be===!0&&ae.setGlobalState(B.clippingPlanes,L.state.camera)):L=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,q!==null&&q.renderEnd()};function ys(d,v,E,R){if(d.visible===!1)return;if(d.layers.test(v.layers)){if(d.isGroup)E=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(v);else if(d.isLight)L.pushLight(d),d.castShadow&&L.pushShadow(d);else if(d.isSprite){let P=v.isArrayCamera?Me:he;if(!d.frustumCulled||d.intersectsFrustum(P)){R&&Ye.setFromMatrixPosition(d.matrixWorld).applyMatrix4(Ne);let U=xe.update(d),F=d.material;F.visible&&D.push(d,U,F,E,Ye.z,null,v)}}else if(d.isMesh||d.isLine||d.isPoints){let P=v.isArrayCamera?Me:he;if(!d.frustumCulled||d.intersectsFrustum(P)){let U=xe.update(d),F=d.material;if(R&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),Ye.copy(d.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),Ye.copy(U.boundingSphere.center)),Ye.applyMatrix4(d.matrixWorld).applyMatrix4(Ne)),Array.isArray(F)){let G=U.groups;for(let re=0,ee=G.length;re<ee;re++){let ne=G[re],pe=F[ne.materialIndex];pe&&pe.visible&&D.push(d,U,pe,E,Ye.z,ne,v)}}else F.visible&&D.push(d,U,F,E,Ye.z,null,v)}}}let M=d.children;for(let P=0,U=M.length;P<U;P++)ys(M[P],v,E,R)}function Xs(d,v,E,R){let{opaque:S,transmissive:M,transparent:P}=d;L.setupLightsView(E),be===!0&&ae.setGlobalState(B.clippingPlanes,E),R&&Ae.viewport(ue.copy(R)),S.length>0&&$i(S,v,E),M.length>0&&$i(M,v,E),P.length>0&&$i(P,v,E),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function qs(d,v,E,R){if((E.isScene===!0?E.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[R.id]===void 0){let ne=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[R.id]=new ei(1,1,{generateMipmaps:!0,type:ne?Tn:$n,minFilter:ni,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let M=L.state.transmissionRenderTarget[R.id],P=R.viewport||ue;M.setSize(P.z*B.transmissionResolutionScale,P.w*B.transmissionResolutionScale);let U=B.getRenderTarget(),F=B.getActiveCubeFace(),G=B.getActiveMipmapLevel();B.setRenderTarget(M),B.getClearColor(oe),we=B.getClearAlpha(),we<1&&B.setClearColor(16777215,.5),B.clear(),vt&&k.render(E);let re=B.toneMapping;B.toneMapping=Gi;let ee=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),L.setupLightsView(R),be===!0&&ae.setGlobalState(B.clippingPlanes,R),$i(d,E,R),st.updateMultisampleRenderTarget(M),st.updateRenderTargetMipmap(M),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let pe=0,ge=v.length;pe<ge;pe++){let _e=v[pe],{object:Le,geometry:et,material:fe,group:rt}=_e;if(fe.side===ui&&Le.layers.test(R.layers)){let Se=fe.side;fe.side=wn,fe.needsUpdate=!0,Ir(Le,E,R,et,fe,rt),fe.side=Se,fe.needsUpdate=!0,ne=!0}}ne===!0&&(st.updateMultisampleRenderTarget(M),st.updateRenderTargetMipmap(M))}B.setRenderTarget(U,F,G),B.setClearColor(oe,we),ee!==void 0&&(R.viewport=ee),B.toneMapping=re}function $i(d,v,E){let R=v.isScene===!0?v.overrideMaterial:null;for(let S=0,M=d.length;S<M;S++){let P=d[S],{object:U,geometry:F,group:G}=P,re=P.material;re.allowOverride===!0&&R!==null&&(re=R),U.layers.test(E.layers)&&Ir(U,v,E,F,re,G)}}function Ir(d,v,E,R,S,M){q!==null&&S.isNodeMaterial&&q.setObject(d,S),d.onBeforeRender(B,v,E,R,S,M),d.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),S.onBeforeRender(B,v,E,R,d,M),S.transparent===!0&&S.side===ui&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,B.renderBufferDirect(E,v,R,S,d,M),S.side=Hi,S.needsUpdate=!0,B.renderBufferDirect(E,v,R,S,d,M),S.side=ui):B.renderBufferDirect(E,v,R,S,d,M),d.onAfterRender(B,v,E,R,S,M)}function Pr(d){let v=0;for(let E of d)E.texture!==null&&v++;return v}function Kn(d,v,E){v.isScene!==!0&&(v=_t);let R=Ke.get(d),S=L.state.lights,M=L.state.shadowsArray,P=S.state.version,U=ce.getParameters(d,S.state,M,v,E,L.state.lightProbeGridArray),F=ce.getProgramCacheKey(U),G=R.programs;R.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,R.fog=v.fog;let re=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;R.envMap=N.get(d.envMap||R.environment,re),R.envMapRotation=R.environment!==null&&d.envMap===null?v.environmentRotation:d.envMapRotation,G===void 0&&(d.addEventListener("dispose",Rt),G=new Map,R.programs=G,R.programVariants=new Map);let ee=G.get(F);if(ee!==void 0){if(R.currentProgram===ee&&R.lightsStateVersion===P)return Ki(d,U),ee}else U.uniforms=ce.getUniforms(d),q!==null&&d.isNodeMaterial&&q.build(d,E,U),d.onBeforeCompile(U,B),ee=ce.acquireProgram(U,F),G.set(F,ee),R.uniforms=U.uniforms;let ne=R.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(ne.clippingPlanes=ae.uniform),Ki(d,U),R.needsLights=xn(d),R.lightsStateVersion=P,R.needsLights&&(ne.ambientLightColor.value=S.state.ambient,ne.lightProbe.value=S.state.probe,ne.sunLights.value=S.state.sun,ne.sunLightShadows.value=S.state.sunShadow,ne.directionalLights.value=S.state.directional,ne.directionalLightShadows.value=S.state.directionalShadow,ne.spotLights.value=S.state.spot,ne.spotLightShadows.value=S.state.spotShadow,ne.rectAreaLights.value=S.state.rectArea,ne.ltc_1.value=S.state.rectAreaLTC1,ne.ltc_2.value=S.state.rectAreaLTC2,ne.pointLights.value=S.state.point,ne.pointLightShadows.value=S.state.pointShadow,ne.hemisphereLights.value=S.state.hemi,ne.sunShadowMatrix.value=S.state.sunShadowMatrix,ne.sunShadowCascade.value=S.state.sunShadowCascade,ne.directionalShadowMatrix.value=S.state.directionalShadowMatrix,ne.spotLightMatrix.value=S.state.spotLightMatrix,ne.spotLightMap.value=S.state.spotLightMap,ne.pointShadowMatrix.value=S.state.pointShadowMatrix),R.numLightProbeGrids=Pr(L.state.lightProbeGridArray),R.currentProgram=ee,R.uniformsList=null,ee}function Zi(d,v,E,R,S){let M=Ke.get(d),P=M.currentProgram.id+","+R+","+S,U=M.programVariants.get(P);return U===void 0?(U=Kn(d,v,E),M.programVariants.set(P,U)):(M.currentProgram=U,M.uniformsList=null,M.outputColorSpace=R,M.toneMapping=S),U}function Lr(d){if(d.uniformsList===null){let v=d.currentProgram.getUniforms();d.uniformsList=wo.seqWithValue(v.seq,d.uniforms)}return d.uniformsList}function Ki(d,v){let E=Ke.get(d);E.outputColorSpace=v.outputColorSpace,E.batching=v.batching,E.batchingColor=v.batchingColor,E.instancing=v.instancing,E.instancingColor=v.instancingColor,E.instancingMorph=v.instancingMorph,E.skinning=v.skinning,E.morphTargets=v.morphTargets,E.morphNormals=v.morphNormals,E.morphColors=v.morphColors,E.morphTargetsCount=v.morphTargetsCount,E.numClippingPlanes=v.numClippingPlanes,E.numIntersection=v.numClipIntersection,E.vertexAlphas=v.vertexAlphas,E.vertexTangents=v.vertexTangents,E.toneMapping=v.toneMapping}function Nr(d,v,E,R,S){v.isScene!==!0&&(v=_t),st.resetTextureUnits();let M=v.fog,P=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?v.environment:null,U=de===null?B.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:wt.workingColorSpace,F=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,G=N.get(R.envMap||P,F),re=R.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,ee=!!E.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),ne=!!E.morphAttributes.position,pe=!!E.morphAttributes.normal,ge=!!E.morphAttributes.color,_e=Gi;R.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_e=B.toneMapping);let Le=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,et=Le!==void 0?Le.length:0,fe=Ke.get(R),rt=L.state.lights;if(be===!0&&(ze===!0||d!==le)){let ot=d===le&&R.id===Z;ae.setState(R,d,ot)}let Se=!1,Oe=!1;R.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==rt.state.version||S.isBatchedMesh&&fe.batching===!1||!S.isBatchedMesh&&fe.batching===!0||S.isBatchedMesh&&fe.batchingColor===!0&&S._colorsTexture===null||S.isBatchedMesh&&fe.batchingColor===!1&&S._colorsTexture!==null||S.isInstancedMesh&&fe.instancing===!1||!S.isInstancedMesh&&fe.instancing===!0||S.isSkinnedMesh&&fe.skinning===!1||!S.isSkinnedMesh&&fe.skinning===!0||S.isInstancedMesh&&fe.instancingColor===!0&&S.instanceColor===null||S.isInstancedMesh&&fe.instancingColor===!1&&S.instanceColor!==null||S.isInstancedMesh&&fe.instancingMorph===!0&&S.morphTexture===null||S.isInstancedMesh&&fe.instancingMorph===!1&&S.morphTexture!==null||fe.envMap!==G||R.fog===!0&&fe.fog!==M||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ae.numPlanes||fe.numIntersection!==ae.numIntersection)||fe.vertexAlphas!==re||fe.vertexTangents!==ee||fe.morphTargets!==ne||fe.morphNormals!==pe||fe.morphColors!==ge||fe.morphTargetsCount!==et||fe.numLightProbeGrids!==Pr(L.state.lightProbeGridArray)?Se=!0:(fe.outputColorSpace!==U||fe.toneMapping!==_e)&&(Oe=!0):(Se=!0,fe.__version=R.version);let Fe=fe.currentProgram;(Se===!0||Oe===!0)&&(Fe=Oe===!0?Zi(R,v,S,U,_e):Kn(R,v,S),q&&R.isNodeMaterial&&q.onUpdateProgram(R,Fe,fe));let Nt=!1,xt=!1,it=!1,He=Fe.getUniforms(),Tt=fe.uniforms;if(Ae.useProgram(Fe.program)&&(Nt=!0,xt=!0,it=!0),R.id!==Z&&(Z=R.id,xt=!0),Nt||le!==d){Ae.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),He.setValue(H,"projectionMatrix",d.projectionMatrix),He.setValue(H,"viewMatrix",d.matrixWorldInverse);let Ft=He.map.cameraPosition;Ft!==void 0&&Ft.setValue(H,ht.setFromMatrixPosition(d.matrixWorld)),Lt.logarithmicDepthBuffer&&He.setValue(H,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&He.setValue(H,"isOrthographic",d.isOrthographicCamera===!0),le!==d&&(le=d,xt=!0,it=!0)}if(fe.needsLights&&(rt.state.sunShadowMap.length>0&&He.setValue(H,"sunShadowMap",rt.state.sunShadowMap,st),rt.state.directionalShadowMap.length>0&&He.setValue(H,"directionalShadowMap",rt.state.directionalShadowMap,st),rt.state.spotShadowMap.length>0&&He.setValue(H,"spotShadowMap",rt.state.spotShadowMap,st),rt.state.pointShadowMap.length>0&&He.setValue(H,"pointShadowMap",rt.state.pointShadowMap,st)),S.isSkinnedMesh){He.setOptional(H,S,"bindMatrix"),He.setOptional(H,S,"bindMatrixInverse");let ot=S.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),He.setValue(H,"boneTexture",ot.boneTexture,st))}S.isBatchedMesh&&(He.setOptional(H,S,"batchingTexture"),He.setValue(H,"batchingTexture",S._matricesTexture,st),He.setOptional(H,S,"batchingIdTexture"),He.setValue(H,"batchingIdTexture",S._indirectTexture,st),He.setOptional(H,S,"batchingColorTexture"),S._colorsTexture!==null&&He.setValue(H,"batchingColorTexture",S._colorsTexture,st));let Yt=E.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&se.update(S,E,Fe),(xt||fe.receiveShadow!==S.receiveShadow)&&(fe.receiveShadow=S.receiveShadow,He.setValue(H,"receiveShadow",S.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&v.environment!==null&&(Tt.envMapIntensity.value=v.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=LM()),xt){if(He.setValue(H,"toneMappingExposure",B.toneMappingExposure),fe.needsLights&&sn(Tt,it),M&&R.fog===!0&&Ee.refreshFogUniforms(Tt,M),Ee.refreshMaterialUniforms(Tt,R,me,Xe,L.state.transmissionRenderTarget[d.id]),fe.needsLights&&fe.numLightProbeGrids>0){let ot=T,Ft=0;for(let Rn of L.state.lightProbeGridArray)Rn.texture!==null&&(ot.textures[Ft]=Rn.texture,ot.min[Ft]=Rn.boundingBox.min,ot.max[Ft]=Rn.boundingBox.max,ot.resolution[Ft]=Rn.resolution,Ft++);for(let Rn in ot)ot[Rn].length=Ft;Tt.probesSH.value=ot.textures,Tt.probesMin.value=ot.min,Tt.probesMax.value=ot.max,Tt.probesResolution.value=ot.resolution}wo.upload(H,Lr(fe),Tt,st)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(wo.upload(H,Lr(fe),Tt,st),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&He.setValue(H,"center",S.center),He.setValue(H,"modelViewMatrix",S.modelViewMatrix),He.setValue(H,"normalMatrix",S.normalMatrix),He.setValue(H,"modelMatrix",S.matrixWorld),R.uniformsGroups!==void 0){let ot=R.uniformsGroups;for(let Ft=0,Rn=ot.length;Ft<Rn;Ft++){let Ss=ot[Ft];$e.update(Ss,Fe),$e.bind(Ss,Fe)}}return Fe}function sn(d,v){d.ambientLightColor.needsUpdate=v,d.lightProbe.needsUpdate=v,d.sunLights.needsUpdate=v,d.sunLightShadows.needsUpdate=v,d.directionalLights.needsUpdate=v,d.directionalLightShadows.needsUpdate=v,d.pointLights.needsUpdate=v,d.pointLightShadows.needsUpdate=v,d.spotLights.needsUpdate=v,d.spotLightShadows.needsUpdate=v,d.rectAreaLights.needsUpdate=v,d.hemisphereLights.needsUpdate=v}function xn(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(d,v,E){let R=Ke.get(d);R.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Ke.get(d.texture).__webglTexture=v,Ke.get(d.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:E,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,v){let E=Ke.get(d);E.__webglFramebuffer=v,E.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(d,v=0,E=0){de=d,te=v,$=E;let R=null,S=!1,M=!1;if(d){let U=Ke.get(d);if(U.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(H.FRAMEBUFFER,U.__webglFramebuffer),ue.copy(d.viewport),Ue.copy(d.scissor),Ve=d.scissorTest,Ae.viewport(ue),Ae.scissor(Ue),Ae.setScissorTest(Ve),Z=-1;return}else if(U.__webglFramebuffer===void 0)st.setupRenderTarget(d);else if(U.__hasExternalTextures)st.rebindTextures(d,Ke.get(d.texture).__webglTexture,Ke.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){let re=d.depthTexture;if(U.__boundDepthTexture!==re){if(re!==null&&Ke.has(re)&&(d.width!==re.image.width||d.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(d)}}let F=d.texture;(F.isData3DTexture||F.isDataArrayTexture||F.isCompressedArrayTexture)&&(M=!0);let G=Ke.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(G[v])?R=G[v][E]:R=G[v],S=!0):d.samples>0&&st.useMultisampledRTT(d)===!1?R=Ke.get(d).__webglMultisampledFramebuffer:Array.isArray(G)?R=G[E]:R=G,ue.copy(d.viewport),Ue.copy(d.scissor),Ve=d.scissorTest}else ue.copy(je).multiplyScalar(me).floor(),Ue.copy(ft).multiplyScalar(me).floor(),Ve=mt;if(E!==0&&(R=K),Ae.bindFramebuffer(H.FRAMEBUFFER,R)&&Ae.drawBuffers(d,R),Ae.viewport(ue),Ae.scissor(Ue),Ae.setScissorTest(Ve),S){let U=Ke.get(d.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+v,U.__webglTexture,E)}else if(M){let U=v;for(let F=0;F<d.textures.length;F++){let G=Ke.get(d.textures[F]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+F,G.__webglTexture,E,U)}}else if(d!==null&&E!==0){let U=Ke.get(d.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,U.__webglTexture,E)}Z=-1};function m(d){let v=Ke.get(d);return(v.__readFormat!==d.format||v.__readType!==d.type)&&(v.__readFormat=d.format,v.__readType=d.type,v.__formatReadable=Lt.textureFormatReadable(d.format),v.__typeReadable=Lt.textureTypeReadable(d.type)),v}this.readRenderTargetPixels=function(d,v,E,R,S,M,P,U=0){if(!(d&&d.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F=Ke.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&P!==void 0&&(F=F[P],Array.isArray(F)&&(F=F[0])),F){Ae.bindFramebuffer(H.FRAMEBUFFER,F);try{let G=d.textures[U],re=G.format,ee=G.type;d.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+U);let ne=m(G);if(ne.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=d.width-R&&E>=0&&E<=d.height-S&&H.readPixels(v,E,R,S,ye.convert(re),ye.convert(ee),M)}finally{let G=de!==null?Ke.get(de).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,G)}}},this.readRenderTargetPixelsAsync=async function(d,v,E,R,S,M,P,U=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F=Ke.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&P!==void 0&&(F=F[P],Array.isArray(F)&&(F=F[0])),F)if(v>=0&&v<=d.width-R&&E>=0&&E<=d.height-S){Ae.bindFramebuffer(H.FRAMEBUFFER,F);let G=d.textures[U],re=G.format,ee=G.type;d.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+U);let ne=m(G);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,pe),H.bufferData(H.PIXEL_PACK_BUFFER,M.byteLength,H.STREAM_READ),H.readPixels(v,E,R,S,ye.convert(re),ye.convert(ee),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ge=de!==null?Ke.get(de).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,ge);let _e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ym(H,_e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,pe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,M),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(pe),H.deleteSync(_e),M}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,v=null,E=0){let R=Math.pow(2,-E),S=Math.floor(d.image.width*R),M=Math.floor(d.image.height*R),P=v!==null?v.x:0,U=v!==null?v.y:0;st.setTexture2D(d,0),H.copyTexSubImage2D(H.TEXTURE_2D,E,0,0,P,U,S,M),Ae.unbindTexture()},this.copyTextureToTexture=function(d,v,E=null,R=null,S=0,M=0){let P,U,F,G,re,ee,ne,pe,ge,_e=d.isCompressedTexture?d.mipmaps[M]:d.image;if(E!==null)P=E.max.x-E.min.x,U=E.max.y-E.min.y,F=E.isBox3?E.max.z-E.min.z:1,G=E.min.x,re=E.min.y,ee=E.isBox3?E.min.z:0;else{let He=Math.pow(2,-S);P=Math.floor(_e.width*He),U=Math.floor(_e.height*He),d.isDataArrayTexture?F=_e.depth:d.isData3DTexture?F=Math.floor(_e.depth*He):F=1,G=0,re=0,ee=0}R!==null?(ne=R.x,pe=R.y,ge=R.z):(ne=0,pe=0,ge=0);let Le=ye.convert(v.format),et=ye.convert(v.type),fe;v.isData3DTexture?(st.setTexture3D(v,0),fe=H.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(st.setTexture2DArray(v,0),fe=H.TEXTURE_2D_ARRAY):(st.setTexture2D(v,0),fe=H.TEXTURE_2D),Ae.activeTexture(H.TEXTURE0),Ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,v.flipY),Ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),Ae.pixelStorei(H.UNPACK_ALIGNMENT,v.unpackAlignment);let rt=Ae.getParameter(H.UNPACK_ROW_LENGTH),Se=Ae.getParameter(H.UNPACK_IMAGE_HEIGHT),Oe=Ae.getParameter(H.UNPACK_SKIP_PIXELS),Fe=Ae.getParameter(H.UNPACK_SKIP_ROWS),Nt=Ae.getParameter(H.UNPACK_SKIP_IMAGES);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,G),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,re),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,ee);let xt=d.isDataArrayTexture||d.isData3DTexture,it=v.isDataArrayTexture||v.isData3DTexture;if(d.isDepthTexture){let He=Ke.get(d),Tt=Ke.get(v),Yt=Ke.get(He.__renderTarget),ot=Ke.get(Tt.__renderTarget);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Ft=0;Ft<F;Ft++)xt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ke.get(d).__webglTexture,S,ee+Ft),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ke.get(v).__webglTexture,M,ge+Ft)),H.blitFramebuffer(G,re,G+P,re+U,ne,pe,ne+P,pe+U,H.DEPTH_BUFFER_BIT,H.NEAREST);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(S!==0||d.isRenderTargetTexture||Ke.has(d)){let He=Ke.get(d),Tt=Ke.get(v);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,z),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,j);for(let Yt=0;Yt<F;Yt++)xt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.__webglTexture,S,ee+Yt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,He.__webglTexture,S),it?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Tt.__webglTexture,M,ge+Yt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,M),S!==0?H.blitFramebuffer(G,re,G+P,re+U,ne,pe,ne+P,pe+U,H.COLOR_BUFFER_BIT,H.NEAREST):it?H.copyTexSubImage3D(fe,M,ne,pe,ge+Yt,G,re,P,U):H.copyTexSubImage2D(fe,M,ne,pe,G,re,P,U);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else it?d.isDataTexture||d.isData3DTexture?H.texSubImage3D(fe,M,ne,pe,ge,P,U,F,Le,et,_e.data):v.isCompressedArrayTexture?H.compressedTexSubImage3D(fe,M,ne,pe,ge,P,U,F,Le,_e.data):H.texSubImage3D(fe,M,ne,pe,ge,P,U,F,Le,et,_e):d.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,M,ne,pe,P,U,Le,et,_e.data):d.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,M,ne,pe,_e.width,_e.height,Le,_e.data):H.texSubImage2D(H.TEXTURE_2D,M,ne,pe,P,U,Le,et,_e);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,rt),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Oe),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,Fe),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,Nt),M===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&H.generateMipmap(fe),Ae.unbindTexture()},this.initRenderTarget=function(d){Ke.get(d).__webglFramebuffer===void 0&&st.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?st.setTextureCube(d,0):d.isData3DTexture?st.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?st.setTexture2DArray(d,0):st.setTexture2D(d,0),Ae.unbindTexture()},this.resetState=function(){te=0,$=0,de=null,Ae.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function DM(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function UM(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function OM(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function FM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function BM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Ao(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Ao.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}BM(Ao,Error);function Tf(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Ao.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=Tf("",r.line.toString().length," "),c=t[s.line-1],h=s.line===a.line?a.column:c.length+1,u=h-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Tf("",s.column-1," ")+Tf("",u,"^")}else e+=`
 at `+o}return e};Ao.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function a(c){var h=c.map(o),u,f;if(h.sort(),h.length>0){for(u=1,f=1;u<h.length;u++)h[u-1]!==h[u]&&(h[f]=h[u],f++);h.length=f}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function kM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:ys},r=ys,o="[",a='"',l="]",c=".",h="O-O-O",u="O-O",f="0-0-0",p="0-0",g="$",b="{",_="}",x=";",A="(",I=")",T="1-0",D="0-1",L="1/2-1/2",y="*",C=/^[a-zA-Z]/,W=/^[^"]/,B=/^[0-9]/,O=/^[.]/,q=/^[a-zA-Z1-8\-=]/,K=/^[+#]/,z=/^[!?]/,j=/^[^}]/,te=/^[^\r\n]/,$=/^[ \t\r\n]/,de=_n("tag pair"),Z=bt("[",!1),le=bt('"',!1),ue=bt("]",!1),Ue=_n("tag name"),Ve=nn([["a","z"],["A","Z"]],!1,!1),oe=_n("tag value"),we=nn(['"'],!0,!1),Be=_n("move number"),Xe=nn([["0","9"]],!1,!1),me=bt(".",!1),We=nn(["."],!1,!1),Ct=_n("standard algebraic notation"),je=bt("O-O-O",!1),ft=bt("O-O",!1),mt=bt("0-0-0",!1),he=bt("0-0",!1),Me=nn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),be=nn(["+","#"],!1,!1),ze=_n("suffix annotation"),Ne=nn(["!","?"],!1,!1),ht=_n("NAG"),Ye=bt("$",!1),_t=_n("brace comment"),vt=bt("{",!1),At=nn(["}"],!0,!1),H=bt("}",!1),qt=_n("rest of line comment"),gt=bt(";",!1),Lt=nn(["\r",`
`],!0,!1),Ae=_n("variation"),Ht=bt("(",!1),Ke=bt(")",!1),st=_n("game termination marker"),N=bt("1-0",!1),w=bt("0-1",!1),Y=bt("1/2-1/2",!1),xe=bt("*",!1),ce=_n("whitespace"),Ee=nn([" ","	","\r",`
`],!1,!1),Pe=function(S,M){return FM(S,M)},ie=function(S){return Object.fromEntries(S)},ae=function(S,M){return[S,M]},Re=function(S,M){return{root:S,marker:M}},k=function(S,M){return OM(DM(S),...M.flat())},se=function(S,M,P,U,F){return UM(S,M,P,U,F)},Q=function(S){return S},Ie=function(S){return S.replace(/[\r\n]+/g," ")},ye=function(S){return S.trim()},Ce=function(S){return S},$e=function(S,M){return{result:S,comment:M}},X=e.peg$currPos|0,ve=[{line:1,column:1}],Ge=X,lt=e.peg$maxFailExpected||[],J=e.peg$silentFails|0,Rt;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function bt(S,M){return{type:"literal",text:S,ignoreCase:M}}function nn(S,M,P){return{type:"class",parts:S,inverted:M,ignoreCase:P}}function Rr(){return{type:"end"}}function _n(S){return{type:"other",description:S}}function Cr(S){var M=ve[S],P;if(M)return M;if(S>=ve.length)P=ve.length-1;else for(P=S;!ve[--P];);for(M=ve[P],M={line:M.line,column:M.column};P<S;)i.charCodeAt(P)===10?(M.line++,M.column=1):M.column++,P++;return ve[S]=M,M}function vs(S,M,P){var U=Cr(S),F=Cr(M),G={source:n,start:{offset:S,line:U.line,column:U.column},end:{offset:M,line:F.line,column:F.column}};return G}function Je(S){X<Ge||(X>Ge&&(Ge=X,lt=[]),lt.push(S))}function vi(S,M,P){return new Ao(Ao.buildMessage(S,M),S,M,P)}function ys(){var S,M,P;return S=X,M=Xs(),P=Pr(),S=Pe(M,P),S}function Xs(){var S,M,P;for(S=X,M=[],P=qs();P!==t;)M.push(P),P=qs();return P=R(),S=ie(M),S}function qs(){var S,M,P,U,F,G,re;return J++,S=X,R(),i.charCodeAt(X)===91?(M=o,X++):(M=t,J===0&&Je(Z)),M!==t?(R(),P=$i(),P!==t?(R(),i.charCodeAt(X)===34?(U=a,X++):(U=t,J===0&&Je(le)),U!==t?(F=Ir(),i.charCodeAt(X)===34?(G=a,X++):(G=t,J===0&&Je(le)),G!==t?(R(),i.charCodeAt(X)===93?(re=l,X++):(re=t,J===0&&Je(ue)),re!==t?S=ae(P,F):(X=S,S=t)):(X=S,S=t)):(X=S,S=t)):(X=S,S=t)):(X=S,S=t),J--,S===t&&J===0&&Je(de),S}function $i(){var S,M,P;if(J++,S=X,M=[],P=i.charAt(X),C.test(P)?X++:(P=t,J===0&&Je(Ve)),P!==t)for(;P!==t;)M.push(P),P=i.charAt(X),C.test(P)?X++:(P=t,J===0&&Je(Ve));else M=t;return M!==t?S=i.substring(S,X):S=M,J--,S===t&&(M=t,J===0&&Je(Ue)),S}function Ir(){var S,M,P;for(J++,S=X,M=[],P=i.charAt(X),W.test(P)?X++:(P=t,J===0&&Je(we));P!==t;)M.push(P),P=i.charAt(X),W.test(P)?X++:(P=t,J===0&&Je(we));return S=i.substring(S,X),J--,M=t,J===0&&Je(oe),S}function Pr(){var S,M,P;return S=X,M=Kn(),R(),P=E(),P===t&&(P=null),R(),S=Re(M,P),S}function Kn(){var S,M,P,U;for(S=X,M=xn(),M===t&&(M=null),P=[],U=Zi();U!==t;)P.push(U),U=Zi();return S=k(M,P),S}function Zi(){var S,M,P,U,F,G,re,ee;if(S=X,R(),Lr(),R(),M=Ki(),M!==t){for(P=Nr(),P===t&&(P=null),U=[],F=sn();F!==t;)U.push(F),F=sn();for(F=R(),G=xn(),G===t&&(G=null),re=[],ee=v();ee!==t;)re.push(ee),ee=v();S=se(M,P,U,G,re)}else X=S,S=t;return S}function Lr(){var S,M,P,U,F,G;for(J++,S=X,M=[],P=i.charAt(X),B.test(P)?X++:(P=t,J===0&&Je(Xe));P!==t;)M.push(P),P=i.charAt(X),B.test(P)?X++:(P=t,J===0&&Je(Xe));if(i.charCodeAt(X)===46?(P=c,X++):(P=t,J===0&&Je(me)),P!==t){for(U=R(),F=[],G=i.charAt(X),O.test(G)?X++:(G=t,J===0&&Je(We));G!==t;)F.push(G),G=i.charAt(X),O.test(G)?X++:(G=t,J===0&&Je(We));M=[M,P,U,F],S=M}else X=S,S=t;return J--,S===t&&(M=t,J===0&&Je(Be)),S}function Ki(){var S,M,P,U,F,G;if(J++,S=X,M=X,i.substr(X,5)===h?(P=h,X+=5):(P=t,J===0&&Je(je)),P===t&&(i.substr(X,3)===u?(P=u,X+=3):(P=t,J===0&&Je(ft)),P===t&&(i.substr(X,5)===f?(P=f,X+=5):(P=t,J===0&&Je(mt)),P===t&&(i.substr(X,3)===p?(P=p,X+=3):(P=t,J===0&&Je(he)),P===t))))if(P=X,U=i.charAt(X),C.test(U)?X++:(U=t,J===0&&Je(Ve)),U!==t){if(F=[],G=i.charAt(X),q.test(G)?X++:(G=t,J===0&&Je(Me)),G!==t)for(;G!==t;)F.push(G),G=i.charAt(X),q.test(G)?X++:(G=t,J===0&&Je(Me));else F=t;F!==t?(U=[U,F],P=U):(X=P,P=t)}else X=P,P=t;return P!==t?(U=i.charAt(X),K.test(U)?X++:(U=t,J===0&&Je(be)),U===t&&(U=null),P=[P,U],M=P):(X=M,M=t),M!==t?S=i.substring(S,X):S=M,J--,S===t&&(M=t,J===0&&Je(Ct)),S}function Nr(){var S,M,P;for(J++,S=X,M=[],P=i.charAt(X),z.test(P)?X++:(P=t,J===0&&Je(Ne));P!==t;)M.push(P),M.length>=2?P=t:(P=i.charAt(X),z.test(P)?X++:(P=t,J===0&&Je(Ne)));return M.length<1?(X=S,S=t):S=M,J--,S===t&&(M=t,J===0&&Je(ze)),S}function sn(){var S,M,P,U,F;if(J++,S=X,R(),i.charCodeAt(X)===36?(M=g,X++):(M=t,J===0&&Je(Ye)),M!==t){if(P=X,U=[],F=i.charAt(X),B.test(F)?X++:(F=t,J===0&&Je(Xe)),F!==t)for(;F!==t;)U.push(F),F=i.charAt(X),B.test(F)?X++:(F=t,J===0&&Je(Xe));else U=t;U!==t?P=i.substring(P,X):P=U,P!==t?S=Q(P):(X=S,S=t)}else X=S,S=t;return J--,S===t&&J===0&&Je(ht),S}function xn(){var S;return S=m(),S===t&&(S=d()),S}function m(){var S,M,P,U,F;if(J++,S=X,i.charCodeAt(X)===123?(M=b,X++):(M=t,J===0&&Je(vt)),M!==t){for(P=X,U=[],F=i.charAt(X),j.test(F)?X++:(F=t,J===0&&Je(At));F!==t;)U.push(F),F=i.charAt(X),j.test(F)?X++:(F=t,J===0&&Je(At));P=i.substring(P,X),i.charCodeAt(X)===125?(U=_,X++):(U=t,J===0&&Je(H)),U!==t?S=Ie(P):(X=S,S=t)}else X=S,S=t;return J--,S===t&&(M=t,J===0&&Je(_t)),S}function d(){var S,M,P,U,F;if(J++,S=X,i.charCodeAt(X)===59?(M=x,X++):(M=t,J===0&&Je(gt)),M!==t){for(P=X,U=[],F=i.charAt(X),te.test(F)?X++:(F=t,J===0&&Je(Lt));F!==t;)U.push(F),F=i.charAt(X),te.test(F)?X++:(F=t,J===0&&Je(Lt));P=i.substring(P,X),S=ye(P)}else X=S,S=t;return J--,S===t&&(M=t,J===0&&Je(qt)),S}function v(){var S,M,P,U;return J++,S=X,R(),i.charCodeAt(X)===40?(M=A,X++):(M=t,J===0&&Je(Ht)),M!==t?(P=Kn(),P!==t?(R(),i.charCodeAt(X)===41?(U=I,X++):(U=t,J===0&&Je(Ke)),U!==t?S=Ce(P):(X=S,S=t)):(X=S,S=t)):(X=S,S=t),J--,S===t&&J===0&&Je(Ae),S}function E(){var S,M,P;return J++,S=X,i.substr(X,3)===T?(M=T,X+=3):(M=t,J===0&&Je(N)),M===t&&(i.substr(X,3)===D?(M=D,X+=3):(M=t,J===0&&Je(w)),M===t&&(i.substr(X,7)===L?(M=L,X+=7):(M=t,J===0&&Je(Y)),M===t&&(i.charCodeAt(X)===42?(M=y,X++):(M=t,J===0&&Je(xe))))),M!==t?(R(),P=xn(),P===t&&(P=null),S=$e(M,P)):(X=S,S=t),J--,S===t&&(M=t,J===0&&Je(st)),S}function R(){var S,M;for(J++,S=[],M=i.charAt(X),$.test(M)?X++:(M=t,J===0&&Je(Ee));M!==t;)S.push(M),M=i.charAt(X),$.test(M)?X++:(M=t,J===0&&Je(Ee));return J--,M=t,J===0&&Je(ce),S}if(Rt=r(),e.peg$library)return{peg$result:Rt,peg$currPos:X,peg$FAILED:t,peg$maxFailExpected:lt,peg$maxFailPos:Ge};if(Rt!==t&&X===i.length)return Rt;throw Rt!==t&&X<i.length&&Je(Rr()),vi(lt,Ge<i.length?i.charAt(Ge):null,Ge<i.length?vs(Ge,Ge+1):vs(Ge,Ge))}var mh=0xffffffffffffffffn;function Af(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function lg(i,e){return i*e&mh}function zM(i){return function(){let e=BigInt(i&mh),t=BigInt(i>>64n&mh),n=lg(Af(lg(e,5n),7n),9n);return t^=e,e=(Af(e,24n)^t^t<<16n)&mh,t=Af(t,37n),i=t<<64n|e,n}}var _h=zM(0xa187eb39cdcaed8f31c4b365b102e01en),HM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>_h()))),GM=Array.from({length:8},()=>_h()),VM=Array.from({length:16},()=>_h()),Rf=_h(),Nn="w",ii="b",cn="p",Nf="n",gh="b",qa="r",Fs="q",gn="k",Cf="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",To=class{constructor(e,t){Zt(this,"color");Zt(this,"from");Zt(this,"to");Zt(this,"piece");Zt(this,"captured");Zt(this,"promotion");Zt(this,"flags");Zt(this,"san");Zt(this,"lan");Zt(this,"before");Zt(this,"after");let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,h=bn(r),u=bn(o);this.color=n,this.piece=s,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let f in pt)pt[f]&a&&(this.flags+=yr[f]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(yr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(yr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(yr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(yr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(yr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(yr.BIG_PAWN)>-1}},An=-1,yr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var pt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Df={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},WM={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},XM={...Df,...WM},ct={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},If={b:[16,32,17,15],w:[-16,-32,-17,-15]},cg={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},qM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],YM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],$M={p:1,n:2,b:4,r:8,q:16,k:32},ZM="pnbrqkPNBRQK",hg=[Nf,gh,qa,Fs],KM=7,JM=6,jM=1,QM=0,ph={[gn]:pt.KSIDE_CASTLE,[Fs]:pt.QSIDE_CASTLE},Us={w:[{square:ct.a1,flag:pt.QSIDE_CASTLE},{square:ct.h1,flag:pt.KSIDE_CASTLE}],b:[{square:ct.a8,flag:pt.QSIDE_CASTLE},{square:ct.h8,flag:pt.KSIDE_CASTLE}]},eb={b:jM,w:JM},Pf="--";function Sr(i){return i>>4}function Ya(i){return i&15}function fg(i){return"0123456789".indexOf(i)!==-1}function bn(i){let e=Ya(i),t=Sr(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Xa(i){return i===Nn?ii:Nn}function tb(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(fg(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function nb(i,e){let t=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let h=e[l].from,u=e[l].to,f=e[l].piece;s===f&&t!==h&&n===u&&(r++,Sr(t)===Sr(h)&&o++,Ya(t)===Ya(h)&&a++)}return r>0?o>0&&a>0?bn(t):a>0?bn(t).charAt(1):bn(t).charAt(0):""}function Os(i,e,t,n,s,r=void 0,o=pt.NORMAL){let a=Sr(n);if(s===cn&&(a===KM||a===QM))for(let l=0;l<hg.length;l++){let c=hg[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|pt.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function ug(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:cn:(e=e.toLowerCase(),e==="o"?gn:e)}function Lf(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Ro=class{constructor(e=Cf,{skipValidation:t=!1}={}){Zt(this,"_board",new Array(128));Zt(this,"_turn",Nn);Zt(this,"_header",{});Zt(this,"_kings",{w:An,b:An});Zt(this,"_epSquare",-1);Zt(this,"_halfMoves",0);Zt(this,"_moveNumber",0);Zt(this,"_history",[]);Zt(this,"_comments",{});Zt(this,"_castling",{w:0,b:0});Zt(this,"_hash",0n);Zt(this,"_positionCount",new Map);this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:An,b:An},this._turn=Nn,this._castling={w:0,b:0},this._epSquare=An,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...XM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:a,error:l}=tb(e);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(fg(l))o+=parseInt(l,10);else{let c=l<"a"?Nn:ii;this._put({type:l.toLowerCase(),color:c},bn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=pt.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=pt.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=pt.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=pt.QSIDE_CASTLE),this._epSquare=s[3]==="-"?An:ct[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=ct.a8;o<=ct.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===Nn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==ct.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[Nn]&pt.KSIDE_CASTLE&&(s+="K"),this._castling[Nn]&pt.QSIDE_CASTLE&&(s+="Q"),this._castling[ii]&pt.KSIDE_CASTLE&&(s+="k"),this._castling[ii]&pt.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==An)if(e)r=bn(this._epSquare);else{let o=this._epSquare+(this._turn===Nn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===cn){this._makeMove({color:c,from:l,to:this._epSquare,piece:cn,captured:cn,flags:pt.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=bn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return HM[s][r][e]}_epKey(){return this._epSquare===An?0n:GM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return VM[e]}_computeHash(){let e=0n;for(let t=ct.a8;t<=ct.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Rf),e}_updateSetup(e){this._history.length>0||(e!==Cf?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Cf)}get(e){return this._board[ct[e]]}findPiece(e){let t=[];for(let n=ct.a8;n<=ct.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(bn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(ZM.indexOf(e.toLowerCase())===-1||!(n in ct))return!1;let s=ct[n];if(e==gn&&!(this._kings[t]==An||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===gn&&(this._kings[r.color]=An),this._set(s,{type:e,color:t}),e===gn&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(ct[e]),t&&t.type===gn&&(this._kings[t.color]=An),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[ct.e1]?.type===gn&&this._board[ct.e1]?.color===Nn,t=this._board[ct.e8]?.type===gn&&this._board[ct.e8]?.color===ii;(!e||this._board[ct.a1]?.type!==qa||this._board[ct.a1]?.color!==Nn)&&(this._castling.w&=-65),(!e||this._board[ct.h1]?.type!==qa||this._board[ct.h1]?.color!==Nn)&&(this._castling.w&=-33),(!t||this._board[ct.a8]?.type!==qa||this._board[ct.a8]?.color!==ii)&&(this._castling.b&=-65),(!t||this._board[ct.h8]?.type!==qa||this._board[ct.h8]?.color!==ii)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===An)return;let e=this._epSquare+(this._turn===Nn?-16:16),t=this._epSquare+(this._turn===Nn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Xa(this._turn)||this._board[t]?.type!==cn){this._hash^=this._epKey(),this._epSquare=An;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===cn;n.some(s)||(this._hash^=this._epKey(),this._epSquare=An)}_attacked(e,t,n){let s=[];for(let r=ct.a8;r<=ct.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(qM[l]&$M[o.type]){if(o.type===cn){if(a>0&&o.color===Nn||a<=0&&o.color===ii)if(n)s.push(bn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(bn(r));continue}else return!0;let c=YM[l],h=r+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){s.push(bn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,ct[e],!0):this._attacked(this._turn,ct[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(Xa(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,ct[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=ct.a8;r<=ct.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===gh&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[gh]===1||e[Nf]===1))return!0;if(n===e[gh]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new To(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=Xa(a),c=ct.a8,h=ct.h1,u=!1;if(s)if(s in ct)c=h=ct[s],u=!0;else return[];for(let p=c;p<=h;p++){if(p&136){p+=7;continue}if(!this._board[p]||this._board[p].color===l)continue;let{type:g}=this._board[p],b;if(g===cn){if(r&&r!==g)continue;b=p+If[a][0],this._board[b]||(Os(o,a,p,b,cn),b=p+If[a][1],eb[a]===Sr(p)&&!this._board[b]&&Os(o,a,p,b,cn,void 0,pt.BIG_PAWN));for(let _=2;_<4;_++)b=p+If[a][_],!(b&136)&&(this._board[b]?.color===l?Os(o,a,p,b,cn,this._board[b].type,pt.CAPTURE):b===this._epSquare&&Os(o,a,p,b,cn,cn,pt.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let _=0,x=cg[g].length;_<x;_++){let A=cg[g][_];for(b=p;b+=A,!(b&136);){if(!this._board[b])Os(o,a,p,b,g);else{if(this._board[b].color===a)break;Os(o,a,p,b,g,this._board[b].type,pt.CAPTURE);break}if(g===Nf||g===gn)break}}}}if((r===void 0||r===gn)&&(!u||h===this._kings[a])){if(this._castling[a]&pt.KSIDE_CASTLE){let p=this._kings[a],g=p+2;!this._board[p+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,p+1)&&!this._attacked(l,g)&&Os(o,a,this._kings[a],g,gn,void 0,pt.KSIDE_CASTLE)}if(this._castling[a]&pt.QSIDE_CASTLE){let p=this._kings[a],g=p-2;!this._board[p-1]&&!this._board[p-2]&&!this._board[p-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,p-1)&&!this._attacked(l,g)&&Os(o,a,this._kings[a],g,gn,void 0,pt.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let f=[];for(let p=0,g=o.length;p<g;p++)this._makeMove(o[p]),this._isKingAttacked(a)||f.push(o[p]),this._undoMove();return f}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Pf,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===bn(r[o].from)&&e.to===bn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&pt.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new To(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=Xa(t);if(this._push(e),e.flags&pt.NULL_MOVE){t===ii&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=An;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&pt.EP_CAPTURE&&(this._turn===ii?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===gn){if(this._kings[t]=e.to,e.flags&pt.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&pt.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Us[t].length;s<r;s++)if(e.from===Us[t][s].square&&this._castling[t]&Us[t][s].flag){this._castling[t]^=Us[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Us[n].length;s<r;s++)if(e.to===Us[n][s].square&&this._castling[n]&Us[n][s].flag){this._castling[n]^=Us[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&pt.BIG_PAWN){let s;t===ii?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===cn&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===cn&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=An}else this._epSquare=An;e.piece===cn?this._halfMoves=0:e.flags&(pt.CAPTURE|pt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===ii&&this._moveNumber++,this._turn=n,this._hash^=Rf}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new To(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Rf;let n=this._turn,s=Xa(n);if(t.flags&pt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&pt.EP_CAPTURE){let r;n===ii?r=t.to-16:r=t.to+16,this._set(r,{type:cn,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(pt.KSIDE_CASTLE|pt.QSIDE_CASTLE)){let r,o;t.flags&pt.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let f in this._header)this._header[f]&&n.push(`[${f} "${this._header[f]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=f=>{let p=this._comments[this.fen()];if(typeof p<"u"){let g=f.length>0?" ":"";f=`${f}${g}{${p}}`}return f},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let f=o.pop();if(!f)break;if(!this._history.length&&f.color==="b"){let p=`${this._moveNumber}. ...`;l=l?`${l} ${p}`:p}else f.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(f,this._moves({legal:!0})),this._makeMove(f)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(f,p){for(let g of p.split(" "))if(g){if(f+g.length>t){for(;c();)f--;n.push(e),f=0}n.push(g),f+=g.length,n.push(" "),f++}return c()&&f--,f},u=0;for(let f=0;f<a.length;f++){if(u+a[f].length>t&&a[f].includes("{")){u=h(u,a[f]);continue}u+a[f].length>t&&f!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):f!==0&&(n.push(" "),u++),n.push(a[f]),u+=a[f].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Df[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Df[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=kM(e);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&pt.KSIDE_CASTLE)n="O-O";else if(e.flags&pt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&pt.NULL_MOVE)return Pf;if(e.piece!==cn){let s=nb(e,t);n+=e.piece.toUpperCase()+s}e.flags&(pt.CAPTURE|pt.EP_CAPTURE)&&(e.piece===cn&&(n+=bn(e.from)[0]),n+="x"),n+=bn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Lf(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Pf)return{color:this._turn,from:0,to:0,piece:"k",flags:pt.NULL_MOVE};let s=ug(n),r=this._moves({legal:!0,piece:s});for(let f=0,p=r.length;f<p;f++)if(n===Lf(this._moveToSan(r[f],r)))return r[f];if(t)return null;let o,a,l,c,h,u=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0))),s=ug(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let f=0,p=r.length;f<p;f++)if(l){if((!o||o.toLowerCase()==r[f].piece)&&ct[l]==r[f].from&&ct[c]==r[f].to&&(!h||h.toLowerCase()==r[f].promotion))return r[f];if(u){let g=bn(r[f].from);if((!o||o.toLowerCase()==r[f].piece)&&ct[c]==r[f].to&&(l==g[0]||l==g[1])&&(!h||h.toLowerCase()==r[f].promotion))return r[f]}}else if(n===Lf(this._moveToSan(r[f],r)).replace("x",""))return r[f];return null}ascii(){let e=`   +------------------------+
`;for(let t=ct.a8;t<=ct.h1;t++){if(Ya(t)===0&&(e+=" "+"87654321"[Sr(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===Nn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=ct.a8;n<=ct.h1;n++)this._board[n]==null?t.push(null):t.push({square:bn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in ct){let t=ct[e];return(Sr(t)+Ya(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new To(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[gn,Fs])t[s]!==void 0&&(t[s]?this._castling[e]|=ph[s]:this._castling[e]&=~ph[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[gn]===void 0||t[gn]===n[gn])&&(t[Fs]===void 0||t[Fs]===n[Fs])}getCastlingRights(e){return{[gn]:(this._castling[e]&ph[gn])!==0,[Fs]:(this._castling[e]&ph[Fs])!==0}}moveNumber(){return this._moveNumber}};var xh=class extends ir{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Bi;e.deleteAttribute("uv");let t=new qn({side:wn}),n=new qn,s=new fs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ot(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new sr(e,n,6),a=new Vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ot(e,Co(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ot(e,Co(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ot(e,Co(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ot(e,Co(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ot(e,Co(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Ot(e,Co(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Co(i){return new wa({color:0,emissive:16777215,emissiveIntensity:i})}function pg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let b=0;b<o[h].length;++b)p.push(o[h][b][f]);let g=dg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function dg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let b=h.getComponent(f,g);a.setComponent(f+u,g,b)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Uf(i,e){if(e===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===bo||e===ka){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===bo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mg(i){let e=new Map,t=new Map,n=i.clone();return gg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function gg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)gg(i.children[n],e.children[n],t)}var Za=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new vh(t,Et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vh(t,Et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ds.extractUrlBase(e);o=ds.resolveURL(c,this.path)}else o=ds.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ar(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sg){try{o[Et.KHR_BINARY_GLTF]=new id(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Et.KHR_MATERIALS_UNLIT:o[u]=new zf;break;case Et.KHR_DRACO_MESH_COMPRESSION:o[u]=new sd(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:o[u]=new rd;break;case Et.KHR_MESH_QUANTIZATION:o[u]=new od;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ib(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kf=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Qe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],jt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ur(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fs(h),c.distance=u;break;case"spot":c=new cr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zf=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){let s=[];e.color=new Qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(r[0],r[1],r[2],jt),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(r[0],r[1],r[2],jt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Kt)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ed=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},td=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},nd=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let b=new ut,_=new V,x=new kn,A=new V(1,1,1),I=new sr(g.geometry,g.material,f);for(let D=0;D<f;D++)l.TRANSLATION&&_.fromBufferAttribute(l.TRANSLATION,D),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,D),l.SCALE&&A.fromBufferAttribute(l.SCALE,D),I.setMatrixAt(D,b.compose(_,x,A));let T=null;for(let D in l)if(D==="_COLOR_0"){let L=l[D];I.instanceColor=new os(L.array,L.itemSize,L.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(T===null){let y=I.geometry;T=new dn,T.name=y.name;for(let C in y.attributes)T.setAttribute(C,y.attributes[C]);for(let C in y.morphAttributes)T.morphAttributes[C]=y.morphAttributes[C];y.index!==null&&T.setIndex(y.index),T.morphTargetsRelative=y.morphTargetsRelative;for(let C of y.groups)T.addGroup(C.start,C.count,C.materialIndex);y.boundingBox!==null&&(T.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(T.boundingSphere=y.boundingSphere.clone()),T.drawRange.start=y.drawRange.start,T.drawRange.count=y.drawRange.count,T.userData=Object.assign({},y.userData),I.geometry=T}let L=l[D];T.setAttribute(D,new os(L.array,L.itemSize,L.normalized))}Vt.prototype.copy.call(I,g),this.parser.assignFinalMaterial(I),p.push(I)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Sg="glTF",$a=12,_g={JSON:1313821514,BIN:5130562},id=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$a,r=new DataView(e,$a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===_g.JSON){let c=new Uint8Array(e,$a+o,a);this.content=n.decode(c)}else if(l===_g.BIN){let c=$a+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ld[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ld[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Io[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],_=l[g];_!==void 0&&(b.normalized=_)}u(p)},a,c,jt,f)})})}},rd=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},od=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},yh=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,b=g-c,_=-2*p+3*f,x=p-f,A=1-_,I=x-f+u;for(let T=0;T!==a;T++){let D=o[b+T+a],L=o[b+T+l]*h,y=o[g+T+a],C=o[g+T]*h;r[T]=A*D+I*L+_*y+x*C}return r}},sb=new kn,ad=class extends yh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sb.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xg={9728:rn,9729:$t,9984:wc,9985:So,9986:gr,9987:ni},vg={33071:Wn,33648:jr,10497:hi},Of={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rb={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},Ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ob(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),i.DefaultMaterial}function Mr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ab(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function lb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cb(i){let e,t=i.extensions&&i.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bf(t.attributes):e=i.indices+":"+Bf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bf(i.targets[n]);return e}function Bf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ub=new ut,hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ib,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ar(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Mr(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Of[s.type],a=Io[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new yn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Of[s.type],c=Io[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,_;if(p&&p!==u){let x=Math.floor(f/p),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,I=t.cache.get(A);I||(b=new c(a,x*p,s.count*p/h),I=new ro(b,p/h),t.cache.add(A,I)),_=new oo(I,l,f%p/h,g)}else a===null?b=new c(s.count*l):b=new c(a,f,s.count*l),_=new yn(b,l,g);if(s.sparse!==void 0){let x=Of.SCALAR,A=Io[s.sparse.indices.componentType],I=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,D=new A(o[1],I,s.sparse.count*x),L=new c(o[2],T,s.sparse.count*l);a!==null&&(_=new yn(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let y=0,C=D.length;y<C;y++){let W=D[y];if(_.setX(W,L[y*l]),l>=2&&_.setY(W,L[y*l+1]),l>=3&&_.setZ(W,L[y*l+2]),l>=4&&_.setW(W,L[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=g}return _})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=xg[f.magFilter]||$t,h.minFilter=xg[f.minFilter]||ni,h.wrapS=vg[f.wrapS]||hi,h.wrapT=vg[f.wrapT]||hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==$t,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,g){t.parse(f,p,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(p,g){let b=p;t.isImageBitmapLoader===!0&&(b=function(_){let x=new fn(_);x.needsUpdate=!0,p(x)}),t.load(ds.resolveURL(f,r.path),b,void 0,g)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Xi(f,o),f.userData.mimeType=o.mimeType||hb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new co,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new lo,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){let u=s[Et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],jt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ui);let h=r.alphaMode||Ff.OPAQUE;if(h===Ff.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ff.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Pn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pn){let u=r.emissiveFactor;a.emissive=new Qe().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&o!==Pn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Mr(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return yg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=cb(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=yg(new dn,c,t),c.mode===fi.TRIANGLE_STRIP?f=f.then(p=>Uf(p,ka)):c.mode===fi.TRIANGLE_FAN&&(f=f.then(p=>Uf(p,bo))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?ob(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],_=o[p],x,A=c[p];if(_.mode===fi.TRIANGLES||_.mode===fi.TRIANGLE_STRIP||_.mode===fi.TRIANGLE_FAN||_.mode===void 0){let I=r.isSkinnedMesh===!0,T=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");I&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=I&&T?new sa(b,A):new Ot(b,A),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(_.mode===fi.LINES)x=new oa(b,A);else if(_.mode===fi.LINE_STRIP)x=new rr(b,A);else if(_.mode===fi.LINE_LOOP)x=new aa(b,A);else if(_.mode===fi.POINTS)x=new la(b,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(x.geometry.morphAttributes).length>0&&lb(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Xi(x,r),_.extensions&&Mr(s,x,_),t.assignFinalMaterial(x),u.push(x)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Mr(s,u[0],r),u[0];let f=new en;r.extensions&&Mr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(lh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new hr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ut;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ra(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],g=s.samplers[p.sampler],b=p.target,_=b.node,x=s.parameters!==void 0?s.parameters[g.input]:g.input,A=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",_)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",A)),c.push(g),h.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],b=u[3],_=u[4],x=[];for(let I=0,T=f.length;I<T;I++){let D=f[I],L=p[I],y=g[I],C=b[I],W=_[I];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();let B=n._createAnimationTracks(D,L,y,C,W);if(B)for(let O=0;O<B.length;O++)x.push(B[O])}let A=new Ta(r,void 0,x);return Xi(A,s),A})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,ub)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,g=u[0];h.pivot=new V().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ao:c.length>1?h=new en:c.length===1?h=c[0]:h=new Vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Xi(h,r),r.extensions&&Mr(n,h,r),r.matrix!==void 0){let u=new ut;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&Mr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(mg(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof zn||f instanceof fn)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Bs[r.path]===Bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Bs[r.path]){case Bs.weights:h=cs;break;case Bs.rotation:h=hs;break;case Bs.translation:case Bs.scale:h=Ns;break;default:n.itemSize===1?h=cs:h=Ns;break}let u=s.interpolation!==void 0?rb[s.interpolation]:tr,f=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){let b=new h(l[p]+"."+Bs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),o.push(b)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof hs?ad:yh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fb(i,e,t){let n=e.attributes,s=new Sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let h=cd(Io[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let b=cd(Io[f.componentType]);l.multiplyScalar(b)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function yg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ld[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return wt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Xi(i,e),fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ab(i,e.targets,t):i})}var di=Uint8Array,Po=Uint16Array,db=Int32Array,Mg=new di([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bg=new di([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pb=new di([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wg=function(i,e){for(var t=new Po(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new db(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Eg=wg(Mg,2),Tg=Eg.b,mb=Eg.r;Tg[28]=258,mb[258]=28;var Ag=wg(bg,0),gb=Ag.b,xT=Ag.r,dd=new Po(32768);for(Dt=0;Dt<32768;++Dt)_s=(Dt&43690)>>1|(Dt&21845)<<1,_s=(_s&52428)>>2|(_s&13107)<<2,_s=(_s&61680)>>4|(_s&3855)<<4,dd[Dt]=((_s&65280)>>8|(_s&255)<<8)>>1;var _s,Dt,Ka=(function(i,e,t){for(var n=i.length,s=0,r=new Po(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Po(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Po(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[dd[u]>>l]=c}else for(a=new Po(n),s=0;s<n;++s)i[s]&&(a[s]=dd[o[i[s]-1]++]>>15-i[s]);return a}),Ja=new di(288);for(Dt=0;Dt<144;++Dt)Ja[Dt]=8;var Dt;for(Dt=144;Dt<256;++Dt)Ja[Dt]=9;var Dt;for(Dt=256;Dt<280;++Dt)Ja[Dt]=7;var Dt;for(Dt=280;Dt<288;++Dt)Ja[Dt]=8;var Dt,Rg=new di(32);for(Dt=0;Dt<32;++Dt)Rg[Dt]=5;var Dt;var _b=Ka(Ja,9,1);var xb=Ka(Rg,5,1),ud=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Ti=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},fd=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},vb=function(i){return(i+7)/8|0},yb=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new di(i.subarray(e,t))};var Sb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ai=function(i,e,t){var n=new Error(e||Sb[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ai),!t)throw n;return n},Mb=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new di(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new di(s*3));var c=function(je){var ft=t.length;if(je>ft){var mt=new di(Math.max(ft*2,je));mt.set(t),t=mt}},h=e.f||0,u=e.p||0,f=e.b||0,p=e.l,g=e.d,b=e.m,_=e.n,x=s*8;do{if(!p){h=Ti(i,u,1);var A=Ti(i,u+1,3);if(u+=3,A)if(A==1)p=_b,g=xb,b=9,_=5;else if(A==2){var L=Ti(i,u,31)+257,y=Ti(i,u+10,15)+4,C=L+Ti(i,u+5,31)+1;u+=14;for(var W=new di(C),B=new di(19),O=0;O<y;++O)B[pb[O]]=Ti(i,u+O*3,7);u+=y*3;for(var q=ud(B),K=(1<<q)-1,z=Ka(B,q,1),O=0;O<C;){var j=z[Ti(i,u,K)];u+=j&15;var I=j>>4;if(I<16)W[O++]=I;else{var te=0,$=0;for(I==16?($=3+Ti(i,u,3),u+=2,te=W[O-1]):I==17?($=3+Ti(i,u,7),u+=3):I==18&&($=11+Ti(i,u,127),u+=7);$--;)W[O++]=te}}var de=W.subarray(0,L),Z=W.subarray(L);b=ud(de),_=ud(Z),p=Ka(de,b,1),g=Ka(Z,_,1)}else Ai(1);else{var I=vb(u)+4,T=i[I-4]|i[I-3]<<8,D=I+T;if(D>s){l&&Ai(0);break}a&&c(f+T),t.set(i.subarray(I,D),f),e.b=f+=T,e.p=u=D*8,e.f=h;continue}if(u>x){l&&Ai(0);break}}a&&c(f+131072);for(var le=(1<<b)-1,ue=(1<<_)-1,Ue=u;;Ue=u){var te=p[fd(i,u)&le],Ve=te>>4;if(u+=te&15,u>x){l&&Ai(0);break}if(te||Ai(2),Ve<256)t[f++]=Ve;else if(Ve==256){Ue=u,p=null;break}else{var oe=Ve-254;if(Ve>264){var O=Ve-257,we=Mg[O];oe=Ti(i,u,(1<<we)-1)+Tg[O],u+=we}var Be=g[fd(i,u)&ue],Xe=Be>>4;Be||Ai(3),u+=Be&15;var Z=gb[Xe];if(Xe>3){var we=bg[Xe];Z+=fd(i,u)&(1<<we)-1,u+=we}if(u>x){l&&Ai(0);break}a&&c(f+131072);var me=f+oe;if(f<Z){var We=r-Z,Ct=Math.min(Z,me);for(We+f<0&&Ai(3);f<Ct;++f)t[f]=n[We+f]}for(;f<me;++f)t[f]=t[f-Z]}}e.l=p,e.p=Ue,e.b=f,e.f=h,p&&(h=1,e.m=b,e.d=g,e.n=_)}while(!h);return f!=t.length&&o?yb(t,0,f):t.subarray(0,f)};var bb=new di(0);var wb=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Ai(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Ai(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Lo(i,e){return Mb(i.subarray(wb(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Eb=typeof TextDecoder<"u"&&new TextDecoder,Tb=0;try{Eb.decode(bb,{stream:!0}),Tb=1}catch{}var Sh=class extends Aa{constructor(e){super(e),this.type=Tn,this.outputFormat=ln,this.part=0}parse(e){let W=Math.pow(2.7182818,2.2),B=null,O=null;function q(m,d){let v=0;for(let R=0;R<65536;++R)(R==0||m[R>>3]&1<<(R&7))&&(d[v++]=R);let E=v-1;for(;v<65536;)d[v++]=0;return E}function K(m){for(let d=0;d<16384;d++)m[d]={},m[d].len=0,m[d].lit=0,m[d].p=null}let z={l:0,c:0,lc:0};function j(m,d,v,E,R){for(;v<m;)d=d<<8|Re(E,R),v+=8;v-=m,z.l=d>>v&(1<<m)-1,z.c=d,z.lc=v}let te=new Array(59);function $(m){for(let v=0;v<=58;++v)te[v]=0;for(let v=0;v<65537;++v)te[m[v]]+=1;let d=0;for(let v=58;v>0;--v){let E=d+te[v]>>1;te[v]=d,d=E}for(let v=0;v<65537;++v){let E=m[v];E>0&&(m[v]=E|te[E]++<<6)}}function de(m,d,v,E,R,S){let M=d,P=0,U=0;for(;E<=R;E++){if(M.value-d.value>v)return!1;j(6,P,U,m,M);let F=z.l;if(P=z.c,U=z.lc,S[E]=F,F==63){if(M.value-d.value>v)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");j(8,P,U,m,M);let G=z.l+6;if(P=z.c,U=z.lc,E+G>R+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;G--;)S[E++]=0;E--}else if(F>=59){let G=F-59+2;if(E+G>R+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;G--;)S[E++]=0;E--}}$(S)}function Z(m){return m&63}function le(m){return m>>6}function ue(m,d,v,E){for(;d<=v;d++){let R=le(m[d]),S=Z(m[d]);if(R>>S)throw new Error("THREE.EXRLoader: Invalid table entry");if(S>14){let M=E[R>>S-14];if(M.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(M.lit++,M.p){let P=M.p;M.p=new Array(M.lit);for(let U=0;U<M.lit-1;++U)M.p[U]=P[U]}else M.p=new Array(1);M.p[M.lit-1]=d}else if(S){let M=0;for(let P=1<<14-S;P>0;P--){let U=E[(R<<14-S)+M];if(U.len||U.p)throw new Error("THREE.EXRLoader: Invalid table entry");U.len=S,U.lit=d,M++}}}return!0}let Ue={c:0,lc:0};function Ve(m,d,v,E){m=m<<8|Re(v,E),d+=8,Ue.c=m,Ue.lc=d}let oe={c:0,lc:0};function we(m,d,v,E,R,S,M,P,U){if(m==d){E<8&&(Ve(v,E,R,S),v=Ue.c,E=Ue.lc),E-=8;let F=v>>E;if(F=new Uint8Array([F])[0],P.value+F>U)return!1;let G=M[P.value-1];for(;F-- >0;)M[P.value++]=G}else if(P.value<U)M[P.value++]=m;else return!1;oe.c=v,oe.lc=E}function Be(m){return m&65535}function Xe(m){let d=Be(m);return d>32767?d-65536:d}let me={a:0,b:0};function We(m,d){let v=Xe(m),R=Xe(d),S=v+(R&1)+(R>>1),M=S,P=S-R;me.a=M,me.b=P}function Ct(m,d){let v=Be(m),E=Be(d),R=v-(E>>1)&65535,S=E+R-32768&65535;me.a=S,me.b=R}function je(m,d,v,E,R,S,M){let P=M<16384,U=v>R?R:v,F=1,G,re;for(;F<=U;)F<<=1;for(F>>=1,G=F,F>>=1;F>=1;){re=0;let ee=re+S*(R-G),ne=S*F,pe=S*G,ge=E*F,_e=E*G,Le,et,fe,rt;for(;re<=ee;re+=pe){let Se=re,Oe=re+E*(v-G);for(;Se<=Oe;Se+=_e){let Fe=Se+ge,Nt=Se+ne,xt=Nt+ge;P?(We(m[Se+d],m[Nt+d]),Le=me.a,fe=me.b,We(m[Fe+d],m[xt+d]),et=me.a,rt=me.b,We(Le,et),m[Se+d]=me.a,m[Fe+d]=me.b,We(fe,rt),m[Nt+d]=me.a,m[xt+d]=me.b):(Ct(m[Se+d],m[Nt+d]),Le=me.a,fe=me.b,Ct(m[Fe+d],m[xt+d]),et=me.a,rt=me.b,Ct(Le,et),m[Se+d]=me.a,m[Fe+d]=me.b,Ct(fe,rt),m[Nt+d]=me.a,m[xt+d]=me.b)}if(v&F){let Fe=Se+ne;P?We(m[Se+d],m[Fe+d]):Ct(m[Se+d],m[Fe+d]),Le=me.a,m[Fe+d]=me.b,m[Se+d]=Le}}if(R&F){let Se=re,Oe=re+E*(v-G);for(;Se<=Oe;Se+=_e){let Fe=Se+ge;P?We(m[Se+d],m[Fe+d]):Ct(m[Se+d],m[Fe+d]),Le=me.a,m[Fe+d]=me.b,m[Se+d]=Le}}G=F,F>>=1}return re}function ft(m,d,v,E,R,S,M,P,U){let F=0,G=0,re=M,ee=Math.trunc(E.value+(R+7)/8);for(;E.value<ee;)for(Ve(F,G,v,E),F=Ue.c,G=Ue.lc;G>=14;){let pe=F>>G-14&16383,ge=d[pe];if(ge.len)G-=ge.len,we(ge.lit,S,F,G,v,E,P,U,re),F=oe.c,G=oe.lc;else{if(!ge.p)throw new Error("THREE.EXRLoader: hufDecode issues");let _e;for(_e=0;_e<ge.lit;_e++){let Le=Z(m[ge.p[_e]]);for(;G<Le&&E.value<ee;)Ve(F,G,v,E),F=Ue.c,G=Ue.lc;if(G>=Le&&le(m[ge.p[_e]])==(F>>G-Le&(1<<Le)-1)){G-=Le,we(ge.p[_e],S,F,G,v,E,P,U,re),F=oe.c,G=oe.lc;break}}if(_e==ge.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let ne=8-R&7;for(F>>=ne,G-=ne;G>0;){let pe=d[F<<14-G&16383];if(pe.len)G-=pe.len,we(pe.lit,S,F,G,v,E,P,U,re),F=oe.c,G=oe.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function mt(m,d,v,E,R,S){let M={value:0},P=v.value,U=ae(d,v),F=ae(d,v);v.value+=4;let G=ae(d,v);if(v.value+=4,U<0||U>=65537||F<0||F>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let re=new Array(65537),ee=new Array(16384);K(ee);let ne=E-(v.value-P);if(de(m,v,ne,U,F,re),G>8*(E-(v.value-P)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");ue(re,U,F,ee),ft(re,ee,m,v,G,F,S,R,M)}function he(m,d,v){for(let E=0;E<v;++E)d[E]=m[d[E]]}function Me(m){for(let d=1;d<m.length;d++){let v=m[d-1]+m[d]-128;m[d]=v}}function be(m,d){let v=0,E=Math.floor((m.length+1)/2),R=0,S=m.length-1;for(;!(R>S||(d[R++]=m[v++],R>S));)d[R++]=m[E++]}function ze(m){let d=m.byteLength,v=new Array,E=0,R=new DataView(m);for(;d>0;){let S=R.getInt8(E++);if(S<0){let M=-S;d-=M+1;for(let P=0;P<M;P++)v.push(R.getUint8(E++))}else{let M=S;d-=2;let P=R.getUint8(E++);for(let U=0;U<M+1;U++)v.push(P)}}return v}function Ne(m,d,v,E,R,S){let M=new DataView(S.buffer),P=v[m.idx[0]].width,U=v[m.idx[0]].height,F=3,G=Math.floor(P/8),re=Math.ceil(P/8),ee=Math.ceil(U/8),ne=P-(re-1)*8,pe=U-(ee-1)*8,ge={value:0},_e=new Array(F),Le=new Array(F),et=new Array(F),fe=new Array(F),rt=new Array(F);for(let Oe=0;Oe<F;++Oe)rt[Oe]=d[m.idx[Oe]],_e[Oe]=Oe<1?0:_e[Oe-1]+re*ee,Le[Oe]=new Float32Array(64),et[Oe]=new Uint16Array(64),fe[Oe]=new Uint16Array(re*64);for(let Oe=0;Oe<ee;++Oe){let Fe=8;Oe==ee-1&&(Fe=pe);let Nt=8;for(let it=0;it<re;++it){it==re-1&&(Nt=ne);for(let He=0;He<F;++He)et[He].fill(0),et[He][0]=R[_e[He]++],Ye(ge,E,et[He]),_t(et[He],Le[He]),vt(Le[He]);F==3&&At(Le);for(let He=0;He<F;++He)Lt(Le[He],fe[He],it*64)}let xt=0;for(let it=0;it<F;++it){let He=v[m.idx[it]].type;for(let Tt=8*Oe;Tt<8*Oe+Fe;++Tt){xt=rt[it][Tt];for(let Yt=0;Yt<G;++Yt){let ot=Yt*64+(Tt&7)*8;M.setUint16(xt+0*He,fe[it][ot+0],!0),M.setUint16(xt+2*He,fe[it][ot+1],!0),M.setUint16(xt+4*He,fe[it][ot+2],!0),M.setUint16(xt+6*He,fe[it][ot+3],!0),M.setUint16(xt+8*He,fe[it][ot+4],!0),M.setUint16(xt+10*He,fe[it][ot+5],!0),M.setUint16(xt+12*He,fe[it][ot+6],!0),M.setUint16(xt+14*He,fe[it][ot+7],!0),xt+=16*He}}if(G!=re)for(let Tt=8*Oe;Tt<8*Oe+Fe;++Tt){let Yt=rt[it][Tt]+8*G*2*He,ot=G*64+(Tt&7)*8;for(let Ft=0;Ft<Nt;++Ft)M.setUint16(Yt+Ft*2*He,fe[it][ot+Ft],!0)}}}let Se=new Uint16Array(P);M=new DataView(S.buffer);for(let Oe=0;Oe<F;++Oe){v[m.idx[Oe]].decoded=!0;let Fe=v[m.idx[Oe]].type;if(v[Oe].type==2)for(let Nt=0;Nt<U;++Nt){let xt=rt[Oe][Nt];for(let it=0;it<P;++it)Se[it]=M.getUint16(xt+it*2*Fe,!0);for(let it=0;it<P;++it)M.setFloat32(xt+it*2*Fe,De.fromHalfFloat(Se[it]),!0)}}}function ht(m,d,v,E,R,S){let M=new DataView(S.buffer),P=v[m],U=P.width,F=P.height,G=Math.ceil(U/8),re=Math.ceil(F/8),ee=Math.floor(U/8),ne=U-(G-1)*8,pe=F-(re-1)*8,ge={value:0},_e=0,Le=new Float32Array(64),et=new Uint16Array(64),fe=new Uint16Array(G*64);for(let rt=0;rt<re;++rt){let Se=8;rt==re-1&&(Se=pe);for(let Oe=0;Oe<G;++Oe)et.fill(0),et[0]=R[_e++],Ye(ge,E,et),_t(et,Le),vt(Le),Lt(Le,fe,Oe*64);for(let Oe=8*rt;Oe<8*rt+Se;++Oe){let Fe=d[m][Oe];for(let Nt=0;Nt<ee;++Nt){let xt=Nt*64+(Oe&7)*8;for(let it=0;it<8;++it)M.setUint16(Fe+it*2*P.type,fe[xt+it],!0);Fe+=16*P.type}if(G!=ee){let Nt=ee*64+(Oe&7)*8;for(let xt=0;xt<ne;++xt)M.setUint16(Fe+xt*2*P.type,fe[Nt+xt],!0)}}}P.decoded=!0}function Ye(m,d,v){let E,R=1;for(;R<64;)E=d[m.value],E==65280?R=64:E>>8==255?R+=E&255:(v[R]=E,R++),m.value++}function _t(m,d){d[0]=De.fromHalfFloat(m[0]),d[1]=De.fromHalfFloat(m[1]),d[2]=De.fromHalfFloat(m[5]),d[3]=De.fromHalfFloat(m[6]),d[4]=De.fromHalfFloat(m[14]),d[5]=De.fromHalfFloat(m[15]),d[6]=De.fromHalfFloat(m[27]),d[7]=De.fromHalfFloat(m[28]),d[8]=De.fromHalfFloat(m[2]),d[9]=De.fromHalfFloat(m[4]),d[10]=De.fromHalfFloat(m[7]),d[11]=De.fromHalfFloat(m[13]),d[12]=De.fromHalfFloat(m[16]),d[13]=De.fromHalfFloat(m[26]),d[14]=De.fromHalfFloat(m[29]),d[15]=De.fromHalfFloat(m[42]),d[16]=De.fromHalfFloat(m[3]),d[17]=De.fromHalfFloat(m[8]),d[18]=De.fromHalfFloat(m[12]),d[19]=De.fromHalfFloat(m[17]),d[20]=De.fromHalfFloat(m[25]),d[21]=De.fromHalfFloat(m[30]),d[22]=De.fromHalfFloat(m[41]),d[23]=De.fromHalfFloat(m[43]),d[24]=De.fromHalfFloat(m[9]),d[25]=De.fromHalfFloat(m[11]),d[26]=De.fromHalfFloat(m[18]),d[27]=De.fromHalfFloat(m[24]),d[28]=De.fromHalfFloat(m[31]),d[29]=De.fromHalfFloat(m[40]),d[30]=De.fromHalfFloat(m[44]),d[31]=De.fromHalfFloat(m[53]),d[32]=De.fromHalfFloat(m[10]),d[33]=De.fromHalfFloat(m[19]),d[34]=De.fromHalfFloat(m[23]),d[35]=De.fromHalfFloat(m[32]),d[36]=De.fromHalfFloat(m[39]),d[37]=De.fromHalfFloat(m[45]),d[38]=De.fromHalfFloat(m[52]),d[39]=De.fromHalfFloat(m[54]),d[40]=De.fromHalfFloat(m[20]),d[41]=De.fromHalfFloat(m[22]),d[42]=De.fromHalfFloat(m[33]),d[43]=De.fromHalfFloat(m[38]),d[44]=De.fromHalfFloat(m[46]),d[45]=De.fromHalfFloat(m[51]),d[46]=De.fromHalfFloat(m[55]),d[47]=De.fromHalfFloat(m[60]),d[48]=De.fromHalfFloat(m[21]),d[49]=De.fromHalfFloat(m[34]),d[50]=De.fromHalfFloat(m[37]),d[51]=De.fromHalfFloat(m[47]),d[52]=De.fromHalfFloat(m[50]),d[53]=De.fromHalfFloat(m[56]),d[54]=De.fromHalfFloat(m[59]),d[55]=De.fromHalfFloat(m[61]),d[56]=De.fromHalfFloat(m[35]),d[57]=De.fromHalfFloat(m[36]),d[58]=De.fromHalfFloat(m[48]),d[59]=De.fromHalfFloat(m[49]),d[60]=De.fromHalfFloat(m[57]),d[61]=De.fromHalfFloat(m[58]),d[62]=De.fromHalfFloat(m[62]),d[63]=De.fromHalfFloat(m[63])}function vt(m){let d=.5*Math.cos(.7853975),v=.5*Math.cos(3.14159/16),E=.5*Math.cos(3.14159/8),R=.5*Math.cos(3*3.14159/16),S=.5*Math.cos(5*3.14159/16),M=.5*Math.cos(3*3.14159/8),P=.5*Math.cos(7*3.14159/16),U=new Array(4),F=new Array(4),G=new Array(4),re=new Array(4);for(let ee=0;ee<8;++ee){let ne=ee*8;U[0]=E*m[ne+2],U[1]=M*m[ne+2],U[2]=E*m[ne+6],U[3]=M*m[ne+6],F[0]=v*m[ne+1]+R*m[ne+3]+S*m[ne+5]+P*m[ne+7],F[1]=R*m[ne+1]-P*m[ne+3]-v*m[ne+5]-S*m[ne+7],F[2]=S*m[ne+1]-v*m[ne+3]+P*m[ne+5]+R*m[ne+7],F[3]=P*m[ne+1]-S*m[ne+3]+R*m[ne+5]-v*m[ne+7],G[0]=d*(m[ne+0]+m[ne+4]),G[3]=d*(m[ne+0]-m[ne+4]),G[1]=U[0]+U[3],G[2]=U[1]-U[2],re[0]=G[0]+G[1],re[1]=G[3]+G[2],re[2]=G[3]-G[2],re[3]=G[0]-G[1],m[ne+0]=re[0]+F[0],m[ne+1]=re[1]+F[1],m[ne+2]=re[2]+F[2],m[ne+3]=re[3]+F[3],m[ne+4]=re[3]-F[3],m[ne+5]=re[2]-F[2],m[ne+6]=re[1]-F[1],m[ne+7]=re[0]-F[0]}for(let ee=0;ee<8;++ee)U[0]=E*m[16+ee],U[1]=M*m[16+ee],U[2]=E*m[48+ee],U[3]=M*m[48+ee],F[0]=v*m[8+ee]+R*m[24+ee]+S*m[40+ee]+P*m[56+ee],F[1]=R*m[8+ee]-P*m[24+ee]-v*m[40+ee]-S*m[56+ee],F[2]=S*m[8+ee]-v*m[24+ee]+P*m[40+ee]+R*m[56+ee],F[3]=P*m[8+ee]-S*m[24+ee]+R*m[40+ee]-v*m[56+ee],G[0]=d*(m[ee]+m[32+ee]),G[3]=d*(m[ee]-m[32+ee]),G[1]=U[0]+U[3],G[2]=U[1]-U[2],re[0]=G[0]+G[1],re[1]=G[3]+G[2],re[2]=G[3]-G[2],re[3]=G[0]-G[1],m[0+ee]=re[0]+F[0],m[8+ee]=re[1]+F[1],m[16+ee]=re[2]+F[2],m[24+ee]=re[3]+F[3],m[32+ee]=re[3]-F[3],m[40+ee]=re[2]-F[2],m[48+ee]=re[1]-F[1],m[56+ee]=re[0]-F[0]}function At(m){for(let d=0;d<64;++d){let v=m[0][d],E=m[1][d],R=m[2][d];m[0][d]=v+1.5747*R,m[1][d]=v-.1873*E-.4682*R,m[2][d]=v+1.8556*E}}let H=new Float32Array(1),qt=new Uint32Array(H.buffer);function gt(m){H[0]=m;let d=qt[0],v=d>>>16&32768,E=d&2147483647;if(E>=1199570944)return v|(E>2139095040?32256:31744);if(E<947912704)return H[0]=Math.abs(m)+.5,v|qt[0]-1056964608;let R=E+4095+(E>>>13&1);return v|R-939524096>>>13}function Lt(m,d,v){if(O===null){O=new Uint16Array(65536);for(let E=1;E<65536;++E){if((E&31744)===31744)continue;let R=De.fromHalfFloat(E),S=Math.abs(R),M=S<=1?Math.pow(S,2.2):Math.pow(W,S-1);O[E]=gt(R<0?-M:M)}}for(let E=0;E<64;++E)d[v+E]=O[gt(m[E])]}function Ae(m){return new DataView(m.array.buffer,m.offset.value,m.size)}function Ht(m){let d=m.viewer.buffer.slice(m.offset.value,m.offset.value+m.size),v=new Uint8Array(ze(d)),E=new Uint8Array(v.length);return Me(v),be(v,E),new DataView(E.buffer)}function Ke(m){let d=m.array.slice(m.offset.value,m.offset.value+m.size),v=Lo(d),E=new Uint8Array(v.length);return Me(v),be(v,E),new DataView(E.buffer)}function st(m){let d=m.viewer,v={value:m.offset.value},E=new Uint16Array(m.columns*m.lines*(m.inputChannels.length*m.type)),R=new Uint8Array(8192),S=0,M=new Array(m.inputChannels.length);for(let pe=0,ge=m.inputChannels.length;pe<ge;pe++)M[pe]={},M[pe].start=S,M[pe].end=M[pe].start,M[pe].nx=m.columns,M[pe].ny=m.lines,M[pe].size=m.type,S+=M[pe].nx*M[pe].ny*M[pe].size;let P=ye(d,v),U=ye(d,v);if(U>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(P<=U)for(let pe=0;pe<U-P+1;pe++)R[pe+P]=k(d,v);let F=new Uint16Array(65536),G=q(R,F),re=ae(d,v);mt(m.array,d,v,re,E,S);for(let pe=0;pe<m.inputChannels.length;++pe){let ge=M[pe];for(let _e=0;_e<M[pe].size;++_e)je(E,ge.start+_e,ge.nx,ge.size,ge.ny,ge.nx*ge.size,G)}he(F,E,S);let ee=0,ne=new Uint8Array(E.buffer.byteLength);for(let pe=0;pe<m.lines;pe++)for(let ge=0;ge<m.inputChannels.length;ge++){let _e=M[ge],Le=_e.nx*_e.size,et=new Uint8Array(E.buffer,_e.end*2,Le*2);ne.set(et,ee),ee+=Le*2,_e.end+=Le}return new DataView(ne.buffer)}function N(m){let d=m.array.slice(m.offset.value,m.offset.value+m.size),v=Lo(d),E=m.inputChannels.length*m.lines*m.columns*m.totalBytes,R=new ArrayBuffer(E),S=new DataView(R),M=0,P=0,U=new Array(4);for(let F=0;F<m.lines;F++)for(let G=0;G<m.inputChannels.length;G++){let re=0;switch(m.inputChannels[G].pixelType){case 1:U[0]=M,U[1]=U[0]+m.columns,M=U[1]+m.columns;for(let ne=0;ne<m.columns;++ne){let pe=v[U[0]++]<<8|v[U[1]++];re+=pe,S.setUint16(P,re,!0),P+=2}break;case 2:U[0]=M,U[1]=U[0]+m.columns,U[2]=U[1]+m.columns,M=U[2]+m.columns;for(let ne=0;ne<m.columns;++ne){let pe=v[U[0]++]<<24|v[U[1]++]<<16|v[U[2]++]<<8;re+=pe,S.setUint32(P,re,!0),P+=4}break}}return S}function w(m){let d=m.array,v=m.offset.value,E=m.columns,R=m.lines,S=m.inputChannels,M=m.totalBytes,P=sn.compression==="B44A_COMPRESSION",U=new Uint8Array(R*E*M),F=new Uint16Array(16),G=0;for(let re=0;re<S.length;re++){let ee=S[re],ne=ee.pixelType*2,pe=Math.ceil(E/ee.xSampling),ge=Math.ceil(R/ee.ySampling),_e=ee.xSampling===1&&ee.ySampling===1;if(ee.pixelType!==1){for(let fe=0;fe<ge;fe++)if(_e){let rt=fe*E*M+G*E;for(let Se=0;Se<pe*ne;Se++)U[rt+Se]=d[v++]}else v+=pe*ne;G+=ne;continue}let Le=Math.ceil(pe/4),et=Math.ceil(ge/4);for(let fe=0;fe<et;fe++)for(let rt=0;rt<Le;rt++){if(P&&d[v+2]>=52){let Se=d[v]<<8|d[v+1],Oe=Se&32768?Se&32767:~Se&65535;F.fill(Oe),v+=3}else{let Se=d[v]<<8|d[v+1],Oe=d[v+2]>>2,Fe=32<<Oe,Nt=Se+((d[v+2]<<4|d[v+3]>>4)&63)*(1<<Oe)-Fe&65535,xt=Nt+((d[v+3]<<2|d[v+4]>>6)&63)*(1<<Oe)-Fe&65535,it=xt+(d[v+4]&63)*(1<<Oe)-Fe&65535,He=Se+(d[v+5]>>2&63)*(1<<Oe)-Fe&65535,Tt=Nt+((d[v+5]<<4|d[v+6]>>4)&63)*(1<<Oe)-Fe&65535,Yt=xt+((d[v+6]<<2|d[v+7]>>6)&63)*(1<<Oe)-Fe&65535,ot=it+(d[v+7]&63)*(1<<Oe)-Fe&65535,Ft=He+(d[v+8]>>2&63)*(1<<Oe)-Fe&65535,Rn=Tt+((d[v+8]<<4|d[v+9]>>4)&63)*(1<<Oe)-Fe&65535,Ss=Yt+((d[v+9]<<2|d[v+10]>>6)&63)*(1<<Oe)-Fe&65535,Ni=ot+(d[v+10]&63)*(1<<Oe)-Fe&65535,Ys=Ft+(d[v+11]>>2&63)*(1<<Oe)-Fe&65535,pl=Rn+((d[v+11]<<4|d[v+12]>>4)&63)*(1<<Oe)-Fe&65535,ml=Ss+((d[v+12]<<2|d[v+13]>>6)&63)*(1<<Oe)-Fe&65535,gl=Ni+(d[v+13]&63)*(1<<Oe)-Fe&65535,Fo=[Se,He,Ft,Ys,Nt,Tt,Rn,pl,xt,Yt,Ss,ml,it,ot,Ni,gl];for(let Dr=0;Dr<16;Dr++)F[Dr]=Fo[Dr]&32768?Fo[Dr]&32767:~Fo[Dr]&65535;v+=14}if(ee.pLinear){if(B===null){B=new Uint16Array(65536);for(let Se=0;Se<65536;Se++)if((Se&31744)===31744||Se>32768)B[Se]=0;else{let Oe=De.fromHalfFloat(Se);B[Se]=Oe<=0?0:De.toHalfFloat(8*Math.log(Oe))}}for(let Se=0;Se<16;Se++)F[Se]=B[F[Se]]}for(let Se=0;Se<4;Se++){let Oe=fe*4+Se;if(!(Oe>=ge))for(let Fe=0;Fe<4;Fe++){let Nt=rt*4+Fe;if(Nt>=pe)continue;let xt=F[Se*4+Fe];for(let it=0;it<ee.ySampling;it++){let He=Oe*ee.ySampling+it;if(!(He>=R))for(let Tt=0;Tt<ee.xSampling;Tt++){let Yt=Nt*ee.xSampling+Tt;if(Yt>=E)continue;let ot=He*E*M+G*E+Yt*2;U[ot]=xt&255,U[ot+1]=xt>>8&255}}}}}G+=2}return new DataView(U.buffer)}function Y(m){let d=m.viewer,v={value:m.offset.value},E=new Uint8Array(m.columns*m.lines*(m.inputChannels.length*m.type*2)),R={version:se(d,v),unknownUncompressedSize:se(d,v),unknownCompressedSize:se(d,v),acCompressedSize:se(d,v),dcCompressedSize:se(d,v),rleCompressedSize:se(d,v),rleUncompressedSize:se(d,v),rleRawSize:se(d,v),totalAcUncompressedCount:se(d,v),totalDcUncompressedCount:se(d,v),acCompression:se(d,v)};if(R.version<2)throw new Error("THREE.EXRLoader: "+sn.compression+" version "+R.version+" is unsupported");let S=new Array,M=ye(d,v)-2;for(;M>0;){let ge=xe(d.buffer,v),_e=k(d,v),Le=_e>>2&3,et=(_e>>4)-1,fe=new Int8Array([et])[0],rt=k(d,v);S.push({name:ge,index:fe,type:rt,compression:Le}),M-=ge.length+3}let P=sn.channels,U=new Array(m.inputChannels.length);for(let ge=0;ge<m.inputChannels.length;++ge){let _e=U[ge]={},Le=P[ge];_e.name=Le.name,_e.compression=0,_e.decoded=!1,_e.type=Le.pixelType,_e.pLinear=Le.pLinear,_e.width=m.columns,_e.height=m.lines}let F={idx:new Array(3)};for(let ge=0;ge<m.inputChannels.length;++ge){let _e=U[ge],Le=_e.name.lastIndexOf("."),et=Le>=0?_e.name.substring(Le+1):_e.name;for(let fe=0;fe<S.length;++fe){let rt=S[fe];et===rt.name&&_e.type===rt.type&&(_e.compression=rt.compression,rt.index>=0&&(F.idx[rt.index]=ge),_e.offset=ge)}}let G,re,ee;if(R.acCompressedSize>0)switch(R.acCompression){case 0:G=new Uint16Array(R.totalAcUncompressedCount),mt(m.array,d,v,R.acCompressedSize,G,R.totalAcUncompressedCount);break;case 1:let ge=m.array.slice(v.value,v.value+R.totalAcUncompressedCount),_e=Lo(ge);G=new Uint16Array(_e.buffer),v.value+=R.totalAcUncompressedCount;break}if(R.dcCompressedSize>0){let ge={array:m.array,offset:v,size:R.dcCompressedSize};re=new Uint16Array(Ke(ge).buffer),v.value+=R.dcCompressedSize}if(R.rleRawSize>0){let ge=m.array.slice(v.value,v.value+R.rleCompressedSize),_e=Lo(ge);ee=ze(_e.buffer),v.value+=R.rleCompressedSize}let ne=0,pe=new Array(U.length);for(let ge=0;ge<pe.length;++ge)pe[ge]=new Array;for(let ge=0;ge<m.lines;++ge)for(let _e=0;_e<U.length;++_e)pe[_e].push(ne),ne+=U[_e].width*m.type*2;F.idx[0]!==void 0&&U[F.idx[0]]&&Ne(F,pe,U,G,re,E);for(let ge=0;ge<U.length;++ge){let _e=U[ge];if(!_e.decoded)switch(_e.compression){case 2:let Le=0,et=0;for(let fe=0;fe<m.lines;++fe){let rt=pe[ge][Le];for(let Se=0;Se<_e.width;++Se){for(let Oe=0;Oe<2*_e.type;++Oe)E[rt++]=ee[et+Oe*_e.width*_e.height];et++}Le++}break;case 1:ht(ge,pe,U,G,re,E);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(E.buffer)}function xe(m,d){let v=new Uint8Array(m),E=0;for(;v[d.value+E]!=0;)E+=1;let R=new TextDecoder().decode(v.slice(d.value,d.value+E));return d.value=d.value+E+1,R}function ce(m,d,v){let E=new TextDecoder().decode(new Uint8Array(m).slice(d.value,d.value+v));return d.value=d.value+v,E}function Ee(m,d){let v=ie(m,d),E=ae(m,d);return[v,E]}function Pe(m,d){let v=ae(m,d),E=ae(m,d);return[v,E]}function ie(m,d){let v=m.getInt32(d.value,!0);return d.value=d.value+4,v}function ae(m,d){let v=m.getUint32(d.value,!0);return d.value=d.value+4,v}function Re(m,d){let v=m[d.value];return d.value=d.value+1,v}function k(m,d){let v=m.getUint8(d.value);return d.value=d.value+1,v}let se=function(m,d){let v=Number(m.getBigInt64(d.value,!0));return d.value+=8,v};function Q(m,d){let v=m.getFloat32(d.value,!0);return d.value+=4,v}function Ie(m,d){return De.toHalfFloat(Q(m,d))}function ye(m,d){let v=m.getUint16(d.value,!0);return d.value+=2,v}function Ce(m,d){return De.fromHalfFloat(ye(m,d))}function $e(m,d,v,E){let R=v.value,S=[];for(;v.value<R+E-1;){let M=xe(d,v),P=ie(m,v),U=k(m,v);v.value+=3;let F=ie(m,v),G=ie(m,v);S.push({name:M,pixelType:P,pLinear:U,xSampling:F,ySampling:G})}return v.value+=1,S}function X(m,d){let v=Q(m,d),E=Q(m,d),R=Q(m,d),S=Q(m,d),M=Q(m,d),P=Q(m,d),U=Q(m,d),F=Q(m,d);return{redX:v,redY:E,greenX:R,greenY:S,blueX:M,blueY:P,whiteX:U,whiteY:F}}function ve(m,d){let v=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],E=k(m,d);return v[E]}function Ge(m,d){let v=ie(m,d),E=ie(m,d),R=ie(m,d),S=ie(m,d);return{xMin:v,yMin:E,xMax:R,yMax:S}}function lt(m,d){let v=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],E=k(m,d);return v[E]}function J(m,d){let v=["ENVMAP_LATLONG","ENVMAP_CUBE"],E=k(m,d);return v[E]}function Rt(m,d){let v=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],E=["ROUND_DOWN","ROUND_UP"],R=ae(m,d),S=ae(m,d),M=k(m,d);return{xSize:R,ySize:S,levelMode:v[M&15],roundingMode:E[M>>4]}}function bt(m,d){let v=Q(m,d),E=Q(m,d);return[v,E]}function nn(m,d){let v=Q(m,d),E=Q(m,d),R=Q(m,d);return[v,E,R]}function Rr(m,d,v,E,R){if(E==="string"||E==="stringvector"||E==="iccProfile")return ce(d,v,R);if(E==="chlist")return $e(m,d,v,R);if(E==="chromaticities")return X(m,v);if(E==="compression")return ve(m,v);if(E==="box2i")return Ge(m,v);if(E==="envmap")return J(m,v);if(E==="tiledesc")return Rt(m,v);if(E==="lineOrder")return lt(m,v);if(E==="float")return Q(m,v);if(E==="v2f")return bt(m,v);if(E==="v3f")return nn(m,v);if(E==="int")return ie(m,v);if(E==="rational")return Ee(m,v);if(E==="timecode")return Pe(m,v);if(E==="preview"||E==="deepImageState"||E==="idmanifest")return v.value+=R,"skipped";v.value+=R}function _n(m,d){let v=Math.log2(m);return d=="ROUND_DOWN"?Math.floor(v):Math.ceil(v)}function Cr(m,d,v){let E=0;switch(m.levelMode){case"ONE_LEVEL":E=1;break;case"MIPMAP_LEVELS":E=_n(Math.max(d,v),m.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return E}function vs(m,d,v,E){let R=new Array(m);for(let S=0;S<m;S++){let M=1<<S,P=d/M|0;E=="ROUND_UP"&&P*M<d&&(P+=1);let U=Math.max(P,1);R[S]=(U+v-1)/v|0}return R}function Je(){let m=this,d=m.offset,v={value:0};for(let E=0;E<m.tileCount;E++){let R=ie(m.viewer,d),S=ie(m.viewer,d);d.value+=8,m.size=ae(m.viewer,d);let M=R*m.blockWidth,P=S*m.blockHeight;m.columns=M+m.blockWidth>m.width?m.width-M:m.blockWidth,m.lines=P+m.blockHeight>m.height?m.height-P:m.blockHeight;let U=m.columns*m.totalBytes,G=m.size<m.lines*U?m.uncompress(m):Ae(m);d.value+=m.size;for(let re=0;re<m.lines;re++){let ee=re*m.columns*m.totalBytes;for(let ne=0;ne<m.inputChannels.length;ne++){let pe=sn.channels[ne].name,ge=m.channelByteOffsets[pe]*m.columns,_e=m.decodeChannels[pe];if(_e===void 0)continue;v.value=ee+ge;let Le=(m.height-(1+P+re))*m.outLineWidth;for(let et=0;et<m.columns;et++){let fe=Le+(et+M)*m.outputChannels+_e;m.byteArray[fe]=m.getter(G,v)}}}}}function vi(){let m=this,d=m.offset,v={value:0};for(let E=0;E<m.height/m.blockHeight;E++){let R=ie(m.viewer,d)-sn.dataWindow.yMin;m.size=ae(m.viewer,d),m.lines=R+m.blockHeight>m.height?m.height-R:m.blockHeight;let S=m.columns*m.totalBytes,P=m.size<m.lines*S?m.uncompress(m):Ae(m);d.value+=m.size;for(let U=0;U<m.lines;U++){let F=R+U,G=U*S,re=(m.height-1-F)*m.outLineWidth;for(let ee=0;ee<m.inputChannels.length;ee++){let ne=sn.channels[ee].name,pe=m.channelByteOffsets[ne]*m.columns,ge=m.decodeChannels[ne];if(ge!==void 0){v.value=G+pe;for(let _e=0;_e<m.columns;_e++){let Le=re+_e*m.outputChannels+ge;m.byteArray[Le]=m.getter(P,v)}}}}}}function ys(){let m=this,d=m.chunkOffsets,v={value:0};for(let E=0;E<d.length;E++){let R={value:d[E]};R.value+=4;let S=ie(m.viewer,R)-sn.dataWindow.yMin;m.size=ae(m.viewer,R),m.lines=S+m.blockHeight>m.height?m.height-S:m.blockHeight;let M=m.columns*m.totalBytes,P=m.size<m.lines*M,U=m.offset;m.offset=R;let F=P?m.uncompress(m):Ae(m);m.offset=U;for(let G=0;G<m.lines;G++){let re=S+G,ee=G*M,ne=(m.height-1-re)*m.outLineWidth;for(let pe=0;pe<m.inputChannels.length;pe++){let ge=sn.channels[pe].name,_e=m.channelByteOffsets[ge]*m.columns,Le=m.decodeChannels[ge];if(Le!==void 0){v.value=ee+_e;for(let et=0;et<m.columns;et++){let fe=ne+et*m.outputChannels+Le;m.byteArray[fe]=m.getter(F,v)}}}}}}function Xs(m,d,v,E){if(v===0)return null;let R=m.slice(d,d+v);switch(E){case"NO_COMPRESSION":return new DataView(R.buffer,R.byteOffset,R.byteLength);case"RLE_COMPRESSION":{let S=new Uint8Array(ze(R.buffer.slice(R.byteOffset,R.byteOffset+R.byteLength))),M=new Uint8Array(S.length);return Me(S),be(S,M),new DataView(M.buffer)}case"ZIPS_COMPRESSION":{let S=Lo(R),M=new Uint8Array(S.length);return Me(S),be(S,M),new DataView(M.buffer)}default:throw new Error("THREE.EXRLoader: "+E+" is unsupported for deep data")}}function qs(){let m=this,d=m.chunkOffsets,v=m.width,E=m.height,R=m.deepChannels,S=sn.compression,M=m.multiPart,P=m.decodeChannels,U=m.outputChannels,F=m.byteArray instanceof Uint16Array,G=-1;for(let re=0;re<R.length;re++)if(R[re].name==="A"){G=re;break}for(let re=0;re<d.length;re++){let ee={value:d[re]};M&&(ee.value+=4);let ne=ie(m.viewer,ee)-sn.dataWindow.yMin,pe=se(m.viewer,ee),ge=se(m.viewer,ee);se(m.viewer,ee);let _e=Xs(m.array,ee.value,pe,S);if(ee.value+=pe,_e===null)continue;let Le=new Uint32Array(v);for(let Fe=0;Fe<v;Fe++)Le[Fe]=_e.getUint32(Fe*4,!0);let et=Le[v-1];if(et===0){ee.value+=ge;continue}let fe=Xs(m.array,ee.value,ge,S),rt=[],Se=0;for(let Fe=0;Fe<R.length;Fe++)rt.push(Se),Se+=et*R[Fe].bytesPerSample;let Oe=(E-1-ne)*m.outLineWidth;for(let Fe=0;Fe<v;Fe++){let Nt=Fe===0?0:Le[Fe-1],it=Le[Fe]-Nt;if(it===0)continue;let He=new Float32Array(U),Tt=0;for(let ot=0;ot<it;ot++){let Ft=Nt+ot,Rn=1-Tt;if(Rn<=0)break;let Ss=1;if(G>=0){let Ni=R[G].bytesPerSample,Ys=rt[G]+Ft*Ni;Ss=Ni===2?De.fromHalfFloat(fe.getUint16(Ys,!0)):fe.getFloat32(Ys,!0)}for(let Ni=0;Ni<R.length;Ni++){let Ys=R[Ni],pl=P[Ys.name];if(pl===void 0)continue;let ml=Ys.bytesPerSample,gl=rt[Ni]+Ft*ml,Fo=ml===2?De.fromHalfFloat(fe.getUint16(gl,!0)):fe.getFloat32(gl,!0);He[pl]+=Fo*Rn}Tt+=Ss*Rn}P.A!==void 0&&(He[P.A]=Tt);let Yt=Oe+Fe*U;for(let ot=0;ot<U;ot++)m.byteArray[Yt+ot]=F?De.toHalfFloat(He[ot]):He[ot]}}}function $i(m,d,v){let E={},R=!1;for(;;){let S=xe(d,v);if(S==="")break;R=!0;let M=xe(d,v),P=ae(m,v),U=Rr(m,d,v,M,P);U===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${M}'.`):E[S]=U}return R?E:null}function Ir(m,d,v){if(m.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let E=m.getUint8(4),R=m.getUint8(5),S={singleTile:!!(R&2),longName:!!(R&4),deepFormat:!!(R&8),multiPart:!!(R&16)};v.value=8;let M=[];if(S.multiPart){for(;;){let P=$i(m,d,v);if(P===null)break;P.version=E,P.spec=S,M.push(P)}if(M.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let P=$i(m,d,v);P.version=E,P.spec=S,M.push(P)}return M}function Pr(m,d,v,E,R,S){let M={size:0,viewer:d,array:v,offset:E,width:m.dataWindow.xMax-m.dataWindow.xMin+1,height:m.dataWindow.yMax-m.dataWindow.yMin+1,inputChannels:m.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:jt};switch(m.compression){case"NO_COMPRESSION":M.blockHeight=1,M.uncompress=Ae;break;case"RLE_COMPRESSION":M.blockHeight=1,M.uncompress=Ht;break;case"ZIPS_COMPRESSION":M.blockHeight=1,M.uncompress=Ke;break;case"ZIP_COMPRESSION":M.blockHeight=16,M.uncompress=Ke;break;case"PIZ_COMPRESSION":M.blockHeight=32,M.uncompress=st;break;case"PXR24_COMPRESSION":M.blockHeight=16,M.uncompress=N;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":M.blockHeight=32,M.uncompress=w;break;case"DWAA_COMPRESSION":M.blockHeight=32,M.uncompress=Y;break;case"DWAB_COMPRESSION":M.blockHeight=256,M.uncompress=Y;break;default:throw new Error("THREE.EXRLoader: "+m.compression+" is unsupported")}let P={};for(let ee of m.channels)switch(ee.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":P[ee.name]=!0,M.type=ee.pixelType}let U=!1,F=!1;if(P.Y&&P.RY&&P.BY)M.outputChannels=4,M.yCbCr=!0;else if(P.R&&P.G&&P.B)M.outputChannels=4;else if(P.Y)M.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(M.outputChannels){case 4:S==ln?(U=!P.A,M.format=ln,M.colorSpace=jt,M.outputChannels=4,M.decodeChannels={R:0,G:1,B:2,A:3}):S==Zn?(M.format=Zn,M.colorSpace=jt,M.outputChannels=2,M.decodeChannels={R:0,G:1}):S==ms?(M.format=ms,M.colorSpace=jt,M.outputChannels=1,M.decodeChannels={R:0}):F=!0;break;case 1:S==ln?(U=!0,M.format=ln,M.colorSpace=jt,M.outputChannels=4,M.shouldExpand=!0,M.decodeChannels={Y:0}):S==Zn?(M.format=Zn,M.colorSpace=jt,M.outputChannels=2,M.shouldExpand=!0,M.decodeChannels={Y:0}):S==ms?(M.format=ms,M.colorSpace=jt,M.outputChannels=1,M.decodeChannels={Y:0}):F=!0;break;default:F=!0}if(F)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(M.yCbCr&&(M.format=ln,M.outputChannels=4,M.decodeChannels={Y:0,RY:1,BY:2},U=!0),M.type==1)switch(R){case En:M.getter=Ce;break;case Tn:M.getter=ye;break}else if(M.type==2)switch(R){case En:M.getter=Q;break;case Tn:M.getter=Ie}else throw new Error("THREE.EXRLoader: unsupported pixelType "+M.type+" for "+m.compression+".");M.columns=M.width;let G=M.width*M.height*M.outputChannels;switch(R){case En:M.byteArray=new Float32Array(G),U&&M.byteArray.fill(1,0,G);break;case Tn:M.byteArray=new Uint16Array(G),U&&M.byteArray.fill(15360,0,G);break;default:console.error("THREE.EXRLoader: unsupported type: ",R);break}let re=0;for(let ee of m.channels)M.decodeChannels[ee.name]!==void 0&&(M.channelByteOffsets[ee.name]=re),re+=ee.pixelType*2;if(M.totalBytes=re,M.outLineWidth=M.width*M.outputChannels,m.spec.deepFormat){M.deepChannels=[];let ee=0;for(let ne of m.channels){let pe=ne.pixelType===0?4:ne.pixelType*2;M.deepChannels.push({name:ne.name,pixelType:ne.pixelType,bytesPerSample:pe}),ee+=pe}M.deepBytesPerSample=ee,M.chunkOffsets=m._chunkOffsets,M.multiPart=m.spec.multiPart,M.decode=qs.bind(M)}else if(m.spec.singleTile){M.blockHeight=m.tiles.ySize,M.blockWidth=m.tiles.xSize;let ee=Cr(m.tiles,M.width,M.height),ne=vs(ee,M.width,m.tiles.xSize,m.tiles.roundingMode),pe=vs(ee,M.height,m.tiles.ySize,m.tiles.roundingMode);M.tileCount=ne[0]*pe[0];for(let ge=0;ge<ee;ge++)for(let _e=0;_e<pe[ge];_e++)for(let Le=0;Le<ne[ge];Le++)se(d,E);M.decode=Je.bind(M)}else if(m.spec.multiPart)M.blockWidth=M.width,M.chunkOffsets=m._chunkOffsets,M.decode=ys.bind(M);else{M.blockWidth=M.width;let ee=Math.ceil(M.height/M.blockHeight);for(let ne=0;ne<ee;ne++)se(d,E);M.decode=vi.bind(M)}return M}let Kn={value:0},Zi=new DataView(e),Lr=new Uint8Array(e),Ki=Ir(Zi,e,Kn),Nr=Math.max(0,Math.min(this.part,Ki.length-1)),sn=Ki[Nr];if(sn.spec.multiPart||sn.spec.deepFormat)for(let m=0;m<Ki.length;m++){let d=Ki[m].chunkCount;if(m===Nr){sn._chunkOffsets=[];for(let v=0;v<d;v++)sn._chunkOffsets.push(se(Zi,Kn))}else for(let v=0;v<d;v++)se(Zi,Kn)}let xn=Pr(sn,Zi,Lr,Kn,this.type,this.outputFormat);if(xn.decode(),xn.shouldExpand){let m=xn.byteArray;if(this.outputFormat==ln)for(let d=0;d<m.length;d+=4)m[d+2]=m[d+1]=m[d];else if(this.outputFormat==Zn)for(let d=0;d<m.length;d+=2)m[d+1]=m[d]}if(xn.yCbCr){let m=xn.byteArray,d=xn.width*xn.height;if(this.type===Tn)for(let v=0;v<d;v++){let E=v*4,R=De.fromHalfFloat(m[E]),S=De.fromHalfFloat(m[E+1]),M=De.fromHalfFloat(m[E+2]),P=(1+S)*R,U=(1+M)*R,F=(R-P*.2126-U*.0722)/.7152;m[E]=De.toHalfFloat(Math.max(0,P)),m[E+1]=De.toHalfFloat(Math.max(0,F)),m[E+2]=De.toHalfFloat(Math.max(0,U))}else for(let v=0;v<d;v++){let E=v*4,R=m[E],S=m[E+1],M=m[E+2],P=(1+S)*R,U=(1+M)*R;m[E]=Math.max(0,P),m[E+1]=Math.max(0,(R-P*.2126-U*.0722)/.7152),m[E+2]=Math.max(0,U)}}return{header:sn,width:xn.width,height:xn.height,data:xn.byteArray,format:xn.format,colorSpace:xn.colorSpace,type:this.type,minFilter:$t,magFilter:$t,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};var St=i=>document.getElementById(i),Pt=(i,e,t)=>new V(i,e,t),Un=Math.PI,gd=0,pd=1,Rh=1,md=0,Qa=[],Pi=(i,e,t)=>Qa.push({s:gd,d:i,f:e,o:t}),Ch=i=>i*i*i*(i*(i*6-15)+10),qe=new Ro,tt={mode:"ai",me:"w",lvl:1,mins:10},mi={w:null,b:null},on=!1,gi=!1,cl=!1,ai="w",pi=!1,si=null,Ii=[],Fh=[],Ih=!1,el=[4,1],On=0;var hl="",Gn="",qi=0,Vn=null,Vg,Wg;var Ri=0,Ab=0,Xg=null,_d=0,qg={w:0,b:0},il=!1,Ph=St("cv"),tn=rc_mkR(uh);tn.shadowMap.enabled=!0;{const R=tn.render.bind(tn),W=new WeakMap;tn.render=(s,c)=>{if(!s.isScene||s.children.length<4||W.get(s)===2||!tn.extensions.has("KHR_parallel_shader_compile"))return R(s,c);if(W.get(s))return;W.set(s,1);const done=()=>W.set(s,2);setTimeout(done,3e4);tn.compileAsync(s,c).then(done,done)}};var kmR=new WeakMap,kmBig=o=>{let v=kmR.get(o);if(v===void 0){let g=o.geometry;g&&!g.boundingSphere&&g.computeBoundingSphere();let e=o.matrixWorld.elements;v=g&&g.boundingSphere&&g.boundingSphere.radius*Math.hypot(e[0],e[1],e[2])>3?1:0;kmR.set(o,v)}return v};tn.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||kmBig(a.object)-kmBig(b.object)||Math.floor(a.z/3)-Math.floor(b.z/3)||a.material.id-b.material.id||a.z-b.z||a.id-b.id);tn.shadowMap.type=fr;tn.toneMapping=La;tn.toneMappingExposure=1.05;Ph.appendChild(tn.domElement);var Xt=new ir;Xt.background=new Qe(328707);Xt.fog=new ta(328707,30,80);Xt.environment=new vr(tn).fromScene(new xh,.04).texture;Xt.environmentIntensity=.3;var It=new un(42,1,.1,120);It.position.set(0,12,18);It.lookAt(0,0,0);function Yg(i,e,t){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.strokeStyle=e;for(let o=0;o<t;o++){s.globalAlpha=Math.random()*.25,s.lineWidth=Math.random()*3+.5;let a=Math.random()*256;s.beginPath(),s.moveTo(0,a),s.bezierCurveTo(80,a+Math.random()*10-5,170,a+Math.random()*10-5,256,a+Math.random()*6-3),s.stroke()}let r=new ho(n);return r.wrapS=r.wrapT=hi,r.colorSpace=Kt,r.anisotropy=4,r}var Oo=(i,e,t,n)=>new qn(Object.assign({color:i,roughness:e,metalness:t||0},n?{map:n}:{})),Tr=(i,e,t)=>new Bi(i,e,t),Lh=(i,e,t)=>{let n=s=>{let r=new Ds().load("data:image/jpeg;base64,"+AS.wood[s]);return r.wrapS=r.wrapT=hi,r.repeat.set(e,t),r.anisotropy=8,s=="c"&&(r.colorSpace=Kt),r};return new qn({color:i,map:n("c"),normalMap:n("n"),roughnessMap:n("r"),aoMap:n("a"),roughness:1,metalness:0})},Id=Lh(6965812,2,2),Rb=Oo(16777215,.5,0,Yg("#e0c99c","#a88a58",50)),Cb=Oo(16777215,.5,0,Yg("#6a4125","#2a170a",70)),RT=Oo(1448472,.95),CT=Oo(12096058,.35,.8),ul=(i,e,t,n,s)=>{let r=new Ot(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,Xt.add(r),r},Ib=Xt.children.length;for(let i=0;i<64;i++){let e=i%8,t=i>>3;ul(Tr(1,.2,1),(e+t)%2?Rb:Cb,e-3.5,-.1,3.5-t)}ul(Tr(8.8,.2,8.8),Id,0,-.12,0);var Pd=new en;Pd.add(...Xt.children.slice(Ib));Xt.add(Pd);var $g=ul(Tr(16,.35,16),Id,0,-.4,0);for(let i of[-1,1])for(let e of[-1,1])ul(Tr(.9,14.8,.9),Id,i*7.3,-7.6,e*7.3);var Pb=Lh(4863268,22,22);window.__oldFloor=ul(new Ls(110,110),Pb,0,-15,0);__oldFloor.rotation.x=-Un/2;var Ld=new en;Xt.add(Ld);Xt.add(new Ra(16769720,2759184,.3));var Ci=new cr(16769720,150,0,.8,1,1.6);Ci.position.set(0,9.5,-2.5);Ci.castShadow=!0;Ci.shadow.bias=-4e-4;Xt.add(Ci,Ci.target);var Zg=new ur(16764826,.06);Zg.position.set(4,8,6);Xt.add(Zg);var Kg=new fs(16751184,10,18,1.6);Kg.position.set(-6,3,-5);Xt.add(Kg);var No=i=>new Ma(i.map(e=>new Te(e[0],e[1])),28),Mh=(i,e,t=1)=>{let n=new ba(i,20,14);return n.scale(1,t,1),n.translate(0,e,0),n},Cg=(i,e,t,n)=>Tr(i,e,t).translate(0,n,0),br=i=>pg(i.map(e=>e.index?e.toNonIndexed():e)),xd=new fo;[[-.22,.12],[.24,.12],[.2,.4],[.3,.54],[.12,.74],[-.02,.72],[-.1,.62],[-.26,.4]].forEach((i,e)=>e?xd.lineTo(i[0],i[1]):xd.moveTo(i[0],i[1]));var Lb=new Sa(xd,{depth:.22,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).translate(0,0,-.11),Nb={p:br([No([[0,0],[.3,0],[.3,.06],[.2,.14],[.11,.34],[.14,.4],[.2,.42],[0,.42]]),Mh(.15,.54)]),r:br([No([[0,0],[.34,0],[.34,.08],[.25,.16],[.2,.5],[.29,.56],[.29,.74],[.2,.74],[.2,.68],[0,.68]])]),n:br([No([[0,0],[.34,0],[.34,.08],[.25,.14],[0,.14]]),Lb]),b:br([No([[0,0],[.33,0],[.33,.07],[.22,.15],[.12,.45],[.2,.5],[.12,.56]]),Mh(.17,.72,1.3),Mh(.05,.96)]),q:br([No([[0,0],[.36,0],[.36,.08],[.24,.16],[.13,.58],[.25,.66],[.2,.72],[.3,.86],[.1,.86],[0,.86]]),Mh(.08,.94)]),k:br([No([[0,0],[.37,0],[.37,.08],[.25,.16],[.14,.62],[.26,.7],[.2,.76],[.26,.9],[.1,.9],[0,.9]]),Cg(.09,.3,.09,1.05),Cg(.24,.08,.09,1.07)])},Db=Oo(15260864,.32),Ub=Oo(2890512,.38),xs=new en;Xt.add(xs);var Dn={},_i=i=>[i.charCodeAt(0)-100.5,4.5-i[1]],Nd=i=>"abcdefgh"[i[0]]+(i[1]+1);function Dd(i,e,t){if(Od)return _1(i,e,t);let n=new Ot(Nb[i],e=="w"?Db:Ub);n.castShadow=!0,i=="n"&&(n.rotation.y=e=="w"?Un/2:-Un/2);let s=new en;s.add(n);let[r,o]=_i(t);return s.position.set(r,0,o),s.userData.sq=t,xs.add(s),s}function fl(){rc_dirty=1;xs.clear();for(let i in Dn)delete Dn[i];qe.board().forEach(i=>i.forEach(e=>{e&&(Dn[e.square]=Dd(e.type,e.color,e.square))})),r1()}var Bh=i=>{for(let e of qe.board())for(let t of e)if(t&&t.type=="k"&&t.color==i)return t.square},Ud=[],al=[],vd=new Ls(.98,.98).rotateX(-Un/2),IT=new fa(.15,20).rotateX(-Un/2),PT=new Pn({color:15779936,transparent:!0,opacity:.85});for(let i=0;i<64;i++){let e=new Ot(vd,new Pn({transparent:!0,depthWrite:!1}));e.position.set(i%8-3.5,.05,3.5-(i>>3)),e.visible=!1,Xt.add(e),Ud.push(e)}var Ig=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="rgba(255,255,255,.22)",e.fillRect(8,8,112,112),e.strokeStyle="#fff",e.lineWidth=8,e.strokeRect(8,8,112,112),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,15,0,7),e.fill();let t=new ho(i);return t.colorSpace=Kt,t.anisotropy=4,t})();for(let i=0;i<32;i++){let e=new Ot(vd,new Pn({map:Ig,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),t=new Ot(vd,new Pn({map:Ig,transparent:!0,opacity:.2,depthWrite:!1,depthFunc:Jr}));t.raycast=()=>{},t.renderOrder=6,e.add(t),e.renderOrder=5,e.visible=!1,Xt.add(e),al.push(e)}var ja=(i,e,t)=>{let n=Ud[i.charCodeAt(0)-97+8*(i[1]-1)];n.material.color.set(e),n.material.opacity=t,n.visible=!0};function Li(){if(Ud.forEach(i=>i.visible=!1),al.forEach(i=>i.visible=!1),Fh.forEach(i=>ja(i,14071882,.35)),!on&&qe.inCheck()&&ja(Bh(qe.turn()),13119536,.6),bd()&&!on&&gi&&Wb().forEach(i=>ja(i,16722474,.42)),si&&(ja(si,15254106,.6),nt.hint)){let i={},e=0;Ii.forEach(t=>{if(i[t.to])return;i[t.to]=1;let n=al[e++],[s,r]=_i(t.to);n.position.set(s,.08,r);let o=t.risk?16722474:qe.get(t.to)||t.flags.includes("e")?bd()?16753210:16730682:4063136;n.material.color.set(o),n.children[0].material.color.set(o),n.userData.sq=t.to,n.visible=!0})}Ih&&ja(Nd(el),4885759,.4)}var Ob={q:"auto",fps:120,dres:1,shadow:2,scale:1,glass:1,expo:1.05,vmu:.9,vfx:.8,vam:.5,mute:0,hint:1,anim:1,cine:1,ar:1,fsa:1,view:"player",voice:1,elk:"",env:"apartment",straight:0,grid:0,assist:"auto",theme:"wood"},nt=Object.assign({},Ob);try{Object.assign(nt,JSON.parse(localStorage.getItem("stn3")||"{}")),nt.gv||(nt.gv=1,nt.q=="ultra"&&(nt.q="auto"))}catch(i){console.warn("settings not loaded",i)}nt.gv2||(nt.gv2=1,nt.scale=1);nt.aa==null&&(nt.aa=(tn.getContextAttributes()||{}).antialias?0:1);nt.aaq==null&&(nt.aaq=.75);nt.bloom==null&&(nt.bloom=nt.q=="ultra"?1:0);var Jg={vlow:{shadow:1,glass:0,bloom:0},low:{shadow:1,glass:0,bloom:0},med:{shadow:2,glass:0,bloom:0},high:{shadow:2,glass:1,bloom:0},ultra:{shadow:3,glass:1,bloom:1}},Eh=null,Od=null,yd=[],jg=i=>Object.assign(nt,{q:i},Jg[i]);function Fb(){yd.forEach(i=>i.transmission=nt.glass?i.userData.tr:0)}function kh(){rc_dirty=1;dl.visible=!!nt.grid;let i=nt.shadow,e=[0,512,1024,2048][i];tn.shadowMap.enabled=i>0,Ci.castShadow=i>0,e&&(Ci.shadow.mapSize.set(e,e),Ci.shadow.map&&(Ci.shadow.map.dispose(),Ci.shadow.map=null)),tn.setPixelRatio(rc_pr()),tn.toneMappingExposure=nt.expo,e0(),Fb(),Pd.visible=!Eh||zg,Eh&&(Eh.visible=!zg),Xt.traverse(t=>{t.material&&(t.material.needsUpdate=!0)}),__gfx(),u0()}function Sd(){try{localStorage.setItem("stn3",JSON.stringify(nt))}catch(i){console.warn("settings not saved",i)}}var ri=0;function Gs(i,e,t,n){if(!rc_sc&&!rc_cm())return;window.__camBusy=performance.now()+t*1e3+2600;let s=++ri,r=It.position.clone(),o=It.quaternion.clone(),a=new kn().setFromRotationMatrix(new ut().lookAt(i,e,Pt(0,1,0)));n=n||r.clone().add(i).multiplyScalar(.5).add(Pt(0,1.2,0)),Pi(t*1e3,l=>{if(s!==ri)return!0;let c=Ch(l),h=1-c;It.position.set(h*h*r.x+2*h*c*n.x+c*c*i.x,h*h*r.y+2*h*c*n.y+c*c*i.y,h*h*r.z+2*h*c*n.z+c*c*i.z),It.quaternion.slerpQuaternions(o,a,c)});Qa[Qa.length-1].c=1}function Fd(){let i=Math.min(2,Math.max(1,(It.aspect<1?.75:.9)/It.aspect)),e=ai=="w"?1:-1;return pi?[Pt(0,Math.min(32,5.1/(Math.tan(It.fov*Math.PI/360)*Math.min(1,It.aspect))),e*.02),Pt(0,0,0)]:[Pt(0,8.2*i*1.12,e*7.2*i*1.12),Pt(0,0,-e*.3)]}function Yi(i,e){rc_sc++;try{return Yi0(i,e)}finally{rc_sc--}}function Yi0(i,e){let[t,n]=Fd();i?(ri++,It.position.copy(t),It.lookAt(n)):Gs(t,n,e||1.1)}function kmWait(f,d){Qa.push({s:gd,d:d,f:()=>{},o:f,c:1})}var Th=(i,e,t,n)=>{Gs(i,e,t);let s=ri;kmWait(()=>ri==s&&Yi(0,1),n)};function Bb(i){rc_bbLock(i);let[e,t]=_i(i.to),n=ai=="w"?1:-1,[s,r]=Fd();if(pi||!rc_cm())return Yi(0,.8);if(i.captured){let o=Math.random()<.5?-1:1,[a,l]=_i(i.from),c=Math.random()<.6,h=c?Pt(e+o*3,1.7,t+2.4*n):Pt(e+o*2.2,2.8,t+3*n),u=c?Pt(e+o*2.2,1.4,t+1.6*n):Pt(e+o*1.7,2.1,t+2.1*n);Gs(h,Pt((e+a)/2,.4,(t+l)/2),.5);let f=ri;kmWait(Bd,380/nt.anim),kmWait(()=>{if(ri==f){Gs(u,Pt(e,.35,t),.6);let p=ri;kmWait(()=>ri==p&&Yi(0,1.3),1800)}},430/nt.anim)}else if(/[kq]/.test(i.flags))Th(s.clone().lerp(Pt(0,6,t),.25),Pt(0,0,t),.8,1600);else if(i.promotion)Th(Pt(e,3.6,t+4*n),Pt(e,.3,t),.9,1600);else if(qe.inCheck()){let[o,a]=_i(Bh(qe.turn()));Th(s.clone().lerp(Pt(o,5,a+3*n),.3),Pt(o*.6,0,a*.6),.9,1500)}else if(nt.straight)Yi(0,.7);else{let o=(Ab++%2?1:-1)*.13,a=Math.cos(o),l=Math.sin(o);Gs(Pt(s.x*a+s.z*l,s.y,-s.x*l+s.z*a),r.clone().lerp(Pt(e,0,t),.2),.9)}}function kb(){let i=Bh(qe.turn()),e=Dn[i],[t,n]=_i(i),s=ai=="w"?1:-1,r=On,o=s>0?.5:Un+.5,a=rc_cm()&&!pi;a&&Gs(Pt(t+Math.sin(o)*3,1.3,n+Math.cos(o)*3),Pt(t,.6,n),1.1),setTimeout(()=>{r==On&&a&&(zb(Pt(t,0,n),3,1.5,o,o+2.4,2.6),Bd())},1150),setTimeout(()=>{r==On&&e.parent==xs&&(Fn("mate"),Ri=.3,Pi(1e3,l=>{e.rotation.z=Ch(l)*1.45*(t>0?-1:1),e.position.y=Ch(l)*.28}))},pi?200:1500),setTimeout(()=>{r==On&&Gs(Pt(0,pi?16:9,pi?1.5:7*s),Pt(0,0,0),2.2)},pi?1800:4200)}function zb(i,e,t,n,s,r){if(!rc_cm())return;let o=++ri;Pi(r*1e3,a=>{if(o!==ri)return!0;let l=n+(s-n)*Ch(a);It.position.set(i.x+Math.sin(l)*e,t,i.z+Math.cos(l)*e),It.lookAt(i.x,.5,i.z)})}function Bd(){if(!rc_cm())return;let i=It.aspect<1?58:42;Pi(380,e=>{It.fov=i-7*Math.sin(Un*e),It.updateProjectionMatrix()},()=>{It.fov=i,It.updateProjectionMatrix()})}function Hb(){!pi&&rc_cm()&&(It.position.set(16,10,16),It.lookAt(0,0,0)),Yi(0,rc_cm()?2.8:1.2)}function Qg(){let i=document,e=i.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen;if(!(!t||i.fullscreenElement||i.webkitFullscreenElement))try{let n=t.call(e,{navigationUI:"hide"});n&&n.catch&&n.catch(s=>console.warn("fullscreen not allowed",s))}catch(n){console.warn("fullscreen unsupported",n)}}function Pg(i,e,t,n,s,r){let o=i.position.x,a=i.position.z,l=On,tw=i.__tw=(i.__tw|0)+1;Pi(n,c=>{if(i.parent!==xs||i.__tw!==tw)return!0;let h=c*c*(3-2*c);i.position.set(o+(e-o)*h,Math.sin(Un*c)*s,a+(t-a)*h)},()=>{l===On&&i.__tw===tw&&(i.position.set(e,0,t),Pi(180,c=>{i.scale.y=1-.05*Math.sin(Un*c)},()=>i.scale.y=1),r&&r())})}function Gb(i){let e=Dn[i.from];if(!e){rc_resync();return}delete Dn[i.from];let t=i.flags.includes("e")?i.to[0]+i.from[1]:i.to,n=i.captured&&Dn[t],s=On;n&&delete Dn[t],Dn[i.to]=e,e.userData.sq=i.to;let[r,o]=_i(i.from),[a,l]=_i(i.to),c=Math.min(420,260+Math.hypot(a-r,l-o)*35)*rc_pf()/nt.anim;if(Fn("slide"),Pg(e,a,l,c,i.captured?.7:i.piece=="n"?.9:.3,()=>{Fn(i.captured?"cap":"knock",i.captured?wr[i.captured]+wr[i.piece]*.5:0),Ri=i.captured?.1+wr[i.captured]*.035:.02,i.captured&&wr[i.captured]>=5&&Rd(700),i.promotion&&Dn[i.to]===e&&(xs.remove(e),Dn[i.to]=Dd(i.promotion,i.color,i.to),Fn("chime"))}),n&&setTimeout(()=>s==On&&o1(n,i.captured,i.color),c*.7),/[kq]/.test(i.flags)){let h=i.from[1],u=i.flags.includes("k"),f=(u?"h":"a")+h,p=(u?"f":"d")+h,g=Dn[f];delete Dn[f],Dn[p]=g,g.userData.sq=p;let[b,_]=_i(p);setTimeout(()=>s==On&&Pg(g,b,_,c,.3,()=>Fn("knock")),120)}}var Wt,Do,Nh,Ah,Md={};function Dh(){if(!Dh.u){Dh.u=1;try{speechSynthesis.speak(new SpeechSynthesisUtterance("")),new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=").play().catch(e=>console.warn("audio unlock",e))}catch(i){console.warn("speech unavailable",i)}}if(navigator.audioSession&&(navigator.audioSession.type="playback"),!Wt){Wt=new(window.AudioContext||window.webkitAudioContext),Do=Wt.createGain(),Nh=Wt.createGain(),Ah=Wt.createGain(),Do.connect(Wt.destination),Nh.connect(Do),Ah.connect(Do),e0();let i=Wt.createBuffer(1,Wt.sampleRate*4,Wt.sampleRate),e=i.getChannelData(0),t=0;for(let r=0;r<e.length;r++)t=(t+.02*(Math.random()*2-1))/1.02,e[r]=t*3.5;let n=Wt.createBufferSource(),s=Wt.createBiquadFilter();n.buffer=i,n.loop=!0,s.type="lowpass",s.frequency.value=380,n.connect(s).connect(Ah),n.start();for(let r in AS.snd)new Promise((o,a)=>Wt.decodeAudioData(Wd(AS.snd[r]),o,a)).then(o=>Md[r]=o,o=>console.warn("sound failed",r,o))}Wt.state=="suspended"&&Wt.resume()}function e0(){Wt&&(Do.gain.value=nt.mute?0:nt.vmu,Nh.gain.value=nt.vfx,Ah.gain.value=nt.vam*.06)}function kt(i,e=1,t=1,n=0){if(!Wt||!Md[i])return;let s=Wt.createBufferSource(),r=Wt.createGain();s.buffer=Md[i],s.playbackRate.value=t*(1+(Math.random()-.5)*.08),r.gain.value=e,s.connect(r).connect(Nh),s.start(Wt.currentTime+n)}var Hs=i=>Math.floor(Math.random()*i);function Fn(i,e=0){let t=n=>n[Hs(n.length)];({slide:()=>kt("mv",.8),knock:()=>kt("wl"+Hs(3),.7),swoosh:()=>kt("mv",.5,1.9),cap:()=>{kt("cap",1),kt("wh"+Hs(5),.6+e*.04,1-e*.02),e>=2&&(kt("ph",.35+e*.04,1,.02),kt("knife_slice",.3+e*.02)),e>=4&&(kt("wh"+Hs(5),.9,.7,.09),kt("bell",.25+e*.02,1.5,.12),kt("metal_latch",.5,.8,.05))},tick:()=>kt("click_003",.5),check:()=>{kt("bong_001",.6),kt("gl",.4,1,.05),kt("metal_click",.4,1,.1)},chime:()=>kt("confirmation_002",.7),mate:()=>{kt("bell",1),kt("wm"+Hs(5),1,.7),kt("ph",.9,.6,.1)},boom:()=>{kt("ph",1,.5),kt("wh"+Hs(5),1,.6,.05),kt("bell",.6,.8,.1),kt("knife_slice_2",.6,.7,.1)},win:()=>{kt(t(["jst0","jst2","jst5"]),.9),kt("confirmation_001",.6,1,.2),kt("maximize_008",.7,1,.5)},lose:()=>{kt(t(["jsx4","jsx8"]),.9),kt("bong_001",.8,.5,.2),kt("bell",.7,.6,.5)}})[i]?.()}addEventListener("pointerdown",Dh);addEventListener("keydown",Dh);var t0=[["Beginner",0,"go depth 2 movetime 120",3e3],["Intermediate",9,"go depth 9 movetime 500",4e3],["Pro",20,"go movetime 2500",7e3]],oi=i=>i=="w"?"b":"w",Ar={w:"White",b:"Black"},Lg=i=>i==null?"\u2014":Math.floor(Math.ceil(i/1e3)/60)+":"+String(Math.ceil(i/1e3)%60).padStart(2,"0"),Vb=()=>gi&&!on&&!qi&&!cl&&!rc_locked()&&(tt.mode=="local"||qe.turn()==tt.me);function Vs(i){rc_L.clear();rc_goN=rc_doneN=0;rc_s0f="";rc_dirty=1;Object.assign(tt,i),On++,nt.fsa&&Qg(),Hd(),qe=new Ro,i.pgn&&qe.loadPgn(i.pgn);let e=qe.history({verbose:!0}).pop();Fh=e?[e.from,e.to]:[],fl(),si=null,Ii=[],on=!1,gi=!0,hl="",Gn="",mi=i.clk||(tt.mins?{w:tt.mins*6e4,b:tt.mins*6e4}:{w:null,b:null}),pi=tt.mode=="local"||nt.view=="top",ai=tt.mode=="local"?qe.turn():tt.me,sl(),Hb(),hn(),Li(),tt.mode=="ai"&&(tt.lvl>0&&i0(),qe.turn()!=tt.me&&s0())}function kd(i,e,t){let n;try{n=qe.move({from:i,to:e,promotion:t||"q"})}catch{return!1}return si=null,Ii=[],Fh=[n.from,n.to],Xg=n,Gn="",Gb(n),nt.ar&&tt.mode=="local"&&(ai=qe.turn()),qe.isCheckmate()?Ws(`Checkmate \u2014 ${Ar[n.color]} wins`,n.color,"mate"):qe.isDraw()?Ws("Draw \u2014 "+(qe.isStalemate()?"stalemate":qe.isInsufficientMaterial()?"insufficient material":qe.isThreefoldRepetition()?"threefold repetition":"fifty-move rule"),null,"draw"):(Bb(n),qe.inCheck()&&setTimeout(()=>Fn("check"),350),hn(),tt.mode=="ai"&&qe.turn()!=tt.me&&s0()),hn(),Li(),!0}function n0(i,e,t){kd(i,e,t)&&tt.mode=="net"&&Er({t:"m",f:i,to:e,p:t,n:qe.history().length,k:mi})}function zd(i){if(!Vb()||rc_dup(i))return;let e=qe.get(i);if(si&&Ii.some(t=>t.to==i)){Ii.find(t=>t.to==i).promotion?(Vg=si,Wg=i,xi("<h2>Promote to</h2><div class=row>"+"qrbn".split("").map(t=>`<button data-a=pr data-p=${t} style="font-size:34px">${$b[t]}</button>`).join("")+"</div>")):n0(si,i);return}e&&e.color==qe.turn()&&(tt.mode=="local"||e.color==tt.me)?(si=i,Ii=qe.moves({square:i,verbose:!0}),bd()&&Xb(),Fn("tick")):(si&&(Gn="Illegal square",setTimeout(()=>{Gn="",hn()},900)),si=null,Ii=[]),hn(),Li()}function Ws(i,e,t){on||(on=!0,hl=i,window.__KMBridge&&__KMBridge.onEnd&&tt.mode=="net"&&__KMBridge.onEnd(i,e,t),Hd(),si=null,Ii=[],t=="mate"?nt.cine?(window.__kmCine=!0,u1(Xg)):kb():t=="draw"&&Th(Fd()[0].clone().add(Pt(0,1.5,0)),Pt(0,0,0),1.6,2500),t!="mate"?Fn("chime"):!nt.cine&&e&&(tt.mode=="local"||e==tt.me)&&setTimeout(()=>Fn("win"),2300),setTimeout(()=>on&&xi(`<h2>${i}</h2><div class=row><button class=pri data-a=rematch>Rematch</button><button data-a=menu>Menu</button></div>`),t=="mate"?nt.cine?1e9:2200:1100),hn(),Li())}function i0(){Vn||(Vn=new Worker((window.__sfUrl||(window.__sfUrl=URL.createObjectURL(new Blob([Uint8Array.from(atob(SF),i=>i.charCodeAt(0))],{type:"text/javascript"}))))),il=!1,Vn.onmessage=i=>{/^uciok/.test(i.data)&&(il=!0);let e=/^bestmove (\S+)/.exec(i.data);e&&(rc_doneN++,rc_doneN>=rc_goN&&qi&&rc_sfen===qe.fen()?r0(e[1],qi):rc_stat.staleAI++)},Vn.onerror=i=>{console.warn("engine failed, using built-in player",i.message),Vn=null,il=!1},Vn.postMessage("uci"))}var bd=()=>nt.assist=="on"||nt.assist=="auto"&&tt.mode=="ai"&&tt.lvl==0;function Wb(){let i=qe.turn();if(tt.mode!="local"&&i!=tt.me)return[];let e=[];for(let t of qe.board())for(let n of t)n&&n.color==i&&n.type!="k"&&qe.isAttacked(n.square,oi(i))&&e.push(n.square);return e}function Xb(){let i=qe.turn(),e=0;Ii.forEach(t=>{qe.move(t),t.risk=!qe.isCheckmate()&&qe.isDraw()?"draw":qe.isAttacked(t.to,oi(i))&&!qe.isAttacked(t.to,i)&&(!t.captured||wr[t.piece]>wr[t.captured])?"hang":0,t.risk=="draw"&&(e=1),qe.undo()}),e&&(Gn="Careful: a red tile here would end the game in a draw",hn(),setTimeout(()=>{Gn.startsWith("Careful")&&(Gn="",hn())},3500))}var qb={p:100,n:300,b:320,r:500,q:900,k:0},Ng=i=>{let e=0;for(let t of qe.board())for(let n of t)n&&(e+=(n.color==i?1:-1)*qb[n.type]);return e};function Yb(i){let e=qe.turn(),t=qe.moves({verbose:!0});if(!t.length)return null;if(i==0&&Math.random()<.18)return t[Hs(t.length)];let n=i==0?1:2,s=i==0?160:i==1?25:0,r=null,o=-1e9;for(let a of t){qe.move(a);let l=!qe.isCheckmate()&&qe.isDraw(),c;if(qe.isCheckmate())c=1e6;else if(n>1){let h=1e9,u=qe.moves({verbose:!0});for(let f of u){qe.move(f);let p=qe.isCheckmate()?-1e6:Ng(e);qe.undo(),p<h&&(h=p)}c=u.length?h:0}else c=Ng(e);qe.undo(),l&&(c-=5e3),c+=Math.random()*s,c>o&&(o=c,r=a)}return r}function s0(){if(qi&&qi===On&&rc_s0f===qe.fen())return;rc_s0f=qe.fen();tt.lvl>0&&i0();let i=t0[tt.lvl],e=On;qi=e,hn();let t=()=>{if(qi==e&&e==On){let n=Yb(tt.lvl);n&&r0(n.from+n.to+(n.promotion||""),e)}};if(tt.lvl==0||!il||!Vn){setTimeout(t,rc_ai(350));return}Vn.postMessage("setoption name Skill Level value "+i[1]),Vn.postMessage("position fen "+qe.fen()),(rc_goN++,rc_sfen=qe.fen(),Vn.postMessage(i[2])),setTimeout(()=>{qi==e&&Vn&&Vn.postMessage("stop")},i[3]),setTimeout(t,i[3]+3500)}function r0(i,e){qi=0;let rf=qe.fen(),t=()=>{if(!(e!=On||on||qe.turn()==tt.me||qe.fen()!==rf)){if(cl||rc_locked())return setTimeout(t,120);kd(i.slice(0,2),i.slice(2,4),i[4])}};setTimeout(t,rc_ai(450)),hn()}function Hd(){Vn&&Vn.terminate(),Vn=null,il=!1,qi=0}var $b={q:"\u265B",r:"\u265C",b:"\u265D",n:"\u265E"},Zb={w:{p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B"},b:{p:"\u2659",n:"\u2658",b:"\u2657",r:"\u2656",q:"\u2655"}};function o0(){let i=ai=="w"?"b":"w";St("tc").textContent=Lg(mi[i]),St("bc").textContent=Lg(mi[ai])}function hn(){let i=ai=="w"?"b":"w",e=qe.history({verbose:!0}),t=n=>tt.mode=="ai"?n==tt.me?(window.__pname||"You"):"Stockfish \xB7 "+t0[tt.lvl][0]:tt.mode=="net"?n==tt.me?(window.__pname||"You"):"Opponent":Ar[n];for(let[n,s]of[["t",i],["b",ai]])St(n+"n").textContent=t(s)+(qe.turn()==s&&!on?" \u25CF":""),St(n+"cap").textContent=e.filter(r=>r.color==s&&r.captured).map(r=>Zb[oi(s)][r.captured]).join("");o0(),St("mvp").innerHTML=e.map((n,s)=>(s%2?"":`<br>${s/2+1}. `)+n.san).join(" "),St("mvp").scrollTop=1e5,St("artog").hidden=tt.mode!="local",St("artog").style.opacity=nt.ar?1:.45,St("st").textContent=hl||Gn||(qi?"Thinking\u2026":gi?`${Ar[qe.turn()]} to move${qe.inCheck()?" \u2014 check":""}`:"Choose a game")}setInterval(()=>rc_tick(),100);var bh=new Pa,Kb=new Qn(Pt(0,1,0),0);function Jb(i){let e=tn.domElement.getBoundingClientRect();bh.setFromCamera(new Te((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),It);let t=bh.intersectObjects(al.filter(l=>l.visible))[0];if(t)return t.object.userData.sq;let n=bh.intersectObjects(xs.children,!0)[0],s=n&&n.object;for(;s&&!s.userData.sq;)s=s.parent;if(s)return s.userData.sq;let r=Pt(0,0,0);if(!bh.ray.intersectPlane(Kb,r))return null;let o=Math.floor(r.x+4),a=Math.floor(4-r.z);return o<0||o>7||a<0||a>7?null:Nd([o,a])}var tl;tn.domElement.addEventListener("pointerdown",i=>{tl=[i.clientX,i.clientY]});tn.domElement.addEventListener("contextmenu",i=>i.preventDefault());tn.domElement.addEventListener("pointerup",i=>{if(!tl||i.button>0||Math.hypot(i.clientX-tl[0],i.clientY-tl[1])>12)return;tl=null,Ih=!1;let e=Jb(i);e&&zd(e)});addEventListener("keydown",i=>{if(1)return;if(i.key=="Escape"){si=null,Ii=[],sl(),hn(),Li();return}let e={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[i.key],t=ai=="w"?1:-1;e?(i.preventDefault(),Ih=!0,el=[Math.max(0,Math.min(7,el[0]+e[0]*t)),Math.max(0,Math.min(7,el[1]+e[1]*t))],Li()):(i.key=="Enter"||i.key==" ")&&St("ov").classList.contains("hid")&&(i.preventDefault(),Ih=!0,zd(Nd(el)))});var Hn,Uo,wd=!1,Er=i=>Uo&&Uo.readyState=="open"&&Uo.send(JSON.stringify(i)),Dg=i=>btoa(unescape(encodeURIComponent(JSON.stringify(i)))),Ug=i=>JSON.parse(decodeURIComponent(escape(atob(i.trim())))),Og=()=>({iceServers:St("stun")&&St("stun").checked?[{urls:"stun:stun.l.google.com:19302"}]:[]}),Fg=()=>new Promise(i=>{if(Hn.iceGatheringState=="complete")return i();Hn.onicegatheringstatechange=()=>Hn.iceGatheringState=="complete"&&i(),setTimeout(i,4e3)});window.__KMBridge={attach:(c,h,m)=>{wd=!!h;m&&(tt.mins=+m);Bg(c)},legacy:o=>{Uh=!!o;wh(1)},inMatch:()=>!!(gi&&tt.mode=="net"&&!on),me:()=>tt.me,onEnd:null,end:(m,w,r)=>{Ws(m,w,r)},snap:()=>({pgn:qe.pgn(),clk:{w:mi.w,b:mi.b},turn:qe.turn(),over:!!on,me:tt.me,mins:tt.mins,inGame:!!gi}),notice:m=>{Gn=String(m||"");hn()},menu:()=>nl()};function Bg(i){Uo=i,i.onopen=()=>{wd&&jb()},i.onmessage=e=>Qb(JSON.parse(e.data)),i.onclose=()=>{tt.mode=="net"&&!on&&(Gn="Connection lost \u2014 reconnect via Menu \u203A Two devices; the game resumes.",hn())}}function jb(){let i=gi&&tt.mode=="net"&&!on,e=i?tt.me:Math.random()<.5?"w":"b";Vs({mode:"net",me:e,pgn:i?qe.pgn():"",clk:i?mi:null}),Er({t:"start",c:oi(e),mins:tt.mins,pgn:qe.pgn(),clk:mi})}function Qb(i){let e=tt.me;i.t=="start"?Vs({mode:"net",me:i.c,mins:i.mins,pgn:i.pgn,clk:i.clk}):i.t=="m"?!on&&i.n==qe.history().length+1&&qe.turn()!=e&&kd(i.f,i.to,i.p)&&(mi=i.k||mi):i.t=="resign"?Ws(`${Ar[e]} wins \u2014 opponent resigned`,e,"res"):i.t=="draw"?confirm("Opponent offers a draw. Accept?")&&(Er({t:"dok"}),Ws("Draw agreed",null,"draw")):i.t=="dok"?Ws("Draw agreed",null,"draw"):i.t=="new"?confirm("Opponent wants a rematch. Accept?")&&(Er({t:"nok"}),Vs({me:oi(e),pgn:"",clk:null})):i.t=="nok"&&Vs({me:oi(e),pgn:"",clk:null})}function xi(i){St("card").innerHTML=i,St("ov").classList.remove("hid"),cl=tt.mode!="net"}function sl(){St("ov").classList.add("hid"),cl=!1}var zs={lv:1,co:"w",mn:10},Uh=!1,Gd=!1,rl=(i,e)=>"<div class=row>"+e.map(([t,n])=>`<button data-a=pick data-k=${i} data-v=${n} class="${zs[i]==n?"on":""}">${t}</button>`).join("")+"</div>",Vd=[["None",0],["3 min",3],["10 min",10],["15 min",15]];function nl(){Gd=!1,xi(`<h1>ROYAL CHESS 3D</h1>${rc_welcome()}<p class=m>3D chess \xB7 works offline \xB7 phone &amp; PC</p>${y1&&!S1?"<p class=m>iPhone tip: open the file in Safari, then Share \u203A Add to Home Screen for a full-screen game.</p>":""}<button class="pri big" data-a=scrAI>Play the computer</button><button class=big data-a=scrLocal>Same device \xB7 two players</button><button class=big data-a=scrMP>Multiplayer \xB7 two devices</button><button class=big data-a=set>Settings</button><button class=big data-a=credits>Credits &amp; licences</button>${gi&&!on?"<button class=big data-a=resume>Resume game</button>":""}`)}function Ed(){Gd=!0,xi(`<h2>Paused</h2><p class=m>${tt.mode=="net"?"Online games cannot be paused \u2014 the clock keeps running.":"Clocks and the engine are on hold."}</p><button class="pri big" data-a=resume>Resume</button><button class=big data-a=set>Settings</button><button class=big data-a=draw>Offer draw</button><button class=big data-a=resign>Resign</button><button class=big data-a=rematch>Restart game</button><button class=big data-a=quit>Quit to menu</button>`)}function e1(){xi(`<button class=back data-a=menu>\u2039 Menu</button><h2>Play the computer</h2><h3>Difficulty</h3>${rl("lv",[["Beginner",0],["Intermediate",1],["Pro",2]])}<p class=m>Beginner makes human mistakes \xB7 Intermediate punishes blunders \xB7 Pro plays at full engine strength.</p><h3>Your colour</h3>${rl("co",[["White","w"],["Black","b"],["Random","r"]])}<h3>Clock</h3>${rl("mn",Vd)}<button class="pri big" data-a=ai style="margin-top:14px;text-align:center">Start game</button>`)}function t1(){xi(`<button class=back data-a=menu>\u2039 Menu</button><h2>Same device</h2><p class=m>Two players share one screen. Top-down camera, offline.</p><h3>Clock</h3>${rl("mn",Vd)}<label><input type=checkbox id=ar2 ${nt.ar?"checked":""}> Turn the board toward each player</label><button class="pri big" data-a=local style="margin-top:14px;text-align:center">Start game</button>`)}function n1(){xi('<button class=back data-a=menu>\u2039 Menu</button><h2>Multiplayer</h2><button class="pri big" data-a=lan>Two devices \xB7 same Wi\u2011Fi<br><small>No internet needed</small></button><button class=big data-a=onl>Online \xB7 over the internet<br><small>Direct link with a friend, no account</small></button><p class=m>Both modes link the two devices directly with a code exchange. Matchmaking and accounts need a hosted server, which a single file cannot include.</p>')}function wh(i){let e=Uh?"<input type=checkbox id=stun checked hidden>":"";xi(i==1?`<button class=back data-a=scrMP>\u2039 Back</button><h2>${Uh?"Online game":"Two devices \xB7 Wi\u2011Fi"}</h2><p class=m>One player creates a room and sends the code to the other (chat, AirDrop, Nearby Share). The other replies with a code.</p><h3>Clock</h3>${rl("mn",Vd)}${e}<div class=row style="margin-top:14px"><button class=pri data-a=host>Create room</button><button data-a=joinui>Join room</button></div>`:i==2?`<h2>Your room code</h2><p class=m>1. Send this code to your friend. 2. Paste their reply code below.</p><textarea id=out readonly>Creating\u2026</textarea><button data-a=copy>Copy code</button><textarea id=in placeholder="Friend's reply code"></textarea><button class=pri data-a=fin2>Connect</button>`:`<button class=back data-a=scrMP>\u2039 Back</button><h2>Join room</h2>${e}<textarea id=in placeholder="Paste the room code"></textarea><button class=pri data-a=mkans>Create reply code</button><textarea id=out readonly hidden></textarea><button data-a=copy id=cp hidden>Copy reply code</button><p class=m id=ns>Send the reply code back; the game starts when the host connects.</p>`)}function i1(){let i=(n,s,r=0,o=1,a=.05)=>`<label>${s}<input type=range id=${n} min=${r} max=${o} step=${a} style="width:100%"></label>`,e=(n,s,r)=>`<label>${s}<select id=${n} style="width:100%">${r.map(([o,a])=>`<option value=${a}>${o}`).join("")}</select></label>`,t=(n,s)=>`<label><input type=checkbox id=${n}> ${s}</label>`;xi(`<button class=back data-a=back>\u2039 Back</button><h2>Settings</h2><h3>Graphics</h3>${e("q","Preset",[["Very low (compatibility)","vlow"],["Low","low"],["Medium","med"],["High","high"],["Ultra","ultra"],["Custom","custom"]])}${e("fps","Frame-rate cap",[["30 FPS",30],["60 FPS",60],["90 FPS",90],["120 FPS",120],["Uncapped",0]])}${e("dres","Adaptive resolution (holds your frame rate)",[["On",1],["Off",0]])}${e("shadow","Shadows",[["Off",0],["Low",1],["Medium",2],["High",3]])}${e("scale","Resolution",[["50%",.5],["75%",.75],["100%",1],["125%",1.25]])}${t("aa","Anti-aliasing (smooths jagged edges)")}${i("aaq","Anti-aliasing strength",0,1,.05)}${e("theme","Chess set",[["Maple & walnut","wood"],["Ivory & ebony","ivory"],["Carved set (new)","poly"]])}${e("view","Board view",[["Player view","player"],["Top-down","top"]])}${e("env","Room backdrop",[["Apartment","apartment"],["Lobby","lobby"],["Hall","hall"],["Dawn","dawn"],["City","city"]])}${i("expo","Brightness",.6,1.8)}${t("bloom","Bloom glow (High / Ultra only)")}<h3>Sound</h3>${i("vmu","Master volume")}${i("vfx","Effects")}${i("vam","Room ambience")}${t("mute","Mute all")}<h3>Gameplay</h3>${t("hint","Show legal-move hints")}${e("assist","Assist: red warnings (never blocks a move)",[["Auto (Beginner only)","auto"],["Always on","on"],["Off","off"]])}${t("cine","Cinematic camera &amp; checkmate cutscene")}${t("pcp","Professional clock protection (fastest presentation; clock follows board availability)")}${i("pspd","Professional move speed (higher = faster)",.4,2,.1)}${i("pspd","Professional move speed (higher = faster)",.4,2,.1)}${rc_ctlHTML()}${t("voice","Voice acting at checkmate")}${t("straight","Straight camera (no sway on moves)")}${t("grid","Show square borders")}<label>ElevenLabs API key (optional)<input id=elk type=password autocomplete=off placeholder="sk_\u2026" style="width:100%"></label><p class=m>Paste your key, then press the button once. It records all 20 lines with a distinct voice and emotion per character (ElevenLabs v3) and saves them in this browser so they play offline. Without clips the device's built-in voices are used.</p><button data-a=vgen>Generate all 20 voices now (needs internet, one time)</button><h3>Voice pack (made on the ElevenLabs website)</h3><button data-a=vscript>Download voice script</button><label>Import the generated MP3s<input type=file id=vp accept="audio/*" multiple style="width:100%"></label><p class=m id=vst></p>${t("fsa","Auto full screen when a game starts")}${t("ar","Auto-rotate board (same device)")}${e("anim","Piece speed",[["Relaxed",.8],["Normal",1],["Fast",1.5]])}`),Td(),St("vst").textContent=Object.keys(ll).length+" voice clips loaded"}function Td(){for(let i in nt){let e=St(i);e&&(e.type=="checkbox"?e.checked=!!nt[i]:e.value=nt[i])}let c=document.getElementById("bloom");c&&(c.disabled=(typeof __T!="undefined"?__T:0)<2,c.parentNode&&(c.parentNode.style.opacity=c.disabled?".45":""))}function s1(){xi(`<button class=back data-a=menu>\u2039 Menu</button><h2>Credits</h2><div class=m style="text-align:left">${AS.cred}</div>`)}var Ad={menu:nl,resume:sl,ai:()=>Vs({mode:"ai",lvl:+zs.lv,mins:+zs.mn,me:zs.co=="r"?Math.random()<.5?"w":"b":zs.co}),local:()=>{nt.ar=+St("ar2").checked,Sd(),Vs({mode:"local",me:"w",mins:+zs.mn,pgn:"",clk:null})},joinui:()=>wh(3),lan:()=>{Uh=!1,wh(1)},onl:()=>{Uh=!0,wh(1)},host:async()=>{wd=!0,tt.mins=+zs.mn,Hn=new RTCPeerConnection(Og()),Bg(Hn.createDataChannel("c")),wh(2),await Hn.setLocalDescription(await Hn.createOffer()),await Fg(),St("out").value=Dg(Hn.localDescription)},mkans:async()=>{wd=!1;try{Hn=new RTCPeerConnection(Og()),Hn.ondatachannel=i=>Bg(i.channel),await Hn.setRemoteDescription(Ug(St("in").value)),await Hn.setLocalDescription(await Hn.createAnswer()),await Fg(),St("out").hidden=!1,St("cp").hidden=!1,St("out").value=Dg(Hn.localDescription)}catch{St("ns").textContent="That code is not valid. Ask the host for a new one."}},fin2:async()=>{try{await Hn.setRemoteDescription(Ug(St("in").value)),xi("<h2>Connecting\u2026</h2><p class=m>The game starts as soon as both devices are linked.</p>")}catch{alert("Invalid reply code")}},copy:i=>{let e=St("out");e.select(),(navigator.clipboard?navigator.clipboard.writeText(e.value):Promise.reject()).then(()=>i.textContent="Copied \u2713",()=>{document.execCommand("copy"),i.textContent="Copied \u2713"})},pr:i=>{sl(),n0(Vg,Wg,i.dataset.p)},flip:()=>{ai=oi(ai),Yi(0,1),hn()},mv:()=>St("mvp").classList.toggle("hid"),resign:()=>{if(!gi||on||!confirm("Resign this game?"))return;let i=tt.mode=="local"?oi(qe.turn()):oi(tt.me);Er({t:"resign"}),Ws(`${Ar[i]} wins by resignation`,i,"res")},draw:()=>{!gi||on||(tt.mode=="local"?confirm("Both players agree to a draw?")&&Ws("Draw agreed",null,"draw"):tt.mode=="net"?(Er({t:"draw"}),Gn="Draw offered\u2026",hn()):(Gn="The computer declines the draw.",hn()))},rematch:()=>{tt.mode=="net"?(Er({t:"new"}),Gn="Rematch requested\u2026",sl(),hn()):Vs({me:oi(tt.me),pgn:"",clk:null})},set:i1,skip:()=>{_d++,Cd()},artog:()=>{nt.ar=+!nt.ar,Sd(),Gn=nt.ar?"Board auto-rotation ON":"Board auto-rotation OFF",hn(),setTimeout(()=>{Gn="",hn()},1500)},vscript:g1,vgen:$vgen,fs:()=>{let i=document;i.fullscreenElement||i.webkitFullscreenElement?(i.exitFullscreen||i.webkitExitFullscreen).call(i):Qg()},scrAI:e1,scrLocal:t1,scrMP:n1,credits:s1,back:()=>Gd?Ed():nl(),pause:()=>gi&&!on?Ed():nl(),pick:i=>{zs[i.dataset.k]=i.dataset.v,i.parentNode.querySelectorAll("button").forEach(e=>e.classList.toggle("on",e===i))},quit:()=>{confirm("Leave this game?")&&(Uo&&Uo.close(),Hd(),On++,gi=!1,on=!1,qe=new Ro,Fh=[],si=null,Ii=[],hl="",Gn="",pi=!1,ai="w",Ld.visible=!0,fl(),Yi(0,1.4),hn(),Li(),nl())}};St("card").addEventListener("input",i=>{let e=i.target,t=e.id;t in nt&&(nt[t]=e.type=="checkbox"?+e.checked:e.type=="range"||["shadow","scale","anim"].includes(t)?+e.value:e.value,t=="q"&&Jg[nt.q]?(jg(nt.q),Td()):["shadow","scale","glass"].includes(t)&&(nt.q="custom",Td()),kh(),Li(),t=="theme"&&(fl(),Li()),t=="env"&&h0(),t=="view"&&(pi=tt.mode=="local"||nt.view=="top",Yi(0,1)),Sd())});document.addEventListener("click",i=>{let e=i.target.closest("[data-a]");e&&Ad[e.dataset.a]&&(Wt&&Fn("tick"),Ad[e.dataset.a](e),e.blur&&e.blur())});var Wd=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer,ks=i=>new Promise(e=>setTimeout(e,i)),wr={p:1,n:3,b:3,r:5,q:9,k:0};function Rd(i,e=.3){if(!nt.cine)return;Rh=e,setTimeout(()=>Rh=1,i)}function a0(i){let e=qg[i]++;return[(i=="w"?1:-1)*(6.1+e%2*.9),3.3-Math.floor(e/2)*.85]}function r1(){qg={w:0,b:0},qe.history({verbose:!0}).forEach(i=>{if(i.captured){let[e,t]=a0(i.color),n=Dd(i.captured,oi(i.color),"a1");n.position.set(e,-.22,t),n.userData.sq=void 0}})}function o1(i,e,t){let tw=i.__tw=(i.__tw|0)+1,n=wr[e],[s,r]=a0(t),o=i.position.x,a=i.position.z,l=(nt.cine?700+n*90:(380+n*40)*rc_pf())/nt.anim,c=nt.cine?1.5+n*.35:.6+n*.1,h=nt.cine?(n>=9?4:n>=5?3:n>=3?2:1):1,u=Math.random()<.5?-1:1,f=On;i.userData.sq=void 0,Fn("swoosh"),Pi(l,p=>{if(i.parent!==xs||i.__tw!==tw)return!0;let g=p<.5?2*p*p:1-2*(1-p)*(1-p);i.position.set(o+(s-o)*g,-.22*p+Math.sin(Un*p)*c,a+(r-a)*g),i.rotation.x=h*2*Un*p*u,i.rotation.z=Math.sin(Un*p)*.6*u},()=>{f==On&&i.__tw===tw&&(i.rotation.set(0,0,0),i.position.set(s,-.22,r),Fn("knock"),Ri+=.01*n,Pi(200,p=>{i.scale.y=1-.07*Math.sin(Un*p)},()=>i.scale.y=1))})}var ol={p:"PAWN",n:"KNIGHT",b:"BISHOP",r:"ROOK",q:"QUEEN"},Oh={"p": [["I am the smallest piece on this board, and the one you never watched.", "A pawn. I guarded against every power on this board, and forgot the smallest. Not like this."], ["One step at a time, all the way to your door. Patience can be a weapon.", "So the slow advance was the real attack. I watched it come, and I let it fool me. Fool that I was."]], "n": [["You guarded every road you could see. I came by the one you could not.", "The knight! No wall holds against a piece that leaps it! I never saw the move!"], ["Your defences were set against every line. I do not travel along lines.", "Every file, every diagonal, and I never counted the leap. A grave oversight."]], "b": [["From a distance you never measured, along a line you never guarded. It is over, Your Majesty.", "The bishop. I watched the whole board, but that quiet diagonal. I accept it."], ["Some defeats arrive quietly. This one waited on the diagonal all game.", "So patient, so precise. I should have read where that line was leading."]], "r": [["Every file you thought was safe led here. There is no ground left to stand on.", "The rook! My own walls turned against me! I did not think it possible!"], ["I held the file and closed the last door. Your Majesty has nowhere left to go.", "No squares left. I built my own cage, and you simply closed the door."]], "q": [["Every square you guarded, I reached. Your throne ends here.", "The queen. You were on every square, and I still found no way out. Not like this."], ["You could not outrun me, and you could not hide. The crown falls.", "Of course. The one piece I could never outrun. Let them remember that I held my ground."]]},a1={p:"TX3LPaxmHKxFdv7VOQHJ",n:"JBFqnCBsd6RMkjVDRZzb",b:"onwK4e9ZLuTAKqWW03F9",r:"2EiwWnXFnvU5JabPnv8n",q:"Xb7hH8MSUJpSbSDYk0k2",k:"pqHfZKP75CvOlQylNhV4"},l1={p:[.92,.95,"m"],n:[.88,1,"m"],b:[.7,.82,"m"],r:[.6,.88,"m"],q:[.9,.92,"f"],k:[.62,.8,"m"]};var $vt=0,$vi={k:0,b:1,r:2,n:3,p:4,q:0},$VB=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|princess|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley|espeak|child|kid/i,$VQ=/natural|neural|online|premium|enhanced|siri|google uk english|daniel|oliver|arthur|serena|kate|microsoft (guy|ryan|christopher|davis|george|sonia|libby|aria|jenny)/i,$VF=/female|samantha|karen|moira|tessa|victoria|zira|susan|fiona|allison|ava|sonia|libby|aria|jenny|serena|kate|stephanie|hazel|martha/i,$VM=/daniel|alex|oliver|arthur|aaron|david|mark|rishi|gordon|george|ryan|guy|christopher|davis|tom|james|male/i;
function c1(g,x){let all=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)&&!$VB.test(v.name)),pool=all.filter(v=>g=="f"?$VF.test(v.name):$VM.test(v.name)&&!$VF.test(v.name));pool.length||(pool=all);pool.sort((a,b)=>($VQ.test(b.name)-$VQ.test(a.name))||(/en-GB/i.test(b.lang)-/en-GB/i.test(a.lang)));return pool[(x||0)%Math.max(1,pool.length)]}
var h1=(i,e)=>new Promise(res=>{if(!window.speechSynthesis)return res();let[pt,rt,g]=l1[e],tok=++$vt,started=!1,go=()=>{if(started)return;started=!0;let v=c1(g,$vi[e]),parts=$ch(i),k=0,fin=!1,done=()=>{fin||(fin=!0,res())},next=()=>{if(tok!==$vt||k>=parts.length)return done();let p=parts[k++],u=new SpeechSynthesisUtterance(p),adv=!1,step=()=>{if(adv)return;adv=!0;clearTimeout(wd);setTimeout(next,/\u2026$/.test(p)?460:/[?!]$/.test(p)?280:320)},wd=setTimeout(step,p.length*95/rt+2200);u.pitch=pt;u.rate=rt;v&&(u.voice=v,u.lang=v.lang);u.onend=u.onerror=step;try{speechSynthesis.speak(u)}catch(x){step()}};next();setTimeout(done,40e3)};speechSynthesis.getVoices().length?go():(speechSynthesis.onvoiceschanged=go,setTimeout(go,900))});
var $sp={"pawn1-attack": "[quietly, determined, triumphant] I am the smallest piece on this board, and the one you never watched.", "pawn1-king": "[shocked, disbelieving, breathless] A pawn. I guarded against every power on this board, and forgot the smallest. Not like this.", "pawn2-attack": "[calm, steely, quiet satisfaction] One step at a time, all the way to your door. Patience can be a weapon.", "pawn2-king": "[stunned, then outraged, voice cracking] So the slow advance was the real attack. I watched it come, and I let it fool me. Fool that I was.", "knight1-attack": "[bold, proud, chivalrous] You guarded every road you could see. I came by the one you could not.", "knight1-king": "[astonished, rattled, struggling to understand] The knight! No wall holds against a piece that leaps it! I never saw the move!", "knight2-attack": "[confident, crisp, heroic] Your defences were set against every line. I do not travel along lines.", "knight2-king": "[alarmed, then hollow disbelief] Every file, every diagonal, and I never counted the leap. A grave oversight.", "bishop1-attack": "[calm, deep, solemn, slow] From a distance you never measured, along a line you never guarded. It is over, Your Majesty.", "bishop1-king": "[quiet shock, regretful, rueful] The bishop. I watched the whole board, but that quiet diagonal. I accept it.", "bishop2-attack": "[solemn, measured, almost gentle] Some defeats arrive quietly. This one waited on the diagonal all game.", "bishop2-king": "[slow realization, defeated whisper] So patient, so precise. I should have read where that line was leading.", "rook1-attack": "[gruff, heavy, commanding] Every file you thought was safe led here. There is no ground left to stand on.", "rook1-king": "[stunned, hoarse, shaken to the core] The rook! My own walls turned against me! I did not think it possible!", "rook2-attack": "[grim, relentless, low] I held the file and closed the last door. Your Majesty has nowhere left to go.", "rook2-king": "[bitter, resigned, breaking down] No squares left. I built my own cage, and you simply closed the door.", "queen1-attack": "[regal, cold, composed] Every square you guarded, I reached. Your throne ends here.", "queen1-king": "[heartbroken disbelief, betrayed, raw] The queen. You were on every square, and I still found no way out. Not like this.", "queen2-attack": "[icy, imperious, quietly deadly] You could not outrun me, and you could not hide. The crown falls.", "queen2-king": "[stunned, bitter irony, trembling] Of course. The one piece I could never outrun. Let them remember that I held my ground."};var $tg={"pawn1-attack": "[quietly, determined, triumphant]", "pawn1-king": "[shocked, disbelieving, breathless]", "pawn2-attack": "[calm, steely, quiet satisfaction]", "pawn2-king": "[stunned, then outraged, voice cracking]", "knight1-attack": "[bold, proud, chivalrous]", "knight1-king": "[astonished, rattled, struggling to understand]", "knight2-attack": "[confident, crisp, heroic]", "knight2-king": "[alarmed, then hollow disbelief]", "bishop1-attack": "[calm, deep, solemn, slow]", "bishop1-king": "[quiet shock, regretful, rueful]", "bishop2-attack": "[solemn, measured, almost gentle]", "bishop2-king": "[slow realization, defeated whisper]", "rook1-attack": "[gruff, heavy, commanding]", "rook1-king": "[stunned, hoarse, shaken to the core]", "rook2-attack": "[grim, relentless, low]", "rook2-king": "[bitter, resigned, breaking down]", "queen1-attack": "[regal, cold, composed]", "queen1-king": "[heartbroken disbelief, betrayed, raw]", "queen2-attack": "[icy, imperious, quietly deadly]", "queen2-king": "[stunned, bitter irony, trembling]"};
var $k=1,$s=new cr(16771300,0,0,.46,.75,1.2),$v=null,$src=[],$dk=null,$dc={},$RM=!1,$FS='"Cormorant Garamond",Cormorant,"EB Garamond",Garamond,"Hoefler Text",Baskerville,"Palatino Linotype","Book Antiqua",Palatino,"Iowan Old Style",Georgia,serif';
try{$RM=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var $r=new cr(16761968,0,0,.6,.9,1.2),$DX=null;
Xt.add($s,$s.target);Xt.add($r,$r.target);
function $bus(){if($v)return $v;let c=Wt;$v=c.createGain();$v.gain.value=1.5;let d=c.createGain(),w=c.createGain(),cv=c.createConvolver(),lp=c.createBiquadFilter(),L=c.sampleRate*1.8|0,b=c.createBuffer(2,L,c.sampleRate);for(let h=0;h<2;h++){let a=b.getChannelData(h);for(let k=0;k<L;k++)a[k]=(Math.random()*2-1)*Math.pow(1-k/L,3.4)}cv.buffer=b;lp.type="lowpass";lp.frequency.value=3600;w.gain.value=.2;$v.connect(d);d.connect(Do);$v.connect(cv);cv.connect(lp);lp.connect(w);w.connect(Do);return $v}
var $play=i=>new Promise(e=>{let c=Wt,s=c.createBufferSource();c.state=="suspended"&&c.resume();s.buffer=i;s.connect($bus());$src.push(s);s.onended=()=>{$src=$src.filter(x=>x!==s);e()};s.start()});
async function $fv(){let U=window.__STN_URLS||{},miss=Object.keys(U).filter(k=>!ll[k]);if(!miss.length)return;let got=0;await Promise.all(miss.map(async k=>{try{let r=await fetch(U[k]);if(r.ok){ll[k]=await r.arrayBuffer();got++}}catch(e){console.warn("voice fetch failed",k,e)}}));if(got){try{let d=await c0();await new Promise((n,s)=>{let r=d.transaction("v","readwrite");r.objectStore("v").put(ll,"pack3"),r.oncomplete=n,r.onerror=()=>s(r.error)})}catch(e){console.warn("voice pack not saved",e)}try{St("vst").textContent=Object.keys(ll).length+" voice clips loaded"}catch(e){}}else console.warn("no voice clips could be downloaded")}
async function $dec(i){let k=i+(ll[i]?"#"+ll[i].byteLength:"");if($dc[k])return $dc[k];let ab=ll[i],ev=window.__STN_VOICES||{};if(!ab&&ev[i]){let bin=atob(ev[i]),u=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)u[j]=bin.charCodeAt(j);ab=u.buffer}if(!ab||!Wt)return null;try{return $dc[k]=await new Promise((r,o)=>Wt.decodeAudioData(ab.slice(0),r,o))}catch(e){console.warn("voice clip unreadable",i,e);return null}}
async function kg(i,e,t,tag){let b=await $dec(t);if(b){let f=()=>$play(b);f.dur=b.duration;return f}
if(nt.elk&&Wt)try{let s=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+a1[e]+"?output_format=mp3_44100_128",{method:"POST",headers:{"xi-api-key":nt.elk,"Content-Type":"application/json"},body:JSON.stringify({text:(tag?tag+" ":"")+i,model_id:"eleven_v3",voice_settings:{stability:.5,similarity_boost:.8,style:.35}})});if(!s.ok)throw new Error("HTTP "+s.status);let r=await s.arrayBuffer(),o=await new Promise((a,l)=>Wt.decodeAudioData(r,a,l)),f=()=>$play(o);f.dur=o.duration;return f}catch(s){console.warn("ElevenLabs unavailable, using device voice",s)}
let f=()=>h1(i,e);f.dur=0;return f}
var $duck=i=>{if(!Wt||!$dk)return;[Nh,Ah].forEach((g,j)=>g.gain.setTargetAtTime($dk[j]*(i?.22:1),Wt.currentTime,.3))};
function $rumble(sec){if(!Wt||typeof Do=="undefined")return;let c=Wt,t0=c.currentTime,o=c.createOscillator(),q=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.setValueAtTime(54,t0);o.frequency.exponentialRampToValueAtTime(28,t0+sec);q.type="triangle";q.frequency.value=27;g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.5,t0+.3);g.gain.exponentialRampToValueAtTime(.001,t0+sec);o.connect(g);q.connect(g);g.connect(Do);o.start(t0);q.start(t0);o.stop(t0+sec+.1);q.stop(t0+sec+.1)}
var $ch=x=>{x=x.replace(/'/g,"\u2019");let p=x.match(/[^.!?\u2026]+[.!?\u2026]+["\u201d]?\s*|[^.!?\u2026]+$/g)||[x],o=[];for(let q of p){q=q.trim();if(!q)continue;o.length&&(o[o.length-1].length<26||q.length<14)?o[o.length-1]+=" "+q:o.push(q)}return o};
var $HR={p:(c,h,b)=>r=>[c+.5-.5*r,.22+.75*r,h+(2.6-1*r)*b,c,.35+.55*r,h],
n:(c,h,b)=>r=>{let q=Math.min(1,r/.8),e=q*q*(3-2*q),k=r>.8?Math.pow((r-.8)/.2,3):0;return[c-3.2+4.8*e,1.05,h+(2.7-1.55*k)*b,c,.7,h]},
b:(c,h,b)=>r=>[c+3-1.5*r,2.3-1.2*r,h+(3.4-1.7*r)*b,c,.65,h],
r:(c,h,b)=>r=>[c+.15,.75,h+(2.5-.35*r)*b,c,.8,h],
q:(c,h,b)=>r=>{let a=-.75+1.25*r,R=2.5-.3*r;return[c+Math.sin(a)*R,1+.5*r,h+Math.cos(a)*R*b,c,.85,h]}};
async function u1(i){let e=++_d,t=()=>e==_d,n=i.promotion&&Oh[i.promotion]?i.promotion:Oh[i.piece]?i.piece:"q",s=(qe.history().length+i.to.charCodeAt(0))&1,[r,o]=Oh[n][s],a=i.color,l=tt.mode=="local"?null:a==tt.me,[c,h]=_i(i.to),u=Bh(qe.turn()),f=Dn[u];
if(!f){Cd();return}
let[p,g]=_i(u),b=a=="w"?1:-1,fx=St("fx"),sb=St("sub"),fl=St("flash"),nm=ol[n].toLowerCase()+(s+1),ph=1,
est=x=>Math.max(2.6,x.length*.068+.6),
mk=(x,k,cl,tg)=>nt.voice?kg(x,k,cl,tg):Promise.resolve(Object.assign(()=>ks(est(x)*1e3),{dur:0})),
D=mk(r,n,nm+"-attack",$tg[nm+"-attack"]),L=mk(o,"k",nm+"-king",$tg[nm+"-king"]),
$set=(px,py,pz,lx,ly,lz,w)=>{let T=performance.now()/1e3;w=$RM?0:w;rc_cm()&&It.position.set(px+Math.sin(T*1.7)*.012*w,py+Math.sin(T*2.3)*.009*w,pz+Math.sin(T*1.1)*.01*w);rc_cm()&&It.lookAt(lx+Math.sin(T*1.3)*.008*w,ly,lz);let gl=St("glow");if(gl){It.updateMatrixWorld();let v=Pt(lx,ly,lz).project(It),r=Ph.getBoundingClientRect();gl.style.left=r.left+(v.x*.5+.5)*r.width+"px";gl.style.top=r.top+(.5-v.y*.5)*r.height+"px"}},
shot=(sec,fn)=>{let k=++ri;if($RM){fn(1);return}Pi(sec*1e3,q=>{if(k!==ri||!t())return!0;fn(q)})},
grade=k=>{fx.classList.toggle("cool",!!k);$s.color.setHex(k?14674687:16770480);$r.color.setHex(k?12113151:16761968)},
spot=(x,z)=>{$s.position.set(x+1.2,3.4,z+1.7*b);$s.target.position.set(x,.5,z);$s.target.updateMatrixWorld();$r.position.set(x-1.1,2.7,z-2.1*b);$r.target.position.set(x,.8,z);$r.target.updateMatrixWorld()},
dim=(v,sec)=>{let a0=tn.toneMappingExposure,k0=$k,s0=$s.intensity,r0=$r.intensity,ex=1.05-.16*v,si=70*v,ri2=80*v,kk=1-.38*v;Pi(sec*1e3,q=>{if(!t())return!0;tn.toneMappingExposure=a0+(ex-a0)*q;$k=k0+(kk-k0)*q;$s.intensity=s0+(si-s0)*q;$r.intensity=r0+(ri2-r0)*q})},
say=async(cap,x,pl,king)=>{let d=pl.dur||est(x),ch=$ch(x),tot=ch.join("").length;sb.classList.toggle("k",!!king);sb.innerHTML=`<div class=np>${cap}</div><div class=ln></div>`;sb.classList.add("on");let ln=sb.querySelector(".ln"),pr=pl();await ks(120);for(let j=0;j<ch.length;j++){if(!t())return;ln.className="ln";void ln.offsetWidth;ln.className="ln in";ln.textContent=ch[j];await ks(Math.max(900,d*1e3*ch[j].length/tot-(j?0:120)))}await pr;if(!t())return;await ks(380);sb.classList.remove("on");await ks(450)};
try{St("skip").classList.add("on");fx.classList.add("on");grade(0);Rd(0,1);typeof Nh!="undefined"&&Wt&&Nh&&Ah&&($dk=[Nh.gain.value,Ah.gain.value]);$duck(1);dim(1,1.6);spot(c,h);
let[pl,pk]=await Promise.all([D,L]);if(!t())return;
let H=$HR[n](c,h,b),st=H(0);await ks($RM?60:1100);if(!t())return;fl.style.opacity=1;await ks(280);if(!t())return;$set(...st,0);fl.style.opacity=0;
let dA=pl.dur||est(r),dK=pk.dur||est(o),hs=Math.max(dA+1.4,{p:4.6,n:4,b:5,r:4.4,q:5.4}[n]);
shot(hs,q=>$set(...H(q),1));n=="r"&&!$RM&&(Ri=.03,setTimeout(()=>Ri=.02,1800));
await say(ol[n],r,pl,0);if(!t())return;
fl.style.opacity=1;await ks(280);if(!t())return;
grade(1);spot(p,g);let DD=$dprep(f,qe.turn()),ks0=Math.max(dK+1.8,5);shot(ks0,q=>$set(p+.95-.35*q,.92,g+(2.3-.75*q)*b,p,.95,g,2.2));$RM||(Bd(),Rd(950,.5));fl.style.opacity=0;
Pi(2800,q=>{if(!t()||ph!=1)return!0;let m=(1-q)*.022;f.position.x=p+(Math.random()-.5)*m;f.position.z=g+(Math.random()-.5)*m});
await say("THE KING",o,pk,1);if(!t())return;
ph=2;f.position.set(p,0,g);await ks(350);if(!t())return;
let dx=p-c,dz=g-h,m=Math.hypot(dx,dz);m<.01?(dx=0,dz=-b):(dx/=m,dz/=m);let px=dz,pz=-dx;pz*b<0&&(px=-px,pz=-pz);
fl.style.opacity=1;await ks(280);if(!t())return;$set(p+px*4.3,1.2,g+pz*4.3,p,.7,g,0);fl.style.opacity=0;await ks(150);if(!t())return;
shot(4.4,q=>$set(p+px*(4.3-.6*q),1.2-.05*q,g+pz*(4.3-.6*q),p+dx*.15*q,.7,g+dz*.15*q,1.4));
DD?($dust(DD,dx,dz,t,3.8,$RM),await ks($RM?1500:4300)):f.visible=!1;if(!t())return;DD&&$dfin(DD);await ks(300);if(!t())return;
fx.classList.add("ng");dim(.3,2.6);let ov=Fd();Gs(ov[0],ov[1],$RM?.01:3.8);await ks($RM?200:1900);if(!t())return;
let W=St("ban");W.innerHTML=`<div class=bt>Checkmate</div><div class=bh>${l===null?Ar[a].toUpperCase()+" WINS":l?"VICTORY":"DEFEAT"}</div>`;W.classList.toggle("lose",l===!1);W.classList.add("on");$duck(0);Fn(l===!1?"lose":"win");await ks(3600);t()&&Cd()}catch(y){console.warn("cutscene error",y);t()&&Cd()}}
function Cd(){window.__kmCine=!1,Rh=1,ri++,$vt++,window.speechSynthesis&&speechSynthesis.cancel(),$src.forEach(x=>{try{x.stop()}catch(e){}}),$src=[],["sub","ban","fx"].forEach(i=>St(i).classList.remove("on","cool","lose","k","ng")),St("flash").style.opacity=0,St("skip").classList.remove("on");let a0=tn.toneMappingExposure,k0=$k,s0=$s.intensity,r0=$r.intensity;$dclean();Pi(700,q=>{tn.toneMappingExposure=a0+(1.05-a0)*q;$k=k0+(1-k0)*q;$s.intensity=s0*(1-q);$r.intensity=r0*(1-q)});$duck(0);$dk=null,Yi(0,1.6),setTimeout(()=>on&&xi(`<h2>${hl}</h2><div class=row><button class=pri data-a=rematch>Rematch</button><button data-a=menu>Menu</button></div>`),650)}

function $wf(fn){let o=window.fetch;try{window.fetch=function(a,b){let u=typeof a=="string"?a:a&&a.url;if(u&&u.slice(0,5)=="data:"){try{let c=u.indexOf(","),m=u.slice(5,c),d=u.slice(c+1),n;if(/;base64/i.test(m)){let t=atob(d);n=new Uint8Array(t.length);for(let q=0;q<t.length;q++)n[q]=t.charCodeAt(q)}else n=new TextEncoder().encode(decodeURIComponent(d));return Promise.resolve(new Response(n,{status:200,headers:{"Content-Type":m.split(";")[0]||"application/octet-stream"}}))}catch(e){return Promise.reject(e)}}return o.apply(this,arguments)}}catch(e){}try{return fn()}finally{try{window.fetch=o}catch(e){}}}

function $whoosh(sec){if(!Wt||typeof Do=="undefined")return;let c=Wt,t0=c.currentTime,L=c.sampleRate*sec|0,b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(let k=0;k<L;k++)d[k]=Math.random()*2-1;let s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type="bandpass";f.Q.value=.9;f.frequency.setValueAtTime(220,t0);f.frequency.exponentialRampToValueAtTime(2600,t0+sec*.7);f.frequency.exponentialRampToValueAtTime(400,t0+sec);g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.32,t0+sec*.45);g.gain.exponentialRampToValueAtTime(.001,t0+sec);s.connect(f);f.connect(g);g.connect(Do);s.start(t0)}
function $dprep(f,side){try{f.updateMatrixWorld(!0);let ms=[],cum=[],c=0;f.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.attributes.position){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();ms.push(o);c+=o.geometry.attributes.position.count;cum.push(c)}});if(!ms.length)return null;tn.localClippingEnabled=!0;let pl=new Qn(Pt(1,0,0),1e3),uniforms=[];ms.forEach(o=>(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{let u={dir:{value:new uf(1,0)},threshold:{value:-1e3},noise:{value:.24}};uniforms.push(u);m.clippingPlanes=null;m.onBeforeCompile=sh=>{sh.uniforms.uDissolveDir=u.dir;sh.uniforms.uDissolveThreshold=u.threshold;sh.uniforms.uDissolveNoise=u.noise;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vDissolveWorld;');sh.vertexShader=sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvDissolveWorld = worldPosition.xyz;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vDissolveWorld;\nuniform vec2 uDissolveDir;\nuniform float uDissolveThreshold;\nuniform float uDissolveNoise;');sh.fragmentShader=sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat organicMask = (sin(vDissolveWorld.x*3.2 + sin(vDissolveWorld.z*4.1))*0.55 + sin(vDissolveWorld.z*5.3 + vDissolveWorld.x*1.7)*0.30 + sin(vDissolveWorld.y*6.1 + vDissolveWorld.x*2.4)*0.15)*uDissolveNoise;\nif (dot(vDissolveWorld.xz, uDissolveDir) < uDissolveThreshold + organicMask) discard;');};m.customProgramCacheKey=()=> 'royal-organic-dissolve-v1';m.needsUpdate=true;}));
let NF=2700,NC=520,NE=420,N=NF+NC+NE,pos=new Float32Array(N*3),org=new Float32Array(N*3),key=new Float32Array(N),vel=new Float32Array(N*3),rel=new Float32Array(N).fill(-1),grp=new Uint8Array(N),v=Pt(0,0,0);
for(let q=0;q<N;q++){let r=Math.random()*c,o=ms[Math.max(0,cum.findIndex(x=>x>=r))],at=o.geometry.attributes.position;v.fromBufferAttribute(at,Math.floor(Math.random()*at.count)).applyMatrix4(o.matrixWorld);org[q*3]=v.x;org[q*3+1]=v.y;org[q*3+2]=v.z;pos[q*3+1]=-50;grp[q]=q<NF?0:q<NF+NC?1:2}
let cv=document.createElement("canvas");cv.width=cv.height=32;let cx=cv.getContext("2d"),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.55,"rgba(255,255,255,.55)");gr.addColorStop(1,"rgba(255,255,255,0)");cx.fillStyle=gr;cx.fillRect(0,0,32,32);let tex=new ho(cv);tex.needsUpdate=!0;
let mk=(a,e,size,color,add)=>{let g=new dn();g.setAttribute("position",new yn(pos.subarray(a*3,e*3),3));let m=new co({size,sizeAttenuation:!0,transparent:!0,depthWrite:!1,color,map:tex,opacity:1});add&&(m.blending=2);let P=new la(g,m);P.frustumCulled=!1;P.visible=!1;Xt.add(P);return P},w=side=="w";
return $DX={f,ms,pl,uniforms,N,pos,org,key,vel,rel,grp,P:[mk(0,NF,.045,w?14798758:10188631,0),mk(NF,NF+NC,.085,w?12559738:6965808,0),mk(NF+NC,N,.04,16753226,1)],px0:f.position.x,pz0:f.position.z,done:!1}}catch(e){console.warn("dust prep failed",e);return null}}
function $dust(D,dx,dz,t,T,RM){let{f,pl,uniforms,P,pos,org,key,vel,rel,grp,N}=D,lo=1e9,hi=-1e9;for(let j=0;j<N;j++){let x=org[j*3],y=org[j*3+1],z=org[j*3+2],k=dx*x+dz*z,organic=(Math.sin(x*3.2+Math.sin(z*4.1))*.55+Math.sin(z*5.3+x*1.7)*.30+Math.sin(y*6.1+x*2.4)*.15)*.24;k+=organic;key[j]=k;k<lo&&(lo=k);k>hi&&(hi=k)}
let last=0,hit=0,st=RM?.15:.6,en=T-(RM?.2:.9),GV=[-.25,-3.6,.18];
Pi(T*1e3,q=>{if(!t()||D.done)return!0;let x=q*T,dt=Math.max(0,Math.min(.1,x-last));last=x;
if(!hit&&x>=st){hit=1;P.forEach(p=>p.visible=!0);Fn("knock");$rumble(3.4);$whoosh(2.4);RM||(Ri=.07)}
let sh=RM?0:x<st?.03:.012*Math.max(0,1-(x-st)/(en-st));f.position.x=D.px0+(Math.random()-.5)*sh;f.position.z=D.pz0+(Math.random()-.5)*sh;
let u=Math.min(1,Math.max(0,(x-st)/(en-st))),e=u*u*(3-2*u),th=lo-.05+(hi-lo+.1)*e;uniforms.forEach(v=>{v.dir.value.set(dx,dz);v.threshold.value=th});
for(let j=0;j<N;j++){let i3=j*3,i1=i3+1,i2=i3+2,g=grp[j];if(rel[j]<0){if(x>=st&&key[j]<=th){rel[j]=x;pos[i3]=org[i3];pos[i1]=org[i1];pos[i2]=org[i2];let wv=(g==1?.6:g==2?.9:1.3)*(.5+Math.random());vel[i3]=dx*wv+(Math.random()-.5)*.7;vel[i1]=(g==1?.3:.5)+Math.random()*(g==1?.5:1.1);vel[i2]=dz*wv+(Math.random()-.5)*.7}}else{vel[i1]+=GV[g]*dt;pos[i3]+=vel[i3]*dt;pos[i1]+=vel[i1]*dt;pos[i2]+=vel[i2]*dt;if(g==1&&pos[i1]<.03){pos[i1]=.03;vel[i1]*=-.25;vel[i3]*=.6;vel[i2]*=.6}else if(g!=2&&pos[i1]<.02){pos[i1]=.02;vel[i1]=0}vel[i3]*=1-.6*dt;vel[i2]*=1-.6*dt}}
let fa=Math.max(0,Math.min(1,(T-x)/1)),fc=Math.max(0,Math.min(1,(T-x)/.5));P[0].material.opacity=fa;P[2].material.opacity=fa;P[1].material.opacity=fc;P.forEach(p=>p.geometry.attributes.position.needsUpdate=!0)})}
function $dfin(D){D.f.visible=!1;D.f.position.x=D.px0;D.f.position.z=D.pz0;D.done=!0;$dclean()}
function $dclean(){let D=$DX;if(!D)return;D.P.forEach(p=>{Xt.remove(p);try{p.geometry.dispose();p.material.dispose()}catch(e){}});if(!D.done){D.f.visible=!0;D.f.position.x=D.px0;D.f.position.z=D.pz0;D.uniforms.forEach(v=>v.threshold.value=-1e3);D.ms.forEach(o=>(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.clippingPlanes=null))}$DX=null}
async function $vgen(){let key=(St("elk")&&St("elk").value||nt.elk||"").trim(),out=St("vst");if(!key){out.textContent="Paste your ElevenLabs API key above first, then press the button again.";return}
let list=[];for(let k of["p","n","b","r","q"])for(let s=0;s<2;s++)for(let w of["attack","king"])list.push([k,s,w]);let ok=0;
for(let j=0;j<list.length;j++){let[k,s,w]=list[j],nm=ol[k].toLowerCase()+(s+1)+"-"+w,txt=Oh[k][s][w=="attack"?0:1],vk=w=="attack"?k:"k";out.textContent="Generating voice "+(j+1)+" of 20 ("+nm+")\u2026 keep this tab open";
let req=async(model,body)=>{let r=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+a1[vk]+"?output_format=mp3_44100_128",{method:"POST",headers:{"xi-api-key":key,"Content-Type":"application/json"},body:JSON.stringify(Object.assign({model_id:model},body))});if(!r.ok){let e=new Error("HTTP "+r.status);e.status=r.status;throw e}return r.arrayBuffer()},buf;
try{try{buf=await req("eleven_v3",{text:$sp[nm]||($tg[nm]+" "+txt),voice_settings:{stability:vk=="k"?0:.5,similarity_boost:.8,style:vk=="k"?.6:.35,use_speaker_boost:!0}})}catch(e){if(e.status==401||e.status==403){out.textContent="ElevenLabs rejected the key (HTTP "+e.status+"). Check it and try again.";return}buf=await req("eleven_multilingual_v2",{text:txt,voice_settings:{stability:.4,similarity_boost:.8,style:.5,use_speaker_boost:!0}})}ll[nm]=buf;ok++}catch(e){out.textContent="Stopped at "+nm+": "+e.message+" ("+ok+" saved so far)";break}}
try{let t=await c0();await new Promise((n,s)=>{let r=t.transaction("v","readwrite");r.objectStore("v").put(ll,"pack3"),r.oncomplete=n,r.onerror=()=>s(r.error)})}catch(e){console.warn("voice pack not saved",e)}
out.textContent=ok==20?"All 20 voices generated and saved in this browser. They now play offline.":ok+" of 20 voice clips saved. Press the button again to retry."}
function f1(){addEventListener("gesturestart",e=>e.preventDefault()),tn.domElement.addEventListener("webglcontextlost",e=>e.preventDefault()),document.addEventListener("touchmove",e=>{e.target===tn.domElement&&e.preventDefault()},{passive:!1});let i=document.documentElement;i.requestFullscreen||i.webkitRequestFullscreen||(document.querySelector("[data-a=fs]").hidden=!0);try{speechSynthesis.getVoices()}catch(e){console.warn("speech unavailable",e)}}var zg=!1,ll={};function d1(){let i=(e,t)=>{let n=new Ds().load("data:image/jpeg;base64,"+AS.btex[e]);return n.flipY=!1,n.wrapS=n.wrapT=hi,n.anisotropy=8,t&&(n.colorSpace=Kt),n};return new qn({map:i("c",1),normalMap:i("n"),aoMap:i("o"),roughness:.6,metalness:0})}var l0=[];for(let i=0;i<9;i++){let e=i-4;l0.push(Tr(8,.004,.03).translate(0,0,e),Tr(.03,.004,8).translate(e,0,0))}var dl=new Ot(br(l0),new Pn({color:656899,transparent:!0,opacity:.6,depthWrite:!1}));dl.position.y=.02;dl.visible=!1;dl.renderOrder=1;Xt.add(dl);var Hg=i=>new Promise(e=>{let t=Wt.createBufferSource(),n=Wt.createGain();n.gain.value=1.4,t.buffer=i,t.connect(n).connect(Do),t.onended=e,t.start()}),c0=()=>new Promise((i,e)=>{let t=indexedDB.open("stn",1);t.onupgradeneeded=()=>t.result.createObjectStore("v"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function p1(){try{let i=await c0();return await new Promise((e,t)=>{let n=i.transaction("v").objectStore("v").get("pack3");n.onsuccess=()=>e(n.result||{}),n.onerror=()=>t(n.error)})}catch(i){return console.warn("voice pack unavailable",i),{}}}async function m1(i){let e=Object.assign({},ll);for(let t of i)e[t.name.toLowerCase().replace(/\.[^.]+$/,"")]=await t.arrayBuffer();ll=e;try{let t=await c0();await new Promise((n,s)=>{let r=t.transaction("v","readwrite");r.objectStore("v").put(e,"pack3"),r.oncomplete=n,r.onerror=()=>s(r.error)})}catch(t){console.warn("voice pack not saved",t)}St("vst").textContent=Object.keys(e).length+" voice clips loaded"}St("card").addEventListener("change",i=>{i.target.id=="vp"&&m1(i.target.files)});function g1(){let i={p:"young, determined, quietly triumphant",n:"bold, chivalrous, heroic",b:"calm, deep, solemn priest",r:"gruff, heavy, commanding",q:"regal, cold, powerful woman",k:"older, deep, slightly raspy, shocked and stunned; emotion shifts with the situation"},e=`ROYAL CHESS 3D VOICE SCRIPT
On elevenlabs.io open Text to Speech, pick a voice that fits the personality, paste the line, download the MP3 and name it exactly as shown.
Then import all MP3s in the game: Settings > Voice pack.

`;for(let s in Oh)Oh[s].forEach((r,o)=>{let a=ol[s].toLowerCase()+(o+1);e+=`${a}-attack.mp3   [${ol[s]}: ${i[s]}]
"${r[0]}"

${a}-king.mp3   [King: ${i.k}]
"${r[1]}"

`});let t=URL.createObjectURL(new Blob([e],{type:"text/plain"})),n=document.createElement("a");n.href=t,n.download="royal-chess-3d-voice-script.txt",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),4e3)}function _1(i,e,t){let n=new en;n.add((Od[nt.theme]||Od.wood)[i+e].clone(!0));let[s,r]=_i(t);return n.position.set(s,0,r),n.userData.sq=t,xs.add(n),n}function x1(){new Za().parse(Wd(AS.board),"",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=O=>O.getWorldPosition(Pt(0,0,0)),n=O=>{let q=[];return e.traverse(K=>O.test(K.name)&&q.push(K)),q},s=O=>O.reduce((q,K)=>q.add(K),Pt(0,0,0)).multiplyScalar(1/O.length),r=n(/^Pawn_Body_W\d$/),o=n(/^Pawn_Body_B\d$/),a=s(r.map(t)),l=s(o.map(t)),c=a.clone().sub(l),h=Math.atan2(-c.x,c.z),u=1/t(r[0]).distanceTo(t(r[1])),f=new Sn().setFromObject(r[0]).min.y*u,p=O=>O.x*Math.cos(h)+O.z*Math.sin(h),g=p(t(n(/^Queen_W$/)[0]))>p(t(n(/^King_W$/)[0])),b={};[["k","King_W$","King_B$"],["q","Queen_W$","Queen_B$"],["r","Castle_W1$","Castle_B1$"],["n","Knight_W1$","Knight_B1$"],["b","Bishop_W1$","Bishop_B1$"],["p","Pawn_Body_W1$","Pawn_Body_B1$"]].forEach(([O,q,K])=>[[q,"w"],[K,"b"]].forEach(([z,j])=>{let te=n(new RegExp("^"+z))[0].clone(!0);te.position.set(0,0,0);let $=new en;$.add(te),$.scale.setScalar(u*.84),$.rotation.y=h;let de=new en;de.add($),de.updateMatrixWorld(!0);let Z=new Sn().setFromObject(de);$.position.set(-(Z.min.x+Z.max.x)/2,-Z.min.y,-(Z.min.z+Z.max.z)/2),b[O+j]=de}));let _=new Mn({color:15129796,roughness:.38,clearcoat:.5,clearcoatRoughness:.25}),x=new Mn({color:1906193,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),A={},I=Lh(15915172,3,3),T=Lh(7491631,3,3),D={};for(let O in b){let q=b[O].clone(!0),K=b[O].clone(!0);q.traverse(z=>{z.isMesh&&(z.material=O[1]=="w"?I:T)}),K.traverse(z=>{z.isMesh&&(z.material=O[1]=="w"?_:x)}),A[O]=q,D[O]=K}n(/^(King|Queen|Castle|Knight|Bishop|Pawn)_/).forEach(O=>O.parent&&O.parent.remove(O));let L=d1();e.traverse(O=>{O.isMesh&&(O.material=L)});let y=new en;y.add(e),y.rotation.y=h,y.scale.setScalar(u),y.updateMatrixWorld(!0);let C=s([a,l]).applyMatrix4(y.matrix);y.position.set(-C.x,-f,-C.z);let W=new en;W.add(y),g&&(W.scale.x=-1),Xt.add(W),[W,...Object.values(A),...Object.values(D)].forEach(O=>O.traverse(q=>{if(q.isMesh){q.castShadow=q.receiveShadow=!0;let K=q.material;K&&K.transmission>0&&(K.userData.tr=K.userData.tr||K.transmission,yd.indexOf(K)<0&&yd.push(K))}}));let B=Math.min(8,tn.capabilities.getMaxAnisotropy());W.traverse(O=>{let q=O.isMesh&&O.material;q&&(["map","normalMap","roughnessMap","aoMap","metalnessMap"].forEach(K=>q[K]&&(q[K].anisotropy=B)),(q.metalness||0)<.5&&(q.roughnessMap=null,q.roughness=.6,q.metalness=0,"clearcoat"in q&&(q.clearcoat=0)),q.needsUpdate=!0)}),Od={wood:A,ivory:D},Eh=W,$g.position.y=new Sn().setFromObject(W).min.y-.175,Gg(),kh(),fl(),Li()},i=>{console.warn("chess set failed, classic pieces kept",i),Gg()})}function v1(i,e,t,n,s){new Za().parse(Wd(i),"",r=>{let o=r.scene,a=new Sn().setFromObject(o),l=e/(a.max.y-a.min.y),c=new en;o.scale.setScalar(l),o.position.set(-(a.min.x+a.max.x)/2*l,-a.min.y*l,-(a.min.z+a.max.z)/2*l),o.traverse(h=>{h.isMesh&&(h.castShadow=h.receiveShadow=!0)}),c.add(o),c.position.set(t,$g.position.y+.175,n),c.rotation.y=s,Ld.add(c)},r=>console.warn("prop failed",r))}function Gg(){v1(AS.candle,5,-6.4,6,0)}function h0(){$wf(()=>new Sh().load("data:application/octet-stream;base64,"+(AS.envs[nt.env]||AS.exr),i=>{i.mapping=yo;let e=new vr(tn);Xt.environment=e.fromEquirectangular(i).texture,Xt.environmentIntensity=.42,e.dispose()},void 0,i=>console.warn("lighting map failed",i)))}function u0(){let i=Ph.clientWidth,e=Ph.clientHeight;!i||!e||(tn.setSize(i,e,!1),tn.domElement.style.cssText="width:100%;height:100%",window.__oa=It.aspect,It.aspect=i/e,It.fov=It.aspect<1?58:42,It.updateProjectionMatrix(),window.__u0f(!window.__u0d||Math.abs(window.__oa-It.aspect)>.002),window.__u0d=1)}window.__u0f=function(ch){if(!ch)return;let b=window.__camBusy||0,n=performance.now();if(n<b){clearTimeout(window.__u0t);window.__u0t=setTimeout(()=>window.__u0f(1),b-n+80);return}Yi(1)};/*STN_ENV v2: library room, graphics tiers, culling, post, dev mode*/
var __RM=window.__STN_ROOM||{},__L={},__Z={},__P=[],__LT=[],__T=2,__PP=null,__ok=0,__F=-15,__S=7.6,__Xw=32,__Zw=35,__moon,__hemi,__beams=[],__fire,__dv={on:0,y:0,p:0,v:Pt(0,0,0),k:{},jx:0,jz:0,t:0};
function __b64(s){let b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function __glb(n){return new Promise(r=>{if(!__RM[n])return r(null);try{new Za().parse(__b64(__RM[n]),"",g=>r(g.scene),e=>{console.warn("glb",n,e);r(null)})}catch(e){console.warn("glb",n,e);r(null)}})}
function __inst(n,o){let s=__L[n];if(!s)return null;let c=s.clone(true),g=new en;g.add(c);g.updateMatrixWorld(true);let b=new Sn().setFromObject(g),z=b.getSize(Pt(0,0,0)),m=b.getCenter(Pt(0,0,0)),k=o.s||(o.h?o.h/z.y:o.w/z.x),p=new en,q=new en;c.position.set(-m.x,-b.min.y,-m.z);p.add(c);p.scale.setScalar(k);q.add(p);q.rotation.y=o.ry||0;q.position.set(o.x||0,o.y==null?__F:o.y,o.z||0);q.userData={w:z.x*k,h:z.y*k,d:z.z*k};if(o.mt!=null){q.userData.mt=o.mt;__P.push(q)}return q}
function __unit(a,o){let u=new en;a.forEach(n=>__L[n]&&u.add(__L[n].clone(true)));__L["u"+a]=u;return __inst("u"+a,o)}
function __wall(n,w,a,o){let g=o.u?__unit(n,o):__inst(n,o);if(!g)return null;let d=g.userData.d,y=g.position.y;
 if(w=="n")g.position.set(a,y,-__Zw+d/2+.5);else if(w=="s"){g.position.set(a,y,__Zw-d/2-.5);g.rotation.y=Math.PI}else if(w=="w"){g.position.set(-__Xw+d/2+.5,y,a);g.rotation.y=Math.PI/2}else{g.position.set(__Xw-d/2-.5,y,a);g.rotation.y=-Math.PI/2}
 __Z[w].add(g);return g}
function __box(z,w,h,d,x,y,zz,m){let b=new Ot(new Bi(w,h,d),m);b.position.set(x,y,zz);__Z[z].add(b);return b}
function __light(c,i,d,x,y,z,mt){let l=new fs(c,i,d,1.6);l.position.set(x,y,z);l.userData.mt=mt;l.userData.i=i;Xt.add(l);__LT.push(l);return l}
function __tx(k,s){let im=new Image(),t=new ho(im);t.wrapS=t.wrapT=1000;s&&(t.colorSpace=Kt);t.anisotropy=8;im.onload=()=>{t.needsUpdate=true};im.src="data:image/jpeg;base64,"+__RM[k];return t}
function __wall(n,w,a,o){let g=o.u?__unit(n,o):__inst(n,o);if(!g)return null;let d=g.userData.d,u=g.userData.w,y=g.position.y,L=(w=="n"||w=="s"?__Xw:__Zw)*2,m=L/2-u/2-.3,e=(o.off||0)+1.4;a=Math.max(-m,Math.min(m,a));
 if(w=="n"){g.position.set(a,y,-__Zw+d/2+e);g.rotation.y=0}else if(w=="s"){g.position.set(a,y,__Zw-d/2-e);g.rotation.y=Math.PI}else if(w=="w"){g.position.set(-__Xw+d/2+e,y,a);g.rotation.y=Math.PI/2}else{g.position.set(__Xw-d/2-e,y,a);g.rotation.y=-Math.PI/2}
 __Z[w].add(g);return g}
function __sky(){let c=document.createElement("canvas");c.width=512;c.height=1024;let x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,1024);g.addColorStop(0,"#0a1838");g.addColorStop(.55,"#1b3a74");g.addColorStop(1,"#3a5a96");x.fillStyle=g;x.fillRect(0,0,512,1024);
 for(let i=0;i<160;i++){x.globalAlpha=.25+Math.random()*.7;x.fillStyle="#cfe0ff";x.beginPath();x.arc(Math.random()*512,Math.random()*620,Math.random()*1.3+.3,0,7);x.fill()}x.globalAlpha=1;
 x.fillStyle="#04070d";for(let i=0;i<9;i++){let cx=i*64+Math.random()*30,cy=800+Math.random()*60,r=70+Math.random()*60;x.beginPath();x.arc(cx,cy+r*.55,r,0,7);x.fill()}x.fillRect(0,900,512,124);
 let t=new ho(c);t.colorSpace=Kt;let im=new Image();im.onload=()=>{let h=x.createRadialGradient(256,260,10,256,260,250);h.addColorStop(0,"rgba(210,225,255,.55)");h.addColorStop(1,"rgba(120,150,230,0)");x.fillStyle=h;x.fillRect(0,0,512,600);x.save();x.beginPath();x.arc(256,260,80,0,7);x.clip();x.drawImage(im,172,176,168,168);x.restore();t.needsUpdate=true};im.src="data:image/jpeg;base64,"+__RM.moon;return t}
function __beamTex(){let c=document.createElement("canvas");c.width=64;c.height=256;let x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,64,256);let h=x.createLinearGradient(0,0,64,0);h.addColorStop(0,"rgba(0,0,0,1)");h.addColorStop(.5,"rgba(0,0,0,0)");h.addColorStop(1,"rgba(0,0,0,1)");x.globalCompositeOperation="destination-out";x.fillStyle=h;x.fillRect(0,0,64,256);return new ho(c)}
function __window(top,zc){let W=11,H=17,cy=__F+26.5,wood=Lh(3809828,2,2),T=1.1,G=new en,bx=(w,h,d,x,y,z,m)=>{let b=new Ot(new Bi(w,h,d),m);b.position.set(x,y,z);G.add(b);return b};
 let s=new Ot(new Ls(W,H),new Pn({map:__sky(),toneMapped:false,color:0xd8e2ff}));G.add(s);
 [[W+2*T,T,0,H/2+T/2],[W+2*T,T,0,-H/2-T/2],[T,H,-W/2-T/2,0],[T,H,W/2+T/2,0]].forEach(a=>bx(a[0],a[1],1.2,a[2],a[3],.5,wood));
 for(let i=1;i<3;i++)bx(.4,H,.8,-W/2+W*i/3,0,.45,wood);for(let i=1;i<3;i++)bx(W,.4,.8,0,-H/2+H*i/3,.45,wood);
 bx(W+5,.9,3.2,0,-H/2-T-.4,1.3,wood);
 let gl=new Ot(new Ls(W,H),new Mn({color:0xaec4ff,transparent:true,opacity:.1,roughness:.04,metalness:0,clearcoat:1,depthWrite:false}));gl.position.z=.6;gl.userData.mt=3;__P.push(gl);G.add(gl);
 let cm=document.createElement("canvas");cm.width=256;cm.height=256;let x=cm.getContext("2d");for(let i=0;i<16;i++){x.fillStyle=i%2?"#5a1b26":"#3d1019";x.fillRect(i*16,0,16,256)}let ct=new ho(cm);ct.colorSpace=Kt;let cmat=new qn({map:ct,roughness:.95,color:0xbbbbbb}),y0=__F+3,y1=top-3.5,ch=y1-y0;
 [-1,1].forEach(sd=>bx(3.2,ch,1.8,sd*(W/2+T+2.2),(y0+y1)/2-cy,1.9,cmat));bx(W+10,.5,.5,0,y1-cy,2.4,new qn({color:0x9a7a3a,metalness:.9,roughness:.35}));
 G.rotation.y=Math.PI/2;G.position.set(-__Xw+.25,cy,zc);Xt.add(G);G.updateMatrixWorld(true);
 let wc=G.getWorldPosition(Pt(0,0,0)),tg=Pt(0,-1,2),md=tg.clone().sub(wc).normalize();
 let mo=new ur(0x9fb8ff,.85);mo.position.copy(wc).addScaledVector(md,-18);mo.target.position.copy(tg);Xt.add(mo,mo.target);mo.shadow.camera.left=mo.shadow.camera.bottom=-24;mo.shadow.camera.right=mo.shadow.camera.top=24;mo.shadow.camera.near=4;mo.shadow.camera.far=110;mo.shadow.bias=-5e-4;mo.shadow.normalBias=.03;__moon=mo;
 let bt=__beamTex();for(let i=0;i<3;i++){let bm=new Ot(new Ls(W*.7,50),new Pn({map:bt,color:0x8fb0ff,transparent:true,opacity:.04,blending:2,depthWrite:false,side:2,toneMapped:false}));bm.position.copy(wc).addScaledVector(md,26);bm.quaternion.setFromUnitVectors(Pt(0,1,0),md.clone().negate());bm.rotateY(i*Math.PI/3);bm.userData.mt=2;bm.renderOrder=3;bm.raycast=()=>{};__P.push(bm);__beams.push(bm);Xt.add(bm)}
 let sp=G.localToWorld(Pt(0,-H/2-T-.4+.45,1.5));return{y:sp.y,x:sp.x,z:sp.z}}
var __flm=[],__fl=[],__flmM=null,__glM=null,__candleL=null;
function __flameMat(){return __flmM||(__flmM=new ki({uniforms:{t:{value:0}},transparent:true,depthWrite:false,blending:2,toneMapped:false,side:2,
 vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:`varying vec2 vUv;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){float y=vUv.y;vec2 p=vec2((vUv.x-.5)*2.,y);
float nz=fbm(vec2(vUv.x*3.,y*2.2-t*2.4))-.5;p.x+=nz*.7*y*y;
float w=mix(.62,.0,pow(y,.78))*smoothstep(0.,.1,y);
float d=abs(p.x)/max(w,.001);
float body=(1.-smoothstep(.5,1.,d))*smoothstep(0.,.04,y)*(1.-smoothstep(.8,1.,y+nz*.25));
float core=(1.-smoothstep(0.,.62,d))*(1.-smoothstep(0.,.62,y));
vec3 col=mix(vec3(1.,.22,.02),vec3(1.,.6,.1),smoothstep(0.,.7,body*(1.-y*.5)));
col=mix(col,vec3(1.,.93,.6),core*.95);
float bl=(1.-smoothstep(0.,.2,y))*(1.-smoothstep(0.,.9,d));col=mix(col,vec3(.3,.45,1.),bl*.55);
float a=body*(.78+.22*fbm(vec2(vUv.x*4.,y*3.-t*3.2)));
gl_FragColor=vec4(col*1.5,a);}`}))}
function __glowMat(){return __glM||(__glM=new ki({uniforms:{k:{value:.5}},transparent:true,depthWrite:false,blending:2,toneMapped:false,
 vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec2 vUv;uniform float k;void main(){float d=length(vUv-.5)*2.;float g=exp(-d*d*3.4)*k;gl_FragColor=vec4(vec3(1.,.6,.26)*g,g);}"}))}

function __flameAt(x,y,z,W,H,G){let g=new Ls(1,1);g.translate(0,.5,0);
 let m=new Ot(g,__flameMat());m.position.set(x,y,z);m.scale.set(W,H,1);m.renderOrder=7;m.raycast=()=>{};
 let q=new Ot(new Ls(1,1),__glowMat());q.scale.set(G,G,1);q.position.set(x,y+H*.3,z);q.renderOrder=6;q.raycast=()=>{};
 __Z.e.add(m,q);__flm.push(m,q);__fl.push({m,q,sx:W,sy:H,ph:Math.random()*20})}
function __candle(cd){try{cd.traverse(o=>{if(/^Flame/i.test(o.name||"")||o.material&&/flame/i.test(o.material.name||""))o.visible=false})}catch(e){console.warn("candle",e)}}
/* the blue glass jar on the table is the "Victorian Ink Bottle" model: give it a flame too */
function __jarFlame(ik){}
function __clearGlass(){try{let seen=new Map;Xt.traverse(n=>{if(!n.isMesh||!n.material)return;let arr=Array.isArray(n.material)?n.material:[n.material],ch=0;arr=arr.map(m=>{if(!(m.transmission>0))return m;let g=seen.get(m);if(!g){g=new Mn({color:0xe4f1ff,metalness:0,roughness:.035,transparent:true,opacity:.2,envMapIntensity:3.2,depthWrite:false,side:0,specularIntensity:1,ior:1.5});g.name=(m.name||"glass")+"-clear";seen.set(m,g)}ch=1;return g});if(ch){n.material=Array.isArray(n.material)?arr:arr[0];n.renderOrder=5;n.castShadow=false}});seen.forEach((g,m)=>m.dispose())}catch(e){console.warn("clearGlass",e)}}
function __hurricane(){try{__clearGlass();let o=null;Xt.traverse(n=>{if(!o&&n.isMesh&&/GlassHurricaneCandleHolder-opaque/i.test(n.name||""))o=n});if(!o)return;o.updateWorldMatrix(true,true);
 let b=new Sn().setFromObject(o),q=b.getSize(Pt(0,0,0)),W=(q.x+q.z)/2,cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,by=b.min.y+q.y*.78;
 let Zs=Object.values(__Z),zp=o.parent;while(zp&&zp!==Xt&&!Zs.includes(zp))zp=zp.parent;if(!zp)zp=Xt;
 let g=new Ls(1,1);g.translate(0,.5,0);let m=new Ot(g,__flameMat());m.position.set(cx,by,cz);m.scale.set(W*.5,W*.95,1);m.renderOrder=7;m.raycast=()=>{};
 let qd=new Ot(new Ls(1,1),__glowMat());qd.scale.set(W*3.4,W*3.4,1);qd.position.set(cx,by+W*.2,cz);qd.renderOrder=6;qd.raycast=()=>{};
 zp.add(m,qd);__flm.push(m,qd);__fl.push({m,q:qd,sx:W*.5,sy:W*.95,ph:Math.random()*20});
 __candleL=__light(0xff9a48,24,22,cx,by+W*.3,cz,1);window.__jarPos=[cx,by,cz,W]}catch(e){console.warn("hurricane",e)}}

function __flmUpd(T,cam){for(let f of __fl){let m=f.m,q=f.q,t=T+f.ph;m.material.uniforms.t.value=T;
 let k=1+.09*Math.sin(t*13.1)+.06*Math.sin(t*29.3+1.3)+.05*Math.sin(t*6.7+.4);
 m.scale.y=f.sy*k;m.scale.x=f.sx*(1.04-(k-1)*.6);
 m.rotation.y=Math.atan2(cam.position.x-m.position.x,cam.position.z-m.position.z);
 q.quaternion.copy(cam.quaternion)}
 let g=__glowMat();g.uniforms.k.value=.5*(1+(Math.sin(T*13.1)*.09+Math.sin(T*29.3+1.3)*.06)*2.2);
 if(__candleL&&__candleL.visible)__candleL.intensity=__candleL.userData.i*(.9+(Math.sin(T*13.1)*.09+Math.sin(T*29.3+1.3)*.06+Math.sin(T*6.7+.4)*.05)*2)}
window.__ksE={get flm(){return __flm},get lt(){return __LT},get ok(){return __ok},get T(){return typeof __T!="undefined"?__T:null}};

async function __build(){
 for(let n of Object.keys(__RM))if(n!="moon"&&n.slice(0,3)!="tx_")__L[n]=await __glb(n);
 ["n","s","e","w","m"].forEach(k=>{__Z[k]=new en;Xt.add(__Z[k])});
 let r=__inst("room",{s:__S});if(!r){console.warn("room pack missing; keeping fallback");return}
 __Xw=25;__Zw=29.5;let top=__F+42;r.traverse(o=>{if(o.isMesh){o.receiveShadow=true;let m=o.material;m.color&&m.color.set(0xe8cba8)}});__Z.m.add(r);
 let wd=Lh(5183018,10,1),wd2=Lh(3809828,4,4),hh=17,Wx=__Xw*2,Wz=__Zw*2,Hh=top-(__F+hh);
 [["n",-1],["s",1]].forEach(a=>{__box(a[0],Wx,hh,.9,0,__F+hh/2,a[1]*(__Zw-.45),wd);__box(a[0],Wx,1,1.3,0,__F+hh+.5,a[1]*(__Zw-.65),wd2);__box(a[0],Wx,1.8,1.1,0,__F+.9,a[1]*(__Zw-.55),wd2);__box(a[0],Wx,1.4,1.6,0,top-.7,a[1]*(__Zw-.8),wd2)});
 [["w",-1],["e",1]].forEach(a=>{__box(a[0],.9,hh,Wz,a[1]*(__Xw-.45),__F+hh/2,0,wd);__box(a[0],1.3,1,Wz,a[1]*(__Xw-.65),__F+hh+.5,0,wd2);__box(a[0],1.1,1.8,Wz,a[1]*(__Xw-.55),__F+.9,0,wd2);__box(a[0],1.6,1.4,Wz,a[1]*(__Xw-.8),top-.7,0,wd2)});
 let bm=new qn({map:__tx("tx_brick",1),normalMap:__tx("tx_brickn"),roughnessMap:__tx("tx_brickr"),color:0x8f7a6c,roughness:1,envMapIntensity:.3});
 let pw=(z,w,h,x,y,zz,ry,m,rep,rx)=>{let g=new Ls(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/rep,u.getY(i)*h/rep);let p=new Ot(g,m);p.position.set(x,y,zz);p.rotation.y=ry;rx&&(p.rotation.x=rx);p.receiveShadow=true;__Z[z].add(p);return p};
 let cy=__F+hh+Hh/2;pw("n",Wx,Hh,0,cy,-__Zw+.12,0,bm,18);pw("s",Wx,Hh,0,cy,__Zw-.12,Math.PI,bm,18);pw("w",Wz,Hh,-__Xw+.12,cy,0,Math.PI/2,bm,18);pw("e",Wz,Hh,__Xw-.12,cy,0,-Math.PI/2,bm,18);
 pw("m",Wx,Wz,0,top-.05,0,0,new qn({map:__tx("tx_wood",1),normalMap:__tx("tx_woodn"),color:0x7a5a46,roughness:.7}),24,Math.PI/2);
 let mar=new qn({map:__tx("tx_marble",1),roughness:.35,metalness:0}),plinth=(z,w,h,x,zz)=>{let p=new Ot(new Bi(w,h,w),mar);p.position.set(x,__F+h/2,zz);p.receiveShadow=p.castShadow=true;__Z[z].add(p);return p};
 // WEST wall: moonlit window (visible from White's side), bookcase, vases on the sill
 let sl=__window(top,-16);
 [["vase2",-4,4.2],["cvase",0,3.4],["vase3",4,3.6]].forEach(a=>{let v=__inst(a[0],{h:a[2],x:sl.x+.5,z:sl.z+a[1],y:sl.y,mt:1});v&&__Z.w.add(v)});
 __wall("bookcase","w",4,{h:22});__wall("frame","w",4,{w:6.5,y:__F+25,off:-1.2,mt:1});
 // NORTH wall (what White sees): Victorian painting centred, bust plinth beneath, bookcases either side
 __wall("painting","n",0,{w:13,y:__F+23,off:-1.2,mt:1});__wall("bookcase","n",-12.9,{h:21});__wall("bookcase","n",12.9,{h:21});
 plinth("n",6,10,0,-__Zw+1.4+3);let bu=__inst("bust",{h:8,x:0,z:-__Zw+1.4+3,y:__F+10,mt:1});bu&&__Z.n.add(bu);
 // SOUTH wall (Black's view): fireplace with mirror, bookcase, gothic statue on plinth
 let f=__wall(["fplw","fplb"],"s",0,{u:1,s:__S*.62}),fd=f?f.userData.d:7;
 __wall("frame","s",0,{w:6.5,y:__F+31,off:-1.2,mt:1});__wall("bookcase","s",16.2,{h:18});
 let gs=__wall("gothic","s",-15.8,{h:14,y:__F+3,mt:1});if(gs)plinth("s",13,3,gs.position.x,gs.position.z);
 // EAST wall: library table with props, frames above, bookcase
 __wall("bookcase2","e",-12.8,{h:18,mt:0});
 let lt=__wall("libtable","e",9.65,{h:8.6});
 if(lt){let ty=8.6,q=(n,x,z,o)=>{let g=__inst(n,Object.assign({x:x,z:z,y:ty,mt:1},o));g&&lt.add(g);return g};
  q("gramo",-9,0,{h:7.8,ry:.3,mt:0});let cd=q("candle",-3.5,0,{h:4.2,mt:0});let ik=q("ink",0,1.8,{h:1.8});q("horse",5.8,.5,{h:4.2,ry:-.5});q("globe",10,0,{h:7.5,ry:.5,mt:0});
  if(cd){lt.updateMatrixWorld(true);__candle(cd)}if(ik){lt.updateMatrixWorld(true);__jarFlame(ik)}}
 __wall("frame","e",3,{w:6.5,y:__F+22,off:-1.2,mt:1});__wall("frame","e",16.3,{w:6.5,y:__F+22,off:-1.2,mt:1});
 [[-11.2,0],[11.2,Math.PI]].forEach(a=>{let c=__inst("chairs",{h:12,x:0,z:a[0],ry:a[1]});c&&__Z.m.add(c)});
 let ch=__inst("chandelier",{w:9,x:0,z:0,y:top-11.4});ch&&__Z.m.add(ch);window.__chand=[ch,__box("m",.3,11,.3,0,top-5.5,0,new qn({color:0x8a6a30,metalness:1,roughness:.4}))];
 __hemi=Xt.children.find(c=>c.isHemisphereLight);if(__hemi){__hemi.color.set(0x92a6d8);__hemi.groundColor.set(0x3a2412);__hemi.intensity=1.3}
 __light(0xffb878,200,120,0,top-9,0,0);__fire=__light(0xff8a3c,90,60,0,__F+10,__Zw-14,0);__light(0xffa868,50,80,-12,__F+24,-12,1);__light(0xffa868,50,80,12,__F+24,12,2);__light(0xffb070,40,80,12,__F+24,-12,3);
 let mx=tn.capabilities.getMaxAnisotropy();Object.values(__Z).forEach(z=>z.traverse(o=>{if(o.isMesh){let m=o.material;m&&(m.envMapIntensity=m.envMapIntensity==1?.7:m.envMapIntensity,["map","normalMap","roughnessMap","metalnessMap","emissiveMap"].forEach(k=>m[k]&&(m[k].anisotropy=Math.min(mx,8))));o.matrixAutoUpdate=false;o.updateMatrix()}}));
 for(let k in __Z){let z=__Z[k],b=new Sn().setFromObject(z);z.userData.s=[(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,(b.min.z+b.max.z)/2,b.min.distanceTo(b.max)/2]}
 Xt.fog=new ta(1315086,45,130);Xt.background=new Qe(1315086);
 Xt.traverse(o=>{let m=o.isMesh&&o.material;if(m&&!m.isShaderMaterial&&!m.isMeshBasicMaterial&&(m.transmission>0||m.transparent&&m.opacity<1)&&o.parent&&o.parent!=Xt)m.depthWrite=false});
 if(window.__oldFloor)__oldFloor.visible=false;
 window.KMEngine&&KMEngine.prepare({zones:__Z,root:Xt});__hurricane();__flm.forEach(o=>{o.matrixAutoUpdate=true;o.frustumCulled=false});__ok=1;kh()}
var __pl=new Float32Array(24);
function __cull(c){if(window.KMEngine&&KMEngine.cullGroups(__Z,c))return;c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();let P=c.projectionMatrix.elements,V=c.matrixWorldInverse.elements,m=[];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=P[k*4+j]*V[i*4+k];m[i*4+j]=s}
 let R=j=>[m[j],m[4+j],m[8+j],m[12+j]],r0=R(0),r1=R(1),r2=R(2),r3=R(3),pl=[];
 for(let a of[r0,r1,r2])for(let sg of[1,-1]){let p=[r3[0]+sg*a[0],r3[1]+sg*a[1],r3[2]+sg*a[2],r3[3]+sg*a[3]],l=Math.hypot(p[0],p[1],p[2])||1;pl.push(p.map(v=>v/l))}
 for(let k in __Z){let z=__Z[k],s=z.userData.s;if(!s)continue;let vis=true;for(let p of pl)if(p[0]*s[0]+p[1]*s[1]+p[2]*s[2]+p[3]<-s[3]){vis=false;break}z.visible=vis}}
/* ===== v21 GRAPHICS PRESETS =====
   Every step changes (almost) every quality axis a little, so each preset up is a gradual improvement.
   LIGHT SOURCES and their BRIGHTNESS are identical on every preset. Only how well light is rendered changes:
   rs   render scale (x of 2x pixel ratio)     ibl  environment-lighting strength: reflections + image-based bounce light
   rf   roughness floor: glossy-reflection sharpness (higher = blurrier)               maps  detail maps stripped (3 normal+AO+rough, 2 AO+rough, 1 AO)
   cc   clearcoat strength    shS key-light shadow map    shT shadow filter (0 hard,1 PCF,2 soft)    shR filter radius
   cast shadow-caster reach (0 pieces, 1 +near board, 2 +mid room, 3 all)    moon window-light shadow map (0 off)    beams light shafts
   gi   flat ambient bounce-light fill that stands in for the environment lighting that lower presets do not have (brightness-matched)
   xt   exposure trim (brightness match) */
var __KMG=(function(){
const G={
 vlow :{rs:.64,rf:.9,maps:2,cc:0  ,shS:512 ,shT:1,shR:2.5  ,cast:0,moon:0   ,beams:1},
 low  :{rs:.68,rf:.8,maps:1,cc:0,shS:768 ,shT:1,shR:2  ,cast:1,moon:0   ,beams:2},
 med  :{rs:.80,rf:.45,maps:0,cc:.15,shS:1024,shT:1,shR:1.5,cast:2,moon:512 ,beams:2},
 high :{rs:.90,rf:.1,maps:0,cc:.75,shS:1536,shT:1,shR:1.2  ,cast:3,moon:768 ,beams:3},
 ultra:{rs:1  ,rf:0  ,maps:0,cc:1  ,shS:0   ,shT:1,shR:1,cast:3,moon:-1  ,beams:3}};
const REACH=[-1,12,22,1e9],ENV_I=.5,MOON_I=1.25; /* v20 Ultra look, identical on every preset */
let env0=null,cur="med",last="",wt=0,warmed=0,dr={lo:.78,ok:0};
function key(){let q=nt.q;if(G[q])return q;let sh=nt.shadow|0;return sh>=3?"ultra":sh>=2?"high":sh>=1?"med":"low"}
function apply(full){
 const k=key(),g=G[k];cur=k;const sc=Xt;
 if(full)sc.environmentIntensity=ENV_I;
 const st=g.shT;let ch=false;if(tn.shadowMap.type!==st){tn.shadowMap.type=st;ch=true}
 const pcs=new Set();xs.traverse(o=>pcs.add(o));
 const strip=n=>g.maps>=3||(g.maps===2&&n!=="normalMap")||(g.maps===1&&n==="aoMap"),R=REACH[g.cast];
 sc.traverse(o=>{
  if(o.isMesh){if(o.userData.kmCS===undefined)o.userData.kmCS=!!o.castShadow;
   const e=o.matrixWorld.elements,c=!!o.userData.kmCS&&(pcs.has(o)||Math.hypot(e[12],e[14])<=R);if(o.castShadow!==c)o.castShadow=c}
  const m=o.isMesh&&o.material;if(!m)return;
  (Array.isArray(m)?m:[m]).forEach(mm=>{if(!mm||mm.isShaderMaterial||mm.isMeshBasicMaterial)return;const U=mm.userData;
   if(ch)mm.needsUpdate=true;if(U.kmK===k)return;U.kmK=k;
   if(!U.kmM)U.kmM={normalMap:mm.normalMap,aoMap:mm.aoMap,roughnessMap:mm.roughnessMap,rough:mm.roughness};
   for(const n of["normalMap","aoMap","roughnessMap"]){const w=strip(n)?null:U.kmM[n];if(mm[n]!==w){mm[n]=w;mm.needsUpdate=true}}
   if(mm.roughness!==undefined&&U.kmM.rough!==undefined){const v=Math.max(U.kmM.rough,g.rf);if(mm.roughness!==v)mm.roughness=v}
   if(mm.isMeshPhysicalMaterial){if(U.kmCC===undefined)U.kmCC=mm.clearcoat;const v=U.kmCC*g.cc;if(mm.clearcoat!==v){mm.clearcoat=v;mm.needsUpdate=true}}})});
 const ssz=g.shS||(LT?2048:4096);
 if(nt.shadow>0){if(Ci.shadow.mapSize.x!==ssz){Ci.shadow.mapSize.set(ssz,ssz);Ci.shadow.map&&(Ci.shadow.map.dispose(),Ci.shadow.map=null)}Ci.shadow.radius=g.shR}
 if(__ok){
  if(__moon){if(full)__moon.intensity=MOON_I;const mo=g.moon<0?(LT?1024:2048):g.moon,c=mo>0&&nt.shadow>0,ms=mo||1024;
   if(__moon.castShadow!==c||(c&&__moon.shadow.mapSize.x!==ms)){__moon.castShadow=c;__moon.shadow.mapSize.set(ms,ms);__moon.shadow.map&&(__moon.shadow.map.dispose(),__moon.shadow.map=null)}
   __moon.shadow.radius=g.shR}
  __beams.forEach((b,i)=>b.visible=i<g.beams);
  if(last!==k){last=k;warm()}}
 return k}
/* OPTIMISATION (preset-independent): a light whose intensity is exactly 0 is skipped in the shader. The two cinematic spot lights
   are the only such lights; they switch back on the instant they get intensity, and both shader variants are pre-compiled so there is no hitch. */
function warm(){clearTimeout(wt);warmed=0;wt=setTimeout(()=>{try{if(!__ok)return;const z=[$s,$r].filter(l=>l&&l.intensity<=.001);if(z.length){const v=z.map(l=>l.visible);z.forEach(l=>l.visible=false);tn.compile(Xt,It);z.forEach((l,i)=>l.visible=v[i])}warmed=1}catch(e){console.warn("warm",e)}},2500)}
function prune(){if(!warmed)return;for(const l of[$s,$r]){if(!l)continue;const U=l.userData;if(l.intensity>.001){U.kmZ=0;if(!l.visible)l.visible=true}else if(l.visible&&(U.kmZ=(U.kmZ|0)+1)>300)l.visible=false}}
/* OPTIMISATION (preset-independent): dynamic resolution inside the preset (hysteresis, quick to fall, slow to rise) */
function dyn(a){if(+nt.dres===0){if((window.__dr||1)!==1){window.__dr=1;let p=rc_pr();tn.setPixelRatio(p);u0()}return}
 let d=window.__dr||1,n=d,c=+nt.fps,tg=Math.max(c>0?1000/c:0,16.7);
 if(a>tg*1.18)n=Math.max(dr.lo,d*(a>tg*1.8?.82:.93)),dr.ok=0;
 else if(a<tg*1.07){if(++dr.ok>=4){n=Math.min(1,d*1.04);dr.ok=0}}else dr.ok=0;
 if(Math.abs(n-d)>.012&&performance.now()-(window.__drT||0)>450){window.__drT=performance.now();window.__dr=n;__gv.c=2;let p=rc_pr();Math.abs(p-tn.getPixelRatio())>.02&&(tn.setPixelRatio(p),u0())}}
return{G,key,apply,dyn,prune,rs:()=>G[key()].rs,get cur(){return cur}}})();window.__KMG=__KMG;window.__kmNoLod=m=>{for(let p=m;p;p=p.parent){if(p===xs||/chess ?board|^board/i.test(p.name||""))return true}return false};
function __gfx(){let t={vlow:0,low:0,med:1,high:2,ultra:3}[nt.q];if(t==null)t=nt.shadow>=3?3:nt.shadow>=2?2:nt.shadow>=1?1:0;__T=t;
 __KMG.apply(true);
 __P.forEach(o=>o.visible=true);__LT.forEach(l=>l.visible=true);
 Zg.intensity=.06;__post(t==3||t==2&&!!nt.bloom),(()=>{let c=document.getElementById("bloom");c&&(c.disabled=t<2,c.checked=!!nt.bloom,c.parentNode&&(c.parentNode.style.opacity=c.disabled?".45":""))})(),window.KMEngine&&KMEngine.setTier(nt.q,t,Object.values(typeof __Z!="undefined"&&__Z||{})),rc_vlowApply(t)}
var __kmN=0;
// ---- Ultra post: bloom + SSAO + ACES in composite
function __post(on){if(!on){if(__PP&&__PP.on){__PP.on=0}return}if(!__PP)__PP=__ppInit();__PP&&(__PP.on=1)}
function __ppInit(){try{let Q=(fs_,u,u2)=>new ki({uniforms:u,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:fs_,depthTest:false,depthWrite:false,toneMapped:false}),
 V2=()=>new Te(0,0),
 bright=Q("varying vec2 vUv;uniform sampler2D t;uniform float k;void main(){vec3 c=texture2D(t,vUv).rgb*k;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.35,2.8,l),1.);}",{t:{value:null},k:{value:1}}),
 blur=Q("varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vUv).rgb*.227;s+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;s+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(s,1.);}",{t:{value:null},d:{value:V2()}}),
 comp=Q(`varying vec2 vUv;uniform sampler2D t,b,dp;uniform float ex,n,f,ps,asp,bl,ak;uniform vec2 px;
 float lz(vec2 u){float d=texture2D(dp,u).x;return (n*f)/(f-d*(f-n));}
 float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 vec3 rr(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.432951)+.238081;return a/b;}
 void main(){vec3 c=texture2D(t,vUv).rgb;float ao=0.;
 if(ak>.5){float z=lz(vUv);float R=1.6;vec2 ru=vec2(R*ps/z*.5/asp,R*ps/z*.5);float a0=ign(gl_FragCoord.xy)*6.2831;for(int i=0;i<14;i++){float fi=float(i)+.5;float r=sqrt(fi/14.);float a=a0+fi*2.39996;vec2 o=vec2(cos(a),sin(a))*r;float zs=lz(vUv+o*ru);float dz=z-zs;ao+=smoothstep(.04,.3,dz)*(1.-smoothstep(R*.8,R*2.2,dz));}}
 ao=1.-clamp(ao/14.*1.25,0.,.65);c*=mix(1.,ao,.85);c+=texture2D(b,vUv).rgb*bl;
 c*=ex/.6;mat3 I=mat3(vec3(.59719,.076,.0284),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));mat3 O=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));
 c=clamp(O*rr(I*c),0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
 float vg=smoothstep(1.15,.35,length((vUv-.5)*vec2(asp*.8,1.)));c*=mix(.82,1.,vg);c+=(ign(gl_FragCoord.xy+7.)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},dp:{value:null},ex:{value:1},n:{value:.1},f:{value:120},ps:{value:1},asp:{value:1},bl:{value:.26},ak:{value:1},px:{value:V2()}}),
 sc=new ir,cam=new hr(-1,1,1,-1,0,1),qd=new Ot(new Ls(2,2),bright);qd.frustumCulled=false;sc.add(qd);
 return{on:1,sc,cam,qd,bright,blur,comp,w:0,h:0,rt:null,a:null,b:null}}catch(e){console.warn("post init failed",e);return null}}
function __ppSize(P){let v=tn.getDrawingBufferSize(new Te());let w=v.x|0,h=v.y|0;if(w==P.w&&h==P.h)return;P.w=w;P.h=h;["rt","a","b"].forEach(k=>P[k]&&P[k].dispose());
 let dt=new as(w,h);P.rt=new ei(w,h,{type:tn.extensions.has("EXT_color_buffer_float")||tn.extensions.has("EXT_color_buffer_half_float")?1016:1009,format:1023,minFilter:1006,magFilter:1006,depthBuffer:true,depthTexture:dt,samples:LT?0:4});let sw=Math.max(2,w>>2),sh=Math.max(2,h>>2),o={type:1016,format:1023,minFilter:1006,magFilter:1006,depthBuffer:false};P.a=new ei(sw,sh,o);P.b=new ei(sw,sh,o)}
function __pp(P,sc,cam){__ppSize(P);let r=tn,q=P.qd;r.setRenderTarget(P.rt);r.clear();r.render(sc,cam);if(__T<3&&!P.rt.samples){let g=r.getContext();g.invalidateFramebuffer(g.FRAMEBUFFER,[g.DEPTH_ATTACHMENT])}
 if(nt.bloom){q.material=P.bright;P.bright.uniforms.t.value=P.rt.texture;P.bright.uniforms.k.value=tn.toneMappingExposure;r.setRenderTarget(P.a);r.render(P.sc,P.cam);
 let sw=P.a.width,sh=P.a.height;q.material=P.blur;for(let i=0;i<2;i++){P.blur.uniforms.t.value=P.a.texture;P.blur.uniforms.d.value.set(1.6/sw,0);r.setRenderTarget(P.b);r.render(P.sc,P.cam);P.blur.uniforms.t.value=P.b.texture;P.blur.uniforms.d.value.set(0,1.6/sh);r.setRenderTarget(P.a);r.render(P.sc,P.cam)}}
 q.material=P.comp;let u=P.comp.uniforms;u.bl.value=nt.bloom?.26:0;u.ak.value=__T==3?1:0;u.t.value=P.rt.texture;u.b.value=P.a.texture;u.dp.value=P.rt.depthTexture;u.ex.value=tn.toneMappingExposure;u.n.value=cam.near;u.f.value=cam.far;u.ps.value=cam.projectionMatrix.elements[5];u.asp.value=cam.aspect;r.setRenderTarget(null);r.render(P.sc,P.cam)}
function __R(r,sc,cam){let T=performance.now()/1e3;
 if(__dv.on){let d=__dv,dt=Math.min(.1,T-(d.t||T));d.t=T;let sp=(d.k.ShiftLeft||d.k.ShiftRight?40:14)*dt*(window.__dvSpeed||1),fw=(d.k.KeyW||d.k.ArrowUp?1:0)-(d.k.KeyS||d.k.ArrowDown?1:0)-d.jz,st=(d.k.KeyD||d.k.ArrowRight?1:0)-(d.k.KeyA||d.k.ArrowLeft?1:0)+d.jx,ud=(d.k.KeyE||d.k.Space?1:0)-(d.k.KeyQ||d.k.KeyC?1:0)+(d.up||0);
  let cy=Math.cos(d.y),sy=Math.sin(d.y);d.v.x+=(-sy*fw+cy*st)*sp;d.v.z+=(-cy*fw-sy*st)*sp;d.v.y+=ud*sp;cam.position.copy(d.v);cam.rotation.order="YXZ";cam.rotation.set(d.p,d.y,0);window.__dvFov&&cam.fov!=window.__dvFov&&(cam.fov=window.__dvFov,cam.updateProjectionMatrix())}else __dv.t=0;
 if(__fire){__fire.intensity=__fire.userData.i*(1+.12*Math.sin(T*9)+.08*Math.sin(T*23.7)+.05*Math.sin(T*3.1))}
 if(__flm.length)__flmUpd(T,cam);
 if(__ok){__cull(cam);window.KMEngine&&KMEngine.frame(sc,cam,r.domElement.clientHeight||800,KMEngine.bias);__KMG.prune();++__kmN%90||__KMG.apply()}
 if(__PP&&__PP.on&&(__T==3||__T==2&&nt.bloom)){try{__pp(__PP,sc,cam)}catch(e){console.warn("post disabled",e);__PP.on=0;r.setRenderTarget(null);r.render(sc,cam)}}else r.render(sc,cam);window.__ksAfter&&window.__ksAfter(r,sc,cam,typeof __Z!=="undefined"?__Z:null,typeof nt!=="undefined"?nt:null,window.__ksK||(window.__ksK={Basic:Pn,V3:Pt}))}
// ---- Dev mode
function __devInit(){let st=document.createElement("style");st.textContent="#dvb{position:absolute;left:8px;bottom:8px;z-index:4;min-height:30px;padding:3px 9px;font:600 11px/1 monospace;letter-spacing:.08em;opacity:.45;border-radius:14px}#dvb:hover,#dvb.on{opacity:1}#dvc{position:absolute;inset:0;z-index:3;display:none;touch-action:none;cursor:grab}#dvu{position:absolute;inset:0;z-index:4;display:none;pointer-events:none}#dvu *{pointer-events:auto}#dvx{position:absolute;right:8px;top:8px;background:var(--g);color:#1a140c}#dvj{position:absolute;left:18px;bottom:18px;width:120px;height:120px;border-radius:50%;background:#ffffff14;border:1px solid #ffffff33;touch-action:none}#dvk{position:absolute;left:40px;top:40px;width:40px;height:40px;border-radius:50%;background:#ffffff55}#dvv{position:absolute;right:12px;bottom:18px;display:flex;flex-direction:column;gap:8px}#dvv button{width:52px;padding:6px}#dvh{position:absolute;left:50%;top:10px;transform:translateX(-50%);font:11px monospace;color:#d8c9a8;background:#0009;padding:4px 10px;border-radius:10px;pointer-events:none}";document.head.appendChild(st);
 let cv=St("cv"),mk=(t,id,c,p)=>{let e=document.createElement(t);e.id=id;c&&(e.className=c);(p||cv).appendChild(e);return e},b=mk("button","dvb"),ca=mk("div","dvc"),ui=mk("div","dvu");b.textContent="DEV";b.setAttribute("aria-label","Dev mode");
 let x=mk("button","dvx","",ui);x.textContent="Exit Dev";let h=mk("div","dvh","",ui);h.textContent="WASD move · Q/E down/up · drag to look · Shift fast · Esc exit";let j=mk("div","dvj","",ui),kn_=mk("div","dvk","",j),vv=mk("div","dvv","",ui);
 let U=mk("button","dvU","",vv),D=mk("button","dvD","",vv);U.textContent="▲";D.textContent="▼";
 let d=__dv,set=on=>{if(on==!!d.on)return;if(on&&!window.__devAuth)return;d.on=on?1:0;b.classList.toggle("on",!!on);ca.style.display=ui.style.display=on?"block":"none";if(on){let dir=It.getWorldDirection(Pt(0,0,0));d.v.copy(It.position);d.y=Math.atan2(-dir.x,-dir.z);d.p=Math.asin(dir.y);d.k={};St("skip")&&0}else{d.k={};d.jx=d.jz=d.up=0;It.rotation.order="XYZ";Yi(1);It.fov=It.aspect<1?58:42;It.updateProjectionMatrix()}};
 b.onclick=()=>set(!d.on);x.onclick=()=>set(0);window.__devMode=set;window.__dv=d;
 addEventListener("keydown",e=>{if(e.code=="F2"||e.code=="Backquote"&&e.shiftKey){set(!d.on);e.preventDefault();return}if(!d.on)return;if(e.code=="Escape"){set(0);return}d.k[e.code]=1;if(/^(Space|Arrow)/.test(e.code))e.preventDefault()});addEventListener("keyup",e=>{d.k[e.code]=0});
 let lk=null;ca.addEventListener("pointerdown",e=>{lk={id:e.pointerId,x:e.clientX,y:e.clientY};ca.setPointerCapture(e.pointerId);ca.style.cursor="grabbing"});ca.addEventListener("pointermove",e=>{if(!lk||e.pointerId!=lk.id)return;d.y-=(e.clientX-lk.x)*.005;d.p=Math.max(-1.5,Math.min(1.5,d.p-(e.clientY-lk.y)*.005));lk.x=e.clientX;lk.y=e.clientY});let up=e=>{lk&&e.pointerId==lk.id&&(lk=null,ca.style.cursor="grab")};ca.addEventListener("pointerup",up);ca.addEventListener("pointercancel",up);
 ca.addEventListener("wheel",e=>{d.v.y-=e.deltaY*.01;e.preventDefault()},{passive:false});
 let jp=null;j.addEventListener("pointerdown",e=>{jp=e.pointerId;j.setPointerCapture(e.pointerId);mvj(e)});j.addEventListener("pointermove",e=>{e.pointerId==jp&&mvj(e)});let jend=e=>{if(e.pointerId==jp){jp=null;d.jx=d.jz=0;kn_.style.transform=""}};j.addEventListener("pointerup",jend);j.addEventListener("pointercancel",jend);
 function mvj(e){let r=j.getBoundingClientRect(),dx=(e.clientX-r.left-60)/50,dy=(e.clientY-r.top-60)/50,l=Math.hypot(dx,dy);l>1&&(dx/=l,dy/=l);d.jx=dx;d.jz=-dy;kn_.style.transform=`translate(${dx*40}px,${dy*40}px)`}
 [[U,1],[D,-1]].forEach(([e,s])=>{e.addEventListener("pointerdown",()=>d.up=s);["pointerup","pointercancel","pointerleave"].forEach(n=>e.addEventListener(n,()=>d.up=0))});
 location.hash=="#dev"&&set(1)}
function __fs(){let go=()=>{try{nt.fsa!==0&&Qg()}catch(e){}};["pointerdown","touchend","keydown"].forEach(n=>addEventListener(n,go,{once:true,passive:true,capture:true}));addEventListener("fullscreenchange",()=>setTimeout(u0,60));addEventListener("webkitfullscreenchange",()=>setTimeout(u0,60));addEventListener("orientationchange",()=>setTimeout(u0,200))}

function __glbB(b){return new Promise(r=>{try{new Za().parse(__b64(b),"",g=>r(g.scene),e=>{console.warn("piece",e);r(null)})}catch(e){console.warn("piece",e);r(null)}})}
function __poly(){let PC=window.__STN_PCS;if(!PC)return;let n=0,iv=setInterval(async()=>{if(++n>240){clearInterval(iv);return}if(typeof Od=="undefined"||!Od)return;clearInterval(iv);
 let T={king:"k",queen:"q",bishop:"b",knight:"n",rook:"r",pawn:"p"},set={};
 for(let k in PC){let[nm,col]=k.split("_"),ty=T[nm],c=col=="light"?"w":"b",sc=await __glbB(PC[k]);if(!sc||!Od.wood[ty+c])continue;
  let rb=new Sn().setFromObject(Od.wood[ty+c]),rh=rb.max.y-rb.min.y,g=new en;g.add(sc);g.updateMatrixWorld(true);let b=new Sn().setFromObject(g),m=b.getCenter(Pt(0,0,0)),h=b.max.y-b.min.y,w=Math.max(b.max.x-b.min.x,b.max.z-b.min.z),s=Math.min(rh/h,.86/w),p=new en,o=new en,th=0;
  if(ty=="n"){let ax=0,az=0,an=0,bx=0,bz=0,bn=0,v=Pt(0,0,0);g.traverse(me=>{if(!me.isMesh)return;let a=me.geometry.attributes.position;for(let i=0;i<a.count;i+=5){v.fromBufferAttribute(a,i).applyMatrix4(me.matrixWorld);if(v.y>b.min.y+.55*h){ax+=v.x;az+=v.z;an++}else if(v.y<b.min.y+.18*h){bx+=v.x;bz+=v.z;bn++}}});
   let dx=ax/an-bx/bn,dz=az/an-bz/bn;th=(c=="w"?Math.PI:0)-Math.atan2(dx,dz)}
  sc.position.set(-m.x,-b.min.y,-m.z);p.add(sc);p.scale.setScalar(s);p.rotation.y=th;o.add(p);let mx=Math.min(8,tn.capabilities.getMaxAnisotropy());
  o.traverse(q=>{if(q.isMesh){q.castShadow=q.receiveShadow=true;let t=q.material;t&&["map","normalMap","roughnessMap","metalnessMap"].forEach(K=>t[K]&&(t[K].anisotropy=mx))}});set[ty+c]=o}
 if(Object.keys(set).length==12){Od.poly=set;nt.theme=="poly"&&(fl(),Li())}else console.warn("carved set incomplete")},250)}

var __lk={y:0,p:0,ty:0,tp:0,idle:0,ap:0,d:null,ri:-1},__lm=new ut(),__lq=new kn(),__qa=new kn(),__qb=new kn();
function __lookApply(){let k=__lk;k.ap=0;let ok=!pi&&!__dv.on&&k.ri===ri;k.ri=ri;
 if(ok){let[dp,dt]=Fd();ok=It.position.distanceToSquared(dp)<.0025&&Math.abs(__lq.setFromRotationMatrix(__lm.lookAt(dp,dt,Pt(0,1,0))).dot(It.quaternion))>.99995}
 k.idle=ok?1:0;
 if(!ok){k.ty=k.tp=0;k.y*=.5;k.p*=.5}else{k.y+=(k.ty-k.y)*.2;k.p+=(k.tp-k.p)*.2}
 if(Math.abs(k.y)<1e-4&&Math.abs(k.p)<1e-4)return;
 __qa.setFromAxisAngle(Pt(0,1,0),k.y);__qb.setFromAxisAngle(Pt(1,0,0),k.p);
 It.quaternion.premultiply(__qa).multiply(__qb);k.ap=1}
function __lookDone(q){__lk.ap&&It.quaternion.copy(q)}
tn.domElement.style.touchAction="none";
tn.domElement.addEventListener("pointerdown",e=>{__lk.d={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener("pointermove",e=>{let d=__lk.d;if(!d||e.pointerId!=d.id||!__lk.idle||__dv.on)return;let dx=e.clientX-d.x,dy=e.clientY-d.y;d.x=e.clientX;d.y=e.clientY;__lk.ty=Math.max(-.26,Math.min(.26,__lk.ty-dx*.003));__lk.tp=Math.max(-.14,Math.min(.14,__lk.tp-dy*.003))});
["pointerup","pointercancel"].forEach(n=>addEventListener(n,e=>{__lk.d&&e.pointerId==__lk.d.id&&(__lk.d=null)}));
function f0(i){requestAnimationFrame(f0);if(window.KMPerf&&(window.__kmBusy=Qa.length>0||Ri>.002,KMPerf.skipFrame(i)))return;{let c=+nt.fps;if(c>0&&c<500){let iv=1000/c,el=i-(window.__lt||0);if(el<iv-1.2)return;window.__lt=el>iv*2.5?i:(window.__lt||0)+iv*Math.max(1,Math.round(el/iv))}}rc_shU();__gov(i);let e=md?Math.min(80,i-md):16;md=i,pd+=(Rh-pd)*.15,gd+=e*pd;for(let n=Qa.length;n--;){let s=Qa[n],r=Math.max(0,Math.min(1,(gd-s.s)/s.d));if(s.f(r)===!0){Qa.splice(n,1);continue}r>=1&&(Qa.splice(n,1),s.o&&s.o())}Ci.intensity=150*$k*(1+.015*Math.sin(i/700)+.01*Math.sin(i/230));let t=It.position.clone(),__q0=It.quaternion.clone();__lookApply();if(window.__chand)for(let o of window.__chand)o&&(o.visible=!pi);pi||!rc_cm()||(It.position.x+=Math.sin(i/2300)*.05,It.position.y+=Math.sin(i/1700)*.03),(!rc_cm()&&nt.cine&&(Ri=0),Ri>.002)&&(It.position.add(Pt(Math.sin(i*.0042)*Math.min(Ri,nt.cine?Ri:.012),Math.sin(i*.0031+1.7)*Math.min(Ri,nt.cine?Ri:.012)*.48,Math.sin(i*.0037+3.1)*Math.min(Ri,nt.cine?Ri:.012)*.34)),Ri*=.88),al.forEach(n=>{n.visible&&(n.material.opacity=.75+.2*Math.sin(i/230))}),__R(tn,Xt,It),window.__grab&&(window.__grabbed=tn.domElement.toDataURL("image/jpeg",.85),window.__grab=0),It.position.copy(t),__lookDone(__q0)}var y1=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1,S1=!!navigator.standalone||matchMedia("(display-mode: standalone)").matches,LT=/Android|iPhone|iPad|Mobi/.test(navigator.userAgent)||navigator.maxTouchPoints>1;{let q=nt.q;(q=="auto"||q=="perf"||q=="bal"||!Jg[q]&&q!="custom")&&jg(q=="perf"?"low":q=="bal"?"high":(()=>{let c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;return window.KMPerf?KMPerf.autoTier(rc_vl(),LT,c,m):rc_vl()?"vlow":LT?(c<=4||m<=3?"low":"med"):(c<=4||m<=4?"med":"high")})())}new ResizeObserver(u0).observe(Ph);kh();fl();hn();Li();window.KMPerf&&KMPerf.attach({R:tn,scene:Xt,camera:It,pieces:xs,view:Ph,ctor:{RT:ei,SM:ki,Scene:ir,Ortho:hr,Mesh:Ot,Plane:Ls,V2:Te},aa:()=>({on:!!nt.aa,q:+nt.aaq}),isPost:()=>!!(__PP&&__PP.on)});requestAnimationFrame(f0);nl();location.hash=="#debug"&&(window.__stn={tap:zd,begin:Vs,acts:Ad,P:Dn,S:nt,cam:It,R:tn,scene:Xt,applyS:kh,get g(){return qe},get M(){return tt},get over(){return on},get thinking(){return qi}});x1();h0();f1();__devInit();__fs();__build();__poly();window.__API={S:nt,save:Sd,setView:function(v){nt.view=v;pi=tt.mode=="local"||v=="top";Yi(0,1);Sd()},setCam:function(m,q){nt.cine=m=="cine"?1:0;nt.straight=nt.cine?0:1;Sd();q||Yi(0,1)}};var __gv={n:0,s:0,l:0,c:0,m:99},__gov=function(t){if(!__gv.l){__gv.l=t;return}let d=t-__gv.l;__gv.l=t;if(d>250||document.hidden||window.KMPerf&&KMPerf.stats.idle){__gv.n=0;__gv.s=0;return}d>3&&d<__gv.m&&(__gv.m=d);__gv.k=(__gv.k|0)+1;if(__gv.k==5&&nt.kmf1===1){+nt.fps===60&&(nt.fps=0);nt.kmf1=2;Sd()}__gv.s+=d;if(++__gv.n>=30){let a=__gv.s/__gv.n;__gv.n=0;__gv.s=0;if(__gv.c>0){__gv.c--;return}window.__KMG&&__KMG.dyn(a)}};p1().then(i=>{ll=i;return $fv()});document.addEventListener("visibilitychange",()=>{document.hidden&&gi&&!on&&tt.mode!="net"&&St("ov").classList.contains("hid")&&Ed()});
/* ===== King’s Mate v19 additions: clock manager, camera toggle, input layer, safeguards, compat ===== */
nt.camMove==null&&(nt.camMove=1);nt.pcp==null&&(nt.pcp=1);nt.pspd==null&&(nt.pspd=1);nt.pspd==null&&(nt.pspd=1);nt.ctl==null&&(nt.ctl="");nt.cbtn==null&&(nt.cbtn="both");nt.pfb==null&&(nt.pfb="auto");
function rc_cm(){return !!nt.cine&&+nt.camMove!==0}
function rc_pf(){return nt.cine?1:(nt.pcp?.8:1)/Math.max(.25,+nt.pspd||1)}
function rc_welcome(){try{let p=JSON.parse(localStorage.getItem("stn_prof")||"null");if(!p)return"";let n=String(p.name||"").trim().slice(0,16);return `<p class=m id=rc-welcome style="color:#e8cf8f;font-size:15px;margin:4px 0 6px">Welcome${n?", "+rc_esc(n):" back"}</p>`}catch(e){return""}}
function rc_ai(ms){return nt.cine?ms:nt.pcp?ms/3:ms*.66}
/* ---- centralized clock: one monotonic tick loop, many independent pause reasons ---- */
function rc_prune(){let n=performance.now();for(let[k,v]of rc_L)v<=n&&rc_L.delete(k)}
function rc_locked(){rc_prune();return rc_L.size>0}
function rc_block(k,ms){if(tt.mode=="net")return;rc_L.set(k,performance.now()+(ms||3000))}
function rc_release(k){rc_L.delete(k)}
function rc_reasons(){let r=[];if(!gi)r.push("no-game");if(on)r.push("game-over");if(cl)r.push("menu");if(mi.w==null)r.push("untimed");rc_prune();for(let k of rc_L.keys())r.push(k);return r}
function rc_tick(){let n=performance.now(),dt=n-rc_last;rc_last=n;rc_stat.ticks++;if(dt<0)dt=0;
 if(tt.mode!="net"&&dt>1500)dt=0;
 let h=document.getElementById("hclk"),lk=rc_locked();h&&h.classList.toggle("lk",lk&&gi&&!on);
 if(!gi||on||cl||mi.w==null||lk)return;
 let t=qe.turn();mi[t]=Math.max(0,mi[t]-dt);
 if(mi[t]<=0){mi[t]=0;Ws(`${Ar[oi(t)]} wins on time`,oi(t),"draw")}
 o0()}
function rc_bbLock(i){if(!rc_cm()||pi||tt.mode=="net")return;let ms=0;
 if(i.captured)ms=430/nt.anim+650;else if(/[kq]/.test(i.flags))ms=800;else if(i.promotion)ms=900;else if(qe.inCheck())ms=900;
 ms&&rc_block("camera",ms)}
/* ---- duplicate-tap / AI / visual-state safeguards ---- */
function rc_dup(sq){let n=performance.now();if(sq===rc_dq.s&&n-rc_dq.t<80){rc_stat.dupTaps++;return true}rc_dq.s=sq;rc_dq.t=n;return false}
function rc_resync(){rc_stat.resyncs++;try{fl();Li()}catch(e){console.warn("resync failed",e)}}
function rc_verify(){if(!gi||Qa.length)return;let want=0,bad=false;
 for(let r of qe.board())for(let p of r)if(p){want++;let g=Dn[p.square];if(!g||g.parent!==xs){bad=true}}
 if(!bad&&Object.keys(Dn).length!==want)bad=true;
 if(bad){console.warn("[royal] visual/logical mismatch, resyncing");rc_resync();return}
 {let set=new Set(Object.values(Dn));for(let c of xs.children)if(!set.has(c)&&Math.abs(c.position.x)<4.05&&Math.abs(c.position.z)<4.05&&c.position.y>-.1){console.warn("[royal] ghost piece on board, resyncing");rc_resync();return}}
 for(let k in Dn){let g=Dn[k],[x,z]=_i(k);if(Math.abs(g.position.x-x)>.02||Math.abs(g.position.z-z)>.02){(rc_stat.log=rc_stat.log||[]).push([k,+g.position.x.toFixed(2),+g.position.z.toFixed(2),x,z,qe.history().length]);g.position.x=x;g.position.z=z;rc_stat.snaps++}}}
setInterval(rc_verify,900);
/* ---- renderer creation, capability detection, pixel budget ---- */
function rc_mkR(C){let err,tries=[{antialias:!(/Android|iPhone|iPad|Mobi/.test(navigator.userAgent)||navigator.maxTouchPoints>1),powerPreference:"high-performance"},{antialias:!1,powerPreference:"default"},{antialias:!1,powerPreference:"low-power"}];
 for(let o of tries){try{return new C(o)}catch(e){err=e}}window.__glFail&&window.__glFail(err);throw err}
function rc_vl(){try{let gl=tn.getContext(),e=gl.getExtension("WEBGL_debug_renderer_info"),r=e?String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";
 if(/swiftshader|llvmpipe|software|basic render|softpipe/i.test(r))return true}catch(x){}
 return (navigator.deviceMemory||4)<=2}
function rc_pr(){let cap=6e6,w=Math.max(1,Ph.clientWidth||innerWidth),h=Math.max(1,Ph.clientHeight||innerHeight),
 r=Math.min(devicePixelRatio||1,2)*nt.scale*(window.__KMG?__KMG.rs():1)*(window.__dr||1);r=Math.min(r,Math.max(1,devicePixelRatio||1));r=Math.min(r,Math.sqrt(cap*(LT?.75:1)/(w*h)));return Math.max(.4,r)}
function rc_vlowApply(t){}
var kmSig=0;var kmQ=[],kmU=new WeakSet,kmN=0;function kmPre(){if(kmQ.length){let t=kmQ.pop();try{tn.initTexture(t)}catch(e){}return}let n=performance.now();if(n<kmN)return;kmN=n+3000;Xt.traverse(o=>{for(let m of[].concat(o.material||[]))for(let v of Object.values(m))v&&v.isTexture&&!v.isRenderTargetTexture&&v.image&&v.image.width&&!kmU.has(v)&&(kmU.add(v),kmQ.push(v))})}function rc_shU(){kmPre();let n=performance.now(),g=xs.children.length;for(let c of xs.children){let p=c.position;g+=c.id*.013+p.x*1.7+p.y*2.3+p.z*3.1+c.rotation.y+c.scale.x*5+(c.visible?7:0)}if(g!==kmSig){kmSig=g;rc_dirty=1}if(Qa.some(q=>!q.c)||rc_dirty){rc_shT=n;rc_dirty=0}
 /* shadow maps only re-render while something moves (not on Ultra, whose presentation is kept untouched) */
 tn.shadowMap.autoUpdate=(typeof __T!="undefined"&&__T>=3)||n-rc_shT<700||n-rc_boot<20000}
new ResizeObserver(()=>{clearTimeout(rc_ht);rc_ht=setTimeout(()=>{let p=rc_pr();Math.abs(p-tn.getPixelRatio())>.02&&(tn.setPixelRatio(p),u0())},200)}).observe(Ph);
tn.domElement.addEventListener("webglcontextlost",()=>rc_toast("Graphics context lost: waiting for the browser to restore it…"));
tn.domElement.addEventListener("webglcontextrestored",()=>{rc_toast("Graphics restored.");rc_dirty=1;kh()});
/* ---- UI helpers ---- */
function rc_esc(s){return String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function rc_toast(m){let d=document.createElement("div");d.className="rc-toast";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
function rc_hint(){if(!document.body.classList.contains("play"))return;let h=document.getElementById("rc-hint");if(!h){h=document.createElement("div");h.id="rc-hint";document.body.appendChild(h)}
 h.textContent={touch:"Tap a piece, then a highlighted square",kb:"WASD / arrows move · Enter or Space select · Esc cancel · Tab cycles squares",pad:"L-stick select · R-stick destination · A / RT confirm · B cancel"}[rc_im]||"";
 h.classList.add("on");clearTimeout(rc_hint.t);rc_hint.t=setTimeout(()=>h.classList.remove("on"),4500)}
function rc_setIM(m){if(rc_im!==m){rc_im=m;document.body.dataset.im=m;rc_hint()}}
function rc_ctlHTML(){let s=(id,l,o)=>`<label>${l}<select id=${id} style="width:100%">${o.map(([a,b])=>`<option value="${b}">${a}`).join("")}</select></label>`;
 return s("ctl","Game controller",[["Ask when detected",""],["On","1"],["Off","0"]])+s("cbtn","Controller confirm button",[["A or RT","both"],["A only","a"],["RT only","rt"],["Disabled","none"]])+s("pfb","Controller layout",[["Standard (auto)","auto"],["Alternate (older PlayStation / Linux)","alt"]])+
 `<div class=m style="text-align:left;line-height:1.55"><b>Controls guide</b><br>Mouse / touch: tap a piece, then a highlighted square.<br>Keyboard: WASD or arrows move the cursor (with a piece selected they jump between its legal squares). Enter or Space select and confirm. Esc or Backspace cancel (Esc again pauses). Tab cycles pieces or legal squares.<br>Controller: left stick moves the cursor, right stick picks a legal destination, A or RT confirms, B cancels, LB / RB jump between pieces, Start pauses.</div>`}
/* ---- one shared selection model for touch, mouse, keyboard and controller ---- */
function rc_vt(){return ai=="w"?1:-1}
function rc_show(){if(!Ih){Ih=!0;if(!si)el=ai=="w"?[4,1]:[4,6]}}
function rc_free(dx,dy){rc_show();let t=rc_vt();el=[Math.max(0,Math.min(7,el[0]+dx*t)),Math.max(0,Math.min(7,el[1]+dy*t))];Li()}
function rc_sqc(s){return[s.charCodeAt(0)-97,s.charCodeAt(1)-49]}
function rc_dest(vx,vy){if(!si||!Ii.length)return false;let pc=qe.get(si);if(!pc||pc.type!="n"){let k=Math.round(Math.atan2(vy,vx)/(Math.PI/4));rc_free(Math.round(Math.cos(k*Math.PI/4)),Math.round(Math.sin(k*Math.PI/4)));return true}rc_show();let t=rc_vt(),bx=vx*t,by=vy*t,bm=Math.hypot(bx,by)||1,
 cs=[...new Set(Ii.map(m=>m.to))].map(rc_sqc),o=cs.some(c=>c[0]==el[0]&&c[1]==el[1])?el:rc_sqc(si),best=null,bs=1e9;
 for(let c of cs){let dx=c[0]-o[0],dy=c[1]-o[1],d=Math.hypot(dx,dy);if(!d)continue;let cos=(dx*bx+dy*by)/(d*bm);if(cos>.5){let sc=d*(2-cos);if(sc<bs){bs=sc;best=c}}}
 if(!best){let bp=-1e9;for(let c of cs){let dx=c[0]-o[0],dy=c[1]-o[1];if(!dx&&!dy)continue;let p=-(dx*bx+dy*by)/bm;if(p>bp){bp=p;best=c}}}
 if(best){el=best;Li()}return true}
function rc_list(){let v=rc_vt(),sq;if(si&&Ii.length)sq=[...new Set(Ii.map(m=>m.to))];else{if(!(tt.mode=="local"||qe.turn()==tt.me))return[];sq=[...new Set(qe.moves({verbose:!0}).map(m=>m.from))]}
 return sq.sort((a,b)=>{let A=rc_sqc(a),B=rc_sqc(b);return (B[1]-A[1])*v*8+(A[0]-B[0])*v});}
function rc_cycle(d){let l=rc_list();if(!l.length)return;rc_show();let cur=Nd(el),i=l.indexOf(cur);i=i<0?(d>0?0:l.length-1):(i+d+l.length)%l.length;el=rc_sqc(l[i]);Li()}
function rc_confirm(){if(!Vb())return;let n=performance.now();if(n-rc_confirm.t<120)return;rc_confirm.t=n;rc_show();zd(Nd(el))}
rc_confirm.t=0;
function rc_cancel(){if(si||Ii.length){si=null;Ii=[];Li();hn();return}if(gi&&!on&&St("ov").classList.contains("hid"))Ed()}
/* ---- keyboard (WASD + arrows, Enter/Space, Esc/Backspace, Tab) ---- */
addEventListener("keydown",e=>{if(typeof __dv!="undefined"&&__dv.on)return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!St("ov").classList.contains("hid")||!gi)return;let k=e.code,key=e.key,d=null;
 if(k=="ArrowLeft"||k=="KeyA")d=[-1,0];else if(k=="ArrowRight"||k=="KeyD")d=[1,0];else if(k=="ArrowUp"||k=="KeyW")d=[0,1];else if(k=="ArrowDown"||k=="KeyS")d=[0,-1];
 if(d){e.preventDefault();rc_setIM("kb");si&&Ii.length?rc_dest(d[0],d[1]):rc_free(d[0],d[1]);return}
 if(key=="Tab"){e.preventDefault();rc_setIM("kb");rc_cycle(e.shiftKey?-1:1);return}
 if(key=="Enter"||k=="Space"||k=="NumpadEnter"){e.preventDefault();if(!e.repeat){rc_setIM("kb");rc_confirm()}return}
 if(key=="Escape"||k=="Backspace"||key=="GoBack"||key=="BrowserBack"){e.preventDefault();if(!e.repeat)rc_cancel()}});
/* ---- mouse hover feedback (one raycast per frame at most) and input-method tracking ---- */
{let pend=null,raf=0,last="";
 addEventListener("pointermove",e=>{if(e.pointerType!="mouse"||e.target.closest&&e.target.closest("button,select,input,#ov,#card"))return;rc_setIM("kb");pend=e;raf||(raf=requestAnimationFrame(()=>{raf=0;let q=pend;pend=null;if(!q||!Vb())return;let s=Jb(q);if(s===last)return;last=s||"";
  if(s){let c=rc_sqc(s);el=c;Ih=!0}else Ih=!1;Li()}))});
 addEventListener("pointerdown",e=>{rc_setIM(e.pointerType=="mouse"?"kb":"touch")},!0)}
/* ---- game controller (Gamepad API) ---- */
var rc_g={raf:0,prev:{},ldir:"",lnx:0,rnx:0,lc:0,rtd:0};
function rc_gpFind(){let l=navigator.getGamepads?navigator.getGamepads():[];for(let p of l)if(p&&p.connected)return p;return null}
function rc_gpSync(){let on=String(nt.ctl)=="1"&&rc_gpFind();if(on){rc_g.raf||(rc_g.raf=requestAnimationFrame(rc_gpPoll))}else if(rc_g.raf){cancelAnimationFrame(rc_g.raf);rc_g.raf=0}}
function rc_gpAsk(p){if(document.getElementById("rc-gp"))return;let d=document.createElement("div");d.id="rc-gp";
 d.innerHTML=`<span>Controller detected: ${rc_esc(p.id.slice(0,44))}. Use controller controls?</span><button data-gp="1">Use controller</button><button data-gp="0">No thanks</button>`;
 d.onclick=e=>{let b=e.target.closest("button");if(!b)return;nt.ctl=b.dataset.gp;Sd();d.remove();rc_gpSync();b.dataset.gp=="1"&&rc_setIM("pad")};document.body.appendChild(d);setTimeout(()=>d.isConnected&&d.remove(),25e3)}
addEventListener("gamepadconnected",e=>{let c=String(nt.ctl);if(c=="1"){rc_toast("Controller connected: "+e.gamepad.id.slice(0,40));rc_gpSync()}else if(c=="")rc_gpAsk(e.gamepad)});
addEventListener("gamepaddisconnected",()=>{rc_toast("Controller disconnected");rc_gpSync();rc_g.prev={}});
St("card").addEventListener("input",e=>{let t=e.target.id;if(t=="ctl")rc_gpSync();if(t=="camMove"||t=="cine"){rc_release("camera");Yi(0,1)}});
function rc_menuOpen(){return !St("ov").classList.contains("hid")||!gi}
function rc_mq(){let root=St("ov").classList.contains("hid")?document.body:St("ov");return[...root.querySelectorAll("button,select,input,.mcard,[tabindex]:not([tabindex='-1'])")].filter(e=>{if(e.disabled||e.type=="hidden"||e.closest("#rc-gp,.rc-toast,#rc-hint")||(e.matches(".mcard")&&e.querySelector("button,select,input")))return false;let r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth&&e.offsetParent&&getComputedStyle(e).visibility!="hidden"})}
function rc_mf(e){document.querySelectorAll(".rc-f").forEach(x=>x.classList.remove("rc-f"));if(e){e.classList.add("rc-f");try{e.focus({preventScroll:!0})}catch(x){}try{e.scrollIntoView({block:"nearest",inline:"nearest"})}catch(x){}}}
function rc_snd(){try{Fn("tick")}catch(x){}}
function rc_menuNav(dx,dy){let l=rc_mq();if(!l.length)return;let cur=document.querySelector(".rc-f");
 if(!cur||!l.includes(cur)){rc_mf(l.find(e=>e.classList.contains("on"))||l[0]);rc_snd();return}
 if(dx&&cur.tagName=="SELECT"){let i=Math.max(0,Math.min(cur.options.length-1,cur.selectedIndex+dx));if(i!=cur.selectedIndex){cur.selectedIndex=i;cur.dispatchEvent(new Event("input",{bubbles:!0}));cur.dispatchEvent(new Event("change",{bubbles:!0}));rc_snd()}return}
 if(dx&&cur.type=="range"){let s=+cur.step||1,v=Math.max(+cur.min,Math.min(+cur.max,+cur.value+dx*s*(+cur.max-+cur.min>20?5:1)));cur.value=v;cur.dispatchEvent(new Event("input",{bubbles:!0}));rc_snd();return}
 let r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,best=null,bs=1e9;
 for(let e of l){if(e===cur)continue;let q=e.getBoundingClientRect(),x=q.left+q.width/2-cx,y=q.top+q.height/2-cy,f=x*dx-y*dy,p=Math.abs(x*dy+y*dx);if(f<=3)continue;let s=f+2.2*p;if(s<bs){bs=s;best=e}}
 if(best){rc_mf(best);rc_snd()}}
function rc_menuAct(){let c=document.querySelector(".rc-f");if(!c||!c.isConnected){rc_menuNav(0,0);return}
 if(c.tagName=="SELECT"){c.showPicker?c.showPicker():c.click()}else if(c.type=="range"){}else c.click()}
function rc_tab(d){let b=[...document.querySelectorAll(".snav button")];if(!b.length)return;let i=b.findIndex(x=>x.classList.contains("on"));b[(i+d+b.length)%b.length].click();rc_mf(b[(i+d+b.length)%b.length])}
function rc_pop(b){b.classList.remove("rc-pop");void b.offsetWidth;b.classList.add("rc-pop");setTimeout(()=>b.classList.remove("rc-pop"),260)}
addEventListener("click",e=>{let b=e.target.closest&&e.target.closest("button,.mcard,select,label,[role=button]");if(!b||b.closest("#rc-gp"))return;rc_pop(b);if(!gi)rc_snd()},!0);
addEventListener("pointerdown",()=>document.querySelectorAll(".rc-f").forEach(x=>x.classList.remove("rc-f")),!0);
function rc_gpPoll(){rc_g.raf=0;let p=rc_gpFind();if(!p||String(nt.ctl)!="1")return;rc_g.raf=requestAnimationFrame(rc_gpPoll);if(document.hidden)return;
 let std=p.mapping=="standard"||nt.pfb!="alt",B=i=>{let b=p.buttons[i];return !!b&&(b.pressed||b.value>.5)},
 lx=p.axes[0]||0,ly=p.axes[1]||0,rx=p.axes[std?2:3]||0,ry=p.axes[std?3:4]||0,
 rt=std?(p.buttons[7]?Math.max(p.buttons[7].value,p.buttons[7].pressed?1:0):0):Math.max(p.axes[5]>0?p.axes[5]:0,p.buttons[7]?p.buttons[7].value:0),
 now=performance.now(),ovOpen=rc_menuOpen(),
 edge=(k,d)=>{let w=rc_g.prev[k];rc_g.prev[k]=d;return d&&!w},DZ=.35;
 if(Math.hypot(lx,ly)>DZ||Math.hypot(rx,ry)>DZ||p.buttons.some(b=>b&&b.pressed))rc_setIM("pad");
 let m=Math.hypot(lx,ly),sx=m>DZ?lx/m:0,sy=m>DZ?-ly/m:0,dx=Math.abs(sx)>.5?Math.sign(sx):0,dy=Math.abs(sy)>.5?Math.sign(sy):0;
 if(Math.abs(sx)>2*Math.abs(sy))dy=0;else if(Math.abs(sy)>2*Math.abs(sx))dx=0;
 B(14)&&(dx=-1,dy=0);B(15)&&(dx=1,dy=0);B(12)&&(dy=1,dx=0);B(13)&&(dy=-1,dx=0);
 let key=dx+","+dy,fire=!1;
 if(!dx&&!dy)rc_g.ldir="";else if(key!=rc_g.ldir){rc_g.ldir=key;rc_g.lnx=now+320;fire=!0}else if(now>=rc_g.lnx){rc_g.lnx=now+Math.round(170-80*Math.min(1,Math.max(0,(m-.5)*2)));fire=!0}
 if(fire){if(ovOpen)rc_menuNav(dx,dy);else rc_free(dx,dy)}
 let rm=Math.hypot(rx,ry);
 if(rm<.55)rc_g.rnx=0;else if(!rc_g.rnx||now>=rc_g.rnx){rc_g.rnx=now+260;!ovOpen&&rc_dest(rx/rm,-ry/rm)}
 let a=edge("A",B(0)),rtd=rc_g.rtd?rt>.35:rt>.6;rc_g.rtd=rtd;let r=edge("RT",rtd),cb=String(nt.cbtn||"both");
 if(((cb=="both"||cb=="a")&&a||(cb=="both"||cb=="rt")&&r)&&now-rc_g.lc>220){rc_g.lc=now;
  if(ovOpen)rc_menuAct();else rc_confirm()}
 if(edge("B",B(1))){if(ovOpen){let b=St("card").querySelector(".back,[data-a=back],[data-a=resume]");b&&b.click()}else rc_cancel()}
 if(edge("S",B(9))){if(ovOpen){let b=St("card").querySelector("[data-a=resume]");b&&b.click()}else gi&&!on&&Ed()}
 let lb=edge("LB",B(4)),rb=edge("RB",B(5));if(!ovOpen){lb&&rc_cycle(-1);rb&&rc_cycle(1)}else if(lb||rb)rc_tab(lb?-1:1)}
rc_gpSync();
/* ---- public hooks ---- */
window.__API.setCamMove=function(v){nt.camMove=v?1:0;rc_release("camera");Sd();Yi(0,1)};
window.__RC={version:"v19",busy:()=>Qa.length,pick:(x,y)=>Jb({clientX:x,clientY:y,pointerId:1}),clock(){return{w:mi.w,b:mi.b,turn:qe.turn(),paused:rc_reasons()}},block:rc_block,release:rc_release,stats:rc_stat,Dn,tickNow:rc_tick,mode(){return{cine:nt.cine,camMove:nt.camMove,pcp:nt.pcp,q:nt.q}},canAct:()=>Vb(),setCursor(s){el=rc_sqc(s);Ih=!0;Li()},cursor:()=>Nd(el),sel:()=>si,dests:()=>Ii.map(m=>m.to),gpPoll:rc_gpPoll,nav:{free:rc_free,dest:rc_dest,cycle:rc_cycle,confirm:rc_confirm,cancel:rc_cancel}};
})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
