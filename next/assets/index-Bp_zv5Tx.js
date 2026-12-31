const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./build-D5USRBRj.js","./reel-CtDuKH08.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,P=1023,F=1026,ee=1027,te=1028,ne=1029,re=1030,ie=1031,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,I=37821,st=36492,ct=36494,L=36495,R=36283,lt=36284,z=36285,ut=36286,dt=2300,ft=2301,pt=2302,mt=2303,ht=2400,gt=2401,_t=2402,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=2e3;function Et(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function en(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nn(){let e=tn(`canvas`);return e.style.display=`block`,e}var B={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in B||(B[t]=!0,V(...e))}function sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},un=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dn=1234567,fn=Math.PI/180,pn=180/Math.PI;function mn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+`-`+un[t&255]+un[t>>8&255]+`-`+un[t>>16&15|64]+un[t>>24&255]+`-`+un[n&63|128]+un[n>>8&255]+`-`+un[n>>16&255]+un[n>>24&255]+un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function hn(e,t){return(e%t+t)%t}function gn(e,t,n){return(1-n)*e+n*t}function _n(e){return 2**Math.floor(Math.log2(e))}function vn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xn={DEG2RAD:fn,RAD2DEG:pn,generateUUID:mn,clamp:U,euclideanModulo:hn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gn,damp:function(e,t,n,r){return gn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(dn=e);let t=dn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fn},radToDeg:function(e){return e*pn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:_n,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:bn,denormalize:yn},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cn.copy(this).projectOnVector(e),this.sub(Cn)}reflect(e){return this.sub(Cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cn=new G,wn=new Sn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tn=new K,En=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tr=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function nr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ir,ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=tn(`canvas`)),ir.width=e.width,ir.height=e.height;let t=ir.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nr(t[e]/255)*255):t[e]=nr(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},or=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cr(r[t].image)):e.push(cr(r[t]))}else e=cr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var lr=0,ur=new G,dr=class e extends ln{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=P,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=mn(),this.name=``,this.source=new sr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ur).x}get height(){return this.source.getSize(ur).y}get depth(){return this.source.getSize(ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dr.DEFAULT_IMAGE=null,dr.DEFAULT_MAPPING=300,dr.DEFAULT_ANISOTROPY=1;var fr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pr=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fr(0,0,e,t),this.scissorTest=!1,this.viewport=new fr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class extends pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_r=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),i=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(br,e,xr)}lookAt(e,t,n){let r=this.elements;return wr.subVectors(e,t),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),Sr.crossVectors(n,wr),Sr.lengthSq()===0&&(Math.abs(n.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),Sr.crossVectors(n,wr)),Sr.normalize(),Cr.crossVectors(wr,Sr),r[0]=Sr.x,r[4]=Cr.x,r[8]=wr.x,r[1]=Sr.y,r[5]=Cr.y,r[9]=wr.y,r[2]=Sr.z,r[6]=Cr.z,r[10]=wr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),s=vr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yr.copy(this);let c=1/a,l=1/o,u=1/s;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=l,yr.elements[5]*=l,yr.elements[6]*=l,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new G,yr=new _r,br=new G(0,0,0),xr=new G(1,1,1),Sr=new G,Cr=new G,wr=new G,Tr=new _r,Er=new Sn,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Er.setFromEuler(this),this.setFromQuaternion(Er,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new G,ii=new Sn,ai=new _r,oi=new G,si=new G,ci=new G,li=new Sn,ui=new G(1,0,0),di=new G(0,1,0),fi=new G(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=!0,vi=!0,yi=class e extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=mn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ei,r=new Sn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _r},normalMatrix:{value:new K}}),this.matrix=new _r,this.matrixWorld=new _r,this.matrixAutoUpdate=_i,this.matrixWorldAutoUpdate=vi,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi=e}};yi.DEFAULT_UP=new G(0,1,0);var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ea=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tr.workingColorSpace){if(e=hn(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return tr.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Ci[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return tr.workingToColorSpace(ta.copy(this),e),Math.round(U(ta.r*255,0,255))*65536+Math.round(U(ta.g*255,0,255))*256+Math.round(U(ta.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tr.workingColorSpace){tr.workingToColorSpace(ta.copy(this),t);let n=ta.r,r=ta.g,i=ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tr.workingColorSpace){return tr.workingToColorSpace(ta.copy(this),t),e.r=ta.r,e.g=ta.g,e.b=ta.b,e}getStyle(e=yt){tr.workingToColorSpace(ta.copy(this),e);let t=ta.r,n=ta.g,r=ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=gn(wi.h,Ti.h,t),r=gn(wi.s,Ti.s,t),i=gn(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ta=new ea;ea.NAMES=Ci;var na=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new ea(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new G,aa=new G,oa=new G,sa=new G,ca=new G,la=new G,ua=new G,da=new G,fa=new G,pa=new G,ma=new fr,ha=new fr,ga=new fr,_a=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ia.subVectors(e,t),r.cross(ia);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ia.subVectors(r,t),aa.subVectors(n,t),oa.subVectors(e,t);let a=ia.dot(ia),o=ia.dot(aa),s=ia.dot(oa),c=aa.dot(aa),l=aa.dot(oa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)!==null&&sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sa.x),s.addScaledVector(a,sa.y),s.addScaledVector(o,sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ma.setScalar(0),ha.setScalar(0),ga.setScalar(0),ma.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ma,i.x),a.addScaledVector(ha,i.y),a.addScaledVector(ga,i.z),a}static isFrontFacing(e,t,n,r){return ia.subVectors(n,t),aa.subVectors(e,t),ia.cross(aa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),ia.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ca.subVectors(r,n),la.subVectors(i,n),da.subVectors(e,n);let s=ca.dot(da),c=la.dot(da);if(s<=0&&c<=0)return t.copy(n);fa.subVectors(e,r);let l=ca.dot(fa),u=la.dot(fa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ca,a);pa.subVectors(e,i);let f=ca.dot(pa),p=la.dot(pa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ua.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ua,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ca,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},va=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ba.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ba.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ba.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ba):ba.fromBufferAttribute(r,t),ba.applyMatrix4(e.matrixWorld),this.expandByPoint(ba);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ba),ba.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),no.subVectors(this.max,to),Sa.subVectors(e.a,to),Ca.subVectors(e.b,to),wa.subVectors(e.c,to),!oo(ao,Sa,Ca,wa,no)))return!1;Ta.subVectors(Ca,Sa),Ea.subVectors(wa,Ca),eo.subVectors(Sa,wa);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-eo.z,eo.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,eo.z,0,-eo.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-eo.y,eo.x,0];return oo(t,Sa,Ca,wa,no)?(ro.crossVectors(Ta,Ea),t=[ro.x,ro.y,ro.z],oo(t,Sa,Ca,wa,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ba).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ba).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new G,new G,new G,new G,new G,new G,new G,new G],ba=new G,xa=new va,Sa=new G,Ca=new G,wa=new G,Ta=new G,Ea=new G,eo=new G,to=new G,no=new G,ro=new G,io=new G,ao=[1,0,0,0,1,0,0,0,1];function oo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){io.fromArray(e,a);let o=i.x*Math.abs(io.x)+i.y*Math.abs(io.y)+i.z*Math.abs(io.z),s=t.dot(io),c=n.dot(io),l=r.dot(io);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var so=new G,co=new W,lo=0,uo=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:vn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.round(e*t)}},fo=class extends uo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},po=class extends uo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mo=class extends uo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ho=new va,go=new G,_o=new G,vo=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ho.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(go,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(_o)),this.expandByPoint(go.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yo=0,bo=new _r,xo=new yi,So=new G,Co=new va,wo=new va,To=new G,Eo=new G,es=new G,ts=class e extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=mn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Et(e)?po:fo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bo.makeRotationFromQuaternion(e),this.applyMatrix4(bo),this}rotateX(e){return bo.makeRotationX(e),this.applyMatrix4(bo),this}rotateY(e){return bo.makeRotationY(e),this.applyMatrix4(bo),this}rotateZ(e){return bo.makeRotationZ(e),this.applyMatrix4(bo),this}translate(e,t,n){return bo.makeTranslation(e,t,n),this.applyMatrix4(bo),this}scale(e,t,n){return bo.makeScale(e,t,n),this.applyMatrix4(bo),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Co.min),es.addVectors(this.boundingBox.max,Co.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(es)):(this.boundingBox.expandByPoint(Co.min),this.boundingBox.expandByPoint(Co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(Co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(Co.min,wo.min),es.addVectors(Co.max,wo.max),Co.expandByPoint(Eo),Co.expandByPoint(es)):(Co.expandByPoint(wo.min),Co.expandByPoint(wo.max))}Co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)To.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(To));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)To.fromBufferAttribute(a,t),o&&(So.fromBufferAttribute(e,t),To.add(So)),r=Math.max(r,n.distanceToSquared(To))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new uo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new uo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)To.fromBufferAttribute(e,t),To.normalize(),e.setXYZ(t,To.x,To.y,To.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uo(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ns=new G,rs=new G,is=new K,as=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=mn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ea(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ea().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=new G,ls=new G,us=new G,ds=new G,fs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ls.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(ls);let i=e.distanceTo(t)*.5,a=-this.direction.dot(us),o=ds.dot(this.direction),s=-ds.dot(us),c=ds.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ls).addScaledVector(us,d),f}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),r=cs.dot(cs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ee*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ea(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ms=new _r,hs=new fs,gs=new vo,_s=new G,vs=new G,ys=new G,bs=new G,xs=new G,Ss=new G,Cs=new G,ws=new W,Ts=new W,Es=new W,ec=new fr,tc=new fr,nc=new G,rc=new G,ic=class extends yi{constructor(e=new ts,t=new ps){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){tc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ec.fromBufferAttribute(a[e],t),o?tc.addScaledVector(ec,r):tc.addScaledVector(ec.sub(n),r))}n.add(tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(i),hs.copy(e.ray).recast(e.near),gs.containsPoint(hs.origin)===!1&&(hs.intersectSphere(gs,_s)===null||hs.origin.distanceToSquared(_s)>(e.far-e.near)**2)||(ms.copy(i).invert(),hs.copy(e.ray).applyMatrix4(ms),(n.boundingBox===null||hs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ac(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rc.copy(s),rc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rc);return c<n.near||c>n.far?null:{distance:c,point:rc.clone(),object:e}}function oc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vs),e.getVertexAttribute(`position`,c,ys),e.getVertexAttribute(`position`,l,bs);let u=ac(e,t,n,r,vs,ys,bs,nc);if(u){let t=new G;_a.getBarycoord(nc,vs,ys,bs,t),i&&(e.getVertexAttribute(`uv`,s,ws),e.getVertexAttribute(`uv`,c,Ts),e.getVertexAttribute(`uv`,l,Es),u.uv=new W().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ws),e.getVertexAttribute(`uv1`,c,Ts),e.getVertexAttribute(`uv1`,l,Es),u.uv1=new W().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z)),o&&(e.getVertexAttribute(`normal`,s,xs),e.getVertexAttribute(`normal`,c,Ss),e.getVertexAttribute(`normal`,l,Cs),u.normal=new G().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};_a.getNormal(vs,ys,bs,n.normal),u.face=n,u.barycoord=t}return u}var sc=class extends dr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cc=new vo,lc=new W(.5,.5),uc=new G,dc=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cc)}intersectsSprite(e){return cc.center.set(0,0,0),cc.radius=.7071067811865476+lc.distanceTo(e.center),cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new _r,pc=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dc),n[e].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mc=class extends dr{constructor(e,t,n,r,i=g,a=g,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},hc=class extends dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class extends dr{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=F,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=F){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new mo(c,3)),this.setAttribute(`normal`,new mo(l,3)),this.setAttribute(`uv`,new mo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new mo(u,3)),this.setAttribute(`normal`,new mo(d,3)),this.setAttribute(`uv`,new mo(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class e extends xc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new _r;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wc=class extends Cc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends wc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ec(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var el=new G,tl=new G,nl=new Ec,rl=new Ec,il=new Ec,al=class extends Cc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(tl.subVectors(r[0],r[1]).add(r[0]),c=tl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(el.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=el),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),nl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),rl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),il.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(nl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),rl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),il.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(nl.calc(s),rl.calc(s),il.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ol(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function cl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ll=class extends Cc{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(cl(e,r.x,i.x,a.x,o.x),cl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Cc{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(cl(e,r.x,i.x,a.x,o.x),cl(e,r.y,i.y,a.y,o.y),cl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Cc{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Cc{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Cc{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(sl(e,r.x,i.x,a.x),sl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Cc{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(sl(e,r.x,i.x,a.x),sl(e,r.y,i.y,a.y),sl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Cc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ol(o,s.x,c.x,l.x,u.x),ol(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:al,CubicBezierCurve:ll,CubicBezierCurve3:ul,EllipseCurve:wc,LineCurve:dl,LineCurve3:fl,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:hl}),_l=class extends Cc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new gl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},vl=class extends _l{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new pl(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ll(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new hl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new wc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yl=class extends vl{constructor(e){super(e),this.uuid=mn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new vl().fromJSON(n))}return this}};function bl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=tu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Cl(a,o,n,s,c,l,0),o}function xl(e,t,n,r,i){let a;if(i===Tu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Su(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Su(i/r|0,e[i],e[i+1],a);return a&&mu(a,a.next)&&(Cu(a),a=a.next),a}function Sl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(mu(n,n.next)||pu(n.prev,n,n.next)===0)){if(Cu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Cl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ou(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Tl(e,r,i,a):wl(e))t.push(c.i,e.i,l.i),Cu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=El(Sl(e),t),Cl(e,t,n,r,i,a,2)):o===2&&eu(e,t,n,r,i,a):Cl(Sl(e),t,n,r,i,a,1);break}}}function wl(e){let t=e.prev,n=e,r=e.next;if(pu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&du(i,s,a,c,o,l,m.x,m.y)&&pu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(pu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=cu(p,m,t,n,r),v=cu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&du(s,u,c,d,l,f,y.x,y.y)&&pu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&du(s,u,c,d,l,f,b.x,b.y)&&pu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&du(s,u,c,d,l,f,y.x,y.y)&&pu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&du(s,u,c,d,l,f,b.x,b.y)&&pu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function El(e,t){let n=e;do{let r=n.prev,i=n.next.next;!mu(r,i)&&hu(r,n,n.next,i)&&yu(r,i)&&yu(i,r)&&(t.push(r.i,n.i,i.i),Cu(n),Cu(n.next),n=e=i),n=n.next}while(n!==e);return Sl(n)}function eu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&fu(o,e)){let s=xu(o,e);o=Sl(o,o.next),s=Sl(s,s.next),Cl(o,t,n,r,i,a,0),Cl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function tu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(lu(o))}i.sort(nu);for(let e=0;e<i.length;e++)n=ru(i[e],n);return n}function nu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ru(e,t){let n=iu(e,t);if(!n)return t;let r=xu(n,e);return Sl(r,r.next),Sl(n,n.next)}function iu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(mu(e,n))return n;do{if(mu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&uu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);yu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&au(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function au(e,t){return pu(e.prev,e,t.prev)<0&&pu(t.next,e,e.next)<0}function ou(e,t,n,r){let i=e;do i.z===0&&(i.z=cu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,su(i)}function su(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function cu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function lu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function uu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function du(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&uu(e,t,n,r,i,a,o,s)}function fu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!vu(e,t)&&(yu(e,t)&&yu(t,e)&&bu(e,t)&&(pu(e.prev,e,t.prev)||pu(e,t.prev,t))||mu(e,t)&&pu(e.prev,e,e.next)>0&&pu(t.prev,t,t.next)>0)}function pu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function mu(e,t){return e.x===t.x&&e.y===t.y}function hu(e,t,n,r){let i=_u(pu(e,t,n)),a=_u(pu(e,t,r)),o=_u(pu(n,r,e)),s=_u(pu(n,r,t));return!!(i!==a&&o!==s||i===0&&gu(e,n,t)||a===0&&gu(e,r,t)||o===0&&gu(n,e,r)||s===0&&gu(n,t,r))}function gu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function _u(e){return e>0?1:e<0?-1:0}function vu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&hu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function yu(e,t){return pu(e.prev,e,e.next)<0?pu(e,t,e.next)>=0&&pu(e,e.prev,t)>=0:pu(e,t,e.prev)<0||pu(e,e.next,t)<0}function bu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function xu(e,t){let n=wu(e.i,e.x,e.y),r=wu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Su(e,t,n,r){let i=wu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Cu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function wu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Eu=class{static triangulate(e,t,n=2){return bl(e,t,n)}},ed=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];td(e),nd(n,e);let a=e.length;t.forEach(td);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,nd(n,t[e]);let o=Eu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function td(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function nd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var rd=class e extends ts{constructor(e=new yl([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new mo(r,3)),this.setAttribute(`uv`,new mo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?id:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ed.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ed.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=ed.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=ed.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ad(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gl[i.type]().fromJSON(i)),new e(r,t.options)}},id={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function ad(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var od=class e extends ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mo(p,3)),this.setAttribute(`normal`,new mo(m,3)),this.setAttribute(`uv`,new mo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sd=class e extends ts{constructor(e=new yl([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new mo(r,3)),this.setAttribute(`normal`,new mo(i,3)),this.setAttribute(`uv`,new mo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ed.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ed.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ed.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return cd(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function cd(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ld=class e extends ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new mo(p,3)),this.setAttribute(`normal`,new mo(m,3)),this.setAttribute(`uv`,new mo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ud(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fd(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dd(e){let t={};for(let n=0;n<e.length;n++){let r=ud(e[n]);for(let e in r)t[e]=r[e]}return t}function fd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function md(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tr.workingColorSpace}var hd={clone:ud,merge:dd},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vd=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ud(e.uniforms),this.uniformsGroups=pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ea().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _r().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yd=class extends vd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bd=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xd=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Td=class extends wd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ed=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ef=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tf=class extends wd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=af(n,t,g,y,r);i[p]=nf(x,o,_,b,m)}return i}};function nf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function af(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var of=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sd(t,this.TimeBufferType),this.values=Sd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sd(e.times,Array),values:Sd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cd(e.settings)&&(n.settings={inTangents:Sd(e.settings.inTangents,Array),outTangents:Sd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cd(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cd(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&en(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}of.prototype.ValueTypeName=``,of.prototype.TimeBufferType=Float32Array,of.prototype.ValueBufferType=Float32Array,of.prototype.DefaultInterpolation=ft;var lf=class extends of{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`bool`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=dt,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`color`;var df=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`number`;var ff=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}};pf.prototype.ValueTypeName=`quaternion`,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends of{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`string`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=dt,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`vector`;var gf=new G,_f=new Sn,vf=new G,yf=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _r,this.projectionMatrix=new _r,this.projectionMatrixInverse=new _r,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gf,_f,vf),vf.x===1&&vf.y===1&&vf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gf,_f,vf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gf,_f,vf),vf.x===1&&vf.y===1&&vf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gf,_f,vf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bf=new G,xf=new W,Sf=new W,Cf=class extends yf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pn*2*Math.atan(Math.tan(fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bf.x,bf.y).multiplyScalar(-e/bf.z),bf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bf.x,bf.y).multiplyScalar(-e/bf.z)}getViewSize(e,t){return this.getViewBounds(e,xf,Sf),t.subVectors(Sf,xf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wf=class extends yf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tf=-90,Ef=1,ep=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cf(Tf,Ef,e,t);r.layers=this.layers,this.add(r);let i=new Cf(Tf,Ef,e,t);i.layers=this.layers,this.add(i);let a=new Cf(Tf,Ef,e,t);a.layers=this.layers,this.add(a);let o=new Cf(Tf,Ef,e,t);o.layers=this.layers,this.add(o);let s=new Cf(Tf,Ef,e,t);s.layers=this.layers,this.add(s);let c=new Cf(Tf,Ef,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tp=class extends Cf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},np=RegExp(`[\\[\\]\\.:\\/]`,`g`),rp=`[^\\[\\]\\.:\\/]`,ip=`((?:WC+[\\/:])*)`.replace(`WC`,rp),ap=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rp),op=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rp),sp=RegExp(`^`+ip+`([^\\[\\]:\\/]+)?`+ap+op+`$`),cp=[`material`,`materials`,`bones`,`map`],lp=[`__proto__`,`constructor`,`prototype`],up=class{constructor(e,t,n){let r=n||dp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(np,``)}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lp.includes(r)||lp.includes(n.objectIndex)||lp.includes(i)||lp.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dp.Composite=up,dp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dp.prototype.GetterByBindingType=[dp.prototype._getValue_direct,dp.prototype._getValue_array,dp.prototype._getValue_arrayElement,dp.prototype._getValue_toArray],dp.prototype.SetterByBindingTypeAndVersioning=[[dp.prototype._setValue_direct,dp.prototype._setValue_direct_setNeedsUpdate,dp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_array,dp.prototype._setValue_array_setNeedsUpdate,dp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_arrayElement,dp.prototype._setValue_arrayElement_setNeedsUpdate,dp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_fromArray,dp.prototype._setValue_fromArray_setNeedsUpdate,dp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function fp(e,t,n,r){let i=pp(r);switch(n){case M:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case P:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case I:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16;case R:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case z:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pp(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var gp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},_p=class extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new vd({name:`CubemapFromEquirect`,uniforms:ud(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ic(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new ep(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ep(1,10,null),this._boxMesh=new ic(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yp(e,t,n){return new _p(e,{minFilter:v,generateMipmaps:t,type:E,colorSpace:bt,depthBuffer:n})}function bp(e,t,n){return new vd({name:e,uniforms:t,vertexShader:gp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xp(e){return bp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sp(e){return bp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cp=256,wp=256,Tp=512,Ep=class{constructor(e){this._cubeMapGenerator=new vp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_n(6/i),16),Cp),o=Math.min(2*a,wp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yp(a,!1,!1),n.texture.minFilter=g);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=em());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_n(n),wp),Tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function em(){return bp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ea(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},tm={basic:{uniforms:dd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:gp.meshbasic_vert,fragmentShader:gp.meshbasic_frag},lambert:{uniforms:dd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new ea(0)},envMapIntensity:{value:1}}]),vertexShader:gp.meshlambert_vert,fragmentShader:gp.meshlambert_frag},phong:{uniforms:dd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new ea(0)},specular:{value:new ea(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gp.meshphong_vert,fragmentShader:gp.meshphong_frag},standard:{uniforms:dd([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new ea(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gp.meshphysical_vert,fragmentShader:gp.meshphysical_frag},toon:{uniforms:dd([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new ea(0)}}]),vertexShader:gp.meshtoon_vert,fragmentShader:gp.meshtoon_frag},matcap:{uniforms:dd([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:gp.meshmatcap_vert,fragmentShader:gp.meshmatcap_frag},points:{uniforms:dd([q.points,q.fog]),vertexShader:gp.points_vert,fragmentShader:gp.points_frag},dashed:{uniforms:dd([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gp.linedashed_vert,fragmentShader:gp.linedashed_frag},depth:{uniforms:dd([q.common,q.displacementmap]),vertexShader:gp.depth_vert,fragmentShader:gp.depth_frag},normal:{uniforms:dd([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:gp.meshnormal_vert,fragmentShader:gp.meshnormal_frag},sprite:{uniforms:dd([q.sprite,q.fog]),vertexShader:gp.sprite_vert,fragmentShader:gp.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gp.background_vert,fragmentShader:gp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:gp.backgroundCube_vert,fragmentShader:gp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gp.cube_vert,fragmentShader:gp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gp.equirect_vert,fragmentShader:gp.equirect_frag},distance:{uniforms:dd([q.common,q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gp.distance_vert,fragmentShader:gp.distance_frag},shadow:{uniforms:dd([q.lights,q.fog,{color:{value:new ea(0)},opacity:{value:1}}]),vertexShader:gp.shadow_vert,fragmentShader:gp.shadow_frag}};tm.physical={uniforms:dd([tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new ea(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new ea(0)},specularColor:{value:new ea(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:gp.meshphysical_vert,fragmentShader:gp.meshphysical_frag};var nm={r:0,b:0,g:0},rm=new _r,im=new K;im.set(-1,0,0,0,1,0,0,0,1);function am(e,t,n,r,i,a){let o=new ea(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(nm,md(e)),n.buffers.color.setClear(nm.r,nm.g,nm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ic(new bc(1,1,1),new vd({name:`BackgroundCubeMaterial`,uniforms:ud(tm.backgroundCube.uniforms),vertexShader:tm.backgroundCube.vertexShader,fragmentShader:tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(im),l.material.toneMapped=tr.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ic(new od(2,2),new vd({name:`BackgroundMaterial`,uniforms:ud(tm.background.uniforms),vertexShader:tm.background.vertexShader,fragmentShader:tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tr.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function om(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var um=256,dm=3,fm=20,pm=256,mm=16,hm=3,gm=new G,_m=new ea,vm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_m));let h=new ep(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,_n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yp(e,!1,!1),n=Math.log2(e)-dm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=bm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ym(){return bp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`)}function bm(){return bp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`)}function xm(){return bp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function Sm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new _p(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?po:fo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Em(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function eh(e,t,n){let r=new WeakMap,i=new fr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hr(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function th(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var nh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rh(e,t,n,r,i,a){let o=new mr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ts;u.setAttribute(`position`,new mo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new mo([0,2,0,0,2,0],2));let d=new yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ic(u,d),p=new wf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new mr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _c(t,n),a===!0&&(l.format=ee,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=nh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ih=new dr,ah=new _c(1,1),oh=new vc(1),sh=new hr,ch=new gr,lh=new hc,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function hh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uh[i];if(a===void 0&&(a=new Float32Array(i),uh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _h(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vh(e,t){let n=dh[t];n===void 0&&(n=new Int32Array(t),dh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2fv(this.addr,t),_h(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gh(n,t))return;e.uniform3fv(this.addr,t),_h(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4fv(this.addr,t),_h(n,t)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;mh.set(r),e.uniformMatrix2fv(this.addr,!1,mh),_h(n,r)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;ph.set(r),e.uniformMatrix3fv(this.addr,!1,ph),_h(n,r)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;fh.set(r),e.uniformMatrix4fv(this.addr,!1,fh),_h(n,r)}}function Eh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2iv(this.addr,t),_h(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3iv(this.addr,t),_h(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4iv(this.addr,t),_h(n,t)}}function rg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2uiv(this.addr,t),_h(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3uiv(this.addr,t),_h(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4uiv(this.addr,t),_h(n,t)}}function sg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih,n.setTexture2D(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ch,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh,n.setTextureCube(t||a,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sh,i)}function fg(e){switch(e){case 5126:return yh;case 35664:return bh;case 35665:return xh;case 35666:return Sh;case 35674:return Ch;case 35675:return wh;case 35676:return Th;case 5124:case 35670:return Eh;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return rg;case 36294:return ig;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function pg(e,t){e.uniform1fv(this.addr,t)}function mg(e,t){let n=hh(t,this.size,2);e.uniform2fv(this.addr,n)}function hg(e,t){let n=hh(t,this.size,3);e.uniform3fv(this.addr,n)}function gg(e,t){let n=hh(t,this.size,4);e.uniform4fv(this.addr,n)}function _g(e,t){let n=hh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vg(e,t){let n=hh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yg(e,t){let n=hh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bg(e,t){e.uniform1iv(this.addr,t)}function xg(e,t){e.uniform2iv(this.addr,t)}function Sg(e,t){e.uniform3iv(this.addr,t)}function Cg(e,t){e.uniform4iv(this.addr,t)}function wg(e,t){e.uniform1uiv(this.addr,t)}function Tg(e,t){e.uniform2uiv(this.addr,t)}function Eg(e,t){e.uniform3uiv(this.addr,t)}function e_(e,t){e.uniform4uiv(this.addr,t)}function t_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ch,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sh,a[e])}function a_(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}var o_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fg(t.type)}},s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},c_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l_=/(\w+)(\])?(\[|\.)?/g;function u_(e,t){e.seq.push(t),e.map[t.id]=t}function d_(e,t,n){let r=e.name,i=r.length;for(l_.lastIndex=0;;){let a=l_.exec(r),o=l_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u_(n,l===void 0?new o_(s,e,t):new s_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c_(s),u_(n,e)),n=e}}}var f_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m_=37297,h_=0;function g_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var __=new K;function v_(e){tr._getMatrix(__,tr.workingColorSpace,e);let t=`mat3( ${__.elements.map(e=>e.toFixed(4))} )`;switch(tr.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g_(e.getShaderSource(t),r)}return i}var b_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x_=new G;function S_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w_(e){return e!==``}function T_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function t1(e){return e.replace(e1,n1)}function n1(e,t){let n=gp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t1(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(e){return e.replace(r1,a1)}function a1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var s1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c1={302:`ENVMAP_MODE_REFRACTION`},l1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w_).join(`
`),p=S_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(g+=`
`)):(h=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w_).join(`
`),g=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b_[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gp.colorspace_pars_fragment,function(e,t){let n=v_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tr.getLuminanceCoefficients(x_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x_.x.toFixed(4)}, ${x_.y.toFixed(4)}, ${x_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w_).join(`
`)),o=t1(o),o=T_(o,n),o=E_(o,n),s=t1(s),s=T_(s,n),s=E_(s,n),o=i1(o),s=i1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p_(i,i.VERTEX_SHADER,v),x=p_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y_(i,b,`vertex`),n=y_(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f_(i,m),w=C_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d1=0,f1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p1(e),t.set(e,n)),n}},p1=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function m1(e,t,n,r,i,a){let o=new ti,s=new f1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?lt.length-1:null,envMapSize:ne?lt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tm[t];n=hd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g1),r.length>1&&r.sort(t||_1),i.length>1&&i.sort(t||_1)}}}function y1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v1,e.set(t,[i])):n>=r.length?(i=new v1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new ea};break;case`SpotLight`:n={position:new G,direction:new G,color:new ea,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new ea,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new ea,groundColor:new ea};break;case`RectAreaLight`:n={color:new ea,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function x1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S1=0;function C1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w1(e){let t=new b1,n=x1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new _r,o=new _r;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T1(e){let t=new w1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T1(e),t.set(n,[a])):r>=i.length?(a=new T1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`,n0=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],r0=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],i0=new _r,a0=new G,o0=new G;function s0(e,t,n){let r=new dc,i=new W,a=new W,o=new fr,s=new bd,c=new xd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new ts;h.setAttribute(`position`,new uo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ic(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mr(i.x,i.y,{format:re,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new _c(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=F,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new _p(i.x),d.map.depthTexture=new vc(i.x,w)):(d.map=new mr(i.x,i.y),d.map.depthTexture=new _c(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=F,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a0.setFromMatrixPosition(l.matrixWorld),e.position.copy(a0),o0.copy(e.position),o0.add(n0[t]),e.up.copy(r0[t]),e.lookAt(o0),e.updateMatrixWorld(),n.makeTranslation(-a0.x,-a0.y,-a0.z),i0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(i0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new mr(i.x,i.y,{format:re,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c0(e,t){let n=new function(){let t=!1,n=new fr,r=null,i=new fr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ea(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new fr().fromArray(F),ne=new fr().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ea(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tn(`canvas`)}function D(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:tr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},pe={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=p,s=s!==1003&&s!==1006&&a.mipmaps.length>0?m:p),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=tr.getPrimaries(tr.workingColorSpace),r=o.colorSpace===``?null:tr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=tt(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===ee,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&ve(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=fp(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=fp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=nt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=nt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=tr.getPrimaries(tr.workingColorSpace),r=o.colorSpace===``?null:tr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=tt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(he(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=nt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function et(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ce;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&et(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function u0(e,t){return{convert:function(n,r=``){let i,a=tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vd({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ic(new od(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends ln{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new p0,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new W,T=null,E=null,D=new Cf;D.viewport=new fr;let O=new Cf;O.viewport=new fr;let A=[D,O],j=new tp,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:F,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new mr(d.textureWidth,d.textureHeight,{format:P,type:y,depthTexture:new _c(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new mr(f.framebufferWidth,f.framebufferHeight,{format:P,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,j,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let oe=null,se=new mp;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Cf,o.layers.enable(n),o.viewport=new fr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new yc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},h0=new _r,g0=new K;g0.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,md(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function v0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b0=null;function x0(){return b0===null&&(b0=new sc(y0,16,16,re,E),b0.name=`DFG_LUT`,b0.minFilter=g,b0.magFilter=g,b0.wrapS=d,b0.wrapT=d,b0.generateMipmaps=!1,b0.needsUpdate=!0),b0}var S0=class{constructor(e={}){let{canvas:t=nn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=y}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ae,ie,ne]),g=new Set([y,w,S,k,D,O]),_=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,te=null,re=null;this._outputColorSpace=yt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new fr,fe=new fr,pe=null,me=new ea(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new fr(0,0,ge,_e),Se=new fr(0,0,ge,_e),Ce=!1,we=new dc,Te=new pc,Ee=!1,et=!1,tt=new _r,nt=new G,rt=new fr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,L,R,lt,z,ut,dt,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,Et,en,tn,B;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),H(`WebGLRenderer: `+e.message),e}function an(){ct=new Cm(I),ct.init(),en=new u0(I,ct),L=new cm(I,ct,e,en),R=new c0(I,ct),L.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ee=I.createFramebuffer(),te=I.createFramebuffer(),re=I.createFramebuffer(),lt=new Em(I),z=new h1,ut=new l0(I,ct,R,z,L,en,lt),dt=new Sm(N),ft=new hp(I),tn=new om(I,ft),pt=new wm(I,ft,lt,tn),mt=new th(I,pt,ft,tn,lt),Ct=new eh(I,L,ut),bt=new lm(z),ht=new m1(N,dt,ct,L,tn,bt),gt=new _0(N,z),_t=new y1,vt=new E1(ct),St=new am(N,dt,R,mt,p,s),xt=new s0(N,mt,L),B=new v0(I,lt,L,R),wt=new sm(I,ct,lt),Et=new Tm(I,ct,lt),lt.programs=ht.programs,N.capabilities=L,N.extensions=ct,N.properties=z,N.renderLists=_t,N.shadowMap=xt,N.state=R,N.info=lt}m!==1009&&(M=new rh(m,t.width,t.height,o,r,i));let on=new m0(N,I);this.xr=on,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){on.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),R.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){R.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=h.has(t)}if(e){let e=ce.texture.type,t=g.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,I.clearBufferiv(I.COLOR,0,b))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),M!==null&&M.dispose(),St.dispose(),_t.dispose(),vt.dispose(),ut.dispose(),z.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),tn.dispose(),B.dispose(),ht.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,mn),on.removeEventListener(`sessionend`,U),hn.stop()};function cn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),P=!0}function ln(){rn(`WebGLRenderer: Context Restored.`),P=!1;let e=lt.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;an(),lt.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function un(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=K(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=wt;if(c!==null&&(h=ft.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function fn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Ee===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,W(e,t,r),e.side=0,e.needsUpdate=!0,W(e,t,r),e.side=2):W(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),T=vt.get(n),T.init(t),j.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),et=this.localClippingEnabled,(Ee=bt.init(this.clippingPlanes,et))===!0&&bt.setGlobalState(this.clippingPlanes,t),F!==null&&xt.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),T=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){hn.stop()}function U(){hn.start()}let hn=new mp;hn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){pn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,mn),on.addEventListener(`sessionend`,U),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=M!==null&&(ce===null||n)&&M.begin(N,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ce),T=vt.get(e,j.length),T.init(t),T.state.textureUnits=ut.getTextureUnits(),j.push(T),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,Tt,t.reversedDepth),et=this.localClippingEnabled,Ee=bt.init(this.clippingPlanes,et),C=_t.get(e,A.length),C.init(),A.push(C),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,N.sortObjects)}gn(e,t,0,N.sortObjects),C.finish(),F!==null&&F.updateLights(T.state.lightsArray),N.sortObjects===!0&&C.sort(ye,be),(at=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&St.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&bt.beginShadows();let i=T.state.shadowsArray;if(xt.render(i,e,t),Ee===!0&&bt.endShadows(),(r&&M.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(C,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&St.render(e),_n(C,e,t)}ce!==null&&se===0&&(ut.updateMultisampleRenderTarget(ce),ut.updateRenderTargetMipmap(ce)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),tn.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(T=j[j.length-1],ut.setTextureUnits(T.state.textureUnits),Ee===!0&&bt.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,A.pop(),C=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=mt.update(e),a=e.material;a.visible&&C.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,rt.z,s,t)}}else a.visible&&C.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),Ee===!0&&bt.setGlobalState(N.clippingPlanes,n),r&&R.viewport(de.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new mr(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,L.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tr.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),(he=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),at&&St.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),Ee===!0&&bt.setGlobalState(N.clippingPlanes,r),yn(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(me,he),d!==void 0&&(r.viewport=d),N.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function W(e,t,n){t.isScene!==!0&&(t=it);let r=z.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=ht.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=W(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function K(e,t,n,r,i){t.isScene!==!0&&(t=it),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?N.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:tr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=T.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;bt.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==bt.numPlanes||v.numIntersection!==bt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?Sn(r,t,i,s,h):W(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(R.useProgram(C.program)&&(D=E=w=!0),r.id!==le&&(le=r.id,E=!0),w||ue!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),L.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,y.state.sunShadowMap,ut),y.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,ut),y.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,y.state.spotShadowMap,ut),y.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,y.state.pointShadowMap,ut)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,ut),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,ut),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,ut));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ct.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=x0()),E){if(O.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Tn(k,D),a&&r.fog===!0&&gt.refreshFogUniforms(k,a),gt.refreshMaterialUniforms(k,r,ve,_e,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}f_.upload(I,Cn(v),k,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f_.upload(I,Cn(v),k,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];B.update(n,C),B.bind(n,C)}}return C}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,R.viewport(de),R.scissor(fe),R.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=ee),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(de),R.scissor(fe),R.setScissorTest(pe),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function En(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=L.textureFormatReadable(e.format),t.__typeReadable=L.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(I.READ_FRAMEBUFFER);R.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{R.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(I.READ_FRAMEBUFFER);R.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),R.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,te),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,R.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=tr._getUnpackColorSpace()}},J={fov:60,maxPixelRatio:2,sensors:{smoothStill:.11,smoothFast:.045,waitFirst:3},calibration:{stepDeg:15,maxSpeed:50,targetLooks:12,minTime:20,maxTime:40},object:{side:70,elevation:12,distance:60},music:{tempo:108,lookahead:.1,maxNotes:28,level:1.7,finale:1.35,headroom:.82,echoSteps:3,echoFeedback:.34,voices:[{level:.3,pan:.32,room:.16,echo:.3},{level:.18,pan:0,room:.03,echo:0},{level:.4,pan:-.28,room:.08,echo:.1},{level:.055,pan:0,room:.3,echo:0}],free:{level:.12,room:.3,echo:.35},pulse:.2,gather:.6,keep:.2,under:{note:50,fall:1,tone:.05,strike:.24},lift:[2,4,0],finalePulse:[.4,.6,0],lastNote:5.5,lastLevel:.7,strings:{level:.054,dark:750,bright:2700,room:.4},dawn:4.5,farewell:.9,noiseFade:1.5,hushHum:.25},audioLatency:`interactive`,touch:{minSize:48,slop:6,holdAfter:.5,stray:40,metal:{level:1,levels:[.17,.11,.24,.14,.2],bow:.4,dull:.06,dullLevel:1.1},wave:.2,waveSpeed:45,lean:.5,pieces:[{push:7,turn:.42,rate:6,damp:.42,shake:0,dim:0},{push:6,turn:.24,rate:3.6,damp:1.7,shake:0,dim:0},{push:5,turn:.3,rate:11,damp:1.5,shake:.07,dim:0},{push:.8,turn:.04,rate:3,damp:1.4,shake:0,dim:.5}],ripple:{time:1.1,force:.006}},haptics:{on:!0,ms:[10,25,8,18,25]},signal:{lookDeg:20,stillSpeed:11,meltSpeed:38,revealTime:3,hintAt:[25,55],hintEvery:30,pitch:[-5,30],glimpse:{level:.5,speed:[45,110]},passes:2,passedEvery:12,relaxAt:80},objectScene:{duration:9},color:{sampleHz:8,size:32,region:.42,minFraction:.25,holdTime:2,armAfter:4,drainTime:2.8,fillTime:3.2,axisTime:3.2,returnTimeout:25,ranges:[{hue:[38,72],sat:.36,val:.1,fallback:[.87,.68,.13]},{hue:[180,262],sat:.2,val:.06,fallback:[.14,.31,.66]},{hue:[335,18],sat:.4,val:.08,fallback:[.76,.16,.12]},{hue:[72,176],sat:.18,val:.06,fallback:[.16,.47,.25]}]},prizeAfter:11,hints:{every:40,skipAt:120,first:[15,35],taps:2,gap:3},dark:{luma:.1,lumaOfUsual:.45,detail:.007,wallLuma:.3,closeAfter:.5,openAfter:.25,armAfter:3,holdTime:6,silence:1.4,openTimeout:14},square:{elevation:7,distance:40,sizeDeg:27,foldTime:2.6,rest:2.5,breath:.012,breathStrong:.034,breathBars:[2,1,.5],waitAt:[12,27,47],settle:5,push:.035,weak:.35,freezeBars:1,spread:.5,worldTime:4,returnTime:1.2,flyTime:10,leaveBefore:5.4,pixel:2,core:.2,viewDeg:25.5,hintAfter:7},planes:{hz:4,cols:16,rows:28,tilt:-.36,fromImage:9,count:11,most:14,ease:.8,minSat:.3,minChroma:.07,hueReach:32,minSpan:.05,stir:.014,seedDeg:12}},{clamp:Y,lerp:C0,smoothstep:w0,degToRad:T0,radToDeg:E0}=xn,ev=(e,t)=>1-Math.exp(-e/t);function tv(e,t,n=new G){let r=T0(e),i=T0(t);return n.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i))}var nv=e=>E0(Math.atan2(e.x,-e.z)),rv=e=>E0(Math.asin(Y(e.y,-1,1))),iv=(e,t=new G)=>t.set(0,0,-1).applyQuaternion(e),av=e=>((e+180)%360+360)%360-180;function ov(e,t,n){if(e/t>n){let r=t*n;return{x:(e-r)/2,y:0,w:r,h:t}}let r=e/n;return{x:0,y:(t-r)/2,w:e,h:r}}var sv=navigator.maxTouchPoints>0&&`standalone`in navigator,cv=matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches||sv&&!!navigator.standalone;function lv(e,t,n){let r=e.length,i=[-t,t].flatMap(t=>e.map(e=>new G(e.x,e.y,t).applyMatrix4(n))),a=i[r].clone().sub(i[0]).normalize();return{points:i,normals:[a,...e.map((e,t)=>i[(t+1)%r].clone().sub(i[t]).cross(a).normalize())]}}function uv(e,t){let n=(e,t)=>e.normals.some(n=>{let[r,i,a,o]=[1/0,-1/0,1/0,-1/0];for(let t of e.points){let e=t.dot(n);r=Math.min(r,e),i=Math.max(i,e)}for(let e of t.points){let t=e.dot(n);a=Math.min(a,t),o=Math.max(o,t)}return a>i||r>o});return n(e,t)||n(t,e)}var dv=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fv=`
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.13 + 7.1) * 0.3 + noise(p * 4.31 + 3.7) * 0.15; }
float grain(float t, float px) {
  vec2 c = floor(gl_FragCoord.xy / px);
  float f = floor(t * 14.0);
  return hash(c + vec2(f * 17.0 - floor(f * 17.0 / 911.0) * 911.0, f * 31.0 - floor(f * 31.0 / 773.0) * 773.0)) - 0.5;
}
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }`,pv=`
  vec2 d = q.xy - poke;
  float far = length(d);
  float front = age * 1.5;
  vWave = sin((far - front) * 15.0) * exp(-far * 1.1 - age * 1.5) * smoothstep(front + 0.02, front - 0.22, far) * force;
  q.xy += d / max(far, 0.001) * vWave * 0.035;`,mv=(e,t)=>{if(Math.abs(t-1)<.01)return e*Math.E;let n=Math.sqrt(Math.abs(t*t-1));return e*Math.exp(t/n*(t<1?Math.acos(t):Math.acosh(t)))},hv=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},gv=(e,t)=>{if(t<=0)return e;let n=e.length,r=e.reduce((t,[r,i],a)=>t+r*e[(a+1)%n][1]-e[(a+1)%n][0]*i,0),i=t=>{let[i,a]=e[t%n],[o,s]=e[(t+1)%n],c=(Math.hypot(o-i,s-a)||1)*Math.sign(r||1);return[(s-a)/c,(i-o)/c]};return e.map(([e,r],a)=>{let o=i(a+n-1),s=i(a),c=t/Math.max(.35,1+o[0]*s[0]+o[1]*s[1]);return[e+(o[0]+s[0])*c,r+(o[1]+s[1])*c]})},_v=e=>{let t=1/0;return e.forEach(([n,r],i)=>{let[a,o]=e[(i+1)%e.length],s=Math.hypot(a-n,o-r);s>.5&&(t=Math.min(t,Math.max(...e.map(([e,t])=>Math.abs((e-n)*(o-r)-(t-r)*(a-n))/s))))}),t},vv=e=>{let t=new yl;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},yv=(e,t=bv)=>new rd(e,{depth:t,bevelEnabled:!1,curveSegments:48}).translate(0,0,-t/2),bv=.5,xv=class{group=new bi;parts=[];reveal=0;spin=1;waiting=-1;fold=0;angle=.6;waves=[];v=new G;ray=new fs;tilt=new bi;rod;axis;axisFill;shared={time:{value:0},px:{value:2},reveal:{value:0},base:{value:new ea(.6,.6,.6)},haze:{value:new ea(.6,.6,.6)},grit:{value:0},fold:{value:0}};constructor(){this.group.add(this.tilt),this.tilt.rotation.z=-.36;let e=this.make(new bc(.34,41,.34));e.u.color.value.setRGB(.015,.015,.015),this.axis=e.mesh,this.axisFill=e.u.fill,this.tilt.add(this.axis);let t=.25;this.rod=lv([{x:-.25,y:-20.5},{x:t,y:-20.5},{x:t,y:20.5},{x:-.25,y:20.5}],t,new _r);let n=(e,...t)=>this.part(yv(vv(e)),e,...t);n([[-6.6,-4.6],[6.9,-3.3],[-1.6,7.6]],8.6,1.7,.4,.1,6.1),n([[-7.6,-2.9],[7.6,-2.9],[7.6,2.9],[-7.6,2.9]],-.4,1.5,2.6,.5,-5.5),n([[-1.05,-7.6],[1.05,-7.6],[1.05,7.6],[-1.05,7.6]],-5.6,4.4,4.4,.72,8.9);let r=new yl;r.absarc(0,0,5.1,0,Math.PI,!1),r.closePath();let i=Array.from({length:13},(e,t)=>[5.1*Math.cos(t*Math.PI/12),5.1*Math.sin(t*Math.PI/12)]);this.part(yv(r),i,-13.2,1.3,5.6,.62,-5.3)}make(e,t=0){let n={color:{value:new ea(1,1,1)},fill:{value:0},glow:{value:0},dim:{value:0}};e.computeBoundingBox();let r=e.boundingBox,i=new ic(e,new vd({transparent:!0,uniforms:{...this.shared,...n,shade:{value:t},low:{value:r.min.y},high:{value:r.max.y}},vertexShader:`
varying vec3 vP, vN;
varying float vH;
void main() {
  vP = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vH = w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`
precision highp float;
varying vec3 vP, vN;
varying float vH;
uniform vec3 color, base, haze;
uniform float shade, fill, glow, dim, reveal, time, px, low, high, grit, fold;
${fv}
void main() {
  float tooth = noise(vP.xy * vec2(1.1, 16.0)) * 0.6 + fbm(vP.xy * 2.6) * 0.8;
  float lit = 0.9 + 0.16 * dot(vN, normalize(vec3(-0.35, 0.8, 0.2)));
  vec3 bare = base * (0.93 + shade + tooth * 0.09);
  vec3 paint = color * (0.9 + tooth * 0.13);
  float k = (vP.y - low) / (high - low);
  float edge = k + (fbm(vP.xy * 0.9) - 0.5) * 0.35;
  float wet = 1.0 - smoothstep(fill * 1.5 - 0.27, fill * 1.5 - 0.2, edge);
  vec3 c = mix(bare, paint, wet) * lit;
  c *= 1.0 + glow * 0.1;
  c *= 1.0 - dim;
  float air = 0.14 + 0.24 * (1.0 - smoothstep(-6.0, 26.0, vH));
  c = mix(c, haze, air * (1.0 - 0.45 * wet));
  c = mix(c, vec3(0.015), fold);
  c += grain(time, px) * (0.03 + grit * 0.06);
  float veil = fbm(vP.xy * 0.45 + 11.0 + time * 0.05);
  float a = smoothstep(veil - 0.3, veil + 0.35, reveal * 1.75 - 0.4) * reveal;
  if (a < 0.004) discard;
  gl_FragColor = vec4(c, a);
}`}));return i.renderOrder=10,{mesh:i,u:n}}part(e,t,n,r,i,a,o){let{mesh:s,u:c}=this.make(e,[.02,-.09,.13,-.17][this.parts.length]);this.tilt.add(s),this.parts.push({mesh:s,u:c,y:n,radius:r,phase:i,roll:a,depth:o,out:0,shape:t.map(([e,t])=>new G(e,t,0)),half:Math.max(...t.map(([e,t])=>Math.hypot(e,t))),bend:[0,0,0],speed:[0,0,0],rest:[0,0,0],shake:0,dark:0})}place(e,t){tv(e,t,this.group.position).multiplyScalar(J.object.distance),this.group.rotation.set(0,-e*Math.PI/180,0)}reset(){this.reveal=this.fold=this.ink=0,this.spin=1,this.waiting=-1,this.waves=[];for(let e of this.parts)e.u.fill.value=e.out=e.shake=e.dark=0,e.bend=[0,0,0],e.speed=[0,0,0],e.rest=[0,0,0]}paint(e,t){this.parts[e].u.color.value.setRGB(...t)}setFill(e,t){this.parts[e].u.fill.value=t}get ink(){return this.axisFill.value}set ink(e){this.axisFill.value=e}setTone(e,t){let n=e[0]*.299+e[1]*.587+e[2]*.114,r=this.shared,i=Y(n>.55?n-.13:n+.26,.26,.8),a=ev(t,2.5);r.base.value.lerp(new ea(i,i*.995,i*.975),a),r.haze.value.lerp(new ea(e[0]*.8+.08,e[1]*.8+.085,e[2]*.8+.1),a)}piecePosition(e,t){return this.parts[e].mesh.getWorldPosition(t)}area(e,t,n,r,i=0){let a=this.parts[e],o=[];for(let e of a.shape){let i=this.v.copy(e).applyMatrix4(a.mesh.matrixWorld).project(t);if(i.z>1)return null;o.push([(i.x*.5+.5)*n,(.5-i.y*.5)*r])}return gv(o,Math.max(0,(J.touch.minSize-_v(o))/2)+i)}covers(e,t,n,r,i,a,o=0){let s=this.area(e,r,i,a,o);return!!s&&hv(s,t,n)}hit(e,t,n,r,i){let a=-1,o=1/0;return this.parts.forEach((s,c)=>{if(!this.covers(c,e,t,n,r,i))return;let l=this.v.setFromMatrixPosition(s.mesh.matrixWorld).distanceTo(this.ray.origin.setFromMatrixPosition(n.matrixWorld));l<o&&([a,o]=[c,l])}),a<0?null:this.where(a,e,t,n,r,i)}where(e,t,n,r,i,a){let o=this.parts[e],{ray:s,v:c}=this;s.origin.setFromMatrixPosition(r.matrixWorld),s.direction.set(t/i*2-1,1-n/a*2,.5).unproject(r).sub(s.origin).normalize(),s.applyMatrix4(o.mesh.matrixWorld.clone().invert()),s.at(Math.abs(s.direction.z)>1e-4?-s.origin.z/s.direction.z:0,c);let l=o.shape.map(e=>e.x),u=o.shape.map(e=>e.y),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],h=Y(c.x,d,f),g=Y(c.y,p,m),_=e%2?(h-d)/(f-d):(g-p)/(m-p),v=Math.cos(o.roll),y=Math.sin(o.roll);return{piece:e,x:(h*v-g*y)/o.half,y:(h*y+g*v)/o.half,along:_}}push(e){this.kick(e.piece,e.x,e.y,1);let t=this.parts[e.piece].mesh.position;this.parts.forEach((n,r)=>{if(r===e.piece)return;let i=n.mesh.position.distanceTo(t),a=(n.mesh.position.x-t.x)/i,o=(n.mesh.position.y-t.y)/i;this.waves.push({wait:i/J.touch.waveSpeed,piece:r,x:-a,y:-o})})}lean(e,t){let n=J.touch.pieces[e],r=J.touch.lean;this.parts[e].rest=t?[n.push*r,-t.y*n.turn*r,t.x*n.turn*r]:[0,0,0]}kick(e,t,n,r){let i=this.parts[e],a=J.touch.pieces[e],o=mv(a.rate,a.damp)*r,s=[a.push*o,-n*a.turn*o,t*a.turn*o],c=[a.push,a.turn,a.turn];s.forEach((e,t)=>{let n=Y(1-Math.sign(e)*i.bend[t]/(c[t]*1.2),.1,1);i.speed[t]=r<1?i.speed[t]+e*n:e*n}),i.shake=Math.max(i.shake,a.shake*r),i.dark=Math.max(i.dark,r)}settle(e){for(let t of this.waves)(t.wait-=e)<=0&&this.kick(t.piece,t.x,t.y,J.touch.wave);this.waves=this.waves.filter(e=>e.wait>0);let t=Math.max(1,Math.ceil(e/.008)),n=e/t;this.parts.forEach((r,i)=>{let{rate:a,damp:o}=J.touch.pieces[i];for(let e=0;e<t;e++)for(let e=0;e<3;e++)r.speed[e]+=(a*a*(r.rest[e]-r.bend[e])-2*o*a*r.speed[e])*n,r.bend[e]+=r.speed[e]*n;let s=r.rest[0]>0?J.touch.lean:0;r.shake*=Math.exp(-e/.28),r.dark=Math.max(s,r.dark*Math.exp(-e/.9))})}yieldTo(e,t){let n=this.parts.filter(e=>Math.abs(e.bend[0])>.01||Math.abs(e.bend[1])+Math.abs(e.bend[2])+e.shake>.001);if(!n.length)return;let r=e=>(e.mesh.updateMatrix(),lv(e.shape,.33,e.mesh.matrix)),i=this.parts.map(r);for(let a of n){let n=a.mesh,[o,s,c,l]=[n.position.z,n.rotation.x,n.rotation.y,n.rotation.z],u=t=>{n.position.z=o-a.bend[0]*t,n.rotation.set(s+a.bend[1]*t,c+(a.bend[2]+a.shake*Math.sin(e*71))*t,l+a.shake*Math.sin(e*83)*t)},d=this.parts.indexOf(a),f=e=>{u(e);let t=r(a);return uv(t,this.rod)&&i.every((e,n)=>n===d||uv(t,e))},p=4;if(t===1){let[e,t]=[0,0];for(let n of[.1,.2,.3,.4,.5,.6,.7,.8,.9,1,1.5,2,3,4]){if(!f(n)){t=n;break}e=n}for(let n=0;t&&n<6;n++){let n=(e+t)/2;f(n)?e=n:t=n}t&&(p=e)}u(t*p*Math.tanh(1/Math.max(p,.001))),i[d]=r(a)}}update(e,t,n,r){let i=this.shared;i.time.value=t,i.px.value=n,i.grit.value=r,i.reveal.value=this.reveal,i.fold.value=w0(this.fold,0,.6),this.group.visible=this.reveal>.002&&this.fold<.999,this.angle+=e*.17*this.spin,this.settle(e);let a=w0(this.fold,0,1);this.axis.scale.y=Math.max(.001,1-a),this.parts.forEach((n,r)=>{n.out+=(+(r===this.waiting)-n.out)*ev(e,1.4);let i=this.angle+n.phase,o=Math.sin(t*.9)*.25*n.out,s=(n.radius+n.out*(3.1+o))*(1-a);n.mesh.position.set(Math.cos(i)*s+n.out*1.2*(1-a),C0(n.y,0,a),(Math.sin(i)*s+n.depth+n.out*4*Math.sign(n.depth))*(1-a)),n.mesh.rotation.set(.1*Math.sin(i*.7),.72*Math.sin(i),n.roll*(1-a)+.36*a),n.mesh.scale.setScalar(C0(1,.45,a)),n.u.dim.value=n.dark*J.touch.pieces[r].dim*(1-a),n.u.glow.value=n.out*(.6+.4*Math.sin(t*1.7))}),a<1&&this.yieldTo(t,1-a)}},Sv=s({BAR:()=>16,BLOCK:()=>8,BLUE:()=>1,DAWN:()=>by,GREEN:()=>3,RED:()=>2,RISE:()=>yy,STRINGS:()=>4,THEME_BLOCKS:()=>4,YELLOW:()=>0,answerOf:()=>vy,barOf:()=>my,degree:()=>ey,noteOfSector:()=>_y,pageBar:()=>wy,raise:()=>py}),Cv=2,wv=16,Tv=[0,3,5,7,10],Ev=[0,2,4,7,9];function ey(e,t=!1,n=62){let r=Math.floor(e/5);return n+12*r+(t?Ev:Tv)[e-r*5]}var ty={5:1,7:2,0:-1},ny=(e,t)=>t?e+(ty[e%12]??0):e,ry=[{bars:2,hits:[[0,0],[3,2],[6,3],[10,5],[16,4],[19,3],[22,2],[26,3]]},{bars:2,hits:[[0,5],[2,3],[6,2],[9,3],[14,0],[18,4],[22,3],[25,5]]},{bars:4,hits:[[0,0],[3,3],[6,5],[11,7],[16,6],[22,5],[27,3],[32,2],[35,3],[38,5],[44,4],[48,3],[54,2],[59,0]]}],iy=[{bars:2,hits:[[0,0],[2,3],[4,5],[6,7],[8,5],[10,3],[13,2],[16,1],[18,3],[20,5],[22,6],[24,5],[27,3],[30,2]]},{bars:4,hits:[[0,5],[3,3],[6,7],[8,5],[11,8],[14,7],[16,6],[19,5],[22,3],[26,5],[32,2],[35,5],[38,7],[40,6],[43,5],[46,3],[48,4],[51,3],[54,2],[58,3]]}],ay=[{bars:4,hits:[[0,38,12],[16,38,8],[32,41,12],[48,36,12]]},{bars:4,hits:[[0,38,14],[16,45,8],[32,43,12],[48,36,8],[56,38,6]]},{bars:2,hits:[[0,38,14],[16,41,8],[24,36,6]]}],oy=[{bars:2,hits:[[0,38,3],[6,38,2],[10,50,2],[16,41,3],[22,41,2],[26,36,4]]},{bars:2,hits:[[0,38,5],[7,45,2],[12,38,2],[16,43,5],[23,41,2],[28,36,3]]},{bars:4,hits:[[0,38,3],[6,38,3],[14,41,2],[16,38,6],[32,36,3],[38,36,3],[46,38,2],[48,43,4],[58,41,4]]}],sy=[{bars:4,hits:[[0,[50,57,65],26],[32,[48,55,62],26]]},{bars:4,hits:[[0,[53,57,62],26],[32,[50,55,62],14],[48,[48,57,60],12]]},{bars:4,hits:[[0,[50,57,65],14],[16,[53,60,65],14],[32,[48,55,62],14],[48,[50,57,62],13]]}],cy=[{low:`x.........x.....x.........x.....`,snap:`....x.......x.......x.......x...`,hat:`..o...o...x...o...o...o...x...o.`,tick:`.......o...............x......o.`},{low:`x.....x.........x.....x...x.....`,snap:`....o.......x.......o.......x..o`,hat:`o.x...o.x...o...o.x...o.x.....x.`,tick:`.........x.....o.........x......`},{low:`x.........x.x...x...............`,snap:`....x.......x.......x.....o.x...`,hat:`..x.o.x...x.o.x...x.o.x...x.o...`,tick:`...o...........x...o.......o....`}],ly={low:1,snap:.6,hat:.34,tick:.4},uy=[([e,t,n])=>[t,n,e+12],([e,t,n])=>[n-12,e,t],([e,,t])=>[e,t],([e,t])=>[e,t,e+12],([,e,t])=>[e,t]],dy=[45,50,41,43,36],fy=(e,t)=>e[t%e.length],py=(e,t)=>t?e.map(e=>({...e,notes:e.notes.map(e=>e+t)})):e;function my(e){let{voice:t,bar:n,block:r,major:i=!1,form:a=`full`,vel:o=1}=e;if(a===`one`||a===`two`)return gy(t,a,i,o);if(r%3==2&&n===7&&(t===0||t===2))return[];let s=[1,.72,1.3][r%3],c=(r+Math.floor(r/6))%5,l=[],u=(e,i)=>{let o=n%e.bars*16,c=t===1?1+r%(e.hits.length-1):r%e.hits.length;e.hits.forEach((e,n)=>{e[0]<o||e[0]>=o+16||a===`thin`&&t===0&&n%2||l.push({step:e[0]-o,bright:s,...i(e,n,n===c)})})};if(t===0){let t=fy(e.finale?iy:ry,e.variant),n=Math.floor(r/t.hits.length)%2?-1:1;u(t,([e,t],r,a)=>({notes:[ey(a?t+n:t,i)],len:2,vel:o*(e%8==0?1:.72)}))}else if(t===1)u(fy(e.drive?oy:ay,e.variant),([e,t,n],r,a)=>({notes:[ny(a?dy[c]===t?38:dy[c]:t,i)],len:n,vel:o*(e%16==0?1:.8)}));else if(t===3)u(fy(sy,e.variant),([,e,t],n,r)=>({notes:(r?uy[c](e):e).map(e=>ny(e,i)),len:t,vel:o}));else{let t=fy(cy,e.variant),i=n%2*16;for(let e of[`low`,`snap`,`hat`,`tick`])if(a!==`thin`||e!==`low`&&e!==`snap`)for(let n=0;n<16;n++){let a=e===`tick`?(i+n+r*3)%32:i+n,c=t[e][a];(c===`x`||c===`o`)&&l.push({step:n,notes:[],drum:e,len:1,vel:o*ly[e]*(c===`x`?1:.55),bright:s})}}return l.sort((e,t)=>e.step-t.step)}var hy=[[62,69],[38,45],[],[50,57]];function gy(e,t,n,r){return(t===`one`?[0,8]:[0,4,8,12]).map((i,a)=>{let o=t===`two`&&a%2==1;return e===2?{step:i,notes:[],drum:o?`hat`:`tick`,len:1,vel:r*(o?.34:.4),bright:1}:{step:i,notes:[ny(hy[e][+!!o],n)],len:t===`one`?5:3,vel:r,bright:1}})}var _y=e=>{let t=(e%24+24)%24;return ey(t<=12?t:24-t,!1,50)},vy=e=>e===2?[]:[hy[e][0]],yy=[45,50,55,60,62,67],by=[45,50,57,62,64,66],xy=[{chord:[50,57,62,66],root:38},{chord:[47,54,62,64],root:35},{chord:[50,55,59,66],root:43},{chord:[52,57,62,64],root:45}],Sy=[[[0,0],[6,2],[12,3],[20,5],[32,4],[38,3],[44,2],[64,3],[70,5],[76,6],[84,5],[96,4],[102,3],[108,1]],[[0,5],[6,7],[12,8],[20,7],[32,6],[38,5],[44,3],[64,5],[70,3],[76,2],[84,3],[96,2],[102,3],[108,1]]],Cy=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};function wy(e){let t=Math.floor(e/8),n=e%8,r=t>=4,i=[[],[],[],[],[]],{chord:a,root:o}=xy[n>>1],s=a.length-1,c=t===0?-1:Math.floor(Cy(t,2+(n>>1))*(s+1));n%2==0&&i[4].push({step:0,len:30,vel:r?.4:.55,bright:1,notes:a.map((e,t)=>t===c&&e<60?e+12:e)});let l=Sy[t%2].filter((e,n)=>!r||(n+(t>>1))%2==0),u=l.length>>1;if(l.forEach(([e,a],o)=>{if(e<n*16||e>=(n+1)*16)return;let s=Math.min(1,Math.floor(o/u)),c=Cy(t,s),l=t>0&&o-s*u===Math.floor(c*u);i[0].push({step:e%16,len:6,bright:r?.7:.9,vel:r?.6:.85,notes:[ey(l?a+[-2,-1,1,2][Math.floor(c*997)%4]:a,!0)]})}),t>0||n>=4){let e=r?.35:.55;i[1].push({step:0,notes:[o],len:10,vel:e,bright:.7}),n%2&&!r&&i[1].push({step:10,notes:[o<43?o+12:o],len:4,vel:e*.8,bright:.7})}return!r&&t>0&&(i[2]=my({voice:2,variant:t,bar:n,block:t,form:`thin`,vel:.55}),t>1&&i[2].push({step:0,notes:[],drum:`low`,len:1,vel:.5,bright:1})),i}var Ty={stage:`off`,colors:0,seek:-1,fill:0,still:!1,jerk:!1,slide:0,reveal:0,rung:0},Ey=J.music,e2=[`yellow`,`blue`,`red`,`green`],t2={0:[],1:[[`full`,.9]],2:[[`full`,.75],[`full`,.85]],3:[[`full`,.6],[`full`,.8],[`full`,.8]],4:[[`thin`,.5],[`full`,.55],[`thin`,.5],[`full`,.9]]},n2=[[[3,`full`,1],[0,`full`,.7]],[[3,`full`,.95],[0,`full`,.85],[1,`full`,.75],[2,`thin`,.7]]],r2=[2,1,0,3],i2=e=>440*2**((e-69)/12),a2=class{ctx;white;override=null;solo=new Set;onPlay=null;six=60/Ey.tempo/4;anchor;s=Ty;next=0;plan=[];live=[];entered=0;turn=0;block=0;bar=0;finaleBar=-1;rung=0;leaveBar=-1;gathered=0;form=``;pulse=0;scatter=0;strikeAt=-1;sector=null;turnedAt=-1;seed=7;resumed=!1;last=!1;rise=[];bows=[];dawnAt=-1;page=-1;bus;levels;free;pulseOut;sides;stringTone;deep;slideTone;slideGain;constructor(e,t,n){this.ctx=e,this.white=n;let r=e;this.anchor=r.currentTime+.1;let i=(e,...t)=>{let n=r.createGain();n.gain.value=e;for(let e of t)n.connect(e);return n},a=r.createDelay(1);a.delayTime.value=this.six*Ey.echoSteps;let o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=2400,a.connect(o),o.connect(i(Ey.echoFeedback,a)),o.connect(i(1,t.dry,t.room)),this.levels=Ey.voices.map(e=>e.level),this.bus=Ey.voices.map(e=>{let n=r.createStereoPanner();return n.pan.value=e.pan,n.connect(t.dry),n.connect(i(e.room,t.room)),n.connect(i(e.echo,a)),i(e.level,n)}),this.free=i(Ey.free.level,t.dry),this.free.connect(i(Ey.free.room,t.room)),this.free.connect(i(Ey.free.echo,a)),this.pulseOut=i(Ey.pulse,t.place);let s=r.createBiquadFilter();s.type=`highpass`,s.frequency.value=170,s.connect(t.dry),s.connect(i(Ey.strings.room,t.room)),this.stringTone=r.createBiquadFilter(),this.stringTone.type=`lowpass`,this.stringTone.Q.value=.8,this.stringTone.frequency.value=Ey.strings.dark,this.stringTone.connect(s),this.sides=[-.6,.6].map(e=>{let t=r.createStereoPanner();return t.pan.value=e,t.connect(this.stringTone),i(Ey.strings.level,t)}),this.deep=i(1,t.deep),this.slideGain=i(0,this.deep),this.slideTone=r.createOscillator(),this.slideTone.frequency.value=i2(Ey.under.note),this.slideTone.connect(this.slideGain),this.slideTone.start()}random(){return this.seed=this.seed*16807%0x7fffffff,this.seed/0x7fffffff}timeOf(e){return this.anchor+e*this.six}get stage(){return this.s.stage}update(e,t){let n=this.override??e,r=this.s.stage,i=this.s.rung;this.s=n;let a=this.ctx.currentTime;this.gathered=n.seek<0||n.stage!==`color`?0:Math.max(n.fill,this.gathered>.01?Math.max(Ey.keep,this.gathered-t*(1-Ey.keep)/(32*this.six)):0);let o=this.gathered<=.02?``:this.gathered<.36?`one`:this.gathered<.68?`two`:`full`;o&&o!==this.form&&n.fill>=this.gathered&&o!==`full`&&this.answer(n.seek,o===`two`?.7:.6),this.form=o;let s=n.stage===`signal`?+!!n.still:n.stage===`object`?.45:n.stage===`finale`?Ey.finalePulse[n.rung-1]:0;this.pulse+=(s-this.pulse)*(1-Math.exp(-t/(s>this.pulse?1.6:.5))),n.stage===`signal`&&n.jerk&&(this.pulse>.2&&!this.scatter&&(this.scatter=10),this.pulse=0),n.stage!==r&&(n.stage===`finale`&&(this.entered=4,this.finaleBar=-1,this.rung=0,this.restart()),n.stage!==`leave`&&(this.leaveBar=-1),n.stage!==`color`&&n.stage!==`under`&&n.stage!==`finale`&&n.stage!==`leave`&&(this.plan=[],n.stage!==`hush`&&(this.entered=0)),this.strings(r,n.stage),this.strikeAt=-1,n.stage!==`signal`&&(this.scatter=0),n.stage===`calib`&&(this.sector=null)),n.stage===`finale`&&n.rung===3&&(n.stage!==r||i!==3)&&this.freeze();let c=n.stage===`under`;(c||n.stage!==r)&&(this.slideGain.gain.setTargetAtTime(c?Ey.under.tone:0,a,c?.9:.12),this.slideTone.frequency.setTargetAtTime(i2(Ey.under.note-Ey.under.fall*Y(n.slide,0,1)),a,.2))}turned(e){if(this.s.stage!==`calib`)return!1;if(this.sector===null)return this.sector=Math.round(e/15),!1;let t=e-this.sector*15;if(t=((t+180)%360+360)%360-180,Math.abs(t)<15)return!1;this.sector+=Math.trunc(t/15);let n=this.soon();return n-this.turnedAt<2&&n>=this.turnedAt||(this.turnedAt=n,this.pluck(this.timeOf(n),n,`turn`,_y(this.sector),1,1.5,this.free)),!0}answer(e,t=1){let n=this.soon();this.play(e,{step:0,notes:vy(e),drum:e===2?`snap`:void 0,len:4,vel:t,bright:1},n,this.timeOf(n),!0)}strings(e,t){let n=`${e} ${t}`;if(n!==`signal object`&&n!==`dawn page`){for(let e of this.bows)e.off(this.ctx.currentTime,.3);this.bows=[],this.rise=[]}this.dawnAt=this.page=-1;let r=this.stringTone.frequency,i=this.soon(),a=this.timeOf(i);if(t===`object`||t===`page`){for(let e of t===`object`?yy:by)this.rise.some(t=>t.midi===e)||this.grow(e,a,i,.12);if(r.setTargetAtTime(Ey.strings.bright,a,.25),t===`object`){let e=this.timeOf(i+32);r.setTargetAtTime(Ey.strings.dark,e-1,1);for(let t of this.rise)t.off(e,.8);this.rise=[]}}else(t===`signal`||t===`dawn`)&&r.setTargetAtTime(Ey.strings.dark,a,.2)}grow(e,t,n,r=.3){let i=this.bow(e,t,n,1,r);i&&this.rise.push(i)}bow(e,t,n,r,i){if(this.full)return null;let a=this.sides.map((n,a)=>{let o=this.env(n);o.gain.setTargetAtTime(r,t,i);let s=this.ctx.createOscillator();return s.type=`sawtooth`,s.frequency.value=i2(e)*2**(((a?6:-6)+(this.random()-.5)*3)/1200),s.connect(o),s.start(t),{o:s,g:o}}),o={from:t,to:1/0,src:a.map(e=>e.o)};this.note(o,n,`strings`,[e]);let s={midi:e,from:t,off:(e,n)=>{let r=Math.max(e,t+.02);for(let{o:e,g:t}of a)t.gain.setTargetAtTime(0,r,n),e.stop(r+n*8);o.to=r+n*8}};return this.bows.push(s),s}follow(e,t){let n=yy.length-1,r=this.rise.length,i=e=>.06+e*.86/n;r<n&&this.s.reveal>i(r)?this.grow(yy[r],e,t):r&&this.s.reveal<i(r-1)-.08&&this.rise.pop().off(e,.25)}soon(){return Math.max(0,Math.ceil((this.ctx.currentTime+.004-this.anchor)/this.six))}restart(e=.06){let t=this.ctx.currentTime;for(let e of this.live)if(e.from>t)for(let n of e.src)try{n.stop(t)}catch{}this.live=this.live.filter(e=>e.from<=t),this.anchor=t+e,this.next=0,this.turnedAt=-1,this.strikeAt>=0&&(this.strikeAt=0),this.resumed=!0}freeze(){let e=J.square.freezeBars*16*this.six;this.plan=[],this.pulse=0,this.restart(e),this.resumed=!1,this.bus.forEach((e,t)=>{e.gain.setTargetAtTime(0,this.ctx.currentTime,.09),e.gain.setTargetAtTime(this.levels[t],this.anchor-.03,.004)})}phase(e){let t=(this.ctx.currentTime-this.anchor)/(e*16*this.six);return t-Math.floor(t)}tick(){let e=this.ctx.currentTime;for(;this.timeOf(this.next)<e+Ey.lookahead;){let t=this.timeOf(this.next);this.step(this.next,t,t>=e),this.next++}this.live=this.live.filter(t=>t.to>e)}step(e,t,n){let r=e%16;if(r===0&&this.newBar(),!n)return;let i=this.s;this.last&&(this.last=!1,this.final(t,e)),this.plan.forEach((n,i)=>{for(let a of n)a.step===r&&this.play(i,a,e,t)});let a=i.stage===`color`&&i.seek<0&&i.colors>this.entered,o=a?i.colors-1:i.seek,s=a?`full`:this.form;if(i.stage===`color`&&o>=0&&s&&!this.solo.size){let n=my({...this.ask(o),variant:this.turn+1+o,form:s,vel:Ey.gather,drive:o===2});for(let i of n)i.step===r&&this.play(o,i,e,t,!0)}(i.stage===`signal`||i.stage===`object`)&&r%4==0&&this.pulse>.08&&this.beat(t,e,this.pulse*(r?.75:1)),this.scatter>0&&(this.scatter--,this.random()<.65&&this.pluck(t,e,`scatter`,ey(Math.floor(this.random()*9),!1,50),.25+this.scatter*.06,.5,this.free)),i.stage===`finale`&&this.rung>0&&this.rung<3&&r%(this.rung===1?4:2)==0&&this.pulse>.08&&this.beat(t,e,this.pulse*(r%4?.6:r?.8:1),Ey.lift[this.rung-1]),i.stage===`signal`&&r%2==0&&this.follow(t,e),i.stage===`dawn`&&(this.dawnAt<0&&(this.dawnAt=e),(e-this.dawnAt)%5==0&&this.rise.length<by.length&&this.grow(by[this.rise.length],t,e,.5)),i.stage===`under`&&(this.strikeAt<0&&r%4==0&&(this.strikeAt=e),this.strikeAt>=0&&(e-this.strikeAt)%16==0&&this.strike(t,e))}ask(e){return{voice:e,variant:this.turn+e,bar:this.bar,block:this.block}}newBar(){let e=this.s,t=this.resumed;if(this.resumed=!1,e.stage===`page`&&!this.solo.size){t||this.page++;for(let e of this.rise)e.off(this.timeOf(this.next),.5);this.rise=[],this.plan=wy(Math.max(0,this.page))}else if(!(e.stage===`color`||e.stage===`finale`||e.stage===`leave`||this.solo.size>0))this.plan=[];else if(e.stage===`color`&&e.colors!==this.entered?(this.entered=e.colors,this.changed(!0)):e.stage===`finale`&&e.rung!==this.rung?(this.rung=e.rung,this.changed(!0)):!t&&++this.bar>=8&&this.changed((this.block+1)%2==0),e.stage===`finale`&&!(t&&this.finaleBar>=0)&&this.finaleBar++,e.stage===`leave`&&!t&&this.leaveBar++,this.plan=[],this.solo.size)for(let e of this.solo)this.plan[e]=my({...this.ask(e),drive:this.solo.has(2)});else if(e.stage===`color`)t2[this.entered].forEach(([e,t],n)=>{this.plan[n]=my({...this.ask(n),form:e,vel:t,drive:this.entered===3})});else if(!(this.finaleBar<0)){if(e.stage===`finale`&&this.rung<3)for(let[e,t,n]of n2[this.rung-1]??[])this.plan[e]=py(my({...this.ask(e),form:t,vel:n,drive:this.rung===2,finale:this.rung===2}),Ey.lift[this.rung-1]);else r2.forEach((t,n)=>{e.stage===`leave`&&n<=this.leaveBar||(this.plan[t]=my({...this.ask(t),major:!0,drive:!0,finale:!0}))}),e.stage===`leave`&&this.leaveBar===r2.length-1&&(this.last=!0),e.stage===`leave`&&this.leaveBar>=r2.length&&(this.finaleBar=-1)}}changed(e){this.bar=0,this.block++,e&&this.turn++}note(e,t,n,r){this.live.push(e),this.onPlay?.({t:e.from,asked:this.ctx.currentTime,step:t,voice:n,notes:r})}get full(){return this.live.length>=Ey.maxNotes}osc(e,t,n,r,i){let a=this.ctx.createOscillator();return a.type=e,a.frequency.value=t,a.connect(i),a.start(n),a.stop(r),a}env(e){let t=this.ctx.createGain();return t.gain.value=0,t.connect(e),t}low(e,t,n){let r=this.ctx.createBiquadFilter();return r.type=`lowpass`,r.frequency.value=e,r.Q.value=t,r.connect(n),r}play(e,t,n,r,i=!1){if(e===4){for(let e of t.notes)this.bow(e,r,n,t.vel,.35)?.off(r+t.len*this.six,.45);this.bows=this.bows.filter(e=>e.from>r-8)}else e===2?this.drum(t,n,r):e===0?this.pluck(r,n,e2[0],t.notes[0],t.vel,t.len>4?1.5:.55,this.bus[0],2600*t.bright):e===1?this.bass(t,n,r):this.chord(t,n,r,i)}pluck(e,t,n,r,i,a,o,s=1700){if(this.full)return;let c=e+a,l=this.env(o);l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(i,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,c);let u=i2(r)*2**((this.random()-.5)*7/1200);this.note({from:e,to:c,src:[this.osc(`triangle`,u,e,c+.01,this.low(s,.5,l))]},t,n,[r])}bass(e,t,n){if(this.full)return;let r=n+e.len*this.six*.92,i=r+.16,a=this.env(this.bus[1]);a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(e.vel,n+.014),a.gain.exponentialRampToValueAtTime(e.vel*.55,r),a.gain.exponentialRampToValueAtTime(1e-4,i);let o=this.low(300,1.2,a);o.frequency.setValueAtTime(760*e.bright,n),o.frequency.exponentialRampToValueAtTime(300*e.bright,n+.35),this.note({from:n,to:i,src:[this.osc(`square`,i2(e.notes[0]),n,i+.01,o)]},t,e2[1],e.notes)}chord(e,t,n,r){if(this.full)return;let i=r?.09:.75,a=n+Math.max(i+.05,e.len*this.six),o=a+(r?.7:1.5),s=this.env(this.bus[3]);s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(e.vel,n+i),s.gain.linearRampToValueAtTime(e.vel*.8,a),s.gain.exponentialRampToValueAtTime(1e-4,o);let c=e.notes.flatMap(e=>[this.osc(`sine`,i2(e),n,o+.01,s),this.osc(`sine`,i2(e)*1.0022,n,o+.01,s)]);this.note({from:n,to:o,src:c},t,e2[3],e.notes)}drum(e,t,n){if(this.full)return;let[r,i,a,o]={low:[150,1.6,.16,4.2],snap:[1700,1.1,.12,.85],hat:[8200,.9,.05,.9],tick:[4300,7,.03,2.2]}[e.drum??`tick`],s=this.ctx.createBufferSource();s.buffer=this.white;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.Q.value=i,c.frequency.value=r*(e.drum===`low`?1:e.bright**.4);let l=this.env(this.bus[2]);l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(e.vel*o,n+.0015),l.gain.exponentialRampToValueAtTime(1e-4,n+a),s.connect(c).connect(l),s.start(n,this.random()*5,a+.02),this.note({from:n,to:n+a,src:[s]},t,e2[2],[])}beat(e,t,n,r=0){if(this.full)return;let i=e+.42,a=this.env(this.pulseOut);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+.025),a.gain.exponentialRampToValueAtTime(1e-4,i);let o=[this.osc(`sine`,i2(38+r),e,i+.01,a),this.osc(`triangle`,i2(50+r),e,i+.01,this.low(420,.5,a))];this.note({from:e,to:i,src:o},t,`pulse`,[38+r])}strike(e,t){let n=e+1.5,r=this.env(this.deep);r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(Ey.under.strike,e+.012),r.gain.exponentialRampToValueAtTime(1e-4,n);let i=this.osc(`sine`,i2(38),e,n+.01,r);i.frequency.setValueAtTime(i2(45),e),i.frequency.exponentialRampToValueAtTime(i2(38),e+.14),this.note({from:e,to:n,src:[i]},t,`strike`,[38])}final(e,t){let n=e+Ey.lastNote,r=this.env(this.free);r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(Ey.lastLevel,e+.25),r.gain.exponentialRampToValueAtTime(1e-4,n),this.note({from:e,to:n,src:[this.osc(`sine`,i2(74),e,n+.01,r)]},t,`last`,[74])}},X={title:`Arteffect`,subtitle:`See it. Hear it. Figure it out.`,entry:[`Наденьте наушники.`,`Встаньте так, чтобы перед вами было немного места. Можно в комнате.`,`Не ходите, глядя в экран.`],soundOn:`Включите звук телефона.`,start:`Включить визор`,starting:`Визор просыпается…`,privacy:`Изображение с камеры никуда не отправляется. Сохраняете его только вы.`,calibration:`Медленно осмотритесь. Визор привыкает к месту.`,signal:`Есть сигнал.`,signalHints:{right:[`Справа громче.`,`Повернитесь направо, пока гул не станет чистым. Замрите.`],left:[`Слева громче.`,`Повернитесь налево, пока гул не станет чистым. Замрите.`],here:[`Он не любит спешки.`,`Держите телефон неподвижно.`],low:`Поднимите визор.`,high:`Опустите визор.`,passed:`Он здесь. Замрите.`},object:`Четыре части. Все бесцветные.`,pieces:[[`Ему нужен цвет утреннего солнца.`,`Цвет не в ней. Он вокруг вас.`,`Наведите визор на что-нибудь жёлтое.`],[`Ему нужен цвет ясного неба.`,`Такого же цвета бывает море.`,`Покажите визору что-нибудь синее.`],[`Он похож на предупреждение.`,`Так отмечают то, чего нельзя трогать.`,`Покажите визору что-нибудь красное.`],[`Ему нужен цвет летней травы.`,`Такого же цвета листья и хвоя.`,`Покажите визору что-нибудь зелёное.`]],around:`Цвет не в ней. Он вокруг вас.`,dark:[`Остался последний ключ. Это не цвет.`,`Он откроется, когда никто не смотрит.`,`Закройте камеру ладонью.`],taken:`Цвет взят. Вернитесь к объекту.`,skip:`Пропустить`,allowed:`Можно.`,squareLeft:`Он левее.`,squareRight:`Он правее.`,squareWaits:[`Он ждёт.`,`Коснитесь его.`],squareTouched:[`Предметов нет.`,`Есть только отношения между ними.`],endPlace:`Место: здесь.`,endTime:e=>`Время: ${e}.`,endObjects:`Предметов: 0.`,endWatchers:`Наблюдателей: 1.`,replay:`Пройти вступление`,prize:{title:`Вы открыли супрематизм`,text:[`Это искусство, которое ничего не изображает. Казимир Малевич показал его в 1915 году.`,`Остаются простые формы: квадрат, круг, треугольник, полоса. Они парят без верха и низа, а белый фон означает бесконечное пространство.`,`Цвета чистые, без теней: чёрный, белый и красный, рядом жёлтый, синий, зелёный. Четыре цвета на картине выше вы нашли сами.`],pixel:[`«Чёрный квадрат» Малевича, 1915.`,`Одна форма, один цвет.
Первый пиксель.`],picture:`Композиция из четырёх деталей в найденных вами цветах`,square:`Чёрный квадрат`,touch:`Коснитесь его.`,home:[`Сохраните Arteffect на экран «Домой»: с иконки игра откроется на весь экран.`,`В Safari: «•••» или значок «Поделиться», затем «На экран „Домой“». Пункт может прятаться под «Ещё».`]},save:{save:`Сохранить`,again:`Снять ещё раз`,other:`С другим гостем`,star:{child:`С малышом`,cow:`С коровой`,seesaw:`С качелями`,kite:`Со змеем`,tower:`С белым городом`,gosprom:`С Госпромом`,stream:`С «Зеркальной струёй»`,sun:`С солнцем`,tractor:`С трактором`,seeder:`С сеялкой`,harvester:`С комбайном`,train:`С поездом`,riders:`Со всадниками`,plane:`С самолётом`,carpenters:`С плотниками`},video:`Видео`,image:`Картинка`,hide:`Спрятать жителей`,call:`Позвать жителей`,quiet:`Выключить музыку`,loud:`Включить музыку`,name:`Arteffect`},art:{phone:{through:`Теперь смотрите через него.`,look:`Выберите вид и замрите.`,tap:`Коснитесь фигуры.`,move:`Её можно сдвинуть.`,double:`Два касания: другая форма.`,turn:`Держите её. Вторым пальцем в стороне поверните.`,size:`Держите фигуру. Вторым пальцем в стороне тяните от неё.`,pull:`Оба пальца на фигуру. Растяните её.`,more:`Наклоните вправо. Их станет больше.`,less:`Влево: меньше.`,fling:`Лишнее смахните.`,hold:`Подержите. Она ждёт цвета.`,longer:`Дольше. Не отпускайте палец.`,window:`Наведите на цвет. Отпустите.`,palm:`Готово? Закройте камеру ладонью.`,done:`Готово. Уберите ладонь.`,place:`Выберите место. Коснитесь.`,lost:`Поднимите визор.`,menu:`Коснитесь пустого места.`,zoom:`Двумя пальцами можно приблизить.`,reshape:`Два касания фигуры: другая форма.`,shift:`Подержите фигуру и тяните.`,close:`Новая картина? Закройте камеру ладонью.`,back:`Уберите ладонь.`,few:`Здесь мало форм. Наведите на другое.`,broken:`Не получилось. Обновите страницу.`},desktop:{through:`Теперь смотрите через него.`,look:`Поверните мышью и замрите.`,tap:`Нажмите на фигуру.`,move:`Её можно сдвинуть.`,double:`Два нажатия: другая форма.`,turn:`Колесо над фигурой повернёт её.`,size:`Shift и колесо: другой размер.`,pull:`Alt и колесо: длиннее или короче.`,more:`Стрелка вправо. Их станет больше.`,less:`Стрелка влево: меньше.`,fling:`Лишнее смахните.`,hold:`Подержите. Она ждёт цвета.`,longer:`Дольше. Не отпускайте.`,window:`Отпустите. Она возьмёт цвет.`,palm:`Готово? Держите клавишу C.`,done:`Готово. Отпустите клавишу.`,place:`Выберите место. Нажмите.`,lost:`Поднимите взгляд.`,menu:`Нажмите на пустое место.`,zoom:`Колесо мыши приближает.`,reshape:`Два нажатия на фигуру: другая форма.`,shift:`Подержите фигуру и тяните.`,close:`Новая картина? Держите клавишу C.`,back:`Отпустите клавишу.`,few:`Здесь мало форм. Наведите на другое.`,broken:`Не получилось. Обновите страницу.`}},turn:`Поверните телефон вертикально.`,errors:{retry:`Попробовать ещё раз`,insecure:`Визор работает только по защищённому адресу. Откройте страницу по ссылке, которая начинается с https://`,cameraDenied:`Визору нужна камера, а доступ к ней закрыт.

iPhone: нажмите значок слева в адресной строке, откройте настройки сайта и разрешите камеру.
Android: нажмите значок слева от адреса и разрешите камеру.

Потом нажмите кнопку ниже.`,cameraMissing:`Камера не отвечает. Закройте другие приложения, которые могут её занимать, и попробуйте ещё раз.`,motionDenied:`Визору нужно чувствовать, куда повёрнут телефон, а доступ к движению закрыт.

iPhone: полностью закройте Safari, откройте страницу снова и на вопрос о движении ответьте «Разрешить».
Android: нажмите значок слева от адреса и разрешите датчики движения.`,motionMissing:`Телефон не сообщает, куда он повёрнут. Откройте страницу в Safari на iPhone или в Chrome на Android и проверьте, что в настройках браузера разрешены датчики движения.`,graphics:`Этот браузер не может показать изображение визора. Откройте страницу в Safari или Chrome.`}},o2={black:[18,17,16],navy:[22,32,72],blue:[38,86,190],red:[178,30,28],maroon:[112,34,32],ochre:[222,160,20],lemon:[246,206,72],pink:[236,190,204],green:[28,104,62],sage:[112,146,118],grey:[168,174,176],brown:[134,84,34]},Z=[239,236,228],s2=Object.keys(o2),c2=Math.PI/180,l2=Float32Array.from({length:256},(e,t)=>{let n=t/255;return n>.04045?((n+.055)/1.055)**2.4:n/12.92}),u2=e=>e>.008856?Math.cbrt(e):7.787*e+16/116;function d2(e,t,n){let r=l2[e],i=l2[t],a=l2[n],o=u2((.412453*r+.35758*i+.180423*a)/.95047),s=u2(.212671*r+.71516*i+.072169*a),c=u2((.019334*r+.119193*i+.950227*a)/1.08883);return[116*s-16,500*(o-s),200*(s-c)]}s2.map(e=>d2(...o2[e]));function f2(e,t){let n=[],r=new Map;for(let i=0;i<t*t;i++){if(e[i*4+3]<128)continue;let a=[e[i*4],e[i*4+1],e[i*4+2]],[o,s,c]=d2(...a),l=((i%t+.5)/t-.5)**2+((Math.floor(i/t)+.5)/t-.5)**2,u={rgb:a,at:[o*.5,s,c],w:Math.exp(-l*5)};n.push(u);let d=u.at.map(e=>Math.round(e/8)).join(),f=r.get(d)??{w:0,at:[0,0,0]};f.w+=u.w,u.at.forEach((e,t)=>{f.at[t]+=e*u.w}),r.set(d,f)}if(!n.length)return null;let i=(e,t)=>{let r=0,i=[0,0,0],a=[0,0,0];for(let o of n)if(!(Math.hypot(o.at[0]-e[0],o.at[1]-e[1],o.at[2]-e[2])>t)){r+=o.w;for(let e=0;e<3;e++)i[e]+=o.at[e]*o.w,a[e]+=o.rgb[e]*o.w}return{w:r,at:r?i.map(e=>e/r):e,rgb:a.map(e=>Math.round(e/r))}},a=[...r.values()].sort((e,t)=>t.w-e.w).slice(0,6).map(e=>{let t=i(e.at.map(t=>t/e.w),14);for(let e=0;e<4;e++)t=i(t.at,14);return t}).reduce((e,t)=>t.w>e.w?t:e);return i(a.at,9).w?i(a.at,9).rgb:a.rgb}function p2(e){let{w:t,h:n}=e,r=Math.sqrt(t*n/Math.PI),i=(e,t,n)=>Array.from({length:e},(r,i)=>n(i/(e-1)*t)),a;a=e.k===`circle`?i(90,2*Math.PI,e=>[r*Math.cos(e),r*Math.sin(e)]):e.k===`half`?i(60,Math.PI,e=>[r*1.41*Math.cos(e),-r*1.41*Math.sin(e)+r*.55]):e.k===`tri`?[[-t*.6,n*.5],[t*.6,n*.42],[t*.08,-n*.8]]:e.k===`right`?[[-t/3,n/3],[t*2/3,n/3],[-t/3,-n*2/3]]:[[-t/2,-n/2],[t/2,-n/2],[t/2,n/2],[-t/2,n/2]];let o=(e.a+(e.flip&&(e.k===`half`||e.k===`tri`)?180:0))*c2,s=Math.cos(o),c=Math.sin(o);return a.map(([t,n])=>[t*s-n*c+e.x,t*c+n*s+e.y])}var m2=e=>[...e].sort((e,t)=>(e.k===`line`?0:1)-(t.k===`line`?0:1)||t.w*t.h-e.w*e.h),h2=.45,g2=.006,_2=.06,v2=.015,y2=.006,b2=14*Math.PI/180,x2=1.6,S2=1/120,C2=.5,w2=.004,T2=22,E2=1.25,e4=[11,10,10],t4={tri:{push:.16,turn:.42,rate:6,damp:.42,shake:0,dim:0},rect:{push:.14,turn:.24,rate:3.6,damp:1.7,shake:0,dim:0},strip:{push:.12,turn:.3,rate:11,damp:1.5,shake:.06,dim:0},circle:{push:.04,turn:.07,rate:3,damp:1.4,shake:0,dim:.5}};t4.line=t4.strip,t4.half=t4.circle;var n4=(e,t,n)=>Math.min(n,Math.max(t,e)),r4=(e,t,n)=>e+(t-e)*n,i4=e=>1-(1-e)**3,a4=e=>(e=n4(e,0,1))*e*(3-2*e),o4=e=>1+2.1*(e-1)**3+1.1*(e-1)**2,s4=(e,t)=>{let n=Math.sqrt(Math.abs(t*t-1));return e*Math.exp(t/n*(t<1?Math.acos(t):Math.acosh(t)))},c4=(e,t)=>t*Math.tanh(e/t);function l4(e,t,n){for(let r of[e,t])for(let i=0;i<r.length;i++){let[a,o]=r[i],[s,c]=r[(i+1)%r.length],l=Math.hypot(s-a,c-o);if(l<1e-9)continue;let u=(c-o)/l,d=(a-s)/l,f=1/0,p=-1/0,m=1/0,h=-1/0;for(let[t,n]of e){let e=t*u+n*d;f=Math.min(f,e),p=Math.max(p,e)}for(let[e,n]of t){let t=e*u+n*d;m=Math.min(m,t),h=Math.max(h,t)}if(m-p>n||f-h>n)return!0}return!1}function u4(e,t,n){let r=0;for(let i=0;i<24;i++){let a=Math.cos(i*Math.PI/24),o=Math.sin(i*Math.PI/24);for(let[i,s]of e){let c=((i-t[0])*a+(s-t[1])*o)*(1-Math.cos(n)),l=i-a*c,u=s-o*c;e.forEach(([t,n],i)=>{let[a,o]=e[(i+1)%e.length],s=Math.hypot(a-t,o-n)||1;r=Math.max(r,((l-t)*(o-n)-(u-n)*(a-t))/s)})}}return r*1.1}var d4=class{time=0;#e=[];constructor(e,t){let n=e.flatMap(e=>e.poly.map(e=>e[0])),r=e.flatMap(e=>e.poly.map(e=>e[1])),i=Math.min(...n),a=Math.max(...n),o=Math.min(...r),s=Math.max(...r),c=a-i;this.width=c,this.center=[(i+a)/2,(o+s)/2],this.high=(s-o)/c,this.far=t(c,this.high),this.plates=e.map(e=>({...this.#t(e),fly:1,bend:[0,0,0],speed:[0,0,0],rest:[0,0,0],shake:0,dark:0,layer:0,tx:0,ty:0,vtx:0,vty:0,z:0,vz:0,ox:0,oy:0,spin:0,puff:0,vpuff:0,side:1,front:[],back:[]})),this.big=this.plates.reduce((e,t)=>t.size>e.size?t:e),this.#n(),this.ranked=[...this.plates].sort((e,t)=>e.layer-t.layer)}#t({id:e,form:t,poly:n,rgb:r,a:i=0}){let a=n.map(([e,t])=>[(e-this.center[0])/this.width,(this.center[1]-t)/this.width]),[o,s]=[a[0],a.at(-1)];Math.hypot(o[0]-s[0],o[1]-s[1])<1e-6&&a.pop();let c=a.reduce((e,t,n)=>{let r=a[(n+1)%a.length];return e+t[0]*r[1]-r[0]*t[1]},0)/2;c<0&&(a=a.reverse());let l=[a.reduce((e,t)=>e+t[0],0)/a.length,a.reduce((e,t)=>e+t[1],0)/a.length],u=null;if(t===`strip`||t===`line`){let e=a.map((e,t)=>[a[(t+1)%a.length][0]-e[0],a[(t+1)%a.length][1]-e[1]]).sort((e,t)=>Math.hypot(...t)-Math.hypot(...e))[0],t=Math.hypot(...e),n=e[0]*l[0]+e[1]*l[1]<0?-1:1;u={x:e[0]/t*n,y:e[1]/t*n,reach:t/2}}let d=Math.cos(i*Math.PI/180),f=-Math.sin(i*Math.PI/180),p=a.map(([t,n])=>[((t-l[0])*d+(n-l[1])*f)*T2,((n-l[1])*d-(t-l[0])*f)*T2,e+1]);return{id:e,form:t,long:u,mark:p,touch:t4[t],color:r,rgb:r,twirl:l[0]<0?1.2:-1.2,poly:a,c:l,size:Math.abs(c)}}loosen(){this.ranked=[...this.plates]}mould(e){let t=this.plates.find(t=>t.id===e.id),n=1-(t.depth-this.thick/2)/this.far;Object.assign(t,this.#t(e),{front:[],back:[]}),t.r=Math.max(...t.poly.map(([e,n])=>Math.hypot(e-t.c[0],n-t.c[1])))*n+this.thick}restack(){for(let e of this.plates)e.layer=0;this.#n(),this.big=this.plates.reduce((e,t)=>t.size>e.size?t:e)}#n(){let e=this.plates;for(let t=1;;){let n=h2/t,r=Math.min(.012,n*.25);this.count=t,this.slot=n,this.thick=r;for(let i of e){i.depth=h2/2-n*(t-1-i.layer+.5);let e=1-(i.depth-r/2)/this.far;i.final=i.poly.map(([t,n])=>[t*e,n*e]),i.r=Math.max(...i.poly.map(([e,t])=>Math.hypot(e-i.c[0],t-i.c[1])))*e+r;let a=n*.47-r/2;i.lift=a*.3,i.steep=Math.min(b2,Math.asin(Math.min(1,a*.7/(i.r*1.06))));let o=i.steep+i.touch.turn*E2+i.touch.shake;i.margin=i.r*.075+u4(i.final,i.c,o)+y2+r*Math.sin(o),i.weight=n4((i.r-.06)/.34,0,1)}let i=e.map((t,n)=>{let r=t.layer;for(let i=0;i<n;i++)e[i].layer>=r&&!l4(t.final,e[i].final,t.margin+e[i].margin+g2)&&(r=e[i].layer+1);return r});if(i.every((t,n)=>t===e[n].layer)){e.forEach((t,n)=>{t.under=e.filter((e,r)=>r<n&&e.layer<t.layer&&!l4(t.final,e.final,t.margin+e.margin+g2))});return}i.forEach((t,n)=>{e[n].layer=t}),t=Math.max(...i)+1}}sing(e,t){let n=this.plates.find(t=>t.id===e);n&&(n.vpuff+=.9*t,n.side=-n.side,n.vtx+=n.steep*1.6*t*n.side,n.vty+=n.steep*1.1*t,n.vz+=n.lift*5*t)}press(e,t,n){let r=this.plates.find(t=>t.id===e);this.#r(r,(t-r.c[0])/r.r,(n-r.c[1])/r.r,1);for(let e of this.plates){if(e===r||r.under.includes(e)||e.under.includes(r))continue;let t=e.c[0]-r.c[0],n=e.c[1]-r.c[1],i=Math.hypot(t,n)||1;this.#e.push({wait:i/x2,p:e,x:-t/i,y:-n/i})}}hold(e,t,n){let r=this.plates.find(t=>t.id===e),i=r.touch,a=C2,o=n4((t-r.c[0])/r.r,-1,1),s=n4((n-r.c[1])/r.r,-1,1);r.rest=[i.push*a,-s*i.turn*a,o*i.turn*a]}release(e){let t=this.plates.find(t=>t.id===e);t&&(t.rest=[0,0,0])}#r(e,t,n,r){let i=e.touch,a=s4(i.rate,i.damp)*r,o=[i.push,i.turn,i.turn];t=n4(t,-1,1),n=n4(n,-1,1),[i.push*a,-n*i.turn*a,t*i.turn*a].forEach((t,n)=>{let i=n4(1-Math.sign(t)*e.bend[n]/(o[n]*1.2),.1,1);e.speed[n]=r<1?e.speed[n]+t*i:t*i}),e.shake=Math.max(e.shake,i.shake*r),e.dark=Math.max(e.dark,r)}step(e,t=0){for(let n=Math.min(e,.1);n>1e-6;n-=S2)this.#i(Math.min(n,S2),t)}#i(e,t){let n=this.time+=e,r=.4+.6*Math.sin(n*.05),i=Math.cos(r),a=Math.sin(r),o=.65+.35*Math.sin(n*.21+1);for(let t of this.#e)(t.wait-=e)<=0&&this.#r(t.p,t.x,t.y,.2);this.#e=this.#e.filter(e=>e.wait>0);for(let r of this.plates){let[s,c]=r.c,l=r.weight,u=(s*i+c*a)*2.6-n*1.1,d=o*Math.sin(u),f=o*Math.sin(u*1.7-n*.5+s*3),p=r4(1,.6,l),m=r4(6,1.5,l),h=2*r4(.35,.9,l)*m,g=r.steep*.85*p;r.vtx+=(m*m*(-a*d*g+.35*i*f*g-r.tx)-h*r.vtx)*e,r.tx+=r.vtx*e,r.vty+=(m*m*(i*d*g+.35*a*f*g-r.ty)-h*r.vty)*e,r.ty+=r.vty*e,r.vz+=(m*m*(f*.7*r.lift*p-r.z)-h*r.vz)*e,r.z+=r.vz*e,r.ox=y2*.7*p*d*i,r.oy=y2*.7*p*d*a,r.spin=v2*.8*p*f,r.vpuff+=(-520*r.puff-20*r.vpuff)*e,r.puff+=r.vpuff*e,r.breath=r===this.big?.022*t:0;for(let t=0;t<3;t++){let{rate:n,damp:i}=r.touch;r.speed[t]+=(n*n*(r.rest[t]-r.bend[t])-2*i*n*r.speed[t])*e,r.bend[t]+=r.speed[t]*e}r.shake*=Math.exp(-e/.28),r.dark=Math.max(r.rest[0]>0?C2:0,r.dark*Math.exp(-e/.9))}}place(e=1,t=1){let n=this.plates.length,r=h2/n,i=r4(r,this.slot,t)*.47,a=this.thick/2,o=this.ranked;return o.forEach((o,s)=>{let c=r4(h2/2-r*(n-1-s+.5),o.depth,t),l=o.touch,u=i-a,d=c+i;o.grow=1+c4(o.puff+(o.breath??0),_2);let f=o.r*o.grow*(1-c/this.far)/(1-o.depth/this.far),p=e=>Math.asin(Math.min(1,e/f)),m=c-i;t>0&&(m=o.under.length?Math.min(m,Math.max(...o.under.map(e=>e.top))+Math.min(w2,this.slot*.06)):-1/0);for(let e of o.under)e.roof&&(m=Math.max(m,e.top+e.roof));let h=Math.hypot(o.tx,o.ty),g=Math.min(o.steep,p(u*.7*o.grow/1.06)),_=h>1e-9?c4(h,g)*e/h:0,v=o.bend[1],y=o.bend[2]+o.shake*Math.sin(this.time*71),b=Math.hypot(v,y),x=Math.min(Math.max(.35*(d-m),u*.7+a),o.under.some(e=>e.roof)?Math.max(a,(d-m)/2):1/0),S=Math.min(l.turn*E2+l.shake,p(x-a)-h*_),C=b>1e-9&&S>1e-6?c4(b,S)/b:0;o.lean=[o.tx*_+v*C,o.ty*_+y*C],o.angle=Math.hypot(...o.lean);let w=f*Math.sin(o.angle)+a,T=n4(c+c4(o.z,Math.min(o.lift,u*.3))*e,m+w,d-w),E=o.bend[0]>0?Math.min(l.push*1.4,T-w-m):d-w-T;o.at=T-(E>1e-6?c4(o.bend[0],E):0),o.top=o.at+w}),o.forEach((i,o)=>{let s=r4(h2/2-r*(n-1-o+.5),i.depth,t),c=1-s/this.far,l=i.c[0]*c,u=i.c[1]*c,d=i.angle,f=d>1e-9?i.lean[0]/d:1,p=d>1e-9?i.lean[1]/d:0,m=Math.cos(d),h=Math.sin(d),g=o4(i.fly),_=i.long?1:.2+.8*g,v=i.long?i4(i.fly):1,y=i.spin*e+(i.long?0:(1-g)*i.twirl),b=Math.cos(y),x=Math.sin(y),S=i.long?-(1-v)*i.long.reach*c:0,C=i.long?1:g,w=l*C+i.ox*e+(i.long?i.long.x*S:0),T=u*C+i.oy*e+(i.long?i.long.y*S:0),E=i.at,D=(e,t,n)=>{let r=(f*e+p*t)*(1-m);return[e*m+p*n*h+f*r+w,t*m-f*n*h+p*r+T,n*m+(f*t-p*e)*h+E]};i.normal=[p*h,-f*h,m];for(let[e,t]of[[i.front,a],[i.back,-a]]){let n=1-(s+t)/this.far;i.poly.forEach(([r,a],o)=>{let s=(r*n-l)*i.grow*_,c=(a*n-u)*i.grow*_;if(v<1){let e=(s*i.long.x+c*i.long.y)*(v-1);s+=i.long.x*e,c+=i.long.y*e}e[o]=D(s*b-c*x,s*x+c*b,t)})}let O=a4(i.fly*1.4),k=1-i.touch.dim*i.dark;i.rgb=i.color.map((e,t)=>r4(e4[t],e,O)*k)}),this.plates.filter(e=>e.fly>0)}},f4=2.5,p4=1.6,m4=60/108,h4=.72,g4=.68,_4=.8,v4=2,y4=1,b4=.15,x4=2.4,S4=15,C4=26,w4=Math.PI/180,T4=-20*w4,E4=60*w4,e3=-60*w4,t3=-45*w4,n3=1.2,r3=4,i3=1.15,a3=(e,t,n)=>Math.min(n,Math.max(t,e)),o3=(e,t,n)=>e+(t-e)*n,s3=e=>(e=a3(e,0,1))*e*(3-2*e),c3=([e,t,n,r],[i,a,o,s])=>[e*i-t*a-n*o-r*s,e*a+t*i+n*s-r*o,e*o-t*s+n*i+r*a,e*s+t*o-n*a+r*i],l3=(e,t)=>{let n=Math.sin(t/2),r=[Math.cos(t/2),0,0,0];return r[e+1]=n,r},u3=([e,t,n,r])=>[e,-t,-n,-r],d3=(e,[t,n,r])=>c3(c3(e,[0,t,n,r]),u3(e)).slice(1);function f3(e,t,n){let r=e.reduce((e,n,r)=>e+n*t[r],0);r<0&&(t=t.map(e=>-e),r=-r);let i=Math.acos(Math.min(1,r)),a=Math.sin(i),o=a<1e-5?e.map((e,r)=>o3(e,t[r],n)):e.map((e,r)=>(e*Math.sin((1-n)*i)+t[r]*Math.sin(n*i))/a),s=Math.hypot(...o);return o.map(e=>e/s)}var p3=(e,t)=>c3(l3(2,-e),l3(0,Math.PI/2+t)),m3=class{time=0;stage=`aim`;#e=0;#t=0;#n=0;#r=new Set;hold=null;haze=0;reach=.2;rings=[];fold=0;#i=0;editing=!1;lay=0;#a=!1;lain=0;#o={k:1,x:0,y:0,held:!1};seen=0;#s=0;onLand=null;constructor(e,t,n,r){this.body=new d4(e,(e,n)=>{let r=e*t.u/t.f;return this.wide=v4*f4*Math.min(h4*t.W/t.f,g4*t.H/t.f/n,_4*r),f4/this.wide});for(let e of this.body.plates)e.fly=0;this.side=n/t.f*f4/this.wide,this.close=n/t.H*1.1,this.full=Math.min(.62,this.wide*Math.max(1,this.body.high)*t.f/f4/t.H*.62);let i=e=>+(e.form===`line`);this.order=[...this.body.plates].sort((e,t)=>i(e)-i(t)||t.size-e.size),this.#c(r),this.start=r,[this.yaw,this.pitch]=this.look}#c(e){let t=d3(e,[0,0,-1]);this.look=[Math.atan2(t[0],t[1]),Math.asin(a3(t[2],-1,1))]}get white(){return Math.max(1-s3(this.time/p4),this.stage===`away`?1-s3((this.time-this.#s)/p4):s3(Math.max(this.fold,this.lay)))}get flown(){return this.stage===`away`?a3((this.time-this.#s)/x4,0,1):0}get hung(){return this.stage===`hang`?this.time-this.#n:0}lost=!1;open(e,t){this.stage=`bloom`,this.lost=!1,this.#t=this.time+e,this.gap=t}shutter(e,t,n){(t||this.editing)&&(this.#i=Math.min(1,this.#i+n/b4)),t&&this.#i>=1&&(this.fold=Math.max(e,this.fold-n*2.5)),t||(this.fold=Math.max(0,this.fold-n*2.5),!this.fold&&!this.editing&&(this.#i=Math.max(0,this.#i-n/y4)));for(let e of this.body.plates)e.fly=1-this.fold;return this.fold>=1&&(this.stage=`shut`),this.fold>=1}edit(){return this.stage!==`hang`||this.fold||this.hung<1.5?!1:(this.editing=!0,this.body.loosen(),!0)}get loosened(){return this.#i>=1}point(e,t,n,r){let{o:i,d:a}=this.ray(t,n,r),o=this.body.plates.find(t=>t.id===e).at,s=(o-i[2])/a[2],c=(1-o/this.body.far)/this.body.width,{center:l}=this.body;return[l[0]+(i[0]+a[0]*s)/c,l[1]-(i[1]+a[1]*s)/c]}leave(){this.stage=`away`,this.#s=this.time,this.rings=[]}drag(e,t){this.yaw+=e,this.pitch=a3(this.pitch+t,T4,E4)}step(e,t,n){if(this.time+=e,this.#e+=(t-this.#e)*(1-Math.exp(-e/.12)),this.stage===`aim`){this.#c(n),this.lost=this.look[1]<T4-(this.lost?15:20)*w4;let t=1-Math.exp(-e/.22);this.yaw+=((this.look[0]-this.yaw+3*Math.PI)%(2*Math.PI)-Math.PI)*t,this.pitch+=(a3(this.look[1],T4,E4)-this.pitch)*t}this.stage===`bloom`&&(this.order.forEach((e,t)=>{if(e.fly=a3((this.time-this.#t-t*this.gap)/m4,0,1),e.fly>=1&&!this.#r.has(e)){this.#r.add(e),e.vpuff+=.9;let n=t===this.order.length-1;this.ring(e.c[0],e.c[1],.012),n&&this.rings.push({x:0,y:0,age:0,life:2,far:1.1,force:.022,wide:.1}),this.onLand?.(e,n)}}),this.order.every(e=>e.fly>=1)&&(this.stage=`hang`,this.#n=this.time)),this.#l(n,e),this.#f(e),this.body.step(e,t)}#l(e,t){let n=Math.asin(a3(d3(e,[0,0,-1])[2],-1,1));this.#a=this.stage===`hang`&&!this.fold&&n<(this.#a?t3:e3),this.lay=a3(this.lay+(this.#a?t:-t)/n3,0,1),this.stage===`hang`&&!this.lay&&(this.seen+=t),this.lay>=1&&(this.lain+=t);let r=this.#o;this.lay?!r.held&&r.k>1&&r.k<i3&&(r.k=r.k<1.002?1:1+(r.k-1)*Math.exp(-t/.08)):r.k=1,this.#u()}#u(){let e=this.#o,[t,n]=this.#d??[0,0];e.x=a3(e.x,-((e.k-1)*t)/2,(e.k-1)*t/2),e.y=a3(e.y,-((e.k-1)*n)/2,(e.k-1)*n/2)}#d=null;get flat(){return this.stage===`hang`&&!this.fold&&this.lay>.5}get near(){return this.#o.k}zoomBy(e,t,n,{W:r,H:i}){let a=this.#o,o=a3(a.k*e,1,r3),s=o/a.k;this.#d=[r,i],a.x=n[0]-r/2-(t[0]-r/2-a.x)*s,a.y=n[1]-i/2-(t[1]-i/2-a.y)*s,a.k=o,this.#u()}set gripped(e){this.#o.held=e}loupe(e){let t=this.#o,n=s3(this.lay);return{...e,k:1+(t.k-1)*n,x:t.x*n,y:t.y*n}}ring(e,t,n){this.rings.push({x:e,y:t,age:0,life:1.1,far:.3,force:n,wide:.045}),this.rings.length>8&&this.rings.shift()}#f(e){let t=this.order.reduce((e,t)=>e+t.fly,0)/this.order.length,n=this.stage===`bloom`&&this.time<this.#t,[r,i,a]=this.stage===`aim`?[.9*s3((this.time-.6)/1.5),this.close*1.5,.5]:n?[3,this.close,.14]:this.stage===`shut`||this.stage===`away`?[0,this.close,.3]:this.stage===`bloom`?[1.5,o3(this.close,this.full,s3(t*1.3)),.25]:[.2+.14*this.#e,this.full,.9],o=1-Math.exp(-e/a);this.haze+=(r-this.haze)*o,this.reach+=(i-this.reach)*o;for(let t of this.rings)t.age+=e/t.life;this.rings=this.rings.filter(e=>e.age<1)}sing(e,t){this.body.sing(e,t)}pose(e,t){let n=p3(this.yaw,this.pitch),r=this.hung,i=s3(r/1.4)*(1-s3(this.#i)),a=s3(this.lay),o=Math.max(s3(this.fold),a),s=e=>o?f3(e,[1,0,0,0],o):e,c=d3(s(c3(u3(e),n)),[0,0,-2.5]),{center:[l,u],width:d}=this.body,f=d*t.u*f4/t.f/this.wide;this.zoom=o3(1,f,a),c[0]+=l*t.u*f4/t.f/f*a,c[1]-=u*t.u*f4/t.f/f*a;let p=l3(1,(this.hold??S4*Math.sin(2*Math.PI*Math.max(0,r-1)/C4)*s3((r-1)/3)*(1-o))*w4),m=c3(s(c3(u3(e),f3(this.start,n,s3(this.time/1.2)))),p),h=this.wide*(1+.012*this.#e*i),[g,_,v]=[[1,0,0],[0,1,0],[0,0,1]].map(e=>d3(m,e)),y=[[1,0,0],[0,1,0],[0,0,1]].map(e=>d3(p,e)).flat(),{W:b,H:x}=t,S=t.f*this.zoom;this.plates=this.body.place(i*(1-.65*a),i);let C=1-this.order.reduce((e,t)=>e+s3(t.fly*1.5),0)/this.order.length,w=this.flown,T=this.side*Math.exp(-5.2*w**1.25),E=2*f4/S/this.wide;C>.001&&(this.plates=[...this.plates,this.#p(Math.max(T*Math.sqrt(C)*(1+.05*this.#e*(1-w)),w?E:0))]);let D=this.loupe(t);return this.view={body:[...g.map(e=>e*h),0,..._.map(e=>e*h),0,...v.map(e=>e*h),0,...c,1],proj:[2*S*D.k/b,0,0,0,0,2*S*D.k/x,0,0,-2*D.x/b,2*D.y/x,20.1/-19.9,-1,0,0,4/-19.9,0],turn:y,lit:s3(this.time/p4)*(1-o)},this}#p(e){let t=h2/2+.03,n=.006,r=t=>{let n=e/2*(1-t/this.body.far);return[[-n,-n,t],[n,-n,t],[n,n,t],[-n,n,t]]},i=r(t+n);return{id:-1,layer:99,rgb:e4,size:e*e,normal:[0,0,1],poly:i,mark:i.map(()=>[0,0,0]),front:i,back:r(t-n)}}air(e){let t=(t,n)=>{let[r,i]=this.screen([t,n,0],e);return[(r-e.W/2)/e.H,(e.H/2-i)/e.H]};return{spot:t(0,0),haze:this.haze*(1-s3(this.lay)),reach:this.reach,rings:this.rings.map(e=>({at:t(e.x,e.y),radius:e.age*e.far,force:e.force*(1-e.age)**2,wide:e.wide}))}}zoom=1;screen([e,t,n],{f:r,W:i,H:a,k:o=1,x:s=0,y:c=0}){let l=r*this.zoom*o,u=this.view.body,d=[0,1,2].map(r=>u[r]*e+u[4+r]*t+u[8+r]*n+u[12+r]);return[i/2+s-l*d[0]/d[2],a/2+c+l*d[1]/d[2]]}ray(e,t,n){let r=this.view.body,i=r[0]**2+r[1]**2+r[2]**2,a=n.f*this.zoom*(n.k??1),o=e=>[0,4,8].map(t=>(r[t]*e[0]+r[t+1]*e[1]+r[t+2]*e[2])/i);return{o:o([-r[12],-r[13],-r[14]]),d:o([(e-n.W/2-(n.x??0))/a,(n.H/2+(n.y??0)-t)/a,-1])}}find(e,t,n,r=null){if(this.stage!==`hang`||this.fold>0)return null;let i=null;for(let a of this.plates){if(a.id<0||r!==null&&a.id!==r)continue;let o=a.front.map(e=>this.screen(e,n)),s=!1,c=1/0;o.forEach(([n,r],i)=>{let[a,l]=o[(i+1)%o.length],u=a3(((e-n)*(a-n)+(t-r)*(l-r))/((a-n)**2+(l-r)**2||1),0,1);c=Math.min(c,Math.hypot(n+u*(a-n)-e,r+u*(l-r)-t)),r>t!=l>t&&e<(a-n)*(t-r)/(l-r)+n&&(s=!s)});let l=s?-1-a.layer:c;(l<=24||r!==null)&&(!i||l<i.rank)&&(i={p:a,rank:l})}if(!i)return null;let{o:a,d:o}=this.ray(e,t,n),s=(i.p.depth-a[2])/o[2];return{id:i.p.id,x:a[0]+o[0]*s,y:a[1]+o[1]*s}}},h3=e=>({image:e.image,get w(){return e.width},get h(){return e.height}}),g3=e=>({image:e,w:e.width,h:e.height,still:!0});function _3(e,t){let n=Math.min(e.w,e.h*t),r=n/t;return{x:(e.w-n)/2,y:(e.h-r)/2,w:n,h:r}}function v3(e,t,n=!1){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`,{willReadFrequently:n});return i.imageSmoothingQuality=`high`,i}async function y3(e,t,n=5,r=70){let i=_3(e,t).h/_3(e,9/16).h,a=v3(320,320,!0),o=null,s=-1;for(let t=0;t<(e.still?1:n);t++){t&&await new Promise(e=>setTimeout(e,r));let n=_3(e,9/16),i=Math.min(1,1920/n.h),c=v3(Math.round(n.w*i),Math.round(n.h*i));c.drawImage(e.image,n.x,n.y,n.w,n.h,0,0,c.canvas.width,c.canvas.height),a.drawImage(c.canvas,(c.canvas.width-320)/2,(c.canvas.height-320)/2,320,320,0,0,320,320);let l=a.getImageData(0,0,320,320).data,u=0;for(let e=0;e<l.length-1284;e+=8)u+=(l[e+1]-l[e+5])**2+(l[e+1]-l[e+1281])**2;u>s&&(s=u,o=c.canvas)}return{canvas:o,part:i}}var b3=class{closed=!1;luma=.5;detail=.1;change=0;usual=.4;#e=0;#t=0;#n=0;#r=null;#i=v3(128,128,!0);#a=v3(32,32,!0);update(e,t){if((this.#e-=t)>0)return;let n=.125;this.#e=Math.max(this.#e+n,0),this.#i.drawImage(e.image,0,0,e.w,e.h,0,0,128,128),this.#a.drawImage(this.#i.canvas,0,0,32,32);let r=this.#a.getImageData(0,0,32,32).data,i=new Float32Array(1024),a=[0,0,0];for(let e=0;e<1024;e++){let[t,n,o]=[r[e*4]/255,r[e*4+1]/255,r[e*4+2]/255];a[0]+=t,a[1]+=n,a[2]+=o,i[e]=t*.299+n*.587+o*.114}this.luma=i.reduce((e,t)=>e+t)/1024;let o=0;for(let e=1;e<31;e++)for(let t=1;t<31;t++){let n=e*32+t;o+=Math.abs(i[n]-(i[n-1]+i[n+1]+i[n-32]+i[n+32])/4)}this.detail=o/900,this.#r&&(this.change=i.reduce((e,t,n)=>e+Math.abs(t-this.#r[n]),0)/1024),this.#r=i;let s=this.closed?1.35:1,[c,l,u]=a,d=c>1.5*l&&c>1.5*u,f=this.luma<Math.min(.1,this.usual*.45)*s,p=this.detail<.007*s&&(d||this.luma<Math.min(.3,this.usual*.6));f||p?(this.#t+=n,this.#n=0):(this.#n+=n,this.#t=0,this.closed||(this.usual+=(this.luma-this.usual)*.05)),this.#t>=.25&&(this.closed=!0),this.#n>=.25&&(this.closed=!1)}},x3=class{ready=!1;speed=0;lean=0;view=null;#e=null;#t=null;listen(){addEventListener(`deviceorientation`,this.#n)}#n=e=>{if(e.alpha===null||e.beta===null||e.gamma===null)return;let t=Math.PI/360,[n,r,i]=[e.alpha*t,e.beta*t,e.gamma*t],[a,o,s,c,l,u]=[Math.cos(n),Math.sin(n),Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i)];this.#e=[a*s*l-o*c*u,a*c*l-o*s*u,a*s*u+o*c*l,a*c*u+o*s*l],this.ready=!0;let d=[-Math.cos(2*r)*Math.sin(2*i),Math.sin(2*r)],f=(screen.orientation?.angle??window.orientation??0)*Math.PI/180,p=d[0]*Math.cos(f)-d[1]*Math.sin(f);this.lean=-Math.asin(Math.max(-1,Math.min(1,p)))*180/Math.PI};update(e){if(!this.#e||e<=0)return;if(this.#t){let t=Math.min(1,Math.abs(this.#e.reduce((e,t,n)=>e+t*this.#t[n],0)));this.speed+=(2*Math.acos(t)*180/Math.PI/e-this.speed)*(1-Math.exp(-e/.14))}this.#t=this.#e;let t=-((screen.orientation?.angle??window.orientation??0)*Math.PI)/360,n=c3(this.#e,[Math.cos(t),0,0,Math.sin(t)]);this.view=this.view?f3(this.view,n,1-Math.exp(-e/(this.speed>25?.018:.07))):n}},S3=512,C3=8,w3=256,T3=4,E3=40,e6=1.07;function t6(e,t){let n=Float32Array.from({length:e*t},Math.random),r=(r,i)=>n[i%t*e+r%e];return(n,i)=>{let a=n*e,o=i*t,s=Math.floor(a),c=Math.floor(o),l=e=>e*e*(3-2*e),u=l(a-s),d=l(o-c);return(r(s,c)*(1-u)+r(s+1,c)*u)*(1-d)+(r(s,c+1)*(1-u)+r(s+1,c+1)*u)*d}}function n6(e,t){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`),i=r.createImageData(e,e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let[a,o]=t(r/e,n/e),s=(n*e+r)*4;i.data[s]=i.data[s+1]=i.data[s+2]=a,i.data[s+3]=o*255}return r.putImageData(i,0,0),n}var r6=class{constructor(e){let t=t6(9,128),n=t6(21,21),r=t6(45,45),i=t6(90,90);this.ctx=e,this.brush=e.createPattern(n6(S3,(e,a)=>{let o=t(e,a)*.6+(n(e,a)*.55+r(e,a)*.3+i(e,a)*.15)*.8;return[0,Math.max(0,1-(.9+o*.13)/e6)]}),`repeat`),this.grain=Array.from({length:T3},()=>e.createPattern(n6(w3,()=>{let e=Math.random()-.5;return[e>0?255:0,Math.abs(e)*.13]}),`repeat`))}fill(e,{x:t,y:n,a:r,seed:i},a){let o=this.ctx,s=a*C3/E3/S3;o.fillStyle=`rgb(${e.map(e=>Math.min(255,Math.round(e*e6))).join()})`,o.fill(),o.save(),o.translate(t,n),o.rotate(r*Math.PI/180),o.scale(s,s),o.translate(i*131,i*197),o.fillStyle=this.brush,o.fill(),o.restore()}edges(e,t,n){let r=this.ctx,i=Math.max(8,Math.round(128*e/t));if(this.dim?.width!==i){let n=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};this.dim=document.createElement(`canvas`),this.dim.width=i,this.dim.height=128;let r=this.dim.getContext(`2d`),a=r.createImageData(i,128);for(let r=0;r<128;r++)for(let o=0;o<i;o++){let s=1-(r+.5)/128,c=Math.hypot(((o+.5)/i-.5)*e/t,s-.5);a.data[(r*i+o)*4+3]=255*(1-(1-(1-n(0,.42,s))*.62-n(.84,1,s)*.5)*(1-.22*n(.25,.75,c)))}r.putImageData(a,0,0)}r.globalAlpha=n,r.drawImage(this.dim,0,0,e,t),r.globalAlpha=1}dust(e,t,n,r){let i=this.ctx,a=Math.floor(performance.now()/1e3*14),o=a*97%w3;i.save(),i.globalAlpha=r,i.fillStyle=this.grain[a%T3],i.scale(n,n),i.translate(-o,-(o*7%w3)),i.fillRect(o,o*7%w3,e/n,t/n),i.restore()}},i6=.9,a6=.35,o6=.025,s6=2.6,c6=.45,l6=1.25,u6=1.15,d6=[`rect`,`strip`,`line`,`tri`,`right`,`circle`,`half`],f6=(e,t,n)=>Math.min(n,Math.max(t,e)),p6=(e,t,n)=>e+(t-e)*n,m6=e=>1-(1-f6(e,0,1))**3,h6=e=>(e=f6(e,0,1))<.5?4*e**3:1-(2-2*e)**3/2,g6=e=>Math.abs(e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0))/2,_6=(e,t)=>t<=0?0:e<=.8*t?e:t*(.8+.2*Math.tanh((e/t-.8)/.2)),v6=e=>p2({...e,x:0,y:0,a:0});function y6(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function b6(e){return Array.from({length:96},(t,n)=>{let r=Math.cos(n/96*2*Math.PI),i=Math.sin(n/96*2*Math.PI),a=0;return e.forEach(([t,n],o)=>{let[s,c]=e[(o+1)%e.length],l=s-t,u=c-n,d=r*u-i*l;if(Math.abs(d)<1e-9)return;let f=(t*u-n*l)/d,p=(t*i-n*r)/d;f>a&&p>=-1e-6&&p<=1+1e-6&&(a=f)}),a})}var x6=class{constructor(e,t,n){let r=e.w/e.h;this.index=t,this.z=n,this.form=e.k===`rect`&&r>s6?`strip`:e.k,this.w=e.w,this.h=e.h,this.a=this.ta=e.a,this.flip=e.flip,this.x=this.tx=e.x,this.y=this.ty=e.y,this.vx=this.vy=0,this.color=o2[e.color],this.paint=1,this.from=e.from,this.visible=t<9,this.show=0,this.held=!1,this.window=!1,this.flying=!1,this.bump=this.vbump=this.turn=this.vturn=0,this.breath=0,this.grainwise=this.h>this.w?90:0,this.lag=1,this.morph=null}get family(){return this.form===`right`?`tri`:this.form}get kind(){return this.form===`strip`||this.form===`line`?`rect`:this.form}kick(e){this.bump=.07,this.vbump=0,this.turn=e*2.5,this.vturn=e*60}sing(e){this.held||(this.vbump+=.9*e)}get sides(){return this.form===`line`?`w`:this.form===`circle`||this.form===`half`?null:`both`}settle(){(this.form===`rect`||this.form===`strip`)&&(this.form=Math.max(this.w/this.h,this.h/this.w)>s6?`strip`:`rect`)}next(){let e=v6({k:this.kind,w:this.w,h:this.h,flip:this.flip}),t=g6(e),n=.81/t,r=d6.indexOf(this.form);do r=(r+1)%d6.length;while(d6[r]===`line`&&n<14);this.form=d6[r];let i={rect:1.3,strip:Math.min(5,n),line:Math.min(45,n),tri:1.2,right:1.5,circle:1,half:2}[this.form];this.w=Math.sqrt(t*i),this.h=this.w/i;let a=Math.sqrt(t/g6(v6({k:this.kind,w:this.w,h:this.h})));this.w*=a,this.h*=a,this.grainwise=0,this.morph={from:b6(e),to:b6(v6({k:this.kind,w:this.w,h:this.h,flip:this.flip})),t:0}}step(e){this.vbump+=(-520*this.bump-20*this.vbump)*e,this.bump+=this.vbump*e,this.vturn+=(-260*this.turn-13*this.vturn)*e,this.turn+=this.vturn*e,this.show+=((this.visible||this.flying?1:0)-this.show)*(1-Math.exp(-e/.07)),this.morph&&(this.morph.t+=e/.24)>=1&&(this.morph=null),this.a+=(this.ta-this.a)*(1-Math.exp(-e/.035)),this.lag+=(1-this.lag)*(1-Math.exp(-e/.05)),this.paint<1&&(this.paint=Math.min(1,this.paint+e/.3)),this.flying?(this.x+=this.vx*e,this.y+=this.vy*e):this.held?(this.x=this.tx,this.y=this.ty):(this.vx+=(90*(this.tx-this.x)-17*this.vx)*e,this.x+=this.vx*e,this.vy+=(90*(this.ty-this.y)-17*this.vy)*e,this.y+=this.vy*e)}outline(e=0){let t=Math.max(0,this.show*this.lag*(1+this.bump+this.breath)),n=this.a+this.turn;if(this.morph){let e=h6(this.morph.t),{from:r,to:i}=this.morph,a=n*Math.PI/180;return r.map((n,r)=>{let o=p6(n,i[r],e)*t,s=r/96*2*Math.PI+a;return[this.x+o*Math.cos(s),this.y+o*Math.sin(s)]})}return p2({k:this.kind,w:Math.max(this.w*t,e),h:Math.max(this.h*t,e),a:n,flip:this.flip,x:this.x,y:this.y})}get rgb(){return this.paint>=1?this.color:this.color.map((e,t)=>Math.round(p6(this.was[t],e,this.paint)))}dye(e){this.was=this.rgb,this.color=e,this.paint=0}},S6=class{age=0;flown=[];gather=0;constructor({shapes:e,aspect:t}){this.aspect=t,this.half=[Math.sqrt(t)/2,1/Math.sqrt(t)/2];let n=m2(e);this.figures=e.map((e,t)=>new x6(e,t,n.indexOf(e))),this.stack=[...this.figures].sort((e,t)=>e.z-t.z)}get settled(){return this.age>2.8}get white(){return h6((this.age-l6)/1)}get count(){return this.figures.filter(e=>e.visible).length}step(e){if(this.age+=e,this.settled){for(let t=e;t>0;t-=1/120)for(let e of this.figures)e.step(Math.min(t,1/120));for(let e of this.figures)e.flying&&e.outline().every(([e,t])=>Math.abs(e)>this.half[0]*1.3||Math.abs(t)>this.half[1]*1.3)&&(e.flying=!1,e.show=0,e.vx=e.vy=0)}}scene(){return this.settled?this.stack.filter(e=>e.show>.01).map(e=>this.gather>0?this.#e(e):{figure:e,poly:e.outline(),rgb:e.rgb,at:{x:e.x,y:e.y,a:e.a+e.turn+e.grainwise,seed:e.index}}):this.stack.filter(e=>e.visible).flatMap(e=>{let t=m6((this.age-e.index*.04)/c6),n=h6((this.age-l6-e.index*.05)/u6),r=e.from;if(e.show=1,t<=0)return[];let i={x:p6(r.x,e.x,n),y:p6(r.y,e.y,n),a:p6(r.a,e.a,n)},a=p2({k:e.kind,flip:e.flip,...i,w:p6(r.w,e.w,n)*t,h:p6(r.h,e.h,n)*t});return i.a+=e.grainwise,i.seed=e.index,[{figure:e,poly:a,rgb:r.rgb.map((t,r)=>Math.round(p6(t,e.color[r],n))),at:i}]})}twist(e,t){e.ta=t}resize(e,[t,n],r,i,a,o=!1){if(i){let[o,s]=i===`w`?[t,n]:[n,t],c=Math.log(r),l=Math.log(Math.min(i6/o,a6/(o*s))),u=Math.log(o/(s>=a?o6:a));e[i]=o*Math.exp(c>0?_6(c,l):-_6(-c,u)),e[i===`w`?`h`:`w`]=s,e.morph=null;return}let s=Math.max(t,n),c=Math.log(Math.min(i6/s,Math.sqrt(a6/(t*n)))),l=Math.log(s/a),u=Math.log(r),d=Math.exp(u>0?_6(u,c):-_6(-u,l)),f=e.w;e.w=t*d,e.h=n*d,e.morph=null,o&&(e.lag*=f/e.w)}pull(e,[t,n],r,i,a){let[o,s]=e.form===`tri`?[1.2,1.3]:[1,1],c=(e,t,n)=>{let r=Math.log(Math.max(.001,1+n/e));return r>0?_6(r,Math.log(i6/e)):-_6(-r,Math.log(e/(t>=a?o6:a)))},l=c(t,n,r/o),u=e.sides===`both`?c(n,t,i/s):0,d=Math.max(l,0)+Math.max(u,0),f=Math.log(t*n/Math.max(a6,t*n))+l+u;if(f>0&&d>0){let e=Math.max(0,1-f/d);l>0&&(l*=e),u>0&&(u*=e)}e.w=t*Math.exp(l),e.h=n*Math.exp(u),e.morph=null;let p=e.w>=e.h?`w`:`h`;e[p]=Math.max(e[p],Math.min(a,Math.max(t,n)))}on(e,t,n,r){return y6(e.outline(r),t,n)}plates(){return this.stack.filter(e=>e.visible).map(e=>({id:e.index,form:e.family,rgb:e.color,a:e.ta+e.grainwise,poly:p2({k:e.kind,w:e.w,h:e.h,a:e.ta,flip:e.flip,x:e.tx,y:e.ty})}))}get side(){return this.half[0]*.84}get square(){return this.side*h6((this.gather-.45)/.55)}#e(e){let t=this.gather,n=p6(1,Math.min(1,this.side*.42/Math.max(e.w,e.h)),t)*e.show*(1+e.bump),r={a:p6(e.a,90*Math.round(e.a/90),t),x:p6(e.x,e.x/this.half[0]*this.side*.22,t),y:p6(e.y,e.y/this.half[1]*this.side*.22,t)},i=p2({k:e.kind,flip:e.flip,w:e.w*n,h:e.h*n,...r});return r.a+=e.grainwise,r.seed=e.index,{figure:e,poly:i,rgb:e.rgb.map((e,n)=>Math.round(p6(e,e4[n],t))),at:r}}breathe(e){let t=this.figures.reduce((e,t)=>t.visible&&(!e||t.w*t.h>e.w*e.h)?t:e,null);for(let n of this.figures)n.breath=n===t?.022*e:0}voice(e){return{id:e.index,form:e.family,x:e.tx/this.half[0]/2+.5,y:.5-e.ty/this.half[1]/2,area:e.w*e.h,rgb:e.color,a:e.a}}voices(){return this.figures.filter(e=>e.visible).map(e=>this.voice(e))}hit(e,t,n){let r=this.stack.filter(e=>e.visible&&!e.held).reverse();return r.find(n=>y6(n.outline(),e,t))??r.find(r=>y6(r.outline(n),e,t))}add(){if(this.count>=Math.min(15,this.figures.length))return null;let e=this.flown.pop()??this.figures.find(e=>!e.visible&&e.show<.5);return e?(e.visible=!0,e.flying&&=!1,e):null}remove(){if(this.count<=5)return null;let e=this.figures.filter(e=>e.visible&&!e.held).at(-1);return e&&(e.visible=!1),e}throw(e,t,n,r){e.flying=!0,e.visible=!1,e.vx=t,e.vy=n,[e.tx,e.ty]=r,this.flown.push(e)}drop(e){e.tx=f6(e.tx,-this.half[0],this.half[0]),e.ty=f6(e.ty,-this.half[1],this.half[1]),e.vx=e.vy=0}},C6=`modulepreload`,w6=function(e,t){return new URL(e,t).href},T6={},E6={},eb=function(e){return e.pathname.endsWith(`.css`)},tb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},nb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=w6(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=eb(i);return tb(T6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?E6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:C6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete E6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(E6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rb=class{made={space:null,sheet:null};busy=null;edits=0;spent=0;open=!1;guests=null;music=null;#e=!1;#t=null;#n=null;#r=``;#i=0;#a;constructor(e,t,n){this.root=e,this.take=t,this.meet=n}update(e,t){e?this.#e&&=(this.open=!0,!1):this.open=!1;let n=t?`sheet`:`space`,r=this.#t;r&&(!this.open||r.mode!==n||r.edits!==this.edits)&&(this.#t=null);let i=e=>e&&this.made[e]?.guests===!!this.guests?.on,a=i(n)&&this.made[n].edits===this.edits,o=i(this.#n)?this.#n:a?n:null,s=e?this.busy?`busy`:this.open?this.#t?.list?`who ${this.#t.list}`:`${o?`ready ${o}`:`ask`} ${n} ${a} ${this.guests?.on??``} ${this.music?.on??``}`:``:``;s!==this.#r&&this.#o(s,n,o,a),s===`busy`&&this.#a.style.setProperty(`--k`,String(this.busy.k))}tap(){this.busy||(this.open=!this.open,this.#t=null)}clear(){this.#i++,this.made={space:null,sheet:null},this.busy=this.#n=this.#t=null,this.open=this.#e=!1,this.#r&&this.#o(``)}#o(e,t,n,r){if(this.#r=e,this.root.hidden=!e,this.root.replaceChildren(),e){if(e===`busy`)return this.#a=document.createElement(`div`),this.#a.className=`scale`,this.#a.setAttribute(`role`,`progressbar`),this.#a.setAttribute(`aria-label`,X.save.save),this.root.append(this.#a);if(this.#t?.list){for(let e of this.#t.list)this.#s(X.save.star[e],()=>this.#l(t,e));this.#t.list.length||this.#s(X.save.other,()=>this.#l(t))}else{if(n){let{image:e,video:t}=this.made[n];t&&this.#s(X.save.video,()=>this.#u(n,t,`arteffect.mp4`)),this.#s(X.save.image,()=>this.#u(n,e,`arteffect.png`))}this.#s(r?X.save.again:X.save.save,()=>this.#c(t)),this.guests&&this.#s(this.guests.on?X.save.hide:X.save.call,()=>{this.guests.toggle(),this.open=!1}),this.music&&this.#s(this.music.on?X.save.quiet:X.save.loud,()=>{this.music.toggle(),this.open=!1})}}}#s(e,t){let n=document.createElement(`button`);n.className=`line`,n.textContent=e,n.onclick=t,this.root.append(n)}async#c(e){if(this.busy||this.#t)return;let{met:t,form:n,...r}=this.meet(e===`sheet`);if(!t.length)return this.#l(e);let i=this.#t={mode:e,edits:this.edits,list:null},a=t;try{let{breathe:e,fitting:i}=await nb(async()=>{let{breathe:e,fitting:t}=await import(`./reel-CtDuKH08.js`);return{breathe:e,fitting:t}},[],import.meta.url);a=await i({...r,met:t},n,e)}catch(e){console.warn(`Гостей не примерить:`,e)}this.#t===i&&(t.length===1&&a.length===1?this.#l(e,t[0]):i.list=a)}async#l(e,t=null){if(this.busy)return;this.#t=null;let n=++this.#i,r=()=>n!==this.#i,i=this.busy={mode:e,k:0},a=performance.now(),{edits:o}=this;try{let n=this.take(e===`sheet`,t),[{build:s},{snapshot:c},l]=await Promise.all([nb(()=>import(`./build-D5USRBRj.js`),__vite__mapDeps([0,1]),import.meta.url),nb(()=>import(`./reel-CtDuKH08.js`),[],import.meta.url),n.shot.place]);if(r())return;let u=await s({...n,shot:c({...n.shot,place:l}),step:e=>{i.k=e},dead:r});if(r())return;this.made[e]={...u,guests:!!n.shot.guests,edits:o},this.#n=e,this.#e=!0,this.spent=(performance.now()-a)/1e3}catch(e){console.warn(`Не сохранилось:`,e)}finally{r()||(this.busy=null)}}async#u(e,t,n){this.#n===e&&(this.#n=null);let r=new File([t],n,{type:t.type});if(navigator.canShare?.({files:[r]}))try{return await navigator.share({files:[r]})}catch(e){if(e.name===`AbortError`||e.name===`InvalidStateError`)return}let i=document.createElement(`a`),a=URL.createObjectURL(t);i.href=a,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(a),6e4)}},ib=[0,3,5,7,10],ab=[0,2,4,7,9],ob=62;function sb(e,t){let n=Math.floor(e/5);return ob+12*n+(t?ab:ib)[e-n*5]}var cb=e=>440*2**((e-69)/12),lb={tri:{from:10,modes:[[1,1,3.4],[2.76,.5,2.4],[5.4,.22,1.2],[8.93,.08,.5]],attack:.002,bloom:0,sway:[1.7,.45,1.6],sag:14,shade:null,tap:[7e3,.5],level:.17},rect:{from:-5,modes:[[1,.8,6],[1.52,.6,5.4],[2.09,.8,4.8],[2.63,.55,3.8],[3.47,.5,2.8],[4.71,.3,1.8]],attack:.006,bloom:.22,sway:[.6,.12,3],sag:-45,shade:null,tap:[420,1.6],level:.11},strip:{from:5,modes:[[1,.8,.75],[1.07,.5,.6],[2.83,.7,.45],[5.13,.4,.3]],attack:.001,bloom:0,sway:[11.3,.95,.7],sag:0,shade:null,tap:[3800,1.2],level:.24},circle:{from:-2,modes:[[1,1,2],[1.19,.45,1.6],[2.01,.6,1.5],[2.74,.45,1.2],[4.22,.35,.9]],attack:.012,bloom:0,sway:[0,0,1],sag:0,shade:[4200,260],tap:[900,.5],level:.14}};lb.line=lb.strip,lb.half=lb.circle;var ub=class{major=!1;tune=null;onStrike=null;time=()=>this.ctx.currentTime;#e=new Map;#t=new Map;constructor(e,t,n){this.ctx=e,this.white=n,this.out=e.createGain(),this.out.connect(t)}strike(e,t=1){let n=lb[e.form],r=this.time(),i=this.#n(n,e.y);this.#i(this.#e.get(e.id),.012);let{ring:a,sum:o}=this.#r(n,e,r,!1,t);n.modes.forEach(([e,t,s],c)=>{let l=this.#a(0,o),u=n.attack+n.bloom*c/n.modes.length;l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(t,r+u),l.gain.exponentialRampToValueAtTime(1e-4,r+u+s);let d=this.#s(i*e,l,a,r,r+u+s+.02);n.sag&&(d.detune.setValueAtTime(n.sag,r),d.detune.setTargetAtTime(0,r,.35))});let[s,c]=n.tap,l=this.ctx.createBufferSource(),u=this.#a(0,o);u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(c,r+.001),u.gain.exponentialRampToValueAtTime(1e-4,r+.03),l.buffer=this.white,l.connect(this.#o(`bandpass`,s,1.2,u)),l.start(r,Math.random()*5,.05),a.src.push(l),this.#e.set(e.id,a),this.onStrike?.(e,i)}bow(e){if(this.#t.has(e.id))return;let t=lb[e.form],n=this.time(),{ring:r,sum:i}=this.#r(t,e,n,!0,1),a=this.#n(t,e.y);for(let[e,o]of t.modes.slice(0,4))for(let t of[1,1.003]){let s=this.#a(0,i);s.gain.setTargetAtTime(o*.2,n,.25),this.#s(a*e*t,s,r,n)}this.#t.set(e.id,r)}release(e){this.#i(this.#t.get(e),.16),this.#t.delete(e)}fling(e,t){this.release(e.id),this.strike(e,.8);let n=this.time(),r=this.ctx.createBufferSource(),i=this.#a(0,this.out),a=this.ctx.createStereoPanner();i.disconnect(),i.connect(a).connect(this.out),a.pan.setValueAtTime(0,n),a.pan.linearRampToValueAtTime(t*.9,n+.35),i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.16,n+.05),i.gain.exponentialRampToValueAtTime(1e-4,n+.45);let o=this.#o(`bandpass`,900,1.6,i);o.frequency.setValueAtTime(900,n),o.frequency.exponentialRampToValueAtTime(4200,n+.4),r.buffer=this.white,r.connect(o),r.start(n,Math.random()*4,.5)}#n(e,t){let n=Math.min(4,Math.max(0,Math.floor(t*5)));return this.tune?this.tune(e.from,n):cb(sb(e.from+n,this.major))}#r(e,t,n,r,i){let a=this.#a(e.level*i,null),o=this.ctx.createStereoPanner(),s={out:a,src:[]};o.pan.value=Math.min(.7,Math.max(-.7,t.x*1.4-.7)),a.connect(o).connect(this.out);let c=a;if(e.shade){let[t,i]=e.shade,a=this.#o(`lowpass`,r?i*2.5:t,.5,c);r||a.frequency.setTargetAtTime(i,n,.3),c=a}let[l,u,d]=e.sway;if(u){let e=r?u*.5:u,t=this.#a(1-e/2,c),i=this.#a(e/2,t.gain),a=this.ctx.createOscillator();r||(t.gain.setValueAtTime(1-e/2,n),t.gain.linearRampToValueAtTime(1,n+d),i.gain.setValueAtTime(e/2,n),i.gain.linearRampToValueAtTime(0,n+d)),a.frequency.value=l,a.connect(i),a.start(n),r||a.stop(n+d+.1),s.src.push(a),c=t}return{ring:s,sum:c}}#i(e,t){if(!e)return;let n=this.time();e.out.gain.setTargetAtTime(0,n,t);for(let r of e.src)r.stop(n+t*8)}#a(e,t){let n=this.ctx.createGain();return n.gain.value=e,t&&n.connect(t),n}#o(e,t,n,r){let i=this.ctx.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i.connect(r),i}#s(e,t,n,r,i){let a=this.ctx.createOscillator();return a.frequency.value=Math.min(e,15e3),a.connect(t),a.start(r),i&&a.stop(i),n.src.push(a),a}},db=(e,t,n)=>Math.min(n,Math.max(t,e)),fb=([e,t,n])=>(.299*e+.587*t+.114*n)/255;function pb(e){let t=e.reduce((e,t)=>e+t.area,0)||1,n=n=>e.reduce((e,t)=>e+n(t)*t.area,0)/t,r=[0,1,2].map(e=>n(t=>t.rgb[e])),i=n(e=>Math.cos(e.a*Math.PI/45)),a=n(e=>Math.sin(e.a*Math.PI/45));return{warm:(r[0]-r[2])/255,light:fb(r),contrast:n(e=>Math.hypot(...e.rgb.map((e,t)=>e-r[t])))/255,full:t,mass:Math.max(0,...e.map(e=>e.area))/t,round:n(e=>e.form===`circle`||e.form===`half`?1:e.form===`tri`?.3:0)+e.filter(e=>e.form===`circle`||e.form===`half`).length*.05,tilt:Math.abs(Math.atan2(a,i)*45/Math.PI)}}var mb={warm:[-.01,.38,.61],light:[.27,.43,.59],contrast:[.21,.31,.47],full:[.085,.135,.205],mass:[.33,.41,.505],round:[0,.12,.52],tilt:[12,19,34.5]};function hb(e){let t=pb(e);return Object.fromEntries(Object.entries(t).map(([e,t])=>{let[n,r,i]=mb[e];return[e,db(t<r?.5*(t-n)/(r-n):.5+.5*(t-r)/(i-r),0,1)]}))}var gb=60/108/4,_b={rect:`bass`,strip:`arp`,line:`rhythm`,circle:`chord`,half:`chord`,tri:`melody`},vb=(e,t,n)=>Math.min(n,Math.max(t,e)),yb=(e,t,n)=>e+(t-e)*n,bb=e=>(e=vb(e,0,1))*e*(3-2*e),xb=[[2,3,4,6,7,8,11,12,13,14,16,18,21,22,24,28],[2,3,4,6,7,8,9,12,14,16,18,21,24,28],[2,3,4,6,8,9,10,12,14,16,18,20,24,27],[2,3,4,5,6,8,9,10,12,15,16,18,20,24,30]],Sb=[[1,2,3,4,7,11],[1,2,3,4,7,9],[1,2,3,4,6,9],[1,2,3,4,5,9]],Cb={bass:[3,7],chord:[4,12],arp:[8,24],melody:[12,30],motif:[8,18],late:[12,24]},wb=[{bass:32,arp:24,melody:48,chord:64,rhythm:16,motif:32},{bass:32,arp:28,melody:40,chord:48,rhythm:16,motif:36},{bass:24,arp:20,melody:40,chord:56,rhythm:12,motif:28},{bass:40,arp:12,melody:28,chord:48,rhythm:20,motif:44}],Tb={bass:[1.2,2.6],arp:[1,2],chord:[1.5,3],melody:[2,4],rhythm:[1,1]},Eb={bass:1,arp:.6,chord:.9,melody:.7,rhythm:.08},e8=[`low`,`tick`,`snap`,`hat`];function t8(...e){let t=17;for(let n of e)t=((t+n+1)*48271+11)%0x7fffffff;return(t=t*16807%0x7fffffff)/0x7fffffff}var n8=e=>Math.min(3,Math.floor(e.warm*4)),r8=e=>440*2**((23+Math.round(e.light*8)-69)/12);function i8(e,[t,n],r){let i=xb[e].filter(e=>e>=t&&e<=n);return i[vb(Math.floor(r*i.length),0,i.length-1)]}function a8(e,t,n){let r={10:14,[-5]:4,5:12,[-2]:6}[t],i=xb[n8(e)].filter(e=>e>=r);return r8(e)*i[Math.min(n,i.length-1)]}function o8(e){let t=hb(e),n=Math.floor(e.reduce((e,t)=>e+t.x*7919+t.y*104729+t.area*1299709,0)),r=vb((1-t.contrast)*.65+t8(n,1)*.35,0,1);return{seed:n,first:t,bars:52+4*Math.round(r*6),peak:yb(.68,.42,t.contrast),height:yb(.74,1,t.contrast),twice:t.contrast>.6,length:wb[Math.min(3,Math.floor(t.tilt*4))],swing:yb(0,.1,t.tilt)}}function s8(e,t){let n=Math.floor(t/e.bars),r=t%e.bars/e.bars,i=(e,t,n)=>bb(r<e?(r-t)/(e-t):(n-r)/(n-e)),a=e.height*(e.twice?Math.max(i(e.peak*.85,.04,.72)*.86,i(.76,.48,.98)):i(e.peak,.04,.97)),o=e.twice?.76:e.peak,s=a<.16?r<.5?`вступление`:`возврат`:r>o+.04?a>.4?`развитие`:`возврат`:a>.6?`тема`:`рост`;return{round:n,p:r,e:.04+.96*a,part:s}}function c8(e,t,n,r){let i=_b[n.form],a=vb((Math.sqrt(n.area)-.03)/.26,0,1),o=e.length[i],s={id:n.id,channel:i,L:o,at:vb(Math.floor(n.x*o),0,o-1),big:a,len:yb(...Tb[i],a)*(r>9?.85:1),vel:yb(.6,1,a),bright:vb(.7+.5*t.light+.25*t.warm,.6,1.4)};return i===`rhythm`?s.drum=e8[vb(Math.floor(n.y*4),0,3)]:s.p=i8(n8(t),Cb[i],vb(n.y,0,.999)),s}function l8(e,t,n){let r=t.find(e=>e.id===n),i=hb(t);if(!r)return null;let{p:a,len:o,...s}=c8(e,i,r,t.length);return{...s,len:Math.min(o,6),hz:a?a*r8(i):0}}function u8(e,t,n){let r=e.length.rhythm===16?12:e.length.rhythm,i=Math.round(yb(.42,.26,t)*r),a=Math.floor(t8(e.seed,Math.floor(n/8),7)*r),o=[];for(let e=0;e<16;e++){let t=(n*16+e+a)%r;t*i%r<i&&o.push({step:e,g:t,first:!t})}return o}function d8(e,t,n,r=new Set){let i=hb(t),a=s8(e,n),{e:o,round:s,part:c}=a,l=r8(i),u=n8(i),d=n*16,f=[],p=t.length,m=1-i.full,h=[...t].sort((e,t)=>e.id-t.id),g=Math.floor(t8(e.seed,s,2)*Math.min(4,p));h.unshift(...h.splice(g,1));let _=(e,t,n)=>{let r=((t-d)%e.L+e.L)%e.L;for(let t=r;t<16;t+=e.L)f.push({...e,step:t,...n})};h.forEach((t,n)=>{let a=n<2?-.12:.08+.56*(n-1)/Math.max(1,p-1),s=Math.max(vb((o-a)/.14,0,1),+!!r.has(t.id))*(r.has(t.id)?1.3:1);if(s<=.02)return;let c=c8(e,i,t,p),l=Math.floor(d/c.L);if(c.vel*=s,c.p&&t8(e.seed,t.id,l,3)<.05+.3*i.contrast){let n=xb[u].filter(e=>e>=Cb[c.channel][0]&&e<=Cb[c.channel][1]);c.p=n[vb(n.indexOf(c.p)+(t8(e.seed,t.id,l,4)<.5?-1:1),0,n.length-1)]}_(c,c.at);let f=bb((o-.05)/.45),m=c.channel===`bass`||c.channel===`chord`,h=Math.round(m?(1.5+2.5*i.full)*f:(1-c.big)*(1+3.2*i.full)*f),g=(m?[4,6,3,8]:[3,5,6,2])[Math.floor(t8(e.seed,t.id,5)*4)];for(let e=1;e<=h;e++)_(c,c.at+e*g,{vel:c.vel*(m?.84:.68)**e})});let v=bb((o-.5)/.22);if(v>.02&&p){let r=c===`развитие`,a=e.length.motif,o=(s+Math.floor(n/8))%4,l=[...t].filter(e=>e.form!==`line`).sort((e,t)=>t.area-e.area).slice(0,5).sort((e,t)=>e.x-t.x);l.forEach((t,s)=>{if(r&&t8(e.seed,t.id,Math.floor(n/4),6)<.35)return;let c=o===1?1-t.y:t.y,d=o===2?l.length-1-s:s,f=Math.round((d+.45*t.x)/l.length*a*.72)+(o===3?2:0);_({id:t.id,channel:`melody`,L:a,len:yb(2,4,i.round),vel:.85*v,bright:.9+.3*i.light,p:i8(u,r?Cb.late:Cb.motif,vb(c,0,.999))},f)})}let y=f.reduce((e,t)=>e+Eb[t.channel]*t.vel**2*t.len,0)/16,b=vb(Math.sqrt((.03+.24*o**1.3)/Math.max(y,.02)),.2,1.3),x=i.mass,S=x>.72?8:4,C=[];for(let e=0;e<16;e+=S)C.push({step:e,vel:yb(.42,1,bb(o*1.4))*(e%8?.86:1)});let w=[],T=(e,t,n)=>{n>.02&&w.push({step:e,drum:t,vel:n})},E=e=>bb((o-e)/.25),D=yb(1,.7,x);for(let{step:t,first:r}of u8(e,x,n))T(t,`tick`,.3*E(.14)*D*(r?1:.7));for(let e=2;e<16;e+=x>.72?8:4)T(e,`hat`,.42*E(.3)*D);if(x<.72)for(let t=1;t<16;t+=2)T(t,`hat`,.16*E(.55)*(.6+.4*t8(e.seed,t,8)));for(let e of x>.72?[12]:[4,12])T(e,`snap`,.34*E(.5));return n%8==7&&[11,13,14,15].forEach((e,t)=>T(e,t%2?`low`:`snap`,(.2+.07*t)*E(.2))),{way:a,c:i,root:l,trueRoot:l,set:u,heavy:x,pulse:C,ticks:w,gain:b,sparse:m,notes:f.map(({p:e,L:t,at:n,big:r,...i})=>({...i,step:i.step,hz:e?e*l:0}))}}var f8=.12,p8=1.43,m8=.76,h8=44,g8=8,_8={bass:{level:.15,pan:0,room:.03,echo:0},arp:{level:.58,pan:.28,room:.14,echo:.34},rhythm:{level:.42,pan:-.28,room:.08,echo:.18},chord:{level:.36,pan:.08,room:.2,echo:.2},melody:{level:.56,pan:-.16,room:.24,echo:.4}},v8={low:[150,1.6,.16,4.2],snap:[1700,1.1,.12,.85],hat:[8200,.9,.05,.9],tick:[4300,7,.03,2.2]},y8=(e,t,n)=>e+(t-e)*n,b8=class{figures=()=>[];clock=null;onPlay=null;onBar=null;form=null;now=null;#e=[];#t=[];#n=[];#r=0;#i=0;#a=!1;#o=7;#s=new Map;#c=[];constructor(e,t=!1){this.ctx=e,this.#f(),this.metal=new ub(this.ctx,this.touch,this.white),this.metal.time=()=>this.#l,t&&setInterval(()=>this.tick(),25)}get#l(){return this.clock??this.ctx.currentTime}#u(e,...t){let n=this.ctx.createGain();return n.gain.value=e,t.forEach(e=>n.connect(e)),n}#d(e,t,n){let r=this.ctx.createBiquadFilter();return r.type=`lowpass`,r.frequency.value=e,r.Q.value=t,r.connect(n),r}#f(){let e=this.ctx,t=e.sampleRate*6;this.white=e.createBuffer(1,t,e.sampleRate);let n=this.white.getChannelData(0);for(let e=0;e<t;e++)n[e]=Math.random()*2-1;let r=e.createDynamicsCompressor();r.threshold.value=-12,r.ratio.value=8,r.connect(this.#u(m8,e.destination));let i=this.#u(.9,r),a=e.createBuffer(2,e.sampleRate*1.5,e.sampleRate);for(let e=0;e<2;e++){let t=a.getChannelData(e),n=0;for(let e=0;e<t.length;e++){let r=e/t.length;n+=(Math.random()*2-1-n)*(.5-.44*r),t[e]=n*(1-r)**2.6}}let o=e.createConvolver();o.buffer=a,o.connect(i),this.touch=this.#u(1,i,this.#u(.5,o)),this.back=[i,o].map(e=>this.#u(1,e)),this.out=this.#u(0,this.back[0]),this.kick=this.#u(.21,this.out),this.duck=this.#u(1,this.out),this.tone=this.#d(3e3,.4,this.duck),this.wetOut=this.#u(0,this.back[1]),this.wet=this.#u(1,this.wetOut);let s=e.createDelay(1),c=this.#d(5200,.5,this.tone);s.delayTime.value=gb*3,s.connect(c),this.feedback=this.#u(.34,s),c.connect(this.feedback),c.connect(this.wet),this.bus={};for(let[t,n]of Object.entries(_8)){let r=e.createStereoPanner();r.pan.value=n.pan,r.connect(this.tone),r.connect(this.#u(n.room,this.wet)),r.connect(this.#u(n.echo,s)),this.bus[t]=this.#u(n.level,r)}this.droneOut=this.#u(0,this.duck,this.#u(.35,this.wet)),this.droneTone=this.#d(300,.5,this.droneOut)}#p(e,t,n,r){this.#c.length||Sb[0].forEach((e,t)=>{let n=this.#u(0,this.droneTone),i=this.#u(0,n.gain),a=this.ctx.createOscillator(),o=[0,1].map(()=>{let e=this.ctx.createOscillator();return e.type=t<3?`triangle`:`sine`,e.connect(n),e.start(r),e});a.frequency.value=.041+.023*t,a.connect(i),a.start(r),this.#c.push({o,g:n,sway:i,fresh:!0})}),this.#c.forEach((i,a)=>{let o=Sb[t][a],s=[.1,.26,.26,.26,.16,.12][a];i.o.forEach((t,a)=>{i.fresh?t.frequency.setValueAtTime(e*o,r):t.frequency.setTargetAtTime(e*o,r,.9),t.detune.setTargetAtTime((a?1:-1)*y8(1,9,n),r,.5)}),i.g.gain.setTargetAtTime(s*.6,r,1),i.sway.gain.setTargetAtTime(s*.35,r,1),i.fresh=!1})}get playing(){return this.#a}timeOf(e){return this.#i+e*gb}get time(){return this.#l}get late(){return this.ctx.outputLatency||0}get step(){return(this.#l-(this.ctx.outputLatency||0)-this.#i)/gb}when(e){return this.timeOf(e)+(e%2?(this.form?.swing??0)*gb:0)}start(e=0,t=o8(this.figures()),n=.12){let r=this.#l;this.form=t,this.#i=r+n-e*16*gb,this.#r=e*16,this.#e=[],this.#t=[],this.#s.clear(),this.now=null,this.#a=!0;for(let e of[this.out,this.wetOut])e.gain.setTargetAtTime(p8,r,.4)}stop(){let e=this.#l;this.#a=!1,this.#e=[],this.#t=[];for(let t of this.#n)t.from>e&&t.src.forEach(t=>{try{t.stop(e)}catch{}});for(let t of[this.out,this.wetOut])t.gain.setTargetAtTime(0,e,.25);for(let t of this.#c)for(let n of t.o)n.stop(e+2);this.#c=[]}get muted(){return this.#m}set muted(e){this.#m=e;for(let t of this.back)t.gain.setTargetAtTime(+!e,this.#l,.12)}#m=!1;leave(){for(let e of[this.out,this.wetOut])e.gain.setTargetAtTime(0,this.#l,.6)}calm(){}tick(){if(!this.#a)return;let e=this.#l;if(this.timeOf(this.#r)<e-.3){let t=Math.ceil(this.#r/16)*16;this.#i=e+.06-t*gb,this.#r=t}for(;this.timeOf(this.#r)<e+f8;){let t=this.#r++,n=t%16,r=this.timeOf(t);if(n===0&&this.#h(t/16,r),r<e)continue;let i=this.now,a=n%2?this.form.swing*gb:0;for(let e of i.pulse)e.step===n&&this.#v(r,e.vel,i);for(let e of i.ticks)e.step===n&&this.#y({id:-1,channel:`rhythm`,drum:e.drum,vel:e.vel,len:1,bright:1},r+a,t,1);for(let e of i.notes)e.step===n&&this.#y(e,r+a,t,i.gain)}this.#n=this.#n.filter(t=>t.to>e)}#h(e,t){for(let[t,n]of this.#s)e>=n&&this.#s.delete(t);let n=d8(this.form,this.figures(),e,new Set(this.#s.keys())),{c:r,way:{e:i}}=n,a=this.now;if(a&&e%8&&n.root!==a.root){let e=a.root/n.root;n.root=a.root;for(let t of n.notes)t.hz*=e}n.bar=e,this.now=n,this.metal.tune=(e,t)=>a8(r,e,t)*n.root/n.trueRoot,(!a||a.root!==n.root||a.set!==n.set||Math.abs(a.c.contrast-r.contrast)>.05)&&this.#p(n.root,n.set,r.contrast,t);let o=(e,n,r=1.1)=>e.setTargetAtTime(n,t,r);o(this.droneOut.gain,y8(.055,.022,i)),o(this.droneTone.frequency,y8(420,1800,i)*y8(.75,1.5,r.light)),o(this.tone.frequency,y8(2200,3400,r.light)*y8(3,5,r.light)**Math.min(1,i*1.2)),o(this.wet.gain,y8(1,.6,r.light)),o(this.feedback.gain,y8(.18,.42,n.sparse)),this.onBar?.(n)}spot(e){this.now&&this.#s.set(e,this.now.bar+1+g8)}enter(e){if(!this.#a||!this.now)return;this.spot(e);let t=l8(this.form,this.figures(),e),n=this.#l;if(!t)return;let r=Math.ceil((n+.01-this.#i)/gb);this.#y(t,this.timeOf(r),r,1)}heard(){let e=this.#l-(this.ctx.outputLatency||0),t=this.#e.filter(t=>t.t<=e);return t.length&&(this.#e=this.#e.filter(t=>t.t>e)),t.filter(t=>e-t.t<.2)}breath(){let e=this.#l-(this.ctx.outputLatency||0);for(;this.#t.length>1&&this.#t[1].t<=e;)this.#t.shift();let t=this.#t[0],n=t?e-t.t:-1;return n<0?0:t.vel*Math.min(1,n/.05)*Math.exp(-n/.3)}#g(){return this.#o=this.#o*16807%0x7fffffff,this.#o/0x7fffffff}#_(e,t,n,r,i){let a=this.ctx.createOscillator();return a.type=e,a.frequency.value=t,a.connect(i),a.start(n),a.stop(r),a}#v(e,t,n){let r=this.#u(0,this.kick),i=n.root*2,a=e+y8(.24,.55,n.heavy);r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(t,e+.012),r.gain.exponentialRampToValueAtTime(1e-4,a);let o=this.#_(`sine`,i,e,a+.01,r);o.frequency.setValueAtTime(i*y8(2.6,1.7,n.heavy),e),o.frequency.exponentialRampToValueAtTime(i,e+.07);let s=this.#u(0,this.kick);s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(t*.6,e+.006),s.gain.exponentialRampToValueAtTime(1e-4,e+.13),this.#_(`triangle`,n.root*6,e,e+.14,this.#d(900,.5,s));let c=this.duck.gain;c.setTargetAtTime(1-y8(.22,.42,n.heavy)*t,e,.012),c.setTargetAtTime(1,e+.07,y8(.1,.2,n.heavy)),this.#t.push({t:e,vel:t}),this.onPlay?.({t:e,channel:`pulse`,id:-1,hz:i,vel:t})}#y(e,t,n,r){if(this.#n.length>=(e.id<0?32:h8))return;let i=this.now.c.round,a=e.vel*r,o=e.len*gb,s=this.#u(0,this.bus[e.channel]),c=s.gain;c.setValueAtTime(0,t);let l,u,d=(e,n)=>{l=t+e+n,c.linearRampToValueAtTime(a,t+e),c.exponentialRampToValueAtTime(1e-4,l)},f=(n,r,i)=>{if(e.hz*n>9e3)return[];let a=this.#u(0,s);return a.gain.setValueAtTime(r,t),a.gain.exponentialRampToValueAtTime(1e-4,t+i),[this.#_(`sine`,e.hz*n,t,t+i+.01,a)]},p=.6+.7*this.now.c.contrast;if(e.channel===`bass`){d(.004,o+y8(.09,.16,i));let n=this.#d(300,2.2,s);n.frequency.setValueAtTime(y8(2300,1500,i)*e.bright,t),n.frequency.exponentialRampToValueAtTime(240,t+y8(.1,.17,i)),u=[this.#_(i>.6?`triangle`:`square`,e.hz,t,l+.01,n)]}else if(e.channel===`arp`){d(.002,o+y8(.1,.24,i));let n=this.#_(`sine`,e.hz,t,l+.01,s),r=this.#u(0,n.frequency),a=e.hz*2*(.5+1.5*this.now.c.contrast);r.gain.setValueAtTime(a,t),r.gain.exponentialRampToValueAtTime(a*.02,t+.12),u=[n,this.#_(`sine`,e.hz*2,t,l+.01,r),...f(4,.2*p,.07)]}else if(e.channel===`melody`)d(.002,o+y8(.3,.55,i)),u=[this.#_(`sine`,e.hz,t,l+.01,s),...f(3,.32*p,.22),...f(6,.16*p,.08)];else if(e.channel===`chord`){d(.003,o+y8(.16,.32,i));let n=Math.round(e.hz/this.now.root)%2?2:1.5;u=[this.#_(`triangle`,e.hz,t,l+.01,s),this.#_(`triangle`,e.hz*n,t,l+.01,this.#u(.7,s)),...f(4,.22*p,.12)]}else{let[n,r,i,o]=v8[e.drum],d=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter();l=t+i,f.type=`bandpass`,f.Q.value=r,f.frequency.value=n*(e.drum===`low`?1:e.bright**.4),c.linearRampToValueAtTime(a*o,t+.0015),c.exponentialRampToValueAtTime(1e-4,l),d.buffer=this.white,d.connect(f).connect(s),d.start(t,this.#g()*5,i+.02),u=[d]}this.#n.push({from:t,to:l,src:u}),e.id>=0&&this.#e.push({id:e.id,vel:Math.min(1,e.vel),t}),this.onPlay?.({...e,t,step:n})}},x8=`
attribute vec3 aPos; attribute vec3 aNor; attribute vec3 aCol; attribute vec3 aMark;
uniform mat4 uBody; uniform mat4 uProj; uniform mat3 uTurn; uniform float uLit; uniform mediump float uDark;
varying vec3 vCol; varying vec3 vMark;
void main() {
  vMark = aMark;
  vec3 n = uTurn * aNor, p = uTurn * aPos;
  vec3 l = normalize(vec3(-0.9, 1.7, 2.6) - p);
  float wrap = (dot(n, l) + 0.45) / 1.45;
  float rest = (0.80 + 0.45) / 1.45;
  float sky = 0.5 + 0.5 * n.y;
  float shade = 0.36 + 0.60 * max(wrap, 0.0) / rest + 0.08 * sky;
  vCol = aCol * mix(mix(1.0, shade, uLit), uLit, uDark);
  gl_Position = uProj * (uBody * vec4(aPos, 1.0));
}`,S8=[-.28,.53,.8],C8=.42,w8=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],T8=`
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.13 + 7.1) * 0.3 + noise(p * 4.31 + 3.7) * 0.15; }
float grain(float t, float px) {
  vec2 c = floor(gl_FragCoord.xy / px);
  float f = floor(t * 14.0);
  return hash(c + vec2(f * 17.0 - floor(f * 17.0 / 911.0) * 911.0, f * 31.0 - floor(f * 31.0 / 773.0) * 773.0)) - 0.5;
}`,E8=`
precision highp float;
varying vec3 vCol; varying vec3 vMark;
uniform mediump float uDark; uniform float uTime; uniform float uPx;
${T8}
void main() {
  if (uDark > 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, vCol.r); return; }
  // vMark.z is the plate number, 0 is the black square: almost smooth, as in the game
  vec2 p = vMark.xy + vMark.z * vec2(17.0, 29.0);
  float own = step(0.5, vMark.z);
  float tooth = noise(p * vec2(1.1, 16.0)) * 0.6 + fbm(p * 2.6) * 0.8;
  vec3 c = vCol * mix(1.0, 0.9 + tooth * 0.13, own);
  c += grain(uTime, uPx) * mix(0.018, 0.09, own);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`,ex=`
precision highp float;
varying vec3 vCol; varying vec3 vMark;
uniform float uTime; uniform float uPx;
${T8}
void main() {
  if (vMark.z < -1.5) {
    float rub = noise(vMark.xy * vec2(1.1, 16.0)) * 0.6 + fbm(vMark.xy * 2.6) * 0.8, a = -2.0 - vMark.z;
    a *= mix(0.55 + rub * 0.65, 1.0, a);
    gl_FragColor = vec4(clamp(vCol, 0.0, 1.0) * a, a);
    return;
  }
  if (vMark.z < 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, vCol.r); return; }
  vec2 p = vMark.xy + vMark.z * vec2(17.0, 29.0);
  float tooth = noise(p * vec2(1.1, 16.0)) * 0.6 + fbm(p * 2.6) * 0.8;
  vec3 c = vCol * (0.9 + tooth * 0.13) + grain(uTime, uPx) * 0.09;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`,tx=8,nx=`
attribute vec3 aPos;
varying vec2 vUv;
void main() { vUv = aPos.xy * 0.5 + 0.5; gl_Position = vec4(aPos.xy, 0.0, 1.0); }`,rx=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uMap;
uniform vec4 uCrop; uniform vec4 uRing[${tx}]; uniform vec3 uPaper; uniform vec2 uSpot; uniform vec2 uShift;
uniform float uWide[${tx}]; uniform float uAspect; uniform float uTime; uniform float uPx; uniform float uReach; uniform float uHaze; uniform float uWhite; uniform float uGrain; uniform vec3 uHole;
${T8}
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0), uv = vUv, unit = vec2(uAspect, 1.0);
  if (uHaze > 0.001) {
    vec2 d = (p - uSpot) / uReach;
    float m = uHaze * exp(-dot(d, d) * 1.6);
    vec2 n = vec2(fbm(p * 9.0 + vec2(0.0, -uTime * 0.35)), fbm(p * 9.0 + vec2(31.0, -uTime * 0.3))) - 0.5;
    uv += n * m * 0.045 / unit;
  }
  for (int i = 0; i < ${tx}; i++) {
    if (uRing[i].w <= 0.0) continue;
    vec2 d = p - uRing[i].xy;
    float len = length(d), w = (len - uRing[i].z) / uWide[i];
    uv += d / max(len, 0.001) * sin(w * 2.2) * exp(-w * w) * uRing[i].w / unit;
  }
  // beyond the edge the picture goes on as a reflection
  uv = 1.0 - abs(mod(uv + uShift, 2.0) - 1.0);
  vec3 c = texture2D(uMap, uCrop.xy + clamp(vec2(uv.x, 1.0 - uv.y), 0.001, 0.999) * uCrop.zw).rgb;
  // edges are darkened exactly as in the intro
  float shade = smoothstep(0.42, 0.0, vUv.y) * 0.62 + smoothstep(0.84, 1.0, vUv.y) * 0.5;
  c *= (1.0 - shade) * (1.0 - 0.22 * smoothstep(0.25, 0.75, length(p)));
  // a square window in the dark: half sides and canvas height
  vec2 rim = clamp((uHole.xy - abs(p)) * uHole.z + 0.5, 0.0, 1.0);
  c = mix(vec3(0.043, 0.039, 0.039), c, rim.x * rim.y);
  c = mix(c, uPaper, uWhite);
  c += grain(uTime, uPx) * uGrain;
  gl_FragColor = vec4(c, 1.0);
}`,ix=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],ax={body:ix,proj:ix,turn:[1,0,0,0,1,0,0,0,1],lit:0},ox=class{#e;#t={};#n={};#r={};#i;#a;#o;#s;#c=new Float32Array;#l=!1;#u=null;#d=null;#f=!0;#p=!1;constructor(e){if(this.canvas=e,this.#e=e.getContext(`webgl`,{alpha:!1,antialias:!0,stencil:!0,powerPreference:`high-performance`}),!this.#e)throw Error(`no webgl`);this.#h(),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.#l=!0}),e.addEventListener(`webglcontextrestored`,()=>{this.#h(),this.#l=!1})}#m(e,t,n){let r=this.#e,i=r.createProgram(),a={};for(let[n,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,t]]){let e=r.createShader(n);if(r.shaderSource(e,a),r.compileShader(e),!r.getShaderParameter(e,r.COMPILE_STATUS)&&!r.isContextLost())throw Error(r.getShaderInfoLog(e));r.attachShader(i,e)}[`aPos`,`aNor`,`aCol`,`aMark`].forEach((e,t)=>r.bindAttribLocation(i,t,e)),r.linkProgram(i);for(let e of n)a[e]=r.getUniformLocation(i,e);return[i,a]}#h(){let e=this.#e;[this.#a,this.#t]=this.#m(x8,E8,[`uBody`,`uProj`,`uTurn`,`uLit`,`uDark`,`uTime`,`uPx`]),[this.#i,this.#r]=this.#m(x8,ex,[`uBody`,`uProj`,`uTurn`,`uLit`,`uDark`,`uTime`,`uPx`]),[this.#o,this.#n]=this.#m(nx,rx,[`uMap`,`uCrop`,`uRing`,`uWide`,`uPaper`,`uSpot`,`uShift`,`uAspect`,`uTime`,`uPx`,`uReach`,`uHaze`,`uWhite`,`uGrain`,`uHole`]),this.#s=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.#s);for(let t=0;t<4;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,3,e.FLOAT,!1,48,t*12);e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let[t,n]of[[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE],[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR]])e.texParameteri(e.TEXTURE_2D,t,n);e.enable(e.DEPTH_TEST),e.clearColor(0,0,0,1),this.#f=!0}look(e){if(this.#u!==e){if(this.#u=e,this.#f=!0,this.#d=e.image,e.still){let t=Math.min(1,2048/Math.max(e.w,e.h)),n=document.createElement(`canvas`);n.width=Math.round(e.w*t),n.height=Math.round(e.h*t),n.getContext(`2d`).drawImage(e.image,0,0,n.width,n.height),this.#d=n}else if(e.image.requestVideoFrameCallback){this.#p=!0;let t=()=>{this.#f=!0,this.#u===e&&e.image.requestVideoFrameCallback(t)};e.image.requestVideoFrameCallback(t)}}}#g(){let e=this.#e,t=this.#u;!t.still&&t.image.readyState<2||!this.#f&&(t.still||this.#p)||(e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,this.#d),this.#f=!1)}size(e,t){(this.canvas.width!==e||this.canvas.height!==t)&&(this.canvas.width=e,this.canvas.height=t)}clear(){let e=this.#e;this.#l||e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT|e.STENCIL_BUFFER_BIT)}draw(e,{body:t,proj:n,turn:r,lit:i},a){if(this.#l)return;let o=this.#e,s=e.reduce((e,t)=>e+t.poly.length,0),c=(6+s*15+s*9*e.length)*12;this.#c.length<c&&(this.#c=new Float32Array(c));let l=this.#c,u=0,d=[0,0,0],f=(e,t,n,r=d)=>{l[u++]=e[0],l[u++]=e[1],l[u++]=e[2],l[u++]=t[0],l[u++]=t[1],l[u++]=t[2],l[u++]=n[0],l[u++]=n[1],l[u++]=n[2],l[u++]=r[0],l[u++]=r[1],l[u++]=r[2]};for(let e of[[-1,-1,0],[1,-1,0],[1,1,0],[-1,-1,0],[1,1,0],[-1,1,0]])f(e,d,d);for(let t of e){let e=t.rgb.map(e=>e/255),{front:n,back:r,normal:i}=t,a=i.map(e=>-e),o=n.length,s=t.mark;for(let t=1;t<o-1;t++)f(n[0],i,e,s[0]),f(n[t],i,e,s[t]),f(n[t+1],i,e,s[t+1]),f(r[0],a,e,s[0]),f(r[t+1],a,e,s[t+1]),f(r[t],a,e,s[t]);for(let t=0;t<o;t++){let a=n[t],c=n[(t+1)%o],l=r[t],u=r[(t+1)%o],d=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],p=[d[1]*i[2]-d[2]*i[1],d[2]*i[0]-d[0]*i[2],d[0]*i[1]-d[1]*i[0]],m=Math.hypot(...p)||1,h=[p[0]/m,p[1]/m,p[2]/m],g=s[t],_=s[(t+1)%o];f(a,h,e,g),f(l,h,e,g),f(c,h,e,_),f(c,h,e,_),f(l,h,e,g),f(u,h,e,_)}}let p=u/12,m=[],h=[0,3,6].map(e=>r[e]*S8[0]+r[e+1]*S8[1]+r[e+2]*S8[2]);for(let t of e){let n=u/12;for(let e=1;e<t.front.length-1;e++)f(t.front[0],t.normal,h),f(t.front[e],t.normal,h),f(t.front[e+1],t.normal,h);let r=u/12;for(let n of e)n.layer>t.layer&&this.#v(n,t,h,f);u/12>r&&m.push([n,r-n,r,u/12-r])}o.viewport(0,0,this.canvas.width,this.canvas.height),this.clear(),o.bufferData(o.ARRAY_BUFFER,l.subarray(0,u),o.DYNAMIC_DRAW),this.#_(a),o.useProgram(this.#a),o.uniform1f(this.#t.uTime,a.time),o.uniform1f(this.#t.uPx,a.px),o.uniformMatrix4fv(this.#t.uBody,!1,t),o.uniformMatrix4fv(this.#t.uProj,!1,n),o.uniformMatrix3fv(this.#t.uTurn,!1,r),o.uniform1f(this.#t.uLit,i),o.uniform1f(this.#t.uDark,0),o.drawArrays(o.TRIANGLES,6,p-6),!m.length||i<=0||(o.enable(o.STENCIL_TEST),o.depthMask(!1),o.uniform1f(this.#t.uDark,1),m.forEach(([e,t,n,r],i)=>{o.colorMask(!1,!1,!1,!1),o.depthFunc(o.LEQUAL),o.stencilFunc(o.ALWAYS,i+1,255),o.stencilOp(o.KEEP,o.KEEP,o.REPLACE),o.drawArrays(o.TRIANGLES,e,t),o.colorMask(!0,!0,!0,!0),o.disable(o.DEPTH_TEST),o.enable(o.BLEND),o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE),o.stencilFunc(o.EQUAL,i+1,255),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.drawArrays(o.TRIANGLES,n,r),o.disable(o.BLEND),o.enable(o.DEPTH_TEST)}),o.disable(o.STENCIL_TEST),o.depthMask(!0),o.depthFunc(o.LESS))}spirits(e,{body:t,proj:n,turn:r,lit:i},{time:a,px:o}){if(this.#l||!e.length)return;let s=this.#e,c=this.#r;s.useProgram(this.#i),s.uniform1f(c.uTime,a),s.uniform1f(c.uPx,o),s.uniform1f(c.uLit,i),s.uniform1f(c.uDark,0),s.uniformMatrix4fv(c.uBody,!1,t),s.uniformMatrix4fv(c.uProj,!1,n),s.uniformMatrix3fv(c.uTurn,!1,r),s.bufferData(s.ARRAY_BUFFER,new Float32Array(e),s.DYNAMIC_DRAW),s.enable(s.BLEND),s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE),s.drawArrays(s.TRIANGLES,0,e.length/12),s.disable(s.BLEND)}#_({crop:e,shift:t,paper:n,white:r,grain:i,hole:a=[9,9],time:o,px:s,air:c}){let l=this.#e,u=this.#n,d=new Float32Array(32),f=new Float32Array(tx).fill(1);c.rings.slice(-8).forEach((e,t)=>{d.set([e.at[0],e.at[1],e.radius,e.force],t*4),f[t]=e.wide}),l.useProgram(this.#o),this.#g(),l.uniform1i(u.uMap,0),l.uniform4fv(u.uCrop,e),l.uniform4fv(u.uRing,d),l.uniform1fv(u.uWide,f),l.uniform3fv(u.uPaper,n),l.uniform2fv(u.uSpot,c.spot),l.uniform2fv(u.uShift,t),l.uniform1f(u.uAspect,this.canvas.width/this.canvas.height),l.uniform1f(u.uTime,o),l.uniform1f(u.uPx,s),l.uniform1f(u.uReach,c.reach),l.uniform1f(u.uHaze,c.haze),l.uniform1f(u.uWhite,r),l.uniform1f(u.uGrain,i),l.uniform3f(u.uHole,a[0],a[1],this.canvas.height),l.disable(l.DEPTH_TEST),l.drawArrays(l.TRIANGLES,0,6),l.enable(l.DEPTH_TEST)}world(e){this.draw([],ax,e)}#v(e,t,n,r){let i=t.normal,a=w8(i,n);if(a<.1)return;let o=0,s=e.front.map(e=>{let r=Math.max(0,w8(i,[e[0]-t.front[0][0],e[1]-t.front[0][1],e[2]-t.front[0][2]])/a);return o+=r,[e[0]-n[0]*r,e[1]-n[1]*r,e[2]-n[2]*r]}),c=s.length,l=s.map((e,t)=>{let n=s[(t+1)%c],r=n[0]-e[0],i=n[1]-e[1],a=Math.hypot(r,i)||1;return[i/a,-r/a,a]}),u=Math.min(.04,.003+o/c*.16),d=l.reduce((e,t)=>e+t[2],0),f=Math.abs(s.reduce((e,t,n)=>{let r=s[(n+1)%c];return e+t[0]*r[1]-r[0]*t[1]},0))/2/(d||1),p=Math.min(u,f*.9),m=C8*Math.min(1,f/u+.15),h=e=>s.map((t,n)=>{let r=l[(n+c-1)%c],i=l[n],a=e/Math.max(.35,1+r[0]*i[0]+r[1]*i[1]);return[t[0]+(r[0]+i[0])*a,t[1]+(r[1]+i[1])*a,t[2]]}),g=h(-p),_=h(u),v=[m,0,0],y=[0,0,0];for(let e=1;e<c-1;e++)r(g[0],i,v),r(g[e],i,v),r(g[e+1],i,v);for(let e=0;e<c;e++){let t=(e+1)%c;r(g[e],i,v),r(_[e],i,y),r(g[t],i,v),r(g[t],i,v),r(_[e],i,y),r(_[t],i,y)}}},Q=.06,sx=Q*.3,cx=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])<80,lx=Math.PI/180,ux=20*lx,dx=50*lx,fx=Q*.1,px=Q*.2,mx=Q*1.6,hx=2*Math.PI,gx=[-1,1,.04,1.8],_x=e=>((e+Math.PI)%hx+hx)%hx-Math.PI,vx=.012,yx=(e,t,n)=>e+(t-e)*n,bx=e=>Math.abs(_x(e.up-Math.PI/2))<=dx;function xx({x:e,y:t,up:n},[r,i,a,o]){let s=Math.cos(n)*Q,c=Math.sin(n)*Q;return[[r,a],[i,a],[i,o],[r,o]].map(([n,r])=>[e+c*n+s*r,t-s*n+c*r])}function Sx(e,t,n,r=0){return e.every(([i,a],o)=>{let[s,c]=e[(o+1)%e.length],l=Math.hypot(s-i,c-a);return l<1e-9||((s-i)*(n-a)-(c-a)*(t-i))/l>r})}var Cx=class{constructor(e,t,n){this.plate=e,this.body=t,this.hero=n;let r=n.size??1,[i,a]=n.walk;this.walk=[-i,i,.04,a].map(e=>e*r),this.hide=[-i+.02,i-.02,-a-.15,-.12].map(e=>e*r),this.poly=e.poly.filter((e,t,n)=>{let r=n[(t+1)%n.length];return Math.hypot(e[0]-r[0],e[1]-r[1])>1e-6});let o=this.poly,s=o.length;this.sides=o.map(([e,t],n)=>{let[r,i]=o[(n+1)%s];return{ax:e,ay:t,bx:r,by:i,long:Math.hypot(r-e,i-t),up:Math.atan2(e-r,i-t)}});let c=0;for(let e of this.sides)e.from=c,c+=e.long;this.long=c,this.corners=this.sides.map((e,t)=>({s:e.from,up:this.sides[(t+s-1)%s].up,turn:_x(e.up-this.sides[(t+s-1)%s].up)})).filter(e=>Math.abs(e.turn)>ux).map(e=>({s:e.s,up:e.up+e.turn/2})),this.walls=t.plates.filter(t=>t!==e&&!e.under.includes(t)).map(e=>({poly:e.poly,room:Math.min(e.margin,vx)}))}at(e){let t=(this.hero.span??0)*Q;if(!t)return this.point(e);let n=this.point(e-t),r=this.point(e+t);return{s:this.mod(e),x:(n.x+r.x)/2,y:(n.y+r.y)/2,up:Math.atan2(n.x-r.x,r.y-n.y)}}mod(e){return(e%this.long+this.long)%this.long}point(e){e=this.mod(e);let t=this.sides.findLast(t=>t.from<=e)??this.sides[0],n=(e-t.from)/t.long;return{s:e,x:yx(t.ax,t.bx,n),y:yx(t.ay,t.by,n),up:t.up}}work(e){let t=this.hero.size??1,[n,r,i,a]=this.hero.work.map(e=>e*t);return e>0?[-r,-n,i,a]:[n,r,i,a]}free(e,t){let n=xx(e,t);return this.walls.every(e=>l4(n,e.poly,e.room))}hidden(e){return xx(e,this.hide).every(([e,t])=>Sx(this.poly,e,t))}shelter(e){for(let t=0;t<=mx;t+=fx)for(let n of t?[t,-t]:[0]){let t=this.at(e+n);if(this.hidden(t))return{...t,s:e+n}}return null}stop(e,t=this.at(e).up){let n={...this.at(e),s:e,up:t};return this.free(n,this.walk)?(n.hide=this.shelter(e)??{...n,side:!0},n):null}passes(e,t){for(let n=1;n<6;n++){let r=this.at(yx(e.s,t.s,n/6));if(r.up=e.up+_x(t.up-e.up)*(n/6),!this.free(r,this.walk))return!1}return!0}route(e,t,n){let r=[];for(let i=e;r.length<n;){let e=i.s+t*sx,n,a=this.corners.map(e=>({...e,d:this.mod(t*(e.s-i.s))})).filter(e=>e.d>1e-6&&e.d<=(i.corner?px*1.5:.03)).sort((e,t)=>e.d-t.d)[0];if(a?(n=this.stop(i.s+t*a.d,a.up))&&(n.corner=!0):n=this.stop(i.corner?i.s+t*px:e),!n||!this.passes(i,n))break;r.push(n),i=n}return r}#e(e,t,n){let r=this.stop(e);if(!r)return null;for(let r=0;r<=n+.01;r+=.2){let n=this.stop(e+t*r*Q);if(!n||!bx(n)||!this.free(n,this.work(t)))return null}return{edge:this,s:e,way:t,first:r,air:this.free(r,gx)}}places(){return this.hero.corner?this.#n():this.#t()}#t(){let{need:e,ahead:t,back:n=.5}=this.hero,r=Math.ceil(this.long/fx),i=Array.from({length:r},(e,t)=>this.at(t/r*this.long)),a=this.long/r,o=i.map(e=>bx(e)&&this.free(e,this.walk)),s=[],c=[];for(let e=0;e<r;e++)if(o[e]&&(!o[(e+r-1)%r]||e===0&&o.every(Boolean))){let t=1;for(;t<r&&o[(e+t)%r];)t++;s.push([e,t])}for(let[r,i]of s)if(!(i*a<e*.06))for(let e of[1,-1]){let o=Q*n,s=Q*(t+.8);for(let n=o;n<=i*a-s;n+=Q*.25){let o=this.#e(e>0?r*a+n:(r+i-1)*a-n,e,t);o&&c.push(o)}}return c}#n(){let{corner:[e,t],falls:n}=this.hero,r=[];for(let i of this.corners)for(let a of[1,-1])for(let o of[0,.4]){let s=i.s-a*(e+o)*Q,c=i.s-a*(t+o)*Q;if(this.corners.some(t=>t!==i&&this.mod(a*(t.s-s))<(e+o+.2)*.06))continue;let l=this.#e(s,a,e-t);l&&(!n||(l.fall=this.#r(this.at(c),a)))&&r.push(l)}return r}#r(e,t){let n=Math.cos(e.up)*Q,r=Math.sin(e.up)*Q,i=e.x-r*t*.45+n*.15,a=e.y+n*t*.45+r*.15;for(let e=.2;e<=10;e+=.05){let t=a-e*Q;if([-.09,.09].some(e=>Sx(this.poly,i+e*.06,t)))return null;let n=this.body.plates.filter(e=>e!==this.plate&&Sx(e.poly,i,t)).sort((e,t)=>t.layer-e.layer)[0];if(n)return e>=1?{plate:n,x:i,y:t}:null}return null}},wx=3e-4,Tx=22,Ex=.34,e5=Q*.35,t5=[196,191,180],n5=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r5=(e,t,n,r=t,i=0)=>[e[0]+t[0]*n+r[0]*i,e[1]+t[1]*n+r[1]*i,e[2]+t[2]*n+r[2]*i];function i5(e){let t=e.poly,n=e.front.map((t,n)=>t.map((t,r)=>(t+e.back[n][r])/2)),[r,i]=t[0],a=0,o=1,s=2;for(let e=1;e<t.length;e++)for(let n=e+1;n<t.length;n++){let c=Math.abs((t[e][0]-r)*(t[n][1]-i)-(t[n][0]-r)*(t[e][1]-i));c>a&&(a=c,o=e,s=n),t.length>8&&(n+=6)}let c=[t[o][0]-r,t[o][1]-i],l=[t[s][0]-r,t[s][1]-i],u=c[0]*l[1]-l[0]*c[1],d=n[o].map((e,t)=>e-n[0][t]),f=n[s].map((e,t)=>e-n[0][t]),p=d.map((e,t)=>(e*l[1]-f[t]*c[1])/u),m=d.map((e,t)=>(f[t]*c[0]-e*l[0])/u);return{X:p,Y:m,N:e.normal,thick:Math.hypot(...e.front[0].map((t,n)=>t-e.back[0][n])),at:(e,t)=>r5(n[0],p,e-r,m,t-i)}}function a5(e,{x:t,y:n,up:r,down:i=0,back:a=0},o=1){let s=Math.cos(r)*Q*o,c=Math.sin(r)*Q*o,l=e.X.map((t,n)=>t*s+e.Y[n]*c),u=e.X.map((t,n)=>t*c-e.Y[n]*s);return l[2]<0&&(l[2]*=a),{foot:r5(r5(e.at(t,n),l,-i),e.N,-a*(e.thick/2+.004)),U:l,T:u,N:e.N}}var o5=class{list=[];sheet=0;sheer=1;field=null;clear(){this.list.length=0}#e(e,t,n,r){n===Z&&this.sheet&&(n=n.map((e,t)=>e+(t5[t]-e)*this.sheet)),this.list.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0]/255,n[1]/255,n[2]/255,r[0],r[1],r[2])}dim(e,t,n){this.#e(e,t,[n*255,0,0],[0,0,-1])}wash(e,t,n,r,i){this.#e(e,t,n,[r[0],r[1],-2-Math.min(1,i)])}shape(e,t,n,r,i){for(let a=1;a<e.length-1;a++)for(let o of[0,a,a+1])this.#e(e[o],t,n,[r[o][0]*Q*Tx,r[o][1]*Q*Tx,this.sheer<1?-2-this.sheer:i])}bar(e,t,[n,r,i,a],o,s,c){let l=Math.hypot(i-n,a-r)||1,u=(a-r)/l*(o/2),d=-(i-n)/l*(o/2),f=[[n+u,r+d],[i+u,a+d],[i-u,a-d],[n-u,r-d]];this.shape(f.map(([t,n])=>e(t,n)),t,s,[[0,0],[l,0],[l,o],[0,o]],c)}person(e,t,n,r,i,a){t.forEach((o,s)=>{let c=(s-t.length/2)*wx,l=n[o.name],u=(t,n)=>r5(r5(e.foot,e.T,t*i+a*Math.max(0,n),e.U,n),e.N,c);if(o.tri){let t=[[l[0],l[1]],[l[2],l[3]],[l[4],l[5]]];return this.shape(t.map(([e,t])=>u(e,t)),e.N,r[s],t,40+s)}if(!o.round)return this.bar(u,e.N,l,o.wide,r[s],40+s);let d=Array.from({length:18},(e,t)=>[o.round*Math.cos(t*Math.PI/9),o.round*Math.sin(t*Math.PI/9)]);this.shape(d.map(([e,t])=>u(l[0]+e,l[1]+t)),e.N,r[s],d,40+s)})}edgeOn(e,t,n){this.bar((t,n)=>r5(e.foot,e.T,t,e.U,n),e.N,[0,-.03,0,1.05*n],.06,t,55)}square(e,t,n,r){let i=[[-1,-1],[1,-1],[1,1],[-1,1]];this.shape(i.map(([r,i])=>r5(e,n,r,t,i)),r,Z,i,60)}shadow(e,t,n,r){if((r*=1-this.sheet)<=0)return;let i=[0,3,6].map(e=>n5(n.slice(e,e+3),S8)),a=r5(e.foot,e.U,.5);for(let n of t){let t=i5(n),o=t.N,s=n===this.field?.003:.0015,c=r5(n.front[0],o,s),l=n5(o,i);if(l<.1)return;let u=Math.max(0,n5(o,a.map((e,t)=>e-c[t]))/l),d=i.map((e,t)=>e-o[t]*l),f=Math.min(u,e5/(Math.hypot(...d)||1)),p=e=>r5(e,o,-n5(o,e.map((e,t)=>e-c[t])),d,-f),m=t.X[0]*t.Y[1]-t.Y[0]*t.X[1],h=t.at(0,0),g=e=>[((e[0]-h[0])*t.Y[1]-(e[1]-h[1])*t.Y[0])/m,((e[1]-h[1])*t.X[0]-(e[0]-h[0])*t.X[1])/m],_=Math.min(.04,.003+u*.16)/Q,v=(t,n)=>Array.from({length:16},(r,i)=>g(p(r5(a,e.T,t*Math.cos(i*Math.PI/8),e.U,n*Math.sin(i*Math.PI/8))))),y=v(.16+_,.5+_),b=v(Math.max(.03,.16-_/2),Math.max(.2,.5-_/2)),x=g(p(a)),S=r*Ex*Math.min(1,.16/_+.3);if(l4(y,n.poly,0))continue;let C=([e,n,r])=>{let i=t.at(e,n);return this.#e(r5(i,o,t.thick/2+s),o,[r*255,0,0],[0,0,-1])},w=(...e)=>{let t=s5(e,n.poly);for(let e=1;e<t.length-1;e++)C(t[0]),C(t[e]),C(t[e+1])};for(let e=0;e<16;e++){let t=(e+1)%16;w([...x,S],[...b[e],S],[...b[t],S]),w([...b[e],S],[...y[e],0],[...y[t],0]),w([...b[e],S],[...y[t],0],[...b[t],S])}return}}};function s5(e,t){return e.every(([e,n])=>Sx(t,e,n))||t.forEach(([n,r],i)=>{let[a,o]=t[(i+1)%t.length],s=([e,t])=>(a-n)*(t-r)-(o-r)*(e-n),c=[];e.forEach((t,n)=>{let r=e[(n+1)%e.length],i=s(t),a=s(r);i>=0&&c.push(t),i>=0!=a>=0&&c.push(t.map((e,t)=>e+(r[t]-e)*i/(i-a)))}),e=c}),e}var c5=.0375,l5=17,u5=h2/2+.15,d5=.25,f5=(e,t,n)=>e+(t-e)*n,$=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e);function p5(e,t,n){let r=(u5-e.o[2])/e.d[2],i=1/f5(1/l5,1/r,$(t/.6)),a=e.o.map((t,n)=>t+e.d[n]*i),o=$((t-.45)/.45),s=$((t-.8)/.2);return{at:[f5(a[0],n[0],o),f5(a[1],n[1],o),f5(a[2],n[2],s)],size:f5(d5,1,$(t/.6)),over:o}}function m5(e,t,n,r,i=null){let{body:a}=e,{plate:o}=n.edge,s=[];for(let e=0;e<5;e++)for(let n=0;n<8;n++)s.push([t.W*(.1+.2*e),t.H*(.1+.11*n),r()]);s.sort((e,t)=>e[2]-t[2]);let{x:c,y:l,up:u}=n.first,d=o.depth,f=1-d/a.far,p=c5/f,m=[(c+Math.cos(u)*p)*f,(l+Math.sin(u)*p)*f,d];for(let n of(function*(){i&&(yield i);for(let[n,r]of s)yield e.ray(n,r,t)})()){let e=!0;for(let t=0;e&&t<=60;t++){let{at:r,size:i}=p5(n,t/60,m),s=1-r[2]/a.far,c=r[0]/s,l=r[1]/s;e=a.plates.every(e=>{if(Math.abs(r[2]-e.depth)>a.slot/2+.03)return!0;if(e===o)return t>54||!Sx(e.poly,c,l,-.03);let n=c5*1.42*i/s*(t>54?.9:1),u=Array.from({length:8},(e,t)=>[c+n*Math.cos(t*Math.PI/4),l+n*Math.sin(t*Math.PI/4)]);return t>54&&e.layer<o.layer||l4(u,e.poly,.01)})}if(e)return n}return null}var h5=e=>e.foot.map((t,n)=>t+e.U[n]*c5/Q),{red:g5,ochre:_5,black:v5,blue:y5,lemon:b5,green:x5,pink:S5}=o2,C5=(e,t,n)=>e+(t-e)*n,w5=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},T5={left:[-.08,.34,-.08,.8],right:[.08,.34,.08,.8],head:[0,.9],roll:[0,.42,0,.72]},E5={back:[-.05,.36,-.08,-.03],front:[.05,.36,.08,-.03]},e7={back:[-.05,.36,-.16,-.03],front:[.05,.36,.16,-.03]},t7=(e,t)=>({arml:[-.14,.72,-e,t],armr:[.14,.72,e,t]}),n7={...T5,arml:[-.14,.72,-.32,.56],armr:[.14,.72,.32,.62]},r7={stand:{...E5,...T5,...t7(.34,.47)},up:{...E5,...T5,...t7(.34,.95)},hold:{...E5,...T5,...t7(.34,.92)},astride:{...e7,...T5,...t7(.34,.95)},low:{back:[-.05,.2,-.13,-.03],front:[.05,.2,.13,-.03],left:[-.08,.18,-.08,.64],right:[.08,.18,.08,.64],head:[0,.74],roll:[0,.26,0,.56],arml:[-.14,.56,-.3,.3],armr:[.14,.56,.3,.3]},hang:{...E5,...T5,...t7(.24,1.02)},fold:{...E5,...T5,...t7(.24,1.02),roll:[-.45,1.06,.45,1.06]},pass:{...n7,back:[-.05,.36,-.03,-.03],front:[.05,.36,.04,-.03]},stride:{...n7,back:[-.04,.36,-.21,0],front:[.04,.36,.21,0]},corner:{...n7,back:[-.05,.36,0,-.06],front:[.05,.36,0,-.06]}},i7=[v5,_5,g5,y5,x5,b5,Z],a7=[[v5,_5,g5,Z,Z],[Z,g5,_5,y5,Z],[y5,v5,Z,x5,g5],[g5,Z,y5,b5,_5],[_5,y5,x5,S5,S5]].map(([e,t,n,r,i])=>({title:`спортсмен`,walk:[.36,1.05],colors:i7,poses:r7,parts:[{name:`roll`,wide:.08,color:n,like:`left`},{name:`back`,wide:.1,color:e,at:.2},{name:`front`,wide:.1,color:t,at:.2},{name:`left`,wide:.16,color:n,at:.57},{name:`right`,wide:.16,color:r,at:.57,unlike:`left`},{name:`arml`,wide:.07,color:n,like:`left`},{name:`armr`,wide:.07,color:r,like:`right`},{name:`head`,round:.1,color:i,at:.9}]})),o7=[-.52,.52,.04,2.1],s7=.56,c7=Q*.1,l7=35*Math.PI/180,u7=.2,d7=(e,t)=>(t-(e-1)/2)*s7;function f7(e){let t=Math.ceil(e.long/c7),n=e.long/t,r=Array.from({length:t},(t,r)=>e.at(r*n)),i=r.map(t=>Math.abs(_x(t.up-Math.PI/2))<=l7&&e.free(t,o7)),a=[];for(let o=0;o<t;o+=3){let s=0;for(let e of[3,4,5]){let a=Math.ceil(d7(e,e-1)*Q/n),c=e=>((o+e)%t+t)%t;if(2*a>=t)break;let l=!0;for(let e=-a;l&&e<=a;e++)l=i[c(e)]&&Math.abs(_x(r[c(e)].up-r[o].up))<u7;if(!l)break;s=e}s&&a.push({edge:e,s:o*n,most:s,first:r[o]})}return a}function p7(e,t){let n=Math.ceil((48+4*(2*e-1)+8)/16)*16,r=e===5?[1,3]:[1],i=e===3?[-.24,.24]:[-.48,0,.48],a=n+16,o=0,s=0,c=Array.from({length:e},(c,l)=>{let u=16-4*Math.floor(e/2)+4*l,d=u+16,f=d7(e,l),p=r.includes(l),m=p?e===5?[-.24,.24][s++]:0:i[o++],h=[{at:d,x:f,pose:`fold`},{at:d+2,x:f,pose:`stand`}],g=[{at:d,kind:`touch`,raw:!0,shake:.2}];for(let t of new Set([l,2*(e-1)-l])){let e=48+4*t;h.push({at:e,x:f,pose:`up`},{at:e+4,x:f,pose:`stand`}),g.push({at:e,kind:`lift`,k:l})}return p?h.push({at:n-4,x:f,pose:`low`},{at:n,x:m,pose:e===4?`astride`:`up`,down:e===4?-.8:-.98},{at:a,x:m,pose:`low`}):h.push({at:n-8,x:(f+m)/2,pose:`pass`},{at:n-6,x:m,pose:`stand`},{at:n-2,x:m,pose:`hold`},{at:a,x:m,pose:`stand`}),l||g.push({at:0,kind:`hum`,raw:!0,steps:32},{at:n,kind:`chord`,k:e,shake:.5},{at:a+2,kind:`run`,steps:10}),{drop:u,land:d,keys:h,sounds:g,to:m,away:Math.sign(m)||(t()<.5?-1:1)}});for(let e of c)e.leave=a+2+c.filter(t=>t.away===e.away&&Math.abs(t.to)>Math.abs(e.to)).length;return c}var m7=h2/2+.15,h7=h2/2+.2,g7=-.12;function _7(e,t,{first:n}){let{far:r}=e.body,i=(n,i)=>{let{o:a,d:o}=e.ray(n,i,t),s=(h7-a[2])/o[2],c=1-h7/r;return[(a[0]+o[0]*s)/c,(a[1]+o[1]*s)/c]},[a]=i(0,t.H/2),[o,s]=i(t.W,t.H/2),c=i(t.W/2,t.H*.15)[1];return{x:n.x,y:Math.max(n.y+Q*3.2,Math.min(n.y+.4,Math.max(c,s))),half:Math.max(n.x-a,o-n.x)+.24}}var v7=(e,t)=>{let n=(t-16)/16;return[e.x+n*e.half,e.y+n*g7*Math.min(.5,e.half)]};function y7(e,t,n,r,i,a=0){let o=r.foot[2],s=1-o/i,c=e=>e.map(e=>e/s),[l,u]=v7(e,t),d=$((n-.55)/.25),f=$((n-.8)/.2),p=Math.min(1,n/.8),m=c(r.U),h=c(r.T),g=[r.foot[0]/s,r.foot[1]/s],_=g.map((e,t)=>e+m[t]*.3),v=C5(l+a,_[0],$(p))+.008*Math.sin(n*14)*(1-p),y=C5(u-Q*.7,_[1],p),b=C5(m7,o,f),x=1-b/i,S=(e,t)=>w5(e.map((e,n)=>C5(e,t[n],d))).map(e=>e*C5(Q,Math.hypot(...t),d)*x);return{foot:[C5(v,g[0],f)*x,C5(y,g[1],f)*x,b],T:S([1,0,0],h),U:S([0,1,0],m),N:r.N}}function b7(e,{foot:t,T:n,U:r,N:i},a,o,s){let c=Array.from({length:13},(e,t)=>[.5*s*Math.cos(t*Math.PI/12),1.03*s+.5*s*o*Math.sin(t*Math.PI/12)]);e.shape(c.map(([e,a])=>t.map((t,o)=>t+n[o]*e+r[o]*a-i[o]*.002)),i,a,c,30)}var x7=[[-.16,-.35,.16,.55,.55,_5],[.64,.06,.86,.64,.5,v5],[-.71,-.33,-.53,.13,.34,v5],[1.11,.49,1.29,.95,.2,_5],[-.27,-.58,.67,-.92,.09,g5],[-.23,-.8,.33,-1,.06,g5],[-1.04,.24,-.86,.76,.08,y5],[-1.16,.19,-1.04,.51,.06,y5]].map(([e,t,n,r,...i])=>[-e,t,-n,r,...i]),S7=.35/2.5;function C7(e,t,n,r,i){if(n<=0||n>=32)return;let a=1-h7/r,o=S7*a*i*$(n/4)*$((32-n)/4);o<=0||x7.forEach(([r,i,s,c,l,u],d)=>{let[f,p]=v7(t,n-(1.3-(r+s)/2)*.35*(1+.6*Math.sin(n*.4+d*1.7))),m=[f*a,p*a,h7+d*6e-4];e.bar((e,t)=>[m[0]+e*o,m[1]+t*o,m[2]],[0,0,1],[r,i,s,c],l,u,100+d)})}var{red:w7,ochre:T7,black:E7,blue:e9,lemon:t9,green:n9}=o2,r9=(e,t,n)=>e+(t-e)*n,i9=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0),a9=Math.PI/180,o9=35*a9,s9=45*a9,c9=50*a9,l9=[-.45,-1,-1.6],u9=-1.9,d9=.3,f9=.3,p9=e=>Math.min(1,e/3.5);function m9(e){let{plate:t,body:n}=e,r=[];for(let i of e.corners)for(let a of[1,-1]){let o=t=>e.at(i.s-a*t*Q),s=o(-.3),c=[Math.sin(s.up)*a,-Math.cos(s.up)*a],l=[Math.cos(s.up),Math.sin(s.up)];if(Math.abs(_x(s.up-Math.PI/2))>o9)continue;let u=!0;for(let t=l9[2];u&&t<=-.3;t+=.2){let n=o(t);u=Math.abs(_x(n.up-s.up))<.02&&e.free(n,o7)}if(!u)continue;let d=e.at(i.s),f=(e,t)=>[d.x+(c[0]*e+l[0]*t)*Q,d.y+(c[1]*e+l[1]*t)*Q],p=f(-.35,0),m=f(-.04,0),h=null;for(let r of n.plates){if(r===t||Math.abs(r.layer-t.layer)>2)continue;let c=r.poly;c.forEach(([u,g],_)=>{let[v,y]=c[(_+1)%c.length],b=Math.hypot(v-u,y-g),x=Math.atan2(u-v,y-g);if(!(b<1e-6||Math.abs(_x(x-Math.PI/2))>c9))for(let _=Math.min(b/2,Q*.1);_<b;_+=Q*.15){let x=[u+(v-u)*_/b,g+(y-g)*_/b],S=(x[0]-d.x)*l[0]+(x[1]-d.y)*l[1]<0?m:p,C=[x[0]-S[0],x[1]-S[1]],w=Math.hypot(...C)/Q;if(w<1.6||w>4.6||C[0]*a<=0||Math.abs(Math.atan2(C[1],Math.abs(C[0])))>s9||h&&w>=h.size)continue;let T=[C[0]/w,C[1]/w],E=[-T[1]*a,T[0]*a],D=(e,t)=>[S[0]+T[0]*e+E[0]*t,S[1]+T[1]*e+E[1]*t];if(Sx(c,...D(w-.4,.06))||Sx(c,...D(w+.25,.09))||!Sx(c,...D(w,-.15)))continue;let O=!0;for(let t=.5;O&&t<w-.3;t+=.2){let n=t<.8?0:(1-(2*t/w-1)**2)*(.05+.21*p9(w));O=!Sx(c,...D(t,-n),t>.6&&t<w-.6?-.004:0)&&!Sx(e.poly,...D(t,.03-n))}let k=[D(0,-.25),D(w+.35,-.25),D(w+.35,1.75),D(0,1.75)],A=e=>a>0?e:[...e].reverse(),j=e=>e.layer>=Math.min(t.layer,r.layer);if(!O||!n.plates.every(e=>e===t||e===r||!j(e)||l4(A(k),e.poly,.012)))continue;let M=(e,t)=>A([f(e,t),f(e+w+d9,t),f(e+w+d9,1.3),f(e,1.3)]),N=e=>n.plates.every(n=>n===t||!(j(n)||n.layer>=t.layer)||l4(e,n.poly,.012));if(!N(M(u9,.35))||!N(M(-1.125,.55)))continue;let P=0,F=t=>l9.every(n=>{let r=o(n-t*f9);return Math.abs(_x(r.up-s.up))<.02&&e.free(r,e.walk)})&&N(M(u9-t*f9,.95));for(let e=1;e<=5&&F(e);e++)P=e;h={edge:e,s:i.s,dir:a,other:r,a:S,b:x,size:w,back:P,first:o(-1),rooms:[A(k),M(u9,.35),M(u9-P*f9,.95),A([f(l9[2]-.52,.04),f(0,.04),f(0,2.1),f(l9[2]-.52,2.1)])]}}})}h&&r.push(h)}return r}var h9={left:[-.08,.34,-.08,.8],right:[.08,.34,.08,.8],head:[0,.9],roll:[0,.42,0,.72]},g9={back:[-.05,.36,-.1,-.03],front:[.05,.36,.1,-.03]},_9=(e,t,n,r)=>({arml:[-.12,.72,e,t],armr:[.12,.72,n,r]}),v9=(e,t)=>({[`${e}pass`]:{...t,back:[-.05,.36,-.03,-.03],front:[.05,.36,.04,-.03]},[`${e}stride`]:{...t,back:[-.04,.36,-.18,-.01],front:[.04,.36,.18,-.01]}}),y9={back:[-.05,.2,-.13,-.03],front:[.05,.2,.13,-.03],left:[-.08,.18,-.08,.64],right:[.08,.18,.08,.64],head:[0,.74],roll:[0,.26,0,.56],arml:[-.12,.56,-.24,.3],armr:[.12,.56,.28,.36]},b9=(e,t,n,r,i)=>{let a={...h9,...i?{..._9(-.24,.45,.3,.6),handle:[.3,.52,.3,.92],iron:[.2,.94,.42,.94]}:_9(-.26,.46,.26,.46)},o={...h9,..._9(-.12,1.06,.12,1.06)},s=i?{handle:[.28,.32,.28,.7],iron:[.18,.72,.4,.72]}:{};return{title:`плотник`,walk:[.36,1.05],colors:[w7,T7,n9,Z,t9,E7,e9],parts:[{name:`roll`,wide:.08,color:e,like:`left`},{name:`back`,wide:.1,color:n,at:.2},{name:`front`,wide:.1,color:n,like:`back`},{name:`left`,wide:.16,color:e,at:.57},{name:`right`,wide:.16,color:t,at:.57,unlike:`left`},{name:`arml`,wide:.07,color:e,like:`left`},...i?[{name:`handle`,wide:.04,color:E7,at:.6,ahead:.3},{name:`iron`,wide:.12,color:E7,like:`handle`}]:[],{name:`armr`,wide:.07,color:i?e:t,like:i?`left`:`right`},{name:`head`,round:.1,color:r,at:.9}],poses:{stand:{...g9,...a},hang:{...g9,...a},fold:{...g9,...a,roll:[-.45,1.06,.45,1.06]},low:{...y9,...s},leap:{...g9,...h9,..._9(-.34,.95,.34,.95),...i?{handle:[.34,.86,.34,1.24],iron:[.24,1.26,.46,1.26]}:{}},...v9(``,a),over:{...g9,...o},push:{...g9,...h9,..._9(.1,.85,.36,.8)},...v9(`over `,o),raise:{...g9,...a,arml:[-.12,.72,-.24,.45],armr:[.12,.72,.12,.98],handle:[.1,.92,-.14,1.22],iron:[-.24,1.15,-.06,1.3]},hit:{...g9,...h9,right:[.12,.34,.16,.79],left:[-.04,.35,0,.8],head:[.1,.89],arml:[-.06,.7,-.2,.46],armr:[.16,.7,.3,.46],handle:[.26,.46,.42,.18],iron:[.32,.12,.54,.2]}}}},x9=[b9(T7,w7,e9,Z,!0),b9(n9,Z,e9,T7),b9(t9,E7,e9,Z)];function S9({dir:e,size:t,back:n}){let r=e>0?16:12,i=e>0?12:16,a=i+16,o=t+d9,s=Math.max(2,Math.ceil(t/2/f9)),c=Math.ceil((86+2*s+4)/8)*8,l=c+12,u=l+2*s,d=Math.ceil((u+2)/4)*4,f=d+6,p=r+16,m=[{at:p,pose:`fold`},{at:p+2,pose:`stand`},{at:52,pose:`low`},{at:57,pose:`stand`}];for(let e of[64,72,80])m.push({at:e-4,pose:`raise`},{at:e,pose:`hit`});m.push({at:84,pose:`stand`});let h=e=>.5*e/s,g=e=>e===s?`stand`:e%2?`stride`:`pass`;for(let e=1;e<=s;e++)m.push({at:86+2*e,u:h(e),pose:g(e)});for(let e of[c,c+8])m.push({at:e-4,u:.5,pose:`low`},{at:e-2,u:.5,pose:`leap`,down:-.35},{at:e,u:.5,pose:`low`},{at:e+1,u:.5,pose:`stand`});for(let e=1;e<=s;e++)m.push({at:l+2*e,...e<s?{u:h(s-e)}:{},pose:g(e)});let _=()=>[{at:a,pose:`fold`},{at:a+2,pose:`stand`},{at:40,pose:`over`},{at:52,pose:`push`},{at:57,pose:`stand`},{at:d,pose:`push`},{at:d+4,pose:`over`}],v=[[r,m,``],[i,_(),`over `],[i,_(),`over `]].map(([e,t,r],i)=>{for(let e of t)e.q=l9[i];for(let e=1;e<=n;e++)t.push({at:f+2*e,q:l9[i]-e*f9,pose:`${r}${e%2?`stride`:`pass`}`});let a=l9[i]-n*f9,o=f+2*n+2;return t.push({at:o,q:a,pose:`${r}pass`,hide:1},{at:o+2,q:a,pose:`${r}pass`,hide:2}),{drop:e,land:e+16,keys:t,end:o+3}}),y=f+2*n+2,b=u9-n*f9,x=[{at:-99,to:`air`,y:.45,from:u9,size:o},{at:a,to:`over`,y:.45,from:u9,size:o},{at:40,to:`over`,y:1.1,from:u9,size:o},{at:52,long:4,to:`bridge`,size:o},{at:d,long:4,to:`over`,y:1.1,from:u9,size:o}];for(let e=1;e<=n;e++)x.push({at:f+2*e,to:`over`,y:1.1,from:u9-e*f9,size:o});x.push({at:y,to:`over`,y:.6,from:b+.15,size:.9,back:1},{at:y+2,to:`over`,y:-.2,from:b+.55,size:0,back:1});let S=[{at:0,kind:`hum`,raw:!0,steps:32},{at:56,kind:`wood`,shake:.3,other:!0},...[64,72,80].map(e=>({at:e,kind:`wood`,shake:.3})),...[c,c+8].flatMap(e=>[{at:e,kind:`string`,shake:.5},{at:e,shake:.4,other:!0,kind:`none`,sent:!0}])];return{men:v,beam:x,jumps:[c,c+8],sounds:S}}var C9=({s:e,dir:t},n)=>e-t*n*Q;function w9({place:e,beam:t,jumps:n,hold:r},i,a,o,s,c){let{edge:l,dir:u,a:d,b:f,size:p}=e,m=Math.max(0,t.findLastIndex(e=>e.at<=i)),h=t[m],g=t[m-1]??h,_=l.at(C9(e,-1)),v=e=>{if(e.to===`bridge`){let e=a5(a,_),t=a.at(...d).map((t,n)=>t+e.U[n]*.05),n=o.at(...f).map((t,n)=>t+e.U[n]*.05).map((e,n)=>e-t[n]),i=Math.hypot(...n);r.long??=i;let s=n.map(e=>e/i),c=r.long/p;return[t.map((e,t)=>e-s[t]*.1*c),t.map((e,t)=>e+s[t]*(p+d9-.1)*c)]}let t=e.to===`air`&&s?s:a5(a,{..._,back:e.back??0}),n=e.to===`air`&&s?l9[2]:-1,i=(e,r)=>{let i=t.T[r]*u*(e-n);return r===2?Math.max(0,i):i},c=n=>t.foot.map((r,a)=>r+i(n,a)+t.U[a]*e.y+t.N[a]*(e.back?0:.008));return[c(e.from),c(e.from+e.size)]},y=$((i-h.at)/(h.long??.576)),[b,x]=v(g),[S,C]=v(h),w=b.map((e,t)=>r9(e,S[t],y)),T=x.map((e,t)=>r9(e,C[t],y)),E=T.map((e,t)=>e-w[t]),D=Math.hypot(...E)||1,O=E.map(e=>e/D),k=h.to===`air`&&s?s:a5(a,_),A=Math.hypot(...k.U),j=i9(k.U,O),M=k.U.map((e,t)=>e-O[t]*j),N=Math.hypot(...M)||1,P=n.reduce((e,t)=>e+(i>=t?.16*Math.exp((t-i)*.45)*Math.cos((i-t)*1.5):0),0);return{a:w,b:T,U:M.map(e=>e/N*A),T:O.map(e=>e*u*A),N:a.N,sag:h.to===`bridge`?(.05*c+P)*p9(p):0,long:D/A,back:Math.max(g.back??0,h.back??0),over:h.to===`over`&&h.y>1}}function T9(e,t,n){let r=(.1+t*(e.long-d9))/e.long,i=4*r*(1-r)*e.sag;return{foot:e.a.map((t,a)=>r9(t,e.b[a],r)+e.U[a]*(.05-i-n)),T:e.T,U:e.U,N:e.N}}function E9(e,t,n){if(n<=.01||t.long<.02)return;let r=e=>t.a.map((r,i)=>r9(r,t.b[i],e*n)-t.U[i]*4*e*(1-e)*t.sag),i=t.sag?8:1;for(let n=0;n<i;n++){let a=r(n/i),o=r((n+1)/i),s=n/i*t.long,c=(n+1)/i*t.long,l=(e,n)=>e.map((e,r)=>e+t.U[r]*n);e.shape([l(a,-.05),l(o,-.05),l(o,.05),l(a,.05)],t.N,w7,[[s,0],[c,0],[c,.1],[s,.1]],110)}}var eS=.08,tS=(e,t,n)=>Math.min(n,Math.max(t,e)),nS=(e,t,n)=>e+(t-e)*n,rS=e=>(e=tS(e,0,1))*e*(3-2*e),iS=(e,t,n)=>e.map((e,r)=>e+t[r]*n);function aS(e,t){let n=e=>Math.min(...[t,Z].map(t=>Math.hypot(...e.map((e,n)=>e-t[n])))),r=e.map(e=>nS(e,255,.35)),i=e.map(e=>e*.6);return n(r)>n(i)?r:i}var{red:oS,ochre:sS,black:cS,blue:lS,lemon:uS,green:dS,pink:fS}=o2,pS={back:[-.05,.36,-.13,-.03],front:[.05,.36,.13,-.03]},mS=(e,t=.1)=>[{name:`back`,wide:t,color:e,at:.2},{name:`front`,wide:t,color:e,at:.2}],hS=(e,t,n=.15)=>[{name:`left`,wide:n,color:e,at:.57},{name:`right`,wide:n,color:t,at:.57,unlike:`left`}],gS={left:[-.075,.34,-.075,.8],right:[.075,.34,.075,.8],head:[0,.9]},_S=(e,t)=>({[`${e}stand`]:{...pS,...t},[`${e}pass`]:{...t,back:[-.05,.36,-.03,-.03],front:[.05,.36,.04,-.03]},[`${e}stride`]:{...t,back:[-.04,.36,-.19,-.02],front:[.04,.36,.19,-.02]},[`${e}corner`]:{...t,back:[-.05,.36,0,-.06],front:[.05,.36,0,-.06]}}),vS=(e,t)=>Object.fromEntries(Object.entries(e).map(([e,n])=>[e,{...n,...typeof t==`function`?t(e):t}])),yS={gap:.11,from:.46,tall:.2,wide:.03},bS={title:`косарь`,need:2.5,ahead:1.1,walk:[.36,1.15],work:[-.85,.85,.04,1.1],colors:[oS,Z,cS,sS],prop:function(e,t,n,r){e.blades.forEach((i,a)=>{let o=tS((e.pos-i.grow)*gb/eS,0,1)*r;if(o<=0)return;let s=a5(t,e.edge.at(e.s+e.way*i.x*Q)),c=(t,n)=>s.foot.map((r,i)=>r-s.T[i]*e.way*t+s.U[i]*n-s.N[i]*.002),l=e.pos-i.cut;if(l<0)n.bar(c,s.N,[0,-.03,.02*o,yS.tall*o],yS.wide,e.plate.rgb,70+a);else if(l<6){let t=rS((l-2)/4)*.07,r=rS(l*gb/eS);n.bar(c,s.N,[0,.01-t,.18*r+.02,nS(yS.tall,.03,r)-t],yS.wide,e.plate.rgb,70+a)}})},parts:[...mS(cS),...hS(oS,Z),{name:`shaft`,wide:.028,color:cS,at:.45},{name:`blade`,wide:.05,color:cS,at:.45},{name:`arm`,wide:.08,color:oS,like:`left`},{name:`head`,round:.1,color:sS,at:.9}],poses:{..._S(``,{...gS,shaft:[.17,.2,.17,1.05],blade:[.18,1.05,-.2,1.11],arm:[.05,.68,.15,.46]}),ready:{...pS,...gS,shaft:[-.35,.75,.5,.1],blade:[.42,.06,.8,.14],arm:[.05,.68,.12,.42]},raise:{...pS,left:[-.055,.33,-.12,.79],right:[.095,.35,.03,.81],head:[-.05,.9],shaft:[-.42,.56,.5,.38],blade:[.44,.36,.8,.5],arm:[0,.69,.12,.47]},cut:{...pS,left:[-.045,.33,-.105,.79],right:[.105,.35,.045,.81],head:[-.04,.9],shaft:[.35,.78,-.45,.1],blade:[-.42,.06,-.78,.16],arm:[-.05,.68,-.1,.42]}},plan(e){let t=[2,2,2,2].map(t=>t+Math.floor(e()*2)),n=[],r=[{at:16,x:0,pose:`stand`},{at:24,x:0,pose:`ready`}],i=[],a=0,o=0;return t.forEach((e,t)=>{let s=32+t*8;r.push({at:s-4,x:a,pose:`raise`},{at:s,x:a,pose:`cut`}),i.push({at:s,kind:`hush`},{at:s,kind:`blade`,k:t});for(let t=0;t<e;t++,o++)n.push({x:yS.from+o*yS.gap,cut:s});t!==3&&(a+=e*yS.gap,r.push({at:s+2,x:a,pose:`ready`}))}),n.forEach((e,t)=>{e.grow=18+t}),r.push({at:62,x:a,pose:`stand`}),{blades:n,keys:r,sounds:i,leave:68}}},xS={...gS,handle:[.1,.45,-.22,.98],iron:[-.31,.93,-.12,1.04],arm:[.05,.68,.1,.46]},SS={up:{one:[.485,-.02,.485,.4],two:[.555,-.02,.555,.4]},none:{one:[.4,-.06,.4,-.06],two:[.6,-.06,.6,-.06]}},CS={...pS,left:[-.05,.33,-.1,.79],right:[.1,.35,.05,.81],head:[-.02,.9],handle:[-.12,.72,-.3,1.12],iron:[-.42,1.08,-.2,1.16],arm:[0,.7,-.14,.86]},wS={...pS,left:[-.08,.36,.03,.81],right:[.07,.33,.18,.78],head:[.14,.88],handle:[.15,.62,.5,.5],iron:[.5,.6,.55,.38],arm:[.1,.7,.3,.56]},TS={title:`дровосек`,enter:`with `,need:2.5,ahead:0,walk:[.46,1.15],work:[-.5,1.05,.04,1.22],colors:[uS,dS,Z,cS,sS],parts:[{name:`one`,wide:.072,color:sS,at:.2,still:!0},{name:`two`,wide:.072,color:sS,like:`one`,still:!0},...mS(cS),...hS(uS,dS),{name:`handle`,wide:.04,color:cS,at:.7},{name:`iron`,wide:.12,color:Z,at:.9},{name:`arm`,wide:.08,color:uS,like:`left`},{name:`head`,round:.1,color:Z,at:.9}],poses:{..._S(`with `,{...xS,one:[-.32,.5,.42,.54],two:[-.32,.43,.42,.47]}),..._S(``,{...xS,...SS.none}),set:{...pS,...xS,...SS.up},raise:{...CS,...SS.up},hit:{...wS,...SS.up,iron:[.5,.66,.55,.44]},split:{...wS,one:[.46,0,.38,.4],two:[.61,0,.71,.38]},down:{...wS,one:[.46,.03,.12,.05],two:[.61,.03,1,.05]},gone:{...wS,one:[.46,-.06,.12,-.06],two:[.61,-.06,1,-.06]}},plan:()=>({keys:[{at:16,x:0,pose:`with stand`},{at:20,x:0,pose:`set`},...[24,40,56].map(e=>({at:e,x:0,pose:`raise`})),{at:32,x:0,pose:`hit`},{at:48,x:0,pose:`hit`},{at:64,x:0,pose:`split`},{at:66,x:0,pose:`down`},{at:70,x:0,pose:`gone`},{at:72,x:0,pose:`stand`}].sort((e,t)=>e.at-t.at),sounds:[{at:32,kind:`axe`,k:0,shake:.35},{at:48,kind:`axe`,k:1,shake:.35},{at:64,kind:`split`,shake:.5}],leave:76})},ES=[.38,.28],eC=e=>e?[.36,.09,.4,.47]:[.19,.26,.57,.3],tC={left:[-.19,.37,-.11,.78],right:[-.05,.34,.03,.75],head:[-.02,.88],back:[-.12,.36,-.16,-.03],front:[-.05,.36,.1,-.03]},nC={wheel:ES,one:[.38,.28,.2,-.02],two:[.38,.28,.56,-.02]},rC={...nC,left:[-.19,.36,-.13,.8],right:[-.05,.36,.01,.79],head:[-.05,.9],arm:[-.02,.68,.26,.5],knife:[-.1,.5,.3,.46],one:[.38,.28,.12,.44],two:[.38,.28,.12,.38]},iC=(e,t)=>({[`${e}0`]:{...t,spoke:eC(0)},[`${e}1`]:{...t,spoke:eC(1)}}),aC={title:`точильщик`,corner:[1,1],walk:[.64,1.1],work:[-.4,1.1,.04,1.05],colors:[sS,lS,oS,fS,cS,Z],prop:function(e,t,n,r){let i=a5(t,e.keys[e.work].stop);for(let{at:t,n:a}of e.sparks){let o=(e.pos-t)/3.5;if(o<=0||o>=1||r<=0)continue;let s=.5+.35*(a*.618%1),c=.64+.5*o,l=.52+s*o-.75*o*o,u=.05*(1-o)*r,d=(t,n)=>i.foot.map((r,a)=>r-i.T[a]*e.way*(c+t)+i.U[a]*(l+n)+i.N[a]*.003),f=a+o*2,p=Math.cos(f)*u,m=Math.sin(f)*u;n.shape([[p,m],[-m,p],[-p,-m],[m,-p]].map(([e,t])=>d(e,t)),i.N,e.hero.colors[a%3?0:2],[[0,0],[1,0],[1,1],[0,1]],90)}},parts:[{name:`one`,wide:.04,color:cS,like:`wheel`,still:!0},{name:`two`,wide:.04,color:cS,like:`wheel`,still:!0},{name:`wheel`,round:.24,color:cS,at:.28,ahead:.38,still:!0},{name:`spoke`,wide:.06,color:Z,at:.28,ahead:.38,unlike:`wheel`,still:!0},...mS(lS),...hS(sS,lS,.14),{name:`arm`,wide:.08,color:sS,like:`left`},{name:`knife`,wide:.055,color:oS,at:.55},{name:`head`,round:.1,color:fS,at:.9}],poses:{...vS(_S(``,rC),e=>({spoke:eC(+(e===`stride`))})),...iC(`press`,{...tC,...nC,arm:[-.02,.68,.3,.56],knife:[.1,.62,.64,.5]}),...iC(`spin`,{...tC,...nC,arm:[-.02,.68,.24,.62],knife:[.08,.72,.6,.74]}),...iC(`look`,{...tC,...nC,head:[-.06,.89],arm:[-.02,.68,.18,.8],knife:[.08,.88,.62,.9]})},plan(){let e=[{at:16,x:0,pose:`stand`}],t=[],n=[];for(let t=20;t<74;t+=2)e.push({at:t,x:0,pose:`${t<32?`spin`:t<72&&(t-32)%16<8?`press`:`look`}${t/2%2}`});return[32,48,64].forEach((e,r)=>{t.push({at:e,kind:`grind`,k:r,steps:8});for(let t=0;t<8;t++)n.push({at:e+t,n:r*8+t})}),{keys:e,sounds:t,sparks:n,leave:76}}},oC=(e,t,n,r=0)=>{let i=.74-e-r,a=.74+e-r,o=(e,t)=>[e,t-.5,e,t-.3],s=(e,t,n)=>[e,t-.49,e,t-.49+.18*n];return{yoke:[-.48,i,.48,a],cordl:[-.45,i,-.45,i-.3],cordr:[.45,a,.45,a-.3],paill:o(-.45,i),pailr:o(.45,a),waterl:s(-.45,i,t),waterr:s(.45,a,n),chest:[0,.5-r,0,.74-r],head:[0,.9-r]}},sC=(e=0,t=0)=>({skirt:[-.26+e,-.02,.26+e,-.02,0,.62-t]}),cC=(e,t,n)=>({[`${e}stand`]:{...oC(0,t,n),...sC()},[`${e}pass`]:{...oC(-.03,t,n),...sC(-.04)},[`${e}stride`]:{...oC(.03,t,n),...sC(.04)},[`${e}corner`]:{...oC(0,t,n),skirt:[-.12,-.06,.12,-.06,0,.62]}}),lC={title:`женщина с вёдрами`,corner:[1.2,.3],falls:!0,walk:[.58,1.08],work:[-.6,.62,.04,1.05],colors:[lS,uS,Z,cS,oS],prop:function(e,t,n,r){let{plate:i,x:a,y:o}=e.place.fall,s=i5(i),c=iS(s.at(a,o),s.N,s.thick/2+.0014),l=Array.from({length:16},(e,t)=>[Math.cos(t*Math.PI/8),Math.sin(t*Math.PI/8)]);for(let{at:u,n:d}of e.drops){let f=(e.pos-u)/8;if(f<=0||r<=0)continue;if(f<1){let i=a5(t,e.keys.findLast(e=>e.at<=u+1).stop),a=i.foot.map((t,n)=>t-i.T[n]*e.way*.45+i.U[n]*.12+i.N[n]*.003),o=f*f,s=a.map((e,t)=>nS(e,c[t],t===1?o:f)),p=.085*Q*r;n.shape(l.map(([e,t])=>[s[0]+e*p,s[1]+t*p,s[2]]),t.N,e.water,l,95+d);continue}let p=rS((e.pos-u-8)/1.5)*(1-rS((e.pos-u-14)/26))*.5*Q*r;if(p<=0)continue;let m=s5(l.map(([e,t])=>[a+e*p,o+t*p,0]),i.poly);m.length>2&&n.shape(m.map(([e,t])=>iS(s.at(e,t),s.N,s.thick/2+.0014+d*3e-4)),s.N,e.water,m.map(([e,t])=>[(e-a)/Q,(t-o)/Q]),95+d)}},parts:[{name:`skirt`,tri:!0,color:lS,at:.25,still:!0},{name:`chest`,wide:.24,color:uS,at:.6,unlike:`skirt`},{name:`yoke`,wide:.04,color:cS,at:.74},{name:`cordl`,wide:.028,color:cS,like:`yoke`},{name:`cordr`,wide:.028,color:cS,like:`yoke`},{name:`paill`,wide:.2,color:Z,at:.35,ahead:-.45},{name:`pailr`,wide:.2,color:Z,at:.35,ahead:.45},{name:`waterl`,wide:.17,own:!0},{name:`waterr`,wide:.17,own:!0},{name:`head`,round:.1,color:Z,at:.9}],poses:{...cC(``,0,0),...cC(`full `,1,1),...cC(`half `,1,0),dip:{...oC(0,0,0,.17),...sC(0,.17)},fill:{...oC(0,.5,.5,.17),...sC(0,.17)},filled:{...oC(0,1,1,.17),...sC(0,.17)},pour:{...oC(-.1,1,0),...sC()},pour2:{...oC(-.1,0,0),...sC()},turned:{...oC(0,0,1),...sC()}},plan:()=>({keys:[{at:16,x:0,pose:`stand`},{at:20,x:0,pose:`dip`},{at:24,x:0,pose:`fill`},{at:28,x:0,pose:`filled`},{at:32,x:0,pose:`full stand`},{at:34,x:.3,pose:`full stride`},{at:36,x:.6,pose:`full pass`},{at:38,x:.9,pose:`full stride`},{at:40,x:.9,pose:`full stand`},{at:48,x:.9,pose:`pour`},{at:56,x:.9,pose:`half stand`},{at:60,x:.9,pose:`turned`,turn:!0},{at:64,x:.9,pose:`pour2`,turn:!0},{at:72,x:.9,pose:`stand`,turn:!0}],drops:[{at:48,n:0},{at:64,n:1}],sounds:[{at:56,kind:`note`,under:!0,shake:.6},{at:72,kind:`note`,under:!0,lower:1,shake:.5}],leave:76,until:106})},uC=e=>({beam:[-.65,e,.65,e]}),dC=(e,t)=>({back:[-.12,e,-t,-.03],front:[.12,e,t,-.03]}),fC=(e,t)=>({left:[-.14,e,-.14,t],right:[.14,e,.14,t],head:[0,t+.01,0,t+.16]}),pC=(e,t,n)=>({arml:[-.26,e,-t,n],armr:[.26,e,t,n]}),mC={...fC(.36,.84),...pC(.78,.4,1.12),...uC(1.2)},hC={title:`силач`,size:7/6,need:2.5,ahead:0,walk:[.68,1.32],work:[-.7,.7,.04,1.32],colors:[oS,cS,sS,lS],parts:[...mS(cS,.15),...hS(oS,cS,.28),{name:`arml`,wide:.12,color:oS,like:`left`},{name:`armr`,wide:.12,color:cS,like:`right`},{name:`head`,wide:.16,color:sS,at:.92},{name:`beam`,wide:.16,color:lS,at:.9}],poses:{...vS(_S(``,mC),e=>e===`stand`?dC(.36,.2):e===`pass`?dC(.36,.1):e===`stride`?dC(.36,.25):{back:[-.12,.36,-.03,-.06],front:[.12,.36,.03,-.06]}),low:{...dC(.3,.24),...fC(.29,.71),...pC(.64,.44,.92),...uC(1)},ground:{...dC(.36,.2),...fC(.36,.84),...pC(.76,.38,.45),...uC(.08)},grip:{...dC(.22,.28),...fC(.2,.62),...pC(.54,.44,.14),...uC(.08)},shake:{...dC(.36,.2),...fC(.35,.83),...pC(.77,.43,1.09),beam:[-.65,1.155,.65,1.185]}},plan(){let e=[{at:16,x:0,pose:`stand`},{at:20,x:0,pose:`low`},{at:22,x:0,pose:`ground`},{at:32,x:0,pose:`grip`},{at:40,x:0,pose:`stand`}];for(let t=44;t<56;t++)e.push({at:t,x:0,pose:t%2?`stand`:`shake`});return e.push({at:56,x:0,pose:`low`},{at:60,x:0,pose:`grip`},{at:64,x:0,pose:`ground`},{at:70,x:0,pose:`grip`},{at:72,x:0,pose:`low`},{at:74,x:0,pose:`stand`}),{keys:e,sounds:[{at:32,kind:`swell`,steps:8},{at:40,kind:`note`,shake:.4}],leave:76}}},gC=[205,122,66],_C=[84,106,126],vC=e=>Math.round(e*1e3)/1e3,yC=(e,t=0)=>{let n=e*Math.PI/180,r=Math.sin(n),i=Math.cos(n),a=[0,.5-t],o=(e,t)=>[vC(a[0]+e*i+t*r),vC(a[1]-e*r+t*i)];return{left:[...o(-.065,-.02),...o(-.065,.3)],right:[...o(.065,-.02),...o(.065,.3)],head:o(0,.4),scarf:[...o(-.03,.5),...o(-.03,.32),...o(-.23,.33)]}},bC=(e=0,t=0)=>({skirt:[vC(-.24+e),-.02,vC(.24+e),-.02,0,vC(.62-t)],hem:[vC(-.2+e),.06,vC(.2+e),.06]}),xC=(e,t,n)=>{let r=n*Math.PI/180,i=(n,i)=>[vC(e+n*Math.cos(r)-i*Math.sin(r)),vC(t+n*Math.sin(r)+i*Math.cos(r))],a=[[-.03,0],[.08,0],[.2,.07],[.23,.2],[.14,.31]].map(([e,t])=>i(e,t));return{grip:[...a[0],...a[1]],iron1:[...a[1],...a[2]],iron2:[...a[2],...a[3]],iron3:[...a[3],...a[4]]}},SC={...yC(0),arm:[.04,.72,.2,.5],hand:[-.04,.72,-.16,.5],...xC(.2,.5,-20)},CC={bunch:[.5,.9,1.3],gap:.075,tall:.44,wide:.026,ear:[.12,.05]},wC={tie:[.5,0],lift:[.2,.3],set:[-.45,0],tall:.42,wide:.28},TC={mower:bS,reaper:{title:`жница`,need:2.5,back:.68,ahead:.8,walk:[.44,1.1],work:[-.65,.75,.04,1.1],colors:[oS,Z,_C,gC,dS,cS],prop:function(e,t,n,r){if(r<=0)return;let{rgb:i}=e.plate,a=cx(o2.red,e.plate.color)?Z:o2.red,o=t=>rS((e.pos-t)*gb/eS),{foot:s,T:c,U:l,N:u}=e.stand,d=(n,r)=>{let i=a5(t,e.edge.at(e.s+e.way*n*Q));return(t,n)=>i.foot.map((a,o)=>a-i.T[o]*e.way*t+i.U[o]*n+i.N[o]*r)},f=([t,n],r)=>(i,a)=>s.map((o,s)=>o-c[s]*e.way*(t+i)+l[s]*(n+a)+u[s]*r);e.stalks.forEach((t,a)=>{let s=tS((e.pos-t.grow)*gb/eS,0,1)*r,c=o(t.cut);if(s<=0||e.pos>=t.cut+4)return;let l=d(t.x,5e-4),f=.02+.03*c,p=(e,t)=>l(e,t+.05*c),m=CC.tall*s,[h,g]=CC.ear;n.bar(p,u,[0,c?0:-.03,f*s,m],CC.wide,i,70+a),n.bar((e,t)=>p(e,t).map((e,t)=>e+u[t]*3e-4),u,[f*s,m-h*s,f*s+.03,m],g,i,80+a)}),e.sheaves.forEach((t,s)=>{if(e.pos<t.tie)return;let c=rS((e.pos-t.gone)/3),l=rS((e.pos-t.gone-2)/2);if(l>=1)return;let p=.0042,m=d(t.x+wC.tie[0],p),h=f(wC.lift,p),g=d(t.x+wC.set[0],.0012),_=o(t.lift),v=o(t.set),y=Math.sin(e.crouch*Math.PI)*.12,b=(e,t)=>{e+=y*t;let n=m(e,t),r=h(e,t),i=g(e,t);return n.map((e,t)=>nS(nS(e,r[t],_),i[t],v)+u[t]*.0035*Math.sin(Math.PI*v))},x=wC.wide/2,S=wC.tall*r,C=.055,w=S*.37,T=c*(S+.06),E=(e,t)=>n.shape(e.map(([e,t])=>b(e,t-T)),u,i,e,t);c<1&&(E([[-x,-.02],[x,-.02],[C,w],[-.055,w]],85+s),E([[-.055,w],[C,w],[0,S*.92]],85+s),E([[-.055,w],[0,S*.92],[-x,S]],85+s),E([[C,w],[x,S],[0,S*.92]],85+s)),n.bar((e,t)=>b(e,t).map((e,t)=>e+u[t]*4e-4),u,[-.075,w-l*(w+.06),.075,w-l*(w+.06)],.05*r,a,88+s)})},main:`left`,parts:[{name:`skirt`,tri:!0,color:_C,at:.25},{name:`hem`,wide:.05,color:dS,at:.06,unlike:`skirt`},{name:`hand`,wide:.07,color:Z,like:`right`},{name:`left`,wide:.13,color:oS,at:.65,unlike:`skirt`},{name:`right`,wide:.13,color:Z,at:.65,unlike:`left`},{name:`scarf`,tri:!0,color:gC,like:`head`},{name:`head`,round:.1,color:gC,at:.9},{name:`iron1`,wide:.06,color:cS,at:.45},{name:`iron2`,wide:.052,color:cS,like:`iron1`},{name:`iron3`,wide:.036,color:cS,like:`iron1`},{name:`grip`,wide:.05,color:gC,like:`head`},{name:`arm`,wide:.07,color:oS,like:`left`}],poses:{stand:{...SC,...bC()},pass:{...SC,...bC(-.04)},stride:{...SC,...bC(.05)},corner:{...SC,skirt:[-.12,-.06,.12,-.06,0,.62],hem:[-.09,.03,.09,.03]},grab:{...yC(42,.05),...bC(-.03,.05),hand:[.2,.66,.46,.33],arm:[.14,.62,-.02,.34],...xC(-.02,.34,-60)},cut:{...yC(56,.09),...bC(-.05,.09),hand:[.24,.6,.47,.33],arm:[.2,.54,.4,.13],...xC(.4,.13,-28)},tie:{...yC(30,.03),...bC(-.02,.03),hand:[.16,.7,.44,.24],arm:[.13,.64,.4,.2],...xC(.34,.28,60)},lift:{...yC(-4),...bC(),hand:[-.02,.72,.18,.52],arm:[.06,.7,.26,.5],...xC(.3,.52,40)},set:{...yC(-22,.03),...bC(.03,.03),hand:[-.16,.68,-.42,.28],arm:[0,.68,.18,.5],...xC(.18,.5,-10)}},plan(){let e=[{at:16,x:0,pose:`stand`}],t=[],n=[],r=[];return[0,1,2].forEach(i=>{let a=32+i*16,o=vC(i*.4);for(let e=0;e<3;e++)t.push({x:vC(CC.bunch[i]+(e-1)*CC.gap),grow:18+i*3+e,cut:a+4});e.push({at:a,x:o,pose:`grab`},{at:a+4,x:o,pose:`cut`},{at:a+8,x:o,pose:`tie`},{at:a+10,x:o,pose:`lift`},{at:a+12,x:o,pose:`set`}),i<2&&e.push({at:a+14,x:vC(o+.4),pose:`stand`}),n.push({x:o,tie:a+8,lift:a+10,set:a+12,gone:84+i*4}),r.push({at:a+4,kind:`sickle`,k:i},{at:a+12,kind:`stook`,k:i},{at:84+i*4,kind:`sheaf`,k:i})}),e.push({at:80,x:.8,pose:`stand`}),{keys:e,stalks:t,sheaves:n,sounds:r,leave:94}}},woodcutter:TS,grinder:aC,water:lC,strongman:hC},{red:EC,black:ew,lemon:tw,pink:nw,green:rw}=o2,iw=[22,32,72],aw=.6,ow=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.map(e=>e*aw)])),sw={smock:[-.23,.24,.23,.24,.02,.84],head:[.02,.83],pack:[-.4,.55,-.12,.55]},cw=(e,t)=>({back:[-.05,e,-t,-.03],front:[.05,e,t,-.03]}),lw={...sw,back:[0,.27,.22,.14],front:[.04,.27,.28,.2]},uw={title:`малыш`,walk:[.3,.7],tall:aw,low:.08,main:`smock`,colors:[tw,Z,rw,ew],parts:[{name:`back`,wide:.075,color:ew,at:.1},{name:`front`,wide:.075,color:ew,at:.1},{name:`pack`,wide:.17,color:EC,at:.33,ahead:-.16,keep:!0},{name:`smock`,tri:!0,color:tw,at:.27},{name:`arml`,wide:.068,color:tw,like:`smock`},{name:`armr`,wide:.068,color:tw,like:`smock`},{name:`head`,round:.1,color:Z,at:.5}],poses:{stand:ow({...sw,...cw(.28,.1),arml:[-.04,.56,-.16,.34],armr:[.06,.56,.2,.34]}),run1:ow({...sw,back:[-.05,.28,-.32,.08],front:[.05,.28,.28,0],arml:[-.04,.58,-.24,.6],armr:[.06,.58,.3,.68]}),run2:ow({...sw,back:[-.03,.28,-.06,-.03],front:[.04,.28,.12,.1],arml:[-.04,.58,-.22,.42],armr:[.06,.58,.28,.46]}),scared:ow({...sw,...cw(.24,.07),smock:[-.24,.2,.2,.2,-.04,.78],head:[-.05,.77],pack:[-.43,.5,-.15,.5],arml:[-.08,.52,.06,.66],armr:[.02,.52,.12,.7]}),up:ow({...sw,...cw(.28,.12),arml:[-.04,.58,-.26,.98],armr:[.06,.58,.3,.98]}),sit:ow({...lw,arml:[-.04,.58,-.26,.98],armr:[.06,.58,.3,.98]}),wave:ow({...lw,arml:[-.04,.58,-.34,.72],armr:[.06,.58,.42,.78]})}},dw={arml:[-.1,.74,-.18,.46],armr:[.1,.74,.18,.46]},fw={arml:[-.1,.74,-.15,1],armr:[.1,.74,.15,1]},pw={title:`папа`,walk:[.36,1.15],colors:[iw,nw,Z,ew],parts:[...mS(ew),...hS(iw,nw),{name:`head`,round:.1,color:Z,at:.9},{name:`arml`,wide:.08,color:iw,like:`left`},{name:`armr`,wide:.08,color:nw,like:`right`}],poses:{..._S(``,{...gS,...dw}),..._S(`up `,{...gS,...fw}),reach:{...pS,left:[-.09,.3,.05,.72],right:[.05,.26,.19,.68],head:[.2,.8],back:[-.05,.32,-.16,-.03],front:[.05,.32,.16,-.03],arml:[.06,.66,.36,.4],armr:[.2,.62,.46,.36]}}},mw=.2,hw=.5,gw={title:`малыш и папа`,walk:[.36,1.7],corner:[2,mw],work:[-.36,.36,.04,1.7]},_w=.84;function vw(e){let t=1.8*Q;return e.places().filter(n=>e.corners.some(r=>{let i=e.mod(n.way*(r.s-n.s))-t;return Math.abs(i-mw*Q)<Q*.05})).map(t=>{let n=e.route(t.first,-t.way,7),r=n.findIndex(e=>e.corner),i=r<0?n:n.slice(0,r),a=i.findLast(t=>e.hidden(t))??(e.hidden(t.first)?null:i.at(-1));return{...t,back:a?Math.abs(a.s-t.first.s)/Q:0}})}function yw(e){let t=1.8+e,n=t/20,r=[{at:0,q:0,pose:`stand`,in:0},{at:2,q:0,pose:`stand`,in:1},{at:3,q:0,pose:`stand`}],i=[],a=(e,t,a)=>{for(let o=0;o<t;o++)r.push({at:e+o,q:a+n*(o+1),pose:o%2?`run2`:`run1`}),i.push({at:e+o,kind:`patter`,k:[0,2,1,3][o%4]})};a(4,12,0),r.push({at:16,q:n*12,pose:`stand`,back:!0}),a(24,8,n*12),r.push({at:32,q:t,pose:`scared`},{at:48,q:t,pose:`stand`,back:!0},{at:56,q:t,pose:`up`,back:!0},{at:70,q:t-.14,pose:`up`,back:!0,down:-.42},{at:72,q:t-hw,pose:`sit`,down:-.84},{at:76,q:t-hw,pose:`wave`,down:-.84});let o=t-hw,s=Math.min(14,Math.max(4,Math.round(o/.22))),c=s>>1,l=s-c,u=[{at:12,q:0,pose:`pass`,in:0},{at:14,q:0,pose:`pass`,in:1},{at:16,q:0,pose:`stand`}],d=(e,t,n)=>{for(let r=0;r<t;r++)u.push({at:e+r*2,q:o*(n+r+1)/s,pose:r%2?`pass`:`stride`}),i.push({at:e+r*2,kind:`stroll`});u.push({at:e+t*2,q:o*(n+t)/s,pose:`stand`})};return d(20,c,0),d(54-l*2,l,c),u.push({at:64,q:o,pose:`reach`},{at:72,q:o,pose:`up stand`}),{kid:r,dad:u,sounds:i}}var{black:bw,ochre:xw,lemon:Sw,pink:Cw,red:ww}=o2,Tw=[134,84,34],Ew=.08,eT=(e,t,n)=>Math.min(n,Math.max(t,e)),tT=(e,t=0)=>({...e,brim:[e.head[0]-.17+t,e.head[1]+.05,e.head[0]+.17+t,e.head[1]+.05],crown:[e.head[0]-.07,e.head[1]+.1,e.head[0]+.07,e.head[1]+.1]}),nT=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,tT(t)])),rT={left:[-.075,.04,-.075,.5],right:[.075,.04,.075,.5],head:[0,.6],back:[-.03,.08,.28,.16],front:[.28,.16,.38,-.02],arml:[-.1,.44,.16,.2],armr:[.1,.44,.24,.2]},iT={title:`пастух`,walk:[.45,1.15],colors:[Tw,Z,xw,bw],parts:[...mS(bw),...hS(Tw,Z),{name:`head`,round:.1,color:xw,at:.9},{name:`arml`,wide:.08,color:Tw,like:`left`},{name:`armr`,wide:.08,color:Z,like:`right`},{name:`brim`,wide:.05,color:bw,at:.95},{name:`crown`,wide:.1,color:bw,like:`brim`}],poses:{...nT(_S(``,{...gS,arml:[-.1,.74,-.18,.46],armr:[.1,.74,.18,.46]})),pull:tT({left:[-.02,.32,-.24,.72],right:[.12,.36,-.1,.78],head:[-.23,.86],back:[0,.34,-.12,-.03],front:[.08,.34,.22,-.03],arml:[-.2,.68,.2,.56],armr:[-.08,.68,.24,.6]}),ease:tT({...gS,back:[-.05,.36,-.12,-.03],front:[.05,.36,.16,-.03],arml:[-.04,.7,.22,.52],armr:[.08,.7,.24,.56]}),push:tT({left:[-.1,.32,.1,.72],right:[.03,.27,.23,.67],head:[.24,.82],back:[-.05,.32,-.36,-.03],front:[.03,.32,0,-.03],arml:[.1,.66,.42,.52],armr:[.2,.62,.46,.44]}),sit:tT(rT),glance:tT({...rT,head:[-.05,.6]},-.09)}},aT={body:[-.5,.52,.42,.52],spot1:[-.36,.56,-.1,.56],spot2:[.12,.46,.3,.46],tail:[-.5,.68,-.62,.3],udder:[-.2,.3],neck:[.36,.6,.56,.7],face:[.5,.72,.8,.66],nose:[.74,.668,.82,.652],horn1:[.54,.8,.5,.94],horn2:[.62,.79,.68,.93],bell:[.46,.47],rope:[.46,.5,.46,.5]},oT=(e,t,n,r)=>({leg1:[-.42,.36,-.42+e,-.03],leg2:[-.3,.36,-.3+t,-.03],leg3:[.24,.36,.24+n,-.03],leg4:[.36,.36,.36+r,-.03]}),sT={...aT,...oT(.1,-.1,-.1,.1),tail:[-.5,.68,-.68,.36]},cT={...aT,...oT(-.08,.08,.08,-.08)},lT={...aT,...oT(0,0,0,0)},uT={...aT,...oT(.08,.08,.12,.12)},dT={...aT,...oT(0,0,0,0),neck:[.38,.52,.56,.3],face:[.52,.28,.74,.12],nose:[.7,.148,.77,.1],horn1:[.6,.36,.7,.44],horn2:[.54,.38,.6,.5],bell:[.48,.24],rope:[.48,.24,.48,.24]},fT=1.15,pT=.95,mT=(e,t,n)=>({...e,rope:[.46,.5,t,n]}),hT=e=>({name:e,wide:.075,color:bw,at:.2,ahead:{leg1:-.42,leg2:-.3,leg3:.24,leg4:.36}[e]}),gT={title:`корова`,walk:[.85,1.05],span:.33,tall:.85,low:.1,main:`body`,colors:[Z,bw,Cw,Sw,ww],prop:function(e,t,n,r){_T.forEach((i,a)=>{let o=eT((e.pos-i.grow)*gb/Ew,0,1)*(1-eT((e.pos-i.cut)*gb/Ew,0,1))*r;if(o<=0)return;let s=a5(t,e.edge.point(e.s+e.way*i.x*Q));n.bar((t,n)=>s.foot.map((r,i)=>r-s.T[i]*e.way*t+s.U[i]*n-s.N[i]*.003),s.N,[0,-.03,.02*o,vT*o],.035,e.grass??e.plate.rgb,70+a)})},parts:[{name:`rope`,wide:.032,color:bw,at:.5,ahead:.7},{name:`tail`,wide:.04,color:bw,at:.5,ahead:-.6},hT(`leg1`),hT(`leg3`),{name:`udder`,round:.07,color:Cw,at:.27,ahead:-.2},{name:`neck`,wide:.2,color:Z,like:`body`},{name:`body`,wide:.38,color:Z,at:.52},hT(`leg2`),hT(`leg4`),{name:`spot1`,wide:.2,color:bw,over:!0,unlike:`body`},{name:`spot2`,wide:.16,color:bw,over:!0,unlike:`body`},{name:`horn1`,wide:.045,color:bw,at:.88,ahead:.55},{name:`horn2`,wide:.045,color:bw,like:`horn1`},{name:`face`,wide:.2,color:Z,like:`body`},{name:`nose`,wide:.2,color:Cw,at:.66,ahead:.78,unlike:`body`},{name:`bell`,round:.062,color:Sw,over:!0,unlike:`body`}],poses:{stand:lT,step1:sT,step2:cT,"lead stand":mT(lT,.97,.46),"lead step1":mT(sT,.97,.46),"lead step2":mT(cT,.97,.46),tight:mT(uT,.9099999999999999,.6),slack:mT(uT,.9099999999999999,.56),stubborn:uT,flick:{...uT,tail:[-.5,.68,-.8,.86]},graze:dT,chew:{...dT,face:[.52,.34,.76,.24],nose:[.71,.262,.78,.232],neck:[.38,.52,.56,.36],horn1:[.6,.43,.68,.53],horn2:[.53,.45,.57,.58]}}},_T=[0,1,2,3].map(e=>({x:.68+e*.09,grow:74+e,cut:80+e*4})),vT=.24,yT={title:`пастух и корова`,walk:[.45,1.15],corner:[2.25,.15],work:[-.45,.45,.04,1.15]};function bT(e,t){let n=[];for(let r of e.places()){if(!e.corners.find(t=>Math.abs(e.mod(r.way*(t.s-r.s))-yT.corner[0]*.06)<.003)||e.corners.some(t=>e.mod(-r.way*(t.s-r.s))<.024))continue;let i=r.s+r.way*pT*Q,a=t.stop(i);if(!a)continue;let o=0;for(let e=.1;e<=1.76;e+=.1){let n=t.stop(i-r.way*e*Q);if(!n||Math.abs(n.up-a.up)>.01)break;o=e}if(o<.4)continue;let s=xT(t,a,r.way);s&&n.push({...r,cow:a,back:o,road:s})}return n}function xT(e,t,n){let r=[],i=0;for(let a=1;a<=11;a++){let o=t.s+n*a*.3*Q,s=e.stop(o);if(!s||![1,2].every(t=>e.free(e.at(o-n*t*.3*.06/3),e.walk)))break;r.push(s),a*.3>1.7499999999999998&&(e.hidden(s)||!i||!e.hidden(r[i-1]))&&(i=a)}return i?r.slice(0,i):null}function ST(e){let t=eT(Math.round(e/.25),3,7),n=32-t*4,r=[{at:n-4,q:-e,pose:`lead stand`,in:0},{at:n-2,q:-e,pose:`lead stand`,in:1},{at:n-1,q:-e,pose:`lead stand`}],i=r.map(e=>({...e,pose:`stand`,q:e.q+fT})),a=[];for(let o=0;o<t;o++){let s=n+o*4,c=-e+e*(o+1)/t;r.push({at:s,q:c,pose:o%2?`lead step2`:`lead step1`}),i.push({at:s,q:c+fT,pose:o%2?`pass`:`stride`}),a.push({at:s,kind:`bell`,k:o%2})}for(let e of[32,40])r.push({at:e,q:0,pose:`tight`},{at:e+4,q:0,pose:`slack`}),i.push({at:e,q:fT,pose:`pull`,back:!0},{at:e+4,q:fT,pose:`ease`,back:!0});a.push({at:32,kind:`bow`,k:0,steps:12}),r.push({at:48,q:0,pose:`stubborn`},{at:56,q:0,pose:`flick`},{at:60,q:0,pose:`stubborn`});for(let e=0;e<7;e++)i.push({at:48+e,q:fT-2.0999999999999996*(e+1)/7,pose:e%2?`pass`:`stride`,back:!0});i.push({at:56,q:-.95,pose:`push`},{at:60,q:-.95,pose:`stand`},{at:62,q:-.95,pose:`push`},{at:64,q:-.95,pose:`stand`},{at:72,q:-.95,pose:`sit`,back:!0});for(let{cut:e}of _T)r.push({at:e,q:0,pose:`graze`},{at:e+2,q:0,pose:`chew`});return r.push({at:96,q:0,pose:`stand`}),a.push({at:98,kind:`bow`,k:1,steps:4}),i.push({at:104,q:-.95,pose:`glance`,back:!0},{at:108,q:-.95,pose:`stand`}),{cow:r,man:i,sounds:a}}var CT=16,wT=4,TT=128,ET=.075,eE=.55,tE=.16,nE=20,rE=.3,iE=.42,aE={tractor:{nose:.55,tail:.96,wide:1.07},seeder:{nose:.55,tail:.78,wide:1.07},harvester:{nose:.66,tail:.56,wide:1}},oE=-.64,sE=.5,cE=[-.34,-.17,0,.17,.34],lE=.009,uE=(e,t,n)=>e+(t-e)*n;function dE(e){let t=[];for(let n of e.plates){if(n.size<tE*tE*.7)continue;let r=n.poly,i=r.length,a=0,o=0;(i<9||n.form===`half`)&&r.forEach(([e,t],n)=>{let[s,c]=r[(n+1)%i],l=Math.hypot(s-e,c-t);l>a+1e-6&&(a=l,o=Math.atan2(c-t,s-e))});let s=Math.cos(o),c=Math.sin(o),l=r.map(([e,t])=>[e*s+t*c,t*s-e*c]),u=l.map(e=>e[0]),d=l.map(e=>e[1]),f=Math.min(...u),p=Math.max(...u),m=Math.min(...d),h=Math.max(...d);if(Math.min(p-f,h-m)<tE)continue;let g=(e,t)=>[e*s-t*c,e*c+t*s],_=e.plates.filter(e=>e.layer>n.layer),v=[],y=0;for(let e=0;e<nE;e++)for(let t=0;t<nE;t++){let n=uE(m,h,(t+.5)/nE),[i,a]=g(uE(f,p,(e+.5)/nE),n);Sx(r,i,a)&&(y++,_.some(e=>Sx(e.poly,i,a))||v.push([i,a,n]))}let b=v.length/(y||1);b>=eE&&t.push({plate:n,c:s,s:c,at:g,flat:l,w0:m,w1:h,dots:v,seen:b,area:n.size*b})}return t.sort((e,t)=>t.area-e.area)}function fE(e,t,n){let r=[];return e.forEach(([i,a],o)=>{let[s,c]=e[(o+1)%e.length];a>=t&&a<=n&&r.push(i);for(let e of[t,n])a<e!=c<e&&r.push(i+(s-i)*(e-a)/(c-a))}),[Math.min(...r),Math.max(...r)]}function pE(e,t,n=`tractor`,r=TT){let{nose:i,tail:a,wide:o}=aE[n],s=Math.max(2,Math.round((e.w1-e.w0)/ET)),c=(e.w1-e.w0)/s,l=Math.min(.088,c*o),u=[];for(let t=0;t<s;t++){let n=e.w0+t*c,r=n+c,[i,a]=fE(e.flat,n,r);u.push({a:n,b:r,l:i,r:a,seen:e.dots.filter(e=>e[2]>=n&&e[2]<r).length})}let d=(e,t)=>Math.max(1,Math.ceil(((e.r-e.l+(i+a)*l)/t*CT+wT)/(CT/2)-1e-6)/2),f=u.reduce((e,t)=>e+d(t,rE),0)*CT<=r?rE:iE,p=null;for(let e=0;e<s;e++){let t=0,n=0,i=e;for(;i<s&&t+d(u[i],f)*CT<=r;)t+=d(u[i],f)*CT,n+=u[i].seen,i++;if(i===e)continue;let a=n+(e===0||i===s?.5:0);(!p||a>p.rank)&&(p={rank:a,i:e,k:i})}if(!p)return null;let m=u.slice(p.i,p.k),h=t()<.5?1:-1,g=0;return(p.i>0||p.k===s&&t()<.5)&&(m=m.reverse()),{kind:n,field:e,lanes:m.map(e=>{let t=d(e,f)*CT,n=h>0?e.l-i*l:e.r+i*l,r=h>0?e.r+a*l:e.l-a*l,o={a:e.a,b:e.b,l:e.l,r:e.r,from:n,to:r,dir:h,at:g,run:t-wT};return g+=t,h=-h,o}),unit:l,wide:c,end:g-wT,all:s}}var mE=e=>e===`seeder`?20:0;function hE({lanes:e},t){let n=Math.max(0,e.findLastIndex(e=>e.at<=t)),r=e[n],i=t-r.at,a=(r.a+r.b)/2,o=r.dir>0?0:Math.PI,s=e[n+1];if(i<=r.run||!s)return{i:n,u:uE(r.from,r.to,Math.min(1,i/r.run)),w:a,turn:o};let c=(i-r.run)/wT,l=(s.a+s.b)/2;return{i:n,u:uE(r.to,s.from,c),w:uE(a,l,(1-Math.cos(Math.PI*c))/2),turn:o+Math.PI*c*Math.sign(l-a)*r.dir}}function gE(e,t,n){let{field:r,lanes:i,unit:a,kind:o}=e,s=o===`seeder`?oE:sE,c=Array.from({length:32},()=>Math.floor(n()*cE.length)),l=[],u=Math.min(...i.map(e=>e.a)),d=Math.max(...i.map(e=>e.b)),f=r.c<0?-1:1;return i.forEach(e=>{for(let n=Math.ceil(e.at);n<=e.at+e.run;n++){let i=t(n);if(i<0)continue;let o=c[i%32],p=uE(e.from,e.to,(n-e.at)/e.run)+e.dir*s*a,m=(e.a+e.b)/2+cE[o]*a,[h,g]=r.at(p,m);if(!Sx(r.plate.poly,h,g,lE))continue;let _=(m-u)/(d-u);l.push({t:n,x:h,y:g,w:m,box:e.dir>0?o:cE.length-1-o,k:Math.round((f>0?_:1-_)*6)})}}),o===`seeder`&&[...l].sort((e,t)=>e.x-t.x).forEach((t,n,r)=>{t.again=e.end+wT+Math.floor(n*CT/r.length)}),l}var{black:_E,ochre:vE,red:yE,blue:bE,green:xE}=o2,SE=.007,CE=.005,wE=.002,TE=.003,EE=4e-4,eD=.4,tD=.002,nD=.024+.002,rD=4,iD=22,aD=.35,oD=.72,sD=.0066,cD=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],lD=(e,t,...n)=>n.map(n=>({kind:e,layer:t,poly:Array.isArray(n[0])?n:cD(...n)})),uD=[...lD(`wheel`,0,[-.38,.22,-.02,.38],[-.38,-.38,-.02,-.22],[.26,.19,.46,.29],[.26,-.29,.46,-.19],[-.58,-.025,-.34,.025]),...lD(`hood`,1,[-.26,-.13,.5,.13]),...lD(`trim`,2,[.38,-.13,.46,.13]),...lD(`cab`,2,[-.31,-.18,-.01,.18]),...lD(`trim`,3,[-.21,-.12,-.11,.12])],dD={tractor:[...uD,...lD(`wheel`,0,...[[-.6,-.36],[-.64,-.12],[-.68,.12],[-.72,.36]].map(([e,t])=>[[e,t+.07],[e-.22,t],[e,t-.07]])),...lD(`wheel`,1,[[-.736,-.415],[-.668,-.429],[-.504,.415],[-.572,.429]])],seeder:[...uD,...lD(`bar`,1,[-.74,-.46,-.54,.46]),...lD(`box`,2,...[-.34,-.17,0,.17,.34].map(e=>[-.69,e-.045,-.59,e+.045]))],harvester:[...lD(`wheel`,0,[-.05,.23,.25,.37],[-.05,-.37,.25,-.23],[-.5,.17,-.34,.27],[-.5,-.27,-.34,-.17]),...lD(`hood`,0,[.38,-.49,.62,.49]),...lD(`reel`,1,...[0,1,2,3].map(e=>[.4+e*.05,-.46,.418+e*.05,.46])),...lD(`body`,1,[-.5,-.23,.22,.23]),...lD(`cab`,2,[.02,-.17,.22,.17]),...lD(`trim`,2,[-.44,-.15,-.28,.15],[[-.133,.187],[-.065,.204],[-.147,.533],[-.215,.516]])]},fD=dD.seeder.findIndex(e=>e.kind===`box`),pD=({dots:e},t,n)=>Math.max(0,...e.filter(e=>e.box===n&&t>=e.t-.5&&t<e.t+3).map(e=>t<e.t?(t-e.t+.5)*2:1-(t-e.t)/3))*.009,mD={wheel:[_E,yE,Z],hood:[vE,yE,bE],cab:[Z,vE],bar:[bE,yE,vE],body:[xE,bE,yE]},hD={trim:_E,reel:_E,box:Z},gD=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_D=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],vD=(e,t,n)=>Math.min(n,Math.max(t,e)),yD=(e,t,n)=>e+(t-e)*n;function bD(e,t){let n={...hD},r=[];for(let i of new Set(dD[t].map(e=>e.kind)))mD[i]&&r.push(n[i]=mD[i].find(t=>!cx(t,e.color)&&!r.includes(t))??mD[i][0]);return n}function xD(e,t){let n=[0,3,6].map(e=>gD(t.slice(e,e+3),S8)),r=gD(e.N,n);if(r<.1)return null;let i=n.map((t,n)=>(t-e.N[n]*r)/-r),a=e.X[0]*e.Y[1]-e.Y[0]*e.X[1];return{sun:n,down:r,x:(i[0]*e.Y[1]-i[1]*e.Y[0])/a,y:(i[1]*e.X[0]-i[0]*e.X[1])/a}}function SD(e,{work:t,pos:n,hop:r,show:i,trace:a,colors:o,turn:s}){let{field:c,unit:l}=t,{plate:u}=c,d=i5(u),f=xD(d,s),p=u.poly,m=(e,t,n)=>_D(d.at(e,t),d.N,d.thick/2+n);if(a>0&&(rO(e,t,n,a,d,f,m),t.dots&&nO(e,t,n,a,d,f,m)),i<=0||n<0||n>=t.end)return null;let h=hE(t,n),g=Math.cos(h.turn)*l,_=Math.sin(h.turn)*l,v=r*TE,y=(3-Math.floor(n)%4)*.0125,b=dD[t.kind].map((e,r)=>({...e,i:r,h:Math.max(0,SE+e.layer*CE-v-(e.kind===`box`?pD(t,n,r-fD):0))*i+EE,cut:e.poly.map(([t,n])=>{let r=e.kind===`reel`?t+y:t;return c.at(h.u+r*g-n*_,h.w+r*_+n*g)})}));f&&e.sheet<1&&wD(e,b,f,p,m,d.N,eD*i*(1-e.sheet));let x=0;for(let t of b){let n=s5(t.cut,p);n.length<3||(x++,e.sheer=i,CD(e,n,t.h,d,m,o[t.kind],100+t.i),e.sheer=1)}return{...h,seen:x,high:SE+(t.kind===`harvester`?2:3)*CE+wE-v}}function CD(e,t,n,r,i,a,o){let s=t.map(([e,t])=>i(e,t,n+wE)),c=t.map(([e,t])=>i(e,t,n)),l=t.map(([e,t,n,r])=>n===void 0?[e/Q,t/Q]:[n,r]);e.shape(s,r.N,a,l,o);for(let n=0;n<t.length;n++){let i=(n+1)%t.length,u=t[i][0]-t[n][0],d=t[i][1]-t[n][1],f=Math.hypot(u,d);f<1e-6||e.shape([c[n],c[i],s[i],s[n]],r.X.map((e,t)=>(e*d-r.Y[t]*u)/f),a,[l[n],l[i],l[i],l[n]],o)}}function wD(e,t,n,r,i,a,o){let s=0,c=t=>{let n=s5(t,r),o=.0036-s*15e-6;for(let t=1;t<n.length-1;t++)for(let r of[0,t,t+1])e.dim(i(n[r][0],n[r][1],o),a,n[r][2])},l=t.map(e=>({soft:.0025+e.h*.16,pts:e.cut.map(([t,r])=>[t+n.x*e.h,r+n.y*e.h])}));for(let{pts:e}of l)c(e.map(e=>[...e,o])),s++;for(let{pts:e,soft:t}of l){let n=e.length,r=e.map(([t,r],i)=>{let[a,o]=e[(i+1)%n],s=Math.hypot(a-t,o-r)||1;return[(o-r)/s,-(a-t)/s]}),i=e.map(([e,i],a)=>{let o=r[(a+n-1)%n],s=r[a],c=t/Math.max(.35,1+o[0]*s[0]+o[1]*s[1]);return[e+(o[0]+s[0])*c,i+(o[1]+s[1])*c,0]});e.forEach((t,r)=>{let a=(r+1)%n;c([[...t,o],i[r],i[a],[...e[a],o]])}),s++}}var TD=e=>{let t=e[0]*.3+e[1]*.59+e[2]*.11<78;return{dark:t,pale:e.map(e=>yD(e,255,t?.5:.65))}};function ED({kind:e,unit:t},n,r,i,a){let o=n.dir>0?n.l:n.r,s=n.dir>0?n.r:n.l,c=(e,t)=>(e-t)*n.dir>0,l=yD(n.from,n.to,(i-n.at)/n.run);if(e===`seeder`)return[[o,s,1,1]];if(e===`harvester`){let e=l+n.dir*sE*t;return r>a||i<0||c(o,e)?[[o,s,1,1]]:r<a||!c(s,e)?[]:[[e,s,1,1]]}if(r>a||i<n.at)return[];let u=r===a&&i<n.at+n.run?l-n.dir*oD*t:s+n.dir*t,d=u-n.dir*aD*t,f=c(d,s)?s:d,p=c(u,s)?s:u,m=e=>vD(Math.abs(u-e)/(aD*t),0,1);return c(p,o)?c(f,o)?[[o,f,1,1],...c(p,f)?[[f,p,1,m(p)]]:[]]:[[o,p,m(o),m(p)]]:[]}function eO(e,t,n){if(e.kind===`tractor`||t>=0)return 1;let r=Math.min(...e.lanes.map(e=>e.a)),i=Math.max(...e.lanes.map(e=>e.b)),a=(n-r)/(i-r),o=vD((t+16-10*(e.lanes[0].a>r?1-a:a))/5,0,1);return o*o*(3-2*o)}function tO(e,t,n,r,i,a,o,s){let c=sD*(1.2+4.2*(1-(1-n)**2)),l=sD*.55,u=r*(1-n);for(let n=0;n<16;n++){let[r,d,f,p]=[Math.cos(n*Math.PI/8),Math.sin(n*Math.PI/8),Math.cos((n+1)*Math.PI/8),Math.sin((n+1)*Math.PI/8)],m=(e,n,r)=>[t.x+e*r,t.y+n*r],h=s5([m(r,d,c-l),m(r,d,c),m(f,p,c),m(f,p,c-l)],s);for(let t=1;t<h.length-1;t++)for(let[n,r]of[h[0],h[t],h[t+1]])e.wash(o(n,r,.0025),a.N,i,[n*iD,r*iD],u)}}function nO(e,t,n,r,i,a,o){let{plate:s}=t.field,{dark:c,pale:l}=TD(s.color),u=a?[a.x,a.y].map(e=>e/Math.hypot(a.x,a.y)):[0,0];for(let a of t.dots){let s=t.kind===`seeder`,d=n-a.t,f=s&&n>=a.again?Math.max(0,1-(n-a.again)/3):0,p=sD*r*(s?vD(d*2,0,1)*(1+.55*Math.max(0,1-Math.max(0,d-.5)/2.5)+.45*f):n>=a.t?0:eO(t,n,a.w));if(s)for(let[s,u]of[[d/6,.56],[(n-a.again)/5,.42]])s>0&&s<1&&tO(e,a,s,u*r,c?l:[0,0,0],i,o,t.field.plate.poly);if(p<=0)continue;let m=.0026000000000000003+f*.002;for(let t=0;t<8;t++){let[n,r,s]=[t,t+1,t+.5].map(e=>e*Math.PI/4),d=Math.cos(s)*u[0]+Math.sin(s)*u[1],f=vD(c?.76-d*.16:.5+d*.16,0,1);for(let[t,s,u]of[[0,0,8e-4],[Math.cos(n),Math.sin(n),0],[Math.cos(r),Math.sin(r),0]])e.wash(o(a.x+t*p,a.y+s*p,m+u),i.N,c?l:[0,0,0],[(a.x+t*p)*iD,(a.y+s*p)*iD],f)}}}function rO(e,t,n,r,i,a,o){let{field:s,lanes:c,unit:l,wide:u}=t,{plate:d}=s,f=d.poly,p=hE(t,Math.min(n,t.end)),m=i.X.map((e,t)=>e*-s.s+i.Y[t]*s.c),h=e=>a?Math.max(0,gD(e,a.sun)+.45)/1.45:1,g=h(i.N),{dark:_,pale:v}=TD(d.color),y=u/rD,b=Math.atan(tD/(y/2)),x=Math.sign(-s.s*S8[0]+s.c*S8[1])||1;c.forEach((a,c)=>{let l=ED(t,a,c,n,p.i);if(l.length)for(let c=0;c<rD;c++)for(let u of[-1,1]){let d=i.N.map((e,t)=>e*Math.cos(b)+m[t]*u*Math.sin(b)),p=(h(d)/(g||1)-1)*1.3+u*x*.12+(_?.2:0),S=r*eO(t,n,a.a+(c+.5)*y),C=vD(Math.abs(p),.03,.42)*S;if(S<=0)continue;let w=a.a+(c+ +(u>0))*y,T=a.a+(c+.5)*y;for(let[t,n,r,a]of l){let c=[[t,w,0,r],[n,w,0,a],[n,T,tD,a],[t,T,tD,r]].map(([e,t,n,r])=>[...s.at(e,t),EE+n*r*S,e,t,r]),l=s5((n-t)*u>0?c:c.reverse(),f);for(let t=1;t<l.length-1;t++)for(let n of[l[0],l[t],l[t+1]])e.wash(o(n[0],n[1],n[2]),i.N,p>0?v:[0,0,0],[n[4]*iD,n[3]*iD],C*vD(n[5]*1.5,0,1))}}})}var{black:iO,ochre:aO,red:oO,blue:sO}=o2,cO=16,lO=22,uO=.4,dO=.07,fO=.045,pO=.085,mO=.4,hO=.6,gO=40,_O=12,vO=8,yO=SE+2*CE+wE+.003,bO=.7,xO=-1.06,SO=.46,CO=11,wO=.27,TO=(e,t,n)=>e+(t-e)*n,EO=(e,t,n)=>Math.min(n,Math.max(t,e)),ek=e=>(e=EO(e,0,1))*e*(3-2*e),tk=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],nk=(e,t,n,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=TO(r,i,s/a)*Math.PI;return[e+n*Math.cos(c),t+n*Math.sin(c)]}),rk=[[`frame`,0,tk(-.56,-.13,.56,.13)],[`boiler`,1,tk(-.23,-.17,.53,.17)],[`nose`,1,nk(.53,0,.17,-.5,.5,8)],[`nose`,1,tk(-.53,-.21,-.23,.21)],[`belt`,2,tk(-.07,-.17,-.01,.17)],[`roof`,2,tk(-.48,-.21,-.28,.21)],[`roof`,2,nk(.34,0,.075,0,1.8,9)]],ik=[[`frame`,0,tk(-.4,-.12,.4,.12)],[`body`,1,tk(-.46,-.19,SO,.19)],[`stripe`,2,tk(-.46,-.06,SO,.06)]];function ak(e){let t=[];for(let n of e.plates){let r=n.poly;if(r.length!==4||![`rect`,`strip`].includes(n.form))continue;let i=e=>[r[(e+1)%4][0]-r[e][0],r[(e+1)%4][1]-r[e][1]],a=Math.hypot(...i(0))>=Math.hypot(...i(1))?0:1,[o,s]=i(a),c=Math.hypot(o,s),l=Math.hypot(...i(a+1));if(c<uO||l<dO||c<l*1.8)continue;let u=o/c,d=s/c,f=r[a][0]*u+r[a][1]*d,p=r[a][1]*u-r[a][0]*d,m=Math.min(fO,l/2),h=e.plates.filter(e=>e.layer>n.layer),g=(e,t)=>{let n=e*u-t*d,r=e*d+t*u;return!h.some(e=>Sx(e.poly,n,r))},_=null,v=Math.max(1,Math.round((l-2*m)/.02));for(let e=0;e<=v;e++){let t=p+TO(m,l-m,e/v);if(![f+m,f+c-m].every((e,n)=>[-.95,0,.95].every(n=>g(e,t+n*m))&&g(e+(n?.95:-.95)*m,t)))continue;let n=Array.from({length:gO},(e,n)=>+g(f+(n+.5)/gO*c,t)).reduce((e,t)=>e+t)/gO,r=n-Math.abs(e/v-.5)*.15;n>=hO&&(!_||r>_.rank)&&(_={w:t,seen:n,rank:r})}_&&t.push({plate:n,c:u,s:d,u0:f,u1:f+c,w:_.w,R:m,seen:_.seen,over:h,dots:Array.from({length:11},(e,t)=>{let n=f+t/10*c;return[n*u-_.w*d,n*d+_.w*u]}),rank:_.seen+c})}return t.sort((e,t)=>t.rank-e.rank)}function ok(e,t){let{plate:n,R:r,over:i}=e,a=t()<.5,o=a?-1:1,s=e.c*o,c=e.s*o,l=a?-e.u1:e.u0,u=a?-e.u0:e.u1,d=e.w*o,f=Math.min(pO,r*1.9),p=4+Math.floor(t()*3),m=l,h=u,g=xO-(p-1)-SO,_=h-m+(bO-g)*f,v=EO(Math.ceil(_/mO),3,4)*cO,y=(e,t)=>[e*s-t*c,e*c+t*s],b=e=>EO(y(e,d)[0]*1.6,-.8,.8),x=_/v;return{kind:`train`,plate:n,R:r,over:i,u0:l,u1:u,w:d,from:m,to:h,unit:f,n:p,tail:g,run:v,speed:x,end:v+vO,at:y,up:s<0?-1:1,pan:e=>b(EO(m+x*e+(g-bO)/2*f,m,h))}}function sk(e){let t=(...t)=>t.find(t=>!cx(t,e.color))??t[0],n=[[oO,Z],[aO,iO],[sO,Z]].filter(([t])=>!cx(t,e.color));return{rail:TD(e.color),frame:t(iO,aO),boiler:t(iO,sO),nose:t(oO,aO),belt:t(aO,Z),roof:t(Z,aO),smoke:Z,wagons:n.length?n:[[oO,Z]]}}function ck(e,{work:t,pos:n,hop:r,show:i,colors:a,turn:o}){let{plate:s,at:c,u0:l,u1:u,w:d,R:f,from:p,to:m,unit:h,run:g,speed:_,n:v}=t,y=i5(s),b=xD(y,o),x=s.poly,S=(e,t,n)=>y.at(e,t).map((e,t)=>e+y.N[t]*(y.thick/2+n)),C=Math.max(1,u-l)*4,w=s5([c(p,d-C),c(m,d-C),c(m,d+C),c(p,d+C)],x),T=p-bO*h+_*n,E=r*TE,D=[];if(lk(e,t,n,a.rail,i*EO(1-(n-g)/(vO*.6),0,1),w,y,S),n>=0&&n<g)for(let e=0;e<=v;e++){let t=T+(e?xO-(e-1):0)*h,n=e?a.wagons[(e-1)%a.wagons.length]:null;if(!(t-bO*h>m||t+bO*h<p))for(let[r,o,s]of e?ik:rk){let l=s5(s.map(([n,r])=>[...c(t+n*h,d+r*h),n*h/Q,r*h/Q+e*.9]),w);l.length>2&&D.push({cut:l,h:Math.max(0,SE+o*CE-E)*i+EE,rgb:n&&r!==`frame`?n[r===`body`?0:1]:a[r],id:100+o,sheer:i,shade:e?r===`body`:r===`boiler`||r===`nose`})}}let O=D.filter(e=>e.shade);b&&O.length&&e.sheet<1&&wD(e,O,b,x,S,y.N,eD*i*(1-e.sheet));for(let t of D)e.sheer=t.sheer,CD(e,t.cut,t.h,y,S,t.rgb,t.id);dk(e,t,n,a.smoke,i,y,S),e.sheer=1}function lk(e,{at:t,w:n,from:r,to:i,unit:a,run:o},s,{dark:c,pale:l},u,d,f,p){if(s<-12||u<=0)return;let m=TO(r,i,s<0?Math.floor(s+_O+1)/_O:1),h=c?l:[0,0,0],g=a*.19,_=(n,r,i,a,o,s)=>{let c=s5([t(n,i),t(r,i),t(r,a),t(n,a)],d);for(let t=1;t<c.length-1;t++)for(let[n,r]of[c[0],c[t],c[t+1]])e.wash(p(n,r,o),f.N,h,[n*lO,r*lO],s*u)};for(let e=r;e<m;e+=g)_(e,e+g*.4,n-.27*a,n+.27*a,EE+2e-4,c?.45:.24);for(let e of[-1,1])_(r,m,n+(e*.17-.018)*a,n+(e*.17+.018)*a,EE+8e-4,c?.85:.58)}function uk({at:e,w:t,from:n,to:r,unit:i,speed:a,run:o,R:s,over:c,up:l},u){let d=[];for(let f=Math.max(0,Math.ceil((u-CO)/4)*4);f<=u&&f<o;f+=4){let o=n+-.35999999999999993*i+a*f,p=(u-f)/CO;if(o<n+s/2||o>r-s/2||p>=1)continue;let[m,h]=e(o+a*(u-f)*.25,t+l*p*.62*i),g=wO*i*(p<.6?TO(.3,1,ek(p/.6)):1-ek((p-.6)/.4)),_=Math.min(...c.map(e=>Sx(e.poly,m,h)?0:Math.min(...e.poly.map(([t,n],r)=>{let[i,a]=e.poly[(r+1)%e.poly.length],o=EO(((m-t)*(i-t)+(h-n)*(a-n))/((i-t)**2+(a-n)**2||1),0,1);return Math.hypot(m-t-(i-t)*o,h-n-(a-n)*o)}))),1);d.push({x:m,y:h,r:Math.min(g,_),h:yO+.004+p*.03,t:f})}return d}function dk(e,t,n,r,i,a,o){if(!(n<0)){e.sheer=i;for(let s of uk(t,n))s.r>.002&&CD(e,nk(0,0,s.r,0,1.8,9).map(([e,t])=>[s.x+e,s.y+t,e/Q,t/Q]),s.h*i+EE,a,o,r,106+s.t/4%4)}}var fk=16,pk=32,mk=.2,hk=.3,gk=.3,_k=32,vk=[`tractor`,`seeder`,`harvester`],yk={tractor:`трактор`,seeder:`сеялка`,harvester:`комбайн`,train:`поезд`},bk=new Set([`развитие`,`возврат`]),xk=[null,new Set([`тема`,...bk]),bk],Sk=(e,t,n)=>Math.min(n,Math.max(t,e)),Ck=class{run=null;why=``;rest=0;#e=null;#t=0;#n=null;#r=null;#i=null;#a=null;#o=[];#s=null;constructor(e,t,n=vk,r=!1,i=void 0){this.longest=i,this.sound=e,this.voice=t,this.kinds=n,this.inTurn=r}begin(e){this.drop(),this.#i=e,this.#n=this.#r=null,this.#e=null,this.#a=null,this.wait=null,this.rest=0}drop(){this.run&&(this.run.plate.roof=0),this.run=null}renew(){this.#n=this.#r=null}get plate(){return this.run?.plate??null}get busy(){return!!this.run&&!this.run.fled&&this.run.pos<this.run.work.end}get fields(){return this.#n??=dE(this.#i.body)}get rails(){return this.#r??=ak(this.#i.body)}express(e,{free:t,seen:n,dice:r}){if(this.wait=null,this.run||e<this.rest)return!1;if(!this.rails.length)return this.why=`пути нет`,!1;let i=this.rails.filter(e=>e.dots.filter(([t,r])=>n(t,r,e.plate)).length*2>=e.dots.length),a=i.filter(e=>t(e.plate));if(!i.length)return this.why=`путь не в кадре`,!1;if(!a.length)return this.wait=i[0].plate,this.why=`поезд ждёт, пока уйдут с пути`,!1;let o=a.filter(e=>e.plate!==this.#a),s=ok((o.length?o:a)[0],r);return this.#a=s.plate,this.#s=`train`,this.why=``,this.run={kind:`train`,work:s,lead:16,plate:s.plate,colors:sk(s.plate),start:Math.ceil((e+16+1)/fk)*fk,offset:0,pos:-17,held:0,down:!1,stop:null,go:null,beat:null,tick:0,kick:0,flee:0,fled:!1},!0}#c(e){if(!this.#o.length&&(this.#o=[...this.kinds],!this.inTurn)){for(let t=this.#o.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[this.#o[t],this.#o[n]]=[this.#o[n],this.#o[t]]}this.#o.length>1&&this.#o[0]===this.#s&&this.#o.push(this.#o.shift())}return this.#o[0]}call(e,t,n,{free:r,seen:i,dice:a}){if(this.wait=null,this.run||e<this.rest||t!==null&&t===this.#e&&!xk[this.#t]?.has(n))return!1;if(this.#c(a)===`train`){let t=this.express(e,{free:r,seen:i,dice:a});return(t||!this.wait&&this.kinds.length>1)&&this.#o.shift(),t}if(!this.fields.length)return this.why=`поля нет`,!1;let o=this.fields.filter(e=>e.dots.filter(([t,n])=>i(t,n,e.plate)).length*2>=e.dots.length),s=o.filter(e=>r(e.plate));if(!o.length)return this.why=`поле не в кадре`,!1;if(!s.length)return this.wait=o[0].plate,this.why=`ждёт, пока уйдут с поля`,!1;let c=s.filter(e=>e.plate!==this.#a),l=c.length?c:s,u=this.#a?l[Math.floor(a()*l.length)]:l[0],d=this.#c(a),f=pE(u,a,d,this.longest);if(!f)return!1;let p=d===`tractor`?0:fk,m=(Math.floor(e/fk)+1)*fk+p;return p&&(f.dots=gE(f,this.#l(m),a)),this.#t=t===this.#e?this.#t+1:1,this.#e=t,this.#a=u.plate,this.#s=d,this.#o.shift(),this.why=``,this.run={kind:d,work:f,lead:p,plate:u.plate,colors:bD(u.plate,d),start:m,offset:0,pos:-p-1,held:0,down:!1,stop:null,go:null,beat:null,lane:0,dot:0,kick:0,flee:0,fled:!1},!0}#l(e){let{form:t,now:n}=this.sound,r=t?.length?t:{seed:t?.seed??1,length:{rhythm:12}},i=new Map;return t=>{let a=e+t,o=Math.floor(a/fk);return i.has(o)||i.set(o,u8(r,n?.heavy??.5,o)),i.get(o).find(e=>e.step===a-o*fk)?.g??-1}}wait=null;step(e,t){let n=this.run;if(!n)return;if(n.fled){n.flee=Math.min(1,n.flee+e/hk),n.plate.roof=nD*(1-n.flee),n.flee>=1&&(this.drop(),this.rest=t+_k);return}let r=t-n.start;if(n.down&&(n.held+=e),n.down&&n.kind!==`train`&&n.held>gk&&n.stop===null&&n.pos>=0&&n.pos<n.work.end&&(n.stop=r-n.offset),n.stop!==null){let e=r-n.offset;n.down?n.go=null:n.go??=n.stop+Math.ceil((e-n.stop)/8-1e-6)*8,n.go!==null&&e>=n.go&&(n.offset+=n.go-n.stop,n.stop=null,n.go=null)}n.pos=n.stop??r-n.offset,n.kick*=Math.exp(-e/.12),n.plate.roof=nD*Sk(Math.min((r+(n.kind===`train`?16:12))/12,n.pos<n.work.end?1:1-(n.pos-n.work.end)/8),0,1),this.#u(n,t),n.pos>=n.work.end+mE(n.kind)+(n.kind===`train`?0:n.kind===`harvester`?8:pk)&&(this.drop(),this.rest=t+_k)}#u(e,t){let n=(mk+(this.sound.late??0))/gb,r=t+n;if(e.kind===`train`){for(;e.tick*4<e.work.run&&e.start+e.tick*4<=r;e.tick++){let t=e.tick*4,n=t+fk>=e.work.run;e.tick%4==0&&this.#d(`express`,e.start+t,{bar:e.tick/4,from:e.work.pan(t),to:e.work.pan(t+fk),last:n},fk*gb),this.#d(`rail`,e.start+t),e.tick%2&&this.#d(`clank`,e.start+t)}return}if(e.pos<e.work.end&&r>=e.start){let t=Math.floor(r/2+1e-6)*2;t!==e.beat&&t>=e.start&&(e.beat=t,this.#d(`motor`,t,e.stop===null?0:1))}let{dots:i}=e.work;for(;i&&e.stop===null&&e.pos>=-e.lead&&i[e.dot]&&i[e.dot].t-e.pos<=n;){let t=i[e.dot++];this.#d(e.kind===`seeder`?`seed`:`grain`,e.start+e.offset+t.t,t.k)}if(e.kind===`seeder`&&e.pos>e.work.end-n)for(e.wave??=[...new Map(i.map(e=>[e.again,e])).values()].sort((e,t)=>e.again-t.again);e.wave[0]&&e.wave[0].again-e.pos<=n;){let t=e.wave.shift();this.#d(`sprout`,e.start+e.offset+t.again,t.k)}let a=e.kind===`tractor`?e.work.lanes[e.lane+1]:null;a&&e.stop===null&&a.at-4-e.pos<=n&&(e.lane++,this.#d(`turn`,e.start+e.offset+a.at-4,Math.min(e.lane,6)))}#d(e,t,n=0,r=0){let i=this.sound.when(t);i-this.sound.time>.005&&this.voice.play(e,i,n,r)}press(e){let t=this.run;t&&t.plate.id===e&&!t.fled&&(t.down=!0,t.held=0,t.kick=1)}lift(){this.run&&(this.run.down=!1)}flee(){let e=this.run;this.wait=null,e&&!e.fled&&(e.pos<-e.lead?this.drop():e.fled=!0)}scare(e){let t=this.run;t&&(e===t.plate||e.layer>t.plate.layer||.45/this.#i.body.plates.length<.04)&&this.flee()}clear(e){return this.run?.plate!==e}draw(e,t){let n=this.run;if(this.shown=null,e.field=n&&n.pos>=-n.lead?n.plate:null,!n||n.pos<-n.lead)return;let r=(this.sound.step%2+2)%2*gb,i=1-n.flee,a=i*Sk(1-(n.pos-n.work.end-mE(n.kind))/pk,0,1),o=Math.min(1,Math.exp(-r/.05)*(n.stop===null?1:.5)+n.kick);n.kind===`train`?ck(e,{work:n.work,pos:n.pos,hop:o,show:i,colors:n.colors,turn:t}):this.shown=SD(e,{work:n.work,pos:n.pos,hop:o,show:i,trace:a,colors:n.colors,turn:t})}get note(){let e=this.run;return e?e.kind===`train`?`поезд ${(e.pos/fk).toFixed(1)} из ${(e.work.run/fk).toFixed(0)}, вагонов ${e.work.n}${e.fled?`, уходит`:``}`:`${yk[e.kind]} ${(e.pos/fk).toFixed(1)} из ${(e.work.end/fk).toFixed(1)}, полос ${e.work.lanes.length} из ${e.work.all}${e.stop===null?``:`, стоит`}${e.fled?`, уходит`:e.pos>=e.work.end?e.pos<e.work.end+mE(e.kind)?`, волна`:`, след сходит`:`, полоса ${hE(e.work,Math.max(0,e.pos)).i+1}`}`:`техника: ${this.why||`ждёт своей части`}`}},{red:wk,blue:Tk,black:Ek}=o2,eA=[92,98,104],tA=[206,230,244],nA=[120,170,225],rA=Math.PI/180,iA=(e,t,n)=>Math.min(n,Math.max(t,e)),aA=(e,t,n)=>e+(t-e)*n,oA=e=>(e=iA(e,0,1))*e*(3-2*e),sA=[[0,`stone`,0],[4,`stone`,1],[8,`stone`,2],[12,`stone`,1],[16,`stone`,3],[18,`stone`,3],[20,`stone`,4],[22,`stone`,2],[24,`stone`,5],[26,`stone`,5],[28,`stone`,6],[30,`stone`,6],[32,`stone`,7],[34,`join`,6],[36,`join`,7],[37,`join`,7],[38,`join`,8],[39,`stone`,9]],cA=[10,8,7,5,9,7,6,4,8,6,5,3],lA=(e,t)=>[...sA.map(([t,n,r])=>({at:e+t,kind:n,k:r})),...cA.map((e,t)=>({at:81+t*2,kind:`drop`,k:e})),...Array.from({length:7},(e,t)=>({at:80+t*4,kind:`purl`})),...Array.from({length:16},(e,n)=>({at:t+n,kind:`pebble`,k:Math.round(9-n*.6)}))];function uA({put:e,quad:t,tint:n,rise:r,pos:i,left:a,k:o,thin:s,line:c,N:l,T:u,U:d,L:f}){l.map(e=>-e);let p=(r,i,a,s,p,m,h,g,_,v=.2,y=201)=>{if(_<=.01)return;let b=r-i/2,x=r+i/2,S=iA(i*v,c/o,i*.4),C=a+(s-a)*_,w=C-a,T=m-p;t([e(b,a,m),e(x-S,a,m),e(x-S,C,m),e(b,C,m)],l,n(h,g),i,w,y),t([e(x-S,a,m),e(x,a,m),e(x,C,m),e(x-S,C,m)],l,n(h,g*.5),S,w,y),t([e(b,C,m),e(x,C,m),e(x,C,p),e(b,C,p)],d,n(h,1.04),i,T,y),t([e(x,a,m),e(x,a,p),e(x,C,p),e(x,C,m)],u,n(h,.5),T,w,y),t([e(b,a,p),e(b,a,m),e(b,C,m),e(b,C,p)],f,n(h,g*.8),T,w,y)},m=(r,i,a,o,s,c,f,p,m)=>{for(let h=0;h<8;h++){let g=(p+(m-p)*h/8)*rA,_=(p+(m-p)*(h+1)/8)*rA,v=(g+_)/2,y=a+(o-a)*.26,b=(t,n,a)=>e(r+t*Math.cos(n),i+t*Math.sin(n),a),x=l.map((e,t)=>u[t]*Math.cos(v)+d[t]*Math.sin(v)),S=(_-g)*o;t([b(y,g,c),b(o,g,c),b(o,_,c),b(y,_,c)],l,n(Z,f),o-y,S,202),t([b(a,g,c),b(y,g,c),b(y,_,c),b(a,_,c)],l,n(Z,f*.55),y-a,S,202),t([b(o,g,c),b(o,g,s),b(o,_,s),b(o,_,c)],x,n(Z,Math.cos(v)>.3?.55:1.04),c-s,S,202),t([b(a,_,c),b(a,_,s),b(a,g,s),b(a,g,c)],x.map(e=>-e),n(Z,.45),c-s,S,202)}},h=(e,t,n,r,i,a,o,s,c)=>{c>.02&&(m(e,t,n,r,i,a,s,0,90*c),m(e,t,n,r,i,a,o,180-90*c,180))},g=(r,i,a,o,s,c,u=203)=>{o>a&&t([e(r,a,s),e(i,a,s),e(i,o,s),e(r,o,s)],l,n(Z,c),i-r,o-a,u)};p(-.06,4.1,0,.1,-.3,.62,eA,1.25,r(0),.02);for(let e of[-1,1])p(e*1.42,1.2,.1,.5,-.2,.35,eA,.9,r(4),.05);p(0,1.75,.1,.62,-.5,.5,eA,1.08,r(8),.05);let _=.29*r(12);_>.01&&t([e(-_,.35-_,.53),e(_,.35-_,.53),e(_,.35+_,.53),e(-_,.35+_,.53)],l,Ek,.5,.5,204);for(let e of[-1,1]){p(e*1.08,.3,.5,.9,0,.22,Z,.88,r(16),.1);for(let t of[1.29,1.96])p(e*t,.14,.5,1.08,0,.34,Z,1.02,r(18),.3);for(let t=0;t<4;t++)p(e*(1.44+t*.13),.06,.5,.88,.05,.2,Z,.86,r(20+t*.4),.35);p(e*1.64,.56,.88,.98,0,.28,Z,1.03,r(22),.03),p(e*.42,.12,.62,2.4,-.55,-.35,Z,.6,r(24)),p(e*.67,.48,.62,2.34,.1,.5,Z,1.02,r(26),.16),p(e*.7,.62,2.32,2.42,0,.56,Z,1.04,r(28),.06)}h(0,2.4,.33,.5,-.55,-.35,.6,.5,r(30));let v=r(32),y=2.42+.82*v,b=.32,x=.44;if(v>.02){g(-.82,-.44,2.42,y,b,.8),g(x,.82,2.42,y,b,.64);for(let r=0;r<12;r++){let i=-.44+2*x*r/12,a=i+2*x/12,o=e=>Math.min(y,2.46+Math.sqrt(Math.max(0,x*x-e*e)));t([e(i,o(i),b),e(a,o(a),b),e(a,y,b),e(i,y,b)],l,n(Z,r<6?.8:.64),.07,.4,203)}t([e(.82,2.42,b),e(.82,2.42,-.08),e(.82,y,-.08),e(.82,y,b)],u,n(Z,.5),.4,.8,203),t([e(-.82,2.42,-.08),e(-.82,2.42,b),e(-.82,y,b),e(-.82,y,-.08)],f,n(Z,.64),.4,.8,203),t([e(-.82,y,b),e(.82,y,b),e(.82,y,-.08),e(-.82,y,-.08)],d,n(Z,1.04),1.64,.4,203)}h(0,2.46,x,.82,.1,.5,1.04,.76,r(32,2)),h(-.42,3.24,.21,.41,-.05,.42,1,.84,r(35)),h(.42,3.24,.21,.41,-.05,.42,.86,.7,r(36));let S=r(37);if(S>.02){let e=aA(3.2,3.6,S);for(let t of[-1,1]){let n=t<0?.94:.68;g(Math.min(t*.2,t*.45),Math.max(t*.2,t*.45),Math.min(3.45,e),e,.23,n),g(Math.min(0,t*.2),Math.max(0,t*.2),3.2,Math.min(3.47,e),.22,n-.07)}}h(0,3.6,.2,.45,-.25,.24,.94,.68,S);let C=r(38);if(p(0,.9,3.98,4.06,-.1,.44,Z,1.04,C,.06),C>.05)for(let r=0;r<12;r++){let[i,a]=[r,r+1].map(e=>e*15*rA),o=t=>e(.4*C*Math.cos(t),4.06+.27*C*Math.sin(t),.3),s=r<5?.62:1;t([e(0,4.06,.3),o(i),o(a),e(0,4.06,.3)],l,n(eA,s),.2,.2,205)}p(0,.22,4.3,4.4,0,.22,Z,1.03,r(39),.3),p(0,Math.max(.15,s),4.4,5.05,0,.18,wk,1.05,r(48),.3,206);let w=oA((i-80)/3)*(1-oA((i-110)/2))*a;if(w>.01){[[-.17,.1,Tk],[0,.17,tA],[.17,.1,Tk]].forEach(([n,r,a],o)=>{let s=.6,c=aA(s,.12,oA(w*1.6-o*.25)),u=n-r/2,d=n+r/2,f=(n,i,a,o)=>{i>n&&t([e(u,n,a),e(d,n,a),e(d,i,a),e(u,i,a)],l,o,r,i-n,207)};f(c,s,.56,a);let p=s-(i*.07+o*.4)%1*.55;f(Math.max(c,p-.15),Math.min(s,p),.59,o===1?nA:tA)});let n=oA(w*2-1);n>.01&&t([e(-.7*n,0,.66),e(.7*n,0,.66),e(.7*n,.12,.66),e(-.7*n,.12,.66)],l,Tk,1.4,.12,208)}return[[48,5.05],[38,4.3],[35,3.65],[32,3.24],[26,2.4],[8,.62]].reduce((e,[t,n])=>Math.max(e,n*r(t)),0)}var{red:dA,blue:fA,lemon:pA,pink:mA,navy:hA,black:gA,green:_A}=o2,vA=Math.PI/180,yA=(e,t,n)=>Math.min(n,Math.max(t,e)),bA=(e,t,n)=>e+(t-e)*n,xA=e=>(e=yA(e,0,1))*e*(3-2*e),SA=[5,4,3],CA=5,wA=30*vA,TA=[.66,.8,.91,1.02],EA=.42,ej=.15,tj=.055,nj=16,rj=112,ij=128,aj=136,oj=[[0,0,3.4,.8,0,.22,0,2,0,15],[.1,0,2.5,.7,.22,.5,4,2,0,14],[-.62,.02,.5,.5,.5,2.5,8,1,4,13],[.62,.02,.46,.5,.5,2,12,1,12,12],[-1.08,.05,.36,.42,.22,1.5,16,2,2,11],[1.05,.05,.34,.42,.22,1.2,18,2,14,10],[-1.45,.1,.26,.36,.22,.85,20,3,1,9],[1.4,.1,.24,.36,.22,.65,22,3,15,9],[0,.24,1.9,.16,1.05,1.19,24,3,5,8],[-.86,-.05,.14,.4,.5,2.05,26,1,3,8],[.9,-.05,.12,.4,.5,1.65,28,1,13,7],[.45,.2,.9,.16,1.6,1.72,30,3,12,7],[-.42,.32,.17,.2,.5,1,32,3,5,6],[-.17,.32,.17,.2,.5,1.3,33,3,7,6],[.08,.32,.17,.2,.5,1.55,34,3,9,5],[.33,.32,.17,.2,.5,.95,35,3,11,5],[-.27,.14,.14,.5,.5,3.1,36,2,6,4],[.31,.14,.12,.5,.5,2.7,38,2,10,3],[0,-.02,.42,.5,.5,4.1,48,0,8,2],[.03,-.02,.24,.34,4.1,4.55,50,1,8,1],[.03,.02,.18,.16,4.55,5,52,3,8,0]].map(([e,t,n,r,i,a,o,s,c,l],u)=>({x:e,z:t,wide:n,deep:r,from:i,to:a,at:o,row:s,light:c,fold:l,i:u,long:o===48?2:1,lying:n>(a-i)*1.5&&u>1,flat:n>(a-i)*1.5,red:a===5})),sj=.235,cj=[58,64,76],lj=[[0,-.25,.9,.3,0,1.25,0,0,15],[-.78,0,.72,.5,0,2.45,4,2,14],[.78,0,.72,.5,0,2.45,8,2,13],[-.4,.22,.22,.4,0,1.72,12,3,12,`glass`],[.4,.22,.22,.4,0,1.72,12,3,12,`glass`],[-1.14,.22,.2,.4,0,1.72,16,3,11],[1.14,.22,.2,.4,0,1.72,18,3,11],[-2.14,0,.52,.5,0,2,20,2,10],[2.14,0,.52,.5,0,2,22,2,10],[-2.5,.12,.28,.42,0,1.5,24,3,9],[2.5,.12,.28,.42,0,1.5,26,3,9],[-2.77,.2,.28,.4,0,1.12,28,3,8],[2.77,.2,.28,.4,0,1.12,30,3,8],[-.76,-.02,.48,.4,2.45,2.9,32,1,7],[.76,-.02,.48,.4,2.45,2.9,33,1,7],[-.74,-.02,.26,.3,2.9,3.12,34,2,6],[.74,-.02,.26,.3,2.9,3.12,35,2,6],[-2.1,-.02,.32,.4,2,2.36,36,1,5],[2.1,-.02,.32,.4,2,2.36,36,1,5],[-1.56,.12,.72,.3,1.12,1.52,37,3,4,`bridge`],[1.56,.12,.72,.3,1.12,1.52,39,3,4,`bridge`],[.74,-.02,.17,.17,3.12,3.5,48,3,3,`mast`],[.74,-.02,.15,.15,3.5,3.88,49,3,2,`mast`],[.74,-.02,.15,.15,3.88,4.24,50,3,1,`mast`],[.74,-.02,.15,.15,4.24,4.65,51,3,0,`mast`]].map(([e,t,n,r,i,a,o,s,c,l],u)=>({x:e,z:t,wide:n,deep:r,from:i,to:a,at:o,row:s,fold:c,kind:l,i:u,long:1,lying:l===`bridge`,flat:l===`bridge`,red:a===3.88||a===4.65,floors:l===`mast`?[]:Array.from({length:12},(e,t)=>t).filter(e=>{let t=.07+e*sj;return t>=i+.03&&t+.125<=a-.04})})),uj={tower:{bars:oj,half:1.7,aside:.55,light:96,shade:2.4,shape:[[-1.7,1.7,.9],[-1.3,1.25,1.55],[-.98,.98,2.55],[-.4,.42,3.15],[-.24,.24,5.05]]},gosprom:{bars:lj,half:2.95,aside:.5,light:88,shade:4,shape:[[-2.95,2.95,1.2],[-2.45,2.45,2.4],[-1.18,1.18,3.15],[.6,.88,4.7]]},stream:{half:2.05,aside:.5,shade:2.8,shape:[[-2.11,1.99,.62],[-2.05,2.05,1.12],[-1.02,1.02,3.3],[-.85,.85,3.7],[-.47,.47,4.4],[-.1,.1,5.1]]}};for(let e of[uj.tower,uj.gosprom]){let t=[...new Set(e.bars.map(e=>e.to))].sort((e,t)=>e-t);for(let n of e.bars)n.note=Math.round(t.indexOf(n.to)/(t.length-1)*9)}var dj={arml:[-.1,.74,-.18,.46],armr:[.1,.74,.18,.46]},fj={...pw.poses.stand,left:[-.075,.34,-.095,.8],right:[.075,.34,.055,.8],head:[-.045,.91]},pj={...pw.poses,look:{...fj,...dj},point:{...fj,arml:dj.arml,armr:[.09,.74,.34,1.06]}},mj={...pw,title:`архитектон`,poses:pj,prop:function(e,t,n,r){if(r<=0||e.pos<0)return;let{high:i,first:a,plan:{bars:o,half:s,light:c,shade:l}}=e.place,u=i/CA,d=a5(t,a),{sheet:f}=n,p=d.N,m=t=>Math.sin(Math.PI*yA(e.crouch*1.7-t/CA*.7,0,1))*.07*(.3+t/CA),h=(e,t,n)=>{let r=e*u+m(t);return d.foot.map((e,i)=>e+d.T[i]*r+d.U[i]*t*u+p[i]*n*u*Q*.5)},g=(e,t)=>e.map((n,r)=>Math.min(250,n*t*(e===Z?bA(1,[.83,.82,.8][r],f):1))),_=d.T.map(e=>e/Q),v=_.map(e=>-e),y=d.U.map(e=>e/Math.hypot(...d.U)),b=(e,t,r,i,a,o)=>n.shape(e,t,r,[[0,0],[i,0],[i,a],[0,a]],o),x=Math.min(xA(e.pos/12),1-xA((e.pos-ij)/6))*r;x>.01&&b([h(-s,0,.37),h(-s+2*s*x,0,.37),h(-s+2*s*x,.09,.37),h(-s,.09,.37)],p,g(Z,1.02),2*s,.09,200);let S=0;o||(S=uA({put:h,quad:b,tint:g,N:p,T:_,U:y,L:v,k:u,left:r,pos:e.pos,thin:ej/u,line:tj,rise:(t,n=1)=>Cj({at:t,long:n,fold:t>=48?0:15-Math.floor(t*13/38)},e.pos)*r}));for(let t of o??[]){let n=Cj(t,e.pos)*r;if(n<=.01)continue;let i=Math.max(t.wide,Math.min(.22,ej/u)),a=t.to-t.from,[o,s]=[t.x-i/2,t.x+i/2],l=t.z+t.deep/2,d=t.z-t.deep/2,{lying:f}=t,m=f?o+i*n:s,x=t.from,C=f?t.to:t.from+a*n;S=Math.max(S,C);let w=e.pos-c-t.light,T=t.red||t.floors||w<0?0:xA(w/.5)*(1-xA((w-1.2)/2.2)),E=t.red?dA:Z,D=g(E,t.red?1.05:TA[t.row]).map((e,t)=>bA(e,pA[t],T)),O=g(E,EA).map((e,t)=>bA(e,pA[t]*.5,T)),k=t.flat?yA(a*.24,tj/u,a*.5):yA(i*.2,tj/u,i*.42),A=201+t.i;if(t.flat){let e=Math.min(C,x+k);b([h(o,e,l),h(m,e,l),h(m,C,l),h(o,C,l)],p,D,i,a,A),b([h(o,x,l),h(m,x,l),h(m,e,l),h(o,e,l)],p,O,i,k,A)}else b([h(o,x,l),h(s-k,x,l),h(s-k,C,l),h(o,C,l)],p,D,i,a,A),b([h(s-k,x,l),h(s,x,l),h(s,C,l),h(s-k,C,l)],p,O,k,a,A);for(let n of t.floors??[]){let r=.07+n*sj,a=r+(t.kind===`glass`?sj:.125),u=t.kind===`glass`?.055:.045,d=t.flat?m-u:s-k-.02;if(a>C+.001||d<=o+u)continue;let f=xA((e.pos-c-n)/.6),g=cj.map((e,t)=>bA(e,pA[t],f));b([h(o+u,r,l+.03),h(d,r,l+.03),h(d,a,l+.03),h(o+u,a,l+.03)],p,g,i,.12,A)}b([h(o,C,l),h(m,C,l),h(m,C,d),h(o,C,d)],y,g(E,1.04),i,t.deep,A),b([h(m,x,l),h(m,x,d),h(m,C,d),h(m,C,l)],_,g(E,.5),t.deep,a,A),b([h(o,x,d),h(o,x,l),h(o,C,l),h(o,C,d)],v,g(E,TA[t.row]*.86),t.deep,a,A),b([h(m,x,d),h(o,x,d),h(o,C,d),h(m,C,d)],p.map(e=>-e),g(E,.6),i,a,A)}if(S>.6){let{ranked:t}=e.edge.body;n.shadow({foot:d.foot,N:p,T:d.T.map(e=>e*l*u),U:d.U.map(e=>e*S*u)},t.filter(t=>t.layer<e.plate.layer).reverse(),e.turn,.75*r)}},colors:[fA,pA,Z,gA,_A],parts:pw.parts.map(e=>({...e,color:{left:fA,arml:fA,right:pA,armr:pA}[e.name]??e.color}))},hj={...pw,title:`зритель`,poses:pj,colors:[mA,hA,Z,gA,dA]},gj=[22,134,66],_j=[232,150,50],vj={...hj,title:`харьковчанин`,colors:[gj,_j,Z,gA],parts:pw.parts.map(e=>({...e,color:{left:gj,arml:gj,right:_j,armr:_j}[e.name]??e.color}))};uj.gosprom.guest=uj.stream.guest=vj;var yj=({shape:e},t)=>e.map(([e,n,r])=>[e*t,n*t,.04,r*t]),bj=(e,t)=>e.half*(t/CA)+e.aside;function xj(e,t){let n=uj[t],r=[],i=e.body.plates.filter(t=>t.layer>e.plate.layer),a=(e,t)=>{let n=xx(e,t);return i.every(e=>l4(n,e.poly,Math.min(e.margin,.006)))};for(let i of e.sides)if(!(Math.abs(_x(i.up-Math.PI/2))>wA))for(let o of SA){let s=(bj(n,o)+.45)*Q,c=yj(n,o/CA),l=0;for(let u=s;u<=i.long-s;u+=Q*.3){let s=i.from+u,d=e.at(s);if(!c.every(e=>a(d,e)))continue;let f=[1,-1].map(t=>e.stop(s+t*bj(n,o)*Q));f.every(Boolean)&&(r.push({kind:t,plan:n,edge:e,s,way:1,first:d,high:o,prior:o,men:f,top:xx(d,[0,.1,0,o])[3]}),l++)}if(l)break}return r}function Sj({bars:e,light:t}){let n=(e,t)=>[{at:e,pose:`stand`,in:0},{at:e+2,pose:`stand`,in:1},{at:e+4,pose:`stand`},{at:32,pose:`look`},...t?[{at:70,pose:`point`},{at:88,pose:`look`}]:[],{at:ij,pose:`stand`},{at:aj,pose:`stand`,in:1},{at:138,pose:`stand`,in:0}],r=[],i=[n(4,!0),n(8,!1)];if(!e)return{men:i,sounds:[...lA(nj,rj),{at:64,kind:`trunk`,shake:.45}],end:141};let a=new Set([48]);for(let t of e)a.has(t.at)||(a.add(t.at),r.push({at:nj+t.at,kind:t.kind===`bridge`?`span`:`stone`,k:t.note}));r.push({at:64,kind:`trunk`,shake:.45});let o=(t,n)=>e.filter(e=>e[t]===n).sort((e,t)=>t.to-e.to)[0];for(let n=0;n<16;n++){let i=e===lj?n<12&&n:o(`light`,n).note,a=o(`fold`,n);i!==!1&&r.push({at:t+n,kind:`facade`,k:i}),r.push({at:rj+n,kind:`pebble`,k:a.note})}return{men:i,sounds:r,end:141}}function Cj(e,t){let n=(t-nj-e.at)/e.long,r=(t-rj-e.fold)/1;if(n<=0||r>=1)return 0;let i=n>=1.8?1:n<1?1.07*xA(n):1+.07*(1-xA((n-1)/.8));return r>0?1-xA(r):i}var{red:wj,black:Tj}=o2,Ej=Math.PI/180,eM=37*Ej,tM=(e,t,n)=>e+(t-e)*n,nM=(e,t,n)=>Math.min(n,Math.max(t,e)),rM=.24,iM=.1,aM=2.4,oM=52,sM=150,cM=.8,lM=12,uM=[48,64],dM=.15,fM=.35,pM=[[80,1.8,56],[84,1.25,60],[88,.75,64],[92,.3,70]],{poses:mM}=uw,hM={...mM.up,smock:[-.14,.14,.14,.14,-.08,.5],head:[-.09,.49],pack:[-.33,.31,-.16,.33],back:[-.03,.17,-.1,-.03],front:[.03,.17,.2,-.03],arml:[-.08,.34,.12,.5],armr:[0,.34,.2,.54]},gM={...uw,title:`малыш со змеем`,walk:[.5,.86],need:1.45,ahead:.5,back:.3,work:[-.3,.3,.04,.7],prop:function(e,t,n,r){let{kite:i,stand:a,shown:o}=e,{pos:s}=e;if(!o||s<0||r<=0)return;let{p:c,joints:l}=o,{dir:u,lost:d,ray:f,far:p}=i,m=CM([0,0,0],a.T,c.face),h=t.thick/2+.006,g=([t,n])=>CM(CM(CM(a.foot,m,t+e.lean*c.face*n),a.U,n),a.N,.004),_=wM(g(l.arml.slice(2)),g(l.armr.slice(2)),.7),v=(e,n,r,i=0)=>CM(CM(CM(e,t.X,n*Q),t.Y,r*Q),t.N,i),y=s<8?1-$((s-4)/4):d?0:$((s-94)/2),b=e.raw,x=tM(cM,aM,$((s-16)/16)),S=tM(sM,oM,$((s-16)/16));if(!d){for(let[e,t,n]of pM)if(s>=e){let r=$((s-e)/2);x=tM(x,t,r),S=tM(S,n,r)}}let C=uM.reduce((e,t)=>Math.max(e,$((s-t)/1.5)*(1-$((s-t-4)/4))),0),w=nM((x-.3)/aM,0,1),T=Math.sin(b*.31)*.7+Math.sin(b*.17+1)*.5+nM((e.plate.ty??0)*6,-.4,.4);S+=(T*5-C*9)*w,x+=C*.1;let E=v(_,u*Math.cos(S*Ej)*x,Math.sin(S*Ej)*x,h),D=CM(CM(CM(a.foot,m,-.2),a.U,.5),a.N,-.003),O=wM(E,D,y),k=rM*Q*r,A=u*(-20+T*7*w+C*12)*Ej,j=t.N,M=1;y>.5&&(M=Math.cos(c.side*Math.PI/2),k*=1-c.melt,c.down>1.2&&(k=0));let N=d&&s>=80;if(N){let e=nM(1-(s-82)/18,0,1),t=$((s-80)/2);if(O=v(O,0,.12*t),s>82){let t=p5(f,e,O);O=t.at,k=c5*r*t.size*tM(1,rM*Q/c5,$((e-.45)/.55)),e<=0&&(k=0)}A+=u*$((s-80)/18)*40*Ej}let P=Math.cos(A),F=Math.sin(A),ee=(e,n)=>t.X.map((r,i)=>(r*e+t.Y[i]*n)/1);ee(P*M,F*M),ee(-F,P);let te=(e,t,r,i,a,o=1)=>{let s=ee(Math.cos(r)*o,Math.sin(r)*o),c=ee(-Math.sin(r),Math.cos(r)),l=[[-1,-1],[1,-1],[1,1],[-1,1]];n.shape(l.map(([n,r])=>CM(CM(e,s,n*t),c,r*t)),j,i,l.map(([e,n])=>[e*t/Q,n*t/Q]),a)};k>4e-4&&te(O,k,A,Z,111,M);let ne=N?(s-80)/18:0,re=N?v(wM(E,D,y),0,.12*Math.min(1,ne*9)):O,ie=1-y;if(ne<1&&ie>.05)for(let e=0;e<3;e++){let t=Math.sin(b*.31-.7*(e+1))*.06*(e+1),n=rM*1.3+.17*(e+.4),i=s<24?1-$((s-16)/8):0,a=-u*(.35+i*.3)*n+t,o=-n*(.9-i*.35)-ne*ne*(1.1+e*.25),c=iM/2*Q*r*ie*(1-$((ne-.6)/.4));c>3e-4&&te(v(re,a*ie,o*ie,6e-4+e*2e-4),c,A+.5*e+t*4+ne*2,wj,112+e)}if(y>.95||c.down>.1)return;let ae=v([0,0,0],0,-1),oe=(e,a,o,s)=>{let c=t=>CM(wM(e,a,t),ae,o*4*t*(1-t)*(s??1)),l=c(0);for(let e=1;e<=lM;e++){let a=c(e/lM),o=a.map((e,t)=>e-l[t]),s=Math.hypot(...o)||1,u=[o[1]*t.N[2]-o[2]*t.N[1],o[2]*t.N[0]-o[0]*t.N[2],o[0]*t.N[1]-o[1]*t.N[0]].map(e=>e/s*.013*Q*r);n.shape([CM(l,u,1),CM(a,u,1),CM(a,u,-1),CM(l,u,-1)],t.N,i.rgb??Tj,[[0,0],[s/Q,0],[s/Q,.026],[0,.026]],116),l=a}};if(!N)return oe(_,CM(O,t.N,-8e-4),.22*x*(1-C*.85)*(s<16?.7:1)*(1-y));let se=$((s-80)/6),ce=tM(oM,-58,se)*Ej,le=tM(1.5,.85,se)*(1-$((s-98)/3));le>.03&&oe(_,v(_,u*Math.cos(ce)*le,Math.sin(ce)*le,h*.6),-.28*se*le)},poses:{...mM,brace:hM,wind:{...mM.up,arml:[-.02,.35,.16,.36],armr:[.04,.35,.2,.44]},pass:mM.run2,stride:mM.run1,corner:mM.stand}},_M=e=>[e.x+Math.cos(e.up)*.58*Q,e.y+Math.sin(e.up)*.58*Q],vM=([e,t],n,r,i)=>[e+n*Math.cos(i*Ej)*r*Q,t+Math.sin(i*Ej)*r*Q];function yM(e,t,n,r,i){let[a,o]=t,[s,c]=vM(t,n,r,i),l=.42*Q,u=Math.hypot(s-a,c-o)||1,d=(o-c)/u*.06*Q,f=(s-a)/u*.06*Q,p=Array.from({length:8},(e,t)=>[s+l*Math.cos(t*Math.PI/4),c+l*Math.sin(t*Math.PI/4)]),m=[[a+d,o+f],[s+d,c+f],[s-d,c-f],[a-d,o-f]];return e.walls.every(e=>l4(p,e.poly,e.room)&&l4(m,e.poly,e.room))}function bM(e){let t=[];for(let n of e.places()){if(Math.abs(n.first.up-Math.PI/2)>eM||t.some(e=>e.way===n.way&&Math.abs(e.s-n.s)<.036))continue;let r=-n.way,i=_M(e.at(n.s+n.way*fM*Q));if(![0,.25,.5,.75,1].every(t=>yM(e,i,r,tM(cM,aM,t),tM(sM,oM,t)))||![36,61].every(t=>yM(e,i,r,2.5,t))||!yM(e,i,r,.3,70))continue;let a=e.route(n.first,-n.way,7),o=a.findIndex(e=>e.corner),s=[n.first];for(let t of o<0?a:a.slice(0,o)){if(!yM(e,_M(t),r,cM,sM))break;s.push(t)}if(!yM(e,_M(n.first),r,cM,sM))continue;let c=s.findLast(t=>e.hidden(t))??s.at(-1);t.push({...n,dir:r,back:Math.abs(c.s-n.first.s)/Q})}return t}function xM(e,t){let[n,r]=vM(_M(e.at(t.s+t.way*fM*Q)),t.dir,aM,oM);return{x:n,y:r-c5,up:Math.PI/2}}function SM(e,t){let n=fM+e,r=[{at:0,q:0,pose:`stand`,in:0},{at:2,q:0,pose:`stand`,in:1},{at:3,q:0,pose:`stand`}],i=[];for(let e=0;e<12;e++)r.push({at:4+e,q:n*(e+1)/12,pose:e%2?`run2`:`run1`}),e%2==0&&i.push({at:4+e,kind:`patter`,k:[0,2,1][e/2%3]});r.push({at:16,q:n,pose:`up`});let a=(e,t,n)=>i.push({at:e,kind:`soar`,k:t,steps:n});for(let e=0;e<4;e++)a(16+e*4,e,4);for(let e=32;e<80;e+=8)a(e,uM.includes(e)?5:4,8);for(let e of uM)r.push({at:e,q:n+dM,pose:`brace`},{at:e+6,q:n,pose:`up`});return t?(i.push({at:80,kind:`snap`},{at:81,kind:`away`,k:4,steps:12}),r.push({at:100,q:n,pose:`stand`})):(pM.forEach(([e],t)=>{r.push({at:e,q:n,pose:`wind`},{at:e+2,q:n,pose:`up`}),a(e,3-t,3)}),r.push({at:96,q:n,pose:`stand`})),{kid:r,sounds:i,leave:t?104:98}}var CM=(e,t,n)=>e.map((e,r)=>e+t[r]*n),wM=(e,t,n)=>e.map((e,r)=>tM(e,t[r],n)),{red:TM,black:EM,ochre:eN,blue:tN}=o2,nN={body:[-.31,.34,.31,.34],neck:[.26,.4,.42,.66],muzzle:[.39,.69,.55,.63],man:[-.02,.44,.02,.76],arm:[.02,.66,.3,.52],head:[.03,.83]},rN=(e,t,n,r)=>({leg1:[-.24,.28,e,-.02],leg2:[-.16,.28,t,-.02],leg3:[.16,.28,n,-.02],leg4:[.24,.28,r,-.02]}),iN={title:`всадник`,walk:[.58,.98],span:.3,main:`body`,colors:[TM,EM,Z,eN,tN],parts:[...[1,2,3,4].map(e=>({name:`leg${e}`,wide:.05,color:TM,like:`body`})),{name:`body`,wide:.18,color:TM,at:.34},{name:`neck`,wide:.1,color:TM,like:`body`},{name:`muzzle`,wide:.09,color:TM,like:`body`},{name:`man`,wide:.16,color:EM,at:.6,unlike:`body`},{name:`arm`,wide:.05,color:EM,like:`man`},{name:`head`,round:.1,color:Z,at:.83}],poses:{pass:{...nN,...rN(-.26,-.14,.14,.26)},leap:{...nN,...rN(-.4,0,0,.4)}}},aN=Q*.1,oN=Q*.5,sN=7,cN=6,lN=50*Math.PI/180;function uN(e){let t=Math.ceil(e.long/aN),n=e.long/t,r=e=>(e%t+t)%t,i=Array.from({length:t},(t,r)=>e.at(r*n)),a=i.map(t=>e.free(t,e.walk)),o=i.map((e,t)=>a[t]&&Math.abs(_x(e.up-Math.PI/2))<=lN),s=null;for(let c=0;c<t;c+=3){if(!o[c])continue;let[l,u]=[-1,1].map(o=>{let s=0,l=0;for(let u=1;u<Math.min(t/2-6,sN*.06/n)&&a[r(c+o*u)];u++)s=u,e.hidden(i[r(c+o*u)])&&(l=u);return l>.09/n?l:s}),d=(l+u)*n/Q;d>=cN&&(!s||d>s.long+.01||d>s.long-.01&&Math.abs(l-u)<s.skew)&&(s={edge:e,from:(c-l)*n,to:(c+u)*n,first:i[c],long:d,skew:Math.abs(l-u)})}return s?[s]:[]}function dN({from:e,to:t},n){let[r,i]=n>0?[e,t]:[t,e],a=Math.max(3,Math.ceil(Math.abs(i-r)/oN)),o=[{at:0,s:r,pose:`pass`,in:0},{at:2,s:r,pose:`pass`,in:1},{at:3,s:r,pose:`pass`,in:2}];for(let e=1;e<=a;e++)o.push({at:4+4*Math.floor((e-1)/3)+(e-1)%3,s:r+(i-r)*e/a,pose:e%3==2?`pass`:`leap`,in:2});let s=4+4*Math.ceil(a/3);return o.push({at:s,s:i,pose:`pass`,in:1},{at:s+2,s:i,pose:`pass`,in:0}),{keys:o,end:s+3}}var{red:fN,black:pN,blue:mN,green:hN,lemon:gN}=o2,_N=Math.PI/180,vN=Math.PI/2,yN=.08,bN=(e,t,n)=>e+(t-e)*n,xN=(e,t,n)=>Math.min(n,Math.max(t,e)),SN=e=>(e=xN(e,0,1))*e*(3-2*e),CN=1.25,wN=.1,TN=12*_N,EN=1.03,eP=.42,tP=[-1.4,1.4,-.35,1.6],nP={...uw,prop:function(e,t,n,r){let{keys:i,side:a,rgb:o}=e.board,s=i.findLastIndex(t=>t.at<=e.pos);if(s<0||r<=0)return;let c=i[s],l=i[s-1]??c,u=SN((e.pos-c.at)*gb/yN),d=bN(l.y,c.y,u)-.12*e.crouch*(c.y>.2),f=bN(l.wide,c.wide,u)*r,p=-bN(l.k,c.k,u)*TN*a,m=Math.cos(p),h=Math.sin(p),{x:g,y:_}=e.place.first;f<=.02||n.bar((e,n)=>t.at(g+(e*m-(d+n)*h)*Q,_+(e*h+(d+n)*m)*Q).map((e,n)=>e+t.N[n]*4e-4),t.N,[-1.25,0,CN,0],wN*f,o,110)}},rP={...uw,title:`приятель`,colors:[hN,Z,gN,pN],parts:uw.parts.map(e=>e.name===`pack`?{...e,color:mN}:e.color===gN?{...e,color:hN}:e)},iP={left:[-.075,.04,-.075,.5],right:[.075,.04,.075,.5],head:[0,.6],back:[-.03,.08,.28,.16],front:[.28,.16,.38,-.02]},aP={...pw,poses:{...pw.poses,sit:{...iP,arml:[-.1,.44,.16,.2],armr:[.1,.44,.24,.2]},catch:{...iP,arml:[-.08,.44,.3,.52],armr:[.1,.44,.38,.46]},lift:{...pw.poses.stand,arml:[-.1,.72,-.26,.76],armr:[.1,.72,.26,.76]}}};function oP(e){let t=e.sides.length,n=[];return e.sides.forEach((r,i)=>{let a=e.sides[(i+t-1)%t],o={dx:r.ax-r.bx,dy:r.ay-r.by,long:r.long},s={dx:a.ax-a.bx,dy:a.by-a.ay,long:a.long};if(o.dx<=0||s.dx<=0)return;for(let e of[o,s])e.fall=Math.atan2(e.dy,e.dx),e.wide=e.dx/Q;let c=o.fall<=s.fall?-1:1,[l,u]=c<0?[o,s]:[s,o],d={s:r.from,x:r.ax,y:r.ay,up:vN};l.fall<13*_N||l.fall>50*_N||u.fall>82*_N||!e.free(d,tP)||n.push({edge:e,s:r.from,way:1,first:d,side:c,soft:l,hard:u,prior:+(e.plate.form===`tri`)})}),n}function sP({soft:e,hard:t}){let n=(e,t,n)=>{let r=Math.min(t,n/Math.tan(e.fall),e.wide*.85);return{x:r,y:-r*Math.tan(e.fall)}},r=n(e,.85,.32),i=n(t,.85,.32),a={x:-i.x,y:i.y},o=n(e,.98,.45),s=n(e,Math.max(.1,o.x-.5),.32),c=(e,t,n=0)=>{let r=-t*TN,i=e*EN,a=wN+n;return{x:i*Math.cos(r)-a*Math.sin(r),y:i*Math.sin(r)+a*Math.cos(r),turn:r}},l=(e,t)=>c(e,t,-.075),u=[],d=[],f=[],p=[{at:0,y:.16,k:0,wide:0},{at:3,y:.16,k:0,wide:1},{at:8,y:eP,k:0,wide:1},{at:16,y:wN/2,k:0,wide:1}],m=[{at:16,kind:`thud`}],h=(e,t,n,r)=>e.push({at:n,...t,pose:r,in:0},{at:n+2,...t,pose:r,in:1},{at:n+4,...t,pose:r});h(u,r,0,`stand`),h(d,a,0,`stand`);for(let[e,t,n,i]of[[u,r,1,20],[d,a,-1,24]])e.push({at:8,...t,pose:`up`},{at:16,...t,pose:`stand`},{at:i-1,...t,pose:`up`},{at:i,...l(n,0),pose:`sit`});let g=(e,t,n=u,r=d)=>{p.push({at:e,y:wN/2,k:t,wide:1}),n&&n.push({at:e,...(n===f?c:l)(1,t),pose:n===f?`sit`:t>0?`wave`:`sit`}),r&&r.push({at:e,...l(-1,t),pose:t<0?`wave`:`sit`})};for(let e=32;e<=80;e+=8){let t=e/8%2?-1:1;g(e,t),m.push({at:e,kind:`swing`,k:t>0?0:1})}u.push({at:84,...s,pose:`stand`,away:!0}),g(84,-1,null),m.push({at:84,kind:`swing`,k:1}),h(f,o,82,`stand`),g(96,1,f,null),m.push({at:96,kind:`slam`});let _=c(1,1,.42);d.push({at:96,x:_.x-.36,y:_.y,turn:0,pose:`up`,arc:8},{at:104,x:_.x-.36,y:_.y,turn:0,pose:`sit`}),f.push({at:100,...c(1,1),pose:`catch`}),u.push({at:97,...s,pose:`up`},{at:105,...s,y:s.y+.12,pose:`up`},{at:106,...s,pose:`up`},{at:108,...s,pose:`stand`}),f.push({at:112,...o,pose:`stand`},{at:116,...o,pose:`lift`}),d.push({at:112,...a,pose:`stand`},{at:116,...a,pose:`up`}),u.push({at:116,...s,pose:`up`}),p.push({at:112,y:wN/2,k:0,wide:1},{at:116,y:eP,k:0,wide:1},{at:122,y:.21999999999999997,k:0,wide:1},{at:124,y:.12,k:0,wide:0});for(let[e,t,n]of[[f,o,`lift`],[d,a,`up`],[u,s,`up`]])e.push({at:122,...t,pose:n,in:1},{at:124,...t,pose:n,in:0});return{kid:u,friend:d,man:f,board:p,sounds:m,end:126}}var cP=(e,t,n)=>xx(t,[-.24,.24,-n-.12,-.06]).every(([t,n])=>Sx(e.poly,t,n)),lP=e=>[fN,Z,pN].find(t=>!e(t))??fN,{red:uP,black:dP,blue:fP,lemon:pP,ochre:mP}=o2,hP=Math.PI/180,gP=(e,t,n)=>e+(t-e)*n,_P=(e,t,n)=>Math.min(n,Math.max(t,e)),vP=32,yP=80,bP=144,xP=176,SP=64,CP=64,wP=112,TP=.15,EP=35*hP,eF=14,tF=3,nF=9,rF=.62,iF=.45,aF=.42,oF=[204,199,188],sF=(e,t=0)=>{let n=Math.sin(e*127.1+t*311.7+17.3)*43758.5453;return n-Math.floor(n)},cF={arml:[-.1,.74,.1,.5],armr:[.1,.74,.27,.56],shaft:[.27,-.02,.27,.84],blade:[.27,.74,.27,.98]},lF={left:[-.1,.32,.1,.72],right:[.03,.27,.23,.67],head:[.24,.82],arml:[.08,.66,.3,.42],armr:[.2,.62,.38,.34],shaft:[.1,.58,.5,.16],blade:[.44,.1,.64,.1]},uF=(e,t,n,r,i)=>({title:e,walk:[.4,1.12],colors:i,parts:[...mS(dP),{name:`shaft`,wide:.035,color:dP,at:.4},...hS(t,n),{name:`head`,round:.1,color:r,at:.9},{name:`arml`,wide:.08,color:t,like:`left`},{name:`armr`,wide:.08,color:n,like:`right`},{name:`blade`,wide:.22,color:uP,at:.1,keep:!0}],poses:{..._S(``,{...gS,...cF}),dig:{...lF,back:[-.05,.32,-.3,-.03],front:[.05,.32,.12,-.03]},draw:{...pS,...lF,back:[-.05,.32,-.12,-.03],front:[.05,.32,.08,-.03]}}}),dF=[uF(`дворник`,fP,pP,Z,[fP,pP,Z,dP]),uF(`дворник`,Z,uP,mP,[Z,uP,mP,dP])];function fF(e){return e.plates.filter(e=>e.form!==`circle`).flatMap(e=>e.poly.flatMap(([t,n],r,i)=>{let[a,o]=i[(r+1)%i.length],s=Math.hypot(a-t,o-n),c=Math.atan2(t-a,o-n);return e.form===`half`&&i.some(([e,t],n)=>Math.hypot(i[(n+1)%i.length][0]-e,i[(n+1)%i.length][1]-t)>s+1e-9)||s<.036||Math.abs(c-Math.PI/2)>EP?[]:[{plate:e,ax:t,ay:n,bx:a,by:o,long:s,up:c,rgb:cx(Z,e.color)?oF:Z}]}))}function pF(e){let t=null;if(e.plate.form===`circle`)return null;for(let n of e.sides){if(n.long<tF*.06||Math.abs(n.up-Math.PI/2)>EP)continue;let r=Math.floor(n.long/(Q*.1));for(let i=1,a=-1;i<=r;i++){let o=n.from+i/r*n.long;if(i<r&&e.free(e.point(o),e.walk)){a<0&&(a=o);let r=(o-a)/Q;r>=tF&&r>(t?.L??0)&&(t={edge:e,side:n,from:a,to:o,L:r})}else a=-1}}if(!t)return null;if(t.L>nF){let e=(t.from+t.to)/2;t.from=e-nF/2*Q,t.to=e+nF/2*Q,t.L=nF}return{...t,mid:(t.from+t.to)/2}}function mF(e){let t=e/2-.05,n=Math.min(t,1.07+.08),r=(t-n)/8,i=[{at:71,x:t,pose:`stand`,in:0},{at:72,x:t,pose:`stand`,in:1},{at:74,x:t,pose:`stand`},{at:77,x:t,pose:`draw`}],a=[];for(let e=0;e<8;e++)i.push({at:yP+e*8,x:t-r*(e+1),pose:`dig`},{at:yP+e*8+5,x:t-r*(e+1),pose:`draw`}),a.push({at:yP+e*8,kind:`shovel`,k:e%2});i.push({at:bP,x:n,pose:`stand`});let o=Math.min(e/2-.05,2.1),s=Math.min(o,.75),c=[{at:145,x:o,pose:`stand`,in:0},{at:146,x:o,pose:`stand`,in:1},{at:148,x:o,pose:`stand`}];for(let e=0;e<6;e++)c.push({at:150+e,x:gP(o,s,(e+1)/6),pose:e%2?`run2`:`run1`});return c.push({at:156,x:0,pose:`up`,arc:4},{at:160,x:0,pose:`sit`},{at:168,x:0,pose:`wave`},{at:174,x:0,pose:`stand`},{at:182,x:0,pose:`stand`,in:1},{at:184,x:0,pose:`stand`,in:0}),a.push({at:160,kind:`flop`}),{sweep:i,kid:c,sounds:a,start:t,stop:n,leave:172}}var hF=(e,t,n)=>e.map((e,r)=>e+t[r]*n),gF=class{run=null;#e=[];#t=[];#n=0;begin(e,t,n,r,i){if(this.run={start:e,pos:-1,hold:0,lane:n,work:r,lead:null,flee:0,fled:!1,body:t},this.#e=fF(t),this.#n=0,this.#t=[],this.#e.length)for(let e=22;e<bP;e+=i()<.4?2:4){let t=this.#e[Math.floor(i()*this.#e.length)];this.#t.push({at:e,e:t,t:.1+i()*.8,k:Math.floor(i()*5),z:i()})}}flee(){this.run&&(this.run.fled=!0)}drop(){this.run=null}step(e,t,n){let r=this.run;if(r){if(r.fled)(r.flee+=e/.3)>=1&&(this.run=null);else{for(r.lead&&!r.lead.fled&&r.lead.raw>=0&&r.lead.pos<r.lead.end&&(r.hold=Math.max(0,t-r.start-r.lead.pos)),r.pos=t-r.start-r.hold;this.#t[this.#n]&&this.#t[this.#n].at-r.pos<=1.4;){let e=this.#t[this.#n++];n(`flake`,r.start+r.hold+e.at,e.k)}r.pos>=192&&(this.run=null)}}}draw(e){let t=this.run;if(!t||t.pos<0)return;let{pos:n,body:r}=t,i=1-t.flee,a=i*(1-$((n-xP)/14)),o=$((n-vP)/48)*a;if(this.#i(e,n,r,i*(1-$((n-150)/22))),o>.02)for(let r of this.#e)this.#s(e,r,o,t,n);t.lane&&n>=76&&this.#c(e,t,n,a)}#r(e,t,n,r,i){let a=Math.cos(r)*n,o=Math.sin(r)*n,s=[0,0,1],c=[[-a+o,-o-a],[a+o,o-a],[a-o,o+a],[-a-o,-o+a]].map(([e,n])=>[t[0]+e,t[1]+n,t[2]]),l=c.reduce((e,t,n)=>t[1]<c[e][1]?n:e,0);for(let t of[l,(l+3)%4]){let r=c[t],i=c[(t+1)%4],a=n*.42,o=[r,i,[i[0],i[1]-a,i[2]],[r[0],r[1]-a,r[2]]];for(let t of[0,1,2,0,2,3])e.dim([o[t][0],o[t][1],o[t][2]-4e-4],s,t<2?.34:0)}e.shape(c,s,Z,[[0,0],[n/Q,0],[n/Q,n/Q],[0,n/Q]],i)}#i(e,t,n,r){if(r<=0)return;let i=Math.sin(n.time*.21+1),a=n.high/2+.16,o=n.high+.32;for(let s=0;s<SP;s++){let c=sF(s)*CP,l=Math.floor((t+c)/CP),u=l*CP-c,d=(t-u)/CP;if(u<0||u>wP||sF(s,l+1)>.18+$(u/34))continue;let f=s%5<2,p=(h2/2+.07+.2*sF(s,9))*(f?-1:1),m=1-p/n.far,h=gP(.004,.0075,sF(s,3))*r*$(d*12)*$((1-d)*12),g=(sF(s,l*7+2)-.5)*1.15+.12*(d-.5)+.035*i+.02*Math.sin(t*.09+s),_=a-o*d;h>4e-4&&this.#r(e,[g*m,_*m,p],h*m,sF(s,5)*6+t*.035*(s%2?1:-1),120+s%6)}for(let n of this.#t){let i=(t-n.at+14)/14;if(i<=0||i>=1)continue;let{e:a}=n,o=i5(a.plate).at(gP(a.ax,a.bx,n.t),gP(a.ay,a.by,n.t)),s=h2/2+.05,c=.005*r*$(i*5),l=$((i-.8)/.2);this.#r(e,[o[0]+.02*(1-i)*Math.sin(t*.2),o[1]+c+(1-i)*.26,gP(s,o[2],l)],c,n.z*6+t*.05*(1-l),126)}}#a(e,t,n,r,i,a,o,s=6e-4){if(r-n<.002)return;let c=i5(t.plate),l=(t.bx-t.ax)/t.long,u=(t.by-t.ay)/t.long,d=c.thick/2+s,f=(e,n,r)=>hF(c.at(t.ax+l*e+u*n,t.ay+u*e-l*n),c.N,r),p=c.X.map((e,t)=>e*u-c.Y[t]*l),m=Math.hypot(...p)||1,h=p.map(e=>e/m),g=n,_=i(n)*Q;for(let s=1;s<=a;s++){let l=gP(n,r,s/a),u=i(l)*Q,p=(e,t)=>[(e-n)/Q,t/Q];e.shape([f(g,-4e-4,d),f(g,_,d),f(l,u,d),f(l,-4e-4,d)],c.N,t.rgb,[p(g,0),p(g,_),p(l,u),p(l,0)],o),e.shape([f(g,_,d),f(g,_,-d),f(l,u,-d),f(l,u,d)],h,t.rgb,[p(g,0),p(g,1),p(l,1),p(l,0)],o),g=l,_=u}}#o(e,t,n){let{lane:r,work:i}=t;return!r||r.edge.plate!==e.plate||Math.hypot(r.side.ax-e.ax,r.side.ay-e.ay)>1e-6||n<76?null:[r.from-r.side.from,r.to-r.side.from]}#s(e,t,n,r,i){let a=this.#o(t,r,i),o=Q*.2,s=(e,r)=>i=>TP*n*$((i-e)/o)*$((r-i)/o)*(.78+.22*Math.sin(i*90+t.ax*40)),c=(n,r)=>this.#a(e,t,n,r,s(n,r),Math.max(4,Math.min(24,Math.ceil((r-n)/(Q*.7)))),127);if(!a)return c(0,t.long);a[0]>o&&c(0,a[0]),t.long-a[1]>o&&c(a[1],t.long)}#c(e,t,n,r){let{lane:i,work:a}=t,{side:o}=i,s={...o,plate:i.edge.plate,rgb:cx(Z,i.edge.plate.color)?oF:Z},c=i.mid-o.from,l=_P((n-yP)/8,0,8),u=Math.floor(l),d=Math.min(8,u+$((l-u)*8*.139/.08)),f=e=>Math.max(iF,gP(a.start,a.stop,e/8)-rF+.06),p=d<1?gP(i.L/2,f(1),d):f(d),m=_P((i.L/2-p)/(i.L/2-iF),0,1),h=gP(TP,aF,m**1.4),g=$((n-160)/1.5),_=gP(p,.8,g),v=gP(h,.13,g)*r,y=gP(.12,.26,m);v>.01&&this.#a(e,s,c-_*Q,c+_*Q,e=>v*_P((_-Math.abs(e-c)/Q)/y,0,1)*(m<.9?.85+.15*Math.sin(e*90+s.ax*40):1),m>.6?16:Math.min(24,Math.ceil(_*5)),128,.001);let b=(n-160)/11;if(b<=0||b>=1)return;let x=i5(s.plate),S=(s.bx-s.ax)/s.long,C=(s.by-s.ay)/s.long,w=s.ax+S*c,T=s.ay+C*c;for(let t=0;t<eF;t++){let n=((t+.5)/eF-.5)*2,r=n*gP(.7,1.35,sF(t,1)),i=gP(.7,1.25,sF(t,2))*(1-n*n*.4),a=gP(.035,.07,sF(t,3))*Q*(1-$((b-.7)/.3)),o=hF(x.at(w+r*b*Q,T+(.2+i*4*b*(1-b))*Q),x.N,x.thick/2+.004+5e-4*t);a>3e-4&&this.#r(e,o,a,t+b*5*(t%2?1:-1),129)}}},{red:_F,maroon:vF,blue:yF,lemon:bF,black:xF,navy:SF,sage:CF,ochre:wF}=o2,TF=Math.PI/180,EF=(e,t,n)=>e+(t-e)*n,eI=(e,t,n)=>Math.min(n,Math.max(t,e)),tI=e=>(e=eI(e,0,1))*e*(3-2*e),nI=[[8,1],[16,1],[20,1],[24,1],[28,1],[32,1],[36,-1],[40,1],[44,1]],rI=nI.reduce((e,t)=>e+t[1],0),iI=64,aI=80,oI=112,sI=[116,120,124],cI=126,lI=128,uI=4.5,dI=6.6,fI=[8*TF,40*TF],pI=.55,mI=1.42,hI=.56,gI=.95,_I={arml:[-.1,.74,-.17,.44],armr:[.1,.74,.17,.44]},vI={left:[.02,.34,.13,.79],right:[.15,.31,.27,.75],head:[.29,.86],back:[.04,.36,-.22,-.03],front:[.1,.36,.12,-.03],arml:[.17,.7,.5,.66],armr:[.26,.64,.52,.56]},yI={stand:{...pS,...gS,..._I},push:vI,step:{...vI,back:[.04,.36,-.04,-.03],front:[.1,.36,.27,-.03]},reach:{...vI,arml:[.17,.72,.55,.8],armr:[.26,.66,.6,.68]},cheer:{...pS,...gS,arml:[-.1,.76,-.24,1.14],armr:[.1,.76,.24,1.14]}},bI=(e,t,n,r)=>({title:e,walk:[.36,1.15],colors:[t,n,r,xF,wF],poses:yI,parts:[...mS(xF),...hS(t,n),{name:`head`,round:.1,color:r,at:.9},{name:`arml`,wide:.08,color:t,like:`left`},{name:`armr`,wide:.08,color:n,like:`right`}]}),xI=[{...bI(`катит солнце`,yF,bF,Z),prop:function(e,t,n,r){let{pos:i,place:a}=e,{len:o,step:s,low:c,first:l,up:u,next:d,hot:f,warm:p}=a,m=-(t.thick/2+.003);if(r<=0||i<0)return;let h=[Math.cos(l.up),Math.sin(l.up)],g=[h[1]*u*-1,h[0]*u],_=e=>e.map(e=>e*.5),v=([e,n],r)=>t.at(c.x+(g[0]*e+h[0]*n)*Q,c.y+(g[1]*e+h[1]*n)*Q).map((e,n)=>e+t.N[n]*r),y=(e,r,i,a,o,s,c,l=null)=>{let u=([e,t])=>(e-l[0])*l[2]+(t-l[1])*l[3],d=e=>l?e.flatMap((t,n)=>{let r=e[(n+1)%e.length],i=u(t),a=u(r);return[...i>=0?[t]:[],...i>=0==a>=0?[]:[t.map((e,t)=>e+(r[t]-e)*i/(i-a))]]}):e,f=d(Array.from({length:48},(t,n)=>[e+i*s*Math.cos(n*Math.PI/24),r+i*Math.sin(n*Math.PI/24)])),p=Math.cos(a),m=Math.sin(a),h=.045*i,g=d([[0,-h],[i*.985,-h],[i*.985,h],[0,h]].map(([t,n])=>[e+(t*p-n*m)*s,r+t*m+n*p]));f.length>2&&n.shape(f.map(e=>v(e,c)),t.N,o,f,230),g.length>2&&n.shape(g.map(e=>v(e,c+6e-4)),t.N,_(o),g,231)},b=o-s*rI,x=e=>Math.PI/4-(e-b);if(i<iI){let o=tI((i-2)/5)*r,s=(e.shown.p.s-a.at(0))/(a.at(1)-a.at(0))+mI;if(o<=.02)return;y(s,1,1,x(s),f,o,0);let u=a5(t,{...l,x:c.x+g[0]*s*Q,y:c.y+g[1]*s*Q}),{ranked:d}=e.edge.body;n.shadow({foot:u.foot,N:u.N,T:u.T.map(e=>e*4.5*o),U:u.U.map(e=>e*2)},d.filter(t=>t.layer<e.plate.layer).reverse(),e.turn,.75*o)}else if(i<aI){let e=[Math.cos(d.up),Math.sin(d.up)],t=e[0]*g[0]+e[1]*g[1],n=e[0]*h[0]+e[1]*h[1],a=n,s=-t,c=eI((i-iI)/2.4,0,1),l=eI((i-iI-2.4)/3.2,0,1);if(l>=1)return;let u=EF(Math.PI/2,Math.atan2(n,t),c*c),p=l*1.5,_=tI(l*1.1)*2.1;y(o+Math.cos(u)+a*p-t*_,Math.sin(u)+s*p-n*_,1,x(o)-(Math.PI/2-u)*2-p,f,r,l>0?m:0,l>0?[o,0,t,n]:null)}else{let e=tI((i-aI)/32),t=tI((i-lI)/8),n=1-t;n>.02&&y(gI,EF(-1.05,1.45,e)+t,n,Math.PI/2+.5*(1-e),p,r,m,e<1?[0,0,0,1]:null)}}},bI(`катит вторым`,CF,Z,wF),bI(`катит третьим`,Z,SF,Z)];function SI(e){let{plate:t,body:n}=e,r=[];if(t.form===`circle`||t.form===`half`)return r;let i=n.plates.filter(e=>e!==t&&e.layer>=t.layer),a=i.filter(e=>e.layer>t.layer),o=(e,t)=>t.every(t=>l4(e,t.poly,Math.min(t.margin,.006)));return e.sides.forEach((s,c)=>{let l=Math.abs(_x(s.up-Math.PI/2)),u=s.long/Q,d=e.sides.length;if(l<fI[0]||l>fI[1]||u<uI)return;let f=s.by>s.ay?1:-1,p=e.sides[(c+f+d)%d];if(_x(p.up-s.up)*f<45*TF)return;let m=Math.min(u,dI),h=u-m,g=e=>f>0?s.from+(h+e)*Q:s.from+s.long-(h+e)*Q,_=Math.min(pI,(m-mI-hI*2-.2)/rI),v=(t,n=0)=>{let r=e.at(g(0)+f*t*Q);return{...r,x:r.x+Math.cos(s.up)*n*Q,y:r.y+Math.sin(s.up)*n*Q}},y={...e.at(g(m/2)),up:s.up},b=(e,t,n,r)=>xx(y,f>0?[m/2-t,m/2-e,n,r]:[e-m/2,t-m/2,n,r]),x=b(0,m,.05,2.05),S=b(m,m+1.2,-1.2,2),C=b(0,2,.05,2.6);if(!o(x,i)||!o(S,i)||!o(C,a))return;let w=n.ranked.filter(e=>e.layer<t.layer).reverse(),T=(e,t)=>{let n=v(e,t);return w.find(e=>Sx(e.poly,n.x,n.y))?.color},E=(e,...n)=>[t.color,...n.map(([e,t])=>T(e,t))].some(t=>t&&cx(e,t)),D=E(_F,[m-_*rI,1],[m,1])?vF:_F,O=E(bF,[gI,1.4])?wF:bF;r.push({kind:`sun`,edge:e,s:g(m/2),way:1,first:y,up:f,at:g,len:m,step:_,low:v(0),next:p,hot:D,warm:O,rooms:[x,S,C],view:[...x,...S,...C].map(([e,t])=>({x:e,y:t}))})}),r.sort((e,t)=>t.len-e.len)}function CI({len:e,step:t}){let n=e-t*rI,r=[],i=[0,1,2].map(e=>{let r=n-mI-e*hI,i=e/2,a=[{at:i,x:r,pose:`stand`,in:0},{at:i+2,x:r,pose:`stand`,in:1},{at:i+4,x:r,pose:`stand`},{at:i+6,x:r,pose:`push`}];for(let[e,n]of nI)for(let i=0;i<3;i++)r+=n*t/3,a.push({at:e+i*(n<0?.6:1),x:r,pose:i<2?`step`:`push`});return a.push({at:50,x:r,pose:`stand`}),e||a.push({at:65,x:r,pose:`reach`},{at:92,x:r,pose:`stand`}),a.push({at:sI[e],x:r,pose:`stand`,back:!0}),e===2&&a.push({at:cI,x:r,pose:`cheer`,back:!0}),a.push({at:130+e,x:r,pose:`stand`,back:!0},{at:132+e,x:r,pose:`stand`,back:!0,in:1},{at:134+e,x:r,pose:`stand`,back:!0,in:0}),a}),a=0;for(let[e,t]of nI)r.push({at:e,kind:`shove`,k:t<0?a-2:a}),a+=t;return r.push({at:49,kind:`poise`,steps:15},{at:68,kind:`crash`,shake:.3}),[0,2,4,7].forEach((e,t)=>r.push({at:aI+t*8,kind:`dawn`,k:e,steps:32-t*8})),r.push({at:oI,kind:`sunrise`,shake:.3},{at:cI,kind:`lift`,k:3}),{men:i,sounds:r,end:138}}var wI=3,TI=(e,t,n)=>e+(t-e)*n,EI={tri:10,rect:-5,strip:5,line:5,circle:-2,half:-2},eL=new Set([`hush`,`tone`,`grind`,`swell`,`hum`,`run`,`motor`,`patter`,`stroll`,`soar`,`flake`]),tL=new Set([`rail`,`clank`,`express`,`gallop`,`trunk`,`dawn`,`sunrise`]),nL=class{onPlay=null;#e=[];constructor(e){this.sound=e,this.out=e.ctx.createGain(),this.out.connect(e.touch)}play(e,t,n=0,r=0){this.#e=this.#e.filter(e=>e.to>t);let{metal:i}=this.sound;if(!i.tune||!tL.has(e)&&this.#e.length>=wI-+!!eL.has(e))return;let a={hush:.2,blade:.5,touch:.35,wood:.12,axe:.18,split:.5,note:1,lift:.4,chord:1.2,string:.9,motor:.08,turn:.4,patter:.08,stroll:.12,both:.12,swing:.3,slam:.35,bell:.2,sickle:.3,stook:.25,thud:.12,sheaf:.24,stone:.12,span:.16,join:.2,drop:.12,purl:.6,shove:.25,crash:.5,pebble:.1,facade:.13,seed:.12,sprout:.12,grain:.22,snap:.1,flake:.3,shovel:.24,flop:.3}[e]??r;if(tL.has(e)||this.#e.push({to:t+a}),e===`hush`)this.#t(t);else if(e===`blade`)this.#r(i.tune(5,n),t,.022,.42);else if(e===`touch`)this.#r(i.tune(10,1),t,.021,.3);else if(e===`wood`)this.#i(i.tune(-5,0),t,.03);else if(e===`axe`)this.#v(i.tune(10,n),t,.94);else if(e===`split`)this.#y(i.tune(10,0),t);else if(e===`grind`)this.#l(i.tune(10,n),t,r);else if(e===`note`){let e=i.tune(EI[n.form],n.k);this.#r(e,t,.012,.95),this.#r(e*(e<220?4:2),t,.0155,.6)}else if(e===`swell`)for(let[e,n]of[[.5,.01],[1,.008],[4,.014],[6,.007]])this.#F(i.tune(-5,0)*e,t,r+.25,(e,i)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+r),e.exponentialRampToValueAtTime(1e-4,i)});else if(e===`lift`)this.#r(i.tune(5,n)*2,t,.024,.5);else if(e===`chord`)for(let e=0;e<n;e++)this.#r(i.tune(5,e)*2,t,.028/n,1.2);else if(e===`run`)this.#M(t,r);else if(e===`string`)for(let[e,n,r]of[[1,.018,.9],[4,.014,.6],[6,.007,.35]])this.#F(i.tune(-5,0)*e,t,r,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+.004),e.exponentialRampToValueAtTime(1e-4,r)});else if(e===`gallop`)this.#g(i.tune(-5,0),t,r);else if(e===`motor`)this.#i(i.tune(-5,0),t,n?.016:.024);else if(e===`turn`)this.#r(i.tune(5,n),t,.018,.4);else if(e===`sickle`)this.#_(i.tune(10,n+2),t);else if(e===`stook`)this.#j(i.tune(5,n+1),t);else if(e===`thud`)this.#s(i.tune(-5,0),t,.028),this.#s(i.tune(-5,0)*4,t,.017);else if(e===`sheaf`){let e=i.tune(EI[n.form],n.k);this.#r(e,t,.013,.9),this.#r(e*(e<220?4:2),t,.017,.8)}else if(e===`patter`)this.#o(i.tune(10,n),t);else if(e===`stroll`)this.#a(i.tune(-5,0),t);else if(e===`both`)this.#a(i.tune(-5,0),t,.62),this.#o(i.tune(10,n),t);else if(e===`swing`)this.#r(i.tune(5,n?3:0)*2,t,.02,.5);else if(e===`slam`){for(let e of[0,3])this.#r(i.tune(5,e)*2,t,.009,.6);this.#a(i.tune(-5,0),t,.6)}else if(e===`bell`)this.#r(i.tune(10,n+1),t,.022,.35);else if(e===`bow`)this.#c(i.tune(-5,n?2:0)*2,t,r);else if(e===`soar`)this.#n(i.tune(5,n)*2,t,r);else if(e===`snap`)this.#s(i.tune(10,4)*2,t,.019),this.#N(t,.04,4200,1.2,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.058,t+.001),e.exponentialRampToValueAtTime(1e-4,t+.03)});else if(e===`away`)this.#n(i.tune(5,n)*2,t,r,2.6);else if(e===`flake`)this.#r(i.tune(10,n)*2,t,.013,.3);else if(e===`shovel`)this.#N(t,.24,n?2500:2100,.9,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.055,t+.05),e.exponentialRampToValueAtTime(1e-4,t+.23)});else if(e===`flop`){for(let[e,n,r]of[[1,.02,.3],[2,.015,.22],[4,.0095,.12]])this.#F(i.tune(-5,0)*e,t,r,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+.006),e.exponentialRampToValueAtTime(1e-4,r)});this.#N(t,.2,700,.8,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.05,t+.006),e.exponentialRampToValueAtTime(1e-4,t+.18)})}else if(e===`stone`)this.#b(i.tune(-5,n)*2,t);else if(e===`span`)this.#x(i.tune(-5,n)*2,i.tune(-5,n+2)*2,t);else if(e===`join`)this.#S([0,1,3].map(e=>i.tune(-5,n+e)*2),t);else if(e===`drop`)this.#C(i.tune(5,n),t);else if(e===`purl`)this.#w(t,.62);else if(e===`shove`)this.#T(i.tune(-5,n)*2,t);else if(e===`poise`)this.#E(i.tune(10,4)*2,t,r);else if(e===`crash`)this.#D(i.tune(-5,0),t);else if(e===`dawn`)this.#O(i.tune(5,n)*2,t,r);else if(e===`sunrise`)for(let e of[0,2,4,7])for(let[n,r,a]of[[1,.0066,2.2],[2,.0047,1.5],[4,.0018,.8]])this.#p(i.tune(5,e)*2*n,t,a,r);else e===`pebble`?this.#b(i.tune(-5,n)*2,t,.6):e===`facade`?this.#k(i.tune(-5,n)*2,t):e===`trunk`?this.#A(e=>i.tune(-5,e),t):e===`seed`?this.#s(i.tune(5,n),t,.03):e===`sprout`?this.#s(i.tune(5,n),t,.02):e===`grain`?this.#r(i.tune(5,n)*2,t,.024,.5):e===`rail`?this.#d(i.tune(5,0),t):e===`clank`?this.#f(i.tune(5,0),t):e===`express`?this.#h(e=>i.tune(5,e),t,r,n):e===`hum`?this.#u(i.tune(-5,0),t,r):this.#P(i.tune(5,1),t,r);this.onPlay?.({kind:e,t,k:n})}hush(){this.out.gain.setTargetAtTime(0,this.sound.time,.04)}wake(){let e=this.out.gain,t=this.sound.time;e.cancelScheduledValues(t),e.setTargetAtTime(1,t,.01)}#t(e){let t=this.sound.ctx,n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createGain(),a=Math.max(t.currentTime,e-.17);r.type=`bandpass`,r.Q.value=1.1,r.frequency.setValueAtTime(2400,a),r.frequency.exponentialRampToValueAtTime(6200,e),i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.042,e-.01),i.gain.exponentialRampToValueAtTime(1e-4,e+.05),n.buffer=this.sound.white,n.connect(r).connect(i).connect(this.out),n.start(a,1.3,e-a+.06)}#n(e,t,n,r=1){let i=this.sound.ctx,a=t+n+(r>1?0:.12);for(let[o,s]of[[1,.024],[2,.0075]]){let c=i.createOscillator(),l=i.createGain();c.frequency.setValueAtTime(e*o,t),r>1&&c.frequency.exponentialRampToValueAtTime(e*o*r,a),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(s,t+.09),r===1&&l.gain.setValueAtTime(s,t+n*.8),l.gain.exponentialRampToValueAtTime(1e-4,a),c.connect(l).connect(this.out),c.start(t),c.stop(a+.01)}}#r(e,t,n,r){for(let[i,a,o]of[[1,1,1],[2.83,.4,.5],[5.13,.18,.25]])this.#F(Math.min(e*i,12e3),t,r*o,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n*a,t+.002),e.exponentialRampToValueAtTime(1e-4,r)})}#i(e,t,n){this.#F(e,t,.09,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n*.6,t+.002),e.exponentialRampToValueAtTime(1e-4,r)});for(let[r,i]of[[4,.55],[6,.3]])this.#F(e*r,t,.14,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n*i,t+.003),e.exponentialRampToValueAtTime(1e-4,r)});this.#N(t,.09,1700,1.1,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n*1.7,t+.003),e.exponentialRampToValueAtTime(1e-4,t+.085)})}#a(e,t,n=1){for(let[r,i,a]of[[1,.006,.16],[4,.007,.17]])this.#F(e*r,t,a,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(i*n,t+.008),e.exponentialRampToValueAtTime(1e-4,r)});this.#N(t,.09,3200,1.4,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.075*n,t+.012),e.exponentialRampToValueAtTime(1e-4,t+.085)})}#o(e,t){this.#s(e,t,.014),this.#N(t,.04,6e3,1.4,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.05,t+.002),e.exponentialRampToValueAtTime(1e-4,t+.035)})}#s(e,t,n){for(let[r,i,a]of[[1,1,.24],[2,.45,.14],[3,.16,.07]])this.#F(e*r,t,a,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n*i,t+.004),e.exponentialRampToValueAtTime(1e-4,r)});this.#N(t,.03,1500,1.2,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(n*.8,t+.002),e.exponentialRampToValueAtTime(1e-4,t+.025)})}#c(e,t,n){let r=this.sound.ctx,i=t+n+.12,a=t+n*.45,o=r.createGain(),s=r.createOscillator(),c=r.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(.6,t+.07),o.gain.linearRampToValueAtTime(1,a),o.gain.setValueAtTime(1,t+n*.75),o.gain.exponentialRampToValueAtTime(.001,i),o.connect(this.out),s.frequency.value=5.5,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(14,a),s.connect(c),s.start(t),s.stop(i);let l=r.createOscillator();l.type=`sawtooth`,l.frequency.setValueAtTime(e*.84,t),l.frequency.exponentialRampToValueAtTime(e,a),l.frequency.setValueAtTime(e,t+n*.7),l.frequency.exponentialRampToValueAtTime(e*.8,i),c.connect(l.detune);for(let[e,s,c,u]of[[480,1e3,2,.043],[1300,2e3,2,.048]]){let d=r.createBiquadFilter(),f=r.createGain();d.type=`bandpass`,d.Q.value=c,f.gain.value=u,d.frequency.setValueAtTime(e,t),d.frequency.exponentialRampToValueAtTime(s,a),d.frequency.setValueAtTime(s,t+n*.7),d.frequency.exponentialRampToValueAtTime(e,i),l.connect(d).connect(f).connect(o)}l.start(t),l.stop(i+.01)}#l(e,t,n){for(let[r,i]of[[1,.007],[1.007,.006],[2.83,.003]])this.#F(Math.min(e*r,12e3),t,n+.12,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(i,t+.06),e.setValueAtTime(i,t+n),e.exponentialRampToValueAtTime(1e-4,r)});let r=Math.round(n/.139);this.#N(t,n+.05,7200,1.5,e=>{for(let i=0;i<r;i++){let a=t+i*n/r;e.setValueAtTime(.012,a),e.exponentialRampToValueAtTime(.0015,a+.03)}e.linearRampToValueAtTime(0,t+n)})}#u(e,t,n){let r=this.sound.ctx.createStereoPanner();r.pan.setValueAtTime(-.8,t),r.pan.linearRampToValueAtTime(.8,t+n),r.connect(this.out);for(let[i,a]of[[1,.01],[1.5,.007],[4,.006],[6,.004]])this.#F(e*i,t,n,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(a,t+n*.4),e.setValueAtTime(a,t+n*.6),e.linearRampToValueAtTime(0,r)},r)}#d(e,t){let n=60/108/4;for(let[r,i]of[[t,.7],[t+n,1]]){for(let[t,n,a]of[[1,.022,.09],[2.76,.014,.07],[5.4,.009,.05]])this.#p(e*t,r,a,n*i);this.#m(r,.05,3600,1.6,.095*i)}for(let e of[t+2*n,t+3*n])this.#m(e,.03,7800,2,.045)}#f(e,t){for(let[n,r,i]of[[1.5,.016,.35],[2.2,.0134,.5],[3.17,.0107,.4],[4.41,.008,.3],[6.3,.0054,.2]])this.#p(e*n,t,i,r);this.#m(t,.06,5200,1,.06)}#p(e,t,n,r){this.#F(Math.min(e,12e3),t,n,(e,n)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+.002),e.exponentialRampToValueAtTime(1e-4,n)})}#m(e,t,n,r,i){this.#N(e,t+.02,n,r,n=>{n.setValueAtTime(0,e),n.linearRampToValueAtTime(i,e+.002),n.exponentialRampToValueAtTime(1e-4,e+t)})}#h(e,t,n,{bar:r=0,from:i=0,to:a=0,last:o=!1}){let s=this.sound.ctx,c=t+n,l=s.createBiquadFilter(),u=.0105;l.type=`lowpass`,l.Q.value=.9,l.frequency.setValueAtTime(1100,t),l.frequency.linearRampToValueAtTime(3e3,t+n/2),l.frequency.exponentialRampToValueAtTime(o?240:1500,c);for(let e of[-.2,.2]){let n=s.createStereoPanner();n.pan.setValueAtTime(i+e,t),n.pan.linearRampToValueAtTime(a+e,c),l.connect(n).connect(this.out)}for(let i of o?[0,3,4]:[[0,2,4],[1,3,5],[2,4,5]][r%3])for(let r of[-9,0,9]){let a=s.createOscillator(),d=s.createGain();a.type=`sawtooth`,a.frequency.value=e(i),a.detune.setValueAtTime(r,t),o&&(a.detune.setValueAtTime(r,t+n*.56),a.detune.linearRampToValueAtTime(r-90,c)),d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(u,t+Math.min(.12,n/4)),d.gain.setValueAtTime(u,c-n*(o?.38:.02)),d.gain.linearRampToValueAtTime(0,c+.12),a.connect(d).connect(l),a.start(t),a.stop(c+.14)}}#g(e,t,n){let r=60/108/4,i=[];for(let e=0;e*r<n;e++)e%4<3&&i.push([t+e*r,(.45+.55*Math.sin(Math.PI*Math.min(1,(e*r+r)/(n+r))))*(e%4==2?1:.7),e%4]);let a=(e,r,i)=>a=>{a.setValueAtTime(0,t);for(let[t,n]of e)a.setValueAtTime(1e-4,t),a.linearRampToValueAtTime(r*n+1e-4,t+.002),a.exponentialRampToValueAtTime(1e-4,t+i);a.linearRampToValueAtTime(0,t+n+.1)},o=i.filter(e=>e[2]===2),s=i.filter(e=>e[2]<2);this.#F(e*4,t,n+.1,a(i,.0095,.06)),this.#F(1960,t,n+.1,a(s,.0095,.055)),this.#F(1480,t,n+.1,a(o,.0105,.075)),this.#N(t,n+.1,3600,1.1,a(i,.047,.085));for(let[e,r]of[[5230,.0085],[6890,.0065],[8370,.005]])this.#F(e,t,n+.1,a(o,r,.27))}#_(e,t){let n=Math.max(this.sound.ctx.currentTime,t-.12),r=(t-n)/7;this.#N(n,t-n+.16,6200,.9,e=>{e.setValueAtTime(0,n);for(let t=0;t<7;t++){let i=n+t*r,a=.012+.02*t/7;e.linearRampToValueAtTime(a,i+r*.35),e.linearRampToValueAtTime(a*.25,i+r*.95)}e.linearRampToValueAtTime(.034,t+.003),e.exponentialRampToValueAtTime(1e-4,t+.13)}),this.#r(e,t,.0125,.3);for(let[n,r]of[[4.1,.005],[5.6,.0037]])this.#F(Math.min(e*n,11e3),t,.32,(e,n)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+.002),e.exponentialRampToValueAtTime(1e-4,n)})}#v(e,t,n=1){for(let[r,i,a]of[[1,.012,.17],[1.62,.0105,.15],[2.47,.0085,.12]])this.#p(e*2*r,t,a,i*n);this.#m(t,.07,3300,2.6,.07*n),this.#m(t+.017,.12,5e3,2.4,.082*n)}#y(e,t){let n=60/108/4;this.#v(e*1.12,t,.42);for(let[e,n,r]of[[.014,.075,3400],[.031,.085,4300],[.055,.06,3e3],[.072,.065,5e3],[.104,.045,3700],[.128,.03,4600]])this.#m(t+e,.022,r,1.2,n*.85);this.#v(e*.84,t+2*n,.62),this.#v(e*.71,t+3*n,.5)}#b(e,t,n=1){for(let[r,i,a]of[[1,.0085,.13],[4,.0125,.15],[6.1,.0065,.1]])this.#p(e*r,t,a,i*n);this.#m(t,.05,3700,2.2,.055*n),this.#m(t+.012,.11,5600,2.2,.066*n)}#x(e,t,n){this.#b(e,n,.75),this.#b(t,n+.07,.75);for(let[e,r]of[[4,.007],[6.3,.004]])this.#p(t*e,n+.07,.5,r)}#S([e,t,n],r){this.#b(e,r,.6),this.#b(t,r+.05,.6);for(let[e,t,i]of[[2,.0085,.45],[4,.009,.4],[6.02,.004,.25]])this.#p(n*e,r+.1,i,t)}#C(e,t){for(let[n,r,i]of[[2,.0105,.3],[4.02,.0095,.24],[6.9,.004,.1]])this.#p(e*n,t,i,r)}#w(e,t){this.#N(e,t+.05,5200,1.6,n=>{n.setValueAtTime(1e-4,e);for(let r=1;r<=11;r++)n.linearRampToValueAtTime(r===11?1e-4:.014+.013*(r*7%5)/4,e+r*t/11)})}#T(e,t){for(let[n,r,i]of[[1,.017,.3],[2,.014,.26],[4,.0095,.18]])this.#F(e*n,t,i,(e,n)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+.012),e.exponentialRampToValueAtTime(1e-4,n)});this.#N(t,.16,1500,.8,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.034,t+.02),e.exponentialRampToValueAtTime(1e-4,t+.15)})}#E(e,t,n){this.#F(e,t,n,(e,r)=>{e.setValueAtTime(0,t);for(let i=t+.09,a=!0;i<r-.03;i+=TI(.11,.045,(i-t)/n),a=!a)e.linearRampToValueAtTime(a?.0145:.004,i);e.linearRampToValueAtTime(0,r)})}#D(e,t){for(let[n,r,i]of[[1,.0155,.5],[2,.0117,.4],[4.1,.0098,.26]])this.#F(e*n,t,i,(e,n)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+.008),e.exponentialRampToValueAtTime(1e-4,n)});this.#N(t,.4,620,.7,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.047,t+.01),e.exponentialRampToValueAtTime(1e-4,t+.38)})}#O(e,t,n){for(let[r,i]of[[1,.0085],[2,.005]])this.#F(e*r,t,n+.5,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(i,t+n),e.exponentialRampToValueAtTime(1e-4,r)})}#k(e,t){for(let[n,r,i]of[[1,.0105,.42],[2,.0085,.4],[4,.0125,.42],[8,.0035,.25]])this.#p(e*n,t,i,r);this.#m(t,.05,5600,2,.045)}#A(e,t){for(let[n,r,i]of[[1,.0135,1.1],[2,.007,.9]])this.#p(e(0)*n,t,i,r);for(let[n,r]of[[2,.0066],[4,.0066],[6,.006],[8,.0052]])for(let[i,a]of[[2,1],[4.01,.45]])this.#p(e(n)*i,t,1.5*(a+.3),r*a);this.#m(t,.09,2600,.8,.038),this.#m(t,.3,5600,.9,.028)}#j(e,t){this.#N(t,.26,4300,.8,e=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.04,t+.008),e.exponentialRampToValueAtTime(.01,t+.07),e.linearRampToValueAtTime(.03,t+.1),e.exponentialRampToValueAtTime(1e-4,t+.25)}),this.#s(e*2,t,.0112)}#M(e,t){let n=Math.round(t/.139);this.#N(e,t+.05,2800,1.2,r=>{r.setValueAtTime(0,e);for(let i=0;i<n;i++){let a=e+i*t/n,o=.075*(1-.7*i/n);r.setValueAtTime(o,a),r.exponentialRampToValueAtTime(8e-4,a+.04)}})}#N(e,t,n,r,i){let a=this.sound.ctx,o=a.createBufferSource(),s=a.createBiquadFilter(),c=a.createGain();s.type=`bandpass`,s.Q.value=r,s.frequency.value=n,c.gain.value=0,i(c.gain),o.buffer=this.sound.white,o.connect(s).connect(c).connect(this.out),o.start(e,2.1,t)}#P(e,t,n){this.#F(e,t,n+.4,(e,r)=>{e.setValueAtTime(0,t),e.linearRampToValueAtTime(.022,t+n*.8),e.setValueAtTime(.022,t+n),e.exponentialRampToValueAtTime(1e-4,r)})}#F(e,t,n,r,i=this.out){let a=this.sound.ctx,o=a.createOscillator(),s=a.createGain(),c=t+n;o.frequency.value=e,r(s.gain,c),o.connect(s).connect(i),o.start(t),o.stop(c+.01)}},rL=16,iL=1.5,aL=16,oL=40,sL=128,cL=3,lL=7,uL=5,dL=126,fL=.08,pL=.3,mL=.2,hL=34,gL=1.3,_L=Q*.1,vL=[-1,1,0,1.8],yL=e=>e?{side:1,melt:1}:{down:gL,back:1},bL=e=>e?{side:1}:{down:.5,back:1},xL={down:0,back:0,side:0,melt:0},{black:SL}=o2,CL=(e,t,n)=>e+(t-e)*n,wL=(e,t,n)=>Math.min(n,Math.max(t,e)),TL=(e,t,n)=>e.map((e,r)=>e+t[r]*n);function EL(e){let t=Math.abs(Math.floor(e))%0x7ffffffe+1;return()=>(t=t*48271%0x7fffffff)/0x7fffffff}var eR=(e,{edge:t,other:n})=>`${e} ${t.plate.id} ${n?.id??``}`,tR=[`plane`,`riders`,`carpenters`],nR=new Set(tR),rR=[...vk,`train`,`field`],iR=[`child`,`cow`,`seesaw`,`kite`],aR=2,oR=[`tower`,`gosprom`,`stream`],sR=[...oR,`sun`],cR=new Set([`рост`,`тема`]),lR=128,uR=64,dR=2,fR=320,pR=3,mR=1,hR=class{visits=[];people=[];count=0;on=!0;#e={plane:[],riders:[],carpenters:[]};#t=0;#n=null;#r=[];#i={};#a=0;#o=0;#s=null;#c=!1;#l=!1;#u=`riders`;#d=null;#f=!1;#p=null;#m=[];#h=[];#g={round:-1,n:0,next:0,last:null,turn:!1,bag:[],missed:[],again:!1,guest:null};#_={round:null,last:null,until:0,miss:!1};#v={round:null,sun:null,until:null,next:0,kind:null};#y=[];#b=!1;#x=null;#S=0;#C=!1;#w=0;seen=null;#T=null;met=[];#E=[];#D={round:null,due:!1,next:0};#O=null;#k=[];#A=[];#j=[];#M=0;#N=null;#P=null;#F=new Set;#I=Math.random;#L=0;#R=[0,0];#z=``;#B=new o5;constructor(e,t=null,n=new nL(e),r=!1){this.sound=e,this.voice=n,this.film=r;let i=r?.star??null;this.solo=i&&(i===`carpenters`||!nR.has(i))?i:null,i&&(t=null);let a=TC[t]||nR.has(t)||rR.includes(t)||iR.includes(t)||t===`snow`||sR.includes(t);this.groups=this.solo?tR.filter(e=>e===i):tR.filter(e=>e===t||!a),this.kite=t===`kite`,this.snowy=t===`snow`,this.snow=r||a&&!this.snowy?null:new gF,this.scenes=r?[...iR,...sR].filter(e=>e===i):sR.includes(t)?[t]:t===`all`?[...iR,...sR]:iR.filter(e=>e===t||!a),this.rises=!r&&!a&&t!==`all`,this.farm=r?this.solo&&!this.scenes.length&&!this.groups.length?new Ck(e,n,[i],!1,i===`seeder`?6.5*rL:void 0):null:rR.includes(t)||!a?new Ck(e,n,vk.includes(t)||t===`train`?[t]:t===`all`?[...vk,`train`]:vk,t===`field`):null,this.soon=t===`all`||this.snowy||sR.includes(t)||iR.includes(t)||rR.includes(t)||nR.has(t)||!!TC[t],this.heroes=this.kite?Object.values(TC):nR.has(t)||rR.includes(t)||iR.includes(t)||this.snowy||sR.includes(t)?[]:TC[t]?[TC[t]]:Object.values(TC),this.most=TC[t]||this.solo?1:cL,this.early=nR.has(i)?i:`riders`}#V(e){this.#O=e,this.farm?.begin(e),this.visits=[],this.#N=null,this.#M=0,this.#k=[],this.#j=[],this.count=0,this.#F.clear(),this.#P=null,this.#e={plane:[],riders:[],carpenters:[]},this.#t=0,this.#n=null,this.#r=[],this.#i={},this.#a=0,this.#o=0,this.#s=null,this.#c=!1,this.#l=!1,this.#u=this.early,this.#C=!1,this.#w=0,this.seen=this.#T=null,this.met=[],this.#d=this.#p=null,this.#f=!1,this.#_={round:null,last:null,until:0,miss:!1},this.#m=[],this.#h=[],this.#g={round:-1,n:0,next:0,last:null,turn:!1,bag:[],missed:[],again:!1,guest:null},this.#A=e.body.plates.flatMap(e=>[...this.heroes,...this.scenes,...this.groups,...this.rises?sR:[],...this.snow?[`snow`]:[]].map(t=>[e,t])),this.#I=EL((this.sound.form?.seed??1)+7),this.#v={round:null,sun:null,until:null,next:0,kind:null},this.#y=[],this.#x=null,this.#S=0,this.snow?.drop(),this.#E=[],this.#D={round:null,due:!1,next:0},this.#b=EL((this.sound.form?.seed??1)*31+5)()<.5}step(e,{hang:t,lens:n,busy:r,fps:i}){if(t!==this.#O&&this.#V(t),!t.view)return;let a=this.sound.step,o=t.stage!==`hang`||t.fold>0;this.#L=i<hL?this.#L+e:0,t.fold>0&&(this.#M=Math.max(this.#M,a+sL)),o&&(t.stage===`hang`?this.#je():(this.visits=[],this.farm?.drop(),this.snow?.drop())),this.on||this.#je();for(let e=this.film?3:1;e&&(this.film||t.stage===`hang`)&&this.#A.length;e--){let[e,n]=this.#A.pop();if(n===`snow`){let n=pF(new Cx(e,t.body,dF[0]));n&&this.#E.push(n)}else if(sR.includes(n)){let r=n===`sun`?SI(new Cx(e,t.body,xI[0])):xj(new Cx(e,t.body,mj),n);(this.rises?this.#y:this.#m).push(...r)}else n===`child`?this.#m.push(...vw(new Cx(e,t.body,gw)).map(e=>({...e,kind:n}))):n===`seesaw`?this.#m.push(...oP(new Cx(e,t.body,nP)).map(e=>({...e,kind:n}))):n===`cow`?this.#m.push(...bT(new Cx(e,t.body,yT),new Cx(e,t.body,gT)).map(e=>({...e,kind:n}))):n===`kite`?this.#m.push(...bM(new Cx(e,t.body,gM)).map(e=>({...e,kind:n}))):n===`plane`?this.#e.plane.push(...f7(new Cx(e,t.body,a7[0]))):n===`riders`?this.#e.riders.push(...uN(new Cx(e,t.body,iN))):n===`carpenters`?this.#e.carpenters.push(...m9(new Cx(e,t.body,x9[0]))):this.#k.push(...new Cx(e,t.body,n).places())}this.#Ae(),this.farm?.step(e,a),this.#me&&(this.#o=Math.max(this.#o,a+32)),this.visits=this.visits.filter(t=>this.#Oe(t,e,a)),this.snow?.step(e,a,(e,t,n)=>{let r=this.sound.when(t);r-this.sound.time>.005&&this.voice.play(e,r,n)});for(let e of this.visits)e.kite?.lost&&!e.kite.told&&!e.fled&&e.pos>=100&&(e.kite.told=!0,this.#x={ray:e.kite.ray,until:a+128},this.#M=Math.min(this.#M,a),this.#j=[]);this.#x&&a>this.#x.until&&(this.#x=null),this.#H();let s=this.visits.filter(e=>!e.squad).length,c=this.visits.length-s,l=t.hung>=(this.film?0:this.soon?1:iL),u=this.sound.now?.way.part,d=this.#X(a,u),f=!!d&&a<this.#_.until,p=!f&&!this.#x&&this.#$(a,u),m=!f&&!p&&!this.#x&&this.#Z(a,u),h=this.visits.some(e=>e.tower)?0:Math.min(this.most,m||p||this.visits.some(e=>e.scene)?1:cL,u===`вступление`||u===`возврат`||c||f||this.farm?.busy||this.groups.length&&!this.soon&&!this.#l&&t.hung<oL?2:cL,(this.farm?.busy?uL:lL)-c);this.#z=o?`арт сложен или раскрывается`:this.on?this.#A.length&&!this.#p?`ищет места`:!this.#k.length&&!this.groups.some(e=>this.#e[e].length)&&!this.farm&&!this.#m.length&&!this.#y.length&&!this.snowy?`нет подходящего ребра`:l?r?`открыто меню`:this.#L>=3?`мало кадров`:a<this.#M&&!this.#he&&!this.#p&&!d?`следующий через ${((this.#M-a)/rL).toFixed(1)} такта`:``:`рано`:`спрятаны`,!this.#z&&this.solo&&(this.#C?!s&&this.heroes.length&&!this.visits.some(e=>e.air&&e.raw<e.born)&&this.#J(n,a,u):this.#C=this.#U(n,a,u),this.#z||=`ролик`),!this.#z&&this.#W(n,a,u)&&(this.#z=this.snow.run?`снег ${(this.snow.run.pos/rL).toFixed(1)}`:`снег ждёт, пока все уйдут`),!this.#z&&(this.#x||!(this.#Y(a,u,c,d)&&this.#ge(n,a,s))&&!this.#pe(n,a,u,c,s,d,f||p)&&!(p&&this.#te(n,a,c,s))&&!(m&&this.#oe(n,a,c,s)))&&(s>=h||!this.#q?this.#z=this.#q?`больше пока нельзя`:this.#c&&!c?`места есть, но не в кадре`:`ждёт группу`:a>=this.#M&&this.#J(n,a,u)),this.#R=this.#R.map(t=>t*Math.exp(-e/.1))}#H(){let e=this.visits.find(e=>e.lead&&e.raw>=e.born&&!e.fled),t=this.farm?.run,n=e??(t&&!t.fled&&t.pos>=0?t:null);n&&n!==this.#T&&(this.#T=n,this.seen=(e?e.scene?e.place.kind:e.ride?`riders`:e.crew?`carpenters`:`plane`:t.kind)??this.seen,this.seen&&(this.met=[this.seen,...this.met.filter(e=>e!==this.seen)].slice(0,2)))}#U(e,t,n){if(this.farm)return this.farm.call(t,null,n,this.#fe(e));let r=this.visits.length;return this.groups.length?(this.#s=this.solo,this.#ge(e,t,0)):this.#oe(e,t,0,0),this.visits.length!==r&&(this.#M=0,!0)}get act(){let e=this.visits.filter(e=>e.squad),t=this.farm?.run;return t?{from:t.start-t.lead,to:t.start+t.work.end+mE(t.kind),pos:t.pos,end:t.work.end}:e.length?{from:e[0].start,to:e[0].start+Math.max(...e.map(e=>e.end)),pos:e[0].pos,end:e[0].end}:null}#W(e,t,n){if(!this.snow)return!1;if(this.snow.run)return!0;let r=this.#D,i=this.sound.now?.way.round??0;if(!r.due){if(this.snowy?t<r.next:n!==`возврат`&&n!==`вступление`||i<mR||r.round!==null&&i-r.round<pR||this.#x)return!1;r.due=!0}if(this.visits.length||this.farm?.run)return!0;let a=(Math.floor(t/rL)+1)*rL,{body:o}=this.#O,s=({edge:t,mid:n})=>{let{plate:r}=t,i=1-r.depth/o.far,a=t.at(n),[s,c]=this.#O.screen([a.x*i,a.y*i,r.depth],e);return s>e.W*.08&&s<e.W*.92&&c>e.H*.1&&c<e.H*.88},c=null,l=null;for(let e of this.#E.filter(e=>this.#Se(e.edge.plate)&&s(e)).sort((e,t)=>t.L-e.L))if(c=this.#G(e)){l=e;break}if(this.voice.wake(),this.snow.begin(a,o,l,c&&mF(l.L),this.#I),c){for(let e of c)e.start=a;this.visits.push(...c),this.snow.run.lead=c[0],this.#N=l.edge.plate}return r.due=!1,r.round=i,r.next=a+192+32,this.#j=[],!0}#G(e){let{edge:t,mid:n,L:r}=e,{plate:i}=t,{sweep:a,kid:o,sounds:s,leave:c}=mF(r),l=new Cx(i,this.#O.body,uw),u=(e,t,r)=>t.map(t=>{let i=e.stop(n-r*t.x*Q),a=i&&!e.hidden(i);return{...xL,...t.in===void 0||!i?{}:t.in?bL(a):yL(a),at:t.at,pose:t.pose,stop:i,face:-r,...t.arc?{arc:t.arc,free:!0}:{}}}),d=[1,-1].map(e=>u(t,a,e)),f=u(l,o,this.#I()<.5?1:-1);if([...d,f].some(e=>e.some(e=>!e.stop)))return null;let p=d.map((e,n)=>{let r=n?-1:1,i=this.#Te(e,t,c,{ways:[-r],pace:1,most:14,first:0});if(e.forEach((t,n)=>{e[n]={...xL,...t}}),i)return i;let a=e.at(-1),o=!t.hidden(a.stop);return e.push({...a,at:c+4,...bL(o)},{...a,at:c+6,...yL(o)}),c+7}),m=[...d.flat().map(e=>xx(e.stop,t.walk)),...f.map(e=>xx(e.stop,l.walk))];return this.#ce({way:1,edge:t,first:t.at(n)},n,m,s,[[dF[0],t,d[0],0,p[0]],[dF[1],t,d[1],0,p[1]],[uw,l,f,.0055,f.at(-1).at+1]])}get#K(){return this.solo?!this.#w:!this.count}get#q(){return!!this.heroes.length&&(!this.kite||!!this.#x)}#J(e,t,n){if(this.#j.length||(this.#j=this.#Ce(e)),!this.#j.length){this.#z=`место занято или за экраном`;return}let r=this.#j.shift(),i=this.#Se(r.edge.plate)&&(!r.fall||this.farm?.plate!==r.fall.plate)&&this.#we(r,e);i?(i.start=(Math.floor(t/rL)+1)*rL,this.visits.length||this.voice.wake(),this.visits.push(i),this.#N=i.plate,this.#F.add(i.hero),this.#P=i.hero,this.#j=[],this.count++,this.#w++,this.#a++,this.#x=null,this.#M=this.most===1?t:this.count===1?i.start+(this.film?1:2)*rL-1:i.start+rL*(3+Math.floor(this.#I()*3))*(n===`возврат`&&!this.soon?2:1)-1):this.#j.length||(this.#M=t+rL/4)}#Y(e,t,n,r){if(!this.groups.length||n||this.soon&&this.#g.turn&&this.#m.length||this.#me||e<this.#o&&!this.#p||this.visits.some(e=>e.ray&&e.raw<(this.film?20:36)))return!1;let i=this.#s,a=this.#he,o=this.#p?this.#p.kinds[0]:a?this.#u:this.soon?this.#a>=2||!this.heroes.length?this.groups[(this.groups.indexOf(this.last)+1)%this.groups.length]:null:t===`тема`&&this.count>=2?this.#n!==`carpenters`&&e>=this.#t?`carpenters`:`plane`:r===`riders`?r:null;return o===`riders`&&this.farm?.busy?!1:(o!==i&&(this.#r=[]),this.#s=o,!!o&&(this.#p||a||this.soon||this.#i[o===`riders`?o:`plane`]!==this.sound.now.way.round))}#X(e,t){let n=this.#_,r=this.sound.now?.way.round;if(this.soon||this.#i.riders===r)return null;let i=this.#b&&(t===`рост`||t===`тема`),a=i?`early`:r;return i&&(this.farm?.run||!this.farm?.rails.length)?(this.#b=!1,null):(i?!this.#l&&this.#O.hung<oL:t!==`развитие`)?null:(n.round!==a&&(n.round=a,n.until=e+lR,n.miss=!1,n.late=e+uR),e<n.until&&(this.farm?.run||this.visits.some(e=>e.squad))&&(n.until=e+lR,n.late=e+uR),n.last!==`train`&&!n.miss&&this.farm?.rails.length&&(this.#l||this.#O.hung>=oL)?`train`:i?(this.#b=!1,null):this.#e.riders.length?`riders`:null)}#Z(e,t){return!this.scenes.length||e<this.#g.next||this.visits.some(e=>e.scene)||this.#O.hung<1?!1:this.soon?!this.#q||this.#g.turn&&this.#a>=2:t===`вступление`||this.count<2||this.groups.length&&!this.#l&&this.#O.hung<oL?!1:this.#g.round!==this.sound.now?.way.round||this.#g.n<dR}#Q(e){let t=this.#v,n=t=>t===null?1/0:e-t;return!n(t.round)||!n(t.sun)?[]:[[`tower`,t.round],[`sun`,t.sun]].filter(([e,t])=>n(t)>=aR&&this.#y.some(t=>t.kind===`sun`==(e===`sun`))).map(e=>e[0])}#$(e,t){let n=this.#v,r=this.#g,i=this.sound.now?.way.round??0;return!this.rises||!this.#y.length||!cR.has(t)||e<n.next||!this.#Q(i).length||r.round===i&&r.n>=dR?(n.until=null,!1):this.count<2||this.groups.length&&!this.#l&&this.#O.hung<oL||this.visits.some(e=>e.scene)?!1:(n.until??=e+lR,e<n.until||(n.until=null,n.next=e+uR,!1))}#ee(e,t){let{depth:n}=e.edge.plate,r=1-n/this.#O.body.far;return(e.view??[...e.men,{x:e.top[0],y:e.top[1]}]).every(({x:e,y:i})=>{let[a,o]=this.#O.screen([e*r,i*r,n],t);return a>t.W*.03&&a<t.W*.97&&o>t.H*.05&&o<t.H*.92})}#te(e,t,n,r){if(n||this.farm?.busy||this.farm?.run||r>1)return!1;let i=new Map(this.#O.body.plates.map(e=>[e,this.#I()])),a=this.#v,o=a.kind?oR.indexOf(a.kind)+1:Math.floor(this.#I()*oR.length),s=e=>(oR.indexOf(e.kind)-o+2*oR.length)%oR.length,c=this.#Q(this.sound.now?.way.round??0),l=e=>c.indexOf(e.kind===`sun`?`sun`:`tower`),u=this.#y.filter(t=>l(t)>=0&&this.#Se(t.edge.plate)&&this.#ee(t,e)).sort((e,t)=>l(e)-l(t)||s(e)-s(t)||(t.high??t.len)-(e.high??e.len)||i.get(t.edge.plate)-i.get(e.edge.plate)),d=null,f=null;for(let e of u)if(d=this.#ne(e)){f=e;break}if(!d)return a.next=t+uR,a.until=null,!1;let p=(Math.floor(t/rL)+1)*rL,m=this.sound.now?.way.round??0,h=this.#g;this.visits.length||this.voice.wake();for(let e of d)e.start=p;return this.visits.push(...d),this.#N=f.edge.plate,this.#j=[],this.#a=0,this.count++,f.kind===`sun`?a.sun=m:(a.round=m,a.kind=f.kind),a.until=null,h.n=h.round===m?h.n+1:1,h.round=m,h.next=p+fR,this.#M=p+144-1,!0}#ne(e){let t=e.kind===`sun`?this.#re(e):this.#ie(e);for(let e of t??[])e.tower=!0;return t}#re(e){let{edge:t,at:n,up:r,rooms:i}=e,{men:a,sounds:o,end:s}=CI(e);if(this.#be(i))return null;let c=a.map(e=>e.map(e=>{let i=t.stop(n(e.x)),a=i&&!t.hidden(i);return{...xL,...e.in===void 0||!i?{}:e.in?bL(a):yL(a),at:e.at,pose:e.pose,stop:i,face:e.back?r:-r}}));return c.some(e=>e.some(e=>!e.stop))?null:this.#ce(e,e.s,i,o,c.map((e,n)=>[xI[n],t,e,0,s]))}#ie(e){let{edge:t,plan:n,high:r,s:i,men:a,first:o}=e,{men:s,sounds:c,end:l}=Sj(n),u=(e,n,r)=>e.map(e=>{let i=!t.hidden(n);return{...xL,...e.in===void 0?{}:e.in?bL(i):yL(i),at:e.at,pose:e.pose,stop:n,face:r}}),d=[...yj(n,r/5).map(e=>xx(o,e)),...a.map(e=>xx(e,t.walk))];return this.#be(d)?null:this.#ce(e,i,d,c,[[mj,t,u(s[0],a[0],1),0,l],[n.guest??hj,t,u(s[1],a[1],-1),0,l]])}#ae(){let e=this.#g;return e.bag.length||(e.bag=this.scenes.map(t=>[t,this.#I()+ +(t===e.guest)]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])),e.bag[0]}#oe(e,t,n,r){if(n||this.#me||r>1||!this.#m.length)return!1;if(!this.#h.length){let t=this.#ae(),{far:n}=this.#O.body,r=({edge:{plate:t},first:r})=>{let i=1-t.depth/n,[a,o]=this.#O.screen([r.x*i,r.y*i,t.depth],e);return a>e.W*.08&&a<e.W*.92&&o>e.H*.15&&o<e.H*.88},i=new Map(this.#O.body.plates.map(e=>[e,this.#I()+(e===this.#g.last?100:0)]));this.#h=this.#m.filter(e=>e.kind===t&&this.#Se(e.edge.plate)&&r(e)).map(e=>({p:e,rank:i.get(e.edge.plate)+this.#I()*.1-(e.prior??0)*2})).sort((e,t)=>e.rank-t.rank).slice(0,12).map(e=>e.p)}let i=this.#h.shift(),a=i&&this.#Se(i.edge.plate)&&(sR.includes(i.kind)?!this.farm?.busy&&this.#ee(i,e)&&this.#ne(i):i.kind===`cow`?this.#de(i):i.kind===`seesaw`?this.#le(i):i.kind===`kite`?this.#ue(i,e):this.#se(i));if(!a&&!this.#h.length){let e=this.#g;if(e.missed.push(e.bag.shift()),!e.bag.length&&!e.again&&e.missed.length<this.scenes.length&&(e.bag=this.scenes.filter(t=>!e.missed.includes(t)),e.again=!0),e.bag.length)return!0;e.missed=[],e.again=!1}if(!a)return this.#h.length||(this.#g.turn=!1,this.#g.next=t+(this.soon?1:4)*rL),this.#h.length>0;let o=(Math.floor(t/rL)+1)*rL,s=this.sound.now?.way.round??0;this.visits.length||this.voice.wake();for(let e of a)e.start=o;return this.visits.push(...a),this.#N=this.#g.last=i.edge.plate,this.#h=[],this.#j=[],this.#a=0,this.count++,this.#g.n=this.#g.round===s?this.#g.n+1:1,this.#g.round=s,this.#g.next=this.soon?0:o+fR,this.#g.turn=!1,this.#g.guest=i.kind,this.#g.bag=[...this.#g.bag.slice(1),...this.#g.missed],this.#g.missed=[],this.#g.again=!1,this.#M=o+48-1,!0}#se(e){let{way:t,edge:{plate:n}}=e,r=e.s-t*e.back*Q,{kid:i,dad:a,sounds:o}=yw(e.back),s=-t,c=e.edge,[l,u]=[uw,pw].map(e=>new Cx(n,this.#O.body,e)),d=e=>!c.hidden(e),f=(e,n)=>n.map(n=>{let i=e.stop(r+t*n.q*Q);return{...xL,...n.in===void 0||!i?{}:n.in?bL(d(i)):yL(d(i)),at:n.at,pose:n.pose,stop:i,face:n.back?t:s,...n.down?{down:n.down}:{}}}),p=f(l,i),m=f(u,a);if([...p,...m].some(e=>!e.stop))return null;let h=c.stop(m.at(-1).stop.s);if(!h)return null;let g=[{...m.at(-1),stop:h}],_=this.#Te(g,c,78,{ways:[t],pace:2,most:14,first:0,past:!0});if(!_)return null;for(let e of g.slice(1)){m.push({...xL,...e,pose:`up ${e.pose}`});let t=e.melt||e.down===gL;p.push({...xL,...e,pose:e.at%8==4?`wave`:`sit`,down:t?e.melt?0:gL:(e.down??0)-_w}),e.at>78&&e.at<_-4&&o.push({at:e.at,kind:`both`,k:(e.at>>1)%4})}let v=[...p.map(e=>xx(e.stop,l.walk)),...m.map(e=>xx(e.stop,e.at<70?u.walk:c.walk))];return this.#be(v)?null:this.#ce(e,r,v,o,[[pw,u,m,0,_],[uw,l,p,.003,_]])}#ce(e,t,n,r,i){let{way:a,edge:{plate:o}}=e;return i.map(([s,c,l,u,d],f)=>{for(let e of l)e.colors=this.#De(s,o,e.stop,e.face,Math.max(0,-e.down));return{hero:s,place:e,edge:c,plate:o,s:t,keys:l,sounds:f?[]:r.map(e=>({...e,plate:o})),squad:i.length,scene:!0,lead:!f,way:a,ray:null,deep:u,rooms:n,born:2,end:d,offset:0,sit:null,held:!1,crouch:0,lean:0,flee:0,fled:!1,wilt:0,pos:0,raw:-1}})}#le(e){let{side:t,first:n,edge:r}=e,{kid:i,friend:a,man:o,board:s,sounds:c,end:l}=sP(e),u=[xx(n,tP)];if(this.#be(u))return null;let d=(e,i,a)=>e.map(e=>{let o={s:n.s,x:n.x+e.x*t*Q,y:n.y+e.y*Q,up:Math.PI/2+(e.turn??0)*t},s=!cP(r,o,a);return{...xL,...e.in===void 0?{}:e.in?bL(s):yL(s),at:e.at,pose:e.pose,arc:e.arc,free:!0,stop:{...o,hide:{...o,side:!0}},face:(e.away?-1:1)*i*t}}),f=this.#ce(e,n.s,u,c,[[nP,r,d(i,-1,.6),.0055,l],[rP,r,d(a,1,.6),.003,l],[aP,r,d(o,-1,1),-.0025,l]]),p=this.#O.body.ranked.filter(e=>e.layer<r.plate.layer).reverse().find(e=>Sx(e.poly,n.x,n.y+Q*.1))?.color;return f[0].board={keys:s,side:t,rgb:lP(e=>p&&cx(e,p))},f}#ue(e,t){let{edge:n,way:r,dir:i}=e,{plate:a}=n,o=e.s-r*e.back*Q,s=-r,c=!this.film&&(this.kite?this.#S%2:this.#I()<1/3)?m5(this.#O,t,{edge:n,first:xM(n,e)},this.#I):null,{kid:l,sounds:u,leave:d}=SM(e.back,!!c),f=l.map(e=>{let t=n.stop(o+r*e.q*Q),i=t&&!n.hidden(t);return{...xL,...e.in===void 0||!t?{}:e.in?bL(i):yL(i),at:e.at,pose:e.pose,stop:t,face:s}});if(f.some(e=>!e.stop))return null;let p=this.#Te(f,n,d,{ways:[r,-r],pace:c?2:1,most:16,first:6});if(!p)return null;f.forEach((e,t)=>{f[t]={...xL,...e}});let{x:m,y:h}=n.at(e.s),g=i>0?[-1.3,2.4]:[-2.4,1.3],_=[...f.map(e=>xx(e.stop,n.walk)),xx({x:m,y:h,up:Math.PI/2},[...g,.5,2.95])];if(this.#be(_))return null;let v=this.#ce(e,o,_,u,[[gM,n,f,.003,p]]),y=this.#O.body.ranked.filter(e=>e.layer<a.layer).reverse().find(e=>Sx(e.poly,m+i*.75*Q,h+1.4*Q))?.color;return v[0].kite={dir:i,lost:!!c,ray:c,rgb:y&&cx(y,SL)?Z:SL},this.#S++,v}#de(e){let{way:t,back:n,road:r,edge:{plate:i}}=e,a=e.cow.s,o=-t,{cow:s,man:c,sounds:l}=ST(n),[u,d]=[gT,iT].map(e=>new Cx(i,this.#O.body,e)),f=(e,t)=>!e.hidden(t),p=(e,n)=>n.map(n=>{let r=e.stop(a+t*n.q*Q);return{...xL,...n.in===void 0||!r?{}:n.in?bL(f(e,r)):yL(f(e,r)),at:n.at,pose:n.pose,stop:r,face:n.back?t:o}}),m=p(u,s),h=p(d,c);if([...m,...h].some(e=>!e.stop))return null;let g=100;r.forEach((e,t)=>{m.push({...xL,at:g,pose:t%2?`step2`:`step1`,stop:e,face:o}),l.push({at:g,kind:`bell`,k:t%2}),g+=2});let _=r.at(-1),v=f(u,_);m.push({...xL,at:g,pose:`stand`,stop:_,face:o,...bL(v)},{...xL,at:g+2,pose:`stand`,stop:_,face:o,...yL(v)});let y=this.#Te(h,d,110,{ways:[t],pace:2,most:this.film?11:18,first:0,past:!0});if(!y)return null;h.forEach((e,t)=>{h[t]={...xL,...e}});let b=[...m.map(e=>xx(e.stop,u.walk)),...h.map(e=>xx(e.stop,d.walk))];if(this.#be(b))return null;let x=this.#ce(e,a,b,l,[[iT,d,h,.0055,y],[gT,u,m,0,g+3]]),S=xx(u.point(a+t*.8*Q),[0,0,.15,.15])[0],C=this.#O.body.ranked.filter(e=>e.layer<i.layer).reverse().find(e=>Sx(e.poly,...S))?.color;return C&&cx(i.color,C)&&(x[1].grass=aS(i.color,C)),x}#fe(e){let{far:t}=this.#O.body;return{free:e=>this.#xe(e),seen:(n,r,{depth:i})=>{let a=1-i/t,[o,s]=this.#O.screen([n*a,r*a,i],e);return o>0&&o<e.W&&s>0&&s<e.H},dice:this.#I}}#pe(e,t,n,r,i,a,o){if(!this.farm||this.farm.run)return!1;if(this.visits.some(e=>e.ride))return this.farm.rest=t+32,!1;if(r+i>uL||this.visits.some(e=>e.tower)||this.groups.length&&!this.soon&&!this.#l&&this.#O.hung<oL||this.heroes.length&&(!this.count||!this.soon&&n===`вступление`||this.soon&&this.farm.rest&&!this.#a))return!1;let s=this.#fe(e);return a===`train`?r||i>2?!1:this.farm.express(t,s)?(this.#i.riders=this.sound.now.way.round,this.#_.last=`train`,this.#b=!1,this.visits.length||this.voice.wake(),!0):(t>=this.farm.rest&&(!this.farm.wait||t>this.#_.late)&&(this.#_.miss=!0,this.farm.wait=null),!1):o||!this.farm.call(t,this.soon?null:this.sound.now?.way.round??0,n,s)?!1:(this.visits.length||this.voice.wake(),!0)}get#me(){return this.farm?.run?.kind===`train`&&this.farm.busy}get#he(){return!this.soon&&!this.#l&&this.count>=(this.film?1:2)&&(this.film||this.#O.hung>=aL)}#ge(e,t,n){let r=this.#s,i=r===`riders`,a=(this.farm?.busy?uL:lL)-n,o=this.#p?this.#e[r].filter(e=>this.#p.sites.has(eR(r,e))):this.#e[r];if(!this.#r.length){let{far:t}=this.#O.body,n=({edge:{plate:n},first:r})=>{let a=1-n.depth/t,[o,s]=this.#O.screen([r.x*a,r.y*a,n.depth],e);return o>e.W*.2&&o<e.W*.8&&s>e.H*(i?.15:.28)&&s<e.H*.88};this.#c=o.length>0&&!o.some(n);let r=new Map(this.#O.body.plates.map(e=>[e,this.#I()+ +(e===this.#N)])),a=new Map;this.#r=o.filter(e=>this.#Se(e.edge.plate)&&n(e)).map(e=>({p:e,rank:i?-e.long:r.get(e.edge.plate)+this.#I()*.1})).sort((e,t)=>e.rank-t.rank).filter(({p:e})=>{let t=(a.get(e.edge.plate)??0)+1;return a.set(e.edge.plate,t),t<=3}).slice(0,10).map(e=>e.p)}let s=this.#r.shift(),c=s&&this.#Se(s.edge.plate)&&(i?this.#_e(s,a):r===`carpenters`?this.#ve(s,e,a):this.#ye(s,e,a));if(!c&&this.#p)return!this.#r.length&&(this.#p.kinds.shift(),!this.#p.kinds.length)&&(this.#p=null),!0;if(!c&&!this.soon&&r===`carpenters`)return this.#r.length||(this.#t=t+64),!0;if(!c)return this.#r.length||(this.#o=t+(this.film?1:rL),this.last=r,this.#he&&(this.#u=i?`plane`:`riders`)),this.#r.length>0;let l=(Math.floor(t/rL)+1)*rL;this.visits.length||this.voice.wake();for(let e of c)e.start=l;return this.#p=null,this.visits.push(...c),this.#N=s.edge.plate,this.#r=[],this.#j=[],this.#a=0,(this.soon||this.sound.now?.way.part===(i?`развитие`:`тема`))&&(this.#i[i?r:`plane`]=this.sound.now?.way.round??0),this.#l=!0,i&&(this.#_.last=r),i||(this.#n=r),this.last=r,this.#g.turn=this.scenes.length>0,this.count++,this.#M=l+rL*(3+Math.floor(this.#I()*3))-1,!0}#_e(e,t){let{edge:n}=e,{plate:r}=n,i=Math.min(t,3+Math.floor(this.#I()*3)),a=this.#I()<.5?1:-1,o=-a,s=[],c=[];if(i<3)return null;let l=dN(e,a);for(let e of l.keys){if(!(e.stop=n.stop(e.s)))return null;let t=!n.hidden(e.stop);Object.assign(e,xL,{face:o},e.in===2?{}:e.in?bL(t):yL(t)),e.colors=this.#De(iN,r,e.stop,o),c.push(xx(e.stop,n.walk))}for(let t=0;t<i;t++){let o=l.keys.map(e=>({...e,at:e.at+t*4})),u=l.end+t*4;s.push({hero:iN,place:e,edge:n,plate:r,s:0,keys:o,sounds:[],squad:i,lead:!t,ride:!0,way:a,ray:null,deep:(t%2?1:-1)*.002,rooms:c,born:t*4+2,end:u,offset:0,sit:null,held:!1,crouch:0,lean:0,flee:0,fled:!1,wilt:0,pos:0,raw:-1})}return s[0].sounds.push({at:4,kind:`gallop`,steps:s.at(-1).end-6,plate:r}),this.#be(c)?null:s}#ve(e,t,n){let{edge:{plate:r},dir:i,other:a}=e;if(n<3||!this.#Se(a))return null;let o=_7(this.#O,t,e),{men:s,beam:c,jumps:l,sounds:u}=S9(e),d={place:e,beam:c,jumps:l,hold:{},now:null,men:[]};for(let[t,n]of s.entries()){let s=x9[t],c=new Cx(r,this.#O.body,s),l=n.keys.map(t=>({...t,stop:c.stop(C9(e,t.q)),face:i}));if(l.some(e=>!e.stop))return null;let f=!c.hidden(l.at(-1).stop);for(let e of l)Object.assign(e,{...xL,...e},e.hide===1?bL(f):e.hide?yL(f):{}),e.colors=this.#De(s,r,e.stop,e.face);d.men.push({hero:s,place:e,edge:c,plate:r,other:a,s:0,keys:l,sounds:[...t<2?[{at:n.land,kind:`touch`,raw:!0,shake:.2,plate:r}]:[],...t?[]:u.map(e=>({...e,plate:e.other?a:r}))],squad:3,crew:!0,job:d,lead:!t,way:1,ray:null,plane:t?null:o,air:{way:o,drop:n.drop,side:t?(t===1?.3:-.3)*i*Q:0},deep:(t-1)*.0028,rooms:e.rooms,born:n.land,end:n.end,offset:0,sit:null,held:!1,crouch:0,lean:0,flee:0,fled:!1,wilt:0,pos:0,raw:-1})}return this.#be(e.rooms)?null:d.men}#ye(e,t,n){let{edge:{plate:r},s:i,first:a}=e,o=Math.min(n,3+Math.floor(this.#I()*(e.most-2)));if(o<3)return null;let s=_7(this.#O,t,e),c=[],l=[];for(let[t,n]of p7(o,this.#I).entries()){let a=a7[t],u=new Cx(r,this.#O.body,a),d=n.keys.map(e=>({...e,stop:u.stop(i-e.x*Q),face:1}));if(d.some(e=>!e.stop))return null;let f=this.#Te(d,u,n.leave,{ways:[-n.away,n.away],pace:1,most:14,first:30});if(!f)return null;for(let e of d)Object.assign(e,{...xL,...e}),e.colors=this.#De(a,r,e.stop,e.face);c.push(...new Map(d.map(e=>[`${e.stop.s} ${e.at<n.leave}`,xx(e.stop,e.at<n.leave?o7:u.walk)])).values()),l.push({hero:a,place:e,edge:u,plate:r,s:i,keys:d,sounds:n.sounds.map(e=>({...e,plate:r})),squad:o,lead:!t,way:1,ray:null,plane:t?null:s,air:{way:s,drop:n.drop},deep:(t-(o-1)/2)*.0028,rooms:c,born:n.land,end:f,offset:0,sit:null,held:!1,crouch:0,lean:0,flee:0,fled:!1,wilt:0,pos:0,raw:-1})}return this.#be(c)?null:l}#be(e){return[...new Set(this.visits.map(e=>e.rooms))].some(t=>t.some(t=>e.some(e=>!l4(t,e,_L))))}#xe(e){return!this.visits.some(t=>t.plate===e||t.other===e||t.place.fall?.plate===e)}#Se(e){return this.farm?.plate!==e&&this.farm?.wait!==e&&!this.visits.some(t=>t.plate===e||t.other===e)}#Ce(e){let{body:t}=this.#O,n=({edge:{plate:n},first:r})=>{let i=1-n.depth/t.far,[a,o]=this.#O.screen([r.x*i,r.y*i,n.depth],e);return a>e.W*.08&&a<e.W*.92&&o>e.H*.1&&o<e.H*.88},r=(this.farm?.plate||this.farm?.wait)&&this.heroes.length>1?this.#P:null,i=this.#k.filter(e=>e.edge.hero!==r&&this.#Se(e.edge.plate)&&(!this.#K&&!this.#x||e.air)&&n(e)),a=new Set(i.map(e=>e.edge.hero));if([...a].every(e=>this.#F.has(e))){let e=[...this.#F].at(-1);this.#F=new Set(a.size>1&&e?[e]:[])}let o=[TC.mower,TC.reaper],s=this.visits.find(e=>o.includes(e.hero)&&!e.fled),c=s&&this.#I()<.5?o.find(e=>e!==s.hero&&!this.#F.has(e)):null,l=new Map([...a,...t.plates].map(e=>[e,this.#I()])),u=new Map;return i.map(e=>({p:e,rank:(e.edge.plate===this.#N?100:0)-(e.edge.hero===c?50:0)+(this.#F.has(e.edge.hero)?10:0)+l.get(e.edge.hero)*4+l.get(e.edge.plate)+this.#I()*.2})).sort((e,t)=>e.rank-t.rank).filter(({p:e})=>{let t=`${e.edge.hero.title}${e.edge.plate.id}`,n=(u.get(t)??0)+1;return u.set(t,n),n<=2}).slice(0,24).map(e=>e.p)}#we(e,t){let{edge:n,s:r,way:i,first:a}=e,{hero:o}=n,s=o.plan(this.#I),c=e.air&&(this.#x||this.#K||!this.film&&this.#I()<.5)?m5(this.#O,t,e,this.#I,this.#x?.ray):null;if(!c&&(this.#x||this.#K))return null;let l=c?[]:this.#Ee(n,a,i),u=l.length;for(let e of s.keys)l.push({...e,stop:n.stop(r+i*(e.x??0)*Q),face:e.turn?i:-i});if(l.some(e=>!e.stop))return null;let d=this.#Te(l,n,s.leave,{ways:[i,-i],pace:2,most:Math.floor((dL-s.leave)/2)-2,first:0});if(!d)return null;for(let e of l)Object.assign(e,{...xL,...e}),e.colors=this.#De(o,n.plate,e.stop,e.face);let f=[...l.map(e=>xx(e.stop,n.walk)),...s.keys.map(e=>xx(n.at(r+i*(e.x??0)*Q),n.work(i))),...c?[xx(a,vL)]:[]];if(e.fall&&f.push([[-.1,0],[.1,0],[.1,1],[-.1,1]].map(([t,n])=>[e.fall.x+t*Q,CL(e.fall.y,a.y,n)])),this.#be(f))return null;let p=[...c?[{at:0,kind:`tone`,raw:!0,steps:rL},{at:16,kind:`touch`,raw:!0}]:[],...s.sounds.map(t=>({...t,plate:t.under?e.fall.plate:n.plate}))];return{...s,water:e.fall&&aS(n.plate.color,e.fall.plate.color),hero:o,place:e,edge:n,plate:n.plate,s:r,way:i,keys:l,work:u,sounds:p,ray:c,rooms:f,born:c?16:2,end:Math.max(d,s.until??0),offset:0,sit:null,held:!1,crouch:0,lean:0,flee:0,fled:!1,wilt:0,pos:0,raw:-1}}#Te(e,t,n,{ways:r,pace:i,most:a,first:o,past:s=!1}){let c=e.at(-1).stop,l=[];for(let e of r){let n=t.route(c,e,a);n.forEach((i,a)=>{if(i.corner)return;let u=n.slice(0,a+1).some(e=>e.corner)||Math.abs(_x(i.up-c.up))>1;(!s||n.slice(0,a).some(e=>e.corner))&&l.push({road:n,i:a,to:e,rank:(t.hidden(i)?1e3:0)+(u&&a>=6?100:0)+Math.min(a,14)+this.#I()*6+(e===r[0]?o:0)})})}let u=l.sort((e,t)=>t.rank-e.rank)[0];if(!u)return null;let d=-u.to,f=u.road[u.i],p=!t.hidden(f);return e.push({at:n,stop:c,pose:`pass`,face:d}),u.road.slice(0,u.i+1).forEach((t,r)=>e.push({at:n+=i,stop:t,pose:t.corner?`corner`:r%2?`pass`:`stride`,face:d})),e.push({at:n+=2,stop:f,pose:`pass`,face:d,...bL(p)},{at:n+=2,stop:f,pose:`pass`,face:d,...yL(p)}),n+1}#Ee(e,t,n){let r=[t,...e.route(t,-n,4)],i=r.findIndex(e=>e.corner),a=(i<0?r:r.slice(0,i)).reverse();for(;a.length>1&&!e.hidden(a[0])&&a.some(t=>e.hidden(t));)a.shift();let o=!e.hidden(a[0]),s=t=>(e.hero.enter??``)+t,c=-n,l=a[0];return[{at:0,stop:l,pose:s(`pass`),face:c,...yL(o)},{at:2,stop:l,pose:s(`pass`),face:c,...bL(o)},{at:4,stop:l,pose:s(`stand`),face:c},...a.slice(1).map((e,t)=>({at:6+t*2,stop:e,pose:s(t%2?`pass`:`stride`),face:c}))]}#De({parts:e,colors:t},n,{x:r,y:i,up:a},o,s=0){let c=this.#O.body.ranked.filter(e=>e.layer<n.layer).reverse(),l={},u=Math.cos(a)*Q,d=Math.sin(a)*Q;for(let n of[...e].sort((e,t)=>!!(e.like??e.unlike)-!!(t.like??t.unlike)||!!e.like-!!t.like)){if(n.own){l[n.name]=null;continue}if(n.like){l[n.name]=l[n.like];continue}let e=(n.ahead??0)*o,a=n.over?void 0:c.find(t=>Sx(t.poly,r+u*(n.at+s)+d*e,i+d*(n.at+s)-u*e))?.color,f=e=>a&&cx(e,a)||e===l[n.unlike];n.keep?l[n.name]=f(n.color)?aS(n.color,a):n.color:l[n.name]=f(n.color)?t.find(e=>!f(e))??n.color:n.color}return e.map(e=>l[e.name])}#Oe(e,t,n){if(e.raw=n-e.start,e.fled)return(e.flee=Math.min(1,e.flee+t/pL))<1;if(e.squad&&!e.ride&&!e.scene&&e.held&&e.pos<44&&e.raw>=44&&(e.sit={from:e.start+44,until:e.start+44+4}),e.sit&&(e.held&&n>=e.sit.until&&(e.sit.until+=4),n>=e.sit.until&&(e.sit.free||(e.offset+=e.sit.until-e.sit.from),e.sit=null)),e.pos=(e.sit&&!e.sit.free?e.sit.from:n)-e.start-e.offset,e.crouch=wL(e.crouch+(e.sit?1:-1)*t/fL,0,1),e.stand){let{T:n}=e.stand,r=Math.hypot(n[0],n[1])||1,i=wL(-(n[0]*this.#R[0]+n[1]*this.#R[1])/r*9,-.35,.35);e.lean+=(i-e.lean)*(1-Math.exp(-t/.09))}for(let t of e.sounds){if(t.shake&&!t.shook&&t.at<=e.pos&&(t.shook=!0,this.#O.sing(t.plate.id,t.shake)),t.sent||e.sit&&!t.raw)continue;let n=this.sound.when(e.start+t.at+(t.raw?0:e.offset)),r=n-this.sound.time;r>mL||(t.sent=!0,r>.005&&t.kind&&this.voice.play(t.kind,n,t.kind===`note`?{form:t.plate.form,k:this.#ke(t.plate,t.lower)}:t.kind===`sheaf`?{form:t.plate.form,k:Math.min(2,this.#ke(t.plate))+t.k*2}:t.k,(t.steps??0)*gb))}return e.pos<e.end||(e.wilt+=t/.15)<1}#ke({c:e},t=0){return Math.max(0,wL(Math.floor((.5+e[1]/this.#O.body.high)*5),+!!t,4)-t)}scare(e,t=null){this.farm?.scare(e),this.snow?.run&&this.#je();let{plates:n}=this.#O.body,r=t=>n.indexOf(e)>n.indexOf(t.plate);this.visits=this.visits.filter(e=>e.raw>=0);for(let n of this.visits){if(n.fled)continue;let i=n.plate===e||n.other===e||n.place.fall?.plate===e,a=n.ray&&n.raw<36||n.air&&n.raw<n.born;(i||a||t&&r(n)&&n.rooms.some(e=>!l4(e,t,_L)))&&(n.from=this.#Me(n),n.fled=!0)}}clear(e){return!this.snow?.run&&(this.farm?.clear(e)??!0)&&!this.visits.some(t=>t.plate===e||t.other===e)}renew(){let{plates:e}=this.#O.body,t=t=>e.flatMap(e=>t.map(t=>[e,t]));this.farm?.renew(),this.#E=[],this.#k=[],this.#j=[],this.#r=[],this.#e={plane:[],riders:[],carpenters:[]},this.#p=null,this.#m=[],this.#y=[],this.#h=[],this.#A=[...t(this.heroes),...t(this.snow?[`snow`]:[]),...t(this.rises?sR:[]),...t(this.scenes),...t(this.groups)],this.#f=!0,this.#M=Math.min(this.#M,this.sound.step)}#Ae(){if(this.#A.some(([,e])=>nR.has(e))||this.#d&&!this.#f)return;let e=new Set,t=new Set;for(let n of this.groups)for(let r of this.#e[n]){let i=eR(n,r);e.add(i),this.#d&&!this.#d.has(i)&&t.add(i)}let n=[`carpenters`,`plane`,`riders`].filter(e=>[...t].some(t=>t.startsWith(e))).sort((e,t)=>(e===this.last)-(t===this.last));n.length&&(this.#p={kinds:n,sites:t}),this.#d=e,this.#f=!1}#je(){this.visits=this.visits.filter(e=>e.raw>=0),(this.visits.some(e=>!e.fled)||this.farm?.run&&!this.farm.run.fled||this.snow?.run&&!this.snow.run.fled)&&this.voice.hush(),this.farm?.flee(),this.snow?.flee();for(let e of this.visits)e.fled||=(e.from=this.#Me(e),!0)}toggle(){this.on=!this.on,this.#M=0,this.count=0}press(e){this.farm?.press(e);for(let t of this.visits)t.plate.id!==e||t.raw<t.born&&!t.squad||t.fled||t.pos>=t.end||(t.held=!0,t.raw>=t.born&&(t.sit??={from:this.sound.step,until:this.sound.step+4,free:!!t.squad&&!t.scene&&(t.ride||t.raw<44)}))}lift(){this.farm?.lift();for(let e of this.visits)e.held=!1}drag(e,t){this.#R[0]+=e,this.#R[1]+=t}#Me(e){let t=Math.max(0,e.keys.findLastIndex(t=>t.at<=e.pos)),n=e.keys[t],r=e.keys[t-1]??n,i=$(((e.sit?this.sound.step-e.start-e.offset:e.pos)-n.at)*gb/fL),a=n.arc?wL((e.pos-n.at)/n.arc,0,1):i,o=n.free?{x:CL(r.stop.x,n.stop.x,a),y:CL(r.stop.y,n.stop.y,a)+(n.arc?4*a*(1-a)*.75*Q:0)}:e.edge.at(CL(r.stop.s,n.stop.s,i)),s=e.hero.poses[r.pose],c=e.hero.poses[n.pose],l={};for(let e in c)l[e]=c[e].map((t,n)=>CL(s[e][n],t,i));let u=e=>CL(r[e],n[e],i);return{x:o.x,y:o.y,s:CL(r.stop.s,n.stop.s,i),up:e.ride||e.hero.span?o.up:r.stop.up+_x(n.stop.up-r.stop.up)*i,down:u(`down`),back:u(`back`),side:u(`side`),melt:u(`melt`),face:u(`face`),on:r.u===void 0&&n.u===void 0?null:{u:CL(r.u??n.u,n.u??r.u,i),w:CL(+(r.u!==void 0),+(n.u!==void 0),i)},joints:l,colors:n.colors,hide:n.stop.hide}}#Ne(e,t,n,r=.17){if(!n)return t;let i={},a=r*n;for(let{name:r,still:o}of e){let e=t[r];i[r]=o?e:r===`back`||r===`front`?e.map((e,t)=>t===1?e-a:t===2?e*(1+.5*n):e):e.map((e,t)=>t%2?Math.max(Math.min(e,.05),e-a):e)}return i}build(){this.#B.clear(),this.people=[],this.#B.sheet=this.#O?$(this.#O.lay):0,this.#O?.view&&this.farm?.draw(this.#B,this.#O.view.turn);for(let e of this.visits)e.raw>=0&&this.#Pe(e);return this.#O?.view&&this.snow?.draw(this.#B),this.#B.list}#Pe(e){let t=this.#B,{hero:n}=e,r=i5(e.plate),{body:i}=this.#O,a=1-Math.max(e.flee,Math.min(1,e.wilt));if(e.lead&&e.job&&this.#Le(e,r,t),e.plane&&C7(t,e.plane,e.raw,i.far,1-e.flee),e.raw<e.born&&e.air)return this.#Fe(e,r,a);let o=e.fled?e.from:this.#Me(e);if(e.fled){let t=e.flee,n=o.up+_x(o.hide.up-o.up)*t,r=e.edge.at(CL(o.s,o.hide.s,t));o=o.hide.side||o.on?.w>.5?{...o,side:Math.max(o.side,Math.min(1,t*2)),melt:Math.max(o.melt,t*2-1),down:e.scene&&o.down<0?o.down*Math.min(1,2-t*2):o.down}:{...o,x:r.x,y:r.y,up:n,back:Math.min(1,o.back+t*4),down:CL(o.down,Math.max(o.down,gL),t)}}let s=Math.max(0,-o.down);s&&(o={...o,down:o.down+.17*e.crouch*Math.min(1,s)});let c=e.stand=a5(r,o,n.size);if(o.on&&e.job.now){let t=T9(e.job.now,o.on.u,o.down),{w:n}=o.on;for(let e of[`foot`,`T`,`U`])c[e]=c[e].map((r,i)=>CL(r,t[e][i],n))}if((e.deep||s)&&(c.foot=c.foot.map((t,n)=>t+c.N[n]*(e.deep??0)+c.T[n]*e.lean*s)),e.raw>=(e.ray?16:0)&&o.down<1.29&&o.melt<.99){let r=this.#Ne(n.parts,o.joints,e.crouch,n.low),a=Math.cos(o.side*Math.PI/2),s=o.colors.map(t=>t??e.water),l=n.tall??1;o.back<.5&&t.shadow(l===1?c:{...c,U:c.U.map(e=>e*l),T:c.T.map(e=>e*l)},i.ranked.filter(t=>t.layer<e.plate.layer).reverse(),this.#O.view.turn,(1-e.crouch*.3)*a),a>.05&&t.person(c,n.parts,r,s,o.face*a,e.lean*a),o.side>.5&&t.edgeOn(c,s[n.parts.findIndex(e=>e.name===(n.main??`left`)||e.name===`skirt`)],(1-o.melt)*l),this.people.push({stand:c,joints:r,face:o.face,lean:e.lean,behind:o.back>0||o.side>0,plate:e.plate,visit:e})}e.shown={p:o,joints:o.joints},e.turn=this.#O.view.turn,n.prop?.(e,r,t,a),e.ray&&this.#Re(e,r);let l=(e.raw-e.born)*gb/fL;e.air&&l<1&&!e.fled&&b7(t,c,o.colors[0],1-l,1)}#Fe(e,t,n){let r=(e.raw-e.air.drop)/16;if(r<0||n<=0)return;let{hero:i,keys:[a]}=e,o=this.#Ie(e,t,r),s=i.poses.hang;n<1&&(o.T=o.T.map(e=>e*n),o.U=o.U.map(e=>e*n)),b7(this.#B,o,a.colors[0],1,$(r/.12)),this.#B.person(o,i.parts,s,a.colors,1,0),this.people.push({stand:o,joints:s,face:1,lean:0,behind:!1,plate:e.plate,visit:e})}#Ie(e,t,n){let r=a5(t,e.keys[0].stop,e.hero.size);return r.foot=r.foot.map((t,n)=>t+r.N[n]*e.deep),y7(e.air.way,e.air.drop,n,r,this.#O.body.far,e.air.side)}#Le(e,t,n){let{job:r}=e,i=r.men[2],a=(e.raw-i.air.drop)/16;if(a<0||e.pos>=r.beam.at(-1).at+1){r.now=null;return}e.fled||(r.pos=e.raw<i.born?e.raw:e.pos);let o=e.fled?e.from.on:this.#Me(e).on,s=a<1?this.#Ie(i,t,Math.min(1,a)):null;if(r.now=w9(r,r.pos,t,i5(e.other),s,o?.w??0),e.crouch&&r.now.over)for(let t of[`a`,`b`])r.now[t]=r.now[t].map((t,n)=>t-r.now.U[n]*.17*e.crouch);E9(n,r.now,(1-e.flee)*$(a/.12))}#Re(e,t){let n=e.raw<16?e.raw/16:e.raw<20?1:1-(e.raw-20)/16,r=e.fled?n-e.flee*.6:n,i=e.fled?1-e.flee:1;if(r<=0||i<=0)return;let a=a5(t,e.place.first),{at:o,size:s,over:c}=p5(e.ray,r,h5(a)),l=c5*s*i,u=(e.raw<16?0:e.raw<18?$((e.raw-16)/2):e.raw<20?1:1-$((e.raw-20)/3))*(Math.PI/2),d=.24*(1-c),f=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},p=(e,t)=>f(e.map((e,n)=>CL(e,t[n],c))),m=p([Math.cos(d),Math.sin(d),0],f(a.T)),h=p([-Math.sin(d),Math.cos(d),0],f(a.U)),g=t.N,_=m.map((e,t)=>e*Math.cos(u)+g[t]*Math.sin(u)),v=g.map((e,t)=>e*Math.cos(u)-m[t]*Math.sin(u)),y=o.map((e,t)=>e+g[t]*(.006+l*Math.sin(u)));this.#B.square(y,h.map(e=>e*l),_.map(e=>e*l),u>1.2?g:v),u>1.2&&this.#B.square(TL(y,g,l),h.map(e=>e*l),m.map(e=>e*t.thick*.3),g)}get note(){return`${this.visits.filter(e=>!e.squad||e.lead).map(e=>e.squad?`${e.ride?`всадники`:e.crew?`плотники`:`спортсмены`} ${e.squad}, ${(e.raw/16).toFixed(1)}${e.sit?` сидят`:``}`:`${e.hero.title} ${(e.raw/16).toFixed(1)}${e.sit?` сидит`:``}${e.fled?` уходит`:``}`).join(`, `)||`никого`}
${this.#z||`выбирает место`}, мест ${this.#k.length}${this.groups.length?`, для групп ${this.groups.map(e=>this.#e[e].length).join(` и `)}`:``}${this.farm?`
${this.farm.note}`:``}`}},gR=10,_R=500,vR=320,yR=.9,bR=48,xR=Math.log(1.12),SR=class{#e=new Map;#t=null;constructor(e,t){this.to=t,e.addEventListener(`pointerdown`,e=>this.#n(e)),addEventListener(`pointermove`,e=>this.#r(e)),addEventListener(`pointerup`,e=>this.#c(e)),addEventListener(`pointercancel`,e=>this.#l(e.pointerId)),addEventListener(`blur`,()=>this.clear()),document.addEventListener(`visibilitychange`,()=>this.clear()),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=this.to.find(e.clientX,e.clientY,bR);t&&!this.active&&this.to.wheel(t,e.deltaY||e.deltaX,e)},{passive:!1});let n=null;e.addEventListener(`touchstart`,e=>{e.touches.length===1&&(n=[e.touches[0].clientX,e.touches[0].clientY])},{passive:!0}),e.addEventListener(`touchmove`,e=>{let t=e.touches[0];e.cancelable&&(e.touches.length>1||!n||Math.hypot(t.clientX-n[0],t.clientY-n[1])>3)&&e.preventDefault()},{passive:!1});for(let t of[`contextmenu`,`selectstart`,`gesturestart`,`dragstart`])e.addEventListener(t,e=>e.preventDefault())}get active(){return this.#e.size>0}clear(){for(let e of[...this.#e.keys()])this.#l(e)}#n(e){if(e.button!==0)return;let t=performance.now(),n=[...this.#e.values()].find(e=>e.figure);if(n){let t={x:e.clientX,y:e.clientY};this.#e.set(e.pointerId,t),!n.held&&!n.helper&&(n.helper=t,n.moved=n.twisted=!0,n.sum=n.sum??0,n.angle=this.#i(n),n.apart=this.#a(n),n.spreads=!1,n.grip=this.to.grip(n.figure,t.x,t.y,bR)?{ax:n.x,ay:n.y,bx:t.x,by:t.y,dx:n.x-n.x0,dy:n.y-n.y0}:null);return}let r=this.to.find(e.clientX,e.clientY,bR);this.#e.set(e.pointerId,{figure:r,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,at:t,trail:[[e.clientX,e.clientY,t]]}),r&&this.to.press(r)}#r(e){let t=this.#e.get(e.pointerId);if(!t)return;t.x=e.clientX,t.y=e.clientY;let n=t.figure?t:[...this.#e.values()].find(e=>e.helper===t);if(n?.helper&&n.grip)return this.#o(n);if(n?.helper){let e=this.#i(n);n.sum+=(e-n.angle+540)%360-180,n.angle=e,this.to.twist(n.figure,n.sum);let t=this.#a(n);!n.spreads&&Math.abs(Math.log(t/n.apart))>xR&&(n.spreads=!0,n.apart=t,this.to.spread(n.figure)),n.spreads&&this.to.scale(n.figure,t/n.apart)}if(!t.figure)return;let r=performance.now(),i=e.clientX-t.x0,a=e.clientY-t.y0;for(t.trail.push([e.clientX,e.clientY,r]);t.trail.length>2&&r-t.trail[0][2]>90;)t.trail.shift();!t.moved&&Math.hypot(i,a)>gR&&(t.moved=!0),t.moved&&this.to.move(t.figure,i,a)}#i(e){return Math.atan2(e.helper.y-e.y,e.helper.x-e.x)*180/Math.PI}#a(e){return Math.max(24,Math.hypot(e.helper.x-e.x,e.helper.y-e.y))}#o(e){let{ax:t,ay:n,bx:r,by:i,dx:a,dy:o}=e.grip,s=e.helper;e.pulled=[a+(e.x-t+s.x-r)/2,o+(e.y-n+s.y-i)/2],this.to.move(e.figure,...e.pulled),this.to.pull(e.figure,[r-t,i-n],[s.x-e.x,s.y-e.y])}#s(e){for(let t of this.#e.values())t.helper===e&&(t.grip&&t.pulled&&(t.x0=t.x-t.pulled[0],t.y0=t.y-t.pulled[1]),t.helper=t.grip=t.pulled=null)}#c(e){let t=this.#e.get(e.pointerId);if(this.#e.delete(e.pointerId),this.#s(t),!t?.figure)return;let n=performance.now();if(t.held)return this.to.release(t.figure,!0);if(t.moved){let[r,i,a]=t.trail[0],o=Math.max(n-a,8),s=(e.clientX-r)/o,c=(e.clientY-i)/o;Math.hypot(s,c)>yR&&!t.twisted?this.to.fling(t.figure,s*1e3,c*1e3):this.to.drop(t.figure),this.#t=null}else this.#t?.figure===t.figure&&t.at-this.#t.at<vR?(this.#t=null,this.to.double(t.figure)):(this.#t={figure:t.figure,at:n},this.to.tap(t.figure))}#l(e){let t=this.#e.get(e);this.#e.delete(e),this.#s(t),t?.figure&&(t.held?this.to.release(t.figure,!1):this.to.cancel(t.figure))}update(){let e=performance.now();for(let t of this.#e.values())t.figure&&!t.held&&!t.moved&&e-t.at>_R&&this.to.mayHold()&&(t.held=!0,this.#t=null,this.to.hold(t.figure))}},CR=class{#e=[];constructor(e,t){if(!(`vibrate`in navigator||!(`switch`in HTMLInputElement.prototype)||!navigator.maxTouchPoints))for(let n=0;n<t;n++){let t=document.createElement(`input`);t.type=`checkbox`,t.setAttribute(`switch`,``),t.tabIndex=-1,t.hidden=!0,e.append(t),this.#e.push(t)}}get follows(){return this.#e.length>0}buzz(e){`vibrate`in navigator&&navigator.vibrate(e)}place(e){this.#e.forEach((t,n)=>{let r=e[n];if(t.hidden=!r,!r)return;let i=r.map(e=>e[0]),a=r.map(e=>e[1]),o=Math.min(...i),s=Math.min(...a);t.style.width=`${Math.max(...i)-o}px`,t.style.height=`${Math.max(...a)-s}px`,t.style.transform=`translate(${o}px, ${s}px)`,t.style.clipPath=`polygon(${r.map(e=>`${(e[0]-o).toFixed(1)}px ${(e[1]-s).toFixed(1)}px`).join(`,`)})`})}},wR=60/108,TR=9,ER=16,ez=1.5,tz=1,nz=12,rz=9,iz=.35,az=[12,20],oz=[23,31],sz=[34,42],cz=[2,10],lz=1e3,uz=320,dz=450,fz=Math.tan(Math.PI/6),pz={after:20,show:8,again:30},mz=.035,hz=.075,gz={spot:[0,0],haze:0,reach:1,rings:[]},_z={side:.64,open:1.4},vz={pushes:5,from:1},yz={pushes:3,from:2},bz=1.5,xz={moved:.8,wait:8,read:2.4,aim:1.4},Sz={pan:0,facing:0,hum:0,lift:0,noise:0,under:0,mass:-1,music:Ty},Cz={...Sz,music:{...Ty,stage:`page`}},wz=4,Tz=e=>document.getElementById(e);function Ez({hud:e,sound:t,eye:n,orientation:r,desktop:i,debug:a,hints:o,spirits:s,photo:c,pick:l}){let u=Tz(`art`),d=Tz(`sheet`),f=Tz(`space`),p=Tz(`art-debug`),m=d.getContext(`2d`),h=i&&!c,g=new ox(f),_=0,v=1,y=1,b=1,x=!1,S=0,C=`start`,w=c?g3(c):h3(n),T=null,E=null,D=null,O=0,k=0,A=new rb(Tz(`save`),(e,t)=>({shot:{flat:e,picture:T,lens:St(),place:e?null:y3(w,v/y),guests:R?.on?{only:s,seen:t}:null},voices:T.voices(),form:L.form}),e=>({flat:e,picture:T,lens:St(),only:s,met:R?.on?R.met:[],form:L.form})),j={yaw:0,pitch:0},M={on:!1,open:0,wide:0,step:0,moved:0,asked:1/0,first:!1,through:!1},N=0,P=0,F=0,ee=tz,te=0,ne=0,re=0,ie=0,ae=!1,oe=0,se=0,ce=new r6(m),le=new b3,ue=new CR(Tz(`art-pads`),15),de=v3(48,48,!0),fe=h?{ready:!0,lean:0,view:null,get speed(){return r.speed},update(){}}:new x3;p.hidden=!a;let pe=X.art[i?`desktop`:`phone`],me=[`more`,`less`,`tap`,`move`,`double`,`turn`,`size`,`pull`,`fling`,`hold`,`palm`],he=`arteffect-hints`,ge=new Set;try{o&&localStorage.removeItem(he),JSON.parse(localStorage.getItem(he)??`[]`).forEach(e=>ge.add(e))}catch{}function _e(e,t=we===pe[e]){!ge.has(e)&&t&&(ge.add(e),ye=performance.now()+700,ve())}function ve(){try{localStorage.setItem(he,JSON.stringify([...ge]))}catch{}}let ye=0,be=e=>_e(e,we===pe[e]&&performance.now()-Te>lz),xe=!1,Se=e=>e===`more`?T.count<Math.min(15,T.figures.length):e===`pull`?T.figures.some(e=>e.visible&&e.sides):e!==`less`||T.count>5,Ce=!1,we=``,Te=0;function Ee(t,n=!1,r=!1){t!==we&&(we=t,Te=performance.now(),t?e.log(t,0,n?1:2,r):e.hush())}let et=``,tt=!1,nt={hang:null,k:null};function rt(){if(D.lay||D.fold||D.seen<oz[0]||D.seen>=oz[1]||A.open||A.busy||Et)return``;if(nt.hang!==D){let e=(ge.has(`shift next`)?[`shift`,`reshape`]:[`reshape`,`shift`]).find(e=>!ge.has(e))??null;nt={hang:D,k:e},e&&(e===`reshape`?ge.add(`shift next`):ge.delete(`shift next`),ve())}return nt.k&&!ge.has(nt.k)?pe[nt.k]:``}function it(){if(C===`look`)return Ee(N<0?``:et||(w.still?``:M.through&&M.asked===1/0?pe.through:pe.look));if(C===`done`)return Ee(pe.done,!0);if(C===`space`){if(D.stage===`shut`)return Ee(pe.back,!0);if(D.stage===`hang`&&!ge.has(`menu`)&&!D.fold&&D.hung>=az[0]&&D.hung<az[1])return Ee(pe.menu,!0);if(D.flat&&!ge.has(`zoom`)&&!A.open&&!A.busy){if(D.lain>=cz[1])_e(`zoom`);else if(D.lain>=cz[0])return Ee(pe.zoom,!0)}if(D.stage===`hang`&&D.seen<sz[0])return Ee(rt(),!0);if(D.stage===`hang`)return Ee(!ge.has(`close`)&&!D.fold&&!D.lay&&D.seen<sz[1]?pe.close:``,!0);if(D.stage!==`aim`||D.time<.8)return Ee(``);if(D.lost)return Ee(pe.lost,!0);Ee(pe.place,!0,tt),tt=!0;return}if(C!==`picture`||!T.settled||T.gather>0)return Ee(``);if(T.figures.some(e=>e.window))return Ee(pe.window);if(se>=pz.after&&(se-pz.after)%(pz.show+pz.again)<pz.show)return Ee(pe.palm,!0);if(performance.now()<ye)return;let e=me.find(e=>!ge.has(e)&&Se(e));Ee(pe[e===`hold`&&Ce?`longer`:e]??``)}function at(){v=u.clientWidth,y=u.clientHeight,b=Math.min(devicePixelRatio||1,2.5),d.width=Math.round(v*b),d.height=Math.round(y*b)}new ResizeObserver(at).observe(u);let ot=()=>{let e=Math.sqrt(T?.aspect??v/y);return Math.min(v/e,y*e)},I=(e,t)=>{let n=u.getBoundingClientRect(),r=ot();return[(e-n.left-v/2)/r,(t-n.top-y/2)/r]},st=new Worker(new URL(new URL(`worker-CWa2GgbJ.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),ct=0,L=new b8(t.ctx,!0);L.figures=()=>T?.voices()??[];let R=s===`0`?null:new hR(L,s),lt=`arteffect-alone`;try{R&&!s&&localStorage.getItem(lt)&&(R.on=!1)}catch{}A.music={get on(){return!L.muted},toggle(){L.muted=!L.muted}},A.guests=R&&{get on(){return R.on},toggle(){R.toggle();try{R.on?localStorage.removeItem(lt):localStorage.setItem(lt,`1`)}catch{}}},st.onmessage=({data:e})=>{if(e.id===ct&&C===`measure`){if(oe=e.ms,e.error||e.shapes.length<6)return e.error&&console.error(e.error),et=pe.few,ut(!0);T=new S6(e),_e(`look`,!0),C=`picture`,N=0,re=fe.lean,ne=0,F=0,ye=0,se=0}},st.onerror=e=>{console.error(e.message),et=pe.broken,ut(!0)};function z(){let e=_3(w,v/y),t=Math.min(1,1300/e.h);E=v3(Math.round(e.w*t),Math.round(e.h*t),!0),E.drawImage(w.image,e.x,e.y,e.w,e.h,0,0,E.canvas.width,E.canvas.height);let n=E.getImageData(0,0,E.canvas.width,E.canvas.height);C=`measure`,ue.buzz(12),st.postMessage({id:++ct,image:{data:n.data,width:n.width,height:n.height}},[n.data.buffer])}function ut(e=!1){L.stop(),e||(et=``),e||(M.on=!ge.has(`look`)),Object.assign(M,{step:0,moved:0,asked:1/0,first:!e&&!ge.has(`look`),through:!1}),C=`look`,N=P=0,T=E=D=null,A.clear(),e&&w.still&&(C=`start`,l(`Здесь мало форм. Выберите другое фото.`))}let dt=new Map,ft=new Map,pt=new Map,mt=0,ht=new SR(u,{find:(e,t,n)=>C===`picture`&&T.settled&&!T.gather?T.hit(...I(e,t),n/ot()):void 0,press(e){e.kick(e.index%2?-1:1),e.held=!0,e.tx=e.x,e.ty=e.y,dt.set(e,[e.x,e.y]),ue.buzz(10),L.metal.strike(T.voice(e)),L.spot?.(e.index)},tap(e){e.held=!1,we===pe.hold&&(Ce=!0),_e(`tap`)},double(e){e.held=!1,e.next(),ue.buzz(18),L.metal.strike(T.voice(e)),_e(`double`)},move(e,t,n){let[r,i]=dt.get(e),a=ot();e.tx=r+t/a,e.ty=i+n/a,L.metal.bow(T.voice(e))},twist(e,t){ft.has(e)||ft.set(e,e.ta),T.twist(e,ft.get(e)+t),L.metal.bow(T.voice(e)),Math.abs(t)>8&&_e(`turn`)},spread(e){pt.set(e,[e.w,e.h])},scale(e,t){T.resize(e,pt.get(e),t,null,48/ot()),L.metal.bow(T.voice(e)),Math.abs(Math.log(t))>.18&&_e(`size`,we===pe.size&&mt>Te)},grip(e,t,n,r){mt=performance.now();let i=!!e.sides&&T.on(e,...I(t,n),r/ot());return i&&pt.set(e,[e.w,e.h]),i},pull(e,t,n){let r=ot(),i=T0(e.ta),a=Math.cos(i),o=Math.sin(i),s=pt.get(e),[c,l]=[[a,o],[-o,a]].map(([e,i])=>{let a=Math.abs(n[0]*e+n[1]*i)-Math.abs(t[0]*e+t[1]*i);return Math.sign(a)*Math.max(0,Math.abs(a)-8)/r});T.pull(e,s,c,l,48/r),Math.max(Math.abs(Math.log(e.w/s[0])),Math.abs(Math.log(e.h/s[1])))>.1&&_e(`pull`)},wheel(e,t,{shiftKey:n,altKey:r}){if(se=0,n||r){let n=r&&e.sides?`w`:null;return T.resize(e,[e.w,e.h],Math.exp(-Y(t,-60,60)*.004),n,48/ot(),!0),e.settle(),_e(r?`pull`:`size`)}T.twist(e,e.ta+Math.max(-60,Math.min(60,t))*.12),_e(`turn`)},drop(e){e.held=!1,ft.delete(e),pt.delete(e),L.metal.release(e.index),e.settle(),T.drop(e),_e(`move`)},cancel(e){e.held=!1,ft.delete(e),pt.delete(e),L.metal.release(e.index),e.settle(),T.drop(e)},fling(e,t,n){e.held=!1,L.metal.fling(T.voice(e),Math.sign(t)),T.throw(e,t/ot(),n/ot(),dt.get(e)),ue.buzz(8),_e(`fling`)},mayHold:()=>we!==pe.turn&&we!==pe.size&&we!==pe.pull,hold(e){xe=we===pe.hold||we===pe.longer,e.window=!0,L.metal.bow(T.voice(e)),ue.buzz(25)},release(e,t){e.held=!1,e.window=!1,L.metal.release(e.index),T.drop(e),t&&(e.dye(gt(e)),e.kick(1),ue.buzz(18),L.metal.strike(T.voice(e),.7),_e(`hold`,xe))}});function gt(e){let t=e.outline(),n=ot(),r=t.map(e=>e[0]),i=t.map(e=>e[1]),a=Math.min(...r),o=Math.min(...i),s=48/Math.max(Math.max(...r)-a,Math.max(...i)-o);de.save(),de.clearRect(0,0,48,48),de.beginPath();for(let[e,n]of t)de.lineTo((e-a)*s,(n-o)*s);de.clip();let c=_3(w,v/y),l=s/n;return de.drawImage(w.image,c.x,c.y,c.w,c.h,(-v/2/n-a)*s,(-y/2/n-o)*s,v*l,y*l),de.restore(),f2(de.getImageData(0,0,48,48).data,48)??e.color}function _t(){let e=Y((F-.15)/1.35,0,1)*3,t=e%1;return e>=3?1:(Math.floor(e)+t*t*(3-2*t))/3}let vt=()=>L.metal.strike({id:-1,form:`circle`,x:.5,y:0},1);function yt(e,t){if(w.still)return M.wide=1,(P=N>.8?P+t:0)>=1.5;let{pushes:n,from:r}=M.first?vz:yz;if(N>-.6&&(M.open=Math.min(1,M.open+t/_z.open)),!e&&N>0&&(M.moved+=t),et&&M.moved>.5&&(et=``,N=0),et||N<0)return!1;let i=M.moved>xz.moved&&N>xz.read;M.asked===1/0&&(!M.first||i||N>xz.wait)&&(M.asked=N);let a=e&&N>Math.max(r,M.asked+(M.first?xz.aim:0));if(!a&&P>0&&fe.ready&&fe.speed<ER||(P=a?Math.min(P+t,n*wR):Math.max(0,P-t*3)),!M.on)return M.wide=1,P>=bz;let o=P/wR,s=Math.min(Math.floor(o),n-1),c=o-s,l=P>0?s+1:0;a&&l>M.step&&(L.metal.strike({id:-1,form:`circle`,x:.5,y:0},.12+.07*s),ue.buzz(6)),M.step=l;let u=(s+c*c*(3-2*c))/n;return M.wide+=(u-M.wide)*(1-Math.exp(-t/(u<M.wide?.3:.05))),u>=1&&M.wide>.985}function bt(){if(M.wide>=1)return[9,9];let e=_z.side*Math.min(v,y*.8),t=M.open,n=e*(Math.max(v,y)/e)**M.wide*t*t*(3-2*t)/2/y;return[n,n]}function xt(e){N+=e,S+=e,_-=e,t.update(_>0?Cz:Sz,e),h&&(r.update(e),n.update(r.q,S)),fe.update(e),(C===`look`||C===`picture`||C===`space`)&&le.update(w,e);let a=i?ae:le.closed;if(C===`look`&&yt((w.still||(fe.ready?fe.speed<TR:le.change<.012))&&!a,e)&&z(),C===`picture`){if(T.step(e),!T.settled)return;L.playing||L.start(),function(){T.breathe(L.breath?.()??0);for(let{id:e,vel:t}of L.heard())T.figures[e].sing(t)}(),ht.update();let t=i?ie:fe.lean-re,n=Math.abs(t)>(ne?rz:nz)?Math.sign(t):0;if((ht.active||a||n!==ne)&&(te=0),ne=ht.active||a?0:n,se=ht.active||a?0:se+e,ne&&(te-=e)<=0){te=wR;let e=ne>0?T.add():T.remove();e&&(se=0,ne>0&&L.enter(e.index),ue.buzz(8),be(ne>0?`more`:`less`))}F=a&&!ht.active?F+e:0,T.gather=Math.max(F>0?_t():0,T.gather-e*2.5),F>=ez&&(C=`done`,ne=O=0,L.calm(!0),_e(`palm`,!0),ue.buzz([20,60,20]),T.gather=1,vt())}else if(C===`done`)T.step(e),i||le.update(w,e),O=a?0:O+e,L.heard(),k=wt(),O>=iz&&Tt();else if(C===`space`){for(let{id:e,vel:t}of L.heard())D.sing(e,t);if(D.step(e,wt(),Ct()),R?.step(e,{hang:D,lens:St(),busy:A.open||!!A.busy||!!Et,fps:U}),D.stage===`hang`)D.lay?ee=0:ee<tz&&(ee=a?0:ee+e),F=a&&ee>=tz&&!B&&!Et?F+e:0,D.shutter(_t(),F>0,e)&&(O=0,A.clear(),_e(`close`,!0),ue.buzz([20,60,20]),vt());else if(D.stage===`shut`)(O=a?0:O+e)>=iz&&(D.leave(),L.leave());else if(D.stage===`away`&&D.flown>=1)return function(){if(!w.still)return ut();L.stop(),C=`start`,T=D=null,l()}();if(function(e){(cn=U<34&&(D?.time??N)>2?cn+e:0)>3&&sn>.5&&(sn*=.8,cn=0)}(e),B?.id!=null&&!B.moved&&!B.held&&!Et&&performance.now()-B.at>dz&&D.stage===`hang`&&!D.fold&&D.hung>1.5&&(B.held=!0,D.body.sing(B.id,1),ue.buzz(18)),nn(e),B?.id!=null&&!Et&&D.stage===`hang`){let e=D.loupe(St()),t=D.find(B.x,B.y,e,B.id);t&&D.body.hold(t.id,t.x,t.y)}}}function St(){let e=_3(w,v/y),t=w.still?1:e.h/Math.max(w.w,w.h);return{f:y/2/(fz*t),W:v,H:y,u:ot()}}function Ct(){if(h){let e=iv(r.q);return p3(T0(nv(e)),T0(rv(e)))}return fe.view??p3(j.yaw,j.pitch)}let wt=()=>L.breath?.()??.5-.5*Math.cos(Math.PI*performance.now()/1e3/wR);function Tt(){j.yaw=j.pitch=0;let e=St();D=new m3(T.plates(),e,T.side*e.u,Ct()),D.onLand=(e,t)=>{L.metal.strike(T.voice(T.figures[e.id]),t?.9:.55),ue.buzz(t?25:8)},B=an=Et=en=null,tt=!1,F=0,ee=tz,C=`space`}let Et=null,en=null;function tn(e,t){if(Et||!D.edit())return!1;let n=T.figures[e];if(n.held=!1,n.bump=n.vbump=n.turn=n.vturn=n.breath=0,n.x=n.tx,n.y=n.ty,n.a=n.ta,Et={f:n,plate:D.body.plates.find(t=>t.id===e),move:t,grab:null,at:null,began:!1,done:!1},t){let[t,r]=D.point(e,B.x0,B.y0,D.loupe(St()));Et.grab=[t-n.tx,r-n.ty]}return R?.scare(Et.plate),_e(t?`shift`:`reshape`,!0),!0}function nn(e){if(!Et)return;let{f:t,plate:n,move:r}=Et,i=n.id;if(D.stage!==`hang`)Et=null,D.editing=!1;else if(B?.edits&&(Et.at=[B.x,B.y]),!(!D.loosened||R&&!R.clear(n))){if(Et.began||(Et.began=!0,r||(t.next(),D.ring(...n.c,.012),ue.buzz(18),L.metal.strike(T.voice(t)))),r){let[n,r]=D.point(i,...Et.at,D.loupe(St())),a=[t.tx,t.ty],o=1-Math.exp(-e/.05);t.tx+=(Y(n-Et.grab[0],-T.half[0],T.half[0])-t.tx)*o,t.ty+=(Y(r-Et.grab[1],-T.half[1],T.half[1])-t.ty)*o,t.x=t.tx,t.y=t.ty,L.metal.bow(T.voice(t)),Et.done=!B?.edits&&Math.hypot(t.tx-a[0],t.ty-a[1])<.0015}else t.step(e),t.bump=t.turn=0,Et.done=!t.morph;D.body.mould(Et.done?T.plates().find(e=>e.id===i):{id:i,form:t.family,rgb:t.color,a:t.ta+t.grainwise,poly:t.outline()}),R?.scare(n,n.poly),Et.done&&(r&&(L.metal.release(i),L.metal.strike(T.voice(t),.8),D.ring(...n.c,.012),ue.buzz(12)),D.body.restack(),D.editing=!1,Et=null,A.edits++,R?.renew())}}let B=null,rn=0,an=null,V=({a:e,b:t})=>[Math.max(24,Math.hypot(e.x-t.x,e.y-t.y)),[(e.x+t.x)/2,(e.y+t.y)/2]];function H(){B.id!==null&&(D.body.release(B.id),B.id=null,R?.lift())}u.addEventListener(`wheel`,e=>{if(C!==`space`||!D.flat)return;e.preventDefault();let t=u.getBoundingClientRect(),n=[e.clientX-t.left,e.clientY-t.top];D.zoomBy(Math.exp(-Y(e.deltaY,-60,60)*.006),n,n,St()),_e(`zoom`,!0)},{passive:!1}),u.addEventListener(`pointerdown`,e=>{let t=u.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(C===`space`&&B&&!an&&!Et&&D.flat){H(),an={a:{id:B.pointer,x:B.x,y:B.y},b:{id:e.pointerId,x:n,y:r}},B.free=B.plate=!1,B.moved=!0,D.gripped=!0,en=null;return}if(!(C===`space`||h&&C===`look`)||B)return;let i=C===`space`?D.find(n,r,D.loupe(St())):null;B={pointer:e.pointerId,x:n,y:r,x0:n,y0:r,id:i?.id??null,plate:!!i,free:!i&&D?.stage===`hang`,moved:!1,held:!1,edits:!1,at:performance.now()},i&&(D.body.press(i.id,i.x,i.y),R?.press(i.id),D.ring(i.x,i.y,.007),ue.buzz(12),L.metal.strike(T.voice(T.figures[i.id]),.8))});let on=e=>{if(an&&(e.pointerId===an.a.id||e.pointerId===an.b.id)){let t=e.pointerId===an.a.id?an.b:an.a;an=null,D&&(D.gripped=!1),B&&Object.assign(B,{pointer:t.id,x:t.x,y:t.y})}else if(B&&e.pointerId===B.pointer){if(B.id!==null&&D?.body.release(B.id),R?.lift(),C===`space`&&D.stage===`aim`&&!B.moved&&D.time>.6&&e.type===`pointerup`&&function(){let e=L.ctx.currentTime-(L.ctx.outputLatency||0),t=Math.ceil((e+wR/2-L.timeOf(0))/wR)*wR+L.timeOf(0);D.open(L.playing?t-e:wR,T.count>8?wR/2:wR),ue.buzz(20)}(),C===`space`&&B.free&&D.stage===`hang`&&!D.fold&&!B.moved&&e.type===`pointerup`&&(A.tap(),_e(`menu`,!0)),C===`space`&&B.id!==null&&!B.moved&&!B.held&&e.type===`pointerup`){let e=performance.now(),t=en?.id===B.id&&B.at-en.at<uz;en=t?null:{id:B.id,at:e},t&&tn(B.id,!1)}B=null,rn=performance.now()}};addEventListener(`pointerup`,on),addEventListener(`pointercancel`,on),addEventListener(`pointermove`,e=>{if(an){let t=[an.a,an.b].find(t=>t.id===e.pointerId);if(!t||C!==`space`)return;let n=u.getBoundingClientRect(),[r,i]=V(an);t.x=e.clientX-n.left,t.y=e.clientY-n.top;let[a,o]=V(an);D.flat&&(D.zoomBy(a/r,i,o,St()),D.near>1.2&&_e(`zoom`,!0));return}if(!B||e.pointerId!==B.pointer||!(C===`space`||h&&C===`look`))return;let t=u.getBoundingClientRect(),n=e.clientX-t.left,a=e.clientY-t.top,{f:o}=St();if(!B.moved&&Math.hypot(n-B.x0,a-B.y0)>14&&(B.moved=!0,B.held&&tn(B.id,!0)&&(B.edits=!0),H(),B.x=n,B.y=a),B.moved&&!B.edits){let e=(n-B.x)/o,t=(a-B.y)/o;D?.flat&&D.near>1?D.zoomBy(1,[B.x,B.y],[n,a],St()):i&&(!B.plate||D?.lay)?function(e,t){if(h)return r.lookBy(-E0(e),E0(t));j.yaw=Y(j.yaw-e,-.7,.7),j.pitch=Y(j.pitch+t,-.45,.45)}(e,t):D?.stage===`hang`&&!D.fold&&!D.lay&&(D.drag(e,-t),R?.drag(e,-t))}B.x=n,B.y=a});let sn=1,cn=0;function ln(e){let t=_3(w,v/y),n=Math.min(b,2)*sn;return g.size(Math.round(v*n),Math.round(y*n)),g.look(w),{crop:[t.x/w.w,t.y/w.h,t.w/w.w,t.h/w.h],shift:[0,0],paper:Z.map(e=>e/255),white:0,grain:mz,hole:[9,9],time:S,px:Math.max(1,n),air:gz,...e}}function un(){let e=St();D.pose(Ct(),e);let t=ln({shift:w.still?[Math.tan(j.yaw)*e.f/v,Math.tan(j.pitch)*e.f/y]:[0,0],white:D.white,grain:hz+-.039999999999999994*D.flown,time:D.time,air:D.air(e)});g.draw(D.plates,D.view,t),R&&g.spirits(R.build(),D.view,t)}function dn(){if(!ue.follows||B||performance.now()-rn<300)return;let e=D.loupe(St()),t=D.stage===`aim`&&D.time>.6;if(!D.view||!(t||D.stage===`hang`&&!D.fold))return ue.place([]);ue.place(D.plates.filter(e=>e.id<0===t).sort((e,t)=>e.layer-t.layer).map(t=>{let n=t.front.map(t=>D.screen(t,e));return gv(n,Math.max(0,(48-_v(n))/2))}))}function fn(){m.setTransform(1,0,0,1,0,0),m.clearRect(0,0,d.width,d.height);let e=C===`space`||C===`look`;if(f.hidden=!e,d.hidden=e,C===`space`?dn():(e||C===`start`)&&ue.place([]),C===`start`)return;if(m.setTransform(b,0,0,b,0,0),C===`space`)return un();if(C===`look`)return g.world(ln({hole:bt()}));let t=T?.white??0;if(t<1&&(m.drawImage(E.canvas,0,0,v,y),ce.edges(v,y,1)),t>0&&(m.globalAlpha=t,m.fillStyle=`rgb(${Z.join()})`,m.fillRect(0,0,v,y),m.globalAlpha=1),!T)return ce.dust(v,y,1,.5);let n=ot(),r=[];for(let{figure:e,poly:t,rgb:i,at:a}of T.scene()){let o=t.map(([e,t])=>[e*n+v/2,t*n+y/2]);m.beginPath();for(let[e,t]of o)m.lineTo(e,t);m.closePath(),e.window?(m.save(),m.clip(),pn(),m.restore(),m.lineWidth=1.5,m.strokeStyle=`#121110`,m.stroke()):ce.fill(i,{...a,x:a.x*n+v/2,y:a.y*n+y/2},n),e.visible&&r.push(o)}if(T.gather>0){let e=T.square*n*(C===`done`?1+.05*k:1);m.fillStyle=`rgb(${e4.join()})`,m.fillRect((v-e)/2,(y-e)/2,e,e)}ce.dust(v,y,1,.5+t/2),ht.active||ue.place(C===`picture`&&T.settled&&!T.gather?r:[])}function pn(){let e=_3(w,v/y);m.drawImage(w.image,e.x,e.y,e.w,e.h,0,0,v,y)}let mn=performance.now(),U=60;function hn(n){requestAnimationFrame(hn);let r=(n-mn)/1e3,i=Math.min(r,.05);mn=n,r>0&&(U+=(1/r-U)*.05),xt(i),fn(),it(),A.update(C===`space`&&D.stage===`hang`&&!D.fold,D?.lay>.5),e.paper((D?.white??T?.white??0)>.5),e.update(i),a&&(p.textContent=`${C} ${U.toFixed(0)} к/с, расчёт ${oe.toFixed(0)} мс
скорость ${fe.speed.toFixed(1)}, крен ${(fe.lean-re).toFixed(0)}, датчики ${fe.ready?`да`:`нет`}
${t.health}
свет ${le.luma.toFixed(2)}, детали ${le.detail.toFixed(3)}, закрыта ${le.closed?`да`:`нет`}
фигур ${T?.count??0}${L.now?`, такт ${L.now.bar} из ${L.form.bars}, ${L.now.way.part}, сила ${L.now.way.e.toFixed(2)}`:``}${R&&C===`space`?`
спириты: ${R.note}`:``}`)}if(i){u.classList.add(`desktop`);let e={ArrowRight:20,ArrowLeft:-20};addEventListener(`keydown`,t=>{t.metaKey||t.ctrlKey||(e[t.code]&&(ie=e[t.code],t.preventDefault()),t.code===`KeyC`&&(ae=!0))}),addEventListener(`keyup`,t=>{e[t.code]===ie&&(ie=0),t.code===`KeyC`&&(ae=!1)}),addEventListener(`blur`,()=>{ie=0,ae=!1})}else fe.listen();let gn={get state(){return C},start(n,r=!1){n&&(w=g3(n)),u.hidden=!1,e.art(i),at(),ut(),M.open=M.wide=0,r&&(M.on=!0,N=-1.2,M.through=M.first,t.music.stage===`page`&&(_=wz)),x||(x=!0,mn=performance.now(),requestAnimationFrame(hn))}};if((a||i)&&(window.sup=Object.assign(gn,{sound:L,spirits:R,save:A,motion:fe,watch:le,learned:ge,gaze:j,lens:St,glass:M,tilt:e=>ie=e,idle:e=>se=e})),a||i)for(let[e,t]of Object.entries({picture:()=>T,hang:()=>D,fps:()=>U}))Object.defineProperty(gn,e,{get:t});return gn}function eB(e,t){let n=document.createElement(`p`);n.className=`fault`;let r=document.createElement(`div`);r.className=`samples`;let i=document.createElement(`label`);i.className=`line start`;let a=document.createElement(`input`);Object.assign(a,{type:`file`,accept:`image/*`}),i.append(`Загрузить своё`,a),e.replaceChildren(Object.assign(document.createElement(`p`),{textContent:`Выберите фото`}),r,i,n);let o=n=>{e.hidden=!0,t(n)};return a.addEventListener(`change`,async()=>{let e=a.files?.[0];if(a.value=``,e)try{o(await createImageBitmap(e))}catch{n.textContent=`Этот файл открыть не удалось.`}}),(t=``)=>{n.textContent=t,e.hidden=!1}}var tB=Math.PI*2,nB=e=>440*2**((e-69)/12),rB=[{notes:[86,89,91,93,96],modes:[[1,1,3.4],[2.76,.5,2.4],[5.4,.22,1.2],[8.93,.08,.5]],attack:.002,bloom:0,sway:[(e=>{let{rate:t,damp:n}=J.touch.pieces[e];return t*Math.sqrt(Math.max(0,1-n*n))/tB})(0)*2,.45,1.6],sag:14,shade:null,tap:[7e3,.5]},{notes:[50,53,55,57,60],modes:[[1,.8,6],[1.52,.6,5.4],[2.09,.8,4.8],[2.63,.55,3.8],[3.47,.5,2.8],[4.71,.3,1.8]],attack:.006,bloom:.22,sway:[.6,.12,3],sag:-45,shade:null,tap:[420,1.6]},{notes:[74,77,79,81,84],modes:[[1,.8,.75],[1.07,.5,.6],[2.83,.7,.45],[5.13,.4,.3]],attack:.001,bloom:0,sway:[71/tB,.95,.7],sag:0,shade:null,tap:[3800,1.2]},{notes:[57,60,62,65,67],modes:[[1,1,2],[1.19,.45,1.6],[2.01,.6,1.5],[2.74,.45,1.2],[4.22,.35,.9]],attack:.012,bloom:0,sway:[0,0,1],sag:0,shade:[4200,260],tap:[900,.5]},{notes:[38,41,43,45,48],modes:[[1,.9,5],[1.41,.5,4.6],[2.26,.7,4.2],[3.18,.6,3.6],[4.37,.5,3],[6.1,.3,2.2],[8.3,.14,1.4]],attack:.01,bloom:.55,sway:[1.6,.3,3.5],sag:-70,shade:null,tap:[260,2]}],iB=class{ctx;white;onStrike=null;out;ringing=rB.map(()=>null);bowed=null;constructor(e,t,n){this.ctx=e,this.white=n,this.out=e.createGain(),this.out.gain.value=J.touch.metal.level,this.out.connect(t)}strike(e,t,n){let r=rB[e],i=this.ctx,a=i.currentTime;this.stop(this.ringing[e],.012);let o=n?1:J.touch.metal.dull,{ring:s,sum:c}=this.make(e,a,n,!1),l=this.pitch(r,t);r.modes.forEach(([e,t,i],u)=>{let d=this.gain(0,c),f=r.attack+(n?r.bloom*u/r.modes.length:0);d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(t,a+f),d.gain.exponentialRampToValueAtTime(1e-4,a+f+i*o);let p=this.tone(l*e,d,s,a,a+f+i*o+.02);r.sag&&n&&(p.detune.setValueAtTime(r.sag,a),p.detune.setTargetAtTime(0,a,.35))});let[u,d]=r.tap,f=i.createBufferSource();f.buffer=this.white;let p=this.filter(`bandpass`,n?u:u*.4,1.2,this.gainAt(d,a,.03,c));f.connect(p),f.start(a,Math.random()*5,.05),s.src.push(f),this.ringing[e]=s,this.onStrike?.({piece:e,kind:n?`full`:`dull`,hz:l,t:a})}hold(e,t){this.release();let n=rB[e],r=this.ctx.currentTime,{ring:i,sum:a}=this.make(e,r,!0,!0),o=this.pitch(n,t);for(let[e,t]of n.modes.slice(0,4))for(let n of[1,1.003]){let s=this.gain(0,a);s.gain.setTargetAtTime(t*J.touch.metal.bow/2,r,.25),this.tone(o*e*n,s,i,r)}return this.bowed=i,this.onStrike?.({piece:e,kind:`bow`,hz:o,t:r}),!0}release(){this.stop(this.bowed,.16),this.bowed=null}pitch(e,t){return nB(e.notes[Math.min(e.notes.length-1,Math.max(0,Math.floor(t*e.notes.length)))])}make(e,t,n,r){let i=rB[e],a=this.gain(J.touch.metal.levels[e]*(n?1:J.touch.metal.dullLevel),this.out),o={out:a,src:[]},s=a;if(!n)s=this.filter(`lowpass`,1500,.5,s);else if(i.shade){let[e,n]=i.shade,a=this.filter(`lowpass`,r?n*2.5:e,.5,s);r||a.frequency.setTargetAtTime(n,t,.3),s=a}let[c,l,u]=i.sway;if(n&&l){let e=r?l*.5:l,n=this.gain(1-e/2,s);r||n.gain.linearRampToValueAtTime(1,t+u);let i=this.gain(e/2,n.gain);r||(i.gain.setValueAtTime(e/2,t),i.gain.linearRampToValueAtTime(0,t+u));let a=this.ctx.createOscillator();a.frequency.value=c,a.connect(i),a.start(t),r||a.stop(t+u+.1),o.src.push(a),s=n}return{ring:o,sum:s}}stop(e,t){if(!e)return;let n=this.ctx.currentTime;e.out.gain.setTargetAtTime(0,n,t);for(let r of e.src)r.stop(n+t*8)}gain(e,t){let n=this.ctx.createGain();return n.gain.value=e,n.connect(t),n}gainAt(e,t,n,r){let i=this.gain(0,r);return i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(e,t+.001),i.gain.exponentialRampToValueAtTime(1e-4,t+n),i}filter(e,t,n,r){let i=this.ctx.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i.connect(r),i}tone(e,t,n,r,i){let a=this.ctx.createOscillator();return a.frequency.value=Math.min(e,15e3),a.connect(t),a.start(r),i&&a.stop(i),n.src.push(a),a}},aB=[[36.71,.5],[37.04,.42],[73.5,.34],[110.3,.2],[147,.13],[220.4,.07]],oB=[[587.33,.5],[588.1,.5],[880,.28],[881.3,.28]],sB=25,cB=700,lB=1500,uB=class{ctx;music;metal;n;voices;hall;gone=!1;wait=0;t=0;timer=0;clock={at:-1,moved:0,tried:0,stuck:0,restarts:0};constructor(e){this.ctx=e??this.open(),this.n=this.build();let{under:t,send:n,place:r,master:i}=this.n;this.voices=this.ctx.createGain(),this.voices.gain.value=J.music.level,this.voices.connect(t),this.hall=this.ctx.createGain(),this.hall.connect(n),this.music=new a2(this.ctx,{dry:this.voices,room:this.hall,place:r,deep:i},this.n.white),this.metal=new iB(this.ctx,r,this.n.white),e||(this.timer=window.setInterval(()=>this.music.tick(),sB))}open(){let e=navigator;try{e.audioSession&&(e.audioSession.type=`playback`)}catch{}let t=new AudioContext({latencyHint:J.audioLatency});t.resume();let n=()=>{document.visibilityState===`visible`&&(this.clock.stuck>cB&&t.state===`running`?this.restart(t):t.resume().catch(()=>{}))};document.addEventListener(`visibilitychange`,()=>{this.clock.moved=this.clock.tried=performance.now(),this.clock.stuck=0,document.visibilityState===`hidden`?t.suspend().catch(()=>{}):n()}),document.addEventListener(`pointerdown`,n),document.addEventListener(`touchend`,n),window.setInterval(()=>this.watch(t),250);let r=!1;return t.addEventListener(`statechange`,()=>{t.state===`running`?r&&(r=!1,this.music.restart()):r=!0}),t}watch(e){let t=this.clock,n=performance.now();document.visibilityState!==`visible`||e.state===`closed`||e.currentTime!==t.at?(t.at=e.currentTime,t.moved=n,t.stuck=0):(t.stuck=n-t.moved,t.stuck<cB||n-t.tried<lB||this.restart(e))}restart(e){this.clock.tried=performance.now(),this.clock.restarts++,e.state===`running`&&e.suspend().catch(()=>{}),e.resume().catch(()=>{})}get health(){let{stuck:e,restarts:t}=this.clock;return`звук ${this.ctx.state}${e>cB?`, часы стоят ${(e/1e3).toFixed(0)} с`:``}${t?`, перезапусков ${t}`:``}`}close(){clearInterval(this.timer),this.ctx.close()}build(){let e=this.ctx,t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=(t,n,r,i)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.connect(i),a},r=(t,n,r)=>{let i=e.createOscillator();return i.type=t,i.frequency.value=n,i.connect(r),i.start(),i},i=e.sampleRate*6,a=e.createBuffer(1,i,e.sampleRate),o=e.createBuffer(1,i,e.sampleRate),s=a.getChannelData(0),c=o.getChannelData(0),l=0;for(let e=0;e<i;e++)s[e]=Math.random()*2-1,l=l*.985+s[e]*.09,c[e]=l;let u=4e3;for(let e of[s,c])for(let t=0;t<u;t++)e[i-u+t]=e[i-u+t]*(1-t/u)+e[t]*(t/u);let d=(t,n)=>{let r=e.createBufferSource();r.buffer=t,r.loop=!0,r.loopStart=u/e.sampleRate,r.connect(n),r.start(0,Math.random()*5)},f=e.createDynamicsCompressor();f.threshold.value=-12,f.ratio.value=8;let p=t(J.music.headroom,e.destination);f.connect(p);let m=t(0,f);m.gain.setTargetAtTime(.9,e.currentTime+.1,1.2);let h=n(`lowpass`,18e3,.5,m),g=t(1,h),_=e.createBuffer(2,e.sampleRate*3.2,e.sampleRate);for(let e=0;e<2;e++){let t=_.getChannelData(e),n=0;for(let e=0;e<t.length;e++){let r=e/t.length;n+=(Math.random()*2-1-n)*C0(.5,.06,r),t[e]=n*(1-r)**2.6}}let v=e.createConvolver();v.buffer=_;let y=t(.5,v);v.connect(h),g.connect(y);let b=e.createStereoPanner();b.connect(g);let x=t(.05,g);d(o,n(`bandpass`,420,.4,x));let S=t(0,b),C=n(`lowpass`,120,.7,S),w=aB.map(([e,n])=>r(`sine`,e,t(n,C))),T=t(0,S),E=t(0,b);for(let[e,n]of oB)r(`sine`,e,t(n,E));d(o,n(`bandpass`,170,1.6,T));let D=e.createStereoPanner();D.connect(m);let O=t(0,D),k=n(`lowpass`,150,2.5,O),A=r(`sawtooth`,37,k),j=r(`sawtooth`,55.6,t(.5,k)),M=t(0,D),N=n(`bandpass`,240,6,M);return d(o,N),{master:m,under:h,world:g,send:y,place:b,air:x,humGain:S,humTone:C,humOsc:w,breath:T,bell:E,around:D,mass:O,massTone:k,m1:A,m2:j,scrape:M,scrapeTone:N,white:a,limit:f,out:p}}update(e,t){this.music.update(e.music,t);let n=this.music.override?.stage;if(n&&(e={...e,under:+(n===`under`),mass:-1}),this.t+=t,this.wait-=t,this.wait>0)return;this.wait=.06;let r=this.n,i=this.t,a=this.ctx.currentTime,o=(e,t,n=.12)=>e.setTargetAtTime(t,a,n);o(r.place.pan,Y(e.pan,-1,1)*.92,.07);let s=.85+.15*Math.sin(i*.7)*Math.sin(i*.31+1),c=e.facing*e.facing;o(r.humGain.gain,e.hum*C0(.16,.62,e.facing)*s,e.hum?.25:.05),o(r.humTone.frequency,C0(95,620,c),.2);for(let t of r.humOsc)o(t.detune,e.lift*100,.7);o(r.breath.gain,C0(1.5,.12,c)*e.noise,e.noise?.2:J.music.noiseFade),o(r.bell.gain,.05*e.hum*e.facing**3*e.noise,e.noise?.2:J.music.noiseFade),o(r.air.gain,.05*e.noise,e.noise?.5:J.music.noiseFade),o(r.under.frequency,18e3*(260/18e3)**e.under,.35),o(r.world.gain,1-e.under*.72,.4);let l=this.music.stage===`finale`||this.music.stage===`leave`?J.music.finale:1;this.gone||o(this.voices.gain,J.music.level*l*(1-e.under*.72),.4);let u=e.mass>=0,d=Y(e.mass,0,1);o(r.around.pan,Math.sin(-1.4+d*4.1)*.95,.15);let f=Math.sin(Math.PI*Y(d*.94+.06,0,1))**.7;o(r.mass.gain,u?.12+.44*f:0,u?.4:.25),o(r.massTone.frequency,90+260*f,.3),o(r.m1.frequency,37-5*d+Math.sin(i*2.1)*.7,.2),o(r.m2.frequency,55.6-8*d,.2);let p=Math.max(0,Math.sin(i*2.7)*Math.sin(i*1.13+.6));o(r.scrape.gain,u?f*p*2.4:0,.12),o(r.scrapeTone.frequency,170+210*p+90*d,.15)}burst(e,t,n,r,i,a=0){let o=this.ctx,s=o.currentTime,c=o.createBufferSource();c.buffer=this.n.white;let l=o.createBiquadFilter();l.type=`bandpass`,l.Q.value=n,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+i);let u=o.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.exponentialRampToValueAtTime(r,s+i*.15),u.gain.exponentialRampToValueAtTime(1e-4,s+i);let d=o.createStereoPanner();d.pan.value=Y(a,-1,1),c.connect(l).connect(u).connect(d).connect(this.n.world),c.start(s,Math.random()*3,i+.1)}thud(e,t,n){let r=this.ctx,i=r.currentTime,a=r.createOscillator(),o=r.createGain();a.frequency.setValueAtTime(e*1.6,i),a.frequency.exponentialRampToValueAtTime(e,i+.25),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(t,i+.03),o.gain.exponentialRampToValueAtTime(1e-4,i+n),a.connect(o).connect(this.n.world),a.start(i),a.stop(i+n+.1)}power(){this.burst(1800,700,2,.12,.05),this.thud(54,.35,1.6)}tick(){this.burst(3200,2400,4,.03,.03)}click(){this.burst(4200,3600,5,.045,.025)}delay(){let e=this.ctx;return{base:(e.baseLatency??0)*1e3,out:(e.outputLatency??0)*1e3}}drain(e){this.burst(2600,160,2.5,.34,2.8,e)}fill(){this.thud(47,.5,3),this.burst(180,900,3,.16,2.6)}farewell(){this.gone=!0;for(let e of[this.voices,this.hall])e.gain.cancelScheduledValues(this.ctx.currentTime),e.gain.setTargetAtTime(0,this.ctx.currentTime,J.music.farewell)}pop(){this.thud(38,.55,2.4)}meter=null;overloads=0;output(){this.meter||(this.meter=this.ctx.createAnalyser(),this.meter.fftSize=8192,this.n.out.connect(this.meter));let e=new Float32Array(8192);this.meter.getFloatTimeDomainData(e);let t=0,n=0;for(let r of e)t+=r*r,n=Math.max(n,Math.abs(r));return n>=.98&&this.overloads++,{rms:Math.sqrt(t/e.length),peak:n,squeeze:this.n.limit.reduction}}level(){return this.output().rms}},dB=.8,fB=1.2,pB=2200,mB=40,hB=`
attribute vec2 spot;
uniform vec2 poke, mid, field;
uniform float age, force, side;
varying float vWave;
void main() {
  vec2 q = spot;
${pv}
  vec2 at = (mid + vec2(q.x, -q.y) * side) / field * 2.0 - 1.0;
  gl_Position = vec4(at.x, -at.y, 0.0, 1.0);
}`,gB=`
precision highp float;
varying float vWave;
uniform float time, px;
${fv}
void main() {
  gl_FragColor = vec4(vec3(0.043, 0.039, 0.039) + grain(time, px) * 0.014 + max(vWave, 0.0) * 0.16, 1.0);
}`,_B=null;function vB(){if(_B)return;let e=document.createElement(`canvas`);e.className=`wave`;let t=e.getContext(`webgl`,{antialias:!0});if(!t)return;let n=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,hB],[t.FRAGMENT_SHADER,gB]]){let i=t.createShader(e);t.shaderSource(i,r),t.compileShader(i),t.attachShader(n,i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return;t.useProgram(n);let r=[],i=e=>e/mB-.5;for(let e=0;e<mB;e++)for(let t=0;t<mB;t++)r.push(i(e),i(t),i(e+1),i(t),i(e),i(t+1),i(e+1),i(t),i(e+1),i(t+1),i(e),i(t+1));t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(r),t.STATIC_DRAW);let a=t.getAttribLocation(n,`spot`);t.enableVertexAttribArray(a),t.vertexAttribPointer(a,2,t.FLOAT,!1,0,0);let[o,s,c,l,u,d,f,p]=[`poke`,`mid`,`field`,`age`,`force`,`side`,`time`,`px`].map(e=>t.getUniformLocation(n,e));_B={canvas:e,gl:t,draw:n=>{let i=Math.min(devicePixelRatio,J.maxPixelRatio),[a,m]=[Math.round(innerWidth*i),Math.round(innerHeight*i)];(e.width!==a||e.height!==m)&&([e.width,e.height]=[a,m]),t.viewport(0,0,a,m),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(o,n.poke[0],n.poke[1]),t.uniform2f(s,n.x,n.y),t.uniform2f(c,innerWidth,innerHeight),t.uniform1f(l,n.age),t.uniform1f(u,n.force),t.uniform1f(d,n.side),t.uniform1f(f,n.age),t.uniform1f(p,i),t.drawArrays(t.TRIANGLES,0,r.length/2)}}}function yB(){let e=0,t=J.square.push*Math.E*7;return n=>{for(let r=0;r<3;r++)t+=(-49*e-14*t)*(n/3),e+=n/3*t;return e}}var bB=()=>{};function xB(e,t){bB(),vB();let n=_B;if(!n)return;let r=yB(),i=0,a=performance.now(),o=0,s=a=>{i+=a;let o=e.getBoundingClientRect(),s=o.width*(1-r(a));n.draw({x:o.left+o.width/2,y:o.top+o.height/2,side:s,age:i,poke:t,force:1-w0(i,dB*.6,dB*1.5)})},c=e=>{s(Math.min(Math.max(e-a,0)/1e3,.05)),a=e,i<dB*1.5?o=requestAnimationFrame(c):bB()};bB=()=>{cancelAnimationFrame(o),n.canvas.remove(),e.style.visibility=``,bB=()=>{}},s(0),document.body.append(n.canvas),e.style.visibility=`hidden`,o=requestAnimationFrame(c)}function SB(e,t,n){let r=e?.width||2,i=e?e.left+r/2:innerWidth/2,a=e?e.top+r/2:innerHeight/2,o=e?dB:0;bB(),vB();let s=_B;_B=null;let c=document.createElement(`div`);c.className=`grow`,document.body.append(s?s.canvas:c);let l=0,u=e?yB():()=>0,d=0,f=performance.now(),p=()=>{let n=Y((d-o)/fB,0,1),u=n<.5?4*n**3:1-(2-2*n)**3/2,f=C0(r*(1-l),Math.max(innerWidth,innerHeight)*1.4,u),p=C0(i,innerWidth/2,u),m=C0(a,innerHeight/2,u);s?s.draw({x:p,y:m,side:f,age:d,poke:t,force:e?1-w0(n,.4,1):0}):Object.assign(c.style,{left:`${p-f/2}px`,top:`${m-f/2}px`,width:`${f}px`,height:`${f}px`})},m=e=>{let t=Math.min(Math.max(e-f,0)/1e3,.05);f=e,d+=t,l=u(t),d<o+fB?(p(),requestAnimationFrame(m)):h()},h=()=>{if(c.removeAttribute(`style`),c.classList.add(`full`),document.body.append(c),s?.canvas.remove(),s?.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),!n())return c.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>{c.animate([{opacity:1},{opacity:0}],{duration:pB,easing:`ease-in-out`,fill:`forwards`}).onfinish=()=>c.remove()}))};p(),requestAnimationFrame(m)}function CB(){if(`vibrate`in navigator||!(`switch`in HTMLInputElement.prototype)||!navigator.maxTouchPoints)return null;let e=document.createElement(`input`);return e.type=`checkbox`,e.setAttribute(`switch`,``),e.tabIndex=-1,e}var wB=class{enabled=J.haptics.on;pads=[];constructor(e){let t=document.getElementById(`pads`);for(let n=0;n<e;n++){let e=CB();if(!e)return;e.hidden=!0,t.append(e),this.pads.push(e)}}get on(){return this.enabled}set on(e){this.enabled=e,e||this.pads.forEach((e,t)=>this.place(t,null))}get follows(){return this.enabled&&this.pads.length>0}tap(e){this.enabled&&`vibrate`in navigator&&navigator.vibrate(J.haptics.ms[e])}place(e,t){let n=this.pads[e];if(n.hidden=!t,!t)return;let r=t.map(e=>e[0]),i=t.map(e=>e[1]),a=Math.min(...r),o=Math.min(...i);n.style.width=`${Math.max(...r)-a}px`,n.style.height=`${Math.max(...i)-o}px`,n.style.transform=`translate(${a}px, ${o}px)`,n.style.clipPath=`polygon(${t.map(e=>`${(e[0]-a).toFixed(1)}px ${(e[1]-o).toFixed(1)}px`).join(`,`)})`}},TB=class{to;late;fingers=new Map;constructor(e,t,n){this.to=e,this.late=n;let r=document.getElementById(`pads`);addEventListener(`pointerdown`,e=>{let n=e.target;if(e.button!==0||n!==t&&!r.contains(n))return;let i={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,at:performance.now(),held:!1};this.fingers.set(e.pointerId,i),this.late||(i.piece=this.to.press(i.x,i.y))}),addEventListener(`pointermove`,e=>{let t=this.fingers.get(e.pointerId);t&&(t.x=e.clientX,t.y=e.clientY,t.piece===void 0&&Math.hypot(t.x-t.x0,t.y-t.y0)>J.touch.slop&&this.fingers.delete(e.pointerId))}),addEventListener(`pointerup`,e=>{let t=this.fingers.get(e.pointerId);t&&t.piece===void 0&&(t.piece=this.to.press(t.x,t.y)),this.drop(e.pointerId)}),addEventListener(`pointercancel`,e=>this.drop(e.pointerId)),addEventListener(`blur`,()=>this.clear()),document.addEventListener(`visibilitychange`,()=>this.clear())}get active(){return this.fingers.size>0}clear(){for(let e of[...this.fingers.keys()])this.drop(e)}drop(e){let t=this.fingers.get(e);this.fingers.delete(e),t&&t.piece!==void 0&&t.piece>=0&&this.to.lift(t.piece,t.held)}update(){let e=performance.now();for(let t of this.fingers.values()){let n=e-t.at>J.touch.holdAfter*1e3;n&&t.piece===void 0&&(t.piece=this.to.press(t.x,t.y)),t.piece===void 0||t.piece<0||(this.to.under(t.piece,t.x,t.y)?n&&!t.held&&(t.held=this.to.linger(t.piece,t.x,t.y)):(this.to.lift(t.piece,t.held),t.piece=-1,t.held=!1))}}},EB=7,eV={after:5,time:1.8,early:3},tV=1.4,nV={after:.4,between:.4,call:1,fresh:3};function rV(e,t){let[n,r]=[0,1].map(()=>document.createElement(`span`));return r.className=`rest`,r.textContent=t,e.append(n,r),{done:n,rest:r,text:t}}var iV=`http://www.w3.org/2000/svg`;function aV(e,t,n){let r=document.createElementNS(iV,`svg`);r.setAttribute(`viewBox`,e),r.setAttribute(`role`,`img`),r.setAttribute(`aria-label`,t);for(let[e,t]of n){let n=document.createElementNS(iV,`path`);n.setAttribute(`d`,e),n.setAttribute(`fill`,t),r.append(n)}return r}var oV=class{el=document.getElementById(`prize`);typing=0;shown=0;rise=0;button=null;hint;square;mark=Object.assign(document.createElement(`i`),{className:`mark`});call;caption=[];under=[];stage=`part`;nameT=0;lift=null;waited=0;breath=0;called=!1;tick=()=>{};show(e,t,n,r){let i=X.prize,a=e=>Object.assign(document.createElement(`p`),{textContent:e}),[o,s,c,l]=e,u=aV(`0 0 320 300`,i.picture,[[`M222 6 L227 8 L104 296 L99 294 Z`,`#141312`],[`M206 28 L262 134 L122 122 Z`,o],[`M88 146 L248 132 L253 190 L93 204 Z`,s],[`M62 98 L84 92 L134 254 L112 260 Z`,c],[`M134 262 A52 52 0 0 1 234 234 Z`,l]]);u.classList.add(`picture`);let d=aV(`0 0 10 10`,i.square,[[`M0 0H10V10H0Z`,`#0b0a0a`]]);d.classList.add(`square`);let f=document.createElement(`div`);f.className=`touch`,f.setAttribute(`role`,`button`),f.setAttribute(`aria-label`,`${i.square}. ${i.touch}`),f.tabIndex=0,f.append(d);let p=Object.assign(document.createElement(`span`),{className:`hint`});p.setAttribute(`aria-hidden`,`true`);let m=document.createElement(`span`);p.append(m),f.append(p);let h=CB();h&&f.append(h),f.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&f.click()}),f.addEventListener(`click`,e=>{if(!this.button)return;let r=d.getBoundingClientRect(),i=e=>Y(e,-.5,.5),a=e.clientX||e.clientY?[i((e.clientX-r.left)/r.width-.5),i(.5-(e.clientY-r.top)/r.height)]:[0,0];t(a),this.stage===`open`?(this.stop(),this.el.classList.add(`still`),setTimeout(()=>this.el.classList.add(`deaf`),400),n(r,a),this.fade(),d.style.visibility=p.style.visibility=`hidden`):(xB(d,a),this.stage===`part`&&!this.lift&&!this.whole()&&this.raise(),this.shown=Math.max(this.shown,nV.fresh))}),this.stop(),this.square=d,this.button=f,this.hint=p,this.tick=r,this.call=rV(m,i.touch),this.under=i.pixel.map(()=>document.createElement(`p`)),this.caption=this.under.map((e,t)=>rV(e,i.pixel[t])),this.stage=`part`,this.lift=null,this.called=!1,this.waited=this.breath=this.shown=this.rise=this.nameT=0;let g=Object.assign(document.createElement(`h2`),{textContent:i.title}),_=sv&&!cv?i.home.map(e=>Object.assign(a(e),{className:`home`})):[];this.el.replaceChildren(u,g,...i.text.map(a),this.mark,f,...this.under,..._),this.el.hidden=!1,this.el.scrollTop=0,this.el.offsetHeight,this.el.classList.add(`on`)}fade(){if(!this.call.done.textContent)return;let e=this.hint.getBoundingClientRect(),t=this.hint.cloneNode(!0);t.className=`hint-gone`,Object.assign(t.style,{visibility:`visible`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`}),document.body.append(t),t.animate([{opacity:1},{opacity:0}],{duration:300,fill:`forwards`}).onfinish=()=>t.remove()}hush(){clearInterval(this.typing),this.fade(),this.call.done.textContent=``,this.call.rest.textContent=this.call.text,this.called=!1,this.waited=0}type({done:e,rest:t,text:n},r=()=>{}){let i=0;clearInterval(this.typing),this.typing=window.setInterval(()=>{i++,e.textContent=n.slice(0,i),t.textContent=n.slice(i),i%2&&n[i-1]!==` `&&this.tick(),i<n.length||(clearInterval(this.typing),r())},33)}whole(){let e=this.el.getBoundingClientRect(),t=this.square.getBoundingClientRect(),n=Math.min(e.bottom,t.bottom)-Math.max(e.top,t.top);return this.under[this.under.length-1].getBoundingClientRect().bottom<=e.bottom+1&&n>=Math.min(t.height*.9,e.height*.6)}raise(){this.hush();let{el:e}=this,t=e.getBoundingClientRect(),n=this.mark.getBoundingClientRect().top-t.top+parseFloat(getComputedStyle(this.button).marginTop),r=this.under[this.under.length-1].getBoundingClientRect().bottom-t.top,i=Math.max((n+r-t.height)/2,r+24-t.height);this.lift={t:0,from:e.scrollTop,to:Y(e.scrollTop+i,0,e.scrollHeight-e.clientHeight)};let a=()=>this.lift=null;for(let t of[`touchmove`,`wheel`])e.addEventListener(t,a,{once:!0,passive:!0})}update(e,t){if(!this.button)return;let{lift:n}=this;n&&(n.t=Math.min(1,n.t+e/tV),this.el.scrollTop=n.from+(n.to-n.from)*w0(n.t,0,1),n.t===1&&(this.lift=null)),this.peek(e),this.name(e);let r=this.waited>=EB&&this.stage!==`name`&&!this.lift;r&&!this.called&&(this.called=!0,this.type(this.call)),this.breath+=((r?J.square.breathStrong:0)-this.breath)*(1-Math.exp(-e*(r?1.5:5))),this.square.style.transform=this.breath>1e-4?`scale(${1+this.breath*Math.sin(t*Math.PI*2)})`:``}name(e){if(this.stage!==`part`||this.lift||this.shown<nV.fresh||(this.nameT=this.whole()?this.nameT+e:0,this.nameT<nV.after))return;this.stage=`name`,this.hush();let t=e=>this.type(this.caption[e],()=>{e+1<this.caption.length?this.typing=window.setTimeout(()=>t(e+1),nV.between*1e3):(this.stage=`open`,this.waited=EB-nV.call)});t(0)}peek(e){let{button:t,hint:n}=this;if(!t)return;this.shown+=e;let r=t.offsetHeight,i=getComputedStyle(t),a=r+parseFloat(i.bottom)+parseFloat(getComputedStyle(this.el).paddingBottom),o=this.el.getBoundingClientRect().bottom-this.mark.getBoundingClientRect().top-parseFloat(i.marginTop);!this.rise&&this.shown>eV.after&&o<a&&(this.rise=.001),this.rise&&this.rise<1&&(this.rise=Math.min(1,this.rise+e/eV.time),this.rise===1&&(this.waited=Math.max(this.waited,EB-eV.early)));let s=Math.max(o,a*w0(this.rise,0,1));t.style.transform=this.rise<1?`translateY(${Math.max(o,a)-s}px)`:``,t.style.setProperty(`--out`,String(Y(s/a,0,1))),n.style.height=`${Y(s,0,r)}px`,s>=a&&(this.waited+=e)}stop(){this.button=null,clearInterval(this.typing)}hide(){this.stop(),this.el.classList.remove(`on`,`still`,`deaf`),this.el.hidden=!0}};function sV(e,t,n){let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i>0&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4),[(a*60+360)%360,r?i/r:0,r]}function cV(e,t,n){let r=r=>{let i=(r+e/60)%6;return n-n*t*Math.max(0,Math.min(i,4-i,1))};return[r(5),r(3),r(1)]}function lV(e,[t,n]){return t<=n?e>=t&&e<=n:e>=t||e<=n}function uV([e,t,n]){let[r,i,a]=sV(e,t,n);return cV(r,Y(i*1.3,.66,.9),Y(a*1.2,.5,.88))}var dV=class{fraction=0;color=[.5,.5,.5];center=[0,0,0];luma=.5;detail=.1;average=[.5,.5,.5];usual=.4;closed=!1;target=-1;wait=0;closedFor=0;openFor=0;half=fV(128);small=fV(J.color.size);update(e,t,n){if(this.wait-=n,this.wait>0)return!1;let r=1/J.color.sampleHz;return this.wait=Math.max(this.wait+r,0),this.whole(e,r),this.middle(e,t),!0}read(e,t,n,r,i){let a=J.color.size;return this.half.drawImage(e.image,t,n,r,i,0,0,128,128),this.small.drawImage(this.half.canvas,0,0,128,128,0,0,a,a),this.small.getImageData(0,0,a,a).data}whole(e,t){let n=J.color.size,r=this.read(e,0,0,e.width,e.height),i=[0,0,0],a=new Float32Array(n*n);for(let e=0;e<n*n;e++){let t=r[e*4]/255,n=r[e*4+1]/255,o=r[e*4+2]/255;i[0]+=t,i[1]+=n,i[2]+=o,a[e]=t*.299+n*.587+o*.114}this.average=[i[0]/(n*n),i[1]/(n*n),i[2]/(n*n)],this.luma=a.reduce((e,t)=>e+t,0)/(n*n);let o=0;for(let e=1;e<n-1;e++)for(let t=1;t<n-1;t++){let r=e*n+t;o+=Math.abs(a[r]-(a[r-1]+a[r+1]+a[r-n]+a[r+n])/4)}this.detail=o/((n-2)*(n-2));let s=J.dark,c=this.closed?1.35:1,[l,u,d]=this.average,f=l>1.5*u&&l>1.5*d,p=this.luma<Math.min(s.luma,this.usual*s.lumaOfUsual)*c,m=this.detail<s.detail*c&&(f||this.luma<Math.min(s.wallLuma,this.usual*.6));p||m?(this.closedFor+=t,this.openFor=0):(this.openFor+=t,this.closedFor=0,this.closed||(this.usual+=(this.luma-this.usual)*.05)),this.closedFor>=s.closeAfter&&(this.closed=!0),this.openFor>=s.openAfter&&(this.closed=!1)}middle(e,t){let n=ov(e.width,e.height,t),r=Math.min(n.w,n.h)*J.color.region,i=this.read(e,n.x+(n.w-r)/2,n.y+(n.h-r)/2,r,r),a=J.color.ranges[this.target],o=[0,0,0],s=[0,0,0],c=0,l=i.length/4;for(let e=0;e<i.length;e+=4){let t=i[e]/255,n=i[e+1]/255,r=i[e+2]/255;if(o[0]+=t,o[1]+=n,o[2]+=r,!a)continue;let[l,u,d]=sV(t,n,r);u>=a.sat&&d>=a.val&&lV(l,a.hue)&&(c++,s[0]+=t,s[1]+=n,s[2]+=r)}this.center=sV(o[0]/l,o[1]/l,o[2]/l),this.fraction=c/l,c&&(this.color=[s[0]/c,s[1]/c,s[2]/c])}};function fV(e){let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.imageSmoothingQuality=`high`,n}var pV=class{mesh;u={map:{value:null},crop:{value:new fr(0,0,1,1)},aspect:{value:1},time:{value:0},px:{value:2},spot:{value:new W},spotSize:{value:.3},haze:{value:0},drain:{value:0},drainPull:{value:0},drainDir:{value:new W(0,1)},hue:{value:new W(0,1)},cool:{value:0},grit:{value:0},taps:{value:[0,1,2].map(()=>new G(0,0,1))},force:{value:J.touch.ripple.force}};turn=0;constructor(){let e=new vd({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:dv,fragmentShader:`
precision highp float;
varying vec2 vUv;
uniform sampler2D map;
uniform vec4 crop;
uniform vec2 spot, hue, drainDir;
uniform vec3 taps[3];
uniform float force;
uniform float aspect, time, px, spotSize, haze, drain, drainPull, cool, grit;
${fv}
vec3 eye(vec2 p) { return texture2D(map, crop.xy + clamp(p, 0.001, 0.999) * crop.zw).rgb; }
float inHue(vec3 c) {
  float mx = max(c.r, max(c.g, c.b)), d = mx - min(c.r, min(c.g, c.b));
  if (d < 0.02) return 0.0;
  float h = mx == c.r ? (c.g - c.b) / d : mx == c.g ? (c.b - c.r) / d + 2.0 : (c.r - c.g) / d + 4.0;
  h = fract(h / 6.0);
  float mid = hue.x, half_ = hue.y;
  float dist = abs(fract(h - mid + 0.5) - 0.5);
  return (1.0 - smoothstep(half_, half_ + 0.045, dist)) * smoothstep(0.1, 0.25, d / mx);
}
void main() {
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 uv = vUv;
  if (haze > 0.001) {
    vec2 d = (p - spot) / spotSize;
    float m = haze * exp(-dot(d, d) * 1.6);
    vec2 n = vec2(fbm(p * 9.0 + vec2(0.0, -time * 0.35)), fbm(p * 9.0 + vec2(31.0, -time * 0.3))) - 0.5;
    uv += n * m * 0.045 / vec2(aspect, 1.0);
  }
  for (int i = 0; i < 3; i++) {
    float age = taps[i].z;
    if (age >= 1.0) continue;
    vec2 d = p - taps[i].xy;
    float len = length(d);
    float w = (len - age * 0.3) / 0.045;
    uv += d / max(len, 0.001) * sin(w * 2.2) * exp(-w * w) * (1.0 - age) * (1.0 - age) * force / vec2(aspect, 1.0);
  }
  vec3 c = eye(uv);
  if (drain > 0.001) {
    float reach = smoothstep(0.0, 0.35, drain * 1.5 - length(p));
    float own = inHue(c);
    float grey = luma(c);
    vec3 rest = mix(c, vec3(grey), own * reach);
    vec3 flow = vec3(0.0);
    for (int i = 1; i <= 7; i++) {
      float k = (float(i) - hash(gl_FragCoord.xy + float(i) * 7.0 + fract(time) * 91.0)) / 7.0;
      vec2 o = drainDir * k * drainPull * 0.5;
      o += (fbm(p * 7.0 + k * 3.0) - 0.5) * 0.05 * k;
      vec3 s = eye(uv - o / vec2(aspect, 1.0));
      flow += (s - luma(s)) * inHue(s) * (1.0 - k * 0.7);
    }
    c = rest + flow * 0.2 * reach * (1.0 - smoothstep(0.35, 1.0, drainPull));
  }
  float g = luma(c);
  c = mix(c, vec3(g) * vec3(0.88, 0.99, 1.08), cool * 0.5);
  c = mix(c, c * vec3(0.9, 0.98, 1.06), cool);
  c = (c - 0.5) * (1.0 - cool * 0.08) + 0.5;
  float shade = smoothstep(0.42, 0.0, vUv.y) * 0.62 + smoothstep(0.84, 1.0, vUv.y) * 0.5;
  c *= 1.0 - shade;
  c *= 1.0 - 0.22 * smoothstep(0.25, 0.75, length(p));
  c += grain(time, px) * (0.035 + grit * 0.075);
  gl_FragColor = vec4(c, 1.0);
}`});this.mesh=new ic(new od(2,2),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0}ripple(e,t){this.u.taps.value[this.turn++%3].set((e-.5)*this.u.aspect.value,.5-t,.04)}age(e){for(let t of this.u.taps.value)t.z=Math.min(1,t.z+e/J.touch.ripple.time)}fit(e,t){let n=ov(e.width,e.height,t);return this.u.crop.value.set(n.x/e.width,n.y/e.height,n.w/e.width,n.h/e.height),this.u.aspect.value=t,this.u.map.value=e.texture,n.h/e.height}setHue([e,t]){let n=(t-e+360)%360;this.u.hue.value.set(((e+n/2)%360+360)/360%1,n/720)}},mV=class{seen=[];offer(e,t,n=!1){let r=J.calibration;if(!n&&t>r.maxSpeed)return;let i=iv(e);this.seen.every(e=>E0(e.angleTo(i))>=r.stepDeg)&&this.seen.push(i)}coverage(e,t){return this.seen.filter(n=>Math.abs(av(nv(n)-e))<t).length}clear(){this.seen.length=0}},hV={stencilWrite:!0,stencilRef:1,stencilFunc:514,stencilFail:Ct,stencilZFail:Ct,stencilZPass:Ct},gV={stencilWrite:!0,stencilRef:1,stencilFunc:519,stencilZPass:7681},_V=`
uniform vec2 poke;
uniform float age, force;
varying vec2 vPos;
varying float vWave;
void main() {
  vec3 q = position;
${pv}
  vPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
}`,vV=class{group=new bi;dir=new G;open=0;size=1;alpha=0;breath=0;world=0;lock=0;field=!0;core=J.square.core;box=new W(1,1);cut;ground;lid;home=new Sn;ray=new fs;v=new G;bend=0;speed=0;u={open:{value:0},alpha:{value:0},time:{value:0},px:{value:2},poke:{value:new W},age:{value:9},force:{value:0}};constructor(){let e=new od(1,1,40,40),t={transparent:!0,depthTest:!1,depthWrite:!1,uniforms:this.u,vertexShader:_V};this.cut=new ic(e,new vd({...t,...gV,colorWrite:!1,fragmentShader:`void main() { gl_FragColor = vec4(0.0); }`})),this.cut.renderOrder=20;let n=n=>new ic(e,new vd({...t,fragmentShader:`
precision highp float;
varying vec2 vPos;
varying float vWave;
uniform vec2 poke;
uniform float open, alpha, time, px;
${fv}
void main() {
  float lit = ${n};
  vec3 black = vec3(0.012) + grain(time, px) * 0.014 + max(vWave, 0.0) * 0.16;
  vec3 pale = vec3(0.945, 0.925, 0.88) - abs(vWave) * 0.08;
  gl_FragColor = vec4(mix(black, pale, lit), alpha);
}`}));this.ground=n(`smoothstep(0.0, 0.45, open * 1.9 - length(vPos - poke))`),this.ground.renderOrder=21,this.lid=n(`0.0`),this.lid.renderOrder=50,this.group.add(this.cut,this.ground,this.lid),this.group.visible=!1}place(e,t){tv(e,t,this.dir),this.group.position.copy(this.dir),this.group.lookAt(0,0,0),this.home.copy(this.group.quaternion)}reset(){this.open=this.alpha=this.breath=this.world=this.lock=this.bend=this.speed=0,this.size=1,this.field=!0,this.u.age.value=9,this.group.visible=!0}at(e,t,n,r,i){let{ray:a,v:o}=this;if(a.origin.setFromMatrixPosition(n.matrixWorld),a.direction.set(e/r*2-1,1-t/i*2,.5).unproject(n).sub(a.origin).normalize(),a.applyMatrix4(this.group.matrixWorld.clone().invert()),a.direction.z>=0)return null;a.at(-a.origin.z/a.direction.z,o);let s=o.x/this.box.x,c=o.y/this.box.y;return Math.abs(s)<=.5&&Math.abs(c)<=.5?[s,c]:null}area(e,t,n){let r=[];for(let[i,a]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let o=this.v.set(i*this.box.x,a*this.box.y,0).applyMatrix4(this.group.matrixWorld).project(e);if(o.z>1)return null;r.push([(o.x*.5+.5)*t,(.5-o.y*.5)*n])}return r}poke([e,t],n){this.u.poke.value.set(e,t),this.u.age.value=0,this.u.force.value=n,this.speed+=J.square.push*n*Math.E*7}update(e,t,n,r,i,a){if(!this.group.visible)return;let o=Math.max(1,Math.ceil(e/.02));for(let t=0;t<o;t++)this.speed+=(-49*this.bend-14*this.speed)*(e/o),this.bend+=this.speed*(e/o);this.u.age.value+=e;let s=J.square.distance,c=Y(Math.max(this.lock,this.world),0,1);this.group.quaternion.copy(this.home).slerp(r.quaternion,c),iv(r.quaternion,this.v),this.group.position.copy(this.dir).lerp(this.v,c).normalize().multiplyScalar(s);let l=2*s*Math.tan(T0(r.fov/2)),u=Math.min(J.square.sizeDeg,i*.88),d=2*s*Math.tan(T0(u/2))*(1+this.breath)*(1-this.bend),f=Math.max(d*this.size,l*J.square.pixel/a);this.box.set(C0(f,l*r.aspect*1.03,this.world),C0(f,l*1.03,this.world)),this.cut.scale.set(this.box.x,this.box.y,1),this.ground.scale.copy(this.cut.scale),this.cut.visible=this.ground.visible=this.field;let p=this.core*Math.sqrt(l*l*r.aspect);this.lid.scale.setScalar(C0(f,p,this.world)),this.lid.visible=this.world>0||!this.field,this.u.open.value=this.open,this.u.alpha.value=this.alpha,this.u.time.value=t,this.u.px.value=n}},yV=J.planes,bV=4,xV=5,SV=6,CV=[.075,.07,.066],wV=[.55,.535,.505],TV=[[.085,1.5],[.05,3.4],[.036,1.15],[.026,6.5],[.02,1.7],[.014,9],[.013,1.3],[.011,5],[.008,11],[.007,1.1],[.007,4],[.0055,8],[.0045,1.2],[.0045,6]],EV=[bV,2,xV,0,1,3,bV,xV,2,bV,0,xV,bV],eH=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)};function tH(e,t){let n=e.length/3,r=Array.from({length:n},(t,n)=>e[n*3]*.299+e[n*3+1]*.587+e[n*3+2]*.114),i=r.slice().sort((e,t)=>e-t),a=i[Math.floor(n*.06)],o=i[Math.floor(n*.94)]-a,s=t.map(e=>sV(...e)[0]);return r.map((t,n)=>{let[r,i,c]=sV(e[n*3],e[n*3+1],e[n*3+2]);if(i>yV.minSat&&i*c>yV.minChroma){let e=s.map(e=>Math.abs(av(r-e))),t=e.indexOf(Math.min(...e));if(e[t]<yV.hueReach)return t}if(o<yV.minSpan)return SV;let l=(t-a)/o;return l<.2?bV:l<.46?xV:SV})}function nH(e){let{cols:t,rows:n}=yV,r=new Uint8Array(e.length),i=[];for(let a=0;a<e.length;a++){if(r[a]||e[a]===SV)continue;let o=[a];r[a]=1;for(let i=0;i<o.length;i++){let s=o[i]%t,c=Math.floor(o[i]/t);for(let[i,l]of[[s-1,c],[s+1,c],[s,c-1],[s,c+1]]){let s=l*t+i;i<0||l<0||i>=t||l>=n||r[s]||e[s]!==e[a]||(r[s]=1,o.push(s))}}o.length>=(e[a]<bV?2:3)&&i.push({color:e[a],cells:o})}for(;i.length<8;){i.sort((e,t)=>t.cells.length-e.cells.length);let e=i[0];if(!e||e.cells.length<44)break;let r=e.cells.map(e=>e%t),a=e.cells.map(e=>Math.floor(e/t)),o=(Math.max(...r)-Math.min(...r))/t>(Math.max(...a)-Math.min(...a))/n?e=>e%t:e=>Math.floor(e/t),s=e.cells.slice().sort((e,t)=>o(e)-o(t)),c=Math.round(s.length*.6);i.splice(0,1,{color:e.color,cells:s.slice(0,c)},{color:e.color,cells:s.slice(c)})}return i}function rH(e,t,n,r,i=0){let{cols:a,rows:o}=yV,s=Math.sqrt(n),c=1/s,l=Math.cos(yV.tilt),u=Math.sin(yV.tilt),d=[],f=e=>{e.x=Y(e.x,-s*.41,s*.41),e.y=Y(e.y,-c*.41,c*.41)},p=(e,t,n,r,i)=>{let[a,o]=TV[d.length],s=a*Y(i/a,.6,1),c=Math.sqrt(s*o),l=Math.sqrt(s/o),u={kind:`rect`,color:e,x:t,y:n,w:r?l:c,h:r?c:l,rot:yV.tilt};if(!d.some(t=>t.color===e)&&o<3&&d.length&&(e===0||e===3)){u.kind=e===0?`triangle`:`half`;let t=Math.sqrt(s*2);u.w=t,u.h=e===0?t:t/2}f(u),d.push(u)},m=[0,0,0,0,0,0],h=e=>e.cells.length*(e.color<bV?2.4:1)*.3**m[e.color],g=nH(tH(e,t));for(;g.length&&d.length<yV.fromImage;){let e=g.reduce((e,t)=>h(t)>h(e)?t:e);if(g.splice(g.indexOf(e),1),m[e.color]>=(e.color<bV?2:3))continue;m[e.color]++;let t=0,n=0;for(let r of e.cells)t+=(r%a+.5)/a-.5,n+=.5-(Math.floor(r/a)+.5)/o;t=t/e.cells.length*s,n=n/e.cells.length*c;let r=0,i=0;for(let l of e.cells)r+=(((l%a+.5)/a-.5)*s-t)**2,i+=((.5-(Math.floor(l/a)+.5)/o)*c-n)**2;p(e.color,t*l-n*u,t*u+n*l,i>r,e.cells.length/(a*o))}let _=[2,0,1,3,bV,xV].filter(e=>!m[e]),v=Math.max(yV.count,Math.min(yV.most,d.length+_.length)),y=[..._,...EV.filter((e,t)=>t>=d.length)];for(let e=0;d.length<v&&e<y.length;e++){let t=-1/0,n=[0,0],a=d.reduce((e,t)=>[e[0]+t.x*t.w*t.h,e[1]+t.y*t.w*t.h],[0,0]);for(let o=0;o<35;o++){let l=((o%5+.5+(eH(r*7+o)-.5)*.9)/5-.5)*s*.86,u=((Math.floor(o/5)+.5+(eH(r*13+o+50)-.5)*.9)/7-.5)*c*.86,f=Math.min(.42,Math.hypot(l,u)-i+.1,...d.map(e=>Math.hypot(l-e.x,u-e.y)-(e.w+e.h)/5))-(a[0]*l+a[1]*u)*9+eH(r+o*3+e)*.05;f>t&&([t,n]=[f,[l,u]])}p(y[e],n[0],n[1],eH(r*3+e*5)>.5,1)}for(let e=0;e<24;e++)for(let e=0;e<d.length;e++){let t=d[e],n=e=>Math.sqrt(e.w*e.h)/2+Math.max(e.w,e.h)/6;if(i){let e=Math.hypot(t.x,t.y)||.001,r=i+n(t)*.8;e<r&&(t.x*=1+(r-e)/e*.5,t.y*=1+(r-e)/e*.5)}for(let r=0;r<e;r++){let e=d[r],i=t.x-e.x||.001,a=t.y-e.y||.001,o=Math.hypot(i,a),s=(n(t)+n(e))*.95-o;if(s<=0)continue;let c=e.w*e.h/(e.w*e.h+t.w*t.h);t.x+=i/o*s*.4*c,t.y+=a/o*s*.4*c,e.x-=i/o*s*.4*(1-c),e.y-=a/o*s*.4*(1-c)}f(t)}return d}var iH=[{kind:`triangle`,color:0,x:.16,y:.24,w:.36,h:.34,rot:-.12},{kind:`rect`,color:1,x:.05,y:-.06,w:.52,h:.18,rot:.09},{kind:`rect`,color:2,x:-.24,y:-.02,w:.07,h:.6,rot:.3},{kind:`half`,color:3,x:.12,y:-.3,w:.34,h:.17,rot:.27}],aH=e=>{let t=new yl;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),new sd(t)},oH=new yl;oH.absellipse(0,-.5,.5,1,0,Math.PI,!1,0),oH.closePath();var sH={rect:aH([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]),triangle:aH([[-.5,-.45],[.5,-.35],[-.12,.5]]),half:new sd(oH,40)},cH=[`x`,`y`,`w`,`h`,`rot`],lH=e=>({x:e.x,y:e.y,w:e.w,h:e.h,rot:e.rot}),uH=class{group=new bi;cost=0;layout=[];slots=[];colors=[];found=[];grid=null;drawn=null;wait=0;seed=0;half=dH(128,128);small=dH(yV.cols,yV.rows);constructor(){this.group.visible=!1}palette(e){this.found=e,this.colors=[...e,CV,wV].map(e=>new ea(...e))}look(e,t,n,r,i,a=0,o=!1,s=1){if(this.wait-=i,!o&&this.wait>0)return;this.wait=1/yV.hz;let c=performance.now();this.read(e,t,o);let l=Math.abs(av(r-this.seed*yV.seedDeg))>yV.seedDeg*.7;(o||l||this.changed())&&((o||l)&&(this.seed=Math.round(r/yV.seedDeg)),this.drawn=this.grid.slice(),this.layout=rH(this.grid,this.found,n,this.seed,a),this.assign(this.layout,s)),this.cost=performance.now()-c}four(){this.layout=iH,this.assign(iH,1,!0)}gather(){for(let e of this.slots)e.to={...e.to,x:0,y:0,w:0,h:0},e.dying=!0}clear(){for(let e of this.slots)this.drop(e);this.slots=[],this.layout=[],this.grid=this.drawn=null,this.group.visible=!1}read(e,t,n){let r=ov(e.width,e.height,t);this.half.drawImage(e.image,r.x,r.y,r.w,r.h,0,0,128,128),this.small.drawImage(this.half.canvas,0,0,128,128,0,0,yV.cols,yV.rows);let i=this.small.getImageData(0,0,yV.cols,yV.rows).data,a=this.grid??=new Float32Array(yV.cols*yV.rows*3),o=n?1:.6;for(let e=0;e<yV.cols*yV.rows;e++)for(let t=0;t<3;t++)a[e*3+t]+=(i[e*4+t]/255-a[e*3+t])*o}changed(){if(!this.drawn)return!0;let e=0;for(let t=0;t<this.grid.length;t++)e+=Math.abs(this.grid[t]-this.drawn[t]);return e/this.grid.length>yV.stir}assign(e,t,n=!1){let r=new Set(this.slots.filter(e=>!e.dying)),i=e.flatMap(e=>[...r].filter(t=>t.kind===e.kind).map(t=>({p:e,s:t,cost:Math.hypot(t.to.x-e.x,t.to.y-e.y)+(t.color===e.color?0:.5)}))),a=new Set(e);for(let{p:e,s:t}of i.sort((e,t)=>e.cost-t.cost))a.has(e)&&r.has(t)&&(a.delete(e),r.delete(t),t.to=lH(e),t.color=e.color);for(let t of r){if(t.dying=!0,t.to={...t.to,w:0,h:0},!n)continue;let r=e.find(e=>e.color===t.color)??e.reduce((e,n)=>Math.hypot(e.x-t.to.x,e.y-t.to.y)<Math.hypot(n.x-t.to.x,n.y-t.to.y)?e:n);t.to.x=r.x,t.to.y=r.y}for(let e of a)this.slots.push(this.make(e,t));e.forEach((e,t)=>{let n=this.slots.find(t=>!t.dying&&t.to.x===e.x&&t.to.y===e.y&&t.kind===e.kind);n&&(n.mesh.renderOrder=23+t*.1)});for(let e of this.slots)e.dying&&(e.mesh.renderOrder=22)}make(e,t){let n=this.colors[e.color].clone(),r=new ic(sH[e.kind],new vd({...hV,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tint:{value:n}},vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float; uniform vec3 tint; void main() { gl_FragColor = vec4(tint, 1.0); }`}));this.group.add(r);let i={...lH(e),x:e.x*t,y:e.y*t,w:0,h:0};return{mesh:r,tint:n,kind:e.kind,color:e.color,now:i,speed:{x:0,y:0,w:0,h:0,rot:0},to:lH(e),dying:!1}}drop(e){this.group.remove(e.mesh),e.mesh.material.dispose()}update(e,t,n){if(!this.group.visible)return;let r=5.8/yV.ease,i=Math.max(1,Math.ceil(e/.02)),a=e/i;this.slots=this.slots.filter((o,s)=>{for(let e=0;e<i;e++)for(let e of cH)o.speed[e]+=(r*r*(o.to[e]-o.now[e])-2*r*o.speed[e])*a,o.now[e]+=o.speed[e]*a;if(o.dying&&Math.max(o.now.w,o.now.h)<.004)return this.drop(o),!1;o.tint.lerp(this.colors[o.color],1-Math.exp(-e*5));let{x:c,y:l,w:u,h:d,rot:f}=o.now;return o.mesh.position.set((c+Math.sin(n*.5+s*1.7)*.003)*t,(l+Math.cos(n*.43+s*2.3)*.003)*t,0),o.mesh.scale.set(Math.max(u,1e-4)*t,Math.max(d,1e-4)*t,1),o.mesh.rotation.z=f,!0})}};function dH(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.imageSmoothingQuality=`high`,r}var fH=[`вход`,`калибровка`,`сигнал`,`объект`,`цвета`,`темнота`,`квадрат`,`конец`],pH=J.color.ranges.length,mH=240/J.music.tempo,hH=J.square.freezeBars*mH,gH=hH+J.square.spread+J.square.worldTime,_H=gH+J.square.returnTime,vH=[1,.7,.45,.22,0],yH=class{eye;orient;sound;hud;scene=0;t=0;step=0;phase=`seek`;hold=0;shown=0;glimpse=0;passes=0;wasNear=!1;taps=0;told=0;toldAt=0;toldHere=0;darkCount=0;darkDone=!1;rung=0;rungT=0;timeScale=1;fps=60;vision=new dV;gaze=new mV;monument=new xv;square=new vV;planes=new uH;haptics=new wB(pH+1);onScene=e=>{};onPassed=()=>{};onNext=(e,t)=>{};gl;world=new ra;cam=new Cf(60,1,.1,400);backdrop=new pV;time=0;phaseT=0;hints=0;side=1;yaw=J.object.side;calibrated=``;forced=!1;doneT=0;black=0;world01=0;humMute=0;hum=0;waited=0;breath=0;hide=0;spread=!1;sampled=0;popped=!1;prized=!1;prize=new oV;touch;singing=-1;lost=0;slow=0;ratio;last=0;stopped=!1;leaving=!1;look=new G;tmp=new G;constructor(e,t,n,r,i){this.eye=t,this.orient=n,this.sound=r,this.hud=i,this.gl=new S0({canvas:e,antialias:!0,stencil:!0,powerPreference:`high-performance`}),this.ratio=Math.min(devicePixelRatio,J.maxPixelRatio),this.world.add(this.backdrop.mesh,this.monument.group,this.square.group),this.square.group.add(this.planes.group),this.touch=new TB(this,e,n.byMouse),this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){if(this.stopped)return;let e=innerWidth,t=innerHeight;this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1),this.cam.aspect=e/t}start(){this.hud.show(!0),this.sound.power(),this.go(1),this.last=performance.now(),this.gl.setAnimationLoop(e=>{let t=Math.min(Math.max((e-this.last)/1e3,0),.1);this.last=e,this.measure(t),this.frame(t*this.timeScale)})}stop(){this.stopped=!0,this.gl.setAnimationLoop(null),this.touch.clear(),this.haptics.on=!1,this.prize.hide(),this.gl.domElement.hidden=!0,this.gl.dispose(),this.gl.forceContextLoss()}measure(e){e<=0||(this.fps+=(1/e-this.fps)*.05,this.slow=this.fps<34?this.slow+e:0,this.slow>3&&this.ratio>1.1&&(this.ratio=Math.max(1,this.ratio-.4),this.slow=0,this.resize()))}go(e,t=0){switch(this.prepare(e),this.prized=!1,this.prize.hide(),this.scene=e,this.t=0,this.hints=0,this.hud.arc(null),this.hud.ring(null),this.hud.center(``),this.hud.skip(null),this.hide=0,e){case 1:this.reset(),this.orient.setForward(),this.orient.update(0),this.hud.log(X.calibration,1.2);break;case 2:this.hud.log(X.signal);break;case 3:this.hud.log(X.object,.6);break;case 4:this.beginColor(t);break;case 5:this.darkCount=this.doneT=0,this.darkDone=this.forced=!1,this.monument.waiting=-1,this.hud.log(X.dark[0],1.2);break;case 6:if(this.rung=this.rungT=this.waited=this.breath=this.lost=0,this.popped=this.spread=!1,this.monument.waiting=-1,this.square.place(this.yaw,J.square.elevation),this.monument.place(this.yaw,J.square.elevation),this.square.reset(),this.planes.clear(),this.planes.palette(this.found()),this.hud.clear(),t){this.t=J.square.foldTime+J.square.rest;for(let e=0;e<t;e++)this.advance()}break;case 7:this.square.reset(),this.square.alpha=this.square.lock=1,this.square.size=0,this.square.field=!1,this.planes.clear(),this.monument.reveal=0,this.hud.log(X.endPlace,1.2,4),this.hud.log(X.endTime(this.calibrated),2.6,4),this.hud.log(X.endObjects,4,4),this.hud.log(X.endWatchers,5.4,4)}this.onScene(e)}prepare(e){if(e>=2&&!this.calibrated&&this.finishCalibration(),e>=2&&(this.square.group.visible=!1),e===2&&(this.monument.reveal=this.shown=this.glimpse=this.passes=0,this.wasNear=!1,this.toldHere=-J.signal.passedEvery),e>=3&&e<7&&(this.monument.reveal=1,this.monument.fold=0),e>=5){for(let e=0;e<pH;e++)this.monument.parts[e].u.fill.value<1&&(this.monument.paint(e,J.color.ranges[e].fallback),this.monument.setFill(e,1));this.step=pH,this.monument.spin=0}this.monument.ink=+(e>=5),e===6&&!this.darkDone&&this.finishDark(),e!==5&&(this.vision.target=-1),this.backdrop.u.drain.value=0}reset(){this.gaze.clear(),this.planes.clear(),this.monument.reset(),this.calibrated=``,this.step=0,this.hold=0,this.darkDone=!1,this.square.group.visible=!1,this.hud.clear()}finishCalibration(){this.gaze.offer(this.orient.q,0,!0);let e=new Date;this.calibrated=`${e.getHours()}:${String(e.getMinutes()).padStart(2,`0`)}`;let t=J.object.side;this.side=this.gaze.coverage(-t,30)>this.gaze.coverage(t,30)?-1:1,this.yaw=t*this.side,this.monument.place(this.yaw,J.object.elevation)}beginColor(e){this.step=e,this.phase=`seek`,this.phaseT=0,this.hold=0,this.hints=this.taps=this.told=0,this.toldAt=0,this.monument.waiting=e,this.monument.spin=vH[e];for(let t=e;t<pH;t++)this.monument.setFill(t,0);this.backdrop.setHue(J.color.ranges[e].hue),this.hud.log(X.pieces[e][0],.8)}take(e){this.phase=`drain`,this.phaseT=0,this.vision.target=-1,this.monument.paint(this.step,e),this.hud.ring(null),this.hud.skip(null),this.sound.click(),this.sound.music.answer(this.step),this.sound.drain(this.pan())}finishDark(){this.darkDone=!0,this.doneT=0}get touchable(){return this.scene<6&&this.monument.reveal>.5&&this.monument.fold===0&&this.black<.5}voiced(e){return this.monument.parts[e].u.fill.value>0}press(e,t){if(this.prized||this.black>=.5||this.scene===6&&this.pressSquare(e,t))return-1;let n=this.touchable?this.monument.hit(e,t,this.cam,innerWidth,innerHeight):null;return n?(this.monument.push(n),this.monument.lean(n.piece,n),this.haptics.tap(n.piece),this.sound.metal.strike(n.piece,n.along,this.voiced(n.piece)),this.voiced(n.piece)||this.explain(),n.piece):(this.backdrop.ripple(e/innerWidth,t/innerHeight),-1)}explain(){let e=J.hints;this.scene!==4||this.phase!==`seek`||++this.taps<e.taps||(this.step===0&&(this.told=Math.max(this.told,this.hints)),this.told>=2||this.hints>=2||this.phaseT<this.toldAt+e.gap||(this.toldAt=this.phaseT,this.told++,this.hints=this.told,this.hud.log(this.told===1?X.around:X.pieces[this.step][2])))}pressSquare(e,t){if(this.square.world>0)return!0;if(!this.solid)return!1;let n=this.square.at(e,t,this.cam,innerWidth,innerHeight);if(!n)return!1;let r=this.ready;return this.square.poke(n,r?1:J.square.weak),this.haptics.tap(4),this.sound.metal.strike(4,n[0]+.5,r),r&&this.advance(),!0}get solid(){return this.scene===6&&this.t>J.square.foldTime&&this.square.field}get ready(){let e=J.square;return this.scene!==6||this.rung>2?!1:this.rung?this.rungT>=e.settle:this.t>=e.foldTime+e.rest}advance(){this.rung++,this.rungT=this.waited=this.hints=this.breath=this.lost=0,this.rung===2&&(this.planes.group.visible=!0,this.planes.four()),this.rung===3?(this.planes.gather(),this.hud.clear()):this.hud.log(X.squareTouched[this.rung-1],1.4)}under(e,t,n){return this.touchable&&this.monument.covers(e,t,n,this.cam,innerWidth,innerHeight,J.touch.stray)}linger(e,t,n){if(this.singing>=0||!this.voiced(e))return!1;let{along:r}=this.monument.where(e,t,n,this.cam,innerWidth,innerHeight);return this.sound.metal.hold(e,r)&&(this.singing=e),this.singing===e}lift(e,t){this.monument.lean(e,null),t&&(this.sound.metal.release(),this.singing=-1)}followPads(){if(!this.haptics.follows||this.touch.active)return;for(let e=0;e<pH;e++)this.haptics.place(e,this.touchable?this.monument.area(e,this.cam,innerWidth,innerHeight):null);let e=this.solid&&this.rung<3;this.haptics.place(4,e?this.square.area(this.cam,innerWidth,innerHeight):null)}frame(e){this.time+=e,this.t+=e,this.orient.update(e),this.eye.update(this.orient.q,this.time),this.cam.quaternion.copy(this.orient.q);let t=this.backdrop.fit(this.eye,this.cam.aspect);this.cam.fov=2*E0(Math.atan(Math.tan(T0(J.fov/2))*t)),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),iv(this.orient.q,this.look),this.vision.update(this.eye,this.cam.aspect,e),this.vision.closed||this.monument.setTone(this.vision.average,e);let n=0;this.scene===1?this.calibration():this.scene===2?this.signal(e):this.scene===3?this.t>J.objectScene.duration&&this.go(4):this.scene===4?this.colors(e):this.scene===5?n=this.dark(e):this.scene===6?this.touches(e):this.scene===7&&this.end(e),this.black+=(n-this.black)*ev(e,n>this.black?.12:.45),Math.abs(this.black-n)<.004&&(this.black=n),this.hud.black(this.black,this.hide),this.touch.update(),this.draw(e),this.followPads(),this.listen(e),this.hud.update(e)}found(){return this.monument.parts.map(e=>e.u.color.value.toArray())}hFov(){return 2*E0(Math.atan(Math.tan(T0(this.cam.fov/2))*this.cam.aspect))}delta(){return av(this.yaw-nv(this.look))}offAngle(){let e=this.scene>=6?J.square.elevation:this.scene===2?Y(rv(this.look),J.signal.pitch[0],J.signal.pitch[1]):J.object.elevation;return E0(this.look.angleTo(tv(this.yaw,e,this.tmp)))}pan(){return Math.sin(T0(this.delta()))}facing(){return Y((1+Math.cos(T0(this.offAngle())))/2,0,1)**3}calibration(){let e=J.calibration;this.t>.6&&this.gaze.offer(this.orient.q,this.orient.speed);let t=this.gaze.seen.length/e.targetLooks;this.hud.arc(Math.max(Math.min(t,this.t/e.minTime),(this.t-e.maxTime+6)/6)),(t>=1&&this.t>=e.minTime||this.t>=e.maxTime)&&(this.finishCalibration(),this.go(2))}signal(e){let t=J.signal,n=this.t>t.relaxAt?1.8:1,r=this.offAngle()<t.lookDeg*n,{speed:i}=this.orient;i>t.meltSpeed?this.shown-=e*1.4:r&&i<t.stillSpeed*n?this.shown+=e/t.revealTime:this.shown-=e*(r?.1:.35),this.shown=Y(this.shown,0,1);let a=r?t.glimpse.level*(1-w0(i,t.glimpse.speed[0],t.glimpse.speed[1])):0;this.glimpse+=(a-this.glimpse)*ev(e,a>this.glimpse?.12:.45),this.monument.reveal=Math.max(this.shown,this.glimpse),r&&!this.wasNear&&this.passes>=t.passes&&this.t>this.toldHere+t.passedEvery&&(this.toldHere=this.t,this.hud.log(X.signalHints.passed)),!r&&this.wasNear&&this.passes++,this.wasNear=r;let o=t.hintAt[this.hints]??t.hintAt[1]+(this.hints-1)*t.hintEvery;if(this.t>o){let e=X.signalHints,i=this.delta(),a=rv(this.look);Math.abs(i)<t.lookDeg*n&&!r?this.hud.log(a<t.pitch[0]?e.low:e.high):this.hud.log(e[r?`here`:i>0?`right`:`left`][this.hints%2]),this.hints++}this.shown>=1&&this.go(3)}guide(e,t,n,r){let i=this.scene===4&&t===0;if(this.hints<2&&n>(i?J.hints.first[this.hints]:J.hints.every*(this.hints+1))?(this.hints++,this.toldAt=n,this.hud.log(e[this.hints])):this.hints===2&&n>J.hints.skipAt&&(this.hints++,this.hud.skip(X.skip,r)),this.hints<3)return;let a=this.monument.piecePosition(t,this.tmp).project(this.cam);a.z>1?this.hud.skipAt(this.delta()>0?innerWidth:0,innerHeight*.5):this.hud.skipAt((a.x*.5+.5)*innerWidth,(.5-a.y*.5)*innerHeight)}colors(e){let t=J.color,n=this.backdrop.u;this.phaseT+=e;let r=this.step;if(this.phase===`seek`){let n=this.phaseT>t.armAfter;this.vision.target=n?r:-1;let i=n&&!this.vision.closed&&this.vision.fraction>=t.minFraction;this.hold=Y(this.hold+(i?e/t.holdTime:-e/1.2),0,1);let a=e=>`rgb(${e.map(e=>Math.round(e*255)).join(` `)})`,o=t.ranges[r].fallback.map(e=>C0(e,1,.22));this.hud.ring(n?this.hold:null,a(uV(this.vision.color)),a(o)),this.guide(X.pieces[r],r,this.phaseT,()=>this.take(t.ranges[r].fallback)),this.hold>=1&&this.take(uV(this.vision.color))}else if(this.phase===`drain`){this.hold=Math.max(0,this.hold-e*1.5);let r=this.phaseT/t.drainTime;n.drain.value=w0(r,0,.3)*(1-w0(r,.86,1)),n.drainPull.value=Y(r*1.15,0,1),r>=1&&(n.drain.value=n.drainPull.value=0,this.phase=`return`,this.phaseT=0,this.offAngle()>24&&this.hud.log(X.taken))}else if(this.phase===`return`)(this.offAngle()<24||this.phaseT>t.returnTimeout)&&(this.phase=`fill`,this.phaseT=0,this.sound.fill());else if(this.phase===`fill`){let e=this.phaseT/t.fillTime;this.monument.setFill(r,w0(e,0,1)),this.monument.spin=C0(vH[r],vH[r+1],Y(e,0,1)),e>=1.35&&(r===pH-1?(this.phase=`axis`,this.phaseT=0,this.monument.waiting=-1,this.sound.fill()):this.beginColor(r+1))}else{let e=this.phaseT/t.axisTime;this.monument.ink=w0(e,0,1),e>=1.35&&(this.humMute=1.2,this.go(5))}}dark(e){let t=J.dark,n=this.forced||this.vision.closed&&this.t>t.armAfter;if(!this.darkDone)return n?(this.hud.skip(null),this.darkCount+=e,this.darkCount>=t.holdTime&&this.finishDark()):(this.darkCount=0,this.guide(X.dark,3,this.t,()=>this.forced=!0)),+!!n;this.doneT+=e,this.doneT>t.silence&&this.hud.center(X.allowed);let r=this.doneT-t.silence;return(!this.vision.closed&&!this.forced&&r>.9||this.forced&&r>2.5||r>t.openTimeout)&&this.go(6),1}touches(e){let t=J.square,n=this.square;if(this.monument.fold=Y(this.t/t.foldTime,0,1),this.monument.fold>=1&&(this.monument.reveal=0),n.alpha=w0(this.t,.1,1.5),this.rungT+=this.rung?e:0,this.rung===3)this.finale();else if(n.size=C0(.35,1,w0(this.t,.1,t.foldTime)),this.await(e),this.rung===1){n.open=w0(this.rungT,.1,2.4);let t=!this.planes.group.visible;this.rungT>.9&&(this.planes.group.visible=!0,this.planes.look(this.eye,this.cam.aspect,1,nv(this.look),e,0,t,1.4))}else this.rung===2&&(n.open=1)}await(e){let t=J.square,n=this.offAngle()<t.viewDeg;this.lost=n?0:this.lost+e,this.lost>t.hintAfter&&(this.lost=-20,this.hud.log(this.delta()>0?X.squareRight:X.squareLeft)),this.ready&&n&&(this.waited+=e),this.hints<2&&this.waited>t.waitAt[this.hints+1]&&this.hud.log(X.squareWaits[this.hints++]);let r=this.ready?this.waited>t.waitAt[0]?t.breathStrong:t.breath:0;this.breath+=(r-this.breath)*ev(e,r?1.5:.2),this.square.breath=this.breath*Math.sin(this.sound.music.phase(t.breathBars[this.rung])*Math.PI*2)}finale(){let e=J.square,t=this.square,n=this.rungT;if(t.breath=0,n<hH){t.open=1-w0(n,.2,.75),n>.6&&!this.popped&&(this.popped=!0,this.sound.pop());return}if(n<_H){t.open=2,t.world=w0(n,hH,hH+e.spread)*(1-w0(n,gH,_H)),this.hide=Y(t.world*3,0,1),this.planes.group.visible=!0,n<gH&&this.planes.look(this.eye,this.cam.aspect,this.cam.aspect,nv(this.look),n-this.sampled,t.core/2,!this.spread,.15),this.sampled=n,this.spread=!0;return}t.field&&(t.world=this.hide=0,t.field=!1,this.planes.clear());let r=Y((n-_H)/e.flyTime,0,1);t.size=Math.exp(-5.2*r**1.25),t.lock=w0(r,.45,1),r>=1&&this.go(7)}end(e){if(this.prized)return this.prize.update(e,this.sound.music.phase(J.square.breathBars[0]));if(this.t<J.prizeAfter)return;this.prized=!0;let t=this.monument.parts.map(e=>{let t=e.u.color.value;return`rgb(${[t.r,t.g,t.b].map(e=>Math.round(e*255)).join(` `)})`});this.onPassed(),this.prize.show(t,e=>{this.haptics.tap(4),this.sound.metal.strike(4,e[0]+.5,!0)},(e,t)=>{setTimeout(()=>this.sound.pop(),600),this.leave(e,t)},()=>this.sound.tick())}leave(e=null,t=[0,0]){this.leaving||(this.leaving=!0,this.sound.music.override=null,this.sound.music.solo.clear(),this.sound.farewell(),this.onNext(e,t))}draw(e){let t=this.backdrop.u,n=this.scene===7||this.scene<4?0:Math.min(this.step,pH)/pH;this.world01+=(n-this.world01)*ev(e,1.6),this.backdrop.age(e),t.time.value=this.time,t.px.value=this.ratio,t.cool.value=this.world01*.6,t.grit.value=this.world01;let r=this.offAngle()<80,i=tv(this.yaw,J.object.elevation,this.tmp).multiplyScalar(60).project(this.cam),a=t.spot.value;r&&a.set(i.x*this.cam.aspect/2,i.y/2);let o=this.scene===2?1-this.shown*.8+this.glimpse*1.6:this.scene>=3&&this.scene<6?.2:0;t.haze.value+=((r?o:0)-t.haze.value)*ev(e,this.scene===2?.25:.6),r?t.drainDir.value.copy(a).normalize():t.drainDir.value.set(this.delta()>0?.95:-.95,.3),this.monument.update(e,this.time,this.ratio,this.world01),this.square.update(e,this.time,this.ratio,this.cam,this.hFov(),innerHeight),this.planes.update(e,Math.sqrt(this.square.box.x*this.square.box.y),this.time),this.backdrop.mesh.visible=this.square.world<1,(!this.prized||this.t<J.prizeAfter+4)&&this.gl.render(this.world,this.cam);let s=this.scene>=2&&this.scene<7?this.facing()*this.hum:null;this.hud.ruler(nv(this.look),s)}music(e){let{scene:t,phase:n}=this,r=n===`fill`||n===`axis`,i=`off`;return this.leaving?i=this.prized?`page`:`off`:t===1?i=`calib`:t===2?i=`signal`:t===3?i=`object`:t===4?i=`color`:t===5?i=e?`under`:this.darkDone?`hush`:`color`:t===6?i=this.rung?this.rung===3&&this.rungT>_H+J.square.flyTime-J.square.leaveBefore?`leave`:`finale`:`hush`:t===7&&(i=this.prized?`page`:this.t>J.prizeAfter-J.music.dawn?`dawn`:`leave`),{stage:i,colors:t===4?this.step+ +!!r:4,seek:t===4&&!r?this.step:-1,fill:n===`seek`?this.hold:1,still:this.orient.speed<J.signal.stillSpeed,jerk:this.orient.speed>J.signal.meltSpeed,slide:this.darkCount/J.dark.holdTime,reveal:this.scene===2?this.shown:this.monument.reveal,rung:this.rung}}listen(e){this.humMute=Math.max(0,this.humMute-e);let t=this.scene===5&&this.darkDone,n=0;this.scene>=2&&this.scene<=5&&(n=t||this.humMute>0?0:1),this.scene===6&&(this.rung?(this.rung<3||this.rungT>hH)&&(n=.55*this.square.size):n=this.ready?.55*J.music.hushHum:0),this.scene===2&&(n*=Y(this.t/4,0,1)),this.hum+=(n-this.hum)*ev(e,n?.8:.1);let r=this.scene===5&&this.darkCount>0&&!this.darkDone,i={pan:this.pan(),facing:this.facing(),hum:this.hum,lift:this.scene===6&&this.rung?J.music.lift[this.rung-1]:0,noise:+(this.scene<3),under:r||t?1:0,mass:r?this.darkCount/J.dark.holdTime:-1,music:this.music(r)};this.sound.update(i,e),this.sound.music.turned(nv(this.look))&&this.sound.click()}};function bH(e,t){let n=document.createElement(`div`);n.id=`debug`;let r=document.createElement(`pre`);n.append(r);let i=(e,t,r,i,a,o)=>{let s=document.createElement(`label`),c=document.createElement(`span`),l=document.createElement(`input`);Object.assign(l,{type:`range`,min:t,max:r,step:i}),l.value=String(a());let u=()=>c.textContent=`${e}: ${a()}`;l.addEventListener(`input`,()=>{o(Number(l.value)),u()}),u(),s.append(c,l),n.append(s)};i(`угол обзора`,40,80,.5,()=>J.fov,e=>J.fov=e),i(`доля цвета`,.1,.8,.01,()=>J.color.minFraction,e=>J.color.minFraction=e),i(`темнота: яркость`,.02,.3,.005,()=>J.dark.luma,e=>J.dark.luma=e),i(`темнота: детали`,.001,.03,.001,()=>J.dark.detail,e=>J.dark.detail=e);let a=()=>{let e=document.createElement(`div`);return e.className=`jump`,n.append(e),e},o=(e,t,n=s)=>{let r=document.createElement(`button`);return r.textContent=e,r.addEventListener(`click`,()=>t(r)),n.append(r),r},s=a();for(let t of[1,2,3])o(String(t),()=>e.go(t));[`4ж`,`4с`,`4к`,`4з`].forEach((t,n)=>o(t,()=>e.go(4,n)));for(let t of[5,6])o(String(t),()=>e.go(t));for(let t of[1,2,3])o(`6·${t}`,()=>e.go(6,t));if(o(`7`,()=>e.go(7)),o(`8`,()=>e.leave()),`mood`in t){let e=t,n=a();for(let[t,r]of[[`двор пёстрый`,`full`],[`ровный`,`plain`],[`тёмный`,`dark`]])o(t,()=>e.mood=r,n)}let c=e.sound.music,l=document.createElement(`pre`);n.append(l);let u=a();[`ж`,`с`,`к`,`з`].forEach((e,t)=>o(`♪${e}`,e=>e.classList.toggle(`on`,!c.solo.delete(t)&&!!c.solo.add(t)),u)),o(`вибрация`,t=>t.classList.toggle(`on`,e.haptics.on=!e.haptics.on),u).classList.toggle(`on`,e.haptics.on);let d=a(),f=[[`авто`,null],[`калибр`,{stage:`calib`}],[`сигнал`,{stage:`signal`,still:!0}],[`рывок`,{stage:`signal`,jerk:!0}],[`появление`,{stage:`signal`,still:!0,reveal:.01}],[`объект`,{stage:`object`}],...[0,1,2,3].map(e=>[`кольцо ${e+1}`,{stage:`color`,colors:e,seek:e}]),...[1,2,3,4].map(e=>[`цвет ${e}`,{stage:`color`,colors:e}]),[`темно`,{stage:`under`}],[`тишина`,{stage:`hush`}],...[1,2,3].map(e=>[`финал ${e}`,{stage:`finale`,rung:e}]),[`уход`,{stage:`leave`}],[`рассвет`,{stage:`dawn`}],[`страница`,{stage:`page`}]].map(([e,t])=>o(e,e=>{c.override=t&&{...Ty,...t},f.forEach(t=>t.classList.toggle(`on`,t===e))},d));f[0].classList.add(`on`);let p=e=>(20*Math.log10(Math.max(e,1e-5))).toFixed(1);setInterval(()=>{let t=c.override;t&&t.seek>=0&&(t.fill=Math.max(0,Math.sin(performance.now()/1600))),t&&t.reveal>0&&(t.reveal=Math.max(.01,Math.sin(performance.now()/2500))),t?.stage===`under`&&(t.slide=performance.now()/6e3%1);let{base:n,out:r}=e.sound.delay(),{peak:i,squeeze:a}=e.sound.output();l.textContent=`звук: ${c.stage}
пик ${p(i)} дБ, сжатие ${a.toFixed(1)} дБ
перегрузок: ${e.sound.overloads}
задержка ${n.toFixed(0)} + ${r.toFixed(0)} мс`,l.classList.toggle(`over`,i>=.98)},100),document.body.append(n),setInterval(()=>{let t=e.vision,[n,i,a]=t.center;r.textContent=[`сцена ${e.scene}: ${fH[e.scene]} ${e.t.toFixed(0)} с`,`кадров/с ${e.fps.toFixed(0)}, направлений ${e.gaze.seen.length}, разбор ${e.planes.cost.toFixed(1)} мс`,`оттенок ${n.toFixed(0)}° нас ${i.toFixed(2)} ярк ${a.toFixed(2)}`,`цвет ${(t.fraction*100).toFixed(0)}% из ${(J.color.minFraction*100).toFixed(0)}%`,`кадр: ярк ${t.luma.toFixed(3)} дет ${t.detail.toFixed(4)}`,`камера ${t.closed?`закрыта`:`открыта`}, темнота ${e.darkCount.toFixed(1)}`].join(`
`)},200)}var xH=e=>document.getElementById(e),SH=class{onTick=()=>{};root=xH(`hud`);rulerEl=xH(`ruler`);g=this.rulerEl.getContext(`2d`);arcEl=xH(`arc`);ringEl=xH(`ring`);centerEl=xH(`center`);journalEl=xH(`journal`);skipEl=xH(`skip`);blackEl=xH(`black`);lines=[];keep=2;tickWait=0;show(e){this.root.hidden=!e}log(e,t=0,n=2,r=!1){n!==this.keep&&this.clear(),this.keep=n;let i=document.createElement(`p`),a=document.createElement(`span`),o=document.createElement(`span`);for(o.className=`rest`,o.textContent=e,i.append(a,o),this.journalEl.append(i),r&&([a.textContent,o.textContent]=[e,``]),this.lines.push({el:i,text:e,shown:r?e.length:0,delay:t});this.lines.length>n;)this.lines.shift().el.remove();n===2&&this.lines.forEach((e,t)=>e.el.classList.toggle(`old`,t<this.lines.length-1))}clear(){this.lines=[],this.journalEl.replaceChildren()}hush(){this.lines=[];let e=[...this.journalEl.children];for(let t of e)t.classList.add(`bye`);setTimeout(()=>e.forEach(e=>e.remove()),350)}art(e){this.show(!0),this.clear(),this.arc(null),this.ring(null),this.center(``),this.skip(null),this.black(0),this.root.classList.add(`art`),this.root.classList.toggle(`desktop`,e)}paper(e){this.root.classList.toggle(`paper`,e)}center(e){this.centerEl.textContent!==e&&(this.centerEl.textContent=e)}arc(e){this.arcEl.classList.toggle(`on`,e!==null),e!==null&&this.arcEl.style.setProperty(`--k`,String(Y(e,0,1)))}ring(e,t=``,n=``){n&&this.ringEl.style.setProperty(`--want`,n),this.ringEl.classList.toggle(`on`,e!==null),e!==null&&this.ringEl.style.setProperty(`--k`,String(Y(e,0,1))),this.ringEl.classList.toggle(`catch`,!!t&&!!e),t&&e&&this.ringEl.style.setProperty(`--caught`,t)}black(e,t=0){this.blackEl.style.opacity=String(e),this.root.style.setProperty(`--hud`,String((1-e)*(1-t)))}skip(e,t){this.skipEl.hidden=e===null,this.skipEl.textContent=e??``,this.skipEl.onclick=t??null}skipAt(e,t){let n=innerWidth,r=innerHeight;this.skipEl.style.transform=`translate(${Y(e,80,n-80)}px, ${Y(t,110,r-230)}px) translate(-50%, -50%)`}ruler(e,t){let n=this.rulerEl,r=Math.min(devicePixelRatio,2),i=n.clientWidth,a=n.clientHeight;if(!i)return;n.width!==Math.round(i*r)&&(n.width=Math.round(i*r),n.height=Math.round(a*r));let o=this.g;o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,i,a);let s=i/64;o.font=`10px "PT Mono", ui-monospace, monospace`,o.textAlign=`center`,o.lineWidth=1;for(let t=Math.ceil((e-34)/2)*2;t<=e+34;t+=2){let n=Math.round(i/2+(t-e)*s)+.5,r=1-Math.abs(t-e)/34,a=t%10==0;o.strokeStyle=o.fillStyle=`rgba(222,170,92,${r*(a?.8:.4)})`,o.beginPath(),o.moveTo(n,17),o.lineTo(n,a?26:21),o.stroke(),t%10==0&&o.fillText(String((t%360+360)%360).padStart(3,`0`),n,11)}if(o.strokeStyle=`rgba(232,182,106,0.95)`,o.beginPath(),o.moveTo(Math.round(i/2)+.5,15),o.lineTo(Math.round(i/2)+.5,33),t!==null){let e=3+Y(t,0,1)*i*.21;o.moveTo(i/2-e,33.5),o.lineTo(i/2+e,33.5)}o.stroke()}update(e){this.tickWait-=e;for(let t of this.lines){if(t.shown>=t.text.length||(t.delay-=e,t.delay>0))continue;let n=Math.floor(t.shown);t.shown=Math.min(t.text.length,t.shown+e*30);let r=Math.floor(t.shown);r!==n&&(t.el.children[0].textContent=t.text.slice(0,r),t.el.children[1].textContent=t.text.slice(r),this.tickWait<=0&&t.text[r-1]!==` `&&(this.tickWait=.07,this.onTick()))}}},CH={audio:!1,video:{facingMode:{ideal:`environment`},width:{ideal:1280},height:{ideal:720}}},wH=class e{image=document.createElement(`video`);texture;get width(){return this.image.videoWidth||720}get height(){return this.image.videoHeight||1280}static async open(){if(!window.isSecureContext||!navigator.mediaDevices)throw`insecure`;let t=new e,n=t.image;n.muted=!0,n.autoplay=!0,n.playsInline=!0,n.setAttribute(`muted`,``),n.setAttribute(`playsinline`,``),n.className=`eye`,document.body.append(n);try{await t.connect()}catch(e){throw n.remove(),e?.name===`NotAllowedError`?`cameraDenied`:`cameraMissing`}return t.texture=new mc(n),t.texture.minFilter=t.texture.magFilter=g,t.texture.generateMipmaps=!1,document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&t.wake()}),t}update(){}async connect(){let e=await navigator.mediaDevices.getUserMedia(CH);this.image.srcObject=e,await this.image.play();let t=performance.now()+5e3;for(;!this.image.videoWidth;){if(performance.now()>t)throw Error(`no frames`);await new Promise(e=>setTimeout(e,40))}}async wake(){try{let e=this.image.srcObject?.getVideoTracks()[0];!e||e.readyState===`ended`?await this.connect():await this.image.play()}catch{}}},TH=class e{q=new Sn;speed=0;raw=new Sn;lastRaw=new Sn;yawFix=new Sn;gotEvent=!1;primed=!1;euler=new ei;turn=new Sn;get byMouse(){return this.mouse!==null}mouse=null;requestPermission(){let e=window.DeviceOrientationEvent;return e?.requestPermission?e.requestPermission().catch(()=>`denied`):Promise.resolve(`granted`)}async listen(){window.removeEventListener(`deviceorientation`,this.onEvent),window.addEventListener(`deviceorientation`,this.onEvent);let e=performance.now()+J.sensors.waitFirst*1e3;for(;!this.gotEvent&&performance.now()<e;)await new Promise(e=>setTimeout(e,50));return this.gotEvent?`ok`:`missing`}useMouse(e){if(this.mouse)return;this.mouse={yaw:0,pitch:0};let t=null,n=!1;e.addEventListener(`pointerdown`,e=>t={x:e.clientX,y:e.clientY}),window.addEventListener(`pointerup`,()=>{t=null,n=!1}),window.addEventListener(`pointermove`,e=>{t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>J.touch.slop&&(n=!0),n&&this.lookBy(-e.movementX*.14,e.movementY*.14)})}lookBy(e,t){this.mouse&&this.lookAt(this.mouse.yaw+e,this.mouse.pitch+t)}lookAt(e,t){this.mouse&&={yaw:e,pitch:Y(t,-80,80)}}setForward(){let e=iv(this.raw);Math.abs(e.y)>.85&&e.copy(new G(0,e.y<0?1:-1,0).applyQuaternion(this.raw)),this.yawFix.setFromAxisAngle(new G(0,1,0),Math.atan2(e.x,-e.z)),this.primed=!1}update(e){if(this.mouse&&(this.euler.set(T0(this.mouse.pitch),T0(-this.mouse.yaw),0,`YXZ`),this.raw.setFromEuler(this.euler)),e>0){let t=E0(this.raw.angleTo(this.lastRaw))/e;this.speed+=(t-this.speed)*ev(e,.14),this.lastRaw.copy(this.raw)}let t=this.turn.copy(this.yawFix).multiply(this.raw);if(!this.primed){this.q.copy(t),this.primed=!0,this.speed=0;return}let n=Y((this.speed-5)/40,0,1),r=J.sensors.smoothStill+(J.sensors.smoothFast-J.sensors.smoothStill)*n;this.q.slerp(t,ev(e,r))}static tilt=new Sn(-Math.SQRT1_2,0,0,Math.SQRT1_2);static z=new G(0,0,1);onEvent=t=>{if(t.alpha===null||t.beta===null||t.gamma===null)return;let n=screen.orientation?.angle??window.orientation??0;this.euler.set(T0(t.beta),T0(t.alpha),T0(-t.gamma),`YXZ`),this.raw.setFromEuler(this.euler).multiply(e.tilt).multiply(new Sn().setFromAxisAngle(e.z,-T0(n))),this.gotEvent||(this.gotEvent=!0,this.lastRaw.copy(this.raw))}},EH=new URLSearchParams(location.search),eU=EH.get(`debug`)===`1`,tU=EH.get(`test`)===`1`||navigator.maxTouchPoints===0&&matchMedia(`(pointer: fine)`).matches,nU=`arteffect-intro`,rU=()=>{if(EH.has(`art`))return!0;try{return localStorage.getItem(nU)===`1`}catch{return!1}},iU=()=>{try{localStorage.setItem(nU,`1`)}catch{}},aU=!tU&&!(`audioSession`in navigator),oU=document.getElementById(`entry`),sU=document.getElementById(`view`);document.getElementById(`turn`).textContent=X.turn;var cU=(e,t,n)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r};function lU(){let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`);t.setAttribute(`class`,`shapes`),t.setAttribute(`viewBox`,`44 0 234 286`),t.setAttribute(`aria-hidden`,`true`);for(let n of[`M206 12 L262 118 L122 106 Z`,`M116 145 L258 131 L263 189 L133 202 Z`,`M54 98 L76 92 L126 254 L104 260 Z`,`M154 274 A52 52 0 0 1 254 246 Z`]){let r=document.createElementNS(e,`path`);r.setAttribute(`d`,n),t.append(r)}return t}function uU(e){let t=cU(`h1`,``,X.title),n=cU(`p`,`subtitle`,X.subtitle);t.lang=n.lang=`en`;let r=e?[cU(`p`,`fault`,X.errors[e])]:[...X.entry,...aU?[X.soundOn]:[]].map(e=>cU(`p`,``,e)),i=cU(`button`,`line start`,e?X.errors.retry:X.start);if(i.addEventListener(`click`,()=>{e?location.reload():dU(i,!rU())}),oU.replaceChildren(t,n,lU(),...r,i,cU(`p`,`small`,X.privacy)),e||!rU())return;let a=cU(`button`,`line replay`,X.replay);a.addEventListener(`click`,()=>void dU(a,!0)),oU.append(a)}async function dU(e,t){let n=new TH,r=tU?null:n.requestPermission(),i=new uB;tU||sv||cv||document.documentElement.requestFullscreen?.({navigationUI:`hide`}).catch(()=>{});for(let e of oU.querySelectorAll(`button`))e.disabled=!0;e.textContent=X.starting;let a=null,o=e=>{i.close(),a?.stop(),oU.hidden=!1,oU.classList.remove(`gone`),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),uU(e)},s;if(r){if(!window.isSecureContext)return o(`insecure`);if(await r!==`granted`)return o(`motionDenied`);try{s=await wH.open()}catch(e){return o(e)}if(await n.listen()!==`ok`)return o(`motionMissing`)}else{let{TestYard:e}=await nb(async()=>{let{TestYard:e}=await import(`./testYard-BqTOGoWw.js`);return{TestYard:e}},[],import.meta.url);s=new e,n.useMouse(sU)}let c=new SH;c.onTick=()=>i.tick();let l=e=>{let t=Ez({hud:c,sound:i,eye:s,orientation:n,desktop:tU,debug:eU,hints:EH.has(`hints`),spirits:EH.get(`spirits`)});a?.stop(),document.getElementById(`debug`)?.remove(),sU.hidden=!0,t.start(void 0,e)};try{t?(a=new yH(sU,s,n,i,c),a.onPassed=()=>{iU(),vB()},a.onNext=(e,t)=>SB(e,t,()=>{try{return l(!0),!0}catch{return o(`graphics`),!1}}),a.start()):l(!1)}catch{return o(`graphics`)}fU(),oU.classList.add(`gone`),setTimeout(()=>oU.hidden=!0,1500),a&&(eU&&bH(a,s),eU||tU)&&Object.assign(window,{ostatok:{game:a,orientation:n,eye:s,record:()=>nb(()=>import(`./record-DUG4dJD0.js`),[],import.meta.url),score:()=>nb(()=>Promise.resolve().then(()=>Sv),void 0,import.meta.url)}})}async function fU(){let e=()=>navigator.wakeLock?.request(`screen`).catch(()=>{});await e(),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&e()})}tU&&EH.has(`photo`)?function(){let e=null,t=eB(oU,n=>{if(!e){let r=new uB,i=new SH;i.onTick=()=>r.tick(),e=Ez({hud:i,sound:r,orientation:new TH,desktop:tU,debug:eU,hints:EH.has(`hints`),spirits:EH.get(`spirits`),photo:n,pick:t}),sU.hidden=!0}e.start(n)})}():uU();export{na as A,J as C,ea as D,gc as E,od as F,ra as I,ld as L,ic as M,ps as N,Sc as O,Cf as P,o as R,tv as S,bc as T,X as _,gb as a,Cv as b,v3 as c,m3 as d,p3 as f,Z as g,i4 as h,b8 as i,g as j,xc as k,f4 as l,o4 as m,hR as n,s8 as o,e4 as p,ox as r,S6 as s,uB as t,m4 as u,Ty as v,S0 as w,Y as x,wv as y,l as z};