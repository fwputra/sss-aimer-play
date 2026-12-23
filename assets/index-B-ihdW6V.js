(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,A=33777,ie=33778,j=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,M=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,N=2301,ut=2302,dt=2303,ft=2400,P=2401,pt=2402,F=2500,mt=3200,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=2e3;function St(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tt(){let e=wt(`canvas`);return e.style.display=`block`,e}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,I(...e))}function rn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:R,euclideanModulo:fn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pn,damp:function(e,t,n,r){return pn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:mn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_n,denormalize:gn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new B,xn=new yn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new V,Cn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=wt(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new B,cr=class e extends on{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=dn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*j,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*j,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*j,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new B,hr=new H,gr=new B(0,0,0),_r=new B(1,1,1),vr=new B,yr=new B,br=new B,xr=new H,Sr=new yn,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new B,ei=new yn,ti=new H,ni=new B,ri=new B,ii=new B,ai=new yn,oi=new B(1,0,0),si=new B(0,1,0),ci=new B(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Cr,r=new yn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pi.DEFAULT_UP=new B(0,1,0),pi.DEFAULT_MATRIX_AUTO_UPDATE=!0,pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=fn(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=gi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Tn.workingToColorSpace(bi.copy(this),e),Math.round(R(bi.r*255,0,255))*65536+Math.round(R(bi.g*255,0,255))*256+Math.round(R(bi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ht){Tn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=pn(_i.h,vi.h,t),r=pn(_i.s,vi.s,t),i=pn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new W;W.NAMES=gi;var xi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new lr,sa=new lr,ca=new lr,la=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return!wa(t,ma,ha,ga,xa)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,ma,ha,ga,xa))?!1:(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],wa(t,ma,ha,ga,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new B,new B,new B,new B,new B,new B,new B,new B],fa=new B,pa=new ua,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B;function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new B,Ea=new z,eo=0,to=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new ua,oo=new B,so=new B,co=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new H,fo=new pi,po=new B,mo=new ua,ho=new ua,go=new B,_o=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(St(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,mo.min),this.boundingBox.expandByPoint(go),go.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(mo.min,ho.min),mo.expandByPoint(go),go.addVectors(mo.max,ho.max),mo.expandByPoint(go)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bo=new B,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){en(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){en(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},So=new B,Co=new B,wo=new V,To=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new B,ns=new B,rs=new B,is=new B,as=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,j=1/w,ae=T-A*D,oe=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,M=ae*ue-oe*le,fe=se*oe-ce*ae;if(r){if(de<0||M<0||fe<0)return null}else if((de<0||M<0||fe<0)&&(de>0||M>0||fe>0))return null;let pe=de+M+fe;if(pe===0)return null;let me=j*(de*D+M*k+fe*re);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new H,cs=new as,ls=new co,us=new B,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,gs=new B,_s=new B,G=class extends pi{constructor(e=new _o,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){hs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ms.fromBufferAttribute(s,e),a?hs.addScaledVector(ms,r):hs.addScaledVector(ms.sub(t),r))}t.add(hs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ys(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ys(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ys(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ys(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_s.copy(s),_s.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_s);return c<n.near||c>n.far?null:{distance:c,point:_s.clone(),object:e}}function ys(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ds),e.getVertexPosition(c,fs),e.getVertexPosition(l,ps);let u=vs(e,t,n,r,ds,fs,ps,gs);if(u){let e=new B;la.getBarycoord(gs,ds,fs,ps,e),i&&(u.uv=la.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=la.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=la.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};la.getNormal(ds,fs,ps,t.normal),u.face=t,u.barycoord=e}return u}var bs=new lr,xs=new lr,Ss=new lr,Cs=new lr,ws=new H,Ts=new B,Es=new co,ec=new H,tc=new as,nc=class extends G{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ts),this.boundingBox.expandByPoint(Ts)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ts),this.boundingSphere.expandByPoint(Ts)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(r),e.ray.intersectsSphere(Es)!==!1&&(ec.copy(r).invert(),tc.copy(e.ray).applyMatrix4(ec),this.boundingBox===null||tc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,tc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xs.fromBufferAttribute(r.attributes.skinIndex,e),Ss.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(bs.copy(t),t.set(0,0,0,0)):(bs.set(t.x,t.y,t.z,1),t.set(0,0,0)),bs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ss.getComponent(e);if(r!==0){let i=xs.getComponent(e);ws.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Cs.copy(bs).applyMatrix4(ws),r)}}return t.isVector4&&(t.w=bs.w),t.applyMatrix4(this.bindMatrixInverse)}},rc=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ic=class extends cr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=new H,oc=new H,sc=class e{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:oc;ac.multiplyMatrices(i,t[r]),ac.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ic(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new rc),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},cc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lc=new H,uc=new H,dc=[],fc=new ua,pc=new H,mc=new G,hc=new co,gc=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),fc.copy(e.boundingBox).applyMatrix4(lc),this.boundingBox.union(fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),hc.copy(e.boundingSphere).applyMatrix4(lc),this.boundingSphere.union(hc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mc.geometry=this.geometry,mc.material=this.material,mc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(n),e.ray.intersectsSphere(hc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lc),uc.multiplyMatrices(n,lc),mc.matrixWorld=uc,mc.raycast(e,dc);for(let e=0,n=dc.length;e<n;e++){let n=dc[e];n.instanceId=i,n.object=this,t.push(n)}dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_c=new co,vc=new z(.5,.5),yc=new B,bc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_c.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_c.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_c)}intersectsSprite(e){return _c.center.set(0,0,0),_c.radius=.7071067811865476+vc.distanceTo(e.center),_c.applyMatrix4(e.matrixWorld),this.intersectsSphere(_c)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new H,Sc=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bc),n[e].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cc=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new B,Tc=new B,Ec=new H,el=new as,tl=new co,nl=new B,rl=new B,il=class extends pi{constructor(e=new _o,t=new Cc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wc.fromBufferAttribute(t,e-1),Tc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wc.distanceTo(Tc);e.setAttribute(`lineDistance`,new io(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=i,e.ray.intersectsSphere(tl)===!1)return;Ec.copy(r).invert(),el.copy(e.ray).applyMatrix4(Ec);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=al(this,e,el,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=al(this,e,el,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=al(this,e,el,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=al(this,e,el,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function al(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wc.fromBufferAttribute(s,i),Tc.fromBufferAttribute(s,a),n.distanceSqToSegment(wc,Tc,nl,rl)>r)return;nl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nl);if(!(c<t.near||c>t.far))return{distance:c,point:rl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ol=new B,sl=new B,cl=class extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ol.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ol.distanceTo(sl);e.setAttribute(`lineDistance`,new io(n,1))}else I(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ll=class extends il{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ul=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dl=new H,fl=new as,pl=new co,ml=new B,hl=class extends pi{constructor(e=new _o,t=new ul){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),pl.radius+=i,e.ray.intersectsSphere(pl)===!1)return;dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ml.fromBufferAttribute(l,n),gl(ml,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ml.fromBufferAttribute(l,a),gl(ml,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=fl.distanceSqToPoint(e);if(s<n){let n=new B;fl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _l=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends cr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yl=class extends vl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bl=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xl=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sl=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new io(a,3)),this.setAttribute(`normal`,new io(o,3)),this.setAttribute(`uv`,new io(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cl=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wl=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new io(i,3)),this.setAttribute(`normal`,new io(i.slice(),3)),this.setAttribute(`uv`,new io(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},El=class extends Tl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eu=class extends El{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function tu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nu=new B,ru=new B,iu=new tu,au=new tu,ou=new tu,su=class extends Tl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ru.subVectors(r[0],r[1]).add(r[0]),c=ru);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(nu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=nu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),iu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),au.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ou.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(iu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),au.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ou.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(iu.calc(s),au.calc(s),ou.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function lu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function uu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var du=class extends Tl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(uu(e,r.x,i.x,a.x,o.x),uu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fu=class extends Tl{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(uu(e,r.x,i.x,a.x,o.x),uu(e,r.y,i.y,a.y,o.y),uu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends Tl{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Tl{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends Tl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(lu(e,r.x,i.x,a.x),lu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends Tl{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(lu(e,r.x,i.x,a.x),lu(e,r.y,i.y,a.y),lu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends Tl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(cu(o,s.x,c.x,l.x,u.x),cu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:eu,CatmullRomCurve3:su,CubicBezierCurve:du,CubicBezierCurve3:fu,EllipseCurve:El,LineCurve:pu,LineCurve3:mu,QuadraticBezierCurve:hu,QuadraticBezierCurve3:gu,SplineCurve:_u}),yu=class extends Tl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bu=class extends yu{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pu(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hu(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new du(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _u([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new El(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xu=class extends bu{constructor(e){super(e),this.uuid=dn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bu().fromJSON(n))}return this}};function Su(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=rd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tu(a,o,n,s,c,l,0),o}function Cu(e,t,n,r,i){let a;if(i===ef(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wd(i/r|0,e[i],e[i+1],a);return a&&gd(a,a.next)&&(Td(a),a=a.next),a}function wu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(gd(n,n.next)||hd(n.prev,n,n.next)===0)){if(Td(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&cd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ed(e,r,i,a):Eu(e))t.push(c.i,e.i,l.i),Td(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=td(wu(e),t),Tu(e,t,n,r,i,a,2)):o===2&&nd(e,t,n,r,i,a):Tu(wu(e),t,n,r,i,a,1);break}}}function Eu(e){let t=e.prev,n=e,r=e.next;if(hd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&pd(i,s,a,c,o,l,m.x,m.y)&&hd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ed(e,t,n,r){let i=e.prev,a=e,o=e.next;if(hd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ud(p,m,t,n,r),v=ud(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pd(s,u,c,d,l,f,y.x,y.y)&&hd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pd(s,u,c,d,l,f,b.x,b.y)&&hd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pd(s,u,c,d,l,f,y.x,y.y)&&hd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pd(s,u,c,d,l,f,b.x,b.y)&&hd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function td(e,t){let n=e;do{let r=n.prev,i=n.next.next;!gd(r,i)&&_d(r,n,n.next,i)&&xd(r,i)&&xd(i,r)&&(t.push(r.i,n.i,i.i),Td(n),Td(n.next),n=e=i),n=n.next}while(n!==e);return wu(n)}function nd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&md(o,e)){let s=Cd(o,e);o=wu(o,o.next),s=wu(s,s.next),Tu(o,t,n,r,i,a,0),Tu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function rd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(dd(o))}i.sort(id);for(let e=0;e<i.length;e++)n=ad(i[e],n);return n}function id(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ad(e,t){let n=od(e,t);if(!n)return t;let r=Cd(n,e);return wu(r,r.next),wu(n,n.next)}function od(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gd(e,n))return n;do{if(gd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&fd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&sd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function sd(e,t){return hd(e.prev,e,t.prev)<0&&hd(t.next,e,e.next)<0}function cd(e,t,n,r){let i=e;do i.z===0&&(i.z=ud(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ld(i)}function ld(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ud(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function dd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function fd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&fd(e,t,n,r,i,a,o,s)}function md(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!bd(e,t)&&(xd(e,t)&&xd(t,e)&&Sd(e,t)&&(hd(e.prev,e,t.prev)||hd(e,t.prev,t))||gd(e,t)&&hd(e.prev,e,e.next)>0&&hd(t.prev,t,t.next)>0)}function hd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gd(e,t){return e.x===t.x&&e.y===t.y}function _d(e,t,n,r){let i=yd(hd(e,t,n)),a=yd(hd(e,t,r)),o=yd(hd(n,r,e)),s=yd(hd(n,r,t));return!!(i!==a&&o!==s||i===0&&vd(e,n,t)||a===0&&vd(e,r,t)||o===0&&vd(n,e,r)||s===0&&vd(n,t,r))}function vd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yd(e){return e>0?1:e<0?-1:0}function bd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_d(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function xd(e,t){return hd(e.prev,e,e.next)<0?hd(e,t,e.next)>=0&&hd(e,e.prev,t)>=0:hd(e,t,e.prev)<0||hd(e,e.next,t)<0}function Sd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Cd(e,t){let n=Ed(e.i,e.x,e.y),r=Ed(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wd(e,t,n,r){let i=Ed(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Td(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ed(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ef(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var tf=class{static triangulate(e,t,n=2){return Su(e,t,n)}},nf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rf(e),af(n,e);let a=e.length;t.forEach(rf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,af(n,t[e]);let o=tf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function af(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var of=class e extends wl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sf=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cf=class e extends _o{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new io(s,3)),this.setAttribute(`normal`,new io(c,3)),this.setAttribute(`uv`,new io(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lf=class e extends _o{constructor(e=new xu([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new io(r,3)),this.setAttribute(`normal`,new io(i,3)),this.setAttribute(`uv`,new io(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;nf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];nf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=nf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return uf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function uf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var df=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ff(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mf(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pf(e){let t={};for(let n=0;n<e.length;n++){let r=ff(e[n]);for(let e in r)t[e]=r[e]}return t}function mf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var _f={clone:ff,merge:pf},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bf=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ff(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xf=class extends bf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sf=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends Sf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return R(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wf=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ef=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ep(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function np(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function rp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function ip(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ap=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},op=class extends ap{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case P:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case P:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lp=class extends ap{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fp(n,t,g,y,r);i[p]=up(x,o,_,b,m)}return i}};function up(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function dp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=up(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=dp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ep(t,this.TimeBufferType),this.values=ep(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ep(e.times,Array),values:ep(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tp(e.settings)&&(n.settings={inTangents:ep(e.settings.inTangents,Array),outTangents:ep(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case N:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return N;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tp(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pp.prototype.ValueTypeName=``,pp.prototype.TimeBufferType=Float32Array,pp.prototype.ValueBufferType=Float32Array,pp.prototype.DefaultInterpolation=N;var gp=class extends pp{constructor(e,t,n){super(e,t,n)}};gp.prototype.ValueTypeName=`bool`,gp.prototype.ValueBufferType=Array,gp.prototype.DefaultInterpolation=lt,gp.prototype.InterpolantFactoryMethodLinear=void 0,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`color`;var vp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`number`;var yp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},bp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}};bp.prototype.ValueTypeName=`quaternion`,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends pp{constructor(e,t,n){super(e,t,n)}};xp.prototype.ValueTypeName=`string`,xp.prototype.ValueBufferType=Array,xp.prototype.DefaultInterpolation=lt,xp.prototype.InterpolantFactoryMethodLinear=void 0,xp.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}};Sp.prototype.ValueTypeName=`vector`;var Cp=class{constructor(e=``,t=-1,n=[],r=F){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Tp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(pp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=np(o);o=rp(o,1,c),s=rp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new vp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wp(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return vp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Sp;case`color`:return _p;case`quaternion`:return bp;case`bool`:case`boolean`:return gp;case`string`:return xp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Tp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=wp(e.type),n;if(e.times===void 0){let t=[],n=[];ip(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),tp(e.settings)&&(n.settings={inTangents:ep(e.settings.inTangents,Float32Array),outTangents:ep(e.settings.outTangents,Float32Array)}),n}var Ep={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(em(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!em(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function em(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var tm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},nm=class{constructor(e){this.manager=e===void 0?tm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var rm={},im=class extends Error{constructor(e,t){super(e),this.response=t}},am=class extends nm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ep.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(rm[e]!==void 0){rm[e].push({onLoad:t,onProgress:n,onError:r});return}rm[e]=[],rm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&I(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=rm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new im(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ep.add(`file:${e}`,t);let n=rm[e];delete rm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=rm[e];if(n===void 0)throw this.manager.itemError(e),t;delete rm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},om=new WeakMap,sm=class extends nm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ep.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=om.get(a);e===void 0&&(e=[],om.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=om.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}om.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ep.remove(`image:${e}`);let n=om.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}om.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ep.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cm=class extends nm{constructor(e){super(e)}load(e,t,n,r){let i=new cr,a=new sm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lm=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},um=class extends lm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dm=new H,fm=new B,pm=new B,mm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(fm),pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hm=new B,gm=new yn,_m=new B,vm=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hm,gm,_m),_m.x===1&&_m.y===1&&_m.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hm,gm,_m.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hm,gm,_m),_m.x===1&&_m.y===1&&_m.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hm,gm,_m.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ym=new B,bm=new z,xm=new z,Sm=class extends vm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ym.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ym.x,ym.y).multiplyScalar(-e/ym.z),ym.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ym.x,ym.y).multiplyScalar(-e/ym.z)}getViewSize(e,t){return this.getViewBounds(e,bm,xm),t.subVectors(xm,bm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cm=class extends mm{constructor(){super(new Sm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=un*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wm=class extends lm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Cm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tm=class extends mm{constructor(){super(new Sm(90,1,.5,500)),this.isPointLightShadow=!0}},Em=class extends lm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},eh=class extends vm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends mm{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nh=class extends lm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ih=new WeakMap,ah=class extends nm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&I(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&I(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ep.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ih.has(a)===!0?(r&&r(ih.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ep.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ih.set(s,t),Ep.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ep.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},oh=-90,sh=1,ch=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sm(oh,sh,e,t);r.layers=this.layers,this.add(r);let i=new Sm(oh,sh,e,t);i.layers=this.layers,this.add(i);let a=new Sm(oh,sh,e,t);a.layers=this.layers,this.add(a);let o=new Sm(oh,sh,e,t);o.layers=this.layers,this.add(o);let s=new Sm(oh,sh,e,t);s.layers=this.layers,this.add(s);let c=new Sm(oh,sh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lh=class extends Sm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uh=RegExp(`[\\[\\]\\.:\\/]`,`g`),dh=`[^\\[\\]\\.:\\/]`,fh=`((?:WC+[\\/:])*)`.replace(`WC`,dh),ph=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dh),mh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dh),hh=RegExp(`^`+fh+`([^\\[\\]:\\/]+)?`+ph+mh+`$`),gh=[`material`,`materials`,`bones`,`map`],_h=class{constructor(e,t,n){let r=n||vh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(uh,``)}static parseTrackName(e){let t=hh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vh.Composite=_h,vh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vh.prototype.GetterByBindingType=[vh.prototype._getValue_direct,vh.prototype._getValue_array,vh.prototype._getValue_arrayElement,vh.prototype._getValue_toArray],vh.prototype.SetterByBindingTypeAndVersioning=[[vh.prototype._setValue_direct,vh.prototype._setValue_direct_setNeedsUpdate,vh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_array,vh.prototype._setValue_array_setNeedsUpdate,vh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_arrayElement,vh.prototype._setValue_arrayElement_setNeedsUpdate,vh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_fromArray,vh.prototype._setValue_fromArray_setNeedsUpdate,vh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function yh(e,t,n,r){let i=bh(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case M:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bh(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function xh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Ch={basic:{uniforms:pf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:pf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:pf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:pf([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:pf([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:pf([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:pf([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:pf([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:pf([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:pf([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:pf([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:pf([q.common,q.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:pf([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Ch.physical={uniforms:pf([Ch.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var wh={r:0,b:0,g:0},Th=new H,Eh=new V;Eh.set(-1,0,0,0,1,0,0,0,1);function eg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(wh,gf(e)),n.buffers.color.setClear(wh.r,wh.g,wh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new xl(1,1,1),new bf({name:`BackgroundCubeMaterial`,uniforms:ff(Ch.backgroundCube.uniforms),vertexShader:Ch.backgroundCube.vertexShader,fragmentShader:Ch.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Th.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eh),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new sf(2,2),new bf({name:`BackgroundMaterial`,uniforms:ff(Ch.background.uniforms),vertexShader:Ch.background.vertexShader,fragmentShader:Ch.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function tg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ng(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ig(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ag=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _l(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xl(5,5,5),i=new bf({name:`CubemapFromEquirect`,uniforms:ff(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},og=256,sg=3,cg=20,lg=256,ug=16,dg=3,fg=new B,pg=new W,mg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ch(1,10,null),this._boxMesh=new G(new xl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pg));let h=new ch(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(og,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hg(e,!1,!1),n=Math.log2(e)-sg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=vg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ug);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hg(e,t,n){return new ag(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:gt,depthBuffer:n})}function gg(e,t,n){return new bf({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _g(){return gg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function vg(){return gg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ug}},`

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
	`)}function yg(){return gg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function bg(){return gg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xg(){return gg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ag(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new mg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Eg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function e_(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new fr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function t_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var n_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function r_(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new eh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=n_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var i_=new cr,a_=new vl(1,1),o_=new yl(1),s_=new fr,c_=new pr,l_=new _l,u_=[],d_=[],f_=new Float32Array(16),p_=new Float32Array(9),m_=new Float32Array(4);function h_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u_[i];if(a===void 0&&(a=new Float32Array(i),u_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function __(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function v_(e,t){let n=d_[t];n===void 0&&(n=new Int32Array(t),d_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function y_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2fv(this.addr,t),__(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g_(n,t))return;e.uniform3fv(this.addr,t),__(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4fv(this.addr,t),__(n,t)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;m_.set(r),e.uniformMatrix2fv(this.addr,!1,m_),__(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;p_.set(r),e.uniformMatrix3fv(this.addr,!1,p_),__(n,r)}}function T_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;f_.set(r),e.uniformMatrix4fv(this.addr,!1,f_),__(n,r)}}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2iv(this.addr,t),__(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g_(n,t))return;e.uniform3iv(this.addr,t),__(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4iv(this.addr,t),__(n,t)}}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2uiv(this.addr,t),__(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g_(n,t))return;e.uniform3uiv(this.addr,t),__(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4uiv(this.addr,t),__(n,t)}}function s1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s1(a_):i_,n.setTexture2D(t||a,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c_,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s1(o_):l_,n.setTextureCube(t||a,i)}function d1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s_,i)}function f1(e){switch(e){case 5126:return y_;case 35664:return b_;case 35665:return x_;case 35666:return S_;case 35674:return C_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return r1;case 36294:return i1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}function p1(e,t){e.uniform1fv(this.addr,t)}function m1(e,t){let n=h_(t,this.size,2);e.uniform2fv(this.addr,n)}function h1(e,t){let n=h_(t,this.size,3);e.uniform3fv(this.addr,n)}function g1(e,t){let n=h_(t,this.size,4);e.uniform4fv(this.addr,n)}function _1(e,t){let n=h_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v1(e,t){let n=h_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function y1(e,t){let n=h_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b1(e,t){e.uniform1iv(this.addr,t)}function x1(e,t){e.uniform2iv(this.addr,t)}function S1(e,t){e.uniform3iv(this.addr,t)}function C1(e,t){e.uniform4iv(this.addr,t)}function w1(e,t){e.uniform1uiv(this.addr,t)}function T1(e,t){e.uniform2uiv(this.addr,t)}function E1(e,t){e.uniform3uiv(this.addr,t)}function e0(e,t){e.uniform4uiv(this.addr,t)}function t0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i),o;g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s1(a_):i_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c_,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i),o;g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s1(o_):l_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s_,a[e])}function a0(e){switch(e){case 5126:return p1;case 35664:return m1;case 35665:return h1;case 35666:return g1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return x1;case 35668:case 35672:return S1;case 35669:case 35673:return C1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return i0}}var o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f1(t.type)}},s0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a0(t.type)}},c0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l0=/(\w+)(\])?(\[|\.)?/g;function u0(e,t){e.seq.push(t),e.map[t.id]=t}function d0(e,t,n){let r=e.name,i=r.length;for(l0.lastIndex=0;;){let a=l0.exec(r),o=l0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u0(n,l===void 0?new o0(s,e,t):new s0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c0(s),u0(n,e)),n=e}}}var f0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m0=37297,h0=0;function g0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _0=new V;function v0(e){Tn._getMatrix(_0,Tn.workingColorSpace,e);let t=`mat3( ${_0.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g0(e.getShaderSource(t),r)}return i}var b0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x0=new B;function S0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w0(e){return e!==``}function T0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function tv(e){return e.replace(ev,nv)}function nv(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tv(n)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(e){return e.replace(rv,av)}function av(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ov(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},cv={302:`ENVMAP_MODE_REFRACTION`},lv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function uv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:cv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:lv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w0).join(`
`),p=S0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(g+=`
`)):(h=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w0).join(`
`),g=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b0[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=v0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(x0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x0.x.toFixed(4)}, ${x0.y.toFixed(4)}, ${x0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w0).join(`
`)),o=tv(o),o=T0(o,n),o=E0(o,n),s=tv(s),s=T0(s,n),s=E0(s,n),o=iv(o),s=iv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p0(i,i.VERTEX_SHADER,v),x=p0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y0(i,b,`vertex`),n=y0(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f0(i,m),w=C0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var dv=0,fv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pv(e),t.set(e,n)),n}},pv=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function mv(e,t,n,r,i,a){let o=new wr,s=new fv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ch[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,j=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,M=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,N=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,P=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(P=e.toneMapping);let pt=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:j,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?pt.length-1:null,envMapSize:oe?pt[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:M,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:N,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:M&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:N&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||N),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:M&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ch[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new uv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function hv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function gv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _v(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||gv),r.length>1&&r.sort(t||_v),i.length>1&&i.sort(t||_v)}}}function yv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new vv,e.set(t,[i])):n>=r.length?(i=new vv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new W};break;case`SpotLight`:n={position:new B,direction:new B,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Sv=0;function Cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wv(e){let t=new bv,n=xv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Cv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Tv(e){let t=new wv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ev(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tv(e),t.set(n,[a])):r>=i.length?(a=new Tv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`,ny=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ry=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],iy=new H,ay=new B,oy=new B;function sy(e,t,n){let r=new bc,a=new z,o=new z,c=new lr,l=new Tf,u=new Ef,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new bf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:ey,fragmentShader:ty}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new vl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new ag(a.x),p.map.depthTexture=new yl(a.x,h)):(p.map=new dr(a.x,a.y),p.map.depthTexture=new vl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ay.setFromMatrixPosition(d.matrixWorld),e.position.copy(ay),oy.copy(e.position),oy.add(ny[t]),e.up.copy(ry[t]),e.lookAt(oy),e.updateMatrixWorld(),n.makeTranslation(-ay.x,-ay.y,-ay.z),iy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(iy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cy(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ae=new lr().fromArray(ie),oe=new lr().fromArray(j);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),le(e.CULL_FACE),fe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let M={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(M[r],M[i],M[o],M[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ly(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):wt(`canvas`)}function O(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?_t:Tn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function j(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),j(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),j(e),de(e)}function le(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ue(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function de(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&se(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let M=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Ce(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let he={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ge={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,he[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,he[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,he[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ge[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ge[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,_e[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=be(r.start,n.width,4),c=be(t.start,n.width,4);r.start<=i+1&&s===c&&be(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Se(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ye(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=it(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ne(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ve(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=A(n,t);if(n.isDepthTexture)u=re(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&xe(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=yh(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=yh(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=at(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=at(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r){if(n.image.length!==6)return;let i=ye(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Tn.getPrimaries(Tn.workingColorSpace),s=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=it(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h),C;if(ve(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=at(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function we(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),rt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,nt(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?me(n.depthTexture,0):pe(n.depthTexture,0);let s=a.__webglTexture,c=nt(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)rt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)rt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ee(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(n.__webglFramebuffer[0],t,0):Ee(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Te(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(p.maxSamples,e.samples)}function rt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=M;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=me,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&we(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&et(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,oe),ie(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&rt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ve(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)we(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ve(s,i),we(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ve(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else we(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function uy(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,py=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bf({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},my=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new py,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new z,ee=null,k=null,te=new Sm;te.viewport=new lr;let ne=new Sm;ne.viewport=new lr;let re=[te,ne],A=new lh,ie=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new vl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,j=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ue=null,de=new xh;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Sm,o.layers.enable(n),o.viewport=new lr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},hy=new H,gy=new V;gy.set(-1,0,0,0,1,0,0,0,1);function _y(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function vy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),by=null;function xy(){return by===null&&(by=new ic(yy,16,16,k,_),by.name=`DFG_LUT`,by.minFilter=s,by.magFilter=s,by.wrapS=n,by.wrapT=n,by.generateMipmaps=!1,by.needsUpdate=!0),by}var Sy=class{constructor(e={}){let{canvas:t=Tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,re=[],A=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,M=null,fe=-1,pe=null,me=new lr,he=new lr,ge=null,_e=new W(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new lr(0,0,ye,be),Te=new lr(0,0,ye,be),Ee=!1,et=new bc,tt=new Sc,nt=!1,rt=!1,it=new H,at=new B,ot=new lr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return M===null?xe:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,F,mt,gt,_t,vt,yt,bt,St,Ct,wt,Et,tn,nn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){dt=new Cg(N),dt.init(),cn=new uy(N,dt),ft=new rg(N,dt,e,cn),P=new cy(N,dt),ft.reversedDepthBuffer&&m&&P.buffers.depth.setReversed(!0),se=N.createFramebuffer(),ce=N.createFramebuffer(),le=N.createFramebuffer(),pt=new Eg(N),F=new hv,mt=new ly(N,dt,P,F,ft,cn,pt),gt=new Sg(j),_t=new Sh(N),ln=new tg(N,_t),vt=new wg(N,_t,pt,ln),yt=new t_(N,vt,_t,ln,pt),an=new e_(N,ft,mt),Et=new ig(F),bt=new mv(j,gt,dt,ft,ln,Et),St=new _y(j,F),Ct=new yv,wt=new Ev(dt),nn=new eg(j,gt,P,yt,x,s),tn=new sy(j,yt,ft),un=new vy(N,pt,ft,P),on=new ng(N,dt,pt),sn=new Tg(N,dt,pt),pt.programs=bt.programs,j.capabilities=ft,j.extensions=dt,j.properties=F,j.renderLists=Ct,j.shadowMap=tn,j.state=P,j.info=pt}S!==1009&&(ie=new r_(S,t.width,t.height,o,r,i));let R=new my(j,N);this.xr=R,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){R.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=C.has(t)}if(e){let e=M.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),nn.dispose(),Ct.dispose(),wt.dispose(),mt.dispose(),F.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),bt.dispose(),R.dispose(),R.removeEventListener(`sessionstart`,vn),R.removeEventListener(`sessionend`,z),yn.stop()};function fn(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){en(`WebGLRenderer: Context Restored.`),ae=!1;let e=pt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;dn(),pt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function mn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial&&bt.releaseShaderCache(e))})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=rr(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=_t.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),nt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),k=wt.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),oe!==null&&oe.updateLights(k.state.lightsArray),rt=this.localClippingEnabled,(nt=Et.init(this.clippingPlanes,rt))===!0&&Et.setGlobalState(this.clippingPlanes,t),oe!==null&&tn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),k=A.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){yn.stop()}function z(){yn.start()}let yn=new xh;yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,R.setAnimationLoop(e),e===null?yn.stop():yn.start()},R.addEventListener(`sessionstart`,vn),R.addEventListener(`sessionend`,z),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=R.enabled===!0&&R.isPresenting===!0,r=ie!==null&&(M===null||n)&&ie.begin(j,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(R.cameraAutoUpdate===!0&&R.updateCamera(t),t=R.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,M),k=wt.get(e,A.length),k.init(t),k.state.textureUnits=mt.getTextureUnits(),A.push(k),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,xt,t.reversedDepth),rt=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,rt),O=Ct.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,R.enabled===!0&&R.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,j.sortObjects)}bn(e,t,0,j.sortObjects),O.finish(),oe!==null&&oe.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Se,Ce),(ct=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1)&&nn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Et.beginShadows();let i=k.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&Et.endShadows(),(r&&ie.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)V(n,r,e,i[t]);ct&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(O,e,n,n.viewport)}}else r.length>0&&V(n,r,e,t),ct&&nn.render(e),xn(O,e,t)}M!==null&&de===0&&(mt.updateMultisampleRenderTarget(M),mt.updateRenderTargetMipmap(M)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),ln.resetDefaultState(),fe=-1,pe=null,A.pop(),A.length>0?(k=A[A.length-1],mt.setTextureUnits(k.state.textureUnits),nt===!0&&Et.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ot.z,s,t)}}else a.visible&&O.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),nt===!0&&Et.setGlobalState(j.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function V(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),(ve=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ct&&nn.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),nt===!0&&Et.setGlobalState(j.clippingPlanes,r),Sn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,d),j.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),j.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=st);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=bt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,j),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?j.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?er(r,t,i,s,h):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,mt),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,mt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=xy()),w){if(E.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&ir(O,T),a&&r.fog===!0&&St.refreshFogUniforms(O,a),St.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}f0.upload(N,tr(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f0.upload(N,tr(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function ir(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=se),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function ar(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=ar(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,cn.convert(l),cn.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rn(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ce),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ue=0,de=0,M=null,P.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},Cy=[0,3,5,7,10,12,15],wy=class{ctx=null;master=null;noiseBuf=null;_volume=.7;unlock(){if(!this.ctx){this.ctx=new AudioContext({latencyHint:`interactive`}),this.master=this.ctx.createGain(),this.master.gain.value=this._volume;let e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination);let t=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let e=0;e<t;e++)n[e]=Math.random()*2-1}this.ctx.state===`suspended`&&this.ctx.resume()}set volume(e){this._volume=e,this.master&&(this.master.gain.value=e)}tone(e,t,n,r,i,a=0){let o=this.ctx;if(!o||!this.master)return;let s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=n,c.frequency.setValueAtTime(e,s),i&&c.frequency.exponentialRampToValueAtTime(i,s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r,s+.004),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(this.master),c.start(s),c.stop(s+t+.02)}noise(e,t,n,r,i,a=1,o=0){let s=this.ctx;if(!s||!this.master||!this.noiseBuf)return;let c=s.currentTime+o,l=s.createBufferSource();l.buffer=this.noiseBuf;let u=s.createBiquadFilter();u.type=n,u.Q.value=a,u.frequency.setValueAtTime(r,c),i&&u.frequency.exponentialRampToValueAtTime(i,c+e);let d=s.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(t,c+.005),d.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u).connect(d).connect(this.master),l.start(c,Math.random()*.5),l.stop(c+e+.02)}weaponHit(e,t,n,r){let i=2**(Math.min(12,Math.max(0,r-1)*.5)/12);switch(t){case`stab`:this.noise(.03,.45,`highpass`,4200*i),this.tone(1250*i,.04,`square`,.05);break;case`pierce`:this.noise(.02,.3,`highpass`,5200),this.tone(2100*i,.18,`sine`,.09),this.tone(3150*i,.1,`sine`,.04);break;case`cut`:this.noise(.07,.45,`bandpass`,5200*i,1800,3);break;case`hook`:this.noise(.06,.4,`bandpass`,2600*i,4200,5),this.tone(700*i,.05,`sawtooth`,.04);break;case`cleave`:this.noise(.05,.4,`lowpass`,2400);break;default:this.noise(.05,.45,`bandpass`,3400*i,1600,2)}this.hit(e,n,i)}hit(e,t=!1,n=1){this.noise(.04,.35,`highpass`,t?1800:3e3),t&&(this.tone(120,.18,`sine`,.6,60),this.noise(.12,.35,`lowpass`,900,200));let r=Cy[Math.max(0,Math.min(Math.floor(e+1e-6),Cy.length-1))],i=(t?330:660)*2**(r/12)*n;this.tone(i,.12,`triangle`,.35),this.tone(i*2,.06,`sine`,.12)}weakHit(){this.noise(.025,.25,`highpass`,4e3),this.tone(880,.05,`sine`,.12)}miss(){this.noise(.09,.35,`lowpass`,600),this.tone(160,.1,`sine`,.25,90)}expire(){this.tone(520,.15,`sine`,.15,300)}spawn(){this.tone(1400,.03,`sine`,.05)}finisher(){this.noise(.22,.6,`bandpass`,6e3,400,2),this.tone(110,.35,`sine`,.7,40,.08),this.noise(.25,.4,`lowpass`,1500,200,1,.08),this.tone(1760,.5,`sine`,.08,void 0,.08),this.tone(2637,.4,`sine`,.05,void 0,.08)}stun(){[0,.07,.14].forEach((e,t)=>this.tone(1320*2**(t*4/12),.25,`sine`,.12,void 0,e))}stagger(){this.tone(220,.12,`square`,.06,180)}windup(){this.tone(70,.6,`sawtooth`,.12,140),this.noise(.6,.15,`bandpass`,300,900,4)}mobAttack(){this.noise(.3,.8,`lowpass`,2e3,100),this.tone(90,.4,`sine`,.8,35)}won(){[0,4,7,12].forEach((e,t)=>this.tone(523*2**(e/12),.35,`triangle`,.25,void 0,t*.09))}lost(){[0,-3,-7].forEach((e,t)=>this.tone(330*2**(e/12),.4,`sawtooth`,.12,void 0,t*.15))}trackOsc=null;trackOsc2=null;trackGain=null;track(e,t){let n=this.ctx;if(!n||!this.master)return;if(!this.trackGain){this.trackGain=n.createGain(),this.trackGain.gain.value=0,this.trackOsc=n.createOscillator(),this.trackOsc.type=`triangle`,this.trackOsc2=n.createOscillator(),this.trackOsc2.type=`sine`;let e=n.createBiquadFilter();e.type=`lowpass`,e.frequency.value=2400,this.trackOsc.connect(e),this.trackOsc2.connect(e),e.connect(this.trackGain).connect(this.master),this.trackOsc.start(),this.trackOsc2.start()}let r=n.currentTime,i=330*2**Math.min(1,t);this.trackOsc.frequency.setTargetAtTime(i,r,.02),this.trackOsc2.frequency.setTargetAtTime(i*1.5,r,.02),this.trackGain.gain.setTargetAtTime(e?.07:0,r,e?.015:.04)}kill(){this.tone(95,.45,`sine`,.7,38),this.noise(.45,.45,`lowpass`,1800,120,1,.03),this.noise(.2,.25,`bandpass`,3e3,900,2,.05)}door(){this.tone(62,1.1,`sawtooth`,.08,48),this.noise(1,.22,`bandpass`,420,260,8),this.tone(180,.6,`triangle`,.05,150,.15),this.tone(55,.5,`sine`,.55,32,1),this.noise(.35,.35,`lowpass`,600,120,1,1)}bossWake(){this.tone(48,1.2,`sawtooth`,.16,110),this.noise(1.2,.3,`bandpass`,220,1200,3),this.tone(85,.7,`square`,.08,60,.9),this.noise(.8,.5,`lowpass`,2600,300,1,.9)}gradeTick(){this.tone(1100,.05,`triangle`,.12)}stamp(e){this.tone(70,.3,`sine`,.8,40),this.noise(.2,.5,`lowpass`,1400,200),e&&[0,4,7,12,16].forEach((e,t)=>this.tone(784*2**(e/12),.5,`triangle`,.18,void 0,.08+t*.06))}click(){this.tone(900,.04,`sine`,.1)}},Ty=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},Ey=class extends Ty{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function e2(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var t2={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:e2,toHexString:e2},n2={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},r2=[t2,n2,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=n2.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return n2.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=n2.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return n2.toHexString(i)}}];function i2(e){return r2.find(t=>t.match(e))}var a2=class extends Ty{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=i2(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=e2(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},o2=class extends Ty{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},s2=class extends Ty{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},c2=class extends Ty{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},l2=class extends Ty{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},u2=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function d2(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var f2=!1,p2=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!f2&&o&&(d2(u2),f2=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new c2(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new s2(this,e,t,n,r,i);case`boolean`:return new Ey(this,e,t);case`string`:return new l2(this,e,t);case`function`:return new o2(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new a2(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof o2||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof o2)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},m2=[[`mobHp`,20,400,5,`Mob HP`],[`finisherDamage`,2,60,1,`Finisher damage`],[`targetsPerChain`,1,8,1,`Crit points per chain`],[`critRadius`,.04,.4,.005,`Crit radius (m)`],[`rangeM`,1.5,20,.1,`Range to mob (m, next run)`],[`waveLifetimeSec`,.5,12,.1,`Crit timer (s)`],[`attackClockSec`,2,12,.25,`Attack clock (s)`],[`attackDamage`,0,50,1,`Mob hit damage`],[`staggerPushSec`,0,5,.25,`Stagger push-back (s)`],[`stunPerFinisher`,0,1,.02,`Stun meter per finisher`],[`stunFastMul`,1,3,.05,`Fast chain stun x`],[`stunPerTargetSec`,0,1.5,.05,`Fast chain if under (s per crit)`],[`stunSec`,0,6,.25,`Stun length (s)`],[`stunImmuneSec`,0,20,.5,`Stun meter frozen after (s)`],[`weakHitDamageMul`,0,1,.05,`Wrong-hit damage x`],[`weakHitCharge`,0,1,.02,`Wrong-hit charge (stages)`],[`strafeSpeed`,0,4,.05,`Strafe speed (m/s)`],[`strafeAccel`,0,12,.25,`Strafe accel (m/s², 0 = instant)`],[`playerHp`,20,300,5,`Player HP`]],h2=[[`holdSec`,.1,2,.05,`Hold to break (s)`],[`trackSpeed`,.3,6,.1,`Serpent speed (m/s)`],[`missAfterSec`,.1,2,.05,`Off-target fire = miss after (s)`],[`slipDecayPerSec`,0,3,.05,`Slip decay (s lost per s)`]],g2=.6,_2=.3,v2=class{knobs;time=0;fightTime=0;mobHp;playerHp;charge=0;stunMeter=0;clock=0;stunLeft=0;stunImmuneLeft=0;finisherLeft=0;chainStartedAt=0;targets=[];pending=[];outcome=`playing`;stats={shots:0,hits:0,weakHits:0,misses:0,expiries:0,finishers:0,staggers:0,stuns:0,hitsTaken:0,damageTaken:0,distSum:0,chainTimes:[],trackSec:0,onTargetSec:0,pushSec:0};offFireSec=0;events=[];lastSlots=[];windupSent=!1;slotCount;rng;slotPos;lastHitSlot=-1;chainDist=[];phase=0;phaseLeft=0;constructor(e,t,n=Math.random,r){this.knobs=e,this.slotCount=t,this.rng=n,this.slotPos=r,this.mobHp=e.mobHp,this.playerHp=e.playerHp,this.knobs={...e,phases:e.phases.map(e=>({...e}))},this.spawnWave()}get chainSize(){let e=Math.max(1,Math.round(this.knobs.targetsPerChain));return this.knobs.spawnAllAtOnce&&this.knobs.maxVisible<=0?Math.min(e,this.slotCount):e}get wantVisible(){let e=Math.ceil(this.chainSize-this.charge-1e-6),t=this.knobs.spawnAllAtOnce?this.knobs.maxVisible>0?this.knobs.maxVisible:1/0:1;return Math.min(e,t,this.slotCount)}get timerSec(){return this.knobs.spawnAllAtOnce?this.knobs.waveLifetimeSec:this.knobs.waveLifetimeSec/this.chainSize}timerFracOf(e){return Math.min(1,(this.time-e.spawnedAt)/this.timerSec)}get clockFrac(){return Math.min(1,this.clock/this.knobs.attackClockSec)}drain(){let e=this.events;return this.events=[],e}update(e){if(this.outcome!==`playing`)return;if(this.time+=e,this.phaseLeft<=0&&(this.fightTime+=e),this.pending.length){let e=this.pending.filter(e=>e.at<=this.time);this.pending=this.pending.filter(e=>e.at>this.time);for(let t of e){if(this.outcome!==`playing`||this.finisherLeft>0)break;t.target?this.landHit(t.target,t.distNorm,t.wrongButton):this.landMiss()}}if(this.finisherLeft>0&&(this.finisherLeft-=e,this.finisherLeft<=0)){if(this.finisherLeft=0,this.mobHp<=0){this.outcome=`won`,this.targets=[],this.events.push({type:`won`});return}this.phaseLeft<=0&&(this.chainStartedAt=this.time,this.spawnWave())}if(this.phaseLeft>0&&this.finisherLeft<=0&&(this.phaseLeft-=e,this.phaseLeft<=0)){this.phaseLeft=0;let e=this.knobs.phases[this.phase-1];this.knobs.strafeSpeed=e.strafeSpeed,this.knobs.strafeAccel=e.strafeAccel,this.knobs.attackClockSec*=e.attackClockMul,this.knobs.critRadius=Math.max(Math.min(this.knobs.critRadius,this.knobs.minCritRadius),this.knobs.critRadius*e.critRadiusMul),e.maxVisible>=0&&(this.knobs.maxVisible=e.maxVisible),e.blinkSec!==void 0&&(this.knobs.blinkSec=e.blinkSec),e.track&&e.trackHoldSec&&(this.knobs.holdSec=e.trackHoldSec,this.knobs.missAfterSec=e.track.missAfterSec,this.knobs.slipDecayPerSec=e.track.slipDecayPerSec,this.knobs.stunSpeedMul=e.track.stunSpeedMul,this.knobs.trackDistanceM=e.trackDistanceM??this.knobs.rangeM,this.knobs.maxVisible=e.trackVisible??this.knobs.maxVisible,this.knobs.blinkSec=0),this.events.push({type:`phaseEnd`,index:this.phase-1}),this.chainStartedAt=this.time,this.spawnWave()}if(this.phaseLeft<=0&&(this.stunImmuneLeft=Math.max(0,this.stunImmuneLeft-e)),this.stunLeft>0)this.stunLeft=Math.max(0,this.stunLeft-e);else if(this.finisherLeft<=0&&this.phaseLeft<=0&&this.knobs.attacks&&(this.clock+=e,!this.windupSent&&this.clock>=this.knobs.attackClockSec-.6&&(this.windupSent=!0,this.events.push({type:`windup`})),this.clock>=this.knobs.attackClockSec&&(this.clock=0,this.windupSent=!1,this.playerHp=Math.max(0,this.playerHp-this.knobs.attackDamage),this.stats.hitsTaken++,this.stats.damageTaken+=this.knobs.attackDamage,this.events.push({type:`mobAttack`,damage:this.knobs.attackDamage}),this.playerHp<=0))){this.outcome=`lost`,this.targets=[],this.events.push({type:`lost`});return}if(this.knobs.blinkSec>0&&!this.tracking&&this.finisherLeft<=0&&this.phaseLeft<=0){let e=[];for(let t of this.targets){if(this.time-(t.shownAt??t.spawnedAt)<this.knobs.blinkSec)continue;let n=this.targets.map(e=>e.slot),[r]=this.pickSlots(1,n,[t.slot]);r!==void 0&&(t.slot=r,t.shownAt=this.time,e.push(r))}e.length&&this.events.push({type:`spawn`,slots:e,newWave:!1})}let t=this.targets.filter(e=>this.time-e.spawnedAt>=this.timerSec);t.length>0&&(this.stats.expiries++,this.knobs.expiryCostsCharge&&(this.charge=Math.max(0,this.charge-1)),this.targets=this.targets.filter(e=>!t.includes(e)),this.events.push({type:`expire`,charge:this.charge}),this.refill(t.map(e=>e.slot)))}hit(e,t,n=0){if(this.outcome!==`playing`)return;let r=this.targets[e];if(!r)return;this.stats.shots++;let i=this.knobs.twoButton&&r.button!==n,a=this.travelSec;a>0?(this.pending.push({at:this.time+a,target:r,distNorm:t,wrongButton:i}),this.events.push({type:`fire`,slot:r.slot,travelSec:a})):this.landHit(r,t,i)}get travelSec(){return this.knobs.projectileSpeed>0?this.knobs.rangeM/this.knobs.projectileSpeed:0}landHit(e,t,n=!1,r){let i=this.targets.indexOf(e);if(i<0){this.landMiss();return}let a=this.knobs.ordered&&i!==0?`order`:n?`button`:void 0;this.stats.hits++,a&&this.stats.weakHits++;let o=this.knobs.precision>0?r?r.ring:b2(t,this.knobs.bullFrac):void 0,s=o===void 0?1:this.ringMul(o),c=this.knobs.hitDamage*s*(a?this.knobs.weakHitDamageMul:1),l=Math.min(c,Math.max(0,this.mobHp-1));this.mobHp-=l,this.stats.distSum+=t,this.chainDist.push(t),this.charge=Math.min(this.chainSize,this.charge+(a?this.knobs.weakHitCharge:1)),this.lastHitSlot=e.slot,this.targets.splice(i,1);let u={type:`hit`,charge:this.charge,distNorm:t,slot:e.slot,damage:l};a&&(u.weak=a),o!==void 0&&(u.ring=o),o!==void 0&&r&&(u.bullShare=+r.bullShare.toFixed(3)),this.knobs.twoButton&&(u.hand=n?e.button===0?2:0:e.button),this.events.push(u);let d=this.knobs.staggerPushSec*this.knobs.staggerHitMul*(o===0?this.knobs.staggerBullMul:1)*(a?this.knobs.weakHitCharge:1);d>0&&this.pushClock(d);let f=this.checkPhase();if(this.charge>=this.chainSize-1e-6)this.finish();else if(!f){let t=this.tracking?[e.slot-1,e.slot,e.slot+1]:[e.slot];this.refill(t,e.slot)}}precisionMul(e){return this.knobs.precision<=0?1:this.ringMul(b2(e,this.knobs.bullFrac))}ringMul(e){let t=this.knobs.precision;return t<=0?1:e===0?1+t:e===1?1:Math.max(.3,1-t)}checkPhase(){let e=this.knobs.phases,t=!1;for(;this.phase<e.length&&this.mobHp<=e[this.phase].atHpFrac*this.knobs.mobHp;){let n=e[this.phase];this.events.push({type:`phase`,index:this.phase,label:n.label,beatSec:n.beatSec}),this.phase++,t=!0,this.phaseLeft=Math.max(.01,n.beatSec);let r=n.atHpFrac*this.knobs.mobHp,i=this.phase<e.length?e[this.phase].atHpFrac*this.knobs.mobHp:0;this.mobHp=Math.max(this.mobHp,r-(n.carryMax??.1)*(r-i)),this.stunLeft=0,this.stunMeter*=n.stunCarry??.5,this.stunImmuneLeft=this.phaseLeft+(this.finisherLeft>0?this.finisherLeft:0)+this.knobs.stunImmuneSec,this.clock=0,this.windupSent=!1,this.targets=[],this.pending=[]}return t}get tracking(){return this.knobs.holdSec>0}holdFracOf(e){return this.tracking?Math.min(1,e.held/this.knobs.holdSec):0}track(e,t,n,r){if(this.outcome!==`playing`||!this.tracking||this.targets.length===0||this.finisherLeft>0)return;let i=this.knobs,a=i.fireMode===`aim`||r,o=a&&t>=0;a&&(this.stats.trackSec+=e),o&&(this.stats.onTargetSec+=e);let s=o?this.targets[t]:void 0;for(let t of this.targets)t===s||t.held<=0||(i.slipMode===`reset`?t.held=0:i.slipMode===`decay`&&(t.held=Math.max(0,t.held-i.slipDecayPerSec*e)),t.held===0&&(t.distAcc=0,t.bullSec=0,t.midSec=0));o||!r||i.fireMode!==`hold`?this.offFireSec=0:(this.offFireSec+=e,this.offFireSec>=i.missAfterSec&&(this.offFireSec=0,this.stats.shots++,this.landMiss())),s&&(s.held+=e,s.distAcc+=n*e,n<i.trackBullFrac&&(s.bullSec=(s.bullSec??0)+e),n<2/3&&(s.midSec=(s.midSec??0)+e),s.held>=i.holdSec&&(this.stats.shots++,this.landHit(s,s.distAcc/s.held,!1,y2(s,i.trackRingShare))))}pushClock(e){this.clock=Math.max(0,this.clock-e),this.stats.pushSec+=e,this.clock<this.knobs.attackClockSec-.6&&(this.windupSent=!1),this.events.push({type:`push`,sec:e})}miss(){if(this.outcome!==`playing`||this.targets.length===0)return;this.stats.shots++;let e=this.travelSec;e>0?(this.pending.push({at:this.time+e,target:null,distNorm:1}),this.events.push({type:`fire`,slot:-1,travelSec:e})):this.landMiss()}landMiss(){this.targets.length!==0&&(this.stats.misses++,this.charge=Math.max(0,this.charge-1),this.events.push({type:`miss`,charge:this.charge}),this.refill())}finish(){let e=this.time-this.chainStartedAt,t=this.chainDist.length?this.chainDist.reduce((e,t)=>e+t,0)/this.chainDist.length:.5,n=this.knobs.finisherDamage*this.precisionMul(t);this.chainDist=[],this.pending=[],this.mobHp=Math.max(0,this.mobHp-n),this.charge=0,this.targets=[],this.finisherLeft=g2,this.stats.finishers++,this.stats.chainTimes.push(e),this.events.push({type:`finisher`,damage:n,chainSec:e}),this.checkPhase();let r=this.knobs.staggerPushSec*this.knobs.staggerFinisherMul;if(this.clock=Math.max(0,this.clock-r),this.stats.pushSec+=r,this.clock<this.knobs.attackClockSec-.6&&(this.windupSent=!1),this.stats.staggers++,this.events.push({type:`stagger`}),this.stunLeft>0||this.stunImmuneLeft>0)return;let i=e<=(this.knobs.stunPerTargetSec+this.knobs.holdSec)*this.chainSize;this.stunMeter=Math.min(1,this.stunMeter+this.knobs.stunPerFinisher*(i?this.knobs.stunFastMul:1)),this.stunMeter>=1-1e-6?(this.stunMeter=0,this.stunLeft=this.knobs.stunSec,this.stunImmuneLeft=this.knobs.stunSec+this.knobs.stunImmuneSec,this.clock=Math.max(0,this.clock-this.knobs.staggerPushSec),this.windupSent=!1,this.stats.stuns++,this.events.push({type:`stun`,sec:this.knobs.stunSec})):this.events.push({type:`stunBuild`,meter:this.stunMeter})}spawnWave(){let e=this.tracking?this.pickSpread(this.wantVisible,[],this.lastSlots):this.pickNew(this.wantVisible,[],this.lastSlots);this.lastSlots=e,this.targets=e.map(e=>this.newTarget(e)),this.events.push({type:`spawn`,slots:e,newWave:!0})}refill(e=[],t=-1){let n=this.wantVisible-this.targets.length;if(n<=0)return;let r=this.targets.map(e=>e.slot),i=this.tracking?this.pickSpread(n,r,e,t):this.pickNew(n,r,e);for(let e of i)this.targets.push(this.newTarget(e));i.length&&this.events.push({type:`spawn`,slots:i,newWave:!1})}newTarget(e){let t=this.knobs.twoButton&&this.rng()<.5?2:0;return{slot:e,spawnedAt:this.time,held:0,distAcc:0,button:t}}pickNew(e,t,n){if(!this.knobs.farSpawn||e!==1||!this.slotPos||this.lastHitSlot<0)return this.pickSlots(e,t,n);let r=this.slotPos(this.lastHitSlot),i=[...Array(this.slotCount).keys()].filter(e=>!t.includes(e)&&e!==this.lastHitSlot);if(!i.length)return this.pickSlots(e,t,n);let a=e=>{let t=this.slotPos(e);return Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z)};return i.sort((e,t)=>a(t)-a(e)),[i[Math.min(i.length-1,Math.floor(this.rng()*2))]]}pickSpread(e,t,n,r=-1){let i=[],a=[...t],o=e=>new Set(e.flatMap(e=>[e-1,e,e+1])),s=o(n),c=Math.max(1,Math.round(this.knobs.bodies??1)),l=e=>Math.floor(e*c/this.slotCount),u=c>1&&r>=0?l(r):-1;for(let t=0;t<e;t++){let e=o(a),t=[...Array(this.slotCount).keys()].filter(e=>!a.includes(e)),n=[t.filter(t=>!s.has(t)&&!e.has(t)),t.filter(e=>!s.has(e)),t],r=new Set(a.map(l)),d=c>1?[e=>l(e)!==u&&!r.has(l(e)),e=>l(e)!==u,e=>!r.has(l(e)),()=>!0]:[()=>!0],f=[];for(let e of d)if(f=n.map(t=>t.filter(e)).find(e=>e.length)??[],f.length)break;if(!f.length)break;let p=f[Math.floor(this.rng()*f.length)];i.push(p),a.push(p)}return i}pickSlots(e,t,n=[]){let r=[...Array(this.slotCount).keys()].filter(e=>!t.includes(e)),i=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(this.rng()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},a=i(r.filter(e=>!n.includes(e))),o=i(r.filter(e=>n.includes(e)));return[...a,...o].slice(0,e)}};function y2(e,t){let n=Math.max(1e-9,e.held),r=(e.bullSec??0)/n,i=(e.midSec??0)/n;return{ring:r>=t?0:i>=t?1:2,bullShare:r}}function b2(e,t=1/3){let n=Math.min(1,Math.max(0,e));return n<t?0:n<2/3?1:2}var x2={healBetweenRooms:0,randomPool:[`goblin_scout`,`skeleton_archer`,`dire_wolf_pack`,`stone_golem`,`cave_spider`,`giant_serpent`],gates:[{id:`encounter1`,name:`Encounter 1: Goblin Warband`,rank:`B`,blurb:`Clicking. Goblin Scout, Skeleton Archer, Stone Golem, then the Goblin Chieftain, who strafes with Gridshot points and then shrinks them.`,rooms:[`goblin_scout`,`skeleton_archer`,`stone_golem`,`goblin_chieftain`]},{id:`encounter2`,name:`Encounter 2: Harpy Cliffs`,rank:`B`,blurb:`Tracking. Cave Spider, Giant Serpent, Harpy, then the Harpy Matriarch, who sweeps wide and then turns sharp.`,rooms:[`cave_spider`,`giant_serpent`,`harpy`,`harpy_matriarch`]},{id:`encounter3`,name:`Encounter 3: Old Mine`,rank:`B`,blurb:`Mixed. Dire Wolf Pack (wide flicks), Shaft Bats (blinking points), Ore Crawlers (switch between two trackers), then the Deep Warden, an elite boss whose armor cracks to a core you track.`,rooms:[`dire_wolf_pack`,`shaft_bats`,`ore_crawlers`,`deep_warden`]}],defaultRank:`B`,ranks:[{id:`E`,label:`Easy`,sizeMul:1.25,speedMul:.8,gradeTimeMul:.9},{id:`B`,label:`Medium`,sizeMul:1,speedMul:1,gradeTimeMul:1},{id:`S`,label:`Hard`,sizeMul:.75,speedMul:1.2,gradeTimeMul:1.15}],grading:{weights:{time:3,accuracy:2,hits:2},defaultGradeTimes:[15,22,32],accuracyCutoffs:[.95,.85],hitsCutoffs:[0,2],letterCutoffs:{S:1,A:.714,B:.571,C:.428,D:.285}},quickHunt:{rooms:3,pool:[`goblin_scout`,`skeleton_archer`,`stone_golem`,`cave_spider`,`giant_serpent`,`harpy`,`dire_wolf_pack`,`shaft_bats`,`ore_crawlers`,`goblin_sneak`,`skeleton_veteran`,`storm_harpy`],bosses:[`goblin_chieftain`,`harpy_matriarch`,`deep_warden`],targetAimSec:60,adaptive:{minLevel:1,maxLevel:16,mediumLevel:6,sizeStep:.05,speedStep:.04,gradeStepEasier:.02,gradeStepHarder:.03,upGrades:[`S`,`A`],downOnLoss:!0}},daily:{name:`Daily Gate`}},S2=x2.quickHunt.adaptive,C2=e=>Math.max(S2.minLevel,Math.min(S2.maxLevel,Math.round(e)));function w2(e,t,n){return n?C2(e):t.won&&S2.upGrades.includes(t.grade)?C2(e+1):!t.won&&S2.downOnLoss?C2(e-1):C2(e)}var T2={rules:{weakHitDamageMul:.3,weakHitCharge:.34,trackBullFrac:.333,trackRingShare:.5,minCritRadius:.06,baseSizeMul:1},weapons:[{id:`training_sword`,holdSec:.45,name:`Sword`,tier:1,tierLabel:`Beginner`,targetsPerChain:3,rangeM:3,sizeMul:1,waveLifetimeSec:8,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherMul:1.95,finisherStyle:`lunge`,playsLike:`Forgiving: normal-size targets that stay up a long time. Light finishers, so fights take longer.`,hitShare:.25,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!0,group:`standard`,blurb:`Big targets that stay up a long time. Forgiving, but each finisher is light.`,tutorial:[`Every hit pushes the attack clock back a little.`],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:.08,staggerFinisherMul:.6,staggerBullMul:1,tagline:`Big, slow targets`},{id:`hunters_dagger`,holdSec:.35,name:`Hunter's Dagger`,tier:2,tierLabel:`Standard`,targetsPerChain:4,rangeM:2.6,sizeMul:1.3,waveLifetimeSec:5,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherMul:2,finisherStyle:`lunge`,playsLike:`Fast click-click-click on big targets. Every stab chips the mob, then a quick finisher.`,hitShare:.4,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!0,group:`standard`,blurb:`Big targets, four at a time. Quick stabs, then a quick finisher.`,tutorial:[`Every stab pushes the attack clock back a little: steady pressure.`],trackVisible:3,hitMarker:`stab`,bullFrac:.333,staggerHitMul:.08,staggerFinisherMul:.4,staggerBullMul:1,tagline:`Fast, big targets`},{id:`greatsword`,holdSec:.55,name:`Greatsword`,tier:2,tierLabel:`Standard`,targetsPerChain:3,rangeM:4,sizeMul:.85,waveLifetimeSec:5,input:`click`,sightZoom:1,projectileSpeed:0,weight:`heavy`,finisherMul:2.5,finisherStyle:`lunge`,playsLike:`Small targets: take your time. Hits deal nothing and build power, then one huge cleave lands it all.`,hitShare:0,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!0,group:`standard`,blurb:`Small targets. Hits build power; one huge cleave does all the damage.`,tutorial:[`Hits deal no damage on their own.`,`The cleave pushes the attack clock back a lot.`],trackVisible:3,hitMarker:`cleave`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1.6,staggerBullMul:1,tagline:`Slow, one huge hit`},{id:`katana`,holdSec:.45,name:`Katana`,tier:3,tierLabel:`Advanced`,targetsPerChain:4,rangeM:3.4,sizeMul:.9,waveLifetimeSec:6.5,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherMul:3.4,finisherStyle:`lunge`,hitShare:.3,ordered:!0,playsLike:`Cut in order: the gold target first, then follow the arrows. Out of order still cuts, weakly.`,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!0,group:`special`,blurb:`Cut the gold target first, then the next one in order.`,tutorial:[`Out of order still cuts, but deals little and charges little.`],trackVisible:3,hitMarker:`cut`,bullFrac:.333,staggerHitMul:.1,staggerFinisherMul:.5,staggerBullMul:1,tagline:`Cut in order`},{sizeMul:1,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherStyle:`lunge`,ordered:!1,spawnMode:`wave`,precision:.6,twoButton:!1,enabled:!0,id:`duelists_rapier`,holdSec:.5,name:`Duelist's Rapier`,tier:3,tierLabel:`Advanced`,targetsPerChain:4,rangeM:3,waveLifetimeSec:6,finisherMul:2.5,hitShare:.65,playsLike:`Bullseye targets: center hits deal the most. Most damage is in the hits, the finisher is small.`,group:`special`,blurb:`Bullseye targets: the closer to the center, the harder each hit lands.`,tutorial:[`Hit the center ring for big damage, the outer ring for little.`,`A bullseye also pushes the attack clock back more.`,`Most damage comes from your hits, not the finisher.`],trackVisible:3,hitMarker:`pierce`,bullFrac:.2,staggerHitMul:.04,staggerFinisherMul:.6,staggerBullMul:4,tagline:`Hit the bullseye`},{sizeMul:1.1,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherStyle:`lunge`,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!0,enabled:!0,id:`sickle_pair`,holdSec:.55,name:`Dual Scythes`,tier:3,tierLabel:`Advanced`,targetsPerChain:4,rangeM:2.8,waveLifetimeSec:6,finisherMul:3.3,hitShare:.3,playsLike:`Red = left click, blue = right click. The wrong hand still hits, but weakly.`,group:`special`,blurb:`Red targets: left click. Blue targets: right click.`,tutorial:[`The wrong hand still hits, but deals little and charges little.`],trackVisible:3,hitMarker:`hook`,bullFrac:.333,staggerHitMul:.1,staggerFinisherMul:.5,staggerBullMul:1,tagline:`Left red, right blue`},{sizeMul:.9,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherStyle:`ranged`,ordered:!1,spawnMode:`far`,precision:0,twoButton:!1,enabled:!1,id:`chakram`,holdSec:.3,name:`Chakram`,tier:3,tierLabel:`Advanced`,targetsPerChain:5,rangeM:3,waveLifetimeSec:5,finisherMul:1.9,hitShare:.3,playsLike:`One crit point at a time, and each hit throws the next one to the far side: a pure flick chain. Brutal if you overshoot.`,group:`standard`,blurb:``,tutorial:[],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1,staggerBullMul:1,tagline:``},{id:`twin_blades`,holdSec:.25,name:`Twin Blades`,tier:4,tierLabel:`Expert`,targetsPerChain:6,rangeM:2.6,sizeMul:.6,waveLifetimeSec:5,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherMul:2.6,finisherStyle:`lunge`,playsLike:`Fast small targets up close. Huge payoff if you keep up.`,hitShare:.3,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!1,group:`standard`,blurb:``,tutorial:[],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1,staggerBullMul:1,tagline:``},{sizeMul:.5,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherStyle:`lunge`,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!1,id:`iron_claws`,holdSec:.2,name:`Iron Claws`,tier:4,tierLabel:`Expert`,targetsPerChain:8,rangeM:2.6,waveLifetimeSec:6.5,finisherMul:2.4,hitShare:.3,playsLike:`Eight tiny crit points packed on the mob. Easy travel, hard precision: micro-adjust spam.`,group:`standard`,blurb:``,tutorial:[],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1,staggerBullMul:1,tagline:``},{sizeMul:1,input:`click`,sightZoom:1,projectileSpeed:0,weight:`normal`,finisherStyle:`lunge`,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!1,id:`iaido_blade`,holdSec:.5,name:`Iaido Blade`,tier:4,tierLabel:`Expert`,targetsPerChain:3,rangeM:3,waveLifetimeSec:1.6,finisherMul:2.2,hitShare:.2,playsLike:`Reaction test: crit points flash up for a split second. Whiffs and late cuts cost a stage; clean draws hit hard.`,group:`standard`,blurb:``,tutorial:[],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1,staggerBullMul:1,tagline:``},{id:`arbalest`,holdSec:.5,name:`Arbalest`,tier:4,tierLabel:`Expert`,targetsPerChain:4,rangeM:14,sizeMul:.85,waveLifetimeSec:6,input:`sight`,sightZoom:2.5,projectileSpeed:0,weight:`normal`,finisherMul:2.2,finisherStyle:`ranged`,playsLike:`Heavy crossbow from far away. Right-click Eagle Sight to zoom; only sighted shots fire. No reload: shoot as fast as you can click.`,hitShare:.15,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!1,group:`standard`,blurb:``,tutorial:[],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1,staggerBullMul:1,tagline:``},{id:`hunting_bow`,holdSec:.4,name:`Hunting Bow`,tier:3,tierLabel:`Advanced`,targetsPerChain:4,rangeM:5,sizeMul:1,waveLifetimeSec:6,input:`click`,sightZoom:1,projectileSpeed:30,weight:`normal`,finisherMul:2,finisherStyle:`ranged`,playsLike:`ON HOLD (F, Dec 20): tracking needs constant feedback on where you aim, which a slow arrow can't give.`,hitShare:.25,ordered:!1,spawnMode:`wave`,precision:0,twoButton:!1,enabled:!1,group:`standard`,blurb:``,tutorial:[],trackVisible:3,hitMarker:`slash`,bullFrac:.333,staggerHitMul:0,staggerFinisherMul:1,staggerBullMul:1,tagline:``}]},E2={mobs:[{motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`goblin_scout`,name:`Goblin Scout`,rank:`B`,aimConcept:`Static clicking`,hp:85,finisherDamage:12,critRadius:.106,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`leftShoulder`,`rightShoulder`,`belly`,`leftHand`,`leftKnee`,`rightKnee`],drill:`Static click (Aim Labs: Spidershot / static)`,stunPerFinisher:.3,stunFastMul:1.34,modelAim:{head:[0,1.523,.229],leftShoulder:[-.288,1.143,.07],rightShoulder:[.288,1.143,.07],belly:[0,.666,.33],leftHand:[-.14,.47,.2]}},{motion:`strafe`,strafe:{speed:1,ampM:1.6,minFlipSec:1.2,maxFlipSec:2.4,accel:3},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`skeleton_archer`,name:`Skeleton Archer`,rank:`B`,aimConcept:`Dynamic clicking`,drill:`Dynamic click (strafing target, A-D)`,hp:70,finisherDamage:12,critRadius:.12,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`skull`,`ribs`,`pelvis`,`leftShoulder`,`rightShoulder`,`bowHand`,`leftKnee`,`rightKnee`],stunPerFinisher:.3,stunFastMul:1.34},{motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`dire_wolf_pack`,name:`Dire Wolf Pack`,rank:`B`,aimConcept:`Wide flicks`,drill:`Six-shot (wide spread, flick between)`,hp:100,finisherDamage:12,critRadius:.15,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`wolf1`,`wolf2`,`wolf3`,`wolf4`,`wolf5`,`wolf6`],stunPerFinisher:.3,stunFastMul:1.34},{motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:3,chainMul:2,lifetimeMul:1,phases:[],role:`trash`,id:`stone_golem`,name:`Stone Golem`,rank:`B`,aimConcept:`Speed clicking (grid)`,drill:`Gridshot (3 up at once, refill on hit)`,hp:70,finisherDamage:12,critRadius:.13,attackClockSec:6.5,attackDamage:12,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`crack1`,`crack2`,`crack3`,`crack4`,`crack5`,`crack6`,`crack7`,`crack8`,`crack9`],stunPerFinisher:.3,stunFastMul:1.34},{motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:0,chainMul:1,lifetimeMul:1.2,phases:[],role:`trash`,id:`cave_spider`,name:`Cave Spider`,rank:`B`,aimConcept:`Micro-adjust precision`,drill:`Micro-adjust (tiny targets close together)`,hp:70,finisherDamage:12,critRadius:.05,attackClockSec:6,attackDamage:12,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`eye1`,`eye2`,`eye3`,`eye4`,`eye5`,`eye6`,`eye7`,`eye8`],stunPerFinisher:.3,stunFastMul:1.34},{motion:`path`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`giant_serpent`,name:`Giant Serpent`,rank:`B`,aimConcept:`Smooth tracking`,hp:90,finisherDamage:12,critRadius:.16,attackClockSec:6,attackDamage:14,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`neck`,`upperBody`,`midBody`,`lowerBody`,`belly`,`tailBase`,`tailTip`],drill:`Smooth tracking (early game: steady rectangle loop)`,stunPerFinisher:.3,stunFastMul:1.34},{motion:`strafe`,strafe:{speed:.7,ampM:1.4,minFlipSec:1.2,maxFlipSec:2.4,accel:3},maxVisible:3,chainMul:1.25,lifetimeMul:1,phases:[{atHpFrac:.5,strafeSpeed:.95,attackClockMul:.9,label:`PHASE 2: WAR CRY`,beatSec:3,strafeAccel:3,critRadiusMul:.7,maxVisible:-1,carryMax:.1,stunCarry:.5}],role:`boss`,id:`goblin_chieftain`,name:`Goblin Chieftain`,rank:`B`,aimConcept:`Dynamic clicking + Gridshot, then + micro precision`,drill:`Boss: phase 1 strafing + Gridshot (3 up, refill as you hit), phase 2 adds tiny precision points`,hp:160,finisherDamage:12,critRadius:.125,attackClockSec:6,attackDamage:8,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`leftShoulder`,`rightShoulder`,`belly`,`leftHand`,`leftKnee`,`rightKnee`],stunPerFinisher:.3,stunFastMul:1.34,gradeTimes:[22,30,45]},{motion:`strafe`,strafe:{speed:1,ampM:1.5,minFlipSec:.5,maxFlipSec:1.3,accel:2.5},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`harpy`,name:`Harpy`,rank:`B`,aimConcept:`Reactive tracking`,drill:`Reactive tracking: hold on points while it darts and turns sharply`,hp:90,finisherDamage:12,critRadius:.15,attackClockSec:5.5,attackDamage:14,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`belly`,`leftWing`,`rightWing`,`tail`,`leftTalon`,`rightTalon`],stunPerFinisher:.3,stunFastMul:1.34,critRailSec:.3},{motion:`strafe`,strafe:{speed:.8,ampM:1.8,minFlipSec:1.8,maxFlipSec:3,accel:1.2},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[{atHpFrac:.5,strafeSpeed:1,attackClockMul:.85,label:`PHASE 2: STORM`,beatSec:3,strafeAccel:3,critRadiusMul:.7,maxVisible:-1,carryMax:.1,stunCarry:.5}],role:`boss`,id:`harpy_matriarch`,name:`Harpy Matriarch`,rank:`B`,aimConcept:`Smooth tracking + target switching, then + reactive turns and small points`,drill:`Boss: phase 1 smooth tracking across 3 points, phase 2 sharp turns and smaller points`,hp:200,finisherDamage:12,critRadius:.15,attackClockSec:5,attackDamage:14,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`belly`,`leftWing`,`rightWing`,`tail`,`leftTalon`,`rightTalon`],stunPerFinisher:.3,stunFastMul:1.34,critRailSec:.3},{id:`training_dummy`,name:`Training Dummy`,rank:`B`,role:`practice`,aimConcept:`Practice`,drill:`Any weapon, no pressure`,hp:150,finisherDamage:12,critRadius:.12,attackClockSec:6,attackDamage:0,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`leftArm`,`rightArm`,`belly`,`leftHip`,`rightHip`,`post`],stunPerFinisher:.3,stunFastMul:1.34,motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],attacks:!1},{motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:2,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`shaft_bats`,name:`Shaft Bats`,rank:`B`,aimConcept:`Reaction clicking`,drill:`Reaction: points blink in and out; each one is only up a moment`,hp:70,finisherDamage:12,critRadius:.14,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`bat1`,`bat2`,`bat3`,`bat4`,`bat5`,`bat6`],stunPerFinisher:.3,stunFastMul:1.34,blinkSec:1.2},{motion:`strafe`,strafe:{speed:.55,ampM:1.2,minFlipSec:1.6,maxFlipSec:2.8,accel:1.5},maxVisible:2,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`ore_crawlers`,name:`Ore Crawlers`,rank:`B`,aimConcept:`Target switching (tracking)`,drill:`Switch your tracking between four slow left-right crawlers`,hp:90,finisherDamage:12,critRadius:.15,attackClockSec:5.5,attackDamage:12,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`aHead`,`aBack`,`aTail`,`aSide`,`bHead`,`bBack`,`bTail`,`bSide`,`cHead`,`cBack`,`cTail`,`cSide`,`dHead`,`dBack`,`dTail`,`dSide`],stunPerFinisher:.3,stunFastMul:1.34,critRailSec:.2,bodies:4},{motion:`strafe`,strafe:{speed:0,ampM:1.3,minFlipSec:1.8,maxFlipSec:3,accel:1.5},maxVisible:2,chainMul:1.25,lifetimeMul:1,phases:[{atHpFrac:.5,strafeSpeed:.55,attackClockMul:.9,label:`PHASE 2: CORE EXPOSED`,beatSec:3,strafeAccel:1.5,critRadiusMul:1,maxVisible:-1,carryMax:.1,stunCarry:.5,blinkSec:0,track:{holdMul:1,missAfterSec:.6,slipDecayPerSec:.5,stunSpeedMul:.35,rangeOffsetM:0}}],role:`boss`,id:`deep_warden`,name:`Deep Warden`,rank:`B`,aimConcept:`Wide flicks + reaction, then + core tracking`,drill:`Elite boss: phase 1 wide flicks with blinking points; phase 2 the armor cracks and you also track its glowing core`,hp:200,finisherDamage:12,critRadius:.14,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`core`,`leftFist`,`rightFist`,`leftShoulder`,`rightShoulder`,`leftKnee`,`rightKnee`],stunPerFinisher:.3,stunFastMul:1.34,gradeTimes:[30,42,60],blinkSec:1.4},{motion:`static`,strafe:{speed:0,ampM:0,minFlipSec:1,maxFlipSec:1,accel:0},maxVisible:0,chainMul:1,lifetimeMul:.8,phases:[],role:`trash`,id:`goblin_sneak`,name:`Goblin Sneak`,rank:`B`,aimConcept:`Precision under time pressure`,hp:85,finisherDamage:12,critRadius:.09,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`leftShoulder`,`rightShoulder`,`belly`,`leftHand`,`leftKnee`,`rightKnee`],drill:`Scout variant: smaller points, shorter time up`,stunPerFinisher:.3,stunFastMul:1.34,modelAim:{head:[0,1.523,.229],leftShoulder:[-.288,1.143,.07],rightShoulder:[.288,1.143,.07],belly:[0,.666,.33],leftHand:[-.14,.47,.2]}},{motion:`strafe`,strafe:{speed:1,ampM:2.24,minFlipSec:1.2,maxFlipSec:2.4,accel:3},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`skeleton_veteran`,name:`Skeleton Veteran`,rank:`B`,aimConcept:`Dynamic clicking, wider`,drill:`Archer variant: strafes wider, bigger points`,hp:70,finisherDamage:12,critRadius:.138,attackClockSec:6,attackDamage:10,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`skull`,`ribs`,`pelvis`,`leftShoulder`,`rightShoulder`,`bowHand`,`leftKnee`,`rightKnee`],stunPerFinisher:.3,stunFastMul:1.34},{motion:`strafe`,strafe:{speed:1,ampM:1.5,minFlipSec:.5,maxFlipSec:1.3,accel:1.5},maxVisible:0,chainMul:1,lifetimeMul:1,phases:[],role:`trash`,id:`storm_harpy`,name:`Storm Harpy`,rank:`B`,aimConcept:`Smooth tracking, smaller points`,drill:`Harpy variant: smoother turns, smaller points`,hp:90,finisherDamage:12,critRadius:.128,attackClockSec:5.5,attackDamage:14,staggerPushSec:1,stunPerTargetSec:.5,stunSec:1.5,stunImmuneSec:2,critSlots:[`head`,`chest`,`belly`,`leftWing`,`rightWing`,`tail`,`leftTalon`,`rightTalon`],stunPerFinisher:.3,stunFastMul:1.34,critRailSec:.3}]},e4={levels:10,easiest:{attackClockSec:8,staggerPushSec:1.5,stunPerTargetSec:.6,stunSec:2,waveLifetimeMul:1.4},hardest:{attackClockSec:3.5,staggerPushSec:.4,stunPerTargetSec:.35,stunSec:.8,waveLifetimeMul:.65}},t4={mobs:{giant_serpent:{holdMul:1,speed:.9,missAfterSec:.6,slipMode:`pause`,slipDecayPerSec:.5,lifetimeMul:1.5,stunSpeedMul:.35,segments:16,spacing:.34,slotSegments:[0,2,4,6,8,10,12,14],path:{shape:`rect`,center:[0,1.75,-6],size:[5.6,1.5],corner:.35},ladder:{easiestSpeedMul:.8,hardestSpeedMul:1.25},weapons:{training_sword:{playsLike:`Big points on a slow, steady loop. Hold on and it breaks.`},hunters_dagger:{playsLike:`Short holds: stick, break, switch to the next point.`},greatsword:{playsLike:`Small points and long, steady holds. A tough match for tracking on purpose.`},twin_blades:{playsLike:`Six small points, very short holds: track, break, switch.`},hunting_bow:{playsLike:`Keep the string drawn on a point: a stream of arrows breaks it.`},arbalest:{playsLike:`Far away: hold Eagle Sight (right-click) and keep the bolt-sight on a point.`},katana:{playsLike:`Break the points in order, head to tail: follow the thread.`},duelists_rapier:{playsLike:`Stay near the center while you hold: centred holds deal far more.`},sickle_pair:{playsLike:`Red points: hold left. Blue points: hold right.`},chakram:{playsLike:`One point at a time, each far from the last: snap, track, snap.`},iron_claws:{playsLike:`Eight tiny points, very short holds. Precision tracking.`},iaido_blade:{playsLike:`Points vanish fast: lock on at once.`}},designDistanceM:6,rangeOffsetM:2},harpy:{holdMul:.9,speed:1,missAfterSec:.6,slipMode:`pause`,slipDecayPerSec:.5,lifetimeMul:1.5,stunSpeedMul:.35,segments:16,spacing:.34,slotSegments:[0,2,4,6,8,10,12,14],path:{shape:`rect`,center:[0,1.75,-6],size:[5.6,1.5],corner:.35},ladder:{easiestSpeedMul:.8,hardestSpeedMul:1.25},weapons:{training_sword:{playsLike:`Big points on a slow, steady loop. Hold on and it breaks.`},hunters_dagger:{playsLike:`Short holds: stick, break, switch to the next point.`},greatsword:{playsLike:`Small points on a darting flier: hold steady through the turns.`},twin_blades:{playsLike:`Six small points, very short holds: track, break, switch.`},hunting_bow:{playsLike:`Keep the string drawn on a point: a stream of arrows breaks it.`},arbalest:{playsLike:`Far away: hold Eagle Sight (right-click) and keep the bolt-sight on a point.`},katana:{playsLike:`Break the points in order, head to tail: follow the thread.`},duelists_rapier:{playsLike:`Stay near the center while you hold: centred holds deal far more.`},sickle_pair:{playsLike:`Red points: hold left. Blue points: hold right.`},chakram:{playsLike:`One point at a time, each far from the last: snap, track, snap.`},iron_claws:{playsLike:`Eight tiny points, very short holds. Precision tracking.`},iaido_blade:{playsLike:`Points vanish fast: lock on at once.`}},designDistanceM:6,rangeOffsetM:0},harpy_matriarch:{holdMul:.9,speed:.8,missAfterSec:.6,slipMode:`pause`,slipDecayPerSec:.5,lifetimeMul:1.5,stunSpeedMul:.35,segments:16,spacing:.34,slotSegments:[0,2,4,6,8,10,12,14],path:{shape:`rect`,center:[0,1.75,-6],size:[5.6,1.5],corner:.35},ladder:{easiestSpeedMul:.8,hardestSpeedMul:1.25},weapons:{training_sword:{playsLike:`Big points on a slow, steady loop. Hold on and it breaks.`},hunters_dagger:{playsLike:`Short holds: stick, break, switch to the next point.`},greatsword:{playsLike:`Small points on a darting flier: hold steady through the turns.`},twin_blades:{playsLike:`Six small points, very short holds: track, break, switch.`},hunting_bow:{playsLike:`Keep the string drawn on a point: a stream of arrows breaks it.`},arbalest:{playsLike:`Far away: hold Eagle Sight (right-click) and keep the bolt-sight on a point.`},katana:{playsLike:`Break the points in order, head to tail: follow the thread.`},duelists_rapier:{playsLike:`Stay near the center while you hold: centred holds deal far more.`},sickle_pair:{playsLike:`Red points: hold left. Blue points: hold right.`},chakram:{playsLike:`One point at a time, each far from the last: snap, track, snap.`},iron_claws:{playsLike:`Eight tiny points, very short holds. Precision tracking.`},iaido_blade:{playsLike:`Points vanish fast: lock on at once.`}},designDistanceM:6,rangeOffsetM:0},ore_crawlers:{holdMul:1,speed:1,missAfterSec:.6,slipMode:`pause`,slipDecayPerSec:.5,lifetimeMul:1.5,stunSpeedMul:.35,segments:16,spacing:.34,slotSegments:[0,2,4,6,8,10,12,14],path:{shape:`rect`,center:[0,1.75,-6],size:[5.6,1.5],corner:.35},ladder:{easiestSpeedMul:.8,hardestSpeedMul:1.25},weapons:{training_sword:{playsLike:`Big points on a slow, steady loop. Hold on and it breaks.`},hunters_dagger:{playsLike:`Short holds: stick, break, switch to the next point.`},greatsword:{playsLike:`Small points on a darting flier: hold steady through the turns.`},twin_blades:{playsLike:`Six small points, very short holds: track, break, switch.`},hunting_bow:{playsLike:`Keep the string drawn on a point: a stream of arrows breaks it.`},arbalest:{playsLike:`Far away: hold Eagle Sight (right-click) and keep the bolt-sight on a point.`},katana:{playsLike:`Break the points in order, head to tail: follow the thread.`},duelists_rapier:{playsLike:`Stay near the center while you hold: centred holds deal far more.`},sickle_pair:{playsLike:`Red points: hold left. Blue points: hold right.`},chakram:{playsLike:`One point at a time, each far from the last: snap, track, snap.`},iron_claws:{playsLike:`Eight tiny points, very short holds. Precision tracking.`},iaido_blade:{playsLike:`Points vanish fast: lock on at once.`}},designDistanceM:6,rangeOffsetM:0},storm_harpy:{holdMul:.9,speed:1,missAfterSec:.6,slipMode:`pause`,slipDecayPerSec:.5,lifetimeMul:1.5,stunSpeedMul:.35,segments:16,spacing:.34,slotSegments:[0,2,4,6,8,10,12,14],path:{shape:`rect`,center:[0,1.75,-6],size:[5.6,1.5],corner:.35},ladder:{easiestSpeedMul:.8,hardestSpeedMul:1.25},weapons:{training_sword:{playsLike:`Big points on a slow, steady loop. Hold on and it breaks.`},hunters_dagger:{playsLike:`Short holds: stick, break, switch to the next point.`},greatsword:{playsLike:`Small points on a darting flier: hold steady through the turns.`},twin_blades:{playsLike:`Six small points, very short holds: track, break, switch.`},hunting_bow:{playsLike:`Keep the string drawn on a point: a stream of arrows breaks it.`},arbalest:{playsLike:`Far away: hold Eagle Sight (right-click) and keep the bolt-sight on a point.`},katana:{playsLike:`Break the points in order, head to tail: follow the thread.`},duelists_rapier:{playsLike:`Stay near the center while you hold: centred holds deal far more.`},sickle_pair:{playsLike:`Red points: hold left. Blue points: hold right.`},chakram:{playsLike:`One point at a time, each far from the last: snap, track, snap.`},iron_claws:{playsLike:`Eight tiny points, very short holds. Precision tracking.`},iaido_blade:{playsLike:`Points vanish fast: lock on at once.`}},designDistanceM:6,rangeOffsetM:0}}},n4=x2.ranks,r4=x2.defaultRank;function i4(e){return e&&e&&/^L\d+$/.test(e)?function(e){return function(e){let t=C2(e),n=t-S2.mediumLevel;return{id:`L${t}`,label:`Level ${t}`,sizeMul:1-S2.sizeStep*n,speedMul:1+S2.speedStep*n,gradeTimeMul:1+(n<0?S2.gradeStepEasier:S2.gradeStepHarder)*n}}(parseInt(e.slice(1),10))}(e):n4.find(t=>t.id===e)??n4.find(e=>e.id===r4)}var a4=x2.grading,o4=T2.weapons,s4=o4.filter(e=>e.enabled),c4=E2.mobs,l4=T2.rules;function u4(e){return t4.mobs[e]}function d4(e){let t=o4.find(t=>t.id===e);if(!t)throw Error(`Unknown weapon: ${e}`);return t}function f4(e){let t=c4.find(t=>t.id===e);if(!t)throw Error(`Unknown mob: ${e}`);return t}function p4(e,t,n){let r=i4(n),i=l4.baseSizeMul*r.sizeMul,a=r.speedMul,o=u4(e.id),s=t.spawnMode===`wave`,c=Math.max(1,Math.round(t.targetsPerChain*e.chainMul));return s&&e.maxVisible<=0&&(c=Math.min(c,e.critSlots.length)),{mobHp:e.hp,targetsPerChain:c,critRadius:e.critRadius*t.sizeMul*i,rangeM:t.rangeM,input:t.input,sightZoom:t.sightZoom,projectileSpeed:t.projectileSpeed,finisherStyle:t.finisherStyle,waveLifetimeSec:t.waveLifetimeSec*(o?.lifetimeMul??1)*e.lifetimeMul,weight:t.weight,spawnAllAtOnce:s,hitDamage:e.finisherDamage*t.finisherMul*t.hitShare/c,finisherDamage:e.finisherDamage*t.finisherMul*(1-t.hitShare),ordered:t.ordered,weakHitDamageMul:l4.weakHitDamageMul,weakHitCharge:l4.weakHitCharge,trackBullFrac:l4.trackBullFrac,trackRingShare:l4.trackRingShare,minCritRadius:l4.minCritRadius*i,attackClockSec:e.attackClockSec,attackDamage:e.attackDamage,staggerPushSec:e.staggerPushSec,staggerHitMul:t.staggerHitMul??0,staggerFinisherMul:t.staggerFinisherMul??1,staggerBullMul:t.staggerBullMul??1,attacks:e.attacks??!0,gradeTimes:(e.gradeTimes??a4.defaultGradeTimes).map(e=>e*r.gradeTimeMul),rank:r.id,stunPerTargetSec:e.stunPerTargetSec,stunSec:e.stunSec,stunImmuneSec:e.stunImmuneSec,stunPerFinisher:e.stunPerFinisher,stunFastMul:e.stunFastMul,playerHp:100,expiryCostsCharge:!0,holdSec:o?t.holdSec*o.holdMul:0,trackSpeed:o?o.speed*a:0,missAfterSec:o?.missAfterSec??0,slipMode:o?.slipMode??`pause`,slipDecayPerSec:o?.slipDecayPerSec??0,fireMode:`hold`,stunSpeedMul:o?.stunSpeedMul??1,trackDistanceM:o?t.rangeM+o.rangeOffsetM:0,maxVisible:o?e.maxVisible>0?Math.min(e.maxVisible,t.trackVisible):t.trackVisible:e.maxVisible,hitMarker:t.hitMarker,farSpawn:t.spawnMode===`far`,precision:t.precision,bullFrac:t.bullFrac,twoButton:t.twoButton,motion:e.motion,strafeSpeed:e.motion===`strafe`?e.strafe.speed*a:0,strafeAmpM:e.strafe.ampM,strafeMinFlipSec:e.strafe.minFlipSec,strafeMaxFlipSec:e.strafe.maxFlipSec,strafeAccel:e.strafe.accel*a,phases:e.phases.map(e=>({carryMax:.1,stunCarry:.5,...e,strafeSpeed:e.strafeSpeed*a,strafeAccel:e.strafeAccel*a,...e.track?{trackHoldSec:t.holdSec*e.track.holdMul,trackVisible:t.trackVisible,trackDistanceM:t.rangeM+e.track.rangeOffsetM}:{}})),critRailSec:e.critRailSec??0,blinkSec:e.blinkSec??0,bodies:e.bodies??1}}var m4=e4.levels;function h4(e,t,n){let r=(Math.min(m4,Math.max(1,t))-1)/(m4-1),i=(e,t)=>e+(t-e)*r,a=e4.easiest,o=e4.hardest,s=n?u4(n)?.ladder:void 0;return{...e,attackClockSec:i(a.attackClockSec,o.attackClockSec),staggerPushSec:i(a.staggerPushSec,o.staggerPushSec),stunPerTargetSec:i(a.stunPerTargetSec,o.stunPerTargetSec),stunSec:i(a.stunSec,o.stunSec),waveLifetimeSec:e.waveLifetimeSec*i(a.waveLifetimeMul,o.waveLifetimeMul),trackSpeed:s?e.trackSpeed*i(s.easiestSpeedMul,s.hardestSpeedMul):e.trackSpeed}}var g4=(e,t=``)=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${t}>${e}</svg>`,_4={training_sword:g4(`<path d="M14.5 3.5l6 0 0 6-9 9-6-6z" fill="currentColor" fill-opacity=".18"/><path d="M8 14l-3.5 3.5M5.5 13.5l5 5M4 20l1.5-1.5"/>`),hunters_dagger:g4(`<path d="M17 4l3 3-7 7-3-3z" fill="currentColor" fill-opacity=".18"/><path d="M9 12l3 3M8.5 15.5L5 19M4 20l1-1"/>`),greatsword:g4(`<path d="M19.5 2.5l2 2L10 16l-2-2z" fill="currentColor" fill-opacity=".25"/><path d="M6 12l6 6M8 16l-4.5 4.5"/>`,` stroke-width="2.2"`),katana:g4(`<path d="M21 3c-3 5-7 9-12 12"/><circle cx="8" cy="16" r="1.8"/><path d="M6.7 17.3L3 21"/>`),duelists_rapier:g4(`<path d="M21 3L10 14"/><path d="M8 12.5a3 3 0 0 0 3.5 3.5"/><path d="M8.5 15.5L4 20"/><circle cx="21" cy="3" r=".6" fill="currentColor"/>`),sickle_pair:g4(`<path d="M6 21l3-6" stroke="#ff6a5a"/><path d="M9 15c-4-1-6-5-4-9 2 3 5 4 8 4" stroke="#ff6a5a"/><path d="M18 21l-3-6" stroke="#6aa0ff"/><path d="M15 15c4-1 6-5 4-9-2 3-5 4-8 4" stroke="#6aa0ff"/>`)};function v4(e){return _4[e]??_4.training_sword}var y4={encounter1:g4(`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>`),daily:g4(`<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15.5" r="2"/>`),quickhunt:g4(`<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`),encounter3:g4(`<path d="M4 9c4-4 12-4 16 0"/><path d="M12 6.5 6.5 20"/><path d="M10.5 21h-6"/>`),encounter2:g4(`<path d="M3 15c3-6 6-6 9 0s6 6 9 0"/><circle cx="12" cy="15" r="2.2" fill="currentColor" fill-opacity=".35"/>`)},b4={help:g4(`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>`),settings:g4(`<path d="M19.15 9.43 L21.79 9.94 L21.79 14.06 L19.15 14.57 L18.88 15.24 L20.38 17.46 L17.46 20.38 L15.24 18.88 L14.57 19.15 L14.06 21.79 L9.94 21.79 L9.43 19.15 L8.76 18.88 L6.54 20.38 L3.62 17.46 L5.12 15.24 L4.85 14.57 L2.21 14.06 L2.21 9.94 L4.85 9.43 L5.12 8.76 L3.62 6.54 L6.54 3.62 L8.76 5.12 L9.43 4.85 L9.94 2.21 L14.06 2.21 L14.57 4.85 L15.24 5.12 L17.46 3.62 L20.38 6.54 L18.88 8.76Z"/><circle cx="12" cy="12" r="3.2"/>`),fullscreen:g4(`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`),send:g4(`<path d="M3 11l18-8-8 18-2-8z"/><path d="M11 13l10-10"/>`),copy:g4(`<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>`),play:g4(`<path d="M7 4l13 8-13 8z" fill="currentColor"/>`),dummy:g4(`<circle cx="12" cy="5" r="2.5"/><path d="M5 9h14M12 7.5V22M8 9l1 8h6l1-8"/>`),click:g4(`<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v6M6 9h6" /><path d="M6 9a6 6 0 0 1 6-6v6z" fill="currentColor" fill-opacity=".5"/>`),hold:g4(`<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M6 9a6 6 0 0 1 6-6v6z" fill="currentColor"/><path d="M12 3v6M6 9h6M2.5 14h2M19.5 14h2"/>`),clock:g4(`<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2.5h6"/>`)},x4=e=>String(Math.round(e*100)/100),S4=e=>`${x4(e[0])} ${x4(e[1])}`,C4=(e,t,n)=>[e[0]+Math.cos(n)*t,e[1]+Math.sin(n)*t];function w4(e,t){let n=[],r=[];return e.forEach(([i,a],o)=>{let[s,c]=[e[Math.max(0,o-1)],e[Math.min(e.length-1,o+1)]],l=Math.hypot(c[0]-s[0],c[1]-s[1])||1,u=t(o/(e.length-1))/2,[d,f]=[-(c[1]-s[1])/l*u,(c[0]-s[0])/l*u];n.push([i+d,a+f]),r.unshift([i-d,a-f])}),`M${[...n,...r].map(S4).join(`L`)}Z`}var T4=(e,t=.35,n=.35)=>r=>{let i=r<t?r/t:(1-r)/(1-t);return n+(e-n)*Math.sin(Math.max(0,i)*Math.PI/2)};function E4(e,t,n,r,i){let a=Math.max(8,Math.round(n/1.6)),o=n/a,[s,c]=e,l=[[s,c]];for(let e=1;e<=a;e++)t+=(r+(i-r)*(e/a)**2)*o,l.push([s+=Math.cos(t)*o,c+=Math.sin(t)*o]);return l}var e3=(e,t,n,r,i)=>w4(E4(e,t,n,i*.35/n,i*2.6/n),T4(r,.3,0)),t3=(e,t)=>`M${S4([e[0]-t,e[1]])}a${x4(t)} ${x4(t)} 0 1 0 ${x4(2*t)} 0a${x4(t)} ${x4(t)} 0 1 0 ${x4(-2*t)} 0Z`,n3=(e,t,n=t)=>`M${S4([e[0],e[1]-n])}L${S4([e[0]+t,e[1]])}L${S4([e[0],e[1]+n])}L${S4([e[0]-t,e[1]])}Z`,r3=(e,t,n,r)=>`M${S4(C4(e,t,n))}A${x4(t)} ${x4(t)} 0 0 1 ${S4(C4(e,t,r))}`;function i3(e,t,n,r,i=1){let a=n*2*i,o=Math.sqrt(a*a-(a-n)**2);return`M${S4([e-n,t])}V${x4(r)}A${x4(a)} ${x4(a)} 0 0 1 ${S4([e,r-o])}A${x4(a)} ${x4(a)} 0 0 1 ${S4([e+n,r])}V${x4(t)}`}function a3(e,t,n){let[r,i]=C4([0,0],e,-Math.PI/2+n),[a,o]=C4([0,0],t,-Math.PI/2+n);return`M${S4([-r,i])}L${S4([-a,o])}Q${S4([-a*.9,o-a*1.1])} ${S4([0,o-a*1.75])}Q${S4([a*.9,o-a*1.1])} ${S4([a,o])}L${S4([r,i])}Z`}function o3(e,t,n,r=-Math.PI/2){let[i,a]=[t/2,Math.PI/n],o=i*Math.cos(a)+Math.sqrt(Math.max(0,i*i-(i*Math.sin(a))**2)),s=t=>S4(C4(e,o,r+(t-.5)*2*a));return`M${s(0)}${Array.from({length:n},(e,t)=>`A${x4(i)} ${x4(i)} 0 ${+(n<4)} 1 ${s(t+1)}`).join(``)}Z`}var s3=(e,t=1)=>`<path d="${e}"${t<1?` opacity="${t}"`:``}/>`,c3=e=>`<path class="glass" d="${e}Z"/>`,l3=(e,t,n=1)=>`<path d="${e}" fill="none" stroke="currentColor" stroke-width="${t}"${n<1?` opacity="${n}"`:``}/>`,u3=(e,t)=>`<g transform="${e}">${t}</g>`,d3=e=>e+u3(`scale(-1 1)`,e),f3=e=>e+u3(`matrix(0 1 1 0 0 0)`,e),p3=Math.PI/2;function m3(e,t,n){let r=Array.from({length:24},(n,r)=>{let i=r/24;return[e+(1-i)*t*5.2,1.5+i*i*3]}),i=[e,4.5+t],a=Array.from({length:70},(e,n)=>{let r=n/69;return C4(i,t*(1-.8*r**.85),-p3-r*Math.PI*2.9)}),o=[...r,...a],s=o[o.length-1];return w4(o,T4(n,.42,.5))+t3(s,n*.62)+e3([e+t*1.5,4],Math.PI-.95,t*1.5,n*.95,1)}function h3(){let e=[0,0],t=`<path class="glass" d="M0 0H54A54 54 0 0 1 0 54Z"/>`+s3(n3([9.5,9.5],5.5))+l3(r3(e,20,0,p3),1.5)+l3(r3(e,54,0,p3),2.2)+l3(r3(e,50,0,p3),.7);for(let e of[15,45,75])t+=u3(`rotate(${e+90})`,l3(a3(24,38,.2),1.5)+s3(t3([0,-33],1.6)));return(t+=u3(`rotate(135)`,s3(n3([0,-64],2.6,7))))+f3(s3(m3(76,11.5,4)))}function g3(){let[e,t]=[24,-44],n=[.42,.6,.78].map(n=>{let r=Math.PI+Math.PI/3*n;return e3(C4([e,t],e*2+1,r),r-.2,10-n*3,3,1)}),[r,i]=[16,-29],a=i-Math.sqrt(3)*r,o=`M${-r} 0V${i}Q${-r+1} ${i-9} -8 ${a+10}V-5Z`,s=`<g class="open"><path d="${i3(0,0,r,i)}Z" fill="url(#gate-light)"/>${d3(`<path d="${o}" fill="#0a2f86" stroke="currentColor" stroke-width="1"/>${l3(`M-12.4 -4V${i-4}M-14.5 -12L-9.5 -15M-14.5 -26L-9.5 -29`,.7)}`)}</g><g class="shut"><path d="${i3(0,0,r,i)}Z" fill="#1c0b20"/>${l3(`M0 0V-56M-6 0V-50M6 0V-50M-11.5 0V-40M11.5 0V-40M-16 -11H16M-16 -22H16M-16 -33H16`,1.2)}</g>`;return c3(i3(0,0,e,t))+s+s3(n.join(``))+u3(`scale(-1 1)`,s3(n.join(``)))+l3(i3(0,0,e,t),3)+l3(i3(0,0,e-3.8,t),.8)+l3(i3(0,0,r+1,i),1.7)+s3(n3([0,t-e*1.732-10],3.4,9.5))+l3(o3([0,-68],6.6,4,-p3*1.5),1.3)+s3(t3([0,-68],1.5))+l3(o3([-13.5,-52],3,3)+o3([13.5,-52],3,3),.8)}function _3(){let[e,t,n]=[43.5,15,-30],r=n-Math.sqrt(3)*t;return d3(c3(i3(e,0,t,n))+l3(i3(e,0,t,n),2)+l3(i3(e,0,t-4,n+1),.9)+l3(o3([e,n-2],5.4,4,-p3*1.5),1.1)+s3(n3([e,r-7],2.4,7))+u3(`scale(1 -1)`,s3(m3(77,12,4.2))))+g3()}var v3=()=>`<circle r="10" class="glass"/><circle r="10" fill="none" stroke="currentColor" stroke-width="1.8"/>${s3(n3([0,0],4.5,5.5))}`,y3=1.12,b3=150*y3,x3=`<defs><linearGradient id="gate-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fdcff"/><stop offset="1" stop-color="#fff"/></linearGradient><filter id="carved" filterUnits="userSpaceOnUse" x="-40" y="-170" width="WW" height="HH" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation=".7" result="bump"/><feDiffuseLighting in="bump" surfaceScale="2.4" diffuseConstant="1.15" lighting-color="#fff" result="shade"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="shade" operator="arithmetic" k1="1.05" result="lit"/><feSpecularLighting in="bump" surfaceScale="2.4" specularConstant=".75" specularExponent="16" lighting-color="#fff" result="shine"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting><feComposite in="lit" in2="shine" operator="arithmetic" k2="1" k3=".8" result="metal"/><feComposite in="metal" in2="SourceAlpha" operator="in" result="cut"/><feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/><feFlood class="halo"/><feComposite in2="soft" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="cut"/></feMerge></filter></defs>`,S3=(e,t)=>l3(`M${e/2-b3} -5H-5V${t+5}H${e+5}V-5H${e/2+b3}`,.8,.55),C3=0,w3={gate:function(e,t){let n=h3(),r=n+u3(`matrix(1 0 0 -1 0 ${t})`,n);return r+u3(`matrix(-1 0 0 1 ${e} 0)`,r)+l3(`M0 0H${e}V${t}H0Z`,2.2)+S3(e,t)+u3(`translate(${e/2} 0) scale(${y3})`,_3())+u3(`translate(${e/2} ${t})`,v3())},light:function(e,t){let n=u3(`scale(0.62)`,h3()),r=n+u3(`matrix(1 0 0 -1 0 ${t})`,n);return r+u3(`matrix(-1 0 0 1 ${e} 0)`,r)+l3(`M0 0H${e}V${t}H0Z`,1.8)+l3(`M-4.5 -4.5H${e+4.5}V${t+4.5}H-4.5Z`,.8,.55)+u3(`translate(${e/2} 0) scale(0.75)`,v3())+u3(`translate(${e/2} ${t}) scale(0.75)`,v3())}};function T3(e,t){e.insertAdjacentHTML(`afterbegin`,`<div class="sys-back"></div><svg class="orn" fill="currentColor" aria-hidden="true"></svg>`);let n=e.querySelector(`.orn`),r=++C3,i=``;new ResizeObserver(()=>{let[a,o]=[e.offsetWidth,e.offsetHeight],s=t();a&&o&&i!==(i=`${s} ${a} ${o}`)&&(n.setAttribute(`viewBox`,`0 0 ${a} ${o}`),n.innerHTML=function(e,t,n,r){return`${x3.replace(`WW`,String(e+80)).replace(`HH`,String(t+230))}<g filter="url(#carved)">${n}</g>`.replace(/(id="|url\(#)(carved|gate-light)/g,`$1$2-${r}`)}(a,o,w3[s](a,o),r))}).observe(e)}var E3=`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="rank-metal" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feDiffuseLighting in="b" surfaceScale="5" diffuseConstant="1.12" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.06" result="l"/><feSpecularLighting in="b" surfaceScale="5" specularConstant=".7" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting><feComposite in="l" in2="s" operator="arithmetic" k2="1" k3=".75" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="metal"/><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="fat"/><feGaussianBlur in="fat" stdDeviation=".7" result="fat"/><feFlood flood-color="#04133f"/><feComposite in2="fat" operator="in" result="edge"/><feMerge><feMergeNode in="edge"/><feMergeNode in="metal"/></feMerge></filter></svg>`,e6=e=>document.getElementById(e),t6=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`),n6=e=>t6(e).replace(/\*(.+?)\*/g,`<span class="key">$1</span>`),r6=e=>n6(e.includes(`*`)?e:e.replace(/New personal best!|most accurate|\d+(\.\d+)? s|\d+%/,`*$&*`));function i6(e){let t=e6(`results`);t.classList.toggle(`loss`,e.lost),t.classList.add(`opening`),setTimeout(()=>t.classList.remove(`opening`),700),e6(`r-title`).innerHTML=n6(e.title),e6(`r-sub`).textContent=e.sub;let n=e6(`r-grade`);n.classList.remove(`stamp`,`stamp-s`),n.innerHTML=e.reached?`<div class="r-reached"><b>${e.reached.big}<small>${e.reached.small}</small></b><span>${e.reached.label}</span></div>`:``,e6(`r-panel`).innerHTML=`rooms`in e.panel?a6(e.panel.rooms):o6(e.panel.score),e6(`r-notes`).innerHTML=e.notes.slice(0,2).map(e=>`<div>${r6(e)}</div>`).join(``),e6(`r-stats`).innerHTML=e.stats.map(([e,t])=>`<div><dt>${t6(e)}</dt><dd>${t6(t)}</dd></div>`).join(``),e6(`r-debug`).textContent=e.debug.join(` · `)}var a6=e=>e.map((e,t)=>`<div class="r-room ${e.state}"><i>${t+1}</i><span>${t6(e.name)}</span><b>${t6(e.text)}</b><em class="${e.grade??``}">${e.grade??(e.state===`lost`?`✕`:``)}</em></div>`).join(``),o6=e=>`<div class="r-score head"><span>How you scored</span><span>For an S</span><span>Points</span></div>`+e.map(e=>{let t=Array.from({length:e.of},(t,n)=>`<i${n<e.passed?` class="on"`:``}></i>`).join(``);return`<div class="r-score"><span>${e.name}</span><span>${e.need}</span><span class="r-gems" role="img" aria-label="${e.passed} of ${e.of}">${t}</span></div>`}).join(``),{letters:s6,ring:c6,cut:l6,core:u6,shards:d6,motion:f6,box:p6}={letters:[`M265.4 -794.1Q204.9 -794.1 160.2 -769.1Q115.6 -744.1 88.5 -695.3Q61.4 -646.5 55.1 -575.7Q53.3 -556.7 53.3 -538.6Q53.2 -525.2 44.5 -514.9Q18.6 -484.5 -19.8 -474.5Q7.1 -481.5 28.4 -475.4Q44.7 -470.7 57.8 -458.1Q64.5 -451.7 67.3 -442.8Q70.9 -431.6 75.4 -420.8Q103.8 -352.4 166.1 -313.4L313.3 -220.7Q364.7 -189 386.8 -157.2Q409 -125.5 409 -86.5Q409 -40.1 377.8 -3.5Q346.7 33.1 281.7 33.1Q218.5 33.1 173.3 -2.3Q128.2 -37.7 105.6 -95Q83.1 -152.4 85.8 -215.8H77.6Q63.2 -190.2 52.8 -146.9Q42.4 -103.6 40.6 -59.6Q39.6 -35.4 42.2 -15.2Q43.1 -8.3 41.4 -1.5Q39.7 5.2 35.6 10.8Q31.6 16.5 25.7 20.3Q19.9 24 13.1 25.4L12.3 25.5Q11 25.8 9.7 26L6.3 26.4Q4.9 26.6 3.6 26.6L0.1 26.8Q-1.3 26.9 -2.6 26.9L-6.2 26.8Q-7.6 26.7 -8.9 26.6L-12.7 26.3Q-14 26.1 -15.3 25.9L-19.2 25.2Q-20.5 25 -21.8 24.7L-26 23.7Q-27.2 23.4 -28.4 23L-32.8 21.6Q-34 21.2 -35.1 20.7L-39.8 18.9Q-40.9 18.5 -42 18L-46.9 15.6Q-48 15.1 -48.9 14.6L-54.2 11.7Q-55.1 11.2 -56 10.7L-61.5 7.2Q-62.3 6.7 -63.1 6.1L-68.9 2.1Q-69.7 1.6 -70.4 1L-76.4 -3.7Q-77.1 -4.2 -77.7 -4.8L-83.9 -10.1Q-84.5 -10.7 -85.1 -11.2L-91.5 -17.2Q-92.1 -17.7 -92.6 -18.3L-99.2 -25Q-99.7 -25.5 -100.1 -26L-106.9 -33.4Q-107.3 -33.9 -107.7 -34.4L-114.6 -42.5Q-115 -43 -115.3 -43.5L-122.3 -52.3Q-122.7 -52.7 -123 -53.2L-130.1 -62.8Q-130.4 -63.2 -130.7 -63.6L-137.8 -73.9Q-138.1 -74.3 -138.4 -74.7L-145.6 -85.7Q-145.8 -86.1 -146.1 -86.5L-153.4 -98.2Q-153.6 -98.5 -153.8 -98.9L-161.3 -111.7L-169.1 -125.5L-177 -139.9L-185.1 -154.8L-180.2 -137.4L-175 -120.8L-175 -120.8L-169.5 -104.8L-163.8 -89.5L-158 -74.7L-152 -60.5L-152 -60.5L-145.9 -46.8L-145.9 -46.8L-145.9 -46.8L-139.7 -33.7L-139.7 -33.7L-133.3 -21.2L-126.7 -9.2L-126.7 -9.2L-120 2.3L-120 2.3L-113.2 13.2L-106.2 23.5L-106.2 23.5L-99.1 33.4L-99.1 33.4L-91.8 42.7L-84.4 51.5L-76.7 59.7L-76.7 59.7L-69 67.3L-61 74.4L-61 74.4L-52.9 81L-44.6 86.9L-44.6 86.9L-36.1 92.2L-27.5 97L-27.5 97L-18.7 101.1L-18.7 101.1L-9.8 104.6L-9.8 104.6L-0.7 107.4L-0.7 107.4L8.4 109.6L17.7 111.1L27.1 111.9L27.1 111.9L36.6 112.1L46.1 111.5L46.1 111.5L55.6 110.4L65.2 108.5L74.8 106L84.3 102.8L93.9 99L93.9 99L103.4 94.6L112.8 89.5L122.2 83.9L122.8 83.5Q137.1 74.1 153.4 79.1Q160.5 81.2 167.9 83.1Q210.4 94.1 262.7 94.1Q390.9 94.1 465.4 25.2Q539.9 -43.8 546.2 -174.3Q546.4 -178.2 546.5 -182Q547 -196.5 557.3 -206.7Q584.7 -233.9 622.9 -242.6Q585.4 -234.1 557.8 -248.4Q542.8 -256.2 539 -272.7Q532.9 -299.5 521.8 -321.9Q492.9 -380.5 442.4 -411L273.5 -517.1Q240.1 -537.9 215.3 -562.3Q190.5 -586.7 193.2 -630.6Q195.9 -675.7 228.4 -704.4Q260.9 -733.1 316 -733.1Q355.4 -733.1 385.1 -718.5Q401.9 -710.3 405.1 -691.8L405.7 -688L405.7 -688Q415.3 -688.1 423.7 -683.4Q432.1 -678.7 437.1 -670.6Q459.5 -634 459.5 -583L468.6 -583L483 -730.8Q484.2 -742.4 491.8 -751.2L491.8 -751.2L496.8 -757.2L496.8 -757.2L501.5 -763.3L506.2 -769.7L510.6 -776.2L510.6 -776.2L514.9 -782.9L519.1 -789.8L519.1 -789.8L523.1 -796.9L523.1 -796.9L526.9 -804.2L530.6 -811.7L534.2 -819.3L534.2 -819.3L537.6 -827.2L541 -835.2L544.2 -843.5L547.3 -851.9L550.3 -860.6L553.2 -869.5L556 -878.6L558.8 -887.9L561.5 -897.5L564.1 -907.3L566.6 -917.3L569 -927.7L571.4 -938.3L573.7 -949.3L575.9 -960.5L575.9 -960.5L577.8 -972.2L572.9 -962.3L568.3 -952.5L563.8 -943L559.4 -933.9L555 -925.1L550.6 -916.6L546.2 -908.4L541.9 -900.5L537.6 -893L533.2 -885.8L528.9 -878.9L524.8 -872.7L520.5 -866.4Q520.3 -866.1 520 -865.7L516.2 -860.5Q516 -860.1 515.7 -859.7L511.9 -854.9Q511.6 -854.5 511.3 -854.1L507.6 -849.6Q507.3 -849.1 506.9 -848.7L503.3 -844.5Q502.9 -844.1 502.6 -843.7L499 -839.8Q498.6 -839.3 498.2 -838.9L494.6 -835.3Q494.2 -834.9 493.8 -834.5L490.3 -831.1Q489.8 -830.7 489.3 -830.3L485.9 -827.2Q485.4 -826.7 484.9 -826.3L481.5 -823.5Q481 -823 480.5 -822.6L477 -820Q476.5 -819.6 476 -819.2L472.6 -816.8Q472 -816.4 471.5 -816L468.1 -813.7Q467.5 -813.4 466.9 -813L463.5 -810.9Q462.9 -810.6 462.3 -810.3L458.9 -808.3Q458.3 -808 457.7 -807.7L454.2 -805.9Q453.6 -805.6 453 -805.3L449.4 -803.6Q448.9 -803.3 448.3 -803.1L444.6 -801.5Q444 -801.3 443.4 -801L439.7 -799.6Q439.1 -799.3 438.5 -799.1L434.6 -797.8Q434.1 -797.6 433.5 -797.4L429.4 -796.1Q428.9 -795.9 428.4 -795.8L424.2 -794.6Q423.7 -794.5 423.2 -794.3L418.8 -793.2Q418.3 -793.1 417.8 -793L413.2 -791.9Q412.7 -791.8 412.3 -791.8L407.5 -790.8Q407.1 -790.7 406.6 -790.6L401.7 -789.8Q401.2 -789.7 400.8 -789.6L395.2 -788.8L388.7 -787.9L388.7 -787.9Q381.5 -785.7 374.1 -786.5Q345.5 -789.7 318.7 -791.6Q285.3 -794.1 265.4 -794.1Z`,`M842.9 -735.8Q790.4 -735.8 751.5 -714.1Q712.7 -692.4 689.2 -650Q665.6 -607.6 660.2 -546.1Q658.6 -529.6 658.6 -513.9Q658.6 -502.2 651 -493.3Q628.4 -466.8 595.1 -458.1Q618.5 -464.2 637 -458.9Q651.2 -454.9 662.5 -443.9Q668.3 -438.3 670.8 -430.6Q673.9 -420.9 677.8 -411.5Q702.5 -352.1 756.6 -318.2L884.5 -237.6Q929.2 -210.1 948.4 -182.5Q967.6 -155 967.6 -121Q967.6 -80.8 940.6 -49Q913.5 -17.2 857 -17.2Q802.1 -17.2 762.9 -47.9Q723.7 -78.6 704.1 -128.5Q684.5 -178.3 686.8 -233.4H679.8Q667.2 -211.1 658.2 -173.5Q649.2 -135.9 647.6 -97.7Q646.7 -76.7 649 -59.1Q649.8 -53.1 648.3 -47.2Q646.8 -41.4 643.3 -36.5Q639.8 -31.6 634.7 -28.3Q629.6 -25 623.7 -23.9L623 -23.7Q621.9 -23.5 620.7 -23.4L617.7 -23Q616.6 -22.8 615.4 -22.8L612.4 -22.6Q611.2 -22.5 610 -22.6L606.9 -22.6Q605.7 -22.7 604.6 -22.8L601.3 -23.1Q600.2 -23.2 599 -23.4L595.6 -24Q594.5 -24.2 593.4 -24.4L589.7 -25.3Q588.7 -25.6 587.6 -25.9L583.8 -27.2Q582.8 -27.5 581.8 -27.9L577.7 -29.5Q576.8 -29.9 575.8 -30.3L571.5 -32.3Q570.6 -32.7 569.8 -33.2L565.2 -35.7Q564.4 -36.1 563.7 -36.6L558.9 -39.6Q558.2 -40.1 557.5 -40.6L552.4 -44.1Q551.8 -44.5 551.2 -45L545.9 -49.1Q545.4 -49.6 544.8 -50.1L539.4 -54.7Q538.9 -55.2 538.3 -55.6L532.8 -60.9Q532.3 -61.3 531.8 -61.8L526.1 -67.6Q525.7 -68.1 525.3 -68.5L519.5 -74.9Q519.1 -75.4 518.7 -75.8L512.8 -82.8Q512.4 -83.3 512.1 -83.7L506 -91.3Q505.7 -91.7 505.4 -92.1L499.3 -100.4Q499 -100.8 498.8 -101.2L492.6 -110.1Q492.3 -110.4 492.1 -110.8L485.8 -120.4Q485.6 -120.7 485.4 -121L479.1 -131.2Q478.9 -131.5 478.7 -131.8L472.1 -142.9L465.4 -154.9L458.6 -167.5L451.5 -180.4L455.7 -165.3L460.3 -150.9L460.3 -150.9L465 -137L470 -123.6L475 -110.8L480.2 -98.5L480.2 -98.5L485.5 -86.6L485.5 -86.6L485.5 -86.6L491 -75.2L491 -75.2L496.5 -64.3L502.2 -53.9L502.2 -53.9L508 -43.9L508 -43.9L513.9 -34.5L520 -25.4L520 -25.4L526.2 -16.9L526.2 -16.9L532.5 -8.8L539 -1.2L545.6 5.9L545.6 5.9L552.4 12.6L559.3 18.8L559.3 18.8L566.4 24.4L573.6 29.6L573.6 29.6L580.9 34.2L588.4 38.4L588.4 38.4L596 41.9L596 41.9L603.8 45V45L611.7 47.4V47.4L619.6 49.3L627.7 50.6L635.9 51.3L635.9 51.3L644.1 51.5L652.3 51L652.3 51L660.6 50L669 48.4L677.3 46.2L685.6 43.4L693.9 40.1L693.9 40.1L702.1 36.3L710.3 31.9L718.5 27L719 26.6Q731.4 18.5 745.6 22.8Q751.8 24.6 758.2 26.3Q795.1 35.8 840.6 35.8Q952 35.8 1016.7 -24Q1081.4 -83.9 1086.9 -197.4Q1087 -200.8 1087.2 -204.1Q1087.6 -216.6 1096.5 -225.5Q1120.3 -249.1 1153.5 -256.7Q1121 -249.3 1097 -261.7Q1083.9 -268.5 1080.6 -282.8Q1075.3 -306.2 1065.7 -325.6Q1040.6 -376.5 996.7 -403L850 -495.2Q821 -513.2 799.4 -534.4Q777.8 -555.6 780.2 -593.8Q782.5 -633 810.8 -657.9Q839 -682.8 886.8 -682.8Q921.1 -682.8 946.9 -670.2Q961.5 -663 964.3 -647L964.8 -643.7L964.8 -643.7Q973.1 -643.7 980.4 -639.7Q987.7 -635.6 992.1 -628.5Q1011.6 -596.8 1011.6 -552.5L1019.4 -552.5L1032 -680.9Q1033 -690.9 1039.6 -698.6L1039.6 -698.6L1043.9 -703.8L1043.9 -703.8L1048.1 -709.1L1052.1 -714.6L1056 -720.3L1056 -720.3L1059.7 -726.1L1063.3 -732.1L1063.3 -732.1L1066.8 -738.3L1066.8 -738.3L1070.1 -744.6L1073.3 -751.1L1076.4 -757.8L1076.4 -757.8L1079.4 -764.6L1082.3 -771.6L1085.1 -778.8L1087.8 -786.1L1090.4 -793.6L1093 -801.3L1095.4 -809.2L1097.8 -817.3L1100.1 -825.7L1102.4 -834.2L1104.6 -842.9L1106.7 -851.9L1108.8 -861.2L1110.8 -870.7L1112.7 -880.4L1112.7 -880.4L1114.3 -890.6L1110.1 -882L1106.1 -873.5L1102.2 -865.3L1098.3 -857.3L1094.5 -849.6L1090.7 -842.3L1086.9 -835.1L1083.1 -828.3L1079.4 -821.8L1075.6 -815.5L1071.9 -809.5L1068.3 -804.1L1064.6 -798.7Q1064.4 -798.4 1064.1 -798.1L1060.8 -793.6Q1060.6 -793.2 1060.3 -792.9L1057.1 -788.7Q1056.8 -788.3 1056.6 -788L1053.3 -784Q1053.1 -783.7 1052.8 -783.3L1049.6 -779.7Q1049.3 -779.3 1049 -778.9L1045.8 -775.5Q1045.5 -775.2 1045.1 -774.8L1042.1 -771.7Q1041.7 -771.3 1041.3 -770.9L1038.3 -768Q1037.9 -767.6 1037.5 -767.3L1034.5 -764.6Q1034 -764.2 1033.6 -763.8L1030.6 -761.4Q1030.2 -761 1029.7 -760.7L1026.8 -758.4Q1026.3 -758 1025.9 -757.7L1022.9 -755.6Q1022.4 -755.2 1021.9 -754.9L1019 -752.9Q1018.5 -752.6 1018 -752.3L1015 -750.5Q1014.5 -750.2 1014 -749.9L1011 -748.2Q1010.5 -747.9 1010 -747.7L1006.9 -746.1Q1006.4 -745.8 1005.9 -745.6L1002.8 -744.1Q1002.3 -743.9 1001.8 -743.7L998.6 -742.3Q998.1 -742.1 997.6 -741.9L994.3 -740.6Q993.8 -740.4 993.3 -740.2L989.9 -739Q989.4 -738.9 989 -738.7L985.4 -737.6Q985 -737.5 984.5 -737.3L980.8 -736.3Q980.4 -736.2 980 -736.1L976.1 -735.1Q975.7 -735 975.3 -734.9L971.3 -734Q970.9 -733.9 970.5 -733.8L966.4 -733Q966 -732.9 965.6 -732.9L961.3 -732.1Q960.9 -732 960.6 -732L955.7 -731.3L950 -730.5L950 -730.5Q943.8 -728.6 937.3 -729.3Q912.5 -732 889.2 -733.7Q860.2 -735.8 842.9 -735.8Z`,`M1410.9 -735.8Q1358.3 -735.8 1319.5 -714.1Q1280.6 -692.4 1257.1 -650Q1233.6 -607.6 1228.1 -546.1Q1226.5 -529.6 1226.5 -513.9Q1226.5 -502.2 1218.9 -493.3Q1196.4 -466.8 1163 -458.1Q1186.4 -464.2 1204.9 -458.9Q1219.1 -454.9 1230.5 -443.9Q1236.3 -438.3 1238.7 -430.6Q1241.8 -420.9 1245.7 -411.5Q1270.4 -352.1 1324.6 -318.2L1452.4 -237.6Q1497.1 -210.1 1516.4 -182.5Q1535.6 -155 1535.6 -121Q1535.6 -80.8 1508.5 -49Q1481.5 -17.2 1425 -17.2Q1370.1 -17.2 1330.8 -47.9Q1291.6 -78.6 1272 -128.5Q1252.4 -178.3 1254.8 -233.4H1247.7Q1235.2 -211.1 1226.1 -173.5Q1217.1 -135.9 1215.5 -97.7Q1214.7 -76.7 1216.9 -59.1Q1217.7 -53.1 1216.2 -47.2Q1214.7 -41.4 1211.2 -36.5Q1207.7 -31.6 1202.6 -28.3Q1197.5 -25 1191.6 -23.9L1190.9 -23.7Q1189.8 -23.5 1188.7 -23.4L1185.7 -23Q1184.5 -22.8 1183.4 -22.8L1180.3 -22.6Q1179.2 -22.5 1178 -22.6L1174.8 -22.6Q1173.7 -22.7 1172.5 -22.8L1169.2 -23.1Q1168.1 -23.2 1166.9 -23.4L1163.5 -24Q1162.4 -24.2 1161.3 -24.4L1157.7 -25.3Q1156.6 -25.6 1155.5 -25.9L1151.7 -27.2Q1150.7 -27.5 1149.7 -27.9L1145.6 -29.5Q1144.7 -29.9 1143.8 -30.3L1139.5 -32.3Q1138.6 -32.7 1137.7 -33.2L1133.2 -35.7Q1132.4 -36.1 1131.6 -36.6L1126.8 -39.6Q1126.1 -40.1 1125.4 -40.6L1120.4 -44.1Q1119.7 -44.5 1119.1 -45L1113.9 -49.1Q1113.3 -49.6 1112.7 -50.1L1107.3 -54.7Q1106.8 -55.2 1106.3 -55.6L1100.7 -60.9Q1100.2 -61.3 1099.8 -61.8L1094.1 -67.6Q1093.6 -68.1 1093.2 -68.5L1087.4 -74.9Q1087 -75.4 1086.6 -75.8L1080.7 -82.8Q1080.4 -83.3 1080 -83.7L1074 -91.3Q1073.7 -91.7 1073.4 -92.1L1067.2 -100.4Q1067 -100.8 1066.7 -101.2L1060.5 -110.1Q1060.3 -110.4 1060 -110.8L1053.8 -120.4Q1053.5 -120.7 1053.3 -121L1047 -131.2Q1046.8 -131.5 1046.6 -131.8L1040.1 -142.9L1033.3 -154.9L1026.5 -167.5L1019.4 -180.4L1023.6 -165.3L1028.2 -150.9L1028.2 -150.9L1033 -137L1037.9 -123.6L1043 -110.8L1048.2 -98.5V-98.5L1053.5 -86.6L1053.5 -86.6V-86.6L1058.9 -75.2V-75.2L1064.5 -64.3L1070.1 -53.9L1070.1 -53.9L1075.9 -43.9L1075.9 -43.9L1081.9 -34.5L1087.9 -25.4L1087.9 -25.4L1094.1 -16.9L1094.1 -16.9L1100.5 -8.8L1106.9 -1.2L1113.6 5.9L1113.6 5.9L1120.3 12.6L1127.2 18.8L1127.2 18.8L1134.3 24.4L1141.5 29.6L1141.5 29.6L1148.8 34.2L1156.3 38.4L1156.3 38.4L1164 41.9L1164 41.9L1171.7 45L1171.7 45L1179.6 47.4L1179.6 47.4L1187.6 49.3L1195.7 50.6L1203.8 51.3L1203.8 51.3L1212 51.5L1220.3 51L1220.3 51L1228.6 50L1236.9 48.4L1245.2 46.2L1253.5 43.4L1261.8 40.1L1261.8 40.1L1270.1 36.3L1278.3 31.9L1286.5 27L1287 26.6Q1299.4 18.5 1313.6 22.8Q1319.7 24.6 1326.1 26.3Q1363 35.8 1408.5 35.8Q1519.9 35.8 1584.6 -24Q1649.3 -83.9 1654.8 -197.4Q1655 -200.8 1655.1 -204.1Q1655.5 -216.6 1664.5 -225.5Q1688.3 -249.1 1721.5 -256.7Q1688.9 -249.3 1664.9 -261.7Q1651.9 -268.5 1648.6 -282.8Q1643.2 -306.2 1633.6 -325.6Q1608.5 -376.5 1564.6 -403L1417.9 -495.2Q1388.9 -513.2 1367.3 -534.4Q1345.8 -555.6 1348.1 -593.8Q1350.5 -633 1378.7 -657.9Q1406.9 -682.8 1454.8 -682.8Q1489.1 -682.8 1514.9 -670.2Q1529.5 -663 1532.2 -647L1532.8 -643.7L1532.7 -643.7Q1541.1 -643.7 1548.4 -639.7Q1555.7 -635.6 1560 -628.5Q1579.5 -596.8 1579.5 -552.5L1587.3 -552.5L1599.9 -680.9Q1600.9 -690.9 1607.6 -698.6L1607.6 -698.6L1611.9 -703.8L1611.9 -703.8L1616 -709.1L1620 -714.6L1623.9 -720.3L1623.9 -720.3L1627.6 -726.1L1631.2 -732.1L1631.2 -732.1L1634.7 -738.3L1634.7 -738.3L1638.1 -744.6L1641.3 -751.1L1644.4 -757.8L1644.4 -757.8L1647.4 -764.6L1650.3 -771.6L1653.1 -778.8L1655.8 -786.1L1658.4 -793.6L1660.9 -801.3L1663.4 -809.2L1665.8 -817.3L1668.1 -825.7L1670.3 -834.2L1672.5 -842.9L1674.7 -851.9L1676.7 -861.2L1678.7 -870.7L1680.6 -880.4L1680.6 -880.4L1682.3 -890.6L1678 -882L1674 -873.5L1670.1 -865.3L1666.2 -857.3L1662.4 -849.6L1658.6 -842.3L1654.8 -835.1L1651.1 -828.3L1647.3 -821.8L1643.5 -815.5L1639.8 -809.5L1636.2 -804.1L1632.5 -798.7Q1632.3 -798.4 1632.1 -798.1L1628.8 -793.6Q1628.5 -793.2 1628.3 -792.9L1625 -788.7Q1624.8 -788.3 1624.5 -788L1621.3 -784Q1621 -783.7 1620.7 -783.3L1617.5 -779.7Q1617.2 -779.3 1616.9 -778.9L1613.8 -775.5Q1613.4 -775.2 1613.1 -774.8L1610 -771.7Q1609.6 -771.3 1609.2 -770.9L1606.2 -768Q1605.8 -767.6 1605.4 -767.3L1602.4 -764.6Q1602 -764.2 1601.6 -763.8L1598.6 -761.4Q1598.1 -761 1597.7 -760.7L1594.7 -758.4Q1594.3 -758 1593.8 -757.7L1590.8 -755.6Q1590.4 -755.2 1589.9 -754.9L1586.9 -752.9Q1586.4 -752.6 1585.9 -752.3L1583 -750.5Q1582.5 -750.2 1582 -749.9L1578.9 -748.2Q1578.4 -747.9 1577.9 -747.7L1574.9 -746.1Q1574.4 -745.8 1573.9 -745.6L1570.7 -744.1Q1570.2 -743.9 1569.7 -743.7L1566.5 -742.3Q1566 -742.1 1565.5 -741.9L1562.2 -740.6Q1561.8 -740.4 1561.3 -740.2L1557.9 -739Q1557.4 -738.9 1556.9 -738.7L1553.4 -737.6Q1552.9 -737.5 1552.5 -737.3L1548.8 -736.3Q1548.3 -736.2 1547.9 -736.1L1544.1 -735.1Q1543.7 -735 1543.2 -734.9L1539.3 -734Q1538.9 -733.9 1538.5 -733.8L1534.3 -733Q1533.9 -732.9 1533.6 -732.9L1529.2 -732.1Q1528.9 -732 1528.5 -732L1523.7 -731.3L1518 -730.5L1518 -730.5Q1511.7 -728.6 1505.3 -729.3Q1480.4 -732 1457.1 -733.7Q1428.1 -735.8 1410.9 -735.8Z`,`M2570.3 13.3 2563.3 8.4 2560.6 17.3Q2558.6 24 2552.5 27.4Q2546.3 30.7 2539.6 28.7Q2531.4 26.2 2528.5 18.2L2266.6 -716.3Q2265.9 -718.3 2265.7 -720.5L2265.4 -723.3L2263.7 -739L2261.7 -754.3L2259.4 -769.3L2259.4 -769.3L2256.8 -783.9L2254 -798.2L2250.9 -812.1L2247.5 -825.6L2243.7 -838.7L2239.7 -851.4L2235.4 -863.8L2230.8 -875.6L2225.9 -887.1L2220.6 -898.1L2215.1 -908.6L2215.1 -908.6L2209.3 -918.6L2203.1 -928.1L2196.7 -937.1L2190 -945.6L2183 -953.5L2175.8 -960.8L2175.8 -960.8L2168.3 -967.6L2160.6 -973.8L2152.7 -979.4L2144.6 -984.5L2144.6 -984.5L2136.2 -989L2136.2 -989L2127.7 -992.9L2118.9 -996.3L2110 -999.1L2100.9 -1001.4L2100.9 -1001.4L2091.6 -1003.1L2082.1 -1004.4L2082.1 -1004.4L2072.4 -1005.1L2072.4 -1005.1L2062.5 -1005.3L2062.5 -1005.3L2052.4 -1004.9L2042.1 -1004L2031.6 -1002.5L2031.6 -1002.5L2020.9 -1000L2031.5 -997.1L2041.4 -994.3Q2041.6 -994.2 2041.9 -994.2L2051.1 -991.3Q2051.4 -991.2 2051.7 -991L2060.4 -987.9Q2060.8 -987.8 2061.1 -987.6L2069.3 -984.2Q2069.7 -984.1 2070.1 -983.9L2077.8 -980.2Q2078.2 -980 2078.6 -979.8L2086 -975.9Q2086.3 -975.7 2086.7 -975.4L2093.7 -971.2Q2094 -971 2094.4 -970.7L2101 -966.2Q2101.3 -966 2101.7 -965.7L2107.8 -961Q2108.2 -960.7 2108.6 -960.4L2114.3 -955.4Q2114.7 -955.1 2115 -954.8L2120.5 -949.6Q2120.8 -949.3 2121.1 -948.9L2126.2 -943.5Q2126.5 -943.2 2126.8 -942.8L2131.5 -937.1Q2131.8 -936.8 2132.1 -936.5L2136.5 -930.6Q2136.8 -930.2 2137 -929.9L2141.2 -923.7Q2141.4 -923.4 2141.6 -923.1L2145.5 -916.7Q2145.7 -916.4 2145.9 -916L2149.5 -909.4Q2149.6 -909.1 2149.8 -908.8L2153.2 -901.9Q2153.3 -901.6 2153.5 -901.3L2156.6 -894.2Q2156.7 -893.9 2156.8 -893.6L2159.7 -886.2Q2159.8 -885.9 2159.9 -885.6L2162.6 -878Q2162.7 -877.7 2162.8 -877.4L2165.2 -869.5Q2165.3 -869.2 2165.4 -868.9L2167.6 -860.7Q2167.7 -860.4 2167.8 -860.2L2169.8 -851.6Q2169.8 -851.4 2169.9 -851.1L2171.7 -842.3Q2171.8 -842 2171.8 -841.8L2173.5 -832.6Q2173.5 -832.4 2173.5 -832.2L2175 -822.6Q2175 -822.4 2175 -822.2L2176.3 -812.3Q2176.3 -812.1 2176.3 -811.9L2177.4 -801.5Q2177.4 -801.3 2177.4 -801.1L2178.3 -790.5L2178.9 -779.2L2179.4 -767.5L2179.6 -755.5L2179.7 -743.1L2179.5 -730.3L2179.1 -717.2L2178.5 -703.8L2178.1 -696.1Q2178 -694 2177.3 -691.9L2173.3 -679.5Q2165.2 -654.2 2160.4 -642.5L1935.7 22.7Q1933.8 28.6 1928.5 31.8L1922.4 35.5L1915.8 39.5L1909.3 43.7L1902.9 47.9L1896.6 52.2L1890.3 56.5L1884.1 61L1878.1 65.5L1872.1 70.2L1866.1 75L1860.3 79.8L1854.5 84.9L1848.8 90L1843.2 95.3L1837.6 100.7L1832.2 106.2L1826.8 111.9L1821.5 117.8L1816.3 123.8L1811.1 130L1806 136.4L1801 143L1796 149.7L1791.2 156.7L1786.4 163.8L1781.6 171.1L1776.9 178.7L1772.3 186.4L1767.7 194.4L1763.2 202.7L1758.8 211.1L1754.4 219.9L1750.1 228.9L1745.9 238.2L1741.9 248L1748 240.5L1753.9 233.2L1759.7 226.1L1765.5 219.2L1771.2 212.6L1776.8 206.3L1782.5 200.2L1788.1 194.4L1793.7 188.8L1799.3 183.5L1804.9 178.4L1810.3 173.7L1815.9 169.1Q1816.1 169 1816.2 168.8L1821.5 164.6Q1821.6 164.5 1821.8 164.4L1827.1 160.4Q1827.2 160.3 1827.4 160.2L1832.7 156.4Q1832.8 156.3 1833 156.1L1838.3 152.5Q1838.4 152.4 1838.6 152.3L1843.9 148.8Q1844 148.7 1844.2 148.6L1849.7 145.2Q1849.8 145.1 1850 145L1855.4 141.8L1861.1 138.6L1866.8 135.5L1872.6 132.6L1878.4 129.7L1884.3 127L1890.2 124.4L1896.2 121.9L1902.2 119.4L1908.4 117.1L1914.6 114.8L1920.9 112.6L1927.2 110.4L1933.7 108.3L1940.3 106.2L1941.6 105.7Q1944.1 105 1946.6 105L2062.2 105V92H2053.6Q2042 92 2030 82.2Q2018 72.5 2013.2 54.3Q2008.4 36.1 2017 10.1Q2017.1 9.9 2017.1 9.9Q2017.2 7.9 2017.8 6L2051.7 -99.1Q2053.4 -104.3 2057.8 -107.6Q2062.3 -110.8 2067.8 -110.8H2249.1Q2254.6 -110.8 2259.1 -107.5Q2263.6 -104.2 2265.2 -98.9L2297.2 4.5Q2298 7.2 2297.9 10Q2297.9 10.1 2297.9 10.1Q2310.4 49.1 2295.5 70.5Q2280.6 92 2261.4 92H2252.7V105H2551.7Q2555.1 105 2558.2 106.3L2558.4 106.4L2565.5 109.4L2572.6 112.5L2579.6 115.6L2586.6 118.8L2593.5 122.1L2600.3 125.5L2607.1 129L2613.8 132.6L2620.5 136.3L2627.2 140.1L2633.7 144.1L2640.3 148.2L2646.7 152.4L2653.2 156.8L2659.5 161.3L2665.8 166L2671.9 170.8L2678.1 175.9Q2678.3 176 2678.4 176.1L2684.3 181.1Q2684.4 181.3 2684.6 181.4L2690.4 186.6Q2690.5 186.7 2690.7 186.9L2696.4 192.3Q2696.6 192.4 2696.7 192.6L2702.4 198.2Q2702.5 198.3 2702.7 198.5L2708.3 204.3Q2708.5 204.5 2708.6 204.6L2714.2 210.7Q2714.3 210.8 2714.5 211L2720 217.3Q2720.1 217.5 2720.3 217.6L2725.8 224.2Q2725.9 224.4 2726 224.5L2731.5 231.4Q2731.6 231.5 2731.7 231.7L2737.1 238.8Q2737.2 239 2737.3 239.1L2742.7 246.5Q2742.8 246.7 2742.9 246.8L2748.2 254.6Q2748.3 254.7 2748.4 254.9L2753.8 263L2759.2 271.7L2764.5 280.6L2769.8 289.9L2775 299.5L2780.2 309.4L2785.7 319.5L2783 307.5L2783 307.5L2779.9 295.9L2779.9 295.9L2776.6 284.6L2776.6 284.6L2773.1 273.6L2773.1 273.6L2769.4 262.9L2765.5 252.3L2761.5 242.1L2757.3 232L2753 222.2L2748.5 212.7L2743.8 203.3L2739 194.2L2734.1 185.3L2729 176.6L2723.9 168L2718.5 159.7L2713.1 151.6L2707.5 143.7L2701.8 136L2696 128.5L2690.1 121.1L2684.1 113.9L2678 106.9L2671.7 100L2665.4 93.3L2659.1 86.8L2652.6 80.4L2646.1 74.2L2639.4 68.1L2632.8 62.1L2626 56.3L2619.2 50.5L2612.4 44.9L2605.4 39.4L2598.5 34L2591.5 28.7L2584.5 23.5L2577.4 18.4ZM2176.4 -386 2234.7 -197.7Q2236.7 -191 2233.5 -184.8Q2230.2 -178.6 2223.5 -176.6Q2221.1 -175.8 2218.5 -175.8H2099.6Q2092.6 -175.8 2087.7 -180.7Q2082.7 -185.7 2082.7 -192.7Q2082.7 -195.4 2083.5 -197.9L2144.2 -386.2Q2146.3 -392.9 2152.6 -396.1Q2158.8 -399.3 2165.5 -397.1Q2173.8 -394.4 2176.4 -386Z`,`M2678 -72.8Q2677.7 -64.3 2676.1 -56.7Q2674.8 -50.6 2669.3 -47.8L2668.2 -47.2L2664.4 -45.2L2660.7 -43.2L2656.9 -41.1L2653.1 -38.9L2649.3 -36.7L2645.4 -34.4L2641.6 -31.9L2637.7 -29.4L2633.8 -26.8L2629.9 -24.1L2626 -21.2L2622.1 -18.3L2618.2 -15.2L2614.3 -12L2610.4 -8.7L2606.5 -5.3L2602.5 -1.7L2598.6 2L2594.7 5.9L2590.7 9.9L2586.8 14.1L2582.9 18.4L2579 22.9L2575 27.6L2571.1 32.4L2567.2 37.4L2563.2 42.6L2559.3 48L2555.4 53.6L2551.5 59.4L2547.6 65.4L2543.7 71.7L2539.8 78.1L2535.9 84.9L2532.2 92L2537.4 86.8L2542.3 81.6L2547.2 76.6L2552 71.9L2556.7 67.3L2561.4 63L2566 58.9L2570.5 55L2575 51.3L2579.5 47.8L2583.8 44.5L2588.1 41.4Q2588.3 41.3 2588.4 41.2L2592.4 38.4Q2592.6 38.4 2592.7 38.3L2596.7 35.7Q2596.8 35.6 2597 35.5L2600.9 33.1Q2601 33 2601.2 32.9L2605.1 30.6Q2605.2 30.5 2605.4 30.4L2609.2 28.3Q2609.3 28.2 2609.5 28.2L2613.3 26.2Q2613.4 26.1 2613.6 26L2617.3 24.2Q2617.5 24.1 2617.6 24L2621.3 22.3Q2621.5 22.2 2621.6 22.2L2625.3 20.6Q2625.4 20.5 2625.6 20.4L2629.2 18.9Q2629.4 18.9 2629.5 18.8L2633.1 17.5Q2633.3 17.4 2633.4 17.3L2637.1 16Q2637.3 16 2637.4 15.9L2641 14.7L2644.8 13.6L2648.6 12.5L2652.3 11.5L2656 10.6L2659.7 9.8L2663.4 9L2667.1 8.3L2670.7 7.6L2674.4 7.1L2678 6.5L2681.7 6L2685.3 5.5L2688.9 5.1L2692.5 4.7L2696.2 4.3L2696.1 4.4Q2700 0 2705.9 0H2806.3Q2812.2 0 2816 4.4L2815.9 4.3L2819.6 4.7L2823.2 5.1L2826.9 5.5L2830.5 6L2834.1 6.5L2837.8 7.1L2841.4 7.6L2845.1 8.3L2848.7 9L2852.4 9.8L2856.1 10.6L2859.9 11.5L2863.6 12.5L2867.4 13.6L2871.2 14.8L2875 16L2878.7 17.4L2882.6 18.8Q2882.8 18.9 2882.9 18.9L2886.6 20.4Q2886.7 20.5 2886.8 20.6L2890.5 22.2Q2890.7 22.2 2890.8 22.3L2894.5 24Q2894.7 24.1 2894.8 24.2L2898.6 26Q2898.7 26.1 2898.8 26.2L2902.7 28.2Q2902.8 28.2 2902.9 28.3L2906.8 30.4Q2906.9 30.5 2907.1 30.6L2911 32.9Q2911.1 33 2911.2 33.1L2915.2 35.5Q2915.3 35.6 2915.4 35.7L2919.5 38.3Q2919.6 38.4 2919.7 38.4L2923.8 41.2Q2923.9 41.3 2924 41.4L2928.1 44.4Q2928.2 44.4 2928.4 44.5L2932.7 47.8Q2932.8 47.9 2932.9 47.9L2937.1 51.3L2941.6 55L2946.2 58.9L2950.8 63L2955.5 67.3L2960.2 71.9L2965 76.6L2969.8 81.6L2974.8 86.8L2979.9 92L2976.2 84.9L2976.2 84.9L2972.4 78.1L2968.5 71.7L2964.6 65.4L2960.7 59.4L2956.7 53.6L2952.8 48L2948.9 42.6L2945 37.4L2941 32.4L2937.1 27.6L2933.2 22.9L2929.3 18.4L2925.3 14.1L2921.4 9.9L2917.5 5.9L2913.5 2L2909.6 -1.7L2905.7 -5.3L2901.8 -8.7L2897.8 -12L2893.9 -15.2L2890 -18.3L2886.1 -21.2L2882.2 -24.1L2878.3 -26.8L2874.4 -29.4L2870.6 -31.9L2866.7 -34.4L2862.9 -36.7L2859.1 -38.9L2855.2 -41.1L2851.5 -43.2L2847.7 -45.3L2844 -47.2L2840.2 -49.1L2838 -50.3Q2832.1 -53.2 2831 -59.6Q2829.9 -66 2829.7 -72.8Q2829.7 -73 2829.7 -73.2V-320.8Q2829.7 -326.1 2833.4 -329.9Q2853.2 -350 2882.2 -350Q2853.2 -350 2833.4 -370.1Q2829.7 -373.9 2829.7 -379.2V-626.8Q2829.7 -627 2829.7 -627.2Q2829.9 -634 2831 -640.3Q2832.1 -646.8 2838.1 -649.7L2840.4 -650.9L2844.2 -652.8L2848.1 -654.8L2852.1 -656.9L2856.1 -659L2860.2 -661.3L2864.3 -663.7L2868.4 -666.1L2872.6 -668.7L2876.8 -671.4L2881.1 -674.2L2885.4 -677.2L2889.7 -680.3L2894.1 -683.5L2898.5 -686.9L2902.9 -690.5L2907.4 -694.2L2911.9 -698.1L2916.4 -702.2L2921 -706.5L2925.6 -710.9L2930.2 -715.6L2934.8 -720.5L2939.5 -725.6L2944.2 -730.9L2948.9 -736.4L2953.6 -742.2L2958.4 -748.2L2963.2 -754.5L2968 -761L2972.8 -767.8L2977.7 -774.9L2982.6 -782.2L2987.5 -789.9L2992.4 -797.9L2997.3 -806.2L2997.3 -806.2L3002.1 -815L2995.9 -808.1L2989.9 -801.3L2983.9 -794.8L2978.1 -788.6L2972.4 -782.7L2966.8 -777.1L2961.2 -771.8L2955.8 -766.7L2950.4 -761.9L2945.1 -757.4L2939.9 -753.2L2934.8 -749.2Q2934.7 -749.1 2934.6 -749L2929.7 -745.4Q2929.6 -745.3 2929.5 -745.3L2924.7 -741.9Q2924.6 -741.8 2924.5 -741.7L2919.8 -738.6Q2919.7 -738.5 2919.5 -738.4L2914.9 -735.5Q2914.8 -735.4 2914.7 -735.3L2910.2 -732.6Q2910 -732.5 2909.9 -732.4L2905.5 -729.9Q2905.3 -729.8 2905.2 -729.8L2900.8 -727.4Q2900.7 -727.3 2900.5 -727.3L2896.3 -725.1Q2896.1 -725 2896 -725L2891.8 -723Q2891.6 -722.9 2891.5 -722.8L2887.3 -721Q2887.2 -720.9 2887 -720.9L2882.9 -719.2Q2882.8 -719.1 2882.6 -719.1L2878.6 -717.5Q2878.5 -717.5 2878.3 -717.4L2874.4 -716Q2874.2 -715.9 2874.1 -715.9L2870.2 -714.6Q2870.1 -714.5 2869.9 -714.5L2866.1 -713.3Q2865.9 -713.3 2865.8 -713.2L2861.8 -712.1L2857.8 -711.1L2853.8 -710.1L2849.9 -709.3L2846 -708.5L2842.1 -707.8L2838.3 -707.2L2834.5 -706.6L2830.8 -706.1L2827 -705.6L2823.3 -705.1L2819.7 -704.7L2816 -704.3L2816 -704.4Q2812.1 -700 2806.3 -700H2705.9Q2700 -700 2696.1 -704.4L2696.2 -704.3L2696.2 -704.3L2692.5 -704.7L2688.9 -705.1L2685.3 -705.5L2681.7 -706L2678 -706.5L2674.4 -707.1L2670.7 -707.6L2667.1 -708.3L2663.4 -709L2659.7 -709.8L2656 -710.6L2652.3 -711.5L2648.5 -712.5L2644.8 -713.6L2641 -714.8L2637.1 -716L2633.4 -717.4L2629.5 -718.8Q2629.4 -718.9 2629.2 -718.9L2625.6 -720.4Q2625.4 -720.5 2625.3 -720.6L2621.6 -722.2Q2621.5 -722.2 2621.3 -722.3L2617.6 -724Q2617.5 -724.1 2617.3 -724.2L2613.6 -726Q2613.4 -726.1 2613.3 -726.2L2609.5 -728.2Q2609.3 -728.2 2609.2 -728.3L2605.4 -730.4Q2605.2 -730.5 2605.1 -730.6L2601.2 -732.9Q2601 -733 2600.9 -733.1L2597 -735.5Q2596.8 -735.6 2596.7 -735.7L2592.7 -738.3Q2592.6 -738.4 2592.4 -738.4L2588.4 -741.2Q2588.3 -741.3 2588.1 -741.4L2584 -744.4Q2583.9 -744.4 2583.8 -744.5L2579.5 -747.8Q2579.4 -747.9 2579.3 -747.9L2575 -751.3L2570.5 -755L2566 -758.9L2561.3 -763L2556.7 -767.3L2552 -771.9L2547.2 -776.6L2542.3 -781.6L2537.4 -786.8L2532.2 -792L2535.9 -784.9L2539.8 -778.1L2543.7 -771.7L2547.6 -765.4L2551.5 -759.4L2555.4 -753.6L2559.3 -748L2563.2 -742.6L2567.2 -737.4L2571.1 -732.4L2575 -727.6L2579 -722.9L2582.9 -718.4L2586.8 -714.1L2590.8 -709.9L2594.7 -705.9L2598.6 -702L2602.5 -698.3L2606.5 -694.7L2610.4 -691.3L2614.3 -688L2618.2 -684.8L2622.1 -681.7L2626 -678.8L2629.9 -675.9L2633.8 -673.2L2637.7 -670.6L2641.6 -668.1L2645.4 -665.6L2649.3 -663.3L2653.1 -661.1L2656.9 -658.9L2660.7 -656.8L2664.4 -654.7L2668.2 -652.8L2669.3 -652.2Q2674.8 -649.4 2676.1 -643.3Q2677.7 -635.7 2678 -627.2Q2678 -627 2678 -626.8V-384.2Q2678 -379.6 2675.1 -376Q2654.1 -350 2621 -350Q2654.1 -350 2675.1 -324Q2678 -320.4 2678 -315.8V-73.2Q2678 -73 2678 -72.8Z`,`M3563.8 -714 3347.1 -277.3Q3344.7 -272.5 3339.6 -270.8Q3334.5 -269.1 3329.6 -271.5Q3325.9 -273.3 3324 -276.9L3132.1 -631.3Q3131.5 -632.4 3131.1 -633.6L3128.9 -640.7L3125.7 -650.2L3122.4 -659.4L3119 -668.4L3115.5 -677.1L3115.5 -677.1L3111.9 -685.6L3111.9 -685.6L3108.2 -693.8L3104.4 -701.6L3100.4 -709.3L3096.4 -716.6L3092.2 -723.6L3087.8 -730.4L3083.4 -736.8L3083.4 -736.8L3078.8 -742.9L3074.1 -748.7L3069.3 -754.2L3064.4 -759.4L3059.4 -764.2L3054.2 -768.7L3054.2 -768.7L3049 -772.9L3043.6 -776.7L3043.6 -776.7L3038.1 -780.2L3032.6 -783.4L3026.9 -786.2L3021.2 -788.7L3015.3 -790.9L3009.4 -792.7L3009.4 -792.7L3003.4 -794.2L2997.3 -795.4L2997.3 -795.4L2991.1 -796.3L2991.1 -796.3L2984.9 -796.9L2984.9 -796.9L2978.5 -797.2L2972 -797.1L2965.5 -796.8V-796.8L2958.8 -796.1L2952.1 -795.2L2952.1 -795.2L2945.2 -793.9L2938.2 -792.2L2938.2 -792.2L2931.1 -790L2938.3 -789L2945.1 -788.1Q2945.3 -788.1 2945.5 -788L2951.8 -787Q2952 -787 2952.3 -786.9L2958.3 -785.7Q2958.6 -785.7 2958.8 -785.6L2964.6 -784.2Q2964.9 -784.2 2965.1 -784.1L2970.7 -782.5Q2971 -782.4 2971.2 -782.3L2976.6 -780.6Q2976.9 -780.5 2977.1 -780.4L2982.3 -778.4Q2982.6 -778.3 2982.8 -778.2L2987.8 -776Q2988 -775.9 2988.3 -775.8L2993 -773.5Q2993.3 -773.3 2993.6 -773.2L2998.1 -770.7Q2998.4 -770.5 2998.6 -770.3L3003 -767.6Q3003.2 -767.5 3003.5 -767.3L3007.7 -764.4Q3007.9 -764.3 3008.2 -764.1L3012.1 -761Q3012.4 -760.8 3012.6 -760.6L3016.5 -757.4Q3016.7 -757.2 3016.9 -757L3020.6 -753.6Q3020.8 -753.4 3021 -753.2L3024.5 -749.6Q3024.8 -749.4 3024.9 -749.2L3028.3 -745.4Q3028.5 -745.2 3028.7 -745L3032 -741Q3032.1 -740.8 3032.3 -740.6L3035.5 -736.5Q3035.6 -736.3 3035.8 -736.1L3038.8 -731.7Q3038.9 -731.5 3039.1 -731.3L3042 -726.8Q3042.1 -726.6 3042.3 -726.4L3045.1 -721.6Q3045.2 -721.4 3045.3 -721.2L3048.1 -716.3Q3048.2 -716.1 3048.3 -715.9L3050.9 -710.7Q3051 -710.5 3051.1 -710.4L3053.6 -704.9Q3053.7 -704.8 3053.8 -704.6L3056.3 -698.9Q3056.3 -698.8 3056.4 -698.6L3058.8 -692.7Q3058.9 -692.6 3058.9 -692.4L3061.2 -686.3Q3061.3 -686.2 3061.3 -686L3063.6 -679.6Q3063.6 -679.5 3063.7 -679.4L3065.9 -672.6L3068.1 -665.4L3070.1 -658L3072.1 -650.4L3073 -646.7Q3073.6 -644.6 3073.3 -642.4L3015.6 -73.7Q3015.6 -73.4 3015.5 -73.1Q3015.5 -73 3015.5 -73Q3015 -68.1 3014.2 -63.6Q3013 -57.1 3007.1 -54.2L3004.2 -52.8L3000.5 -51L2996.8 -49.1L2993.1 -47.2L2989.4 -45.2L2985.6 -43.2L2981.8 -41.1L2978 -38.9L2974.2 -36.7L2970.3 -34.4L2966.5 -31.9L2962.6 -29.4L2958.7 -26.8L2954.9 -24.1L2951 -21.2L2947.1 -18.3L2943.1 -15.2L2939.2 -12L2935.3 -8.7L2931.4 -5.3L2927.5 -1.7L2923.5 2L2919.6 5.9L2915.7 9.9L2911.7 14.1L2907.8 18.4L2903.9 22.9L2899.9 27.6L2896 32.4L2892.1 37.4L2888.2 42.6L2884.2 48L2880.3 53.6L2876.4 59.4L2872.5 65.4L2868.6 71.7L2864.7 78.1L2860.9 84.9L2857.1 92L2862.3 86.8L2867.2 81.6L2872.1 76.6L2876.9 71.9L2881.6 67.3L2886.3 63L2890.9 58.9L2895.4 55L2900 51.3L2904.4 47.8L2908.7 44.5L2913.1 41.4Q2913.2 41.3 2913.3 41.2L2917.4 38.4Q2917.5 38.4 2917.6 38.3L2921.6 35.7Q2921.7 35.6 2921.9 35.5L2925.8 33.1Q2926 33 2926.1 32.9L2930 30.6Q2930.1 30.5 2930.3 30.4L2934.1 28.3Q2934.3 28.2 2934.4 28.2L2938.2 26.2Q2938.4 26.1 2938.5 26L2942.3 24.2Q2942.4 24.1 2942.5 24L2946.3 22.3Q2946.4 22.2 2946.5 22.2L2950.2 20.6Q2950.4 20.5 2950.5 20.4L2954.2 18.9Q2954.3 18.9 2954.4 18.8L2958.1 17.5Q2958.2 17.4 2958.3 17.3L2962.1 16Q2962.2 16 2962.3 15.9L2965.9 14.7L2969.7 13.6L2973.5 12.5L2977.2 11.5L2980.9 10.6L2984.7 9.8L2988.3 9L2992 8.3L2995.7 7.6L2999.3 7.1L3002.9 6.5L3006.6 6L3010.2 5.5L3013.8 5.1L3017.5 4.7L3021.1 4.3L3021.1 4.4Q3024.9 0 3030.8 0L3112.4 -0V-9H3100.6Q3088.8 -9 3080.3 -22.5Q3071.7 -36 3071.7 -52V-55.7Q3071.7 -56.3 3071.8 -56.9L3093.5 -292.5Q3094 -297.8 3098.1 -301.3Q3102.3 -304.7 3107.6 -304.2Q3114.6 -303.6 3117.9 -297.4L3268.4 -16.5Q3270 -13.4 3269.9 -10L3269.6 -0.3L3269.3 9.5L3269 19.1L3268.6 28.5L3268.1 37.8L3267.6 47.1L3267 56.2L3266.4 65.2L3265.7 74.2L3265 83.1L3264.2 92L3263.3 100.9L3262.3 109.7L3261.2 118.5L3260.1 127.4L3258.9 136.3L3257.6 145.2L3256.1 154.2L3254.6 163.2L3253.1 172.3L3251.4 181.5L3249.6 190.8L3247.7 200.2L3245.7 209.7L3243.6 219.4L3241.4 229.2L3239.1 239.2L3236.8 249.4L3234.5 260L3239.4 251.2L3239.4 251.2L3243.9 242.3L3248.2 233.5L3252.3 224.8L3256.3 216.1L3260.1 207.4L3263.9 198.8L3267.4 190.2L3270.9 181.6L3274.3 173.1L3277.5 164.5L3280.7 155.9L3283.7 147.3L3286.7 138.7L3289.5 130.1L3292.3 121.3L3295 112.6L3297.6 103.7L3300.1 94.8L3302.5 85.8L3304.9 76.7L3307.1 67.5L3309.3 58.2L3311.5 48.7L3313.5 39.1L3315.5 29.4L3317.5 19.6L3319.4 9.5L3321.2 -0.6L3323 -11L3324.7 -21.6L3326.4 -32.3L3328.1 -43.3L3329.7 -54.4L3331.3 -65.8L3332.8 -77.4L3334.4 -89.3L3335.8 -101.4L3336.6 -108.1Q3336.9 -110.3 3337.9 -112.3L3433.2 -303.7Q3435.6 -308.5 3440.7 -310.2Q3445.8 -312 3450.6 -309.6Q3457.1 -306.3 3457.8 -299.2L3481.6 -53.9Q3481.7 -53.2 3481.7 -52.6V-52Q3481.7 -36 3473.2 -22.5Q3464.7 -9 3452.8 -9L3441 -9V0H3619.6Q3625.5 0 3629.4 4.4L3629.3 4.3L3632.9 4.7L3636.6 5.1L3640.2 5.5L3643.8 6L3647.4 6.5L3651.1 7.1L3654.7 7.6L3658.4 8.3L3662.1 9L3665.7 9.8L3669.5 10.6L3673.2 11.5L3676.9 12.5L3680.7 13.6L3684.5 14.8L3688.3 16L3692.1 17.4L3695.9 18.8Q3696.1 18.9 3696.2 18.9L3699.9 20.4Q3700 20.5 3700.2 20.6L3703.8 22.2Q3704 22.2 3704.1 22.3L3707.8 24Q3708 24.1 3708.1 24.2L3711.9 26Q3712 26.1 3712.2 26.2L3716 28.2Q3716.1 28.2 3716.3 28.3L3720.1 30.4Q3720.2 30.5 3720.4 30.6L3724.3 32.9Q3724.4 33 3724.6 33.1L3728.5 35.5Q3728.6 35.6 3728.8 35.7L3732.8 38.3Q3732.9 38.4 3733 38.4L3737.1 41.2Q3737.2 41.3 3737.3 41.4L3741.5 44.4Q3741.6 44.4 3741.7 44.5L3746 47.8Q3746.1 47.9 3746.2 47.9L3750.4 51.3L3754.9 55L3759.5 58.9L3764.1 63L3768.8 67.3L3773.5 71.9L3778.3 76.6L3783.2 81.6L3788.1 86.8L3793.2 92L3789.5 84.9L3785.7 78.1L3781.8 71.7L3777.9 65.4L3774 59.4L3770.1 53.6L3766.1 48L3762.2 42.6L3758.3 37.4L3754.4 32.4L3750.4 27.6L3746.5 22.9L3742.6 18.4L3738.6 14.1L3734.7 9.9L3730.8 5.9L3726.9 2L3722.9 -1.7L3719 -5.3L3715.1 -8.7L3711.2 -12L3707.2 -15.2L3703.3 -18.3L3699.4 -21.2L3695.5 -24.1L3691.6 -26.8L3687.8 -29.4L3683.9 -31.9L3680 -34.4L3676.2 -36.7L3672.4 -38.9L3668.6 -41.1L3664.8 -43.2L3661 -45.3L3657.3 -47.2L3653.6 -49.1L3649.9 -51L3646.7 -52.5Q3641.2 -55.3 3639.8 -61.4Q3638.6 -66.9 3637.8 -73Q3637.8 -73.1 3637.8 -73.1Q3637.5 -74.3 3637.3 -75.5L3583.6 -588.5Q3583.1 -593.2 3585.8 -597.2Q3585.8 -597.2 3585.9 -597.3L3588 -607.7L3590.2 -617.6L3592.4 -627.2L3594.7 -636.5L3597 -645.6L3599.4 -654.4L3601.8 -662.9L3604.3 -671.2L3606.9 -679.2L3609.5 -686.9L3612.1 -694.4L3614.9 -701.7L3617.7 -708.7L3620.5 -715.3Q3620.5 -715.4 3620.6 -715.5L3623.4 -721.7Q3623.5 -721.9 3623.6 -722L3626.4 -728Q3626.5 -728.1 3626.6 -728.3L3629.5 -734Q3629.6 -734.1 3629.7 -734.3L3632.7 -739.7Q3632.8 -739.9 3632.9 -740.1L3636 -745.3Q3636.1 -745.5 3636.2 -745.6L3639.4 -750.6Q3639.5 -750.8 3639.6 -751L3642.8 -755.7Q3643 -755.9 3643.1 -756L3646.4 -760.5Q3646.6 -760.7 3646.7 -760.9L3650.1 -765.2Q3650.3 -765.4 3650.5 -765.6L3653.9 -769.6Q3654.1 -769.8 3654.3 -770L3657.9 -773.8Q3658.1 -774 3658.3 -774.2L3662 -777.8Q3662.2 -778 3662.4 -778.2L3666.2 -781.6Q3666.5 -781.8 3666.7 -782L3670.6 -785.1Q3670.9 -785.3 3671.1 -785.5L3675.2 -788.5Q3675.4 -788.7 3675.7 -788.8L3679.9 -791.6Q3680.2 -791.8 3680.5 -791.9L3684.8 -794.5Q3685.1 -794.6 3685.4 -794.8L3689.9 -797.1Q3690.2 -797.3 3690.5 -797.4L3695.2 -799.5Q3695.5 -799.7 3695.8 -799.8L3700.6 -801.7Q3700.9 -801.8 3701.2 -801.9L3706.3 -803.6Q3706.6 -803.7 3706.9 -803.8L3712.1 -805.3Q3712.4 -805.4 3712.7 -805.5L3718.2 -806.7Q3718.4 -806.8 3718.7 -806.9L3724.4 -808Q3724.7 -808 3724.9 -808L3731.1 -809L3737.7 -810L3731.2 -812.2L3724.7 -813.8L3718.3 -815L3718.3 -815L3712 -815.8L3712 -815.8L3705.7 -816.3L3699.5 -816.4L3693.4 -816.2L3693.4 -816.2L3687.3 -815.7L3687.3 -815.7L3681.2 -814.8L3675.3 -813.6L3669.4 -812L3663.6 -810L3657.8 -807.7L3652.1 -805.1L3646.5 -802.1L3640.9 -798.7L3635.4 -795L3630.1 -790.9L3630.1 -790.9L3624.8 -786.5L3619.5 -781.7L3614.4 -776.6L3609.4 -771.2L3609.4 -771.2L3604.5 -765.5L3599.6 -759.4L3594.9 -753L3590.2 -746.3L3590.2 -746.3L3585.7 -739.3L3581.2 -732L3581.2 -732L3576.8 -724.4L3576.8 -724.4L3574.9 -720.8Q3571.3 -714.2 3563.7 -714Z`,`M4092.8 -700H3861.5Q3855.6 -700 3851.8 -704.4L3851.8 -704.3L3851.8 -704.3L3848.2 -704.7L3844.5 -705.1L3840.9 -705.5L3837.3 -706L3833.7 -706.5L3830 -707.1L3826.4 -707.6L3822.7 -708.3L3819 -709L3815.4 -709.8L3811.7 -710.6L3807.9 -711.5L3804.2 -712.5L3800.4 -713.6L3796.6 -714.8L3792.8 -716L3789 -717.4L3785.2 -718.8Q3785 -718.9 3784.9 -718.9L3781.2 -720.4Q3781.1 -720.5 3780.9 -720.6L3777.3 -722.2Q3777.1 -722.2 3777 -722.3L3773.3 -724Q3773.1 -724.1 3773 -724.2L3769.2 -726Q3769.1 -726.1 3768.9 -726.2L3765.1 -728.2Q3765 -728.2 3764.8 -728.3L3761 -730.4Q3760.9 -730.5 3760.7 -730.6L3756.8 -732.9Q3756.7 -733 3756.6 -733.1L3752.6 -735.5Q3752.5 -735.6 3752.3 -735.7L3748.3 -738.3Q3748.2 -738.4 3748.1 -738.4L3744 -741.2Q3743.9 -741.3 3743.8 -741.4L3739.7 -744.4Q3739.5 -744.4 3739.4 -744.5L3735.1 -747.8Q3735 -747.9 3734.9 -747.9L3730.7 -751.3L3726.2 -755L3721.6 -758.9L3717 -763L3712.3 -767.3L3707.6 -771.9L3702.8 -776.6L3697.9 -781.6L3693 -786.8L3687.9 -792L3691.6 -784.9L3695.4 -778.1L3699.3 -771.7L3703.2 -765.4L3707.1 -759.4L3711 -753.6L3715 -748L3718.9 -742.6L3722.8 -737.4L3726.7 -732.4L3730.7 -727.6L3734.6 -722.9L3738.5 -718.4L3742.5 -714.1L3746.4 -709.9L3750.3 -705.9L3754.3 -702L3758.2 -698.3L3762.1 -694.7L3766 -691.3L3770 -688L3773.9 -684.8L3777.8 -681.7L3781.7 -678.8L3785.6 -675.9L3789.5 -673.2L3793.4 -670.6L3797.2 -668.1L3801.1 -665.6L3804.9 -663.3L3808.7 -661.1L3812.5 -658.9L3816.3 -656.8L3820.1 -654.7L3823.8 -652.8L3825 -652.2Q3830.5 -649.4 3831.7 -643.3Q3833.4 -635.7 3833.6 -627.2Q3833.6 -627 3833.6 -626.8V-384.2Q3833.6 -379.6 3830.8 -376Q3809.7 -350 3776.7 -350Q3809.7 -350 3830.8 -324Q3833.6 -320.4 3833.6 -315.8V-73.2Q3833.6 -73 3833.6 -72.8Q3833.4 -64.3 3831.7 -56.7Q3830.5 -50.6 3825 -47.8L3823.8 -47.2L3820.1 -45.2L3816.3 -43.2L3812.5 -41.1L3808.7 -38.9L3804.9 -36.7L3801.1 -34.4L3797.2 -31.9L3793.3 -29.4L3789.5 -26.8L3785.6 -24.1L3781.7 -21.2L3777.8 -18.3L3773.9 -15.2L3769.9 -12L3766 -8.7L3762.1 -5.3L3758.2 -1.7L3754.2 2L3750.3 5.9L3746.4 9.9L3742.5 14.1L3738.5 18.4L3734.6 22.9L3730.7 27.6L3726.7 32.4L3722.8 37.4L3718.9 42.6L3715 48L3711 53.6L3707.1 59.4L3703.2 65.4L3699.3 71.7L3695.4 78.1L3691.6 84.9L3687.9 92L3693 86.8L3697.9 81.6L3702.8 76.6L3707.6 71.9L3712.3 67.3L3717 63L3721.6 58.9L3726.2 55L3730.7 51.3L3735.1 47.8L3739.4 44.5L3743.8 41.4Q3743.9 41.3 3744 41.2L3748.1 38.4Q3748.2 38.4 3748.3 38.3L3752.3 35.7Q3752.5 35.6 3752.6 35.5L3756.6 33.1Q3756.7 33 3756.8 32.9L3760.7 30.6Q3760.9 30.5 3761 30.4L3764.8 28.3Q3765 28.2 3765.1 28.2L3768.9 26.2Q3769.1 26.1 3769.2 26L3773 24.2Q3773.1 24.1 3773.3 24L3777 22.3Q3777.1 22.2 3777.3 22.2L3781 20.6Q3781.1 20.5 3781.2 20.4L3784.9 18.9Q3785 18.9 3785.2 18.8L3788.8 17.5Q3788.9 17.4 3789.1 17.3L3792.8 16Q3792.9 16 3793.1 15.9L3796.6 14.7L3800.4 13.6L3804.2 12.5L3807.9 11.5L3811.7 10.6L3815.4 9.8L3819.1 9L3822.7 8.3L3826.4 7.6L3830 7.1L3833.7 6.5L3837.3 6L3840.9 5.5L3844.5 5.1L3848.2 4.7L3851.8 4.3L3851.8 4.4Q3855.7 0 3861.5 0H4109.7Q4117.2 0 4121 6.6Q4121 6.6 4121.1 6.7L4127.6 7.2L4133.9 7.8L4140 8.4L4146.1 9.2L4152 10.1L4157.8 11L4163.6 12L4169.2 13.2L4174.6 14.4Q4174.7 14.4 4174.8 14.5L4180 15.8Q4180.1 15.8 4180.3 15.9L4185.3 17.2Q4185.4 17.3 4185.6 17.3L4190.5 18.8Q4190.7 18.9 4190.8 18.9L4195.6 20.5Q4195.8 20.6 4196 20.6L4200.7 22.4Q4200.9 22.4 4201 22.5L4205.7 24.3Q4205.8 24.4 4206 24.4L4210.5 26.4Q4210.7 26.5 4210.9 26.5L4215.3 28.6Q4215.5 28.7 4215.7 28.8L4220.1 31Q4220.2 31.1 4220.4 31.2L4224.7 33.5Q4224.9 33.6 4225.1 33.7L4229.3 36.1Q4229.5 36.2 4229.6 36.4L4233.8 39Q4234 39.1 4234.2 39.2L4238.2 41.9Q4238.4 42 4238.6 42.2L4242.6 45.1Q4242.8 45.2 4243 45.3L4247 48.4Q4247.1 48.5 4247.3 48.7L4251.2 51.9Q4251.4 52 4251.5 52.2L4255.4 55.6Q4255.6 55.7 4255.7 55.9L4259.6 59.5Q4259.7 59.6 4259.9 59.8L4263.7 63.6Q4263.8 63.7 4264 63.9L4267.7 67.9Q4267.9 68 4268 68.2L4271.7 72.4Q4271.9 72.5 4272 72.7L4275.7 77.1Q4275.8 77.2 4275.9 77.4L4279.6 82Q4279.7 82.2 4279.8 82.3L4283.4 87.2Q4283.5 87.4 4283.6 87.5L4287.2 92.6Q4287.3 92.8 4287.4 92.9L4291 98.3Q4291.1 98.4 4291.2 98.5L4294.7 104.1Q4294.8 104.3 4294.9 104.4L4298.4 110.4L4302.1 116.7L4305.7 123.3L4309.5 130L4307.6 121.9L4305.4 114.2L4303.1 106.6L4303.1 106.6L4300.6 99.3L4300.6 99.3L4298 92.1L4298 92.1L4295.2 85.1L4292.4 78.3L4289.4 71.6L4286.3 65.2L4286.3 65.2L4283 58.9L4279.6 52.7L4276.1 46.7L4276.1 46.7L4272.5 40.9L4272.5 40.9L4268.7 35.3L4268.7 35.3L4264.8 29.8L4264.8 29.8L4260.7 24.5L4260.7 24.5L4256.6 19.3L4256.6 19.3L4252.3 14.3V14.3L4247.9 9.4V9.4L4243.3 4.8L4243.3 4.8L4238.6 0.2V0.2L4233.8 -4.1L4233.8 -4.1L4228.9 -8.4L4223.9 -12.4L4218.7 -16.3L4218.4 -16.5Q4212.1 -21 4213 -28.7L4214.8 -42.9Q4215.4 -48.5 4219.9 -51.8L4219.8 -51.8L4221.5 -62.3L4223.2 -72.6L4224.9 -82.6L4226.4 -92.4L4228 -102L4229.5 -111.3L4231 -120.5L4232.4 -129.4L4233.8 -138.2L4235.2 -146.8L4236.6 -155.2L4238 -163.5L4239.3 -171.7L4240.7 -179.7L4242 -187.6L4243.4 -195.3L4244.7 -203L4246.1 -210.6L4247.5 -218.2L4248.9 -225.6L4250.3 -233L4251.8 -240.4L4253.3 -247.8L4254.8 -255.1L4256.4 -262.5L4258 -269.8L4259.7 -277.2L4261.4 -284.6L4263.2 -292L4265 -299.5L4267 -307L4268.9 -314.7L4271 -322.4L4273.1 -330.2L4275.3 -338.1L4277.6 -346.2L4279.9 -354.3L4282.4 -362.7L4284.8 -371.2L4287.3 -380L4283.1 -372.4L4283.1 -372.4L4279.3 -364.9L4275.6 -357.4L4272 -350L4268.5 -342.7L4265.2 -335.5L4261.9 -328.3L4258.7 -321.2L4255.6 -314.1L4252.6 -307.1L4249.6 -300.1L4246.8 -293.1L4244 -286.1L4241.2 -279.2L4238.5 -272.2L4235.9 -265.2L4233.3 -258.2L4230.7 -251.1L4228.2 -244L4225.7 -236.9L4223.3 -229.7L4220.8 -222.4L4218.4 -215L4216.1 -207.5L4213.7 -200L4211.3 -192.3L4209 -184.5L4206.6 -176.6L4204.3 -168.6L4201.9 -160.4L4199.6 -152L4197.2 -143.5L4194.8 -134.8L4193.8 -131.2Q4193.3 -129.5 4192.4 -127.9Q4170.8 -92.2 4142.6 -72.5Q4111.9 -51 4076.4 -51H3998.3Q3993 -51 3989.1 -54.8Q3985.3 -58.6 3985.3 -64V-307Q3985.3 -312.4 3989.1 -316.2Q3993 -320 3998.3 -320H4065.8Q4066 -320 4066.2 -320Q4100.9 -318.9 4123.4 -288.5Q4145.9 -258 4145.9 -211V-206L4153.3 -206V-484L4145.9 -484V-480Q4146.7 -433 4123.7 -402Q4100.9 -371.1 4066.2 -370Q4066 -370 4065.8 -370H3998.3Q3993 -370 3989.1 -373.8Q3985.3 -377.6 3985.3 -383V-636Q3985.3 -641.4 3989.1 -645.2Q3993 -649 3998.3 -649H4101.2Q4106.1 -649 4109.8 -645.8Q4113.4 -642.5 4114.1 -637.7L4114.3 -635.5L4120.5 -637.8L4120.5 -637.8L4123.3 -638.9Q4129.3 -641.2 4134.7 -637.9Q4149.2 -629.3 4160 -614.5Q4185.1 -580 4185.1 -520V-512L4192.5 -512V-678.9Q4192.5 -683.9 4195.9 -687.6L4198.8 -690.9L4202.8 -695.7L4206.7 -700.7L4206.7 -700.7L4210.4 -705.8L4214 -711.1L4217.5 -716.5L4217.5 -716.5L4220.8 -722.1L4224.1 -727.8L4227.2 -733.7L4227.2 -733.7L4230.2 -739.7L4233.1 -745.9L4233.1 -745.9L4235.8 -752.2L4238.5 -758.7L4241.1 -765.3L4243.7 -772.1L4246.1 -779L4248.5 -786.1L4250.8 -793.4L4253 -800.9L4255.2 -808.5L4257.4 -816.4L4259.4 -824.4L4261.4 -832.7L4263.4 -841.2V-841.2L4265.1 -850L4261.2 -842.5L4257.6 -835.2L4254 -828.1L4250.5 -821.2L4247 -814.5L4243.5 -808L4240 -801.8L4236.5 -795.8L4233.1 -790.1L4229.6 -784.6L4226.2 -779.4L4222.7 -774.4Q4222.6 -774.2 4222.5 -774.1L4219.2 -769.6Q4219.1 -769.4 4219 -769.3L4215.7 -765Q4215.6 -764.8 4215.5 -764.7L4212.1 -760.6Q4212 -760.5 4211.9 -760.3L4208.6 -756.5Q4208.5 -756.3 4208.3 -756.2L4205 -752.6Q4204.9 -752.4 4204.7 -752.3L4201.4 -748.9Q4201.3 -748.7 4201.1 -748.6L4197.8 -745.4Q4197.7 -745.2 4197.5 -745.1L4194.2 -742.1Q4194 -741.9 4193.8 -741.8L4190.5 -739Q4190.3 -738.8 4190.1 -738.7L4186.8 -736.1Q4186.6 -735.9 4186.4 -735.8L4183 -733.3Q4182.8 -733.2 4182.6 -733.1L4179.2 -730.8Q4179 -730.7 4178.8 -730.5L4175.3 -728.4Q4175.1 -728.3 4174.9 -728.1L4171.4 -726.2Q4171.2 -726 4171 -725.9L4167.4 -724.1Q4167.2 -724 4167 -723.9L4163.3 -722.1Q4163.1 -722 4162.9 -721.9L4159.1 -720.3Q4158.9 -720.2 4158.7 -720.2L4154.9 -718.7Q4154.7 -718.6 4154.5 -718.5L4150.5 -717.1Q4150.3 -717.1 4150.1 -717L4146 -715.7Q4145.8 -715.7 4145.6 -715.6L4141.4 -714.4Q4141.3 -714.4 4141.1 -714.3L4136.7 -713.2Q4136.5 -713.2 4136.4 -713.2L4131.9 -712.2Q4131.7 -712.1 4131.5 -712.1L4126.9 -711.2Q4126.7 -711.2 4126.5 -711.2L4121.7 -710.4Q4121.6 -710.4 4121.4 -710.4L4116.4 -709.7Q4116.3 -709.6 4116.1 -709.6L4110.9 -709L4105 -708.5L4104.9 -708.4Q4101.8 -700 4092.8 -700Z`,`M4370.9 -72.8Q4370.7 -65.7 4369.5 -59.2Q4368.4 -52.8 4362.6 -49.9L4361.1 -49.1L4357.4 -47.2L4353.7 -45.2L4349.9 -43.2L4346.1 -41.1L4342.3 -38.9L4338.5 -36.7L4334.6 -34.4L4330.8 -31.9L4326.9 -29.4L4323 -26.8L4319.2 -24.1L4315.3 -21.2L4311.4 -18.3L4307.4 -15.2L4303.5 -12L4299.6 -8.7L4295.7 -5.3L4291.8 -1.7L4287.8 2L4283.9 5.9L4280 9.9L4276 14.1L4272.1 18.4L4268.2 22.9L4264.2 27.6L4260.3 32.4L4256.4 37.4L4252.5 42.6L4248.5 48L4244.6 53.6L4240.7 59.4L4236.8 65.4L4232.9 71.7L4229 78.1L4225.2 84.9L4221.4 92L4226.6 86.8L4231.5 81.6L4236.4 76.6L4241.2 71.9L4245.9 67.3L4250.6 63L4255.2 58.9L4259.7 55L4264.3 51.3L4268.7 47.8L4273 44.5L4277.4 41.4Q4277.5 41.3 4277.6 41.2L4281.7 38.4Q4281.8 38.4 4281.9 38.3L4285.9 35.7Q4286 35.6 4286.2 35.5L4290.1 33.1Q4290.3 33 4290.4 32.9L4294.3 30.6Q4294.4 30.5 4294.6 30.4L4298.4 28.3Q4298.6 28.2 4298.7 28.2L4302.5 26.2Q4302.7 26.1 4302.8 26L4306.6 24.2Q4306.7 24.1 4306.8 24L4310.6 22.3Q4310.7 22.2 4310.8 22.2L4314.5 20.6Q4314.7 20.5 4314.8 20.4L4318.5 18.9Q4318.6 18.9 4318.7 18.8L4322.4 17.5Q4322.5 17.4 4322.6 17.3L4326.4 16Q4326.5 16 4326.6 15.9L4330.2 14.7L4334 13.6L4337.8 12.5L4341.5 11.5L4345.2 10.6L4349 9.8L4352.6 9L4356.3 8.3L4360 7.6L4363.6 7.1L4367.2 6.5L4370.9 6L4374.5 5.5L4378.1 5.1L4381.8 4.7L4385.4 4.3L4385.4 4.4Q4389.2 0 4395.1 0H4495.5Q4501.4 0 4505.2 4.4L4505.1 4.3L4508.8 4.7L4512.3 5.1L4515.9 5.5L4519.4 5.9L4522.8 6.4L4526.3 6.9L4529.7 7.5L4533.2 8L4536.6 8.7L4540 9.3L4543.3 10L4546.7 10.8L4550.1 11.6L4553.4 12.4L4556.7 13.3L4560.1 14.3L4563.4 15.4L4566.7 16.5L4570.1 17.6L4573.4 18.9L4576.7 20.2L4580.1 21.6L4583.4 23.1L4586.8 24.7L4590.1 26.4L4593.5 28.2L4596.9 30L4600.2 32L4603.6 34.1L4607 36.3L4610.5 38.6L4613.9 41L4617.4 43.5L4620.9 46.2L4624.4 48.9L4627.9 51.8L4631.4 54.9L4635 58L4638.7 61.2L4638.7 61.2L4642.5 64.4L4640.1 59.3L4637.5 54.4L4634.9 49.8L4632.2 45.2L4629.4 40.8L4626.6 36.6L4623.8 32.4L4620.9 28.4L4618.1 24.5L4615.1 20.6L4612.2 16.9L4609.2 13.3L4606.2 9.8L4603.1 6.3L4600 3L4596.9 -0.2L4593.8 -3.4L4590.6 -6.4L4587.4 -9.4L4584.1 -12.3L4580.9 -15.1L4577.6 -17.8L4574.3 -20.5L4570.9 -23.1L4567.6 -25.6L4564.2 -28L4560.8 -30.4L4557.4 -32.7L4553.9 -34.9L4550.5 -37.1L4547 -39.2L4543.5 -41.3L4539.9 -43.3L4536.4 -45.3L4532.9 -47.2L4531.5 -47.9Q4526 -50.9 4524.8 -57Q4523.4 -64.6 4523.4 -73V-335.4Q4523.4 -340.8 4527.2 -344.6Q4528.5 -346 4530.1 -346.9Q4530.1 -346.9 4530 -346.9Q4523.4 -350.7 4523.4 -358.3V-635Q4523.4 -640.4 4527.2 -644.2Q4531 -648 4536.4 -648H4555.9Q4589.2 -648 4613.3 -619Q4637.3 -590 4640.3 -516Q4641 -502 4640.3 -492.5Q4639.5 -483 4638.8 -475Q4635.1 -432 4624 -405Q4612.9 -378 4596.6 -365Q4580.3 -352 4559.6 -352H4547.8L4547.7 -351.9Q4545.8 -348.6 4542.7 -346.9Q4545.7 -345.3 4547.7 -341.8L4547.8 -342Q4558.1 -337 4568.5 -324Q4578.9 -311 4586.3 -275Q4589.2 -262 4591.4 -247.5Q4593.7 -233 4596.3 -217.5Q4598.8 -202 4602.5 -185Q4606.2 -168 4611.4 -150Q4616.6 -132 4624.7 -114Q4647.7 -62 4677.7 -38Q4707.6 -14 4745.4 -7L4747 -6.7Q4751.2 -5.9 4754.1 -2.9L4756.1 -0.8L4764.7 8L4773.4 16.6L4782.2 25L4791.2 33.1L4800.2 40.9L4800.2 40.9L4809.3 48.5L4809.3 48.5L4818.5 55.8L4827.8 62.8L4837.2 69.5L4846.7 75.8L4856.2 81.8L4865.9 87.5L4875.6 92.7L4875.6 92.7L4885.5 97.6L4895.4 102L4905.4 106L4915.4 109.6L4925.6 112.7L4935.8 115.4L4946 117.6L4956.3 119.2L4966.7 120.4L4977 121.1L4987.5 121.2L4997.9 120.8L5008.4 119.8L5018.9 118.3L5029.4 116.2L5040 113.6L5050.5 110.4L5061.1 106.6L5071.6 102.1L5082.2 97.1L5092.8 91.5L5092.8 91.5L5103.3 85.1L5113.8 78.1L5124.2 70L5112.6 73.3L5101.4 76.3Q5101.2 76.3 5101 76.4L5090.4 78.8Q5090.1 78.9 5089.8 79L5079.5 80.9Q5079.2 80.9 5079 81L5068.9 82.4Q5068.6 82.4 5068.3 82.5L5058.5 83.3Q5058.2 83.4 5057.8 83.4L5048.3 83.8Q5047.9 83.8 5047.6 83.8L5038.2 83.7Q5037.9 83.7 5037.6 83.7L5028.4 83.1Q5028.1 83.1 5027.7 83L5018.8 82Q5018.4 82 5018.1 81.9L5009.3 80.5Q5009 80.4 5008.7 80.4L5000.1 78.5Q4999.7 78.4 4999.4 78.4L4991 76.1Q4990.7 76 4990.4 75.9L4982.1 73.2Q4981.8 73.1 4981.5 73L4973.3 70Q4973 69.9 4972.8 69.8L4964.7 66.3Q4964.4 66.2 4964.2 66.1L4956.3 62.3Q4956 62.2 4955.8 62L4948 57.9Q4947.7 57.8 4947.5 57.6L4939.8 53.1Q4939.6 53 4939.4 52.9L4931.8 48Q4931.6 47.9 4931.4 47.8L4923.9 42.6Q4923.7 42.5 4923.5 42.3L4916.1 36.8Q4916 36.7 4915.8 36.6L4908.5 30.7Q4908.3 30.6 4908.2 30.5L4900.9 24.4Q4900.8 24.2 4900.6 24.1L4899 22.7Q4895 19.1 4894.7 13.7Q4894.4 8.3 4898 4.3Q4901.9 0 4907.7 0L4920 -0V-0V-10Q4902.2 -11 4889.3 -17Q4876.3 -23 4863.8 -39Q4851.2 -55 4834.2 -86Q4823.8 -105 4813.4 -127Q4803.1 -149 4793.8 -169.5Q4784.6 -190 4778.7 -204Q4772.9 -217.5 4771.3 -220.8Q4771.3 -221 4771.2 -221.2Q4757.9 -251.1 4735 -280Q4722.1 -296.3 4706.8 -307.1Q4702.4 -310.3 4701.5 -315.6Q4700.6 -320.9 4703.7 -325.3Q4705.8 -328.3 4709.3 -329.7Q4735.9 -340.9 4753.1 -361.5Q4778.7 -392 4789 -432.5Q4796.3 -461 4798.5 -488.2Q4798.9 -493.8 4803.3 -497.3Q4827.2 -516.6 4861.5 -520Q4828.1 -516.7 4804.6 -530.3Q4798.7 -533.6 4798.1 -540.4Q4794.7 -578.8 4781.6 -606Q4763.9 -643 4735 -663.5Q4706.1 -684 4671.4 -692Q4636.6 -700 4603.3 -700H4395.1Q4389.2 -700 4385.3 -704.4L4385.4 -704.3L4385.4 -704.3L4381.7 -704.7L4378.1 -705.1L4374.5 -705.5L4370.9 -706L4367.2 -706.5L4363.6 -707.1L4360 -707.6L4356.3 -708.3L4352.6 -709L4348.9 -709.8L4345.2 -710.6L4341.5 -711.5L4337.8 -712.5L4334 -713.6L4330.2 -714.8L4326.3 -716L4322.6 -717.4L4318.7 -718.8Q4318.6 -718.9 4318.5 -718.9L4314.8 -720.4Q4314.7 -720.5 4314.5 -720.6L4310.8 -722.2Q4310.7 -722.2 4310.6 -722.3L4306.8 -724Q4306.7 -724.1 4306.6 -724.2L4302.8 -726Q4302.7 -726.1 4302.5 -726.2L4298.7 -728.2Q4298.6 -728.2 4298.4 -728.3L4294.6 -730.4Q4294.4 -730.5 4294.3 -730.6L4290.4 -732.9Q4290.3 -733 4290.1 -733.1L4286.2 -735.5Q4286 -735.6 4285.9 -735.7L4281.9 -738.3Q4281.8 -738.4 4281.7 -738.4L4277.6 -741.2Q4277.5 -741.3 4277.4 -741.4L4273.2 -744.4Q4273.1 -744.4 4273 -744.5L4268.7 -747.8Q4268.6 -747.9 4268.5 -747.9L4264.2 -751.3L4259.7 -755L4255.2 -758.9L4250.6 -763L4245.9 -767.3L4241.2 -771.9L4236.4 -776.6L4231.5 -781.6L4226.6 -786.8L4221.4 -792L4225.2 -784.9L4229 -778.1L4232.9 -771.7L4236.8 -765.4L4240.7 -759.4L4244.6 -753.6L4248.5 -748L4252.5 -742.6L4256.4 -737.4L4260.3 -732.4L4264.2 -727.6L4268.2 -722.9L4272.1 -718.4L4276 -714.1L4280 -709.9L4283.9 -705.9L4287.8 -702L4291.8 -698.3L4295.7 -694.7L4299.6 -691.3L4303.5 -688L4307.4 -684.8L4311.4 -681.7L4315.3 -678.8L4319.2 -675.9L4323.1 -673.2L4326.9 -670.6L4330.8 -668.1L4334.7 -665.6L4338.5 -663.3L4342.3 -661.1L4346.1 -658.9L4349.9 -656.8L4353.7 -654.7L4357.4 -652.8L4361.1 -650.9L4362.6 -650.1Q4368.4 -647.2 4369.5 -640.8Q4370.7 -634.3 4370.9 -627.2Q4370.9 -627 4370.9 -626.8V-389.2Q4370.9 -385.2 4368.7 -381.9Q4346.9 -350 4310.2 -350Q4346.9 -350 4368.7 -318.1Q4370.9 -314.8 4370.9 -310.8V-73.2Q4370.9 -73 4370.9 -72.8Z`],ring:`M3416.7 -511.8 3412.9 -526.4 3408.7 -540.9 3404.3 -555.3 3399.5 -569.6 3394.4 -583.8 3388.9 -597.9 3383.2 -611.8 3377.1 -625.7 3370.8 -639.3 3364.1 -652.9 3357.1 -666.2 3349.8 -679.4 3342.3 -692.5 3334.4 -705.3 3326.2 -718 3317.8 -730.5 3309.1 -742.8 3300.1 -754.9 3290.8 -766.8 3281.3 -778.5 3271.5 -790 3261.5 -801.3 3251.2 -812.3 3240.6 -823.1 3229.8 -833.6 3218.8 -843.9 3207.6 -853.9 3196.1 -863.7 3184.4 -873.3 3172.5 -882.5 3160.4 -891.5 3148.1 -900.2 3135.6 -908.7 3122.9 -916.8 3110 -924.7 3097 -932.3 3083.8 -939.5 3070.4 -946.5 3056.9 -953.2 3043.2 -959.6 3029.4 -965.6 3015.5 -971.4 3001.4 -976.8 2987.2 -981.9 2972.9 -986.7 2958.5 -991.2 2944 -995.3 2929.4 -999.1 2915.4 -942.9 2928.7 -939.4 2941.9 -935.6 2955.1 -931.5 2968.2 -927.1 2981.1 -922.5 2994 -917.5 3006.7 -912.3 3019.3 -906.7 3031.8 -900.9 3044.2 -894.8 3056.4 -888.4 3068.4 -881.8 3080.3 -874.9 3092.1 -867.7 3103.7 -860.2 3115.1 -852.5 3126.3 -844.6 3137.4 -836.4 3148.3 -827.9 3158.9 -819.2 3169.4 -810.3 3179.7 -801.1 3189.8 -791.7 3199.6 -782 3209.2 -772.2 3218.6 -762.1 3227.8 -751.9 3236.8 -741.4 3245.5 -730.7 3253.9 -719.8 3262.1 -708.8 3270.1 -697.5 3277.8 -686.1 3285.2 -674.5 3292.4 -662.8 3299.3 -650.9 3306 -638.8 3312.4 -626.6 3318.5 -614.2 3324.3 -601.8 3329.8 -589.1 3335.1 -576.4 3340 -563.6 3344.7 -550.6 3349.1 -537.5 3353.1 -524.4 3356.9 -511.1 3360.4 -497.8ZM2605.7 -999.1 2591.1 -995.3 2576.6 -991.2 2562.2 -986.7 2547.9 -981.9 2533.7 -976.8 2519.7 -971.4 2505.7 -965.6 2491.9 -959.6 2478.2 -953.2 2464.7 -946.5 2451.3 -939.5 2438.1 -932.3 2425.1 -924.7 2412.2 -916.8 2399.5 -908.7 2387 -900.2 2374.7 -891.5 2362.6 -882.5 2350.7 -873.3 2339 -863.7 2327.6 -853.9 2316.3 -843.9 2305.3 -833.6 2294.5 -823.1 2284 -812.3 2273.7 -801.3 2263.6 -790 2253.8 -778.5 2244.3 -766.8 2235 -754.9 2226 -742.8 2217.3 -730.5 2208.9 -718 2200.7 -705.3 2192.9 -692.5 2185.3 -679.4 2178 -666.2 2171 -652.9 2164.4 -639.3 2158 -625.7 2151.9 -611.8 2146.2 -597.9 2140.8 -583.8 2135.6 -569.6 2130.9 -555.3 2126.4 -540.9 2122.2 -526.4 2118.4 -511.8 2174.7 -497.8 2178.2 -511.1 2182 -524.4 2186.1 -537.5 2190.4 -550.6 2195.1 -563.6 2200.1 -576.4 2205.3 -589.1 2210.8 -601.8 2216.7 -614.2 2222.8 -626.6 2229.1 -638.8 2235.8 -650.9 2242.7 -662.8 2249.9 -674.5 2257.3 -686.1 2265 -697.5 2273 -708.8 2281.2 -719.8 2289.7 -730.7 2298.4 -741.4 2307.3 -751.9 2316.5 -762.1 2325.9 -772.2 2335.5 -782 2345.4 -791.7 2355.4 -801.1 2365.7 -810.3 2376.2 -819.2 2386.9 -827.9 2397.7 -836.4 2408.8 -844.6 2420 -852.5 2431.4 -860.2 2443 -867.7 2454.8 -874.9 2466.7 -881.8 2478.8 -888.4 2491 -894.8 2503.3 -900.9 2515.8 -906.7 2528.4 -912.3 2541.2 -917.5 2554 -922.5 2567 -927.1 2580 -931.5 2593.2 -935.6 2606.4 -939.4 2619.7 -942.9ZM2929.4 299.1 2944 295.3 2958.5 291.2 2972.9 286.7 2987.2 281.9 3001.4 276.8 3015.5 271.4 3029.4 265.6 3043.2 259.6 3056.9 253.2 3070.4 246.5 3083.8 239.5 3097 232.3 3110 224.7 3122.9 216.8 3135.6 208.7 3148.1 200.2 3160.4 191.5 3172.5 182.5 3184.4 173.3 3196.1 163.7 3207.6 153.9 3218.8 143.9 3229.8 133.6 3240.6 123.1 3251.2 112.3 3261.5 101.3 3271.5 90 3281.3 78.5 3290.8 66.8 3300.1 54.9 3309.1 42.8 3317.8 30.5 3326.2 18 3334.4 5.3 3342.3 -7.5 3349.8 -20.6 3357.1 -33.8 3364.1 -47.1 3370.8 -60.7 3377.1 -74.3 3383.2 -88.2 3388.9 -102.1 3394.4 -116.2 3399.5 -130.4 3404.3 -144.7 3408.7 -159.1 3412.9 -173.6 3416.7 -188.2 3360.4 -202.2 3356.9 -188.9 3353.1 -175.6 3349.1 -162.5 3344.7 -149.4 3340 -136.4 3335.1 -123.6 3329.8 -110.9 3324.3 -98.2 3318.5 -85.8 3312.4 -73.4 3306 -61.2 3299.3 -49.1 3292.4 -37.2 3285.2 -25.5 3277.8 -13.9 3270.1 -2.5 3262.1 8.8 3253.9 19.8 3245.5 30.7 3236.8 41.4 3227.8 51.9 3218.6 62.1 3209.2 72.2 3199.6 82 3189.8 91.7 3179.7 101.1 3169.4 110.3 3158.9 119.2 3148.3 127.9 3137.4 136.4 3126.3 144.6 3115.1 152.5 3103.7 160.2 3092.1 167.7 3080.3 174.9 3068.4 181.8 3056.4 188.4 3044.2 194.8 3031.8 200.9 3019.3 206.7 3006.7 212.3 2994 217.5 2981.1 222.5 2968.2 227.1 2955.1 231.5 2941.9 235.6 2928.7 239.4 2915.4 242.9ZM2118.4 -188.2 2122.2 -173.6 2126.4 -159.1 2130.9 -144.7 2135.6 -130.4 2140.8 -116.2 2146.2 -102.1 2151.9 -88.2 2158 -74.3 2164.4 -60.7 2171 -47.1 2178 -33.8 2185.3 -20.6 2192.9 -7.5 2200.7 5.3 2208.9 18 2217.3 30.5 2226 42.8 2235 54.9 2244.3 66.8 2253.8 78.5 2263.6 90 2273.7 101.3 2284 112.3 2294.5 123.1 2305.3 133.6 2316.3 143.9 2327.6 153.9 2339 163.7 2350.7 173.3 2362.6 182.5 2374.7 191.5 2387 200.2 2399.5 208.7 2412.2 216.8 2425.1 224.7 2438.1 232.3 2451.3 239.5 2464.7 246.5 2478.2 253.2 2491.9 259.6 2505.7 265.6 2519.7 271.4 2533.7 276.8 2547.9 281.9 2562.2 286.7 2576.6 291.2 2591.1 295.3 2605.7 299.1 2619.7 242.9 2606.4 239.4 2593.2 235.6 2580 231.5 2567 227.1 2554 222.5 2541.2 217.5 2528.4 212.3 2515.8 206.7 2503.3 200.9 2491 194.8 2478.8 188.4 2466.7 181.8 2454.8 174.9 2443 167.7 2431.4 160.2 2420 152.5 2408.8 144.6 2397.7 136.4 2386.9 127.9 2376.2 119.2 2365.7 110.3 2355.4 101.1 2345.4 91.7 2335.5 82 2325.9 72.2 2316.5 62.1 2307.3 51.9 2298.4 41.4 2289.7 30.7 2281.2 19.8 2273 8.8 2265 -2.5 2257.3 -13.9 2249.9 -25.5 2242.7 -37.2 2235.8 -49.1 2229.1 -61.2 2222.8 -73.4 2216.7 -85.8 2210.8 -98.2 2205.3 -110.9 2200.1 -123.6 2195.1 -136.4 2190.4 -149.4 2186.1 -162.5 2182 -175.6 2178.2 -188.9 2174.7 -202.2ZM2292.7 -128.5 2303.7 -106.4 2315.7 -84.7 2328.7 -63.7 2342.7 -43.2 2357.7 -23.5 2373.6 -4.5 2390.4 13.7 2408 31.1 2426.4 47.7 2445.6 63.4 2465.4 78.1 2486 91.9 2507.2 104.7 2529 116.5 2551.3 127.3 2574.1 137 2597.3 145.6 2620.9 153.1 2644.9 159.4 2669.1 164.7 2693.5 168.7 2718.1 171.7 2742.8 173.4 2767.6 174 2792.3 173.4 2817 171.7 2841.6 168.7 2866 164.7 2890.3 159.4 2914.2 153.1 2937.8 145.6 2961 137 2983.8 127.3 3006.1 116.5 3027.9 104.7 3049.1 91.9 3069.7 78.1 3089.6 63.4 3108.7 47.7 3127.2 31.1 3144.8 13.7 3161.5 -4.5 3177.4 -23.5 3192.4 -43.2 3206.4 -63.7 3219.4 -84.7 3231.5 -106.4 3242.5 -128.5 3220.7 -138.7 3210.2 -117.5 3198.7 -96.9 3186.3 -76.8 3172.9 -57.3 3158.6 -38.5 3143.5 -20.3 3127.5 -2.9 3110.7 13.7 3093.1 29.5 3074.8 44.5 3055.8 58.5 3036.2 71.7 3016 83.9 2995.2 95.2 2973.9 105.4 2952.2 114.7 2930 122.9 2907.5 130 2884.6 136.1 2861.5 141.1 2838.2 145 2814.8 147.8 2791.2 149.4 2767.6 150 2743.9 149.4 2720.4 147.8 2696.9 145 2673.6 141.1 2650.5 136.1 2627.6 130 2605.1 122.9 2583 114.7 2561.2 105.4 2539.9 95.2 2519.1 83.9 2498.9 71.7 2479.3 58.5 2460.3 44.5 2442 29.5 2424.4 13.7 2407.6 -2.9 2391.6 -20.3 2376.5 -38.5 2362.2 -57.3 2348.8 -76.8 2336.4 -96.9 2324.9 -117.5 2314.4 -138.7ZM3242.5 -571.5 3231.5 -593.6 3219.4 -615.3 3206.4 -636.3 3192.4 -656.8 3177.4 -676.5 3161.5 -695.5 3144.8 -713.7 3127.2 -731.1 3108.7 -747.7 3089.6 -763.4 3069.7 -778.1 3049.1 -791.9 3027.9 -804.7 3006.1 -816.5 2983.8 -827.3 2961 -837 2937.8 -845.6 2914.2 -853.1 2890.3 -859.4 2866 -864.7 2841.6 -868.7 2817 -871.7 2792.3 -873.4 2767.6 -874 2742.8 -873.4 2718.1 -871.7 2693.5 -868.7 2669.1 -864.7 2644.9 -859.4 2620.9 -853.1 2597.3 -845.6 2574.1 -837 2551.3 -827.3 2529 -816.5 2507.2 -804.7 2486 -791.9 2465.4 -778.1 2445.6 -763.4 2426.4 -747.7 2408 -731.1 2390.4 -713.7 2373.6 -695.5 2357.7 -676.5 2342.7 -656.8 2328.7 -636.3 2315.7 -615.3 2303.7 -593.6 2292.7 -571.5 2314.4 -561.3 2324.9 -582.5 2336.4 -603.1 2348.8 -623.2 2362.2 -642.7 2376.5 -661.5 2391.6 -679.7 2407.6 -697.1 2424.4 -713.7 2442 -729.5 2460.3 -744.5 2479.3 -758.5 2498.9 -771.7 2519.1 -783.9 2539.9 -795.2 2561.2 -805.4 2583 -814.7 2605.1 -822.9 2627.6 -830 2650.5 -836.1 2673.6 -841.1 2696.9 -845 2720.4 -847.8 2743.9 -849.4 2767.6 -850 2791.2 -849.4 2814.8 -847.8 2838.2 -845 2861.5 -841.1 2884.6 -836.1 2907.5 -830 2930 -822.9 2952.2 -814.7 2973.9 -805.4 2995.2 -795.2 3016 -783.9 3036.2 -771.7 3055.8 -758.5 3074.8 -744.5 3093.1 -729.5 3110.7 -713.7 3127.5 -697.1 3143.5 -679.7 3158.6 -661.5 3172.9 -642.7 3186.3 -623.2 3198.7 -603.1 3210.2 -582.5 3220.7 -561.3ZM2789.6 200.4H2745.6L2760.6 418H2774.6ZM2217.2 -328V-372L1999.6 -357V-343ZM3318 -372V-328L3535.6 -343V-357ZM2745.6 -900.4H2789.6L2774.6 -1118H2760.6Z`,cut:`M4300.1 -1130.9 4227.3 -1087.4 4153.7 -1045 4079.7 -1002.9 4005.3 -960.8 3930.7 -918.8 3855.8 -876.9 3780.7 -835 3705.4 -793.1 3629.9 -751.2 3554.2 -709.4 3478.4 -667.6 3402.4 -625.9 3326.3 -584.1 3250 -542.4 3173.7 -500.7 3097.3 -459.1 3020.8 -417.5 2944.3 -376 2867.8 -334.6 2791.2 -293.2 2712.6 -255.7 2634.1 -218.2 2555.6 -180.9 2477.1 -143.6 2398.6 -106.5 2320.3 -69.4 2242 -32.5 2163.7 4.3 2085.6 41 2007.6 77.5 1929.7 113.9 1851.9 150.1 1774.3 186.1 1696.8 221.9 1619.5 257.5 1542.3 292.9 1465.3 328.1 1388.5 362.9 1311.8 397.3 1235 430.9 1308.2 390 1382 349.7 1456.1 309.5 1530.5 269.2 1605.2 228.9 1680.1 188.5 1755.2 148 1830.5 107.4 1906 66.7 1981.7 25.9 2057.5 -14.9 2133.4 -55.9 2209.5 -96.9 2285.6 -138 2361.9 -179.1 2438.2 -220.4 2514.6 -261.7 2591 -303 2667.5 -344.4 2744 -385.8 2822.4 -423.5 2900.8 -461.2 2979.3 -498.8 3057.7 -536.6 3136 -574.3 3214.3 -612 3292.6 -649.6 3370.7 -687.3 3448.8 -724.9 3526.8 -762.5 3604.7 -800 3682.4 -837.5 3760.1 -874.8 3837.6 -912.1 3914.9 -949.3 3992.1 -986.3 4069.1 -1023.1 4146.1 -1059.6 4222.9 -1095.8 4300.1 -1130.9Z`,core:`M4300.1 -1130.9 4225.5 -1090.8 4150.6 -1050.9 4075.4 -1011 4000 -971.1 3924.3 -931.1 3848.5 -891.1 3772.4 -851.1 3696.1 -811 3619.7 -770.9 3543.1 -730.9 3466.4 -690.8 3389.6 -650.7 3312.7 -610.6 3235.6 -570.5 3158.5 -530.4 3081.3 -490.4 3004.1 -450.4 2926.8 -410.4 2849.4 -370.5 2772.1 -330.6 2694.4 -291.5 2616.7 -252.5 2539 -213.5 2461.4 -174.6 2383.8 -135.8 2306.3 -97.1 2228.8 -58.5 2151.5 -20 2074.2 18.4 1997.1 56.7 1920.1 94.8 1843.3 132.8 1766.6 170.7 1690 208.4 1613.7 246 1537.5 283.4 1461.6 320.6 1385.9 357.6 1310.4 394.4 1235 430.9 1309.7 393 1384.6 355.1 1459.8 317 1535.3 278.8 1610.9 240.5 1686.8 202 1762.9 163.4 1839.1 124.6 1915.6 85.7 1992.1 46.8 2068.8 7.6 2145.6 -31.6 2222.6 -70.9 2299.6 -110.3 2376.7 -149.8 2453.9 -189.4 2531.1 -229 2608.4 -268.8 2685.7 -308.6 2763 -348.4 2840.7 -387.6 2918.4 -426.8 2996.1 -466 3073.7 -505.3 3151.2 -544.6 3228.8 -583.9 3306.2 -623.2 3383.5 -662.5 3460.8 -701.8 3537.9 -741.1 3614.9 -780.3 3691.7 -819.6 3768.4 -858.7 3844.9 -897.9 3921.3 -937 3997.4 -976 4073.4 -1014.9 4149.2 -1053.7 4224.7 -1092.4 4300.1 -1130.9Z`,shards:`M2767.6 -779Q2777.5 -362.9 3097.6 -350Q2777.5 -337.1 2767.6 79Q2757.7 -337.1 2437.6 -350Q2757.7 -362.9 2767.6 -779ZM3173 -462.8Q3295.8 -462.3 3471.8 -499.7Q3295.8 -462.3 3183.8 -411.9ZM2946.9 -686Q3013.4 -743.5 3080.2 -850.3Q3013.4 -743.5 2991 -658.5ZM2638.3 -760.9Q2638.4 -868.1 2600.6 -1019.5Q2638.4 -868.1 2688.8 -773.5ZM2402.2 -514.8Q2333.2 -581 2211.3 -645.8Q2333.2 -581 2426.6 -560.7ZM2371 -209.2Q2240.8 -199 2056.2 -146Q2240.8 -199 2356.7 -259.2ZM2588.2 -14Q2519.6 46.9 2449.6 158.8Q2519.6 46.9 2544.1 -41.5ZM2918.1 53.6Q2922.5 156.8 2966.4 300.3Q2922.5 156.8 2868.4 68.8ZM3132.9 -185.2Q3205.5 -117.1 3332.6 -49.5Q3205.5 -117.1 3108.5 -139.3Z`,box:[-255,-1201,5449,1702],motion:{angle:27,center:[55.47,50],tip:[83.6,4.12]}},m6=[`#ffffff`,`#cfe6fb`,`#8fb4dc`,`#f2fbff`,`#9dc0e6`],h6=[`#fffbe6`,`#ffdf8a`,`#d69a2e`,`#fff0b4`,`#c98a2c`],g6=`#04133f`,_6=e=>e.map((e,t)=>`<stop offset="${[0,.34,.5,.54,1][t]}" stop-color="${e}"/>`).join(``),v6=`<filter id="t-bevel" x="-5%" y="-20%" width="110%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feDiffuseLighting in="b" surfaceScale="22" diffuseConstant="1.12" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.06" result="l"/><feSpecularLighting in="b" surfaceScale="22" specularConstant=".7" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting><feComposite in="l" in2="s" operator="arithmetic" k2="1" k3=".75" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>`;function y6(){let e=s6.map((e,t)=>`<path d="${e}" fill="${g6}" stroke="${g6}" stroke-width="58" stroke-linejoin="round"/><g filter="url(#t-bevel)"><path d="${e}" fill="url(#t-${t<3?`gold`:`steel`})"/></g>`).join(``),t=(e,t)=>`<path d="${e}" fill="${g6}" stroke="${g6}" stroke-width="40" stroke-linejoin="round"/><path d="${e}" fill="url(#${t})"/>`,n=(e,t)=>`<svg class="t-layer t-${e}" viewBox="${p6.join(` `)}" aria-hidden="true">${t}</svg>`,r=`gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-800" y2="80"`,i=`<defs><linearGradient id="t-steel" ${r}>${_6(m6)}</linearGradient><linearGradient id="t-gold" ${r}>${_6(h6)}</linearGradient><linearGradient id="t-ring" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9f6ff"/><stop offset="1" stop-color="#4fb4f2"/></linearGradient><linearGradient id="t-cut" x1="1" x2="0"><stop offset="0" stop-color="#ff7a5c"/><stop offset=".5" stop-color="#ff2440"/><stop offset="1" stop-color="#ff1638"/></linearGradient>${v6}</defs>`,{angle:a,center:o,tip:s}=f6;return`<span class="title-art" role="img" aria-label="SSS Aimer" style="aspect-ratio:${p6[2]} / ${p6[3]};--angle:${a}deg;--center:${o[0]}% ${o[1]}%;--tip:${s[0]}% ${s[1]}%">`+n(`back-ring`,t(c6,`t-ring`))+n(`back-cut`,`${t(l6,`t-cut`)}<path d="${u6}" fill="#ffc2b0"/>`)+n(`word`,i+e)+n(`white`,`<path d="${s6.join(``)}" fill="#fff"/>`)+n(`front`,`<path d="${l6}" fill="#ff3048" stroke="#ff3048" stroke-width="46" stroke-linejoin="round"/><path d="${l6}" fill="#fff"/>`)+n(`shards`,`<path d="${d6}" fill="#fff"/>`)+`</span>`}var b6=[`tutorial`,`settings`,`whatsnew`,`howto`,`pause`,`survey`];function x6(){let e=()=>{let t=[...document.querySelectorAll(`.overlay:not(.hidden)`)].map(e=>e.id);t.join()===`menu`&&function(e){e.classList.remove(`title-play`),e.offsetWidth,e.classList.add(`title-play`),e.addEventListener(`animationend`,function t(n){n.animationName===`t-land`&&(e.classList.remove(`title-play`),e.removeEventListener(`animationend`,t))})}(document.querySelector(`#menu .title-art`)),t.length<2&&document.removeEventListener(`click`,e)};document.addEventListener(`click`,e),e()}function S6(e,t,n,r=a4.defaultGradeTimes,i=a4){let a=(e,t,n)=>({weight:e,passed:t.filter(Boolean).length,of:t.length,full:n});return[a(i.weights.time,r.map(t=>e<=t),Math.min(...r)),a(i.weights.accuracy,i.accuracyCutoffs.map(e=>t>=e),Math.max(...i.accuracyCutoffs)),a(i.weights.hits,i.hitsCutoffs.map(e=>n<=e),Math.min(...i.hitsCutoffs))]}function C6(e,t,n,r=a4.defaultGradeTimes,i=a4){let a=S6(e,t,n,r,i),o=a.reduce((e,t)=>e+t.weight,0);return o>0?a.reduce((e,t)=>e+(t.of?t.weight*t.passed/t.of:0),0)/o:0}function w6(e,t=a4){let n=Object.entries(t.letterCutoffs).sort((e,t)=>t[1]-e[1]);for(let[t,r]of n)if(e>=r-1e-9)return t;return`E`}function T6(e,t,n,r,i=a4.defaultGradeTimes,a=a4){return e===`lost`?`F`:w6(C6(t,n,r,i,a),a)}function E6(e){let t=e.stats,n=e.outcome===`won`?`won`:e.outcome===`lost`?`lost`:`quit`,r=t.shots?t.hits/t.shots:0;return{outcome:n,timeSec:e.fightTime,accuracy:r,avgDistFromCentre:t.hits?t.distSum/t.hits:0,hitsTaken:t.hitsTaken,finishers:t.finishers,stuns:t.stuns,avgChainSec:t.chainTimes.length?t.chainTimes.reduce((e,t)=>e+t,0)/t.chainTimes.length:0,expiries:t.expiries,misses:t.misses,grade:n===`won`?T6(n,e.fightTime,r,t.hitsTaken,e.knobs.gradeTimes):`F`,score:n===`won`?C6(e.fightTime,r,t.hitsTaken,e.knobs.gradeTimes):0,timeOnTarget:e.tracking?t.trackSec?t.onTargetSec/t.trackSec:0:void 0,rank:e.knobs.rank,pushSec:t.pushSec,mobHpLeft:e.knobs.mobHp>0?Math.max(0,e.mobHp)/e.knobs.mobHp:0,phase:e.phase+1,hpLeft:e.playerHp}}var eb={version:28,date:`2026-12-22`,dataHash:`f4f7bce0`}.version,tb=`b${eb}`,nb=[{build:34,date:`Dec 23`,summary:[`New text font, easier to read and closer to a game system window.`],details:[]},{build:33,date:`Dec 23`,summary:[`All big numbers (damage, total, combo, countdown) share one smooth, rounded dark edge.`],details:[]},{build:32,date:`Dec 22`,summary:[`Damage numbers on monsters have a clean dark edge, with no more broken bits around the digits.`],details:[]},{build:31,date:`Dec 22`,summary:[`Damage numbers on monsters use the new blade-style numbers.`,`Every text in fights now uses the same font as the menus.`],details:[]},{build:30,date:`Dec 22`,summary:[`Clearer results screen, the same for every kind of battle.`,`After a gate, your rank and stats now count every room, not just the last one.`],details:[]},{build:29,date:`Dec 22`,summary:[`New look for every menu and the results screen.`,`New title and rank letters.`,`The feedback window has a Close button, and keeps your answers for next time.`],details:[]},{build:28,date:`Dec 22`,summary:[`Ore Crawlers: now four crawlers, each moving its own way. Two weak points at a time, and the next one always shows up on a different crawler, so you have to look for it.`],details:[]},{build:27,date:`Dec 22`,summary:[`Monsters glow a softer, darker red before they attack, so red weak points stand out better.`],details:[]},{build:26,date:`Dec 22`,summary:[`The Goblin Scout has a brand new look and a new club attack.`,`His weak points moved to fit his new body, and they are a little smaller.`,`The Goblin Sneak uses the same new look for now.`],details:[]},{build:25,date:`Dec 22`,summary:[`New blade-style numbers for the damage total, combo and the 3, 2, 1, HUNT! countdown.`,`The damage total and combo moved to the left side, just above the middle.`],details:[]},{build:24,date:`Dec 22`,summary:[`Much bigger damage total and combo numbers in fights.`,`Bigger boss health bar.`],details:[]},{build:23,date:`Dec 22`,summary:[`Clicks during the 3-2-1 countdown no longer count as misses.`,`The main menu fits without scrolling.`],details:[]},{build:22,date:`Dec 22`,summary:[`New gate: the Old Mine, with four new monsters and an elite boss.`,`Quick Hunt gets the new monsters plus three new variants, so hunts vary more.`],details:[`Dire Wolf Pack: long flicks across the whole screen.`,`Shaft Bats: points blink from bat to bat, so react fast.`,`Ore Crawlers: two crawlers moving opposite ways; switch your tracking between them.`,`Deep Warden (elite boss): wide, blinking points first; then its armor cracks and you track its glowing core.`,`Variants: Goblin Sneak (smaller, quicker points), Skeleton Veteran (wider strafes, bigger points), Storm Harpy (smoother, smaller points).`]},{build:21,date:`Dec 22`,summary:[`The menu now keeps Quick Hunt and the Daily Gate apart from the gates you pick a difficulty for.`],details:[`Easy, Medium and Hard now sit with the gates they apply to.`,`Quick Hunt sets its own level, and the Daily Gate is always Medium, so it is the same for everyone.`]},{build:20,date:`Dec 22`,summary:[`Quick Hunt now adapts to you: a strong clear takes it up a level, a loss brings it down one.`,`New Daily Gate: the same monsters for every player, a new gate every day.`],details:[`The Quick Hunt card shows your level. Lower makes it one level easier, Lock keeps it where it is.`,`Each weapon has its own Quick Hunt level. Your first hunt starts at the difficulty you picked.`,`Your best time on the Daily Gate is saved for that day.`,`The settings button is now a gear.`]},{build:19,date:`Dec 22`,summary:[`Settings and this What's new window now fit on any screen size.`],details:[`Settings uses the full width, and long update notes scroll inside the window with the button always in view.`]},{build:18,date:`Dec 22`,summary:[`All six weapons rebalanced: an equally good player now clears a gate in about the same time with any of them.`,`A notice tells you when a new version is out, with a one-click refresh.`],details:[`Sword hits harder. Greatsword targets are a bit bigger. Katana and Dual Scythes finishers hit harder. Rapier finishers hit a little less.`,`Holding on tracking targets now follows one rule: each weapon has its own hold time, and some monsters break faster.`,`Dual Scythes targets are a bit bigger.`]},{build:17,date:`Dec 22`,summary:[`Quick Hunt: one click, about a minute of aiming, different monsters every time.`,`Personal bests for every gate, weapon and difficulty.`,`Standout runs get a comment, judged against your own usual range.`,`The Sickle Pair is now called the Dual Scythes.`],details:[`Quick Hunt mixes three clicking and tracking monsters, then a boss.`,`Your best time shows on each gate for the weapon and difficulty you picked. Beat it for a "New personal best".`,`When a clear is one of your fastest or most accurate, the results screen tells you, even if it is only a little better than usual.`,`Bests are saved on this device.`]},{build:16,date:`Dec 22`,summary:[`Sounds for every weapon, rising combo sounds, finishers, misses and kills.`,`Your grade now counts up and gets stamped on the results screen.`,`Bosses get a proper entrance through a double door.`,`Your settings and name carry over to new versions.`],details:[`Each weapon has its own hit sound, and your combo sound rises as the chain grows.`,`New sounds for misses, finishers, kills, the boss door and the boss waking up. Volume is in Settings.`,`Results: points count up, the letter climbs, then the final grade is stamped. S gets a special stamp.`,`Boss rooms: walk up to the door, push it open, and the boss gets ready before the fight starts.`,`New versions keep your name, aim settings and saved runs. You only get a settings check if an aim setting changes.`,`This "What's new" window shows what changed since you last played.`]},{build:15,date:`Dec 22`,summary:[`Difficulty: Easy, Medium and Hard.`,`Every weapon staggers the monster its own way.`,`Training dummy to try any weapon.`],details:[`Pick Easy, Medium or Hard on the menu, or use Change difficulty after a fight.`,`Grades now come from clear time, accuracy and hits taken. A loss shows how far you got.`,`Weapon icons, a 3-2-1 countdown, floating health bars and new boss phase 2 looks.`,`Play data is sent automatically on the website. You can turn it off in Settings.`]}],rb=x2.quickHunt;function ib(e=Math.random){let t=[...rb.pool],n=[];for(let r=0;r<rb.rooms&&t.length;r++)n.push(t.splice(Math.floor(e()*t.length)%t.length,1)[0]);return n.push(rb.bosses[Math.floor(e()*rb.bosses.length)%rb.bosses.length]),n}function ab(e=new Date){return e.toISOString().slice(0,10)}function ob(e){let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);let n=t>>>0;return ib(()=>{n=n+0x6d2b79f5>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296})}var sb=`sss.history`;function cb(e,t,n,r){return`${e}:${t}|${n}|${r}`}function lb(){try{let e=localStorage.getItem(sb);return e?JSON.parse(e):{}}catch{return{}}}function ub(e,t){return e.length?e.filter(t).length/e.length:0}function db(e,t){if(e.length<5)return[];let n=[],r=e.map(e=>e.t),i=e.length;t.t<Math.min(...r)?n.push(`Your fastest clear in your last ${i} tries.`):ub(r,e=>e>t.t)>=.9&&n.push(`Faster than ${Math.round(ub(r,e=>e>t.t)*100)}% of your last ${i} clears.`);let a=e.map(e=>e.acc);return t.acc>Math.max(...a)&&t.acc>0?n.push(`Your most accurate clear yet (${Math.round(t.acc*100)}%).`):ub(a,e=>e<t.acc)>=.9&&n.push(`More accurate than ${Math.round(ub(a,e=>e<t.acc)*100)}% of your recent clears.`),n.length<2&&t.hits===0&&ub(e.map(e=>e.hits),e=>e>0)>=.8&&n.push(`No hits taken, which is rare for you here.`),n.slice(0,2)}function fb(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=t.id;return typeof n==`string`&&n.length>0&&n!==e}var pb=`https://docs.google.com/forms/d/e/1FAIpQLScLDa4oys9MnVBHk1-p2yS9p1xUT5E0OM6KopzwILy92LvuOA/formResponse?entry.926399819=`,mb=`&submit=Submit`,hb=`HUNT!`,gb=`sss-aimer.runs.v1`,_b=10;function vb(e){try{let t=JSON.parse(localStorage.getItem(gb)??`[]`);t.push(e);let n=t.slice(-150);n.forEach((e,t)=>{t<n.length-_b&&(e.events=[])}),localStorage.setItem(gb,JSON.stringify(n))}catch{}}function yb(){try{return JSON.parse(localStorage.getItem(gb)??`[]`)}catch{return[]}}function bb(e,t){return t===`all`?e:t===`none`||Number.isNaN(t)?e.filter(e=>e.balanceVersion===void 0):e.filter(e=>e.balanceVersion===t)}function xb(e){let t=new Map;for(let n of e)t.set(n.balanceVersion,(t.get(n.balanceVersion)??0)+1);return t}function Sb(e){try{let t=JSON.parse(localStorage.getItem(gb)??`[]`),n=t.filter(t=>t&&t.balanceVersion===e);return localStorage.setItem(gb,JSON.stringify(n)),t.length-n.length}catch{return 0}}function Cb(e,t){return typeof e==`number`&&Number.isFinite(e)?+e.toFixed(t):void 0}function wb(e){let t=(e??[]).filter(e=>!!e&&e.type===`hit`&&typeof e.distNorm==`number`).map(e=>e.distNorm).sort((e,t)=>e-t);if(!t.length)return;let n=(e??[]).map(e=>e.bullShare).filter(e=>typeof e==`number`).sort((e,t)=>e-t);return{...n.length?{bullShareMed:+n[Math.floor(n.length/2)].toFixed(3)}:{},n:t.length,med:+t[Math.floor(t.length/2)].toFixed(3),in20:t.filter(e=>e<.2).length,in33:t.filter(e=>e<1/3).length,in67:t.filter(e=>e<2/3).length}}function Tb(e){let t=e.knobs??{};return{at:e.startedAt,mob:e.mobId,weapon:e.weaponId,balance:e.balanceVersion,tuning:e.tuning??{mode:`normal`},outcome:e.results?.outcome,timeSec:Cb(e.results?.timeSec,2),accuracy:Cb(e.results?.accuracy,3),hitsTaken:e.results?.hitsTaken,finishers:e.results?.finishers,stuns:e.results?.stuns,avgChainSec:Cb(e.results?.avgChainSec,2),expiries:e.results?.expiries,misses:e.results?.misses,grade:e.results?.grade,timeOnTarget:Cb(e.results?.timeOnTarget,3),hitSpread:wb(e.events),fps:e.fps,knobs:{attackClockSec:Cb(t.attackClockSec,2),staggerPushSec:Cb(t.staggerPushSec,2),stunPerTargetSec:Cb(t.stunPerTargetSec,3),stunSec:Cb(t.stunSec,2),waveLifetimeSec:Cb(t.waveLifetimeSec,2),critRadius:Cb(t.critRadius,3),targetsPerChain:t.targetsPerChain,finisherDamage:t.finisherDamage,spawnAllAtOnce:t.spawnAllAtOnce,...t.holdSec?{holdSec:Cb(t.holdSec,3),trackSpeed:Cb(t.trackSpeed,2),missAfterSec:t.missAfterSec,slipMode:t.slipMode,fireMode:t.fireMode}:{}}}}function Eb(e,t){return typeof e==`number`&&Number.isFinite(e)?+e.toFixed(t):``}function e8(e){return e==null?``:String(e)}function t8(e){let t=e.results,n=e.tuning&&e.tuning.mode===`gate`?e.tuning:void 0,r=``;try{let t=wb(e.events);t&&t.n&&(r=+(t.in20/t.n).toFixed(3))}catch{r=``}return[e8(e.startedAt),e8(e.mobId),e8(e.weaponId),n?n.gateId:``,n?n.room:``,e8(t?.outcome),Eb(t?.timeSec,2),Eb(t?.accuracy,3),Eb(t?.hitsTaken,0),Eb(t?.misses,0),Eb(t?.expiries,0),Eb(t?.finishers,0),Eb(t?.stuns,0),e8(t?.grade),Eb(t?.timeOnTarget,3),Eb(t?.avgChainSec,2),r,Eb(e.fps,0),e8(e.rank??t?.rank),e8(e.session),Eb(t?.mobHpLeft,3),Eb(t?.phase,0),Eb(t?.hpLeft,0)]}function n8(e){let t=new TextEncoder().encode(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`)}var r8=typeof CompressionStream>`u`?null:async e=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream(`gzip`))).arrayBuffer());function i8(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`)}async function a8(e,t){return t?`z.${i8(await t(e))}`:n8(e)}async function o8(e,t,n,r={}){let i=r.maxLen??7e3,a=r.suffix??``,o=r.gzip===void 0?r8:r.gzip,s=[];for(let e of n)try{s.push(t8(e))}catch{}let c=async n=>`${e}${encodeURIComponent(await a8(JSON.stringify({...t,runs:s.slice(0,n)}),o))}${a}`,l=await c(s.length);if(l.length<=i)return{url:l,sent:s.length};let u=0,d=s.length;for(;u<d;){let e=Math.ceil((u+d)/2);(await c(e)).length<=i?u=e:d=e-1}return{url:await c(u),sent:u}}async function s8(e,t,n={}){let{url:r,sent:i}=await o8(``,e,t,n);return{code:decodeURIComponent(r),sent:i}}var c8=.07,l8=e=>2*Math.atan(4/3*Math.tan(e*Math.PI/360))*180/Math.PI,u8=[{id:`valorant`,label:`Valorant`,yaw:c8,fixedFov:103,fovLabel:`Fixed at 103`,defaultSens:.4,defaultFov:103},{id:`cs2`,label:`Counter-Strike 2`,yaw:.022,fixedFov:l8(90),fovLabel:`Fixed (90 at 4:3)`,defaultSens:1.25,defaultFov:90},{id:`apex`,label:`Apex Legends`,yaw:.022,fovLabel:`Your in-game FOV setting`,defaultSens:1.5,defaultFov:90},{id:`overwatch`,label:`Overwatch 2`,yaw:.0066,fovLabel:`Your in-game FOV setting`,defaultSens:5,defaultFov:103},{id:`other`,label:`Other (enter cm/360)`,yaw:0,fovLabel:`Horizontal FOV`,defaultSens:35,defaultFov:103}];function d8(e){return u8.find(t=>t.id===e)??u8[0]}function f8(e,t,n){let r=d8(e);return r.yaw<=0?t:360/(r.yaw*t)/n*2.54}function p8(e,t){let n=d8(e);return n.fixedFov===void 0?e===`apex`?l8(t):t:n.fixedFov}var m8=`sss-aimer.settings.v3`,h8={cmPer360:360/(c8*.13)/1600*2.54,dpi:1600,hFovDeg:103,volume:.7,crosshairColor:`#00ffd0`,crosshairSize:4,weaponId:`hunters_dagger`,mobId:`goblin_scout`,autoFullscreen:!0,sightMode:`hold`,debug:!1,tutorialsSeen:[],howToSeen:!1,game:`valorant`,gameSens:.13,gameFov:103,autoSend:!0,aimSetupDone:!1,testerName:``,survey:null,rank:`B`,qhLevels:{},qhLocked:!1,quality:`high`,fpsCap:0};function g8(e){try{localStorage.setItem(m8,JSON.stringify(e))}catch{}}function _8(e,t){return 360/(c8*(e/2.54*t))}function v8(e){let t=e.cmPer360/2.54*e.dpi;return 2*Math.PI/t}var y8=class{el;yaw=0;pitch=0;radPerCount=5e-4;rawInput=!1;firing=!1;firingRight=!1;onShoot=null;onSight=null;onLockChange=null;constructor(e){this.el=e,document.addEventListener(`mousemove`,e=>{if(!this.locked)return;this.yaw-=e.movementX*this.radPerCount,this.pitch-=e.movementY*this.radPerCount;let t=Math.PI/2-.01;this.pitch=Math.max(-t,Math.min(t,this.pitch))}),document.addEventListener(`mousedown`,e=>{this.locked&&(e.button===0&&(this.firing=!0,this.onShoot?.(0)),e.button===2&&(this.firingRight=!0,this.onSight?.(!0),this.onShoot?.(2)))}),document.addEventListener(`mouseup`,e=>{e.button===0&&(this.firing=!1),e.button===2&&(this.firingRight=!1),this.locked&&e.button===2&&this.onSight?.(!1)}),document.addEventListener(`contextmenu`,e=>{this.locked&&e.preventDefault()}),document.addEventListener(`pointerlockchange`,()=>{this.locked||(this.firing=this.firingRight=!1),this.onLockChange?.(this.locked)})}get locked(){return document.pointerLockElement===this.el}async lock(){try{await this.el.requestPointerLock.call(this.el,{unadjustedMovement:!0}),this.rawInput=!0}catch{try{await this.el.requestPointerLock.call(this.el)}catch{}this.rawInput=!1}}unlock(){this.locked&&document.exitPointerLock()}},b8=`
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,x8=`
  uniform float progress;
  uniform vec3 color;
  uniform float alpha;
  varying vec2 vPos;
  void main() {
    float a = atan(vPos.x, vPos.y); // 0 at 12 o'clock, clockwise positive
    if (a < 0.0) a += 6.2831853;
    if (a / 6.2831853 > progress) discard;
    gl_FragColor = vec4(color, alpha);
  }
`,S8=`
  uniform float opacity;
  uniform float bull;
  varying vec2 vPos;
  void main() {
    float r = length(vPos);
    if (r > 1.0) discard;
    // Bull (inside bull), middle (to 2/3), outer: matches precisionRing in combat.ts.
    vec3 red = vec3(1.0, 0.16, 0.16);
    vec3 white = vec3(1.0, 0.97, 0.9);
    vec3 c = r < bull ? vec3(1.0, 0.78, 0.1) : (r < 2.0 / 3.0 ? white : red);
    float edge = min(abs(r - bull), abs(r - 2.0 / 3.0));
    if (edge < 0.025) c = vec3(0.08);
    gl_FragColor = vec4(c, opacity);
  }
`,C8=new df(1,20,14),w8=new Sl(1,48),T8=new cf(1,1.2,48),E8=new cf(1.04,1.16,64),ex=new cf(1.28,1.62,64);function tx(e,t,n,r){let i=n.clone().sub(e);return i.dot(t)<0?1/0:i.cross(t).length()/r}var nx=0xff2a2a,rx=2788607,ix=0xffc21a,ax=class{group=new U;arcMat;holdMat;holdBgMat;hold;holdBg;coreMat;core;bullMat;bull;outlineMat;age=0;button=0;role=`normal`;bullseye=!1;radius=.16;slot=-1;constructor(){this.coreMat=new os({color:nx,transparent:!0}),this.core=new G(C8,this.coreMat),this.bullMat=new bf({uniforms:{opacity:{value:1},bull:{value:1/3}},vertexShader:b8,fragmentShader:S8,transparent:!0,side:2}),this.bull=new G(w8,this.bullMat),this.bull.position.z=0,this.bull.visible=!1,this.outlineMat=new os({color:0,transparent:!0,opacity:.85,side:2});let e=new G(T8,this.outlineMat);this.arcMat=new bf({uniforms:{progress:{value:0},color:{value:new W(1,1,1)},alpha:{value:.95}},vertexShader:b8,fragmentShader:x8,transparent:!0,side:2});let t=new G(E8,this.arcMat);this.holdBgMat=new os({color:0,transparent:!0,opacity:.55,side:2}),this.holdBg=new G(ex,this.holdBgMat),this.holdMat=new bf({uniforms:{progress:{value:0},color:{value:new W(ix)},alpha:{value:1}},vertexShader:b8,fragmentShader:x8,transparent:!0,side:2}),this.hold=new G(ex,this.holdMat),this.holdBg.visible=this.hold.visible=!1,[this.core,this.bull,e,t,this.holdBg,this.hold].forEach((e,t)=>{e.material.depthTest=!1,e.material.depthWrite=!1,e.renderOrder=10+t}),this.group.add(this.core,this.bull,e,t,this.holdBg,this.hold),this.group.visible=!1}show(e,t){this.slot=e,this.radius=t,this.age=0,this.group.visible=!0}setButton(e){this.button=e,this.applyLook()}setBullseye(e,t=1/3){this.bullseye=e,this.bullMat.uniforms.bull.value=t,this.applyLook()}setRole(e){e!==this.role&&(this.role=e,this.applyLook())}setHoldMeter(e){this.holdBg.visible=e,this.hold.visible=e}applyLook(){let e=this.role===`next`?ix:this.button===2?rx:nx;this.coreMat.color.set(e);let t=this.role===`later`;this.coreMat.opacity=t?.5:1,this.bullMat.uniforms.opacity.value=t?.5:1,this.outlineMat.opacity=t?.45:.85,this.arcMat.uniforms.alpha.value=t?.45:.95,this.outlineMat.color.set(this.role===`next`?0xfff1b0:0),this.core.visible=!this.bullseye,this.bull.visible=this.bullseye}hide(){this.slot=-1,this.group.visible=!1,this.role=`normal`,this.button=0,this.applyLook()}get visible(){return this.group.visible}update(e,t,n,r,i=0){if(!this.group.visible)return;this.age+=e,this.group.position.copy(t),this.group.quaternion.copy(n.quaternion);let a=Math.min(1,this.age/.06);this.group.scale.setScalar(this.radius*a),this.arcMat.uniforms.progress.value=r,this.holdMat.uniforms.progress.value=Math.min(1,i)}rayDistNorm(e,t){return tx(e,t,this.group.position,this.radius)}},ox=(()=>{let e=new xu;return e.moveTo(-.5,.55),e.lineTo(.05,0),e.lineTo(-.5,-.55),e.lineTo(-.2,-.55),e.lineTo(.35,0),e.lineTo(-.2,.55),e.closePath(),new lf(e)})(),sx=24,cx=class{meshes=[];mat;constructor(e,t,n){this.mat=new os({color:t,transparent:!0,opacity:n,depthTest:!1,depthWrite:!1,side:2});for(let t=0;t<sx;t++){let t=new G(ox,this.mat);t.renderOrder=9,t.frustumCulled=!1,t.visible=!1,e.add(t),this.meshes.push(t)}}hide(){this.meshes.forEach(e=>e.visible=!1)}layout(e,t,n,r,i){let a=t.clone().sub(e),o=a.length(),s=n*1.7,c=Math.max(.03,n*.75),l=c*1.25;if(o<=s*2+l*.5){this.hide();return}a.divideScalar(o);let u=r.quaternion.clone().invert(),d=a.clone().applyQuaternion(u),f=Math.atan2(d.y,d.x),p=r.quaternion.clone().multiply(new yn().setFromAxisAngle(new B(0,0,1),f)),m=o-s*2,h=Math.min(sx,Math.max(1,Math.floor(m/l))),g=m/h;this.meshes.forEach((t,n)=>{if(n>=h){t.visible=!1;return}let r=s+(n+.5+i)%h*g;t.position.copy(e).addScaledVector(a,r),t.quaternion.copy(p),t.scale.setScalar(c),t.visible=!0})}},lx=class{group=new U;rows=[new cx(this.group,0xffd34a,.95),new cx(this.group,0xffffff,.4)];t=0;hide(){this.rows.forEach(e=>e.hide())}update(e,t,n,r){this.t+=e;let i=this.t*1.2%1;this.rows.forEach((e,a)=>{let o=t[a],s=t[a+1];!o||!s?e.hide():e.layout(o,s,n,r,i)})}},ux=new W(0xc8202a),dx=.5,fx=class{rng;x=0;v=0;dir=1;flipIn=0;constructor(e=Math.random){this.rng=e,this.reset()}reset(){this.x=0,this.v=0,this.dir=this.rng()<.5?1:-1,this.flipIn=0}advance(e,t,n,r,i,a=0){if(n<=0)return;let o=()=>r+this.rng()*Math.max(0,i-r);if(t<=0)this.v=a>0?px(this.v,0,a*e):0,this.x=mx(this.x+this.v*e,-n,n);else{if(this.flipIn<=0&&(this.flipIn=o()),this.flipIn-=e,this.flipIn<=0&&(this.dir=this.dir===1?-1:1,this.flipIn=o()),a>0){let r=this.v*this.v/(2*a);this.dir===1&&this.v>0&&n-this.x<=r+1e-4?this.turn(-1,o):this.dir===-1&&this.v<0&&this.x+n<=r+1e-4&&this.turn(1,o),this.v=px(this.v,this.dir*t,a*e)}else this.v=this.dir*t;this.x+=this.v*e,this.x>n?(this.x=n,this.v=Math.min(0,this.v),this.turn(-1,o)):this.x<-n&&(this.x=-n,this.v=Math.max(0,this.v),this.turn(1,o))}}turn(e,t){this.dir!==e&&(this.dir=e,this.flipIn=t())}};function px(e,t,n){return e<t?Math.min(t,e+n):Math.max(t,e-n)}function mx(e,t,n){return Math.min(n,Math.max(t,e))}var hx=class{root=new U;body=new U;slots=[];rest=[];mats=[];baseColors=[];stars=new U;parts=[];phase2Parts=[];attackArm=null;flash=0;windup=0;lungeT=0;knock=0;stunned=0;dead=0;t=0;strafer=new fx;strafeScale=1;base=new B;tmp=new B;standBack=0;constructor(e,t,n){let r=this.build();for(let t of e){let e=r[t],n=new pi;e?(n.position.set(e[1],e[2],e[3]),e[0].add(n)):(n.position.set(0,1,.2),this.body.add(n)),this.slots.push(n)}let i=new os({color:0xfff27a});for(let e=0;e<4;e++){let t=new G(new of(.06),i),n=e/4*Math.PI*2;t.position.set(Math.cos(n)*.35,0,Math.sin(n)*.35),this.stars.add(t)}this.stars.position.y=n,this.stars.visible=!1,this.body.add(this.stars),this.root.add(this.body),this.root.scale.setScalar(t)}placeAt(e,t,n){this.base.set(e,t,n),this.root.position.copy(this.base),this.reset(),this.attackArm?.rotation.set(0,0,0),this.root.updateMatrixWorld(!0),this.rest.length=0;for(let e of this.slots)this.rest.push(e.getWorldPosition(new B).sub(this.base))}setDistance(e){this.strafeScale=e/6}bobAmp=0;bobHz=.5;bobT=0;bobY=0;railSec=0;railX=NaN;hurt=0;roar=0;move(e,t,n,r,i,a=0){this.strafer.advance(e,t,n,r,i,a),this.root.position.x=this.base.x+this.strafer.x*this.strafeScale,Number.isNaN(this.railX)||this.railSec<=0?this.railX=this.root.position.x:this.railX+=(this.root.position.x-this.railX)*(1-Math.exp(-e/this.railSec)),this.bobAmp>0&&t>0&&(this.bobT+=e,this.bobY=Math.sin(this.bobT*this.bobHz*Math.PI*2)*this.bobAmp*this.strafeScale)}setEnraged(e){for(let t of this.phase2Parts)t.visible=e}p2box(e,t,n,r,i,a,o,s=this.body){let c=this.box(e,t,n,r,i,a,o,s);return c.visible=!1,this.phase2Parts.push(c),c}get slotCount(){return this.slots.length}critPos(e){let t=this.tmp.copy(this.rest[e]).add(this.root.position);return this.railSec>0&&!Number.isNaN(this.railX)&&(t.x+=this.railX-this.root.position.x),t.clone()}anchor(){return this.critPos(Math.min(1,this.slots.length-1))}mat(e){let t=new wf({color:e});return this.mats.push(t),this.baseColors.push(new W(e)),t}box(e,t,n,r,i,a,o,s=this.body){let c=new G(new xl(e,t,n),r);return c.position.set(i,a,o),s.add(c),c}reset(){this.flash=this.windup=this.lungeT=this.knock=this.stunned=this.dead=0,this.body.rotation.set(0,0,0),this.body.position.set(0,0,0),this.strafer.reset(),this.root.position.copy(this.base),this.railX=NaN,this.bobY=0,this.hurt=this.roar=0,this.setEnraged(!1)}hitFlash(e=1){this.flash=Math.max(this.flash,e)}setWindup(e){this.windup=e}attack(){this.lungeT=1}stagger(){this.knock=1}stun(e){this.stunned=e}die(){this.dead=1e-4}idle(e){}update(e){this.t+=e,this.flash=Math.max(0,this.flash-e*6),this.lungeT=Math.max(0,this.lungeT-e*3),this.knock=Math.max(0,this.knock-e*4),this.stunned=Math.max(0,this.stunned-e);let t=this.stunned>0?0:Math.max(0,(this.windup-.75)/.25);if(this.mats.forEach((e,n)=>{e.color.copy(this.baseColors[n]),t>0&&e.color.lerp(ux,t*dx),this.flash>0&&e.color.lerp(new W(0xffffff),this.flash)}),this.dead>0)this.dead=Math.min(1,this.dead+e*2.5),this.body.rotation.x=-this.dead*(Math.PI/2),this.body.position.y=-this.dead*.1;else{if(this.body.position.y=Math.sin(this.t*3)*.025+this.bobY/this.root.scale.y,this.body.rotation.z=this.stunned>0?Math.sin(this.t*9)*.04:Math.sin(this.t*1.7)*.01,this.stars.visible=this.stunned>0,this.stars.rotation.y=this.t*5,this.attackArm){let e=this.stunned>0?0:Math.max(0,(this.windup-.6)/.4);this.attackArm.rotation.x=-e*2.4+this.lungeT*1.2}this.body.position.z=this.lungeT*.35-this.knock*.15-this.hurt*.35,(this.hurt>0||this.roar>0)&&(this.body.rotation.x=-this.hurt*.35-this.roar*.25,this.body.rotation.z+=Math.sin(this.t*30)*.03*this.roar,this.attackArm&&(this.attackArm.rotation.x=-this.roar*2.6)),this.idle(e)}}},gx=class extends hx{lookHeight=1.3;constructor(e){super(e,1.35,1.85)}build(){let e=this.mat(0xe6e0cc),t=this.mat(3814704),n=this.mat(8018490),r=this.box(.09,.5,.09,e,-.12,.25,0),i=this.box(.09,.5,.09,e,.12,.25,0);this.box(.36,.12,.14,e,0,.56,0),this.box(.06,.4,.06,e,0,.8,0);for(let t=0;t<4;t++)this.box(.42-t*.04,.04,.2,e,0,.82+t*.09,.02);let a=this.box(.3,.3,.3,e,0,1.36,0);this.box(.07,.07,.02,t,-.07,1.38,.155),this.box(.07,.07,.02,t,.07,1.38,.155);let o=new U;o.position.set(-.27,1.12,0);let s=new U;s.position.set(.27,1.12,0),this.body.add(o,s),this.box(.07,.5,.07,e,0,-.25,0,o),this.box(.07,.5,.07,e,0,-.25,0,s);let c=this.box(.05,.9,.05,n,0,-.5,.12,o);return c.rotation.z=.15,this.attackArm=s,{skull:[a,0,.02,.16],ribs:[this.body,0,.95,.14],pelvis:[this.body,0,.56,.09],leftShoulder:[o,0,0,.06],rightShoulder:[s,0,0,.06],bowHand:[o,0,-.5,.08],leftKnee:[r,0,0,.07],rightKnee:[i,0,0,.07]}}},_x=class extends hx{lookHeight=1.6;standBack=1.2;constructor(e){super(e,1,2.75)}build(){let e=this.mat(7301734),t=this.mat(4998980),n=this.mat(5204538);this.box(.45,.8,.45,t,-.35,.4,0),this.box(.45,.8,.45,t,.35,.4,0),this.box(1.6,1.5,.7,e,0,1.55,0),this.box(1.7,.25,.75,n,0,2.35,0),this.box(.55,.45,.5,e,0,2.6,.05);let r=new U;r.position.set(-1.05,2.1,0);let i=new U;i.position.set(1.05,2.1,0),this.body.add(r,i),this.box(.45,1.3,.5,t,0,-.6,0,r),this.box(.45,1.3,.5,t,0,-.6,0,i),this.attackArm=i;let a={};for(let e=0;e<3;e++)for(let t=0;t<3;t++)a[`crack${e*3+t+1}`]=[this.body,(t-1)*.48,2-e*.45,.37];return a}},vx=class extends hx{lookHeight=.95;constructor(e){super(e,1.2,1.45)}build(){let e=this.mat(3024435),t=this.mat(4865362);this.box(.9,.6,1,e,0,.75,-.55);let n=this.box(.62,.48,.5,t,0,.85,.15);this.box(.08,.22,.08,e,-.12,.6,.42),this.box(.08,.22,.08,e,.12,.6,.42);for(let t=0;t<8;t++){let n=t<4?-1:1,r=t%4,i=new U;i.position.set(n*.3,.8,.1-r*.22),this.box(.7,.06,.06,e,n*.35,.1,0,i),this.box(.06,.75,.06,e,n*.7,-.27,0,i),this.body.add(i),this.parts.push(i)}let r={},i=[-.21,-.07,.07,.21];for(let e=0;e<8;e++)r[`eye${e+1}`]=[n,i[e%4]*(e<4?1:.85),e<4?.1:-.04,.26];return r}idle(){this.parts.forEach((e,t)=>e.rotation.z=Math.sin(this.t*6+t)*.06)}},yx=class extends hx{lookHeight=1.45;standBack=1;constructor(e){super(e,1.6,1.85)}build(){let e=this.mat(5212724),t=this.mat(3828262),n=this.mat(5922666),r=this.mat(0xd4a84a),i=new os({color:0xff5a2a}),a=this.box(.25,.45,.27,t,-.17,.225,0),o=this.box(.25,.45,.27,t,.17,.225,0);this.box(.62,.3,.38,n,0,.6,0),this.box(.7,.5,.4,n,0,.98,0);let s=this.box(.52,.44,.44,e,0,1.46,0);this.box(.09,.07,.02,i,-.12,1.5,.225),this.box(.09,.07,.02,i,.12,1.5,.225);for(let e=0;e<5;e++)this.box(.07,.12,.07,r,-.2+e*.1,1.74,0);let c=this.box(.34,.1,.06,e,-.4,1.52,0);c.rotation.z=.35;let l=this.box(.34,.1,.06,e,.4,1.52,0);l.rotation.z=-.35;let u=new U;u.position.set(-.45,1.18,0);let d=new U;d.position.set(.45,1.18,0),this.body.add(u,d),this.box(.18,.5,.2,e,0,-.25,0,u);let f=this.box(.2,.18,.22,t,0,-.56,.02,u);this.box(.18,.5,.2,e,0,-.25,0,d);let p=this.box(.2,.9,.2,r,0,-.8,.25,d);p.rotation.x=Math.PI/2.4,this.attackArm=d;let m=new wf({color:0xf2ead8}),h=new os({color:0xfff6a0});for(let e of[-1,1]){let t=this.p2box(.11,.34,.11,m,e*.3,.2,0,s);t.rotation.z=-e*.7;let r=this.p2box(.08,.3,.08,m,e*.44,.44,0,s);r.rotation.z=-e*.15,this.p2box(.13,.11,.03,h,e*.12,.04,.235,s);for(let t=0;t<3;t++){let r=this.p2box(.07,.2,.07,n,e*(.22+t*.12),1.32+(t===1?.06:0),-.02);r.rotation.z=-e*.35}}for(let e=0;e<3;e++){let t=this.p2box(.3,.06,.06,m,0,-.95-e*.15,.25,d);t.rotation.x=Math.PI/2.4}return{head:[s,0,.05,.24],chest:[this.body,0,1.05,.22],belly:[this.body,0,.62,.2],leftShoulder:[u,-.04,.02,.13],rightShoulder:[d,.04,.02,.13],leftHand:[f,-.04,0,.13],leftKnee:[a,-.03,0,.15],rightKnee:[o,.03,0,.15]}}},bx=class extends hx{lookHeight;standBack;constructor(e,t=!1){if(super(e,t?1.35:1,t?2.2:1.9),this.lookHeight=t?1.95:1.55,this.standBack=t?2.6:2,this.bobAmp=.18,this.bobHz=.45,t){let e=this.mat(0xe0b84a);for(let t=0;t<5;t++)this.box(.06,.16+(t===2?.08:0),.06,e,-.16+t*.08,1.98,0);let t=new os({color:0x9fe8ff});for(let e=0;e<5;e++){let n=this.p2box(.07,.36+(e===2?.2:0),.07,t,-.2+e*.1,2.22,-.04);n.rotation.z=(e-2)*.22}for(let e of[-1,1])this.p2box(.08,.06,.03,t,e*.08,1.75,.2);this.parts.forEach((e,n)=>{let r=n===0?-1:1;for(let n=0;n<3;n++){let i=this.p2box(.06,.28,.06,t,r*(.55+n*.3),.16,.02,e);i.rotation.z=-r*.4}})}}build(){let e=this.mat(6965882),t=this.mat(4074570),n=this.mat(0xc9a58a),r=this.mat(2761760),i=new os({color:0xffe14a});this.box(.1,.4,.1,t,-.12,.62,0),this.box(.1,.4,.1,t,.12,.62,0);let a=this.box(.16,.08,.2,r,-.12,.4,.04),o=this.box(.16,.08,.2,r,.12,.4,.04);this.box(.42,.34,.3,e,0,.96,0),this.box(.5,.42,.32,e,0,1.32,0);let s=this.box(.34,.34,.32,n,0,1.72,.02);this.box(.06,.05,.02,i,-.08,1.75,.185),this.box(.06,.05,.02,i,.08,1.75,.185),this.box(.4,.14,.34,t,0,1.9,-.02);let c=this.box(.3,.12,.42,t,0,.78,-.3);c.rotation.x=.5;let l=new U;l.position.set(-.27,1.42,-.02);let u=new U;u.position.set(.27,1.42,-.02),this.body.add(l,u);for(let[n,r]of[[l,-1],[u,1]])this.box(.8,.1,.36,e,r*.4,0,0,n),this.box(.6,.08,.3,t,r*.95,-.04,-.03,n),this.parts.push(n);return this.attackArm=null,{head:[s,0,.02,.18],chest:[this.body,0,1.34,.18],belly:[this.body,0,.96,.17],leftWing:[l,-.55,.06,.12],rightWing:[u,.55,.06,.12],tail:[c,0,.08,.1],leftTalon:[a,0,0,.12],rightTalon:[o,0,0,.12]}}idle(){this.parts.forEach((e,t)=>e.rotation.z=(t===0?1:-1)*Math.sin(this.t*7)*.35)}},xx=class extends hx{lookHeight=1.15;constructor(e){super(e,1,1.95)}build(){let e=this.mat(8016434),t=this.mat(0xd8b85a),n=this.mat(0xcdb89a),r=this.mat(9071162),i=this.mat(3811866),a=this.box(.12,1.7,.12,e,0,.85,-.05);this.box(.6,.08,.6,e,0,.04,-.05),this.box(1.3,.1,.1,e,0,1.3,-.05);let o=this.box(.56,.72,.34,t,0,1.02,0);this.box(.6,.06,.38,r,0,.84,0),this.box(.6,.06,.38,r,0,1.22,0);let s=this.box(.34,.2,.2,t,-.5,1.3,0),c=this.box(.34,.2,.2,t,.5,1.3,0),l=this.box(.34,.36,.3,n,0,1.6,0);this.box(.06,.06,.02,i,-.07,1.64,.155),this.box(.06,.06,.02,i,.07,1.64,.155),this.box(.14,.03,.02,i,0,1.53,.155);let u=this.box(.18,.26,.2,t,-.14,.58,0),d=this.box(.18,.26,.2,t,.14,.58,0);return{head:[l,0,.02,.16],chest:[o,0,.2,.18],leftArm:[s,-.05,0,.11],rightArm:[c,.05,0,.11],belly:[o,0,-.12,.18],leftHip:[u,0,0,.11],rightHip:[d,0,0,.11],post:[a,0,-.55,.07]}}die(){this.hitFlash(1),this.stagger()}},Sx=class{root=new U;body=new U;slots=[];restSlotPositions=[];mats=[];baseColors=[];armR=new U;armL=new U;flash=0;windup=0;lunge=0;knock=0;stunned=0;dead=0;t=0;stars=new U;worn=null;boxParts=new U;slotNames;constructor(e){this.slotNames=e;let t=this.mat(6265404),n=this.mat(4617771),r=this.mat(7031339),i=new os({color:0xffe14d}),a=this.mat(8018490),o=(e,t,n,r,i,a,o,s=this.body)=>{let c=new G(new xl(e,t,n),r);return c.position.set(i,a,o),s.add(c),c},s=o(.22,.45,.24,n,-.15,.225,0),c=o(.22,.45,.24,n,.15,.225,0);o(.55,.3,.34,r,0,.6,0),o(.6,.45,.36,t,0,.97,0);let l=o(.48,.42,.42,t,0,1.43,0);o(.08,.08,.02,i,-.11,1.47,.215),o(.08,.08,.02,i,.11,1.47,.215),o(.12,.1,.12,n,0,1.38,.25);let u=o(.32,.1,.06,t,-.38,1.5,0);u.rotation.z=.35;let d=o(.32,.1,.06,t,.38,1.5,0);d.rotation.z=-.35,this.armL.position.set(-.4,1.15,0),this.armR.position.set(.4,1.15,0),this.body.add(this.armL,this.armR),o(.16,.5,.18,t,0,-.25,0,this.armL);let f=o(.18,.16,.2,n,0,-.55,.02,this.armL);o(.16,.5,.18,t,0,-.25,0,this.armR),o(.18,.16,.2,n,0,-.55,.02,this.armR);let p=o(.14,.7,.14,a,0,-.75,.2,this.armR);p.rotation.x=Math.PI/2.4;let m={head:[l,0,.05,.23],chest:[this.body,0,1.05,.2],belly:[this.body,0,.62,.19],leftShoulder:[this.armL,-.04,.02,.12],rightShoulder:[this.armR,.04,.02,.12],leftHand:[f,-.04,0,.12],leftKnee:[s,-.03,0,.14],rightKnee:[c,.03,0,.14]};for(let t of e){let e=m[t],n=new pi;e?(n.position.set(e[1],e[2],e[3]),e[0].add(n)):(this.body.add(n),n.position.set(0,1,.2)),this.slots.push(n)}let h=new os({color:0xfff27a});for(let e=0;e<4;e++){let t=new G(new of(.06),h),n=e/4*Math.PI*2;t.position.set(Math.cos(n)*.35,0,Math.sin(n)*.35),this.stars.add(t)}this.stars.position.y=1.8,this.stars.visible=!1,this.body.add(this.stars),this.root.add(this.body),this.root.scale.setScalar(1.4)}get slotCount(){return this.slots.length}critPos(e){return this.restSlotPositions[e]}anchor(){return this.slots[1].getWorldPosition(new B)}captureRestPose(){this.reset(),this.armL.rotation.set(0,0,0),this.armR.rotation.set(0,0,0),this.root.updateMatrixWorld(!0),this.restSlotPositions.length=0;for(let e of this.slots)this.restSlotPositions.push(e.getWorldPosition(new B));this.worn&&this.modelAim&&this.slotNames.forEach((e,t)=>{let n=this.modelAim[e];n&&this.restSlotPositions[t].copy(this.root.localToWorld(new B(...n)))})}modelAim;wear(e,t){if(!this.worn){for(let e of[...this.body.children])e!==this.stars&&this.boxParts.add(e);this.boxParts.visible=!1,this.body.add(this.boxParts,e.root),this.worn=e,this.modelAim=t}}get wearsModel(){return this.worn!==null}mat(e){let t=new wf({color:e});return this.mats.push(t),this.baseColors.push(new W(e)),t}reset(){this.flash=this.windup=this.lunge=this.knock=this.stunned=this.dead=0,this.body.rotation.set(0,0,0),this.body.position.set(0,0,0)}hitFlash(e=1){this.flash=Math.max(this.flash,e)}setWindup(e){this.windup=e}attack(){this.lunge=1}stagger(){this.knock=1}stun(e){this.stunned=e}die(){this.dead=1e-4}update(e){this.t+=e,this.flash=Math.max(0,this.flash-e*6),this.lunge=Math.max(0,this.lunge-e*3),this.knock=Math.max(0,this.knock-e*4),this.stunned=Math.max(0,this.stunned-e);let t=this.stunned>0?0:Math.max(0,(this.windup-.75)/.25);if(this.mats.forEach((e,n)=>{e.color.copy(this.baseColors[n]),t>0&&e.color.lerp(ux,t*dx),this.flash>0&&e.color.lerp(new W(0xffffff),this.flash)}),this.dead>0){this.dead=Math.min(1,this.dead+e*2.5),this.body.rotation.x=-this.dead*(Math.PI/2),this.body.position.y=-this.dead*.1;return}let n=Math.sin(this.t*3)*.03;this.body.position.y=n,this.body.rotation.z=this.stunned>0?Math.sin(this.t*9)*.04:Math.sin(this.t*1.7)*.012,this.stars.visible=this.stunned>0,this.stars.rotation.y=this.t*5;let r=this.stunned>0?0:Math.max(0,(this.windup-.6)/.4);this.armR.rotation.x=-r*2.6+this.lunge*1.2,this.armL.rotation.x=0,this.worn?.update({windup:this.windup,lunge:this.lunge,stunned:this.stunned,flash:this.flash},e),this.body.position.z=this.lunge*.35-this.knock*.15}};function Cx(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function wx(e){let t=new Map,n=new Map,r=e.clone();return Tx(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Tx(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Tx(e.children[r],t.children[r],n)}var Ex=class extends nm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new o5(e)}),this.register(function(e){return new s5(e)}),this.register(function(e){return new c5(e)}),this.register(function(e){return new _5(e)}),this.register(function(e){return new v5(e)}),this.register(function(e){return new y5(e)}),this.register(function(e){return new u5(e)}),this.register(function(e){return new d5(e)}),this.register(function(e){return new f5(e)}),this.register(function(e){return new p5(e)}),this.register(function(e){return new a5(e)}),this.register(function(e){return new m5(e)}),this.register(function(e){return new l5(e)}),this.register(function(e){return new g5(e)}),this.register(function(e){return new h5(e)}),this.register(function(e){return new r5(e)}),this.register(function(e){return new b5(e,n5.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new b5(e,n5.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new x5(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=rh.extractUrlBase(e);a=rh.resolveURL(t,this.path)}else a=rh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new am(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===S5){try{a[n5.KHR_BINARY_GLTF]=new T5(e)}catch(e){r&&r(e);return}i=JSON.parse(a[n5.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new w7(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case n5.KHR_MATERIALS_UNLIT:a[t]=new i5;break;case n5.KHR_DRACO_MESH_COMPRESSION:a[t]=new E5(i,this.dracoLoader);break;case n5.KHR_TEXTURE_TRANSFORM:a[t]=new e7;break;case n5.KHR_MESH_QUANTIZATION:a[t]=new t7;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function e5(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function t5(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var n5={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},r5=class{constructor(e){this.parser=e,this.name=n5.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new nh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Em(s),o.distance=c;break;case`spot`:o=new wm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),g7(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},i5=class{constructor(){this.name=n5.KHR_MATERIALS_UNLIT}getMaterialType(){return os}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},a5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},o5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new z(e,e)}return Promise.all(r)}},s5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},c5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_DISPERSION}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},l5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},u5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_SHEEN}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},d5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},f5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_VOLUME}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],gt),Promise.all(r)}},p5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_IOR}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},m5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_SPECULAR}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],gt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},h5=class{constructor(e){this.parser=e,this.name=n5.EXT_MATERIALS_BUMP}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},g5=class{constructor(e){this.parser=e,this.name=n5.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return t5(this.parser,e,this.name)===null?null:Cf}extendMaterialParams(e,t){let n=t5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},_5=class{constructor(e){this.parser=e,this.name=n5.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},v5=class{constructor(e){this.parser=e,this.name=n5.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},y5=class{constructor(e){this.parser=e,this.name=n5.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},b5=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},x5=class{constructor(e){this.name=n5.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==a7.TRIANGLES&&e.mode!==a7.TRIANGLE_STRIP&&e.mode!==a7.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new H,n=new B,a=new yn,s=new B(1,1,1),c=new gc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new _o,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new cc(t.array,t.itemSize,t.normalized))}pi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},S5=`glTF`,C5=12,w5={JSON:0x4e4f534a,BIN:5130562},T5=class{constructor(e){this.name=n5.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,C5),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==S5)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-C5,i=new DataView(e,C5),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===w5.JSON){let r=new Uint8Array(e,C5+a,t);this.content=n.decode(r)}else if(r===w5.BIN){let n=C5+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},E5=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=n5.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=u7[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=u7[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=o7[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gt,n)})})}},e7=class{constructor(){this.name=n5.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},t7=class{constructor(){this.name=n5.KHR_MESH_QUANTIZATION}},n7=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},r7=new yn,i7=class extends n7{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return r7.fromArray(i).normalize().toArray(i),i}},a7={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},o7={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s7={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},c7={33071:n,33648:r,10497:t},l7={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},u7={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},d7={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},f7={CUBICSPLINE:void 0,LINEAR:N,STEP:lt},p7={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function m7(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Sf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function h7(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function g7(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function _7(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function v7(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function y7(e){let t,n=e.extensions&&e.extensions[n5.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+b7(n.attributes):e.indices+`:`+b7(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+b7(e.targets[n]);return t}function b7(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function x7(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function S7(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var C7=new H,w7=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e5,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new cm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ah(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new am(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return h7(i,a,r),g7(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[n5.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(rh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=l7[r.type],t=o7[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new to(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=l7[r.type],o=o7[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new vo(f,u/s),t.cache.add(n,c)),p=new xo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new to(f,a,d);if(r.sparse!==void 0){let t=l7.SCALAR,n=o7[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new to(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=s7[n.magFilter]||1006,t.minFilter=s7[n.minFilter]||1008,t.wrapS=c7[n.wrapS]||1e3,t.wrapT=c7[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new cr(e);t.needsUpdate=!0,n(t)}),t.load(rh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),g7(e,a),e.userData.mimeType=a.mimeType||S7(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[n5.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[n5.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[n5.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ul,es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cc,es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Sf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[n5.KHR_MATERIALS_UNLIT]){let e=r[n5.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||p7.OPAQUE;if(l===p7.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===p7.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==os&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new z(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==os&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==os){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],gt)}return i.emissiveTexture!==void 0&&a!==os&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),g7(n,i),t.associations.set(n,{materials:e}),i.extensions&&h7(r,n,i),n})}createUniqueName(e){let t=vh.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[n5.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return E7(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=y7(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[n5.KHR_DRACO_MESH_COMPRESSION]?i(o):E7(new _o,o,t),o.mode===a7.TRIANGLE_STRIP?e=e.then(e=>Cx(e,1)):o.mode===a7.TRIANGLE_FAN&&(e=e.then(e=>Cx(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?m7(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===a7.TRIANGLES||u.mode===a7.TRIANGLE_STRIP||u.mode===a7.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new nc(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===a7.LINES)d=new cl(l,f);else if(u.mode===a7.LINE_STRIP)d=new il(l,f);else if(u.mode===a7.LINE_LOOP)d=new ll(l,f);else if(u.mode===a7.POINTS)d=new hl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&v7(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),g7(d,i),u.extensions&&h7(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&h7(r,c[0],i),c[0];let l=new U;i.extensions&&h7(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Sm(vn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new eh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),g7(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new H;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new sc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Cp(i,void 0,l);return g7(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,C7)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new B().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new rc:t.length>1?new U:t.length===1?t[0]:new pi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),g7(o,i),i.extensions&&h7(n,o,i),i.matrix!==void 0){let e=new H;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new U;n.name&&(i.name=r.createUniqueName(n.name)),g7(i,n),n.extensions&&h7(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(wx(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof es||e instanceof cr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(d7[i.path]===d7.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),d7[i.path]){case d7.weights:c=vp;break;case d7.rotation:c=bp;break;case d7.translation:case d7.scale:c=Sp;break;default:c=n.itemSize===1?vp:Sp}let u=r.interpolation===void 0?N:f7[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+d7[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=x7(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof bp?i7:n7)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function T7(e,t,n){let r=t.attributes,i=new ua;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new B(t[0],t[1],t[2]),new B(a[0],a[1],a[2])),e.normalized){let t=x7(o7[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new B,t=new B;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=x7(o7[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new co;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function E7(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=u7[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Tn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tn.workingColorSpace}" not supported.`),g7(e,t),T7(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:_7(e,t.targets,n)})}var e9=new URL(`goblin_scout-DDpFr4t6.glb`,import.meta.url).href,t9=Math.PI/180,n9={back:{hips:[-4,18,0],shift:[.01,-.02,-.04],chest:[-6,30,-4],head:[2,0,4],upper:[.9,.3,0],fore:[.45,.9,0],wrist:0,upperL:[-.72,-.78,0],foreL:[-.8,-.35,.35]},coil:{hips:[-6,22,0],shift:[.015,-.03,-.06],chest:[-12,32,-7],head:[3,0,6],upper:[.9,.42,.02],fore:[.62,.8,-.1],wrist:-8,upperL:[-.75,-.75,0],foreL:[-.85,-.3,.3]},over:{hips:[2,6,0],shift:[0,-.02,0],chest:[4,6,0],head:[2,0,0],upper:[.6,.62,.45],fore:[.3,.85,.45],wrist:0,upperL:[-.55,-.8,.1],foreL:[-.45,-.45,.75]},hit:{hips:[8,-10,0],shift:[0,-.05,.05],chest:[14,-18,3],head:[-6,0,0],upper:[.55,.05,.85],fore:[.5,.05,.87],wrist:25,upperL:[-.45,-.85,-.25],foreL:[-.3,-.75,.5]},through:{hips:[10,-18,0],shift:[0,-.06,.06],chest:[20,-28,4],head:[-8,0,0],upper:[.35,-.7,.65],fore:[.1,-.75,.65],wrist:30,upperL:[-.45,-.8,-.4],foreL:[-.35,-.8,.4]}},r9=.6,i9=.8,a9=.965,o9=.65,s9=.35,c9=e=>e*e*(3-2*e),l9=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t)));function u9(e,t){if(t>o9)return{from:`hit`,to:`through`,k:l9(1-t,0,.35)};if(t>0)return{from:`through`,to:`rest`,k:c9(1-t/o9)};if(e<=.6)return{from:`rest`,to:`back`,k:0};if(e<.8)return{from:`rest`,to:`back`,k:c9(l9(e,r9,i9))};if(e<.965)return{from:`back`,to:`coil`,k:c9(l9(e,i9,a9))};let n=l9(e,a9,1);return n<.5?{from:`coil`,to:`over`,k:(n*2)**2}:{from:`over`,to:`hit`,k:n*2-1}}function d9(e,t,n,r){let i=(e,t)=>{let n=e.clone().normalize(),r=n.clone().cross(t).normalize();return new yn().setFromRotationMatrix(new H().makeBasis(n,r.clone().cross(n),r))},a=new B(...n),o=new B(...r),s=e.clone().cross(t).normalize();return[i(a,o).multiply(i(e,t).invert()),new yn().setFromAxisAngle(s,a.angleTo(o)-e.angleTo(t)),s]}function f9(e){let t=null;if(e.traverse(e=>{e.userData.attack===`club`&&(t=e)}),!t)return null;let n=[`pelvis`,`chest`,`head`,`armR`,`elbowR`,`handR`,`armL`,`elbowL`,`handL`],r=Object.fromEntries(n.map(e=>[e,t.getObjectByName(e)]));if(n.some(e=>!r[e]))return null;let i=r.pelvis.position.clone(),a=e.position.z,o=([e,t,n])=>new yn().setFromEuler(new Cr(e*t9,t*t9,n*t9)),s=e=>{let t=o(e.hips),n=o(e.chest),[i,a,s]=d9(r.elbowR.position,r.handR.position,e.upper,e.fore),[c,l]=d9(r.elbowL.position,r.handL.position,e.upperL,e.foreL);return{at:new B(...e.shift),q:{pelvis:t,chest:n,armR:i,elbowR:a,armL:c,elbowL:l,head:t.clone().multiply(n).invert().multiply(o(e.head)),handR:new yn().setFromAxisAngle(s,-e.wrist*t9),handL:new yn}}},c={rest:{at:new B,q:Object.fromEntries(n.map(e=>[e,new yn]))},...Object.fromEntries(Object.entries(n9).map(([e,t])=>[e,s(t)]))},l=0;return(t,o)=>{let s=t.stunned>0?0:t.windup;l=t.lunge>0?0:s<l?Math.max(s,Math.min(l,a9)-o*1.2):s;let{from:u,to:d,k:f}=u9(l,t.lunge),[p,m]=[c[u],c[d]];for(let e of n)r[e].quaternion.slerpQuaternions(p.q[e],m.q[e],f);r.pelvis.position.lerpVectors(p.at,m.at,f).add(i),e.position.z=a+(t.lunge>0?0:s9*l9(l,a9,1)**2)}}var p9=new yn,m9=new B;function h9(e){let t=[];return e.traverse(e=>{if(typeof e.userData.follow==`string`)for(let n of JSON.parse(e.userData.follow)){let r=e.getObjectByName(n.bone),i=e.getObjectByName(n.of);r&&i&&t.push({bone:r,of:i,share:n.share??0,rise:n.rise??0,y:r.position.y})}}),()=>{for(let{bone:e,of:n,share:r,rise:i,y:a}of t)r&&e.quaternion.slerpQuaternions(p9,n.quaternion,r),i&&(e.position.y=a+m9.set(0,-1,0).applyQuaternion(n.quaternion).angleTo(g9)*i)}}var g9=new B(0,-1,0),_9=null;function v9(){return _9??=fetch(e9).then(e=>{if(!e.ok)throw Error(`goblin model ${e.status}`);return e.arrayBuffer()})}async function y9(){let e=await v9(),t=await new Promise((t,n)=>new Ex().parse(e.slice(0),``,e=>t(e.scene),n)),n={value:0},r={value:0},i=new W(0xffffff),a=ux;t.traverse(e=>{let t=e;if(!t.isMesh)return;let{name:o,color:s}=t.material,c=s.clone(),l=o===`eye`?new os({color:c,side:2}):new wf({color:c,flatShading:!t.geometry.attributes.normal,side:2});t.material=l,t.frustumCulled=!1,t.onBeforeRender=()=>{l.color.copy(c).lerp(a,r.value*dx).lerp(i,n.value)}});let o=f9(t),s=h9(t);return{root:t,update(e,t){o?.(e,t),s(),n.value=e.flash,r.value=e.stunned>0?0:Math.max(0,(e.windup-.75)/.25)}}}var b9=[[34,.9],[20,1.9],[7,.7],[-8,1.6],[-21,.8],[-35,1.7]],x9=class{root=new U;wolves=[];heads=[];mats=[];flash=0;windup=0;lungeT=0;dead=0;t=0;lookHeight=1.3;constructor(){for(let e=0;e<b9.length;e++){let t=new wf({color:e%2?5920080:7235164});this.mats.push(t);let n=new os({color:0xffd23a}),r=new U,i=(e,t,n,i,a,o,s)=>{let c=new G(new xl(e,t,n),i);c.position.set(a,o,s),r.add(c)};i(.4,.38,.9,t,0,0,-.35),i(.34,.3,.34,t,0,.1,.2),i(.18,.14,.2,t,0,.04,.42),i(.06,.05,.02,n,-.08,.16,.375),i(.06,.05,.02,n,.08,.16,.375),i(.08,.14,.06,t,-.1,.32,.18),i(.08,.14,.06,t,.1,.32,.18);for(let[e,n]of[[-.13,-.05],[.13,-.05],[-.13,-.65],[.13,-.65]])i(.1,.42,.1,t,e,-.36,n);this.wolves.push(r),this.root.add(r),this.heads.push(new B)}}get slotCount(){return this.wolves.length}place(e,t){let n=t*2;b9.forEach(([t,r],i)=>{let a=t*Math.PI/180,o=e.x-Math.sin(a)*n,s=e.z-Math.cos(a)*n,c=this.wolves[i];c.position.set(o,r-.1,s),c.lookAt(e.x,r-.1,e.z),this.heads[i].set(0,.1,.38).applyMatrix4(new H().compose(c.position,c.quaternion,new B(1,1,1)))})}critPos(e){return this.heads[e]}anchor(){return this.heads[2]}reset(){this.flash=this.windup=this.lungeT=this.dead=0,this.wolves.forEach(e=>e.visible=!0)}hitFlash(e=1){this.flash=Math.max(this.flash,e)}setWindup(e){this.windup=e}attack(){this.lungeT=1}stagger(){}stun(){}die(){this.dead=1e-4}update(e){this.t+=e,this.flash=Math.max(0,this.flash-e*6),this.lungeT=Math.max(0,this.lungeT-e*3);let t=Math.max(0,(this.windup-.75)/.25);this.mats.forEach((e,n)=>{e.color.set(n%2?5920080:7235164),t>0&&e.color.lerp(ux,t*dx),this.flash>0&&e.color.lerp(new W(0xffffff),this.flash*.8)}),this.dead>0?(this.dead=Math.min(1,this.dead+e*2),this.wolves.forEach(e=>e.scale.y=1-this.dead*.8)):this.wolves.forEach((e,t)=>e.scale.set(1,1+Math.sin(this.t*4+t)*.02,1))}},S9=class extends hx{lookHeight=1.9;standBack=1;constructor(e){super(e,1,2.9)}build(){let e=this.mat(4867160),t=this.mat(3091002),n=new os({color:0xff7a5a}),r=this.mat(4012600);this.box(3.6,.3,.6,r,0,3.15,-.2);let i=[[-1.35,2.35],[-.75,1.65],[-.15,2.55],[.45,1.75],[1,2.4],[1.45,1.6]],a={};return i.forEach(([i,o],s)=>{let c=new U;c.position.set(i,o,0),this.body.add(c),this.box(.02,3-o,.02,r,0,(3-o)/2+.12,0,c);let l=this.box(.2,.24,.16,e,0,0,0,c);this.box(.04,.04,.02,n,-.05,.04,.085,c),this.box(.04,.04,.02,n,.05,.04,.085,c);for(let e of[-1,1]){let n=new U;n.position.set(e*.1,.04,0),c.add(n),this.box(.3,.2,.02,t,e*.15,-.02,0,n),this.parts.push(n)}a[`bat${s+1}`]=[l,0,0,.1]}),a}idle(){this.parts.forEach((e,t)=>e.rotation.y=(t%2?-1:1)*(.4+Math.sin(this.t*9+t)*.35))}},C9=class e extends hx{lookHeight=.7;standBack=1;static LAYOUT=[{x:-1.8,z:.35,share:1},{x:-.6,z:-.65,share:-.8},{x:.6,z:.35,share:.8},{x:1.8,z:-.65,share:-1}];constructor(e){super(e,1,1.2)}static crawlerOf(t){return Math.min(e.LAYOUT.length-1,Math.floor(t/4))}build(){let t=this.mat(5984584),n=this.mat(0xc79a3a),r=this.mat(3090982),i={},a=(e,a,o)=>{let s=new U;s.position.set(e,0,a),this.body.add(s);let c=this.box(.34,.26,.3,t,0,.42,.32,s),l=this.box(.6,.32,.62,t,0,.45,-.1,s),u=this.box(.32,.2,.34,t,0,.36,-.55,s);this.box(.18,.1,.18,n,.1,.66,-.05,s),this.box(.14,.08,.14,n,-.14,.64,-.22,s);for(let e=0;e<3;e++)for(let t of[-1,1]){let n=this.box(.34,.05,.05,r,t*.42,.28,.15-e*.24,s);n.rotation.z=t*-.5,this.parts.push(n)}return i[`${o}Head`]=[c,0,.02,.16],i[`${o}Back`]=[l,0,.17,.1],i[`${o}Tail`]=[u,0,.02,.18],i[`${o}Side`]=[l,.31,0,.1],s};return e.LAYOUT.forEach((e,t)=>a(e.x,e.z,`abcd`[t]).name=`crawler${t}`),i}critPos(t){let n=super.critPos(t),r=e.LAYOUT[e.crawlerOf(t)].share;if(r!==1&&this.rest[t]){let e=n.x-this.base.x-this.rest[t].x;n.x+=(r-1)*e}return n}idle(){let t=(this.root.position.x-this.base.x)/this.root.scale.x;e.LAYOUT.forEach((e,n)=>{let r=this.body.getObjectByName(`crawler${n}`);r&&(r.position.x=e.x+(e.share-1)*t)}),this.parts.forEach((e,t)=>e.rotation.x=Math.sin(this.t*8+t)*.25)}},w9=class extends hx{lookHeight=1.7;standBack=1.4;constructor(e){super(e,1,3)}build(){let e=this.mat(6120560),t=this.mat(4080460),n=new os({color:7327968}),r=new os({color:0xffe08a}),i=this.box(.42,.85,.42,t,-.38,.42,0),a=this.box(.42,.85,.42,t,.38,.42,0);this.box(1.3,1.25,.7,e,0,1.5,0);let o=this.box(.3,.3,.06,n,0,1.5,.37),s=this.box(.55,.45,.5,e,0,2.38,.02);this.box(.16,.12,.04,r,0,2.46,.28);let c=new U;c.position.set(-.85,2,0);let l=new U;l.position.set(.85,2,0),this.body.add(c,l);let u=this.box(.5,.36,.5,t,0,0,0,c),d=this.box(.5,.36,.5,t,0,0,0,l);this.box(.36,1,.4,e,0,-.65,0,c),this.box(.36,1,.4,e,0,-.65,0,l);let f=this.box(.46,.4,.46,t,-.05,-1.3,.05,c),p=this.box(.46,.4,.46,t,.05,-1.3,.05,l);this.attackArm=l;for(let[e,t,r]of[[-.35,1.85,.7],[.3,1.2,-.6],[-.2,1.1,1.1],[.38,1.9,-1]]){let i=this.p2box(.42,.04,.02,n,e,t,.36);i.rotation.z=r}this.p2box(.52,.52,.04,n,0,1.5,.36);for(let e of[-1,1])this.p2box(.1,.06,.02,n,e*.12,2.42,.27);return{head:[s,0,.02,.27],core:[o,0,0,.05],leftFist:[f,0,0,.25],rightFist:[p,0,0,.25],leftShoulder:[u,-.05,.05,.27],rightShoulder:[d,.05,.05,.27],leftKnee:[i,0,.05,.23],rightKnee:[a,0,.05,.23]}}},T9=new WeakMap;function E9(e){let[t,n]=e.size??[5,1.5],r=t/2,i=n/2;switch(e.shape){case`snake`:return[[-r,i],[r,i],[r,0],[-r*.6,0],[-r*.6,-i],[r,-i],[r+1e-4,-i-.6],[-r-.6,-i-.6],[-r-.6,i]];case`line`:return[[-r,.15],[r,.15],[r,-.15],[-r,-.15]];default:return[[-r,i],[r,i],[r,-i],[-r,-i]]}}function eS(e){let t=e.center,n=E9(e),r=n.length,i=[];for(let a=0;a<r;a++){let o=n[(a-1+r)%r],s=n[a],c=n[(a+1)%r],l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=Math.hypot(c[0]-s[0],c[1]-s[1]),d=Math.min(e.corner??.3,l/2,u/2),f=[s[0]+(o[0]-s[0])/l*d,s[1]+(o[1]-s[1])/l*d],p=[s[0]+(c[0]-s[0])/u*d,s[1]+(c[1]-s[1])/u*d];for(let e=0;e<=8;e++){let n=e/8,r=(1-n)*(1-n)*f[0]+2*(1-n)*n*s[0]+n*n*p[0],a=(1-n)*(1-n)*f[1]+2*(1-n)*n*s[1]+n*n*p[1];i.push({x:t[0]+r,y:t[1]+a,z:t[2]})}}i.push(i[0]);let a=[0];for(let e=1;e<i.length;e++)a.push(a[e-1]+nS(i[e],i[e-1]));return{pts:i,cum:a,len:a[a.length-1]}}function tS(e,t){if(!e.shape||e.shape===`lissajous`){let n=e.center,r=e.amp??[3,.9,.8],i=e.freq??[1,2,.5],a=e.phase??[0,0,0];return{x:n[0]+r[0]*Math.sin(i[0]*t+a[0]),y:n[1]+r[1]*Math.sin(i[1]*t+a[1]),z:n[2]+r[2]*Math.sin(i[2]*t+a[2])}}let n=T9.get(e);n||(n=eS(e),T9.set(e,n));let r=(t/(2*Math.PI)%1+1)%1*n.len,i=0,a=n.cum.length-1;for(;a-i>1;){let e=i+a>>1;n.cum[e]<=r?i=e:a=e}let o=n.cum[a]-n.cum[i]||1,s=(r-n.cum[i])/o,c=n.pts[i],l=n.pts[a];return{x:c.x+(l.x-c.x)*s,y:c.y+(l.y-c.y)*s,z:c.z+(l.z-c.z)*s}}var nS=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),rS=class{cfg;segmentCount;spacing;u=0;segments;constructor(e,t,n){this.cfg=e,this.segmentCount=t,this.spacing=n,this.segments=Array.from({length:t},()=>({x:0,y:0,z:0})),this.layout()}stretch(e){let t=.001;return nS(tS(this.cfg,e+t),tS(this.cfg,e-t))/(2*t)}advance(e,t){let n=t*e;for(;n>1e-6;){let e=Math.min(n,.05);this.u+=e/Math.max(1e-4,this.stretch(this.u)),n-=e}this.layout()}layout(){let e=this.u,t=tS(this.cfg,e),n=0;this.segments[0]=t;for(let r=1;r<this.segmentCount;r++){let i=r*this.spacing;for(;n<i;){e-=.004;let r=tS(this.cfg,e);n+=nS(r,t),t=r}this.segments[r]=t}}heading(e){let t=this.segments[Math.max(0,e-1)],n=this.segments[Math.min(this.segmentCount-1,e+1)],r=nS(t,n)||1;return{x:(t.x-n.x)/r,y:(t.y-n.y)/r,z:(t.z-n.z)/r}}},iS=class e{slotSegments;root=new U;motion;segs=[];mats=[];baseColors=[];critVecs;stars=new U;flash=0;windup=0;lunge=0;knock=0;stunned=0;dead=0;t=0;constructor(e,t,n,r){this.slotSegments=r,this.motion=new rS(e,t,n),this.critVecs=r.map(()=>new B);let i=this.mat(3116931),a=this.mat(2056024),o=this.mat(0xc9c27a),s=this.mat(8010346),c=new os({color:0xffe14d});for(let e=0;e<t;e++){let n=new U,r=e/(t-1),l=e===0?.62:.56-.36*r;e===0?(n.add(aS(.62,.42,.7,i,0,0,.05)),n.add(aS(.5,.16,.42,o,0,-.2,.18)),n.add(aS(.1,.1,.04,c,-.2,.1,.32)),n.add(aS(.1,.1,.04,c,.2,.1,.32)),n.add(aS(.08,.28,.08,s,-.18,.3,-.18)),n.add(aS(.08,.28,.08,s,.18,.3,-.18))):(n.add(aS(l,l*.85,.4,e%2?i:a,0,0,0)),n.add(aS(l*.7,l*.2,.36,o,0,-l*.42,0)),e%2==1&&e<t-2&&n.add(aS(.05,l*.5,.24,s,0,l*.6,0))),this.segs.push(n),this.root.add(n)}let l=new os({color:0xfff27a});for(let e=0;e<4;e++){let t=new G(new of(.07),l),n=e/4*Math.PI*2;t.position.set(Math.cos(n)*.4,0,Math.sin(n)*.4),this.stars.add(t)}this.stars.visible=!1,this.root.add(this.stars),this.layoutBody()}mat(e){let t=new wf({color:e});return this.mats.push(t),this.baseColors.push(new W(e)),t}get slotCount(){return this.slotSegments.length}static DESIGN_EYE=new B(0,1.6,0);setFrame(t,n){this.root.scale.setScalar(n),this.root.position.copy(t).addScaledVector(e.DESIGN_EYE,-n),this.root.updateMatrixWorld(!0)}critPos(e){let t=this.motion.segments[this.slotSegments[e]];return this.critVecs[e].set(t.x,t.y,t.z).multiplyScalar(this.root.scale.x).add(this.root.position)}anchor(){return this.critPos(1).clone()}advance(e,t){this.dead>0||this.motion.advance(e,t)}reset(){this.flash=this.windup=this.lunge=this.knock=this.stunned=this.dead=0}hitFlash(e=1){this.flash=Math.max(this.flash,e)}setWindup(e){this.windup=e}attack(){this.lunge=1}stagger(){this.knock=1}stun(e){this.stunned=e}die(){this.dead=1e-4}update(e){this.t+=e,this.flash=Math.max(0,this.flash-e*6),this.lunge=Math.max(0,this.lunge-e*3),this.knock=Math.max(0,this.knock-e*4),this.stunned=Math.max(0,this.stunned-e),this.dead>0&&(this.dead=Math.min(1,this.dead+e*1.5));let t=this.stunned>0?0:Math.max(0,(this.windup-.75)/.25);this.mats.forEach((e,n)=>{e.color.copy(this.baseColors[n]),t>0&&e.color.lerp(ux,t*dx),this.flash>0&&e.color.lerp(new W(0xffffff),this.flash)}),this.layoutBody()}tmp=new B;eye=new B(0,1.6,0);layoutBody(){let e=this.motion,t=this.stunned>0?0:Math.max(0,(this.windup-.6)/.4);for(let n=0;n<this.segs.length;n++){let r=this.segs[n],i=e.segments[n];r.position.set(i.x,i.y,i.z);let a=Math.max(0,1-n/5);a>0&&(this.tmp.copy(this.eye).sub(r.position).normalize(),r.position.addScaledVector(this.tmp,(this.lunge*1.6-this.knock*.3)*a),r.position.y+=t*.5*a),this.dead>0&&(r.position.y=vn.lerp(i.y,.25,this.dead));let o=e.heading(n);this.tmp.set(r.position.x+o.x,r.position.y+o.y,r.position.z+o.z),r.lookAt(this.tmp)}let n=this.segs[0].position;this.stars.visible=this.stunned>0,this.stars.position.set(n.x,n.y+.5,n.z),this.stars.rotation.y=this.t*5}};function aS(e,t,n,r,i,a,o){let s=new G(new xl(e,t,n),r);return s.position.set(i,a,o),s}var oS=new wf({color:0xc9d2de}),sS=new wf({color:8226710}),cS=new wf({color:9067058}),lS=new wf({color:5913120}),uS=new wf({color:3877408}),dS=new wf({color:0xd4a84a}),fS=new os({color:0xe8e2d0}),pS=new wf({color:0xc23a3a}),mS=new wf({color:3828432});function hS(e,t){let n=new U;n.add(gS(.035,.2,.035,cS,0,-.04,0)),n.add(gS(.042,.06,.042,e,0,-.1,0)),n.add(gS(.045,.03,.045,sS,0,.07,0));for(let[e,r,i]of[[0,.13,0],[.03,.2,-.5],[.09,.25,-1],[.16,.26,-1.6],[.22,.22,-2.2]]){let a=gS(.028,.085,.01,oS,e*t,r,0);a.rotation.z=i*t,n.add(a)}return n}function gS(e,t,n,r,i=0,a=0,o=0){let s=new G(new xl(e,t,n),r);return s.position.set(i,a,o),s}function _S(e,t,n,r,i){let a=new U;return a.add(gS(.035,.12,.035,i,0,-.06,0)),a.add(gS(t*2.2,.025,.05,r,0,.01,0)),a.add(gS(t,e,.015,n,0,.02+e/2,0)),a.add(gS(t*.6,t*.8,.014,n,0,.02+e+t*.25,0)),a}function vS(e){let t=new U,n=`melee`;switch(e){case`training_sword`:{let e=_S(.55,.05,cS,lS,uS);t.add(e);break}case`hunters_dagger`:t.add(_S(.22,.035,oS,sS,uS));break;case`greatsword`:{let e=_S(.95,.085,oS,dS,uS);e.children[0].scale.y=2.2,e.children[0].position.y=-.13,t.add(e);break}case`katana`:{let e=new U;e.add(gS(.032,.26,.032,uS,0,-.12,0));let n=new G(new Cl(.05,.05,.015,16),sS);n.position.y=.01,e.add(n),e.add(gS(.03,.5,.012,oS,0,.27,0));let r=gS(.028,.24,.012,oS,.012,.62,0);r.rotation.z=-.12,e.add(r),t.add(e);break}case`duelists_rapier`:{n=`thrust`;let e=new U;e.add(gS(.03,.13,.03,uS,0,-.07,0)),e.add(gS(.04,.03,.04,dS,0,-.15,0));let r=new G(new df(.06,14,8,0,Math.PI*2,0,Math.PI/2),dS);e.add(r);let i=gS(.012,.17,.012,dS,.05,-.07,0);i.rotation.z=.25,e.add(i),e.add(gS(.12,.012,.012,dS,0,.02,0)),e.add(gS(.014,.78,.008,oS,0,.42,0)),e.add(gS(.008,.06,.006,oS,0,.84,0)),t.add(e);break}case`sickle_pair`:{n=`dual`;let e=hS(mS,1);e.scale.setScalar(.6),e.name=`right`;let r=hS(pS,-1);r.scale.setScalar(.6),r.position.set(-.62,0,.02),r.name=`left`,t.add(e,r);break}case`twin_blades`:{let e=_S(.26,.03,oS,sS,uS),n=_S(.26,.03,oS,sS,uS);n.position.set(-.62,-.32,.05),n.rotation.z=.45,n.name=`left`,t.add(e,n);break}case`hunting_bow`:{n=`ranged`;let e=new U;e.add(gS(.035,.22,.035,lS,0,0,0));let r=gS(.03,.32,.03,cS,.05,.24,0);r.rotation.z=-.35;let i=gS(.03,.32,.03,cS,.05,-.24,0);i.rotation.z=.35,e.add(r,i),e.add(gS(.004,.76,.004,fS,.16,0,0));let a=gS(.012,.012,.5,cS,0,0,-.1);a.add(gS(.03,.03,.06,sS,0,0,-.27)),e.add(a),e.rotation.set(0,.25,.2),t.add(e);break}case`arbalest`:{n=`ranged`;let e=new U;e.add(gS(.07,.07,.6,lS,0,0,0)),e.add(gS(.7,.04,.05,sS,0,.02,-.26)),e.add(gS(.004,.004,.25,fS,-.3,.02,-.15)),e.add(gS(.004,.004,.25,fS,.3,.02,-.15)),e.add(gS(.016,.016,.42,oS,0,.05,-.12)),e.add(gS(.05,.12,.06,uS,0,-.08,.15)),e.add(gS(.03,.05,.12,dS,0,.07,.12)),t.add(e);break}default:t.add(_S(.3,.04,oS,sS,uS))}return{root:t,kind:n}}var yS=class{scene=new Si;camera=new Sm(55,1,.01,10);holder=new U;model=null;kind=`melee`;swing=0;bigSwing=0;t=0;hidden=!1;power=-1;powerShown=0;swingL=0;swingR=0;constructor(){this.scene.add(new um(0xc0d0ff,3154968,1.4));let e=new nh(0xffe0c0,1.2);e.position.set(1,2,1),this.scene.add(e),this.scene.add(this.holder)}setWeapon(e){this.model&&this.holder.remove(this.model);let{root:t,kind:n}=vS(e);this.model=t,this.kind=n,this.holder.add(t)}setAspect(e){this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.wide=e/(16/9)}wide=1;setPower(e){this.power=e}shot(e=2){this.swing=1,e===0?this.swingL=1:this.swingR=1}finisher(){this.bigSwing=1}update(e){if(this.t+=e,this.swing=Math.max(0,this.swing-e*7),this.swingL=Math.max(0,this.swingL-e*7),this.swingR=Math.max(0,this.swingR-e*7),this.bigSwing=Math.max(0,this.bigSwing-e/.3),!this.model)return;this.holder.visible=!this.hidden;let t=Math.sin(this.t*2.2)*.006;if(this.holder.position.set(.34*this.wide,-.3+t,-.6),this.model.scale.setScalar(1),this.kind===`melee`&&this.power>=0){this.powerShown+=(this.power-this.powerShown)*Math.min(1,e*14);let t=this.powerShown,n=Math.sin(this.swing*Math.PI)*.2,r=Math.sin(this.bigSwing*Math.PI);this.model.scale.setScalar(1+.3*t),this.holder.rotation.set(-1.4+t*1.35+n*.15-r*1.6,-1.2+t*1,-.05-t*.2+r*.3),this.holder.position.x+=.14+t*.02-r*.15,this.holder.position.y+=-.08+t*.06,this.holder.position.z-=.05+r*.15}else if(this.kind===`melee`){let e=Math.sin(this.swing*Math.PI),t=Math.sin(this.bigSwing*Math.PI);this.holder.rotation.set(-.35-e*.9-t*1.4,.35+e*.3,-.25-e*.5-t*.9),this.holder.position.x-=e*.08+t*.18,this.holder.position.z-=t*.15;let n=this.model.getObjectByName(`left`);n&&(n.rotation.x=-Math.sin(this.swing*Math.PI)*.8)}else if(this.kind===`thrust`){let e=Math.sin(this.swing*Math.PI),t=Math.sin(this.bigSwing*Math.PI);this.holder.rotation.set(-1.1-e*.15-t*.2,.02-e*.12,-.12),this.holder.position.x-=e*.05+t*.12,this.holder.position.z-=e*.16+t*.3,this.holder.position.y+=e*.03}else if(this.kind===`dual`){let e=Math.sin(this.bigSwing*Math.PI);this.holder.rotation.set(-.3-e*.6,0,0),this.holder.position.y-=.06;let t=this.model.getObjectByName(`right`),n=this.model.getObjectByName(`left`),r=Math.max(Math.sin(this.swingR*Math.PI),e),i=Math.max(Math.sin(this.swingL*Math.PI),e);t&&(t.rotation.set(-r*1.1,0,.25-r*.4),t.position.set(.04-r*.05,0,-r*.08)),n&&(n.rotation.set(-i*1.1,0,-.25+i*.4),n.position.set(-.7*this.wide+i*.05,0,.02-i*.08))}else{let e=this.bigSwing>.5?(1-this.bigSwing)*2:this.bigSwing*2,t=this.swing+(this.bigSwing>0&&this.bigSwing<=.5?this.bigSwing*2:0);this.holder.rotation.set(.05+t*.12,.08,0),this.holder.position.z+=t*.05+e*.12}}},bS=new Set;function xS(e){let t=Math.max(1,Math.round(e*2)/2),n=`blade-edge-${String(t).replace(`.`,`_`)}`;if(!bS.has(t)&&typeof document<`u`){let e=document.getElementById(`blade-edges`);if(!e){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.id=`blade-edges`,t.setAttribute(`width`,`0`),t.setAttribute(`height`,`0`),t.setAttribute(`aria-hidden`,`true`),t.style.position=`absolute`,document.body.appendChild(t),e=t}let r=(t/1.5).toFixed(2),i=Math.max(.5,t/3).toFixed(2);e.insertAdjacentHTML(`beforeend`,`<filter id="${n}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${r}" result="b"/><feComponentTransfer in="b" result="m1"><feFuncA type="linear" slope="10" intercept="-0.5"/></feComponentTransfer><feMorphology in="SourceAlpha" operator="dilate" radius="${i}" result="m2"/><feComposite in="m1" in2="m2" operator="over" result="m"/><feFlood flood-color="#04102e"/><feComposite in2="m" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`),bS.add(t)}return`url(#${n})`}function SS(e=document.documentElement){e.style.setProperty(`--edge-hud`,xS(4)),e.style.setProperty(`--edge-count`,xS(6))}function CS(e){return Math.round(Math.min(20,13+Math.max(0,e)*.8))}var wS=1.35,TS=e=>/^[\d,]+$/.test(e),ES=.07;function eC(e,t,n=ES){e.style.setProperty(`--edge`,xS(t*n))}function tC(e){return Math.round(Math.min(96,44+Math.max(0,e)*1.6))}var nC=class{total=0;combo=0;add(e){this.total+=Math.max(0,e)}hitLanded(){this.combo++}broken(){this.combo=0}reset(){this.total=0,this.combo=0}},rC=22,iC=class{layer;project;ui=1;counter=new nC;items=[];totalEl;comboEl;constructor(e,t,n){this.layer=e,this.project=t,this.totalEl=n.querySelector(`.dc-total .v`),this.comboEl=n.querySelector(`.dc-combo .v`),SS(),this.render()}marker(e,t,n=!1){let r=document.createElement(`div`);r.className=`hf-marker hf-${e}${n?` weak`:``}`,r.style.setProperty(`--rot`,`${Math.round(Math.random()*30-15)}deg`),this.add({el:r,pos:t,age:0,life:.22,kind:`marker`})}hit(e,t,n,r=``){this.counter.add(t),this.counter.hitLanded(),this.render(t>=10?`punch`:`bump`);let i=document.createElement(`div`),a=TS(e);i.className=`hf-num ${r}${a?` blade`:``}`,i.textContent=e;let o=CS(t)*this.ui*(a?wS:1);i.style.fontSize=`${o}px`,a&&eC(i,o),this.add({el:i,pos:n,age:0,life:.6,kind:`num`})}broken(){this.counter.combo!==0&&(this.counter.broken(),this.render(`drop`))}finisher(e,t,n){let r=document.createElement(`div`),i=TS(e);r.className=`hf-num hf-fin${i?` blade`:``}`,r.textContent=e;let a=tC(t)*this.ui*(i?wS:1);r.style.fontSize=`${a}px`,i&&eC(r,a,ES*.8);let o=n.clone();this.add({el:r,pos:()=>o,age:0,life:1,kind:`fin`}),this.counter.add(t),this.render(t>=10?`punch`:`bump`)}clear(){for(let e of this.items)e.el.remove();this.items=[],this.counter.reset(),this.render()}update(e){for(let t=this.items.length-1;t>=0;t--){let n=this.items[t];n.age+=e;let r=n.age/n.life;if(r>=1){n.el.remove(),this.items.splice(t,1);continue}let i=this.project(n.pos());if(n.el.style.left=`${i.x}px`,n.el.style.top=`${i.y}px`,n.kind===`marker`)n.el.style.opacity=String(1-r),n.el.style.transform=`translate(-50%, -50%) rotate(calc(var(--base, 0deg) + var(--rot))) scale(${((.8+r*.5)*this.ui).toFixed(3)})`;else{let e=n.kind===`fin`?10+r*40:rC+r*14;n.el.style.transform=`translate(-50%, calc(-50% - ${(e*this.ui).toFixed(1)}px))`;let t=n.kind===`fin`?.6:.45;n.el.style.opacity=String(r>t?1-(r-t)/(1-t):1)}}}render(e){if(this.totalEl.textContent=String(Math.round(this.counter.total)),this.comboEl.textContent=this.counter.combo>0?`${this.counter.combo}`:`0`,!e)return;let t=(e,t)=>{e.classList.remove(`bump`,`punch`,`drop`),e.offsetWidth,e.classList.add(t)};e===`drop`?t(this.comboEl,`drop`):(t(this.totalEl,e),t(this.comboEl,`bump`))}add(e){this.layer.appendChild(e.el),this.items.push(e);let t=this.project(e.pos());e.el.style.left=`${t.x}px`,e.el.style.top=`${t.y}px`,e.el.style.transform=`translate(-50%, -50%)`,e.kind===`num`&&(e.el.style.transform=`translate(-50%, calc(-50% - ${rC*this.ui}px))`)}};function aC(){let e=new U,t=new W(8362171),n=new xi(9348804,18,75);e.add(new um(0xd8e4ff,4864560,1.5));let r=new nh(0xffe2b8,1.6);r.position.set(8,14,4),e.add(r);let i=new wf({color:8023650}),a=new wf({color:6971221}),o=new wf({color:5129792}),s=new wf({color:6257222}),c=new wf({color:7308452}),l=new wf({color:0xe6edf6}),u=new wf({color:0xf2f5fa,transparent:!0,opacity:.85}),d=new wf({color:7031338}),f=oC(7),p=new xl(1.96,.4,1.96);for(let t=-6;t<=6;t++)for(let n=-8;n<=6;n++){let r=n<=-8+Math.round(f()*1.5);if(n===-8&&f()<.4)continue;let o=new G(p,(t+n)%2==0?i:a);if(o.position.set(t*2,-.2-f()*.08-(r?.15:0),n*2),e.add(o),f()<.18){let r=new G(new xl(.5,.12,.4),s);r.position.set(t*2+f()-.5,.04,n*2+f()-.5),e.add(r)}}for(let t=-6;t<=6;t++){let n=14+f()*6,r=new G(new xl(2,n,2),o);r.position.set(t*2,-n/2-.4,-17-f()*1.5),e.add(r)}for(let t of[-1,1])for(let n=-16;n<=8;n+=3){let r=6+f()*7,o=new G(new xl(3+f()*2,r,3.2),f()<.5?i:a);o.position.set(t*(13+f()*2),r/2-.4,n),e.add(o)}for(let[t,n,r]of[[-11,-24,16],[9,-28,20],[-3,-38,24],[16,-40,18],[-18,-34,14]]){for(let o=0;o<3;o++){let s=3.2-o*.8,c=new G(new xl(s,r/3,s),o%2?a:i);c.position.set(t+(f()-.5)*.6,-6+r/3*(o+.5),n),e.add(c)}for(let i=0;i<6;i++){let a=new G(new xl(1.6,.12,.14),d);a.position.set(t,-6+r+.1,n),a.rotation.set(0,i/6*Math.PI,.15),e.add(a)}}for(let t=0;t<9;t++){let n=-60+t*15+(f()-.5)*6,r=22+f()*20,i=14+f()*8,a=new G(new xl(i,r,8),c);a.position.set(n,-10+r/2,-70-f()*10),a.rotation.z=(f()-.5)*.15,e.add(a);let o=new G(new xl(i*.45,3,8.2),l);o.position.set(n,-10+r-1,a.position.z+.1),e.add(o)}for(let t=0;t<14;t++){let t=new G(new xl(6+f()*8,.8+f()*.8,3+f()*3),u);t.position.set((f()-.5)*80,-4+f()*18,-26-f()*40),e.add(t)}return{group:e,sky:t,fog:n}}function oC(e){let t=e;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var J=e=>document.getElementById(e),sC=J(`view`),cC=new Sy({canvas:sC,antialias:!0,powerPreference:`high-performance`}),lC=new Si,Y=new Sm(70,1,.05,100);Y.rotation.order=`YXZ`;var uC=-8,dC=new B(0,1.6,-4);Y.position.copy(dC);var fC=new yS;cC.autoClear=!1;var{torches:pC,setTheme:mC}=function(e){let t=new U,n=aC();e.add(t,n.group);let r=t,i=new xi(724244,12,34),a=new W(724244);r.add(new um(0x9aa8d8,3154968,1.1));let o=new nh(0xbcc8ff,1);o.position.set(-4,10,6),r.add(o);let s=new wf({color:3816776}),c=new wf({color:3356223}),l=new wf({color:2763829}),u=new wf({color:4867904}),d=new xl(1.96,.2,1.96);for(let e=-7;e<=7;e++)for(let t=-12;t<=6;t++){let n=new G(d,(e+t)%2==0?s:c);n.position.set(e*2,-.1-Math.random()*.03,t*2),r.add(n)}let f=new xl(2,1,1);for(let e=0;e<7;e++)for(let t=-14;t<=14;t+=2){let n=new G(f,l);n.position.set(t+e%2,e+.5,-24+(Math.random()-.5)*.08),r.add(n)}let p=new xl(1,1,2);for(let e of[-14,14])for(let t=0;t<7;t++)for(let n=-24;n<=12;n+=2){let i=new G(p,l);i.position.set(e+(Math.random()-.5)*.08,t+.5,n+t%2),r.add(i)}let m=new xl(1.2,7,1.2);for(let[e,t]of[[-6,-6],[6,-6],[-6,-16],[6,-16]]){let n=new G(m,l);n.position.set(e,3.5,t),r.add(n)}for(let e=0;e<40;e++){let e=.2+Math.random()*.7,t=new G(new xl(e,e*.7,e),u),n=Math.random()<.5?-1:1;t.position.set(n*(4+Math.random()*8),e*.3,-2-Math.random()*20),t.rotation.set(Math.random(),Math.random()*3,Math.random()),r.add(t)}let h=[],g=new os({color:0xffa040});for(let[e,t]of[[-5.3,-6],[5.3,-6],[-5.3,-16],[5.3,-16]]){let n=new G(new xl(.2,.3,.2),g);n.position.set(e,2.6,t),r.add(n);let i=new Em(0xff8a30,6,12,1.6);i.position.copy(n.position),r.add(i),h.push(i)}let _=r=>{t.visible=r===`dungeon`,n.group.visible=r===`cliffs`,e.background=r===`cliffs`?n.sky:a,e.fog=r===`cliffs`?n.fog:i};return _(`dungeon`),{torches:h,setTheme:_}}(lC);function hC(e){return $&&$.id!==`quickhunt`&&!$.id.startsWith(`daily`)?$.id===`encounter2`?`cliffs`:`dungeon`:$?[`cave_spider`,`giant_serpent`,`harpy`,`harpy_matriarch`,`storm_harpy`].includes(e)?`cliffs`:`dungeon`:e.startsWith(`harpy`)?`cliffs`:`dungeon`}var gC=new Sx(f4(`goblin_scout`).critSlots);gC.root.position.set(0,0,uC),lC.add(gC.root),gC.captureRestPose();var _C=[],vC=new Map;function yC(){for(let[e,t]of _C){let n=vC.get(e);n&&!e.wearsModel&&(e.wear(n,f4(t).modelAim),e.captureRestPose())}}var bC=u4(`giant_serpent`),xC=new iS(bC.path,bC.segments,bC.spacing,bC.slotSegments);lC.add(xC.root);var SC=new B(0,1.6,2);xC.setFrame(SC,1);var CC=e=>(lC.add(e.root),e.placeAt(0,0,uC),e),wC=CC(new gx(f4(`skeleton_archer`).critSlots)),TC=CC(new _x(f4(`stone_golem`).critSlots)),EC=CC(new vx(f4(`cave_spider`).critSlots)),ew=CC(new yx(f4(`goblin_chieftain`).critSlots)),tw=e=>(lC.add(e.root),e.placeAt(0,.45,uC),e),nw=tw(new bx(f4(`harpy`).critSlots)),rw=tw(new bx(f4(`harpy_matriarch`).critSlots,!0)),iw=CC(new xx(f4(`training_dummy`).critSlots)),aw=CC(new S9(f4(`shaft_bats`).critSlots)),ow=CC(new C9(f4(`ore_crawlers`).critSlots)),sw=CC(new w9(f4(`deep_warden`).critSlots)),cw=new Sx(f4(`goblin_sneak`).critSlots);cw.root.position.set(0,0,uC),lC.add(cw.root),cw.captureRestPose(),_C.push([gC,`goblin_scout`],[cw,`goblin_sneak`]),function(){if(!new URLSearchParams(location.search).has(`boxgoblin`))for(let[e]of _C)y9().then(t=>{vC.set(e,t),Cw!==`playing`&&yC()}).catch(e=>console.warn(`Goblin model failed to load; using the box goblin.`,e))}();var lw=CC(new gx(f4(`skeleton_veteran`).critSlots)),uw=tw(new bx(f4(`storm_harpy`).critSlots)),dw=new x9;lC.add(dw.root),dw.place(new B(0,1.6,-4),3);var fw={goblin_scout:gC,skeleton_archer:wC,dire_wolf_pack:dw,stone_golem:TC,cave_spider:EC,giant_serpent:xC,goblin_chieftain:ew,harpy:nw,harpy_matriarch:rw,training_dummy:iw,shaft_bats:aw,ore_crawlers:ow,deep_warden:sw,goblin_sneak:cw,skeleton_veteran:lw,storm_harpy:uw};(function(e){try{let t=`sss.fresh.${e}`;if(localStorage.getItem(t))return 0;let n=localStorage.getItem(gb),r=n?JSON.parse(n).length:0;return n&&r&&localStorage.setItem(`sss-aimer.runs.archive-before-${e}`,n),localStorage.removeItem(gb),localStorage.removeItem(`sss.sentUpTo`),localStorage.setItem(t,new Date().toISOString()),r}catch{return 0}})(`b15`);var X=function(){try{let e=localStorage.getItem(m8);if(e){let t=JSON.parse(e),n={...h8,...t};return t.game||(n.game=`valorant`,n.gameSens=_8(n.cmPer360,n.dpi),n.gameFov=n.hFovDeg,n.aimSetupDone=!0),n}}catch{}return{...h8}}(),pw=Math.random().toString(36).slice(2,8),mw=(()=>{try{let e=JSON.parse(localStorage.getItem(`sss.launches`)??`[]`);e.push(new Date().toISOString());let t=e.slice(-300);return localStorage.setItem(`sss.launches`,JSON.stringify(t)),t}catch{return[]}})();fw[X.mobId]||(X.mobId=`goblin_scout`);var hw=f4(X.mobId),Z=fw[hw.id];function gw(e){hw=f4(e),Z=fw[e];for(let[t,n]of Object.entries(fw))n.root.visible=t===e;J(`mob-name`).innerHTML=`${hw.name} <span class="rank">${i4(X.rank).label}</span>`,e===`giant_serpent`?dC.copy(SC):(dC.set(0,1.6,uC+d4(X.weaponId).rangeM+(Z.standBack??0)),Z.place?.(dC,d4(X.weaponId).rangeM)),Y.position.copy(dC),xw.yaw=0,xw.pitch=e===`giant_serpent`?.03:Math.atan2((Z.lookHeight??1.25)-1.6,dC.z-uC)}var _w=Array.from({length:Math.max(...Object.values(fw).map(e=>e.slotCount))},()=>new ax);_w.forEach(e=>lC.add(e.group));var vw=new lx;lC.add(vw.group);var yw=()=>_w.forEach(e=>e.hide()),bw=new wy;bw.volume=X.volume;var xw=new y8(sC),Sw=function(){let e=new p2({title:`Tuning (all numbers are guesses)`}),t={},n=[],r=e.addFolder(`Current fight`),i={gui:e,overrides:t,bind(e){n.forEach(e=>e.destroy()),n=[];let i=e.holdSec>0?[...m2,...h2]:m2;for(let[a,o,s,c,l]of i){let i=r.add(e,a,o,s,c).name(l).onChange(e=>{t[a]=e});n.push(i)}n.push(r.add(e,`spawnAllAtOnce`).name(`All crit points at once`).onChange(e=>{t.spawnAllAtOnce=e})),e.holdSec>0&&n.push(r.add(e,`slipMode`,{"Decay (default)":`decay`,Pause:`pause`,Reset:`reset`}).name(`Slip off a point`).onChange(e=>{t.slipMode=e}),r.add(e,`fireMode`,{"Hold mouse button (default)":`hold`,"Aim only, no button":`aim`}).name(`Tracking input`).onChange(e=>{t.fireMode=e})),n.push(r.add(e,`expiryCostsCharge`).name(`Timeout costs a stage`).onChange(e=>{t.expiryCostsCharge=e}))},setVisible(t){e.domElement.style.display=t?``:`none`}};return e.add({reset(){for(let e of Object.keys(t))delete t[e];console.info(`[tuning] Overrides cleared. Next run uses the data files.`)}},`reset`).name(`Reset overrides (next run)`),i}();s4.some(e=>e.id===X.weaponId)||(X.weaponId=s4[0].id),gw(X.mobId),document.addEventListener(`contextmenu`,e=>{let t=e.target;(!t||t.tagName!==`TEXTAREA`&&t.tagName!==`INPUT`)&&e.preventDefault()},{capture:!0});var Cw=`menu`,Q=null,ww=null,Tw=0,Ew=0,eT=0,tT=!1,nT=!1,rT=-1,iT=!0,aT=0,oT=0,sT=0,cT=null,lT=new B,uT=new iC(J(`floaters`),e=>(lT.copy(e).project(Y),{x:(lT.x*.5+.5)*window.innerWidth,y:(-lT.y*.5+.5)*window.innerHeight}),J(`dmg-counter`)),dT=[],fT=new xl(.02,.02,.5),pT=new os({color:0xfff0c0}),mT={cm:J(`s-cm`),val:J(`s-val`),dpi:J(`s-dpi`),fov:J(`s-fov`),vol:J(`s-vol`),xc:J(`s-xc`),xs:J(`s-xs`)},hT=J(`s-game`),gT=J(`s-name`);hT.innerHTML=u8.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``),hT.value=X.game,gT.value=X.testerName,mT.val.value=String(+X.gameSens.toFixed(4)),mT.dpi.value=String(X.dpi),mT.fov.value=String(+X.gameFov.toFixed(2));function _T(){let e=d8(hT.value);J(`s-sens-label`).textContent=e.yaw>0?`${e.label} sensitivity`:`cm per 360° turn`,J(`s-fov-label`).textContent=e.fixedFov===void 0?e.id===`apex`?`Apex FOV setting`:e.id===`overwatch`?`Overwatch FOV setting`:`Horizontal FOV`:`FOV (${e.fovLabel})`,mT.fov.disabled=e.fixedFov!==void 0,e.fixedFov!==void 0&&(mT.fov.value=String(e.defaultFov)),mT.dpi.closest(`label`).classList.toggle(`hidden`,e.yaw<=0);let t=ST(mT.dpi.value,100,32e3,1600),n=f8(e.id,ST(mT.val.value,.001,200,e.defaultSens),t),r=p8(e.id,ST(mT.fov.value,60,130,e.defaultFov));mT.cm.value=n.toFixed(2),J(`s-derived`).textContent=`= ${n.toFixed(1)} cm per 360° turn, ${r.toFixed(0)}° horizontal FOV.`}hT.addEventListener(`change`,()=>{let e=d8(hT.value);mT.val.value=String(e.defaultSens),mT.fov.value=String(e.defaultFov),_T()}),_T(),mT.vol.value=String(X.volume),mT.xc.value=X.crosshairColor;var vT=J(`s-quality`),yT=J(`s-fpscap`);vT.value=X.quality,yT.value=String(X.fpsCap);function bT(){cC.setPixelRatio(function(e,t){return e===`high`?Math.min(Math.max(1,t||1),2):e===`medium`?1:.75}(X.quality,window.devicePixelRatio)),pC.forEach(e=>e.visible=X.quality!==`low`)}vT.addEventListener(`change`,()=>{X.quality=vT.value===`low`?`low`:vT.value===`medium`?`medium`:`high`,g8(X),bT(),Ck()}),yT.addEventListener(`change`,()=>{X.fpsCap=Number(yT.value)||0,g8(X)}),mT.xs.value=String(X.crosshairSize);function xT(){X.dpi=ST(mT.dpi.value,100,32e3,1600);let e=d8(hT.value);X.game=e.id,X.gameSens=ST(mT.val.value,.001,200,e.defaultSens),X.gameFov=ST(mT.fov.value,60,130,e.defaultFov),X.testerName=gT.value.trim().slice(0,40),X.cmPer360=f8(X.game,X.gameSens,X.dpi),X.hFovDeg=p8(X.game,X.gameFov),X.volume=ST(mT.vol.value,0,1,.7),X.crosshairColor=mT.xc.value,X.crosshairSize=ST(mT.xs.value,2,16,4),xw.radPerCount=v8(X),bw.volume=X.volume;let t=J(`crosshair`);t.style.width=t.style.height=`${X.crosshairSize}px`,t.style.background=X.crosshairColor,g8(X),Ck()}for(let e of[mT.val,mT.dpi,mT.fov])e.addEventListener(`input`,_T);Object.values(mT).forEach(e=>e.addEventListener(`change`,xT)),hT.addEventListener(`change`,xT),gT.addEventListener(`change`,xT);function ST(e,t,n,r){let i=Number(e);return Number.isFinite(i)?Math.min(n,Math.max(t,i)):r}var CT=J(`s-sight`);CT.value=X.sightMode,CT.addEventListener(`change`,()=>{X.sightMode=CT.value===`toggle`?`toggle`:`hold`,g8(X)}),J(`open-settings`).onclick=()=>{J(`settings`).classList.remove(`welcome`),J(`setup-intro`).classList.add(`hidden`),J(`settings-title`).textContent=`Settings`,J(`close-settings`).textContent=`Done`,J(`settings`).classList.remove(`hidden`)},J(`close-settings`).onclick=()=>{gT.value.trim()?(J(`name-need`).classList.add(`hidden`),J(`settings-check`).classList.add(`hidden`),xT(),J(`settings`).classList.add(`hidden`),J(`settings`).classList.remove(`welcome`),X.aimSetupDone||(X.aimSetupDone=!0,g8(X))):(J(`name-need`).classList.remove(`hidden`),gT.focus())};var wT=J(`s-debug`);wT.checked=X.debug;function TT(){document.body.classList.toggle(`debug`,X.debug),Sw.setVisible(X.debug&&Cw!==`playing`&&!tT)}wT.addEventListener(`change`,()=>{X.debug=wT.checked,g8(X),TT(),nE(),iE()});var ET=J(`s-autofs`);ET.checked=X.autoFullscreen,ET.addEventListener(`change`,()=>{X.autoFullscreen=ET.checked,g8(X)});async function eE(){if(!document.fullscreenElement)try{await document.documentElement.requestFullscreen({navigationUI:`hide`})}catch{}}function tE(){document.querySelectorAll(`.fs-btn`).forEach(e=>{e.classList.contains(`icon-btn`)?(e.innerHTML=b4.fullscreen,e.title=document.fullscreenElement?`Exit fullscreen`:`Fullscreen`):e.textContent=document.fullscreenElement?`Exit fullscreen`:`Fullscreen`})}tE(),document.querySelectorAll(`.fs-btn`).forEach(e=>e.addEventListener(`click`,async()=>{document.fullscreenElement?await document.exitFullscreen().catch(()=>{}):await eE()})),document.addEventListener(`fullscreenchange`,()=>{tE(),Ck()});function nE(){let e=J(`mobs`);e.innerHTML=``;for(let t of c4){let n=document.createElement(`div`);n.className=`mob`+(t.id===X.mobId?` sel`:``),n.innerHTML=`<div class="wname">${t.name}${t.role===`boss`?` <span class="rank">BOSS</span>`:``}</div><div class="wtier">${t.aimConcept}</div>${X.debug?`<div class="wdrill">${t.drill}</div>`:``}`,n.onclick=()=>{X.mobId=t.id,g8(X),gw(t.id),bw.unlock(),bw.click(),nE(),iE()},e.appendChild(n)}J(`start`).textContent=`Fight: ${hw.name}`}function rE(e){let t=u4(X.mobId),n=p4(hw,e),r=e.sizeMul*3/e.rangeM;return`${n.targetsPerChain} pts · ${+n.waveLifetimeSec.toFixed(1)} s · size ×${r.toFixed(2)} · ${e.rangeM} m${t?` · hold ${+(e.holdSec*t.holdMul).toFixed(2)} s`:``}<br/>damage/chain ${(n.hitDamage*n.targetsPerChain+n.finisherDamage).toFixed(1)} (hits ${Math.round(e.hitShare*100)}%) · ×${e.finisherMul}`}function iE(){for(let e of[`standard`,`special`]){let t=J(`weapons-${e}`);t.innerHTML=``;for(let n of s4.filter(t=>t.group===e)){let e=document.createElement(`div`);e.className=`weapon`+(n.id===X.weaponId?` sel`:``),e.title=n.blurb,e.innerHTML=`
        <div class="wicon">${v4(n.id)}</div>
        <div class="wname">${n.name}</div>
        <div class="wtier">${`◆`.repeat(n.tier)}${`◇`.repeat(4-Math.min(4,n.tier))}</div>
        <div class="wplay">${n.tagline}</div>
        <button class="winfo" title="How it works">?</button>
        ${X.debug?`<div class="wstats">${rE(n)}</div>`:``}`,e.onclick=()=>aE(n.id),e.querySelector(`.winfo`).onclick=e=>{e.stopPropagation(),aE(n.id),oE(n)},t.appendChild(e)}}}function aE(e){X.weaponId=e,g8(X),gw(X.mobId),bw.unlock(),bw.click(),iE(),bE()}function oE(e){J(`wi-icon`).innerHTML=v4(e.id),J(`tut-title`).textContent=e.name,J(`wi-tier`).textContent=`${`◆`.repeat(e.tier)}${`◇`.repeat(4-Math.min(4,e.tier))} ${e.tierLabel}`,J(`wi-blurb`).textContent=e.blurb,J(`tut-lines`).innerHTML=e.tutorial.map(e=>`<li>${e}</li>`).join(``),J(`tut-lines`).classList.add(`hidden`),J(`wi-more`).classList.toggle(`hidden`,e.tutorial.length===0),J(`tutorial`).classList.remove(`hidden`)}J(`wi-more`).onclick=()=>{J(`tut-lines`).classList.remove(`hidden`),J(`wi-more`).classList.add(`hidden`)},J(`tut-ok`).onclick=()=>J(`tutorial`).classList.add(`hidden`),J(`wi-dummy`).onclick=()=>{J(`tutorial`).classList.add(`hidden`),TE(`dummy`)};function sE(){let e=J(`ranks`);e.innerHTML=``;for(let t of n4){let n=document.createElement(`button`);n.className=`rank-btn`+(t.id===i4(X.rank).id?` sel`:``),n.innerHTML=`<span class="rl">${t.label}</span>`,n.title=`${t.label}: points x${t.sizeMul} size, monsters x${t.speedMul} speed`,n.onclick=()=>{X.rank=t.id,g8(X),bw.unlock(),bw.click(),sE(),bE(),gw(X.mobId)},e.appendChild(n)}}sE(),nE(),iE();var cE=null;function lE(){let e=Array.from({length:m4},(e,t)=>t+1);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return{id:Math.random().toString(36).slice(2,8),order:e,index:0}}var $=null,uE=!1,dE=-1,fE=.7,pE=3*fE,mE=0;function hE(){return cE||uE?`B`:$?.id===`quickhunt`?`L${gE()}`:$?.id.startsWith(`daily`)?`B`:i4(X.rank).id}function gE(e=X.weaponId){return X.qhLevels[e]??(S2.mediumLevel-S2.minLevel,S2.mediumLevel)}function _E(e){X.qhLevels={...X.qhLevels,[X.weaponId]:e},g8(X)}function vE(e){if(e===`quickhunt`)return{id:e,name:`Quick Hunt`,rooms:ib(),room:0,hp:100,results:[]};if(e.startsWith(`daily`))return{id:e,name:x2.daily.name,rooms:ob(e.slice(6)),room:0,hp:100,results:[]};let t=x2.gates.find(t=>t.id===e)??x2.gates[0],n=new Set,r=t.rooms.map(e=>{if(e!==`random`)return e;let r=x2.randomPool.filter(e=>!n.has(e)&&!t.rooms.includes(e)),i=r[Math.floor(Math.random()*r.length)];return n.add(i),i});return{id:t.id,name:t.name,rooms:r,room:0,hp:100,results:[]}}function yE(e,t,n=i4(X.rank).id){let r=lb()[cb(e,t,X.weaponId,n)];return r&&Number.isFinite(r.best)?` · Best ${r.best.toFixed(1)} s`:``}function bE(){let e=J(`gates-quick`);e.innerHTML=``;let t=J(`gates`);t.innerHTML=``;{let t=document.createElement(`div`);t.className=`mob gate quick`,t.title=`About a minute of aiming: three monsters, then a boss, different every time.`;let n=gE();t.innerHTML=`<div class="gicon">${y4.quickhunt}</div><div class="gtext"><div class="wname">Quick Hunt <span class="qh-level" title="Goes up after a strong clear, down after a loss">Level ${n}</span></div><div class="wdrill">Mixed · about 1 min${yE(`gate`,`quickhunt`,`L${n}`)}</div><div class="qh-ctl"><button class="qh-lower ghost" ${n<=S2.minLevel?`disabled`:``} title="One level easier">▼ Lower</button><button class="qh-lock ghost${X.qhLocked?` on`:``}" title="Keep this level">${X.qhLocked?`Locked`:`Lock level`}</button></div></div><button class="go primary">${b4.play}<span>Start</span></button>`,t.onclick=()=>void TE(`gate`,`quickhunt`),t.querySelector(`.qh-lower`).onclick=e=>{e.stopPropagation(),_E(Math.max(S2.minLevel,n-1)),bE()},t.querySelector(`.qh-lock`).onclick=e=>{e.stopPropagation(),X.qhLocked=!X.qhLocked,g8(X),bE()},e.appendChild(t)}{let t=ab(),n=`daily-${t}`,r=document.createElement(`div`);r.className=`mob gate daily`,r.title=`Today's gate: the same monsters for every player. A new one every day.`;let i=new Date(`${t}T12:00:00Z`).toLocaleDateString(void 0,{month:`short`,day:`numeric`,timeZone:`UTC`});r.innerHTML=`<div class="gicon">${y4.daily}</div><div class="gtext"><div class="wname">${x2.daily.name}</div><div class="wdrill">${i} · Medium · same for everyone${yE(`gate`,n,`B`)}</div></div><button class="go primary">${b4.play}<span>Start</span></button>`,r.onclick=()=>void TE(`gate`,n),e.appendChild(r)}for(let e of x2.gates){let n=document.createElement(`div`);n.className=`mob gate`,n.title=e.blurb;let[,r]=e.name.split(`: `),i=e.id===`encounter2`?`Tracking`:e.id===`encounter3`?`Mixed`:`Clicking`;n.innerHTML=`<div class="gicon">${y4[e.id]??``}</div><div class="gtext"><div class="wname">${r??e.name}</div><div class="wdrill">${i} · ${e.rooms.length-1} monsters + boss${yE(`gate`,e.id)}</div></div><button class="go primary">${b4.play}<span>Start</span></button>`,n.onclick=()=>void TE(`gate`,e.id),t.appendChild(n)}}bE();var xE=[`holdSec`,`trackSpeed`,`missAfterSec`,`slipMode`,`slipDecayPerSec`,`fireMode`,`stunSpeedMul`];function SE(){yC();let e=d4(X.weaponId);$?gw($.rooms[$.room]):uE?gw(`training_dummy`):hw.id!==X.mobId&&gw(X.mobId),mC(hC(hw.id));let t=p4(hw,e,hE()),n={...Sw.overrides};if(t.holdSec<=0)for(let e of xE)delete n[e];let r=cE?h4(t,cE.order[cE.index],hw.id):$?t:{...t,...n};CE(r),Q=new v2(r,Z.slotCount,Math.random,e=>Z.critPos(e)),$&&(Q.playerHp=$.hp),Sw.bind(Q.knobs),ww={version:1,startedAt:new Date().toISOString(),weaponId:e.id,mobId:hw.id,settings:{cmPer360:X.cmPer360,dpi:X.dpi,hFovDeg:X.hFovDeg,rawInput:!1},knobs:{...r},balanceVersion:eb,rank:r.rank,session:pw,tuning:cE?{mode:`blind`,sessionId:cE.id,level:cE.order[cE.index],runInSession:cE.index+1}:$?{mode:`gate`,gateId:$.id,room:$.room+1,rooms:$.rooms.length}:{mode:`normal`},events:[]},fC.setWeapon(e.id),rD(!1),xw.yaw=0,xw.pitch=Z===xC?.03:Math.atan2((Z.lookHeight??1.25)-1.6,dC.z-uC),Tw=0,J(`weapon-label`).textContent=cE?`${e.name} · Blind test ${cE.index+1}/${m4}`:``,sD(Q.chainSize),J(`room-tag`).textContent=$?`${$.name.split(`: `).pop()} · ${$.room+1}/${$.rooms.length}`:uE?`Training dummy · Esc to leave`:``,$&&$.room!==0||(mE=0);let i=hw.role===`boss`;J(`mob-panel`).classList.toggle(`hidden`,!i),J(`mob-float`).classList.toggle(`hidden`,i),wD(),dE=uE||$&&$.room>0?-1:0,yw(),rT=-1,iT=!0,sT=0,uT.clear(),J(`fin-bars`).classList.remove(`on`),J(`vignette`).classList.remove(`phase`),J(`phase-banner`).classList.remove(`go`),cT=null,fC.hidden=!1,document.body.classList.remove(`cinematic`),eO(Q),oT=Q.mobHp,J(`charge`).classList.remove(`full`,`power`),aD(Q.drain()),wE(`playing`)}function CE(e){if(Z.reset(),Z===xC)dC.copy(SC),xC.setFrame(dC,e.trackDistanceM/bC.designDistanceM);else{let t=e.rangeM+(Z.standBack??0);dC.set(0,1.6,uC+t),Z.place?.(dC,e.rangeM),Z instanceof hx&&(Z.setDistance(t),Z.railSec=e.critRailSec)}Y.position.copy(dC)}function wE(e){Cw=e,J(`menu`).classList.toggle(`hidden`,e!==`menu`),J(`pause`).classList.toggle(`hidden`,e!==`paused`),J(`results`).classList.toggle(`hidden`,e!==`results`),J(`hud`).classList.toggle(`hidden`,e===`menu`),J(`export`).classList.toggle(`hidden`,e!==`menu`&&e!==`results`),e===`menu`&&J(`send-slot-menu`).appendChild(J(`export`)),e===`results`&&J(`send-slot-results`).appendChild(J(`export`)),(e===`menu`||e===`results`)&&wO(),Sw.setVisible(X.debug&&e!==`playing`&&!tT)}async function TE(e,t=``){bw.unlock(),xT(),cE=e===`blind`?lE():null,$=e===`gate`?vE(t):null,uE=e===`dummy`,e===`gate`&&X.autoFullscreen&&await eE(),await EE()}async function EE(){SE(),await xw.lock(),xw.locked||(J(`pause-title`).textContent=`Ready?`,wE(`paused`))}J(`start`).onclick=()=>void TE(`single`),J(`how-open`).onclick=()=>{J(`how-details`).classList.add(`hidden`),J(`how-more`).classList.remove(`hidden`),J(`howto`).classList.remove(`hidden`)},J(`how-more`).onclick=()=>{J(`how-details`).classList.remove(`hidden`),J(`how-more`).classList.add(`hidden`)},J(`how-ok`).onclick=()=>{J(`howto`).classList.add(`hidden`),X.howToSeen=!0,g8(X)},document.querySelectorAll(`.build-ver`).forEach(e=>e.textContent=`34`);{let e=null;try{let t=localStorage.getItem(`sss.lastBuild`);e=t&&Number(t)||null}catch{}let t=function(e,t){if(!t)return{entries:[],checkSettings:[]};let n=e??15,r=nb.filter(e=>e.build>n&&e.build<=34).sort((e,t)=>t.build-e.build);return{entries:r,checkSettings:[...new Set(r.slice().reverse().flatMap(e=>e.checkSettings??[]))]}}(e,X.aimSetupDone);try{localStorage.setItem(`sss.lastBuild`,`34`)}catch{}if(t.entries.length){let e=J(`wn-list`),n=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`);e.innerHTML=t.entries.map((e,t)=>`<div class="wn-build"><h3>Update ${e.build} · ${e.date}</h3><ul>${e.summary.map(e=>`<li>${n(e)}</li>`).join(``)}</ul><ul class="wn-more">${e.details.map(e=>`<li>${n(e)}</li>`).join(``)}</ul></div>`).join(``),J(`whatsnew`).classList.remove(`hidden`)}J(`wn-ok`).onclick=()=>{J(`whatsnew`).classList.add(`hidden`),t.checkSettings.length&&(J(`settings-check`).textContent=`Some settings changed in this update. Please check: ${t.checkSettings.join(`, `)}.`,J(`settings-check`).classList.remove(`hidden`),J(`open-settings`).click())},!t.entries.length&&t.checkSettings.length&&J(`wn-ok`).click()}X.aimSetupDone||(J(`settings`).classList.add(`welcome`),J(`settings-title`).textContent=`Welcome, hunter`,J(`setup-intro`).classList.remove(`hidden`),J(`close-settings`).textContent=`Start`,J(`settings`).classList.remove(`hidden`)),document.querySelectorAll(`[data-icon]`).forEach(e=>e.innerHTML=b4[e.dataset.icon]??``),J(`how-open`).innerHTML=b4.help,J(`open-settings`).innerHTML=b4.settings,J(`dummy-start`).innerHTML=`${b4.dummy}<span>Training dummy</span>`,J(`dummy-start`).onclick=()=>void TE(`dummy`),J(`blind-start`).onclick=()=>void TE(`blind`),J(`resume`).onclick=async()=>{bw.unlock(),await xw.lock()};function eD(){Q&&ww&&Q.outcome===`playing`&&!uE&&!ww.results&&hD(),uE=!1,dE=-1,cT=null,document.body.classList.remove(`cinematic`),mC(`dungeon`),dO=Q=null,fO.visible=!1,J(`room-banner`).classList.remove(`on`),J(`walk-fade`).style.opacity=`0`,$=cE=null,yw(),vw.hide(),gw(X.mobId),nE(),wE(`menu`)}J(`quit`).onclick=eD,J(`again`).onclick=async()=>{if(bw.unlock(),$){let e=$.results[$.results.length-1];!e||e.outcome===`lost`||$.room+1>=$.rooms.length?$=vE($.id):$.room++}cE&&(cE.index++,cE.index>=m4&&(cE=lE())),SE(),await xw.lock(),xw.locked||(J(`pause-title`).textContent=`Ready?`,wE(`paused`))},J(`to-menu`).onclick=eD,J(`change-rank`).onclick=()=>{bw.click(),tD(),J(`r-ranks`).classList.toggle(`hidden`)};function tD(){let e=J(`r-ranks`);e.innerHTML=``;for(let t of n4){let n=document.createElement(`button`);n.className=`rank-btn`+(t.id===i4(X.rank).id?` sel`:``),n.innerHTML=`<span class="rl">${t.label}</span>`,n.onclick=()=>void nD(t.id),e.appendChild(n)}}async function nD(e){X.rank=e,g8(X),sE(),J(`r-ranks`).classList.add(`hidden`),$&&=vE($.id),bw.unlock(),SE(),await xw.lock(),xw.locked||(J(`pause-title`).textContent=`Ready?`,wE(`paused`))}J(`export-copy`).onclick=()=>rk(),xw.onLockChange=e=>{e?(J(`pause-title`).textContent=`Paused`,ww&&(ww.settings.rawInput=xw.rawInput),Cw===`paused`&&wE(`playing`)):Cw===`playing`&&(Q&&Q.outcome===`playing`||dO||cT||dE>=0)&&wE(`paused`)},xw.onShoot=e=>{if(Cw!==`playing`||!Q||Q.outcome!==`playing`||dE>=0&&dE<pE||dO||cT||e===2&&!Q.knobs.twoButton||Q.tracking||Q.targets.length===0)return;if(Q.knobs.input===`sight`&&!nT){lD(`Right-click to sight`,window.innerWidth/2,window.innerHeight*.76,`bad`);return}let t=new B(0,0,-1).applyEuler(new Cr(xw.pitch,xw.yaw,0,`YXZ`)),n=-1,r=1/0;Q.targets.forEach((e,i)=>{let a=tx(dC,t,Z.critPos(e.slot),Q.knobs.critRadius);a<r&&(r=a,n=i)}),n>=0&&r<=1?Q.hit(n,r,e):Q.miss()};function rD(e){nT=e&&!!Q&&Q.knobs.input===`sight`,J(`sight`).classList.toggle(`hidden`,!nT),fC.hidden=nT,iD()}function iD(){let e=nT&&Q?Q.knobs.sightZoom:1,t=function(e,t){let n=e*Math.PI/180;return 2*Math.atan(Math.tan(n/2)/t)*180/Math.PI}(X.hFovDeg,Y.aspect);Y.fov=e>1?function(e,t){return 2*Math.atan(Math.tan(e*Math.PI/360)/t)*180/Math.PI}(t,e):t,Y.updateProjectionMatrix(),xw.radPerCount=v8(X)*function(e){return 1/e}(e)}xw.onSight=e=>{Cw===`playing`&&Q&&Q.knobs.input===`sight`&&(X.sightMode===`hold`?rD(e):e&&rD(!nT))},window.addEventListener(`keydown`,e=>{e.key==="`"&&(tT=!tT,Sw.setVisible(X.debug&&Cw!==`playing`&&!tT))});function aD(e){if(Q)for(let t of e)switch(ww?.events.push({...t,t:+Q.time.toFixed(4)}),t.type){case`spawn`:t.newWave&&(yw(),J(`charge`).children.length!==Q.chainSize&&sD(Q.chainSize),cD(Q.charge)),dD(),bw.spawn();break;case`fire`:fD(t.slot,t.travelSec),fC.shot();break;case`hit`:{_w[t.slot].hide(),Q.travelSec===0&&fC.shot(t.hand??2),Q.knobs.input===`sight`&&fD(t.slot,.06),t.weak?bw.weakHit():bw.weaponHit(t.charge,Q.knobs.hitMarker,Q.knobs.weight===`heavy`,uT.counter.combo+1),Q.knobs.weight===`heavy`&&!t.weak&&(Ew=Math.max(Ew,.25)),cD(t.charge);let e=t.slot,n=Z,r=()=>n.critPos(e);uT.marker(Q.knobs.hitMarker,r,!!t.weak);let i=Math.round(t.damage);t.weak?uT.hit(i>0?`${i}`:`weak`,t.damage,r,`weak`):t.ring===void 0?i>0?uT.hit(`${i}`,t.damage,r):uT.hit(Q.knobs.weight===`heavy`?`+`:``,0,r,`power`):uT.hit(`${i}`,t.damage,r,`ring${t.ring}`);break}case`miss`:Q.travelSec===0&&fC.shot(),bw.miss(),uT.broken(),cD(t.charge,!0),lD(`MISS`,window.innerWidth/2,window.innerHeight*.76,`bad`);break;case`expire`:bw.expire(),uT.broken(),cD(t.charge,Q.knobs.expiryCostsCharge);break;case`finisher`:yw(),rT=0,iT=!1,aT=t.damage,J(`fin-bars`).classList.add(`on`),J(`charge`).classList.add(`full`),bw.windup();break;case`stunBuild`:{let e=J(`mob-stun`);e.classList.remove(`pulse`),e.offsetWidth,e.classList.add(`pulse`);break}case`stun`:bw.stun(),Z.stun(t.sec),oD(`STUNNED`,t.sec);break;case`stagger`:bw.stagger(),oD(`STAGGER`,.6);break;case`windup`:bw.windup();break;case`phase`:yw(),bw.stun(),Z.stagger(),Z.stun(0),Ew=Math.max(Ew,1.2),cT={t:-g2,dur:t.beatSec,changed:!1,label:t.label,index:t.index},J(`vignette`).classList.add(`phase`),oD(``,.01);break;case`phaseEnd`:J(`vignette`).classList.remove(`phase`),cT&&nO(),bw.windup(),oD(`IT MOVES`,1.2);break;case`mobAttack`:{bw.mobAttack(),Z.attack(),Ew=Math.max(Ew,1);let e=J(`vignette`);e.classList.add(`hit`),setTimeout(()=>e.classList.remove(`hit`),120),t.damage>0&&lD(`-${t.damage}`,window.innerWidth/2,window.innerHeight*.88,`bad`);break}case`won`:yw(),setTimeout(()=>{Z.die(),bw.kill()},rT>=0?(_2-rT)*1e3:0),bw.won(),Tw=1.2;break;case`lost`:yw(),bw.lost(),Tw=1}}function oD(e,t){J(`mob-state`).textContent=e,eT=t}function sD(e){let t=J(`charge`);t.innerHTML=``;for(let n=0;n<e;n++){let e=document.createElement(`div`);e.className=`pip`,t.appendChild(e)}}function cD(e,t=!1){let n=J(`charge`);[...n.children].forEach((t,n)=>{let r=t;r.classList.toggle(`on`,n+1<=e+1e-6);let i=e-n;r.style.background=i>1e-6&&i<1-1e-6?`linear-gradient(90deg, #b8894a ${i*100}%, rgba(0,0,0,0.5) ${i*100}%)`:``}),n.classList.toggle(`power`,!!Q&&Q.knobs.weight===`heavy`&&e>0),fC.setPower(Q&&Q.knobs.hitDamage<=0?e/Q.chainSize:-1),n.style.setProperty(`--power`,String(Q?e/Q.chainSize:0)),t&&(n.classList.remove(`drop`),n.offsetWidth,n.classList.add(`drop`))}function lD(e,t,n,r=``,i=800){let a=document.createElement(`div`);a.className=`floater ${r}`,a.textContent=e,a.style.left=`${t}px`,a.style.top=`${n}px`,J(`floaters`).appendChild(a),setTimeout(()=>a.remove(),i)}function uD(){if(!Q)return;iT=!0,fC.finisher(),Q.knobs.finisherStyle!==`lunge`&&function(){let e=new B(.2,-.2,-.5).applyEuler(Y.rotation).add(dC),t=Z.anchor().clone(),n=new G(pD,mD);lC.add(n),dT.push({mesh:n,from:e,to:t,t:-.08,dur:.16})}(),bw.finisher(),Q.knobs.weight===`heavy`&&(Ew=Math.max(Ew,1.2),bw.mobAttack()),Z.hitFlash(1),Z.stagger(),Ew=Math.max(Ew,.6);let e=J(`slash`);e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`),J(`charge`).classList.remove(`full`),cD(0),oT=Q.mobHp,uT.finisher(`${Math.round(aT)}`,aT,Z.anchor());let t=J(`fin-flash`);t.classList.remove(`go`),t.offsetWidth,t.classList.add(`go`),J(`fin-bars`).classList.remove(`on`),sT=1,Ew=Math.max(Ew,1)}function dD(){if(!Q)return;let e=new Set(Q.targets.map(e=>e.slot));_w.forEach((t,n)=>{e.has(n)&&!t.visible?(t.show(n,Q.knobs.critRadius),t.setButton(Q.targets.find(e=>e.slot===n)?.button??0),t.setBullseye(Q.knobs.precision>0,Q.knobs.bullFrac),t.setHoldMeter(Q.tracking)):!e.has(n)&&t.visible&&t.hide()})}function fD(e,t){let n=new B(.3,-.25,-.5).applyEuler(Y.rotation).add(dC),r=new B(0,0,-1).applyEuler(new Cr(xw.pitch,xw.yaw,0,`YXZ`)),i=e>=0?Z.critPos(e).clone():dC.clone().addScaledVector(r,30),a=new G(fT,pT);lC.add(a),dT.push({mesh:a,from:n,to:i,t:0,dur:Math.max(t,.05)})}var pD=new xl(.06,.06,1.3),mD=new os({color:0xffd060});function hD(){if(!Q||!ww)return null;let e=E6(Q);return ww.results=e,ww.fps=Sk||void 0,uE||(vb(ww),setTimeout(()=>void gk(),500),$&&e.outcome!==`quit`&&(mE+=e.timeSec),$&&($.results.push({mobId:hw.id,outcome:e.outcome,timeSec:e.timeSec,hitsTaken:e.hitsTaken,grade:e.grade,acc:e.accuracy,score:e.score}),$.hp=Math.min(100,Q.playerHp+(e.outcome===`won`?x2.healBetweenRooms:0)))),e}var gD=.7,_D=.4,vD=1.2,yD=.5,bD=new vm,xD=new B,SD=new B,CD=!1;function wD(){if(CD=Z===xC)return;Z.root.updateMatrixWorld(!0);let e=new ua().setFromObject(Z.root);xD.set((e.min.x+e.max.x)/2,e.max.y+.18,(e.min.z+e.max.z)/2).sub(Z.root.position)}function TD(e){let t=J(`mob-float`);if(t.classList.contains(`hidden`))return;let n=(e,t)=>{let n=J(e),r=J(t);r.style.transform=n.style.transform,r.className=n.className};n(`mob-hp`,`fl-hp`),n(`mob-clock`,`fl-clock`),n(`mob-stun`,`fl-stun`);let r=window.innerWidth,i=window.innerHeight,a=Number(getComputedStyle(document.documentElement).getPropertyValue(`--ui`))||1,o=180*a,s=26*a,c=r/2,l=i*.12;CD||(SD.copy(Z.root.position).add(xD).project(Y),c=(SD.x*.5+.5)*r,l=(-SD.y*.5+.5)*i-s-6*a,SD.z>1&&(l=i*.12)),c+o/2>r/3&&c-o/2<2*r/3&&l+s>i/3&&l<2*i/3&&(l=i/3-s-4*a),c=Math.max(o/2+8,Math.min(r-o/2-8,c)),l=Math.max(8,Math.min(i-s-8,l)),t.style.transform=`translate(${(c-o/2).toFixed(1)}px, ${l.toFixed(1)}px) scale(${a})`}function ED(e,t){let n=[1,...e.knobs.phases.map(e=>e.atHpFrac),0],r=cT&&!cT.changed?Math.max(0,e.phase-1):e.phase,i=n[r]*e.knobs.mobHp,a=n[r+1]*e.knobs.mobHp;return Math.max(0,Math.min(1,(t-a)/Math.max(1e-9,i-a)))}function eO(e){let t=e?e.knobs.phases.length:0,n=t>0&&e?` <span class="phase-tag">PHASE ${Math.min(t+1,e.phase+1)}/${t+1}</span>`:``;J(`mob-name`).innerHTML=`${hw.name} <span class="rank">${i4(hE()).label}</span>${n}`}function tO(e){if(!cT)return;cT.t+=e;let t=cT.t;if(t<0)return;let n=Z instanceof hx?Z:null,r=1.1,i=2.3;if(n&&(n.hurt=t<gD?wk(Math.min(1,t/.3)):t<r?1-(t-gD)/_D:0,n.roar=t>=r&&t<i?Math.sin((t-r)/vD*Math.PI):0),!cT.changed&&t>=1.3){cT.changed=!0,n?.setEnraged(!0),bw.mobAttack(),Ew=Math.max(Ew,1.5);let e=J(`phase-banner`);e.style.setProperty(`--beat`,`${Math.max(1,cT.dur-t+.4)}s`),J(`phase-sub`).textContent=cT.label.replace(/^PHASE \d+:\s*/,``),e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`),Q&&eO(Q)}let a=0;if(t>=gD&&t<r?a=rO((t-gD)/_D):t>=r&&t<i?a=1:t>=i&&t<2.8&&(a=1-rO((t-i)/yD)),fC.hidden=nT||a>.15,document.body.classList.toggle(`cinematic`,a>.15),a>0){let e=Z.critPos(0),n=e.clone().add(new B(.35,-.15,1.5));bD.position.copy(n),bD.lookAt(e),Y.position.lerp(n,a),Y.quaternion.slerp(bD.quaternion,a);let o=1+.25*a*(t>=r&&t<i?(t-r)/vD:1);Math.abs(Y.zoom-o)>1e-4&&(Y.zoom=o,Y.updateProjectionMatrix())}}function nO(){Z instanceof hx&&(Z.hurt=0,Z.roar=0),cT&&!cT.changed&&Q&&eO(Q),cT=null,fC.hidden=nT,document.body.classList.remove(`cinematic`)}function rO(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}var iO=1.5,aO=1.4,oO=1,sO=1,cO=1,lO=1.6,uO=.8,dO=null,fO=new U;{let e=new wf({color:3811870}),t=new wf({color:6975352}),n=new wf({color:4869978});for(let e of[-1,1]){let t=new G(new xl(.35,3.4,.4),n);t.position.set(e*1.52,0,.05),fO.add(t)}let r=new G(new xl(3.4,.4,.4),n);r.position.set(0,1.6,.05),fO.add(r);for(let r of[-1,1]){let i=new G(new xl(8,5,.5),n);i.position.set(r*5.7,.8,.05),fO.add(i);let a=new U;a.position.x=r*1.34;let o=new U;o.position.x=-r*.67;let s=new G(new xl(1.34,3,.16),e);s.position.y=-.2,o.add(s);for(let e of[-1.2,-.2,.8]){let n=new G(new xl(1.36,.12,.2),t);n.position.y=e,o.add(n)}a.add(o),a.userData.side=r,a.userData.leaf=!0,fO.add(a)}let i=new G(new xl(3.4,2,.5),n);i.position.set(0,2.8,.05),fO.add(i),fO.visible=!1,lC.add(fO)}function pO(){if(!$)return;hD();let e=$.rooms[$.room+1];dO={t:0,next:e,boss:f4(e).role===`boss`,prepared:!1},J(`mob-panel`).classList.add(`hidden`),J(`mob-float`).classList.add(`hidden`),yw(),vw.hide(),uT.clear()}function mO(e){if(!dO||!$)return;dO.t+=e;let t=dO.t,n=J(`walk-fade`),r=J(`room-banner`);if(t<iO){let e=t/iO;Y.position.z-=2.6*e*e,Y.position.y+=Math.sin(t*9)*.035,n.style.opacity=String(Math.max(0,(t-.8)/.7));return}if(dO.prepared||(dO.prepared=!0,$.room++,Q=null,gw(dO.next),mC(hC(dO.next)),CE(p4(hw,d4(X.weaponId))),J(`mob-hp`).style.transform=`scaleX(1)`,J(`mob-clock`).style.transform=`scaleX(0)`,J(`mob-stun`).style.transform=`scaleX(0)`,sD(0),r.classList.toggle(`boss`,dO.boss),r.querySelector(`.big`).textContent=dO.boss?`BOSS`:hw.name,r.querySelector(`.sub`).textContent=dO.boss?hw.name:`Room ${$.room+1} of ${$.rooms.length}`,r.classList.add(`on`),J(`room-tag`).textContent=`${$.name} · ${$.room+1}/${$.rooms.length}`,dO.boss&&(fO.position.set(dC.x,1.7,dC.z+.8),fO.children.forEach(e=>{e.userData.leaf&&(e.rotation.y=0)}),fO.visible=!0,Z instanceof hx&&(Z.hurt=1))),dO.boss){_O(t-iO,n,r);return}let i=t-iO;if(i<aO){let e=i/aO;Y.position.z+=2.2*(1-(1-(1-e)**3)),Y.position.y+=Math.sin(t*9)*.035*(1-e),n.style.opacity=String(Math.max(0,1-i/.45))}else n.style.opacity=`0`,r.classList.remove(`on`),dO=null,SE()}var hO=!1,gO=!1;function _O(e,t,n){let r=dC.z+.8,i=oO,a=4.6;if(e<.05&&(hO=gO=!1),e<i){let n=rO(e/oO);Y.position.z=r+2.6-1.7*n,Y.position.y+=Math.sin(e*9)*.035*(1-n),t.style.opacity=String(Math.max(0,1-e/.45))}else if(t.style.opacity=`0`,e<2){hO||(hO=!0,bw.door());let t=rO((e-i)/sO);fO.children.forEach(e=>{e.userData.leaf&&(e.rotation.y=e.userData.side*1.75*t)}),Y.position.z=r+.9-.15*t,t>.85&&(Ew=Math.max(Ew,.2))}else if(e<3){let t=rO((e-2)/cO);Y.position.z=r+.75+(dC.z-(r+.75))*t,Y.position.y+=Math.sin(e*9)*.03*(1-t),n.classList.remove(`on`)}else if(e<5.3999999999999995){gO||(gO=!0,bw.bossWake());let t=(e-3)/lO,n=e<a?rO(Math.min(1,t/.3)):1-rO((e-a)/uO);Z instanceof hx&&(Z.hurt=Math.max(0,1-rO(t/.55)),Z.roar=t<.45?0:t<.8?rO((t-.45)/.2):Math.max(0,1-(e-3-.8*lO)/.5),t>.5&&t<.85&&(Ew=Math.max(Ew,.18)));let r=Z.critPos(0),i=r.clone().add(new B(.35,-.15,1.8));bD.position.copy(i),bD.lookAt(r),Y.position.lerp(i,n),Y.quaternion.slerp(bD.quaternion,n),fC.hidden=n>.15,document.body.classList.toggle(`cinematic`,n>.15)}else Z instanceof hx&&(Z.hurt=0,Z.roar=0),fC.hidden=nT,document.body.classList.remove(`cinematic`),dO=null,SE()}var vO=0,yO=1.5;function bO(e,t){let n=J(`r-grade`),r=++vO;n.classList.remove(`stamp`,`stamp-s`),n.innerHTML=`<span class="g-letter">E</span><span class="g-pts">0</span>`;let i=n.querySelector(`.g-letter`),a=n.querySelector(`.g-pts`),o=performance.now(),s=`E`,c=()=>{if(r!==vO)return;let l=Math.min(1,(performance.now()-o)/(yO*1e3)),u=function(e){return 1-(1-Math.min(1,Math.max(0,e)))**3}(l)*t;a.textContent=`${Math.round(u*1e3)} pts`;let d=l>=1?e:w6(u);d!==s&&(s=d,i.textContent=d,bw.gradeTick()),l<1?requestAnimationFrame(c):(n.offsetWidth,n.classList.add(`stamp`),e===`S`&&n.classList.add(`stamp-s`),bw.stamp(e===`S`))};requestAnimationFrame(c)}function xO(){if(!Q||!ww)return;let e=hD();xw.unlock(),rD(!1);let t=e.outcome!==`won`,n=$?.id===`quickhunt`,r=!!$?.id.startsWith(`daily`),i=!$||t||$.room+1>=$.rooms.length,a=$?function(e){let t=t=>e.reduce((e,n)=>e+t(n),0),n=Math.max(1,e.length);return{timeSec:t(e=>e.timeSec),accuracy:t(e=>e.acc??0)/n,hitsTaken:t(e=>e.hitsTaken),score:t(e=>e.score??0)/n}}($.results):{timeSec:e.timeSec,accuracy:e.accuracy,hitsTaken:e.hitsTaken,score:e.score??0},o=e=>`${e.toFixed(1)} s`,s=e=>`${Math.round(e*100)}%`,c=s(e.mobHpLeft??0),l=d4(ww.weaponId),u=hE(),d=[],f=$?cb(`gate`,$.id,l.id,u):cb(`mob`,hw.id,l.id,u),p=lb();if(!t&&i&&!cE&&!uE){let e={t:a.timeSec,acc:a.accuracy,hits:a.hitsTaken},t=function(e,t,n){let r=e[t]??{best:1/0,recent:[]},i=r.recent.slice(),a=Number.isFinite(r.best)?r.best:null,o=n.t<r.best;return o&&(r.best=n.t),r.recent=[...r.recent,n].slice(-30),e[t]=r,{newBest:o,prevBest:a,before:i}}(p,f,e);(function(e){try{localStorage.setItem(sb,JSON.stringify(e))}catch{}})(p),t.newBest&&t.prevBest!==null?d.push(`New personal best! It was ${o(t.prevBest)}`):t.newBest&&d.push(`First clear saved: ${o(e.t)}`),d.push(...db(t.before,e).filter(e=>!t.newBest||!/fast/i.test(e))),!d.length&&t.prevBest!==null&&d.push(`${o(e.t-t.prevBest)} behind your best`)}let m=p[f]?.best;if(n&&i&&!cE&&!uE){let e=$.results.filter(e=>S2.upGrades.includes(e.grade)).length*2>$.results.length,n=gE(l.id),r=w2(n,{won:!t,grade:e?S2.upGrades[0]:``},X.qhLocked);r!==n&&_E(r),d.unshift(r===n?`Stays at *Level ${n}*${X.qhLocked?` (locked)`:``}`:`Level ${n} ▸ *Level ${r}* next time`)}r&&i&&d.unshift(`New gate in *${function(){let e=Math.ceil((864e5-Date.now()%864e5)/6e4);return e<90?`${e} min`:`${Math.round(e/60)} h`}()}*`),!t&&i&&bE();let h=t?`${hw.name} *won this time*`:`${hw.name} *defeated*`,g;if($){let e=$,n=e.name.split(`: `).pop();t?(h=`${n}: *room ${e.room+1} of ${e.rooms.length}*`,d.length<2&&d.push(`${hw.name} was down to *${c}*`)):i&&(h=`${n} *cleared*`),g={rooms:e.rooms.map((n,r)=>{let i=e.results[r],a=f4(n).name;return i?i.outcome===`won`?{name:a,text:o(i.timeSec),state:`won`,grade:i.grade}:{name:a,text:`${c} health left`,state:`lost`}:{name:a,text:t?`not reached`:`next`,state:`ahead`}})}}else{let[n,r,i]=S6(e.timeSec,e.accuracy,e.hitsTaken,Q.knobs.gradeTimes);g={score:[{name:`Time`,need:`${+n.full.toFixed(1)} s or less`,passed:t?0:n.passed,of:n.of},{name:`Accuracy`,need:`${s(r.full)} or more`,passed:r.passed,of:r.of},{name:`Hits taken`,need:i.full?`${i.full} or fewer`:`none`,passed:i.passed,of:i.of}]},t&&d.push(`Win the fight to get a rank`),cE&&(h+=` · Blind test ${cE.index+1}/${m4}`)}let _=r?`${new Date(`${$.id.slice(6)}T00:00Z`).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,timeZone:`UTC`})} · `:``;i6({lost:t,title:h,sub:`${_}${i4(e.rank??`B`).label} · ${l.name}`,reached:t?$?{big:String($.room+1),small:`/${$.rooms.length}`,label:`rooms reached`}:{big:c.slice(0,-1),small:`%`,label:`monster health left`}:void 0,panel:g,notes:d,stats:[[`Time`,o(a.timeSec)],!$&&e.timeOnTarget!==void 0?[`Time on target`,s(e.timeOnTarget)]:[`Accuracy`,s(a.accuracy)],[`Hits taken`,String(a.hitsTaken)],[`Best time`,m!==void 0&&Number.isFinite(m)?o(m):`None yet`]],debug:X.debug?[`Last fight: ${s(e.avgDistFromCentre)} of radius from center`,`${e.finishers} finishers, ${e.stuns} stuns`,`${e.avgChainSec.toFixed(2)} s per chain`,`${(e.pushSec??0).toFixed(1)} s clock pushback`,`raw input ${ww.settings.rawInput?`on`:`off (browser refused)`}`,`balance ${tb}`]:[]}),vO++,t||bO(w6(a.score),a.score),J(`change-rank`).classList.toggle(`hidden`,!!cE||n||r),J(`r-ranks`).classList.add(`hidden`),J(`to-menu`).textContent=cE?`End blind test`:`Menu`,J(`again`).textContent=cE?cE.index+1>=m4?`Start another blind set`:`Next run`:i?n?`New hunt`:t?`Retry`:$?`Run it again`:`Again`:`Next: ${f4($.rooms[$.room+1]).name}`;let v=yb().length;J(`copy-status`).textContent=`${v} run${v===1?``:`s`} saved in this browser.`,wE(`results`)}var SO=J(`export-ver`);SO.onchange=()=>wO();function CO(e){let t=bb(yb().filter(e=>e&&typeof e==`object`),e===`current`?eb:e===`all`?`all`:Number(e)),n=[],r=0;for(let e of t)try{n.push(Tb(e))}catch{r++}let i=[];try{i=t.slice(-3).map(e=>({at:e.startedAt,mob:e.mobId,weapon:e.weaponId,events:e.events}))}catch{i=[]}return{text:JSON.stringify({game:`sss-aimer`,exportedAt:new Date().toISOString(),balance:tb,runsFrom:e===`current`?`b${eb}`:e===`all`?`all builds`:`b${e}`,runCount:n.length,skippedRuns:r,tester:X.testerName||`(no name)`,aim:{game:X.game,sens:X.gameSens,dpi:X.dpi,fov:X.gameFov,cmPer360:+X.cmPer360.toFixed(2),hFovDeg:+X.hFovDeg.toFixed(1)},survey:X.survey,browser:navigator.userAgent,runs:n,recentRunEvents:i}),runs:n.length,skipped:r}}function wO(){let e=J(`export-status`);e.textContent=``,e.classList.remove(`err`);try{let e=xb(yb().filter(e=>e&&typeof e==`object`)),t=SO.value||`current`,n=[[`current`,`This build (b${eb}): ${e.get(eb)??0} runs`]];for(let[t,r]of[...e.entries()].sort((e,t)=>(t[0]??-1)-(e[0]??-1)))t!==eb&&n.push([String(t??`none`),`${t===void 0?`Untagged early builds`:`b${t}`}: ${r} runs`]);n.push([`all`,`All builds: ${[...e.values()].reduce((e,t)=>e+t,0)} runs`]),SO.innerHTML=n.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``),SO.value=n.some(([e])=>e===t)?t:`current`;let{text:r,runs:i,skipped:a}=CO(SO.value===`none`?`none`:SO.value);J(`export-text`).value=r,J(`export-info`).textContent=`${i} run${i===1?``:`s`} selected, ${(r.length/1024).toFixed(0)} KB.`+(a?` ${a} unreadable old run${a===1?``:`s`} left out.`:``);let o=[...e.entries()].filter(([e])=>e!==eb).reduce((e,[,t])=>e+t,0),s=J(`export-clear`);s.disabled=o===0,s.textContent=o?`Clear ${o} runs from older builds`:`No runs from older builds`,s.dataset.armed=``;let c=[],l=J(`unsent`);l.classList.toggle(`hidden`,c.length===0);let u=c.filter(e=>e.session&&e.session!==pw).length;l.textContent=`${c.length} run${c.length===1?``:`s`} not sent yet${u?` (${u} from an earlier visit)`:``}.`}catch(t){J(`export-info`).textContent=`Could not read the saved runs.`,e.textContent=`Error: ${String(t)}`,e.classList.add(`err`)}}J(`export-clear`).onclick=()=>{let e=J(`export-clear`);if(e.dataset.armed!==`1`){e.dataset.armed=`1`,e.textContent=`Click again to delete them for good`;return}let t=Sb(eb);wO(),J(`export-status`).textContent=`Deleted ${t} runs from older builds.`};async function TO(){wO(),J(`copy-box`).classList.remove(`hidden`);let e=J(`export-text`),t=J(`export-status`);e.focus(),e.select();let n=!1;try{await navigator.clipboard.writeText(e.value),n=!0}catch{try{n=document.execCommand(`copy`)}catch{}}t.classList.toggle(`err`,!n),t.textContent=n?`Copied. Paste it into the project chat.`:`The page could not use the clipboard. The text in the box is selected: press Ctrl+C (Cmd+C on Mac).`}var EO=[`Goblin Chieftain`,`Harpy Matriarch`,`Holding on moving points`,`Small points`,`Keeping up with the attack clock`,`Learning a weapon`,`Nothing felt hard`],ek={fun:0,difficulty:0,replay:0,hardest:new Set,favourite:new Set};function tk(e,t){let n=document.createElement(`button`);return n.className=`chip`,n.textContent=e,n.classList.toggle(`on`,t.has(e)),n.onclick=()=>{t.has(e)?t.delete(e):t.add(e),n.classList.toggle(`on`,t.has(e))},n}function nk(e,t){let n=J(e);n.innerHTML=``;for(let e=1;e<=5;e++){let r=document.createElement(`button`);r.textContent=String(e),r.classList.toggle(`on`,ek[t]===e),r.onclick=()=>{ek[t]=e,n.querySelectorAll(`button`).forEach((t,n)=>t.classList.toggle(`on`,n+1===e))},n.appendChild(r)}}function rk(){let e=X.survey;ek.fun=e?.fun??0,ek.difficulty=e?.difficulty??0,ek.replay=e?.replay??0,ek.hardest=new Set(e?.hardest??[]),ek.favourite=new Set(e?.favourite??[]),nk(`sv-fun`,`fun`),nk(`sv-diff`,`difficulty`),nk(`sv-replay`,`replay`);let t=J(`sv-hard`);t.innerHTML=``,EO.forEach(e=>t.appendChild(tk(e,ek.hardest)));let n=J(`sv-fav`);n.innerHTML=``,s4.forEach(e=>n.appendChild(tk(e.name,ek.favourite))),J(`sv-notes`).value=e?.notes??``,ik(),J(`survey`).classList.remove(`hidden`),fk()}function ik(){let e=Array.from(J(`sv-notes`).value).length,t=J(`sv-count`);t.textContent=`${Math.min(e,500)} / 500`,t.classList.toggle(`full`,e>=500)}J(`sv-notes`).addEventListener(`input`,()=>{let e=J(`sv-notes`);if(/[\r\n]/.test(e.value)){let t=e.selectionStart;e.value=e.value.replace(/[\r\n]+/g,` `),e.setSelectionRange(t,t)}ik()});function ak(){return{fun:ek.fun,difficulty:ek.difficulty,replay:ek.replay,hardest:[...ek.hardest],favourite:[...ek.favourite],notes:function(e){let t=e.replace(/\s*[\r\n]+\s*/g,` `).replace(/[ \t]{2,}/g,` `).trim();return Array.from(t).slice(0,500).join(``).trim()}(J(`sv-notes`).value)}}J(`sv-copy`).onclick=()=>{X.survey=ak(),g8(X),J(`survey`).classList.add(`hidden`),J(`survey-done`).textContent=`Your answers are in the data. Thank you!`,TO()};var ok=/^https:\/\/(docs\.google\.com\/forms\/|script\.google\.com\/)/.test(pb),sk={sent:0,total:0,lastAt:``};function ck(){try{let e=localStorage.getItem(`sss.installId`);return e||(e=Math.random().toString(36).slice(2,10),localStorage.setItem(`sss.installId`,e)),e}catch{return`noid`}}function lk(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(36)}function uk(){let e=function(){try{return localStorage.getItem(`sss.sentUpTo`)??``}catch{return``}}();return bb(yb().filter(e=>e&&typeof e==`object`),eb).filter(t=>(t.startedAt??``)>e)}var dk=0;async function fk(){if(!ok)return;let e=++dk,t=[],{url:n,sent:r}=await o8(pb,pk(t,ak()),t,{suffix:mb});e===dk&&(sk={sent:r,total:t.length,lastAt:t[r-1]?.startedAt??``},J(`sv-send`).href=n)}function pk(e,t,n=!1){let r=new Set(mw.map(e=>e.slice(0,10))).size;return{game:`sss-aimer`,id:`${ck()}:${e.length}:${e[e.length-1]?.startedAt??``}:${n?`auto`:lk(JSON.stringify(t))}`,tester:X.testerName||`(no name)`,player:ck(),build:`b34`,aim:{game:X.game,sens:X.gameSens,dpi:X.dpi,fov:X.gameFov,cm360:+X.cmPer360.toFixed(2),hfov:+X.hFovDeg.toFixed(1)},survey:t,...n?{auto:!0}:{},browser:navigator.userAgent.slice(0,200),days:r,sittings:mw.length}}var mk=()=>ok&&X.autoSend,hk=!1;async function gk(e=!1){if(mk()&&!hk&&navigator.onLine){hk=!0;try{for(let t=0;t<5;t++){let t=uk();if(!t.length)break;let{code:n,sent:r}=await s8(pk(t,null,!0),t);if(!r)break;let[i,a]=pb.split(`?`),o=a.split(`=`)[0];await fetch(i,{method:`POST`,mode:`no-cors`,keepalive:e,body:new URLSearchParams({[o]:n})}),localStorage.setItem(`sss.sentUpTo`,t[r-1].startedAt??``)}}catch{}finally{hk=!1,wO()}}}if(ok){document.querySelectorAll(`.auto-only`).forEach(e=>e.classList.remove(`hidden`)),document.querySelectorAll(`.manual-only`).forEach(e=>e.classList.add(`hidden`));let e=J(`s-autosend`);e.checked=X.autoSend,e.addEventListener(`change`,()=>{X.autoSend=e.checked,g8(X),gk()}),window.addEventListener(`online`,()=>void gk()),setInterval(()=>void gk(),6e4),window.addEventListener(`pagehide`,()=>{Q&&ww&&Q.outcome===`playing`&&!uE&&!ww.results&&hD(),gk(!0)}),setTimeout(()=>void gk(),3e3)}var _k=!1;async function vk(){if(!_k&&navigator.onLine){try{let e=await fetch(`version.json?t=${Date.now()}`,{cache:`no-store`});e.ok&&fb(`mxzdcrl8`,await e.json())&&(_k=!0)}catch{}yk()}}function yk(){var e;J(`update-bar`).classList.toggle(`hidden`,!_k||(e=Cw)!==`menu`&&e!==`results`)}if(setInterval(()=>void vk(),3e5),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&vk()}),setTimeout(()=>void vk(),1e4),setInterval(yk,1e3),J(`update-go`).addEventListener(`click`,async()=>{let e=J(`update-go`);e.disabled=!0,e.textContent=`Saving…`,await Promise.race([gk(!0),new Promise(e=>setTimeout(e,3e3))]);let t=new URL(location.href);t.searchParams.set(`v`,String(Date.now())),location.replace(t.toString())}),ok){J(`export-send`).classList.remove(`hidden`),J(`export-copy`).classList.remove(`primary`),J(`export-copy`).classList.add(`ghost`),J(`export-copy`).textContent=`Copy instead`,J(`sv-send`).classList.remove(`hidden`),J(`sv-copy`).classList.remove(`primary`),J(`sv-copy`).classList.add(`ghost`),J(`sv-copy`).textContent=`Copy instead`,J(`sv-skip`).classList.add(`hidden`),J(`export-send`).innerHTML=`${b4.send}<span>Send feedback</span>`,J(`sv-send`).textContent=`Send feedback`;for(let e of[`export-copy`,`sv-copy`,`sv-skip`,`copy-box`])J(e).classList.add(`hidden`);J(`export-send`).onclick=()=>rk(),J(`survey`).addEventListener(`click`,()=>void fk()),J(`survey`).addEventListener(`input`,()=>void fk()),J(`sv-send`).addEventListener(`click`,()=>{if(X.survey=ak(),g8(X),sk.lastAt)try{localStorage.setItem(`sss.sentUpTo`,sk.lastAt)}catch{}J(`survey`).classList.add(`hidden`),J(`survey-done`).textContent=``;let e=J(`export-status`);e.classList.remove(`err`),sk.total-sk.sent,e.textContent=`Thanks for the feedback!`,wO()})}J(`sv-close`).onclick=()=>{X.survey=ak(),g8(X),J(`survey`).classList.add(`hidden`)},J(`sv-skip`).onclick=()=>{J(`survey`).classList.add(`hidden`),TO()};{let e=navigator.userAgent;if(!/Chrome\/|Chromium\/|Edg\//.test(e)||/OPR\/|SamsungBrowser/.test(e)){let e=J(`browser-note`);e.textContent=`This browser is not Chrome: the mouse lock may feel off. Chrome or Edge on a desktop works best.`,e.classList.add(`warn`)}}var bk=0,xk=0,Sk=0;function Ck(){let e=window.innerWidth,t=window.innerHeight;cC.setSize(e,t,!1),Y.aspect=e/t,fC.setAspect(Y.aspect),iD();let n=Math.max(.7,t/1080);document.documentElement.style.setProperty(`--ui`,n.toFixed(3));let r=Math.max(.6,Math.min(t/860,e/1240));document.documentElement.style.setProperty(`--mui`,r.toFixed(3)),uT.ui=n}window.addEventListener(`resize`,Ck),bT(),xT(),TT(),document.querySelectorAll(`.balance-ver`).forEach(e=>e.textContent=tb),wE(`menu`),function(){let e=document.querySelector(`#menu > .panel`);T3(e,()=>`gate`),e.querySelector(`.cols > .col`).append(document.getElementById(`send-slot-menu`),e.querySelector(`.row.bottom`)),e.querySelector(`.menu-head h1`).innerHTML=y6();for(let e of b6){let t=document.getElementById(e);t.classList.add(`lw`),T3(t.querySelector(`.panel`),()=>t.classList.contains(`welcome`)?`gate`:`light`)}document.body.insertAdjacentHTML(`beforeend`,E3),T3(document.querySelector(`#results > .panel`),()=>`gate`),document.body.classList.add(`ready`),x6()}();function wk(e){return 1-(1-e)*(1-e)}var Tk=performance.now(),Ek=0,eA=new B,tA=new Cr(0,0,0,`YXZ`);function nA(e){if(!Q)return;eA.set(0,0,-1).applyEuler(tA.set(xw.pitch,xw.yaw,0));let t=-1,n=1/0;Q.targets.forEach((e,r)=>{let i=tx(dC,eA,Z.critPos(e.slot),Q.knobs.critRadius);i<n&&(n=i,t=r)});let r=n<=1?t:-1,i=r>=0?Q.targets[r]:void 0,a=xw.firing&&(Q.knobs.input!==`sight`||nT);Q.knobs.twoButton&&(a=i?i.button===2?xw.firingRight:xw.firing:xw.firing||xw.firingRight);let o=Q.knobs.fireMode===`aim`||a;Q.track(e,r,n,a),aD(Q.drain()),bw.track(!!i&&o&&Q.targets.includes(i),i?Q.holdFracOf(i):0)}var rA=0;function iA(){requestAnimationFrame(iA);let e=performance.now();if(X.fpsCap>0&&e-Tk<1e3/X.fpsCap-1)return;let t=Math.min((e-Tk)/1e3,.05);if(Tk=e,Ek+=t,bk++,xk===0&&(xk=e),e-xk>=1e3){let t=Math.round(bk*1e3/(e-xk)),n=J(`fps`);n.textContent=`${t} FPS`,n.classList.toggle(`low`,t<50),Sk=t,(rA=Cw===`playing`&&t<45&&(X.fpsCap===0||X.fpsCap>50)?rA+1:Cw===`playing`?0:rA)===4&&document.querySelectorAll(`.fps-warn`).forEach(e=>{e.textContent=`Low frame rate (${t} FPS). Try Settings, Graphics: Low, or turn on hardware acceleration in Chrome.`,e.classList.remove(`hidden`)}),xk=bk=0}let n=t*(rT>=0&&rT<.3?.12:1);if(dE>=0&&Cw===`playing`){dE+=t;let e=J(`countdown`);if(dE<pE){let t=String(3-Math.floor(dE/fE));e.textContent!==t&&(e.textContent=t,e.className=`on`,e.offsetWidth,e.className=`on pop`,bw.click())}else dE<2.6999999999999997?e.textContent!==`HUNT!`&&(e.textContent=hb,e.className=`on word`,bw.windup()):(dE=-1,e.className=``,e.textContent=``)}let r=dE>=0&&dE<pE;if(Q&&Cw===`playing`&&!r){if(Q.update(t),aD(Q.drain()),Z.setWindup(Q.stunLeft>0?0:Q.clockFrac),Z===xC&&xC.advance(n,Q.knobs.trackSpeed*(Q.stunLeft>0?Q.knobs.stunSpeedMul:1)),Z instanceof hx&&Q.outcome===`playing`){let e=Q.knobs;Z.move(n,Q.stunLeft>0?0:e.strafeSpeed,e.strafeAmpM,e.strafeMinFlipSec,e.strafeMaxFlipSec,e.strafeAccel)}Q.tracking&&nA(t),iT&&(oT=Q.mobHp),J(`mob-hp`).style.transform=`scaleX(${ED(Q,oT)})`;let e=J(`mob-stun`);e.style.transform=`scaleX(${Q.stunLeft>0?Q.stunLeft/Q.knobs.stunSec:Q.stunMeter})`,e.classList.toggle(`stunned`,Q.stunLeft>0),J(`player-hp`).style.transform=`scaleX(${Q.playerHp/Q.knobs.playerHp})`;let r=J(`mob-clock`);r.style.transform=`scaleX(${Q.stunLeft>0?Q.stunLeft/Q.knobs.stunSec:Q.clockFrac})`,r.classList.toggle(`danger`,Q.stunLeft<=0&&Q.clockFrac>.85),r.classList.toggle(`stunned`,Q.stunLeft>0),J(`timer`).textContent=(mE+Q.fightTime).toFixed(1),TD(Q),Tw>0&&(Tw-=t)<=0&&(uE?SE():$&&Q.outcome===`won`&&$.room+1<$.rooms.length?pO():xO())}eT>0&&(eT-=t)<=0&&(J(`mob-state`).textContent=``),Cw===`menu`&&Z===xC&&xC.advance(t,1.2),Cw!==`playing`&&bw.track(!1,0),Z.update(n),pC.forEach((e,t)=>e.intensity=5.5+Math.sin(Ek*11+t*2)*.6+Math.sin(Ek*23+t)*.4),Ew=Math.max(0,Ew-t*4);let i=(Math.random()-.5)*Ew*.012,a=(Math.random()-.5)*Ew*.012;if(Y.rotation.set(xw.pitch+a,xw.yaw+i,0),Y.position.copy(dC),rT>=0){rT+=t;let e=!Q||Q.knobs.finisherStyle===`lunge`,n=Q&&e?Math.max(0,Q.knobs.rangeM-1.6):0,r=_2*.5,i=0,a=0,o=0;if(rT<r){let e=wk(rT/r);i=.55*e,a=-.2*e,o=.05*e}else if(rT<.3){let e=(rT-r)/(_2-r);i=.55-(.55+n)*e*e,a=-.2+.55*Math.sin(e*Math.PI),o=.05-.17*e}else{let e=Math.min(1,(rT-_2)/(g2-_2));i=-n*(1-wk(e)),a=.14*Math.sin(e*Math.PI),o=-.12*(1-wk(e))}Y.rotation.z=o,!iT&&rT>=.3&&uD(),Y.position.z+=i,Y.position.y+=a,rT>=.6&&(rT=-1)}cT&&Cw===`playing`&&tO(t),dO&&Cw===`playing`&&mO(t),sT=Math.max(0,sT-t*4);let o=1+.14*sT*sT;!(cT&&cT.t>=0)&&Math.abs(Y.zoom-o)>1e-4&&(Y.zoom=o,Y.updateProjectionMatrix()),uT.update(t);for(let e=dT.length-1;e>=0;e--){let n=dT[e];n.t+=t;let r=Math.max(0,Math.min(1,n.t/n.dur));n.mesh.position.lerpVectors(n.from,n.to,r),n.mesh.lookAt(n.to),r>=1&&(lC.remove(n.mesh),dT.splice(e,1))}if(fC.update(t),Q&&r)yw(),Cw===`playing`&&TD(Q);else if(Q){dD();let e=new Map(Q.targets.map(e=>[e.slot,e]));_w.forEach((n,r)=>{let i=e.get(r);n.visible&&i&&n.update(t,Z.critPos(r),Y,Q.timerFracOf(i),Q.holdFracOf(i))});let n=Q.knobs.ordered;Q.targets.forEach((e,t)=>_w[e.slot].setRole(n?t===0?`next`:`later`:`normal`)),vw.hide()}cC.clear(),cC.render(lC,Y),Cw!==`menu`&&(cC.clearDepth(),cC.render(fC.scene,fC.camera))}iA(),window.__sss={get state(){return Cw},get combat(){return Q},aim:xw,crits:_w,viewmodel:fC,get view(){return Z},eye:dC,camera:Y,start(e,t){X.mobId=e,X.weaponId=t,cE=$=null,uE=!1,SE()},startGate(e,t){X.weaponId=t,cE=null,uE=!1,$=vE(e),SE()},get gate(){return $},next(){J(`again`).click()},play(){wE(`playing`)}};